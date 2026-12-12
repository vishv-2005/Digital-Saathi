import { ELDERLY_LESSONS } from '../elderlyData.js';
import {
  ASSESSMENT_VERSION,
  ASSESSMENT_SCHEMA_VERSION,
  ASSESSMENT_DOMAINS,
  ASSESSMENT_OBJECTIVES,
  PRE_ASSESSMENT_QUESTIONS,
  POST_ASSESSMENT_QUESTIONS,
  CONFIDENCE_ITEMS,
  FEEDBACK_QUESTIONS,
  FEEDBACK_OPTIONS,
  UNKNOWN_CHOICE_ID,
} from './assessmentData.js';
import { ASSESSMENT_TRANSLATIONS } from './assessmentTranslations.js';

export const ASSESSMENT_STORAGE_KEY = 'elderly_assessment_v1';

export const ASSESSMENT_STATES = {
  NOT_STARTED: 'not_started',
  BASELINE_IN_PROGRESS: 'baseline_in_progress',
  BASELINE_COMPLETED: 'baseline_completed',
  TRAINING_IN_PROGRESS: 'training_in_progress',
  POST_IN_PROGRESS: 'post_assessment_in_progress',
  COMPLETED: 'assessment_completed',
  SKIPPED: 'assessment_skipped',
};

const VALID_LESSON_IDS = new Set(ELDERLY_LESSONS.map((l) => l.id));
const VALID_SIMULATOR_IDS = new Set(['upi-safety', 'scam-triage', 'whatsapp-practice']);
const VALID_CONFIDENCE_IDS = new Set(CONFIDENCE_ITEMS.map((c) => c.id));
const VALID_FEEDBACK_Q_IDS = new Set(FEEDBACK_QUESTIONS.map((f) => f.id));
const VALID_FEEDBACK_OPT_IDS = new Set(FEEDBACK_OPTIONS.map((o) => o.id));
const VALID_DRAFT_STEPS = new Set(['questions', 'confidence', 'review']);

export function getAssessmentCopy(language) {
  return ASSESSMENT_TRANSLATIONS[language] || ASSESSMENT_TRANSLATIONS.en;
}

export function createInitialAssessmentState() {
  return {
    schemaVersion: ASSESSMENT_SCHEMA_VERSION,
    assessmentVersion: ASSESSMENT_VERSION,
    status: ASSESSMENT_STATES.NOT_STARTED,
    skipped: false,
    baseline: null,
    postAssessment: null,
    confidenceBefore: {},
    confidenceAfter: null,
    draft: null,
    feedback: null,
  };
}

export function calculatePercentage(correct, total) {
  if (!Number.isFinite(correct) || !Number.isFinite(total) || total <= 0) {
    return 0;
  }
  const clamped = Math.min(total, Math.max(0, correct));
  return Math.round((clamped / total) * 100);
}

export function sanitizeAnswersForForm(rawAnswers, questions) {
  if (!rawAnswers || typeof rawAnswers !== 'object' || Array.isArray(rawAnswers)) {
    return {};
  }
  const clean = {};
  for (const q of questions) {
    const chosen = rawAnswers[q.id];
    const validChoices = new Set(q.translations.en.choices.map((c) => c.id));
    if (typeof chosen === 'string' && validChoices.has(chosen)) {
      clean[q.id] = chosen;
    }
  }
  return clean;
}

export function calculateKnowledgeScore(questions, rawAnswers) {
  const answers = sanitizeAnswersForForm(rawAnswers, questions);
  const totalQuestions = questions.length;
  let correct = 0;
  let incorrect = 0;
  let unknownCount = 0;
  let answeredCount = 0;

  for (const q of questions) {
    const choiceId = answers[q.id];
    if (!choiceId) continue;
    answeredCount += 1;
    if (choiceId === q.correctChoiceId) {
      correct += 1;
    } else if (choiceId === UNKNOWN_CHOICE_ID) {
      unknownCount += 1;
      incorrect += 1;
    } else {
      incorrect += 1;
    }
  }

  const unanswered = totalQuestions - answeredCount;
  return {
    correct,
    incorrect,
    unknownCount,
    answeredCount,
    unanswered,
    totalQuestions,
    percentage: calculatePercentage(correct, totalQuestions),
    isComplete: totalQuestions > 0 && unanswered === 0,
  };
}

