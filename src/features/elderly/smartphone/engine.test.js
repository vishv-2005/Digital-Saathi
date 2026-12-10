import test from 'node:test';
import assert from 'node:assert/strict';
import { TASKS, CONTROLS, createSession, interact, nextControl, stepInfo } from './engine.js';

const paths = {
  'phone-navigation': ['settings', 'home'],
  'enable-wifi': ['quick', 'wifi'],
  'connect-network': ['quick', 'networks', 'wifi', 'community-network'],
  'enable-mobile-data': ['quick', 'data'],
  'adjust-brightness': ['quick', 'brightness'],
  'enlarge-text': ['settings', 'display', 'large'],
};

function perform(session, actions) {
  return actions.reduce((current, control) => interact(current, control, 70), session);
}

test('exactly six unique task IDs and unique control IDs', () => {
  assert.deepEqual(TASKS, Object.keys(paths));
  assert.equal(new Set(CONTROLS).size, CONTROLS.length);
  assert.equal(createSession('unknown'), null);
  assert.equal(createSession(TASKS[0], 'invalid'), null);
});

for (const [id, path] of Object.entries(paths)) {
  for (const mode of ['guided', 'independent']) {
    test(id + ' finishes only on objective in ' + mode, () => {
      let state = createSession(id, mode);
      for (const [index, control] of path.entries()) {
        assert.equal(state.complete, false);
        assert.deepEqual(stepInfo(state), { current: index + 1, total: path.length });
        assert.equal(nextControl(state), control);
        state = interact(state, control, 70);
      }
      assert.equal(state.complete, true);
      assert.equal(nextControl(state), null);
      assert.equal(interact(state, 'home'), state);
      const restart = createSession(id, mode);
      assert.equal(restart.complete, false);
      assert.equal(restart.phone.screen, 'home');
    });
  }
}

test('independent alternate paths satisfy objectives', () => {
  assert.ok(perform(createSession('phone-navigation', 'independent'), ['settings', 'back']).complete);
  assert.ok(perform(createSession('enable-wifi', 'independent'), ['settings', 'networks', 'wifi']).complete);
  assert.ok(perform(createSession('adjust-brightness', 'independent'), ['settings', 'display', 'brightness']).complete);
});

test('network invariant, incorrect selection, and guided recovery', () => {
  let s = perform(createSession('connect-network'), ['settings', 'networks']);
  assert.equal(interact(s, 'community-network').phone.network, null);
  s = perform(s, ['wifi', 'home-network']);
  assert.equal(s.phone.network, 'home-network');
  assert.equal(s.feedback, 'retry');
  assert.equal(s.complete, false);
  s = interact(s, 'wifi');
  assert.equal(s.phone.network, null);
  s = perform(s, ['home', 'quick', 'networks']);
  assert.equal(nextControl(s), 'wifi');
  assert.ok(perform(s, ['wifi', 'community-network']).complete);
});

test('back closes Quick Settings before going back a screen; Home clears history', () => {
  let s = perform(createSession('enlarge-text'), ['settings', 'networks', 'quick', 'back']);
  assert.equal(s.phone.quickOpen, false);
  assert.equal(s.phone.screen, 'networks');
  s = interact(s, 'back');
  assert.equal(s.phone.screen, 'settings');
  s = interact(s, 'home');
  assert.deepEqual(s.phone.history, []);
  assert.equal(s.phone.screen, 'home');
});

test('range input boundaries, malformed values, invalid and hidden controls', () => {
  const initial = createSession('adjust-brightness');
  for (const control of ['bogus-screen', 'brightness', 'large', 'display', 'community-network']) {
    assert.deepEqual(interact(initial, control, 70).phone, initial.phone);
  }
  const s = interact(initial, 'quick');
  for (const [value, expected] of [[-100, 0], [101, 100], [NaN, 30], ['70', 30], [Infinity, 30], [59, 59], [81, 81]]) {
    const adjusted = interact(s, 'brightness', value);
    assert.equal(adjusted.phone.brightness, expected);
    assert.equal(adjusted.complete, false);
  }
  for (const value of [60, 80]) assert.ok(interact(s, 'brightness', value).complete);
});

test('guidance recovers after exploring network settings before opening the Settings app', () => {
  for (const id of TASKS) {
    let s = perform(createSession(id), ['quick', 'networks', 'wifi', 'home-network']);
    for (let n = 0; n < 8 && !s.complete; n += 1) {
      s = interact(s, nextControl(s), 70);
    }
    assert.ok(s.complete, id);
  }
});
