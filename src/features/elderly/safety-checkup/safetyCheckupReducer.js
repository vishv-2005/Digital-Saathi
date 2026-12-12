/**
 * Pure deterministic state machine for Phase 7 Personal Digital Safety Check-up.
 * Supports Quick (8 anchors) and Detailed (24) modes, pause/resume, review,
 * idempotent submission, guided improvement status, and reassessment snapshots.
 */

import {
  QUESTIONNAIRE_VERSION,
  SAFETY_CHECKUP_QUESTIONS,
  SAFETY_RECOMMENDATIONS,
  getQuestionsForMode,
} from './safetyCheckupData.js';

const QUESTION_MAP = new Map(SAFETY_CHECKUP_QUESTIONS.map((q) => [q.id, q]));
const REC_SET = new Set(SAFETY_RECOMMENDATIONS.map((r) => r.id));

export const VALID_FORM_MODES = ['quick', 'detailed'];
export const VALID_DEVICE_TYPES = ['android', 'iphone', 'not_sure'];
export const VALID_REC_STATUSES = [
  'not_started',
  'instructions_reviewed',
  'practised_in_simulator',
  'user_reports_completed',
  'needs_help',
];

export function createInitialCheckupState(persisted = null) {
  const draft = persisted?.draft || null;
  const previousSnapshot = persisted?.previousSnapshot || null;
  const latestSnapshot = persisted?.latestSnapshot || null;
  const recommendationProgress = persisted?.recommendationProgress || {};
  const selectedDeviceType = VALID_DEVICE_TYPES.includes(persisted?.selectedDeviceType)
    ? persisted.selectedDeviceType
    : 'not_sure';

  return {
    status: 'introduction', // 'introduction' | 'in_progress' | 'paused' | 'review' | 'submitted'
    formId: draft?.formId || 'quick',
    questionIndex: draft?.questionIndex || 0,
    answers: draft?.answers ? { ...draft.answers } : {},
    isRecheck: Boolean(draft?.isRecheck),
    hasDraft: Boolean(draft),
    previousSnapshot,
    latestSnapshot,
    recommendationProgress: { ...recommendationProgress },
    selectedDeviceType,
    selectedRecId: null,
    activeSimGuideId: null,
    simPracticeState: {
      screenLockMethod: null,
      calcContactsAllowed: true,
      twoStepEnabled: false,
      officialUpdateChecked: false,
      passwordChoiceId: null,
    },
  };
}

