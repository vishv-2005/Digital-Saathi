import React, { useState, useRef } from 'react';
import {
  Bot,
  Send,
  Mic,
  Volume2,
  BookOpen,
  PlayCircle,
  ShieldAlert,
  Trash2,
  FileText,
} from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { kidsLessons } from '../../data/lessons';
import { askAiAssistant, getDocumentDetails } from '../../services/api';
import { getOfflineAiReply } from '../../data/aiKnowledgeBase';
import {
  speakText,
  stopSpeaking,
  isSpeechRecognitionSupported,
  createSpeechRecognition,
} from '../../utils/speech';
import MarkdownMessage from '../../components/MarkdownMessage';
import SourceDetailModal from '../../components/SourceDetailModal';

function getWelcomeMessage(language) {
  return {
    id: 'welcome',
    role: 'assistant',
    text:
      language === 'hi'
        ? 'नमस्ते! मैं डिजिटल साथी हूँ। मुझसे UPI सुरक्षा, पासवर्ड, संदिग्ध संदेश या सरकारी डिजिटल सेवाओं के बारे में कोई भी प्रश्न पूछें!'
        : language === 'gu'
        ? 'નમસ્તે! હું ડિજિટલ સાથી છું. મને UPI સુરક્ષા, પાસવર્ડ, શંકાસ્પદ સંદેશા કે સરકારી ડિજિટલ સેવાઓ વિશે કોઈપણ પ્રશ્ન પૂછો!'
        : 'Hello! I am Digital Saathi. Ask me any question about UPI awareness, strong passwords, suspicious messages, or online safety!',
    relatedLessonIndex: 0,
    relatedSection: 'kids-learn',
    citations: [],
  };
}

