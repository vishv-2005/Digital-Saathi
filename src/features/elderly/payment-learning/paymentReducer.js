/**
 * Pure deterministic payment state machine & integer-paise ledger engine for Phase 5.
 * Zero side effects, zero randomness, zero real payment or credential handling.
 */

import {
  AUTH_EDUCATION_QUESTION,
  FICTIONAL_RECIPIENTS,
  PAYMENT_SCENARIOS,
  PREDEFINED_AMOUNTS_PAISE,
} from './paymentData.js';
import { OPENING_BALANCE_PAISE, computeLedgerBalance } from './paymentUtils.js';

const RECIPIENT_MAP = new Map(FICTIONAL_RECIPIENTS.map((r) => [r.id, r]));
const AMOUNT_SET = new Set(PREDEFINED_AMOUNTS_PAISE);
const SCENARIO_MAP = new Map(PAYMENT_SCENARIOS.map((s) => [s.id, s]));

export const VALID_MODES = ['demonstration', 'guided', 'independent'];

export function getInitialPaymentScreen(scenario, mode) {
  if (!scenario) return 'idle';
  if (mode === 'demonstration') return 'review';
  if (scenario.flowType === 'scan-flow') return 'scan_marker';
  if (scenario.flowType === 'history-flow') return 'history';
  if (scenario.flowType === 'decision-flow') return 'decision';
  if (scenario.flowType === 'fraud-flow') return 'fraud_response';
  if (scenario.startAtReview) return 'review';
  return 'recipient_selection';
}

export function createInitialPaymentState(scenarioId = null, mode = 'guided') {
  const scenario = scenarioId ? SCENARIO_MAP.get(scenarioId) || null : null;
  const safeMode = VALID_MODES.includes(mode) ? mode : 'guided';
  const initialHistory = scenario?.initialHistory
    ? scenario.initialHistory.map((tx) => ({ ...tx }))
    : [];

  if (!scenario) {
    return {
      status: 'idle',
      scenarioId: null,
      mode: safeMode,
      demoStep: 0,
      selectedRecipientId: null,
      selectedAmountPaise: null,
      authEducationPassed: false,
      selectedAuthChoiceId: null,
      selectedDecisionId: null,
      inspectedTxId: null,
      historyFilter: 'all',
      openingBalancePaise: OPENING_BALANCE_PAISE,
      balancePaise: OPENING_BALANCE_PAISE,
      ledger: [],
      transactions: [],
      confirmedTransactionIds: [],
      refundedByTxId: {},
      activeTransactionId: null,
      complete: false,
      feedback: 'ready',
      mismatchReason: null,
      showHistoryOverlay: false,
    };
  }

  const initialScreen = getInitialPaymentScreen(scenario, safeMode);
  const preRecipient =
    safeMode === 'demonstration'
      ? scenario.expectedRecipientId || 'demo-grocery'
      : scenario.preselectedRecipientId || null;
  const preAmount =
    safeMode === 'demonstration'
      ? scenario.expectedAmountPaise || 25000
      : scenario.preselectedAmountPaise || null;

  return {
    status: initialScreen,
    scenarioId: scenario.id,
    mode: safeMode,
    demoStep: 0,
    selectedRecipientId: preRecipient,
    selectedAmountPaise: preAmount,
    authEducationPassed: false,
    selectedAuthChoiceId: null,
    selectedDecisionId: null,
    inspectedTxId: null,
    historyFilter: 'all',
    openingBalancePaise: OPENING_BALANCE_PAISE,
    balancePaise: OPENING_BALANCE_PAISE,
    ledger: [],
    transactions: initialHistory,
    confirmedTransactionIds: [],
    refundedByTxId: {},
    activeTransactionId: `practice-tx-${scenario.id}`,
    complete: false,
    feedback: 'ready',
    mismatchReason: null,
    showHistoryOverlay: false,
  };
}

