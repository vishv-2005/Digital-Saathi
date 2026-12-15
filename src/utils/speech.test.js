import assert from 'node:assert/strict';
import { statSync } from 'node:fs';
import { test, afterEach } from 'node:test';
import { scriptsFor } from '../../scripts/narration/catalog.mjs';
import index from './narrationIndex.json' with { type: 'json' };
import { GUIDE_COPY, guideNarration } from '../features/elderly/guideCopy.js';
import { getPhoneCopy } from '../features/elderly/smartphone/copy.js';
import {
  createSpeechRecognition,
  isSpeechRecognitionSupported,
  speakText,
  stopSpeaking,
  isSpeechSupported,
} from './speech.js';

afterEach(() => {
  stopSpeaking();
  delete globalThis.window;
});

function mediaBrowser() {
  const instances = [];
  globalThis.window = {
    Audio: class {
      constructor() { instances.push(this); this.urls = []; }
      play() { this.urls.push(this.src); return Promise.resolve(); }
      pause() { this.paused = true; }
      removeAttribute() {}
      load() {}
    },
  };
  return instances;
}

for (const lang of ['en','hi','gu']) {
  test(lang + ' published narration matches the current curriculum', () => {
    const scripts = scriptsFor(lang);
    const published = new Set(index[lang]);
    for (const [key, text] of Object.entries(scripts)) {
      if (lang === 'gu') assert.doesNotMatch(text, /[\u0900-\u0963]/u, 'Unexpected Devanagari in ' + key);
      assert.ok(published.has(key), `Missing ${lang} narration for ${text.slice(0, 60)}`);
      const file = new URL(`../../public/narration/${lang}/${key}.mp3`, import.meta.url);
      assert.ok(statSync(file).size > 0, `Empty recording at ${file}`);
    }
  });

  test(lang + ' guide plays without installed speech voices', () => {
    const instances = mediaBrowser();
    const text = guideNarration(GUIDE_COPY[lang]);
    assert.ok(isSpeechSupported(text, lang));
    let ended = 0;
    assert.ok(speakText(text, lang, {onEnd: () => ended++}));
    assert.equal(instances[0].urls[0], '/narration/'+lang+'/'+index[lang][0]+'.mp3');
    instances[0].onended();
    assert.equal(ended, 1);
  });
}

test('multistep narration uses one player and cancellation belongs to the active button', () => {
  const [owner, other] = [Symbol(),Symbol()];
  const instances = mediaBrowser();
  const c = getPhoneCopy('gu');
  let ended = 0;
  const phrase = c.recovery + '\n' + c.correct;
  speakText(phrase, 'gu', {owner, onEnd: () => ended++});
  const audio = instances[0];
  stopSpeaking(other);
  audio.onended();
  assert.equal(audio.urls.length, 2);
  assert.equal(ended, 0);
  stopSpeaking(owner);
  assert.equal(audio.paused, true);
  assert.equal(audio.onended, null);
  assert.equal(ended, 1);
});

test('a changed script uses a matching natural voice and never an unrelated language', () => {
  const spoken = [];
  const voices = ['basic','natural'].map(name => ({name, lang:'hi-IN'}));
  globalThis.window = {
    SpeechSynthesisUtterance: class { constructor(text) { this.text = text; } },
    speechSynthesis: {getVoices:()=>voices, speak:u=>spoken.push(u), cancel() {}},
  };
  speakText('पहला वाक्य। दूसरा वाक्य।','hi');
  assert.equal(spoken[0].voice, voices[1]);
  spoken[0].onend();
  assert.equal(spoken[1].text,'दूसरा वाक्य।');
  let failed = false;
  speakText('નવી સૂચના.', 'gu', {onError:()=>{failed = true;}});
  assert.ok(failed);
  assert.equal(spoken.length, 2);
});

test('a media failure falls back at the current phrase and ignores late playback errors', () => {
  const players = mediaBrowser();
  const spoken = [];
  window.SpeechSynthesisUtterance = class { constructor(text) { this.text = text; } };
  window.speechSynthesis = {
    getVoices: () => [{lang: 'hi-IN', name: 'Hindi'}],
    speak: utterance => spoken.push(utterance),
    cancel() {},
  };
  const c = getPhoneCopy('hi');
  let ended = 0;
  speakText(c.recovery+'\n'+c.correct, 'hi', {onEnd: () => ended++});
  const player = players[0];
  const fail = player.onerror;
  player.onended();
  fail();
  fail();
  assert.equal(spoken.length, 1);
  assert.equal(spoken[0].text, c.correct);
  spoken[0].onend();
  assert.equal(ended, 1);
});

