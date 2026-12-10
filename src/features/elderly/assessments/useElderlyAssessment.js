import { useReducer, useEffect, useState, useCallback, useRef } from 'react';
import { getStoredItem, setStoredItem, removeStoredItem } from '../../../utils/storage';
import {
  ASSESSMENT_STORAGE_KEY,
  createInitialAssessmentState,
  sanitizeAssessmentState,
  getAssessmentStatus,
  startAssessmentDraft,
  updateDraftAnswer,
  updateDraftConfidence,
  setDraftIndex,
  setDraftStep,
  submitAssessment,
  skipAssessment,
  saveAssessmentFeedback,
  detectStorageAvailability,
} from './assessmentUtils';

function assessmentReducer(state, action) {
  switch (action.type) {
    case 'START_DRAFT':
      return startAssessmentDraft(state, action.form, action.trainingExposure);
    case 'SET_ANSWER':
      return updateDraftAnswer(state, action.questionId, action.choiceId);
    case 'SET_CONFIDENCE':
      return updateDraftConfidence(state, action.itemId, action.rating);
    case 'SET_INDEX':
      return setDraftIndex(state, action.index);
    case 'SET_STEP':
      return setDraftStep(state, action.step);
    case 'SUBMIT':
      return submitAssessment(state, action.trainingExposure);
    case 'SKIP':
      return skipAssessment(state, action.trainingExposure);
    case 'SAVE_FEEDBACK':
      return saveAssessmentFeedback(state, action.responses);
    case 'RESET':
      return createInitialAssessmentState();
    default:
      return state;
  }
}

export function useElderlyAssessment(trainingExposure) {
  const [storageAvailable, setStorageAvailable] = useState(() => detectStorageAvailability());
  const [resetStorageWarning, setResetStorageWarning] = useState(false);
  const shouldPersistRef = useRef(false);

  const [state, dispatch] = useReducer(
    assessmentReducer,
    trainingExposure,
    (initialExposure) =>
      sanitizeAssessmentState(
        getStoredItem(ASSESSMENT_STORAGE_KEY, null),
        initialExposure
      )
  );

  useEffect(() => {
    if (!shouldPersistRef.current) return;
    const saved = setStoredItem(ASSESSMENT_STORAGE_KEY, state);
    setStorageAvailable(saved && detectStorageAvailability());
  }, [state]);

  const effectiveStatus = getAssessmentStatus(state, trainingExposure);

  const startPre = useCallback(() => {
    shouldPersistRef.current = true;
    setResetStorageWarning(false);
    dispatch({ type: 'START_DRAFT', form: 'pre', trainingExposure });
  }, [trainingExposure]);

  const startPost = useCallback(() => {
    shouldPersistRef.current = true;
    setResetStorageWarning(false);
    dispatch({ type: 'START_DRAFT', form: 'post', trainingExposure });
  }, [trainingExposure]);

  const setAnswer = useCallback((questionId, choiceId) => {
    shouldPersistRef.current = true;
    dispatch({ type: 'SET_ANSWER', questionId, choiceId });
  }, []);

  const setConfidence = useCallback((itemId, rating) => {
    shouldPersistRef.current = true;
    dispatch({ type: 'SET_CONFIDENCE', itemId, rating });
  }, []);

  const setQuestionIndex = useCallback((index) => {
    shouldPersistRef.current = true;
    dispatch({ type: 'SET_INDEX', index });
  }, []);

  const setStep = useCallback((step) => {
    shouldPersistRef.current = true;
    dispatch({ type: 'SET_STEP', step });
  }, []);

  const submitCurrent = useCallback(() => {
    shouldPersistRef.current = true;
    dispatch({ type: 'SUBMIT', trainingExposure });
  }, [trainingExposure]);

  const skip = useCallback(() => {
    shouldPersistRef.current = true;
    setResetStorageWarning(false);
    dispatch({ type: 'SKIP', trainingExposure });
  }, [trainingExposure]);

  const saveFeedback = useCallback((responses) => {
    shouldPersistRef.current = true;
    dispatch({ type: 'SAVE_FEEDBACK', responses });
  }, []);

  const resetAssessment = useCallback(() => {
    shouldPersistRef.current = false;
    const removed = removeStoredItem(ASSESSMENT_STORAGE_KEY);
    let clearedByOverwrite = false;
    if (!removed) {
      // Fallback: if removeItem is blocked, overwrite with null so sanitized reload starts clean
      clearedByOverwrite = setStoredItem(ASSESSMENT_STORAGE_KEY, null);
    }
    dispatch({ type: 'RESET' });
    setResetStorageWarning(!removed && !clearedByOverwrite);
    setStorageAvailable(removed ? detectStorageAvailability() : false);
  }, []);

  return {
    state: { ...state, status: effectiveStatus },
    storageAvailable,
    resetStorageWarning,
    startPre,
    startPost,
    setAnswer,
    setConfidence,
    setQuestionIndex,
    setStep,
    submitCurrent,
    skip,
    saveFeedback,
    resetAssessment,
  };
}
