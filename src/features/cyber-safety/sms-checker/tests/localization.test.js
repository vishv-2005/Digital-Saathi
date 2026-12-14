import assert from 'node:assert/strict';
import { test } from 'node:test';
import { SMS_TRANSLATIONS, getSmsText } from '../data/smsTranslations.js';
import { SAMPLE_SMS_EXAMPLES } from '../data/sampleMessages.js';
import { analyzeSms } from '../engine/index.js';

function collectLeafKeys(obj, prefix = '') {
  const keys = [];
  for (const [k, v] of Object.entries(obj)) {
    const path = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      keys.push(...collectLeafKeys(v, path));
    } else {
      keys.push(path);
    }
  }
  return keys.sort();
}

test('Localization: 100% key parity across en, hi, and gu in SMS_TRANSLATIONS', () => {
  const enKeys = collectLeafKeys(SMS_TRANSLATIONS.en);
  const hiKeys = collectLeafKeys(SMS_TRANSLATIONS.hi);
  const guKeys = collectLeafKeys(SMS_TRANSLATIONS.gu);

  assert.deepEqual(hiKeys, enKeys, 'Hindi keys must match English keys');
  assert.deepEqual(guKeys, enKeys, 'Gujarati keys must match English keys');

  for (const lang of ['en', 'hi', 'gu']) {
    for (const key of enKeys) {
      const val = getSmsText(lang, key);
      assert.equal(typeof val, 'string', `Missing string for ${lang}.${key}`);
      assert.ok(val.trim().length > 0, `Empty translation for ${lang}.${key}`);
    }
  }
});

test('Localization: Every engine output key resolves in en, hi, and gu', () => {
  const testInputs = [
    '',
    'A'.repeat(5001),
    'Share OTP 1234 at https://bit.ly/test',
    'Enter UPI PIN to receive cashback',
    'Your electricity power will be disconnected tonight',
    'Claim free diamonds at http://192.168.1.1/win',
    'Hello friend, see you at 5pm',
  ];

  for (const msg of testInputs) {
    const res = analyzeSms({ message: msg });
    for (const lang of ['en', 'hi', 'gu']) {
      assert.notEqual(getSmsText(lang, res.riskLabelKey), res.riskLabelKey);
      assert.notEqual(getSmsText(lang, res.disclaimerKey), res.disclaimerKey);
      if (res.errorKey) {
        assert.notEqual(getSmsText(lang, res.errorKey), res.errorKey);
      }
      for (const ind of res.indicators) {
        assert.notEqual(getSmsText(lang, ind.messageKey), ind.messageKey);
      }
      for (const rec of res.recommendationKeys) {
        assert.notEqual(getSmsText(lang, rec), rec);
      }
    }
  }
});

test('Samples: All synthetic practice examples analyze as expected (scam vs safe)', () => {
  for (const lang of ['en', 'hi', 'gu']) {
    const items = SAMPLE_SMS_EXAMPLES[lang];
    assert.ok(items.length >= 4);
    for (const item of items) {
      const res = analyzeSms({ message: item.text });
      if (item.kind === 'scam') {
        assert.ok(
          res.riskLevel === 'high' || res.riskLevel === 'medium',
          `Expected scam sample ${item.id} to be medium/high, got ${res.riskLevel}`
        );
      } else {
        assert.equal(
          res.riskLevel,
          'low',
          `Expected safe sample ${item.id} to be low, got ${res.riskLevel}`
        );
      }
    }
  }
});