export function calculateDomainScores(questions, rawAnswers) {
  const answers = sanitizeAnswersForForm(rawAnswers, questions);
  const domains = {};

  for (const domain of ASSESSMENT_DOMAINS) {
    const domainQuestions = questions.filter((q) => q.domain === domain.id);
    let correct = 0;
    let answered = 0;
    for (const q of domainQuestions) {
      const choiceId = answers[q.id];
      if (!choiceId) continue;
      answered += 1;
      if (choiceId === q.correctChoiceId) {
        correct += 1;
      }
    }
    domains[domain.id] = {
      correct,
      answered,
      total: domainQuestions.length,
      percentage: calculatePercentage(correct, domainQuestions.length),
    };
  }

  return domains;
}

export function validateAssessmentSubmission(questions, rawAnswers) {
  const score = calculateKnowledgeScore(questions, rawAnswers);
  if (!score.isComplete) {
    return {
      valid: false,
      reason: 'INCOMPLETE_ANSWERS',
      unanswered: score.unanswered,
    };
  }
  return { valid: true, reason: null, unanswered: 0 };
}

export function calculateLearningImprovement(baselineResult, postResult) {
  if (!baselineResult?.completed || !postResult?.completed) {
    return null;
  }
  const preScore = calculateKnowledgeScore(PRE_ASSESSMENT_QUESTIONS, baselineResult.answers);
  const postScore = calculateKnowledgeScore(POST_ASSESSMENT_QUESTIONS, postResult.answers);
  if (!preScore.isComplete || !postScore.isComplete) {
    return null;
  }

  return {
    preCorrect: preScore.correct,
    preTotal: preScore.totalQuestions,
    prePercentage: preScore.percentage,
    postCorrect: postScore.correct,
    postTotal: postScore.totalQuestions,
    postPercentage: postScore.percentage,
    percentagePointChange: postScore.percentage - preScore.percentage,
  };
}

export function sanitizeConfidenceMap(rawMap) {
  if (!rawMap || typeof rawMap !== 'object' || Array.isArray(rawMap)) {
    return {};
  }
  const clean = {};
  for (const itemId of VALID_CONFIDENCE_IDS) {
    const val = rawMap[itemId];
    if (typeof val === 'number' && Number.isInteger(val) && val >= 1 && val <= 5) {
      clean[itemId] = val;
    }
  }
  return clean;
}

export function calculateMatchedConfidenceChange(rawBefore, rawAfter) {
  const before = sanitizeConfidenceMap(rawBefore);
  const after = sanitizeConfidenceMap(rawAfter);

  const matchedIds = CONFIDENCE_ITEMS.map((item) => item.id).filter(
    (id) => before[id] !== undefined && after[id] !== undefined
  );

  const beforeAnsweredCount = Object.keys(before).length;
  const afterAnsweredCount = Object.keys(after).length;

  if (matchedIds.length === 0) {
    return {
      matchedCount: 0,
      beforeAnsweredCount,
      afterAnsweredCount,
      beforeAverage: null,
      afterAverage: null,
      change: null,
    };
  }

  const beforeSum = matchedIds.reduce((sum, id) => sum + before[id], 0);
  const afterSum = matchedIds.reduce((sum, id) => sum + after[id], 0);
  const beforeAverage = Number((beforeSum / matchedIds.length).toFixed(2));
  const afterAverage = Number((afterSum / matchedIds.length).toFixed(2));
  const change = Number((afterAverage - beforeAverage).toFixed(2));

  return {
    matchedCount: matchedIds.length,
    beforeAnsweredCount,
    afterAnsweredCount,
    beforeAverage,
    afterAverage,
    change,
  };
}

