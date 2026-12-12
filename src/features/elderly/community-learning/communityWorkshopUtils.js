/**
 * Deterministic workshop validation, lifecycle, and filtering utilities.
 * Uses Asia/Kolkata timezone awareness and an injected `now` clock for deterministic testing.
 */

export const VALID_WORKSHOP_STATUSES = new Set([
  'draft',
  'pending_verification',
  'confirmed',
  'cancelled',
  'expired',
  'postponed',
  'withdrawn',
]);

export function isValidHttpsUrl(url) {
  if (typeof url !== 'string' || !url.trim()) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' && !parsed.username && !parsed.password;
  } catch {
    return false;
  }
}

export function validateWorkshopRecord(record) {
  const errors = [];
  if (!record || typeof record !== 'object') {
    return { valid: false, errors: ['Record is not an object'] };
  }
  if (!record.id || typeof record.id !== 'string') errors.push('Missing id');
  if (!record.organizerName || typeof record.organizerName !== 'string') errors.push('Missing organizerName');
  if (!isValidHttpsUrl(record.organizerOfficialUrl)) errors.push('Invalid organizerOfficialUrl');
  if (!record.venueName || !record.publicVenueAddress || !record.city) errors.push('Missing public venue details');
  if (!record.verificationSource || !record.verifiedAt) errors.push('Missing verification evidence');
  if (!VALID_WORKSHOP_STATUSES.has(record.status)) errors.push('Invalid status');

  const startMs = Date.parse(record.startDateTime);
  const endMs = Date.parse(record.endDateTime);
  if (!Number.isFinite(startMs) || !Number.isFinite(endMs) || endMs <= startMs) {
    errors.push('Invalid startDateTime/endDateTime');
  }
  if (record.officialRegistrationUrl !== null && record.officialRegistrationUrl !== undefined) {
    if (!isValidHttpsUrl(record.officialRegistrationUrl)) {
      errors.push('Invalid officialRegistrationUrl');
    }
  }
  return { valid: errors.length === 0, errors };
}

export function getEffectiveWorkshopStatus(record, nowIso) {
  if (!record || !VALID_WORKSHOP_STATUSES.has(record.status)) return 'draft';
  if (record.status !== 'confirmed') return record.status;
  const nowMs = Date.parse(nowIso);
  const endMs = Date.parse(record.endDateTime);
  if (Number.isFinite(nowMs) && Number.isFinite(endMs) && endMs <= nowMs) {
    return 'expired';
  }
  return 'confirmed';
}

export function filterUpcomingWorkshops(workshops, filters = {}, nowIso = new Date().toISOString()) {
  if (!Array.isArray(workshops)) return [];
  const cityFilter = (filters.city || '').trim().toLowerCase();
  const langFilter = (filters.language || '').trim().toLowerCase();
  const topicFilter = (filters.topicId || '').trim().toLowerCase();

  return workshops.filter((w) => {
    const check = validateWorkshopRecord(w);
    if (!check.valid) return false;
    if (getEffectiveWorkshopStatus(w, nowIso) !== 'confirmed') return false;
    if (cityFilter && cityFilter !== 'all' && (w.city || '').toLowerCase() !== cityFilter) return false;
    if (langFilter && langFilter !== 'all' && !(w.languages || []).map((l) => l.toLowerCase()).includes(langFilter)) {
      return false;
    }
    if (topicFilter && topicFilter !== 'all' && !(w.topicIds || []).map((t) => t.toLowerCase()).includes(topicFilter)) {
      return false;
    }
    return true;
  });
}
