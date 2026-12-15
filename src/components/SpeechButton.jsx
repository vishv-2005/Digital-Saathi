import React, { useState, useEffect, useRef } from 'react';
import { Volume2, Square } from 'lucide-react';
import { isSpeechSupported, speakText, stopSpeaking } from '../utils/speech';
import { useLanguage } from '../hooks/useLanguage';

export default function SpeechButton({ text, speechLanguage, speechUrl }) {
  const { language: uiLanguage, t } = useLanguage();
  const language = speechLanguage || uiLanguage;
  const [speaking, setSpeaking] = useState(false);
  const [failed, setFailed] = useState(false);
  const owner = useRef(Symbol());
  const script = Array.isArray(text) ? text.filter(Boolean).join('\n') : text;
  const supported = isSpeechSupported(script, language, speechUrl);

  useEffect(() => {
    const buttonOwner = owner.current;
    setFailed(false);
    return () => stopSpeaking(buttonOwner);
  }, [script, language]);

  const handleClick = () => {
    if (speaking) {
      stopSpeaking(owner.current);
      return;
    }
    setFailed(false);
    setSpeaking(true);
    speakText(script, language, {
      speechUrl,
      owner: owner.current,
      onEnd: () => setSpeaking(false),
      onError: () => {
        setSpeaking(false);
        setFailed(true);
      },
    });
  };
  const Icon = speaking ? Square : Volume2;

  return (
    <div>
      <div className="tts-controls">
        <button
          type="button"
          className={speaking ? 'tts-stop-btn' : 'tts-btn'}
          onClick={handleClick}
          disabled={!supported}
        >
          <Icon size={18} aria-hidden="true" />
          <span>{t(speaking ? 'tts.stopSpeaking' : 'tts.readAloud')}</span>
        </button>
      </div>
      {(!supported || failed) && (
        <p className="tts-notice" role="status">
          {t(supported ? 'tts.playbackError' : 'tts.unsupported')}
        </p>
      )}
    </div>
  );
}
