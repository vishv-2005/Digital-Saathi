# Kids Video Learning TTS Pipeline

Scene-level narration for the Kids video lessons, then assembly into captioned MP4s.

## Engines

| Language | Engine | Config |
|---|---|---|
| English (`en`) | Mithi v2 Flash | `MITHI_MODEL_DIR`, `MITHI_PYTHON` |
| Hindi (`hi`) | Mithi v2 Flash | same |
| Gujarati (`gu`) | Indic Tiny TTS + Vocos (pinned) | `GUJARATI_MODEL_DIR`, `GUJARATI_PYTHON`, `VOCODER_MODEL_DIR` |

The Gujarati model is `sulabhkatiyar/indic-tiny-tts-gujarati` at revision
`95992eb98bdf0c1c173752f26783410747a9e724` with the `charactr/vocos-mel-24khz`
vocoder. It is reused, never retrained, and the Elderly module is not modified.

## Mithi v2 Flash: inspected interface

Mithi lives outside this repository. The interface below was read from its own
`README.md` and `run.py` (not guessed):

- CLI: `python run.py --text "..." --lang hi --voice charvi --out out.wav [--device cpu] [--threads 4]`
- Python: `from run import Mithi; tts = Mithi(model_dir, device="cpu");`
  `audio = tts.synthesize(text, lang="hi", voice="charvi"); tts.save(audio, "out.wav")`
- Output: 24 kHz mono WAV (`PCM_16`).
- Languages: `hi en bn gu kn ml mr or pa ta te`. Voices: `satvik anirban nakul vasant siddhant` (male),
  `charvi ahana vaidehi malini jahnavi` (female).
- Dependencies are installed in the Mithi environment, not in this project.

## Configuration

No machine path is hardcoded in committed code. Values come from environment
variables, then `scripts/tts_config.local.json` (git-ignored), then defaults.
See `tts_config.example.json`.

| Key | Meaning |
|---|---|
| `MITHI_MODEL_DIR` | Folder containing Mithi `run.py`, `config.json` and weights |
| `MITHI_PYTHON` | Python executable of the Mithi environment |
| `MITHI_DEVICE` | `cpu` or `cuda` |
| `MITHI_VOICE` | Voice id, e.g. `charvi` |
| `MITHI_THREADS` | CPU threads |
| `GUJARATI_MODEL_DIR` | Indic Tiny TTS model folder (optional) |
| `GUJARATI_PYTHON` | Python executable with `indic_tiny_tts` (optional) |
| `VOCODER_MODEL_DIR` | Vocos vocoder folder (optional) |
| `FFMPEG_PATH` / `FFPROBE_PATH` | Media binaries used for generation/validation |
| `AUDIO_ROOT` | Where scene WAVs are cached (default `.kids_video_audio`) |
| `VIDEO_OUT_DIR` | Where final videos go (default `public/videos/kids`) |

`ffmpeg`/`ffprobe` are development-only binaries. They are installed in
`node_modules` with `--no-save` and are not project dependencies.

## Setup

1. Install Mithi separately (weights stay outside this repo; do not commit them).
2. Point `MITHI_MODEL_DIR` and `MITHI_PYTHON` at that installation in
   `scripts/tts_config.local.json` or the environment.
3. Optional Gujarati: set `GUJARATI_MODEL_DIR`, `GUJARATI_PYTHON` and
   `VOCODER_MODEL_DIR`.

No model weights and no TTS packages are added to this repository or to
`package.json`.

## Commands

```powershell
# Export the authored scripts to JSON (automatic when stale)
node src/features/kids/video-learning/scripts/export_kids_video_manifest.mjs

# Pilot audio: lesson 1, every language (Gujarati reports if unavailable)
python src/features/kids/video-learning/scripts/generate_kids_audio.py --pilot

# Pilot videos into a separate folder (existing silent videos are untouched)
python src/features/kids/video-learning/scripts/build_kids_videos.py --pilot --language en --out-dir .kids_video_pilot --work-dir .kids_video_pilot_work --no-media-js
python src/features/kids/video-learning/scripts/build_kids_videos.py --pilot --language hi --out-dir .kids_video_pilot --work-dir .kids_video_pilot_work --no-media-js

# Validate the pilot
python src/features/kids/video-learning/scripts/validate_kids_video_media.py --dir .kids_video_pilot --require-audio --expect-sample-rate 24000

# Full generation (only after the pilot passes)
python src/features/kids/video-learning/scripts/generate_kids_audio.py
python src/features/kids/video-learning/scripts/build_kids_videos.py
python src/features/kids/video-learning/scripts/validate_kids_video_media.py --dir public/videos/kids --require-audio --expect-sample-rate 24000
```

Options: `--lesson kv-3`, `--language hi`, `--pilot`, `--force` (ignore cache),
`--require-gujarati`, `--config <json>`.

## Output layout

```
.kids_video_audio/kv-1/en/01-s1-intro.wav   # cached scene narration
.kids_video_audio/kv-1/hi/...
.kids_video_audio/_reports/                  # bridge job/result JSON
.kids_video_pilot/kv-1-en.mp4 + .vtt         # pilot output (git-ignored)
public/videos/kids/kv-1-en.mp4 + .vtt        # production output
```

Caching: a scene WAV is reused when it parses as a valid non-empty WAV;
`--force` regenerates it. Captions keep the exact script text and are timed from
the real audio durations; the scene length is `audio duration + 0.35 s`.

## Status on this machine

- Mithi v2 Flash: available (CPU); English and Hindi narration generated for all 8 lessons.
- Gujarati: available. `D:\DigitalSaathi\models\gu_tts_model` (pinned revision, ONNX
  release) plus the Vocos cache; configured in the git-ignored local config. All 24
  Kids videos (8 lessons × en/hi/gu) are narrated and validated at 24 kHz.

Model weights stay outside the repository and are never committed.
