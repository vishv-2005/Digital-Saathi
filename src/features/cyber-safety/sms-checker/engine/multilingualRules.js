/**
 * Multilingual and context-aware fraud detection rules for English, Hindi, Gujarati,
 * and common transliterated (Hinglish / Gujlish) scam expressions.
 *
 * All regexes are bounded and free of nested quantifiers to prevent ReDoS.
 */

const REQUEST_VERB = '(?:pay|share|give|tell|disclose|forward|send|provide|enter|reply|scan|click|update|verify|ask|install|download|allow|grant|let)';
const NEGATED_ACTION = new RegExp(
  `\\b(?:never|do not|don't|dont|must not|should not|will never)\\s+${REQUEST_VERB}\\b(?:\\s+or\\s+${REQUEST_VERB}\\b)*`,
  'gi'
);

// Gujarati puts “is not needed” after the PIN or PIN-entry phrase.
const GUJARATI_PIN_NOT_NEEDED =
  /(?:પિન|\bpin\b)(?:\s*ની|\s+(?:નાખવ|આપવ|(?:દાખલ|એન્ટર)\s+કરવ)(?:ાની|ો|ું))?\s+(?:કોઈ\s+)?(?:જરૂર|જરૂરી|જરૂરિયાત)\s+(?:(?:પડતી|હોતી)\s+)?નથી/giu;
// Mask the PIN with its negated sharing instruction so refund wording alone cannot trigger a warning.
const GUJARATI_PIN_DO_NOT_SHARE =
  /(?:પિન|\bpin\b)\s+(?:કોઈને\s+(?:પણ\s+)?)?(?:(?:ન|નહીં)\s+શેર\s+કરો|શેર\s+(?:(?:ન|નહીં)\s+કરો|કરશો\s+(?:નહીં|નહિ)))/giu;
const GUJARATI_MONEY = '(?:પૈસા|રૂપિયા|રિફંડ)';
const GUJARATI_RECEIVE_MONEY = String.raw`${GUJARATI_MONEY}[^.!?;।]{0,30}(?:મેળવવા|લેવા)`;
const GUJARATI_ENTER_PIN = String.raw`(?:પિન|\bpin\b)\s+(?:નાખો|(?:દાખલ|એન્ટર)\s+કરો)`;

