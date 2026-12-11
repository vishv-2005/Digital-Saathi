import index from './narrationIndex.json' with { type: 'json' };
import { narrationKey } from './narrationKey.js';

const locales = { en: 'en-IN', hi: 'hi-IN', gu: 'gu-IN' };
const recordings = Object.fromEntries(Object.entries(index).map(([lang, keys]) => [lang, new Set(keys)]));
let activeRead = null;

function recordingUrls(script, lang) {
  if (typeof window.Audio !== 'function' || !script?.trim() || !recordings[lang]) return null;
  // Newlines separate complete phrases in a changing practice exercise or progress report.
  const keys = script.split('\n').map(s => s.trim()).filter(Boolean).map(narrationKey);
  if (!keys.every(key => recordings[lang].has(key))) return null;
  return keys.map(key => `${import.meta.env?.BASE_URL ?? '/'}narration/${lang}/${key}.mp3`);
}

function hasSystemSpeech() {
  return Boolean(window.speechSynthesis && window.SpeechSynthesisUtterance);
}

export function isSpeechSupported(script, lang) {
  return typeof window !== 'undefined' && Boolean(recordingUrls(script, lang) || hasSystemSpeech());
}

export function stopSpeaking(owner) {
  const read = activeRead;
  if (!read || (owner && owner !== read.owner)) return;
  activeRead = null;
  read.cancel?.();
  read.onEnd?.();
}

function finish(read, error) {
  if (read !== activeRead) return;
  activeRead = null;
  read.cancel?.();
  if (error) read.onError?.(error);
  else read.onEnd?.();
}

function bestVoice(voices, lang) {
  const locale = locales[lang].toLowerCase();
  function score(voice) {
    const exact = voice.lang.replaceAll('_', '-').toLowerCase() === locale;
    const natural = /natural|neural|premium|enhanced/i.test(voice.name);
    return (exact ? 4 : 0) + (natural ? 2 : 0) + (voice.default ? 1 : 0);
  }
  return voices.filter(v => v.lang.toLowerCase().split(/[-_]/)[0] === lang)
    .sort((a, b) => score(b) - score(a))[0];
}

function useSystemVoice(read, text, lang) {
  if (!hasSystemSpeech()) {
    finish(read, 'No matching voice');
    return;
  }
  const synth = window.speechSynthesis;
  // Short sentences also avoid device limits on long utterances.
  const sentences = text.trim().split(/(?<=[.!?।])\s+|\n+/u).filter(Boolean);
  let current = 0;
  let utterance;
  let timer;
  function clearWait() {
    clearTimeout(timer);
    synth.removeEventListener?.('voiceschanged', start);
  }
  function next(voice) {
    if (read !== activeRead) return;
    if (current === sentences.length) {
      finish(read);
      return;
    }
    try {
      utterance = new window.SpeechSynthesisUtterance(sentences[current++].trim());
      utterance.lang = voice?.lang || locales[lang];
      if (voice) utterance.voice = voice;
      utterance.rate = 0.96;
      utterance.onstart = () => { if (current === 1 && activeRead === read) read.onStart?.(); };
      utterance.onend = () => next(voice);
      utterance.onerror = () => finish(read, 'Speech playback failed');
      synth.speak(utterance);
    } catch {
      finish(read, 'Speech playback failed');
    }
  }
  function start() {
    clearWait();
    if (read !== activeRead) return;
    const voices = synth.getVoices();
    const voice = bestVoice(voices, lang);
    if (!voice && voices.length) finish(read, 'No matching voice');
    else next(voice);
  }
  read.cancel = () => {
    clearWait();
    if (utterance) {
      utterance.onstart = utterance.onend = utterance.onerror = null;
      synth.cancel();
    }
  };
  if (synth.getVoices().length) start();
  else {
    synth.addEventListener?.('voiceschanged', start);
    timer = setTimeout(start, 500);
  }
}

function playRecordings(read, urls, script, lang) {
  const audio = new window.Audio();
  let current = 0;
  let failed = false;
  const detach = () => {
    audio.onplaying = audio.onended = audio.onerror = null;
    audio.pause();
    audio.removeAttribute('src');
    audio.load();
  };
  read.cancel = detach;
  function fallback() {
    if (failed || read !== activeRead) return;
    failed = true;
    detach();
    read.cancel = null;
    // Continue at the failed phrase when a media file or decoder is unavailable.
    useSystemVoice(read, script.split('\n').filter(s => s.trim()).slice(current).join(' '), lang);
  }
  function play() {
    if (read !== activeRead) return;
    audio.src = urls[current];
    audio.play()?.catch(fallback);
  }
  audio.onplaying = () => { if (current === 0 && activeRead === read) read.onStart?.(); };
  audio.onerror = fallback;
  audio.onended = () => {
    if (++current === urls.length) finish(read);
    else play();
  };
  play();
}

export function speakText(script, lang = 'en', callbacks = {}) {
  if (!locales[lang] || !script?.trim() || !isSpeechSupported(script, lang)) {
    callbacks.onError?.('Narration unavailable');
    return false;
  }
  stopSpeaking();
  const read = { ...callbacks, cancel: null };
  activeRead = read;
  try {
    const urls = recordingUrls(script, lang);
    if (urls) playRecordings(read, urls, script, lang);
    else useSystemVoice(read, script, lang);
    return true;
  } catch {
    finish(read, 'Speech playback failed');
    return false;
  }
}
