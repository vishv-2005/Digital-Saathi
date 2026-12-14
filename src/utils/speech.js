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
  const sentences = text.trim().split(/(?<=[.!?।॥])\s+|\n+/u).filter(Boolean);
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
      utterance.rate = 0.86;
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
    timer = setTimeout(start, 1000);
  }
}

function playRecordings(read, urls, script, lang) {
  const audio = new window.Audio();
  audio.defaultPlaybackRate = 0.92;
  audio.preservesPitch = true;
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
    audio.playbackRate = audio.defaultPlaybackRate;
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

let voicesPromise = null;

function loadVoices() {
  if (!hasSystemSpeech()) return Promise.resolve([]);

  const synth = window.speechSynthesis;
  const voices = synth.getVoices();
  if (voices.length) return Promise.resolve(voices);
  if (voicesPromise) return voicesPromise;

  voicesPromise = new Promise((resolve) => {
    let timer;
    const finish = () => {
      synth.removeEventListener?.('voiceschanged', onVoicesChanged);
      clearTimeout(timer);
      voicesPromise = null;
      resolve(synth.getVoices());
    };
    const onVoicesChanged = () => {
      if (synth.getVoices().length) finish();
    };

    synth.addEventListener?.('voiceschanged', onVoicesChanged);
    timer = setTimeout(finish, 1000);
  });

  return voicesPromise;
}

export async function getAvailableVoices() {
  if (!hasSystemSpeech()) return {};

  const voices = await loadVoices();
  return voices.reduce((grouped, voice) => {
    const langCode = voice.lang.split(/[-_]/)[0].toLowerCase();
    grouped[langCode] = grouped[langCode] || [];
    grouped[langCode].push({
      name: voice.name,
      lang: voice.lang,
      localService: voice.localService,
      default: voice.default,
    });
    return grouped;
  }, {});
}

export async function hasVoiceSupport(lang) {
  if (!locales[lang]) return false;
  if (recordings[lang]?.size) return true;
  if (!hasSystemSpeech()) return false;

  return Boolean(bestVoice(await loadVoices(), lang));
}

export function isSpeechRecognitionSupported() {
  if (typeof window === 'undefined') return false;
  return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
}

function getSpeechRecognitionErrorMessage(error, lang = 'en') {
  const messages = {
    en: {
      'no-speech': 'No speech detected. Please try again.',
      'audio-capture': 'Microphone not available. Please check your device.',
      'not-allowed': 'Microphone permission denied. Please allow microphone access.',
      network: 'Network error. Please check your connection.',
      aborted: 'Recording was stopped.',
      'service-not-allowed': 'Speech recognition service is not allowed.',
      'language-not-supported': 'This language is not supported by your browser.',
      default: 'Voice input failed. Please try typing your question.',
    },
    hi: {
      'no-speech': 'कोई आवाज़ नहीं मिली। कृपया फिर से प्रयास करें।',
      'audio-capture': 'माइक्रोफ़ोन उपलब्ध नहीं है। कृपया अपना डिवाइस जांचें।',
      'not-allowed': 'माइक्रोफ़ोन अनुमति अस्वीकार। कृपया माइक्रोफ़ोन एक्सेस दें।',
      network: 'नेटवर्क त्रुटि। कृपया अपना कनेक्शन जांचें।',
      aborted: 'रिकॉर्डिंग रोक दी गई।',
      'service-not-allowed': 'वॉयस सेवा अनुमत नहीं है।',
      'language-not-supported': 'आपके ब्राउज़र में यह भाषा समर्थित नहीं है।',
      default: 'वॉयस इनपुट विफल। कृपया अपना प्रश्न टाइप करें।',
    },
    gu: {
      'no-speech': 'કોઈ વાણી મળી નહીં. કૃપા કરીને ફરી પ્રયાસ કરો.',
      'audio-capture': 'માઇક્રોફોન ઉપલબ્ધ નથી. કૃપા કરીને તમારું ઉપકરણ તપાસો.',
      'not-allowed': 'માઇક્રોફોન પરવાનગી નકારી. કૃપા કરીને માઇક્રોફોન ઍક્સેસ આપો.',
      network: 'નેટવર્ક ભૂલ. કૃપા કરીને તમારું કનેક્શન તપાસો.',
      aborted: 'રેકોર્ડિંગ બંધ કરવામાં આવ્યું.',
      'service-not-allowed': 'વૉઇસ સેવા મંજૂર નથી.',
      'language-not-supported': 'તમારા બ્રાઉઝરમાં આ ભાષા સપોર્ટેડ નથી.',
      default: 'વૉઇસ ઇનપુટ નિષ્ફળ. કૃપા કરીને તમારો પ્રશ્ન ટાઇપ કરો.',
    },
  };

  const languageMessages = messages[lang] || messages.en;
  return languageMessages[error] || languageMessages.default;
}

export function createSpeechRecognition(
  lang = 'en',
  { onInterim, onFinal, onError, onEnd, onStart } = {}
) {
  if (!isSpeechRecognitionSupported()) {
    onError?.(getSpeechRecognitionErrorMessage('service-not-allowed', lang));
    return null;
  }

  try {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = locales[lang] || locales.en;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;
    recognition.continuous = false;
    recognition.onstart = () => onStart?.();
    recognition.onresult = (event) => {
      let interimTranscript = '';
      let finalTranscript = '';

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) finalTranscript += transcript;
        else interimTranscript += transcript;
      }

      if (interimTranscript) onInterim?.(interimTranscript);
      if (finalTranscript) onFinal?.(finalTranscript.trim());
    };
    recognition.onerror = (event) => {
      onError?.(getSpeechRecognitionErrorMessage(event.error, lang), event.error);
    };
    recognition.onend = () => onEnd?.();
    return recognition;
  } catch {
    onError?.(getSpeechRecognitionErrorMessage('default', lang));
    return null;
  }
}

export function startSpeechRecognition(lang = 'en', { onResult, onError, onEnd } = {}) {
  const recognition = createSpeechRecognition(lang, {
    onFinal: onResult,
    onError: (message) => onError?.(message),
    onEnd,
  });

  if (!recognition) return null;

  try {
    recognition.start();
    return recognition;
  } catch {
    onError?.(getSpeechRecognitionErrorMessage('default', lang));
    return null;
  }
}
