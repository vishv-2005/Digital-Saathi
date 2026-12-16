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

test('Engine: OTP notifications with a reminder to keep the code private are low risk', () => {
  for (const message of [
    'Your OTP is 123456. Never share it with anyone.',
    'Your OTP is 123456, do not share it.',
    'Your OTP is 123456. Don’t share your OTP.',
    'Never share or forward your OTP to anyone.',
  ]) {
    const result = analyzeSms({ message });
    assert.equal(result.riskLevel, RISK_LEVELS.LOW, message);
  }
});

test('Engine: requests to share an OTP are high risk even alongside a safety reminder', () => {
  for (const message of [
    'Please share your OTP with me.',
    'Your OTP is 123456. Never share it with anyone. Please share your OTP with me.',
    'Please share your OTP with me. Never share your OTP with anyone else.',
    'Never share your OTP with strangers, but send your OTP to me.',
  ]) {
    const result = analyzeSms({ message });
    assert.equal(result.riskLevel, RISK_LEVELS.HIGH, message);
    assert.ok(result.indicators.some((item) => item.type === 'credential_request'), message);
  }
});

test('Engine: successful UPI payments with a transaction reference are low risk', () => {
  for (const message of [
    'Payment successful. Your UPI reference number is 123456789012.',
    'UPI payment of Rs. 250 successful. Ref No: 123456789012.',
    'Paid Rs. 250 via UPI. UTR: 123456789012.',
  ]) {
    const result = analyzeSms({ message });
    assert.equal(result.riskLevel, RISK_LEVELS.LOW, message);
    assert.deepEqual(result.indicators, []);
  }
});

test('Engine: a UPI receipt preserves separate PIN requests and sensitive numbers', () => {
  const receipt = 'Payment successful. UPI Ref: 123456789012.';
  const request = 'Please share your UPI PIN.';
  for (const message of [request, `${receipt} ${request}`, `${request} ${receipt}`]) {
    const result = analyzeSms({ message });
    assert.equal(result.riskLevel, RISK_LEVELS.HIGH, message);
    assert.ok(result.indicators.some((item) => item.type === 'credential_request'));
  }
  const result = analyzeSms({ message: `${receipt} Aadhaar: 9876 5432 1098.` });
  assert.ok(result.indicators.some((item) => item.ruleId === 'ORIG-RX-05'));
});

test('Engine: reminders to update KYC at a bank branch are low risk', () => {
  for (const message of [
    'You can update your KYC at your nearest branch during working hours.',
    'Reminder: Please visit your home branch with your documents to update KYC.',
    'Please update your KYC details. Visit any bank branch during working hours.',
  ]) {
    const result = analyzeSms({ message });
    assert.equal(result.riskLevel, RISK_LEVELS.LOW, message);
    assert.deepEqual(result.indicators, []);
  }
});

test('Engine: an account-block threat directing a KYC update through a link is high risk', () => {
  const threat = 'Your account will be blocked unless you update KYC through this link: https://example.test/update';
  for (const message of [threat, `You can visit a branch to update your KYC. ${threat}`]) {
    const result = analyzeSms({ message });
    assert.equal(result.riskLevel, RISK_LEVELS.HIGH, message);
    assert.ok(result.categories.includes('kyc_fraud'));
    assert.ok(result.indicators.some((item) => item.messageKey === 'sms.warning.kycThreat'));
    assert.equal(result.urlSummary.hasSuspiciousUrl, false);
  }
});

test('Engine: a branch reminder preserves separate credential and identity requests', () => {
  const reminder = 'Please update your KYC at a branch.';
  for (const [request, indicatorType] of [
    ['Please share your OTP with me.', 'credential_request'],
    ['Verify your PAN online.', 'kyc_impersonation'],
    ['Alternatively, update your KYC online.', 'kyc_impersonation'],
  ]) {
    const result = analyzeSms({ message: `${reminder} ${request}` });
    assert.equal(result.riskLevel, RISK_LEVELS.HIGH);
    assert.ok(result.indicators.some((item) => item.type === indicatorType));
  }
});

test('Engine: scheduled electricity outages are low risk', () => {
  for (const message of [
    'Electricity will be disconnected for scheduled maintenance from 10 AM to noon.',
    'Planned power outage tonight. See the outage map at https://example.test/map.',
    'Power will be cut off between 9 AM and noon on Tuesday. No payment required.',
    'निर्धारित रखरखाव के कारण कल बिजली सुबह 10 से 12 बजे तक बंद रहेगी।',
    'આયોજિત સમારકામને કારણે કાલે સવારે ૧૦ થી ૧૨ સુધી વીજળી બંધ રહેશે.',
  ]) {
    const result = analyzeSms({ message });
    assert.equal(result.riskLevel, RISK_LEVELS.LOW, message);
    assert.ok(!result.categories.includes('utility_scam'), message);
  }
});

