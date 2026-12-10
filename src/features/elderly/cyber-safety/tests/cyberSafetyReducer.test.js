import test from 'node:test';
import assert from 'node:assert/strict';
import { createInitialCyberSafetyState, cyberSafetyReducer } from '../cyberSafetyReducer.js';
import { FACT_CHECK_CLAIMS } from '../factCheckData.js';

function run(initial, actions) {
  let state = initial;
  for (const a of actions) {
    state = cyberSafetyReducer(state, a);
  }
  return state;
}

test('Stage 6.3: scam call supports both safe decline and inspect-then-hangup paths', () => {
  const declined = run(createInitialCyberSafetyState('guided'), [
    { type: 'START_SCENARIO', scenarioId: 'cs-call-bank-otp' },
    { type: 'SELECT_CHOICE', choiceId: 'decline-call' },
  ]);
  assert.equal(declined.complete, true);
  assert.equal(declined.currentNodeId, 'safe-declined');

  const inspectedThenSafe = run(createInitialCyberSafetyState('guided'), [
    { type: 'START_SCENARIO', scenarioId: 'cs-call-bank-otp' },
    { type: 'SELECT_CHOICE', choiceId: 'answer-call' },
    { type: 'SELECT_CHOICE', choiceId: 'share-otp' }, // unsafe -> feedback
    { type: 'SELECT_CHOICE', choiceId: 'recover-otp' }, // recover
    { type: 'SELECT_CHOICE', choiceId: 'hangup-verify' },
  ]);
  assert.equal(inspectedThenSafe.complete, true);
  assert.equal(inspectedThenSafe.currentNodeId, 'safe-ended');
});

test('Stage 6.3: pause, resume, back, invalid actions, and restart invariants', () => {
  const paused = run(createInitialCyberSafetyState('guided'), [
    { type: 'START_SCENARIO', scenarioId: 'cs-digital-arrest-01' },
    { type: 'PAUSE_SCENARIO' },
    { type: 'SELECT_CHOICE', choiceId: 'disconnect-tell-family' }, // ignored while paused
  ]);
  assert.equal(paused.currentNodeId, 'calm-intro');
  assert.equal(paused.complete, false);

  const resumed = run(paused, [
    { type: 'RESUME_SCENARIO' },
    { type: 'SELECT_CHOICE', choiceId: 'disconnect-tell-family' },
    { type: 'BACK' },
  ]);
  assert.equal(resumed.currentNodeId, 'calm-intro');

  const restarted = run(resumed, [
    { type: 'SELECT_CHOICE', choiceId: 'disconnect-tell-family' },
    { type: 'SELECT_CHOICE', choiceId: 'report-1930-portal' },
    { type: 'RESTART_ACTIVE' },
  ]);
  assert.equal(restarted.complete, false);
  assert.equal(restarted.currentNodeId, 'calm-intro');
  assert.deepEqual(restarted.nodeHistory, []);
});

test('Stage 6.4: Fake or Real? enforces evidence-first invariant and responsible forwarding', () => {
  const claim = FACT_CHECK_CLAIMS[0]; // fc-01-community-camp (3 evidence cards, supported, share-with-context)

  // Trying to classify before inspecting evidence must be rejected
  const premature = run(createInitialCyberSafetyState('guided'), [
    { type: 'START_CLAIM', claimId: claim.id },
    { type: 'SELECT_CLASSIFICATION', classification: 'supported' },
  ]);
  assert.equal(premature.factCheckStep, 'inspect');
  assert.equal(premature.selectedClassification, null);

  // Inspect all evidence cards -> classify -> share
  let state = premature;
  for (const ev of claim.evidence) {
    state = cyberSafetyReducer(state, { type: 'INSPECT_EVIDENCE', evidenceId: ev.id });
  }
  assert.equal(state.factCheckStep, 'classify');

  const wrongClass = cyberSafetyReducer(state, {
    type: 'SELECT_CLASSIFICATION',
    classification: 'contradicted',
  });
  assert.equal(wrongClass.factCheckStep, 'classify');
  assert.equal(wrongClass.feedbackKey, 'wrong-classification');

  const rightClass = cyberSafetyReducer(wrongClass, {
    type: 'SELECT_CLASSIFICATION',
    classification: 'supported',
  });
  assert.equal(rightClass.factCheckStep, 'share');

  const completed = cyberSafetyReducer(rightClass, {
    type: 'SELECT_SHARING_ACTION',
    sharingAction: 'share-with-context',
  });
  assert.equal(completed.complete, true);
  assert.equal(completed.factCheckStep, 'complete');
});
