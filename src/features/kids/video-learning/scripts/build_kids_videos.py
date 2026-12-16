#!/usr/bin/env python3
"""
Digital Shaathi - Kids Video Lesson builder.

Renders each authored scene to a 1280x720 slide (Pillow), encodes a silent
H.264/AAC segment with ffmpeg, concatenates the scenes into one MP4 per lesson
and language, and writes matching WebVTT captions plus the JS media manifest.

Usage (from the repo root):
  node src/features/kids/video-learning/scripts/export_kids_video_manifest.mjs
  python src/features/kids/video-learning/scripts/build_kids_videos.py
"""
import argparse
import json
import subprocess
import wave
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

REPO_ROOT = Path(__file__).resolve().parents[5]
W, H = 1280, 720

BG = (248, 250, 252)
NAVY = (15, 42, 74)
TEAL = (13, 110, 110)
SLATE = (51, 65, 85)
BORDER = (203, 213, 225)
WHITE = (255, 255, 255)

TONES = {
    "info": ((224, 242, 254), (3, 105, 161), NAVY),
    "safe": ((220, 252, 231), (21, 128, 61), (20, 83, 45)),
    "neutral": ((254, 243, 199), (180, 83, 9), (120, 53, 15)),
    "warn": ((254, 226, 226), (185, 28, 28), (127, 29, 29)),
}

LANG_LABEL = {"en": "English", "hi": "हिन्दी", "gu": "ગુજરાતી"}

FONT_CANDIDATES = [
    r"C:\Windows\Fonts\ARIALUNI.TTF",
    r"C:\Windows\Fonts\Nirmala.ttf",
    r"C:\Windows\Fonts\arial.ttf",
]


def find_font():
    for candidate in FONT_CANDIDATES:
        if Path(candidate).exists():
            return candidate
    raise FileNotFoundError("No usable Unicode font found in C:\\Windows\\Fonts")


FONT_PATH = find_font()
_font_cache = {}


def font(size):
    if size not in _font_cache:
        _font_cache[size] = ImageFont.truetype(FONT_PATH, size)
    return _font_cache[size]


def wrap_text(draw, text, fnt, max_width):
    words = text.split()
    lines = []
    current = ""
    for word in words:
        candidate = f"{current} {word}".strip()
        bbox = draw.textbbox((0, 0), candidate, font=fnt)
        if bbox[2] - bbox[0] <= max_width or not current:
            current = candidate
        else:
            lines.append(current)
            current = word
    if current:
        lines.append(current)
    return lines


def render_slide(lesson, lang, scene, index, total, out_png):
    img = Image.new("RGB", (W, H), BG)
    draw = ImageDraw.Draw(img)
    tone_bg, tone_border, tone_fg = TONES.get(scene.get("tone", "info"), TONES["info"])

    # Header bar
    draw.rectangle([0, 0, W, 88], fill=NAVY)
    draw.text((48, 27), "Digital Shaathi  •  Kids Video Lesson", font=font(28), fill=WHITE)
    right = f"Lesson {lesson['lessonNumber']}  •  Scene {index}/{total}  •  {LANG_LABEL[lang]}"
    rb = draw.textbbox((0, 0), right, font=font(22))
    draw.text((W - 48 - (rb[2] - rb[0]), 32), right, font=font(22), fill=(186, 230, 253))

    # Main card
    draw.rounded_rectangle([48, 116, W - 48, H - 56], radius=22, fill=WHITE, outline=BORDER, width=2)
    draw.rounded_rectangle([48, 116, 62, H - 56], radius=8, fill=tone_border)

    # Scene badge
    badge = f"Scene {index} of {total}"
    bb = draw.textbbox((0, 0), badge, font=font(22))
    bw = (bb[2] - bb[0]) + 36
    draw.rounded_rectangle([88, 146, 88 + bw, 190], radius=12, fill=tone_bg)
    draw.text((106, 155), badge, font=font(22), fill=tone_fg)

    # Heading
    y = 214
    for line in wrap_text(draw, scene["heading"], font(42), W - 220):
        draw.text((88, y), line, font=font(42), fill=NAVY)
        y += 56

    # Body text
    y += 18
    for line in wrap_text(draw, scene["text"], font(30), W - 220):
        draw.text((88, y), line, font=font(30), fill=SLATE)
        y += 44

    # Footer inside card
    footer = f"{lesson['title'].get(lang) or lesson['title']['en']}  •  Cyber Buddy"
    draw.text((88, H - 116), footer, font=font(22), fill=(100, 116, 139))

    img.save(out_png, "PNG")


