/**
 * Isolated storage & progress state for the elderly Video Learning feature.
 * Storage key: elderly_video_learning_v1 (never touches Kids or Women keys).
 */
import { createVideoProgressStore } from '../../../utils/videoProgressStore.js';

export const VIDEO_LEARNING_STORAGE_KEY = 'elderly_video_learning_v1';
export const VIDEO_LEARNING_SCHEMA_VERSION = 1;

const store = createVideoProgressStore(VIDEO_LEARNING_STORAGE_KEY, VIDEO_LEARNING_SCHEMA_VERSION);

export const createDefaultVideoProgress = store.createDefaultVideoProgress;
export const getBrowserVideoStorage = store.getBrowserVideoStorage;
export const sanitizePositionEntry = store.sanitizePositionEntry;
export const sanitizeVideoProgress = store.sanitizeVideoProgress;
export const loadVideoProgress = store.loadVideoProgress;
export const saveVideoProgress = store.saveVideoProgress;
export const resetVideoProgress = store.resetVideoProgress;
