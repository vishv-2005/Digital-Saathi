// Page narration for the Women portal. Elderly pages read short scripts built
// from their copy; these builders do the same for every Women view so the
// shared SpeechButton always knows exactly what to say.

function sentenceList(items) {
  const sentences = items
    .filter(Boolean)
    .map((item) => String(item).trim().replace(/\s+/g, ' '))
    .filter(Boolean);
  let text = '';
  for (const sentence of sentences) {
    if (!text) {
      text = sentence;
    } else {
      text += /[.!?।:]$/.test(text) ? ` ${sentence}` : `. ${sentence}`;
    }
  }
  if (!text) return '';
  return /[.!?।]$/.test(text) ? text : `${text}.`;
}

export function homeNarration(wt) {
  return sentenceList([
    `${wt('dashboard.heroTitleTop')} ${wt('dashboard.heroTitleSub')}`,
    wt('dashboard.heroLead'),
    `${wt('dashboard.sectionKicker')} ${wt('dashboard.featureLearnTitle')}, ${wt('dashboard.featurePracticeTitle')}, ${wt('dashboard.featureServicesTitle')}, ${wt('dashboard.featureHelpTitle')}, ${wt('dashboard.featureProgressTitle')}`,
    wt('dashboard.guideText'),
  ]);
}

export function learnListNarration(wt) {
  return sentenceList([wt('learn.title'), wt('learn.sub'), wt('learn.note')]);
}

export function moduleNarration(wt, module, done = 0) {
  return sentenceList([
    `${wt('learn.module', { number: module.number })}: ${module.title}`,
    module.description,
    wt('learn.completeOf', { done, total: module.lessons.length }),
    wt('learn.note'),
  ]);
}

export function lessonNarration(lesson) {
  return sentenceList([
    `${lesson.number}. ${lesson.title}`,
    lesson.summary,
    ...lesson.transcript,
  ]);
}

export function practiceListNarration(wt) {
  return sentenceList([wt('practice.title'), wt('practice.sub'), wt('practice.note')]);
}

export function scenarioNarration(wt, scenario) {
  const options = scenario.options.map((option) =>
    wt('practice.speakOption', { letter: option.letter, label: option.label })
  );
  return sentenceList([
    `${wt('practice.scenarioCount', {
      number: scenario.number,
      total: scenario.total,
    })}. ${scenario.title}`,
    scenario.situation,
    wt('practice.speakOptions'),
    ...options,
  ]);
}

export function scenarioFeedbackNarration(wt, scenario, correct) {
  return sentenceList([
    correct ? wt('practice.wellSpotted') : wt('practice.commonTrap'),
    scenario.explanation,
    wt('practice.keepPoints'),
    ...scenario.learningPoints,
  ]);
}

export function helpHomeNarration(wt, guides = []) {
  return sentenceList([
    wt('help.title'),
    wt('help.sub'),
    wt('help.callRight'),
    `112, 1930, 181.`,
    wt('help.sixSituations'),
    ...guides.map((guide) => guide.shortTitle),
  ]);
}

export function guideNarration(wt, guide) {
  return sentenceList([
    guide.title,
    guide.summary,
    wt('help.urgent'),
    `${wt('help.step1')}:`,
    ...guide.immediate,
    `${wt('help.step2')}:`,
    ...guide.evidence,
    `${wt('help.step3')}:`,
    ...guide.reporting,
    `${wt('help.do')}:`,
    ...guide.dos,
    `${wt('help.dont')}:`,
    ...guide.donts,
    wt('help.careNote'),
  ]);
}

export function servicesNarration(wt, services = []) {
  return sentenceList([
    wt('services.title'),
    wt('services.sub'),
    ...services.map((service) => service.name),
    wt('services.helplineTitle'),
    '181, 1930, 112.',
    wt('services.disclaimer'),
  ]);
}

export function progressNarration(wt, stats) {
  const header = sentenceList([wt('progress.title'), wt('progress.sub')]);
  if (!stats.hasActivity) return [header, sentenceList([wt('progress.summaryEmpty')])];
  return [
    header,
    sentenceList([wt('progress.lessonsCompleted'), wt('progress.lessonsOf', {
      done: stats.lessonsDone, total: stats.totalLessons,
    })]),
    sentenceList([wt('practice.statAria', { done: stats.scenariosDone, total: stats.totalScenarios })]),
    sentenceList([wt('progress.scenariosCorrect'), wt('progress.completeOf', {
      done: stats.correctScenarios, total: stats.totalScenarios,
    })]),
  ];
}
