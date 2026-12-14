/**
 * Kids Video Learning manifest.
 * One video lesson per Kids lesson (8 total). Transcripts come from the
 * authored scripts in kidsVideoScripts.js (en/hi/gu). Video media is generated
 * separately into public/videos/kids/; until a language variant has a
 * videoSource it renders as a written guide.
 */
import { kidsLessons } from '../../../data/lessons.js';
import { KIDS_VIDEO_SCRIPTS } from './kidsVideoScripts.js';
import { KIDS_VIDEO_MEDIA } from './kidsVideoMedia.js';

export const KIDS_VIDEO_TOPICS = [
  { id: 'smart-start', label: { en: 'Smart Start', hi: 'स्मार्ट शुरुआत', gu: 'સ્માર્ટ શરૂઆત' } },
  { id: 'stay-private', label: { en: 'Stay Private', hi: 'निजी रहें', gu: 'ખાનગી રહો' } },
  { id: 'kind-online', label: { en: 'Safe & Kind Online', hi: 'ऑनलाइन सुरक्षित', gu: 'ઓનલાઇન સુરક્ષિત' } },
  { id: 'get-help', label: { en: 'Get Help', hi: 'मदद लें', gu: 'મદદ લો' } },
];

const TOPIC_BY_INDEX = [
  'smart-start',
  'smart-start',
  'stay-private',
  'stay-private',
  'kind-online',
  'kind-online',
  'kind-online',
  'get-help',
];

const PRACTICE_BY_INDEX = [
  'smartphone',
  'scam',
  'games',
  'scam',
  'adventure',
  'adventure',
  'smartphone',
  'games',
];

const PRACTICE_LABEL = {
  en: 'Practise this topic',
  hi: 'इस विषय का अभ्यास करें',
  gu: 'આ વિષયની પ્રેક્ટિસ કરો',
};

// One distinct illustration per lesson, in Kids lesson order.
const POSTER_BY_INDEX = [
  'internet-explorer.svg',
  'personal-information.svg',
  'strong-passwords.svg',
  'safe-communication.svg',
  'fake-messages.svg',
  'online-scams.svg',
  'ask-for-help.svg',
  'digital-safety.svg',
];

const CAPTION_LABEL = { en: 'English', hi: 'हिन्दी', gu: 'ગુજરાતી' };

function buildVariant(lang, lesson) {
  const lessonId = `kv-${lesson.id}`;
  const media = KIDS_VIDEO_MEDIA[`${lessonId}:${lang}`];
  return {
    language: lang,
    videoSource: media?.videoSource || null,
    captionSource: media?.captionSource || null,
    captionLang: lang,
    captionLabel: CAPTION_LABEL[lang],
    transcriptId: `tr-kv-${lesson.id}-${lang}`,
    durationSeconds: media?.durationSeconds ?? null,
    fileSizeBytes: media?.fileSizeBytes ?? null,
    codec: media ? 'H.264 / AAC' : null,
    resolution: media ? '1280x720' : null,
    technicalStatus: media ? 'technical_review_passed' : 'script_ready_audio_pending',
    narrationStatus: 'pending',
    publicationStatus: media ? 'published' : 'script_ready',
  };
}

function buildTranscripts(script) {
  const out = {};
  for (const lang of ['en', 'hi', 'gu']) {
    out[lang] = (script?.[lang] || []).map((scene) => ({
      sceneId: scene.sceneId,
      heading: scene.heading,
      visual: scene.visual,
      text: scene.text,
      tone: scene.tone,
      seconds: scene.seconds,
    }));
  }
  return out;
}

export function getScriptDurationSeconds(script, lang) {
  return (script?.[lang] || []).reduce((total, scene) => total + scene.seconds, 0);
}

export const KIDS_VIDEO_LESSONS = kidsLessons.map((lesson, index) => {
  const script = KIDS_VIDEO_SCRIPTS[lesson.id];
  return {
    lessonId: `kv-${lesson.id}`,
    contentVersion: 1,
    topicId: TOPIC_BY_INDEX[index] || 'smart-start',
    icon: lesson.icon,
    practiceActivityId: PRACTICE_BY_INDEX[index] || 'games',
    practiceLabel: PRACTICE_LABEL,
    sourceIds: ['kids-cybercrime', 'kids-cyberswachhta'],
    titleByLanguage: {
      en: lesson.en.title,
      hi: lesson.hi.title,
      gu: lesson.gu.title,
    },
    descriptionByLanguage: {
      en: lesson.en.intro,
      hi: lesson.hi.intro,
      gu: lesson.gu.intro,
    },
    posterSource: `images/kids/video/${POSTER_BY_INDEX[index] || 'digital-safety.svg'}`,
    languageVariants: {
      en: buildVariant('en', lesson),
      hi: buildVariant('hi', lesson),
      gu: buildVariant('gu', lesson),
    },
    transcripts: buildTranscripts(script),
  };
});
