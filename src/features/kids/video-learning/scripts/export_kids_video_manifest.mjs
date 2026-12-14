/**
 * Exports the authored Kids video scripts to JSON for the Python media builder.
 * Usage: node src/features/kids/video-learning/scripts/export_kids_video_manifest.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { kidsLessons } from '../../../../data/lessons.js';
import { KIDS_VIDEO_SCRIPTS } from '../kidsVideoScripts.js';

const here = path.dirname(fileURLToPath(import.meta.url));

const manifest = {
  lessons: kidsLessons.map((lesson) => ({
    lessonNumber: lesson.number,
    lessonId: `kv-${lesson.id}`,
    title: { en: lesson.en.title, hi: lesson.hi.title, gu: lesson.gu.title },
    scenes: KIDS_VIDEO_SCRIPTS[lesson.id],
  })),
};

fs.writeFileSync(
  path.join(here, 'kids_video_manifest.json'),
  JSON.stringify(manifest, null, 2)
);
console.log(`Wrote manifest for ${manifest.lessons.length} lessons.`);
