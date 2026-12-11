const LANG_TO_LOCALE = {
  en: 'en-IN',
  hi: 'hi-IN',
  gu: 'gu-IN',
};

// Global flag to track if voices have been loaded
let voicesLoaded = false;
let voicesLoadPromise = null;

/**
 * Clean text for speech by removing Markdown formatting and citations
 */
function cleanTextForSpeech(text) {
  if (!text) return '';

  let cleaned = String(text);

  // Remove citation markers like [Source 1], [1], etc.
  cleaned = cleaned.replace(/\[(?:Source\s*)?\d+\]/gi, '');

  // Remove URLs
  cleaned = cleaned.replace(/https?:\/\/[^\s]+/g, '');

  // Remove Markdown bold/italic
  cleaned = cleaned.replace(/[*_]{1,2}([^*_]+)[*_]{1,2}/g, '$1');

  // Remove Markdown headers
  cleaned = cleaned.replace(/^#{1,6}\s+/gm, '');

  // Remove extra whitespace
  cleaned = cleaned.replace(/\s+/g, ' ').trim();

  return cleaned;
}

/**
 * Load voices asynchronously
 */
function loadVoices() {
  if (voicesLoaded) {
    return Promise.resolve(window.speechSynthesis.getVoices());
  }

  if (voicesLoadPromise) {
    return voicesLoadPromise;
  }

  voicesLoadPromise = new Promise((resolve) => {
    const voices = window.speechSynthesis.getVoices();
    if (voices.length > 0) {
      voicesLoaded = true;
      resolve(voices);
      return;
    }

    // Wait for voices to load
    const handleVoicesChanged = () => {
      const loadedVoices = window.speechSynthesis.getVoices();
      if (loadedVoices.length > 0) {
        voicesLoaded = true;
        window.speechSynthesis.removeEventListener('voiceschanged', handleVoicesChanged);
        resolve(loadedVoices);
      }
    };

    window.speechSynthesis.addEventListener('voiceschanged', handleVoicesChanged);

    // Fallback timeout
    setTimeout(() => {
      voicesLoaded = true;
      window.speechSynthesis.removeEventListener('voiceschanged', handleVoicesChanged);
      resolve(window.speechSynthesis.getVoices());
    }, 1000);
  });

  return voicesLoadPromise;
}

/**
 * Select best available voice for language
 */
function selectVoice(voices, targetLocale) {
  if (!voices || voices.length === 0) {
    console.warn('[TTS] No voices available');
    return null;
  }

  console.log(`[TTS] Selecting voice for locale: ${targetLocale}`);
  console.log(`[TTS] Available voices:`, voices.map(v => ({ name: v.name, lang: v.lang })));

  // Try exact match first (e.g., en-IN, gu-IN)
  const exactVoice = voices.find((v) =>
    v.lang.toLowerCase() === targetLocale.toLowerCase()
  );
  if (exactVoice) {
    console.log(`[TTS] Selected exact match: ${exactVoice.name} (${exactVoice.lang})`);
    return exactVoice;
  }

  // Try partial match (e.g., en-* for en-IN, gu-* for gu-IN)
  const langPrefix = targetLocale.split('-')[0].toLowerCase();
  const partialVoice = voices.find((v) =>
    v.lang.toLowerCase().startsWith(langPrefix)
  );
  if (partialVoice) {
    console.log(`[TTS] Selected partial match: ${partialVoice.name} (${partialVoice.lang})`);
    return partialVoice;
  }

  // Try regional preference
  const regionalVoice = voices.find((v) =>
    v.lang.toLowerCase().includes(targetLocale.toLowerCase())
  );
  if (regionalVoice) {
    console.log(`[TTS] Selected regional match: ${regionalVoice.name} (${regionalVoice.lang})`);
    return regionalVoice;
  }

  console.warn(`[TTS] No suitable voice found for ${targetLocale}`);
  return null;
}

export function isSpeechSupported() {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof window.SpeechSynthesisUtterance !== 'undefined'
  );
}

export function stopSpeaking() {
  if (!isSpeechSupported()) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignore errors when speech synthesis cannot be cancelled
  }
}