function getScenario(state) {
  return state.scenarioId ? SCENARIO_MAP.get(state.scenarioId) || null : null;
}

export function paymentReducer(state, action) {
  if (!action || typeof action.type !== 'string') return state;

  switch (action.type) {
    case 'START_SCENARIO': {
      const scenario = SCENARIO_MAP.get(action.scenarioId);
      if (!scenario) return state;
      return createInitialPaymentState(scenario.id, action.mode || state.mode);
    }

    case 'RESTART_SCENARIO': {
      if (!state.scenarioId) return state;
      return createInitialPaymentState(state.scenarioId, state.mode);
    }

    case 'EXIT_SCENARIO': {
      return createInitialPaymentState(null, state.mode);
    }

    case 'ADVANCE_DEMO_STEP': {
      if (state.mode !== 'demonstration' || !state.scenarioId) return state;
      const nextStep = Math.min(4, state.demoStep + 1);
      return {
        ...state,
        demoStep: nextStep,
        complete: nextStep === 4,
        feedback: nextStep === 4 ? 'complete' : 'progress',
      };
    }

    case 'PREV_DEMO_STEP': {
      if (state.mode !== 'demonstration' || !state.scenarioId) return state;
      return {
        ...state,
        demoStep: Math.max(0, state.demoStep - 1),
      };
    }

    case 'SCAN_MARKER': {
      const scenario = getScenario(state);
      if (!scenario || state.status !== 'scan_marker' || state.complete) return state;
      if (!RECIPIENT_MAP.has(action.recipientId)) return state;
      return {
        ...state,
        selectedRecipientId: action.recipientId,
        status: 'amount_selection',
        feedback: 'progress',
        mismatchReason: null,
      };
    }

    case 'SELECT_RECIPIENT': {
      const scenario = getScenario(state);
      if (!scenario || state.complete) return state;
      if (state.status !== 'recipient_selection') return state;
      if (!RECIPIENT_MAP.has(action.recipientId)) {
        return { ...state, feedback: 'retry', mismatchReason: 'invalid-recipient' };
      }
      if (
        scenario.expectedRecipientId &&
        action.recipientId !== scenario.expectedRecipientId
      ) {
        return {
          ...state,
          selectedRecipientId: action.recipientId,
          feedback: 'retry',
          mismatchReason: 'recipient-mismatch',
        };
      }
      return {
        ...state,
        selectedRecipientId: action.recipientId,
        status: 'amount_selection',
        feedback: 'progress',
        mismatchReason: null,
      };
    }

    case 'SELECT_AMOUNT': {
      const scenario = getScenario(state);
      if (!scenario || state.complete) return state;
      if (state.status !== 'amount_selection') return state;
      const amountPaise = action.amountPaise;
      if (!Number.isInteger(amountPaise) || amountPaise <= 0 || !AMOUNT_SET.has(amountPaise)) {
        return { ...state, feedback: 'retry', mismatchReason: 'invalid-amount' };
      }
      if (amountPaise > state.balancePaise) {
        return { ...state, feedback: 'retry', mismatchReason: 'insufficient-balance' };
      }
      if (
        scenario.expectedAmountPaise &&
        amountPaise !== scenario.expectedAmountPaise
      ) {
        return {
          ...state,
          selectedAmountPaise: amountPaise,
          feedback: 'retry',
          mismatchReason: 'amount-mismatch',
        };
      }
      return {
        ...state,
        selectedAmountPaise: amountPaise,
        status: 'review',
        feedback: 'progress',
        mismatchReason: null,
      };
    }

    case 'EDIT_RECIPIENT': {
      if (state.complete || !['review', 'amount_selection'].includes(state.status)) return state;
      return {
        ...state,
        status: 'recipient_selection',
        feedback: 'ready',
        mismatchReason: null,
      };
    }

    case 'EDIT_AMOUNT': {
      if (state.complete || state.status !== 'review') return state;
      return {
        ...state,
        status: 'amount_selection',
        feedback: 'ready',
        mismatchReason: null,
      };
    }

    case 'GO_TO_AUTH': {
      const scenario = getScenario(state);
      if (!scenario || state.complete || state.status !== 'review') return state;
      if (!state.selectedRecipientId || !RECIPIENT_MAP.has(state.selectedRecipientId)) {
        return { ...state, feedback: 'retry', mismatchReason: 'invalid-recipient' };
      }
      if (
        scenario.expectedRecipientId &&
        state.selectedRecipientId !== scenario.expectedRecipientId
      ) {
        return { ...state, feedback: 'retry', mismatchReason: 'recipient-mismatch' };
      }
      if (!Number.isInteger(state.selectedAmountPaise) || state.selectedAmountPaise <= 0) {
        return { ...state, feedback: 'retry', mismatchReason: 'invalid-amount' };
      }
      if (
        scenario.expectedAmountPaise &&
        state.selectedAmountPaise !== scenario.expectedAmountPaise
      ) {
        return { ...state, feedback: 'retry', mismatchReason: 'amount-mismatch' };
      }
      return {
        ...state,
        status: 'authorization_education',
        feedback: 'progress',
        mismatchReason: null,
      };
    }

    case 'ANSWER_AUTH_QUESTION': {
      if (state.complete || state.status !== 'authorization_education') return state;
      const isCorrect = action.choiceId === AUTH_EDUCATION_QUESTION.correctChoiceId;
      if (!isCorrect) {
        return {
          ...state,
          selectedAuthChoiceId: action.choiceId,
          authEducationPassed: false,
          feedback: 'retry',
          mismatchReason: 'auth-wrong',
        };
      }
      return {
        ...state,
        selectedAuthChoiceId: action.choiceId,
        authEducationPassed: true,
        status: 'ready_to_confirm',
        feedback: 'progress',
        mismatchReason: null,
      };
    }

    case 'CONFIRM_PAYMENT': {
      const scenario = getScenario(state);
      if (!scenario) return state;
      // Strict idempotency and state-machine guard:
      if (
        state.status !== 'ready_to_confirm' ||
        !state.authEducationPassed ||
        state.complete ||
        !state.activeTransactionId ||
        state.confirmedTransactionIds.includes(state.activeTransactionId)
      ) {
        return state;
      }
      const amountPaise = state.selectedAmountPaise;
      const recipientId = state.selectedRecipientId;
      if (
        !RECIPIENT_MAP.has(recipientId) ||
        !Number.isInteger(amountPaise) ||
        amountPaise <= 0 ||
        !AMOUNT_SET.has(amountPaise) ||
        amountPaise > state.balancePaise
      ) {
        return { ...state, feedback: 'retry', mismatchReason: 'invalid-amount' };
      }

      const txStatus =
        scenario.outcome === 'pending'
          ? 'pending'
          : scenario.outcome === 'failed'
          ? 'failed'
          : 'successful';

      const newTx = {
        id: state.activeTransactionId,
        recipientId,
        direction: 'outgoing',
        amountPaise,
        status: txStatus,
        reference: `PRAC-${scenario.objectiveId}-${String(state.transactions.length + 1).padStart(3, '0')}`,
      };

      const nextLedger =
        txStatus === 'successful'
          ? [
              ...state.ledger,
              {
                id: `ledger-${state.activeTransactionId}`,
                txId: state.activeTransactionId,
                type: 'debit',
                amountPaise,
              },
            ]
          : state.ledger;

      const nextBalance = computeLedgerBalance(state.openingBalancePaise, nextLedger);

      return {
        ...state,
        status: txStatus,
        ledger: nextLedger,
        balancePaise: nextBalance,
        transactions: [newTx, ...state.transactions],
        confirmedTransactionIds: [...state.confirmedTransactionIds, state.activeTransactionId],
        complete: true,
        feedback: 'complete',
        mismatchReason: null,
      };
    }

    case 'CANCEL_PAYMENT': {
      if (
        state.complete ||
        !['recipient_selection', 'amount_selection', 'review', 'authorization_education', 'ready_to_confirm'].includes(
          state.status
        )
      ) {
        return state;
      }
      return {
        ...state,
        status: 'cancelled',
        feedback: 'cancelled',
        mismatchReason: null,
      };
    }

    case 'SELECT_DECISION': {
      const scenario = getScenario(state);
      if (!scenario || state.complete) return state;
      if (!['decision', 'fraud_response'].includes(state.status)) return state;
      const isCorrect = action.choiceId === scenario.safeDecisionId;
      return {
        ...state,
        selectedDecisionId: action.choiceId,
        complete: isCorrect,
        feedback: isCorrect ? 'complete' : 'retry',
        mismatchReason: isCorrect ? null : 'unsafe-decision',
      };
    }

    case 'INSPECT_TRANSACTION': {
      const scenario = getScenario(state);
      if (!scenario || state.status !== 'history') return state;
      const tx = state.transactions.find((t) => t.id === action.txId);
      if (!tx) return state;
      const matchesTarget = scenario.targetTxId ? tx.id === scenario.targetTxId : true;
      return {
        ...state,
        inspectedTxId: tx.id,
        complete: state.complete || matchesTarget,
        feedback: matchesTarget ? 'complete' : 'retry',
        mismatchReason: matchesTarget ? null : 'wrong-transaction',
      };
    }

    case 'ISSUE_SIMULATED_REFUND': {
      const tx = state.transactions.find((t) => t.id === action.txId);
      if (!tx || tx.direction !== 'outgoing' || tx.status !== 'successful') return state;
      const amountPaise = action.amountPaise;
      if (!Number.isInteger(amountPaise) || amountPaise <= 0) return state;
      const alreadyRefunded = state.refundedByTxId[tx.id] || 0;
      if (alreadyRefunded + amountPaise > tx.amountPaise) return state;

      const nextLedger = [
        ...state.ledger,
        {
          id: `refund-${tx.id}-${state.ledger.length + 1}`,
          txId: tx.id,
          type: 'refund',
          amountPaise,
        },
      ];
      return {
        ...state,
        ledger: nextLedger,
        balancePaise: computeLedgerBalance(state.openingBalancePaise, nextLedger),
        refundedByTxId: {
          ...state.refundedByTxId,
          [tx.id]: alreadyRefunded + amountPaise,
        },
      };
    }

    case 'OPEN_HISTORY': {
      if (!state.scenarioId) return state;
      return { ...state, showHistoryOverlay: true };
    }

    case 'CLOSE_HISTORY': {
      return { ...state, showHistoryOverlay: false };
    }

    case 'SET_HISTORY_FILTER': {
      const validFilters = new Set(['all', 'sent', 'received', 'pending', 'failed']);
      if (!validFilters.has(action.filter)) return state;
      return { ...state, historyFilter: action.filter };
    }

    case 'BACK': {
      if (state.showHistoryOverlay) {
        return { ...state, showHistoryOverlay: false };
      }
      if (state.status === 'ready_to_confirm') {
        return { ...state, status: 'authorization_education', feedback: 'ready' };
      }
      if (state.status === 'authorization_education') {
        return { ...state, status: 'review', feedback: 'ready' };
      }
      if (state.status === 'review') {
        return { ...state, status: 'amount_selection', feedback: 'ready' };
      }
      if (state.status === 'amount_selection') {
        const scenario = getScenario(state);
        return {
          ...state,
          status: scenario?.flowType === 'scan-flow' ? 'scan_marker' : 'recipient_selection',
          feedback: 'ready',
        };
      }
      return state;
    }

    case 'HOME': {
      if (state.showHistoryOverlay) {
        return { ...state, showHistoryOverlay: false };
      }
      return createInitialPaymentState(null, state.mode);
    }

    default:
      return state;
  }
}
