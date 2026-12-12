import test from 'node:test';
import assert from 'node:assert/strict';
import { KEY, loadProgress, saveCompletion, resetProgress } from './progress.js';

function memory() {
  const records = new Map([['elderly_progress', 'original']]);
  return {
    records,
    getItem: key => records.get(key) ?? null,
    setItem: (key, value) => records.set(key, value),
    removeItem: key => records.delete(key),
  };
}

test('load only known distinct task IDs in a supported schema', () => {
  const storage = memory();
  const empty = loadProgress(storage);
  for (const bad of ['{', 'null', '{"version":9}', '[]']) {
    storage.setItem(KEY, bad);
    assert.deepEqual(loadProgress(storage), empty);
  }
  storage.setItem(KEY, JSON.stringify({ version: 1, guided: ['enable-wifi','bad','enable-wifi'], independent: 1 }));
  assert.deepEqual(loadProgress(storage).progress, {version: 1, guided:['enable-wifi'], independent:[], assisted:[]});
});

test('completion merges the latest disk record and keeps modes distinct', () => {
  const storage = memory();
  const {progress} = loadProgress(storage);
  saveCompletion(storage, progress, 'guided', 'enable-wifi');
  saveCompletion(storage, progress, 'assisted', 'enable-wifi');
  saveCompletion(storage, progress, 'assisted', 'enable-wifi');
  assert.deepEqual(loadProgress(storage).progress, { version:1, guided:['enable-wifi'], assisted:['enable-wifi'], independent:[] });
  assert.equal(resetProgress(storage).available, true);
  assert.equal(storage.getItem(KEY), null);
  assert.equal(storage.getItem('elderly_progress'), 'original');
});

test('read, quota, silent failed write, and failed reset preserve honest status', () => {
  for (const failure of ['getItem', 'setItem', 'silent']) {
    const storage = memory();
    if (failure === 'silent') storage.setItem = () => {};
    else storage[failure] = () => { throw Error('storage unavailable'); };
    const loaded = loadProgress(storage);
    if (failure === 'getItem') assert.equal(loaded.available, false);
    const result = saveCompletion(storage, loaded.progress, 'guided', 'enable-wifi');
    assert.equal(result.available, false);
    assert.deepEqual(result.progress.guided, ['enable-wifi']);
  }
  const storage = memory();
  storage.setItem(KEY, '{}');
  storage.removeItem = () => {};
  assert.equal(resetProgress(storage).available, false);
});

test('first successful save after a failed reset replaces stale completions', () => {
  const storage = memory();
  saveCompletion(storage, loadProgress(storage).progress, 'guided', 'enable-wifi');
  storage.removeItem = () => { throw Error('denied'); };
  const reset = resetProgress(storage);
  assert.equal(reset.available, false);
  const saved = saveCompletion(storage, reset.progress, 'guided', 'adjust-brightness', true);
  assert.equal(saved.available, true);
  assert.deepEqual(loadProgress(storage).progress.guided, ['adjust-brightness']);
});
