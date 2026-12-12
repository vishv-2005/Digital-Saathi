import { useState, useEffect, useCallback, useRef } from 'react';
import { getStoredItem, setStoredItem, removeStoredItem } from '../../utils/storage';
import { ELDERLY_LESSONS } from './elderlyData';

const STORAGE_KEY = 'elderly_progress';

const VALID_LESSON_IDS = new Set(ELDERLY_LESSONS.map((lesson) => lesson.id));
const VALID_SIMULATOR_IDS = new Set([
  'upi-safety',
  'scam-triage',
  'whatsapp-practice',
]);

const DEFAULT_ELDERLY_PROGRESS = {
  completedLessons: [],
  completedSimulators: [],
  bestQuizScore: null,
};

function dedupeValidIds(list, validSet) {
  if (!Array.isArray(list)) return [];
  const seen = new Set();
  const result = [];
  for (const id of list) {
    if (typeof id === 'string' && validSet.has(id) && !seen.has(id)) {
      seen.add(id);
      result.push(id);
    }
  }
  return result;
}

function sanitizeProgress(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return DEFAULT_ELDERLY_PROGRESS;
  }

  const score = raw.bestQuizScore;
  const validScore =
    typeof score === 'number' &&
    Number.isFinite(score) &&
    score >= 0 &&
    score <= 100
      ? Math.round(score)
      : null;

  return {
    completedLessons: dedupeValidIds(raw.completedLessons, VALID_LESSON_IDS),
    completedSimulators: dedupeValidIds(raw.completedSimulators, VALID_SIMULATOR_IDS),
    bestQuizScore: validScore,
  };
}

export function useElderlyProgress() {
  const [progress, setProgress] = useState(() =>
    sanitizeProgress(getStoredItem(STORAGE_KEY, DEFAULT_ELDERLY_PROGRESS))
  );
  const shouldPersistRef = useRef(false);

  useEffect(() => {
    if (shouldPersistRef.current) {
      setStoredItem(STORAGE_KEY, progress);
    }
  }, [progress]);

  const completeLesson = useCallback((lessonId) => {
    if (!VALID_LESSON_IDS.has(lessonId)) return;
    shouldPersistRef.current = true;
    setProgress((prev) => {
      if (prev.completedLessons.includes(lessonId)) return prev;
      return {
        ...prev,
        completedLessons: [...prev.completedLessons, lessonId],
      };
    });
  }, []);

  const completeSimulator = useCallback((simulatorId) => {
    if (!VALID_SIMULATOR_IDS.has(simulatorId)) return;
    shouldPersistRef.current = true;
    setProgress((prev) => {
      if (prev.completedSimulators.includes(simulatorId)) return prev;
      return {
        ...prev,
        completedSimulators: [...prev.completedSimulators, simulatorId],
      };
    });
  }, []);

  const recordQuizScore = useCallback((correctCount, totalCount) => {
    if (!Number.isFinite(totalCount) || totalCount <= 0) return;
    const safeCorrect = Number.isFinite(correctCount) ? Math.max(0, correctCount) : 0;
    const pct = Math.min(100, Math.max(0, Math.round((safeCorrect / totalCount) * 100)));
    shouldPersistRef.current = true;
    setProgress((prev) => ({
      ...prev,
      bestQuizScore:
        prev.bestQuizScore === null ? pct : Math.max(prev.bestQuizScore, pct),
    }));
  }, []);

  const resetProgress = useCallback(() => {
    shouldPersistRef.current = false;
    removeStoredItem(STORAGE_KEY);
    setProgress(DEFAULT_ELDERLY_PROGRESS);
  }, []);

  return {
    progress,
    completeLesson,
    completeSimulator,
    recordQuizScore,
    resetProgress,
  };
}
