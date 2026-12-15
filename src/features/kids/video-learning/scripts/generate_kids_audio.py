#!/usr/bin/env python3
"""
Generate scene-level narration WAV files for Kids Video Learning.

Engines:
  en, hi -> Mithi v2 Flash            (MITHI_PYTHON / MITHI_MODEL_DIR)
  gu     -> Indic Tiny TTS + Vocos    (GUJARATI_PYTHON / GUJARATI_MODEL_DIR / VOCODER_MODEL_DIR)

The narration text is taken verbatim from kidsVideoScripts.js (through the
generated manifest) and is never rewritten. Existing valid WAVs are reused unless
--force is given.

Examples:
  python generate_kids_audio.py --pilot
  python generate_kids_audio.py --lesson kv-3 --language hi
  python generate_kids_audio.py --force --language en
"""
import argparse
import json
import subprocess
import sys
import time
import wave
from pathlib import Path

from tts_config import HERE, REPO_ROOT, load_tts_config, require

MANIFEST = HERE / "kids_video_manifest.json"
EXPORTER = HERE / "export_kids_video_manifest.mjs"
MITHI_BRIDGE = HERE / "mithi_tts_bridge.py"
GUJARATI_BRIDGE = HERE / "gujarati_tts_bridge.py"
SCRIPTS_SOURCE = REPO_ROOT / "src/features/kids/video-learning/kidsVideoScripts.js"
LANGUAGES = ("en", "hi", "gu")


def ensure_manifest(cfg, force=False):
    stale = (
        not MANIFEST.exists()
        or MANIFEST.stat().st_mtime < SCRIPTS_SOURCE.stat().st_mtime
    )
    if force or stale:
        subprocess.run([str(cfg.get("NODE_BIN") or "node"), str(EXPORTER)], cwd=str(REPO_ROOT), check=True)
    return json.loads(MANIFEST.read_text(encoding="utf-8"))


def wav_info(path):
    """Return (duration, sample_rate, channels) for a valid WAV, else None."""
    try:
        with wave.open(str(path), "rb") as w:
            frames, rate, channels = w.getnframes(), w.getframerate(), w.getnchannels()
            if frames <= 0 or rate <= 0 or channels <= 0:
                return None
            return frames / rate, rate, channels
    except (wave.Error, EOFError, OSError):
        return None


def normalize_lesson_id(value):
    if value is None:
        return None
    value = str(value).strip()
    if value.startswith("kv-"):
        return value
    if value.isdigit():
        return f"kv-{value}"
    raise SystemExit(f"Unknown lesson '{value}'. Use kv-1..kv-8 or 1..8.")


def collect_jobs(manifest, cfg, lesson=None, language=None, pilot=False, force=False):
    audio_root = Path(cfg["AUDIO_ROOT"])
    jobs = []
    for entry in manifest["lessons"]:
        lesson_id = entry["lessonId"]
        if pilot and lesson_id != "kv-1":
            continue
        if lesson and lesson_id != lesson:
            continue
        for lang in LANGUAGES:
            if language and lang != language:
                continue
            scenes = entry["scenes"].get(lang) or []
            for index, scene in enumerate(scenes, start=1):
                out = audio_root / lesson_id / lang / f"{index:02d}-{scene['sceneId']}.wav"
                info = wav_info(out)
                jobs.append({
                    "lessonId": lesson_id,
                    "language": lang,
                    "sceneId": scene["sceneId"],
                    "text": scene["text"],
                    "out": str(out),
                    "cached": info is not None and not force,
                    "existing": info,
                })
    return jobs


def run_bridge(cfg, bridge, python_bin, jobs, payload_extra, work_dir):
    if not jobs:
        return []
    work_dir.mkdir(parents=True, exist_ok=True)
    stamp = int(time.time() * 1000)
    jobs_file = work_dir / f"jobs-{stamp}.json"
    results_file = work_dir / f"results-{stamp}.json"
    payload = {"jobs": [{k: j[k] for k in ("lessonId", "language", "sceneId", "text", "out")} for j in jobs]}
    payload.update(payload_extra)
    jobs_file.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")

    cmd = [python_bin, str(bridge), "--jobs", str(jobs_file), "--results", str(results_file)]
    proc = subprocess.run(cmd, cwd=str(HERE), capture_output=True, text=True, encoding="utf-8", errors="replace")
    if proc.returncode != 0:
        print(proc.stderr[-4000:], file=sys.stderr)
        raise SystemExit(f"TTS bridge failed ({Path(bridge).name}) with exit code {proc.returncode}")
    return json.loads(results_file.read_text(encoding="utf-8"))


