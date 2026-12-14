#!/usr/bin/env python3
"""
Validate generated Kids video media with ffprobe and FFmpeg.

Checks per MP4/VTT pair:
  - the MP4 has an audio stream (AAC) and a 1280x720 H.264 video stream
  - audio is not silent (FFmpeg volumedetect)
  - audio, video and container durations agree within a tolerance
  - the audio sample rate is the expected one (when requested)
  - WebVTT cues are monotonic, non-overlapping, within the media duration,
    have the expected scene count and carry the exact manifest text
  - Hindi / Gujarati cue text contains the expected script characters

Usage:
  python validate_kids_video_media.py --dir .kids_video_pilot --require-audio --expect-sample-rate 24000
  python validate_kids_video_media.py --dir public/videos/kids --allow-silent
"""
import argparse
import json
import re
import subprocess
import sys
from pathlib import Path

from tts_config import HERE, load_tts_config

MANIFEST = HERE / "kids_video_manifest.json"
NAME_RE = re.compile(r"^(kv-\d+)-(en|hi|gu)\.mp4$")
SCRIPT_RANGES = {"hi": "\u0900-\u097F", "gu": "\u0A80-\u0AFF", "en": "A-Za-z"}


def vtt_time(value):
    m = re.match(r"^(\d{2}):(\d{2}):(\d{2})\.(\d{3})$", value.strip())
    if not m:
        return None
    h, mi, s, ms = map(int, m.groups())
    if mi >= 60 or s >= 60:
        return None
    return h * 3600 + mi * 60 + s + ms / 1000


def parse_vtt(text):
    cues = []
    lines = text.replace("\r\n", "\n").split("\n")
    i = 0
    while i < len(lines):
        line = lines[i].strip()
        if "-->" in line:
            parts = [p.strip().split()[0] for p in line.split("-->")]
            start, end = (vtt_time(parts[0]), vtt_time(parts[1])) if len(parts) == 2 else (None, None)
            body = []
            i += 1
            while i < len(lines) and lines[i].strip():
                body.append(lines[i].strip())
                i += 1
            cues.append({"start": start, "end": end, "text": " ".join(body)})
        else:
            i += 1
    return cues


def probe(ffprobe, path):
    proc = subprocess.run(
        [ffprobe, "-v", "error", "-show_streams", "-show_format", "-of", "json", str(path)],
        capture_output=True, text=True, encoding="utf-8", errors="replace",
    )
    if proc.returncode != 0:
        raise RuntimeError(proc.stderr.strip()[:400])
    return json.loads(proc.stdout)


def max_volume(ffmpeg, path):
    proc = subprocess.run(
        [ffmpeg, "-hide_banner", "-i", str(path), "-af", "volumedetect", "-f", "null", "-"],
        capture_output=True, text=True, encoding="utf-8", errors="replace",
    )
    m = re.search(r"max_volume:\s*(-?[\d.]+) dB", proc.stderr)
    mean = re.search(r"mean_volume:\s*(-?[\d.]+) dB", proc.stderr)
    return (float(m.group(1)) if m else None, float(mean.group(1)) if mean else None)


