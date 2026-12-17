"""Render one assistant reply from stdin as MP3 on stdout, without a temporary file."""
import subprocess
import sys
from pathlib import Path

from render import load_voice, synthesize

models, language = sys.argv[1:]
text = sys.stdin.buffer.read().decode('utf-8')
model = load_voice(Path(models), language)
audio = synthesize(model, text, language)
subprocess.run([
    'ffmpeg', '-nostdin', '-loglevel', 'error', '-f', 'f32le', '-ar', str(model.sample_rate),
    '-ac', '1', '-i', 'pipe:0', '-af', 'loudnorm=I=-16:TP=-1.5:LRA=7',
    '-ar', '24000', '-codec:a', 'libmp3lame', '-b:a', '64k', '-f', 'mp3', 'pipe:1',
], input=audio.astype('<f4').tobytes(), check=True)
