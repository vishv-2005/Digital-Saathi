import React, { useEffect, useRef, useState } from 'react';
import { FileText, Send, ShieldAlert, Trash2, Volume2, X } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { askAiAssistant, getDocumentDetails } from '../services/api';
import { getOfflineAiReply } from '../data/aiKnowledgeBase';
import { speakText, stopSpeaking } from '../utils/speech';
import MarkdownMessage from './MarkdownMessage';
import SourceDetailModal from './SourceDetailModal';

const CHATBOT_COPY = {
  en: {
    launcherTitle: 'Saathi Help',
    launcherSub: 'Ask cyber safety',
    openAria: 'Open Digital Saathi safety chatbot',
    closeAria: 'Close Digital Saathi safety chatbot',
    title: 'Digital Saathi Assistant',
    liveStatus: 'Connected to RAG AI',
    localStatus: 'Verified Local Guide',
    safetyNotice: 'Educational guide only — never share real OTPs, UPI PINs, or passwords.',
    welcome:
      'Hello! I am **Digital Saathi**. Ask me anything about cyber safety — for example, **steps to report a scam**, UPI safety, or spotting fake links.',
    placeholder: 'Ask a question (e.g., steps to report a scam)...',
    send: 'Send',
    thinking: 'Checking verified cyber safety guidance...',
    clearAria: 'Clear chat history',
    listen: 'Read Aloud',
    stopListening: 'Stop',
    sourceLabel: 'Source',
    emptyError: 'Please type a question before sending.',
    prompts: [
      'Steps to report a scam',
      'How do I check if a UPI request is safe?',
      'How to make a strong password?',
    ],
  },
  hi: {
    launcherTitle: 'साथी मदद',
    launcherSub: 'साइबर सुरक्षा पूछें',
    openAria: 'डिजिटल साथी सुरक्षा चैटबॉट खोलें',
    closeAria: 'डिजिटल साथी सुरक्षा चैटबॉट बंद करें',
    title: 'डिजिटल साथी सहायक',
    liveStatus: 'RAG AI से जुड़ा है',
    localStatus: 'सत्यापित स्थानीय गाइड',
    safetyNotice: 'केवल शैक्षिक सहायता — कभी असली OTP, UPI पिन या पासवर्ड न लिखें।',
    welcome:
      'नमस्ते! मैं **डिजिटल साथी** हूँ। मुझसे साइबर सुरक्षा के बारे में पूछें — जैसे **स्कैम की रिपोर्ट करने के चरण**, UPI सुरक्षा, या नकली लिंक पहचानना।',
    placeholder: 'अपना सवाल लिखें (जैसे: स्कैम की रिपोर्ट कैसे करें)...',
    send: 'भेजें',
    thinking: 'सत्यापित सुरक्षा जानकारी देख रहा हूँ...',
    clearAria: 'चैट साफ़ करें',
    listen: 'सुनें',
    stopListening: 'रोकें',
    sourceLabel: 'स्रोत',
    emptyError: 'भेजने से पहले कृपया अपना सवाल लिखें।',
    prompts: [
      'स्कैम की रिपोर्ट करने के चरण बताएं',
      'UPI भुगतान सुरक्षित कैसे रखें?',
      'मजबूत पासवर्ड कैसे बनाएं?',
    ],
  },
  gu: {
    launcherTitle: 'સાથી મદદ',
    launcherSub: 'સાયબર સુરક્ષા પૂછો',
    openAria: 'ડિજિટલ સાથી સુરક્ષા ચેટબોટ ખોલો',
    closeAria: 'ડિજિટલ સાથી સુરક્ષા ચેટબોટ બંધ કરો',
    title: 'ડિજિટલ સાથી સહાયક',
    liveStatus: 'RAG AI સાથે જોડાયેલ',
    localStatus: 'ચકાસાયેલ સ્થાનિક માર્ગદર્શિકા',
    safetyNotice: 'માત્ર શૈક્ષણિક સહાય — ક્યારેય અસલી OTP, UPI પિન કે પાસવર્ડ ન લખશો.',
    welcome:
      'નમસ્તે! હું **ડિજિટલ સાથી** છું. મને સાયબર સુરક્ષા વિશે પૂછો — જેમ કે **સ્કેમની ફરિયાદ કરવાના પગલાં**, UPI સુરક્ષા, કે નકલી લિંક ઓળખવી.',
    placeholder: 'તમારો પ્રશ્ન લખો (દા.ત. સ્કેમની ફરિયાદ કેવી રીતે કરવી)...',
    send: 'મોકલો',
    thinking: 'ચકાસાયેલ સુરક્ષા માહિતી તપાસી રહ્યો છું...',
    clearAria: 'ચેટ સાફ કરો',
    listen: 'સાંભળો',
    stopListening: 'બંધ કરો',
    sourceLabel: 'સ્રોત',
    emptyError: 'મોકલતા પહેલા કૃપા કરીને પ્રશ્ન લખો.',
    prompts: [
      'સ્કેમની ફરિયાદ કરવાના પગલાં જણાવો',
      'UPI ચુકવણી સુરક્ષિત કેવી રીતે રાખવી?',
      'મજબૂત પાસવર્ડ કેવી રીતે બનાવવો?',
    ],
  },
};

