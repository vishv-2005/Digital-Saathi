/**
 * Emergency and reporting content for the Women portal.
 * Content is plain-language guidance for India. It is educational and does not
 * replace a police complaint, legal advice, or medical care.
 */
import { WOMEN_HELP_TRANSLATIONS } from './womenHelpTranslations';

export const WOMEN_HELPLINES = [
  {
    id: '1930',
    number: '1930',
    label: 'Cyber fraud money helpline',
    description: 'Call immediately if money was taken in an online fraud. It is the national cyber-crime financial fraud helpline.',
    tone: 'gold',
    urgent: true,
  },
  {
    id: '112',
    number: '112',
    label: 'Emergency response',
    description: 'Use for immediate danger, threats to safety, or any emergency needing police, fire or medical help.',
    tone: 'rose',
    urgent: true,
  },
  {
    id: '181',
    number: '181',
    label: 'Women helpline',
    description: 'Support, counselling and referral for women in distress. You can talk about fear, abuse or what to do next.',
    tone: 'teal',
    urgent: false,
  },
  {
    id: '100',
    number: '100',
    label: 'Police',
    description: 'Local police control room. Use if you feel unsafe now or need to report a crime in person.',
    tone: 'plum',
    urgent: false,
  },
];

export const WOMEN_OFFICIAL_LINKS = [
  {
    id: 'cybercrime-portal',
    label: 'National Cyber Crime Reporting Portal',
    url: 'https://cybercrime.gov.in/',
    description: 'File an official cyber-crime complaint and track it with your acknowledgement number.',
  },
  {
    id: 'sanchar-saathi',
    label: 'Sanchar Saathi',
    url: 'https://sancharsaathi.gov.in/',
    description: 'Report fraud calls and messages, and check or block a lost mobile connection.',
  },
  {
    id: 'rbi',
    label: 'Reserve Bank of India',
    url: 'https://www.rbi.org.in/',
    description: 'Official banking information and consumer awareness resources.',
  },
];

