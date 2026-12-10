import test from 'node:test';
import assert from 'node:assert/strict';
import { createInitialPaymentState, paymentReducer } from '../paymentReducer.js';
import { computeLedgerBalance, formatPaise, OPENING_BALANCE_PAISE } from '../paymentUtils.js';
import { PAYMENT_SCENARIOS } from '../paymentData.js';

function assertLedgerInvariant(state) {
  assert.equal(
    state.balancePaise,
    computeLedgerBalance(state.openingBalancePaise, state.ledger),
    'Balance must always match computed ledger'
  );
  assert.ok(state.balancePaise >= 0, 'Practice balance must never become negative');
}

function runActions(initial, actions) {
  let state = initial;
  for (const action of actions) {
    state = paymentReducer(state, action);
    assertLedgerInvariant(state);
  }
  return state;
}

test('Stage 5.2: formatPaise formats integer paise cleanly', () => {
  assert.equal(formatPaise(500000, 'en'), '₹5,000');
  assert.equal(formatPaise(25000, 'en'), '₹250');
  assert.equal(formatPaise(25050, 'en'), '₹250.50');
  assert.equal(formatPaise(0, 'en'), '₹0');
});

test('Stage 5.2: safe payment flow debits exactly once and is idempotent on repeated CONFIRM_PAYMENT', () => {
  const initial = createInitialPaymentState('p0-04-safe-merchant', 'guided');
  const final = runActions(initial, [
    { type: 'SELECT_RECIPIENT', recipientId: 'demo-grocery' },
    { type: 'SELECT_AMOUNT', amountPaise: 25000 },
    { type: 'GO_TO_AUTH' },
    { type: 'ANSWER_AUTH_QUESTION', choiceId: 'trusted-app-only' },
    { type: 'CONFIRM_PAYMENT' },
    { type: 'CONFIRM_PAYMENT' },
    { type: 'CONFIRM_PAYMENT' },
  ]);

  assert.equal(final.status, 'successful');
  assert.equal(final.complete, true);
  assert.equal(final.balancePaise, OPENING_BALANCE_PAISE - 25000);
  assert.equal(final.ledger.length, 1);
  assert.equal(final.transactions.length, 1);
});

test('Stage 5.2: wrong recipient and wrong amount are rejected without mutating balance', () => {
  const initial = createInitialPaymentState('p0-04-safe-merchant', 'guided');
  const afterWrong = runActions(initial, [
    { type: 'SELECT_RECIPIENT', recipientId: 'demo-pharmacy' },
    { type: 'GO_TO_AUTH' }, // invalid transition from recipient_selection
  ]);
  assert.equal(afterWrong.status, 'recipient_selection');
  assert.equal(afterWrong.mismatchReason, 'recipient-mismatch');
  assert.equal(afterWrong.balancePaise, OPENING_BALANCE_PAISE);

  const afterWrongAmount = runActions(afterWrong, [
    { type: 'SELECT_RECIPIENT', recipientId: 'demo-grocery' },
    { type: 'SELECT_AMOUNT', amountPaise: 250000 },
    { type: 'SELECT_AMOUNT', amountPaise: -500 },
  ]);
  assert.equal(afterWrongAmount.status, 'amount_selection');
  assert.equal(afterWrongAmount.balancePaise, OPENING_BALANCE_PAISE);
});

test('Stage 5.2: review, auth education, history overlay, and cancellation never debit balance', () => {
  const initial = createInitialPaymentState('p0-04-safe-merchant', 'guided');
  const cancelled = runActions(initial, [
    { type: 'SELECT_RECIPIENT', recipientId: 'demo-grocery' },
    { type: 'SELECT_AMOUNT', amountPaise: 25000 },
    { type: 'OPEN_HISTORY' },
    { type: 'SET_HISTORY_FILTER', filter: 'sent' },
    { type: 'CLOSE_HISTORY' },
    { type: 'GO_TO_AUTH' },
    { type: 'CANCEL_PAYMENT' },
    { type: 'CONFIRM_PAYMENT' }, // must be rejected after cancel
  ]);

  assert.equal(cancelled.status, 'cancelled');
  assert.equal(cancelled.complete, false);
  assert.equal(cancelled.balancePaise, OPENING_BALANCE_PAISE);
  assert.equal(cancelled.transactions.length, 0);
});

