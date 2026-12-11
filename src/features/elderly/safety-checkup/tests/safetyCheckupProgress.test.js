import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SAFETY_CHECKUP_STORAGE_KEY,
  clearCheckupRecord,
  emptyCheckupRecord,
  loadCheckupRecord,
  sanitizeCheckupRecord,
  saveCheckupRecord,
} from '../safetyCheckupProgress.js';
import { createInitialCheckupState, safetyCheckupReducer } from '../safetyCheckupReducer.js';

function createMemoryStorage(overrides = {}) {
  const map = new Map();
  return {
    getItem(k) {
      if (overrides.getItem) return overrides.getItem(k, map);
      return map.has(k) ? map.get(k) : null;
    },
    setItem(k, v) {
      if (overrides.setItem) return overrides.setItem(k, v, map);
      map.set(k, String(v));
    },
    removeItem(k) {
      if (overrides.removeItem) return overrides.removeItem(k, map);
      map.delete(k);
    },
  };
}

test('Stage 7.6: isolates Phase 3-6 keys, handles SecurityError/QuotaExceededError/corrupt JSON, and overwrite fallback', () => {
  const storage = createMemoryStorage();
  storage.setItem('digital_saathi_khj227_elderly_cyber_safety_v1', '{"schemaVersion":1}');
  storage.setItem('digital_saathi_khj227_elderly_payment_learning_v1', '{"schemaVersion":1}');

  let state = safetyCheckupReducer(createInitialCheckupState(), { type: 'START_CHECKUP', formId: 'quick' });
  state = safetyCheckupReducer(state, { type: 'SELECT_ANSWER', questionId: 'safety-a1', answerId: 'yes' });
  state = safetyCheckupReducer(state, { type: 'SUBMIT_CHECKUP' });

  const saved = saveCheckupRecord(storage, state);
  assert.equal(saved.available, true);

  const loaded = loadCheckupRecord(storage);
  assert.equal(loaded.hasSavedData, true);
  assert.equal(loaded.record.latestSnapshot.answers['safety-a1'], 'yes');

  const cleared = clearCheckupRecord(storage);
  assert.equal(cleared.available, true);
  assert.equal(cleared.warning, false);
  assert.equal(storage.getItem(SAFETY_CHECKUP_STORAGE_KEY), null);
  assert.ok(storage.getItem('digital_saathi_khj227_elderly_cyber_safety_v1'));
  assert.ok(storage.getItem('digital_saathi_khj227_elderly_payment_learning_v1'));

  // Failure modes
  const getFail = createMemoryStorage({
    getItem() {
      throw new DOMException('Blocked', 'SecurityError');
    },
  });
  assert.equal(loadCheckupRecord(getFail).available, false);

  const quotaFail = createMemoryStorage({
    setItem() {
      throw new DOMException('Quota', 'QuotaExceededError');
    },
  });
  assert.equal(saveCheckupRecord(quotaFail, state).available, false);

  const corrupt = createMemoryStorage();
  corrupt.setItem(SAFETY_CHECKUP_STORAGE_KEY, '{corrupt');
  assert.deepEqual(loadCheckupRecord(corrupt).record, emptyCheckupRecord());

  const sanitized = sanitizeCheckupRecord({
    schemaVersion: 1,
    questionnaireVersion: 'safety-checkup-v1',
    latestSnapshot: {
      formId: 'quick',
      questionVersion: 'safety-checkup-v1',
      answers: { 'safety-a1': 'yes', 'unknown-q': 'yes', 'safety-b1': 'invalid-ans' },
    },
  });
  assert.deepEqual(sanitized.latestSnapshot.answers, { 'safety-a1': 'yes' });

  const removeFail = createMemoryStorage({
    removeItem() {
      throw new DOMException('Denied', 'SecurityError');
    },
  });
  saveCheckupRecord(removeFail, state);
  const fallbackReset = clearCheckupRecord(removeFail);
  assert.equal(fallbackReset.available, true);
  assert.equal(fallbackReset.warning, false);
});
