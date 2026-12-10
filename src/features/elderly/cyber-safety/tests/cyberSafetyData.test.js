import test from 'node:test';
import assert from 'node:assert/strict';
import { CYBER_SAFETY_MODULES, CYBER_SAFETY_SCENARIOS } from '../cyberSafetyData.js';
import { CYBER_SAFETY_SOURCES } from '../cyberSafetySources.js';
import { CYBER_SAFETY_TRANSLATIONS } from '../cyberSafetyTranslations.js';
import {
  FACT_CHECK_CLAIMS,
  FACT_CHECK_CLASSIFICATIONS,
  SHARING_ACTIONS,
  STOP_CHECKLIST_STEPS,
} from '../factCheckData.js';
import { ELDERLY_LESSONS } from '../../elderlyData.js';

function collectKeys(obj, prefix = '') {
  const keys = [];
  for (const [k, v] of Object.entries(obj)) {
    const path = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      keys.push(...collectKeys(v, path));
    } else {
      keys.push(path);
    }
  }
  return keys.sort();
}

test('Stage 6.1: all official sources are verified with valid dates and URLs', () => {
  assert.ok(CYBER_SAFETY_SOURCES.length >= 8);
  for (const src of CYBER_SAFETY_SOURCES) {
    assert.equal(src.verificationStatus, 'verified');
    assert.ok(/^\d{4}-\d{2}-\d{2}$/.test(src.actualReviewDate));
    assert.ok(src.url.startsWith('https://'));
  }
});

test('Stage 6.2: all 8 cyber safety scenarios have valid branching graphs and reachable safe completions', () => {
  const moduleIds = new Set(CYBER_SAFETY_MODULES.map((m) => m.id));
  const lessonIds = new Set(ELDERLY_LESSONS.map((l) => l.id));
  const sourceIds = new Set(CYBER_SAFETY_SOURCES.map((s) => s.sourceId));
  const seenIds = new Set();

  assert.equal(CYBER_SAFETY_SCENARIOS.length, 8);

  for (const s of CYBER_SAFETY_SCENARIOS) {
    assert.ok(!seenIds.has(s.id), `Duplicate scenario id ${s.id}`);
    seenIds.add(s.id);
    assert.ok(moduleIds.has(s.moduleId), `Invalid moduleId ${s.moduleId}`);
    assert.ok(lessonIds.has(s.lessonId), `Invalid lessonId ${s.lessonId}`);
    for (const srcId of s.sources) {
      assert.ok(sourceIds.has(srcId), `Unknown sourceId ${srcId}`);
    }
    for (const lang of ['en', 'hi', 'gu']) {
      assert.ok(s.translations[lang]?.title);
      assert.ok(s.translations[lang]?.objective);
      assert.ok(s.translations[lang]?.hint);
    }

    // BFS reachability check to at least one complete node
    assert.ok(s.nodes[s.startNodeId], `Missing startNodeId on ${s.id}`);
    const visited = new Set();
    const queue = [s.startNodeId];
    let reachedComplete = false;
    while (queue.length > 0) {
      const nodeId = queue.shift();
      if (visited.has(nodeId)) continue;
      visited.add(nodeId);
      const node = s.nodes[nodeId];
      assert.ok(node, `Broken node ref ${nodeId} on ${s.id}`);
      if (node.type === 'complete') {
        reachedComplete = true;
        for (const lang of ['en', 'hi', 'gu']) {
          assert.ok(node.outcome[lang], `Missing outcome ${lang} on ${s.id}`);
        }
      } else {
        assert.ok(Array.isArray(node.choices) && node.choices.length > 0, `Dead-end node ${nodeId} on ${s.id}`);
        for (const ch of node.choices) {
          assert.ok(s.nodes[ch.nextNodeId], `Broken nextNodeId ${ch.nextNodeId} on ${s.id}`);
          for (const lang of ['en', 'hi', 'gu']) {
            assert.ok(ch.labels[lang], `Missing choice label ${lang} on ${s.id}`);
          }
          queue.push(ch.nextNodeId);
        }
      }
    }
    assert.ok(reachedComplete, `Scenario ${s.id} has no reachable complete node`);
  }
});

test('Stage 6.3: Fake or Real? claim bank covers all 4 classifications with valid evidence and translations', () => {
  const seenClassifications = new Set();
  const lessonIds = new Set(ELDERLY_LESSONS.map((l) => l.id));

  assert.equal(FACT_CHECK_CLAIMS.length, 4);
  for (const c of FACT_CHECK_CLAIMS) {
    assert.ok(FACT_CHECK_CLASSIFICATIONS.includes(c.classification));
    assert.ok(SHARING_ACTIONS.includes(c.recommendedSharingAction));
    assert.ok(lessonIds.has(c.lessonId));
    assert.equal(c.isFictional, true);
    assert.ok(c.evidence.length >= 2);
    seenClassifications.add(c.classification);

    for (const ev of c.evidence) {
      for (const lang of ['en', 'hi', 'gu']) {
        assert.ok(ev.translations[lang]?.title);
        assert.ok(ev.translations[lang]?.detail);
      }
    }
    for (const lang of ['en', 'hi', 'gu']) {
      assert.ok(c.translations[lang]?.claimTitle);
      assert.ok(c.translations[lang]?.claimText);
      assert.ok(c.translations[lang]?.explanation);
      assert.ok(c.translations[lang]?.hint);
    }
  }
  assert.equal(seenClassifications.size, 4);
  assert.equal(STOP_CHECKLIST_STEPS.length, 6);
});

test('Stage 6.5: CYBER_SAFETY_TRANSLATIONS has 100% key parity across en, hi, gu', () => {
  const enKeys = collectKeys(CYBER_SAFETY_TRANSLATIONS.en);
  const hiKeys = collectKeys(CYBER_SAFETY_TRANSLATIONS.hi);
  const guKeys = collectKeys(CYBER_SAFETY_TRANSLATIONS.gu);
  assert.deepEqual(hiKeys, enKeys);
  assert.deepEqual(guKeys, enKeys);
});