def validate_one(mp4, manifest, cfg, args):
    problems = []
    name = mp4.name
    match = NAME_RE.match(name)
    if not match:
        return {"file": name, "result": "SKIP", "problems": ["name does not match kv-N-lang.mp4"]}
    lesson_id, lang = match.group(1), match.group(2)

    vtt = mp4.with_suffix(".vtt")
    if not vtt.exists():
        problems.append("missing WebVTT file")

    data = probe(cfg["FFPROBE_PATH"], mp4)
    streams = data.get("streams", [])
    audio = next((s for s in streams if s.get("codec_type") == "audio"), None)
    video = next((s for s in streams if s.get("codec_type") == "video"), None)
    fmt = data.get("format", {})

    if not audio:
        problems.append("no audio stream")
    if not video:
        problems.append("no video stream")
    if video:
        if video.get("codec_name") != "h264":
            problems.append(f"video codec {video.get('codec_name')} != h264")
        if (video.get("width"), video.get("height")) != (1280, 720):
            problems.append(f"resolution {video.get('width')}x{video.get('height')} != 1280x720")
        if video.get("r_frame_rate") != "24/1":
            problems.append(f"frame rate {video.get('r_frame_rate')} != 24/1")
        if video.get("pix_fmt") != "yuv420p":
            problems.append(f"pixel format {video.get('pix_fmt')} != yuv420p")

    sample_rate = int(audio.get("sample_rate", 0)) if audio else None
    channels = int(audio.get("channels", 0)) if audio else None
    if audio and audio.get("codec_name") != "aac":
        problems.append(f"audio codec {audio.get('codec_name')} != aac")
    if audio and args.expect_sample_rate and sample_rate != args.expect_sample_rate:
        problems.append(f"sample rate {sample_rate} != {args.expect_sample_rate}")

    durations = {}
    if fmt.get("duration"):
        durations["container"] = float(fmt["duration"])
    if video and video.get("duration"):
        durations["video"] = float(video["duration"])
    if audio and audio.get("duration"):
        durations["audio"] = float(audio["duration"])
    if len(durations) >= 2:
        values = list(durations.values())
        if max(values) - min(values) > args.tolerance:
            problems.append(f"duration mismatch {durations}")

    peak, mean = max_volume(cfg["FFMPEG_PATH"], mp4)
    if not args.allow_silent:
        if peak is None or peak < -45.0:
            problems.append(f"audio is silent (max_volume={peak} dB)")

    scenes = []
    for entry in manifest["lessons"]:
        if entry["lessonId"] == lesson_id:
            scenes = entry["scenes"].get(lang) or []
    cues = parse_vtt(vtt.read_text(encoding="utf-8")) if vtt.exists() else []
    if scenes and len(cues) != len(scenes):
        problems.append(f"{len(cues)} cues != {len(scenes)} scenes")
    last_end = -1.0
    media_duration = durations.get("container") or durations.get("video") or 0
    script_re = re.compile(f"[{SCRIPT_RANGES[lang]}]")
    script_hits = 0
    for i, cue in enumerate(cues):
        if cue["start"] is None or cue["end"] is None or cue["start"] >= cue["end"]:
            problems.append(f"cue {i + 1}: invalid timing")
            continue
        if cue["start"] < last_end - 0.01:
            problems.append(f"cue {i + 1}: overlaps previous cue")
        if media_duration and cue["end"] > media_duration + 0.5:
            problems.append(f"cue {i + 1}: ends after media ({cue['end']:.2f} > {media_duration:.2f})")
        last_end = cue["end"]
        if i < len(scenes) and " ".join(cue["text"].split()) != " ".join(scenes[i]["text"].split()):
            problems.append(f"cue {i + 1}: text differs from manifest")
        script_hits += len(script_re.findall(cue["text"]))

    if cues and script_hits == 0:
        problems.append(f"no {lang} script characters found in captions")

    return {
        "file": name,
        "lang": lang,
        "duration": round(media_duration, 2),
        "sizeKB": round(mp4.stat().st_size / 1024, 1),
        "audio": bool(audio),
        "sampleRate": sample_rate,
        "channels": channels,
        "maxVolumeDb": peak,
        "meanVolumeDb": mean,
        "cues": len(cues),
        "result": "PASS" if not problems else "FAIL",
        "problems": problems,
    }


def main():
    parser = argparse.ArgumentParser(description="Validate Kids video media")
    parser.add_argument("--dir", default=None, help="Directory with kv-*-lang.mp4/.vtt files")
    parser.add_argument("--manifest", default=str(MANIFEST))
    parser.add_argument("--expect-sample-rate", type=int, default=None)
    parser.add_argument("--tolerance", type=float, default=0.35, help="Max A/V duration difference (s)")
    parser.add_argument("--require-audio", action="store_true", help="Fail on silent audio")
    parser.add_argument("--allow-silent", action="store_true", help="Allow the silent fallback videos")
    parser.add_argument("--config", default=None)
    args = parser.parse_args()

    if args.require_audio and args.allow_silent:
        raise SystemExit("Use either --require-audio or --allow-silent, not both.")
    if not args.require_audio and not args.allow_silent:
        args.require_audio = True
    args.allow_silent = not args.require_audio

    cfg = load_tts_config(args.config)
    folder = Path(args.dir or cfg["VIDEO_OUT_DIR"])
    manifest = json.loads(Path(args.manifest).read_text(encoding="utf-8"))

    files = sorted(p for p in folder.glob("kv-*-*.mp4"))
    if not files:
        raise SystemExit(f"No kv-*-*.mp4 files in {folder}")

    rows = []
    for mp4 in files:
        try:
            rows.append(validate_one(mp4, manifest, cfg, args))
        except Exception as exc:
            rows.append({"file": mp4.name, "result": "FAIL", "problems": [f"{type(exc).__name__}: {exc}"]})

    print(f"\n{'file':<20}{'dur':>7}{'size':>8}{'audio':>7}{'rate':>7}{'ch':>3}{'max dB':>8}{'cues':>6}  result")
    print("-" * 82)
    for r in rows:
        print(
            f"{r['file']:<20}{r.get('duration', ''):>7}{r.get('sizeKB', ''):>8}"
            f"{str(r.get('audio', '')):>7}{str(r.get('sampleRate', '')):>7}{str(r.get('channels', '')):>3}"
            f"{str(r.get('maxVolumeDb', '')):>8}{r.get('cues', ''):>6}  {r['result']}"
        )
        for p in r.get("problems", []):
            print(f"    - {p}")

    failed = [r for r in rows if r["result"] == "FAIL"]
    print(f"\n{len(rows) - len(failed)}/{len(rows)} passed")
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