def print_summary(rows, unavailable):
    generated = [r for r in rows if r.get("ok")]
    failed = [r for r in rows if not r.get("ok")]
    print("\n=== Audio generation summary ===")
    for r in generated:
        print(
            f"  OK   {r['lessonId']} [{r['language']}] {r['sceneId']}: "
            f"{r['durationSeconds']}s audio in {r['elapsedSeconds']}s"
        )
    for r in failed:
        print(f"  FAIL {r['lessonId']} [{r['language']}] {r['sceneId']}: {r.get('error')}")
    if unavailable:
        print(f"  UNAVAILABLE: {', '.join(unavailable)}")
    print(f"  Generated: {len(generated)} | Failed: {len(failed)}")
    return 1 if failed else 0


def main():
    parser = argparse.ArgumentParser(description="Generate Kids video narration WAVs")
    parser.add_argument("--lesson", help="kv-1..kv-8 (or 1..8)")
    parser.add_argument("--language", choices=LANGUAGES, help="Only this language")
    parser.add_argument("--pilot", action="store_true", help="Only lesson kv-1, all languages")
    parser.add_argument("--force", action="store_true", help="Regenerate even when cached audio is valid")
    parser.add_argument("--require-gujarati", action="store_true", help="Fail when the Gujarati pipeline is unavailable")
    parser.add_argument("--config", help="Path to a JSON config (default: scripts/tts_config.local.json)")
    parser.add_argument("--manifest", action="store_true", help="Force re-export of the script manifest")
    args = parser.parse_args()

    cfg = load_tts_config(args.config)
    lesson = normalize_lesson_id(args.lesson)
    manifest = ensure_manifest(cfg, force=args.manifest)
    jobs = collect_jobs(manifest, cfg, lesson=lesson, language=args.language, pilot=args.pilot, force=args.force)

    if not jobs:
        raise SystemExit("No scenes matched the requested filters.")

    work_dir = Path(cfg["AUDIO_ROOT"]) / "_reports"
    pending_mithi = [j for j in jobs if j["language"] in ("en", "hi") and not j["cached"]]
    pending_gu = [j for j in jobs if j["language"] == "gu" and not j["cached"]]
    cached = [j for j in jobs if j["cached"]]

    print(f"Manifest: {MANIFEST}")
    print(f"Scenes selected: {len(jobs)} | cached: {len(cached)} | Mithi: {len(pending_mithi)} | Gujarati: {len(pending_gu)}")

    rows = []
    if pending_mithi:
        require(cfg, ["MITHI_MODEL_DIR", "MITHI_PYTHON"])
        rows += run_bridge(
            cfg,
            MITHI_BRIDGE,
            cfg["MITHI_PYTHON"],
            pending_mithi,
            {
                "model_dir": cfg["MITHI_MODEL_DIR"],
                "device": cfg["MITHI_DEVICE"],
                "voice": cfg["MITHI_VOICE"],
                "threads": cfg["MITHI_THREADS"],
            },
            work_dir,
        )

    unavailable = []
    if pending_gu:
        missing = [k for k in ("GUJARATI_MODEL_DIR", "GUJARATI_PYTHON") if not cfg.get(k)]
        if missing:
            unavailable.append(f"Gujarati TTS (missing {', '.join(missing)})")
            if args.require_gujarati:
                raise SystemExit("Gujarati TTS is required but not configured: " + ", ".join(missing))
        else:
            payload = {"model_dir": cfg["GUJARATI_MODEL_DIR"], "vocoder_dir": cfg["VOCODER_MODEL_DIR"]}
            rows += run_bridge(cfg, GUJARATI_BRIDGE, cfg["GUJARATI_PYTHON"], pending_gu, payload, work_dir)

    for job in cached:
        print(f"  CACHE {job['lessonId']} [{job['language']}] {job['sceneId']}: {job['existing'][0]:.2f}s")

    code = print_summary(rows, unavailable)
    sys.exit(code)


if __name__ == "__main__":
    main()
