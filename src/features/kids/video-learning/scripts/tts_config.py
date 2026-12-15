#!/usr/bin/env python3
"""
Configuration loader for the Kids TTS pipeline.

Values are read from, in order of precedence:
  1. environment variables (MITHI_MODEL_DIR, MITHI_PYTHON, ...)
  2. a local JSON config (default: scripts/tts_config.local.json, git-ignored)
  3. the defaults below

No machine-specific absolute path is required by the committed code; the local
config (or environment) supplies it. Relative paths resolve against the repo root.
"""
import json
import os
from pathlib import Path

HERE = Path(__file__).resolve().parent
REPO_ROOT = HERE.parents[4]

DEFAULTS = {
    "MITHI_MODEL_DIR": "",
    "MITHI_PYTHON": "",
    "MITHI_DEVICE": "cpu",
    "MITHI_VOICE": "charvi",
    "MITHI_THREADS": "4",
    "GUJARATI_MODEL_DIR": "",
    "VOCODER_MODEL_DIR": "",
    "GUJARATI_PYTHON": "",
    "FFMPEG_PATH": "ffmpeg",
    "FFPROBE_PATH": "ffprobe",
    "NODE_BIN": "node",
    "AUDIO_ROOT": ".kids_video_audio",
    "VIDEO_OUT_DIR": "public/videos/kids",
}


def resolve_path(value):
    """Resolve a configured path: empty stays empty, relative goes under the repo root."""
    if not value:
        return ""
    p = Path(value)
    return str(p if p.is_absolute() else REPO_ROOT / p)


def load_tts_config(path=None):
    cfg = dict(DEFAULTS)
    local = Path(path) if path else HERE / "tts_config.local.json"
    if local.exists():
        try:
            saved = json.loads(local.read_text(encoding="utf-8"))
            cfg.update({k: v for k, v in saved.items() if v not in (None, "")})
        except (OSError, json.JSONDecodeError) as exc:
            raise SystemExit(f"Cannot read config {local}: {exc}")
    for key in DEFAULTS:
        env = os.environ.get(key)
        if env:
            cfg[key] = env
    for key in ("MITHI_MODEL_DIR", "MITHI_PYTHON", "GUJARATI_MODEL_DIR", "VOCODER_MODEL_DIR",
                "GUJARATI_PYTHON", "FFMPEG_PATH", "FFPROBE_PATH", "NODE_BIN",
                "AUDIO_ROOT", "VIDEO_OUT_DIR"):
        if cfg[key] and key not in ("NODE_BIN", "FFMPEG_PATH", "FFPROBE_PATH") or (
            cfg[key] and (os.sep in str(cfg[key]) or "/" in str(cfg[key]))
        ):
            cfg[key] = resolve_path(cfg[key])
    cfg["_config_file"] = str(local)
    return cfg


def require(cfg, keys):
    missing = [k for k in keys if not cfg.get(k)]
    if missing:
        raise SystemExit(
            "Missing TTS configuration: " + ", ".join(missing) +
            f"\nSet them in {cfg['_config_file']} or as environment variables."
        )
