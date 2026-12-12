# Digital Saathi Phase 9 — Reproducible Media Production Pipeline

## 1. Environment & Dependencies
- **Python**: `3.11` (isolated venv, e.g. `/tmp/gu_tts_venv`)
- **Python packages**: `numpy`, `onnxruntime`, `pillow`, `huggingface_hub`
- **Media tools**: `ffmpeg 8.1.1`, `ffprobe 8.1.1`
- **Gujarati font**: `/System/Library/Fonts/Supplemental/Gujarati Sangam MN.ttc`
- **English/Hindi macOS voices**: `say -v Rishi` (`en_IN`), `say -v Lekha` (`hi_IN`)

## 2. Gujarati TTS Model & License
- **Model**: `sulabhkatiyar/indic-tiny-tts-gujarati`
- **Pinned Revision**: `95992eb98bdf0c1c173752f26783410747a9e724`
- **Voice**: `female` (AI4Bharat Rasa Gujarati)
- **License**: **CC BY 4.0** (`https://creativecommons.org/licenses/by/4.0/`), Vocoder: `charactr/vocos-mel-24khz` (**MIT**)
- **Audio Normalization**: `ffmpeg` `loudnorm=I=-17:TP=-1.5:LRA=7`, AAC `96k` mono `44100 Hz`
- **Video Encoding**: `1280×720` H.264 (`yuv420p`, `crf 23`, `24 fps`, `-movflags +faststart`)

## 3. Reproducible Setup & Pilot Command
```bash
python3 -m venv /tmp/gu_tts_venv
/tmp/gu_tts_venv/bin/pip install numpy onnxruntime pillow huggingface_hub
/tmp/gu_tts_venv/bin/python -c "
from huggingface_hub import snapshot_download
snapshot_download(
    'sulabhkatiyar/indic-tiny-tts-gujarati',
    revision='95992eb98bdf0c1c173752f26783410747a9e724',
    local_dir='/tmp/gu_tts_model',
    allow_patterns=['indic_tiny_tts/*', 'onnx/*', 'assets/*', 'config.json', 'LICENSE.md', 'MANIFEST.json']
)
"

# Isolated pilot check (does not overwrite public/videos/elderly/):
/tmp/gu_tts_venv/bin/python src/features/elderly/video-learning/scripts/generate_gu_p0_videos.py \
  --out-dir /tmp/gu_repro_out --work-dir /tmp/gu_repro_work --model-dir /tmp/gu_tts_model --pilot
```

## 4. Technical Validation Commands
```bash
ffprobe -v error -show_streams -show_format -of json public/videos/elderly/vl-safe-upi-gu.mp4
ffmpeg -v error -i public/videos/elderly/vl-safe-upi-gu.mp4 -f null -
node --test src/features/elderly/video-learning/tests/videoLearning.test.js
```
