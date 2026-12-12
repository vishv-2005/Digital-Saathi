import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

import {
  PRINTABLE_GUIDES,
  SESSION_TIMELINE_45M,
  VERIFIED_WORKSHOPS,
  VOLUNTEER_PRINCIPLES,
  VOLUNTEER_WORKSHOP_PLANS,
} from '../communityWorkshopData.js';
import { COMMUNITY_TRANSLATIONS } from '../communityTranslations.js';
import {
  filterUpcomingWorkshops,
  getEffectiveWorkshopStatus,
  isValidHttpsUrl,
  validateWorkshopRecord,
} from '../communityWorkshopUtils.js';

const REPO_ROOT = process.cwd();

test('Stage 9.5 Integrity: production VERIFIED_WORKSHOPS contains zero fabricated events', () => {
  assert.deepEqual(VERIFIED_WORKSHOPS, []);
});

test('Stage 9.5 Lifecycle & Filtering: deterministic clock, status gating, and HTTPS validation', () => {
  const nowIso = '2026-12-15T10:00:00+05:30';
  const fixtures = [
    {
      id: 'ws-confirmed-future',
      title: { en: 'Future Workshop' },
      organizerName: 'Navrachana Community Center',
      organizerOfficialUrl: 'https://example.org/organizer',
      venueName: 'Public Library Hall',
      publicVenueAddress: 'Main Road',
      city: 'Vadodara',
      startDateTime: '2026-12-20T10:00:00+05:30',
      endDateTime: '2026-12-20T11:00:00+05:30',
      languages: ['en', 'gu'],
      topicIds: ['payments'],
      officialRegistrationUrl: 'https://example.org/register',
      feeStatus: 'unknown',
      accessibilityInformation: null,
      verificationSource: 'Faculty notice',
      verifiedAt: '2026-12-12',
      status: 'confirmed',
    },
    {
      id: 'ws-expired',
      title: { en: 'Past Workshop' },
      organizerName: 'Navrachana Community Center',
      organizerOfficialUrl: 'https://example.org/organizer',
      venueName: 'Public Library Hall',
      publicVenueAddress: 'Main Road',
      city: 'Vadodara',
      startDateTime: '2026-12-10T10:00:00+05:30',
      endDateTime: '2026-12-10T11:00:00+05:30',
      languages: ['en'],
      topicIds: ['payments'],
      officialRegistrationUrl: null,
      verificationSource: 'Faculty notice',
      verifiedAt: '2026-12-01',
      status: 'confirmed',
    },
    {
      id: 'ws-cancelled',
      title: { en: 'Cancelled Workshop' },
      organizerName: 'Navrachana Community Center',
      organizerOfficialUrl: 'https://example.org/organizer',
      venueName: 'Public Library Hall',
      publicVenueAddress: 'Main Road',
      city: 'Vadodara',
      startDateTime: '2026-12-22T10:00:00+05:30',
      endDateTime: '2026-12-22T11:00:00+05:30',
      languages: ['hi'],
      topicIds: ['smartphone'],
      officialRegistrationUrl: null,
      verificationSource: 'Faculty notice',
      verifiedAt: '2026-12-12',
      status: 'cancelled',
    },
    {
      id: 'ws-draft',
      title: { en: 'Draft Workshop' },
      organizerName: 'Navrachana Community Center',
      organizerOfficialUrl: 'https://example.org/organizer',
      venueName: 'Public Library Hall',
      publicVenueAddress: 'Main Road',
      city: 'Surat',
      startDateTime: '2026-12-22T10:00:00+05:30',
      endDateTime: '2026-12-22T11:00:00+05:30',
      languages: ['gu'],
      topicIds: ['government'],
      officialRegistrationUrl: null,
      verificationSource: 'Faculty notice',
      verifiedAt: '2026-12-12',
      status: 'draft',
    },
  ];

  assert.equal(getEffectiveWorkshopStatus(fixtures[1], nowIso), 'expired');
  const upcoming = filterUpcomingWorkshops(fixtures, {}, nowIso);
  assert.deepEqual(upcoming.map((w) => w.id), ['ws-confirmed-future']);

  assert.equal(filterUpcomingWorkshops(fixtures, { city: 'Vadodara', language: 'gu' }, nowIso).length, 1);
  assert.equal(filterUpcomingWorkshops(fixtures, { city: 'Surat' }, nowIso).length, 0);
  assert.equal(isValidHttpsUrl('http://insecure.example.org'), false);
  assert.equal(isValidHttpsUrl('https://user:pass@example.org'), false);
  assert.equal(validateWorkshopRecord(fixtures[0]).valid, true);
});

test('Stage 9.6 & 9.7: Volunteer toolkit plans, timeline, printable guides, and translations are complete', () => {
  assert.equal(SESSION_TIMELINE_45M.length, 6);
  assert.equal(VOLUNTEER_WORKSHOP_PLANS.length, 3);
  assert.ok(PRINTABLE_GUIDES.length >= 3);
  for (const lang of ['en', 'hi', 'gu']) {
    assert.ok(VOLUNTEER_PRINCIPLES[lang].length >= 6);
  }
  const enKeys = Object.keys(COMMUNITY_TRANSLATIONS.en).sort();
  assert.deepEqual(Object.keys(COMMUNITY_TRANSLATIONS.hi).sort(), enKeys);
  assert.deepEqual(Object.keys(COMMUNITY_TRANSLATIONS.gu).sort(), enKeys);
});

test('Stage 9.8 Privacy Boundary: no geolocation, camera, mic, or localStorage.clear in community-learning', () => {
  const dir = path.join(REPO_ROOT, 'src/features/elderly/community-learning');
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.js') || f.endsWith('.jsx'));
  for (const file of files) {
    const content = fs.readFileSync(path.join(dir, file), 'utf8');
    assert.equal(/getUserMedia|geolocation|localStorage\.clear\(/i.test(content), false, `Privacy violation in ${file}`);
  }
});