export function getRecommendedLessons(postAnswers, baselineAnswers) {
  const hasPost = postAnswers && Object.keys(postAnswers).length > 0;
  const questions = hasPost ? POST_ASSESSMENT_QUESTIONS : PRE_ASSESSMENT_QUESTIONS;
  const answers = sanitizeAnswersForForm(hasPost ? postAnswers : baselineAnswers, questions);

  const lessonReasonMap = new Map();
  for (const q of questions) {
    const chosen = answers[q.id];
    if (!chosen || chosen !== q.correctChoiceId) {
      if (!VALID_LESSON_IDS.has(q.lessonId)) continue;
      if (!lessonReasonMap.has(q.lessonId)) {
        lessonReasonMap.set(q.lessonId, {
          lessonId: q.lessonId,
          domain: q.domain,
          missedObjectives: [],
        });
      }
      lessonReasonMap.get(q.lessonId).missedObjectives.push(q.objectiveId);
    }
  }

  return Array.from(lessonReasonMap.values());
}

function sanitizeTrainingExposure(rawExposure) {
  if (!rawExposure || typeof rawExposure !== 'object' || Array.isArray(rawExposure)) {
    return { completedLessons: [], completedSimulators: [] };
  }
  const lessons = Array.isArray(rawExposure.completedLessons)
    ? Array.from(new Set(rawExposure.completedLessons.filter((id) => VALID_LESSON_IDS.has(id))))
    : [];
  const simulators = Array.isArray(rawExposure.completedSimulators)
    ? Array.from(
        new Set(rawExposure.completedSimulators.filter((id) => VALID_SIMULATOR_IDS.has(id)))
      )
    : [];
  return { completedLessons: lessons, completedSimulators: simulators };
}

function sanitizeSubmittedResult(rawResult, expectedForm, questions) {
  if (!rawResult || typeof rawResult !== 'object' || Array.isArray(rawResult)) {
    return null;
  }
  const expectedFormId = expectedForm === 'pre' ? 'elderly-pre-v1' : 'elderly-post-v1';
  if (rawResult.formId !== expectedFormId || rawResult.completed !== true) {
    return null;
  }

  const cleanAnswers = sanitizeAnswersForForm(rawResult.answers, questions);
  const scoreCheck = calculateKnowledgeScore(questions, cleanAnswers);
  if (!scoreCheck.isComplete) {
    return null;
  }

  const exposure = sanitizeTrainingExposure(rawResult.trainingExposure);
  const priorTrainingDetected =
    Boolean(rawResult.priorTrainingDetected) ||
    exposure.completedLessons.length > 0 ||
    exposure.completedSimulators.length > 0;

  return {
    formId: expectedFormId,
    answers: cleanAnswers,
    score: scoreCheck.correct,
    totalQuestions: scoreCheck.totalQuestions,
    percentage: scoreCheck.percentage,
    domainScores: calculateDomainScores(questions, cleanAnswers),
    completed: true,
    submittedAt: typeof rawResult.submittedAt === 'string' ? rawResult.submittedAt : null,
    trainingExposure: exposure,
    priorTrainingDetected,
  };
}

function sanitizeDraft(rawDraft, hasBaselineCompleted) {
  if (!rawDraft || typeof rawDraft !== 'object' || Array.isArray(rawDraft)) {
    return null;
  }
  const form = rawDraft.form === 'post' ? 'post' : rawDraft.form === 'pre' ? 'pre' : null;
  if (!form) return null;
  if (form === 'pre' && hasBaselineCompleted) return null;
  if (form === 'post' && !hasBaselineCompleted) return null;

  const questions = form === 'pre' ? PRE_ASSESSMENT_QUESTIONS : POST_ASSESSMENT_QUESTIONS;
  const maxIndex = Math.max(0, questions.length - 1);
  const rawIdx = rawDraft.currentIndex;
  const currentIndex =
    typeof rawIdx === 'number' && Number.isInteger(rawIdx) && rawIdx >= 0 && rawIdx <= maxIndex
      ? rawIdx
      : 0;

  const step = VALID_DRAFT_STEPS.has(rawDraft.step) ? rawDraft.step : 'questions';

  return {
    form,
    step,
    currentIndex,
    answers: sanitizeAnswersForForm(rawDraft.answers, questions),
    confidence: sanitizeConfidenceMap(rawDraft.confidence),
    priorTrainingAtStart: Boolean(rawDraft.priorTrainingAtStart),
  };
}

