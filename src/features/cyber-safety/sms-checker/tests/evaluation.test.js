import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { evaluate } from '../benchmark/evaluation.js';
import { validateRows, regressionRows } from '../benchmark/evaluation-data.js';
import { validateSmsInput } from '../engine/index.js';

function record(id, label, message) {
  return { id, label, message, family: id, split: 'development', source: 'synthetic',
    labelSource: 'unit-test', language: 'English' };
}

const asTier = ({ message }) => message
  ? { analysisStatus: 'completed', riskLevel: message }
  : { analysisStatus: 'empty', riskLevel: 'unknown' };

test('paired metrics retain invalid and uncertain rows, and distinguish high and medium warnings', () => {
  const rows = [record('a', 'scam', 'high'), record('b', 'scam', 'medium'), record('c', 'scam', ''),
    record('d', 'genuine', 'medium'), record('e', 'genuine', 'low'), record('f', 'uncertain', 'high')];
  const before = ({ message }) => asTier({ message: message === 'medium' ? 'low' : message });
  const result = evaluate(rows, before, asTier, validateSmsInput);
  const { after, changes, errors } = result.English;
  assert.deepEqual(after.precision, { numerator: 2, denominator: 3, value: 2 / 3 });
  assert.equal(after.highPrecision.value, 1);
  assert.deepEqual(after.recall, { numerator: 2, denominator: 3, value: 2 / 3 });
  assert.equal(after.falseAlarmsPer1000.value, 500);
  assert.equal(after.prevalence.value, 3 / 5);
  assert.equal(after.records, rows.length);
  assert.equal(after.matrix.scam.unassessed, 1);
  assert.deepEqual([after.uncertain, after.invalidInputs, after.unassessed], [1, 1, 1]);
  assert.equal(changes['scam | low -> medium | error -> correct'], 1);
  assert.equal(changes['genuine | low -> medium | correct -> error'], 1);
  assert.equal(Object.values(errors).reduce((a, b) => a + b, 0), 2);
  assert.deepEqual(result.Total.after, after);
  assert.equal(result.Gujarati.after.precision.value, null);
  assert.equal(result.Hindi.after.recall.value, null);
  assert.equal(result.Total.intervals95.estimate, null);
});

test('incomplete classifier output cannot silently remove a difficult row', () => {
  const rows = [record('x', 'scam', 'high')];
  assert.throws(() => evaluate(rows, asTier, () => ({}), validateSmsInput), /Invalid classifier response/);
  assert.throws(() => evaluate([], asTier, asTier, validateSmsInput), /No records/);
});

test('reject duplicate IDs, cross-split families, and relabeled copies of benchmark messages', () => {
  const a = record('one', 'genuine', 'Notice A');
  assert.throws(() => validateRows([a, a]), /duplicate id/);
  assert.throws(() => validateRows([a, { ...a, id: 'two', language: 'Hindi', message: 'अलग', split: 'final' }]), /family crosses/);
  assert.throws(() => validateRows([a, { ...a, id: 'two', family: 'other', message: 'NOTICE-A.', split: 'train' }]), /duplicate message/);
  const pilot = regressionRows();
  assert.throws(() => validateRows([...pilot, record('private-id', 'genuine', pilot[0].message)]), /duplicate message/);
});

test('CLI selects development by default and keeps message text out of the report', () => {
  const dir = mkdtempSync(join(tmpdir(), 'sms-eval-test-'));
  try {
    const dataset = join(dir, 'messages.jsonl');
    const development = record('dev-id', 'genuine', 'Private delivery notice');
    const final = { ...record('final-id', 'scam', 'Share your OTP'), split: 'final' };
    writeFileSync(dataset, [development, final].map(row => JSON.stringify(row)).join('\n'));
    const cli = fileURLToPath(new URL('../benchmark/evaluate.js', import.meta.url));
    const output = execFileSync(process.execPath, [cli, '--dataset', dataset, '--json'], { encoding: 'utf8' });
    const report = JSON.parse(output);
    assert.equal(report.split, 'development');
    assert.equal(report.results.Total.after.records, 1);
    assert.equal(report.results.Total.after.matrix.genuine.low, 1);
    assert.ok(!output.includes(development.message) && !output.includes(final.message));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('intervals resample entire families and ignore repeated copies within every family', () => {
  const rows = Array.from({ length: 20 }, (_, i) =>
    record('family-' + i, 'scam', i % 2 ? 'high' : 'low'));
  const run = data => evaluate(data, asTier, asTier, validateSmsInput).English.intervals95;
  const intervals = run(rows);
  assert.equal(intervals.families, 20);
  const [lower, upper] = intervals.estimate.after.recall;
  assert.ok(lower < 0.5 && upper > 0.5);
  assert.deepEqual(run(rows.flatMap(row => [row, { ...row, id: row.id + '-copy' }])), intervals);
  assert.equal(intervals.estimate.after.highPrecision, null);
});
