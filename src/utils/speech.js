const LANG_TO_LOCALE = {
  en: 'en-IN',
  hi: 'hi-IN',
  gu: 'gu-IN',
};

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

export function speakText(text, lang = 'en', callbacks = {}) {
  const { onStart, onEnd, onError } = callbacks;

  if (!isSpeechSupported()) {
    if (onError) onError('Speech synthesis is not supported in this browser.');
    return false;
  }

  if (!text || !text.trim()) {
    if (onError) onError('Nothing to read aloud.');
    return false;
  }

  try {
    window.speechSynthesis.cancel();

    const utterance = new window.SpeechSynthesisUtterance(text);
    const targetLocale = LANG_TO_LOCALE[lang] || 'en-US';
    utterance.lang = targetLocale;
    utterance.rate = 0.95;
    utterance.pitch = 1.0;

    const voices = window.speechSynthesis.getVoices();
    if (voices && voices.length > 0) {
      const exactVoice = voices.find((v) =>
        v.lang.toLowerCase().startsWith(targetLocale.toLowerCase())
      );
      const langPrefix = targetLocale.split('-')[0].toLowerCase();
      const partialVoice = voices.find((v) =>
        v.lang.toLowerCase().startsWith(langPrefix)
      );
      if (exactVoice) {
        utterance.voice = exactVoice;
      } else if (partialVoice) {
        utterance.voice = partialVoice;
      }
    }

    utterance.onstart = () => {
      if (onStart) onStart();
    };
    utterance.onend = () => {
      if (onEnd) onEnd();
    };
    utterance.onerror = () => {
      if (onError) onError('Unable to play audio in this browser.');
    };

    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    if (onError) onError('Speech playback failed.');
    return false;
  }
}
