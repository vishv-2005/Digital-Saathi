import React, { useEffect, useRef, useState } from 'react';
import { FileText, Send, ShieldAlert, Trash2, Volume2, X } from 'lucide-react';
import { SUPPORTED_LANGUAGES, useLanguage } from '../hooks/useLanguage';
import { askAiAssistant, getDocumentDetails, translateChatHistory } from '../services/api';
import { getOfflineAiReply } from '../data/aiKnowledgeBase';
import { speakText, stopSpeaking } from '../utils/speech';
import MarkdownMessage from './MarkdownMessage';
import SourceDetailModal from './SourceDetailModal';

import { CHATBOT_COPY } from '../data/chatbotCopy';
import { chatNarration, replyLanguage } from '../utils/chatNarration';

function makeWelcomeMessage(language) {
  const copy = CHATBOT_COPY[language] || CHATBOT_COPY.en;
  return {
    id: 'welcome',
    role: 'assistant',
    language,
    text: copy.welcome,
    citations: [],
  };
}

export default function ChatbotWidget() {
  const { language, setLanguage, t } = useLanguage();
  const copy = CHATBOT_COPY[language] || CHATBOT_COPY.en;

  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [inputError, setInputError] = useState('');
  const [loading, setLoading] = useState(false);
  const [translating, setTranslating] = useState(false);
  const [backendConnected, setBackendConnected] = useState(false);
  const speechOwner = useRef(Symbol());
  const [speechErrorId, setSpeechErrorId] = useState(null);
  const [speakingId, setSpeakingId] = useState(null);
  const [selectedSource, setSelectedSource] = useState(null);
  const [messages, setMessages] = useState(() => [makeWelcomeMessage(language)]);

  const launcherRef = useRef(null);
  const inputRef = useRef(null);
  const messagesEndRef = useRef(null);
  const messagesRef = useRef(messages);
  const latestLangRef = useRef(language);

  useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);

  // Translate existing conversation messages when switching language
  useEffect(() => {
    latestLangRef.current = language;
    const currentMsgs = messagesRef.current;

    // Immediately swap welcome message and any already-cached translations
    setMessages((prev) =>
      prev.map((msg) => {
        if (msg.id === 'welcome' || msg.id.startsWith('welcome-')) {
          return makeWelcomeMessage(language);
        }
        const cached = msg.translations?.[language];
        if (cached) {
          return {
            ...msg,
            language,
            text: cached.text,
            speechUrl: cached.speechUrl,
          };
        }
        return msg;
      })
    );

    const pending = currentMsgs
      .filter(
        (msg) =>
          msg.id !== 'welcome' &&
          !msg.id.startsWith('welcome-') &&
          !msg.translations?.[language]
      )
      .map((msg) => ({
        id: msg.id,
        role: msg.role,
        text: msg.text,
      }));

    if (pending.length === 0) {
      setTranslating(false);
      return;
    }

    let cancelled = false;
    setTranslating(true);
    translateChatHistory({ items: pending, targetLanguage: language }).then((res) => {
      if (cancelled || latestLangRef.current !== language) return;
      setTranslating(false);
      if (!res?.translated || !Array.isArray(res.translations) || res.translations.length === 0) {
        return;
      }
      const byId = new Map(res.translations.map((t) => [t.id, t]));
      setMessages((prev) =>
        prev.map((msg) => {
          const hit = byId.get(msg.id);
          if (!hit) return msg;
          return {
            ...msg,
            language,
            text: hit.text,
            speechUrl: hit.speechUrl,
            translations: {
              ...(msg.translations || {}),
              [language]: { text: hit.text, speechUrl: hit.speechUrl },
            },
          };
        })
      );
    });

    return () => {
      cancelled = true;
    };
  }, [language]);

  // Focus input when opening and scroll to latest message
  useEffect(() => {
    if (!isOpen) return;
    const focusTimer = setTimeout(() => {
      inputRef.current?.focus();
    }, 60);
    return () => clearTimeout(focusTimer);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, loading, isOpen]);

  // Close on Escape key and restore focus to launcher button
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && !selectedSource) {
        setIsOpen(false);
        launcherRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, selectedSource]);

  useEffect(() => {
    const owner = speechOwner.current;
    setSpeechErrorId(null);
    return () => stopSpeaking(owner);
  }, [isOpen, language]);

  const handleToggle = () => setIsOpen(prev => !prev);

  const handleClear = () => {
    stopSpeaking(speechOwner.current);
    setSpeakingId(null);
    setInputError('');
    setMessages([makeWelcomeMessage(language)]);
  };

  const handleSpeak = (msg) => {
    if (speakingId === msg.id) {
      stopSpeaking(speechOwner.current);
      setSpeakingId(null);
      return;
    }
    setSpeechErrorId(null);
    const started = speakText(chatNarration(msg.text), msg.language, {
      owner: speechOwner.current,
      speechUrl: msg.speechUrl,
      onStart: () => setSpeakingId(msg.id),
      onEnd: () => setSpeakingId(null),
      onError: () => {
        setSpeakingId(null);
        setSpeechErrorId(msg.id);
      },
    });
    if (started) setSpeakingId(msg.id);
  };

  const handleSourceClick = async (citation) => {
    if (citation.documentId && backendConnected) {
      try {
        const res = await getDocumentDetails(citation.documentId);
        if (res?.document) {
          setSelectedSource(res.document);
          return;
        }
      } catch {
        // Fallback to citation fields below
      }
    }
    setSelectedSource({
      id: citation.documentId,
      title: citation.title,
      doc_type: citation.docType,
      source_url: citation.sourceUrl,
      original_language: citation.language || language,
      published_at: citation.publishedAt,
      summary: citation.summary || '',
      raw_text: citation.rawText || '',
    });
  };

  const sendQuestion = async (overrideText) => {
    const query = (overrideText ?? input).trim();
    if (loading) return;
    if (!query) {
      setInputError(copy.emptyError);
      inputRef.current?.focus();
      return;
    }

    setInputError('');
    const userLang = replyLanguage(query, language);
    const userMsg = {
      id: `u-${Date.now()}`,
      role: 'user',
      language: userLang,
      text: query,
      translations: { [userLang]: { text: query } },
    };
    setMessages((prev) => [...prev, userMsg]);
    if (overrideText === undefined) {
      setInput('');
    }
    setLoading(true);

    const apiRes = await askAiAssistant({
      message: query,
      language,
      sessionKey: 'global-widget',
    });

    let replyObj;
    if (apiRes && !apiRes.fallback && apiRes.reply) {
      setBackendConnected(true);
      replyObj = apiRes;
    } else {
      setBackendConnected(false);
      replyObj = getOfflineAiReply(query, language);
    }

    const aiLang = replyLanguage(replyObj.reply, language);
    const aiMsg = {
      id: `a-${Date.now()}`,
      role: 'assistant',
      speechUrl: replyObj.speechUrl,
      language: aiLang,
      text: replyObj.reply,
      citations: Array.isArray(replyObj.citations) ? replyObj.citations : [],
      translations: { [aiLang]: { text: replyObj.reply, speechUrl: replyObj.speechUrl } },
    };
    setMessages((prev) => [...prev, aiMsg]);
    setLoading(false);
  };

  return (
    <>
      {isOpen && (
        <section
          id="saathi-chatbot-panel"
          className="saathi-chatbot-panel"
          role="dialog"
          aria-label={copy.title}
        >
          <header className="saathi-chatbot-header">
            <div className="saathi-chatbot-brand">
              <img src={`${import.meta.env.BASE_URL}images/logo/saathi-book.png`} alt="" aria-hidden="true" />
              <h2 className="saathi-chatbot-title">{copy.title}</h2>
            </div>

            <div className="saathi-chatbot-header-actions">
              <button
                type="button"
                className="saathi-chatbot-icon-btn"
                onClick={handleClear}
                aria-label={copy.clearAria}
                title={copy.clearAria}
              >
                <Trash2 size={17} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="saathi-chatbot-icon-btn"
                onClick={() => {
                  setIsOpen(false);
                  stopSpeaking(speechOwner.current);
                  setSpeakingId(null);
                  launcherRef.current?.focus();
                }}
                aria-label={copy.closeAria}
                title={copy.closeAria}
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>
          </header>

          <div className="saathi-chatbot-lang-bar" role="group" aria-label={t('nav.languageLabel', 'Select language')}>
            {SUPPORTED_LANGUAGES.map((lang) => (
              <button
                key={lang.code}
                type="button"
                className={`saathi-chatbot-lang-btn ${language === lang.code ? 'is-active' : ''}`}
                aria-pressed={language === lang.code}
                onClick={() => setLanguage(lang.code)}
              >
                {lang.label}
              </button>
            ))}
          </div>

          <div className="saathi-chatbot-safety-bar">
            <ShieldAlert size={15} color="#b45309" style={{ flexShrink: 0 }} aria-hidden="true" />
            <span>{copy.safetyNotice}</span>
          </div>

          <div className="saathi-chatbot-messages" role="log" aria-live="polite" aria-label={copy.title}>
            {messages.map((msg) => (
              <div key={msg.id} className={`saathi-chatbot-msg ${msg.role}`}>
                {msg.role === 'assistant' && (
                  <img
                    src={`${import.meta.env.BASE_URL}images/logo/saathi-book.png`}
                    alt=""
                    aria-hidden="true"
                    className="saathi-chatbot-msg-avatar"
                  />
                )}

                <div className={`saathi-chatbot-bubble ${msg.role}`}>
                  {msg.role === 'assistant' ? (
                    <MarkdownMessage content={msg.text} />
                  ) : (
                    <p style={{ margin: 0 }}>{msg.text}</p>
                  )}

                  {msg.role === 'assistant' && Array.isArray(msg.citations) && msg.citations.length > 0 && (
                    <div className="saathi-chatbot-citations">
                      {msg.citations.map((cit, idx) => (
                        <button
                          key={idx}
                          type="button"
                          className="saathi-chatbot-citation-btn"
                          onClick={() => handleSourceClick(cit)}
                        >
                          <span>
                            <FileText
                              size={12}
                              style={{ display: 'inline', verticalAlign: 'middle', marginRight: 4 }}
                              aria-hidden="true"
                            />
                            [{cit.ref}] {cit.title}
                          </span>
                          <span>{copy.sourceLabel}</span>
                        </button>
                      ))}
                    </div>
                  )}

                  {msg.role === 'assistant' && (
                    <div className="saathi-chatbot-bubble-tools">
                      <button
                        type="button"
                        className="saathi-chatbot-mini-btn"
                        onClick={() => handleSpeak(msg)}
                      >
                        <Volume2 size={13} aria-hidden="true" />
                        <span>{speakingId === msg.id ? copy.stopListening : copy.listen}</span>
                      </button>
                      {speechErrorId === msg.id && <p role="status">{t('tts.playbackError')}</p>}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {translating && (
              <div className="saathi-chatbot-translating" role="status" aria-live="polite">
                {copy.translating}
              </div>
            )}

            {loading && (
              <div className="saathi-chatbot-msg assistant">
                <img
                  src={`${import.meta.env.BASE_URL}images/logo/saathi-book.png`}
                  alt=""
                  aria-hidden="true"
                  className="saathi-chatbot-msg-avatar"
                />
                <div className="saathi-chatbot-bubble assistant" role="status">
                  {copy.thinking}
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {messages.length <= 2 && (
            <div className="saathi-chatbot-prompts">
              {copy.prompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  className="saathi-chatbot-prompt-chip"
                  onClick={() => sendQuestion(prompt)}
                >
                  {prompt}
                </button>
              ))}
            </div>
          )}

          <div className="saathi-chatbot-input-wrap">
            <form
              className="saathi-chatbot-form"
              onSubmit={(e) => {
                e.preventDefault();
                sendQuestion();
              }}
            >
              <input
                ref={inputRef}
                type="text"
                className="saathi-chatbot-input"
                value={input}
                onChange={(e) => {
                  setInput(e.target.value);
                  if (inputError) setInputError('');
                }}
                placeholder={copy.placeholder}
                aria-label={copy.placeholder}
                aria-invalid={Boolean(inputError)}
              />
              <button type="submit" className="saathi-chatbot-send-btn" disabled={loading}>
                <Send size={16} aria-hidden="true" />
                <span>{copy.send}</span>
              </button>
            </form>
            {inputError && (
              <p className="saathi-chatbot-error-note" role="alert">
                {inputError}
              </p>
            )}
          </div>
        </section>
      )}

      <button
        ref={launcherRef}
        type="button"
        className={`saathi-chatbot-launcher ${isOpen ? 'is-open' : ''}`}
        onClick={handleToggle}
        aria-expanded={isOpen}
        aria-controls="saathi-chatbot-panel"
        aria-label={isOpen ? copy.closeAria : copy.openAria}
      >
        {isOpen ? (
          <X size={24} aria-hidden="true" />
        ) : (
          <>
            <img
              src={`${import.meta.env.BASE_URL}images/logo/saathi-book.png`}
              alt=""
              aria-hidden="true"
              className="saathi-chatbot-launcher-logo"
            />
            <span className="saathi-chatbot-launcher-text">
              <span>{copy.launcherTitle}</span>
              <span className="saathi-chatbot-launcher-sub">{copy.launcherSub}</span>
            </span>
          </>
        )}
      </button>

      {selectedSource && (
        <SourceDetailModal source={selectedSource} onClose={() => setSelectedSource(null)} />
      )}
    </>
  );
}
