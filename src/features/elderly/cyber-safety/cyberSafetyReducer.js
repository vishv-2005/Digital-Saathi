/**
 * Pure deterministic state machine for Phase 6 Cyber Safety & Fake or Real?.
 * Zero side effects, zero randomness, zero real calls/messages/forwarding.
 */

import { CYBER_SAFETY_SCENARIOS } from './cyberSafetyData.js';
import { FACT_CHECK_CLAIMS } from './factCheckData.js';

const SCENARIO_MAP = new Map(CYBER_SAFETY_SCENARIOS.map((s) => [s.id, s]));
const CLAIM_MAP = new Map(FACT_CHECK_CLAIMS.map((c) => [c.id, c]));

export const VALID_MODES = ['demonstration', 'guided', 'independent'];

export function createInitialCyberSafetyState(mode = 'guided') {
  const safeMode = VALID_MODES.includes(mode) ? mode : 'guided';
  return {
    kind: 'idle', // 'idle' | 'scenario' | 'claim'
    mode: safeMode,
    activeId: null,
    currentNodeId: null,
    nodeHistory: [],
    paused: false,
    demoStep: 0,
    // Fact-check specific state
    inspectedEvidenceIds: [],
    selectedClassification: null,
    selectedSharingAction: null,
    factCheckStep: 'inspect', // 'inspect' | 'classify' | 'share' | 'complete'
    feedbackKey: null, // null | 'wrong-classification' | 'unsafe-sharing'
    complete: false,
  };
}

export function getRequiredEvidenceCount(claim) {
  if (!claim || !Array.isArray(claim.evidence)) return 0;
  return claim.evidence.length;
}

export function cyberSafetyReducer(state, action) {
  if (!action || typeof action.type !== 'string') return state;

  switch (action.type) {
    case 'SET_MODE': {
      if (!VALID_MODES.includes(action.mode)) return state;
      return { ...state, mode: action.mode };
    }

    case 'START_SCENARIO': {
      const scenario = SCENARIO_MAP.get(action.scenarioId);
      if (!scenario) return state;
      const mode = VALID_MODES.includes(action.mode) ? action.mode : state.mode;
      return {
        ...createInitialCyberSafetyState(mode),
        kind: 'scenario',
        activeId: scenario.id,
        currentNodeId: scenario.startNodeId,
      };
    }

    case 'SELECT_CHOICE': {
      if (state.kind !== 'scenario' || state.paused || state.complete) return state;
      const scenario = SCENARIO_MAP.get(state.activeId);
      if (!scenario) return state;
      const node = scenario.nodes[state.currentNodeId];
      if (!node || !Array.isArray(node.choices)) return state;
      const choice = node.choices.find((c) => c.id === action.choiceId);
      if (!choice || !scenario.nodes[choice.nextNodeId]) return state;

      const nextNode = scenario.nodes[choice.nextNodeId];
      const isComplete = nextNode.type === 'complete';

      return {
        ...state,
        currentNodeId: nextNode.id,
        nodeHistory: [...state.nodeHistory, state.currentNodeId],
        complete: isComplete,
      };
    }

    case 'ADVANCE_DEMO': {
      if (state.kind === 'idle' || state.mode !== 'demonstration' || state.complete) return state;
      const nextStep = Math.min(2, state.demoStep + 1);
      return {
        ...state,
        demoStep: nextStep,
        complete: nextStep === 2,
      };
    }

    case 'PREV_DEMO': {
      if (state.kind === 'idle' || state.mode !== 'demonstration') return state;
      return {
        ...state,
        demoStep: Math.max(0, state.demoStep - 1),
      };
    }

    case 'PAUSE_SCENARIO': {
      if (state.kind === 'idle') return state;
      return { ...state, paused: true };
    }

    case 'RESUME_SCENARIO': {
      if (state.kind === 'idle') return state;
      return { ...state, paused: false };
    }

    case 'BACK': {
      if (state.kind !== 'scenario' || state.nodeHistory.length === 0 || state.complete) {
        return state;
      }
      const prevNodeId = state.nodeHistory[state.nodeHistory.length - 1];
      return {
        ...state,
        currentNodeId: prevNodeId,
        nodeHistory: state.nodeHistory.slice(0, -1),
      };
    }

    case 'RESTART_ACTIVE': {
      if (state.kind === 'scenario' && state.activeId) {
        return cyberSafetyReducer(state, {
          type: 'START_SCENARIO',
          scenarioId: state.activeId,
          mode: state.mode,
        });
      }
      if (state.kind === 'claim' && state.activeId) {
        return cyberSafetyReducer(state, {
          type: 'START_CLAIM',
          claimId: state.activeId,
          mode: state.mode,
        });
      }
      return state;
    }

    case 'EXIT_ACTIVE':
    case 'HOME': {
      return createInitialCyberSafetyState(state.mode);
    }

    // Fact-check ("Fake or Real?") transitions
    case 'START_CLAIM': {
      const claim = CLAIM_MAP.get(action.claimId);
      if (!claim) return state;
      const mode = VALID_MODES.includes(action.mode) ? action.mode : state.mode;
      return {
        ...createInitialCyberSafetyState(mode),
        kind: 'claim',
        activeId: claim.id,
        factCheckStep: 'inspect',
      };
    }

    case 'INSPECT_EVIDENCE': {
      if (state.kind !== 'claim' || state.paused || state.complete) return state;
      const claim = CLAIM_MAP.get(state.activeId);
      if (!claim) return state;
      const validEv = claim.evidence.some((e) => e.id === action.evidenceId);
      if (!validEv) return state;
      const nextInspected = state.inspectedEvidenceIds.includes(action.evidenceId)
        ? state.inspectedEvidenceIds
        : [...state.inspectedEvidenceIds, action.evidenceId];
      const allInspected = nextInspected.length >= getRequiredEvidenceCount(claim);
      return {
        ...state,
        inspectedEvidenceIds: nextInspected,
        factCheckStep: allInspected && state.factCheckStep === 'inspect' ? 'classify' : state.factCheckStep,
      };
    }

    case 'SELECT_CLASSIFICATION': {
      if (state.kind !== 'claim' || state.paused || state.complete) return state;
      const claim = CLAIM_MAP.get(state.activeId);
      if (!claim) return state;
      // Enforce evidence-first invariant
      if (state.inspectedEvidenceIds.length < getRequiredEvidenceCount(claim)) {
        return state;
      }
      const isCorrect = action.classification === claim.classification;
      return {
        ...state,
        selectedClassification: action.classification,
        factCheckStep: isCorrect ? 'share' : 'classify',
        feedbackKey: isCorrect ? null : 'wrong-classification',
      };
    }

    case 'SELECT_SHARING_ACTION': {
      if (state.kind !== 'claim' || state.paused || state.complete) return state;
      const claim = CLAIM_MAP.get(state.activeId);
      if (!claim || state.factCheckStep !== 'share') return state;
      const isSafe =
        action.sharingAction === claim.recommendedSharingAction ||
        (claim.classification !== 'supported' &&
          (action.sharingAction === 'do-not-share-unverified' ||
            action.sharingAction === 'do-not-share-false' ||
            action.sharingAction === 'verify-further'));

      return {
        ...state,
        selectedSharingAction: action.sharingAction,
        factCheckStep: isSafe ? 'complete' : 'share',
        feedbackKey: isSafe ? null : 'unsafe-sharing',
        complete: isSafe,
      };
    }

    default:
      return state;
  }
}
