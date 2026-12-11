import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ALLOWED_ANSWER_IDS,
  SAFETY_CHECKUP_QUESTIONS,
  SAFETY_DOMAINS,
  SAFETY_RECOMMENDATIONS,
  getQuestionsForMode,
} from '../safetyCheckupData.js';
import { SAFETY_CHECKUP_SOURCES } from '../safetyCheckupSources.js';
import { SAFETY_CHECKUP_TRANSLATIONS } from '../safetyCheckupTranslations.js';
import { ELDERLY_LESSONS } from '../../elderlyData.js';

function collectKeys(obj, prefix = '') {
  const keys = [];
  for (const [k, v] of Object.entries(obj)) {
    const p = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      keys.push(...collectKeys(v, p));
    } else {
      keys.push(p);
    }
  }
  return keys.sort();
}

test('Stage 7.1: exactly 8 domains, 24 questions (3 per domain), and 8 Quick anchors (1 per domain)', () => {
  assert.equal(SAFETY_DOMAINS.length, 8);
  assert.equal(SAFETY_CHECKUP_QUESTIONS.length, 24);
  const anchors = getQuestionsForMode('quick');
  assert.equal(anchors.length, 8);

  const byDomain = new Map();
  const anchorByDomain = new Map();
  const seenIds = new Set();
  const recIds = new Set(SAFETY_RECOMMENDATIONS.map((r) => r.id));
  const srcIds = new Set(SAFETY_CHECKUP_SOURCES.map((s) => s.sourceId));

  for (const q of SAFETY_CHECKUP_QUESTIONS) {
    assert.ok(!seenIds.has(q.id), `Duplicate question id ${q.id}`);
    seenIds.add(q.id);
    byDomain.set(q.domainId, (byDomain.get(q.domainId) || 0) + 1);
    if (q.isAnchor) {
      anchorByDomain.set(q.domainId, (anchorByDomain.get(q.domainId) || 0) + 1);
    }
    for (const a of q.allowedAnswerIds) {
      assert.ok(ALLOWED_ANSWER_IDS.includes(a), `Invalid answerId ${a} on ${q.id}`);
    }
    for (const r of q.recommendationIds) {
      assert.ok(recIds.has(r), `Unknown recommendationId ${r} on ${q.id}`);
    }
    for (const s of q.sourceIds) {
      assert.ok(srcIds.has(s), `Unknown sourceId ${s} on ${q.id}`);
    }
    for (const lang of ['en', 'hi', 'gu']) {
      assert.ok(q.translations[lang]?.question);
      assert.ok(q.translations[lang]?.explanation);
    }
  }

  for (const d of SAFETY_DOMAINS) {
    assert.equal(byDomain.get(d.id), 3, `Domain ${d.id} must have 3 questions`);
    assert.equal(anchorByDomain.get(d.id), 1, `Domain ${d.id} must have 1 anchor`);
    for (const lang of ['en', 'hi', 'gu']) {
      assert.ok(d.titles[lang]);
    }
  }
});

test('Stage 7.1: recommendations map to valid existing lessons and sources', () => {
  const lessonIds = new Set(ELDERLY_LESSONS.map((l) => l.id));
  const srcIds = new Set(SAFETY_CHECKUP_SOURCES.map((s) => s.sourceId));
  for (const r of SAFETY_RECOMMENDATIONS) {
    assert.ok(lessonIds.has(r.existingLessonId), `Invalid lessonId ${r.existingLessonId} on ${r.id}`);
    for (const s of r.sourceIds) {
      assert.ok(srcIds.has(s));
    }
    for (const lang of ['en', 'hi', 'gu']) {
      assert.ok(r.translations[lang]?.title);
      assert.ok(r.translations[lang]?.whySeeing);
      assert.ok(r.translations[lang]?.whyMatters);
      assert.ok(Array.isArray(r.translations[lang]?.steps) && r.translations[lang].steps.length > 0);
    }
  }
});

test('Stage 7.7: SAFETY_CHECKUP_TRANSLATIONS maintains 100% key parity across en, hi, gu', () => {
  const enKeys = collectKeys(SAFETY_CHECKUP_TRANSLATIONS.en);
  const hiKeys = collectKeys(SAFETY_CHECKUP_TRANSLATIONS.hi);
  const guKeys = collectKeys(SAFETY_CHECKUP_TRANSLATIONS.gu);
  assert.deepEqual(hiKeys, enKeys);
  assert.deepEqual(guKeys, enKeys);
});