function makeWelcomeMessage(language) {
  const copy = CHATBOT_COPY[language] || CHATBOT_COPY.en;
  return {
    id: `welcome-${language}`,
    role: 'assistant',
    text: copy.welcome,
    citations: [],
  };
}

export default function ChatbotWidget() {
  const { language } = useLanguage();
  const copy = CHATBOT_COPY[language] || CHATBOT_COPY.en;

  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [inputError, setInputError] = useState('');
  const [loading, setLoading] = useState(false);
  const [backendConnected, setBackendConnected] = useState(true);
  const [speakingId, setSpeakingId] = useState(null);
  const [selectedSource, setSelectedSource] = useState(null);
  const [messages, setMessages] = useState(() => [makeWelcomeMessage(language)]);

  const launcherRef = useRef(null);
  const inputRef = useRef(null);
  const messagesEndRef = useRef(null);

  // Refresh greeting when user has not sent a message yet and switches language
  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].id.startsWith('welcome-')) {
        return [makeWelcomeMessage(language)];
      }
      return prev;
    });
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
    return () => {
      stopSpeaking();
    };
  }, []);

  const handleToggle = () => {
    setIsOpen((prev) => {
      const next = !prev;
      if (!next) {
        stopSpeaking();
        setSpeakingId(null);
      }
      return next;
    });
  };

  const handleClear = () => {
    stopSpeaking();
    setSpeakingId(null);
    setInputError('');
    setMessages([makeWelcomeMessage(language)]);
  };

  const handleSpeak = (msg) => {
    if (speakingId === msg.id) {
      stopSpeaking();
      setSpeakingId(null);
      return;
    }
    setSpeakingId(msg.id);
    speakText(msg.text, language, {
      onStart: () => setSpeakingId(msg.id),
      onEnd: () => setSpeakingId(null),
      onError: () => setSpeakingId(null),
    });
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
    const userMsg = { id: `u-${Date.now()}`, role: 'user', text: query };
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

    const aiMsg = {
      id: `a-${Date.now()}`,
      role: 'assistant',
      text: replyObj.reply,
      citations: Array.isArray(replyObj.citations) ? replyObj.citations : [],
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
              <img src="/images/logo/saathi-chatbot-logo.svg" alt="" aria-hidden="true" />
              <div>
                <h2 className="saathi-chatbot-title">{copy.title}</h2>
                <span className="saathi-chatbot-status">
                  <span
                    className={`saathi-chatbot-status-dot ${backendConnected ? '' : 'offline'}`}
                    aria-hidden="true"
                  />
                  {backendConnected ? copy.liveStatus : copy.localStatus}
                </span>
              </div>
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
                  stopSpeaking();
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

          <div className="saathi-chatbot-safety-bar">
            <ShieldAlert size={15} color="#b45309" style={{ flexShrink: 0 }} aria-hidden="true" />
            <span>{copy.safetyNotice}</span>
          </div>

          <div className="saathi-chatbot-messages" role="log" aria-live="polite" aria-label={copy.title}>
            {messages.map((msg) => (
              <div key={msg.id} className={`saathi-chatbot-msg ${msg.role}`}>
                {msg.role === 'assistant' && (
                  <img
                    src="/images/logo/saathi-chatbot-logo.svg"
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
                    </div>
                  )}
                </div>
              </div>
            ))}

            {loading && (
              <div className="saathi-chatbot-msg assistant">
                <img
                  src="/images/logo/saathi-chatbot-logo.svg"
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
              src="/images/logo/saathi-chatbot-logo.svg"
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
