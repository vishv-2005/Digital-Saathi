import React, { createContext, useContext, useState, useEffect } from 'react';
import { getStoredItem, setStoredItem, removeStoredItem } from '../utils/storage';

const ProgressContext = createContext(null);

const DEFAULT_PROGRESS = {
  completedLessons: [],
  gamesCompleted: [],
  challengeLevelsCompleted: [],
  scamSimulatorBest: 0,
  quizScores: {},
  stars: 0,
};

export function ProgressProvider({ children }) {
  const [progress, setProgress] = useState(() => {
    const saved = getStoredItem('kids_progress', DEFAULT_PROGRESS);
    return { ...DEFAULT_PROGRESS, ...(saved || {}) };
  });

  useEffect(() => {
    setStoredItem('kids_progress', progress);
  }, [progress]);

  const completeLesson = (lessonId) => {
    setProgress((prev) => {
      if (prev.completedLessons.includes(lessonId)) return prev;
      return {
        ...prev,
        completedLessons: [...prev.completedLessons, lessonId],
        stars: prev.stars + 2,
      };
    });
  };

  const completeGame = (gameId, bonusStars = 2) => {
    setProgress((prev) => {
      const alreadyDone = prev.gamesCompleted.includes(gameId);
      return {
        ...prev,
        gamesCompleted: alreadyDone
          ? prev.gamesCompleted
          : [...prev.gamesCompleted, gameId],
        stars: alreadyDone ? prev.stars : prev.stars + bonusStars,
      };
    });
  };

  const completeChallengeLevel = (levelNum) => {
    setProgress((prev) => {
      if (prev.challengeLevelsCompleted.includes(levelNum)) return prev;
      const updatedLevels = [...prev.challengeLevelsCompleted, levelNum];
      const allFiveDone = updatedLevels.length >= 5;
      const gamesCompleted =
        allFiveDone && !prev.gamesCompleted.includes('cyber-challenge')
          ? [...prev.gamesCompleted, 'cyber-challenge']
          : prev.gamesCompleted;
      return {
        ...prev,
        challengeLevelsCompleted: updatedLevels,
        gamesCompleted,
        stars: prev.stars + 1,
      };
    });
  };

  const recordScamScore = (score, total) => {
    setProgress((prev) => {
      const pct = total > 0 ? Math.round((score / total) * 100) : 0;
      const firstTime = !prev.gamesCompleted.includes('scam-simulator');
      return {
        ...prev,
        scamSimulatorBest: Math.max(prev.scamSimulatorBest, pct),
        gamesCompleted: firstTime
          ? [...prev.gamesCompleted, 'scam-simulator']
          : prev.gamesCompleted,
        stars: firstTime ? prev.stars + 3 : prev.stars,
      };
    });
  };

  const recordQuizScore = (lessonId, correct, total) => {
    setProgress((prev) => {
      const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
      const prevBest = prev.quizScores[lessonId] ?? 0;
      const firstAttempt = prev.quizScores[lessonId] === undefined;
      return {
        ...prev,
        quizScores: {
          ...prev.quizScores,
          [lessonId]: Math.max(prevBest, pct),
        },
        stars: firstAttempt ? prev.stars + (pct >= 60 ? 3 : 1) : prev.stars,
      };
    });
  };

  const resetProgress = () => {
    removeStoredItem('kids_progress');
    setProgress(DEFAULT_PROGRESS);
  };

  const unlockedBadges = [
    {
      id: 'first-lesson',
      unlocked: progress.completedLessons.length >= 1,
    },
    {
      id: 'safety-scholar',
      unlocked: progress.completedLessons.length >= 4,
    },
    {
      id: 'cyber-hero',
      unlocked: progress.completedLessons.length >= 8,
    },
    {
      id: 'game-explorer',
      unlocked: progress.gamesCompleted.length >= 2,
    },
    {
      id: 'scam-detective',
      unlocked: progress.scamSimulatorBest >= 60,
    },
    {
      id: 'quiz-champion',
      unlocked: Object.values(progress.quizScores).filter((s) => s >= 80).length >= 3,
    },
  ];

  return React.createElement(
    ProgressContext.Provider,
    {
      value: {
        progress,
        completeLesson,
        completeGame,
        completeChallengeLevel,
        recordScamScore,
        recordQuizScore,
        resetProgress,
        unlockedBadges,
      },
    },
    children
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error('useProgress must be used within ProgressProvider');
  }
  return ctx;
}