export async function speakText(text, lang = 'en', callbacks = {}) {
  const { onStart, onEnd, onError } = callbacks;

  if (!isSpeechSupported()) {
    if (onError) onError('Speech synthesis is not supported in this browser.');
    return false;
  }

  const cleanedText = cleanTextForSpeech(text);
  if (!cleanedText || !cleanedText.trim()) {
    if (onError) onError('Nothing to read aloud.');
    return false;
  }

  try {
    // Cancel any ongoing speech
    window.speechSynthesis.cancel();

    // Load voices
    const voices = await loadVoices();

    const utterance = new window.SpeechSynthesisUtterance(cleanedText);
    const targetLocale = LANG_TO_LOCALE[lang] || 'en-IN';

    console.log(`[TTS] Speaking text in language: ${lang} -> ${targetLocale}`);
    console.log(`[TTS] Text preview: ${cleanedText.substring(0, 100)}...`);

    utterance.lang = targetLocale;
    utterance.rate = 0.9;
    utterance.pitch = 1.0;
    utterance.volume = 1.0;

    // Select best voice
    const selectedVoice = selectVoice(voices, targetLocale);
    if (selectedVoice) {
      utterance.voice = selectedVoice;
      console.log(`[TTS] Using voice: ${selectedVoice.name} (${selectedVoice.lang})`);
    } else {
      console.warn(`[TTS] No voice selected, browser will use default`);

      // Check if Gujarati was requested but not available
      if (lang === 'gu' && voices.length > 0) {
        const hasGujarati = voices.some(v => v.lang.toLowerCase().startsWith('gu'));
        if (!hasGujarati) {
          const errorMsg = getLanguageUnavailableMessage(lang);
          if (onError) onError(errorMsg);
          return false;
        }
      }
    }

    utterance.onstart = () => {
      console.log(`[TTS] Speech started`);
      if (onStart) onStart();
    };

    utterance.onend = () => {
      console.log(`[TTS] Speech ended`);
      if (onEnd) onEnd();
    };

    utterance.onerror = (event) => {
      console.error(`[TTS] Speech error:`, event.error);
      if (onError) {
        const errorMsg = event.error === 'interrupted'
          ? 'Speech was interrupted'
          : `Unable to play audio: ${event.error}`;
        onError(errorMsg);
      }
    };

    window.speechSynthesis.speak(utterance);
    return true;
  } catch (error) {
    console.error('[TTS] Exception:', error);
    if (onError) onError('Speech playback failed.');
    return false;
  }
}

/**
 * Get message when requested language voice is unavailable
 */
function getLanguageUnavailableMessage(lang) {
  const messages = {
    en: 'English voice is not available on this device. Please check your system settings.',
    hi: 'हिंदी वॉइस इस डिवाइस पर उपलब्ध नहीं है। कृपया अपने सिस्टम सेटिंग्स जांचें।',
    gu: 'ગુજરાતી વૉઇસ આ ઉપકરણ પર ઉપલબ્ધ નથી. કૃપા કરીને તમારી સિસ્ટમ સેટિંગ્સ તપાસો.',
  };

  return messages[lang] || messages.en;
}

/**
 * Get available voices grouped by language
 */
export async function getAvailableVoices() {
  if (!isSpeechSupported()) return {};

  const voices = await loadVoices();
  const grouped = {};

  for (const voice of voices) {
    const langCode = voice.lang.split('-')[0].toLowerCase();
    if (!grouped[langCode]) {
      grouped[langCode] = [];
    }
    grouped[langCode].push({
      name: voice.name,
      lang: voice.lang,
      localService: voice.localService,
      default: voice.default,
    });
  }

  return grouped;
}

/**
 * Check if a specific language has voice support
 */
export async function hasVoiceSupport(lang) {
  if (!isSpeechSupported()) return false;

  const voices = await loadVoices();
  const targetLocale = LANG_TO_LOCALE[lang] || 'en-IN';
  const selectedVoice = selectVoice(voices, targetLocale);

  return selectedVoice !== null;
}

export function isSpeechRecognitionSupported() {
  if (typeof window === 'undefined') return false;
  return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
}

/**
 * Get user-friendly error message for speech recognition errors
 */
