"""Build the narrated lesson slides and matching WebVTT tracks.

Usage: python scripts/narration/render_short_videos.py ESPEAK_INSTALL FFMPEG
Pass the eSpeak NG directory containing libespeak-ng.dll and espeak-ng-data.
Requires Pillow with libraqm and Windows Nirmala and Georgia fonts.
"""
import argparse
import ctypes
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


class Narrator:
    def __init__(self, folder):
        self.dll_directory = os.add_dll_directory(str(folder))
        self.library = ctypes.CDLL(str(folder / "libespeak-ng.dll"))
        self.library.espeak_Initialize.argtypes = [ctypes.c_int, ctypes.c_int, ctypes.c_char_p, ctypes.c_int]
        self.sample_rate = self.library.espeak_Initialize(2, 0, os.fsencode(folder), 0)
        if self.sample_rate <= 0:
            raise RuntimeError("Could not initialize eSpeak NG")
        callback_type = ctypes.CFUNCTYPE(ctypes.c_int, ctypes.POINTER(ctypes.c_short), ctypes.c_int, ctypes.c_void_p)

        @callback_type
        def collect(samples, count, _event):
            if samples and count:
                self.blocks.append(ctypes.string_at(samples, 2 * count))
            return 0

        self.collect = collect
        self.library.espeak_SetSynthCallback.argtypes = [callback_type]
        self.library.espeak_SetSynthCallback(self.collect)
        self.library.espeak_SetVoiceByName.argtypes = [ctypes.c_char_p]
        self.library.espeak_Synth.argtypes = [
            ctypes.c_char_p, ctypes.c_size_t, ctypes.c_uint, ctypes.c_int,
            ctypes.c_uint, ctypes.c_uint, ctypes.c_void_p, ctypes.c_void_p,
        ]
        self.library.espeak_SetParameter(1, 145, 0)

    def speak(self, lang, text):
        if self.library.espeak_SetVoiceByName(VOICES[lang][0].encode()):
            raise RuntimeError(f"Voice unavailable for {lang}")
        self.blocks = []
        script = text.encode("utf-8")
        status = self.library.espeak_Synth(script, len(script) + 1, 0, 1, 0, 1, None, None)
        audio = b"".join(self.blocks)
        if status or not audio or not any(audio):
            raise RuntimeError(f"No narration for {lang}: {text}")
        return audio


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
    fonts = Path(os.environ["WINDIR"]) / "Fonts"
    heading = ImageFont.truetype(str(fonts / ("georgia.ttf" if lang == "en" else "Nirmala.ttc")), 40)
    readable = ImageFont.truetype(str(fonts / ("arial.ttf" if lang == "en" else "Nirmala.ttc")), 30)
    brand = ImageFont.truetype(str(fonts / "arialbd.ttf"), 22)
    draw.rounded_rectangle((26, 26, 934, 514), 18, fill="white", outline="#e3d9c8", width=2)
    draw.text((50, 48), "Digital Saathi", fill=accent, font=brand)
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
         "-i", str(stem.with_suffix(".pcm")), "-c:v", "libx264", "-preset", "ultrafast",
         "-pix_fmt", "yuv420p", "-threads", "2", "-crf", "25", "-c:a", "aac", "-b:a", "64k",
         "-af", "loudnorm=I=-17:TP=-1.5:LRA=7", "-ar", "24000",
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
    parser.add_argument("espeak", type=Path)
    parser.add_argument("ffmpeg", type=Path)
    parser.add_argument("--topic", help="Render only this topic and retain the other durations.")
    args = parser.parse_args()
    narrator = Narrator(args.espeak.resolve())
    artwork = {
        module: Image.open(ROOT / f"public/images/home/guide-{module}.webp").convert("RGB")
        for module in ("women", "kids", "adults")
    }
    accents = {"women": "#713853", "kids": "#24533e", "adults": "#17544b"}
    OUT.mkdir(parents=True, exist_ok=True)
    durations = json.loads(MANIFEST.read_text(encoding="utf-8")) if args.topic and MANIFEST.exists() else {}
    lessons = json.loads(SCRIPT.read_text(encoding="utf-8"))
    if args.topic:
        lessons = [lesson for lesson in lessons if lesson["topic"] == args.topic]
    with ThreadPoolExecutor(max_workers=4) as pool:
        jobs = []
        for lesson in lessons:
            lesson_id = lesson["id"]
            module = slide_audience(lesson)
            durations[lesson_id] = {}
            for lang in VOICES:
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
                        pcm.extend(narrator.speak(lang, sentence))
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
                jobs.append(pool.submit(
                    encode, str(args.ffmpeg.resolve()), stem, slides, cues, narrator.sample_rate, VOICES[lang][1]
                ))
                durations[lesson_id][lang] = round(elapsed_frames / RATE, 2)
        for job in jobs:
            job.result()
    MANIFEST.write_text(json.dumps(durations, indent=2) + "\n", encoding="utf-8")
    print(f"Generated {len(lessons)} lessons in {len(VOICES)} languages")


if __name__ == "__main__":
    main()

