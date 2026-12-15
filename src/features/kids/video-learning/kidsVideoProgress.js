/**
 * Isolated video-learning progress for Kids.
 * Storage key: kids_video_learning_v1 (separate from kids_progress and elderly keys).
 */
import { createVideoProgressStore } from '../../../utils/videoProgressStore.js';

export const KIDS_VIDEO_STORAGE_KEY = 'kids_video_learning_v1';
export const KIDS_VIDEO_SCHEMA_VERSION = 1;

const store = createVideoProgressStore(KIDS_VIDEO_STORAGE_KEY, KIDS_VIDEO_SCHEMA_VERSION);

export const createDefaultKidsVideoProgress = store.createDefaultVideoProgress;
export const getKidsVideoStorage = store.getBrowserVideoStorage;
export const loadKidsVideoProgress = store.loadVideoProgress;
export const saveKidsVideoProgress = store.saveVideoProgress;
export const resetKidsVideoProgress = store.resetVideoProgress;
