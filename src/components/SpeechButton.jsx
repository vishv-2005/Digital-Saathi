import React, { useState, useEffect } from 'react';
import { Volume2, Square } from 'lucide-react';
import { isSpeechSupported, speakText, stopSpeaking } from '../utils/speech';
import { useLanguage } from '../hooks/useLanguage';

export default function SpeechButton({ text }) {
  const { language, t } = useLanguage();
  const [speaking, setSpeaking] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const supported = isSpeechSupported();

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, [text, language]);

  const handleRead = () => {
    setErrorMsg('');
    if (!supported) {
      setErrorMsg(t('tts.unsupported'));
      return;
    }
    speakText(text, language, {
      onStart: () => setSpeaking(true),
      onEnd: () => setSpeaking(false),
      onError: (msg) => {
        setSpeaking(false);
        setErrorMsg(msg || t('tts.unsupported'));
      },
    });
  };

  const handleStop = () => {
    stopSpeaking();
    setSpeaking(false);
  };

  return (
    <div>
      <div className="tts-controls">
        <button
          type="button"
          className="tts-btn"
          onClick={handleRead}
          disabled={!supported}
          aria-label={t('tts.readAloud')}
        >
          <Volume2 size={18} aria-hidden="true" />
          <span>{t('tts.readAloud')}</span>
        </button>

        {speaking && (
          <button
            type="button"
            className="tts-stop-btn"
            onClick={handleStop}
            aria-label={t('tts.stopSpeaking')}
          >
            <Square size={15} aria-hidden="true" />
            <span>{t('tts.stopSpeaking')}</span>
          </button>
        )}
      </div>
      {(!supported || errorMsg) && (
        <p className="tts-notice" role="status">
          {errorMsg || t('tts.unsupported')}
        </p>
      )}
    </div>
  );
}
