import test from 'node:test';
import assert from 'node:assert/strict';
import { getStoredItem, setStoredItem, removeStoredItem } from '../../../../utils/storage.js';
import {
  ASSESSMENT_VERSION,
  ASSESSMENT_SCHEMA_VERSION,
  PRE_ASSESSMENT_QUESTIONS,
  POST_ASSESSMENT_QUESTIONS,
} from '../assessmentData.js';
import {
  ASSESSMENT_STORAGE_KEY,
  ASSESSMENT_STATES,
  createInitialAssessmentState,
  detectStorageAvailability,
  sanitizeAssessmentState,
  startAssessmentDraft,
  updateDraftAnswer,
  submitAssessment,
} from '../assessmentUtils.js';

function createMockLocalStorage(initialEntries = {}) {
  const store = new Map(Object.entries(initialEntries));
  return {
    store,
    api: {
      getItem: (key) => (store.has(key) ? store.get(key) : null),
      setItem: (key, value) => {
        store.set(key, String(value));
      },
      removeItem: (key) => {
        store.delete(key);
      },
    },
  };
}

function answerAll(questions, countRight = questions.length) {
  const map = {};
  questions.forEach((q, idx) => {
    if (idx < countRight) {
      map[q.id] = q.correctChoiceId;
    } else {
      const wrong = q.translations.en.choices.find(
        (c) => c.id !== q.correctChoiceId && c.id !== 'unknown'
      );
      map[q.id] = wrong.id;
    }
  });
  return map;
}

test('Phase 3D Storage: uses single prefix digital_saathi_khj227_elderly_assessment_v1 and isolates sibling keys', () => {
  const prevWindow = globalThis.window;
  const mock = createMockLocalStorage({
    digital_saathi_khj227_kids_progress: JSON.stringify({ completedLessons: [1], stars: 2 }),
    digital_saathi_khj227_elderly_progress: JSON.stringify({
      completedLessons: ['elderly-smartphone-01'],
      completedSimulators: ['upi-safety'],
      bestQuizScore: 75,
    }),
    digital_saathi_khj227_language: JSON.stringify('hi'),
    digital_saathi_khj227_large_text: JSON.stringify(true),
  });

  try {
    globalThis.window = { localStorage: mock.api };
    assert.equal(detectStorageAvailability(), true);

    let state = startAssessmentDraft(createInitialAssessmentState(), 'pre');
    const preAnswers = answerAll(PRE_ASSESSMENT_QUESTIONS, 4);
    for (const [qId, cId] of Object.entries(preAnswers)) {
      state = updateDraftAnswer(state, qId, cId);
    }
    state = submitAssessment(state);

    const savedOk = setStoredItem(ASSESSMENT_STORAGE_KEY, state);
    assert.equal(savedOk, true);
    assert.ok(mock.store.has('digital_saathi_khj227_elderly_assessment_v1'));
    assert.equal(mock.store.has('digital_saathi_khj227_digital_saathi_khj227_elderly_assessment_v1'), false);

    // Removing assessment key must leave kids_progress, elderly_progress, language, and large_text untouched
    const removedOk = removeStoredItem(ASSESSMENT_STORAGE_KEY);
    assert.equal(removedOk, true);
    assert.equal(mock.store.has('digital_saathi_khj227_elderly_assessment_v1'), false);
    assert.deepEqual(getStoredItem('kids_progress'), { completedLessons: [1], stars: 2 });
    assert.deepEqual(getStoredItem('elderly_progress'), {
      completedLessons: ['elderly-smartphone-01'],
      completedSimulators: ['upi-safety'],
      bestQuizScore: 75,
    });
    assert.equal(getStoredItem('language'), 'hi');
    assert.equal(getStoredItem('large_text'), true);
  } finally {
    if (prevWindow === undefined) delete globalThis.window;
    else globalThis.window = prevWindow;
  }
});

