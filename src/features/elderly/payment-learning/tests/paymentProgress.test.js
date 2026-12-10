import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PAYMENT_STORAGE_KEY,
  emptyPaymentProgress,
  loadPaymentProgress,
  savePaymentCompletion,
  resetPaymentProgress,
  sanitizePaymentProgress,
} from '../paymentProgress.js';

function createMemoryStorage(overrides = {}) {
  const map = new Map();
  return {
    _map: map,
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

test('Stage 5.6: storage isolates sibling keys and deduplicates completions', () => {
  const storage = createMemoryStorage();
  storage.setItem('digital_saathi_khj227_elderly_progress', '{"completedLessons":["elderly-upi-04"]}');
  storage.setItem('digital_saathi_khj227_elderly_assessment_v1', '{"schemaVersion":1}');

  const r1 = savePaymentCompletion(storage, emptyPaymentProgress(), 'p0-04-safe-merchant', 'guided', 0);
  const r2 = savePaymentCompletion(storage, r1.progress, 'p0-04-safe-merchant', 'guided', 0);
  assert.equal(r2.available, true);
  assert.deepEqual(r2.progress.completedGuidedTaskIds, ['p0-04-safe-merchant']);

  const reset = resetPaymentProgress(storage);
  assert.equal(reset.available, true);
  assert.equal(reset.warning, false);
  assert.equal(storage.getItem(PAYMENT_STORAGE_KEY), null);
  assert.ok(storage.getItem('digital_saathi_khj227_elderly_progress'));
  assert.ok(storage.getItem('digital_saathi_khj227_elderly_assessment_v1'));
});

test('Stage 5.6: handles SecurityError, QuotaExceededError, and corrupted JSON cleanly', () => {
  const getFail = createMemoryStorage({
    getItem() {
      throw new DOMException('Blocked', 'SecurityError');
    },
  });
  const loadedFail = loadPaymentProgress(getFail);
  assert.equal(loadedFail.available, false);
  assert.deepEqual(loadedFail.progress, emptyPaymentProgress());

  const quotaFail = createMemoryStorage({
    setItem() {
      throw new DOMException('Quota exceeded', 'QuotaExceededError');
    },
  });
  const savedQuota = savePaymentCompletion(quotaFail, emptyPaymentProgress(), 'p0-01-direction', 'guided', 0);
  assert.equal(savedQuota.available, false);
  assert.deepEqual(savedQuota.progress.completedGuidedTaskIds, ['p0-01-direction']);

  const corrupted = createMemoryStorage();
  corrupted.setItem(PAYMENT_STORAGE_KEY, '{bad-json');
  const loadedCorrupted = loadPaymentProgress(corrupted);
  assert.equal(loadedCorrupted.available, true);
  assert.deepEqual(loadedCorrupted.progress, emptyPaymentProgress());

  const sanitized = sanitizePaymentProgress({
    schemaVersion: 1,
    completedGuidedTaskIds: ['p0-01-direction', 'unknown-id', 'p0-01-direction'],
    completedIndependentTaskIds: [123],
  });
  assert.deepEqual(sanitized.completedGuidedTaskIds, ['p0-01-direction']);
  assert.deepEqual(sanitized.completedIndependentTaskIds, []);
});

test('Stage 5.6: reset uses overwrite fallback if removeItem throws and warns if both fail', () => {
  const removeFailOverwriteOk = createMemoryStorage({
    removeItem() {
      throw new DOMException('Denied', 'SecurityError');
    },
  });
  removeFailOverwriteOk.setItem(
    PAYMENT_STORAGE_KEY,
    JSON.stringify({ ...emptyPaymentProgress(), completedGuidedTaskIds: ['p0-01-direction'] })
  );
  const res1 = resetPaymentProgress(removeFailOverwriteOk);
  assert.equal(res1.available, true);
  assert.equal(res1.warning, false);
  assert.deepEqual(loadPaymentProgress(removeFailOverwriteOk).progress, emptyPaymentProgress());

  const bothFail = createMemoryStorage({
    removeItem() {
      throw new Error('fail');
    },
    setItem() {
      throw new Error('fail');
    },
  });
  const res2 = resetPaymentProgress(bothFail);
  assert.equal(res2.available, false);
  assert.equal(res2.warning, true);
});