def fmt_vtt_time(seconds):
    ms_total = int(round(seconds * 1000))
    hrs, ms_total = divmod(ms_total, 3600000)
    mins, ms_total = divmod(ms_total, 60000)
    secs, ms = divmod(ms_total, 1000)
    return f"{hrs:02d}:{mins:02d}:{secs:02d}.{ms:03d}"


def run(cmd):
    subprocess.run(cmd, check=True)


def wav_info(path):
    """(duration, sample_rate, channels) for a valid WAV, else None."""
    try:
        with wave.open(str(path), "rb") as w:
            frames, rate, channels = w.getnframes(), w.getframerate(), w.getnchannels()
            if frames <= 0 or rate <= 0 or channels <= 0:
                return None
            return frames / rate, rate, channels
    except (wave.Error, EOFError, OSError):
        return None


AUDIO_PAD_SECONDS = 0.35


def main():
    parser = argparse.ArgumentParser(description="Build Kids video lessons from the authored scripts")
    parser.add_argument(
        "--manifest",
        default=str(REPO_ROOT / "src/features/kids/video-learning/scripts/kids_video_manifest.json"),
    )
    parser.add_argument("--out-dir", default=str(REPO_ROOT / "public/videos/kids"))
    parser.add_argument("--work-dir", default=str(REPO_ROOT / ".kids_video_work"))
    parser.add_argument("--ffmpeg", default=str(REPO_ROOT / "node_modules/ffmpeg-static/ffmpeg.exe"))
    parser.add_argument(
        "--media-js",
        default=str(REPO_ROOT / "src/features/kids/video-learning/kidsVideoMedia.js"),
    )
    parser.add_argument("--only", default=None, help="Optional lesson id, e.g. kv-3")
    parser.add_argument("--pilot", action="store_true", help="Only lesson kv-1 (pilot workflow)")
    parser.add_argument("--language", choices=("en", "hi", "gu"), help="Only this language")
    parser.add_argument("--audio-root", default=None, help="Folder with generated WAVs (default: config AUDIO_ROOT)")
    parser.add_argument("--no-media-js", action="store_true", help="Do not update kidsVideoMedia.js (pilot output)")
    parser.add_argument("--config", default=None, help="TTS config JSON (default: scripts/tts_config.local.json)")
    parser.add_argument("--ffmpeg-args-debug", action="store_true", help="Print each ffmpeg command")
    args = parser.parse_args()

    from tts_config import load_tts_config

    cfg = load_tts_config(args.config)
    if not Path(args.ffmpeg).exists() and cfg.get("FFMPEG_PATH"):
        args.ffmpeg = cfg["FFMPEG_PATH"]
    audio_root = Path(args.audio_root or cfg["AUDIO_ROOT"])

    manifest = json.loads(Path(args.manifest).read_text(encoding="utf-8"))
    out_dir = Path(args.out_dir)
    work_dir = Path(args.work_dir)
    out_dir.mkdir(parents=True, exist_ok=True)
    work_dir.mkdir(parents=True, exist_ok=True)
    ffmpeg = args.ffmpeg

    media = {}
    for lesson in manifest["lessons"]:
        if args.only and lesson["lessonId"] != args.only:
            continue
        if args.pilot and lesson["lessonId"] != "kv-1":
            continue
        for lang in ("en", "hi", "gu"):
            if args.language and lang != args.language:
                continue
            scenes = lesson["scenes"].get(lang) or []
            if not scenes:
                continue
            lesson_work = work_dir / f"{lesson['lessonId']}-{lang}"
            lesson_work.mkdir(parents=True, exist_ok=True)
            segments = []
            cues = []
            scene_audio = []
            cursor = 0.0
            for i, scene in enumerate(scenes, start=1):
                slide = lesson_work / f"scene_{i}.png"
                seg = lesson_work / f"scene_{i}.mp4"
                render_slide(lesson, lang, scene, i, len(scenes), slide)
                wav = audio_root / lesson["lessonId"] / lang / f"{i:02d}-{scene['sceneId']}.wav"
                info = wav_info(wav)
                if info:
                    # Narration drives the scene length; a short pad avoids an abrupt cut.
                    seconds = round(info[0] + AUDIO_PAD_SECONDS, 3)
                    audio_input = ["-i", str(wav)]
                    audio_filter = ["-af", "loudnorm=I=-17:TP=-1.5:LRA=7,apad"]
                    audio_codec = ["-c:a", "aac", "-b:a", "96k", "-ar", str(info[1]), "-ac", str(info[2])]
                    scene_audio.append(info)
                else:
                    seconds = float(scene["seconds"])
                    audio_input = ["-f", "lavfi", "-i", "anullsrc=r=44100:cl=mono"]
                    audio_filter = []
                    audio_codec = ["-c:a", "aac", "-b:a", "96k"]
                cmd = [
                    ffmpeg, "-y", "-v", "error",
                    "-loop", "1", "-i", str(slide), *audio_input,
                    "-t", f"{seconds:.3f}",
                    "-vf", "scale=1280:720,format=yuv420p", *audio_filter,
                    "-c:v", "libx264", "-preset", "medium", "-crf", "23", "-r", "24",
                    *audio_codec, str(seg),
                ]
                if args.ffmpeg_args_debug:
                    print(" ".join(cmd))
                run(cmd)
                segments.append(seg)
                cues.append((cursor, cursor + seconds, scene["text"]))
                cursor += seconds

            concat_list = lesson_work / "concat.txt"
            concat_list.write_text(
                "\n".join(f"file '{seg.resolve().as_posix()}'" for seg in segments),
                encoding="utf-8",
            )
            out_mp4 = out_dir / f"{lesson['lessonId']}-{lang}.mp4"
            run(
                [
                    ffmpeg, "-y", "-v", "error",
                    "-f", "concat", "-safe", "0", "-i", str(concat_list),
                    "-c", "copy", "-movflags", "+faststart", str(out_mp4),
                ]
            )
            # Validate the assembled file before publishing its metadata.
            run([ffmpeg, "-v", "error", "-i", str(out_mp4), "-f", "null", "-"])
            if out_mp4.stat().st_size <= 0:
                raise RuntimeError(f"empty output: {out_mp4}")

            out_vtt = out_dir / f"{lesson['lessonId']}-{lang}.vtt"
            with out_vtt.open("w", encoding="utf-8") as f:
                f.write("WEBVTT\n\n")
                for i, (start, end, text) in enumerate(cues, start=1):
                    f.write(f"{i}\n{fmt_vtt_time(start)} --> {fmt_vtt_time(end)}\n{text}\n\n")

            media[f"{lesson['lessonId']}:{lang}"] = {
                "videoSource": f"videos/kids/{out_mp4.name}",
                "captionSource": f"videos/kids/{out_vtt.name}",
                "durationSeconds": round(cursor, 2),
                "fileSizeBytes": out_mp4.stat().st_size,
            }
            print(json.dumps({
                "file": out_mp4.name,
                "durationSeconds": round(cursor, 2),
                "fileSizeBytes": out_mp4.stat().st_size,
                "hasAudio": bool(scene_audio),
                "sampleRate": scene_audio[0][1] if scene_audio else None,
                "channels": scene_audio[0][2] if scene_audio else None,
            }, ensure_ascii=False))

    if args.no_media_js:
        print(f"Wrote {len(media)} videos to {out_dir}; kidsVideoMedia.js not updated (--no-media-js)")
        return

    js_lines = [
        "/**",
        " * Generated media metadata for Kids Video Learning.",
        " * Written by scripts/build_kids_videos.py; empty until videos are rendered.",
        " */",
        "export const KIDS_VIDEO_MEDIA = {",
    ]
    for key, value in media.items():
        js_lines.append(
            f"  '{key}': {{ videoSource: '{value['videoSource']}', captionSource: '{value['captionSource']}', "
            f"durationSeconds: {value['durationSeconds']}, fileSizeBytes: {value['fileSizeBytes']} }},"
        )
    js_lines.append("};")
    Path(args.media_js).write_text("\n".join(js_lines) + "\n", encoding="utf-8")
    print(f"wrote {args.media_js} with {len(media)} entries")


if __name__ == "__main__":
    main()
