/**
 * Transparent, local message-risk detector.
 *
 * This is deliberately rule-based: every point is attached to a named rule.
 * No machine learning, no generative AI, and no message data leaves the browser.
 *
 * Scoring: matched rule weights are added, capped at 100.
 * Any critical signal (OTP, PIN, password, card details or screen sharing)
 * floors the score at 75 so the result is always HIGH risk.
 */
import { CHECKER_TRANSLATIONS } from './checkerTranslations';

export const MESSAGE_RULES = [
  {
    id: 'otp',
    label: 'Asks for an OTP or verification code',
    weight: 32,
    critical: true,
    category: 'Credential theft',
    patterns: [
      /\b(?:share|send|tell|give|forward|read|provide|enter|reply with)\b[^.!?]{0,40}\b(?:otp|one[-\s]?time password|verification code|security code)\b/i,
      /\b(?:otp|one[-\s]?time password|verification code|security code)\b[^.!?]{0,40}\b(?:share|send|tell|give|forward|read|provide|enter|reply)\b/i,
      /\b(?:otp|one[-\s]?time password|verification code|security code)\b[\s\S]{0,60}?\b(?:share|send|tell|give|forward|read|provide|enter|reply)\b/i,
      /\b(?:share|send|tell|give|forward|read|provide|enter|reply)\b[\s\S]{0,60}?\b(?:otp|one[-\s]?time password|verification code|security code)\b/i,
      /(?:otp|ओटीपी|ઓટીપી)[\s\S]{0,60}?(?:साझा|भेज|बता|डाल|दर्ज|શેર|મોકલ|જણાવ|નાખ)/iu,
      /(?:साझा|भेज|बता|डाल|दर्ज|શેર|મોકલ|જણાવ|નાખ)[\s\S]{0,60}?(?:otp|ओटीपी|ઓટીપી)/iu,
    ],
    excludePatterns: [
      /\b(?:do not|don't|dont|never|not)\b[^.!?]{0,30}\b(?:share|send|tell|give|forward|read|provide|reveal)\b[^.!?]{0,30}\b(?:otp|one[-\s]?time password|verification code|security code)\b/i,
      /\b(?:otp|one[-\s]?time password|verification code|security code)\b[^.!?]{0,30}\b(?:should|must|will)\s+(?:never|not)\s+(?:be\s+)?(?:shared|sent|given|revealed)\b/i,
      /\b(?:never|do not|don't|dont)\s+(?:be\s+)?(?:share|sharing|share[ds]?|send|sent|give|given|reveal(?:ed)?)\b[^.!?]{0,25}\b(?:otp|code|pin|password)\b/i,
    ],
  },
  {
    id: 'pin',
    label: 'Asks for a UPI, ATM or card PIN',
    weight: 31,
    critical: true,
    category: 'Credential theft',
    patterns: [
      /\b(?:upi|atm|debit|credit|bank|card)?\s*pin\b[^.!?]{0,40}\b(?:share|send|tell|enter|provide|forward|reveal|confirm)\b/i,
      /\b(?:share|send|tell|enter|provide|reveal)\b[^.!?]{0,30}\b(?:upi|atm|debit|credit|bank|card)?\s*pin\b/i,
      /\b(?:upi|atm|debit|credit|bank|card)?\s*pin\b[\s\S]{0,50}?\b(?:share|send|tell|enter|provide|forward|reveal|confirm)\b/i,
      /\b(?:share|send|tell|enter|provide|reveal|confirm)\b[\s\S]{0,50}?\b(?:upi|atm|debit|credit|bank|card)?\s*pin\b/i,
    ],
    excludePatterns: [
      /\b(?:do not|don't|dont|never|not)\b[^.!?]{0,30}\b(?:share|send|tell|enter|provide|reveal|confirm)\b[^.!?]{0,30}\b(?:upi|atm|debit|credit|bank|card)?\s*pin\b/i,
      /\b(?:upi|atm|debit|credit|bank|card)?\s*pin\b[^.!?]{0,30}\b(?:should|must|will)\s+(?:never|not)\s+(?:be\s+)?(?:shared|sent|given|revealed)\b/i,
    ],
  },
  {
    id: 'password',
    label: 'Asks for a password',
    weight: 27,
    critical: true,
    category: 'Credential theft',
    patterns: [
      /\b(?:share|send|tell|give|enter|provide|reveal|confirm)\b[^.!?]{0,30}\b(?:password|passcode|login details|login credentials)\b/i,
      /\b(?:password|passcode)\b[^.!?]{0,30}\b(?:share|send|tell|give|enter|provide|reveal)\b/i,
      /\b(?:share|send|tell|give|enter|provide|reveal|confirm)\b[\s\S]{0,50}?\b(?:password|passcode|login details|login credentials)\b/i,
      /\b(?:password|passcode)\b[\s\S]{0,50}?\b(?:share|send|tell|give|enter|provide|reveal)\b/i,
    ],
    excludePatterns: [
      /\b(?:do not|don't|dont|never|not)\b[^.!?]{0,30}\b(?:share|send|tell|give|enter|provide|reveal|confirm)\b[^.!?]{0,30}\b(?:password|passcode|login details|login credentials)\b/i,
      /\b(?:password|passcode)\b[^.!?]{0,30}\b(?:should|must|will)\s+(?:never|not)\s+(?:be\s+)?(?:shared|sent|given|revealed)\b/i,
    ],
  },
  {
    id: 'card-details',
    label: 'Asks for card number, CVV or expiry details',
    weight: 30,
    critical: true,
    category: 'Credential theft',
    patterns: [
      /\b(?:card number|cvv|cvc|card details|debit card|credit card|expiry date|valid thru)\b/i,
      /\b\d{4}[\s-]?\d{4}[\s-]?\d{4}[\s-]?\d{4}\b/,
    ],
    excludePatterns: [
      /\b(?:do not|don't|dont|never|not)\b[^.!?]{0,30}\b(?:share|send|give|provide|reveal|enter)\b[^.!?]{0,30}\b(?:card number|cvv|cvc|card details|expiry date|valid thru)\b/i,
      /\b(?:card number|cvv|cvc|card details|expiry date|valid thru)\b[^.!?]{0,30}\b(?:should|must|will)\s+(?:never|not)\s+(?:be\s+)?(?:shared|sent|given|revealed)\b/i,
    ],
  },
  {
    id: 'screen-share',
    label: 'Requests screen sharing or remote access',
    weight: 28,
    critical: true,
    category: 'Remote-access fraud',
    patterns: [
      /\b(?:screen[-\s]?shar(?:e|ing)|share your screen|remote access|remote support|anydesk|teamviewer|quicksupport|quick support|screen mirroring)\b/i,
      /\b(?:install|download)\b[^.!?]{0,30}\b(?:support app|remote app|screen sharing app|anydesk|teamviewer)\b/i,
    ],
    excludePatterns: [
      /\b(?:do not|don't|dont|never|not)\b[^.!?]{0,25}\b(?:share|allow|give|install|download)\b[^.!?]{0,25}\b(?:screen|remote access|remote support|anydesk|teamviewer)\b/i,
    ],
  },
  {
    id: 'urgency',
    label: 'Uses urgency or a short deadline',
    weight: 8,
    category: 'Pressure tactic',
    patterns: [
      /\b(?:urgent|immediately|right now|within \d+\s*(?:minutes?|hours?)|last warning|final warning|today only|before it is too late|expires today|act now)\b/i,
      /(?:तुरंत|अभी|आज ही|आखिरी चेतावनी|तरત|હમણાં|આજે જ|છેલ્લી ચેતવણી)/u,
    ],
  },
  {
    id: 'account-block',
    label: 'Threatens to block, freeze or close an account',
    weight: 9,
    category: 'Phishing',
    patterns: [
      /\b(?:account|card|sim|service)\b[^.!?]{0,40}\b(?:blocked|block|frozen|freeze|suspended|suspend|closed|deactivated|deactivate)\b/i,
      /\b(?:blocked|frozen|suspended|deactivated)\b[^.!?]{0,30}\b(?:account|card|sim|service)\b/i,
      /(?:खाता|कार्ड|अकाउंट|ખાતું|કાર્ડ|એકાઉન્ટ)[\s\S]{0,40}?(?:बंद|ब्लॉक|फ्रीज़|ફ્રીઝ|બંધ|બ્લૉક)/u,
    ],
  },
  {
    id: 'kyc',
    label: 'Mentions KYC expiry or a KYC update link',
    weight: 9,
    category: 'Phishing',
    patterns: [
      /\b(?:kyc|know your customer)\b[^.!?]{0,40}\b(?:expired|update|complete|pending|verify|link)\b/i,
      /(?:kyc|केवाईसी|કેવાયસી)[\s\S]{0,40}?(?:समाप्त|अपडेट|सत्यापित|सत्यापन|સમાપ્ત|અપડેટ|ચકાસો|વેરિફાય)/iu,
    ],
  },
  {
    id: 'prize',
    label: 'Claims a prize, lottery win or lucky draw',
    weight: 9,
    category: 'Advance-fee scam',
    patterns: [
      /\b(?:congratulations|congrats|you have won|you won|prize|lottery|lucky draw|jackpot|gift worth)\b/i,
      /(?:बधाई हो|इनाम|लॉटरी|जीते हैं|અભિનંદન|ઇનામ|લૉટરી|જીત્યા છો)/u,
    ],
  },
  {
    id: 'refund',
    label: 'Mentions a refund or cashback',
    weight: 8,
    category: 'Refund scam',
    patterns: [/\b(?:refund|cashback|money back|reversal|claim amount)\b/i],
  },
  {
    id: 'job-offer',
    label: 'Offers a job, task or work-from-home opportunity',
    weight: 6,
    category: 'Job scam',
    patterns: [/\b(?:job offer|work from home|part[-\s]?time job|daily earning|earn \d+|task job|like and earn|hiring now|recruiter)\b/i],
  },
  {
    id: 'fee',
    label: 'Asks for a registration, processing or security fee',
    weight: 11,
    category: 'Advance-fee scam',
    patterns: [
      /\b(?:registration fee|processing fee|security deposit|security amount|training fee|activation fee|small fee|pay to unlock|deposit to start|advance payment)\b/i,
      /(?:प्रोसेसिंग शुल्क|रजिस्ट्रेशन शुल्क|પ્રોસેસિંગ ફી|રજિસ્ટ્રેશન ફી)/u,
    ],
  },
  {
    id: 'investment',
    label: 'Promises guaranteed or doubled returns',
    weight: 11,
    category: 'Investment scam',
    patterns: [/\b(?:guaranteed return|guaranteed profit|double your money|double your investment|risk[-\s]?free profit|assured returns|high returns|trading group|crypto plan)\b/i],
  },
  {
    id: 'loan',
    label: 'Offers instant loan approval',
    weight: 6,
    category: 'Loan scam',
    patterns: [/\b(?:instant loan|loan approved|pre[-\s]?approved loan|loan without documents|loan offer|disbursal)\b/i],
  },
  {
    id: 'payment-request',
    label: 'Contains a payment request, UPI ID or QR instruction',
    weight: 8,
    category: 'Payment fraud',
    patterns: [
      /\b(?:pay now|scan (?:this|the) qr|payment link|upi id|upi ref|google pay|phonepe|paytm|send \u20b9|transfer \u20b9|pay \u20b9)\b/i,
      /\b(?:scan|send|pay|approve)\b[^.!?]{0,30}\b(?:qr|collect request|payment request)\b/i,
    ],
  },
  {
    id: 'short-link',
    label: 'Uses a link shortener that hides the destination',
    weight: 7,
    category: 'Phishing',
    patterns: [/\b(?:bit\.ly|tinyurl\.com|t\.co|rb\.gy|cutt\.ly|is\.gd|shorturl\.at|tiny\.cc|rebrand\.ly)\b/i],
  },
  {
    id: 'link',
    label: 'Contains a clickable link or URL',
    weight: 5,
    category: 'Phishing',
    patterns: [/(?:https?:\/\/|www\.)[^\s]+/i],
  },
  {
    id: 'unknown-sender',
    label: 'Uses a generic or unfamiliar greeting',
    weight: 4,
    category: 'Suspicious message',
    patterns: [/\b(?:dear customer|dear user|dear sir\/madam|hello dear|unknown sender|new number|this is your)\b/i],
  },
  {
    id: 'government',
    label: 'Impersonates a government, police or tax authority',
    weight: 8,
    category: 'Impersonation',
    patterns: [/\b(?:income tax|it department|police|cbi|cyber cell|cybercrime|government|govt|aadhaar|pan card|court notice|digital arrest|legal action)\b/i],
  },
  {
    id: 'bank',
    label: 'Claims to be from a bank or customer care',
    weight: 7,
    category: 'Impersonation',
    patterns: [
      /\b(?:your bank|bank official|bank manager|customer care|sbi|hdfc|icici|axis bank|kotak|rbi|reserve bank|net banking|banking team)\b/i,
      /(?:आपका बैंक|बैंक अधिकारी|कस्टमर केयर|તમારી બેંક|બેંક અધિકારી|કસ્ટમર કેર)/u,
    ],
  },
  {
    id: 'delivery',
    label: 'Mentions a parcel, courier or customs issue',
    weight: 6,
    category: 'Delivery scam',
    patterns: [/\b(?:parcel|package|courier|delivery|customs|shipment|consignment)\b/i],
  },
  {
    id: 'secrecy',
    label: 'Asks you to keep it secret or not tell anyone',
    weight: 8,
    category: 'Social manipulation',
    patterns: [/\b(?:do not tell anyone|don'?t tell anyone|keep this secret|between us|do not inform|don'?t inform|delete this message)\b/i],
  },
  {
    id: 'apk',
    label: 'Asks you to install an APK or unknown app',
    weight: 9,
    category: 'Malware',
    patterns: [/\b(?:\.apk|install this app|install the app|download and install|download this file|allow installation from unknown sources)\b/i],
  },
  {
    id: 'spelling',
    label: 'Contains common phishing spelling or grammar errors',
    weight: 3,
    category: 'Suspicious message',
    patterns: [/\b(?:acount|verfy|recieve|immediatly|detials|clik|updation|urgnt|banking detail|winnner|vald|securty)\b/i],
  },
  {
    id: 'personal-info',
    label: 'Requests identity or banking information',
    weight: 10,
    category: 'Identity theft',
    patterns: [
      /\b(?:aadhaar|aadhar|pan card|account number|ifsc|date of birth|mother'?s maiden name|father'?s name|full address|bank details|identity proof)\b/i,
    ],
  },
];

const CRITICAL_RULE_IDS = new Set(
  MESSAGE_RULES.filter((rule) => rule.critical).map((rule) => rule.id)
);

const RISK_HIGH = 70;
const RISK_MEDIUM = 35;

function riskFromScore(score) {
  if (score >= RISK_HIGH) return 'HIGH';
  if (score >= RISK_MEDIUM) return 'MEDIUM';
  return 'LOW';
}

function buildExplanation({ score, risk, critical, topCategory, matched }, language = 'en') {
  const txt = CHECKER_TRANSLATIONS[language]?.messageText;
  if (!matched.length) {
    return (
      txt?.explainNone ||
      'No strong fraud signals were found in this text. Stay careful: a message can still be unsafe, especially if it asks for money, codes or personal details.'
    );
  }
  if (critical) {
    return txt?.explainCritical
      ? txt.explainCritical.replace('{score}', String(score))
      : `This message contains a critical credential or remote-access request. Even one such request is enough to stop. The ${score}/100 score is deliberately floored at 75 for critical signals.`;
  }
  if (risk === 'HIGH') {
    return txt?.explainHigh
      ? txt.explainHigh.replace('{count}', String(matched.length)).replace('{topCategory}', topCategory)
      : `The language matches ${matched.length} risk signal${matched.length === 1 ? '' : 's'}, led by ${topCategory.toLowerCase()}. Treat the message as unsafe until you verify it through an official app or phone number you choose yourself.`;
  }
  if (risk === 'MEDIUM') {
    return txt?.explainMedium
      ? txt.explainMedium.replace('{topCategory}', topCategory)
      : `Some wording resembles common ${topCategory.toLowerCase()} patterns. It is not proof of fraud, but slow down and verify before replying, paying, tapping or sharing anything.`;
  }
  return (
    txt?.explainLow ||
    'Only mild signals were found. This does not guarantee the message is safe. Do not share OTPs, PINs, passwords or card details.'
  );
}

function buildActions({ risk, critical, matchedIds, topCategoryKey }, language = 'en') {
  const txt = CHECKER_TRANSLATIONS[language]?.messageText;
  const actions = [];
  if (matchedIds.has('otp') || matchedIds.has('pin') || matchedIds.has('password')) {
    actions.push(
      txt?.actionCred ||
        'Never share the code or PIN. If you already did, change the PIN immediately and call your bank.'
    );
  }
  if (matchedIds.has('screen-share') || matchedIds.has('apk')) {
    actions.push(
      txt?.actionScreen ||
        'Do not install the app or share your screen. End the call and uninstall any unknown app.'
    );
  }
  if (matchedIds.has('payment-request') || matchedIds.has('fee') || matchedIds.has('refund')) {
    actions.push(
      txt?.actionPayment ||
        'Do not approve a payment or send money. Check the transaction inside your official banking app.'
    );
  }
  if (matchedIds.has('government') || matchedIds.has('bank')) {
    actions.push(
      txt?.actionOrg ||
        'Contact the organisation using an official number or app — not the number or link in this message.'
    );
  }
  if (matchedIds.has('link') || matchedIds.has('short-link')) {
    actions.push(
      txt?.actionLink ||
        'Do not tap the link. Paste the URL text into the Link Check tool to inspect it without opening it.'
    );
  }
  if (risk === 'LOW') {
    actions.push(
      txt?.actionKeepLow ||
        'Keep the message if you need it, but do not reply with personal information.'
    );
  } else {
    actions.push(
      txt?.actionBlock ||
        'Do not reply. Block and report the sender after saving screenshots if the message is threatening.'
    );
  }
  if (critical) {
    actions.push(
      txt?.actionCritical1930 ||
        'If you already shared an OTP, PIN or card detail, call your bank and 1930 immediately.'
    );
  }
  if (topCategoryKey === 'Social manipulation' || topCategoryKey === 'Impersonation') {
    actions.push(
      txt?.actionTrusted ||
        'Tell a trusted person what happened and ask them to help you verify the request.'
    );
  }
  return [...new Set(actions)];
}

export function analyzeMessageLocally(text, language = 'en') {
  const input = String(text || '').trim();
  const trans = CHECKER_TRANSLATIONS[language];
  const ruleTrans = trans?.messageRules || {};
  const txt = trans?.messageText;

  if (!input) {
    return {
      type: 'message',
      source: 'local',
      score: 0,
      risk: 'LOW',
      category: txt?.noMessageCategory || 'No message entered',
      critical: false,
      matched: [],
      checks: MESSAGE_RULES.map((rule) => ({
        id: rule.id,
        label: ruleTrans[rule.id]?.label || rule.label,
        weight: rule.weight,
        critical: rule.critical,
        category: ruleTrans[rule.id]?.category || rule.category,
        matched: false,
        evidence: '',
      })),
      explanation:
        txt?.noMessageExplanation ||
        'Paste or type a message to see which transparent checks match.',
      actions: [
        txt?.noMessageAction ||
          'Enter an SMS, WhatsApp or email message. Do not include a real OTP, PIN or password.',
      ],
      disclaimer:
        txt?.disclaimerEmpty ||
        'Local rule-based analysis. Nothing is uploaded, stored or sent to a server. A LOW score does not guarantee safety.',
    };
  }

  const checks = MESSAGE_RULES.map((rule) => {
    let evidence = '';
    const positive = rule.patterns.some((pattern) => {
      const result = input.match(pattern);
      if (!result) return false;
      evidence = (result[0] || '').trim().slice(0, 120);
      return true;
    });
    const excluded = Boolean(
      rule.excludePatterns?.some((pattern) => pattern.test(input))
    );
    const matched = positive && !excluded;
    return {
      id: rule.id,
      label: ruleTrans[rule.id]?.label || rule.label,
      weight: rule.weight,
      critical: rule.critical,
      category: ruleTrans[rule.id]?.category || rule.category,
      categoryKey: rule.category,
      matched,
      evidence,
    };
  });

  const matchedChecks = checks.filter((check) => check.matched);
  const matchedIds = new Set(matchedChecks.map((check) => check.id));
  const critical = matchedChecks.some((check) => check.critical);
  const rawScore = matchedChecks.reduce((sum, check) => sum + check.weight, 0);
  const score = Math.min(100, critical ? Math.max(rawScore, 75) : rawScore);
  const risk = riskFromScore(score);
  const topMatch = [...matchedChecks].sort((a, b) => b.weight - a.weight)[0];
  const topCategory = topMatch ? topMatch.category : txt?.noStrongSignals || 'No strong fraud signals';
  const topCategoryKey = topMatch ? topMatch.categoryKey : 'No strong fraud signals';
  const category = critical ? txt?.criticalCategory || 'Credential or remote-access theft' : topCategory;

  return {
    type: 'message',
    source: 'local',
    score,
    risk,
    category,
    critical,
    matched: matchedChecks,
    checks,
    explanation: buildExplanation(
      { score, risk, critical, topCategory, matched: matchedChecks },
      language
    ),
    actions: buildActions({ risk, critical, matchedIds, topCategoryKey }, language),
    disclaimer:
      txt?.disclaimerFull ||
      'Local rule-based analysis. Nothing is uploaded, stored or sent to a server. This is educational guidance, not a guarantee or legal advice.',
    criticalRuleIds: [...CRITICAL_RULE_IDS],
  };
}
