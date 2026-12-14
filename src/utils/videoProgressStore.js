/**
 * Generic, isolated video-learning progress store.
 * Each feature gets its own storage key; this module never calls localStorage.clear().
 */

export function createVideoProgressStore(storageKey, schemaVersion = 1) {
  const createDefaultVideoProgress = () => ({
    schemaVersion,
    reviewedLessonIds: [],
    reviewedTranscriptIds: [],
    playbackPositions: {},
  });

  const getBrowserVideoStorage = () => {
    try {
      if (typeof window === 'undefined' || !window.localStorage) return null;
      return window.localStorage;
    } catch {
      return null;
    }
  };

  const sanitizePositionEntry = (entry, maxDurationSeconds) => {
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
  };

  const sanitizeVideoProgress = (raw, validLessonIds, durationLookup) => {
    const fallback = createDefaultVideoProgress();
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
      return fallback;
    }
    if (raw.schemaVersion !== schemaVersion) {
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
      schemaVersion,
      reviewedLessonIds: dedupe(raw.reviewedLessonIds),
      reviewedTranscriptIds: dedupe(raw.reviewedTranscriptIds),
      playbackPositions: positions,
    };
  };

  const loadVideoProgress = (storage, validLessonIds, durationLookup) => {
    if (!storage) {
      return { progress: createDefaultVideoProgress(), available: false, warning: 'storage_unavailable' };
    }
    try {
      const rawText = storage.getItem(storageKey);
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
  };

  const saveVideoProgress = (storage, nextProgress, validLessonIds, durationLookup) => {
    const clean = sanitizeVideoProgress(nextProgress, validLessonIds, durationLookup);
    if (!storage) {
      return { progress: clean, available: false, warning: 'storage_unavailable' };
    }
    try {
      storage.setItem(storageKey, JSON.stringify(clean));
      return { progress: clean, available: true, warning: null };
    } catch {
      return { progress: clean, available: false, warning: 'storage_write_failed' };
    }
  };

  const resetVideoProgress = (storage) => {
    const fresh = createDefaultVideoProgress();
    if (!storage) {
      return { progress: fresh, available: false, warning: 'storage_unavailable' };
    }
    try {
      storage.removeItem(storageKey);
      return { progress: fresh, available: true, warning: null };
    } catch {
      try {
        storage.setItem(storageKey, JSON.stringify(fresh));
        return { progress: fresh, available: true, warning: null };
      } catch {
        return { progress: fresh, available: false, warning: 'storage_reset_failed' };
      }
    }
  };

  return {
    storageKey,
    schemaVersion,
    createDefaultVideoProgress,
    getBrowserVideoStorage,
    sanitizePositionEntry,
    sanitizeVideoProgress,
    loadVideoProgress,
    saveVideoProgress,
    resetVideoProgress,
  };
}
