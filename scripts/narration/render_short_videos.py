"""Render slides, narration and timed captions with the same models as Read Aloud.

Usage: python scripts/narration/render_short_videos.py MODELS /path/to/ffmpeg [--adults]
Requires the render.py dependencies and Pillow with libraqm.
"""
import argparse
import numpy as np
from render import load_voice, synthesize
import io
import json
import os
import re
import subprocess
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "public/videos/short-lessons"
MANIFEST = ROOT / "src/features/lesson-videos/shortVideoDurations.json"
SCRIPT = ROOT / "src/features/lesson-videos/shortLessons.json"
VOICES = {"en": ("en", "eng"), "hi": ("hi", "hin"), "gu": ("gu", "guj")}
RATE = 8


def slide_font(lang, size, heading=False, brand=False):
    if "WINDIR" in os.environ:
        name = "georgia.ttf" if heading else "arial.ttf"
        if lang != "en":
            name = "Nirmala.ttc"
        path = Path(os.environ["WINDIR"]) / "Fonts" / ("arialbd.ttf" if brand else name)
    else:
        family = {"hi": "Noto Sans Devanagari", "gu": "Noto Sans Gujarati"}.get(
            lang, "Liberation Serif" if heading else "Liberation Sans")
        path = subprocess.check_output(
            ["fc-match", "-f", "%{file}", family + (":bold" if brand else "")], text=True)
    return ImageFont.truetype(str(path), size)


def wrapped(draw, text, font, width):
    lines = [""]
    for word in text.split():
        next_line = " ".join(filter(None, (lines[-1], word)))
        if lines[-1] and draw.textlength(next_line, font=font) > width:
            lines.append(word)
        else:
            lines[-1] = next_line
    return "\n".join(lines)


