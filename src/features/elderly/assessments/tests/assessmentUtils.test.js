import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PRE_ASSESSMENT_QUESTIONS,
  POST_ASSESSMENT_QUESTIONS,
  ASSESSMENT_VERSION,
  ASSESSMENT_SCHEMA_VERSION,
  UNKNOWN_CHOICE_ID,
} from '../assessmentData.js';
import {
  ASSESSMENT_STATES,
  createInitialAssessmentState,
  calculateKnowledgeScore,
  calculateDomainScores,
  calculateLearningImprovement,
  calculateMatchedConfidenceChange,
  getRecommendedLessons,
  sanitizeAssessmentState,
  validateAssessmentSubmission,
  validateAssessmentData,
  startAssessmentDraft,
  updateDraftAnswer,
  updateDraftConfidence,
  submitAssessment,
  skipAssessment,
  detectStorageAvailability,
} from '../assessmentUtils.js';

function buildAnswers(questions, correctCount) {
  const answers = {};
  questions.forEach((q, idx) => {
    if (idx < correctCount) {
      answers[q.id] = q.correctChoiceId;
    } else {
      const wrong = q.translations.en.choices.find(
        (c) => c.id !== q.correctChoiceId && c.id !== UNKNOWN_CHOICE_ID
      );
      answers[q.id] = wrong.id;
    }
  });
  return answers;
}

test('Stage 3.2: validateAssessmentData passes all structural rules', () => {
  const res = validateAssessmentData();
  assert.equal(res.valid, true);
  assert.deepEqual(res.errors, []);
});

test('Stage 3.2: scoring handles 0/10, 10/10, mixed, unknown, and unanswered questions', () => {
  const allWrong = buildAnswers(PRE_ASSESSMENT_QUESTIONS, 0);
  const scoreZero = calculateKnowledgeScore(PRE_ASSESSMENT_QUESTIONS, allWrong);
  assert.equal(scoreZero.correct, 0);
  assert.equal(scoreZero.percentage, 0);
  assert.equal(scoreZero.isComplete, true);

  const allCorrect = buildAnswers(PRE_ASSESSMENT_QUESTIONS, 10);
  const scoreTen = calculateKnowledgeScore(PRE_ASSESSMENT_QUESTIONS, allCorrect);
  assert.equal(scoreTen.correct, 10);
  assert.equal(scoreTen.percentage, 100);
  assert.equal(scoreTen.isComplete, true);

  const mixed = buildAnswers(PRE_ASSESSMENT_QUESTIONS, 4);
  const scoreMixed = calculateKnowledgeScore(PRE_ASSESSMENT_QUESTIONS, mixed);
  assert.equal(scoreMixed.correct, 4);
  assert.equal(scoreMixed.percentage, 40);

  // "I don't know" counts as answered worth 0 points
  const withUnknown = { ...allCorrect, [PRE_ASSESSMENT_QUESTIONS[0].id]: UNKNOWN_CHOICE_ID };
  const scoreUnknown = calculateKnowledgeScore(PRE_ASSESSMENT_QUESTIONS, withUnknown);
  assert.equal(scoreUnknown.correct, 9);
  assert.equal(scoreUnknown.unknownCount, 1);
  assert.equal(scoreUnknown.unanswered, 0);
  assert.equal(scoreUnknown.isComplete, true);

  // Unanswered prevents submission
  const incomplete = { ...allCorrect };
  delete incomplete[PRE_ASSESSMENT_QUESTIONS[0].id];
  const scoreInc = calculateKnowledgeScore(PRE_ASSESSMENT_QUESTIONS, incomplete);
  assert.equal(scoreInc.unanswered, 1);
  assert.equal(scoreInc.isComplete, false);
  assert.equal(validateAssessmentSubmission(PRE_ASSESSMENT_QUESTIONS, incomplete).valid, false);
});

test('Stage 3.2: learning improvement handles positive, zero, negative, and zero-baseline deltas', () => {
  const pre4 = {
    formId: 'elderly-pre-v1',
    answers: buildAnswers(PRE_ASSESSMENT_QUESTIONS, 4),
    completed: true,
  };
  const post9 = {
    formId: 'elderly-post-v1',
    answers: buildAnswers(POST_ASSESSMENT_QUESTIONS, 9),
    completed: true,
  };
  const pos = calculateLearningImprovement(pre4, post9);
  assert.equal(pos.prePercentage, 40);
  assert.equal(pos.postPercentage, 90);
  assert.equal(pos.percentagePointChange, 50);

  const pre8 = {
    formId: 'elderly-pre-v1',
    answers: buildAnswers(PRE_ASSESSMENT_QUESTIONS, 8),
    completed: true,
  };
  const post6 = {
    formId: 'elderly-post-v1',
    answers: buildAnswers(POST_ASSESSMENT_QUESTIONS, 6),
    completed: true,
  };
  const neg = calculateLearningImprovement(pre8, post6);
  assert.equal(neg.percentagePointChange, -20);

  const post8 = {
    formId: 'elderly-post-v1',
    answers: buildAnswers(POST_ASSESSMENT_QUESTIONS, 8),
    completed: true,
  };
  const zeroDelta = calculateLearningImprovement(pre8, post8);
  assert.equal(zeroDelta.percentagePointChange, 0);

  const pre0 = {
    formId: 'elderly-pre-v1',
    answers: buildAnswers(PRE_ASSESSMENT_QUESTIONS, 0),
    completed: true,
  };
  const fromZero = calculateLearningImprovement(pre0, post6);
  assert.equal(fromZero.prePercentage, 0);
  assert.equal(fromZero.percentagePointChange, 60);

  // Missing baseline returns null
  assert.equal(calculateLearningImprovement(null, post9), null);
});