test('Phase 3D Storage: handles getItem/setItem/removeItem SecurityError and QuotaExceededError cleanly', () => {
  const prevWindow = globalThis.window;
  try {
    // 1. setItem throws QuotaExceededError
    const quotaMock = createMockLocalStorage();
    quotaMock.api.setItem = () => {
      throw new DOMException('Quota exceeded', 'QuotaExceededError');
    };
    globalThis.window = { localStorage: quotaMock.api };
    assert.equal(detectStorageAvailability(), false);
    assert.equal(setStoredItem(ASSESSMENT_STORAGE_KEY, createInitialAssessmentState()), false);

    // 2. getItem throws SecurityError
    const getSecMock = createMockLocalStorage();
    getSecMock.api.getItem = () => {
      throw new DOMException('Blocked', 'SecurityError');
    };
    globalThis.window = { localStorage: getSecMock.api };
    assert.equal(detectStorageAvailability(), false);
    assert.equal(getStoredItem(ASSESSMENT_STORAGE_KEY, null), null);

    // 3. removeItem throws SecurityError while setItem still works -> null overwrite clears assessment
    const remSecMock = createMockLocalStorage({
      digital_saathi_khj227_elderly_assessment_v1: JSON.stringify({
        schemaVersion: ASSESSMENT_SCHEMA_VERSION,
        assessmentVersion: ASSESSMENT_VERSION,
        draft: { form: 'pre', step: 'questions', currentIndex: 2, answers: {} },
      }),
    });
    remSecMock.api.removeItem = () => {
      throw new DOMException('Blocked', 'SecurityError');
    };
    globalThis.window = { localStorage: remSecMock.api };
    assert.equal(detectStorageAvailability(), false);
    assert.equal(removeStoredItem(ASSESSMENT_STORAGE_KEY), false);
    assert.equal(setStoredItem(ASSESSMENT_STORAGE_KEY, null), true);
    const reloaded = sanitizeAssessmentState(getStoredItem(ASSESSMENT_STORAGE_KEY, null));
    assert.equal(reloaded.status, ASSESSMENT_STATES.NOT_STARTED);
    assert.equal(reloaded.draft, null);
  } finally {
    if (prevWindow === undefined) delete globalThis.window;
    else globalThis.window = prevWindow;
  }
});

test('Phase 3D Storage: corrupted JSON and malformed payloads sanitize cleanly', () => {
  const prevWindow = globalThis.window;
  const mock = createMockLocalStorage({
    digital_saathi_khj227_elderly_assessment_v1: '{corrupted-json',
  });
  try {
    globalThis.window = { localStorage: mock.api };
    const loaded = getStoredItem(ASSESSMENT_STORAGE_KEY, null);
    assert.equal(loaded, null);
    assert.equal(sanitizeAssessmentState(loaded).status, ASSESSMENT_STATES.NOT_STARTED);

    // Invalid confidence and out-of-range draft index sanitize safely
    const sanitized = sanitizeAssessmentState({
      schemaVersion: ASSESSMENT_SCHEMA_VERSION,
      assessmentVersion: ASSESSMENT_VERSION,
      draft: {
        form: 'pre',
        step: 'invalid-step',
        currentIndex: 99,
        answers: {
          'elderly-pre-a1': 'phone-settings',
          'unknown-q': 'bad',
        },
        confidence: {
          'conf-smartphone': 4,
          'conf-internet': 9,
        },
      },
      postAssessment: {
        formId: 'elderly-post-v1',
        completed: true,
        answers: answerAll(POST_ASSESSMENT_QUESTIONS, 10),
      },
    });
    assert.equal(sanitized.status, ASSESSMENT_STATES.BASELINE_IN_PROGRESS);
    assert.equal(sanitized.postAssessment, null);
    assert.equal(sanitized.draft.step, 'questions');
    assert.equal(sanitized.draft.currentIndex, 0);
    assert.deepEqual(sanitized.draft.answers, { 'elderly-pre-a1': 'phone-settings' });
    assert.deepEqual(sanitized.draft.confidence, { 'conf-smartphone': 4 });
  } finally {
    if (prevWindow === undefined) delete globalThis.window;
    else globalThis.window = prevWindow;
  }
});
