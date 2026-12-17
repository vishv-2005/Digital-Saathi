import { readFileSync } from 'node:fs';

export const languages = ['English', 'Hindi', 'Gujarati', 'Mixed'];
export const labels = ['scam', 'genuine', 'uncertain'];

export function regressionRows() {
  const [header, ...lines] = readFileSync(new URL('./messages.tsv', import.meta.url), 'utf8').trimEnd().split(/\r?\n/);
  if (header !== ['scenario', 'label', ...languages].join('\t')) throw Error('Unexpected benchmark header');
  return lines.flatMap(line => {
    const [family, label, ...messages] = line.split('\t');
    if (messages.length !== languages.length) throw Error('Incomplete benchmark row');
    return languages.map((language, i) => ({
      id: [family, label, language].join('-'), family, label, language, message: messages[i],
      split: 'regression', source: 'synthetic', labelSource: 'benchmark-author',
    }));
  });
}

export function readJsonLines(path) {
  return readFileSync(path, 'utf8').split(/\r?\n/).filter(line => line.trim()).map((line, i) => {
    try { return JSON.parse(line); }
    catch { throw Error('Invalid JSON in record ' + (i + 1)); }
  });
}

// Examine split membership before selecting any messages for scoring.
export function validateRows(rows) {
  const ids = new Set();
  const families = new Map();
  const texts = new Map();
  for (const [index, row] of rows.entries()) {
    const fail = message => { throw Error('Record ' + (index + 1) + ': ' + message); };
    if (!row || typeof row !== 'object') fail('expected an object');
    for (const key of ['id', 'family', 'labelSource']) {
      if (typeof row[key] !== 'string' || !row[key].trim()) fail('missing ' + key);
    }
    if (ids.has(row.id)) fail('duplicate id');
    ids.add(row.id);
    if (!labels.includes(row.label) || !languages.includes(row.language) ||
        !['regression', 'train', 'development', 'final'].includes(row.split) ||
        !['inbox', 'reported', 'synthetic'].includes(row.source)) fail('invalid metadata');
    if (!Object.hasOwn(row, 'message')) fail('missing message field');
    const family = row.family.normalize('NFKC').trim().toLowerCase();
    if (families.has(family) && families.get(family) !== row.split) fail('family crosses splits');
    families.set(family, row.split);
    if (typeof row.message === 'string') {
      const key = row.message.normalize('NFKC').toLowerCase().replace(/[\p{P}\p{Z}\s]/gu, '');
      if (key && texts.has(key) && texts.get(key) !== row.split) fail('duplicate message across splits');
      if (key) texts.set(key, row.split);
    }
  }
}
