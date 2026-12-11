import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  ASSISTANCE_SOURCES,
  OFFICIAL_HELPLINES,
  isAllowedOfficialUrl,
} from '../assistanceSources.js';
import { INCIDENT_CATEGORIES, routeIncident } from '../incidentRouting.js';
import { ASSISTANCE_TRANSLATIONS } from '../assistanceTranslations.js';
import { GOVERNMENT_SERVICES } from '../government-services/governmentServicesData.js';
import { FAMILY_SCENARIOS } from '../family-safety/familySafetyData.js';
import {
  ASSISTANCE_STORAGE_KEY,
  emptyAssistanceProgress,
  loadAssistanceProgress,
  resetAssistanceProgress,
  sanitizeAssistanceProgress,
  saveAssistanceCompletion,
} from '../progress/assistanceProgress.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ASSISTANCE_DIR = path.resolve(__dirname, '..');

function collectKeys(obj, prefix = '') {
  const keys = [];
  for (const [k, v] of Object.entries(obj)) {
    const p = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      keys.push(...collectKeys(v, p));
    } else {
      keys.push(p);
    }
  }
  return keys.sort();
}

test('Stage 8.1 Sources & Allowlist: rejects lookalike domains, embedded credentials, and non-HTTPS', () => {
  assert.equal(OFFICIAL_HELPLINES.emergency112, '112');
  assert.equal(OFFICIAL_HELPLINES.cyberFraud1930, '1930');
  for (const src of ASSISTANCE_SOURCES) {
    assert.equal(src.verificationStatus, 'verified');
    assert.ok(isAllowedOfficialUrl(src.officialUrl), `Expected allowlisted URL: ${src.officialUrl}`);
  }
  assert.equal(isAllowedOfficialUrl('https://cybercrime.gov.in.evil.com/'), false);
  assert.equal(isAllowedOfficialUrl('https://user:pass@cybercrime.gov.in/'), false);
  assert.equal(isAllowedOfficialUrl('http://cybercrime.gov.in/'), false);
  assert.equal(isAllowedOfficialUrl('javascript:alert(1)'), false);
});

test('Stage 8.3 Incident Routing: physical danger never suppressed, financial loss routes to bank+1930+portal, lost phone distinguishes SIM vs CEIR', () => {
  assert.equal(INCIDENT_CATEGORIES.length, 8);

  const fraud = routeIncident({ incidentId: 'financial-fraud', financialLoss: 'yes', immediatePhysicalDanger: 'yes' });
  assert.ok(fraud.immediateActions.includes('call-112-physical-safety'));
  assert.ok(fraud.immediateActions.includes('contact-own-bank'));
  assert.ok(fraud.immediateActions.includes('call-1930-report'));
  assert.ok(fraud.immediateActions.includes('report-cybercrime-portal'));

  const msgOnly = routeIncident({ incidentId: 'suspicious-call-msg', financialLoss: 'no' });
  assert.ok(msgOnly.relevantOfficialResourceIds.includes('sanchar-saathi-chakshu'));

  const lostAndroid = routeIncident({ incidentId: 'lost-phone', deviceType: 'android' });
  assert.ok(lostAndroid.immediateActions.includes('contact-telecom-sim-block'));
  assert.ok(lostAndroid.followUpActions.includes('file-police-and-ceir'));
  assert.ok(lostAndroid.relevantOfficialResourceIds.includes('google-find-hub'));

  const unknown = routeIncident({ incidentId: 'invalid-id' });
  assert.equal(unknown.incidentId, 'not-sure');
  assert.ok(unknown.immediateActions.length > 0);
});

test('Stage 8.4 & 8.5 Data & Translations: DigiLocker, UMANG, myScheme, Family Safety, and 100% translation parity', () => {
  assert.equal(GOVERNMENT_SERVICES.length, 3);
  assert.equal(FAMILY_SCENARIOS.length, 2);
  const enKeys = collectKeys(ASSISTANCE_TRANSLATIONS.en);
  assert.deepEqual(collectKeys(ASSISTANCE_TRANSLATIONS.hi), enKeys);
  assert.deepEqual(collectKeys(ASSISTANCE_TRANSLATIONS.gu), enKeys);
});

test('Stage 8.6 Storage: isolates earlier keys, deduplicates, handles errors, and resets cleanly', () => {
  const map = new Map([['digital_saathi_khj227_elderly_safety_checkup_v1', '{"schemaVersion":1}']]);
  const storage = {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => map.set(k, String(v)),
    removeItem: (k) => map.delete(k),
  };

  const r1 = saveAssistanceCompletion(storage, emptyAssistanceProgress(), 'government', 'gs-digilocker-01');
  const r2 = saveAssistanceCompletion(storage, r1.progress, 'government', 'gs-digilocker-01');
  assert.deepEqual(r2.progress.completedGovernmentTaskIds, ['gs-digilocker-01']);

  const reset = resetAssistanceProgress(storage);
  assert.equal(reset.available, true);
  assert.equal(storage.getItem(ASSISTANCE_STORAGE_KEY), null);
  assert.ok(storage.getItem('digital_saathi_khj227_elderly_safety_checkup_v1'));

  const failStorage = {
    getItem: () => { throw new DOMException('Blocked', 'SecurityError'); },
    setItem: () => { throw new DOMException('Full', 'QuotaExceededError'); },
    removeItem: () => { throw new DOMException('Denied', 'SecurityError'); },
  };
  assert.equal(loadAssistanceProgress(failStorage).available, false);
  assert.equal(resetAssistanceProgress(failStorage).warning, true);
  assert.deepEqual(sanitizeAssistanceProgress({ schemaVersion: 1, completedGovernmentTaskIds: ['bad-id'] }), emptyAssistanceProgress());
});

test('Stage 8.8 Privacy Boundary: no password inputs, geolocation, contacts, or localStorage.clear', () => {
  const files = fs
    .readdirSync(ASSISTANCE_DIR, { recursive: true })
    .filter((f) => /\.(js|jsx)$/.test(f) && !f.startsWith('tests/'));

  const forbidden = [
    /type=["']password["']/i,
    /navigator\.geolocation/i,
    /navigator\.contacts/i,
    /localStorage\.clear\s*\(/,
    /\beval\s*\(/,
  ];
  for (const rel of files) {
    const content = fs.readFileSync(path.join(ASSISTANCE_DIR, rel), 'utf8');
    for (const pat of forbidden) {
      assert.equal(pat.test(content), false, `Forbidden pattern ${pat} found in ${rel}`);
    }
  }
});
