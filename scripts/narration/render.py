"""Render the curriculum with local Indic Tiny TTS ONNX models and ffmpeg.

Usage: python scripts/narration/render.py /path/to/models [--refresh-intros]
The model directory contains english/, hindi/, and gujarati/ as described in CREDITS.txt.
Install numpy and onnxruntime in the generation environment. Playback needs neither.
"""
import json
import re
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parents[2]
MODELS = Path(sys.argv[1]).resolve()
REFRESH_INTROS = '--refresh-intros' in sys.argv[2:]
sys.path.insert(0, str(MODELS / 'gujarati'))
from indic_tiny_tts import TinyTTSOnnx

LANGUAGES = {'en': 'english', 'hi': 'hindi', 'gu': 'gujarati'}
SPOKEN = {
    'en': ('you pee eye', 'oh tee pee', 'cue ar', 'ess em ess', 'kay why see'),
    'hi': ('यू पी आई', 'ओ टी पी', 'क्यू आर', 'एस एम एस', 'के वाई सी'),
    'gu': ('યુ પી આઈ', 'ઓ ટી પી', 'ક્યૂ આર', 'એસ એમ એસ', 'કે વાય સી'),
}
ACRONYMS = ('UPI', 'OTP', 'QR', 'SMS', 'KYC')
NUMBER_WORDS = {
    'en': ('one nine three zero', 'plus', 'minus', 'cyber crime dot gov dot in'),
    'hi': ('एक नौ तीन शून्य', 'प्लस', 'माइनस', 'साइबर क्राइम डॉट गव डॉट इन'),
    'gu': ('એક નવ ત્રણ શૂન્ય', 'પ્લસ', 'માઇનસ', 'સાયબર ક્રાઇમ ડોટ ગવ ડોટ ઇન'),
}


def spoken_text(text, language):
    for token, spoken in zip(ACRONYMS, SPOKEN[language]):
        text = re.sub(r'\b' + token + r'\b', spoken, text)
    helpline, plus, minus, portal = NUMBER_WORDS[language]
    text = re.sub(r'(?<!\d)(?:1930|१९३०|૧૯૩૦)(?!\d)', helpline, text)
    text = re.sub(r'cybercrime\.gov\.in', portal, text, flags=re.I)
    text = re.sub(r'\+(?=\d)', plus + ' ', text)
    text = re.sub(r'−(?=\d)', minus + ' ', text)
    return re.sub(r'([.!?।])\.+', r'\1', text).replace('→', ', ')



def render_language(item):
    language, scripts = item
    model = TinyTTSOnnx.from_pretrained(str(MODELS / LANGUAGES[language]), threads=2)
    voice = 'male' if REFRESH_INTROS else 'female'
    folder = ROOT / 'public' / 'narration' / language
    folder.mkdir(parents=True, exist_ok=True)
    for i, (key, text) in enumerate(scripts.items()):
        output = folder / (key + '.mp3')
        if output.exists() and not REFRESH_INTROS:
            continue
        audio = model.synthesize(spoken_text(text, language), voice=voice, speed=0.96, seed=10)
        if not audio.size or not np.isfinite(audio).all() or np.max(np.abs(audio)) < 0.01:
            raise ValueError(f'Empty or invalid narration: {language}/{key}')
        # Level each clip consistently and encode speech at 24 kHz mono.
        temp = output.with_suffix('.partial')
        subprocess.run(['ffmpeg', '-nostdin', '-y', '-loglevel', 'error',
                        '-f', 'f32le', '-ar', str(model.sample_rate), '-ac', '1', '-i', 'pipe:0',
                        '-af', 'loudnorm=I=-16:TP=-1.5:LRA=7', '-ar', '24000',
                        '-codec:a', 'libmp3lame', '-b:a', '48k', '-f', 'mp3', str(temp)],
                       input=audio.astype('<f4').tobytes(), check=True)
        temp.replace(output)
        if i % 50 == 0:
            print(f'{language}: {i+1}/{len(scripts)}', flush=True)


if __name__ == '__main__':
    args = ['node', 'scripts/narration/catalog.mjs']
    if REFRESH_INTROS:
        args.append('--intros')
    catalog = json.loads(subprocess.check_output(args, cwd=ROOT))
    with ThreadPoolExecutor(max_workers=3) as pool:
        list(pool.map(render_language, catalog.items()))
    index_path = ROOT / 'src/utils/narrationIndex.json'
    index = json.loads(index_path.read_text()) if REFRESH_INTROS else {}
    for lang, lines in catalog.items():
        index[lang] = list(dict.fromkeys([*index.get(lang, []), *lines]))
    index_path.write_text(json.dumps(index, separators=(',', ':')) + '\n')
