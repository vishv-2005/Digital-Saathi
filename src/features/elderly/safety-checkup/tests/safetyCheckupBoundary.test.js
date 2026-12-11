import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CHECKUP_DIR = path.resolve(__dirname, '..');

test('Stage 7.8 Privacy Boundary: no secret inputs, device scanning, permission probing, or localStorage.clear', () => {
  const files = fs
    .readdirSync(CHECKUP_DIR, { recursive: true })
    .filter((f) => /\.(js|jsx)$/.test(f) && !f.startsWith('tests/'));

  const forbidden = [
    /type=["']password["']/i,
    /navigator\.mediaDevices/i,
    /navigator\.geolocation/i,
    /navigator\.permissions/i,
    /navigator\.contacts/i,
    /localStorage\.clear\s*\(/,
    /\beval\s*\(/,
    /new\s+Function\s*\(/,
  ];

  for (const rel of files) {
    const content = fs.readFileSync(path.join(CHECKUP_DIR, rel), 'utf8');
    for (const pat of forbidden) {
      assert.equal(pat.test(content), false, `Forbidden pattern ${pat} found in ${rel}`);
    }
  }
});