test('Stage 3.2: domain scores calculate accurately (0/2, 1/2, 2/2)', () => {
  const answers = buildAnswers(PRE_ASSESSMENT_QUESTIONS, 3);
  const domains = calculateDomainScores(PRE_ASSESSMENT_QUESTIONS, answers);
  assert.equal(domains['smartphone-fundamentals'].correct, 2);
  assert.equal(domains['smartphone-fundamentals'].percentage, 100);
  assert.equal(domains['digital-communication'].correct, 1);
  assert.equal(domains['digital-communication'].percentage, 50);
  assert.equal(domains['internet-safety'].correct, 0);
  assert.equal(domains['internet-safety'].percentage, 0);
});

test('Stage 3.2: matched confidence change ignores unmatched/missing ratings', () => {
  const before = { 'conf-smartphone': 2, 'conf-communication': 3, 'conf-internet': 99 };
  const after = { 'conf-smartphone': 4, 'conf-payments': 5 };
  const res = calculateMatchedConfidenceChange(before, after);
  assert.equal(res.matchedCount, 1);
  assert.equal(res.beforeAnsweredCount, 2);
  assert.equal(res.afterAnsweredCount, 2);
  assert.equal(res.beforeAverage, 2);
  assert.equal(res.afterAverage, 4);
  assert.equal(res.change, 2);

  const none = calculateMatchedConfidenceChange({}, { 'conf-smartphone': 5 });
  assert.equal(none.matchedCount, 0);
  assert.equal(none.change, null);
});

test('Stage 3.2: lifecycle protects baseline immutability, post-without-baseline, and post first-submission preservation', () => {
  let state = createInitialAssessmentState();
  // Disallow post before baseline
  state = startAssessmentDraft(state, 'post');
  assert.equal(state.draft, null);
  assert.equal(state.status, ASSESSMENT_STATES.NOT_STARTED);

  // Start & complete baseline
  state = startAssessmentDraft(state, 'pre', { completedLessons: [], completedSimulators: [] });
  assert.equal(state.status, ASSESSMENT_STATES.BASELINE_IN_PROGRESS);
  const preAnswers = buildAnswers(PRE_ASSESSMENT_QUESTIONS, 4);
  for (const [qId, choiceId] of Object.entries(preAnswers)) {
    state = updateDraftAnswer(state, qId, choiceId);
  }
  state = updateDraftConfidence(state, 'conf-smartphone', 2);
  state = submitAssessment(state, { completedLessons: [], completedSimulators: [] });
  assert.equal(state.status, ASSESSMENT_STATES.BASELINE_COMPLETED);
  assert.equal(state.baseline.score, 4);

  // Baseline cannot be overwritten
  const afterPreAttempt = startAssessmentDraft(state, 'pre');
  assert.equal(afterPreAttempt.draft, null);
  assert.equal(afterPreAttempt.baseline.score, 4);

  // Start & complete post
  state = startAssessmentDraft(state, 'post', {
    completedLessons: ['elderly-smartphone-01'],
    completedSimulators: ['upi-safety'],
  });
  assert.equal(state.status, ASSESSMENT_STATES.POST_IN_PROGRESS);
  const postAnswers = buildAnswers(POST_ASSESSMENT_QUESTIONS, 9);
  for (const [qId, choiceId] of Object.entries(postAnswers)) {
    state = updateDraftAnswer(state, qId, choiceId);
  }
  state = submitAssessment(state, {
    completedLessons: ['elderly-smartphone-01'],
    completedSimulators: ['upi-safety'],
  });
  assert.equal(state.status, ASSESSMENT_STATES.COMPLETED);
  assert.equal(state.postAssessment.score, 9);

  // Post first submission cannot be overwritten
  const afterPostAttempt = startAssessmentDraft(state, 'post');
  assert.equal(afterPostAttempt.draft, null);
  assert.equal(afterPostAttempt.postAssessment.score, 9);
});

