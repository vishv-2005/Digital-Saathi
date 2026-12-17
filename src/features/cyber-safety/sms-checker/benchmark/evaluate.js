import { parseArgs } from 'node:util';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { analyzeSms, validateSmsInput } from '../engine/index.js';
import { regressionRows, readJsonLines, validateRows } from './evaluation-data.js';
import { evaluate } from './evaluation.js';

const { values } = parseArgs({ options: {
  dataset: { type: 'string' }, split: { type: 'string' },
  'baseline-engine': { type: 'string' }, json: { type: 'boolean' },
} });
const split = values.split ?? (values.dataset ? 'development' : 'regression');
if (!['regression', 'development', 'final'].includes(split)) throw Error('Invalid evaluation split');
const rows = regressionRows();
if (values.dataset) {
  const external = readJsonLines(values.dataset);
  if (external.some(row => row?.split === 'regression')) throw Error('External data cannot extend the regression split');
  for (const row of external) rows.push(row);
}
validateRows(rows);
const selected = rows.filter(row => row.split === split);
const baselinePath = values['baseline-engine'];
const baseline = baselinePath ? (await import(pathToFileURL(resolve(baselinePath)))).analyzeSms : analyzeSms;
if (typeof baseline !== 'function') throw Error('Baseline must export analyzeSms');
const results = evaluate(selected, baseline, analyzeSms, validateSmsInput);
const report = { split, baseline: baselinePath ? 'supplied local engine' : 'current engine (self-comparison)',
  sources: Object.fromEntries(['inbox', 'reported', 'synthetic'].map(source =>
    [source, selected.filter(row => row.source === source).length])), results };
if (values.json) {
  console.log(JSON.stringify(report, null, 2));
} else {
  console.log(split + ' | baseline: ' + report.baseline + ' | sources: ' + JSON.stringify(report.sources));
  function format(metric, perThousand = false) {
    const { numerator, denominator, value } = metric;
    const display = value === null ? 'N/A' : perThousand ? value.toFixed(1) : (value * 100).toFixed(1) + '%';
    return display + ' (' + numerator + '/' + denominator + ')';
  }
  for (const [language, group] of Object.entries(results)) {
    console.log(language);
    console.table(Object.fromEntries(['before', 'after'].map(side => {
      const m = group[side];
      return [side, { highPrecision: format(m.highPrecision), warningPrecision: format(m.precision),
        warningRecall: format(m.recall), falseAlarmsPer1000: format(m.falseAlarmsPer1000, true),
        prevalence: format(m.prevalence), invalid: m.invalidInputs, unassessed: m.unassessed, uncertain: m.uncertain }];
    })));
    for (const side of ['before', 'after']) {
      console.log(side);
      console.table(group[side].matrix);
    }
    console.log('Tier changes:', group.changes);
    console.log('Candidate error groups:', group.errors);
    console.log('Family bootstrap intervals:', JSON.stringify(group.intervals95));
  }
}
