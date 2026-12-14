import { WOMEN_MODULES, getWomenModules } from '../learn/womenLearnData';
import { WOMEN_SCENARIOS, getWomenScenarios } from '../practice/womenPracticeData';
import { analyzeLinkLocally } from '../checker/linkRules';
import { analyzeMessageLocally } from '../checker/messageRules';
import { matchWomenHelp } from '../help/womenHelpData';
import { WOMEN_ASSISTANT_TRANSLATIONS } from './womenAssistantTranslations';

const MODULE_HINTS = {
  'social-media-privacy': [
    'social media',
    'privacy',
    'private account',
    'profile',
    'photo',
    'picture',
    'instagram',
    'facebook',
    'whatsapp',
    'followers',
    'follower',
    'consent',
    'post',
    'story',
    'location',
    'tag',
    'fake profile',
    'romance',
    'सोशल मीडिया',
    'निजता',
    'प्रोफाइल',
    'प्रोफ़ाइल',
    'फोटो',
    'तस्वीर',
    'સૉશિયલ મીડિયા',
    'સોશિયલ મીડિયા',
    'ગોપનીયતા',
    'પ્રોફાઇલ',
    'ફોટા',
    'ફોટો',
  ],
  'upi-banking-fraud': [
    'upi',
    'bank',
    'banking',
    'pin',
    'qr',
    'collect request',
    'refund',
    'payment',
    'money',
    'screen share',
    'screen sharing',
    'customer care',
    'card',
    'transaction',
    'account debit',
    'cashback',
    'यूपीआई',
    'बैंक',
    'पिन',
    'क्यूआर',
    'पैसे',
    'रिफंड',
    'યુપીઆઈ',
    'બેંક',
    'પિન',
    'પૈસા',
    'રિફંડ',
  ],
  'phishing-scams': [
    'phishing',
    'link',
    'sms',
    'delivery',
    'parcel',
    'courier',
    'kyc',
    'electricity',
    'job',
    'loan',
    'investment',
    'scam',
    'click',
    'otp message',
    'email',
    'फ़िशिंग',
    'फिशिंग',
    'लिंक',
    'पार्सल',
    'केवाईसी',
    'नौकरी',
    'लोन',
    'घोटाला',
    'ફિશિંગ',
    'લિંક',
    'પાર્સલ',
    'કેવાયસી',
    'નોકરી',
    'લોન',
    'કૌભાંડ',
  ],
  'cybercrime-response': [
    'cybercrime',
    'report',
    'police',
    'complaint',
    '1930',
    '112',
    '181',
    'evidence',
    'blackmail',
    'stalking',
    'harassment',
    'helpline',
    'recovery',
    'साइबर',
    'रिपोर्ट',
    'शिकायत',
    'पुलिस',
    'सबूत',
    'ब्लैकमेल',
    'સાયબર',
    'ફરિયાદ',
    'પોલીસ',
    'પુરાવા',
    'બ્લેકમેઇલ',
  ],
};

