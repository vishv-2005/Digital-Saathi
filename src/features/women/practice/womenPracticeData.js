/**
 * 15 fictional practice scenarios for the Women portal.
 * Practice Mode only. No real links, phone numbers, accounts, or payment handles.
 * Every scenario has exactly four options (A–D) and one correct option id.
 */
import { WOMEN_PRACTICE_TRANSLATIONS } from './womenPracticeTranslations';

export const WOMEN_SCENARIOS = [
  {
    id: 'scenario-upi-collect',
    number: 1,
    category: 'UPI safety',
    title: 'The “receive money” request',
    situation:
      'You are selling a kurta online for ₹1,800. The buyer sends a UPI collect request and says, “Approve this to receive your payment.” Your phone shows a request to pay ₹1,800.',
    options: [
      { id: 'approve', letter: 'A', label: 'Approve it quickly so the buyer does not cancel.' },
      { id: 'decline', letter: 'B', label: 'Decline the request, check your bank app, and report the buyer.' },
      { id: 'share-pin', letter: 'C', label: 'Enter your UPI PIN and ask the buyer to confirm after.' },
      { id: 'send-qr', letter: 'D', label: 'Send a QR code back so both payments cancel out.' },
    ],
    correctOptionId: 'decline',
    explanation:
      'A UPI collect request asks you to pay, not to receive. Approving it would send ₹1,800 to the buyer. Your bank balance is the real proof of payment, not a message or screenshot.',
    learningPoints: [
      'A UPI PIN is needed to send money, never to receive it.',
      'Read the payee name and amount on every request.',
      'For online sales, use the marketplace payment system where possible.',
    ],
  },
  {
    id: 'scenario-qr-market',
    number: 2,
    category: 'UPI safety',
    title: 'The QR code at the market',
    situation:
      'At a market, you scan a shop’s QR code for a ₹650 purchase. The payment app shows the payee name “Ravi Enterprises” instead of the shop’s name, “Meera Handlooms.”',
    options: [
      { id: 'pay-anyway', letter: 'A', label: 'Pay anyway; shop names are often different.' },
      { id: 'check-first', letter: 'B', label: 'Cancel and confirm the correct payee with the shopkeeper.' },
      { id: 'pay-double', letter: 'C', label: 'Pay ₹1,300 so the shop can refund the extra.' },
      { id: 'share-screen', letter: 'D', label: 'Share your screen with the shopkeeper to fix it.' },
    ],
    correctOptionId: 'check-first',
    explanation:
      'The payee name is part of your verification. If it does not match the business, stop and confirm before paying. A real shopkeeper can show the correct QR or registered name.',
    learningPoints: [
      'Check both the payee name and the amount before confirming.',
      'A mismatch is a reason to pause, not a minor detail.',
      'Never share your screen during a payment.',
    ],
  },
  {
    id: 'scenario-electricity-sms',
    number: 3,
    category: 'Phishing',
    title: 'The electricity disconnection SMS',
    situation:
      'You receive an SMS: “Your electricity will be disconnected tonight. Pay ₹20 immediately: http://power-bill-pay.top/verify.” You do have an electricity bill due next week.',
    options: [
      { id: 'tap-link', letter: 'A', label: 'Tap the link and pay ₹20 to avoid disconnection.' },
      { id: 'official-app', letter: 'B', label: 'Open the official electricity app or website yourself and check.' },
      { id: 'call-sms', letter: 'C', label: 'Call the phone number in the SMS for confirmation.' },
      { id: 'forward', letter: 'D', label: 'Forward it to five friends to warn them.' },
    ],
    correctOptionId: 'official-app',
    explanation:
      'The urgency and the unusual link are classic phishing signals. Verify through the official app or website you already use — never through the message link or number.',
    learningPoints: [
      'Urgency is used to stop you from checking.',
      'Open the official app yourself instead of using a link.',
      'Report the message as spam and delete it.',
    ],
  },
  {
    id: 'scenario-delivery-link',
    number: 4,
    category: 'Phishing',
    title: 'The parcel that needs a small fee',
    situation:
      'A WhatsApp message says your parcel is held and you must pay ₹25 customs through a link. You are expecting a delivery, but the message came from an unknown number.',
    options: [
      { id: 'pay-fee', letter: 'A', label: 'Pay ₹25; it is a small amount and the parcel may be real.' },
      { id: 'official-courier', letter: 'B', label: 'Open the courier’s official app and track the parcel there.' },
      { id: 'send-details', letter: 'C', label: 'Send your address and Aadhaar to release the parcel.' },
      { id: 'click-then-check', letter: 'D', label: 'Click the link just to see whether the website looks real.' },
    ],
    correctOptionId: 'official-courier',
    explanation:
      'Small fees are bait. The link can collect card details or install malware. Check the delivery only inside the courier’s official app or website.',
    learningPoints: [
      'A small amount does not make a request safe.',
      'Never send identity documents to an unknown delivery contact.',
      'Track parcels through the official app you already use.',
    ],
  },
  {
    id: 'scenario-job-fee',
    number: 5,
    category: 'Job scam',
    title: 'The work-from-home registration fee',
    situation:
      'A recruiter messages you on WhatsApp about a ₹35,000-per-month work-from-home job. Before an interview, they ask for a ₹2,500 “registration and training fee.”',
    options: [
      { id: 'pay-fee', letter: 'A', label: 'Pay the fee; good jobs often have onboarding costs.' },
      { id: 'verify-company', letter: 'B', label: 'Verify the company independently and refuse to pay.' },
      { id: 'send-aadhaar', letter: 'C', label: 'Send Aadhaar and PAN to prove you are serious.' },
      { id: 'ask-friend-pay', letter: 'D', label: 'Ask a friend to pay the fee on your behalf.' },
    ],
    correctOptionId: 'verify-company',
    explanation:
      'A genuine employer pays you; you do not pay to be hired. Verify the role through the company’s official website or a known contact before sharing documents.',
    learningPoints: [
      'Registration, training and security fees are common job-scam signals.',
      'Do not share Aadhaar, PAN or bank details before verification.',
      'Search the company and recruiter independently.',
    ],
  },
  {
    id: 'scenario-kyc-call',
    number: 6,
    category: 'Bank fraud',
    title: 'The bank KYC call',
    situation:
      'A caller says he is from your bank and that your KYC has expired. He asks you to read the OTP sent to your phone so he can “renew it before your account is blocked.”',
    options: [
      { id: 'read-otp', letter: 'A', label: 'Read the OTP; he knows your name and bank.' },
      { id: 'hang-up', letter: 'B', label: 'Hang up, then call the bank using the number on your card.' },
      { id: 'whatsapp-otp', letter: 'C', label: 'Send the OTP on WhatsApp so there is a record.' },
      { id: 'install-app', letter: 'D', label: 'Install the app he sends to complete KYC.' },
    ],
    correctOptionId: 'hang-up',
    explanation:
      'Bank staff never ask for an OTP. Knowing your name does not prove identity. End the call and contact the bank through its official app or the number printed on your card.',
    learningPoints: [
      'Never share an OTP, PIN, CVV or password with anyone.',
      'Caller ID and personal details can be spoofed.',
      'Do not install apps sent by unknown callers.',
    ],
  },
  {
    id: 'scenario-screen-share',
    number: 7,
    category: 'Bank fraud',
    title: 'The screen-sharing “customer care”',
    situation:
      'You search for a shopping app’s customer care number. A person answers and asks you to install a remote-support app and share your screen to process a refund.',
    options: [
      { id: 'install', letter: 'A', label: 'Install it; the refund cannot be processed otherwise.' },
      { id: 'end-call', letter: 'B', label: 'End the call and use customer care inside the official app.' },
      { id: 'share-pin', letter: 'C', label: 'Share the screen but hide your UPI PIN.' },
      { id: 'read-otp', letter: 'D', label: 'Read the OTP aloud while sharing the screen.' },
    ],
    correctOptionId: 'end-call',
    explanation:
      'Screen sharing lets a stranger see your messages and OTPs. Genuine support does not need remote access to your phone. Use contact options inside the official app.',
    learningPoints: [
      'No genuine support agent needs to see or control your screen.',
      'Fake customer-care numbers often appear in search results.',
      'A refund never requires an OTP, PIN or remote-access app.',
    ],
  },
  {
    id: 'scenario-fake-profile',
    number: 8,
    category: 'Social safety',
    title: 'The profile that feels too perfect',
    situation:
      'A new online contact says all the right things, calls you “special” within days, refuses video calls, and then asks for ₹20,000 for a medical emergency abroad.',
    options: [
      { id: 'send-money', letter: 'A', label: 'Send part of the money; the story sounds serious.' },
      { id: 'stop-verify', letter: 'B', label: 'Stop sending money, save evidence, and report the profile.' },
      { id: 'send-photo', letter: 'C', label: 'Send a private photo to prove you care.' },
      { id: 'share-bank', letter: 'D', label: 'Share your bank details so they can repay you later.' },
    ],
    correctOptionId: 'stop-verify',
    explanation:
      'Quick emotional intensity, refusal to video call, and sudden money requests are romance-scam signals. Do not send money or private photos. Save evidence and report.',
    learningPoints: [
      'Love-bombing and urgency are manipulation tactics.',
      'Verify identity before trusting a long-distance relationship.',
      'Never send money or identity documents to someone you have not met.',
    ],
  },
  {
    id: 'scenario-image-threat',
    number: 9,
    category: 'Image safety',
    title: 'The image blackmail threat',
    situation:
      'Someone claims to have an edited private image of you and threatens to post it unless you pay ₹15,000. They send a screenshot of your public profile.',
    options: [
      { id: 'pay', letter: 'A', label: 'Pay once to make the threat stop.' },
      { id: 'send-more', letter: 'B', label: 'Send another photo to show the first one is fake.' },
      { id: 'save-report', letter: 'C', label: 'Do not pay, save evidence, report the account and call 1930.' },
      { id: 'delete-all', letter: 'D', label: 'Delete every account and hope the person goes away.' },
    ],
    correctOptionId: 'save-report',
    explanation:
      'Paying encourages more demands. Preserve the threat and account details, report to the platform and cybercrime.gov.in, and call 1930 for financial extortion. Call 112 if you feel in immediate danger.',
    learningPoints: [
      'Do not pay or send more images.',
      'Save screenshots, usernames, URLs and timestamps.',
      'Use official reporting and support: cybercrime.gov.in, 1930, 112, 181.',
    ],
  },
  {
    id: 'scenario-marketplace',
    number: 10,
    category: 'Shopping safety',
    title: 'Pay outside the app',
    situation:
      'You agree to buy a second-hand phone through a marketplace. The seller asks you to cancel the order and pay through a personal UPI ID for a “discount.”',
    options: [
      { id: 'pay-direct', letter: 'A', label: 'Pay directly; the discount is worth it.' },
      { id: 'keep-platform', letter: 'B', label: 'Keep the payment inside the marketplace and decline the discount.' },
      { id: 'send-deposit', letter: 'C', label: 'Send a 50% deposit to hold the phone.' },
      { id: 'share-otp', letter: 'D', label: 'Share the OTP so the seller can “confirm” the order.' },
    ],
    correctOptionId: 'keep-platform',
    explanation:
      'Off-platform payments remove buyer protection and make disputes harder. Keep the transaction inside the marketplace and never share an OTP to “confirm” a purchase.',
    learningPoints: [
      'Off-platform discounts are a common marketplace scam.',
      'Use the platform’s payment and dispute system.',
      'No seller needs your OTP to complete a sale.',
    ],
  },
  {
    id: 'scenario-investment-group',
    number: 11,
    category: 'Investment scam',
    title: 'The guaranteed-return group',
    situation:
      'A Telegram group shows screenshots of people earning “double” in a crypto plan. An admin asks you to deposit ₹10,000 and promises a guaranteed ₹20,000 in 48 hours.',
    options: [
      { id: 'deposit', letter: 'A', label: 'Deposit ₹10,000; the screenshots look real.' },
      { id: 'small-test', letter: 'B', label: 'Send a smaller amount first to test the system.' },
      { id: 'leave-report', letter: 'C', label: 'Leave the group, do not invest, and report the account.' },
      { id: 'borrow', letter: 'D', label: 'Borrow money to invest before the offer closes.' },
    ],
    correctOptionId: 'leave-report',
    explanation:
      'Guaranteed or doubled returns are a hallmark of investment fraud. Screenshots and small early payouts can be faked to build trust. Do not send money; report the group.',
    learningPoints: [
      'No legitimate investment guarantees a high return in days.',
      'Small payouts may be bait for a larger deposit.',
      'Check investment advice with a registered professional.',
    ],
  },
  {
    id: 'scenario-clicked-link',
    number: 12,
    category: 'Recovery',
    title: 'I already clicked the link',
    situation:
      'You tapped a suspicious “bank verification” link and entered your card number, but not the OTP. The page now asks for your OTP and CVV.',
    options: [
      { id: 'enter-otp', letter: 'A', label: 'Enter the OTP to see whether the page is real.' },
      { id: 'close-block', letter: 'B', label: 'Close the page, block the card through the bank app, and call the bank.' },
      { id: 'wait', letter: 'C', label: 'Wait for the bank to call you about the attempt.' },
      { id: 'forward', letter: 'D', label: 'Forward the link to friends to ask if it looks real.' },
    ],
    correctOptionId: 'close-block',
    explanation:
      'Close the page without entering more details. Block the card through the official bank app or helpline, explain what happened, and monitor transactions. If money is taken, call 1930 immediately.',
    learningPoints: [
      'Stop entering data the moment something feels wrong.',
      'Block the card and inform the bank through official channels.',
      'Call 1930 immediately if money leaves your account.',
    ],
  },
  {
    id: 'scenario-digital-arrest',
    number: 13,
    category: 'Impersonation',
    title: 'The fake police “digital arrest” video call',
    situation:
      'A caller in a police-style uniform on a WhatsApp video call says your Aadhaar is linked to a parcel crime. They say you are under “digital arrest,” must stay on camera, and must transfer ₹25,000 for “verification.”',
    options: [
      { id: 'stay-pay', letter: 'A', label: 'Stay on the video call and transfer ₹25,000 to clear your name.' },
      { id: 'hang-up-verify', letter: 'B', label: 'End the call immediately, tell a trusted person, and report on 1930 or cybercrime.gov.in.' },
      { id: 'send-id', letter: 'C', label: 'Show your Aadhaar and bank balance on camera to prove you are innocent.' },
      { id: 'keep-secret', letter: 'D', label: 'Do not tell anyone at home because the caller warned you it is confidential.' },
    ],
    correctOptionId: 'hang-up-verify',
    explanation:
      'Indian police and agencies never conduct a “digital arrest” over video call or demand money for verification. Secrecy and fear are used to stop you from checking with family or real authorities.',
    learningPoints: [
      'There is no legal concept of “digital arrest” on a video call.',
      'Real police never ask for money to close or verify an investigation.',
      'Hang up, tell someone you trust, and report the caller at 1930 or cybercrime.gov.in.',
    ],
  },
  {
    id: 'scenario-instant-loan',
    number: 14,
    category: 'Loan scam',
    title: 'The instant loan app asking for contacts',
    situation:
      'You need ₹15,000 urgently and see an ad for an unknown instant loan app. It promises approval in 5 minutes without documents, but asks for access to all your contacts and photos, plus a ₹999 upfront fee.',
    options: [
      { id: 'allow-pay', letter: 'A', label: 'Allow contacts and photos access and pay ₹999 to get the loan fast.' },
      { id: 'use-registered', letter: 'B', label: 'Avoid the app, pay nothing upfront, and apply only through an RBI-registered bank or NBFC.' },
      { id: 'give-backup', letter: 'C', label: 'Install the app but give a friend’s phone number as reference.' },
      { id: 'pay-half', letter: 'D', label: 'Pay ₹500 first to test if the loan arrives.' },
    ],
    correctOptionId: 'use-registered',
    explanation:
      'Unverified loan apps often steal contacts and photos to harass or blackmail borrowers later, or disappear after taking the upfront fee. Always borrow only from RBI-registered banks or verified lenders.',
    learningPoints: [
      'A genuine lender does not need access to your personal photo gallery or contact list.',
      'Upfront “processing fees” for instant loans are a common advance-fee scam.',
      'Check whether a lender is registered with the RBI before installing or applying.',
    ],
  },
  {
    id: 'scenario-public-wifi',
    number: 15,
    category: 'Device safety',
    title: 'Banking on free public Wi-Fi',
    situation:
      'While waiting at a railway station, your phone connects to a free open Wi-Fi network with no password. You need to transfer ₹5,000 using your banking or UPI app.',
    options: [
      { id: 'use-wifi', letter: 'A', label: 'Make the payment on the free Wi-Fi to save mobile data.' },
      { id: 'switch-mobile-data', letter: 'B', label: 'Turn off public Wi-Fi and switch to your own mobile data before opening banking apps.' },
      { id: 'incognito-wifi', letter: 'C', label: 'Use incognito mode on the browser while staying on the open Wi-Fi.' },
      { id: 'share-hotspot', letter: 'D', label: 'Ask a stranger nearby to share their open hotspot instead.' },
    ],
    correctOptionId: 'switch-mobile-data',
    explanation:
      'Open public Wi-Fi networks are not encrypted and can be monitored or spoofed by attackers nearby. Always switch to your own mobile data for banking, UPI payments, or entering passwords.',
    learningPoints: [
      'Avoid banking, shopping, or logging into important accounts on open public Wi-Fi.',
      'Your own mobile data connection is much safer than an unencrypted public hotspot.',
      'Turn off auto-connect to open Wi-Fi in your phone settings.',
    ],
  },
];