export default function KidsAIAssistant({ onNavigateSection, onJumpToLesson, onOpenPracticeTab }) {
  const { language, t } = useLanguage();
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const [interimTranscript, setInterimTranscript] = useState('');
  const [recognitionError, setRecognitionError] = useState('');
  const [speaking, setSpeaking] = useState(false);
  const [backendConnected, setBackendConnected] = useState(false);
  const [errorNotice, setErrorNotice] = useState('');
  const [selectedSource, setSelectedSource] = useState(null);
  const [messages, setMessages] = useState(() => [getWelcomeMessage(language)]);
  const [recognitionInstance, setRecognitionInstance] = useState(null);

  // Refs to track voice submission and prevent duplicate submissions
  const hasSubmittedTranscriptRef = useRef(false);
  const isVoiceSubmissionRef = useRef(false);
  const finalTranscriptRef = useRef('');
  const autoSubmitTimerRef = useRef(null);

  const voiceSupported = isSpeechRecognitionSupported();
  const suggestions = t('kids.aiAssistant.suggestions');

  // Cleanup speech when language changes or component unmounts
  React.useEffect(() => {
    return () => {
      stopSpeaking();
      if (recognitionInstance) {
        try {
          recognitionInstance.stop();
        } catch {}
      }
      if (autoSubmitTimerRef.current) {
        clearTimeout(autoSubmitTimerRef.current);
      }
    };
  }, [language, recognitionInstance]);

  const handleClearChat = () => {
    stopSpeaking();
    setSpeaking(false);
    setErrorNotice('');
    setMessages([getWelcomeMessage(language)]);
  };

  const handleSourceClick = async (citation) => {
    // Try to fetch complete document details
    if (citation.documentId && backendConnected) {
      try {
        const response = await getDocumentDetails(citation.documentId);
        if (response?.document) {
          setSelectedSource(response.document);
          return;
        }
      } catch (err) {
        console.warn('Failed to fetch document details:', err);
      }
    }

    // Fallback: use citation data as source
    const sourceData = {
      id: citation.documentId,
      title: citation.title,
      doc_type: citation.docType,
      source_url: citation.sourceUrl,
      original_language: citation.language || 'en',
      published_at: citation.publishedAt,
      summary: citation.summary || '',
      raw_text: citation.rawText || '',
    };
    setSelectedSource(sourceData);
  };

  const sendQuestion = async (rawText, isFromVoice = false) => {
    const query = (rawText ?? input).trim();
    if (!query || loading) return;

    const userMsg = { id: `u-${Date.now()}`, role: 'user', text: query };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setErrorNotice('');
    setLoading(true);

    const apiRes = await askAiAssistant({ message: query, language });
    let replyObj;
    if (apiRes && !apiRes.fallback && apiRes.reply) {
      setBackendConnected(true);
      replyObj = apiRes;
    } else {
      setBackendConnected(false);
      if (apiRes?.error) {
        setErrorNotice(`Backend offline (${apiRes.error}) — using verified local educational knowledge base.`);
      }
      replyObj = getOfflineAiReply(query, language);
    }

    const aiMessage = {
      id: `a-${Date.now()}`,
      role: 'assistant',
      text: replyObj.reply,
      citations: Array.isArray(replyObj.citations) ? replyObj.citations : [],
      abstained: Boolean(replyObj.abstained),
      relatedLessonIndex: replyObj.relatedLessonIndex ?? 0,
      relatedSection: replyObj.relatedSection || 'kids-learn',
      practiceTab: replyObj.practiceTab,
    };

    setMessages((prev) => [...prev, aiMessage]);
    setLoading(false);

    // Automatically speak the response if it was submitted via voice
    if (isFromVoice && replyObj.reply) {
      setTimeout(() => {
        speakText(replyObj.reply, language, {
          onStart: () => setSpeaking(true),
          onEnd: () => setSpeaking(false),
          onError: (errorMsg) => {
            setSpeaking(false);
            console.warn('Auto TTS Error:', errorMsg);
          },
        });
      }, 500);
    }
  };

  const handleVoiceInput = () => {
    if (listening) {
      // User manually stopped - cancel any pending submission
      if (autoSubmitTimerRef.current) {
        clearTimeout(autoSubmitTimerRef.current);
        autoSubmitTimerRef.current = null;
      }

      if (recognitionInstance) {
        try {
          recognitionInstance.stop();
        } catch {}
      }
      setListening(false);
      setInterimTranscript('');
      setRecognitionError('');
      hasSubmittedTranscriptRef.current = false;
      finalTranscriptRef.current = '';
      return;
    }

    setListening(true);
    setInterimTranscript('');
    setRecognitionError('');
    hasSubmittedTranscriptRef.current = false;
    finalTranscriptRef.current = '';

    const recognition = createSpeechRecognition(language, {
      onStart: () => {
        setListening(true);
        setRecognitionError('');
        hasSubmittedTranscriptRef.current = false;
        finalTranscriptRef.current = '';
        isVoiceSubmissionRef.current = true;
      },
      onInterim: (transcript) => {
        setInterimTranscript(transcript);

        // Clear any existing auto-submit timer while user is still speaking
        if (autoSubmitTimerRef.current) {
          clearTimeout(autoSubmitTimerRef.current);
          autoSubmitTimerRef.current = null;
        }
      },
      onFinal: (finalTranscript) => {
        // Accumulate final transcript segments
        if (finalTranscript && finalTranscript.trim()) {
          const newText = finalTranscript.trim();

          // Append to existing transcript if we have one
          if (finalTranscriptRef.current) {
            finalTranscriptRef.current = finalTranscriptRef.current + ' ' + newText;
          } else {
            finalTranscriptRef.current = newText;
          }

          // Update input to show the accumulated transcript
          setInput(finalTranscriptRef.current);
          setInterimTranscript('');

          // Clear any existing timer
          if (autoSubmitTimerRef.current) {
            clearTimeout(autoSubmitTimerRef.current);
            autoSubmitTimerRef.current = null;
          }

          // Set a grace period timer to allow for natural pauses
          // Only submit after 1.8 seconds of silence following final transcript
          autoSubmitTimerRef.current = setTimeout(() => {
            const completeTranscript = finalTranscriptRef.current.trim();

            // Only proceed if we have meaningful text and haven't already submitted
            if (completeTranscript.length >= 3 && !hasSubmittedTranscriptRef.current && !loading) {
              hasSubmittedTranscriptRef.current = true;
              setListening(false);

              // Stop recognition
              if (recognitionInstance) {
                try {
                  recognitionInstance.stop();
                } catch {}
                setRecognitionInstance(null);
              }

              // Submit after a brief visual confirmation delay
              setTimeout(() => {
                sendQuestion(completeTranscript, isVoiceSubmissionRef.current);
                isVoiceSubmissionRef.current = false;
              }, 400);
            }
          }, 1800); // 1.8 second grace period for natural pauses
        }
      },
      onError: (errorMsg, errorCode) => {
        // Clear any pending submission
        if (autoSubmitTimerRef.current) {
          clearTimeout(autoSubmitTimerRef.current);
          autoSubmitTimerRef.current = null;
        }

        setRecognitionError(errorMsg);
        setListening(false);
        setInterimTranscript('');
        setRecognitionInstance(null);
        hasSubmittedTranscriptRef.current = false;
        finalTranscriptRef.current = '';
        isVoiceSubmissionRef.current = false;
      },
      onEnd: () => {
        // Recognition ended naturally
        // Don't immediately stop if we have a pending submission timer
        if (!autoSubmitTimerRef.current && !hasSubmittedTranscriptRef.current) {
          setListening(false);
          setInterimTranscript('');
          setRecognitionInstance(null);

          // If we have accumulated transcript but no submission, offer manual submission
          if (finalTranscriptRef.current && finalTranscriptRef.current.trim().length >= 3) {
            setInput(finalTranscriptRef.current);
          }
        }
      },
    });

    if (recognition) {
      setRecognitionInstance(recognition);
      try {
        recognition.start();
      } catch (error) {
        setRecognitionError('Could not start voice input. Please try again.');
        setListening(false);
        setRecognitionInstance(null);
        hasSubmittedTranscriptRef.current = false;
        finalTranscriptRef.current = '';
        isVoiceSubmissionRef.current = false;
      }
    }
  };

  const handleSpeakMessage = (text) => {
    if (speaking) {
      stopSpeaking();
      setSpeaking(false);
      return;
    }

    speakText(text, language, {
      onStart: () => setSpeaking(true),
      onEnd: () => setSpeaking(false),
      onError: (errorMsg) => {
        setSpeaking(false);
        console.warn('TTS Error:', errorMsg);
      },
    });
  };

  return (
    <section id="kids-ai" className="kids-section">
      <div className="container">
        <div className="kids-section-header">
          <div>
            <h2 className="kids-section-title">{t('kids.aiAssistant.title')}</h2>
            <p className="kids-section-desc">{t('kids.aiAssistant.subtitle')}</p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
            <span className="section-badge" style={{ marginBottom: 0 }}>
              <Bot size={15} aria-hidden="true" />
              {backendConnected ? t('kids.aiAssistant.liveBadge') : t('kids.aiAssistant.demoBadge')}
            </span>
            <button
              type="button"
              className="a11y-btn"
              onClick={handleClearChat}
              aria-label="Clear conversation"
            >
              <Trash2 size={15} aria-hidden="true" />
              <span>Clear</span>
            </button>
          </div>
        </div>

        <div className="ai-chat-card">
          <div className="ai-safety-strip">
            <ShieldAlert size={18} color="#b45309" style={{ flexShrink: 0 }} aria-hidden="true" />
            <span>{t('kids.aiAssistant.safetyNotice')}</span>
          </div>

          {errorNotice && (
            <div className="ai-safety-strip" style={{ background: '#f8fafc', borderColor: '#cbd5e1', color: '#475569' }} role="status">
              <span>{errorNotice}</span>
            </div>
          )}

          {recognitionError && (
            <div className="ai-safety-strip" style={{ background: '#fef2f2', borderColor: '#fecaca', color: '#991b1b' }} role="alert">
              <span>{recognitionError}</span>
            </div>
          )}

          {listening && (
            <div
              style={{
                padding: '12px 16px',
                borderRadius: 10,
                background: '#eff6ff',
                border: '1.5px solid #3b82f6',
                marginBottom: 12,
                display: 'flex',
                alignItems: 'center',
                gap: 10,
              }}
              role="status"
              aria-live="polite"
            >
              <Mic
                size={20}
                color="#3b82f6"
                style={{
                  animation: 'pulse 1.5s ease-in-out infinite',
                }}
                aria-hidden="true"
              />
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, color: '#1e40af', fontSize: '0.9rem', marginBottom: 4 }}>
                  {language === 'hi'
                    ? 'सुन रहा है...'
                    : language === 'gu'
                    ? 'સાંભળી રહ્યું છે...'
                    : 'Listening...'}
                </div>
                {interimTranscript && (
                  <div style={{ fontSize: '0.85rem', color: '#64748b', fontStyle: 'italic' }}>
                    "{interimTranscript}"
                  </div>
                )}
              </div>
              <button
                type="button"
                className="a11y-btn"
                onClick={handleVoiceInput}
                style={{ background: '#dc2626', borderColor: '#dc2626', color: '#ffffff' }}
              >
                <span>
                  {language === 'hi' ? 'रोकें' : language === 'gu' ? 'બંધ કરો' : 'Stop'}
                </span>
              </button>
            </div>
          )}

          <div className="ai-messages-list" role="log" aria-live="polite" aria-label={t('kids.aiAssistant.title')}>
            {messages.map((msg) => {
              const relatedLesson =
                msg.role === 'assistant'
                  ? kidsLessons[msg.relatedLessonIndex ?? 0] || kidsLessons[0]
                  : null;
              const relatedLessonTitle = relatedLesson
                ? (relatedLesson[language] || relatedLesson.en).title
                : '';

              return (
                <div key={msg.id} className={`ai-msg-row ${msg.role}`}>
                  {msg.role === 'assistant' && (
                    <img
                      src="/images/kids/cyber-buddy.svg"
                      alt="Cyber Buddy"
                      className="ai-avatar-img"
                    />
                  )}
                  <div className={`ai-bubble ${msg.role}`}>
                    {msg.role === 'assistant' ? (
                      <MarkdownMessage content={msg.text} />
                    ) : (
                      <p style={{ margin: 0 }}>{msg.text}</p>
                    )}

                    {msg.role === 'assistant' && Array.isArray(msg.citations) && msg.citations.length > 0 && (
                      <div style={{ marginTop: 10, display: 'grid', gap: 6 }}>
                        {msg.citations.map((cit, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => handleSourceClick(cit)}
                            style={{
                              padding: '8px 10px',
                              borderRadius: 10,
                              background: '#ffffff',
                              border: '1px solid #bae6fd',
                              fontSize: '0.82rem',
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              gap: 8,
                              cursor: 'pointer',
                              textAlign: 'left',
                              transition: 'all 0.2s ease',
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.background = '#f0f9ff';
                              e.currentTarget.style.borderColor = '#0284c7';
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.background = '#ffffff';
                              e.currentTarget.style.borderColor = '#bae6fd';
                            }}
                          >
                            <span>
                              <FileText size={13} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 5 }} aria-hidden="true" />
                              <strong>[{cit.ref}]</strong> {cit.title}
                            </span>
                            <span style={{ color: '#0284c7', display: 'inline-flex', alignItems: 'center', gap: 3, fontWeight: 700, fontSize: '0.78rem' }}>
                              {language === 'hi' ? 'स्रोत' : language === 'gu' ? 'સ્રોત' : 'Source'}
                            </span>
                          </button>
                        ))}
                      </div>
                    )}

                    {msg.role === 'assistant' && (
                      <div className="ai-bubble-actions">
                        <button
                          type="button"
                          className="a11y-btn"
                          style={{ padding: '5px 10px', fontSize: '0.8rem' }}
                          onClick={() => handleSpeakMessage(msg.text)}
                        >
                          <Volume2 size={14} aria-hidden="true" />
                          <span>
                            {speaking
                              ? (language === 'hi' ? 'रोकें' : language === 'gu' ? 'બંધ કરો' : 'Stop')
                              : t('kids.aiAssistant.listenBtn')}
                          </span>
                        </button>

                        {onJumpToLesson && relatedLesson && (
                          <button
                            type="button"
                            className="a11y-btn"
                            style={{ padding: '5px 10px', fontSize: '0.8rem' }}
                            onClick={() => onJumpToLesson(msg.relatedLessonIndex ?? 0)}
                          >
                            <BookOpen size={14} aria-hidden="true" />
                            <span>
                              {t('kids.aiAssistant.relatedLessonBtn')}: {relatedLessonTitle}
                            </span>
                          </button>
                        )}

                        <button
                          type="button"
                          className="a11y-btn"
                          style={{ padding: '5px 10px', fontSize: '0.8rem' }}
                          onClick={() => {
                            if (msg.practiceTab && onOpenPracticeTab) {
                              onOpenPracticeTab(msg.practiceTab);
                            } else if (onNavigateSection) {
                              onNavigateSection(msg.relatedSection || 'kids-learn');
                            }
                          }}
                        >
                          <PlayCircle size={14} aria-hidden="true" />
                          <span>{t('kids.aiAssistant.startLearningBtn')}</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {loading && (
              <div className="ai-msg-row assistant">
                <img
                  src="/images/kids/cyber-buddy.svg"
                  alt="Cyber Buddy"
                  className="ai-avatar-img"
                />
                <div className="ai-bubble assistant" role="status">
                  <span>Thinking with verified Digital Saathi knowledge...</span>
                </div>
              </div>
            )}
          </div>

          {Array.isArray(suggestions) && (
            <div style={{ marginBottom: 12 }}>
              <span style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--ds-text-muted)', display: 'block', marginBottom: 6 }}>
                {t('kids.aiAssistant.suggestedTitle')}
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {suggestions.map((s, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className="a11y-btn"
                    style={{ fontSize: '0.84rem', padding: '6px 12px' }}
                    onClick={() => sendQuestion(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          <form
            className="ai-input-bar"
            onSubmit={(e) => {
              e.preventDefault();
              sendQuestion();
            }}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t('kids.aiAssistant.placeholder')}
              aria-label={t('kids.aiAssistant.placeholder')}
              className="ai-text-input"
            />

            {voiceSupported && (
              <button
                type="button"
                className={`a11y-btn ${listening ? 'active' : ''}`}
                onClick={handleVoiceInput}
                aria-label={listening ? (language === 'hi' ? 'रिकॉर्डिंग रोकें' : language === 'gu' ? 'રેકોર્ડિંગ બંધ કરો' : 'Stop recording') : t('kids.aiAssistant.voiceStart')}
                style={listening ? { background: '#dc2626', borderColor: '#dc2626', color: '#ffffff' } : {}}
              >
                <Mic size={16} aria-hidden="true" />
                <span className="a11y-btn-hide-sm">
                  {listening ? (language === 'hi' ? 'रोकें' : language === 'gu' ? 'બંધ કરો' : 'Stop') : t('kids.aiAssistant.voiceStart')}
                </span>
              </button>
            )}

            <button type="submit" className="btn btn-primary" disabled={loading || !input.trim()}>
              <Send size={16} aria-hidden="true" />
              <span>{t('kids.aiAssistant.sendBtn')}</span>
            </button>
          </form>
        </div>

      </div>

      {selectedSource && (
        <SourceDetailModal
          source={selectedSource}
          onClose={() => setSelectedSource(null)}
        />
      )}
    </section>
  );
}