def make_slide(title, body, lang, artwork, accent):
    image = Image.new("RGB", (960, 540), "#faf7ef")
    draw = ImageDraw.Draw(image)
    heading = slide_font(lang, 40, heading=True)
    readable = slide_font(lang, 30)
    brand = slide_font("en", 22, brand=True)
    draw.rounded_rectangle((26, 26, 934, 514), 18, fill="white", outline="#e3d9c8", width=2)
    draw.text((50, 48), "Digital Shaathi", fill=accent, font=brand)
    draw.line((50, 88, 608, 88), fill=accent, width=2)
    title_lines = wrapped(draw, title, heading, 548)
    draw.multiline_text((50, 104), title_lines, font=heading, fill=accent, spacing=8)
    bottom = draw.multiline_textbbox((50, 104), title_lines, font=heading, spacing=8)[3]
    body_lines = wrapped(draw, body, readable, 545)
    draw.multiline_text((50, bottom + 30), body_lines, font=readable, fill="#233238", spacing=12)
    if draw.multiline_textbbox((50, bottom + 30), body_lines, font=readable, spacing=12)[3] > 490:
        raise ValueError(f"Slide copy is too tall: {lang}/{title}")
    portrait = ImageOps.contain(artwork, (300, 390), Image.Resampling.LANCZOS)
    image.paste(portrait, (762 - portrait.width // 2, 270 - portrait.height // 2))
    buffer = io.BytesIO()
    image.save(buffer, format="PNG")
    return buffer.getvalue(), image


def timestamp(seconds):
    ms = round(seconds * 1000)
    minutes, remainder = divmod(ms, 60_000)
    secs, ms = divmod(remainder, 1000)
    return f"00:{minutes:02}:{secs:02}.{ms:03}"


def encode(ffmpeg, stem, slides, cues, sample_rate, language_tag):
    with subprocess.Popen(
        [ffmpeg, "-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", str(RATE),
         "-i", "pipe:0", "-f", "s16le", "-ar", str(sample_rate), "-ac", "1",
         "-i", str(stem.with_suffix(".pcm")), "-c:v", "libx264", "-preset", "veryfast",
         "-pix_fmt", "yuv420p", "-threads", "2", "-crf", "18", "-c:a", "aac", "-b:a", "96k",
         "-af", "loudnorm=I=-16:TP=-1.5:LRA=7", "-ar", "24000",
         "-metadata:s:a:0", f"language={language_tag}", "-movflags", "+faststart", "-shortest",
         str(stem.with_suffix(".mp4"))],
        stdin=subprocess.PIPE,
    ) as process:
        try:
            for slide, frames in slides:
                for _ in range(frames):
                    process.stdin.write(slide)
        finally:
            process.stdin.close()
        if process.wait():
            raise RuntimeError(f"Video encoding failed: {stem.name}")
    cue_blocks = [f"{timestamp(start)} --> {timestamp(end)}\n{text}\n" for start, end, text in cues]
    stem.with_suffix(".vtt").write_text("WEBVTT\n\n" + "\n".join(cue_blocks), encoding="utf-8")
    stem.with_suffix(".pcm").unlink()


# Some general lessons still have the legacy "women" topic in the catalogue.
def slide_audience(lesson):
    if lesson["id"] in {"harassment", "deepfakes", "digital-surveillance", "sextortion", "shopping-refunds"}:
        return "women"
    return "adults" if lesson["topic"] in {"adult", "women"} else "kids"


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("models", type=Path)
    parser.add_argument("--adults", action="store_true")
    parser.add_argument("ffmpeg", type=Path)
    parser.add_argument("--topic", help="Render only this topic and retain the other durations.")
    args = parser.parse_args()
    artwork = {
        module: Image.open(ROOT / f"public/images/home/guide-{module}.webp").convert("RGB")
        for module in ("women", "kids", "adults")
    }
    accents = {"women": "#713853", "kids": "#24533e", "adults": "#17544b"}
    OUT.mkdir(parents=True, exist_ok=True)
    durations = json.loads(MANIFEST.read_text(encoding="utf-8")) if (args.topic or args.adults) and MANIFEST.exists() else {}
    lessons = json.loads(SCRIPT.read_text(encoding="utf-8"))
    if args.topic:
        lessons = [lesson for lesson in lessons if lesson["topic"] == args.topic]
    if args.adults:
        lessons = [l for l in lessons if slide_audience(l) != "kids" and l["id"] != "teen-private-chats"]

    def render_language(lang):
        narrator = load_voice(args.models.resolve(), lang)
        times = {}
        for lesson in lessons:
            lesson_id = lesson["id"]
            module = slide_audience(lesson)
            title, *scenes = lesson[lang]
            stem = OUT / f"{lesson_id}-{lang}"
            slides, cues, pcm = [], [], bytearray()
            elapsed_frames = 0
            for body in scenes:
                slide, poster = make_slide(title, body, lang, artwork[module], accents[module])
                if not slides:
                    poster.save(stem.with_suffix(".webp"), quality=78)
                scene_start = len(pcm)
                for sentence in re.split(r"(?<=[.!?।])\s+", body):
                    start = len(pcm) / (2 * narrator.sample_rate)
                    samples = synthesize(narrator, sentence, lang)
                    pcm.extend((np.clip(samples, -1, 1) * 32767).astype("<i2").tobytes())
                    pcm.extend(bytes(int(narrator.sample_rate * 0.18) * 2))
                    end = len(pcm) / (2 * narrator.sample_rate)
                    cues.append((start, end, sentence))
                scene_seconds = (len(pcm) - scene_start) / (2 * narrator.sample_rate)
                frames = int((scene_seconds + 0.35) * RATE) + 1
                elapsed_frames += frames
                sample_target = round(elapsed_frames * narrator.sample_rate / RATE)
                pcm.extend(bytes(sample_target * 2 - len(pcm)))
                slides.append((slide, frames))
            stem.with_suffix(".pcm").write_bytes(pcm)
            encode(str(args.ffmpeg.resolve()), stem, slides, cues, narrator.sample_rate, VOICES[lang][1])
            times[lesson_id] = round(elapsed_frames / RATE, 2)
        return lang, times

    with ThreadPoolExecutor(max_workers=3) as pool:
        for lang, times in pool.map(render_language, VOICES):
            for lesson_id, duration in times.items():
                durations.setdefault(lesson_id, {})[lang] = duration
    MANIFEST.write_text(json.dumps(durations, indent=2) + "\n", encoding="utf-8")
    print(f"Generated {len(lessons)} lessons in {len(VOICES)} languages")


if __name__ == "__main__":
    main()

