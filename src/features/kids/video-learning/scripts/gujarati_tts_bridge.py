#!/usr/bin/env python3
"""
Runs inside the pinned Gujarati TTS environment (GUJARATI_PYTHON).

Mirrors the TTS portion of the existing Elderly pipeline
(src/features/elderly/video-learning/scripts/generate_gu_p0_videos.py) without
modifying it:

    from indic_tiny_tts import TinyTTSOnnx
    model = TinyTTSOnnx.from_pretrained(model_dir, threads=2)
    audio = model.synthesize(text, voice="female", speed=0.94, seed=10)

Model: sulabhkatiyar/indic-tiny-tts-gujarati @ 95992eb98bdf0c1c173752f26783410747a9e724
Vocoder: charactr/vocos-mel-24khz (VOCODER_MODEL_DIR)

This runs against the ONNX release of the model (the `indic_tiny_tts` package
ships inside the model folder), so it needs only onnxruntime + numpy. The
release bundles its own vocoder; VOCODER_MODEL_DIR is optional.

Usage:
    python gujarati_tts_bridge.py --jobs jobs.json --results results.json
"""
import argparse
import json
import sys
import time
import wave
from pathlib import Path


def write_wav(path, audio, sample_rate):
    """Write float32 [-1, 1] audio as 16-bit PCM WAV without extra dependencies."""
    import numpy as np
    pcm = (np.clip(audio, -1.0, 1.0) * 32767.0).astype("<i2")
    path.parent.mkdir(parents=True, exist_ok=True)
    with wave.open(str(path), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(int(sample_rate))
        w.writeframes(pcm.tobytes())


def main():
    parser = argparse.ArgumentParser(description="Gujarati Indic Tiny TTS bridge")
    parser.add_argument("--jobs", required=True)
    parser.add_argument("--results", required=True)
    args = parser.parse_args()

    payload = json.loads(Path(args.jobs).read_text(encoding="utf-8"))
    sys.path.insert(0, payload["model_dir"])

    from indic_tiny_tts import TinyTTSOnnx  # same interface as the Elderly generator

    model = TinyTTSOnnx.from_pretrained(payload["model_dir"], threads=int(payload.get("threads") or 2))
    results = []

    for job in payload["jobs"]:
        started = time.time()
        record = {
            "lessonId": job["lessonId"],
            "language": "gu",
            "sceneId": job["sceneId"],
            "out": job["out"],
        }
        try:
            audio = model.synthesize(job["text"], voice="female", speed=0.94, seed=10)
            sample_rate = int(getattr(model, "sample_rate", 24000))
            write_wav(Path(job["out"]), audio, sample_rate)
            record.update({
                "ok": True,
                "sampleRate": sample_rate,
                "durationSeconds": round(len(audio) / sample_rate, 3),
                "elapsedSeconds": round(time.time() - started, 2),
            })
        except Exception as exc:
            record.update({"ok": False, "error": f"{type(exc).__name__}: {exc}"})
        results.append(record)
        print(json.dumps(record, ensure_ascii=False), file=sys.stderr, flush=True)

    Path(args.results).write_text(json.dumps(results, ensure_ascii=False, indent=2), encoding="utf-8")


if __name__ == "__main__":
    main()