// Mask only the negated action. A safety disclaimer can accompany a real request.
function maskAdvice(text) {
  return text
    .replace(/\b(?:do not|don't|does not|doesn't|never)\s+(?:need|require)\s+(?:access|permission)\b/gi, '.')
    .replace(GUJARATI_PIN_NOT_NEEDED, '.')
    .replace(GUJARATI_PIN_DO_NOT_SHARE, '.')
    .replace(/\b(?:never|do not|don't|dont)\s+(?:click|tap|call|reply)[^.!?\n]{0,30}\bto\s+claim\s+(?:a\s+)?(?:fake\s+)?(?:lottery|prize|reward|winnings)\b/gi, '.')
    .replace(/\b(?:never|do not|don't|dont) click[^.!\n]{0,28}\bto (?:update|verify|claim)\b/gi, '.')
    .replace(/\b(?:no need to|(?:do not|don't|dont) (?:have|need) to) (?:pay|enter|claim)\b/gi, '.')
    .replace(/\b(?:never|do not|don't|dont|must not|should not)\s+(?:install|download)[^.!?\n]{0,45}\bor\s+(?:share|send|give|tell|provide)\b/gi, '.')
    .replace(/\b(?:will never|never)\s+(?:ask|tell)\s+(?:you\s+)?to\s+(?:install|download|share|send|pay)\b/gi, '.')
    .replace(NEGATED_ACTION, '.')
    .replace(/(?<![\p{L}\p{M}])(?:न|मत|नहीं)\s*(?:बताएं|बताएँ|बताइए|भेजें|दें|करें|डालें|साझा करें|शेयर करें)|(?<![\p{L}\p{M}])(?:ન|નહીં)\s*(?:આપો|મોકલો|જણાવો|કરો|શેર કરો)/gu, '.')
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

// Hindi, Gujarati and code-mixed instructions commonly put the attached app before the verb.
const ATTACHED = '(?:attached|enclosed|संलग्न|अटैच|साथ भेजा(?: गया)?|साथ भेजी(?: गई)?|जोड़ा गया|जोड़ी गई|જોડેલ(?:ી|ા|ું)?|અટેચ|સાથે (?:આવેલી|મોકલેલી|મોકલેલ))';
const APP_FILE = '(?:(?:android|एंड्रॉयड|એન્ડ્રોઇડ)\\s+)?(?:app(?:lication)?|apk|ऐप|एप|एपीके|એપ્લિકેશન|એપ|ઍપ|એપીકે)';
const INSTALL_REQUEST = '(?:install|download|इंस्ट[ॉा]ल|डाउनलोड|[ઇઈ]ન્સ્ટ[ોૉ]લ|ડાઉનલોડ)\\s+(?:karo\\b|karein\\b|karen\\b|kijiye\\b|करें|करो|कीजिए|કરો)';

// Match the destination and the instruction together so completed transfers stay clear.
const NEW_BANK_ACCOUNT = String.raw`(?:नए|नये|बदले हुए|નવા|બદલાયેલા|naye|naya|nava|new)\s+(?:(?:बैंक|બેંક|bank)\s+)?(?:खाते|ખાતા|account|khate|khata)\s*(?:में|માં|mein|me|ma)`;
const TRANSFER_REQUEST = String.raw`(?:भेजें|भेजिए|भेजो|મોકલો|bhejo\b|moklo\b|(?:जमा|भुगतान|ट्रांसफर|જમા|ચુકવણી|ચૂકવણી|ટ્રાન્સફર|transfer|payment)\s+(?:करें|करो|કરો|karo\b))`;
const INVOICE_REDIRECTION = new RegExp(
  NEW_BANK_ACCOUNT + String.raw`\s+(?:(?:रकम|राशि|पैसे|રકમ|પૈસા|paisa|paise|amount)\s+)?` + TRANSFER_REQUEST, 'iu'
);

const MESSAGE_LINK = String.raw`(?:लिंक|लिङ्क|લિંક|\blink\b)\s*(?:पर|में|खोलकर|पर क्लिक करके|પર|માં|ખોલીને|પર ક્લિક કરીને|par|pe|kholkar)`;
const YOUR_PASSWORD = String.raw`(?:(?:अपना|आपका|તમારો|તમારો ઈમેલ|apna|tamaro|your)\s+)?(?:पासवर्ड|પાસવર્ડ|password)`;
const ENTER_PASSWORD = String.raw`(?:डालें|डालिए|डालो|નાખો|daalo|dalo|nakho|(?:दर्ज|दाखिल|દાખલ|એન્ટર|enter)\s+(?:करें|करो|કરો|karo|kijiye))(?![\p{L}\p{M}])`;
const LINK_PASSWORD_REQUEST = new RegExp([MESSAGE_LINK, YOUR_PASSWORD, ENTER_PASSWORD].join(String.raw`\s+`), 'iu');

const GIFT_CARD = String.raw`(?:गिफ़?्ट\s*कार्ड|ગિફ્ટ\s*કાર્ડ|\bgift[ -]?cards?\b)`;
const BUY_CARD = String.raw`(?:ख़?रीद(?:कर|ें|ो|िए)|ખરીદ(?:ીને|ી|ો)|kharid(?:o|kar|i|ine)|buy\s+(?:karo|करो|કરો))`;
const CARD_CODE = String.raw`(?:कोड|કોડ|\bcodes?\b)`;
const SHARE_CODE = String.raw`(?:भेज(?:ें|ो|िए| दो)|મોકલો|bhejo|moklo|(?:शेयर|શેર|share)\s+(?:करें|करो|કરો|karo))(?![\p{L}\p{M}])`;
const CODE_RECIPIENT = String.raw`(?:मुझे|हमें|संदेश में|મને|અમને|મેસેજમાં|mujhe|mane|message mein)`;
const BUY_AND_SHARE_CARD_CODE = new RegExp(
  String.raw`${GIFT_CARD}\s+${BUY_CARD}(?![\p{L}\p{M}]).{0,60}?${CARD_CODE}\s+(?:${CODE_RECIPIENT}\s+){0,2}${SHARE_CODE}`,
  'iu'
);

const SENSITIVE_DETAILS = String.raw`\b(?:(?:bank|card|login)\s+details|cvv|password|card number)\b`;
const HINGLISH_SEND = String.raw`(?:bhej(?:o|ein|en|iye)|bhej\s+(?:do|dein|dijiye))\b`;
const LINK_TARGET = String.raw`(?:https?:\/\/|(?:[a-z0-9-]{1,63}\.){1,4}[a-z]{2,24}\b)`;
const MESSAGE_DESTINATION = String.raw`(?:is (?:number|link)|(?:\+91[ -]?)?\d{10}\b|${LINK_TARGET})`;
// A shutdown notice alone can be genuine. Tie the threat to a nearby verification instruction.
const SHUTDOWN_THREAT = String.raw`\b(?:account|khata|sim|number)\b(?:\s+(?:aaj|kal|se|raat|subah|baje|\d{1,2}(?::\d{2})?)){0,5}\s+(?:band|block|deactivate)\s+ho\s+(?:jayega|jaayega|jayegi)\b`;
const VERIFY_VERB = String.raw`verify\s+(?:karein|karen|karo)\b`;
const VERIFY_AT_LINK = String.raw`(?:${VERIFY_VERB}\s*:?\s*${MESSAGE_DESTINATION}|(?:is|iss)\s+link\s+(?:par|pe)\s+${VERIFY_VERB})`;
const CALL_TO_REACTIVATE = String.raw`(?:active|reactivate|verify)\s+karne\s+ke\s+liye\s+${MESSAGE_DESTINATION}\s+(?:par|pe)\s+call\s+(?:karein|karen|karo)\b`;
const SHUTDOWN_VERIFY_REQUEST = new RegExp(String.raw`${SHUTDOWN_THREAT}.{0,120}?\b(?:${VERIFY_AT_LINK}|${CALL_TO_REACTIVATE})`, 'i');

const RECHARGE_ACTION = String.raw`recharge\s+(?:karein|karen|karo)\b`;
const AT_THIS_LINK = String.raw`(?:is|iss)\s+link\s+(?:par|pe)\b`;
const LINKED_RECHARGE = String.raw`(?:${RECHARGE_ACTION}\s+${AT_THIS_LINK}|${AT_THIS_LINK}\s+${RECHARGE_ACTION})`;
const LINKED_DISPUTE = String.raw`dispute\s+(?:(?:file|raise)\s+)?karne\s+ke\s+liye\s+(?:(?:ye|yeh|is)\s+)?link\s+(?:kholo|kholen|open karo)\b`;
const FINANCIAL_ALERT_LINKS = [
  new RegExp(String.raw`\bfastag\s+(?:blacklist(?:ed)?|block(?:ed)?)\b.{0,100}?\b${LINKED_RECHARGE}[\s:]{1,8}${LINK_TARGET}`, 'i'),
  new RegExp(String.raw`\b(?:unknown|unrecognized|anjaan)\s+beneficiary\b.{0,100}?\b${LINKED_DISPUTE}[\s:]{1,8}${LINK_TARGET}`, 'i'),
];
const SENSITIVE_DETAIL_REQUESTS = [
  new RegExp(String.raw`${SENSITIVE_DETAILS}\s+(?:(?:mujhe|humein|hamein)\s+|${MESSAGE_DESTINATION}\s+par\s+)?${HINGLISH_SEND}`, 'iu'),
  new RegExp(String.raw`${SENSITIVE_DETAILS}\s+(?:confirm\s+(?:karein|karen|karo)|(?:daal|dal)\s+ke\s+(?:(?:instantly|abhi|turant)\s+)?pay\s+(?:karein|karo))\s+${MESSAGE_DESTINATION}`, 'iu'),
];

const MONEY_AMOUNT = String.raw`(?:(?:₹|rs\.?|inr)\s*)?\d[\d,]{0,12}(?:\s+(?:rupaye|rupees))?`;
const LOAN_FEE = String.raw`(?:processing fees?|gst (?:fees?|charges?))\b(?:\s+of\s+${MONEY_AMOUNT})?`;
const PAY_LOAN_FEE = String.raw`\bpay\s+(?:(?:a|the|your)\s+)?${LOAN_FEE}`;
const FEE_NAME = String.raw`\b(?:(?:processing|withdrawal|registration|delivery)\s+)?(?:fees?|charges?|penalty)\b`;
const FEE_WITH_AMOUNT = String.raw`${FEE_NAME}(?:\s+${MONEY_AMOUNT})?`;
const PAYMENT_DESTINATION = String.raw`(?:\bis\s+(?:number|upi)(?:\s+id)?\b|\b\d{10}\b)`;
const FEE_TRANSFER_REQUESTS = [
  // The recipient can appear before or after the send instruction in Hinglish.
  new RegExp(String.raw`${FEE_WITH_AMOUNT}\s+${HINGLISH_SEND}\s+${PAYMENT_DESTINATION}`, 'i'),
  new RegExp(String.raw`${FEE_WITH_AMOUNT}\s+${PAYMENT_DESTINATION}\s+par\s+${HINGLISH_SEND}`, 'i'),
  new RegExp(String.raw`${PAYMENT_DESTINATION}\s+par\s+${FEE_WITH_AMOUNT}\s+${HINGLISH_SEND}`, 'i'),
  new RegExp(String.raw`\bpenalty\s+bachne\s+ke\s+liye\s+${MONEY_AMOUNT}\s+(?:turant\s+)?${PAYMENT_DESTINATION}\s+par\s+${HINGLISH_SEND}`, 'i'),
];

const DAILY_RETURN_PROMISE = String.raw`\b(?:daily|roz|har din)\s+\d{1,7}(?:\s*[-–]\s*\d{1,7})?\s*(?:%|percent|rupaye|rupees)?\s+returns?\s+(?:company\s+)?(?:milta hai|milenge|milega|degi|denge)\b`;
const RETURN_PROMISE = new RegExp(String.raw`\b(?:paisa|paise|pese)\s+(?:double|dugna|duguna)\b(?!\s+(?:hue|hua|huye|nahi|nahin)\b)|${DAILY_RETURN_PROMISE}`, 'i');

const GUJARATI_RUPEE_AMOUNT = String.raw`(?:₹\s*)?\p{Nd}[\p{Nd},]{0,12}(?:\s*રૂપિયા)?`;
const GUJARATI_PAY_FEE = String.raw`(?:ભરો|ચૂકવો|ચુકવો|મોકલો)(?![\p{L}\p{M}]|\s+(?:નહીં|નહિ))`;
const GUJARATI_JOB_FEE = String.raw`(?:ભરતી|નોકરી|જોબ).{0,160}?${GUJARATI_RUPEE_AMOUNT}\s+(?:નોંધણી|રજિસ્ટ્રેશન)\s+ફી`;
const GUJARATI_CODE_REQUEST = String.raw`(?:\p{Nd}{1,2}|ચાર|છ|આઠ)\s+અંકનો\s+કોડ\s+(?:જણાવો|મોકલો|શેર કરો)(?![\p{L}\p{M}]|\s+(?:નહીં|નહિ))`;

const HINDI_RUPEE_AMOUNT = String.raw`(?:₹\s*)?\p{Nd}[\p{Nd},]{0,12}(?:\s*(?:रुपये|रुपए|रुपया))?`;
const HINDI_UPFRONT_FEE = String.raw`(?:(?:एकमुश्त|पंजीकरण|रजिस्ट्रेशन|प्रोसेसिंग|प्रसंस्करण)\s+){0,2}(?:शुल्क|फीस)`;
const HINDI_FEE_DEMAND = String.raw`के\s+लिए\s+(?:पहले\s+)?(?:${HINDI_RUPEE_AMOUNT}\s+(?:का\s+)?)?${HINDI_UPFRONT_FEE}\s+(?:(?:के रूप में\s+)?${HINDI_RUPEE_AMOUNT}\s+)?(?:का\s+)?(?:भुगतान करें|जमा करें|चुकाएं|चुकाएँ|भरें)`;

const HINDI_CALLBACK = String.raw`(?<!\p{Nd})(?:\+91[ -]?)?\p{Nd}{5}[ -]?\p{Nd}{5}\s+पर\s+(?:कॉल|फोन|फ़ोन)\s+(?:करें|करो|कीजिए)`;
const HINDI_MOBILE_SHUTDOWN = String.raw`(?:(?:आपका|आपकी)\s+)?(?:मोबाइल\s+(?:नंबर|नम्बर)|नंबर|नम्बर|सिम(?:\s+कार्ड)?)\s+(?:स्थायी रूप से\s+)?(?:बंद|निष्क्रिय|ब्लॉक)\s+(?:हो|कर\s+(?:दिया|दी))\s+जा(?:ए|ये)(?:गा|गी)`;
const HINDI_CALLBACK_OR_SHUTDOWN = new RegExp(String.raw`${HINDI_CALLBACK}[\s,।.!]+(?:अन्यथा|वरना|वर्ना|नहीं\s+तो)\s+${HINDI_MOBILE_SHUTDOWN}`, 'u');

const HINDI_DISCLOSE = String.raw`(?:बताएं|बताएँ|बताइए|बताइये|बताओ|भेजें|भेजिए|शेयर करें|साझा करें)`;
const HINDI_CODE = String.raw`(?:(?:\p{Nd}{1,2}|चार|छह|छ:|छः|आठ)\s+अंकों\s+का\s+कोड|सत्यापन\s+कोड)`;
const HINDI_SUPPORT_RECIPIENT = String.raw`(?:(?:हमारे|अपने)\s+)?(?:सहायता\s+)?(?:एजेंट|प्रतिनिधि)(?:\s+\p{Nd}{10})?\s+को`;

export const EXTENDED_RULES = Object.freeze([
  {
    id: 'EXT-BANK-CONTACT-CHANGE',
    category: 'impersonation',
    type: 'bank_contact_change',
    severity: 'high',
    messageKey: 'sms.warning.bankContactChange',
    context: /\b(?:bank|sbi|pnb|hdfc|icici|axis|kotak)\s+(?:(?:update|customer)\s+)?(?:department|helpdesk|support|care|manager|team)\b/i,
    patterns: [
      /\b(?:(?:naya|new) number|number (?:change|badal) ho gaya[, ]+(?:ye|yeh) naya)\s+(?:hai\s+)?(?:\+91[ -]?)?\d{10}\b.{0,64}\b(?:purana|purane|old)\s+number\s+(?:ko\s+)?ignore\s+(?:karo|karein|karen)\b/i,
    ],
  },
  {
    id: 'EXT-LOST-WALLET',
    category: 'impersonation',
    type: 'money_request',
    severity: 'high',
    messageKey: 'sms.warning.lostWallet',
    patterns: [
      new RegExp(String.raw`\b(?:lost my wallet|my wallet (?:was stolen|is missing))\b.{0,110}?\b(?:send|transfer|wire)\s+(?:me\s+)?(?:money|cash|${MONEY_AMOUNT})\s+(?:urgently\s+)?(?:to|via)\s+(?:(?:this|my|the)\s+)?(?:upi(?:\s+id)?|bank account)\b`, 'i'),
    ],
  },
  {
    id: 'EXT-NEW-NUMBER',
    category: 'impersonation',
    type: 'money_request',
    severity: 'high',
    messageKey: 'sms.warning.newNumber',
    patterns: [
      /(?:फ़ोन|फोन|मोबाइल)\s+(?:खो गया|गुम (?:हो गया|गया)|चोरी हो गया).{0,140}(?:पैसे|रुपये|रुपए|रकम)\s+(?:भेज(?:िए|ें|ो| दो| दीजिए)|ट्रांसफर (?:करें|करो))/u,
      /(?:new (?:phone|number|mobile|sim)|changed my number|lost my (?:phone|wallet|purse)|wallet (?:is )?(?:lost|stolen|missing)|dropped my wallet|phone (?:is )?broken|naya number|navo number|नया नंबर|नंबर बदल|ફોન ખોવાઈ|નંબર બદલ|નવો નંબર).{0,160}(?:send money|transfer|lend me|send me (?:money|cash|₹|rs|inr|\d)|pay (?:this|my|the)|send ₹|need (?:cash|money)|paise|paisa|pese|पैसे|रुपये|પૈસા|રૂપિયા)/i,
      /(?:send money|transfer|lend me|send me (?:money|cash|₹|rs|inr|\d)|need (?:cash|money)|send ₹).{0,120}\b(?:lost my (?:phone|wallet|purse)|wallet (?:is )?(?:lost|stolen|missing)|dropped my wallet)\b/i,
    ],
  },
  {
    id: 'EXT-FINANCIAL-ALERT-LINK',
    category: 'account_phishing',
    type: 'financial_alert_link',
    severity: 'high',
    messageKey: 'sms.warning.financialAlertLink',
    patterns: FINANCIAL_ALERT_LINKS,
  },
  {
    id: 'EXT-ACCOUNT-LURE',
    category: 'account_phishing',
    type: 'account_lure',
    severity: 'high',
    messageKey: 'sms.warning.accountLure',
    patterns: [
      LINK_PASSWORD_REQUEST,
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
      INVOICE_REDIRECTION,
      BUY_AND_SHARE_CARD_CODE,
      /\b(?:invoice|payment|wire|transfer|pay)\b.{0,100}\b(?:new|changed|updated|different)\s+(?:bank |payment )?(?:account|details|instructions)\b/i,
      /\b(?:bank details|bank account)\b.{0,35}\b(?:changed|updated)\b.{0,85}\b(?:pay|wire|transfer|invoice)\b/i,
      /\b(?:buy|purchase|get)\b.{0,28}\bgift cards?\b.{0,80}\b(?:send|share|email|text)\b.{0,35}\b(?:codes?|photos?|pictures?)\b/i,
    ],
  },
  {
    id: 'EXT-SENSITIVE-DETAILS',
    category: 'account_phishing',
    type: 'credential_request',
    severity: 'high',
    messageKey: 'sms.warning.sensitiveDetails',
    patterns: SENSITIVE_DETAIL_REQUESTS,
  },
  {
    id: 'EXT-OTP-REQ',
    category: 'otp_theft',
    type: 'credential_request',
    severity: 'high',
    messageKey: 'sms.warning.otpRequest',
    patterns: [
      new RegExp(String.raw`सीवीवी\s+${HINDI_DISCLOSE}`, 'u'),
      new RegExp(String.raw`${HINDI_CODE}\s+${HINDI_SUPPORT_RECIPIENT}\s+${HINDI_DISCLOSE}`, 'u'),
      new RegExp(String.raw`${HINDI_SUPPORT_RECIPIENT}\s+${HINDI_CODE}\s+${HINDI_DISCLOSE}`, 'u'),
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
      SHUTDOWN_VERIFY_REQUEST,
      HINDI_CALLBACK_OR_SHUTDOWN,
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
      new RegExp(String.raw`\brefund\b\s+(?:મેળવવા|લેવા)[^.!?;।]{0,40}${GUJARATI_ENTER_PIN}`, 'iu'),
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
      /\b(?:mobile|phone) number (?:has won|was selected|has been selected)\b.{0,100}?\b(?:lottery|lucky draw)\b.{0,80}?\b(?:contact|email|call)\s+(?:(?:our|the|your)\s+)?agent\b.{0,85}?\bto claim\b/i,
      /\b(?:lottery|lucky draw)\b.{0,50}\b(?:winner list|winner|jeet(?:a|e))\b.{0,85}\bclaim(?:\s+karne ke liye)?\s*:?\s*(?:\+91[ -]?)?\d{10}\b/i,
      /\b(?:lottery|lucky\s*draw|jackpot|sweepstakes)\b.{0,110}\b(?:claim\s+(?:your|the|this)\s+(?:prize|winnings|reward|cash|amount)|to\s+claim|call\s+to\s+claim|click\s+to\s+claim)\b/i,
      /\bclaim\s+(?:your|the|this)\b[^.\n]{0,40}\b(?:lottery|lucky\s*draw|jackpot|prize|winnings)\b/i,
      /\b(?:won|winner|congratulations|lucky\s*draw|jackpot|lottery|kbc)\b[^.\n]{0,50}\b(?:prize|lakh|crore|reward|cash|gift|claim)\b/i,
      /(?:लॉटरी|इनाम|विजेता|बधाई|लकी\s*ड्रॉ).{0,35}(?:लाख|करोड़|रुपये|जीत|क्लेम|ईनाम)/i,
      /(?:લોટરી|ઇનામ|ઈનામ|વિજેતા|અભિનંદન|લકી\s*ડ્રો).{0,35}(?:લાખ|કરોડ|રૂપિયા|જીત્યા|ક્લેમ)/i,
    ],
  },
  {
    id: 'EXT-FEE-TRANSFER',
    category: 'payment_request',
    type: 'fee_transfer_request',
    severity: 'high',
    messageKey: 'sms.warning.feeTransfer',
    patterns: FEE_TRANSFER_REQUESTS,
  },
  {
    id: 'EXT-GUJARATI-JOB-PAYOUT-FEE',
    category: 'payment_request',
    type: 'advance_fee_request',
    severity: 'high',
    messageKey: 'sms.warning.advanceFee',
    patterns: [
      new RegExp(String.raw`${GUJARATI_JOB_FEE}(?:\s+${GUJARATI_PAY_FEE}|[.!।,\s]{1,8}(?:વોટ્સએપ|વોટ્સઍપ|whatsapp)\s+કરો\s+(?:\+91[ -]?)?\p{Nd}{10})`, 'iu'),
      new RegExp(String.raw`(?:પોલિસી|વીમા|બોનસ).{0,140}?રકમ\s+(?:છોડવા|મેળવવા|લેવા)\s+માટે\s+(?:પહેલાં?\s+)?(?:${GUJARATI_RUPEE_AMOUNT}\s+)?(?:એક વખતની\s+)?પ્રોસેસિંગ\s+ફી\s+${GUJARATI_PAY_FEE}`, 'u'),
    ],
  },
  {
    id: 'EXT-HINDI-JOB-PAYOUT-FEE',
    category: 'payment_request',
    type: 'advance_fee_request',
    severity: 'high',
    messageKey: 'sms.warning.advanceFee',
    patterns: [
      new RegExp(String.raw`(?:नौकरी|भर्ती|नियुक्ति).{0,160}?(?:सीट|जगह|पद)\s+पक्क[ाी]\s+करने\s+${HINDI_FEE_DEMAND}`, 'u'),
      new RegExp(String.raw`(?:पॉलिसी|बीमा|बोनस).{0,160}?(?:राशि|बोनस)\s+(?:जारी करने|पाने|प्राप्त करने)\s+${HINDI_FEE_DEMAND}`, 'u'),
    ],
  },
  {
    id: 'EXT-LOAN-ADVANCE-FEE',
    category: 'payment_request',
    type: 'advance_fee_request',
    severity: 'high',
    messageKey: 'sms.warning.loanFee',
    context: /\bloan\b/i,
    patterns: [
      new RegExp(String.raw`\bto (?:disburse|release)\b.{0,60}?${PAY_LOAN_FEE}\s+(?:in advance|up[ -]?front)\b`, 'i'),
      new RegExp(String.raw`${PAY_LOAN_FEE}\s+(?:before (?:we can |we )?(?:release|disburse)|to (?:release|disburse))\b`, 'i'),
      new RegExp(String.raw`\bpre[ -]?approved\b.{0,65}?[.;:]\s*(?:a\s+)?${LOAN_FEE}\s+(?:is\s+)?required[.,;!\s]{1,8}reply\s+yes\s+to\s+(?:proceed|continue)\b`, 'i'),
    ],
  },
  {
    id: 'EXT-ADVANCE-FEE',
    category: 'payment_request',
    type: 'advance_fee_request',
    severity: 'high',
    messageKey: 'sms.warning.advanceFee',
    context: /\b(?:job|offer letter|appointment letter|joining|prize|benefit|sarkari scheme)\b|नौकरी|भर्ती|इनाम|पुरस्कार|सरकारी योजना|નોકરી|ઇનામ|ઈનામ|પુરસ્કાર|સરકારી યોજના/iu,
    patterns: [
      /\b(?:pay|send|transfer)\s+(?:(?:a|an|the|your)\s+)?(?:(?:advance|registration|processing|joining)\s+)?fee\s+(?:before\b|to\s+(?:unlock|release|receive|claim|get)\b)/i,
      /(?:पहले|पाने के लिए|मिलने से पहले|પહેલાં|પહેલા|માટે|\b(?:pehle|pehla|ke liye|mate)\b)\s+(?:(?:रजिस्ट्रेशन|प्रोसेसिंग|નોંધણી|પ્રોસેસિંગ|registration|processing|advance|joining)\s+)?(?:फीस?|शुल्क|ફી|શુલ્ક|fee)\s+(?:भेजें|भेजो|भरें|મોકલો|ભરો|ચૂકવો|bhejo\b|moklo\b|bharo\b)/iu,
    ],
  },
  {
    id: 'EXT-JOB-ADVANCE-DEPOSIT',
    category: 'job_scam',
    type: 'fake_job_offer',
    severity: 'high',
    messageKey: 'sms.warning.jobScam',
    context: /\b(?:job|naukri|joining|form filling|ghar se kaam)\b/i,
    patterns: [
      new RegExp(String.raw`\b(?:advance (?:mein|me)|pehle)\s+(?:${MONEY_AMOUNT}\s+)?security deposit\s+(?:lagega|dena (?:hoga|padega)|jama karo)\b`, 'i'),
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
    context: /\b(?:(?:e[-\s]?)?challans?|traffic (?:fine|ticket))\b|चालान|ચલણ|ચલાન/i,
    patterns: [
      new RegExp(ATTACHED + '\\s+' + APP_FILE + '(?:\\s+को|ને)?\\s+' + INSTALL_REQUEST, 'iu'),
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
      /(?:सरकारी\s*योजना|पीएम\s*किसान|टैक्स\s*रिफंड|आयुष्मान).{0,35}(?:लिंक|क्लिक|अपडेट|सत्यापित)/i,
      /(?:સરકારી\s*યોજના|પીએમ\s*કિસાન|ટેક્સ\s*રિફંડ|આયુષ્માન).{0,35}(?:લિંક|ક્લિક|અપડેટ)/i,
      /(?:सरकारी\s*योजना|पीएम\s*किसान|टैक्स\s*रिफंड|आयुष्मान).{0,35}फीस\s*(?:दें|भेजें|भरें|चुकाएं)/u,
      /(?:સરકારી\s*યોજના|પીએમ\s*કિસાન|ટેક્સ\s*રિફંડ|આયુષ્માન).{0,35}ફી\s*(?:આપો|મોકલો|ભરો|ચૂકવો)/u,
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
    id: 'EXT-REMOTE-APP-CODE',
    category: 'account_phishing',
    type: 'remote_access_code',
    severity: 'high',
    messageKey: 'sms.warning.remoteAccessCode',
    patterns: [
      /\b(?:install|download|open|use)\b[^.\n]{0,45}\b(?:anydesk|teamviewer|quicksupport|rustdesk|ultraviewer|ammyy|remote[\s-]access(?:\s+app)?)\b.{0,90}\b(?:share|send|give|tell|provide|read)\b[^.\n]{0,35}\b(?:code|id|pin|number|digits?)\b/i,
      /\b(?:anydesk|teamviewer|quicksupport|rustdesk|ultraviewer|remote[\s-]access(?:\s+app)?)\b[^.\n]{0,35}\b(?:install|download|open)\b.{0,90}\b(?:share|send|give|tell|provide|read)\b[^.\n]{0,35}\b(?:code|id|pin|number|digits?)\b/i,
      /\binstall\s+(?:(?:the|our)\s+)?(?:anydesk|teamviewer|remote desktop)(?:\s+app)?[\s,.;]+(?:and\s+|then\s+)?(?:share|send|tell us)\s+(?:(?:the|your)\s+)?(?:(?:\d{1,2}[- ]digit|access|session|connection)\s+)?code\b/i,
      new RegExp(String.raw`(?:anydesk|teamviewer|રિમોટ એક્સેસ)\s+(?:એપ|ઍપ|એપ્લિકેશન|app)\s+${INSTALL_REQUEST}(?:\s+અને|[.,।])\s+(?:(?:અમારા\s+)?(?:પ્રતિનિધિને|એજન્ટને|સહાયકને)\s+)?${GUJARATI_CODE_REQUEST}`, 'iu'),
    ],
  },
  {
    id: 'EXT-REFUND-SCREEN',
    category: 'shopping_refund',
    type: 'refund_screen_control',
    severity: 'high',
    messageKey: 'sms.warning.refundScreenControl',
    context: /\brefund(?:s|ed)?\b|र[िी]फ़?ंड|રિફંડ|રીફંડ/i,
    patterns: [
      new RegExp(String.raw`\b(?:anydesk|teamviewer|remote (?:access|desktop))(?:\s+app)?\s+${INSTALL_REQUEST}`, 'iu'),
      /\b(?:allow|let|enable)\s+(?:us|me|support|(?:our|the) (?:support )?agent)\s+(?:to\s+)?control\s+your\s+screen\b/i,
      /\b(?:needs?|requires?)\s+(?:access|permission)\s+to\s+control\s+your\s+screen\b/i,
      /\b(?:give|grant|allow)\s+(?:(?:us|me|support|(?:our|the) agent)\s+)?(?:remote\s+)?(?:control\s+of\s+your\s+screen|screen\s+control)\b/i,
      /(?:स्क्रीन|स्क्रिन)(?:\s+का)?\s+(?:नियंत्रण|कंट्रोल)\s+(?:दें|दो|दीजिए|दीजिये)/u,
      /(?:સ્ક્રીન|સ્ક્રિન)(?:નું|નો)?\s+(?:નિયંત્રણ|કંટ્રોલ|કન્ટ્રોલ)\s+(?:આપો|આપશો)/u,
      /\bscreen\s+(?:(?:ka|no|nu)\s+)?control\s+(?:do\b|dein\b|dijiye\b|aapo\b|apo\b|दें|दो|આપો)/iu,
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
    id: 'EXT-INVEST-DEPOSIT',
    category: 'investment_scam',
    type: 'investment_scam',
    severity: 'high',
    messageKey: 'sms.warning.investmentScam',
    context: RETURN_PROMISE,
    patterns: [
      new RegExp(String.raw`\b(?:pehle|pahle)\s+${MONEY_AMOUNT}\s+(?:lagana|lagaana)\s+(?:padega|hoga)\b`, 'i'),
      new RegExp(String.raw`${MONEY_AMOUNT}\s+(?:jama|deposit)\s+(?:karo|karein)\b`, 'i'),
      new RegExp(String.raw`\bgroup\s+(?:ka|ki)\s+fees?\s+${MONEY_AMOUNT}\s+hai[.!,:;\s]{1,8}${PAYMENT_DESTINATION}\s+par\s+${HINGLISH_SEND}`, 'i'),
      /\b(?:deposit|paise|paisa|amount)\s+(?:bhejo|bhejein|moklo|transfer karo)\b/i,
      /\b(?:send|transfer)\s+(?:(?:a|the|your)\s+)?deposit\b/i,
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

// Ignore only the settled fee phrase. A parcel receipt can still demand another payment.
const HINDI_PAID_FEE = /(?:शुल्क|चार्ज|फीस)(?: का भुगतान)?\s+(?:पहले (?:ही|से)\s+)?(?:जमा (?:था|है|हो गया|हो चुका)|चुका दिया गया|चुकाया गया|कर दिया गया)/gu;
const GUJARATI_PAID_FEE = /(?:ચાર્જ|ફી)\s+(?:(?:અગાઉથી|પહેલેથી)\s+)?(?:ભરેલ(?:ો|ી|ા|ું) (?:હત[ાીો]|છે)|(?:ચૂકવાઈ|ચુકવાઈ|ભરાઈ) (?:ગઈ|ગયો)|ચૂકવી દીધી)/gu;

export function evaluateExtendedRules(normalizedText) {
  const requestText = maskAdvice(normalizedText.replace(/\s+/g, ' '));
  const indicators = [];
  const categories = new Set();

  for (const rule of EXTENDED_RULES) {
    if (rule.context && !rule.context.test(requestText)) continue;
    if (rule.type === 'electricity_bill_threat' && isRoutineOutageNotice(requestText)) {
      continue;
    }
    const text = rule.type === 'delivery_fee_scam'
      ? requestText.replace(HINDI_PAID_FEE, '.').replace(GUJARATI_PAID_FEE, '.')
      : requestText;
    if (rule.patterns.some((re) => re.test(text))) {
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
