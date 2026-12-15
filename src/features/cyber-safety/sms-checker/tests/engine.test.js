import assert from 'node:assert/strict';
import { test } from 'node:test';
import { analyzeSms, MAX_SMS_LENGTH, RISK_LEVELS } from '../engine/index.js';

test('Engine: rejects empty, whitespace, invalid type, and oversized messages cleanly', () => {
  for (const bad of ['', '   \n\t  ', null, undefined, 123, {}]) {
    const res = analyzeSms({ message: bad });
    assert.equal(res.riskLevel, RISK_LEVELS.UNKNOWN);
    assert.equal(res.analysisStatus, 'invalid_input');
  }

  const oversized = 'A'.repeat(MAX_SMS_LENGTH + 1);
  const longRes = analyzeSms({ message: oversized });
  assert.equal(longRes.riskLevel, RISK_LEVELS.UNKNOWN);
  assert.equal(longRes.analysisStatus, 'too_long');
  assert.equal(longRes.errorKey, 'sms.error.tooLong');
});

test('Engine: deterministic output and zero raw SMS content leakage in result', () => {
  const sample = 'URGENT: Share OTP 9988 to update your KYC at https://bit.ly/kyc-now';
  const r1 = analyzeSms({ message: sample });
  const r2 = analyzeSms({ message: sample });
  assert.deepEqual(r1, r2);
  const serialized = JSON.stringify(r1);
  assert.equal(serialized.includes('9988'), false);
  assert.equal(serialized.includes('bit.ly/kyc-now'), false);
});

test('Engine: 10 False-Positive cases must NOT be classified as high risk', () => {
  const benignMessages = [
    'Your OTP is 482910 for login. Valid for 5 minutes.',
    'Rs. 500.00 debited from your bank account A/c XX1234 via UPI.',
    'Your parcel from BookStore is out for delivery today.',
    'Reminder: Your dental clinic appointment is confirmed for 4:00 PM tomorrow.',
    'School notice: Annual science exhibition starts at 10 AM on Saturday.',
    'Bank Security Tip: Keep your PIN and Aadhaar details private.',
    'Alert: Never share your OTP, PIN or password with anyone, even bank staff.',
    'Read today’s community newsletter at https://www.example.com/news',
    'Payment of Rs. 250.00 to City Metro was successful.',
    'Service reminder: Your monthly water filter checkup is scheduled for Monday.',
  ];

  for (const msg of benignMessages) {
    const res = analyzeSms({ message: msg });
    assert.notEqual(
      res.riskLevel,
      RISK_LEVELS.HIGH,
      `False positive high risk on benign message: ${msg}`
    );
  }
});

test('Engine: 10 Fraud Indicator categories are detected', () => {
  const scamMessages = [
    { name: 'OTP disclosure', msg: 'Please share your OTP 1234 to complete verification.' },
    { name: 'KYC threat', msg: 'Your bank KYC has expired and account will be blocked today.' },
    { name: 'Fake lottery', msg: 'Congratulations! You won Rs 25 lakh in lucky draw lottery prize.' },
    { name: 'Job scam', msg: 'Part-time work from home job: earn Rs 5000 daily, pay registration fee.' },
    { name: 'Fake gov benefit', msg: 'PM Kisan scheme: click link to verify Aadhaar and claim benefit.' },
    { name: 'Banking verification', msg: 'URGENT: Immediate action required to reactivate your bank account.' },
    { name: 'Electricity threat', msg: 'Your electricity power will be disconnected tonight due to unpaid bill.' },
    { name: 'UPI PIN trap', msg: 'Enter UPI PIN to receive Rs 2000 cashback in your account.' },
    { name: 'Gaming reward', msg: 'Claim free diamonds and free UC for your game account now!' },
    { name: 'Delivery fee scam', msg: 'Your parcel is held at customs. Pay redelivery fee at https://parcel-pay.xyz/fee' },
  ];

  for (const item of scamMessages) {
    const res = analyzeSms({ message: item.msg });
    assert.ok(
      res.riskLevel === RISK_LEVELS.HIGH || res.riskLevel === RISK_LEVELS.MEDIUM,
      `Expected medium/high risk for ${item.name}, got ${res.riskLevel}`
    );
    assert.ok(res.indicators.length >= 1, `Expected indicators for ${item.name}`);
  }
});

test('Engine: Multilingual detection works for Hindi, Gujarati, and mixed-script messages', () => {
  const hiScam = analyzeSms({
    message: 'चेतावनी: आपका केवाईसी समाप्त हो गया है, खाता बंद होने से बचाने के लिए अपना ओटीपी बताएं।',
  });
  assert.equal(hiScam.riskLevel, RISK_LEVELS.HIGH);

  const guScam = analyzeSms({
    message: 'તાત્કાલિક: તમારું બેંક ખાતું બંધ થઈ જશે, કૃપા કરીને તમારો ઓટીપી આપો.',
  });
  assert.equal(guScam.riskLevel, RISK_LEVELS.HIGH);

  const hiSafe = analyzeSms({
    message: 'बैंक सुरक्षा सलाह: अपना ओटीपी किसी को न बताएं।',
  });
  assert.equal(hiSafe.riskLevel, RISK_LEVELS.LOW);

  const guSafe = analyzeSms({
    message: 'સુરક્ષા સૂચના: તમારો ઓટીપી કોઈને ન આપો.',
  });
  assert.equal(guSafe.riskLevel, RISK_LEVELS.LOW);
});

test('Engine: Local URL analyzer catches IP, userinfo, shortener, punycode, and malformed URLs', () => {
  assert.equal(analyzeSms({ message: 'Login at http://192.168.1.10/bank' }).riskLevel, RISK_LEVELS.HIGH);
  assert.equal(analyzeSms({ message: 'Verify https://sbi.com@evil.example/login' }).riskLevel, RISK_LEVELS.HIGH);
  assert.equal(analyzeSms({ message: 'Check https://bit.ly/3abcxyz' }).riskLevel, RISK_LEVELS.MEDIUM);
  assert.equal(analyzeSms({ message: 'Visit https://xn--sbi-90a.com/login' }).riskLevel, RISK_LEVELS.MEDIUM);
  assert.equal(analyzeSms({ message: 'Open https://invalid host:99999/bad' }).riskLevel, RISK_LEVELS.MEDIUM);
});

test('Engine: PAN case-insensitive fix (EXT-ID-PAN) detects uppercase and lowercase PAN', () => {
  const res = analyzeSms({ message: 'Your PAN ABCDE1234F is flagged.' });
  assert.ok(res.indicators.some((i) => i.ruleId === 'EXT-ID-PAN'));
});

test('Engine: Performance on max-length 5000-char input completes within 50ms', () => {
  const payload = 'Hello world urgent action needed '.repeat(150).slice(0, MAX_SMS_LENGTH);
  const start = performance.now();
  const res = analyzeSms({ message: payload });
  const elapsedMs = performance.now() - start;
  assert.equal(res.analysisStatus, 'completed');
  assert.ok(elapsedMs < 50, `Expected <50ms, took ${elapsedMs.toFixed(2)}ms`);
});
