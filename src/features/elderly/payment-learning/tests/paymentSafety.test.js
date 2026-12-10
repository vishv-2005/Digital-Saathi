import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { FICTIONAL_RECIPIENTS } from '../paymentData.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PAYMENT_DIR = path.resolve(__dirname, '..');

test('Stage 5.8 Safety: fictional recipients never resemble real UPI handles', () => {
  for (const r of FICTIONAL_RECIPIENTS) {
    assert.ok(!r.id.includes('@'), `Recipient id ${r.id} must not look like a UPI ID`);
    assert.ok(!JSON.stringify(r).includes('@ok'), 'Must not contain real bank UPI handles');
    assert.ok(!JSON.stringify(r).includes('upi://pay'), 'Must not contain UPI deep links');
  }
});

test('Stage 5.8 Safety: production payment-learning files contain no payment SDKs, QR libs, deep links, or PIN inputs', () => {
  const files = fs
    .readdirSync(PAYMENT_DIR, { recursive: true })
    .filter((f) => /\.(js|jsx)$/.test(f) && !f.startsWith('tests/'));

  const forbiddenPatterns = [
    /upi:\/\/pay/i,
    /navigator\.mediaDevices\.getUserMedia/i,
    /type=["']password["']/i,
    /from\s+['"]qrcode/i,
    /html5-qrcode/i,
    /jsqr/i,
    /razorpay/i,
    /cashfree/i,
    /stripe/i,
    /localStorage\.clear\s*\(/,
  ];

  for (const rel of files) {
    const content = fs.readFileSync(path.join(PAYMENT_DIR, rel), 'utf8');
    for (const pat of forbiddenPatterns) {
      assert.equal(pat.test(content), false, `Forbidden pattern ${pat} found in ${rel}`);
    }
  }
});
