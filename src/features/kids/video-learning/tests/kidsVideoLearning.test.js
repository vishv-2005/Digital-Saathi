import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

import { KIDS_VIDEO_LESSONS, KIDS_VIDEO_TOPICS } from '../kidsVideoData.js';
import { KIDS_VIDEO_SCRIPTS } from '../kidsVideoScripts.js';
import { KIDS_VIDEO_SOURCES } from '../kidsVideoSources.js';
import {
  KIDS_VIDEO_STORAGE_KEY,
  loadKidsVideoProgress,
  resetKidsVideoProgress,
  saveKidsVideoProgress,
} from '../kidsVideoProgress.js';
import { VIDEO_LEARNING_STORAGE_KEY } from '../../../elderly/video-learning/videoLearningProgress.js';
import { VIDEO_LEARNING_TRANSLATIONS } from '../../../../components/video-learning/videoLearningCopy.js';

const VALID_LESSON_IDS = new Set(KIDS_VIDEO_LESSONS.map((l) => l.lessonId));
const VALID_TOPIC_IDS = new Set(KIDS_VIDEO_TOPICS.map((t) => t.id));
const VALID_PRACTICE_IDS = new Set(['games', 'smartphone', 'payment', 'scam', 'adventure']);
const VALID_SOURCE_IDS = new Set(KIDS_VIDEO_SOURCES.map((s) => s.sourceId));

function makeStorage() {
  const map = new Map();
  return {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => map.set(k, String(v)),
    removeItem: (k) => map.delete(k),
  };
}

test('Kids video manifest covers all 8 lessons with unique ids and valid references', () => {
  assert.equal(KIDS_VIDEO_LESSONS.length, 8);
  assert.equal(new Set(KIDS_VIDEO_LESSONS.map((l) => l.lessonId)).size, 8);

  for (const lesson of KIDS_VIDEO_LESSONS) {
    assert.ok(VALID_TOPIC_IDS.has(lesson.topicId), `bad topic in ${lesson.lessonId}`);
    assert.ok(VALID_PRACTICE_IDS.has(lesson.practiceActivityId), `bad practice in ${lesson.lessonId}`);
    for (const sid of lesson.sourceIds) {
      assert.ok(VALID_SOURCE_IDS.has(sid), `bad source ${sid} in ${lesson.lessonId}`);
    }
    for (const lang of ['en', 'hi', 'gu']) {
      assert.ok(lesson.titleByLanguage[lang], `missing title ${lesson.lessonId}:${lang}`);
      assert.ok(lesson.descriptionByLanguage[lang], `missing description ${lesson.lessonId}:${lang}`);
      assert.ok(lesson.transcripts[lang]?.length > 0, `missing transcript ${lesson.lessonId}:${lang}`);
      assert.equal(lesson.languageVariants[lang].transcriptId, `tr-kv-${lesson.lessonId.replace('kv-', '')}-${lang}`);
    }
  }
});

test('Every Kids variant is either script-pending or backed by real media files', () => {
  const repoRoot = process.cwd();
  for (const lesson of KIDS_VIDEO_LESSONS) {
    for (const lang of ['en', 'hi', 'gu']) {
      const variant = lesson.languageVariants[lang];
      if (variant.videoSource) {
        assert.ok(fs.existsSync(path.join(repoRoot, 'public', variant.videoSource)), `missing video ${variant.videoSource}`);
        assert.ok(fs.existsSync(path.join(repoRoot, 'public', variant.captionSource)), `missing captions ${variant.captionSource}`);
        assert.equal(variant.technicalStatus, 'technical_review_passed');
        assert.ok(variant.durationSeconds > 0);
      } else {
        assert.equal(variant.videoSource, null);
        assert.equal(variant.technicalStatus, 'script_ready_audio_pending');
      }
    }
  }
});

test('Authored scripts cover all 8 lessons with 6 scenes in each language', () => {
  assert.equal(Object.keys(KIDS_VIDEO_SCRIPTS).length, 8);
  for (const lessonId of Object.keys(KIDS_VIDEO_SCRIPTS)) {
    for (const lang of ['en', 'hi', 'gu']) {
      const scenes = KIDS_VIDEO_SCRIPTS[lessonId][lang];
      assert.equal(scenes.length, 6, `lesson ${lessonId}:${lang} should have 6 scenes`);
      for (const scene of scenes) {
        assert.ok(scene.text.length > 0);
        assert.ok(scene.seconds >= 5);
      }
    }
  }
});

test('Kids video progress is isolated from Kids and Elderly storage keys', () => {
  const storage = makeStorage();
  storage.setItem('digital_saathi_khj227_kids_progress', '{"stars":5}');
  storage.setItem(VIDEO_LEARNING_STORAGE_KEY, '{"schemaVersion":1}');

  const firstId = KIDS_VIDEO_LESSONS[0].lessonId;
  const saved = saveKidsVideoProgress(
    storage,
    { schemaVersion: 1, reviewedLessonIds: [firstId, 'not-a-lesson'], reviewedTranscriptIds: [], playbackPositions: {} },
    VALID_LESSON_IDS
  );

  assert.equal(saved.available, true);
  assert.deepEqual(saved.progress.reviewedLessonIds, [firstId]);
  assert.ok(storage.getItem(KIDS_VIDEO_STORAGE_KEY));
  assert.equal(storage.getItem('digital_saathi_khj227_kids_progress'), '{"stars":5}');
  assert.equal(storage.getItem(VIDEO_LEARNING_STORAGE_KEY), '{"schemaVersion":1}');

  const loaded = loadKidsVideoProgress(storage, VALID_LESSON_IDS);
  assert.deepEqual(loaded.progress.reviewedLessonIds, [firstId]);

  resetKidsVideoProgress(storage);
  assert.equal(storage.getItem(KIDS_VIDEO_STORAGE_KEY), null);
  assert.equal(storage.getItem('digital_saathi_khj227_kids_progress'), '{"stars":5}');
  assert.equal(storage.getItem(VIDEO_LEARNING_STORAGE_KEY), '{"schemaVersion":1}');
});

test('Kids video progress handles missing storage and bad JSON', () => {
  assert.equal(loadKidsVideoProgress(null, VALID_LESSON_IDS).available, false);

  const storage = makeStorage();
  storage.setItem(KIDS_VIDEO_STORAGE_KEY, '{not json');
  const res = loadKidsVideoProgress(storage, VALID_LESSON_IDS);
  assert.equal(res.available, false);
  assert.deepEqual(res.progress.reviewedLessonIds, []);
});

test('Video learning copy has key parity across English, Hindi and Gujarati', () => {
  const keys = (obj) => Object.keys(obj).sort();
  assert.deepEqual(keys(VIDEO_LEARNING_TRANSLATIONS.hi), keys(VIDEO_LEARNING_TRANSLATIONS.en));
  assert.deepEqual(keys(VIDEO_LEARNING_TRANSLATIONS.gu), keys(VIDEO_LEARNING_TRANSLATIONS.en));
});
