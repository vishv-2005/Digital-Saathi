/**
 * Privacy-first persistence for Phase 7 Personal Digital Safety Check-up.
 * Default: in-memory only (opt-in persistence).
 * Physical storage key: digital_saathi_khj227_elderly_safety_checkup_v1
 */

import {
  ALLOWED_ANSWER_IDS,
  QUESTIONNAIRE_VERSION,
  SAFETY_CHECKUP_QUESTIONS,
  SAFETY_RECOMMENDATIONS,
} from './safetyCheckupData.js';
import { VALID_DEVICE_TYPES, VALID_FORM_MODES, VALID_REC_STATUSES } from './safetyCheckupReducer.js';

export const SAFETY_CHECKUP_STORAGE_KEY = 'digital_saathi_khj227_elderly_safety_checkup_v1';

const VALID_Q_IDS = new Set(SAFETY_CHECKUP_QUESTIONS.map((q) => q.id));
const VALID_REC_IDS = new Set(SAFETY_RECOMMENDATIONS.map((r) => r.id));
const VALID_ANSWERS = new Set([...ALLOWED_ANSWER_IDS, 'skipped']);

export function emptyCheckupRecord() {
  return {
    schemaVersion: 1,
    questionnaireVersion: QUESTIONNAIRE_VERSION,
    draft: null,
    previousSnapshot: null,
    latestSnapshot: null,
    recommendationProgress: {},
    selectedDeviceType: 'not_sure',
  };
}

function sanitizeAnswers(rawAnswers) {
  const out = {};
  if (!rawAnswers || typeof rawAnswers !== 'object' || Array.isArray(rawAnswers)) return out;
  for (const [qId, ans] of Object.entries(rawAnswers)) {
    if (VALID_Q_IDS.has(qId) && VALID_ANSWERS.has(ans)) {
      out[qId] = ans;
    }
  }
  return out;
}

function sanitizeSnapshot(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  if (!VALID_FORM_MODES.includes(raw.formId)) return null;
  if (raw.questionVersion !== QUESTIONNAIRE_VERSION) return null;
  return {
    formId: raw.formId,
    questionVersion: QUESTIONNAIRE_VERSION,
    answers: sanitizeAnswers(raw.answers),
    completionStatus: raw.completionStatus === 'completed' ? 'completed' : 'completed',
  };
}

export function sanitizeCheckupRecord(raw) {
  const base = emptyCheckupRecord();
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return base;
  if (raw.schemaVersion !== 1 || raw.questionnaireVersion !== QUESTIONNAIRE_VERSION) return base;

  if (raw.draft && typeof raw.draft === 'object' && VALID_FORM_MODES.includes(raw.draft.formId)) {
    base.draft = {
      formId: raw.draft.formId,
      questionIndex: Number.isInteger(raw.draft.questionIndex) && raw.draft.questionIndex >= 0
        ? raw.draft.questionIndex
        : 0,
      answers: sanitizeAnswers(raw.draft.answers),
      isRecheck: Boolean(raw.draft.isRecheck),
    };
  }

  base.previousSnapshot = sanitizeSnapshot(raw.previousSnapshot);
  base.latestSnapshot = sanitizeSnapshot(raw.latestSnapshot);

  if (raw.recommendationProgress && typeof raw.recommendationProgress === 'object') {
    for (const [recId, st] of Object.entries(raw.recommendationProgress)) {
      if (VALID_REC_IDS.has(recId) && VALID_REC_STATUSES.includes(st)) {
        base.recommendationProgress[recId] = st;
      }
    }
  }

  if (VALID_DEVICE_TYPES.includes(raw.selectedDeviceType)) {
    base.selectedDeviceType = raw.selectedDeviceType;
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

export function loadCheckupRecord(storage) {
  if (!storage) {
    return { record: emptyCheckupRecord(), hasSavedData: false, available: false };
  }
  let raw;
  try {
    raw = storage.getItem(SAFETY_CHECKUP_STORAGE_KEY);
  } catch {
    return { record: emptyCheckupRecord(), hasSavedData: false, available: false };
  }
  if (raw === null) {
    return { record: emptyCheckupRecord(), hasSavedData: false, available: true };
  }
  try {
    const parsed = JSON.parse(raw);
    const sanitized = sanitizeCheckupRecord(parsed);
    const hasSavedData = Boolean(sanitized.latestSnapshot || sanitized.draft);
    return { record: sanitized, hasSavedData, available: true };
  } catch {
    return { record: emptyCheckupRecord(), hasSavedData: false, available: true };
  }
}

export function saveCheckupRecord(storage, state) {
  const payload = sanitizeCheckupRecord({
    schemaVersion: 1,
    questionnaireVersion: QUESTIONNAIRE_VERSION,
    draft: state.hasDraft
      ? {
          formId: state.formId,
          questionIndex: state.questionIndex,
          answers: state.answers,
          isRecheck: state.isRecheck,
        }
      : null,
    previousSnapshot: state.previousSnapshot,
    latestSnapshot: state.latestSnapshot,
    recommendationProgress: state.recommendationProgress,
    selectedDeviceType: state.selectedDeviceType,
  });

  if (!storage) {
    return { record: payload, available: false };
  }
  try {
    const serialized = JSON.stringify(payload);
    storage.setItem(SAFETY_CHECKUP_STORAGE_KEY, serialized);
    const readBack = storage.getItem(SAFETY_CHECKUP_STORAGE_KEY);
    return { record: payload, available: readBack === serialized };
  } catch {
    return { record: payload, available: false };
  }
}

export function clearCheckupRecord(storage) {
  const empty = emptyCheckupRecord();
  if (!storage) {
    return { record: empty, available: false, warning: true };
  }

  let removed = false;
  try {
    storage.removeItem(SAFETY_CHECKUP_STORAGE_KEY);
    removed = storage.getItem(SAFETY_CHECKUP_STORAGE_KEY) === null;
  } catch {
    removed = false;
  }

  if (removed) {
    return { record: empty, available: true, warning: false };
  }

  try {
    const serialized = JSON.stringify(empty);
    storage.setItem(SAFETY_CHECKUP_STORAGE_KEY, serialized);
    const readBack = storage.getItem(SAFETY_CHECKUP_STORAGE_KEY);
    if (readBack === serialized) {
      return { record: empty, available: true, warning: false };
    }
  } catch {
    // Both failed
  }

  return { record: empty, available: false, warning: true };
}
