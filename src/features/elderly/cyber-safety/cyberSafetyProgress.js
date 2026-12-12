/**
 * Isolated persistence for Phase 6 Cyber Safety & Fake or Real?.
 * Physical storage key: digital_saathi_khj227_elderly_cyber_safety_v1
 */

import { CYBER_SAFETY_SCENARIOS } from './cyberSafetyData.js';
import { FACT_CHECK_CLAIMS } from './factCheckData.js';

export const CYBER_SAFETY_STORAGE_KEY = 'digital_saathi_khj227_elderly_cyber_safety_v1';

const VALID_ITEM_IDS = new Set([
  ...CYBER_SAFETY_SCENARIOS.map((s) => s.id),
  ...FACT_CHECK_CLAIMS.map((c) => c.id),
]);

const MODE_KEYS = [
  'completedDemonstrationIds',
  'completedGuidedTaskIds',
  'completedIndependentTaskIds',
  'assistedTaskIds',
];

export function emptyCyberSafetyProgress() {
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
    if (typeof id === 'string' && VALID_ITEM_IDS.has(id) && !seen.has(id)) {
      seen.add(id);
      out.push(id);
    }
  }
  return out;
}

export function sanitizeCyberSafetyProgress(raw) {
  const base = emptyCyberSafetyProgress();
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return base;
  if (raw.schemaVersion !== 1) return base;

  for (const key of MODE_KEYS) {
    base[key] = dedupeKnownIds(raw[key]);
  }

  if (raw.taskResults && typeof raw.taskResults === 'object' && !Array.isArray(raw.taskResults)) {
    for (const [id, entry] of Object.entries(raw.taskResults)) {
      if (!VALID_ITEM_IDS.has(id) || !entry || typeof entry !== 'object') continue;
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

export function loadCyberSafetyProgress(storage) {
  if (!storage) {
    return { progress: emptyCyberSafetyProgress(), available: false };
  }
  let raw;
  try {
    raw = storage.getItem(CYBER_SAFETY_STORAGE_KEY);
  } catch {
    return { progress: emptyCyberSafetyProgress(), available: false };
  }
  if (raw === null) {
    return { progress: emptyCyberSafetyProgress(), available: true };
  }
  try {
    const parsed = JSON.parse(raw);
    return { progress: sanitizeCyberSafetyProgress(parsed), available: true };
  } catch {
    return { progress: emptyCyberSafetyProgress(), available: true };
  }
}

export function saveCyberSafetyCompletion(
  storage,
  currentProgress,
  itemId,
  mode,
  hintsUsed = 0,
  replaceAfterReset = false
) {
  if (!VALID_ITEM_IDS.has(itemId)) {
    return { progress: sanitizeCyberSafetyProgress(currentProgress), available: Boolean(storage) };
  }

  const modeKey =
    mode === 'demonstration'
      ? 'completedDemonstrationIds'
      : mode === 'independent' && hintsUsed > 0
      ? 'assistedTaskIds'
      : mode === 'independent'
      ? 'completedIndependentTaskIds'
      : 'completedGuidedTaskIds';

  const loaded = loadCyberSafetyProgress(storage);
  const next = emptyCyberSafetyProgress();

  for (const key of MODE_KEYS) {
    const currentList = Array.isArray(currentProgress?.[key]) ? currentProgress[key] : [];
    const diskList = !replaceAfterReset && loaded.available ? loaded.progress[key] : [];
    next[key] = dedupeKnownIds([...currentList, ...diskList, ...(key === modeKey ? [itemId] : [])]);
  }

  const mergedResults = {
    ...(!replaceAfterReset && loaded.available ? loaded.progress.taskResults : {}),
    ...(currentProgress?.taskResults || {}),
    [itemId]: {
      mode: mode === 'independent' && hintsUsed > 0 ? 'assisted' : mode,
      hintsUsed: Number.isInteger(hintsUsed) && hintsUsed >= 0 ? hintsUsed : 0,
    },
  };
  next.taskResults = sanitizeCyberSafetyProgress({ schemaVersion: 1, taskResults: mergedResults }).taskResults;

  if (storage && loaded.available) {
    try {
      const serialized = JSON.stringify(next);
      storage.setItem(CYBER_SAFETY_STORAGE_KEY, serialized);
      const readBack = storage.getItem(CYBER_SAFETY_STORAGE_KEY);
      return { progress: next, available: readBack === serialized };
    } catch {
      return { progress: next, available: false };
    }
  }

  return { progress: next, available: false };
}

export function resetCyberSafetyProgress(storage) {
  const empty = emptyCyberSafetyProgress();
  if (!storage) {
    return { progress: empty, available: false, warning: true };
  }

  let removed = false;
  try {
    storage.removeItem(CYBER_SAFETY_STORAGE_KEY);
    removed = storage.getItem(CYBER_SAFETY_STORAGE_KEY) === null;
  } catch {
    removed = false;
  }

  if (removed) {
    return { progress: empty, available: true, warning: false };
  }

  try {
    const serialized = JSON.stringify(empty);
    storage.setItem(CYBER_SAFETY_STORAGE_KEY, serialized);
    const readBack = storage.getItem(CYBER_SAFETY_STORAGE_KEY);
    if (readBack === serialized) {
      return { progress: empty, available: true, warning: false };
    }
  } catch {
    // Both failed
  }

  return { progress: empty, available: false, warning: true };
}
