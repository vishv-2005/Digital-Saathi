import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  getWomenAssistantStarters,
  getWomenReply,
} from './assistant/womenAssistantEngine';
import { useWomenUi } from './i18n/useWomenUi';
import { useWomenRecognition } from './useWomenSpeech';
import WomenIcon from './WomenIcon';

function makeWelcomeMessage(wt) {
  return {
    id: 'welcome',
    role: 'assistant',
    text: wt('assistant.welcome'),
    actions: [
      { label: wt('dashboard.startLearning'), type: 'navigate', view: 'learn' },
      { label: wt('dashboard.checkMessage'), type: 'navigate', view: 'checker', tab: 'message' },
      { label: wt('nav.help'), type: 'navigate', view: 'help' },
    ],
  };
}

export default function WomenAssistant({
  stats,
  speech,
  onNavigate,
  onAction,
  autoListen = false,
}) {
  const { language, wt } = useWomenUi();
  const [messages, setMessages] = useState(() => [makeWelcomeMessage(wt)]);
  const [input, setInput] = useState('');
  const [settingsOpen, setSettingsOpen] = useState(false);
  const counterRef = useRef(0);
  const logRef = useRef(null);
  const autoStartedRef = useRef(false);

  useEffect(() => {
    setMessages((previous) =>
      previous.map((msg) => (msg.id === 'welcome' ? makeWelcomeMessage(wt) : msg))
    );
  }, [wt]);

  const recognition = useWomenRecognition(language, {
    onFinal: (transcript) => sendText(transcript),
  });

  const starters = useMemo(() => getWomenAssistantStarters(language), [language]);

  const voiceOptions = useMemo(() => {
    const langVoices = speech.voices.filter((voice) =>
      String(voice.lang || '').toLowerCase().startsWith(language)
    );
    const regional = speech.voices.filter((voice) =>
      /^(en|hi|gu)(?:[-_]|$)/i.test(String(voice.lang || ''))
    );
    const list = langVoices.length ? langVoices : regional.length ? regional : speech.voices;
    return list.slice(0, 40);
  }, [speech.voices, language]);

  function appendMessage(role, text, extra = {}) {
    counterRef.current += 1;
    const id = `wsa-msg-${counterRef.current}`;
    setMessages((previous) => [...previous, { id, role, text, ...extra }]);
    return id;
  }

  function sendText(raw) {
    const text = String(raw || '').trim();
    if (!text) return;

    if (recognition.listening) recognition.stop();
    speech.stop();
    setInput('');

    appendMessage('user', text);
    const reply = getWomenReply(text, { stats, language });

    if (reply.actionType === 'stop') {
      appendMessage('assistant', reply.text, { intent: reply.intent });
      return;
    }

    if (reply.actionType === 'repeat') {
      const replayed = speech.replay();
      appendMessage(
        'assistant',
        replayed ? wt('assistant.replayPlaying') : wt('assistant.replayNone'),
        { intent: reply.intent }
      );
      return;
    }

    if (reply.actionType === 'home') {
      appendMessage('assistant', reply.text, { intent: reply.intent });
      onNavigate('home');
      return;
    }

    const id = appendMessage('assistant', reply.text, {
      intent: reply.intent,
      actions: reply.actions || [],
    });
    speech.speak(reply.speakText || reply.text, { id });
  }

  const startListening = () => {
    speech.stop();
    recognition.start();
  };

  const submit = (event) => {
    event.preventDefault();
    sendText(input);
  };

  const handleComposerKeyDown = (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      sendText(input);
    }
  };

  useEffect(() => {
    if (!autoListen || autoStartedRef.current) return undefined;
    autoStartedRef.current = true;
    const timer = window.setTimeout(() => {
      try {
        recognition.start();
      } catch {
        // Permission or browser support issues are surfaced by the hook.
      }
    }, 450);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoListen]);

  useEffect(() => {
    const node = logRef.current;
    if (!node) return;
    const reduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    node.scrollTo({
      top: node.scrollHeight,
      behavior: reduced ? 'auto' : 'smooth',
    });
  }, [messages, recognition.interim, recognition.listening]);

  const speakingLabel =
    speech.status === 'paused'
      ? wt('assistant.paused')
      : speech.status === 'speaking'
        ? wt('assistant.speaking')
        : '';

  return (
    <div className="wsa-view wsa-assistant">
      <header className="wsa-assistant-head">
        <div>
          <p className="wsa-kicker">{wt('assistant.kicker')}</p>
          <h1 className="wsa-page-title" data-wsa-heading tabIndex={-1}>
            {wt('assistant.title')}
          </h1>
        </div>
        <div className="wsa-assistant-head-actions">
          <span className="wsa-chip wsa-chip-local">
            <WomenIcon name="Lock" size={13} /> {wt('assistant.localRules')}
          </span>
          <button
            type="button"
            className={`wsa-icon-btn ${settingsOpen ? 'is-active' : ''}`}
            onClick={() => setSettingsOpen((value) => !value)}
            aria-expanded={settingsOpen}
            aria-controls="wsa-voice-settings"
            aria-label={wt('assistant.voiceSettings')}
          >
            <WomenIcon name="Settings2" size={19} />
          </button>
        </div>
      </header>

      <div className="wsa-voice-panel">
        <button
          type="button"
          className={`wsa-big-mic ${recognition.listening ? 'is-listening' : ''}`}
          onClick={startListening}
          aria-label={
            recognition.listening ? wt('assistant.stopListening') : wt('assistant.startVoice')
          }
          aria-pressed={recognition.listening}
        >
          <span className="wsa-big-mic-ring" aria-hidden="true" />
          <WomenIcon name={recognition.listening ? 'MicOff' : 'Mic'} size={27} />
        </button>
        <div className="wsa-voice-copy" role="status" aria-live="polite">
          <strong>{recognition.listening ? wt('assistant.listening') : wt('assistant.tapToSpeak')}</strong>
          <span>
            {recognition.listening
              ? recognition.interim || wt('assistant.sayWhat')
              : recognition.error || wt('assistant.speakHint')}
          </span>
        </div>
        <button
          type="button"
          className={`wsa-voice-toggle ${recognition.listening ? 'is-listening' : ''}`}
          onClick={startListening}
        >
          {recognition.listening ? wt('assistant.stop') : wt('assistant.talk')}
        </button>
      </div>

      {settingsOpen && (
        <div id="wsa-voice-settings" className="wsa-voice-settings">
          <div className="wsa-settings-row">
            <label htmlFor="wsa-voice-select">{wt('assistant.voice')}</label>
            <select
              id="wsa-voice-select"
              value={speech.voiceURI}
              onChange={(event) => speech.setVoiceURI(event.target.value)}
            >
              <option value="">{wt('assistant.bestAvailable')}</option>
              {voiceOptions.map((voice) => (
                <option key={voice.voiceURI} value={voice.voiceURI}>
                  {voice.name} ({voice.lang})
                </option>
              ))}
            </select>
          </div>
          <div className="wsa-settings-row">
            <label htmlFor="wsa-voice-rate">{wt('assistant.speed')}</label>
            <input
              id="wsa-voice-rate"
              type="range"
              min="0.7"
              max="1.3"
              step="0.05"
              value={speech.rate}
              onChange={(event) => speech.setRate(event.target.value)}
            />
            <span className="wsa-range-value">{speech.rate.toFixed(2)}×</span>
          </div>
          <div className="wsa-settings-actions">
            <button
              type="button"
              className="wsa-btn wsa-btn-quiet wsa-btn-small"
              onClick={() =>
                speech.speak(wt('assistant.testVoiceText'), { id: 'voice-test' })
              }
            >
              <WomenIcon name="Volume2" size={16} /> {wt('assistant.testVoice')}
            </button>
            <button
              type="button"
              className="wsa-btn wsa-btn-quiet wsa-btn-small"
              onClick={() => setSettingsOpen(false)}
            >
              {wt('assistant.close')}
            </button>
          </div>
          <p className="wsa-settings-note">{wt('assistant.settingsNote')}</p>
        </div>
      )}

      {(speech.isSpeaking || speech.isPaused || speech.error) && (
        <div className="wsa-speech-bar" role="status" aria-live="polite">
          <span className="wsa-speech-state">
            <span className={`wsa-speaking-dot ${speech.isPaused ? 'is-paused' : ''}`} aria-hidden="true" />
            {speakingLabel || wt('assistant.voice')}
          </span>
          <div className="wsa-speech-controls">
            {speech.isSpeaking && (
              <button
                type="button"
                className="wsa-icon-btn"
                onClick={speech.pause}
                aria-label={wt('assistant.pauseSpeech')}
              >
                <WomenIcon name="Pause" size={17} />
              </button>
            )}
            {speech.isPaused && (
              <button
                type="button"
                className="wsa-icon-btn"
                onClick={speech.resume}
                aria-label={wt('assistant.resumeSpeech')}
              >
                <WomenIcon name="Play" size={17} />
              </button>
            )}
            <button
              type="button"
              className="wsa-icon-btn"
              onClick={speech.stop}
              aria-label={wt('assistant.stopSpeech')}
            >
              <WomenIcon name="Square" size={15} />
            </button>
            <button
              type="button"
              className="wsa-icon-btn"
              onClick={speech.replay}
              aria-label={wt('assistant.replayAnswer')}
            >
              <WomenIcon name="RotateCcw" size={16} />
            </button>
          </div>
          {speech.error && <p className="wsa-speech-error">{speech.error}</p>}
        </div>
      )}

      <div
        className="wsa-chat-log"
        ref={logRef}
        role="log"
        aria-live="polite"
        aria-label={wt('assistant.conversationLabel')}
      >
        {messages.map((message) => (
          <div
            key={message.id}
            className={`wsa-chat-message is-${message.role} ${
              speech.activeId === message.id && speech.isSpeaking ? 'is-speaking' : ''
            }`}
          >
            {message.role === 'assistant' && (
              <span className="wsa-chat-avatar" aria-hidden="true">
                <WomenIcon name="ShieldCheck" size={18} />
              </span>
            )}
            <div className="wsa-chat-bubble">
              <p>{message.text}</p>
              {message.actions?.length ? (
                <div className="wsa-chat-actions">
                  {message.actions.map((action) => (
                    <button
                      key={`${message.id}-${action.label}`}
                      type="button"
                      className="wsa-chat-action"
                      onClick={() => {
                        if (action.type === 'navigate') onAction(action);
                      }}
                    >
                      {action.label}
                      <WomenIcon name="ArrowRight" size={14} />
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        ))}

        {recognition.listening && (
          <div className="wsa-chat-message is-assistant is-listening-bubble">
            <span className="wsa-chat-avatar" aria-hidden="true">
              <WomenIcon name="Mic" size={18} />
            </span>
            <div className="wsa-chat-bubble">
              <p>{recognition.interim || wt('assistant.listening')}</p>
            </div>
          </div>
        )}
      </div>

      <div className="wsa-quick-starters" aria-label={wt('assistant.suggestedLabel')}>
        {starters.map((starter) => (
          <button
            key={starter}
            type="button"
            className="wsa-starter-chip"
            onClick={() => sendText(starter)}
          >
            {starter}
          </button>
        ))}
      </div>

      <form className="wsa-composer" onSubmit={submit}>
        <label htmlFor="wsa-assistant-input" className="wsa-visually-hidden">
          {wt('assistant.inputLabel')}
        </label>
        <textarea
          id="wsa-assistant-input"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={handleComposerKeyDown}
          placeholder={wt('assistant.placeholder')}
          rows={1}
          maxLength={2000}
        />
        <button
          type="submit"
          className="wsa-send-btn"
          aria-label={wt('assistant.send')}
          disabled={!input.trim()}
        >
          <WomenIcon name="Send" size={19} />
        </button>
      </form>
    </div>
  );
}