export function safetyCheckupReducer(state, action) {
  if (!action || typeof action.type !== 'string') return state;

  switch (action.type) {
    case 'START_CHECKUP': {
      const formId = VALID_FORM_MODES.includes(action.formId) ? action.formId : state.formId;
      const reuseAnswers =
        action.reuseMatchingAnswers && state.latestSnapshot?.answers
          ? { ...state.latestSnapshot.answers }
          : {};
      return {
        ...state,
        status: 'in_progress',
        formId,
        questionIndex: 0,
        answers: reuseAnswers,
        isRecheck: false,
        hasDraft: true,
        selectedRecId: null,
        activeSimGuideId: null,
      };
    }

    case 'CONTINUE_DRAFT': {
      if (!state.hasDraft) return state;
      return {
        ...state,
        status: 'in_progress',
      };
    }

    case 'VIEW_REPORT': {
      if (!state.latestSnapshot) return state;
      return {
        ...state,
        status: 'submitted',
        selectedRecId: null,
        activeSimGuideId: null,
      };
    }

    case 'SELECT_ANSWER': {
      if (state.status !== 'in_progress') return state;
      const q = QUESTION_MAP.get(action.questionId);
      if (!q || !q.allowedAnswerIds.includes(action.answerId)) return state;
      return {
        ...state,
        answers: { ...state.answers, [q.id]: action.answerId },
        hasDraft: true,
      };
    }

    case 'SKIP_QUESTION': {
      if (state.status !== 'in_progress') return state;
      const questions = getQuestionsForMode(state.formId);
      const q = questions[state.questionIndex];
      if (!q) return state;
      const nextAnswers = { ...state.answers, [q.id]: 'skipped' };
      const isLast = state.questionIndex >= questions.length - 1;
      return {
        ...state,
        answers: nextAnswers,
        hasDraft: true,
        status: isLast ? 'review' : 'in_progress',
        questionIndex: isLast ? state.questionIndex : state.questionIndex + 1,
      };
    }

    case 'NEXT_QUESTION': {
      if (state.status !== 'in_progress') return state;
      const questions = getQuestionsForMode(state.formId);
      if (state.questionIndex >= questions.length - 1) {
        return { ...state, status: 'review' };
      }
      return { ...state, questionIndex: state.questionIndex + 1 };
    }

    case 'PREVIOUS_QUESTION': {
      if (state.status === 'review') {
        const questions = getQuestionsForMode(state.formId);
        return { ...state, status: 'in_progress', questionIndex: Math.max(0, questions.length - 1) };
      }
      if (state.status !== 'in_progress') return state;
      return { ...state, questionIndex: Math.max(0, state.questionIndex - 1) };
    }

    case 'GO_TO_QUESTION': {
      const questions = getQuestionsForMode(state.formId);
      if (!Number.isInteger(action.index) || action.index < 0 || action.index >= questions.length) {
        return state;
      }
      return { ...state, status: 'in_progress', questionIndex: action.index };
    }

    case 'REVIEW_ANSWERS': {
      if (state.status !== 'in_progress') return state;
      return { ...state, status: 'review' };
    }

    case 'PAUSE_CHECKUP': {
      if (state.status !== 'in_progress' && state.status !== 'review') return state;
      return { ...state, status: 'paused' };
    }

    case 'RESUME_CHECKUP': {
      if (state.status !== 'paused') return state;
      return { ...state, status: 'in_progress' };
    }

    case 'SUBMIT_CHECKUP': {
      // Idempotent guard: only submit from 'in_progress' or 'review'
      if (state.status !== 'in_progress' && state.status !== 'review') return state;
      const questions = getQuestionsForMode(state.formId);
      const finalAnswers = {};
      for (const q of questions) {
        const ans = state.answers[q.id];
        if (ans === 'skipped' || q.allowedAnswerIds.includes(ans)) {
          finalAnswers[q.id] = ans;
        } else {
          finalAnswers[q.id] = 'skipped';
        }
      }

      const newSnapshot = {
        formId: state.formId,
        questionVersion: QUESTIONNAIRE_VERSION,
        answers: finalAnswers,
        completionStatus: 'completed',
      };

      return {
        ...state,
        status: 'submitted',
        answers: finalAnswers,
        hasDraft: false,
        previousSnapshot: state.latestSnapshot ? { ...state.latestSnapshot } : state.previousSnapshot,
        latestSnapshot: newSnapshot,
        isRecheck: false,
      };
    }

    case 'START_RECHECK': {
      if (!state.latestSnapshot) return state;
      const formId = VALID_FORM_MODES.includes(action.formId) ? action.formId : state.latestSnapshot.formId;
      return {
        ...state,
        status: 'in_progress',
        formId,
        questionIndex: 0,
        answers: {},
        isRecheck: true,
        hasDraft: true,
        selectedRecId: null,
        activeSimGuideId: null,
      };
    }

    case 'SELECT_RECOMMENDATION': {
      if (action.recId !== null && !REC_SET.has(action.recId)) return state;
      return {
        ...state,
        selectedRecId: action.recId,
        activeSimGuideId: null,
      };
    }

    case 'SET_DEVICE_TYPE': {
      if (!VALID_DEVICE_TYPES.includes(action.deviceType)) return state;
      return { ...state, selectedDeviceType: action.deviceType };
    }

    case 'SET_REC_STATUS': {
      if (!REC_SET.has(action.recId) || !VALID_REC_STATUSES.includes(action.recStatus)) {
        return state;
      }
      // Educational invariant: updating recommendation status NEVER mutates answers or snapshots
      return {
        ...state,
        recommendationProgress: {
          ...state.recommendationProgress,
          [action.recId]: action.recStatus,
        },
      };
    }

    case 'OPEN_SIM_GUIDE': {
      const validGuides = new Set([
        'screen-lock',
        'app-permissions',
        'two-step',
        'software-update',
        'password-concepts',
      ]);
      if (!validGuides.has(action.guideId)) return state;
      return { ...state, activeSimGuideId: action.guideId };
    }

    case 'CLOSE_SIM_GUIDE': {
      return { ...state, activeSimGuideId: null };
    }

    case 'UPDATE_SIM_PRACTICE': {
      return {
        ...state,
        simPracticeState: {
          ...state.simPracticeState,
          ...(action.patch || {}),
        },
      };
    }

    case 'RESET_CHECKUP':
    case 'START_PRIVATE_SESSION': {
      return createInitialCheckupState(null);
    }

    case 'EXIT_TO_INTRO': {
      return {
        ...state,
        status: 'introduction',
        selectedRecId: null,
        activeSimGuideId: null,
      };
    }

    default:
      return state;
  }
}
