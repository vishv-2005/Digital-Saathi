import { TASKS } from './engine.js';

// Use the physical key here so read, write and removal failures remain distinguishable.
export const KEY = 'digital_saathi_khj227_elderly_smartphone_progress_v1';
const modes = ['guided', 'independent', 'assisted'];

function emptyProgress() {
  return { version: 1, guided: [], independent: [], assisted: [] };
}

function parseRecord(value) {
  const result = emptyProgress();
  let record;
  try {
    record = JSON.parse(value);
  } catch {
    return result;
  }
  if (record?.version !== 1) return result;
  for (const mode of modes) {
    if (Array.isArray(record[mode])) {
      result[mode] = TASKS.filter(id => record[mode].includes(id));
    }
  }
  return result;
}

export function browserStorage() {
  try { return window.localStorage; } catch { return null; }
}

export function loadProgress(storage) {
  try {
    return { progress: parseRecord(storage.getItem(KEY)), available: true };
  } catch {
    return { progress: emptyProgress(), available: false };
  }
}

export function saveCompletion(storage, current, mode, id, replaceAfterReset = false) {
  const loaded = loadProgress(storage);
  const progress = emptyProgress();
  for (const category of modes) {
    progress[category] = TASKS.filter(task => current[category].includes(task)
      || (!replaceAfterReset && loaded.progress[category].includes(task)) || (mode === category && task === id));
  }
  if (loaded.available) {
    try {
      const value = JSON.stringify(progress);
      storage.setItem(KEY, value);
      return { progress, available: storage.getItem(KEY) === value };
    } catch { /* Keep this attempt available in memory. */ }
  }
  return { progress, available: false };
}

export function resetProgress(storage) {
  let available = false;
  try {
    storage.removeItem(KEY);
    available = storage.getItem(KEY) === null;
  } catch { /* The caller warns when saved completions may remain. */ }
  return { progress: emptyProgress(), available };
}
