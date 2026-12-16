/**
 * Utility functions for Digital Shaathi Phase 5 Payment Learning.
 * All monetary calculations use integer paise to avoid floating-point drift.
 */

export const OPENING_BALANCE_PAISE = 500000; // ₹5,000

/**
 * Formats integer paise into localized Indian Rupee display string.
 * @param {number} paise
 * @param {string} language
 * @returns {string}
 */
export function formatPaise(paise, language = 'en') {
  if (!Number.isFinite(paise)) return '₹0';
  const safePaise = Math.trunc(paise);
  const absPaise = Math.abs(safePaise);
  const rupees = Math.floor(absPaise / 100);
  const remPaise = absPaise % 100;
  const locale = language === 'hi' ? 'hi-IN' : language === 'gu' ? 'gu-IN' : 'en-IN';
  const formattedRupees = rupees.toLocaleString(locale);
  const sign = safePaise < 0 ? '-' : '';
  if (remPaise === 0) {
    return `${sign}₹${formattedRupees}`;
  }
  const paddedPaise = String(remPaise).padStart(2, '0');
  return `${sign}₹${formattedRupees}.${paddedPaise}`;
}

/**
 * Computes the current fictional balance in integer paise from opening balance and ledger entries.
 * Only 'debit', 'credit', 'refund', and 'reversal' entries affect balance.
 * Pending or failed entries do not mutate the balance.
 * @param {number} openingBalancePaise
 * @param {Array<{type: string, amountPaise: number}>} ledger
 * @returns {number}
 */
export function computeLedgerBalance(openingBalancePaise, ledger = []) {
  let balance = Number.isInteger(openingBalancePaise) ? openingBalancePaise : OPENING_BALANCE_PAISE;
  for (const entry of ledger) {
    if (!entry || !Number.isInteger(entry.amountPaise) || entry.amountPaise <= 0) continue;
    if (entry.type === 'debit') {
      balance -= entry.amountPaise;
    } else if (entry.type === 'credit' || entry.type === 'refund' || entry.type === 'reversal') {
      balance += entry.amountPaise;
    }
  }
  return balance;
}

/**
 * Validates scenario definitions, recipients, and source metadata.
 * Returns an array of error strings (empty when valid).
 */
export function validatePaymentData({ scenarios, recipients, sources, modules, predefinedAmounts }) {
  const errors = [];
  const recipientIds = new Set(recipients.map((r) => r.id));
  const sourceIds = new Set(sources.map((s) => s.sourceId));
  const moduleIds = new Set(modules.map((m) => m.id));
  const amountSet = new Set(predefinedAmounts);

  const seenScenarioIds = new Set();
  const seenObjectiveIds = new Set();
  const validFlows = new Set(['send-flow', 'scan-flow', 'decision-flow', 'history-flow', 'fraud-flow']);
  const validOutcomes = new Set([
    'successful',
    'pending',
    'failed',
    'blocked_safe',
    'verified_incoming',
    'fraud_reported',
  ]);

  for (const s of scenarios) {
    if (!s.id || seenScenarioIds.has(s.id)) {
      errors.push(`Duplicate or missing scenario id: ${s.id}`);
    }
    seenScenarioIds.add(s.id);

    if (!s.objectiveId || seenObjectiveIds.has(s.objectiveId)) {
      errors.push(`Duplicate or missing objectiveId: ${s.objectiveId} on ${s.id}`);
    }
    seenObjectiveIds.add(s.objectiveId);

    if (!moduleIds.has(s.moduleId)) {
      errors.push(`Invalid moduleId ${s.moduleId} on ${s.id}`);
    }
    if (!validFlows.has(s.flowType)) {
      errors.push(`Invalid flowType ${s.flowType} on ${s.id}`);
    }
    if (!validOutcomes.has(s.outcome)) {
      errors.push(`Invalid outcome ${s.outcome} on ${s.id}`);
    }
    if (s.expectedRecipientId && !recipientIds.has(s.expectedRecipientId)) {
      errors.push(`Unknown expectedRecipientId ${s.expectedRecipientId} on ${s.id}`);
    }
    if (s.expectedAmountPaise !== null && s.expectedAmountPaise !== undefined) {
      if (!Number.isInteger(s.expectedAmountPaise) || !amountSet.has(s.expectedAmountPaise)) {
        errors.push(`Invalid expectedAmountPaise ${s.expectedAmountPaise} on ${s.id}`);
      }
    }
    for (const srcId of s.sources || []) {
      if (!sourceIds.has(srcId)) {
        errors.push(`Unknown sourceId ${srcId} on ${s.id}`);
      }
    }
    for (const lang of ['en', 'hi', 'gu']) {
      const tr = s.translations?.[lang];
      if (!tr || !tr.title || !tr.objective || !tr.prompt || !tr.successMessage) {
        errors.push(`Incomplete ${lang} translation on ${s.id}`);
      }
    }
    if (s.decisionChoices && s.decisionChoices.length > 0) {
      const choiceIds = new Set(s.decisionChoices.map((c) => c.id));
      if (!choiceIds.has(s.safeDecisionId)) {
        errors.push(`Missing safeDecisionId ${s.safeDecisionId} in choices on ${s.id}`);
      }
      for (const c of s.decisionChoices) {
        for (const lang of ['en', 'hi', 'gu']) {
          if (!c.labels?.[lang]) {
            errors.push(`Missing ${lang} label for choice ${c.id} on ${s.id}`);
          }
        }
      }
    }
  }

  return errors;
}
