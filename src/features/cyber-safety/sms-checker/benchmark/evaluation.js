import { createHash } from 'node:crypto';
import { labels, languages } from './evaluation-data.js';

const tiers = ['low', 'medium', 'high', 'unassessed'];
function score(analyze, message) {
  const result = analyze({ message });
  const completed = result.analysisStatus === 'completed';
  if (completed ? !tiers.slice(0, 3).includes(result.riskLevel)
      : !['invalid_input', 'too_long', 'empty'].includes(result.analysisStatus) || result.riskLevel !== 'unknown') {
    throw Error('Invalid classifier response');
  }
  return { tier: completed ? result.riskLevel : 'unassessed',
    rules: (result.indicators ?? []).map(indicator => indicator.ruleId).sort() };
}

function ratio(numerator, denominator, scale = 1) {
  return { numerator, denominator, value: denominator ? scale * numerator / denominator : null };
}

function summarize(rows, side) {
  const matrix = Object.fromEntries(labels.map(label => [label, Object.fromEntries(tiers.map(tier => [tier, 0]))]));
  for (const row of rows) matrix[row.label][row[side]]++;
  const { scam, genuine } = matrix;
  const caught = scam.high + scam.medium;
  const flagged = genuine.high + genuine.medium;
  const scams = caught + scam.low + scam.unassessed;
  const negatives = flagged + genuine.low + genuine.unassessed;
  return {
    matrix, records: rows.length, invalidInputs: rows.filter(row => row.invalid).length,
    unassessed: labels.reduce((sum, label) => sum + matrix[label].unassessed, 0),
    uncertain: rows.length - scams - negatives, prevalence: ratio(scams, scams + negatives),
    highPrecision: ratio(scam.high, scam.high + genuine.high),
    precision: ratio(caught, caught + flagged), recall: ratio(caught, scams),
    falseAlarmsPer1000: ratio(flagged, negatives, 1000),
  };
}

function outcome(label, tier) {
  if (label === 'uncertain') return 'unlabeled';
  if (tier === 'unassessed') return 'unassessed';
  return (label === 'scam') === (tier !== 'low') ? 'correct' : 'error';
}

// Resample whole families together. Use the same family draws for each engine.
function intervals(rows) {
  const grouped = new Map();
  for (const row of rows) {
    if (!grouped.has(row.family)) grouped.set(row.family, []);
    grouped.get(row.family).push(row);
  }
  const groups = [...grouped.values()];
  if (groups.length < 20) return { families: groups.length, estimate: null };
  const metrics = ['precision', 'highPrecision', 'recall', 'falseAlarmsPer1000'];
  const draws = { before: {}, after: {} };
  let seed = 1729;
  for (let i = 0; i < 1000; i++) {
    const sample = [];
    for (let j = 0; j < groups.length; j++) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      for (const row of groups[Math.floor(seed / 2 ** 32 * groups.length)]) sample.push(row);
    }
    for (const side of ['before', 'after']) {
      const stats = summarize(sample, side);
      for (const metric of metrics) {
        const values = draws[side][metric] ??= [];
        if (stats[metric].value !== null) values.push(stats[metric].value);
      }
    }
  }
  for (const side of Object.keys(draws)) {
    for (const metric of metrics) {
      const values = draws[side][metric].sort((a, b) => a - b);
      draws[side][metric] = values.length >= 950 && values[0] !== values.at(-1)
        ? [values[Math.floor(values.length * .025)], values[Math.floor(values.length * .975)]] : null;
    }
  }
  return { families: groups.length, estimate: draws };
}

export function evaluate(rows, baseline, candidate, validate) {
  if (!rows.length) throw Error('No records in selected split');
  const scored = rows.map(({ family, language, label, message }) => {
    const before = score(baseline, message);
    const after = score(candidate, message);
    return { family: family.trim().normalize('NFKC').toLowerCase(), language, label,
      invalid: !validate(message).ok, before: before.tier, after: after.tier, rules: after.rules };
  });
  return Object.fromEntries([...languages, 'Total'].map(language => {
    const subset = language === 'Total' ? scored : scored.filter(row => row.language === language);
    const changes = {};
    const errors = {};
    for (const row of subset) {
      if (!['error', 'unassessed'].includes(outcome(row.label, row.after))) continue;
      const familyKey = createHash('sha256').update(row.family).digest('hex').slice(0, 16);
      const key = [familyKey, row.label, row.after, row.rules.join(',') || 'no rule'].join(' | ');
      errors[key] = (errors[key] ?? 0) + 1;
    }
    for (const { label, before, after } of subset) {
      if (before === after) continue;
      const key = [label, before + ' -> ' + after, outcome(label, before) + ' -> ' + outcome(label, after)].join(' | ');
      changes[key] = (changes[key] ?? 0) + 1;
    }
    return [language, { before: summarize(subset, 'before'), after: summarize(subset, 'after'),
      changes, errors, intervals95: intervals(subset) }];
  }));
}