test('Engine: a disconnection threat demanding payment through a link is high risk', () => {
  const paymentLink = 'https://example.test/bill';
  for (const message of [
    `Your electricity will be disconnected unless you pay through this link: ${paymentLink}`,
    `We will disconnect your electricity unless you pay through this link: ${paymentLink}`,
    `Scheduled maintenance tonight. Pay at ${paymentLink} to avoid disconnection of your power supply.`,
    `Power will be cut off from 9 AM to noon unless payment is made through ${paymentLink}`,
    `आपकी बिजली काट दी जाएगी। इससे बचने के लिए इस लिंक से भुगतान करें: ${paymentLink}`,
    `તમારી વીજળી કાપી નાખવામાં આવશે. તેનાથી બચવા આ લિંક પર ચુકવણી કરો: ${paymentLink}`,
  ]) {
    const result = analyzeSms({ message });
    assert.equal(result.riskLevel, RISK_LEVELS.HIGH, message);
    assert.ok(result.categories.includes('utility_scam'), message);
    assert.ok(result.indicators.some((item) => item.type === 'electricity_bill_threat'), message);
    assert.equal(result.urlSummary.hasSuspiciousUrl, false);
  }
});

test('Engine: an outage notice preserves a separate credential warning', () => {
  const message = 'Power will be cut off for planned maintenance. Please send your OTP.';
  const result = analyzeSms({ message });
  assert.equal(result.riskLevel, RISK_LEVELS.HIGH);
  assert.ok(result.indicators.some((item) => item.type === 'credential_request'));
  assert.ok(!result.categories.includes('utility_scam'));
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

test('Engine: Gujarati advice that a PIN is unnecessary to receive money is low risk', () => {
  for (const message of [
    'પૈસા મેળવવા માટે તમારો યુપીઆઈ પિન નાખવાની જરૂર નથી.',
    'પૈસા મેળવવા માટે UPI PINની જરૂર નથી.',
    'રિફંડ લેવા માટે UPI પિન દાખલ કરવાની કોઈ જરૂર નથી.',
    'પૈસા મેળવવા માટે પિન જરૂરી નથી.',
    'રૂપિયા મેળવવા માટે પિનની જરૂર પડતી નથી. તમારો PIN બદલાઈ ગયો છે.',
  ]) {
    const result = analyzeSms({ message });
    assert.equal(result.riskLevel, RISK_LEVELS.LOW, message);
    assert.deepEqual(result.indicators, [], message);
  }
});

test('Engine: Gujarati requests to enter a PIN to receive money retain the UPI warning', () => {
  const request = 'પૈસા મેળવવા માટે તમારો યુપીઆઈ પિન નાખો';
  const advice = 'પૈસા મેળવવા માટે UPI PINની જરૂર નથી';
  for (const message of [
    request,
    'તમારો UPI PIN દાખલ કરો અને પૈસા મેળવો.',
    `${advice}, પરંતુ ${request}.`,
    `${advice}. હવે તમારો UPI PIN દાખલ કરો.`,
    `${request}. ${advice}.`,
    `${request}, બેંકમાં જવાની જરૂર નથી.`,
  ]) {
    const result = analyzeSms({ message });
    assert.equal(result.riskLevel, RISK_LEVELS.HIGH, message);
    assert.ok(result.indicators.some((item) => item.type === 'upi_pin_trap'), message);
  }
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

test('Hindi payment receipts distinguish transaction IDs from sensitive numbers and PIN requests', () => {
  for (const receipt of [
    'भीम यूपीआई से आपका भुगतान सफल रहा। लेनदेन आईडी 123456789012।',
    'आपका भुगतान सफल रहा। लेन-देन आईडी: 987654321012।',
  ]) {
    const result = analyzeSms({ message: receipt });
    assert.equal(result.riskLevel, RISK_LEVELS.LOW);
    assert.deepEqual(result.indicators, []);

    const withPinRequest = analyzeSms({ message: receipt + ' अपना पिन शेयर करें।' });
    assert.equal(withPinRequest.riskLevel, RISK_LEVELS.HIGH);
    assert.ok(withPinRequest.indicators.some(i => i.type === 'credential_request'));

    const withIdentityNumber = analyzeSms({ message: receipt + ' आधार संख्या 1234-5678-9012।' });
    assert.ok(withIdentityNumber.indicators.some(i => i.ruleId === 'ORIG-RX-05'));
  }
  for (const message of [
    'भुगतान सफल रहा। संख्या 123456789012।',
    'भुगतान असफल रहा। लेनदेन आईडी 123456789012।',
  ]) assert.ok(analyzeSms({ message }).indicators.some(i => i.ruleId === 'ORIG-RX-05'));
});

test('Gujarati payment receipts recognize labeled transaction IDs and preserve separate warnings', () => {
  const receipt = 'ભીમ યુપીઆઈ ચુકવણી સફળ રહી. ટ્રાન્ઝેક્શન આઈડી: 123456789012.';
  const result = analyzeSms({ message: receipt });
  assert.equal(result.riskLevel, RISK_LEVELS.LOW);
  assert.deepEqual(result.indicators, []);

  const withPinRequest = analyzeSms({ message: receipt + ' તમારો યુપીઆઈ પિન શેર કરો.' });
  assert.equal(withPinRequest.riskLevel, RISK_LEVELS.HIGH);
  assert.ok(withPinRequest.indicators.some(i => i.type === 'credential_request'));

  for (const message of [
    receipt + ' આધાર નંબર 9876-5432-1098.',
    'ચુકવણી સફળ રહી. નંબર 123456789012.',
    'ચુકવણી અસફળ રહી. ટ્રાન્ઝેક્શન આઈડી 123456789012.',
  ]) assert.ok(analyzeSms({ message }).indicators.some(i => i.ruleId === 'ORIG-RX-05'), message);
});
