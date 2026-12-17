import assert from 'node:assert/strict';
import { test } from 'node:test';
import fs from 'node:fs';
import path from 'node:path';
import { analyzeSms, MAX_SMS_LENGTH } from '../engine/index.js';

const ENGINE_DIR = path.resolve(
  process.cwd(),
  'src/features/cyber-safety/sms-checker/engine'
);

test('Security: HTML, script, and dangerous URL schemes remain inert and unexecuted', () => {
  const xssPayloads = [
    '<script>alert(1)</script>',
    '<img src=x onerror=alert(1)>',
    'Click javascript:alert(document.cookie)',
    'Open data:text/html,<script>alert(1)</script>',
  ];

  for (const payload of xssPayloads) {
    const res = analyzeSms({ message: payload });
    assert.equal(res.analysisStatus, 'completed');
    const serialized = JSON.stringify(res);
    assert.equal(serialized.includes('<script>'), false);
    assert.equal(serialized.includes('onerror='), false);
  }
});

test('Security: ReDoS stress input at max length completes rapidly without hanging', () => {
  const stressInputs = [
    'verify '.repeat(600).slice(0, MAX_SMS_LENGTH),
    'urgent '.repeat(600).slice(0, MAX_SMS_LENGTH),
    'https://'.repeat(500).slice(0, MAX_SMS_LENGTH),
    '\u200B'.repeat(4000) + 'otp share',
  ];

  for (const input of stressInputs) {
    const start = performance.now();
    const res = analyzeSms({ message: input });
    const elapsed = performance.now() - start;
    assert.ok(elapsed < 50, `Stress input took ${elapsed.toFixed(2)}ms`);
    assert.ok(['completed', 'invalid_input'].includes(res.analysisStatus));
  }
});

test('Privacy & Architecture Boundary: Engine files contain zero network, storage, DOM, or React dependencies', () => {
  const forbiddenPatterns = [
    /\bfetch\s*\(/,
    /\bXMLHttpRequest\b/,
    /\blocalStorage\b/,
    /\bsessionStorage\b/,
    /\bwindow\b/,
    /\bdocument\b/,
    /\bdangerouslySetInnerHTML\b/,
    /from\s+['"]react['"]/,
    /from\s+['"]react-router-dom['"]/,
    /console\.log\s*\(/,
  ];

  const files = fs.readdirSync(ENGINE_DIR).filter((f) => f.endsWith('.js'));
  assert.ok(files.length >= 5);

  for (const file of files) {
    const content = fs.readFileSync(path.join(ENGINE_DIR, file), 'utf8');
    for (const pattern of forbiddenPatterns) {
      assert.equal(
        pattern.test(content),
        false,
        `Forbidden pattern ${pattern} found in engine/${file}`
      );
    }
  }
});
