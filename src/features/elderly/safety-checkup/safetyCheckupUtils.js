/**
 * Pure scoring, domain summary, recommendation prioritization, and recheck comparison
 * for Phase 7 Personal Digital Safety Check-up.
 */

export const COVERAGE_DISPLAY_THRESHOLD = 75; // Transparent UX rule: >=75% definite+applicable coverage

/**
 * Computes honest self-reported summary metrics for a list of questions and an answers map.
 * Never returns NaN or Infinity. Distinguishes yes, no, unsure, skipped, not_applicable, and unanswered.
 */
export function computeCheckupSummary(questions, answers = {}) {
  const domainMap = new Map();
  let yesCount = 0;
  let noCount = 0;
  let unsureCount = 0;
  let skippedCount = 0;
  let notApplicableCount = 0;
  let unansweredCount = 0;

  for (const q of questions) {
    if (!domainMap.has(q.domainId)) {
      domainMap.set(q.domainId, {
        domainId: q.domainId,
        total: 0,
        yesCount: 0,
        noCount: 0,
        unsureCount: 0,
        skippedCount: 0,
        notApplicableCount: 0,
        unansweredCount: 0,
      });
    }
    const dom = domainMap.get(q.domainId);
    dom.total += 1;

    const ans = answers[q.id];
    if (ans === 'yes') {
      yesCount += 1;
      dom.yesCount += 1;
    } else if (ans === 'no') {
      noCount += 1;
      dom.noCount += 1;
    } else if (ans === 'unsure') {
      unsureCount += 1;
      dom.unsureCount += 1;
    } else if (ans === 'not_applicable') {
      notApplicableCount += 1;
      dom.notApplicableCount += 1;
    } else if (ans === 'skipped' || ans === 'prefer_not_to_answer') {
      skippedCount += 1;
      dom.skippedCount += 1;
    } else {
      unansweredCount += 1;
      dom.unansweredCount += 1;
    }
  }

  const totalQuestions = questions.length;
  const definiteCount = yesCount + noCount;
  const applicableDenom = totalQuestions - notApplicableCount;

  const coveragePercent =
    applicableDenom > 0 ? Math.round((definiteCount / applicableDenom) * 1000) / 10 : null;
  const coverageSufficient =
    coveragePercent !== null && coveragePercent >= COVERAGE_DISPLAY_THRESHOLD && definiteCount > 0;

  const reportedHabitsPercent =
    definiteCount > 0 ? Math.round((yesCount / definiteCount) * 1000) / 10 : null;

  return {
    totalQuestions,
    yesCount,
    noCount,
    unsureCount,
    skippedCount,
    notApplicableCount,
    unansweredCount,
    definiteCount,
    coveragePercent,
    coverageSufficient,
    reportedHabitsPercent,
    domainSummaries: Array.from(domainMap.values()),
  };
}

/**
 * Deterministically generates deduplicated, prioritized recommendations from self-reported answers.
 * Distinguishes 'improve' (triggered by 'no') from 'verify' (triggered by 'unsure').
 * Suppresses recommendations for 'yes', 'not_applicable', and 'skipped' answers.
 */
export function generateRecommendations(questions, answers = {}, recommendationCatalog = []) {
  const recMap = new Map(recommendationCatalog.map((r) => [r.id, r]));
  const triggered = new Map(); // recId -> { rec, actionKind: 'improve' | 'verify', triggeredBy: [] }

  for (const q of questions) {
    const ans = answers[q.id];
    if (ans !== 'no' && ans !== 'unsure') continue;

    for (const recId of q.recommendationIds || []) {
      const rec = recMap.get(recId);
      if (!rec) continue;
      const existing = triggered.get(recId);
      const kind = ans === 'no' ? 'improve' : 'verify';
      if (!existing) {
        triggered.set(recId, {
          ...rec,
          actionKind: kind,
          triggeredByQuestionIds: [q.id],
        });
      } else {
        if (kind === 'improve') existing.actionKind = 'improve';
        if (!existing.triggeredByQuestionIds.includes(q.id)) {
          existing.triggeredByQuestionIds.push(q.id);
        }
      }
    }
  }

  return Array.from(triggered.values()).sort((a, b) => {
    if (a.priorityTier !== b.priorityTier) return a.priorityTier - b.priorityTier;
    if (a.actionKind !== b.actionKind) return a.actionKind === 'improve' ? -1 : 1;
    return a.order - b.order;
  });
}

/**
 * Compares two snapshots using ONLY matched question IDs with compatible questionVersion.
 * Excludes unsure, skipped, and not_applicable from definite habit change counts.
 */
export function compareSnapshots(previousSnapshot, latestSnapshot, questions = []) {
  if (!previousSnapshot || !latestSnapshot) return null;
  if (previousSnapshot.questionVersion !== latestSnapshot.questionVersion) {
    return { compatible: false, reason: 'incompatible-version', matchedCount: 0 };
  }

  const prevAns = previousSnapshot.answers || {};
  const nextAns = latestSnapshot.answers || {};
  const crossMode = previousSnapshot.formId !== latestSnapshot.formId;

  let matchedCount = 0;
  let matchedDefiniteCount = 0;
  let newlyFollowed = 0;
  let stillNeedsAttention = 0;
  let nowUnsure = 0;
  let lessFavorable = 0;

  for (const q of questions) {
    const a = prevAns[q.id];
    const b = nextAns[q.id];
    if (!a || !b) continue;
    matchedCount += 1;

    const aDef = a === 'yes' || a === 'no';
    const bDef = b === 'yes' || b === 'no';
    if (aDef && bDef) {
      matchedDefiniteCount += 1;
      if (a === 'no' && b === 'yes') newlyFollowed += 1;
      if (a === 'yes' && b === 'no') lessFavorable += 1;
      if (b === 'no') stillNeedsAttention += 1;
    } else if (a === 'unsure' && b === 'yes') {
      newlyFollowed += 1;
    } else if (aDef && b === 'unsure') {
      nowUnsure += 1;
    } else if (b === 'unsure') {
      nowUnsure += 1;
    } else if (b === 'no') {
      stillNeedsAttention += 1;
    }
  }

  return {
    compatible: true,
    crossMode,
    matchedCount,
    matchedDefiniteCount,
    newlyFollowed,
    stillNeedsAttention,
    nowUnsure,
    lessFavorable,
  };
}
