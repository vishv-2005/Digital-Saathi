import React from 'react';
import { Mic, Square, Volume2, X, Loader, AlertCircle } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';

/**
 * VoiceMode - Conversational Voice Interface
 *
 * Provides a focused modal interface for natural voice conversation
 * with Digital Shaathi AI Assistant.
 */

export default function VoiceMode({
  isActive,
  state,
  transcript,
  interimTranscript,
  errorMessage,
  lastResponse,
  onClose,
  onInterrupt,
  onManualSubmit,
  isListening,
  isProcessing,
  isSpeaking,
  hasError,
}) {
  const { language } = useLanguage();

  const getStateMessage = () => {
    if (hasError) {
      return {
        en: 'Something went wrong',
        hi: 'कुछ गलत हुआ',
        gu: 'કંઈક ખોટું થયું',
      }[language];
    }

    if (isSpeaking) {
      return {
        en: 'Digital Shaathi is speaking...',
        hi: 'डिजिटल साथी बोल रहा है...',
        gu: 'ડિજિટલ સાથી બોલી રહ્યો છે...',
      }[language];
    }

    if (isProcessing) {
      return {
        en: 'Let me think...',
        hi: 'मुझे सोचने दो...',
        gu: 'મને વિચારવા દો...',
      }[language];
    }

    if (isListening) {
      if (interimTranscript) {
        return {
          en: 'I\'m listening...',
          hi: 'मैं सुन रहा हूँ...',
          gu: 'હું સાંભળી રહ્યો છું...',
        }[language];
      }
      return {
        en: 'Listening... Speak now',
        hi: 'सुन रहा है... अब बोलें',
        gu: 'સાંભળી રહ્યું છે... હવે બોલો',
      }[language];
    }

    return {
      en: 'Tap the microphone to talk',
      hi: 'बात करने के लिए माइक्रोफ़ोन पर टैप करें',
      gu: 'વાત કરવા માટે માઇક્રોફોન પર ટૅપ કરો',
    }[language];
  };

  if (!isActive) return null;

  return (
    <div
      className="voice-mode-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={
        {
          en: 'Voice conversation mode',
          hi: 'वॉयस बातचीत मोड',
          gu: 'વૉઇસ વાર્તાલાપ મોડ',
        }[language]
      }
    >
      <div className="voice-mode-container">
        {/* Header */}
        <div className="voice-mode-header">
          <div className="voice-mode-title">
            <img
              src={`${import.meta.env.BASE_URL}images/logo/digital-saathi-logo.svg`}
              alt="Digital Shaathi"
              className="voice-mode-avatar"
            />
            <div>
              <h2>
                {{
                  en: 'Voice Conversation',
                  hi: 'वॉयस बातचीत',
                  gu: 'વૉઇસ વાર્તાલાપ',
                }[language]}
              </h2>
              <p className="voice-mode-subtitle">
                {{
                  en: 'Ask questions naturally',
                  hi: 'स्वाभाविक रूप से प्रश्न पूछें',
                  gu: 'સ્વાભાવિક રીતે પ્રશ્નો પૂછો',
                }[language]}
              </p>
            </div>
          </div>
          <button
            type="button"
            className="voice-mode-close"
            onClick={onClose}
            aria-label={
              {
                en: 'Close voice mode',
                hi: 'वॉयस मोड बंद करें',
                gu: 'વૉઇસ મોડ બંધ કરો',
              }[language]
            }
          >
            <X size={24} />
          </button>
        </div>

        {/* Main Voice Interface */}
        <div className="voice-mode-main">
          {/* Visual State Indicator */}
          <div className="voice-mode-visual">
            {hasError ? (
              <div className="voice-mode-icon voice-mode-icon-error">
                <AlertCircle size={80} />
              </div>
            ) : isSpeaking ? (
              <div className="voice-mode-icon voice-mode-icon-speaking">
                <Volume2 size={80} />
                <div className="voice-waveform">
                  <span></span>
                  <span></span>
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            ) : isProcessing ? (
              <div className="voice-mode-icon voice-mode-icon-processing">
                <Loader size={80} className="voice-spinner" />
              </div>
            ) : isListening ? (
              <div className="voice-mode-icon voice-mode-icon-listening">
                <Mic size={80} />
                <div className="voice-pulse-ring"></div>
              </div>
            ) : (
              <div className="voice-mode-icon voice-mode-icon-idle">
                <Mic size={80} />
              </div>
            )}
          </div>

          {/* State Message */}
          <div className="voice-mode-state-msg">
            <p>{getStateMessage()}</p>
          </div>

          {/* Transcript Display */}
          {(transcript || interimTranscript) && (
            <div className="voice-mode-transcript">
              <div className="voice-mode-transcript-label">
                {{
                  en: 'You said:',
                  hi: 'आपने कहा:',
                  gu: 'તમે કહ્યું:',
                }[language]}
              </div>
              <div className="voice-mode-transcript-text">
                {transcript || (
                  <span className="voice-mode-transcript-interim">
                    {interimTranscript}
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Last Response Preview */}
          {lastResponse && !isListening && !isProcessing && (
            <div className="voice-mode-response">
              <div className="voice-mode-response-label">
                {{
                  en: 'Digital Shaathi:',
                  hi: 'डिजिटल साथी:',
                  gu: 'ડિજિટલ સાથી:',
                }[language]}
              </div>
              <div className="voice-mode-response-text">
                {lastResponse.substring(0, 200)}
                {lastResponse.length > 200 ? '...' : ''}
              </div>
            </div>
          )}

          {/* Error Message */}
          {hasError && errorMessage && (
            <div className="voice-mode-error" role="alert">
              <AlertCircle size={18} />
              <span>{errorMessage}</span>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="voice-mode-actions">
          {isSpeaking ? (
            <button
              type="button"
              className="voice-mode-btn voice-mode-btn-interrupt"
              onClick={onInterrupt}
            >
              <Square size={20} />
              <span>
                {{
                  en: 'Stop Speaking',
                  hi: 'बोलना बंद करें',
                  gu: 'બોલવાનું બંધ કરો',
                }[language]}
              </span>
            </button>
          ) : isProcessing ? (
            <div className="voice-mode-btn voice-mode-btn-disabled">
              <Loader size={20} className="voice-spinner" />
              <span>
                {{
                  en: 'Processing...',
                  hi: 'प्रोसेस हो रहा है...',
                  gu: 'પ્રક્રિયા કરી રહ્યું છે...',
                }[language]}
              </span>
            </div>
          ) : (
            <>
              {transcript && !isListening && (
                <button
                  type="button"
                  className="voice-mode-btn voice-mode-btn-submit"
                  onClick={onManualSubmit}
                >
                  <span>
                    {{
                      en: 'Ask This Question',
                      hi: 'यह प्रश्न पूछें',
                      gu: 'આ પ્રશ્ન પૂછો',
                    }[language]}
                  </span>
                </button>
              )}
            </>
          )}
        </div>

        {/* Help Text */}
        <div className="voice-mode-help">
          <p>
            {{
              en: 'Speak naturally. The AI will respond automatically and listen for your next question.',
              hi: 'स्वाभाविक रूप से बोलें। AI स्वचालित रूप से उत्तर देगा और आपके अगले प्रश्न के लिए सुनेगा।',
              gu: 'સ્વાભાવિક રીતે બોલો. AI આપમેળે જવાબ આપશે અને તમારા આગામી પ્રશ્ન માટે સાંભળશે.',
            }[language]}
          </p>
        </div>
      </div>
    </div>
  );
}
