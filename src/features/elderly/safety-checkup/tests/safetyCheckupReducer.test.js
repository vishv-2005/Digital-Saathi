import test from 'node:test';
import assert from 'node:assert/strict';
import { createInitialCheckupState, safetyCheckupReducer } from '../safetyCheckupReducer.js';

function run(initial, actions) {
  let state = initial;
  for (const a of actions) {
    state = safetyCheckupReducer(state, a);
  }
  return state;
}

test('Stage 7.2 State Machine: Quick check-up, pause/resume, idempotent submit, and rec status isolation', () => {
  const submitted = run(createInitialCheckupState(), [
    { type: 'START_CHECKUP', formId: 'quick' },
    { type: 'SELECT_ANSWER', questionId: 'safety-a1', answerId: 'no' },
    { type: 'SELECT_ANSWER', questionId: 'unknown-q', answerId: 'yes' }, // ignored
    { type: 'PAUSE_CHECKUP' },
    { type: 'SELECT_ANSWER', questionId: 'safety-b1', answerId: 'yes' }, // ignored while paused
    { type: 'RESUME_CHECKUP' },
    { type: 'SELECT_ANSWER', questionId: 'safety-b1', answerId: 'yes' },
    { type: 'REVIEW_ANSWERS' },
    { type: 'SUBMIT_CHECKUP' },
    { type: 'SUBMIT_CHECKUP' }, // idempotent
  ]);

  assert.equal(submitted.status, 'submitted');
  assert.equal(submitted.latestSnapshot.formId, 'quick');
  assert.equal(submitted.latestSnapshot.answers['safety-a1'], 'no');
  assert.equal(submitted.latestSnapshot.answers['safety-b1'], 'yes');
  assert.equal(submitted.latestSnapshot.answers['safety-c1'], 'skipped');

  // Marking guide reviewed or completed must NOT alter answers
  const afterRec = run(submitted, [
    { type: 'SET_REC_STATUS', recId: 'rec-screen-lock', recStatus: 'practised_in_simulator' },
    { type: 'SET_REC_STATUS', recId: 'rec-screen-lock', recStatus: 'user_reports_completed' },
  ]);
  assert.equal(afterRec.latestSnapshot.answers['safety-a1'], 'no');
});

test('Stage 7.8 Recheck: preserves previousSnapshot when submitting recheck', () => {
  const first = run(createInitialCheckupState(), [
    { type: 'START_CHECKUP', formId: 'quick' },
    { type: 'SELECT_ANSWER', questionId: 'safety-a1', answerId: 'no' },
    { type: 'SUBMIT_CHECKUP' },
  ]);

  const rechecked = run(first, [
    { type: 'START_RECHECK', formId: 'quick' },
    { type: 'SELECT_ANSWER', questionId: 'safety-a1', answerId: 'yes' },
    { type: 'SUBMIT_CHECKUP' },
  ]);

  assert.equal(rechecked.previousSnapshot.answers['safety-a1'], 'no');
  assert.equal(rechecked.latestSnapshot.answers['safety-a1'], 'yes');
});
