import test from 'node:test';
import assert from 'node:assert/strict';
import {
  QUESTIONNAIRE_VERSION,
  SAFETY_CHECKUP_QUESTIONS,
  SAFETY_RECOMMENDATIONS,
  getQuestionsForMode,
} from '../safetyCheckupData.js';
import {
  compareSnapshots,
  computeCheckupSummary,
  generateRecommendations,
} from '../safetyCheckupUtils.js';

test('Stage 7.2 Scoring Fixtures A-F: handles all yes, all no, mixed, all unsure, all skipped, and all N/A', () => {
  // Fixture A: 24 yes
  const allYes = Object.fromEntries(SAFETY_CHECKUP_QUESTIONS.map((q) => [q.id, 'yes']));
  const resA = computeCheckupSummary(SAFETY_CHECKUP_QUESTIONS, allYes);
  assert.equal(resA.reportedHabitsPercent, 100);
  assert.equal(resA.coveragePercent, 100);
  assert.equal(resA.coverageSufficient, true);

  // Fixture B: 24 no
  const allNo = Object.fromEntries(SAFETY_CHECKUP_QUESTIONS.map((q) => [q.id, 'no']));
  const resB = computeCheckupSummary(SAFETY_CHECKUP_QUESTIONS, allNo);
  assert.equal(resB.reportedHabitsPercent, 0);
  assert.equal(resB.coveragePercent, 100);

  // Fixture C: 12 yes, 6 no, 4 unsure, 2 skipped -> 66.7%, 75% coverage
  const mixed = {};
  SAFETY_CHECKUP_QUESTIONS.forEach((q, idx) => {
    if (idx < 12) mixed[q.id] = 'yes';
    else if (idx < 18) mixed[q.id] = 'no';
    else if (idx < 22) mixed[q.id] = 'unsure';
    else mixed[q.id] = 'skipped';
  });
  const resC = computeCheckupSummary(SAFETY_CHECKUP_QUESTIONS, mixed);
  assert.equal(resC.yesCount, 12);
  assert.equal(resC.noCount, 6);
  assert.equal(resC.unsureCount, 4);
  assert.equal(resC.skippedCount, 2);
  assert.equal(resC.reportedHabitsPercent, 66.7);
  assert.equal(resC.coveragePercent, 75);
  assert.equal(resC.coverageSufficient, true);

  // Fixture D: all unsure -> no definite percentage
  const allUnsure = Object.fromEntries(SAFETY_CHECKUP_QUESTIONS.map((q) => [q.id, 'unsure']));
  const resD = computeCheckupSummary(SAFETY_CHECKUP_QUESTIONS, allUnsure);
  assert.equal(resD.reportedHabitsPercent, null);
  assert.equal(resD.coverageSufficient, false);

  // Fixture E: all skipped -> no percentage
  const allSkipped = Object.fromEntries(SAFETY_CHECKUP_QUESTIONS.map((q) => [q.id, 'skipped']));
  const resE = computeCheckupSummary(SAFETY_CHECKUP_QUESTIONS, allSkipped);
  assert.equal(resE.reportedHabitsPercent, null);
  assert.equal(resE.coverageSufficient, false);

  // Fixture F: all N/A -> no division by zero
  const allNa = Object.fromEntries(SAFETY_CHECKUP_QUESTIONS.map((q) => [q.id, 'not_applicable']));
  const resF = computeCheckupSummary(SAFETY_CHECKUP_QUESTIONS, allNa);
  assert.equal(resF.coveragePercent, null);
  assert.equal(resF.reportedHabitsPercent, null);
  assert.equal(resF.coverageSufficient, false);
});

test('Stage 7.3 Recommendations: prioritizes Tier 1, deduplicates, distinguishes unsure vs no, suppresses N/A & skipped', () => {
  const answers = {
    'safety-a1': 'no',      // Tier 1 rec-screen-lock
    'safety-a2': 'no',      // same rec-screen-lock -> deduplicated!
    'safety-b1': 'unsure',  // Tier 2 rec-password-hygiene (actionKind: verify)
    'safety-d1': 'not_applicable', // suppressed
    'safety-e1': 'skipped', // suppressed
  };
  const recs = generateRecommendations(SAFETY_CHECKUP_QUESTIONS, answers, SAFETY_RECOMMENDATIONS);
  assert.equal(recs.length, 2);
  assert.equal(recs[0].id, 'rec-screen-lock');
  assert.equal(recs[0].actionKind, 'improve');
  assert.deepEqual(recs[0].triggeredByQuestionIds, ['safety-a1', 'safety-a2']);
  assert.equal(recs[1].id, 'rec-password-hygiene');
  assert.equal(recs[1].actionKind, 'verify');
});

test('Stage 7.8 Reassessment: compares matched questions honestly across Quick and Detailed', () => {
  const quickAnchors = getQuestionsForMode('quick');
  const prev = {
    formId: 'quick',
    questionVersion: QUESTIONNAIRE_VERSION,
    answers: {
      'safety-a1': 'no',
      'safety-b1': 'yes',
      'safety-c1': 'yes',
    },
  };
  const next = {
    formId: 'detailed',
    questionVersion: QUESTIONNAIRE_VERSION,
    answers: {
      'safety-a1': 'yes',     // newlyFollowed
      'safety-b1': 'unsure',  // nowUnsure
      'safety-c1': 'no',      // lessFavorable & stillNeedsAttention
      'safety-a2': 'yes',     // unmatched in quick -> excluded from matchedCount
    },
  };
  const cmp = compareSnapshots(prev, next, SAFETY_CHECKUP_QUESTIONS);
  assert.equal(cmp.compatible, true);
  assert.equal(cmp.crossMode, true);
  assert.equal(cmp.matchedCount, 3);
  assert.equal(cmp.newlyFollowed, 1);
  assert.equal(cmp.nowUnsure, 1);
  assert.equal(cmp.lessFavorable, 1);
  assert.equal(cmp.stillNeedsAttention, 1);
  assert.equal(quickAnchors.length, 8);
});