const GREETING_RE = /^(?:hello|hi|hey|namaste|namaskar|kem cho|salaam|good morning|good afternoon|good evening|नमस्ते|नमस्कार|हेलो|हाय|નમસ્તે|નમસ્કાર|કેમ છો|હેલો)\b/iu;
const STOP_RE = /(?:stop|be quiet|quiet|shut up|band karo|ruk jao|बंद करो|रुक जाओ|रोको|બંધ|બંધ કરો|રોકો)/iu;
const REPEAT_RE = /(?:repeat|say again|again please|phir se|fir se|दोहराएं|फिर से|फरी|ફરી|ફરી કહો|ફરીથી)/iu;
const HOME_RE = /(?:home|dashboard|main page|go back|ghar|होम|डैशबोर्ड|मुख्य|હોમ|ડેશબોર્ડ)/iu;
const PROGRESS_RE = /(?:progress|how am i doing|my score|completed|finished|my learning|kitna hua|प्रगति|स्कोर|कितना हुआ|પ્રગતિ|સ્કોર)/iu;
const PRACTICE_RE = /(?:practice|quiz|scenario|exercise|test myself|abhyas|अभ्यास|क्विज़|અભ્યાસ|ક્વિઝ)/iu;
const ABOUT_RE = /(?:who made|what is this|about|privacy|private|data|offline|account needed|login|language|how does this work|reset progress|what can you do|क्या कर सकती|શું કરી શકો|निजता|ગોપનીયતા)/iu;
const HELP_RE = /(?:help|madad|sahayata|मदद|सहायता|મદદ|સહાય)/iu;
const EMERGENCY_RE = /(?:emergency|danger|dangerous|unsafe|scared|afraid|threat|threaten|threatening|blackmail|sextortion|stalk|stalking|harass|harassing|abuse|abusive|help me|need help|report|cybercrime|police|complaint|fraud|hacked|money lost|money taken|account emptied|आपातकाल|खतरा|धमकी|ब्लैकमेल|धोखाधड़ी|पैसे कट|પૈસા કપાયા|કટોકટી|જોખમ|ધમકી|બ્લેકમેઇલ|છેતરપિંડી)/iu;
const URL_RE = /\b(?:https?:\/\/|www\.)[^\s<>"']+/i;
const BARE_URL_RE = /\b(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,24}(?:\/[^\s<>"']*)?/i;

function normalize(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function fmt(template, vars = {}) {
  return String(template || '').replace(/\{(\w+)\}/g, (_, k) =>
    vars[k] !== undefined && vars[k] !== null ? String(vars[k]) : `{${k}}`
  );
}

function extractUrl(text) {
  const direct = String(text || '').match(URL_RE);
  if (direct) return direct[0].replace(/[),.;!?]+$/, '');
  if (!/(?:link|url|website|site|check|open|tap|click|लिंक|जांच|ખોલો|લિંક|તપાસો)/iu.test(text)) {
    return '';
  }
  const bare = String(text || '').match(BARE_URL_RE);
  return bare ? bare[0].replace(/[),.;!?]+$/, '') : '';
}

function detectModule(text, modules) {
  let best = null;
  let bestScore = 0;
  for (const module of modules) {
    const hints = MODULE_HINTS[module.id] || [];
    let score = 0;
    for (const hint of hints) {
      if (text.includes(hint)) score += hint.includes(' ') ? 3 : 2;
    }
    if (text.includes(module.id.replaceAll('-', ' '))) score += 4;
    if (text.includes(module.shortTitle.toLowerCase())) score += 3;
    if (score > bestScore) {
      best = module;
      bestScore = score;
    }
  }
  return bestScore > 0 ? best : null;
}

function detectLesson(module, text) {
  let best = null;
  let bestScore = 0;
  for (const lesson of module.lessons) {
    const words = new Set(
      `${lesson.title} ${lesson.summary}`
        .toLowerCase()
        .replace(/[^\p{L}\p{N}\s]/gu, ' ')
        .split(/\s+/)
        .filter((word) => word.length > 3)
    );
    let score = 0;
    for (const word of words) {
      if (text.includes(word)) score += 1;
    }
    if (score > bestScore) {
      best = lesson;
      bestScore = score;
    }
  }
  return bestScore >= 2 ? best : null;
}

function riskLine(result, language = 'en') {
  const txt = WOMEN_ASSISTANT_TRANSLATIONS[language]?.text;
  const top = result.matched
    .slice(0, 2)
    .map((check) => check.label.toLowerCase())
    .join('; ');

  if (txt) {
    const riskLabel =
      result.risk === 'HIGH'
        ? txt.riskHighLabel
        : result.risk === 'MEDIUM'
          ? txt.riskMediumLabel
          : txt.riskLowLabel;
    if (result.critical) {
      return fmt(txt.riskCritical, { score: result.score, risk: riskLabel, top });
    }
    if (result.risk === 'HIGH') {
      return fmt(txt.riskHigh, { score: result.score, top });
    }
    if (result.risk === 'MEDIUM') {
      return fmt(txt.riskMedium, { score: result.score, top });
    }
    return fmt(txt.riskLow, { score: result.score });
  }

  if (result.critical) {
    return `This looks dangerous. The score is ${result.score} out of 100 and the risk is ${result.risk}. It matches a critical signal: ${top}. Do not reply, pay, share a code, or open anything.`;
  }
  if (result.risk === 'HIGH') {
    return `This has a high-risk score of ${result.score} out of 100. Warning signs include: ${top}. Treat it as unsafe until you verify it through an official app or number you choose yourself.`;
  }
  if (result.risk === 'MEDIUM') {
    return `This has a medium-risk score of ${result.score} out of 100. It shows some warning signs: ${top}. Slow down and verify before you act.`;
  }
  return `This has a low-risk score of ${result.score} out of 100. Only mild patterns matched, but a low score never guarantees safety. Do not share OTPs, PINs or personal details.`;
}

function moduleReply(module, lesson, language = 'en') {
  const pack = WOMEN_ASSISTANT_TRANSLATIONS[language];
  const tips = (lesson || module.lessons[0]).safetyTips.slice(0, 3);

  if (pack) {
    const target = lesson
      ? fmt(pack.text.targetLesson, { lessonTitle: lesson.title, moduleTitle: module.title })
      : fmt(pack.text.targetModule, { moduleTitle: module.title });
    const text = fmt(pack.text.moduleSummary, {
      title: module.title,
      description: module.description,
      tips: tips.map((tip) => `• ${tip}`).join('\n'),
      target,
    });
    const speakText = fmt(pack.text.moduleSpeak, {
      title: module.title,
      description: module.description,
      tips: tips.join(' '),
    });
    return {
      intent: 'teach-topic',
      text,
      speakText,
      actions: [
        {
          label: lesson ? pack.actions.openLesson : pack.actions.openModule,
          type: 'navigate',
          view: 'learn',
          module: module.id,
          lesson: lesson?.id,
        },
        {
          label: pack.actions.practiseThis,
          type: 'navigate',
          view: 'practice',
        },
      ],
    };
  }

  const target = lesson
    ? `“${lesson.title}” in the ${module.title} module`
    : `the ${module.title} module`;
  const text = `${module.title}. ${module.description}\n\nThree things to remember:\n${tips
    .map((tip) => `• ${tip}`)
    .join('\n')}\n\nYou can open ${target} and listen to the full lesson, or try a practice scenario next.`;
  return {
    intent: 'teach-topic',
    text,
    speakText: `${module.title}. ${module.description} Three things to remember. ${tips.join(
      ' '
    )} Open the module to listen to the full lesson.`,
    actions: [
      {
        label: lesson ? 'Open this lesson' : 'Open module',
        type: 'navigate',
        view: 'learn',
        module: module.id,
        lesson: lesson?.id,
      },
      {
        label: 'Practise this',
        type: 'navigate',
        view: 'practice',
      },
    ],
  };
}

function guideReply(guide, reason, language = 'en') {
  const pack = WOMEN_ASSISTANT_TRANSLATIONS[language];
  const text = pack
    ? fmt(pack.text.guideReply, { reason, quickLine: guide.quickLine })
    : `${reason}\n\n${guide.quickLine}\n\nI can open a step-by-step guide with what to do immediately, what evidence to save, and where to report.`;
  return {
    intent: 'emergency-help',
    text,
    speakText: `${reason} ${guide.quickLine}`,
    actions: [
      {
        label: pack?.actions.openGuide || 'Open the guide',
        type: 'navigate',
        view: 'help',
        guide: guide.id,
      },
      {
        label: pack?.actions.emergencyNumbers || 'Emergency numbers',
        type: 'navigate',
        view: 'help',
      },
    ],
  };
}

function helpReplyForText(original, text, language = 'en') {
  const pack = WOMEN_ASSISTANT_TRANSLATIONS[language];
  const matches = matchWomenHelp(original, language);
  const best = matches[0]?.guide;

  if (best) {
    return guideReply(
      best,
      pack?.text.matchedGuideReason || 'I found a guide that matches what you described.',
      language
    );
  }

  if (/(?:image|photo|picture|video|blackmail|sextortion|morph|फोटो|तस्वीर|ब्लैकमेल|ફોટો|બ્લેકમેઇલ)/iu.test(text)) {
    return guideReply(
      {
        id: 'image-blackmail',
        quickLine:
          pack
            ? matchWomenHelp('blackmail', language)[0]?.guide?.quickLine
            : 'Do not pay and do not send more images. Save screenshots of the threat and account, report the profile, and file a complaint at cybercrime.gov.in. Call 1930 for a money demand, or 112 if you feel in immediate danger.',
      },
      pack?.text.reasonBlackmail || 'This sounds like image-based blackmail.',
      language
    );
  }
  if (/(?:money|upi|bank|transaction|debited|debit|fraud|payment|पैसे|बैंक|धोखाधड़ी|પૈસા|બેંક|છેતરપિંડી)/iu.test(text)) {
    return guideReply(
      {
        id: 'financial-fraud',
        quickLine:
          pack
            ? matchWomenHelp('1930', language)[0]?.guide?.quickLine
            : 'Call 1930 and your bank immediately. Ask them to block the card or UPI and freeze the transaction. Do not share your PIN or OTP with anyone. Then file a complaint at cybercrime.gov.in and save every reference number.',
      },
      pack?.text.reasonFraud || 'This sounds like a financial fraud. Speed matters.',
      language
    );
  }
  if (/(?:otp|pin|password|cvv|screen shar|remote access|ओटीपी|पिन|पासवर्ड|ઓટીપી|પિન|પાસવર્ડ)/iu.test(text)) {
    return guideReply(
      {
        id: 'shared-otp',
        quickLine:
          pack
            ? matchWomenHelp('otp', language)[0]?.guide?.quickLine
            : 'Call your bank now and block the card or UPI if needed. Change the PIN or password from a safe device. Never share the next code. If money is missing, call 1930 immediately.',
      },
      pack?.text.reasonOtp || 'A shared code or password can authorise a payment or unlock an account.',
      language
    );
  }
  if (/(?:stalking|stalker|harass|abuse|threat|पीछा|धमकी|उत्पीड़न|પીછો|ધમકી|હેરાન)/iu.test(text)) {
    return guideReply(
      {
        id: 'stalking',
        quickLine:
          pack
            ? matchWomenHelp('stalking', language)[0]?.guide?.quickLine
            : 'Do not reply or argue. Save screenshots with the username, URL and time before blocking. Tighten your privacy, tell a trusted person, and report repeated harassment to the platform and cybercrime.gov.in. Call 112 if you feel unsafe now.',
      },
      pack?.text.reasonStalking || 'This sounds like online stalking or harassment.',
      language
    );
  }
  if (/(?:fake profile|impersonat|romance|catfish|online friend|नकली|ફેક|નકલી)/iu.test(text)) {
    return guideReply(
      {
        id: 'fake-profiles',
        quickLine:
          pack
            ? matchWomenHelp('fake profile', language)[0]?.guide?.quickLine
            : 'Do not send money, photos, Aadhaar, PAN or bank details. Save the profile URL and screenshots, report the account, and warn people who know you. If money was taken, call 1930 and file a complaint at cybercrime.gov.in.',
      },
      pack?.text.reasonFakeProfile || 'This sounds like a fake profile or impersonation.',
      language
    );
  }
  if (/(?:link|clicked|tapped|website|लिंक|क्लिक|લિંક|ક્લિક)/iu.test(text)) {
    return guideReply(
      {
        id: 'clicked-link',
        quickLine:
          pack
            ? matchWomenHelp('clicked link', language)[0]?.guide?.quickLine
            : 'Close the page and do not enter anything else. If you entered card or bank details, block the card through your bank app and call the bank. If money is missing, call 1930 immediately.',
      },
      pack?.text.reasonClickedLink || 'If you already opened a suspicious link, act now.',
      language
    );
  }

  return {
    intent: 'emergency-help',
    text:
      pack?.text.helpSixSituations ||
      'I can guide you through six urgent situations: image blackmail, fake profiles, financial fraud, stalking or threats, a link you already clicked, and a shared OTP or PIN. Choose the one that fits, or tell me what happened in your own words. For immediate danger call 112. For money lost in cyber fraud call 1930. For women’s support call 181.',
    actions: [
      { label: pack?.actions.openEmergencyHelp || 'Open emergency help', type: 'navigate', view: 'help' },
      { label: pack?.actions.checkMessage || 'Check a message', type: 'navigate', view: 'checker', tab: 'message' },
    ],
  };
}

function checkLinkReply(url, language = 'en') {
  const pack = WOMEN_ASSISTANT_TRANSLATIONS[language];
  const result = analyzeLinkLocally(url, language);
  const host = result.parsed?.host || pack?.text.linkAddressFallback || 'the address you sent';
  const advice = result.actions[0] || pack?.text.linkAdviceFallback || 'Do not open it until you verify it.';
  const rLine = riskLine(result, language);

  const text = pack
    ? fmt(pack.text.linkReply, { host, riskLine: rLine, advice })
    : `I checked the link text locally — I did not open or fetch it.\n\nThe real host is ${host}. ${rLine}\n\n${advice}\n\nThis is educational guidance, not a guarantee.`;

  const speakText = pack
    ? fmt(pack.text.linkSpeak, { host, riskLine: rLine, advice })
    : `I checked the link text without opening it. The real host is ${host}. ${rLine} ${advice}`;

  return {
    intent: 'check-link',
    text,
    speakText,
    actions: [
      {
        label: pack?.actions.seeEveryCheck || 'See every check',
        type: 'navigate',
        view: 'checker',
        tab: 'link',
        prefill: { type: 'link', text: url },
      },
      { label: pack?.actions.emergencyHelp || 'Emergency help', type: 'navigate', view: 'help' },
    ],
  };
}

function checkMessageReply(original, language = 'en') {
  const pack = WOMEN_ASSISTANT_TRANSLATIONS[language];
  const looksLikeMessage =
    original.length > 110 ||
    /(?:otp|pin|password|account|bank|link|http|www\.|₹|rs\.?\s*\d|urgent|kyc|parcel|refund|prize|ओटीपी|पिन|बैंक|खाता|इनाम|ઓટીપી|પિન|બેંક|ખાતું|ઇનામ)/iu.test(
      original
    );

  if (!looksLikeMessage) {
    return {
      intent: 'check-message',
      text:
        pack?.text.messagePrompt ||
        'Paste the message into Message Check and I will show every rule that matches, with a transparent score. Do not include a real OTP, PIN or password. You can also tell me the message here, for example: “check this message: your KYC has expired, share the OTP”.',
      actions: [
        { label: pack?.actions.openMessageCheck || 'Open Message Check', type: 'navigate', view: 'checker', tab: 'message' },
      ],
    };
  }

  const result = analyzeMessageLocally(original, language);
  const advice =
    result.actions[0] ||
    pack?.text.messageAdviceFallback ||
    'Verify through an official app or number you choose yourself.';
  const rLine = riskLine(result, language);
  const text = pack
    ? fmt(pack.text.messageReply, { riskLine: rLine, advice })
    : `${rLine}\n\n${advice}\n\nI analysed the text locally. Nothing was uploaded. Open Message Check to see all 25 checks and the exact score.`;

  return {
    intent: 'check-message',
    text,
    speakText: `${rLine} ${advice}`,
    actions: [
      {
        label: pack?.actions.seeFullResult || 'See the full result',
        type: 'navigate',
        view: 'checker',
        tab: 'message',
        prefill: { type: 'message', text: original.slice(0, 4000) },
      },
      { label: pack?.actions.openEmergencyHelp || 'Open emergency help', type: 'navigate', view: 'help' },
    ],
  };
}

function progressReply(stats, language = 'en') {
  const pack = WOMEN_ASSISTANT_TRANSLATIONS[language];
  if (!stats) {
    return {
      intent: 'progress',
      text:
        pack?.text.progressNoStats ||
        'Your progress is saved only on this device. Open My Progress to see your lessons, modules and practice scenarios.',
      actions: [{ label: pack?.actions.openMyProgress || 'Open My Progress', type: 'navigate', view: 'progress' }],
    };
  }

  const modules = getWomenModules(language);
  const nextModule = stats.nextLesson
    ? modules.find((m) => m.id === stats.nextLesson.module.id) || stats.nextLesson.module
    : null;
  const nextLesson = stats.nextLesson && nextModule
    ? nextModule.lessons.find((l) => l.id === stats.nextLesson.lesson.id) || stats.nextLesson.lesson
    : null;

  if (pack) {
    const next = nextLesson
      ? fmt(pack.text.progressNext, {
          lesson: nextLesson.title,
          module: nextModule.shortTitle,
        })
      : pack.text.progressAllDone;
    const practiceLine = stats.scenariosDone
      ? fmt(pack.text.progressPracticeSome, {
          done: stats.scenariosDone,
          total: stats.totalScenarios,
          correct: stats.correctScenarios,
        })
      : pack.text.progressPracticeNone;

    return {
      intent: 'progress',
      text: fmt(pack.text.progressReply, {
        lessonsDone: stats.lessonsDone,
        totalLessons: stats.totalLessons,
        lessonPct: stats.lessonPct,
        modulesDone: stats.modulesDone,
        totalModules: stats.totalModules,
        practiceLine,
        next,
      }),
      speakText: fmt(pack.text.progressSpeak, {
        lessonsDone: stats.lessonsDone,
        totalLessons: stats.totalLessons,
        modulesDone: stats.modulesDone,
        totalModules: stats.totalModules,
        practiceLine,
        next,
      }),
      actions: [
        { label: pack.actions.openMyProgress, type: 'navigate', view: 'progress' },
        stats.nextLesson
          ? {
              label: pack.actions.continueLearning,
              type: 'navigate',
              view: 'learn',
              module: stats.nextLesson.module.id,
              lesson: stats.nextLesson.lesson.id,
            }
          : { label: pack.actions.tryScenario, type: 'navigate', view: 'practice' },
      ],
    };
  }

  const next = nextLesson
    ? `Your next lesson is “${nextLesson.title}” in ${nextModule.shortTitle}.`
    : 'You have completed all 20 lessons. Wonderful work.';
  const practiceLine = stats.scenariosDone
    ? `You have practised ${stats.scenariosDone} of ${stats.totalScenarios} scenarios, with ${stats.correctScenarios} correct.`
    : 'You have not tried a practice scenario yet. Practising helps the decision feel natural.';

  return {
    intent: 'progress',
    text: `You have completed ${stats.lessonsDone} of ${stats.totalLessons} lessons (${stats.lessonPct}%) and ${stats.modulesDone} of ${stats.totalModules} modules. ${practiceLine}\n\n${next}\n\nEverything is stored locally on this device. There is no login and no cloud account.`,
    speakText: `You have completed ${stats.lessonsDone} of ${stats.totalLessons} lessons and ${stats.modulesDone} of ${stats.totalModules} modules. ${practiceLine} ${next}`,
    actions: [
      { label: 'Open My Progress', type: 'navigate', view: 'progress' },
      stats.nextLesson
        ? {
            label: 'Continue learning',
            type: 'navigate',
            view: 'learn',
            module: stats.nextLesson.module.id,
            lesson: stats.nextLesson.lesson.id,
          }
        : { label: 'Try a scenario', type: 'navigate', view: 'practice' },
    ],
  };
}

export function getWomenReply(rawInput, context = {}) {
  const original = String(rawInput || '').trim();
  const text = normalize(original);
  const stats = context.stats || null;
  const language = context.language || 'en';
  const pack = WOMEN_ASSISTANT_TRANSLATIONS[language];
  const modules = getWomenModules(language);
  const scenarios = getWomenScenarios(language);

  if (!text) {
    return {
      intent: 'fallback',
      text:
        pack?.text.emptyPrompt ||
        'Tap the microphone or type a question. I can teach a topic, check a message or link, show your progress, or open emergency help.',
      actions: [
        { label: pack?.actions.startLearning || 'Start learning', type: 'navigate', view: 'learn' },
        { label: pack?.actions.checkMessage || 'Check a message', type: 'navigate', view: 'checker', tab: 'message' },
      ],
    };
  }

  if (STOP_RE.test(text)) {
    return {
      intent: 'stop',
      text: pack?.text.stopped || 'Stopped. I am still here whenever you want to continue.',
      actionType: 'stop',
    };
  }

  if (REPEAT_RE.test(text)) {
    return {
      intent: 'repeat',
      text: pack?.text.repeating || 'Repeating my last answer.',
      actionType: 'repeat',
    };
  }

  if (HOME_RE.test(text) && text.split(' ').length <= 5) {
    return {
      intent: 'home',
      text: pack?.text.goingHome || 'Taking you to the Women dashboard.',
      actionType: 'home',
    };
  }

  if (PROGRESS_RE.test(text)) {
    return progressReply(stats, language);
  }

  const url = extractUrl(original);
  if (url && /(?:check|safe|suspicious|link|url|website|open|tap|click|जांच|सुरक्षित|लिंक|તપાસો|સુરક્ષિત|લિંક)/iu.test(text)) {
    return checkLinkReply(url, language);
  }

  if (
    /(?:message|sms|whatsapp|email|text|chat|संदेश|मैसेज|સંદેશ|મેસેજ)/iu.test(text) &&
    /(?:check|safe|suspicious|fraud|scam|fake|verify|जांच|सुरक्षित|फर्जी|नकली|તપાસો|સુરક્ષિત|નકલી)/iu.test(text)
  ) {
    return checkMessageReply(original, language);
  }

  if (url) {
    return checkLinkReply(url, language);
  }

  if (GREETING_RE.test(text) && text.split(' ').length <= 6) {
    return {
      intent: 'greeting',
      text:
        pack?.text.greeting ||
        'Namaste, didi. I am Saathi. I can teach a safety topic, check a message or link, show your progress, or guide you through an emergency. Tap the microphone and speak, or type your question below.',
      actions: [
        { label: pack?.actions.startLearning || 'Start learning', type: 'navigate', view: 'learn' },
        { label: pack?.actions.checkMessage || 'Check a message', type: 'navigate', view: 'checker', tab: 'message' },
        { label: pack?.actions.emergencyHelp || 'Emergency help', type: 'navigate', view: 'help' },
      ],
    };
  }

  if (
    EMERGENCY_RE.test(text) ||
    /(?:blackmail|sextortion|shared otp|gave otp|clicked link|ब्लैकमेल|ओटीपी बता|लिंक पर क्लिक|બ્લેકમેઇલ|ઓટીપી આપ્યો|લિંક પર ક્લિક)/iu.test(
      text
    )
  ) {
    return helpReplyForText(original, text, language);
  }

  if (PRACTICE_RE.test(text)) {
    return {
      intent: 'practice',
      text: pack
        ? fmt(pack.text.practiceIntro, { count: scenarios.length })
        : `There are ${scenarios.length} practice scenarios. Each one gives you four choices and explains the safest answer. You can tap an option or answer by voice with “option B”. Your progress stays on this device.`,
      actions: [{ label: pack?.actions.openPractice || 'Open practice', type: 'navigate', view: 'practice' }],
    };
  }

  const module = detectModule(text, modules);
  if (module) {
    const lesson = detectLesson(module, text);
    return moduleReply(module, lesson, language);
  }

  if (/(?:learn|lesson|course|teach|start|module|syllabus|padhai|सिखा|पाठ|सीख|શીખ|પાઠ)/iu.test(text)) {
    return {
      intent: 'start-learning',
      text: pack
        ? fmt(pack.text.learnOverview, {
            list: modules
              .map((item) => `• ${item.number}. ${item.title} — ${item.shortTitle}`)
              .join('\n'),
          })
        : `There are four modules and 20 short lessons:\n${modules
            .map((item) => `• ${item.number}. ${item.title} — ${item.shortTitle}`)
            .join(
              '\n'
            )}\n\nEach lesson has a short narration, a practical example, a real-life situation and safety tips. You can complete them in any order.`,
      speakText: pack
        ? fmt(pack.text.learnSpeak, { titles: modules.map((item) => item.title).join('. ') })
        : `There are four modules and twenty short lessons. ${modules
            .map((item) => item.title)
            .join('. ')}. Each lesson has a narration, a practical example and safety tips.`,
      actions: [{ label: pack?.actions.openLessons || 'Open lessons', type: 'navigate', view: 'learn' }],
    };
  }

  if (ABOUT_RE.test(text)) {
    return {
      intent: 'about',
      text:
        pack?.text.about ||
        'Digital Saathi for Women is a free learning space for digital safety. Lessons, practice and progress stay in this browser on this device. There is no login and no account. The voice helper is rule-based and does not use an AI service. The message and link checkers analyse the text locally and never open a link. You can reset your progress at any time from My Progress.',
      actions: [
        { label: pack?.actions.openMyProgress || 'Open My Progress', type: 'navigate', view: 'progress' },
        { label: pack?.actions.startLearning || 'Start learning', type: 'navigate', view: 'learn' },
      ],
    };
  }

  if (HELP_RE.test(text)) {
    return {
      intent: 'help',
      text:
        pack?.text.helpMenu ||
        'I can help in five ways. Teach me a topic — say “teach me about UPI” or “learn about phishing”. Check a message or link — paste it and ask “is this safe?”. Show your progress. Open emergency help for blackmail, fraud, stalking, a clicked link or a shared OTP. Or start a practice scenario. You can also always tap one of the buttons below.',
      actions: [
        { label: pack?.actions.startLearning || 'Start learning', type: 'navigate', view: 'learn' },
        { label: pack?.actions.emergencyHelp || 'Emergency help', type: 'navigate', view: 'help' },
        { label: pack?.actions.openMyProgress || 'Open My Progress', type: 'navigate', view: 'progress' },
      ],
    };
  }

  return {
    intent: 'fallback',
    text:
      pack?.text.fallback ||
      'I did not quite catch that. I can teach a topic such as UPI safety, phishing or privacy; check a suspicious message or link; show your progress; or open emergency help. Try “teach me about UPI”, “check this link” or “I need help”.',
    actions: [
      { label: pack?.actions.startLearning || 'Start learning', type: 'navigate', view: 'learn' },
      { label: pack?.actions.checkMessage || 'Check a message', type: 'navigate', view: 'checker', tab: 'message' },
      { label: pack?.actions.emergencyHelp || 'Emergency help', type: 'navigate', view: 'help' },
    ],
  };
}

export const WOMEN_ASSISTANT_STARTERS = [
  'Teach me about UPI safety',
  'Is this message safe?',
  'How do I check a link?',
  'Show my progress',
  'I need help now',
  'What can you do?',
];

export function getWomenAssistantStarters(language = 'en') {
  return WOMEN_ASSISTANT_TRANSLATIONS[language]?.starters || WOMEN_ASSISTANT_STARTERS;
}
