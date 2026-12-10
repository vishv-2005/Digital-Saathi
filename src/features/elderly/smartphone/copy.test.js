import test from 'node:test';
import assert from 'node:assert/strict';
import { getPhoneCopy } from './copy.js';
import { TASKS, CONTROLS, createSession, stepInfo } from './engine.js';

function leafPaths(node, prefix = '') {
  if (typeof node === 'string') {
    assert.ok(node.trim(), prefix);
    return [prefix];
  }
  return Object.entries(node).flatMap(([key, child]) =>
    leafPaths(child, prefix ? prefix + '.' + key : key));
}

const english = getPhoneCopy('en');
for (const lang of ['en', 'hi', 'gu']) {
  test('Complete phone controls, guidance and task copy for ' + lang, () => {
    const copy = getPhoneCopy(lang);
    assert.deepEqual(leafPaths(copy).sort(), leafPaths(english).sort());
    assert.deepEqual(Object.keys(copy.tasks).sort(), [...TASKS].sort());
    for (const id of CONTROLS) {
      assert.ok(copy[id], id);
      assert.ok(copy.instructions[id], id + ' instruction');
    }
    for (const id of TASKS) {
      const task = copy.tasks[id];
      for (const field of ['title', 'objective', 'skills', 'difficulty', 'success', 'reminder']) {
        assert.ok(task[field].trim(), id + ' ' + field);
      }
      assert.equal(task.steps.length, stepInfo(createSession(id)).total);
      if (lang !== 'en') assert.notEqual(task.objective, english.tasks[id].objective);
    }
  });
}
test('Unknown language uses English phone copy', () => {
  assert.equal(getPhoneCopy('unknown'), english);
});