test('kids voice recognition retains Gujarati locale and transcript callbacks', () => {
  let recognition;
  globalThis.window = {
    SpeechRecognition: class {
      constructor() {
        recognition = this;
      }
    },
  };
  const interim = [];
  const final = [];

  assert.ok(isSpeechRecognitionSupported());
  createSpeechRecognition('gu', {
    onInterim: (transcript) => interim.push(transcript),
    onFinal: (transcript) => final.push(transcript),
  });

  assert.equal(recognition.lang, 'gu-IN');
  recognition.onresult({
    resultIndex: 0,
    results: [
      Object.assign([{ transcript: 'હેલો' }], { isFinal: false }),
      Object.assign([{ transcript: ' દુનિયા ' }], { isFinal: true }),
    ],
  });
  assert.deepEqual(interim, ['હેલો']);
  assert.deepEqual(final, ['દુનિયા']);
});

function installVoice(lang) {
  const spoken = [];
  window.SpeechSynthesisUtterance = class { constructor(text) { this.text = text; } };
  window.speechSynthesis = {
    getVoices: () => [{ lang, name: 'Natural' }],
    speak: utterance => spoken.push(utterance),
    cancel() {},
  };
  return spoken;
}

test('a missing phrase uses the device voice once, then resumes recordings', () => {
  const players = mediaBrowser();
  const spoken = installVoice('gu-IN');
  const c = getPhoneCopy('gu');
  let starts = 0;
  let ends = 0;
  speakText([c.recovery, 'તમારો OTP અને PIN', c.correct].join('\n'), 'gu', {
    onStart: () => starts++,
    onEnd: () => ends++,
  });
  const audio = players[0];
  audio.onplaying();
  audio.onplaying();
  audio.onended();
  assert.equal(spoken.length, 1);
  assert.equal(spoken[0].text, 'તમારો ઓ ટી પી અને પિન');
  spoken[0].onstart();
  spoken[0].onend();
  assert.equal(audio.urls.length, 2);
  assert.notEqual(audio.urls[0], audio.urls[1]);
  audio.onplaying();
  audio.onended();
  assert.equal(starts, 1);
  assert.equal(ends, 1);
});

test('a broken recording does not discard subsequent recorded phrases', () => {
  const players = mediaBrowser();
  const spoken = installVoice('en-IN');
  const c = getPhoneCopy('en');
  speakText(c.correct + '\n' + c.recovery, 'en');
  const audio = players[0];
  audio.onerror();
  assert.equal(spoken[0].text, c.correct);
  spoken[0].onend();
  assert.equal(audio.urls.length, 2);
  audio.onended();
  assert.equal(spoken.length, 1);
});

test('voice conversation can still check device speech without a script', () => {
  mediaBrowser();
  assert.equal(isSpeechSupported(), false);
  installVoice('en-IN');
  assert.equal(isSpeechSupported(), true);
});

for (const [lang, word] of [['gu', 'ચુકવણી'], ['hi', 'भुगतान'], ['en', 'payment']]) {
  test(lang + ' long browser speech keeps all words and stops cleanly', () => {
    mediaBrowser();
    const spoken = installVoice(lang + '-IN');
    const text = Array(100).fill(word).join(' ');
    let ended = 0;
    speakText(text, lang, { onEnd: () => ended++ });
    for (let i = 0; i < spoken.length; i++) spoken[i].onend();
    assert.ok(spoken.length > 1);
    assert.ok(spoken.every(u => u.text.length <= 160));
    assert.equal(spoken.map(u => u.text).join(' '), text);
    assert.equal(ended, 1);
    speakText(text, lang);
    stopSpeaking();
    assert.equal(spoken.at(-1).onend, null);
  });
}

test('generated chatbot replies can play without an installed device voice', () => {
  const players = mediaBrowser();
  const speechUrl = '/api/ai/speech/test';
  assert.equal(speakText('નવો જવાબ', 'gu', { speechUrl }), true);
  assert.deepEqual(players[0].urls, [speechUrl]);
  players[0].onended();
  speakText(guideNarration(GUIDE_COPY.gu), 'gu', { speechUrl });
  assert.match(players[1].urls[0], /^\/narration\/gu\//);
});

test('a failed live voice request can fall back to the same language', () => {
  const players = mediaBrowser();
  const spoken = installVoice('hi-IN');
  speakText('नया जवाब', 'hi', { speechUrl: '/api/ai/speech/test' });
  players[0].onerror();
  assert.equal(spoken[0].text, 'नया जवाब');
  assert.equal(spoken[0].lang, 'hi-IN');
});