test('Stage 3.2: sanitizeAssessmentState handles corrupted, wrong-version, out-of-range, and inconsistent records', () => {
  assert.equal(sanitizeAssessmentState(null).status, ASSESSMENT_STATES.NOT_STARTED);
  assert.equal(sanitizeAssessmentState([]).status, ASSESSMENT_STATES.NOT_STARTED);
  assert.equal(
    sanitizeAssessmentState({ schemaVersion: 99, assessmentVersion: ASSESSMENT_VERSION }).status,
    ASSESSMENT_STATES.NOT_STARTED
  );
  assert.equal(
    sanitizeAssessmentState({
      schemaVersion: ASSESSMENT_SCHEMA_VERSION,
      assessmentVersion: 'other-v2',
    }).status,
    ASSESSMENT_STATES.NOT_STARTED
  );

  // Post without valid baseline must be discarded
  const postOnly = sanitizeAssessmentState({
    schemaVersion: ASSESSMENT_SCHEMA_VERSION,
    assessmentVersion: ASSESSMENT_VERSION,
    baseline: null,
    postAssessment: {
      formId: 'elderly-post-v1',
      completed: true,
      answers: buildAnswers(POST_ASSESSMENT_QUESTIONS, 10),
      score: 10,
    },
  });
  assert.equal(postOnly.postAssessment, null);
  assert.equal(postOnly.status, ASSESSMENT_STATES.NOT_STARTED);

  // Stored tampered score/percentage is recomputed from validated answers
  const tampered = sanitizeAssessmentState({
    schemaVersion: ASSESSMENT_SCHEMA_VERSION,
    assessmentVersion: ASSESSMENT_VERSION,
    baseline: {
      formId: 'elderly-pre-v1',
      completed: true,
      answers: buildAnswers(PRE_ASSESSMENT_QUESTIONS, 3),
      score: 999,
      percentage: -50,
    },
  });
  assert.equal(tampered.baseline.score, 3);
  assert.equal(tampered.baseline.percentage, 30);
});

test('Stage 3.2: recommendation mapping prioritizes missed lesson IDs and returns empty when 10/10', () => {
  const allRight = buildAnswers(POST_ASSESSMENT_QUESTIONS, 10);
  assert.deepEqual(getRecommendedLessons(allRight, null), []);

  const missedUpi = {
    ...allRight,
    'elderly-post-d1': 'enter-pin-refund',
  };
  const recs = getRecommendedLessons(missedUpi, null);
  assert.equal(recs.length, 1);
  assert.equal(recs[0].lessonId, 'elderly-upi-04');
  assert.deepEqual(recs[0].missedObjectives, ['D1']);
});

test('Stage 3.2: skip preserves baseline if already completed', () => {
  let state = createInitialAssessmentState();
  state = skipAssessment(state);
  assert.equal(state.status, ASSESSMENT_STATES.SKIPPED);

  let withBaseline = startAssessmentDraft(createInitialAssessmentState(), 'pre');
  for (const [qId, choiceId] of Object.entries(buildAnswers(PRE_ASSESSMENT_QUESTIONS, 5))) {
    withBaseline = updateDraftAnswer(withBaseline, qId, choiceId);
  }
  withBaseline = submitAssessment(withBaseline);
  withBaseline = startAssessmentDraft(withBaseline, 'post');
  withBaseline = skipAssessment(withBaseline);
  assert.equal(withBaseline.baseline.score, 5);
  assert.equal(withBaseline.status, ASSESSMENT_STATES.BASELINE_COMPLETED);
});

test('Stage 3B: detectStorageAvailability catches setItem, getItem, and removeItem failures', () => {
  const prevWindow = globalThis.window;
  try {
    delete globalThis.window;
    assert.equal(detectStorageAvailability(), false);

    const store = new Map();
    globalThis.window = {
      localStorage: {
        setItem: (k, v) => store.set(k, String(v)),
        getItem: (k) => (store.has(k) ? store.get(k) : null),
        removeItem: (k) => store.delete(k),
      },
    };
    assert.equal(detectStorageAvailability(), true);

    globalThis.window.localStorage.getItem = () => {
      throw new Error('SecurityError');
    };
    assert.equal(detectStorageAvailability(), false);

    globalThis.window.localStorage.getItem = () => '1';
    globalThis.window.localStorage.removeItem = () => {
      throw new Error('SecurityError');
    };
    assert.equal(detectStorageAvailability(), false);

    globalThis.window.localStorage.removeItem = (k) => store.delete(k);
    globalThis.window.localStorage.setItem = () => {
      throw new Error('QuotaExceededError');
    };
    assert.equal(detectStorageAvailability(), false);
  } finally {
    if (prevWindow === undefined) {
      delete globalThis.window;
    } else {
      globalThis.window = prevWindow;
    }
  }
});
