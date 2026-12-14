/**
 * Multilingual and context-aware fraud detection rules for English, Hindi, Gujarati,
 * and common transliterated (Hinglish / Gujlish) scam expressions.
 *
 * All regexes are bounded and free of nested quantifiers to prevent ReDoS.
 */

export const DEFENSIVE_ADVICE_PATTERNS = [
  /\b(?:never|do not|don't|dont)\s+(?:share|give|tell|disclose|forward)\b[^.\n]{0,40}\b(?:otp|pin|password|cvv)\b/i,
  /\b(?:anyone|no one|bank)\s+(?:never\s+)?asks?\s+for\s+(?:your\s+)?(?:otp|pin|password|cvv)\b/i,
  /(?:ओटीपी|otp|पिन|pin|पासवर्ड).{0,30}(?:किसी को न|कभी न|साझा न|शेयर न|मत बताएं|मत दें)/i,
  /(?:ઓટીપી|otp|પિન|pin|પાસવર્ડ).{0,30}(?:કોઈને ન|ક્યારેય ન|શેર ન|ન આપો|ન જણાવો)/i,
];

export function isDefensiveSecurityAdvice(normalizedText) {
  return DEFENSIVE_ADVICE_PATTERNS.some((re) => re.test(normalizedText));
}

export const EXTENDED_RULES = Object.freeze([
  {
    id: 'EXT-OTP-REQ',
    category: 'otp_theft',
    type: 'credential_request',
    severity: 'high',
    messageKey: 'sms.warning.otpRequest',
    suppressWhenDefensive: true,
    patterns: [
      /\b(?:share|send|provide|enter|tell|forward|reply)\b[^.\n]{0,35}\b(?:otp|pin|cvv|password|passcode)\b/i,
      /\b(?:otp|pin|cvv|password)\b[^.\n]{0,35}\b(?:share|send|provide|enter|tell|forward)\b/i,
      /(?:ओटीपी|otp|पिन|पासवर्ड|cvv).{0,25}(?:बताएं|भेजें|साझा करें|शेयर करें|दर्ज करें|दें)/i,
      /(?:शेयर|साझा|बताएं|भेजें).{0,25}(?:ओटीपी|otp|पिन|पासवर्ड)/i,
      /(?:ઓટીપી|otp|પિન|પાસવર્ડ|cvv).{0,25}(?:આપો|મોકલો|જણાવો|શેર કરો|દાખલ કરો)/i,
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
    suppressWhenDefensive: true,
    patterns: [
      /\b(?:enter|type|confirm)\b[^.\n]{0,35}\bupi\s*pin\b[^.\n]{0,35}\b(?:receive|get|claim|accept)\b/i,
      /\b(?:upi\s*collect|collect\s*request|scan\s*qr)\b[^.\n]{0,35}\b(?:receive|get|refund|prize|cashback)\b/i,
      /(?:पैसे|रुपये|रिफंड).{0,30}(?:पाने|लेने).{0,25}(?:पिन|pin|qr)/i,
      /(?:પૈસા|રિફંડ).{0,30}(?:મેળવવા|લેવા).{0,25}(?:પિન|pin|qr)/i,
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
      /\b(?:electricity|power|bijli)\b[^.\n]{0,45}\b(?:disconnect|disconnected|cut\s*off|tonight|unpaid)\b/i,
      /(?:बिजली|लाइट).{0,35}(?:कट|काट|बंद|कनेक्शन)/i,
      /(?:વીજળી|લાઈટ).{0,35}(?:કપાઈ|કાપી|બંધ|કનેક્શન)/i,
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
      /\b(?:parcel|package|courier|customs|delivery)\b[^.\n]{0,45}\b(?:fee|charges|duty|pay|redelivery|address\s*update)\b/i,
      /(?:पार्सल|कूरियर|डिलीवरी).{0,35}(?:शुल्क|चार्ज|कस्टम|पता\s*अपडेट)/i,
      /(?:પાર્સલ|કુરિયર|ડિલિવરી).{0,35}(?:ચાર્જ|ફી|કસ્ટમ|સરનામું\s*અપડેટ)/i,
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
  const defensive = isDefensiveSecurityAdvice(normalizedText);
  const indicators = [];
  const categories = new Set();

  for (const rule of EXTENDED_RULES) {
    if (rule.suppressWhenDefensive && defensive) {
      continue;
    }
    if (rule.patterns.some((re) => re.test(normalizedText))) {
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
    defensive,
    indicators,
    categories: Array.from(categories),
  };
}
