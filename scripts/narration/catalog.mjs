// Render fixed narration once. Interactive exercises assemble their recorded phrases on demand.
import { narrationKey } from '../../src/utils/narrationKey.js';
import { homeCopy, homeIntroNarration } from '../../src/data/homeCopy.js';
import { getAdultCopy } from '../../src/features/adults/adultPaths.js';
import { kidsIntroNarration } from '../../src/features/kids/activityBookCopy.js';
import { GUIDE_COPY, guideNarration } from '../../src/features/elderly/guideCopy.js';
import { translations } from '../../src/data/translations.js';
import { kidsLessons } from '../../src/data/lessons.js';
import { kidsQuizzes } from '../../src/data/quizzes.js';
import { kidsArticles } from '../../src/data/articles.js';
import { activityBookCopy } from '../../src/features/kids/activityBookCopy.js';
import { ELDERLY_LESSONS, ELDERLY_QUIZ_QUESTIONS, ELDERLY_EMERGENCY_STEPS,
  UPI_SIMULATOR_SCENARIOS, SCAM_CALL_SMS_SCENARIOS, WHATSAPP_PRACTICE_TASKS } from '../../src/features/elderly/elderlyData.js';
import { ASSESSMENT_TRANSLATIONS } from '../../src/features/elderly/assessments/assessmentTranslations.js';
import { PRE_ASSESSMENT_QUESTIONS, POST_ASSESSMENT_QUESTIONS, CONFIDENCE_ITEMS } from '../../src/features/elderly/assessments/assessmentData.js';
import { getPhoneCopy } from '../../src/features/elderly/smartphone/copy.js';
import { PAYMENT_SCENARIOS } from '../../src/features/elderly/payment-learning/paymentData.js';
import { getPaymentCopy } from '../../src/features/elderly/payment-learning/paymentTranslations.js';
import { CYBER_SAFETY_SCENARIOS } from '../../src/features/elderly/cyber-safety/cyberSafetyData.js';
import { FACT_CHECK_CLAIMS } from '../../src/features/elderly/cyber-safety/factCheckData.js';
import { getCyberSafetyCopy } from '../../src/features/elderly/cyber-safety/cyberSafetyTranslations.js';

