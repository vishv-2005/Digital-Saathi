import { useState, useEffect, useCallback, useRef } from 'react';
import { getStoredItem, setStoredItem, removeStoredItem } from '../../utils/storage';
import { WOMEN_MODULES } from './learn/womenLearnData';
import { WOMEN_SCENARIO_IDS } from './practice/womenPracticeData';
import { adultTopics, ADULT_TOPICS_MODULE } from '../adults/adultPaths';

const STORAGE_KEY = 'women_progress';

const curriculum = [...WOMEN_MODULES, { id: ADULT_TOPICS_MODULE, lessons: adultTopics }];
const VALID_LESSON_IDS = new Set(curriculum.flatMap(module => module.lessons.map(lesson => lesson.id)));
const VALID_SCENARIO_IDS = new Set([...WOMEN_SCENARIO_IDS, ...adultTopics.map(lesson => lesson.id)]);

export const DEFAULT_WOMEN_PROGRESS = {
  completedLessons: [],
  scenarioResults: {},
  lastLessonId: null,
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

function sanitizeScenarioResults(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const result = {};
  for (const [id, value] of Object.entries(raw)) {
    if (VALID_SCENARIO_IDS.has(id) && typeof value === 'boolean') {
      result[id] = value;
    }
  }
  return result;
}

function sanitizeProgress(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return DEFAULT_WOMEN_PROGRESS;
  }

  const completedLessons = dedupeValidIds(raw.completedLessons, VALID_LESSON_IDS);
  return {
    completedLessons,
    scenarioResults: sanitizeScenarioResults(raw.scenarioResults),
    lastLessonId:
      typeof raw.lastLessonId === 'string' && VALID_LESSON_IDS.has(raw.lastLessonId)
        ? raw.lastLessonId
        : completedLessons[completedLessons.length - 1] || null,
  };
}

export function getWomenStats(progress) {
  const completedLessons = new Set(progress?.completedLessons || []);
  const scenarioResults = progress?.scenarioResults || {};
  const completedScenarios = Object.keys(scenarioResults).filter((id) =>
    VALID_SCENARIO_IDS.has(id)
  );

  const modules = curriculum.map((module) => {
    const done = module.lessons.filter((lesson) => completedLessons.has(lesson.id)).length;
    return {
      id: module.id,
      title: module.title,
      shortTitle: module.shortTitle,
      done,
      total: module.lessons.length,
      pct: Math.round((done / module.lessons.length) * 100),
      complete: done === module.lessons.length,
    };
  });

  const lessonsDone = completedLessons.size;
  const totalLessons = VALID_LESSON_IDS.size;
  const modulesDone = modules.filter((module) => module.complete).length;
  const scenariosDone = completedScenarios.length;
  const totalScenarios = VALID_SCENARIO_IDS.size;
  const correctScenarios = completedScenarios.filter((id) => scenarioResults[id] === true).length;

  const nextLesson = WOMEN_MODULES.flatMap((module) =>
    module.lessons.map((lesson) => ({ module, lesson }))
  ).find(({ lesson }) => !completedLessons.has(lesson.id)) || null;

  const nextScenario = WOMEN_SCENARIO_IDS.find((id) => !(id in scenarioResults)) || null;

  return {
    lessonsDone,
    totalLessons,
    lessonPct: totalLessons ? Math.round((lessonsDone / totalLessons) * 100) : 0,
    modules,
    modulesDone,
    totalModules: curriculum.length,
    modulePct: curriculum.length
      ? Math.round((modulesDone / curriculum.length) * 100)
      : 0,
    scenariosDone,
    totalScenarios,
    scenarioPct: totalScenarios ? Math.round((scenariosDone / totalScenarios) * 100) : 0,
    correctScenarios,
    nextLesson,
    nextScenario,
    hasActivity: lessonsDone > 0 || scenariosDone > 0,
  };
}

export function useWomenProgress() {
  const [progress, setProgress] = useState(() =>
    sanitizeProgress(getStoredItem(STORAGE_KEY, DEFAULT_WOMEN_PROGRESS))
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
      const alreadyDone = prev.completedLessons.includes(lessonId);
      if (alreadyDone && prev.lastLessonId === lessonId) return prev;
      return {
        ...prev,
        completedLessons: alreadyDone
          ? prev.completedLessons
          : [...prev.completedLessons, lessonId],
        lastLessonId: lessonId,
      };
    });
  }, []);

  const recordScenarioAnswer = useCallback((scenarioId, correct) => {
    if (!VALID_SCENARIO_IDS.has(scenarioId)) return;
    shouldPersistRef.current = true;
    setProgress((prev) => {
      const previous = prev.scenarioResults[scenarioId];
      const nextValue = previous === true ? true : Boolean(correct);
      if (previous === nextValue) return prev;
      return {
        ...prev,
        scenarioResults: {
          ...prev.scenarioResults,
          [scenarioId]: nextValue,
        },
      };
    });
  }, []);

  const resetProgress = useCallback(() => {
    shouldPersistRef.current = false;
    removeStoredItem(STORAGE_KEY);
    setProgress(DEFAULT_WOMEN_PROGRESS);
  }, []);

  const stats = getWomenStats(progress);

  return {
    progress,
    stats,
    completeLesson,
    recordScenarioAnswer,
    resetProgress,
  };
}
