import { useState, useRef, useCallback, useEffect } from 'react';
import {
  createSpeechRecognition,
  speakText,
  stopSpeaking,
  isSpeechRecognitionSupported,
  isSpeechSupported,
} from '../utils/speech';

/**
 * Voice Conversation State Machine
 *
 * States:
 * - idle: Not active
 * - requesting_permission: Waiting for microphone permission
 * - listening: Actively recording user speech
 * - processing: Sending question to API
 * - speaking: AI is speaking response
 * - interrupted: User interrupted AI speech
 * - error: Error state
 */

const VOICE_STATES = {
  IDLE: 'idle',
  REQUESTING_PERMISSION: 'requesting_permission',
  LISTENING: 'listening',
  PROCESSING: 'processing',
  SPEAKING: 'speaking',
  INTERRUPTED: 'interrupted',
  ERROR: 'error',
};

const SILENCE_TIMEOUT = 1500; // ms after speech ends before auto-submit
const MIN_TRANSCRIPT_LENGTH = 3; // minimum characters to consider valid

export function useVoiceConversation({
  language = 'en',
  onQuestion,
  autoSubmit = true,
  autoResume = true,
}) {
  const [state, setState] = useState(VOICE_STATES.IDLE);
  const [transcript, setTranscript] = useState('');
  const [interimTranscript, setInterimTranscript] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isActive, setIsActive] = useState(false);

  const recognitionRef = useRef(null);
  const silenceTimerRef = useRef(null);
  const lastTranscriptRef = useRef('');
  const isSubmittingRef = useRef(false);
  const hasSubmittedRef = useRef(false);
  const speakingUtteranceRef = useRef(null);
  const shouldResumeAfterSpeakingRef = useRef(false);

  const isVoiceSupported =
    isSpeechRecognitionSupported() && isSpeechSupported();

  // Clear silence timer
  const clearSilenceTimer = useCallback(() => {
    if (silenceTimerRef.current) {
      clearTimeout(silenceTimerRef.current);
      silenceTimerRef.current = null;
    }
  }, []);

  // Stop all voice activities
  const stopAllVoiceActivities = useCallback(() => {
    // Stop recognition
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {}
      recognitionRef.current = null;
    }

    // Stop speech synthesis
    stopSpeaking();
    speakingUtteranceRef.current = null;

    // Clear timers
    clearSilenceTimer();

    // Reset refs
    isSubmittingRef.current = false;
    hasSubmittedRef.current = false;
    lastTranscriptRef.current = '';
    shouldResumeAfterSpeakingRef.current = false;
  }, [clearSilenceTimer]);

  // Submit question to API
  const submitQuestion = useCallback(
    async (text) => {
      const cleanText = text.trim();

      // Prevent duplicate submissions
      if (
        isSubmittingRef.current ||
        hasSubmittedRef.current ||
        cleanText.length < MIN_TRANSCRIPT_LENGTH ||
        cleanText === lastTranscriptRef.current
      ) {
        return false;
      }

      isSubmittingRef.current = true;
      hasSubmittedRef.current = true;
      lastTranscriptRef.current = cleanText;

      setState(VOICE_STATES.PROCESSING);
      setTranscript(cleanText);
      setInterimTranscript('');
      clearSilenceTimer();

      try {
        if (onQuestion) {
          await onQuestion(cleanText);
        }
        return true;
      } catch (error) {
        setState(VOICE_STATES.ERROR);
        setErrorMessage(
          language === 'hi'
            ? 'प्रश्न भेजने में विफल। कृपया फिर से प्रयास करें।'
            : language === 'gu'
            ? 'પ્રશ્ન મોકલવામાં નિષ્ફળ. કૃપા કરીને ફરી પ્રયાસ કરો.'
            : 'Failed to send question. Please try again.'
        );
        return false;
      } finally {
        isSubmittingRef.current = false;
      }
    },
    [onQuestion, language, clearSilenceTimer]
  );

  // Start listening
  const startListening = useCallback(() => {
    if (!isVoiceSupported) {
      setState(VOICE_STATES.ERROR);
      setErrorMessage(
        language === 'hi'
          ? 'आपका ब्राउज़र वॉयस इनपुट का समर्थन नहीं करता।'
          : language === 'gu'
          ? 'તમારું બ્રાઉઝર વૉઇસ ઇનપુટ સપોર્ટ કરતું નથી.'
          : 'Your browser does not support voice input.'
      );
      return false;
    }

    if (state === VOICE_STATES.LISTENING) {
      return false;
    }

    setState(VOICE_STATES.REQUESTING_PERMISSION);
    setErrorMessage('');
    setTranscript('');
    setInterimTranscript('');
    hasSubmittedRef.current = false;
    lastTranscriptRef.current = '';

    const recognition = createSpeechRecognition(language, {
      onStart: () => {
        setState(VOICE_STATES.LISTENING);
        hasSubmittedRef.current = false;
      },
      onInterim: (interim) => {
        setInterimTranscript(interim);
        clearSilenceTimer();
      },
      onFinal: (final) => {
        const finalText = final.trim();
        setInterimTranscript('');

        if (finalText && finalText.length >= MIN_TRANSCRIPT_LENGTH) {
          setTranscript(finalText);

          // Set silence timer for auto-submit
          if (autoSubmit && !hasSubmittedRef.current) {
            clearSilenceTimer();
            silenceTimerRef.current = setTimeout(() => {
              submitQuestion(finalText);
            }, SILENCE_TIMEOUT);
          }
        }
      },
      onError: (errorMsg, errorCode) => {
        clearSilenceTimer();

        // Don't treat 'aborted' or 'no-speech' as critical errors during active conversation
        if (errorCode === 'aborted' && isActive) {
          return;
        }

        if (errorCode === 'no-speech' && isActive) {
          // Resume listening after short pause
          if (autoResume && shouldResumeAfterSpeakingRef.current) {
            setTimeout(() => {
              startListening();
            }, 500);
          }
          return;
        }

        setState(VOICE_STATES.ERROR);
        setErrorMessage(errorMsg);
        recognitionRef.current = null;
      },
      onEnd: () => {
        // Recognition ended - check if we should restart
        if (
          state === VOICE_STATES.LISTENING &&
          isActive &&
          !hasSubmittedRef.current
        ) {
          // Natural end without submission - keep transcript for manual submission
          setState(VOICE_STATES.IDLE);
        }
        recognitionRef.current = null;
      },
    });

    if (recognition) {
      recognitionRef.current = recognition;
      try {
        recognition.start();
        return true;
      } catch (error) {
        setState(VOICE_STATES.ERROR);
        setErrorMessage(
          language === 'hi'
            ? 'माइक्रोफ़ोन शुरू नहीं हो सका।'
            : language === 'gu'
            ? 'માઇક્રોફોન શરૂ કરી શક્યા નહીં.'
            : 'Could not start microphone.'
        );
        recognitionRef.current = null;
        return false;
      }
    }

    return false;
  }, [
    isVoiceSupported,
    language,
    state,
    autoSubmit,
    autoResume,
    isActive,
    submitQuestion,
    clearSilenceTimer,
  ]);

  // Stop listening
  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {}
    }
    clearSilenceTimer();
    setState(VOICE_STATES.IDLE);
    setInterimTranscript('');
  }, [clearSilenceTimer]);

  // Speak response
  const speakResponse = useCallback(
    (text) => {
      if (!text || state === VOICE_STATES.SPEAKING) {
        return false;
      }

      stopSpeaking(); // Stop any ongoing speech
      setState(VOICE_STATES.SPEAKING);
      setErrorMessage('');

      const success = speakText(text, language, {
        onStart: () => {
          setState(VOICE_STATES.SPEAKING);
        },
        onEnd: () => {
          setState(VOICE_STATES.IDLE);

          // Auto-resume listening after speaking if still active
          if (isActive && autoResume && shouldResumeAfterSpeakingRef.current) {
            setTimeout(() => {
              hasSubmittedRef.current = false;
              lastTranscriptRef.current = '';
              startListening();
            }, 800);
          }
        },
        onError: (errorMsg) => {
          setState(VOICE_STATES.ERROR);
          setErrorMessage(errorMsg);

          // Still try to resume listening
          if (isActive && autoResume) {
            setTimeout(() => {
              setState(VOICE_STATES.IDLE);
              hasSubmittedRef.current = false;
              startListening();
            }, 1000);
          }
        },
      });

      if (!success) {
        setState(VOICE_STATES.ERROR);
        setErrorMessage(
          language === 'hi'
            ? 'ऑडियो चलाने में विफल।'
            : language === 'gu'
            ? 'ઑડિયો પ્લે કરવામાં નિષ્ફળ.'
            : 'Failed to play audio.'
        );
      }

      return success;
    },
    [language, state, isActive, autoResume, startListening]
  );

  // Interrupt speaking
  const interruptSpeaking = useCallback(() => {
    if (state === VOICE_STATES.SPEAKING) {
      stopSpeaking();
      setState(VOICE_STATES.INTERRUPTED);

      // Resume listening after interruption if still active
      if (isActive && autoResume) {
        setTimeout(() => {
          hasSubmittedRef.current = false;
          lastTranscriptRef.current = '';
          startListening();
        }, 500);
      }
    }
  }, [state, isActive, autoResume, startListening]);

  // Start voice mode
  const startVoiceMode = useCallback(() => {
    setIsActive(true);
    shouldResumeAfterSpeakingRef.current = true;
    setState(VOICE_STATES.IDLE);
    setErrorMessage('');
    setTranscript('');
    setInterimTranscript('');
    hasSubmittedRef.current = false;
    lastTranscriptRef.current = '';

    // Start listening immediately
    setTimeout(() => {
      startListening();
    }, 100);
  }, [startListening]);

  // End voice mode
  const endVoiceMode = useCallback(() => {
    stopAllVoiceActivities();
    setIsActive(false);
    shouldResumeAfterSpeakingRef.current = false;
    setState(VOICE_STATES.IDLE);
    setTranscript('');
    setInterimTranscript('');
    setErrorMessage('');
  }, [stopAllVoiceActivities]);

  // Manual submit (for user clicking button)
  const manualSubmit = useCallback(() => {
    const finalTranscript = transcript || interimTranscript;
    if (finalTranscript.trim()) {
      stopListening();
      submitQuestion(finalTranscript);
    }
  }, [transcript, interimTranscript, submitQuestion, stopListening]);

  // Cleanup on unmount or language change
  useEffect(() => {
    return () => {
      stopAllVoiceActivities();
    };
  }, [language, stopAllVoiceActivities]);

  return {
    // State
    state,
    isActive,
    transcript,
    interimTranscript,
    errorMessage,
    isVoiceSupported,

    // Actions
    startVoiceMode,
    endVoiceMode,
    startListening,
    stopListening,
    speakResponse,
    interruptSpeaking,
    manualSubmit,

    // Utils
    isListening: state === VOICE_STATES.LISTENING,
    isProcessing: state === VOICE_STATES.PROCESSING,
    isSpeaking: state === VOICE_STATES.SPEAKING,
    hasError: state === VOICE_STATES.ERROR,
  };
}