function sanitizeFeedback(rawFeedback) {
  if (!rawFeedback || typeof rawFeedback !== 'object' || Array.isArray(rawFeedback)) {
    return null;
  }
  const responses = {};
  if (
    rawFeedback.responses &&
    typeof rawFeedback.responses === 'object' &&
    !Array.isArray(rawFeedback.responses)
  ) {
    for (const qId of VALID_FEEDBACK_Q_IDS) {
      const optId = rawFeedback.responses[qId];
      if (typeof optId === 'string' && VALID_FEEDBACK_OPT_IDS.has(optId)) {
        responses[qId] = optId;
      }
    }
  }
  if (Object.keys(responses).length === 0) return null;
  return {
    responses,
    submittedAt: typeof rawFeedback.submittedAt === 'string' ? rawFeedback.submittedAt : null,
  };
}

export function getAssessmentStatus(state, currentTrainingExposure = null) {
  if (state.baseline?.completed && state.postAssessment?.completed) {
    return ASSESSMENT_STATES.COMPLETED;
  }
  if (state.baseline?.completed && state.draft?.form === 'post') {
    return ASSESSMENT_STATES.POST_IN_PROGRESS;
  }
  if (state.baseline?.completed) {
    const exposure = sanitizeTrainingExposure(currentTrainingExposure);
    const hasTraining =
      exposure.completedLessons.length > 0 || exposure.completedSimulators.length > 0;
    return hasTraining
      ? ASSESSMENT_STATES.TRAINING_IN_PROGRESS
      : ASSESSMENT_STATES.BASELINE_COMPLETED;
  }
  if (state.draft?.form === 'pre') {
    return ASSESSMENT_STATES.BASELINE_IN_PROGRESS;
  }
  if (state.skipped) {
    return ASSESSMENT_STATES.SKIPPED;
  }
  return ASSESSMENT_STATES.NOT_STARTED;
}

export function sanitizeAssessmentState(raw, currentTrainingExposure = null) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return createInitialAssessmentState();
  }
  if (
    raw.schemaVersion !== ASSESSMENT_SCHEMA_VERSION ||
    raw.assessmentVersion !== ASSESSMENT_VERSION
  ) {
    return createInitialAssessmentState();
  }

  const baseline = sanitizeSubmittedResult(raw.baseline, 'pre', PRE_ASSESSMENT_QUESTIONS);
  const postAssessment = baseline
    ? sanitizeSubmittedResult(raw.postAssessment, 'post', POST_ASSESSMENT_QUESTIONS)
    : null;

  const confidenceBefore = baseline ? sanitizeConfidenceMap(raw.confidenceBefore) : {};
  const confidenceAfter =
    baseline && postAssessment ? sanitizeConfidenceMap(raw.confidenceAfter) : null;
  const draft = postAssessment ? null : sanitizeDraft(raw.draft, Boolean(baseline));
  const skipped = !baseline && !draft && Boolean(raw.skipped);
  const feedback = postAssessment ? sanitizeFeedback(raw.feedback) : null;

  const nextState = {
    schemaVersion: ASSESSMENT_SCHEMA_VERSION,
    assessmentVersion: ASSESSMENT_VERSION,
    skipped,
    baseline,
    postAssessment,
    confidenceBefore,
    confidenceAfter,
    draft,
    feedback,
  };

  return {
    ...nextState,
    status: getAssessmentStatus(nextState, currentTrainingExposure),
  };
}