export const WOMEN_HELP_GUIDES = [
  {
    id: 'image-blackmail',
    icon: 'ImageOff',
    tone: 'rose',
    title: 'Someone is threatening to share a private image',
    shortTitle: 'Image blackmail',
    summary:
      'Image blackmail, also called sextortion, is when someone threatens to share a private, edited or recorded image unless you pay, send more images, or do something else. Do not pay and do not send more. The threat is the crime, not your image.',
    quickLine:
      'Do not pay, do not send more images, and do not delete the evidence. Save screenshots of the threat and account, report the profile, and file a complaint at cybercrime.gov.in. Call 1930 for a money demand and 112 if you feel in immediate danger.',
    keywords: [
      'blackmail',
      'sextortion',
      'private photo',
      'private image',
      'private picture',
      'morphed',
      'morph',
      'nude',
      'intimate image',
      'photo threat',
      'image threat',
      'threatening to post',
      'leak my photo',
      'leak photo',
      'leak my image',
      'video call recording',
      'screen recording',
      'extortion',
      'pay to delete',
      'edited photo',
      'someone has my photo',
    ],
    immediate: [
      'Do not pay any money and do not send more photos, videos or personal details. Paying often leads to more demands.',
      'Stop replying. You do not have to argue, explain or prove that the image is edited.',
      'Save screenshots of the threat, the profile, the username, the URL and any payment demand before you block or report.',
      'Tell one trusted person who can stay with you while you report. You do not have to handle this alone.',
      'If you feel physically unsafe or the person knows where you live, call 112 now.',
    ],
    evidence: [
      'Screenshot the full conversation with the username or phone number visible. Do not crop out the account name or time.',
      'Keep the profile URL and any payment details the person sent, even if you did not pay.',
      'Write a short timeline: date, time, platform, account and what was demanded.',
      'Store the evidence in a private folder. Do not forward the private image itself to friends or groups.',
    ],
    reporting: [
      'Report the profile to the platform using its image-abuse or impersonation reporting tool.',
      'File a complaint at cybercrime.gov.in. Choose the category that best matches image-based abuse or online harassment.',
      'Call 1930 if the person demanded money. Call 181 for emotional support and referral.',
      'If the person continues to threaten you, report it to your local police or cyber police station with your evidence folder.',
    ],
    dos: [
      'Keep the evidence private and give it only to platforms and authorities.',
      'Ask a trusted friend or counsellor to sit with you.',
      'Tighten your privacy settings and turn off location sharing.',
    ],
    donts: [
      'Do not pay, even a small amount.',
      'Do not send another image to “prove” the first one is fake.',
      'Do not share the image with friends or online groups to ask what to do.',
      'Do not believe a “recovery agent” who asks for money to remove the image.',
    ],
    helplineIds: ['112', '1930', '181'],
    officialLinkIds: ['cybercrime-portal'],
  },
  {
    id: 'fake-profiles',
    icon: 'UserX',
    tone: 'gold',
    title: 'A fake profile or online impersonation',
    shortTitle: 'Fake profiles',
    summary:
      'A fake profile may use stolen photos, pretend to be someone you know, or build a fast romantic connection. The goal is often money, private images, identity documents or control. Slow down and verify before you trust or pay.',
    quickLine:
      'Do not send money, photos, Aadhaar, PAN or bank details. Save the profile URL and screenshots, report the account, and warn people who know you. If money was taken, call 1930 and file a complaint at cybercrime.gov.in.',
    keywords: [
      'fake profile',
      'fake account',
      'fake id',
      'impersonat',
      'impersonation',
      'catfish',
      'catfishing',
      'romance scam',
      'love scam',
      'online boyfriend',
      'online girlfriend',
      'stolen photos',
      'someone using my photos',
      'pretending to be me',
      'pretending to be my friend',
      'fake friend',
      'video call refused',
      'marriage scam',
      'profile looks too perfect',
      'never video calls',
    ],
    immediate: [
      'Stop sending money, gift cards, UPI transfers or identity documents. A real relationship does not depend on secrecy or urgency.',
      'Do not send private photos. Save the conversation and profile link first.',
      'Ask for a live video call. A refusal, poor excuse or repeated camera problem is a warning sign.',
      'Tell a trusted person the details. Scammers rely on isolation.',
    ],
    evidence: [
      'Screenshot the profile, username, URL, photos and the full chat.',
      'Keep payment requests, bank details or UPI IDs the person shared.',
      'Save any story that changed, such as a different job, city or emergency.',
      'Write down dates and amounts if you already paid.',
    ],
    reporting: [
      'Use the platform’s “report impersonation” or “fake account” option.',
      'If your photos are being used, report the account and ask the platform to remove the impersonation.',
      'File a complaint at cybercrime.gov.in with the profile link and screenshots.',
      'If money was taken, call 1930 immediately and inform your bank.',
    ],
    dos: [
      'Reverse-search the profile photo and look for a consistent history.',
      'Warn friends and family if someone is impersonating you.',
      'Turn on two-factor authentication for your social and email accounts.',
    ],
    donts: [
      'Do not send Aadhaar, PAN, bank statements or a live location to prove you are real.',
      'Do not pay a customs fee, medical bill or investment deposit for someone you have never met.',
      'Do not meet an online stranger alone or share your daily routine.',
      'Do not send a private photo because someone says “if you trust me”.',
    ],
    helplineIds: ['1930', '112', '181'],
    officialLinkIds: ['cybercrime-portal', 'sanchar-saathi'],
  },
  {
    id: 'financial-fraud',
    icon: 'WalletCards',
    tone: 'teal',
    title: 'Money was taken in an online fraud',
    shortTitle: 'Financial fraud',
    summary:
      'UPI, banking and card fraud need speed. The first hour gives the best chance of freezing money before it moves again. Call 1930 and your bank now, even if you feel embarrassed or are not yet sure what happened.',
    quickLine:
      'Call 1930 and your bank immediately. Ask them to block the card or UPI and freeze the transaction. Do not share your PIN or OTP with anyone, including a helpline. Then file a complaint at cybercrime.gov.in and save every reference number.',
    keywords: [
      'money lost',
      'money taken',
      'money debited',
      'upi fraud',
      'bank fraud',
      'otp fraud',
      'unauthorised',
      'unauthorized',
      'debited',
      'debit',
      'transaction',
      'fraud call',
      'fake customer care',
      'refund scam',
      'qr code',
      'collect request',
      'payment fraud',
      'account emptied',
      '1930',
      'upi payment',
      'bank account',
      'card fraud',
      'lost money',
      'paid to scammer',
    ],
    immediate: [
      'Call 1930, the national cyber-crime financial fraud helpline, as soon as you notice the loss.',
      'Call your bank using the number on your card, passbook or official app. Ask them to block the card or UPI and stop further transactions.',
      'Do not share your PIN, OTP, CVV or password with the bank, the helpline or anyone who calls you back.',
      'Change your UPI PIN and banking password from a safe device.',
      'Check for unknown logged-in devices and remove them.',
    ],
    evidence: [
      'Save the transaction ID, UTR or UPI reference number, amount, date and time.',
      'Screenshot the bank alert, the chat or the caller’s number.',
      'Download or photograph the relevant bank statement.',
      'Write a simple timeline and note every complaint or reference number.',
    ],
    reporting: [
      'Call 1930 and give the transaction details. Do not wait until you are certain.',
      'Inform your bank in writing through the app, email or branch and keep the acknowledgement.',
      'File a complaint at cybercrime.gov.in with the same details and evidence.',
      'Follow up with the bank and the portal using your complaint number.',
    ],
    dos: [
      'Act quickly. The first hour matters most.',
      'Use official numbers from your card, passbook or app.',
      'Keep a notebook with dates, reference numbers and names.',
      'Ask a trusted person to help you stay calm while you report.',
    ],
    donts: [
      'Do not share an OTP, PIN, CVV or password to “reverse” the payment.',
      'Do not install a remote-access app for a refund or customer-care call.',
      'Do not delete the chat, SMS or app before saving evidence.',
      'Do not pay a “recovery agent” who promises to get your money back.',
    ],
    helplineIds: ['1930', '112', '181'],
    officialLinkIds: ['cybercrime-portal', 'rbi'],
  },
  {
    id: 'stalking',
    icon: 'EyeOff',
    tone: 'plum',
    title: 'Online stalking, harassment or repeated threats',
    shortTitle: 'Stalking & threats',
    summary:
      'Online stalking can include repeated messages from new accounts, monitoring your activity, threats, abusive comments, or someone using your photos. You do not have to keep engaging. Safety, evidence and reporting come first.',
    quickLine:
      'Do not reply or argue. Save screenshots with the username, URL and time before blocking. Tighten your privacy, tell a trusted person, and report repeated harassment to the platform and cybercrime.gov.in. Call 112 if you feel unsafe now.',
    keywords: [
      'stalking',
      'stalker',
      'harassment',
      'harassing',
      'abusive messages',
      'abusive comments',
      'threats',
      'threatening me',
      'following me online',
      'repeated messages',
      'new accounts',
      'monitoring',
      'tracking',
      'someone is threatening',
      'online abuse',
      'cyber bullying',
      'bullying',
      'grooming',
      'obscene messages',
      'someone knows my location',
    ],
    immediate: [
      'Do not reply, argue or negotiate. Engagement often encourages more contact.',
      'Save evidence first, then use the platform’s restrict, block and report tools.',
      'Tighten privacy: limit messages to people you follow, hide your friend list and turn off location.',
      'Change passwords if the person may have access to an account, and review logged-in devices.',
      'Tell a trusted person where you are and what is happening. Call 112 if you feel in immediate danger.',
    ],
    evidence: [
      'Screenshot each account, message, comment and threat with the username, URL and timestamp visible.',
      'Keep a log of new accounts, dates and what was said.',
      'Save call records, voicemails or emails if they are part of the behaviour.',
      'Do not edit or crop the screenshots in a way that removes context.',
    ],
    reporting: [
      'Report each account to the platform for harassment, stalking or impersonation.',
      'File a complaint at cybercrime.gov.in with your evidence log.',
      'Contact your local police or cyber police station if the behaviour continues or you feel unsafe.',
      'Call 181 for support and referral. Call 112 for immediate danger.',
    ],
    dos: [
      'Keep a private evidence folder and a simple timeline.',
      'Ask a friend or family member to stay close while you report.',
      'Review who can see your posts, stories, friends list and location.',
    ],
    donts: [
      'Do not meet the person alone to “sort it out”.',
      'Do not share your live location or daily routine.',
      'Do not delete evidence before reporting.',
      'Do not blame yourself for someone else’s behaviour.',
    ],
    helplineIds: ['112', '181', '100'],
    officialLinkIds: ['cybercrime-portal', 'sanchar-saathi'],
  },
  {
    id: 'clicked-link',
    icon: 'MousePointerClick',
    tone: 'rose',
    title: 'I clicked a suspicious link',
    shortTitle: 'Clicked a link',
    summary:
      'A single tap does not always mean harm, but what you entered matters. Close the page, stop entering information, and secure your accounts. If you entered card or banking details, act within the first hour.',
    quickLine:
      'Close the page and do not enter anything else. If you entered card or bank details, block the card through your bank app and call the bank. If money is missing, call 1930 immediately. Change passwords from a safe device and follow the “shared OTP” guide if you entered a code.',
    keywords: [
      'clicked link',
      'clicked a link',
      'tapped link',
      'tapped a link',
      'opened link',
      'opened a link',
      'entered card',
      'entered details',
      'entered password',
      'suspicious link',
      'phishing link',
      'fake website',
      'link opened',
      'downloaded apk',
      'installed app',
      'popup',
      'virus',
      'malware',
      'i clicked',
      'link sent me',
      'website asked for otp',
    ],
    immediate: [
      'Close the page or app. Do not enter an OTP, PIN, CVV, password or Aadhaar number.',
      'If you entered card details, block the card through the official bank app or helpline and explain what happened.',
      'If you entered banking details, call your bank, change your passwords and check recent transactions.',
      'If you installed an app, uninstall it, revoke accessibility and device-admin permission, and run a trusted security scan.',
      'If money is missing, call 1930 and your bank immediately.',
    ],
    evidence: [
      'Copy the link as text into a note; do not tap it again.',
      'Screenshot the page, message and sender before deleting anything.',
      'Note what you entered: card number, password, OTP or only opened the page.',
      'Save bank alerts and transaction reference numbers.',
    ],
    reporting: [
      'Report the phishing message or page to the platform where you received it.',
      'Report the link at cybercrime.gov.in.',
      'If money was taken, call 1930 and inform your bank immediately.',
      'If the page is pretending to be a known brand, report it to that brand’s official support channel.',
    ],
    dos: [
      'Disconnect from the page and use the official app instead.',
      'Monitor your bank account and email for unusual activity.',
      'Turn on two-factor authentication after changing passwords.',
    ],
    donts: [
      'Do not keep clicking or “testing” the page.',
      'Do not install a pop-up “security fix” or remote-support app.',
      'Do not share an OTP to verify whether the page is real.',
      'Do not ignore small unknown transactions; report them.',
    ],
    helplineIds: ['1930', '112', '181'],
    officialLinkIds: ['cybercrime-portal', 'sanchar-saathi'],
  },
  {
    id: 'shared-otp',
    icon: 'KeyRound',
    tone: 'gold',
    title: 'I shared an OTP, PIN or password',
    shortTitle: 'Shared OTP or PIN',
    summary:
      'An OTP, PIN or password can authorise a payment or unlock an account. Sharing it by mistake is common. Act quickly: secure the account, block the card if needed, and call 1930 if money leaves your account.',
    quickLine:
      'Call your bank now and block the card or UPI if needed. Change the PIN or password from a safe device. Never share the next code, even with someone who says they are from the bank. If money is missing, call 1930 immediately.',
    keywords: [
      'shared otp',
      'gave otp',
      'otp shared',
      'told otp',
      'sent otp',
      'read out otp',
      'shared pin',
      'gave pin',
      'told pin',
      'shared password',
      'gave password',
      'shared cvv',
      'card details shared',
      'screen share',
      'screen sharing',
      'remote access',
      'upi pin shared',
      'someone saw my otp',
      'bank asked otp',
      'otp to bank',
    ],
    immediate: [
      'Call your bank immediately using the official number on your card, passbook or app.',
      'Ask the bank to block the card or UPI and to check for unauthorised transactions.',
      'Change the PIN or password from a safe device. Do not reuse the same password.',
      'If money is missing, call 1930 now and file a complaint at cybercrime.gov.in.',
      'If you shared your screen or installed a remote app, uninstall it and revoke its permissions.',
    ],
    evidence: [
      'Save the bank alert, transaction ID and the time of the call or message.',
      'Screenshot the caller’s number or the chat that asked for the code.',
      'Note exactly what you shared: OTP, PIN, password, CVV or screen access.',
      'Keep the bank complaint reference number.',
    ],
    reporting: [
      'Inform your bank in writing and keep the acknowledgement.',
      'Call 1930 if any money was taken or a payment was attempted.',
      'File a complaint at cybercrime.gov.in with the caller details and transaction evidence.',
      'Report the phone number or message to Sanchar Saathi and your mobile operator.',
    ],
    dos: [
      'Act in the first hour if money may have moved.',
      'Turn on two-factor authentication for email, banking and social accounts.',
      'Use an authenticator app or passkey where available.',
    ],
    donts: [
      'Do not share the next OTP to “cancel” the first one.',
      'Do not trust a caller who says they are from the bank and asks for a code.',
      'Do not install a remote-support app to fix the problem.',
      'Do not wait to see what happens before calling the bank.',
    ],
    helplineIds: ['1930', '112', '181'],
    officialLinkIds: ['cybercrime-portal', 'sanchar-saathi', 'rbi'],
  },
];

