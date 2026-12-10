import test from 'node:test';
import assert from 'node:assert/strict';
import { ELDERLY_LESSONS } from '../../elderlyData.js';
import {
  ASSESSMENT_DOMAINS,
  ASSESSMENT_OBJECTIVES,
  PRE_ASSESSMENT_QUESTIONS,
  POST_ASSESSMENT_QUESTIONS,
  CONFIDENCE_ITEMS,
  CONFIDENCE_SCALE,
  FEEDBACK_QUESTIONS,
  FEEDBACK_OPTIONS,
} from '../assessmentData.js';
import { ASSESSMENT_TRANSLATIONS } from '../assessmentTranslations.js';

const VALID_LESSON_IDS = new Set(ELDERLY_LESSONS.map((l) => l.id));
const VALID_DOMAIN_IDS = new Set(ASSESSMENT_DOMAINS.map((d) => d.id));
const VALID_OBJECTIVE_IDS = ASSESSMENT_OBJECTIVES.map((o) => o.id);

function collectKeys(obj, prefix = '') {
  return Object.keys(obj).flatMap((k) => {
    const val = obj[k];
    const p = prefix ? `${prefix}.${k}` : k;
    if (val && typeof val === 'object' && !Array.isArray(val)) {
      return collectKeys(val, p);
    }
    return [p];
  });
}

test('Stage 3.1: exactly 10 pre and 10 post questions exist', () => {
  assert.equal(PRE_ASSESSMENT_QUESTIONS.length, 10);
  assert.equal(POST_ASSESSMENT_QUESTIONS.length, 10);
});

test('Stage 3.1: all question IDs across pre and post are unique', () => {
  const all = [...PRE_ASSESSMENT_QUESTIONS, ...POST_ASSESSMENT_QUESTIONS];
  const ids = new Set(all.map((q) => q.id));
  assert.equal(ids.size, all.length);
});

test('Stage 3.1: objective coverage matches A1..E2 once in pre and once in post', () => {
  const preObj = PRE_ASSESSMENT_QUESTIONS.map((q) => q.objectiveId).sort();
  const postObj = POST_ASSESSMENT_QUESTIONS.map((q) => q.objectiveId).sort();
  assert.deepEqual(preObj, [...VALID_OBJECTIVE_IDS].sort());
  assert.deepEqual(postObj, [...VALID_OBJECTIVE_IDS].sort());
});

test('Stage 3.1: exactly 2 questions per domain in pre and post', () => {
  for (const formQuestions of [PRE_ASSESSMENT_QUESTIONS, POST_ASSESSMENT_QUESTIONS]) {
    const counts = Object.fromEntries([...VALID_DOMAIN_IDS].map((id) => [id, 0]));
    for (const q of formQuestions) {
      assert.ok(VALID_DOMAIN_IDS.has(q.domain), `Unknown domain ${q.domain}`);
      counts[q.domain] += 1;
    }
    for (const domainId of VALID_DOMAIN_IDS) {
      assert.equal(counts[domainId], 2, `Expected 2 questions for ${domainId}`);
    }
  }
});

test('Stage 3.1: every question has valid lessonId, correctChoiceId, and identical choice IDs across en/hi/gu', () => {
  const all = [...PRE_ASSESSMENT_QUESTIONS, ...POST_ASSESSMENT_QUESTIONS];
  for (const q of all) {
    assert.ok(VALID_LESSON_IDS.has(q.lessonId), `Invalid lessonId ${q.lessonId} in ${q.id}`);
    assert.ok(Array.isArray(q.sources) && q.sources.length > 0, `Missing sources in ${q.id}`);
    assert.ok(q.reviewDate, `Missing reviewDate in ${q.id}`);

    const enChoiceIds = q.translations.en.choices.map((c) => c.id);
    assert.equal(new Set(enChoiceIds).size, enChoiceIds.length, `Duplicate choice IDs in ${q.id}`);
    assert.ok(enChoiceIds.includes(q.correctChoiceId), `Invalid correctChoiceId in ${q.id}`);

    for (const lang of ['en', 'hi', 'gu']) {
      const t = q.translations[lang];
      assert.ok(t && t.question.trim().length > 0, `Empty question in ${q.id} (${lang})`);
      assert.ok(t.explanation.trim().length > 0, `Empty explanation in ${q.id} (${lang})`);
      const langChoiceIds = t.choices.map((c) => c.id);
      assert.deepEqual(langChoiceIds, enChoiceIds, `Choice ID mismatch in ${q.id} (${lang})`);
      for (const c of t.choices) {
        assert.ok(c.text.trim().length > 0, `Empty choice text in ${q.id}:${c.id} (${lang})`);
      }
    }
  }
});

test('Stage 3.1: confidence and feedback datasets are complete across en/hi/gu', () => {
  assert.equal(CONFIDENCE_ITEMS.length, 5);
  assert.deepEqual(
    CONFIDENCE_ITEMS.map((c) => c.domain).sort(),
    [...VALID_DOMAIN_IDS].sort()
  );
  for (const item of CONFIDENCE_ITEMS) {
    for (const lang of ['en', 'hi', 'gu']) {
      assert.ok(item.translations[lang].trim().length > 0);
    }
  }

  assert.equal(CONFIDENCE_SCALE.length, 5);
  assert.deepEqual(CONFIDENCE_SCALE.map((s) => s.value), [1, 2, 3, 4, 5]);
  for (const level of CONFIDENCE_SCALE) {
    for (const lang of ['en', 'hi', 'gu']) {
      assert.ok(level.translations[lang].trim().length > 0);
    }
  }

  assert.equal(FEEDBACK_QUESTIONS.length, 5);
  assert.equal(FEEDBACK_OPTIONS.length, 3);
  for (const fq of FEEDBACK_QUESTIONS) {
    for (const lang of ['en', 'hi', 'gu']) {
      assert.ok(fq.translations[lang].trim().length > 0);
    }
  }
});

test('Stage 3.1: ASSESSMENT_TRANSLATIONS maintains 100% key parity across en/hi/gu', () => {
  const enKeys = collectKeys(ASSESSMENT_TRANSLATIONS.en).sort();
  const hiKeys = collectKeys(ASSESSMENT_TRANSLATIONS.hi).sort();
  const guKeys = collectKeys(ASSESSMENT_TRANSLATIONS.gu).sort();
  assert.deepEqual(hiKeys, enKeys);
  assert.deepEqual(guKeys, enKeys);
});