export function startAssessmentDraft(state, form, currentTrainingExposure = null) {
  if (form !== 'pre' && form !== 'post') {
    return state;
  }
  // Baseline cannot be overwritten once completed
  if (form === 'pre' && state.baseline?.completed) {
    return state;
  }
  // Post-assessment cannot be started without completed baseline
  if (form === 'post' && !state.baseline?.completed) {
    return state;
  }
  // First post-assessment result cannot be overwritten without explicit reset
  if (form === 'post' && state.postAssessment?.completed) {
    return state;
  }
  // If matching draft already exists, resume it without losing answers
  if (state.draft?.form === form) {
    const next = { ...state, skipped: false };
    return { ...next, status: getAssessmentStatus(next, currentTrainingExposure) };
  }

  const exposure = sanitizeTrainingExposure(currentTrainingExposure);
  const priorTrainingAtStart =
    exposure.completedLessons.length > 0 || exposure.completedSimulators.length > 0;

  const nextState = {
    ...state,
    skipped: false,
    draft: {
      form,
      step: 'questions',
      currentIndex: 0,
      answers: {},
      confidence: {},
      priorTrainingAtStart,
    },
  };
  return {
    ...nextState,
    status: getAssessmentStatus(nextState, currentTrainingExposure),
  };
}

export function updateDraftAnswer(state, questionId, choiceId) {
  if (!state.draft) return state;
  const questions =
    state.draft.form === 'pre' ? PRE_ASSESSMENT_QUESTIONS : POST_ASSESSMENT_QUESTIONS;
  const question = questions.find((q) => q.id === questionId);
  if (!question) return state;
  const validChoice = question.translations.en.choices.some((c) => c.id === choiceId);
  if (!validChoice) return state;

  return {
    ...state,
    draft: {
      ...state.draft,
      answers: {
        ...state.draft.answers,
        [questionId]: choiceId,
      },
    },
  };
}

export function updateDraftConfidence(state, itemId, rating) {
  if (!state.draft || !VALID_CONFIDENCE_IDS.has(itemId)) return state;
  const nextConfidence = { ...state.draft.confidence };
  if (rating === null || rating === undefined) {
    delete nextConfidence[itemId];
  } else if (typeof rating === 'number' && Number.isInteger(rating) && rating >= 1 && rating <= 5) {
    nextConfidence[itemId] = rating;
  } else {
    return state;
  }

  return {
    ...state,
    draft: {
      ...state.draft,
      confidence: nextConfidence,
    },
  };
}

export function setDraftIndex(state, nextIndex) {
  if (!state.draft) return state;
  const questions =
    state.draft.form === 'pre' ? PRE_ASSESSMENT_QUESTIONS : POST_ASSESSMENT_QUESTIONS;
  if (!Number.isInteger(nextIndex) || nextIndex < 0 || nextIndex >= questions.length) {
    return state;
  }
  return {
    ...state,
    draft: {
      ...state.draft,
      currentIndex: nextIndex,
    },
  };
}

export function setDraftStep(state, step) {
  if (!state.draft || !VALID_DRAFT_STEPS.has(step)) return state;
  return {
    ...state,
    draft: {
      ...state.draft,
      step,
    },
  };
}

