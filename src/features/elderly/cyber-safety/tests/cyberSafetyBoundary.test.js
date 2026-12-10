import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CYBER_DIR = path.resolve(__dirname, '..');

test('Stage 6.6 Safety: no real call/SMS/WhatsApp links, credential inputs, or storage.clear in cyber-safety', () => {
  const files = fs
    .readdirSync(CYBER_DIR, { recursive: true })
    .filter((f) => /\.(js|jsx)$/.test(f) && !f.startsWith('tests/'));

  const forbidden = [
    /href=["']tel:/i,
    /href=["']sms:/i,
    /whatsapp:\/\//i,
    /wa\.me\//i,
    /type=["']password["']/i,
    /navigator\.mediaDevices/i,
    /localStorage\.clear\s*\(/,
  ];

  for (const rel of files) {
    const content = fs.readFileSync(path.join(CYBER_DIR, rel), 'utf8');
    for (const pat of forbidden) {
      assert.equal(pat.test(content), false, `Forbidden pattern ${pat} found in ${rel}`);
    }
  }
});