export function getWomenHelplines(language = 'en') {
  const pack = WOMEN_HELP_TRANSLATIONS[language]?.helplines;
  if (!pack) return WOMEN_HELPLINES;
  return WOMEN_HELPLINES.map((item) => ({
    ...item,
    ...(pack[item.id] || {}),
  }));
}

export function getWomenOfficialLinks(language = 'en') {
  const pack = WOMEN_HELP_TRANSLATIONS[language]?.officialLinks;
  if (!pack) return WOMEN_OFFICIAL_LINKS;
  return WOMEN_OFFICIAL_LINKS.map((item) => ({
    ...item,
    ...(pack[item.id] || {}),
  }));
}

export function getWomenHelpGuides(language = 'en') {
  const pack = WOMEN_HELP_TRANSLATIONS[language]?.guides;
  if (!pack) return WOMEN_HELP_GUIDES;
  return WOMEN_HELP_GUIDES.map((guide) => {
    const trans = pack[guide.id];
    if (!trans) return guide;
    return {
      ...guide,
      ...trans,
      keywords: [...guide.keywords, ...(trans.keywords || [])],
    };
  });
}

export function findWomenHelpGuide(id, language = 'en') {
  return getWomenHelpGuides(language).find((guide) => guide.id === id) || null;
}

export function findWomenHelpline(id, language = 'en') {
  return getWomenHelplines(language).find((helpline) => helpline.id === id) || null;
}

