/**
 * Validation helpers for Video Learning manifests and WebVTT caption files.
 */

const VTT_TIME_RE = /^(\d{2}):(\d{2}):(\d{2})\.(\d{3})$/;

export function parseVttTimestamp(ts) {
  if (typeof ts !== 'string') return null;
  const m = ts.trim().match(VTT_TIME_RE);
  if (!m) return null;
  const hrs = Number(m[1]);
  const mins = Number(m[2]);
  const secs = Number(m[3]);
  const ms = Number(m[4]);
  if (mins >= 60 || secs >= 60) return null;
  return hrs * 3600 + mins * 60 + secs + ms / 1000;
}

export function validateWebVtt(vttText, maxDurationSeconds = null, toleranceSeconds = 0.5) {
  const errors = [];
  if (typeof vttText !== 'string' || !vttText.trim().startsWith('WEBVTT')) {
    return { valid: false, cueCount: 0, errors: ['Missing WEBVTT header'] };
  }
  const lines = vttText.replace(/\r\n/g, '\n').split('\n');
  let cueCount = 0;
  let lastEnd = -1;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line.includes('-->')) continue;
    const parts = line.split('-->');
    if (parts.length !== 2) {
      errors.push(`Malformed cue timing at line ${i + 1}`);
      continue;
    }
    const start = parseVttTimestamp(parts[0]);
    const end = parseVttTimestamp(parts[1].trim().split(/\s+/)[0]);
    if (start === null || end === null) {
      errors.push(`Invalid timestamp format at line ${i + 1}`);
      continue;
    }
    if (start >= end) {
      errors.push(`Cue start >= end at line ${i + 1}`);
    }
    if (start < lastEnd - 0.01) {
      errors.push(`Overlapping cue at line ${i + 1}`);
    }
    if (typeof maxDurationSeconds === 'number' && end > maxDurationSeconds + toleranceSeconds) {
      errors.push(`Cue end (${end}s) exceeds media duration (${maxDurationSeconds}s) at line ${i + 1}`);
    }
    lastEnd = end;
    cueCount += 1;
  }

  if (cueCount === 0) {
    errors.push('No caption cues found');
  }
  return { valid: errors.length === 0, cueCount, errors };
}

export function validateVideoManifest(lessons, sourcesList, rightsManifest, validActivityIds) {
  const errors = [];
  const lessonIds = new Set();
  const sourceIds = new Set((sourcesList || []).map((s) => s.sourceId));
  const activitySet = validActivityIds instanceof Set ? validActivityIds : new Set(validActivityIds || []);

  if (!Array.isArray(lessons) || lessons.length === 0) {
    return { valid: false, errors: ['Lessons list is empty'] };
  }

  for (const lesson of lessons) {
    if (!lesson.lessonId || lessonIds.has(lesson.lessonId)) {
      errors.push(`Duplicate or missing lessonId: ${lesson.lessonId}`);
    }
    lessonIds.add(lesson.lessonId);

    for (const sid of lesson.sourceIds || []) {
      if (!sourceIds.has(sid)) {
        errors.push(`Unknown sourceId ${sid} in ${lesson.lessonId}`);
      }
    }

    if (!activitySet.has(lesson.practiceActivityId)) {
      errors.push(`Invalid practiceActivityId ${lesson.practiceActivityId} in ${lesson.lessonId}`);
    }

    for (const lang of ['en', 'hi', 'gu']) {
      if (!lesson.titleByLanguage?.[lang] || !lesson.descriptionByLanguage?.[lang]) {
        errors.push(`Missing localized title/description for ${lesson.lessonId}:${lang}`);
      }
      const variant = lesson.languageVariants?.[lang];
      if (!variant) {
        errors.push(`Missing variant ${lang} in ${lesson.lessonId}`);
        continue;
      }
      if (!rightsManifest?.[variant.rightsManifestId]) {
        errors.push(`Missing rights manifest ${variant.rightsManifestId} in ${lesson.lessonId}:${lang}`);
      }
      if (variant.technicalStatus === 'technical_review_passed' || variant.publicationStatus === 'approved' || variant.publicationStatus === 'published') {
        if (!variant.videoSource || !variant.captionSource || !variant.durationSeconds || !variant.fileSizeBytes) {
          errors.push(`Playable variant ${lesson.lessonId}:${lang} missing required media metadata`);
        }
      }
    }
  }

  return { valid: errors.length === 0, errors };
}
