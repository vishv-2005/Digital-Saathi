import { kidsLessons } from '../../data/lessons';
import { VIDEO_LESSONS } from '../elderly/video-learning/videoLearningData';
import { VIDEO_LEARNING_TRANSLATIONS } from '../elderly/video-learning/videoLearningTranslations';
import { findWomenLesson } from '../women/learn/womenLearnData';
import shortLessons from './shortLessons.json' with { type: 'json' };
import shortDurations from './shortVideoDurations.json';

const languages = {
  en: {
    name: 'English', speedOptions: ['Slow', 'Normal', 'Fast'], theory: 'Read the full lesson',
    notesHeading: 'Lesson notes', hideTranscript: 'Hide lesson notes', errorBody: 'Try again or read the lesson below.',
  },
  hi: {
    name: 'हिन्दी', speedOptions: ['धीमी', 'सामान्य', 'तेज़'], theory: 'पूरा पाठ पढ़ें',
    notesHeading: 'पाठ की जानकारी', hideTranscript: 'पाठ की जानकारी छिपाएँ', errorBody: 'फिर कोशिश करें या नीचे दिया पाठ पढ़ें।',
  },
  gu: {
    name: 'ગુજરાતી', speedOptions: ['ધીમી', 'સામાન્ય', 'ઝડપી'], theory: 'પૂરો પાઠ વાંચો',
    notesHeading: 'પાઠની માહિતી', hideTranscript: 'પાઠની માહિતી છુપાવો', errorBody: 'ફરી પ્રયાસ કરો અથવા નીચેનો પાઠ વાંચો.',
  },
};

export const kidsVideoTitles = {
  en: 'Watch online safety stories',
  hi: 'ऑनलाइन सुरक्षा की कहानियाँ देखें',
  gu: 'ઑનલાઇન સુરક્ષાની વાર્તાઓ જુઓ',
};

export const videoCategories = {
  phone: ['Smartphone basics', 'स्मार्टफ़ोन की बुनियाद', 'સ્માર્ટફોનની મૂળભૂત માહિતી'],
  social: ['Social media safety', 'सोशल मीडिया सुरक्षा', 'સોશિયલ મીડિયા સુરક્ષા'],
  internet: ['Internet fundamentals', 'इंटरनेट की बुनियाद', 'ઇન્ટરનેટની મૂળભૂત માહિતી'],
  gaming: ['Online gaming safety', 'ऑनलाइन गेमिंग सुरक्षा', 'ઑનલાઇન ગેમિંગ સુરક્ષા'],
  cyber: ['Cyber safety', 'साइबर सुरक्षा', 'સાયબર સુરક્ષા'],
  ai: ['AI awareness', 'ए आई की समझ', 'એ આઈની સમજ'],
  payments: ['Digital payment awareness', 'डिजिटल भुगतान की समझ', 'ડિજિટલ ચુકવણીની સમજ'],
  services: ['Government digital services', 'सरकारी डिजिटल सेवाएँ', 'સરકારી ડિજિટલ સેવાઓ'],
  abuse: ['Harassment and image abuse', 'उत्पीड़न और तस्वीरों का दुरुपयोग', 'સતામણી અને તસવીરોનો દુરુપયોગ'],
  privacy: ['Identity and privacy', 'पहचान और निजता', 'ઓળખ અને ગોપનીયતા'],
  scams: ['Scams and payments', 'घोटाले और भुगतान', 'છેતરપિંડી અને ચુકવણી'],
  reporting: ['Reporting and support', 'रिपोर्ट और सहायता', 'ફરિયાદ અને સહાય'],
};

export function getCategoryLabel(topic, lang) {
  return videoCategories[topic]?.[Math.max(0, ['en', 'hi', 'gu'].indexOf(lang))];
}

export function getVideoCopy(language) {
  const extra = {
    en: ['Explore by category', 'videos', 'Watch video'],
    hi: ['विषय चुनें', 'वीडियो', 'वीडियो देखें'],
    gu: ['વિષય પસંદ કરો', 'વિડિયો', 'વિડિયો જુઓ'],
  }[language] || ['Explore by category', 'videos', 'Watch video'];
  return {
    ...VIDEO_LEARNING_TRANSLATIONS[language], ...languages[language],
    categoriesHeading: extra[0], videoCount: extra[1], showVideo: extra[2],
  };
}

function localVideo(asset, lang) {
  return {
    poster: `videos/lessons/${asset}.webp`,
    variant: {
      videoSource: `videos/lessons/${asset}-${lang}.mp4`,
      captionSource: `videos/lessons/${asset}-${lang}.vtt`,
      captionLang: lang,
      captionLabel: languages[lang].name,
      durationSeconds: 30,
    },
  };
}

export const kidsVideoIds = [2, 5, 6];
const kidsExistingTopics = { 2: 'social', 5: 'cyber', 6: 'gaming' };
const kidsPracticeLinks = {
  2: '?section=kids-play&tab=games&game=safe-unsafe',
  5: '?section=kids-quiz',
  6: '?section=kids-play&tab=adventure',
};

