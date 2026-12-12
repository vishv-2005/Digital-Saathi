import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

import { VIDEO_LESSONS } from '../videoLearningData.js';
import { VIDEO_LEARNING_SOURCES, VIDEO_RIGHTS_MANIFEST } from '../videoLearningSources.js';
import { VIDEO_LEARNING_TRANSLATIONS } from '../videoLearningTranslations.js';
import { validateVideoManifest, validateWebVtt } from '../mediaValidation.js';
import {
  VIDEO_LEARNING_STORAGE_KEY,
  createDefaultVideoProgress,
  loadVideoProgress,
  resetVideoProgress,
  sanitizeVideoProgress,
  saveVideoProgress,
} from '../videoLearningProgress.js';

const REPO_ROOT = process.cwd();
const VALID_ACTIVITY_IDS = new Set([
  'lessons', 'practice', 'smartphone', 'payment', 'cyber-safety',
  'safety-checkup', 'help-now', 'government-services', 'family-safety',
]);
const VALID_LESSON_IDS = new Set(VIDEO_LESSONS.map((l) => l.lessonId));

test('Stage 9.1 & 9.4: video manifest, official sources, and rights metadata are valid', () => {
  const res = validateVideoManifest(
    VIDEO_LESSONS,
    VIDEO_LEARNING_SOURCES,
    VIDEO_RIGHTS_MANIFEST,
    VALID_ACTIVITY_IDS
  );
  assert.equal(res.valid, true, res.errors.join('; '));
  assert.equal(VIDEO_LESSONS.length, 3);
  for (const lesson of VIDEO_LESSONS) {
    assert.equal(lesson.languageVariants.en.technicalStatus, 'technical_review_passed');
    assert.equal(lesson.languageVariants.en.publicationStatus, 'human_review_pending');
    assert.equal(lesson.languageVariants.hi.technicalStatus, 'technical_review_passed');
    assert.equal(lesson.languageVariants.hi.publicationStatus, 'human_review_pending');
    assert.equal(lesson.languageVariants.gu.publicationStatus, 'script_ready_audio_pending');
  }
});

test('Stage 9.2 & 9.3: all 6 playable P0 MP4 videos, 3 posters, and 6 VTT caption files exist and pass ffprobe + VTT checks', () => {
  for (const lesson of VIDEO_LESSONS) {
    const posterPath = path.join(REPO_ROOT, 'public', lesson.posterSource);
    assert.equal(fs.existsSync(posterPath), true, `Missing poster: ${posterPath}`);

    for (const lang of ['en', 'hi']) {
      const variant = lesson.languageVariants[lang];
      const mp4Path = path.join(REPO_ROOT, 'public', variant.videoSource);
      const vttPath = path.join(REPO_ROOT, 'public', variant.captionSource);

      assert.equal(fs.existsSync(mp4Path), true, `Missing MP4: ${mp4Path}`);
      assert.equal(fs.existsSync(vttPath), true, `Missing VTT: ${vttPath}`);

      const probeJson = JSON.parse(
        execFileSync('ffprobe', [
          '-v', 'error',
          '-show_entries', 'format=duration,size',
          '-show_entries', 'stream=codec_type,codec_name,width,height',
          '-of', 'json',
          mp4Path,
        ], { encoding: 'utf8' })
      );

      const videoStream = probeJson.streams.find((s) => s.codec_type === 'video');
      const audioStream = probeJson.streams.find((s) => s.codec_type === 'audio');
      assert.ok(videoStream, `No video stream in ${mp4Path}`);
      assert.ok(audioStream, `No audio stream in ${mp4Path}`);
      assert.equal(videoStream.codec_name, 'h264');
      assert.equal(videoStream.width, 1280);
      assert.equal(videoStream.height, 720);
      assert.equal(audioStream.codec_name, 'aac');

      const actualDur = Number(probeJson.format.duration);
      assert.ok(actualDur > 30, `Duration too short in ${mp4Path}: ${actualDur}`);

      const vttText = fs.readFileSync(vttPath, 'utf8');
      const vttCheck = validateWebVtt(vttText, actualDur);
      assert.equal(vttCheck.valid, true, `VTT failed for ${vttPath}: ${vttCheck.errors.join('; ')}`);
      assert.equal(vttCheck.cueCount, 6);
    }
  }
});

