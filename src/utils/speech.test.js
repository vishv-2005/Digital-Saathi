import assert from 'node:assert/strict';
import { test, afterEach } from 'node:test';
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