const kidsShortPractice = {
  'phone-lock': '?section=kids-play&tab=smartphone',
  'app-permissions': '?section=kids-play&tab=smartphone',
  'web-basics': '?section=kids-learn&lesson=1',
  'ai-check': '?section=kids-play&tab=games&game=safe-unsafe',
  passwords: '?section=kids-play&tab=games&game=password',
  'fake-links': '?section=kids-play&tab=games&game=real-fake',
  'game-friends': '?section=kids-play&tab=adventure',
  'upi-qr': '?section=kids-play&tab=payment',
  'payment-codes': '?section=kids-play&tab=payment',
};

function shortVideo(lesson, lang, topic, practiceTo) {
  const [title, ...notes] = lesson[lang];
  const asset = `videos/short-lessons/${lesson.id}-${lang}`;
  return {
    id: lesson.id, title, topic, notes, summary: notes[0], practiceTo,
    poster: `${asset}.webp`,
    variant: {
      videoSource: `${asset}.mp4`, captionSource: `${asset}.vtt`,
      captionLang: lang, captionLabel: languages[lang].name, durationSeconds: shortDurations[lesson.id][lang],
    },
  };
}

export function kidsVideoLessons(lang) {
  const existing = kidsVideoIds.map(id => {
    const { title, intro, explanation, examples } = kidsLessons.find(lesson => lesson.id === id)[lang];
    return {
      id: String(id),
      topic: kidsExistingTopics[id],
      title,
      summary: intro,
      notes: [explanation, examples[0]],
      theoryTo: `?section=kids-learn&lesson=${id}`,
      practiceTo: kidsPracticeLinks[id],
      helpTo: id === 5 ? '?section=kids-help' : undefined,
      ...localVideo(id, lang),
    };
  });
  const added = shortLessons.filter(lesson => !['women', 'adult'].includes(lesson.topic)).map(lesson =>
    shortVideo(lesson, lang, lesson.topic,
      kidsShortPractice[lesson.id] || (lesson.topic === 'services' ? '?section=kids-services' : undefined))
  );
  return [...existing, ...added];
}

const safeUpiMedia = VIDEO_LESSONS.find(lesson => lesson.lessonId === 'vl-safe-upi');
const womenVideos = [
  ['social-media-privacy', 'social-media-privacy-04', 'digital-rights-emerging-scams-02', 'scenario-fake-profile', 'privacy'],
  ['upi-banking-fraud', 'upi-banking-fraud-01', safeUpiMedia.lessonId, 'scenario-upi-collect', 'scams'],
  ['cybercrime-response', 'cybercrime-response-04', 'sextortion', 'scenario-image-threat', 'abuse'],
];

export const womenVideoIds = womenVideos.map(([, lesson]) => lesson);

const womenShortTopics = {
  harassment: ['abuse', 'scenario-image-threat'],
  deepfakes: ['abuse', 'scenario-image-threat'],
  impersonation: ['privacy', 'scenario-fake-profile'],
  'job-scams': ['scams', 'scenario-job-fee'],
  'dating-grooming': ['scams', 'scenario-fake-profile'],
  'digital-surveillance': ['privacy', 'scenario-screen-share'],
  'cybercrime-reporting': ['reporting', 'scenario-clicked-link'],
};

export function adultVideoLessons(lang) {
  const existing = womenVideos.map(([module, id, asset, scenario, topic]) => {
    const lesson = findWomenLesson(module, id, lang);
    const practiceTo = `?view=practice&scenario=${scenario}`;
    const theoryTo = `?view=learn&module=${module}&lesson=${id}`;
    if (asset === 'sextortion') {
      return {
        ...shortVideo(shortLessons.find(item => item.id === asset), lang, topic, practiceTo),
        id, theoryTo, helpTo: '?view=help&guide=image-blackmail',
      };
    }
    const media = asset === safeUpiMedia.lessonId
      ? { poster: safeUpiMedia.posterSource, variant: safeUpiMedia.languageVariants[lang] }
      : localVideo(asset, lang);
    return {
      id,
      topic,
      title: lesson.title,
      summary: lesson.summary,
      notes: lesson.transcript,
      theoryTo,
      practiceTo,
      ...media,
    };
  });
  const added = shortLessons.filter(lesson => womenShortTopics[lesson.id]).map(lesson => {
    const [topic, scenario] = womenShortTopics[lesson.id];
    const video = shortVideo(lesson, lang, topic, scenario ? `?view=practice&scenario=${scenario}` : undefined);
    return lesson.id === 'cybercrime-reporting' ? { ...video, helpTo: '?view=help' } : video;
  });
  const newTopics = shortLessons.filter(lesson => lesson.topic === 'adult').map(lesson => ({
    ...shortVideo(lesson, lang, lesson.id === 'teen-private-chats' ? 'privacy' : 'scams',
      `?view=practice&lesson=${lesson.id}`),
    theoryTo: `?view=learn&lesson=${lesson.id}`,
  }));
  return [...newTopics, ...added, ...existing];
}
