/**
 * Women portal curriculum: 4 modules × 5 narrated lessons = 20 lessons.
 * Content is intentionally practical, non-judgemental, and usable offline.
 * Every example is fictional. No real account details, OTPs, PINs or links are used.
 */
import { WOMEN_LEARN_TRANSLATIONS } from './womenLearnTranslations.js';

export const WOMEN_MODULES = [
  {
    id: 'social-media-privacy',
    number: 1,
    icon: 'ShieldCheck',
    tone: 'rose',
    title: 'Social Media & Privacy',
    shortTitle: 'Privacy',
    kicker: 'Own your digital space',
    description:
      'Decide who sees your life online, protect your photos and location, and respond safely to fake profiles or pressure.',
    lessons: [
      {
        id: 'social-media-privacy-01',
        number: 1,
        title: 'Your profile is a front door',
        summary: 'Understand what strangers can learn from a public profile and how to reduce it.',
        minutes: 4,
        objectives: [
          'Identify personal details that should stay off a public profile.',
          'Review bio, profile photo and contact information with a safety lens.',
          'Set a simple rule for accepting new followers.',
        ],
        transcript: [
          'A public social media profile works like an open front door. Anyone can look inside: your face, your family photos, your workplace, your city, and sometimes your daily routine. Most people never choose to share all of this with strangers — it simply adds up over time.',
          'Start with the details that identify you offline. Keep your phone number, home address, workplace, children’s school, and live location out of your bio and captions. A photo of a school uniform, a house number, or a boarding pass can reveal more than a status update ever does.',
          'You do not have to hide your whole life. Decide what is for close friends and what is for the public. A healthy rule is: if you would not announce it to a crowded bus, do not post it publicly. You can always share privately with people you trust.',
        ],
        practicalExample:
          'A fictional profile says: “Priya, 29, HR at Sunrise Ltd, lives near Alkapuri, available on 98XXXXXX21.” A stranger now knows her workplace, area, and phone number. Replacing it with “Priya · HR professional · Vadodara” keeps the same personality without handing over a roadmap.',
        scenario:
          'A new follower compliments your work and asks which office branch you sit in so they can “send a gift.” You have never met them. What is the safest response?',
        safetyTips: [
          'Keep your phone number and home area out of your public bio.',
          'Review old posts and stories for school names, house numbers, and travel dates.',
          'Do not accept every request. Check mutual connections and account history first.',
        ],
      },
      {
        id: 'social-media-privacy-02',
        number: 2,
        title: 'Privacy settings that actually work',
        summary: 'Use audience controls, story settings, tag review and location permissions deliberately.',
        minutes: 5,
        objectives: [
          'Choose who can see posts, stories and reels.',
          'Turn on tag and mention review before content appears on your profile.',
          'Remove location data from posts and check app permissions.',
        ],
        transcript: [
          'Privacy settings are not a single switch. They are a set of choices about audience, discovery, tags, messages, and location. You can keep a public professional profile while keeping your family photos for close friends only.',
          'Open the privacy menu of each app and review four things: who can see your posts, who can reply to or message you, who can tag you, and whether your location is attached. Turn on review for tags so nobody can publish content on your profile without approval.',
          'Photos can carry hidden location information. Many apps remove it automatically, but it is safer not to post in real time. Share a photo of a trip after you return, not while your home is empty. Review which apps can use your camera, microphone, contacts, and location.',
        ],
        practicalExample:
          'A fictional user sets: posts → friends only; stories → close friends; tags → review before appearing; messages → people she follows; location → off. She keeps one public highlight about her work and shares family moments only with 40 trusted people.',
        scenario:
          'A relative tags you in a photo that shows your house gate and street sign. Your profile is public. What should you do first?',
        safetyTips: [
          'Use separate audiences for public work content and private family content.',
          'Turn on tag review and remove identifying tags from photos.',
          'Review location, contacts, camera and microphone permissions once a month.',
        ],
      },
      {
        id: 'social-media-privacy-03',
        number: 3,
        title: 'Photos, sharing and consent',
        summary: 'Protect your images, respect other people’s consent, and act quickly when a photo is shared without permission.',
        minutes: 5,
        objectives: [
          'Recognise when sharing a photo can harm someone.',
          'Respond if a private image is forwarded or threatened.',
          'Preserve evidence without spreading the image further.',
        ],
        transcript: [
          'A photo is personal data. Before you forward a picture of a friend, a child, or a private moment, ask whether the person would be comfortable with the new audience. Consent for one person is not consent for a group, a public post, or a screenshot.',
          'If someone threatens to share a private or edited image, do not pay, do not send more images, and do not delete the conversation. Paying rarely stops extortion and often invites more demands. Preserve the profile link, username, screenshots, and timestamps, then report to the platform and to official authorities.',
          'You are not responsible for someone else’s abuse. Blocking, reporting, and asking for support are safety steps, not admissions. A trusted friend, counsellor, or helpline can help you decide what to do next.',
        ],
        practicalExample:
          'A fictional account threatens to post a morphed photo unless ₹10,000 is paid. The safe response is: do not pay, do not reply further, take screenshots of the account and demand, report the profile, and file a complaint at cybercrime.gov.in or call 1930.',
        scenario:
          'A person you matched with online asks for a private photo and says “if you trust me, you will send it.” What is the safest choice?',
        safetyTips: [
          'Ask before forwarding any photo that includes another person.',
          'Never pay someone who threatens to share an image.',
          'Save evidence, then report and block rather than arguing.',
        ],
      },
      {
        id: 'social-media-privacy-04',
        number: 4,
        title: 'Fake profiles and emotional pressure',
        summary: 'Spot love-bombing, impersonation and requests that slowly cross your boundaries.',
        minutes: 5,
        objectives: [
          'Recognise fake profiles and romance-scam patterns.',
          'Notice pressure to move to a private app or send money.',
          'Verify identity without sharing sensitive documents.',
        ],
        transcript: [
          'Fake profiles are built to feel familiar quickly. They may use stolen photos of attractive or successful people, declare strong feelings within days, and push for private conversation. The goal is often money, images, or control.',
          'Warning signs include refusing a video call, asking you to move to another app immediately, love-bombing, sob stories about emergencies, investment tips, and requests for gift cards or UPI transfers. A real relationship does not depend on secrecy or urgency.',
          'Verify slowly. Reverse-search a profile photo, look for a consistent history, and ask simple questions about details in the profile. Never send Aadhaar, PAN, bank statements, or a live location to prove that you are real. If something feels off, pause and talk to someone you trust.',
        ],
        practicalExample:
          'A fictional profile says he is an engineer abroad, cannot video call because of “site rules,” and asks for ₹25,000 for a customs fee. These details contradict each other. The safe move is to stop sending money and report the account.',
        scenario:
          'An online friend you have known for two weeks says they are in trouble and need a UPI transfer urgently, but refuses a video call. What should you do?',
        safetyTips: [
          'Slow down. Urgency is a manipulation tactic, not proof of love or danger.',
          'Verify with a live video call before trusting a long-distance identity.',
          'Never send money or identity documents to someone you have not met.',
        ],
      },
      {
        id: 'social-media-privacy-05',
        number: 5,
        title: 'Block, mute, report — and when to escalate',
        summary: 'Use the right tool for the level of harm and keep a record if behaviour continues.',
        minutes: 4,
        objectives: [
          'Choose between muting, restricting, blocking and reporting.',
          'Collect evidence that platforms and police can actually use.',
          'Know when online behaviour becomes a criminal matter.',
        ],
        transcript: [
          'Not every annoying account needs a police complaint. Mute reduces what you see. Restrict limits comments and messages. Block stops contact. Report asks the platform to review behaviour. Use the lightest tool that keeps you safe, and escalate if the behaviour continues.',
          'If someone is threatening you, sharing images without consent, stalking your accounts, or impersonating you, gather evidence before blocking. Take clear screenshots showing the username, URL, date, time, and the full message. Do not edit the images.',
          'Report serious cyber harassment to the platform and to cybercrime.gov.in. For immediate danger call 112; for financial fraud call 1930; for women’s support call 181. You can also ask a trusted person to sit with you while you report.',
        ],
        practicalExample:
          'A fictional stranger keeps creating new accounts to message you. You screenshot each account and message, report them to the platform, restrict your messages to people you follow, and file a cybercrime complaint with the evidence folder.',
        scenario:
          'An account you blocked is now using a new profile to send abusive messages. What is the most useful next step?',
        safetyTips: [
          'Keep the evidence before you block if the behaviour is threatening.',
          'Tighten message settings so only people you follow can contact you.',
          'Report repeated harassment, stalking, or image abuse to authorities.',
        ],
      },
    ],
  },
  {
    id: 'upi-banking-fraud',
    number: 2,
    icon: 'WalletCards',
    tone: 'gold',
    title: 'UPI & Banking Fraud',
    shortTitle: 'Money safety',
    kicker: 'Your PIN is a signature',
    description:
      'Understand what a UPI PIN really authorises, spot collect-request and screen-sharing traps, and act fast if money leaves your account.',
    lessons: [
      {
        id: 'upi-banking-fraud-01',
        number: 1,
        title: 'How UPI actually works',
        summary: 'Learn the difference between receiving money and authorising a payment.',
        minutes: 4,
        objectives: [
          'Explain what entering a UPI PIN does.',
          'Recognise the “enter PIN to receive money” lie.',
          'Check a payment request before approving it.',
        ],
        transcript: [
          'UPI moves money between bank accounts using a virtual address such as a name or phone number. To send money, you approve a payment request and enter your UPI PIN. The PIN is your digital signature; it authorises money to leave your account.',
          'You never need to enter a PIN to receive money. If someone says “enter your PIN to receive a refund” or “approve this request so I can send you money,” treat it as fraud. Approving a collect request usually means you are paying them, not the other way around.',
          'Before approving anything, read the payee name and the amount. If you did not initiate the payment, stop. Open your own banking app, check the request, and ask someone you trust if you are unsure.',
        ],
        practicalExample:
          'A fictional buyer sends a “collect request” for ₹4,500 and says, “Approve it to receive your payment.” The request is actually asking the seller to pay ₹4,500. The safe action is to decline and report the buyer.',
        scenario:
          'An online buyer says they have sent the money and you must approve a request to receive it. What does the request most likely do?',
        safetyTips: [
          'A UPI PIN sends money. It is never needed to receive money.',
          'Read the payee and amount on every request.',
          'Decline unexpected collect requests and report the sender.',
        ],
      },
      {
        id: 'upi-banking-fraud-02',
        number: 2,
        title: 'QR codes and collect requests',
        summary: 'Use QR codes safely at shops and understand why scanning can pay, not receive.',
        minutes: 4,
        objectives: [
          'Know when scanning a QR code sends money.',
          'Check the payee name and amount before confirming.',
          'Refuse “scan this to receive a refund” requests.',
        ],
        transcript: [
          'Scanning a merchant QR code usually prepares a payment from your account. The app may ask you to enter the amount and your PIN. That is normal when you are buying something from a shop you trust.',
          'It is not normal when a stranger sends a QR code and says scanning it will send you money. Some fraudsters use a payment QR and a fake screenshot to convince sellers that the money is “pending.” Your bank balance and app transaction history are the truth, not a screenshot.',
          'At a market, confirm the shop name on the app before paying. If the payee name looks unrelated, cancel. For online sales, use the platform’s payment system rather than a QR code sent on chat.',
        ],
        practicalExample:
          'A fictional customer sends a QR code to a seller and says, “Scan this to get ₹3,000.” The seller scans it and sees a request to pay ₹3,000. She cancels and reports the account. A merchant QR should show the shop’s registered name.',
        scenario:
          'A buyer sends you a QR code and says you must scan it to receive payment for an item. What should you do?',
        safetyTips: [
          'Check the payee name, not just the amount.',
          'Screenshots can be edited. Trust your bank app only.',
          'Use in-app payments for online marketplaces.',
        ],
      },
      {
        id: 'upi-banking-fraud-03',
        number: 3,
        title: 'Screen sharing and remote access',
        summary: 'Never let a stranger see your screen or control your phone during a payment.',
        minutes: 5,
        objectives: [
          'Recognise remote-access and screen-sharing requests.',
          'Refuse to install unknown support apps.',
          'Protect OTPs and PINs even while asking for help.',
        ],
        transcript: [
          'Screen sharing lets another person see everything on your phone, including messages, OTPs, and banking details. Remote-access apps can let them tap on your screen. Genuine bank staff do not ask you to install a remote-access app from a chat message.',
          'A common script is: “Your account has a problem, I am from customer care, install this app so I can help.” Once you share your screen, they watch you log in or read the OTP. Some apps also allow control of your device.',
          'If someone asks to see your screen during anything related to money, end the call. Open your bank’s official app or call the number printed on your card or passbook. Never read out an OTP, PIN, CVV, or password to anyone.',
        ],
        practicalExample:
          'A fictional caller claims to be from a bank and sends a link to a “support tool.” The tool requests screen access. The correct response is to end the call, block the number, and contact the bank through its official app or printed helpline.',
        scenario:
          'A “bank officer” on a video call asks you to share your screen so they can verify a failed transaction. What should you do?',
        safetyTips: [
          'Bank staff will never ask for your OTP, PIN, or screen access.',
          'Do not install support apps sent through WhatsApp or SMS.',
          'End the call and contact the bank through an official channel.',
        ],
      },
      {
        id: 'upi-banking-fraud-04',
        number: 4,
        title: 'Fake refunds, cashback and customer care',
        summary: 'Spot refund scams and fake helpline numbers that target online shoppers.',
        minutes: 5,
        objectives: [
          'Identify refund and cashback scam language.',
          'Find genuine customer-care contacts.',
          'Protect bank details when a refund is “pending.”',
        ],
        transcript: [
          'Refund scams often begin with a real or imagined order problem. The caller knows an order number, offers a refund, and then asks you to approve a request, share an OTP, or install an app. The refund never arrives; the payment does.',
          'Search for customer care inside the official app or website, not in a search result or a message forwarded by a stranger. Fake helpline numbers are often promoted with urgent keywords and look like real support pages.',
          'A genuine refund returns to the original payment method. You should not need to pay a fee, share a PIN, or approve a collect request to receive it. If a refund is promised through a link, stop and verify through the official app.',
        ],
        practicalExample:
          'A fictional shopper receives a call about a “failed delivery refund.” The caller asks her to open UPI and approve a ₹1 request “to confirm the account.” Approving it would be a payment. She hangs up and checks the order inside the shopping app.',
        scenario:
          'A caller says your order was cancelled and offers a refund if you approve a small UPI request. What is the safest action?',
        safetyTips: [
          'Check refunds inside the original shopping app or bank app.',
          'A refund never requires a PIN, OTP, or collect-request approval.',
          'Use only official customer-care numbers from the app or website.',
        ],
      },
      {
        id: 'upi-banking-fraud-05',
        number: 5,
        title: 'If money leaves your account',
        summary: 'Use the golden hour: report fast, ask the bank to freeze, and keep every reference number.',
        minutes: 5,
        objectives: [
          'Take immediate action after an unauthorised payment.',
          'Contact 1930 and the bank with the right details.',
          'Preserve transaction evidence for a complaint.',
        ],
        transcript: [
          'If money leaves your account without your permission, speed matters. Call your bank and 1930 as soon as possible. The first hour gives the best chance of freezing funds before they are moved again. Do not wait until you feel embarrassed or certain.',
          'Keep the transaction ID, UPI reference number, date, time, amount, payee name, and screenshots of the chat or call. Do not delete the app or the conversation. Change your UPI PIN and banking passwords from a safe device, and check for unknown linked devices.',
          'File a complaint at cybercrime.gov.in and follow up with the bank. Write down every complaint or reference number. You are the victim of a crime; asking for help is the right step, not a reason for shame.',
        ],
        practicalExample:
          'A fictional user notices a ₹12,000 UPI debit she did not make. She calls 1930, informs her bank, shares the transaction reference, changes her PIN, and files an online complaint. She keeps screenshots and a written timeline.',
        scenario:
          'You notice an unauthorised UPI debit of ₹12,000. What should you do first?',
        safetyTips: [
          'Call 1930 and your bank immediately; do not wait.',
          'Save transaction IDs, screenshots and a written timeline.',
          'Change your PIN and passwords from a safe device.',
        ],
      },
    ],
  },
  {
    id: 'phishing-scams',
    number: 3,
    icon: 'Link2',
    tone: 'teal',
    title: 'Phishing & Everyday Scams',
    shortTitle: 'Scam spotting',
    kicker: 'Pause the pressure',
    description:
      'Read the tricks behind fake delivery, KYC, electricity, job and investment messages — and check a link before you tap.',
    lessons: [
      {
        id: 'phishing-scams-01',
        number: 1,
        title: 'The urgency trick',
        summary: 'Recognise pressure language designed to stop you from thinking.',
        minutes: 4,
        objectives: [
          'Spot urgency, fear and secrecy in a message.',
          'Use a personal pause rule before acting.',
          'Verify a claim through an independent channel.',
        ],
        transcript: [
          'Most scams need you to act before you think. That is why they use deadlines: “within 24 hours,” “your account will be blocked,” “last warning,” “do not tell anyone.” Urgency is not evidence. It is a technique.',
          'When a message creates fear or excitement, pause. Close the message and verify the claim from an independent source: the official app, the number on your card, or the organisation’s website typed by you. Do not use the link or number in the message.',
          'A useful household rule is the ten-minute pause. No money, OTP, or personal detail is shared within ten minutes of an unexpected urgent message. Real institutions can wait ten minutes; scammers rely on you not doing so.',
        ],
        practicalExample:
          'A fictional SMS says: “Your electricity will be disconnected tonight. Pay now on this link.” The safe response is to open the electricity provider’s official app or website, not the link, and check the account status.',
        scenario:
          'A message says your bank account will be frozen in 30 minutes unless you verify it through a link. What is the best first step?',
        safetyTips: [
          'Treat urgency as a warning sign, not a reason to hurry.',
          'Verify through an official app or number you find yourself.',
          'Use a ten-minute pause before sharing money or data.',
        ],
      },
      {
        id: 'phishing-scams-02',
        number: 2,
        title: 'Reading a link before tapping',
        summary: 'Check the real domain, lookalike spellings, shorteners and strange characters.',
        minutes: 5,
        objectives: [
          'Find the real domain in a URL.',
          'Recognise shorteners, lookalikes and @ tricks.',
          'Use the portal’s Link Check instead of opening a suspicious link.',
        ],
        transcript: [
          'A link can display one thing and lead somewhere else. Look at the domain immediately before the first single slash after “https://”. In “https://paytm.com.secure-login.xyz,” the real domain is secure-login.xyz, not paytm.com.',
          'Shortened links hide the destination. Lookalike links change one letter, add a hyphen, or use a different ending such as .xyz or .top. The @ symbol can also hide the real host. Strange letters from another script may look like English letters.',
          'You do not have to open a link to check it. Paste the text into the Link Check tool in this portal. It analyses the URL text locally and never opens, previews, or follows it.',
        ],
        practicalExample:
          'A fictional message contains “https://sbi-kyc-update.top/login.” The real domain is sbi-kyc-update.top. The brand name appears only to build trust. It is not the bank’s official domain.',
        scenario:
          'You receive “https://amazon-offer.xyz/claim” in a WhatsApp message. What is the safest way to check it?',
        safetyTips: [
          'Read the domain before the first slash, not the words before it.',
          'Do not trust a brand name inside a longer lookalike domain.',
          'Paste the URL into Link Check instead of opening it.',
        ],
      },
      {
        id: 'phishing-scams-03',
        number: 3,
        title: 'Delivery, KYC and bill scams',
        summary: 'Verify common household messages without clicking or calling the sender.',
        minutes: 5,
        objectives: [
          'Recognise fake delivery, KYC and utility messages.',
          'Check the official app instead of the message link.',
          'Report and delete phishing messages safely.',
        ],
        transcript: [
          'Delivery scams say a parcel is stuck and ask for a small fee. KYC scams say your account will stop working. Utility scams threaten disconnection. All three borrow a routine worry and attach a link or phone number.',
          'Do not use the link or number in the message. Open the official delivery app, bank app, or utility website yourself. If there is a real issue, it will appear there. A genuine organisation will not ask for your PIN or OTP through a link.',
          'Report the message as spam, then delete it. If you already tapped a link, close the page, do not enter anything, and run a safety check on your device. If you entered banking details, call your bank and 1930 immediately.',
        ],
        practicalExample:
          'A fictional SMS says: “Your parcel is held. Pay ₹25 customs at this link.” The user opens the courier’s official app, finds no such parcel, reports the SMS as spam, and deletes it.',
        scenario:
          'A message says your KYC has expired and your salary account will stop working today. It includes a link. What should you do?',
        safetyTips: [
          'Open the official app yourself; never use the message link.',
          'A real KYC update does not happen through a random link.',
          'Report spam and delete it after checking.',
        ],
      },
      {
        id: 'phishing-scams-04',
        number: 4,
        title: 'Jobs, loans and “double your money”',
        summary: 'Spot the fee-first pattern in fake work, loan and investment offers.',
        minutes: 5,
        objectives: [
          'Identify registration-fee and task-based job scams.',
          'Recognise guaranteed-return investment traps.',
          'Verify a recruiter or lender before paying anything.',
        ],
        transcript: [
          'A real employer pays you; you do not pay to get a job. Fake work-from-home offers ask for a registration fee, training deposit, or “security amount,” then disappear. Task scams pay a small amount first, then ask you to deposit more for a bigger task.',
          'Investment scams promise guaranteed or doubled returns and show screenshots of other people’s profits. Loans may ask for an advance processing fee before disbursal. These are all variations of sending money to someone who controls the story.',
          'Verify the company’s official website and contact details. Search the recruiter’s name and the job description. Never send money, Aadhaar, PAN, or bank credentials before a verified offer letter and a real conversation with the organisation.',
        ],
        practicalExample:
          'A fictional Telegram group offers ₹5,000 per day for liking videos, but asks for a ₹2,000 deposit to unlock tasks. The first small payout is bait. The safe action is to leave the group and report it.',
        scenario:
          'A work-from-home recruiter offers a high salary but asks for a ₹2,500 registration fee before your interview. What should you do?',
        safetyTips: [
          'Never pay a fee to get a job or a loan.',
          'Guaranteed high returns are a scam signal.',
          'Verify the organisation independently before sharing documents.',
        ],
      },
      {
        id: 'phishing-scams-05',
        number: 5,
        title: 'Verify before you act',
        summary: 'Build a simple verification routine and use two-factor authentication.',
        minutes: 4,
        objectives: [
          'Use a separate trusted channel to verify a message.',
          'Turn on two-factor authentication for important accounts.',
          'Know where to report a suspicious message or link.',
        ],
        transcript: [
          'Verification is a habit, not a special skill. When a message asks for money or data, stop using that message. Find the organisation’s official app or website, log in there, or call the number printed on your card or bill.',
          'Turn on two-factor authentication for email, banking, and social accounts. Prefer an authenticator app or a passkey over SMS codes where available. Never share the second code with anyone, even someone claiming to be support.',
          'If you are unsure, ask a trusted person to look at the message with you. You can also use this portal’s Message Check and Link Check. Reporting a suspicious message helps platforms and authorities warn others.',
        ],
        practicalExample:
          'A fictional user receives a “salary revision” message with a link. Instead of tapping, she opens the HR portal she already uses. There is no update. She reports the message and enables an authenticator app for her email.',
        scenario:
          'A message from your “bank” asks you to confirm a transaction by sharing the code you just received. What should you do?',
        safetyTips: [
          'Verify through a channel you choose, not the one in the message.',
          'Enable two-factor authentication on important accounts.',
          'Ask a trusted person before acting on an unusual request.',
        ],
      },
    ],
  },
  {
    id: 'cybercrime-response',
    number: 4,
    icon: 'LifeBuoy',
    tone: 'plum',
    title: 'Cybercrime Response',
    shortTitle: 'Get help',
    kicker: 'You are not to blame',
    description:
      'Preserve evidence, report through official channels, and get support for image abuse, stalking, fraud and online threats.',
    lessons: [
      {
        id: 'cybercrime-response-01',
        number: 1,
        title: 'Preserve evidence properly',
        summary: 'Collect what police and platforms need without spreading harmful content.',
        minutes: 4,
        objectives: [
          'Take evidence that shows identity, content, time and URL.',
          'Store evidence safely without forwarding it widely.',
          'Avoid actions that destroy useful records.',
        ],
        transcript: [
          'Evidence should show who said or posted something, what it was, when it happened, and where it appeared. A good screenshot includes the username, profile link or URL, the full message, and the date or time if visible. Do not crop out the context.',
          'Keep the original conversation and account available if it is safe to do so. Save copies in a private folder or with a trusted person. Do not forward abusive images to friends or groups to ask for opinions; that spreads the harm and can create legal problems.',
          'Write a short timeline: date, time, platform, account, what happened, and what you did. Keep complaint numbers and acknowledgement emails. This makes a police complaint or platform report much easier to process.',
        ],
        practicalExample:
          'A fictional user receives a threat on a social app. She screenshots the full chat with the username visible, saves the profile URL, notes the time, and moves the images into a private folder. She does not forward the threat to anyone except the authorities.',
        scenario:
          'Someone sends you a threatening message with an abusive photo. What is the best way to preserve evidence?',
        safetyTips: [
          'Capture the username, URL, full message and timestamp.',
          'Store evidence privately; do not forward harmful images.',
          'Write a simple timeline and keep complaint numbers.',
        ],
      },
      {
        id: 'cybercrime-response-02',
        number: 2,
        title: 'Reporting at cybercrime.gov.in',
        summary: 'Walk through the official complaint path and know what details to keep ready.',
        minutes: 5,
        objectives: [
          'Find the official National Cyber Crime Reporting Portal.',
          'Prepare the details needed for an online complaint.',
          'Track a complaint using its acknowledgement number.',
        ],
        transcript: [
          'The official portal is cybercrime.gov.in. It allows you to report cyber incidents, including financial fraud, harassment, and image-based abuse. Use the category that matches your situation and provide a clear, factual description.',
          'Keep your name and contact details, the platform or bank involved, dates and times, screenshots, transaction IDs, and the account or URL. Write what happened in simple order. You do not need perfect language or legal terms.',
          'After submitting, save the acknowledgement or complaint number. Follow up through the portal or the local cyber police station if needed. If there is immediate danger, call 112. For financial fraud, call 1930 as well.',
        ],
        practicalExample:
          'A fictional complainant reports a fake profile using her photos. She uploads screenshots, the profile URL, and a short timeline. She saves the acknowledgement number and checks the complaint status after a few days.',
        scenario:
          'You want to report online harassment but are not sure what to write. What is the most useful preparation?',
        safetyTips: [
          'Use the official portal: cybercrime.gov.in',
          'Prepare screenshots, URLs, dates and a short timeline.',
          'Save the acknowledgement number and follow up.',
        ],
      },
      {
        id: 'cybercrime-response-03',
        number: 3,
        title: 'The golden hour after financial fraud',
        summary: 'Call 1930 and your bank quickly, then file the online complaint with transaction details.',
        minutes: 5,
        objectives: [
          'Act within the first hour after an unauthorised debit.',
          'Give the bank and 1930 the reference details they need.',
          'Complete the online complaint and follow up.',
        ],
        transcript: [
          'For financial cyber fraud, the first hour matters. Call 1930, the national cybercrime financial fraud helpline, and your bank. Report the unauthorised transaction and ask them to freeze or block further movement where possible.',
          'Have the transaction ID, UPI reference, amount, date and time, payee details, and your account details ready. Do not share your PIN or OTP with the helpline. They do not need it. Keep a note of the complaint number and the person you spoke to.',
          'Then file a complaint at cybercrime.gov.in with the same details. Follow up with your bank in writing. If you feel unsafe or threatened, call 112. For emotional support, the women’s helpline 181 is available.',
        ],
        practicalExample:
          'A fictional user loses ₹18,000 through a fake customer-care call. She calls 1930 within 20 minutes, informs her bank, gets the card blocked, files the online complaint, and saves every reference number.',
        scenario:
          'You realise you were tricked into approving a ₹18,000 UPI payment 15 minutes ago. What should you do right now?',
        safetyTips: [
          'Call 1930 and your bank immediately.',
          'Never share your PIN or OTP with a helpline.',
          'File the online complaint and keep all reference numbers.',
        ],
      },
      {
        id: 'cybercrime-response-04',
        number: 4,
        title: 'Image-based abuse and sextortion',
        summary: 'Do not pay or send more. Preserve evidence, report, and use specialist support.',
        minutes: 5,
        objectives: [
          'Respond safely to threats involving private images.',
          'Use reporting and image-removal routes.',
          'Reach the right helpline and support person.',
        ],
        transcript: [
          'If someone threatens to share a private or edited image, do not pay and do not send more images. Payment does not guarantee deletion and often leads to more demands. You have done nothing wrong; the person making the threat is responsible.',
          'Preserve evidence of the threat, account, and any payment demand. Report the account to the platform. In India, you can report image-based abuse at cybercrime.gov.in and call 1930 for financial demands. For urgent safety, call 112. The women’s helpline 181 offers support.',
          'Ask a trusted person to stay with you while you report. You can also contact a counsellor. Avoid forwarding the image to others; use official reporting tools instead. Blocking can come after evidence is saved.',
        ],
        practicalExample:
          'A fictional user is told that a private image will be posted unless she pays. She does not pay, saves screenshots of the threat and account, reports the profile, files a cybercrime complaint, and calls 181 for support.',
        scenario:
          'A stranger threatens to post an edited private image unless you pay ₹20,000. What is the safest response?',
        safetyTips: [
          'Do not pay or send more images.',
          'Save evidence, report the account, and contact authorities.',
          'Ask for support; you do not have to handle it alone.',
        ],
      },
      {
        id: 'cybercrime-response-05',
        number: 5,
        title: 'Support, recovery and a safety plan',
        summary: 'Protect your accounts, plan your next steps, and look after your wellbeing.',
        minutes: 5,
        objectives: [
          'Create a short personal safety plan after an incident.',
          'Reach emotional and legal support.',
          'Rebuild account security without blaming yourself.',
        ],
        transcript: [
          'After a cyber incident, your first job is safety, not proving anything to anyone. Change compromised passwords from a safe device, turn on two-factor authentication, review connected devices and app permissions, and tell one trusted person what happened.',
          'A simple safety plan can include: where to go if you feel unsafe, who to call, which accounts to lock down, and which evidence to keep. For immediate danger call 112. For women’s support call 181. For financial fraud call 1930. Official reporting is at cybercrime.gov.in.',
          'Recovery takes time. Fear, anger, shame and exhaustion are normal responses to a violation. A counsellor or trusted support person can help you decide what to do next. You deserve help, and the harm is not your fault.',
        ],
        practicalExample:
          'A fictional user changes her passwords, enables two-factor authentication, removes an unknown logged-in device, tells a friend, and writes down 112, 181, 1930 and the cybercrime portal in a safe place.',
        scenario:
          'A week after online harassment, you feel anxious and keep checking the account. What is a healthy next step?',
        safetyTips: [
          'Secure accounts and devices, then ask for human support.',
          'Keep emergency numbers and a trusted contact handy.',
          'You do not have to face the aftermath alone.',
        ],
      },
    ],
  },
];

export const WOMEN_LESSON_TOTAL = WOMEN_MODULES.reduce(
  (total, module) => total + module.lessons.length,
  0
);

export const WOMEN_LESSON_IDS = WOMEN_MODULES.flatMap((module) =>
  module.lessons.map((lesson) => lesson.id)
);

export function getWomenModules(language = 'en') {
  const pack = WOMEN_LEARN_TRANSLATIONS[language];
  if (!pack) return WOMEN_MODULES;
  return WOMEN_MODULES.map((module) => {
    const mTrans = pack.modules?.[module.id] || {};
    return {
      ...module,
      ...mTrans,
      lessons: module.lessons.map((lesson) => ({
        ...lesson,
        ...(pack.lessons?.[lesson.id] || {}),
      })),
    };
  });
}

export function findWomenModule(moduleId, language = 'en') {
  return getWomenModules(language).find((module) => module.id === moduleId) || null;
}

export function findWomenLesson(moduleId, lessonId, language = 'en') {
  const module = findWomenModule(moduleId, language);
  if (!module) return null;
  return module.lessons.find((lesson) => lesson.id === lessonId) || null;
}
