/**
 * Multilingual and context-aware fraud detection rules for English, Hindi, Gujarati,
 * and common transliterated (Hinglish / Gujlish) scam expressions.
 *
 * All regexes are bounded and free of nested quantifiers to prevent ReDoS.
 */

const REQUEST_VERB = '(?:share|give|tell|disclose|forward|send|provide|enter|reply|scan|click|update|verify|ask|install|download)';
const NEGATED_ACTION = new RegExp(
  `\\b(?:never|do not|don't|dont|must not|should not|will never)\\s+${REQUEST_VERB}\\b(?:\\s+or\\s+${REQUEST_VERB}\\b)*`,
  'gi'
);

// Gujarati puts “is not needed” after the PIN or PIN-entry phrase.
const GUJARATI_PIN_NOT_NEEDED =
  /(?:પિન|\bpin\b)(?:\s*ની|\s+(?:નાખવ|આપવ|(?:દાખલ|એન્ટર)\s+કરવ)(?:ાની|ો|ું))?\s+(?:કોઈ\s+)?(?:જરૂર|જરૂરી|જરૂરિયાત)\s+(?:(?:પડતી|હોતી)\s+)?નથી/giu;
const GUJARATI_MONEY = '(?:પૈસા|રૂપિયા|રિફંડ)';
const GUJARATI_RECEIVE_MONEY = String.raw`${GUJARATI_MONEY}[^.!?;।]{0,30}(?:મેળવવા|લેવા)`;
const GUJARATI_ENTER_PIN = String.raw`(?:પિન|\bpin\b)\s+(?:નાખો|(?:દાખલ|એન્ટર)\s+કરો)`;