export function findWomenOfficialLink(id, language = 'en') {
  return getWomenOfficialLinks(language).find((link) => link.id === id) || null;
}

function normalize(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Score free text against guide keywords and titles. Returns the best matching
 * guides, highest first. This is intentionally simple and explainable.
 */
export function matchWomenHelp(text, language = 'en') {
  const query = normalize(text);
  if (!query) return [];
  if (query.length < 2) return [];

  const guides = getWomenHelpGuides(language);

  const results = guides
    .map((guide) => {
      let score = 0;
      const title = normalize(guide.title);
      const shortTitle = normalize(guide.shortTitle);

      const allKeywords = new Set(guide.keywords);
      for (const langPack of Object.values(WOMEN_HELP_TRANSLATIONS)) {
        const extra = langPack?.guides?.[guide.id]?.keywords || [];
        for (const kw of extra) allKeywords.add(kw);
      }

      for (const keyword of allKeywords) {
        const cleaned = normalize(keyword);
        if (!cleaned) continue;
        if (query.includes(cleaned)) {
          score += cleaned.includes(' ') ? 5 : cleaned.length >= 8 ? 3 : 2;
        }
      }

      for (const word of shortTitle.split(' ')) {
        if (word.length > 3 && query.includes(word)) score += 2;
      }
      if (title && query.includes(title)) score += 4;

      return { guide, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  return results;
}

export function getWomenHelpSuggestions(text, limit = 3, language = 'en') {
  return matchWomenHelp(text, language).slice(0, limit);
}
