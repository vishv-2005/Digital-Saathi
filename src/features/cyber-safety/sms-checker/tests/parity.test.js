import assert from 'node:assert/strict';
import { test } from 'node:test';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { evaluateOriginalRules } from '../engine/originalRules.js';

const PYTHON_SCRIPT_PATH =
  '/Users/hemgabhawala/.gemini/antigravity/brain/36c9ba6f-fb70-4df0-8087-29c7bc8b9081/scratch/Fake-SMS-Detection-System/Fake Sms Detection System/final_script.py';

const hasPythonSource = fs.existsSync(PYTHON_SCRIPT_PATH);

const PARITY_FIXTURES = [
  {
    id: 'PAR-01',
    description: 'README Aadhaar + OTP scam example',
    input: 'URGENT: Your Aadhaar card will be deactivated today. Share OTP 4523 to reactivate: +91XXXXXXXXXX',
  },
  {
    id: 'PAR-02',
    description: 'KYC update urgency scam',
    input: 'Immediate action required: Please update your KYC for bank account now.',
  },
  {
    id: 'PAR-03',
    description: 'Government prize scam',
    input: 'Congratulations! You are the winner of a Government of India prize reward.',
  },
  {
    id: 'PAR-04',
    description: 'Aadhaar-like 12-digit pattern',
    input: 'Your reference number is 1234 5678 9012 for verification.',
  },
  {
    id: 'PAR-05',
    description: 'PAN-like pattern (documents original lowercase bug)',
    input: 'Please check ABCDE1234F status.',
  },
  {
    id: 'PAR-06',
    description: 'Clean everyday message',
    input: 'Hello, are we meeting at 5 PM near the library?',
  },
  {
    id: 'PAR-07',
    description: 'Empty string boundary',
    input: '',
  },
  {
    id: 'PAR-08',
    description: 'Newline boundary for single-line .* regex',
    input: 'Please verify\nyour kyc today',
  },
  {
    id: 'PAR-09',
    description: 'Financial message type classification',
    input: 'Your UPI payment to bank account is pending.',
  },
  {
    id: 'PAR-10',
    description: 'Identity message type classification',
    input: 'Your voter id card needs correction.',
  },
];

function runPythonOriginal(fixtures) {
  const pyCode = `
import importlib.util, json, sys
spec = importlib.util.spec_from_file_location("orig", sys.argv[1])
mod = importlib.util.module_from_spec(spec)
spec.loader.exec_module(mod)
inputs = json.loads(sys.argv[2])
out = []
for msg in inputs:
    is_fake, patterns = mod.is_fake_sms(msg)
    msg_type = mod.analyze_message_type(msg)
    out.append({"isFake": is_fake, "matchedPatterns": patterns, "messageType": msg_type})
print(json.dumps(out))
`;
  const stdout = execFileSync(
    'python3',
    ['-c', pyCode, PYTHON_SCRIPT_PATH, JSON.stringify(fixtures.map((f) => f.input))],
    { encoding: 'utf8' }
  );
  return JSON.parse(stdout);
}

test('Stage 10.2: JavaScript originalRules matches Python final_script.py across all parity fixtures', (t) => {
  if (!hasPythonSource) {
    t.skip('Original Python source not present in scratch path');
    return;
  }

  const pyResults = runPythonOriginal(PARITY_FIXTURES);
  assert.equal(pyResults.length, PARITY_FIXTURES.length);

  PARITY_FIXTURES.forEach((fixture, idx) => {
    const py = pyResults[idx];
    const js = evaluateOriginalRules(fixture.input);
    assert.equal(js.isFake, py.isFake, `${fixture.id} (${fixture.description}): isFake mismatch`);
    assert.deepEqual(
      js.matchedPatterns,
      py.matchedPatterns,
      `${fixture.id} (${fixture.description}): matchedPatterns mismatch`
    );
    assert.equal(
      js.messageType,
      py.messageType,
      `${fixture.id} (${fixture.description}): messageType mismatch`
    );
  });
});