export function submitAssessment(state, currentTrainingExposure = null) {
  if (!state.draft) return state;
  const form = state.draft.form;
  if (form === 'pre' && state.baseline?.completed) return state;
  if (form === 'post' && (!state.baseline?.completed || state.postAssessment?.completed)) {
    return state;
  }

  const questions = form === 'pre' ? PRE_ASSESSMENT_QUESTIONS : POST_ASSESSMENT_QUESTIONS;
  const check = validateAssessmentSubmission(questions, state.draft.answers);
  if (!check.valid) return state;

  const cleanAnswers = sanitizeAnswersForForm(state.draft.answers, questions);
  const score = calculateKnowledgeScore(questions, cleanAnswers);
  const domainScores = calculateDomainScores(questions, cleanAnswers);
  const exposure = sanitizeTrainingExposure(currentTrainingExposure);
  const priorTrainingDetected =
    Boolean(state.draft.priorTrainingAtStart) ||
    exposure.completedLessons.length > 0 ||
    exposure.completedSimulators.length > 0;

  const submittedRecord = {
    formId: form === 'pre' ? 'elderly-pre-v1' : 'elderly-post-v1',
    answers: cleanAnswers,
    score: score.correct,
    totalQuestions: score.totalQuestions,
    percentage: score.percentage,
    domainScores,
    completed: true,
    submittedAt: new Date().toISOString(),
    trainingExposure: exposure,
    priorTrainingDetected,
  };

  const cleanConfidence = sanitizeConfidenceMap(state.draft.confidence);

  const nextState =
    form === 'pre'
      ? {
          ...state,
          skipped: false,
          baseline: submittedRecord,
          confidenceBefore: cleanConfidence,
          draft: null,
        }
      : {
          ...state,
          skipped: false,
          postAssessment: submittedRecord,
          confidenceAfter: cleanConfidence,
          draft: null,
        };

  return {
    ...nextState,
    status: getAssessmentStatus(nextState, currentTrainingExposure),
  };
}

export function skipAssessment(state, currentTrainingExposure = null) {
  if (state.baseline?.completed) {
    // Do not wipe an existing baseline when user skips post; simply close any draft
    const next = { ...state, draft: null };
    return { ...next, status: getAssessmentStatus(next, currentTrainingExposure) };
  }
  const next = {
    ...state,
    skipped: true,
    draft: null,
  };
  return { ...next, status: getAssessmentStatus(next, currentTrainingExposure) };
}

export function saveAssessmentFeedback(state, rawResponses) {
  if (!state.postAssessment?.completed) return state;
  const sanitized = sanitizeFeedback({
    responses: rawResponses,
    submittedAt: new Date().toISOString(),
  });
  if (!sanitized) return state;
  return {
    ...state,
    feedback: sanitized,
  };
}

export function detectStorageAvailability() {
  if (typeof window === 'undefined' || !window.localStorage) {
    return false;
  }
  const probeKey = 'digital_saathi_khj227_probe';
  try {
    window.localStorage.setItem(probeKey, '1');
    const readBack = window.localStorage.getItem(probeKey);
    window.localStorage.removeItem(probeKey);
    return readBack === '1';
  } catch {
    return false;
  }
}

export function validateAssessmentData() {
  const errors = [];
  if (PRE_ASSESSMENT_QUESTIONS.length !== 10) errors.push('Pre assessment must have 10 questions.');
  if (POST_ASSESSMENT_QUESTIONS.length !== 10) errors.push('Post assessment must have 10 questions.');

  const allIds = new Set();
  for (const q of [...PRE_ASSESSMENT_QUESTIONS, ...POST_ASSESSMENT_QUESTIONS]) {
    if (allIds.has(q.id)) errors.push(`Duplicate question ID: ${q.id}`);
    allIds.add(q.id);
    if (!VALID_LESSON_IDS.has(q.lessonId)) errors.push(`Invalid lessonId: ${q.lessonId}`);
    const choices = q.translations.en.choices.map((c) => c.id);
    if (!choices.includes(q.correctChoiceId)) errors.push(`Invalid correctChoiceId: ${q.id}`);
  }

  const objectiveIds = new Set(ASSESSMENT_OBJECTIVES.map((o) => o.id));
  for (const objId of objectiveIds) {
    if (!PRE_ASSESSMENT_QUESTIONS.some((q) => q.objectiveId === objId)) {
      errors.push(`Missing pre question for objective ${objId}`);
    }
    if (!POST_ASSESSMENT_QUESTIONS.some((q) => q.objectiveId === objId)) {
      errors.push(`Missing post question for objective ${objId}`);
    }
  }

  return { valid: errors.length === 0, errors };
}
