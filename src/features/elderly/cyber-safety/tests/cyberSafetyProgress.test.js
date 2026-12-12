import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CYBER_SAFETY_STORAGE_KEY,
  emptyCyberSafetyProgress,
  loadCyberSafetyProgress,
  saveCyberSafetyCompletion,
  resetCyberSafetyProgress,
  sanitizeCyberSafetyProgress,
} from '../cyberSafetyProgress.js';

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

test('Stage 6.5: storage isolates Phase 5 and earlier keys and deduplicates completions', () => {
  const storage = createMemoryStorage();
  storage.setItem('digital_saathi_khj227_elderly_payment_learning_v1', '{"schemaVersion":1}');
  storage.setItem('digital_saathi_khj227_elderly_progress', '{"completedLessons":["elderly-upi-04"]}');

  const r1 = saveCyberSafetyCompletion(storage, emptyCyberSafetyProgress(), 'cs-call-bank-otp', 'guided', 0);
  const r2 = saveCyberSafetyCompletion(storage, r1.progress, 'cs-call-bank-otp', 'guided', 0);
  assert.equal(r2.available, true);
  assert.deepEqual(r2.progress.completedGuidedTaskIds, ['cs-call-bank-otp']);

  const reset = resetCyberSafetyProgress(storage);
  assert.equal(reset.available, true);
  assert.equal(reset.warning, false);
  assert.equal(storage.getItem(CYBER_SAFETY_STORAGE_KEY), null);
  assert.ok(storage.getItem('digital_saathi_khj227_elderly_payment_learning_v1'));
  assert.ok(storage.getItem('digital_saathi_khj227_elderly_progress'));
});

test('Stage 6.5: handles SecurityError, QuotaExceededError, corrupted JSON, and overwrite fallback', () => {
  const getFail = createMemoryStorage({
    getItem() {
      throw new DOMException('Blocked', 'SecurityError');
    },
  });
  assert.equal(loadCyberSafetyProgress(getFail).available, false);

  const quotaFail = createMemoryStorage({
    setItem() {
      throw new DOMException('Full', 'QuotaExceededError');
    },
  });
  const savedQuota = saveCyberSafetyCompletion(quotaFail, emptyCyberSafetyProgress(), 'fc-01-community-camp', 'independent', 1);
  assert.equal(savedQuota.available, false);
  assert.deepEqual(savedQuota.progress.assistedTaskIds, ['fc-01-community-camp']);

  const corrupted = createMemoryStorage();
  corrupted.setItem(CYBER_SAFETY_STORAGE_KEY, '{invalid');
  const loadedCorrupted = loadCyberSafetyProgress(corrupted);
  assert.equal(loadedCorrupted.available, true);
  assert.deepEqual(loadedCorrupted.progress, emptyCyberSafetyProgress());

  const sanitized = sanitizeCyberSafetyProgress({
    schemaVersion: 1,
    completedGuidedTaskIds: ['cs-digital-arrest-01', 'unknown-task', 'cs-digital-arrest-01'],
  });
  assert.deepEqual(sanitized.completedGuidedTaskIds, ['cs-digital-arrest-01']);

  const removeFailOverwriteOk = createMemoryStorage({
    removeItem() {
      throw new DOMException('Denied', 'SecurityError');
    },
  });
  removeFailOverwriteOk.setItem(CYBER_SAFETY_STORAGE_KEY, JSON.stringify(savedQuota.progress));
  const res = resetCyberSafetyProgress(removeFailOverwriteOk);
  assert.equal(res.available, true);
  assert.equal(res.warning, false);
});
