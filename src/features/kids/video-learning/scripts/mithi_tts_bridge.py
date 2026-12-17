#!/usr/bin/env python3
"""
Runs inside the Mithi v2 Flash environment (MITHI_PYTHON).

Loads the model once through its published Python API and synthesizes a batch of
scene texts to WAV files. The interface is the one documented by the Mithi
installation:

    from run import Mithi
    tts = Mithi(model_dir, device="cpu")
    audio = tts.synthesize(text, lang="hi", voice="charvi")
    tts.save(audio, "out.wav")

Usage:
    python mithi_tts_bridge.py --jobs jobs.json --results results.json
"""
import argparse
import json
import sys
import time
from pathlib import Path


def main():
    parser = argparse.ArgumentParser(description="Mithi v2 Flash batch TTS bridge")
    parser.add_argument("--jobs", required=True, help="JSON with model_dir, device, voice, threads and jobs")
    parser.add_argument("--results", required=True, help="Where to write the JSON results")
    args = parser.parse_args()

    payload = json.loads(Path(args.jobs).read_text(encoding="utf-8"))
    model_dir = payload["model_dir"]
    sys.path.insert(0, model_dir)

    import torch
    if payload.get("threads"):
        torch.set_num_threads(int(payload["threads"]))

    from run import Mithi  # noqa: E402  (the installation's published entry point)

    tts = Mithi(model_dir, device=payload.get("device") or "cpu")
    voice = payload.get("voice") or "charvi"
    results = []

    for job in payload["jobs"]:
        started = time.time()
        record = {
            "lessonId": job["lessonId"],
            "language": job["language"],
            "sceneId": job["sceneId"],
            "out": job["out"],
        }
        try:
            audio = tts.synthesize(job["text"], lang=job["language"], voice=voice)
            out = Path(job["out"])
            out.parent.mkdir(parents=True, exist_ok=True)
            tts.save(audio, str(out))
            record.update({
                "ok": True,
                "sampleRate": 24000,
                "durationSeconds": round(len(audio) / 24000, 3),
                "elapsedSeconds": round(time.time() - started, 2),
            })
        except Exception as exc:  # report per scene, keep the batch going
            record.update({"ok": False, "error": f"{type(exc).__name__}: {exc}"})
        results.append(record)
        print(json.dumps(record, ensure_ascii=False), file=sys.stderr, flush=True)

    Path(args.results).write_text(json.dumps(results, ensure_ascii=False, indent=2), encoding="utf-8")


if __name__ == "__main__":
    main()