function scriptsFor(language) {
  const { kids, elderly } = translations[language];
  const g = GUIDE_COPY[language];
  const lines = new Map();
  function add(...texts) {
    for (const text of texts.filter(Boolean)) {
      const id = narrationKey(text);
      if (lines.has(id) && lines.get(id) !== text) throw Error('Narration fingerprint collision');
      lines.set(id, text);
    }
  }
  add(guideNarration(g), homeIntroNarration(homeCopy[language]), kidsIntroNarration(language, kids.heroSubtitle),
    getAdultCopy(language).intro);
  if (process.argv.includes('--intros')) return Object.fromEntries(lines);
  for (const lesson of ELDERLY_LESSONS) {
    const c = lesson[language];
    add([c.readAloud, c.steps.join('. '), c.safetyWarning].join(' '));
  }
  for (const question of ELDERLY_QUIZ_QUESTIONS) {
    const c = question[language];
    add(c.q + '. ' + c.options.map(o => o.label).join('. '));
  }
  const n = ELDERLY_QUIZ_QUESTIONS.length;
  const q = elderly.quizSection;
  for (let score = 0; score <= n; score++) {
    add(`${q.summaryTitle}. ${q.summaryScore} ${score} ${q.summaryOutOf} ${n} ${q.summaryRight} ${score >= Math.ceil(n * 0.7) ? q.encouragementHigh : q.encouragementMid}`);
  }
  add(...UPI_SIMULATOR_SCENARIOS.map(s => s[language].prompt));
  add(...SCAM_CALL_SMS_SCENARIOS.map(s => s[language].message));
  add(...WHATSAPP_PRACTICE_TASKS.map(s => s[language].title + '. ' + s[language].instruction));
  const help = elderly.helpSection;
  add([help.title, help.subtitle, ...ELDERLY_EMERGENCY_STEPS.map(s =>
    `${s.number}. ${s[language].title}. ${s[language].desc}`), help.helplineNote].join(' '));

  const a = ASSESSMENT_TRANSLATIONS[language];
  add([a.intro.heading, a.intro.body, a.intro.notExamNote, a.intro.highlights.join('. '), a.intro.privacyNoticeBody].join(' '));
  add(a.review.title + '. ' + a.review.subtitle);
  for (const questions of [PRE_ASSESSMENT_QUESTIONS, POST_ASSESSMENT_QUESTIONS]) {
    questions.forEach((item, i) => {
      const c = item.translations[language];
      add(`${a.runner.questionLabel} ${i+1} ${a.runner.ofLabel} ${questions.length}. ${c.question}. ${c.choices.map(x => x.text).join('. ')}`);
    });
  }
  for (const title of [a.confidence.titleBefore, a.confidence.titleAfter]) {
    add([title, a.confidence.subtitle, ...CONFIDENCE_ITEMS.map((item,i) =>
      `${a.confidence.itemLabel} ${i+1}: ${item.translations[language]}`)].join(' '));
  }
  const report = a.report;
  add(report.title, report.baselineOnlyNotice);
  const total = PRE_ASSESSMENT_QUESTIONS.length;
  for (let score = 0; score <= total; score++) {
    const pct = Math.round(100 * score / total);
    add(`${report.beforeLabel}: ${pct}% (${score} ${report.correctOutOf} ${total}).`,
      `${report.afterLabel}: ${pct}%.`);
  }
  for (let delta = -total; delta <= total; delta++) {
    const change = Math.round(delta * 100 / total);
    add(`${report.changeLabel}: ${change < 0 ? '−' : change > 0 ? '+' : ''}${Math.abs(change)} ${report.percentagePointsUnit}.`);
  }

  const phone = getPhoneCopy(language);
  for (const task of Object.values(phone.tasks)) add(task.objective, task.success, task.reminder);
  add(phone.recovery, phone.correct, ...Object.values(phone.instructions), ...Object.values(phone.hints));
  for (const scenario of PAYMENT_SCENARIOS) {
    const c = scenario.translations[language];
    add(c.title, c.objective, c.prompt, c.successMessage, c.hint);
  }
  add(...Object.values(getPaymentCopy(language).errors));
  for (const item of [...CYBER_SAFETY_SCENARIOS, ...FACT_CHECK_CLAIMS]) {
    const c = item.translations[language];
    add(c.title || c.claimTitle, c.objective || c.claimText, c.explanation, c.hint);
    for (const node of Object.values(item.nodes || {})) add(node.outcome?.[language]);
  }
  const fact = getCyberSafetyCopy(language).factCheck;
  add(fact.wrongClassification, fact.unsafeSharing);

  for (const lesson of kidsLessons) {
    const c = lesson[language];
    add(`${kids.lessonsSection.lessonLabel} ${lesson.number}: ${c.title}. ${c.intro}. ${c.explanation}. ${c.dos.join('. ')}. ${c.donts.join('. ')}`);
  }
  for (const group of Object.values(kidsQuizzes)) {
    for (const item of group[language].questions) add(item.q + '. ' + item.options.join('. '));
  }
  add(kids.scamSection.title + '. ' + kids.scamSection.subtitle);
  add(kids.helpSection.title + '. ' + kids.helpSection.message + ' ' +
    kids.helpSection.steps.map((s,i) => `${i+1}. ${s}`).join(' '));
  const book = activityBookCopy[language];
  add(book.message + ' ' + book.question);
  add(book.secondMessage + ' ' + book.second);
  for (const article of kidsArticles) {
    const c = article[language];
    add(`${c.title}. ${c.intro}. ${c.explanation}. ${c.safetyInstructions.join('. ')}. ${c.keyTakeaways.join('. ')}`);
  }
  if (Array.isArray(kids.dashboard?.dailyTips)) add(...kids.dashboard.dailyTips);
  return Object.fromEntries(lines);
}

console.log(JSON.stringify(Object.fromEntries(['en', 'hi', 'gu'].map(lang => [lang, scriptsFor(lang)]))));
