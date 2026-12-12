/**
 * Isolated storage & progress state for Phase 9 Video Learning.
 * Storage key: elderly_video_learning_v1
 * Never calls localStorage.clear() and preserves all Phase 3-8, Kids, and Women keys.
 */

export const VIDEO_LEARNING_STORAGE_KEY = 'elderly_video_learning_v1';
export const VIDEO_LEARNING_SCHEMA_VERSION = 1;

export function createDefaultVideoProgress() {
  return {
    schemaVersion: VIDEO_LEARNING_SCHEMA_VERSION,
    reviewedLessonIds: [],
    reviewedTranscriptIds: [],
    playbackPositions: {},
  };
}

export function getBrowserVideoStorage() {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    return window.localStorage;
  } catch {
    return null;
  }
}

export function sanitizePositionEntry(entry, maxDurationSeconds) {
  if (!entry || typeof entry !== 'object' || Array.isArray(entry)) return null;
  const { positionSeconds, contentVersion } = entry;
  if (typeof positionSeconds !== 'number' || !Number.isFinite(positionSeconds) || positionSeconds < 0) {
    return null;
  }
  const cv = typeof contentVersion === 'number' && Number.isInteger(contentVersion) && contentVersion >= 1
    ? contentVersion
    : 1;
  let clamped = positionSeconds;
  if (typeof maxDurationSeconds === 'number' && Number.isFinite(maxDurationSeconds) && maxDurationSeconds > 0) {
    clamped = Math.min(positionSeconds, maxDurationSeconds);
  }
  return {
    positionSeconds: Math.round(clamped * 100) / 100,
    contentVersion: cv,
  };
}

export function sanitizeVideoProgress(raw, validLessonIds, durationLookup) {
  const fallback = createDefaultVideoProgress();
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return fallback;
  }
  if (raw.schemaVersion !== VIDEO_LEARNING_SCHEMA_VERSION) {
    return fallback;
  }
  const validSet = validLessonIds instanceof Set ? validLessonIds : new Set(validLessonIds || []);

  const dedupe = (arr) => {
    if (!Array.isArray(arr)) return [];
    const seen = new Set();
    const out = [];
    for (const id of arr) {
      if (typeof id === 'string' && validSet.has(id) && !seen.has(id)) {
        seen.add(id);
        out.push(id);
      }
    }
    return out;
  };

  const positions = {};
  if (raw.playbackPositions && typeof raw.playbackPositions === 'object' && !Array.isArray(raw.playbackPositions)) {
    for (const [key, val] of Object.entries(raw.playbackPositions)) {
      const [lessonId, lang] = key.split(':');
      if (!validSet.has(lessonId) || !['en', 'hi', 'gu'].includes(lang)) continue;
      const maxDur = typeof durationLookup === 'function' ? durationLookup(lessonId, lang) : undefined;
      const clean = sanitizePositionEntry(val, maxDur);
      if (clean) {
        positions[key] = clean;
      }
    }
  }

  return {
    schemaVersion: VIDEO_LEARNING_SCHEMA_VERSION,
    reviewedLessonIds: dedupe(raw.reviewedLessonIds),
    reviewedTranscriptIds: dedupe(raw.reviewedTranscriptIds),
    playbackPositions: positions,
  };
}

export function loadVideoProgress(storage, validLessonIds, durationLookup) {
  if (!storage) {
    return { progress: createDefaultVideoProgress(), available: false, warning: 'storage_unavailable' };
  }
  try {
    const rawText = storage.getItem(VIDEO_LEARNING_STORAGE_KEY);
    if (!rawText) {
      return { progress: createDefaultVideoProgress(), available: true, warning: null };
    }
    const parsed = JSON.parse(rawText);
    return {
      progress: sanitizeVideoProgress(parsed, validLessonIds, durationLookup),
      available: true,
      warning: null,
    };
  } catch {
    return { progress: createDefaultVideoProgress(), available: false, warning: 'storage_read_failed' };
  }
}

export function saveVideoProgress(storage, nextProgress, validLessonIds, durationLookup) {
  const clean = sanitizeVideoProgress(nextProgress, validLessonIds, durationLookup);
  if (!storage) {
    return { progress: clean, available: false, warning: 'storage_unavailable' };
  }
  try {
    storage.setItem(VIDEO_LEARNING_STORAGE_KEY, JSON.stringify(clean));
    return { progress: clean, available: true, warning: null };
  } catch {
    return { progress: clean, available: false, warning: 'storage_write_failed' };
  }
}

export function resetVideoProgress(storage) {
  const fresh = createDefaultVideoProgress();
  if (!storage) {
    return { progress: fresh, available: false, warning: 'storage_unavailable' };
  }
  try {
    storage.removeItem(VIDEO_LEARNING_STORAGE_KEY);
    return { progress: fresh, available: true, warning: null };
  } catch {
    try {
      storage.setItem(VIDEO_LEARNING_STORAGE_KEY, JSON.stringify(fresh));
      return { progress: fresh, available: true, warning: null };
    } catch {
      return { progress: fresh, available: false, warning: 'storage_reset_failed' };
    }
  }
}