export const WOMEN_SCENARIO_IDS = WOMEN_SCENARIOS.map((scenario) => scenario.id);

export function getWomenScenarios(language = 'en') {
  const pack = WOMEN_PRACTICE_TRANSLATIONS[language];
  if (!pack) return WOMEN_SCENARIOS;
  return WOMEN_SCENARIOS.map((scenario) => {
    const trans = pack[scenario.id];
    if (!trans) return scenario;
    return {
      ...scenario,
      category: trans.category || scenario.category,
      title: trans.title || scenario.title,
      situation: trans.situation || scenario.situation,
      explanation: trans.explanation || scenario.explanation,
      learningPoints: trans.learningPoints || scenario.learningPoints,
      options: scenario.options.map((option) => ({
        ...option,
        label: trans.options?.[option.id] || option.label,
      })),
    };
  });
}

export function findWomenScenario(id, language = 'en') {
  return getWomenScenarios(language).find((scenario) => scenario.id === id) || null;
}

const LETTER_ALIASES = {
  a: 'a',
  ay: 'a',
  eh: 'a',
  ए: 'a',
  अ: 'a',
  એ: 'a',
  અ: 'a',
  b: 'b',
  be: 'b',
  bee: 'b',
  बी: 'b',
  ब: 'b',
  બી: 'b',
  બ: 'b',
  c: 'c',
  see: 'c',
  sea: 'c',
  सी: 'c',
  स: 'c',
  સી: 'c',
  સ: 'c',
  d: 'd',
  dee: 'd',
  the: 'd',
  डी: 'd',
  द: 'd',
  ડ: 'd',
  ડી: 'd',
  દ: 'd',
};

