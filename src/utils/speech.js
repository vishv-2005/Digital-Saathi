import gujaratiTerms from './gujaratiSpeech.json' with { type: 'json' };
import index from './narrationIndex.json' with { type: 'json' };
import { narrationKey } from './narrationKey.js';

const locales = { en: 'en-IN', hi: 'hi-IN', gu: 'gu-IN' };
const recordings = Object.fromEntries(Object.entries(index).map(([lang, keys]) => [lang, new Set(keys)]));
let activeRead = null;

function narrationParts(script, lang, speechUrl) {
  const clips = typeof window.Audio === 'function' && recordings[lang];
  const parts = [];
  for (const text of script.split('\n').map(line => line.trim()).filter(Boolean)) {
    const key = narrationKey(text);
    const url = clips && clips.has(key) ? `${import.meta.env?.BASE_URL ?? '/'}narration/${lang}/${key}.mp3` : null;
    parts.push({ text, url });
  }
  if (speechUrl && clips && parts.length === 1) parts[0].url ??= speechUrl;
  return parts;
}

function notifyStart(read) {
  if (read === activeRead && !read.started) {
    read.started = true;
    read.onStart?.();
  }
}

function hasSystemSpeech() {
  return Boolean(window.speechSynthesis && window.SpeechSynthesisUtterance);
}

export function isSpeechSupported(script, lang, speechUrl) {
  if (typeof window === 'undefined') return false;
  if (script === undefined && lang === undefined) return hasSystemSpeech();
  if (!locales[lang] || !script?.trim()) return false;
  return hasSystemSpeech() || narrationParts(script, lang, speechUrl).every(part => part.url);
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

function speechChunks(text, lang) {
  if (lang === 'gu') {
    text = text.replace(/\b(?:Read Aloud|Wi-Fi|[A-Za-z]+)\b/g,
      word => Object.hasOwn(gujaratiTerms, word) ? gujaratiTerms[word] : word);
  }
  const chunks = [];
  for (const sentence of text.trim().split(/(?<=[.!?।॥])\s+|\n+/u)) {
    let chunk = '';
    for (const word of sentence.split(/\s+/u)) {
      // Bound long paragraphs without cutting through a Gujarati or Hindi word.
      if (chunk && chunk.length + word.length > 159) {
        chunks.push(chunk);
        chunk = '';
      }
      chunk = chunk ? chunk + ' ' + word : word;
    }
    if (chunk) chunks.push(chunk);
  }
  return chunks;
}

function useSystemVoice(read, text, lang, done) {
  if (!hasSystemSpeech()) {
    finish(read, 'No matching voice');
    return;
  }
  const synth = window.speechSynthesis;
  const sentences = speechChunks(text, lang);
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
      read.cancel = null;
      done();
      return;
    }
    try {
      utterance = new window.SpeechSynthesisUtterance(sentences[current++].trim());
      utterance.lang = voice?.lang || locales[lang];
      if (voice) utterance.voice = voice;
      utterance.rate = lang === 'gu' ? 0.9 : 0.94;
      utterance.onstart = () => notifyStart(read);
      utterance.onend = () => {
        utterance.onstart = utterance.onend = utterance.onerror = null;
        next(voice);
      };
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

function playParts(read, parts, lang) {
  let audio;
  let current = 0;
  // Media events belong to the shared player, play() promises to individual clips.
  let onMediaFailure;
  function mediaError() { onMediaFailure?.(); }
  function detach() {
    onMediaFailure = null;
    audio.onplaying = audio.onended = audio.onerror = null;
    audio.pause();
    audio.removeAttribute('src');
    audio.load();
  }
  function next() {
    if (read !== activeRead) return;
    if (current === parts.length) {
      finish(read);
      return;
    }
    const { text, url } = parts[current++];
    const position = current;
    let failed = false;
    function fallback() {
      if (read !== activeRead || failed || position !== current) return;
      failed = true;
      read.cancel?.();
      read.cancel = null;
      useSystemVoice(read, text, lang, next);
    }
    if (!url) return fallback();
    try {
      // The recordings are already paced during synthesis. Avoid a second time stretch.
      audio ??= new window.Audio();
      read.cancel = detach;
      audio.onplaying = () => notifyStart(read);
      onMediaFailure = fallback;
      audio.onerror = mediaError;
      audio.onended = next;
      audio.src = url;
      audio.play()?.catch(fallback);
    } catch {
      fallback();
    }
  }
  next();
}

export function speakText(script, lang = 'en', callbacks = {}) {
  if (!locales[lang] || !script?.trim() || !isSpeechSupported(script, lang, callbacks.speechUrl)) {
    callbacks.onError?.('Narration unavailable');
    return false;
  }
  stopSpeaking();
  const read = { ...callbacks, cancel: null };
  activeRead = read;
  try {
    if (typeof document !== 'undefined') {
      document.querySelectorAll('video.vl-video-el').forEach(video => video.pause());
    }
    playParts(read, narrationParts(script, lang, callbacks.speechUrl), lang);
    return activeRead === read;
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