function getSpeechRecognitionErrorMessage(error, lang = 'en') {
  const messages = {
    en: {
      'no-speech': 'No speech detected. Please try again.',
      'audio-capture': 'Microphone not available. Please check your device.',
      'not-allowed': 'Microphone permission denied. Please allow microphone access.',
      'network': 'Network error. Please check your connection.',
      'aborted': 'Recording was stopped.',
      'service-not-allowed': 'Speech recognition service is not allowed.',
      'language-not-supported': 'This language is not supported by your browser.',
      default: 'Voice input failed. Please try typing your question.',
    },
    hi: {
      'no-speech': 'कोई आवाज़ नहीं मिली। कृपया फिर से प्रयास करें।',
      'audio-capture': 'माइक्रोफ़ोन उपलब्ध नहीं है। कृपया अपना डिवाइस जांचें।',
      'not-allowed': 'माइक्रोफ़ोन अनुमति अस्वीकार। कृपया माइक्रोफ़ोन एक्सेस दें।',
      'network': 'नेटवर्क त्रुटि। कृपया अपना कनेक्शन जांचें।',
      'aborted': 'रिकॉर्डिंग रोक दी गई।',
      'service-not-allowed': 'वॉयस सेवा अनुमत नहीं है।',
      'language-not-supported': 'आपके ब्राउज़र में यह भाषा समर्थित नहीं है।',
      default: 'वॉयस इनपुट विफल। कृपया अपना प्रश्न टाइप करें।',
    },
    gu: {
      'no-speech': 'કોઈ વાણી મળી નહીં. કૃપા કરીને ફરી પ્રયાસ કરો.',
      'audio-capture': 'માઇક્રોફોન ઉપલબ્ધ નથી. કૃપા કરીને તમારું ઉપકરણ તપાસો.',
      'not-allowed': 'માઇક્રોફોન પરવાનગી નકારી. કૃપા કરીને માઇક્રોફોન ઍક્સેસ આપો.',
      'network': 'નેટવર્ક ભૂલ. કૃપા કરીને તમારું કનેક્શન તપાસો.',
      'aborted': 'રેકોર્ડિંગ બંધ કરવામાં આવ્યું.',
      'service-not-allowed': 'વૉઇસ સેવા મંજૂર નથી.',
      'language-not-supported': 'તમારા બ્રાઉઝરમાં આ ભાષા સપોર્ટેડ નથી.',
      default: 'વૉઇસ ઇનપુટ નિષ્ફળ. કૃપા કરીને તમારો પ્રશ્ન ટાઇપ કરો.',
    },
  };

  const langMessages = messages[lang] || messages.en;
  return langMessages[error] || langMessages.default;
}

export function createSpeechRecognition(lang = 'en', { onInterim, onFinal, onError, onEnd, onStart } = {}) {
  if (!isSpeechRecognitionSupported()) {
    if (onError) onError(getSpeechRecognitionErrorMessage('service-not-allowed', lang));
    return null;
  }

  try {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRec();

    recognition.lang = LANG_TO_LOCALE[lang] || 'en-IN';
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;
    recognition.continuous = false;

    recognition.onstart = () => {
      if (onStart) onStart();
    };

    recognition.onresult = (event) => {
      let interimTranscript = '';
      let finalTranscript = '';

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalTranscript += transcript;
        } else {
          interimTranscript += transcript;
        }
      }

      if (onInterim && interimTranscript) {
        onInterim(interimTranscript);
      }

      if (onFinal && finalTranscript) {
        onFinal(finalTranscript.trim());
      }
    };

    recognition.onerror = (event) => {
      if (onError) {
        const errorMsg = getSpeechRecognitionErrorMessage(event.error, lang);
        onError(errorMsg, event.error);
      }
    };

    recognition.onend = () => {
      if (onEnd) onEnd();
    };

    return recognition;
  } catch (error) {
    if (onError) {
      onError(getSpeechRecognitionErrorMessage('default', lang));
    }
    return null;
  }
}

// Keep old API for backward compatibility
export function startSpeechRecognition(lang = 'en', { onResult, onError, onEnd } = {}) {
  const recognition = createSpeechRecognition(lang, {
    onFinal: onResult,
    onError: (msg) => onError && onError(msg),
    onEnd,
  });

  if (recognition) {
    try {
      recognition.start();
    } catch (error) {
      if (onError) onError(getSpeechRecognitionErrorMessage('default', lang));
      return null;
    }
  }

  return recognition;
}