// Mask only the negated action. A safety disclaimer can accompany a real request.
function maskAdvice(text) {
  return text
    .replace(GUJARATI_PIN_NOT_NEEDED, '.')
    .replace(/\b(?:never|do not|don't|dont) click[^.!\n]{0,28}\bto (?:update|verify)\b/gi, '.')
    .replace(NEGATED_ACTION, '.')
    .replace(/(?:न|मत|नहीं)\s*(?:बताएं|बताएँ|भेजें|दें|करें|डालें|साझा करें|शेयर करें)|(?:ન|નહીં)\s*(?:આપો|મોકલો|જણાવો|કરો|શેર કરો)/gu, '.')
    .replace(/\b(?:mat|nahi|na)\s+(?:karo|karna|bhejo|aapo|moklo|batana)\b/gi, '.');
}

const OUTAGE_NOTICE_CONTEXT =
  /\b(?:maintenance|repairs?|outage|scheduled to be disconnected|(?:scheduled|planned)\s+(?:(?:power|electricity|service)\s+)?(?:cut|interruption|disconnection|shutdown))\b|रखरखाव|मरम्मत|निर्धारित कटौती|સમારકામ|જાળવણી|આયોજિત વીજકાપ/i;
const OUTAGE_TIME_WINDOW =
  /\b(?:from|between)\s+\d{1,2}(?::\d{2})?\s*(?:[ap]m)?\s+(?:to|until|and)\s+(?:\d{1,2}|noon|midnight)/i;

const UTILITY_COLLECTION_CUES = [
  /\b(?:unpaid|overdue|arrears|non[- ]?payment|outstanding dues)\b/i,
  /\b(?:unless you pay|pay(?:ing)?\s+(?:here|through|via|using|at|on|now|online|by|your|the|to)|make (?:a |the )?payment|payment (?:link|is made)|call immediately)\b/i,
  /\bpay\s+(?:₹|rs\.?|inr)?\s*\d/i,
  /बकाया|भुगतान करें|भुगतान करना|पैसे भेज|बिल (?:भरें|चुकाएं)|तुरंत कॉल/i,
  /બાકી બિલ|બિલ બાકી|ચુકવણી કરો|ચૂકવણી કરો|પૈસા મોકલ|બિલ ભરો|તરત કૉલ/i,
];

function isRoutineOutageNotice(text) {
  const describesOutage = OUTAGE_NOTICE_CONTEXT.test(text) || OUTAGE_TIME_WINDOW.test(text);
  return describesOutage && !UTILITY_COLLECTION_CUES.some((cue) => cue.test(text));
}

export const EXTENDED_RULES = Object.freeze([
  {
    id: 'EXT-NEW-NUMBER',
    category: 'impersonation',
    type: 'money_request',
    severity: 'high',
    messageKey: 'sms.warning.newNumber',
    patterns: [
      /(?:new (?:phone|number|mobile|sim)|changed my number|lost my phone|phone (?:is )?broken|naya number|navo number|नया नंबर|नंबर बदल|ફોન ખોવાઈ|નંબર બદલ|નવો નંબર).{0,160}(?:send money|transfer|lend me|send me (?:money|cash|₹|rs|inr|\d)|pay (?:this|my)|send ₹|paise|paisa|pese|पैसे|रुपये|પૈસા|રૂપિયા)/i,
    ],
  },
  {
    id: 'EXT-ACCOUNT-LURE',
    category: 'account_phishing',
    type: 'account_lure',
    severity: 'high',
    messageKey: 'sms.warning.accountLure',
    patterns: [
      /\b(?:mailbox|password|email account|microsoft 365|account|inbox)\b.{0,65}\b(?:expir\w*|suspend\w*|locked|disabled|quota|full|unusual activity)\b.{0,120}\b(?:sign in|log in|login|verify|click|revalidate|https?|keep current password)\b/i,
      /\b(?:click here|follow (?:this|the) link)\b.{0,45}\b(?:verify|confirm|restore|unlock)\b.{0,25}\b(?:account|password|mailbox|identity)\b/i,
      /(?:ईमेल|खाता|એકાઉન્ટ|ઈમેલ).{0,50}(?:बंद|लॉक|સસ્પેન્ડ|બંધ).{0,70}(?:लिंक|क्लिक|લિંક|ક્લિક)/i,
    ],
  },
  {
    id: 'EXT-PAYMENT-CHANGE',
    category: 'payment_request',
    type: 'payment_change',
    severity: 'high',
    messageKey: 'sms.warning.paymentChange',
    patterns: [
      /\b(?:invoice|payment|wire|transfer|pay)\b.{0,100}\b(?:new|changed|updated|different)\s+(?:bank |payment )?(?:account|details|instructions)\b/i,
      /\b(?:bank details|bank account)\b.{0,35}\b(?:changed|updated)\b.{0,85}\b(?:pay|wire|transfer|invoice)\b/i,
      /\b(?:buy|purchase|get)\b.{0,28}\bgift cards?\b.{0,80}\b(?:send|share|email|text)\b.{0,35}\b(?:codes?|photos?|pictures?)\b/i,
    ],
  },
  {
    id: 'EXT-OTP-REQ',
    category: 'otp_theft',
    type: 'credential_request',
    severity: 'high',
    messageKey: 'sms.warning.otpRequest',
    patterns: [
      /\b(?:send|share|forward|tell|provide|reply with)\b[^.!?]{0,36}\b(?:verification|login|security|one[- ]time|whatsapp)\s+(?:code|password)\b/i,
      /\b(?:otp|pin|password|cvv)\b[^.!?]{0,24}\b(?:bhejo|batao|aapo|moklo|batavo|share karo)\b/i,
      /(?:ओटीपी|पासवर्ड|પિન|ઓટીપી|otp).{0,24}(?:भेजो|बताओ|बताएँ|મોકલી આપો)/i,
      /\b(?:share|send|provide|enter|tell|forward|reply)\b[^.\n]{0,35}\b(?:otp|pin|cvv|password|passcode)\b/i,
      /\b(?:otp|pin|cvv|password)\b[^.\n]{0,35}\b(?:share|send|provide|enter|tell|forward)\b/i,
      /(?:ओटीपी|otp|पिन|पासवर्ड|cvv)[^.!।]{0,25}(?:बताएं|भेजें|साझा करें|शेयर करें|दर्ज करें|दें)/i,
      /(?:शेयर|साझा|बताएं|भेजें).{0,25}(?:ओटीपी|otp|पिन|पासवर्ड)/i,
      /(?:ઓટીપી|otp|પિન|પાસવર્ડ|cvv)[^.!।]{0,25}(?:આપો|મોકલો|જણાવો|શેર કરો|દાખલ કરો)/i,
      /(?:શેર|મોકલો|આપો|જણાવો).{0,25}(?:ઓટીપી|otp|પિન|પાસવર્ડ)/i,
    ],
  },
  {
    id: 'EXT-KYC-THREAT',
    category: 'kyc_fraud',
    type: 'kyc_impersonation',
    severity: 'high',
    messageKey: 'sms.warning.kycThreat',
    patterns: [
      /\b(?:verify|update)\s+(?:(?:your|my|the)\s+)?(?:aadhaar|pan|kyc)\s+online\b/i,
      /\b(?:verify|update|reactivate|complete)\b[^.!?]{0,30}\b(?:aadhaar|pan|kyc)\b[^!?]{0,65}\b(?:https?|click|link|online now|immediately|avoid|urgent)\b/i,
      /\b(?:kyc|aadhaar|pan)\b.{0,50}\b(?:click|tap|https?|bit\.ly)\b/i,

      /\b(?:kyc|account|bank|sim|card|pan|aadhaar)\b[^.\n]{0,45}\b(?:block|blocked|suspend|suspended|deactivat|freeze|closed|expired)\b/i,
      /\b(?:block|blocked|suspend|suspended|deactivat|freeze|closed)\b[^.\n]{0,45}\b(?:kyc|account|sim|pan|aadhaar)\b/i,
      /(?:केवाईसी|kyc|खाता|बैंक|सिम|आधार|पैन).{0,35}(?:बंद|ब्लॉक|सस्पेंड|रद्द|निष्क्रिय)/i,
      /(?:કેવાયસી|kyc|ખાતું|બેંક|સિમ|આધાર|પાન).{0,35}(?:બંધ|બ્લોક|સસ્પેન્ડ|રદ)/i,
    ],
  },
  {
    id: 'EXT-UPI-REQ',
    category: 'upi_fraud',
    type: 'upi_pin_trap',
    severity: 'high',
    messageKey: 'sms.warning.upiFraud',
    patterns: [
      /\b(?:enter|type|confirm)\b[^.\n]{0,35}\bupi\s*pin\b[^.\n]{0,35}\b(?:receive|get|claim|accept)\b/i,
      /\b(?:upi\s*collect|collect\s*request|scan\s*qr)\b[^.\n]{0,35}\b(?:receive|get|refund|prize|cashback)\b/i,
      /(?:पैसे|रुपये|रिफंड).{0,30}(?:पाने|लेने).{0,25}(?:पिन|pin|qr)/i,
      new RegExp(String.raw`${GUJARATI_RECEIVE_MONEY}[^.!?;।]{0,25}(?:પિન|\bpin\b|qr)`, 'iu'),
      // Across a sentence break, require an explicit instruction to enter the PIN.
      new RegExp(String.raw`${GUJARATI_RECEIVE_MONEY}.{0,60}${GUJARATI_ENTER_PIN}`, 'iu'),
      new RegExp(String.raw`${GUJARATI_ENTER_PIN}[^.!?;।]{0,35}${GUJARATI_MONEY}\s+(?:મેળવ|મળ|લેવા)`, 'iu'),
    ],
  },
  {
    id: 'EXT-LOTTERY',
    category: 'lottery_prize',
    type: 'lottery_prize',
    severity: 'high',
    messageKey: 'sms.warning.lotteryPrize',
    patterns: [
      /\b(?:won|winner|congratulations|lucky\s*draw|jackpot|lottery|kbc)\b[^.\n]{0,50}\b(?:prize|lakh|crore|reward|cash|gift|claim)\b/i,
      /(?:लॉटरी|इनाम|विजेता|बधाई|लकी\s*ड्रॉ).{0,35}(?:लाख|करोड़|रुपये|जीत|क्लेम|ईनाम)/i,
      /(?:લોટરી|ઇનામ|ઈનામ|વિજેતા|અભિનંદન|લકી\s*ડ્રો).{0,35}(?:લાખ|કરોડ|રૂપિયા|જીત્યા|ક્લેમ)/i,
    ],
  },
  {
    id: 'EXT-JOB-SCAM',
    category: 'job_scam',
    type: 'fake_job_offer',
    severity: 'high',
    messageKey: 'sms.warning.jobScam',
    patterns: [
      /\b(?:job|interview|hiring|recruitment|vacancy)\b.{0,80}\b(?:pay|send|deposit)\b.{0,36}\b(?:registration fee|security deposit|processing fee|joining fee)\b/i,
      /\b(?:part[\s-]*time|work\s*from\s*home|online\s*job|data\s*entry)\b[^.\n]{0,50}\b(?:earn|rs\.?|inr|daily|registration\s*fee|deposit)\b/i,
      /(?:घर\s*बैठे|पार्ट\s*टाइम|ऑनलाइन\s*नौकरी).{0,35}(?:कमाएं|रुपये|फीस|रजिस्ट्रेशन)/i,
      /(?:ઘરે\s*બેઠા|પાર્ટ\s*ટાઈમ|ઓનલાઈન\s*નોકરી).{0,35}(?:કમાઓ|રૂપિયા|ફી|રજીસ્ટ્રેશન)/i,
    ],
  },
  {
    id: 'EXT-ELEC-BILL',
    category: 'utility_scam',
    type: 'electricity_bill_threat',
    severity: 'high',
    messageKey: 'sms.warning.electricityScam',
    patterns: [
      /\b(?:electricity|power|bijli)\b[^.\n]{0,45}\b(?:disconnect(?:ed|ion)?|be cut|cut\s*off|shut off|tonight|unpaid)\b/i,
      /\b(?:disconnect(?:ed|ion)?|cut(?:\s*off)?|shut off)\b[^.\n]{0,45}\b(?:electricity|power|bijli)\b/i,
      /(?:बिजली|लाइट).{0,35}(?:कट|काट|बंद|कनेक्शन)/i,
      /(?:વીજળી|લાઈટ).{0,35}(?:કપાઈ|કાપી|બંધ|કનેક્શન)/i,
    ],
  },
  {
    id: 'EXT-CHALLAN-APP',
    category: 'government_impersonation',
    type: 'challan_app_install',
    severity: 'high',
    messageKey: 'sms.warning.challanApp',
    context: /\b(?:(?:e[-\s]?)?challans?|traffic (?:fine|ticket))\b/i,
    patterns: [
      /\b(?:install|download)\s+(?:(?:the|this|our|an?)\s+)?(?:attached|enclosed)\s+(?:android\s+)?(?:app(?:lication)?|apk)\b/i,
      /\binstall\s+(?:(?:the|this|an?)\s+)?(?:android\s+)?(?:app(?:lication)?|apk)\s+(?:attached|from (?:the|this) attachment)\b/i,
    ],
  },
  {
    id: 'EXT-GOV-IMP',
    category: 'government_impersonation',
    type: 'government_impersonation',
    severity: 'medium',
    messageKey: 'sms.warning.govImpersonation',
    patterns: [
      /\b(?:pm\s*kisan|pmjay|ayushman|income\s*tax\s*refund|tax\s*refund|uidai|epfo)\b[^.\n]{0,45}\b(?:verify|claim|click|update|fee|link)\b/i,
      /(?:सरकारी\s*योजना|पीएम\s*किसान|टैक्स\s*रिफंड|आयुष्मान).{0,35}(?:लिंक|क्लिक|अपडेट|सत्यापित|फीस)/i,
      /(?:સરકારી\s*યોજના|પીએમ\s*કિસાન|ટેક્સ\s*રિફંડ|આયુષ્માન).{0,35}(?:લિંક|ક્લિક|અપડેટ|ફી)/i,
    ],
  },
  {
    id: 'EXT-DELIVERY-FEE',
    category: 'delivery_scam',
    type: 'delivery_fee_scam',
    severity: 'medium',
    messageKey: 'sms.warning.deliveryScam',
    patterns: [
      /\b(?:parcel|package|courier|customs|delivery|shipment)\b.{0,90}(?<![/.-])\b(?:pay\b(?!\s+on delivery)|redelivery|address\s*update|payment required|unpaid|fee due|charges due|bhugtan|bhejo|chukvo)\b/i,
      /\b(?:pay|send)\b.{0,38}\b(?:redelivery|release your (?:parcel|package)|customs fee)\b/i,
      /(?:पार्सल|कूरियर|डिलीवरी|parcel).{0,75}(?:शुल्क|चार्ज|कस्टम|पता\s*अपडेट|भेजें|भुगतान|जमा करें)/i,
      /(?:પાર્સલ|કુરિયર|ડિલિવરી|parcel).{0,75}(?:ચાર્જ|ફી|કસ્ટમ|સરનામું\s*અપડેટ|મોકલો|ચૂકવો|ચુકવો)/i,
    ],
  },
  {
    id: 'EXT-GAMING-SCAM',
    category: 'gaming_scam',
    type: 'gaming_reward_scam',
    severity: 'medium',
    messageKey: 'sms.warning.gamingScam',
    patterns: [
      /\b(?:free\s*uc|free\s*diamonds|robux|v-bucks|skin\s*giveaway|gaming\s*reward)\b/i,
      /(?:फ्री\s*डायमंड|गेम\s*इनाम|मुफ्त\s*स्किन)/i,
      /(?:ફ્રી\s*ડાયમંડ|ગેમ\s*ઇનામ|મફત\s*સ્કિન)/i,
    ],
  },
  {
    id: 'EXT-SHOP-REFUND',
    category: 'shopping_refund',
    type: 'shopping_refund_scam',
    severity: 'medium',
    messageKey: 'sms.warning.shoppingRefund',
    patterns: [
      /\b(?:refund|cashback|voucher)\b[^.\n]{0,40}\b(?:claim|click|expire|pending|link)\b/i,
      /(?:रिफंड|कैशबैक|वाउचर).{0,30}(?:क्लेम|क्लिक|लिंक)/i,
      /(?:રિફંડ|કેશબેક|વાઉચર).{0,30}(?:ક્લેમ|ક્લિક|લિંક)/i,
    ],
  },
  {
    id: 'EXT-INVEST-SCAM',
    category: 'investment_scam',
    type: 'investment_scam',
    severity: 'medium',
    messageKey: 'sms.warning.investmentScam',
    patterns: [
      /\b(?:guaranteed\s*profit|double\s*your\s*money|vip\s*trading|crypto\s*signal)\b/i,
      /(?:गारंटीड\s*मुनाफा|पैसा\s*डबल|ट्रेडिंग\s*ग्रुप)/i,
      /(?:ખાતરીપૂર્વક\s*નફો|પૈસા\s*ડબલ|ટ્રેડિંગ\s*ગ્રુપ)/i,
    ],
  },
  {
    id: 'EXT-URGENCY',
    category: 'urgency',
    type: 'urgency_pressure',
    severity: 'medium',
    messageKey: 'sms.warning.urgency',
    patterns: [
      /\b(?:urgent|immediately|final\s*warning|act\s*now|last\s*chance)\b/i,
      /\bwithin\s+\d+\s*(?:min|mins|minutes|hr|hrs|hours)\b/i,
      /(?:तुरंत|अंतिम\s*चेतावनी|जल्दी\s*करें|आज\s*ही)/i,
      /(?:તાત્કાલિક|છેલ્લી\s*ચેતવણી|તરત\s*જ|આજે\s*જ)/i,
    ],
  },
  {
    id: 'EXT-ID-PAN',
    category: 'identity_theft',
    type: 'sensitive_id_number',
    severity: 'medium',
    messageKey: 'sms.warning.sensitiveId',
    patterns: [/\b[A-Z]{5}\d{4}[A-Z]\b/i],
  },
]);

export function evaluateExtendedRules(normalizedText) {
  const requestText = maskAdvice(normalizedText.replace(/\s+/g, ' '));
  const indicators = [];
  const categories = new Set();

  for (const rule of EXTENDED_RULES) {
    if (rule.context && !rule.context.test(requestText)) continue;
    if (rule.type === 'electricity_bill_threat' && isRoutineOutageNotice(requestText)) {
      continue;
    }
    if (rule.patterns.some((re) => re.test(requestText))) {
      indicators.push({
        ruleId: rule.id,
        source: 'extended',
        type: rule.type,
        severity: rule.severity,
        messageKey: rule.messageKey,
      });
      categories.add(rule.category);
    }
  }

  return {
    indicators,
    categories: Array.from(categories),
  };
}
