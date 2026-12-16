import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { analyzeSms, ENGINE_VERSION, RISK_LEVELS } from '../engine/index.js';

const corpus = readFileSync(new URL('./messages.tsv', import.meta.url), 'utf8');
const [header, ...rows] = corpus.trimEnd().split(/\r?\n/);
const languages = ['English', 'Hindi', 'Gujarati', 'Mixed'];
assert.deepEqual(header.split('\t'), ['scenario', 'label', ...languages]);

function emptyCounts() {
  return { caught: 0, missed: 0, flagged: 0, clear: 0 };
}

const counts = Object.fromEntries(languages.map(language => [language, emptyCounts()]));
const seen = new Set();
const errors = [];
for (const row of rows) {
  const [scenario, label, ...messages] = row.split('\t');
  const id = scenario + '/' + label;
  assert.ok(scenario && !seen.has(id), 'Missing or duplicate scenario: ' + id);
  seen.add(id);
  assert.ok(['scam', 'genuine'].includes(label), 'Invalid label: ' + id);
  assert.equal(messages.length, languages.length, 'Missing language: ' + id);
  for (const [i, message] of messages.entries()) {
    const language = languages[i];
    assert.ok(message.trim(), 'Empty message: ' + id);
    const { riskLevel, analysisStatus } = analyzeSms({ message });
    assert.equal(analysisStatus, 'completed', 'Unassessed input: ' + id + '/' + language);
    assert.ok([RISK_LEVELS.HIGH, RISK_LEVELS.MEDIUM, RISK_LEVELS.LOW].includes(riskLevel));
    const warned = riskLevel !== RISK_LEVELS.LOW;
    const outcome = label === 'scam' ? (warned ? 'caught' : 'missed') : (warned ? 'flagged' : 'clear');
    counts[language][outcome]++;
    if (outcome === 'missed' || outcome === 'flagged') errors.push({ language, scenario, label, riskLevel });
  }
}
for (const id of seen) {
  const scenario = id.split('/')[0];
  assert.ok(seen.has(scenario + '/scam') && seen.has(scenario + '/genuine'), 'Unpaired scenario: ' + scenario);
}
assert.ok(rows.length, 'Empty benchmark');
const total = emptyCounts();
for (const group of Object.values(counts)) {
  for (const key of Object.keys(total)) total[key] += group[key];
}
function summary({ caught, missed, flagged, clear }) {
  return { caught, missed, recall: (100 * caught / (caught + missed)).toFixed(1) + '%',
    flagged, clear, falseAlarmRate: (100 * flagged / (flagged + clear)).toFixed(1) + '%' };
}
console.log('SMS Suraksha ' + ENGINE_VERSION + ' | synthetic paired scenarios | medium or high = warning');
console.table(Object.fromEntries(Object.entries({ ...counts, Total: total }).map(([key, value]) => [key, summary(value)])));
if (process.argv.includes('--errors')) console.table(errors);
