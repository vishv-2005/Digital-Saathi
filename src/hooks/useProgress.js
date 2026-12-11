import React, { createContext, useContext, useState, useEffect } from 'react';
import { getStoredItem, setStoredItem, removeStoredItem } from '../utils/storage';
import { kidsLessons } from '../data/lessons';

const ProgressContext = createContext(null);

const DEFAULT_PROGRESS = {
  completedLessons: [],
  completedArticles: [],
  bookmarkedArticles: [],
  gamesCompleted: [],
  challengeLevelsCompleted: [],
  completedMissions: [],
  scamSimulatorBest: 0,
  quizScores: {},
  quizHistory: [],
  recentActivities: [],
  lastActivity: null,
  stars: 0,
};

function appendActivity(prevActivities, item) {
  const filtered = (prevActivities || []).filter(
    (act) => !(act.type === item.type && act.id === item.id)
  );
  return [{ ...item, timestamp: Date.now() }, ...filtered].slice(0, 8);
}

export function ProgressProvider({ children }) {
  const [progress, setProgress] = useState(() => {
    const saved = getStoredItem('kids_progress', DEFAULT_PROGRESS);
    return {
      ...DEFAULT_PROGRESS,
      ...(saved || {}),
      completedLessons: Array.isArray(saved?.completedLessons) ? saved.completedLessons : [],
      completedArticles: Array.isArray(saved?.completedArticles) ? saved.completedArticles : [],
      bookmarkedArticles: Array.isArray(saved?.bookmarkedArticles) ? saved.bookmarkedArticles : [],
      gamesCompleted: Array.isArray(saved?.gamesCompleted) ? saved.gamesCompleted : [],
      challengeLevelsCompleted: Array.isArray(saved?.challengeLevelsCompleted)
        ? saved.challengeLevelsCompleted
        : [],
      completedMissions: Array.isArray(saved?.completedMissions) ? saved.completedMissions : [],
      quizHistory: Array.isArray(saved?.quizHistory) ? saved.quizHistory : [],
      recentActivities: Array.isArray(saved?.recentActivities) ? saved.recentActivities : [],
      quizScores: saved?.quizScores && typeof saved.quizScores === 'object' ? saved.quizScores : {},
    };
  });

  useEffect(() => {
    setStoredItem('kids_progress', progress);
  }, [progress]);

  const recordActivity = (type, id, title) => {
    setProgress((prev) => {
      const activity = { type, id, title, timestamp: Date.now() };
      return {
        ...prev,
        lastActivity: activity,
        recentActivities: appendActivity(prev.recentActivities, activity),
      };
    });
  };

  const completeLesson = (lessonId, lessonTitle = '') => {
    setProgress((prev) => {
      const alreadyDone = prev.completedLessons.includes(lessonId);
      const activity = {
        type: 'lesson',
        id: lessonId,
        title: lessonTitle || `Lesson ${lessonId}`,
      };
      return {
        ...prev,
        completedLessons: alreadyDone
          ? prev.completedLessons
          : [...prev.completedLessons, lessonId],
        stars: alreadyDone ? prev.stars : prev.stars + 2,
        lastActivity: { ...activity, timestamp: Date.now() },
        recentActivities: appendActivity(prev.recentActivities, activity),
      };
    });
  };

  const completeArticle = (articleId, articleTitle = '') => {
    setProgress((prev) => {
      const alreadyDone = prev.completedArticles.includes(articleId);
      const activity = {
        type: 'article',
        id: articleId,
        title: articleTitle || articleId,
      };
      return {
        ...prev,
        completedArticles: alreadyDone
          ? prev.completedArticles
          : [...prev.completedArticles, articleId],
        stars: alreadyDone ? prev.stars : prev.stars + 1,
        lastActivity: { ...activity, timestamp: Date.now() },
        recentActivities: appendActivity(prev.recentActivities, activity),
      };
    });
  };

  const toggleBookmarkArticle = (articleId) => {
    setProgress((prev) => {
      const exists = prev.bookmarkedArticles.includes(articleId);
      return {
        ...prev,
        bookmarkedArticles: exists
          ? prev.bookmarkedArticles.filter((id) => id !== articleId)
          : [...prev.bookmarkedArticles, articleId],
      };
    });
  };

  const completeGame = (gameId, bonusStars = 2, gameTitle = '') => {
    setProgress((prev) => {
      const alreadyDone = prev.gamesCompleted.includes(gameId);
      const activity = {
        type: 'game',
        id: gameId,
        title: gameTitle || gameId,
      };
      return {
        ...prev,
        gamesCompleted: alreadyDone
          ? prev.gamesCompleted
          : [...prev.gamesCompleted, gameId],
        stars: alreadyDone ? prev.stars : prev.stars + bonusStars,
        lastActivity: { ...activity, timestamp: Date.now() },
        recentActivities: appendActivity(prev.recentActivities, activity),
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

  const completeMission = (missionId, missionTitle = '') => {
    setProgress((prev) => {
      const alreadyDone = prev.completedMissions.includes(missionId);
      const activity = {
        type: 'mission',
        id: missionId,
        title: missionTitle || `Mission ${missionId}`,
      };
      return {
        ...prev,
        completedMissions: alreadyDone
          ? prev.completedMissions
          : [...prev.completedMissions, missionId],
        stars: alreadyDone ? prev.stars : prev.stars + 2,
        lastActivity: { ...activity, timestamp: Date.now() },
        recentActivities: appendActivity(prev.recentActivities, activity),
      };
    });
  };

  const recordScamScore = (score, total) => {
    setProgress((prev) => {
      const pct = total > 0 ? Math.round((score / total) * 100) : 0;
      const firstTime = !prev.gamesCompleted.includes('scam-simulator');
      const activity = {
        type: 'simulator',
        id: 'scam-simulator',
        title: 'Fraud Awareness Simulator',
      };
      return {
        ...prev,
        scamSimulatorBest: Math.max(prev.scamSimulatorBest, pct),
        gamesCompleted: firstTime
          ? [...prev.gamesCompleted, 'scam-simulator']
          : prev.gamesCompleted,
        stars: firstTime ? prev.stars + 3 : prev.stars,
        lastActivity: { ...activity, timestamp: Date.now() },
        recentActivities: appendActivity(prev.recentActivities, activity),
      };
    });
  };

  const recordQuizScore = (lessonId, correct, total, difficulty = 'all', topicTitle = '') => {
    setProgress((prev) => {
      const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
      const prevBest = prev.quizScores[lessonId] ?? 0;
      const firstAttempt = prev.quizScores[lessonId] === undefined;
      const attemptEntry = {
        topicId: lessonId,
        topicTitle: topicTitle || `Topic ${lessonId}`,
        difficulty,
        correct,
        total,
        percentage: pct,
        timestamp: Date.now(),
      };
      const activity = {
        type: 'quiz',
        id: lessonId,
        title: topicTitle || `Quiz ${lessonId}`,
      };
      return {
        ...prev,
        quizScores: {
          ...prev.quizScores,
          [lessonId]: Math.max(prevBest, pct),
        },
        quizHistory: [attemptEntry, ...(prev.quizHistory || [])].slice(0, 15),
        stars: firstAttempt ? prev.stars + (pct >= 60 ? 3 : 1) : prev.stars,
        lastActivity: { ...activity, timestamp: Date.now() },
        recentActivities: appendActivity(prev.recentActivities, activity),
      };
    });
  };

  const resetProgress = () => {
    removeStoredItem('kids_progress');
    setProgress(DEFAULT_PROGRESS);
  };

  const totalLessonsCount = kidsLessons.length;

  const unlockedBadges = [
    {
      id: 'first-lesson',
      unlocked: progress.completedLessons.length >= 1,
    },
    {
      id: 'safety-scholar',
      unlocked: progress.completedLessons.length >= Math.ceil(totalLessonsCount / 2),
    },
    {
      id: 'cyber-hero',
      unlocked: progress.completedLessons.length >= totalLessonsCount,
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
    {
      id: 'article-reader',
      unlocked: progress.completedArticles.length >= 3,
    },
    {
      id: 'adventure-graduate',
      unlocked: progress.completedMissions.length >= 6,
    },
  ];

  return React.createElement(
    ProgressContext.Provider,
    {
      value: {
        progress,
        completeLesson,
        completeArticle,
        toggleBookmarkArticle,
        completeGame,
        completeChallengeLevel,
        completeMission,
        recordScamScore,
        recordQuizScore,
        recordActivity,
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