test('Stage 9.7: VIDEO_LEARNING_TRANSLATIONS maintains 100% key parity across en, hi, gu', () => {
  const enKeys = Object.keys(VIDEO_LEARNING_TRANSLATIONS.en).sort();
  assert.deepEqual(Object.keys(VIDEO_LEARNING_TRANSLATIONS.hi).sort(), enKeys);
  assert.deepEqual(Object.keys(VIDEO_LEARNING_TRANSLATIONS.gu).sort(), enKeys);
});

test('Stage 9.4 & 9.8: video storage isolates sibling keys, sanitizes invalid payloads, and handles all 5 error modes', () => {
  const store = new Map([['elderly_progress', '{"completedLessons":["elderly-smartphone-01"]}']]);
  const mockStorage = {
    getItem: (k) => store.get(k) ?? null,
    setItem: (k, v) => store.set(k, v),
    removeItem: (k) => store.delete(k),
  };

  const next = {
    ...createDefaultVideoProgress(),
    reviewedLessonIds: ['vl-safe-upi', 'vl-safe-upi', 'unknown-id'],
    playbackPositions: {
      'vl-safe-upi:en': { positionSeconds: 25.5, contentVersion: 1 },
      'vl-safe-upi:hi': { positionSeconds: -10, contentVersion: 1 },
      'vl-whatsapp-calls:en': { positionSeconds: 9999, contentVersion: 1 },
    },
  };
  const saved = saveVideoProgress(mockStorage, next, VALID_LESSON_IDS, () => 74.52);
  assert.equal(saved.available, true);
  assert.deepEqual(saved.progress.reviewedLessonIds, ['vl-safe-upi']);
  assert.equal(saved.progress.playbackPositions['vl-safe-upi:en'].positionSeconds, 25.5);
  assert.equal(saved.progress.playbackPositions['vl-safe-upi:hi'], undefined);
  assert.equal(saved.progress.playbackPositions['vl-whatsapp-calls:en'].positionSeconds, 74.52);

  const resetRes = resetVideoProgress(mockStorage);
  assert.equal(resetRes.available, true);
  assert.equal(store.get(VIDEO_LEARNING_STORAGE_KEY), undefined);
  assert.ok(store.get('elderly_progress'), 'Sibling phase key must be preserved');

  // 5 storage error modes
  const errStorage = {
    getItem: () => { throw new Error('SecurityError'); },
    setItem: () => { throw new Error('QuotaExceededError'); },
    removeItem: () => { throw new Error('SecurityError'); },
  };
  assert.equal(loadVideoProgress(errStorage, VALID_LESSON_IDS).available, false);
  assert.equal(saveVideoProgress(errStorage, next, VALID_LESSON_IDS).available, false);
  assert.equal(resetVideoProgress(errStorage).available, false);

  const corruptStorage = {
    getItem: () => '{bad-json',
    setItem: () => {},
    removeItem: () => {},
  };
  assert.equal(loadVideoProgress(corruptStorage, VALID_LESSON_IDS).available, false);

  const wrongVersion = sanitizeVideoProgress({ schemaVersion: 99, reviewedLessonIds: ['vl-safe-upi'] }, VALID_LESSON_IDS);
  assert.deepEqual(wrongVersion.reviewedLessonIds, []);
});

test('Stage 9.8 Privacy Boundary: no camera, mic, geolocation, autoplay, or localStorage.clear in video-learning', () => {
  const dir = path.join(REPO_ROOT, 'src/features/elderly/video-learning');
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.js') || f.endsWith('.jsx'));
  for (const file of files) {
    const raw = fs.readFileSync(path.join(dir, file), 'utf8');
    const codeOnly = raw.replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, '');
    assert.equal(/getUserMedia|geolocation\.getCurrentPosition|localStorage\.clear\(|autoPlay/i.test(codeOnly), false, `Privacy/safety violation in ${file}`);
  }
});
