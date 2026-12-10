/**
 * Isolated persistence for Phase 5 Payment Learning.
 * Physical storage key: digital_saathi_khj227_elderly_payment_learning_v1
 * Keeps demonstration, guided, assisted, and independent completions separate.
 * Handles SecurityError, QuotaExceededError, silent write failure, and corrupted JSON cleanly.
 */

import { PAYMENT_SCENARIOS } from './paymentData.js';

export const PAYMENT_STORAGE_KEY = 'digital_saathi_khj227_elderly_payment_learning_v1';
const VALID_SCENARIO_IDS = new Set(PAYMENT_SCENARIOS.map((s) => s.id));
const VALID_MODE_KEYS = [
  'completedDemonstrationIds',
  'completedGuidedTaskIds',
  'completedIndependentTaskIds',
  'assistedTaskIds',
];

export function emptyPaymentProgress() {
  return {
    schemaVersion: 1,
    completedDemonstrationIds: [],
    completedGuidedTaskIds: [],
    completedIndependentTaskIds: [],
    assistedTaskIds: [],
    taskResults: {},
  };
}

function dedupeKnownIds(list) {
  if (!Array.isArray(list)) return [];
  const seen = new Set();
  const out = [];
  for (const id of list) {
    if (typeof id === 'string' && VALID_SCENARIO_IDS.has(id) && !seen.has(id)) {
      seen.add(id);
      out.push(id);
    }
  }
  return out;
}

export function sanitizePaymentProgress(raw) {
  const base = emptyPaymentProgress();
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return base;
  if (raw.schemaVersion !== 1) return base;

  for (const key of VALID_MODE_KEYS) {
    base[key] = dedupeKnownIds(raw[key]);
  }

  if (raw.taskResults && typeof raw.taskResults === 'object' && !Array.isArray(raw.taskResults)) {
    for (const [id, entry] of Object.entries(raw.taskResults)) {
      if (!VALID_SCENARIO_IDS.has(id) || !entry || typeof entry !== 'object') continue;
      base.taskResults[id] = {
        mode: ['demonstration', 'guided', 'independent', 'assisted'].includes(entry.mode)
          ? entry.mode
          : 'guided',
        hintsUsed: Number.isInteger(entry.hintsUsed) && entry.hintsUsed >= 0 ? entry.hintsUsed : 0,
      };
    }
  }

  return base;
}

export function getBrowserStorage() {
  try {
    return typeof window !== 'undefined' ? window.localStorage : null;
  } catch {
    return null;
  }
}

export function loadPaymentProgress(storage) {
  if (!storage) {
    return { progress: emptyPaymentProgress(), available: false };
  }
  let raw;
  try {
    raw = storage.getItem(PAYMENT_STORAGE_KEY);
  } catch {
    return { progress: emptyPaymentProgress(), available: false };
  }
  if (raw === null) {
    return { progress: emptyPaymentProgress(), available: true };
  }
  try {
    const parsed = JSON.parse(raw);
    return { progress: sanitizePaymentProgress(parsed), available: true };
  } catch {
    return { progress: emptyPaymentProgress(), available: true };
  }
}

export function savePaymentCompletion(
  storage,
  currentProgress,
  scenarioId,
  mode,
  hintsUsed = 0,
  replaceAfterReset = false
) {
  if (!VALID_SCENARIO_IDS.has(scenarioId)) {
    return { progress: sanitizePaymentProgress(currentProgress), available: Boolean(storage) };
  }

  const modeKey =
    mode === 'demonstration'
      ? 'completedDemonstrationIds'
      : mode === 'independent' && hintsUsed > 0
      ? 'assistedTaskIds'
      : mode === 'independent'
      ? 'completedIndependentTaskIds'
      : 'completedGuidedTaskIds';

  const loaded = loadPaymentProgress(storage);
  const next = emptyPaymentProgress();

  for (const key of VALID_MODE_KEYS) {
    const currentList = Array.isArray(currentProgress?.[key]) ? currentProgress[key] : [];
    const diskList = !replaceAfterReset && loaded.available ? loaded.progress[key] : [];
    const combined = [...currentList, ...diskList, ...(key === modeKey ? [scenarioId] : [])];
    next[key] = dedupeKnownIds(combined);
  }

  const mergedResults = {
    ...(!replaceAfterReset && loaded.available ? loaded.progress.taskResults : {}),
    ...(currentProgress?.taskResults || {}),
    [scenarioId]: {
      mode: mode === 'independent' && hintsUsed > 0 ? 'assisted' : mode,
      hintsUsed: Number.isInteger(hintsUsed) && hintsUsed >= 0 ? hintsUsed : 0,
    },
  };
  next.taskResults = sanitizePaymentProgress({ schemaVersion: 1, taskResults: mergedResults }).taskResults;

  if (storage && loaded.available) {
    try {
      const serialized = JSON.stringify(next);
      storage.setItem(PAYMENT_STORAGE_KEY, serialized);
      const readBack = storage.getItem(PAYMENT_STORAGE_KEY);
      return { progress: next, available: readBack === serialized };
    } catch {
      return { progress: next, available: false };
    }
  }

  return { progress: next, available: false };
}

export function resetPaymentProgress(storage) {
  const empty = emptyPaymentProgress();
  if (!storage) {
    return { progress: empty, available: false, warning: true };
  }

  let removed = false;
  try {
    storage.removeItem(PAYMENT_STORAGE_KEY);
    removed = storage.getItem(PAYMENT_STORAGE_KEY) === null;
  } catch {
    removed = false;
  }

  if (removed) {
    return { progress: empty, available: true, warning: false };
  }

  // Approved overwrite fallback if removeItem failed
  try {
    const serialized = JSON.stringify(empty);
    storage.setItem(PAYMENT_STORAGE_KEY, serialized);
    const readBack = storage.getItem(PAYMENT_STORAGE_KEY);
    if (readBack === serialized) {
      return { progress: empty, available: true, warning: false };
    }
  } catch {
    // Both removeItem and overwrite failed
  }

  return { progress: empty, available: false, warning: true };
}