test('Stage 5.2: pending and failed outcomes do not debit balance', () => {
  const pendingFinal = runActions(createInitialPaymentState('p0-14-pending-payment', 'guided'), [
    { type: 'SELECT_RECIPIENT', recipientId: 'demo-utility' },
    { type: 'SELECT_AMOUNT', amountPaise: 50000 },
    { type: 'GO_TO_AUTH' },
    { type: 'ANSWER_AUTH_QUESTION', choiceId: 'trusted-app-only' },
    { type: 'CONFIRM_PAYMENT' },
    { type: 'CONFIRM_PAYMENT' },
  ]);
  assert.equal(pendingFinal.status, 'pending');
  assert.equal(pendingFinal.balancePaise, OPENING_BALANCE_PAISE);
  assert.equal(pendingFinal.transactions.length, 1);

  const failedFinal = runActions(createInitialPaymentState('p0-15-failed-payment', 'guided'), [
    { type: 'SELECT_RECIPIENT', recipientId: 'demo-grocery' },
    { type: 'SELECT_AMOUNT', amountPaise: 15000 },
    { type: 'GO_TO_AUTH' },
    { type: 'ANSWER_AUTH_QUESTION', choiceId: 'trusted-app-only' },
    { type: 'CONFIRM_PAYMENT' },
  ]);
  assert.equal(failedFinal.status, 'failed');
  assert.equal(failedFinal.balancePaise, OPENING_BALANCE_PAISE);
  assert.equal(failedFinal.transactions.length, 1);
});

test('Stage 5.2: simulated refund cannot exceed original payment amount', () => {
  const paid = runActions(createInitialPaymentState('p0-04-safe-merchant', 'guided'), [
    { type: 'SELECT_RECIPIENT', recipientId: 'demo-grocery' },
    { type: 'SELECT_AMOUNT', amountPaise: 25000 },
    { type: 'GO_TO_AUTH' },
    { type: 'ANSWER_AUTH_QUESTION', choiceId: 'trusted-app-only' },
    { type: 'CONFIRM_PAYMENT' },
  ]);
  const txId = paid.transactions[0].id;
  const refunded = runActions(paid, [
    { type: 'ISSUE_SIMULATED_REFUND', txId, amountPaise: 15000 },
    { type: 'ISSUE_SIMULATED_REFUND', txId, amountPaise: 15000 }, // exceeds 25000 -> rejected
    { type: 'ISSUE_SIMULATED_REFUND', txId, amountPaise: 10000 }, // exact remaining 10000 -> accepted
  ]);
  assert.equal(refunded.balancePaise, OPENING_BALANCE_PAISE);
  assert.equal(refunded.refundedByTxId[txId], 25000);
});

test('Stage 5.2: all 18 mandatory scenarios are reachable and completable from initial state', () => {
  for (const s of PAYMENT_SCENARIOS) {
    let state = createInitialPaymentState(s.id, 'guided');
    if (s.flowType === 'scan-flow') {
      state = runActions(state, [
        { type: 'SCAN_MARKER', recipientId: s.expectedRecipientId },
        { type: 'SELECT_AMOUNT', amountPaise: s.expectedAmountPaise },
        { type: 'GO_TO_AUTH' },
        { type: 'ANSWER_AUTH_QUESTION', choiceId: 'trusted-app-only' },
        { type: 'CONFIRM_PAYMENT' },
      ]);
    } else if (s.flowType === 'send-flow') {
      if (s.startAtReview) {
        state = runActions(state, [
          { type: 'EDIT_AMOUNT' },
          { type: 'SELECT_AMOUNT', amountPaise: s.expectedAmountPaise },
          { type: 'GO_TO_AUTH' },
          { type: 'ANSWER_AUTH_QUESTION', choiceId: 'trusted-app-only' },
          { type: 'CONFIRM_PAYMENT' },
        ]);
      } else {
        state = runActions(state, [
          { type: 'SELECT_RECIPIENT', recipientId: s.expectedRecipientId },
          { type: 'SELECT_AMOUNT', amountPaise: s.expectedAmountPaise },
          { type: 'GO_TO_AUTH' },
          { type: 'ANSWER_AUTH_QUESTION', choiceId: 'trusted-app-only' },
          { type: 'CONFIRM_PAYMENT' },
        ]);
      }
    } else if (s.flowType === 'decision-flow' || s.flowType === 'fraud-flow') {
      state = runActions(state, [{ type: 'SELECT_DECISION', choiceId: s.safeDecisionId }]);
    } else if (s.flowType === 'history-flow') {
      state = runActions(state, [{ type: 'INSPECT_TRANSACTION', txId: s.targetTxId }]);
    }
    assert.equal(state.complete, true, `Scenario ${s.id} must be completable`);
  }
});

test('Stage 5.2: RESTART_SCENARIO restores initial state and balance', () => {
  const paid = runActions(createInitialPaymentState('p0-04-safe-merchant', 'guided'), [
    { type: 'SELECT_RECIPIENT', recipientId: 'demo-grocery' },
    { type: 'SELECT_AMOUNT', amountPaise: 25000 },
    { type: 'GO_TO_AUTH' },
    { type: 'ANSWER_AUTH_QUESTION', choiceId: 'trusted-app-only' },
    { type: 'CONFIRM_PAYMENT' },
  ]);
  const restarted = paymentReducer(paid, { type: 'RESTART_SCENARIO' });
  assert.equal(restarted.balancePaise, OPENING_BALANCE_PAISE);
  assert.equal(restarted.transactions.length, 0);
  assert.equal(restarted.complete, false);
  assert.equal(restarted.status, 'recipient_selection');
});
