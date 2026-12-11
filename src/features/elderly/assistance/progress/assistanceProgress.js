/**
 * Isolated educational completion storage for Phase 8 (Government Services, Family Safety, Lost-Phone Practice).
 * NEVER stores genuine emergency incident selections or personal details.
 * Physical storage key: digital_saathi_khj227_elderly_assistance_learning_v1
 */

export const ASSISTANCE_STORAGE_KEY = 'digital_saathi_khj227_elderly_assistance_learning_v1';

export const VALID_GOV_TASK_IDS = ['gs-digilocker-01', 'gs-umang-01', 'gs-myscheme-01'];
export const VALID_FAMILY_TASK_IDS = ['fs-impersonation-01', 'fs-legit-verify-02', 'fs-learn-together-03'];
export const VALID_LOST_PHONE_IDS = ['lp-practice-01'];

const GOV_SET = new Set(VALID_GOV_TASK_IDS);
const FAM_SET = new Set(VALID_FAMILY_TASK_IDS);
const LP_SET = new Set(VALID_LOST_PHONE_IDS);

export function emptyAssistanceProgress() {
  return {
    schemaVersion: 1,
    completedGovernmentTaskIds: [],
    completedFamilyTaskIds: [],
    completedLostPhonePracticeIds: [],
  };
}

function dedupe(list, validSet) {
  if (!Array.isArray(list)) return [];
  const seen = new Set();
  const out = [];
  for (const id of list) {
    if (typeof id === 'string' && validSet.has(id) && !seen.has(id)) {
      seen.add(id);
      out.push(id);
    }
  }
  return out;
}

export function sanitizeAssistanceProgress(raw) {
  const base = emptyAssistanceProgress();
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return base;
  if (raw.schemaVersion !== 1) return base;
  base.completedGovernmentTaskIds = dedupe(raw.completedGovernmentTaskIds, GOV_SET);
  base.completedFamilyTaskIds = dedupe(raw.completedFamilyTaskIds, FAM_SET);
  base.completedLostPhonePracticeIds = dedupe(raw.completedLostPhonePracticeIds, LP_SET);
  return base;
}

export function getBrowserStorage() {
  try {
    return typeof window !== 'undefined' ? window.localStorage : null;
  } catch {
    return null;
  }
}

export function loadAssistanceProgress(storage) {
  if (!storage) return { progress: emptyAssistanceProgress(), available: false };
  let raw;
  try {
    raw = storage.getItem(ASSISTANCE_STORAGE_KEY);
  } catch {
    return { progress: emptyAssistanceProgress(), available: false };
  }
  if (raw === null) return { progress: emptyAssistanceProgress(), available: true };
  try {
    return { progress: sanitizeAssistanceProgress(JSON.parse(raw)), available: true };
  } catch {
    return { progress: emptyAssistanceProgress(), available: true };
  }
}

export function saveAssistanceCompletion(storage, currentProgress, category, taskId) {
  const map = {
    government: ['completedGovernmentTaskIds', GOV_SET],
    family: ['completedFamilyTaskIds', FAM_SET],
    'lost-phone': ['completedLostPhonePracticeIds', LP_SET],
  };
  const entry = map[category];
  if (!entry || !entry[1].has(taskId)) {
    return { progress: sanitizeAssistanceProgress(currentProgress), available: Boolean(storage) };
  }

  const loaded = loadAssistanceProgress(storage);
  const base = sanitizeAssistanceProgress(currentProgress);
  const [key, validSet] = entry;
  const diskList = loaded.available ? loaded.progress[key] : [];
  const next = {
    ...base,
    [key]: dedupe([...base[key], ...diskList, taskId], validSet),
  };

  if (storage && loaded.available) {
    try {
      const serialized = JSON.stringify(next);
      storage.setItem(ASSISTANCE_STORAGE_KEY, serialized);
      return { progress: next, available: storage.getItem(ASSISTANCE_STORAGE_KEY) === serialized };
    } catch {
      return { progress: next, available: false };
    }
  }
  return { progress: next, available: false };
}

export function resetAssistanceProgress(storage) {
  const empty = emptyAssistanceProgress();
  if (!storage) return { progress: empty, available: false, warning: true };

  let removed = false;
  try {
    storage.removeItem(ASSISTANCE_STORAGE_KEY);
    removed = storage.getItem(ASSISTANCE_STORAGE_KEY) === null;
  } catch {
    removed = false;
  }
  if (removed) return { progress: empty, available: true, warning: false };

  try {
    const serialized = JSON.stringify(empty);
    storage.setItem(ASSISTANCE_STORAGE_KEY, serialized);
    if (storage.getItem(ASSISTANCE_STORAGE_KEY) === serialized) {
      return { progress: empty, available: true, warning: false };
    }
  } catch {
    // Both failed
  }
  return { progress: empty, available: false, warning: true };
}
