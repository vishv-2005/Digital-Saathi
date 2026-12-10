import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PAYMENT_SOURCES,
  FICTIONAL_RECIPIENTS,
  PREDEFINED_AMOUNTS_PAISE,
  PAYMENT_MODULES,
  PAYMENT_SCENARIOS,
  AUTH_EDUCATION_QUESTION,
} from '../paymentData.js';
import { PAYMENT_TRANSLATIONS } from '../paymentTranslations.js';
import { validatePaymentData } from '../paymentUtils.js';
import { ELDERLY_LESSONS } from '../../elderlyData.js';

function collectKeys(obj, prefix = '') {
  const keys = [];
  for (const [k, v] of Object.entries(obj)) {
    const path = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      keys.push(...collectKeys(v, path));
    } else {
      keys.push(path);
    }
  }
  return keys.sort();
}

test('Stage 5.1: exactly 18 P0 scenarios exist with unique IDs and P0-01..P0-18 objectives', () => {
  assert.equal(PAYMENT_SCENARIOS.length, 18);
  const objectives = PAYMENT_SCENARIOS.map((s) => s.objectiveId).sort();
  const expected = Array.from({ length: 18 }, (_, i) => `P0-${String(i + 1).padStart(2, '0')}`);
  assert.deepEqual(objectives, expected);
});

test('Stage 5.1: validatePaymentData passes all structural, recipient, amount, and source checks', () => {
  const errors = validatePaymentData({
    scenarios: PAYMENT_SCENARIOS,
    recipients: FICTIONAL_RECIPIENTS,
    sources: PAYMENT_SOURCES,
    modules: PAYMENT_MODULES,
    predefinedAmounts: PREDEFINED_AMOUNTS_PAISE,
  });
  assert.deepEqual(errors, []);
});

test('Stage 5.1: every scenario maps to a valid existing Elderly lessonId', () => {
  const validLessonIds = new Set(ELDERLY_LESSONS.map((l) => l.id));
  for (const s of PAYMENT_SCENARIOS) {
    assert.ok(validLessonIds.has(s.lessonId), `Invalid lessonId ${s.lessonId} on ${s.id}`);
  }
});

test('Stage 5.1: all sources have verified status and non-fabricated review date', () => {
  assert.ok(PAYMENT_SOURCES.length >= 5);
  for (const src of PAYMENT_SOURCES) {
    assert.equal(src.verificationStatus, 'verified');
    assert.ok(/^\d{4}-\d{2}-\d{2}$/.test(src.actualReviewDate));
    assert.ok(src.URL.startsWith('https://'));
  }
});

test('Stage 5.1: AUTH_EDUCATION_QUESTION has complete en/hi/gu prompts and choices', () => {
  for (const lang of ['en', 'hi', 'gu']) {
    assert.ok(AUTH_EDUCATION_QUESTION.prompts[lang]);
    for (const c of AUTH_EDUCATION_QUESTION.choices) {
      assert.ok(c.labels[lang]);
    }
  }
});

test('Stage 5.1: PAYMENT_TRANSLATIONS maintains 100% key parity across en, hi, gu', () => {
  const enKeys = collectKeys(PAYMENT_TRANSLATIONS.en);
  const hiKeys = collectKeys(PAYMENT_TRANSLATIONS.hi);
  const guKeys = collectKeys(PAYMENT_TRANSLATIONS.gu);
  assert.deepEqual(hiKeys, enKeys);
  assert.deepEqual(guKeys, enKeys);
});