const NUMBER_ALIASES = {
  1: 'a',
  2: 'b',
  3: 'c',
  4: 'd',
  one: 'a',
  two: 'b',
  three: 'c',
  four: 'd',
  first: 'a',
  second: 'b',
  third: 'c',
  fourth: 'd',
  एक: 'a',
  पहला: 'a',
  पहली: 'a',
  दो: 'b',
  दूसरा: 'b',
  दूसरी: 'b',
  तीन: 'c',
  तीसरा: 'c',
  तीसरी: 'c',
  चार: 'd',
  चौथा: 'd',
  चौथी: 'd',
  એક: 'a',
  પહેલો: 'a',
  પહેલું: 'a',
  પહેલી: 'a',
  બે: 'b',
  બીજો: 'b',
  બીજું: 'b',
  બીજી: 'b',
  ત્રણ: 'c',
  ત્રીજો: 'c',
  ત્રીજું: 'c',
  ત્રીજી: 'c',
  ચાર: 'd',
  ચોથો: 'd',
  ચોથું: 'd',
  ચોથી: 'd',
};

function normalize(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Parse a spoken answer such as "B", "option bee", "second one",
 * "approve it quickly" or a close match to the option text.
 */
export function parseScenarioVoiceAnswer(transcript, scenario) {
  const text = normalize(transcript);
  if (!text || !scenario) return null;

  const optionByLetter = new Map(
    scenario.options.map((option) => [option.letter.toLowerCase(), option])
  );

  const wordMatch = text.match(
    /(?:option|answer|choose|choice|pick|number|विकल्प|उत्तर|जवाब|ઑપ્શન|વિકલ્પ|જવાબ|નંબર)\s+([^\s]+)/u
  );
  if (wordMatch) {
    const token = wordMatch[1];
    const letter = LETTER_ALIASES[token] || NUMBER_ALIASES[token];
    if (letter && optionByLetter.has(letter)) return optionByLetter.get(letter);
  }

  const tokens = text.split(' ');
  if (tokens.length <= 4) {
    for (const token of tokens) {
      const letter = LETTER_ALIASES[token] || NUMBER_ALIASES[token];
      if (letter && optionByLetter.has(letter)) return optionByLetter.get(letter);
    }
  }

  let best = null;
  let bestScore = 0;
  for (const option of scenario.options) {
    const optionText = normalize(option.label);
    if (!optionText) continue;
    if (text === optionText) return option;
    if (text.includes(optionText) || optionText.includes(text)) {
      const score = Math.min(text.length, optionText.length);
      if (score > bestScore) {
        best = option;
        bestScore = score;
      }
      continue;
    }
    const optionWords = new Set(optionText.split(' ').filter((word) => word.length > 3));
    const spokenWords = text.split(' ').filter((word) => word.length > 3);
    if (!optionWords.size || !spokenWords.length) continue;
    const overlap = spokenWords.filter((word) => optionWords.has(word)).length;
    const ratio = overlap / Math.min(optionWords.size, spokenWords.length);
    if (ratio >= 0.6 && overlap > bestScore) {
      best = option;
      bestScore = overlap;
    }
  }
  return best;
}
