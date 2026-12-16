/**
 * Phase 3 Academic Assessment Dataset for the Digital Shaathi Elderly Portal (KHJ227).
 *
 * - 5 equal skill domains (2 questions per domain in Pre, 2 in Post = 10 Pre + 10 Post).
 * - 10 learning objectives (A1..E2) mapped directly to existing lesson IDs in ../elderlyData.js.
 * - Stable string IDs for questions, objectives, and choices (never positional indices).
 * - Prototype educational assessment awaiting faculty/pilot review and fluent human translation review.
 */

export const ASSESSMENT_VERSION = 'elderly-v1';
export const ASSESSMENT_SCHEMA_VERSION = 1;

export const ASSESSMENT_DOMAINS = [
  {
    id: 'smartphone-fundamentals',
    recommendedLessonIds: ['elderly-smartphone-01'],
    recommendedSimulatorIds: [],
  },
  {
    id: 'digital-communication',
    recommendedLessonIds: ['elderly-calls-whatsapp-02'],
    recommendedSimulatorIds: ['whatsapp-practice'],
  },
  {
    id: 'internet-safety',
    recommendedLessonIds: ['elderly-search-misinfo-03', 'elderly-services-07'],
    recommendedSimulatorIds: [],
  },
  {
    id: 'digital-payments',
    recommendedLessonIds: ['elderly-upi-04'],
    recommendedSimulatorIds: ['upi-safety'],
  },
  {
    id: 'fraud-awareness',
    recommendedLessonIds: ['elderly-otp-kyc-05', 'elderly-fake-calls-06', 'elderly-fraud-action-08'],
    recommendedSimulatorIds: ['scam-triage'],
  },
];

export const ASSESSMENT_OBJECTIVES = [
  { id: 'A1', domain: 'smartphone-fundamentals', lessonId: 'elderly-smartphone-01' },
  { id: 'A2', domain: 'smartphone-fundamentals', lessonId: 'elderly-smartphone-01' },
  { id: 'B1', domain: 'digital-communication', lessonId: 'elderly-calls-whatsapp-02' },
  { id: 'B2', domain: 'digital-communication', lessonId: 'elderly-calls-whatsapp-02' },
  { id: 'C1', domain: 'internet-safety', lessonId: 'elderly-services-07' },
  { id: 'C2', domain: 'internet-safety', lessonId: 'elderly-search-misinfo-03' },
  { id: 'D1', domain: 'digital-payments', lessonId: 'elderly-upi-04' },
  { id: 'D2', domain: 'digital-payments', lessonId: 'elderly-upi-04' },
  { id: 'E1', domain: 'fraud-awareness', lessonId: 'elderly-otp-kyc-05' },
  { id: 'E2', domain: 'fraud-awareness', lessonId: 'elderly-fraud-action-08' },
];

export const UNKNOWN_CHOICE_ID = 'unknown';

export const PRE_ASSESSMENT_QUESTIONS = [
  {
    id: 'elderly-pre-a1',
    form: 'pre',
    objectiveId: 'A1',
    domain: 'smartphone-fundamentals',
    lessonId: 'elderly-smartphone-01',
    difficulty: 'beginner',
    correctChoiceId: 'phone-settings',
    sources: [{ title: 'W3C WCAG 2.2 Accessibility Guidance', url: 'https://www.w3.org/TR/WCAG22/' }],
    reviewDate: '2026-12-10',
    humanReviewRequired: true,
    translations: {
      en: {
        question: 'The text on your phone looks too small to read comfortably. Where should you go to make it larger?',
        choices: [
          { id: 'phone-settings', text: 'Your phone’s built-in Settings app (Display or Accessibility)' },
          { id: 'ad-cleaner', text: 'A pop-up ad offering a free “Text Booster” download' },
          { id: 'sms-link', text: 'A website link forwarded by a stranger' },
          { id: 'unknown', text: 'I don’t know' },
        ],
        explanation: 'Every smartphone lets you increase text size safely inside its built-in Settings app without downloading extra apps.',
      },
      hi: {
        question: 'आपके फोन पर अक्षर बहुत छोटे दिख रहे हैं। उन्हें बड़ा करने के लिए सबसे सुरक्षित जगह कौन-सी है?',
        choices: [
          { id: 'phone-settings', text: 'फोन की अपनी Settings ऐप (Display या Accessibility)' },
          { id: 'ad-cleaner', text: '"मुफ्त टेक्स्ट बूस्टर" दिखाने वाला पॉप-अप विज्ञापन' },
          { id: 'sms-link', text: 'किसी अनजान व्यक्ति द्वारा भेजा गया वेबसाइट लिंक' },
          { id: 'unknown', text: 'मुझे नहीं पता' },
        ],
        explanation: 'हर स्मार्टफोन की अपनी Settings में अक्षर बड़े करने की सुरक्षित सुविधा होती है; इसके लिए किसी बाहरी ऐप की ज़रूरत नहीं है।',
      },
      gu: {
        question: 'તમારા ફોનમાં અક્ષરો ખૂબ નાના દેખાય છે. તેમને મોટા કરવા માટે સૌથી સુરક્ષિત જગ્યા કઈ છે?',
        choices: [
          { id: 'phone-settings', text: 'ફોનની પોતાની Settings એપ (Display અથવા Accessibility)' },
          { id: 'ad-cleaner', text: '"મફત ટેક્સ્ટ બૂસ્ટર" બતાવતી પોપ-અપ જાહેરાત' },
          { id: 'sms-link', text: 'અજાણી વ્યક્તિએ મોકલેલી વેબસાઇટ લિંક' },
          { id: 'unknown', text: 'મને ખબર નથી' },
        ],
        explanation: 'દરેક સ્માર્ટફોનની પોતાની Settings એપમાં અક્ષરો મોટા કરવાની સુરક્ષિત સુવિધા હોય છે; કોઈ અલગ એપ ડાઉનલોડ કરવાની જરૂર નથી.',
      },
    },
  },
  {
    id: 'elderly-pre-a2',
    form: 'pre',
    objectiveId: 'A2',
    domain: 'smartphone-fundamentals',
    lessonId: 'elderly-smartphone-01',
    difficulty: 'beginner',
    correctChoiceId: 'turn-off-notifications-settings',
    sources: [{ title: 'Digital Shaathi Smartphone Basics Guide', url: 'https://www.w3.org/TR/WCAG22/' }],
    reviewDate: '2026-12-10',
    humanReviewRequired: true,
    translations: {
      en: {
        question: 'A shopping app keeps sending noisy alerts all day, and you want peace without deleting your phone contacts. What should you do?',
        choices: [
          { id: 'turn-off-notifications-settings', text: 'Turn off notifications for that app inside your phone’s Settings' },
          { id: 'factory-reset', text: 'Erase the whole phone immediately' },
          { id: 'click-unsubscribe-ad', text: 'Tap every pop-up alert and enter your phone password' },
          { id: 'unknown', text: 'I don’t know' },
        ],
        explanation: 'Turning off notifications for noisy apps in Settings keeps your phone calm without losing contacts or personal files.',
      },
      hi: {
        question: 'एक शॉपिंग ऐप दिन भर शोर करने वाले अलर्ट भेजता है। अपने कॉन्टैक्ट्स हटाए बिना शांति पाने के लिए आप क्या करेंगे?',
        choices: [
          { id: 'turn-off-notifications-settings', text: 'फोन की Settings में जाकर उस ऐप के नोटिफिकेशन बंद कर दें' },
          { id: 'factory-reset', text: 'पूरा फोन तुरंत रीसेट कर दें' },
          { id: 'click-unsubscribe-ad', text: 'हर पॉप-अप पर टैप करके अपना फोन पासवर्ड डालें' },
          { id: 'unknown', text: 'मुझे नहीं पता' },
        ],
        explanation: 'Settings से बेकार ऐप के नोटिफिकेशन बंद करने से आपका फोन शांत रहता है और कोई संपर्क नहीं मिटता।',
      },
      gu: {
        question: 'એક શોપિંગ એપ આખો દિવસ ખલેલ પહોંચાડતા એલર્ટ મોકલે છે. તમારા કોન્ટેક્ટ્સ ગુમાવ્યા વગર તે બંધ કરવા શું કરશો?',
        choices: [
          { id: 'turn-off-notifications-settings', text: 'ફોનના Settings માં જઈને તે એપના નોટિફિકેશન બંધ કરો' },
          { id: 'factory-reset', text: 'આખો ફોન તરત જ ઈરેઝ કરી દો' },
          { id: 'click-unsubscribe-ad', text: 'દરેક પોપ-અપ પર ક્લિક કરીને ફોન પાસવર્ડ નાખો' },
          { id: 'unknown', text: 'મને ખબર નથી' },
        ],
        explanation: 'Settings માંથી બિનજરૂરી એપના નોટિફિકેશન બંધ કરવાથી ફોન શાંત રહે છે અને તમારા કોન્ટેક્ટ્સ સુરક્ષિત રહે છે.',
      },
    },
  },
  {
    id: 'elderly-pre-b1',
    form: 'pre',
    objectiveId: 'B1',
    domain: 'digital-communication',
    lessonId: 'elderly-calls-whatsapp-02',
    difficulty: 'beginner',
    correctChoiceId: 'use-mic-voice-note',
    sources: [{ title: 'CERT-In Citizen Cyber Hygiene', url: 'https://www.cert-in.org.in/' }],
    reviewDate: '2026-12-10',
    humanReviewRequired: true,
    translations: {
      en: {
        question: 'Typing long messages on a small screen feels tiring. How can you easily send a message to your family on WhatsApp?',
        choices: [
          { id: 'use-mic-voice-note', text: 'Hold the Microphone button to record and send a voice note' },
          { id: 'share-otp-helper', text: 'Share your WhatsApp 6-digit code with a stranger to type for you' },
          { id: 'install-keyboard-apk', text: 'Install an unknown keyboard file sent on a group' },
          { id: 'unknown', text: 'I don’t know' },
        ],
        explanation: 'Using the built-in Microphone icon lets you speak naturally and send a voice message to saved family contacts.',
      },
      hi: {
        question: 'छोटी स्क्रीन पर लंबा संदेश टाइप करना कठिन लग रहा है। व्हाट्सएप पर परिवार को आसानी से संदेश कैसे भेज सकते हैं?',
        choices: [
          { id: 'use-mic-voice-note', text: 'माइक (Microphone) बटन दबाकर रखकर वॉइस नोट भेजें' },
          { id: 'share-otp-helper', text: 'मदद के लिए किसी अनजान को अपना 6 अंकों का व्हाट्सएप कोड बताएँ' },
          { id: 'install-keyboard-apk', text: 'ग्रुप में आई कोई अनजान कीबोर्ड फाइल इंस्टॉल करें' },
          { id: 'unknown', text: 'मुझे नहीं पता' },
        ],
        explanation: 'माइक आइकन का उपयोग करके आप बिना टाइप किए आसानी से बोलकर परिवार को संदेश भेज सकते हैं।',
      },
      gu: {
        question: 'નાની સ્ક્રીન પર લાંબો સંદેશ ટાઇપ કરવો અઘરો લાગે છે. વોટ્સએપ પર પરિવારને સરળતાથી સંદેશ કેવી રીતે મોકલી શકાય?',
        choices: [
          { id: 'use-mic-voice-note', text: 'માઇક (Microphone) બટન દબાવી રાખીને વોઇસ નોટ મોકલો' },
          { id: 'share-otp-helper', text: 'મદદ માટે કોઈ અજાણ્યાને તમારો 6 અંકનો વોટ્સએપ કોડ આપો' },
          { id: 'install-keyboard-apk', text: 'ગ્રુપમાં આવેલી અજાણી કીબોર્ડ ફાઇલ ઇન્સ્ટોલ કરો' },
          { id: 'unknown', text: 'મને ખબર નથી' },
        ],
        explanation: 'માઇક બટન વાપરીને તમે ટાઇપ કર્યા વગર સરળતાથી બોલીને પરિવારને સંદેશ મોકલી શકો છો.',
      },
    },
  },
  {
    id: 'elderly-pre-b2',
    form: 'pre',
    objectiveId: 'B2',
    domain: 'digital-communication',
    lessonId: 'elderly-calls-whatsapp-02',
    difficulty: 'beginner',
    correctChoiceId: 'call-saved-number',
    sources: [{ title: 'CERT-In Citizen Cyber Hygiene', url: 'https://www.cert-in.org.in/' }],
    reviewDate: '2026-12-10',
    humanReviewRequired: true,
    translations: {
      en: {
        question: 'An unknown number showing your relative’s photo messages you asking for urgent hospital money. What should you do first?',
        choices: [
          { id: 'call-saved-number', text: 'Call your relative directly on their old saved phone number to check' },
          { id: 'send-money-fast', text: 'Send the money quickly before asking anyone' },
          { id: 'reply-with-details', text: 'Reply with your bank card photo' },
          { id: 'unknown', text: 'I don’t know' },
        ],
        explanation: 'Fraudsters copy profile photos onto new numbers. Calling the original saved number verifies the truth immediately.',
      },
      hi: {
        question: 'एक अनजान नंबर पर आपके रिश्तेदार की फोटो लगी है और वह अस्पताल के लिए तुरंत पैसे मांग रहा है। सबसे पहले क्या करें?',
        choices: [
          { id: 'call-saved-number', text: 'रिश्तेदार के पुराने सेव किए नंबर पर कॉल करके सच पूछें' },
          { id: 'send-money-fast', text: 'बिना किसी से पूछे तुरंत पैसे भेज दें' },
          { id: 'reply-with-details', text: 'जवाब में अपने बैंक कार्ड की फोटो भेज दें' },
          { id: 'unknown', text: 'मुझे नहीं पता' },
        ],
        explanation: 'ठग प्रोफाइल फोटो की नकल करके नए नंबर से पैसे मांगते हैं। पुराने सेव नंबर पर कॉल करने से सच पता चल जाता है।',
      },
      gu: {
        question: 'એક અજાણ્યા નંબર પર તમારા સગાનો ફોટો મૂકીને હોસ્પિટલ માટે તાત્કાલિક પૈસા માંગવામાં આવે છે. સૌથી પહેલા શું કરશો?',
        choices: [
          { id: 'call-saved-number', text: 'તમારા સગાના જૂના સેવ કરેલા નંબર પર કૉલ કરીને ખાતરી કરો' },
          { id: 'send-money-fast', text: 'કોઈને પૂછ્યા વગર તરત જ પૈસા મોકલી દો' },
          { id: 'reply-with-details', text: 'જવાબમાં તમારા બેંક કાર્ડનો ફોટો મોકલો' },
          { id: 'unknown', text: 'મને ખબર નથી' },
        ],
        explanation: 'ઠગ લોકો નવા નંબર પર સગાનો ફોટો મૂકીને છેતરપિંડી કરે છે. જૂના સેવ કરેલા નંબર પર કૉલ કરવાથી સત્ય તરત ખબર પડે છે.',
      },
    },
  },
  {
    id: 'elderly-pre-c1',
    form: 'pre',
    objectiveId: 'C1',
    domain: 'internet-safety',
    lessonId: 'elderly-services-07',
    difficulty: 'beginner',
    correctChoiceId: 'official-gov-store',
    sources: [{ title: 'India.gov.in Official Portal Directory', url: 'https://www.india.gov.in/' }],
    reviewDate: '2026-12-10',
    humanReviewRequired: true,
    translations: {
      en: {
        question: 'A message in a chat group includes a “.apk” file claiming to update your pension record. What is the safest action?',
        choices: [
          { id: 'official-gov-store', text: 'Delete it and use only official .gov.in portals or Play Store / App Store apps' },
          { id: 'install-apk-now', text: 'Install the .apk file to update your pension faster' },
          { id: 'forward-family', text: 'Forward the file to other senior friends' },
          { id: 'unknown', text: 'I don’t know' },
        ],
        explanation: 'Official government services never distribute pension updates as WhatsApp .apk files, which often contain harmful software.',
      },
      hi: {
        question: 'चैट ग्रुप में पेंशन अपडेट के नाम पर एक ".apk" फाइल आई है। सबसे सुरक्षित कदम क्या है?',
        choices: [
          { id: 'official-gov-store', text: 'उसे हटा दें और केवल आधिकारिक .gov.in वेबसाइट या Play Store / App Store का उपयोग करें' },
          { id: 'install-apk-now', text: 'जल्दी पेंशन अपडेट करने के लिए .apk फाइल इंस्टॉल कर लें' },
          { id: 'forward-family', text: 'फाइल को अन्य वरिष्ठ मित्रों को फॉरवर्ड करें' },
          { id: 'unknown', text: 'मुझे नहीं पता' },
        ],
        explanation: 'सरकारी सेवाएं कभी व्हाट्सएप पर .apk फाइल नहीं भेजतीं; ऐसी फाइलें अक्सर फोन से जानकारी चुराने वाला वायरस होती हैं।',
      },
      gu: {
        question: 'ચેટ ગ્રુપમાં પેન્શન અપડેટ માટે ".apk" ફાઇલ આવી છે. સૌથી સુરક્ષિત પગલું શું છે?',
        choices: [
          { id: 'official-gov-store', text: 'તેને ડિલીટ કરો અને ફક્ત સત્તાવાર .gov.in સાઇટ કે Play Store / App Store વાપરો' },
          { id: 'install-apk-now', text: 'પેન્શન જલ્દી અપડેટ કરવા .apk ફાઇલ ઇન્સ્ટોલ કરો' },
          { id: 'forward-family', text: 'તે ફાઇલ બીજા વડીલ મિત્રોને ફોરવર્ડ કરો' },
          { id: 'unknown', text: 'મને ખબર નથી' },
        ],
        explanation: 'સરકારી વિભાગો ક્યારેય વોટ્સએપ પર .apk ફાઇલ મોકલતા નથી; આવી ફાઇલો ફોનની સુરક્ષા માટે જોખમી હોઈ શકે છે.',
      },
    },
  },
  {
    id: 'elderly-pre-c2',
    form: 'pre',
    objectiveId: 'C2',
    domain: 'internet-safety',
    lessonId: 'elderly-search-misinfo-03',
    difficulty: 'beginner',
    correctChoiceId: 'passbook-official-num',
    sources: [{ title: 'RBI Be(A)ware Booklet', url: 'https://rbi.org.in/commonman/Upload/english/Content/PDFs/English%20BEAWARE.pdf' }],
    reviewDate: '2026-12-10',
    humanReviewRequired: true,
    translations: {
      en: {
        question: 'You want to call your bank’s customer care number. Where should you look for the genuine number?',
        choices: [
          { id: 'passbook-official-num', text: 'On the back of your bank card, passbook, or inside your official bank app' },
          { id: 'top-sponsored-ad', text: 'The first “Sponsored” advertisement on an internet search' },
          { id: 'unknown-forward', text: 'A forwarded WhatsApp message' },
          { id: 'unknown', text: 'I don’t know' },
        ],
        explanation: 'Scammers often buy Sponsored search ads with fake helpline numbers. Always rely on your passbook, bank card, or official app.',
      },
      hi: {
        question: 'आपको अपने बैंक के कस्टमर केयर नंबर पर कॉल करना है। असली नंबर कहाँ से देखना चाहिए?',
        choices: [
          { id: 'passbook-official-num', text: 'अपने बैंक कार्ड के पीछे, पासबुक पर या आधिकारिक बैंक ऐप में' },
          { id: 'top-sponsored-ad', text: 'इंटरनेट खोज में सबसे ऊपर दिखने वाले "Sponsored" विज्ञापन में' },
          { id: 'unknown-forward', text: 'किसी फॉरवर्ड किए गए व्हाट्सएप संदेश में' },
          { id: 'unknown', text: 'मुझे नहीं पता' },
        ],
        explanation: 'ठग अक्सर ऑनलाइन खोज में "Sponsored" विज्ञापन खरीदकर नकली हेल्पलाइन नंबर डाल देते हैं। पासबुक या आधिकारिक ऐप ही सुरक्षित हैं।',
      },
      gu: {
        question: 'તમારે તમારી બેંકના કસ્ટમર કેર નંબર પર કૉલ કરવો છે. સાચો નંબર ક્યાંથી મેળવશો?',
        choices: [
          { id: 'passbook-official-num', text: 'તમારા બેંક કાર્ડની પાછળ, પાસબુકમાં અથવા સત્તાવાર બેંક એપમાં' },
          { id: 'top-sponsored-ad', text: 'ઇન્ટરનેટ સર્ચમાં સૌથી ઉપર દેખાતી "Sponsored" જાહેરાતમાં' },
          { id: 'unknown-forward', text: 'કોઈ ફોરવર્ડ થયેલા વોટ્સએપ મેસેજમાં' },
          { id: 'unknown', text: 'મને ખબર નથી' },
        ],
        explanation: 'ઠગ લોકો ઓનલાઇન સર્ચમાં "Sponsored" જાહેરાત દ્વારા નકલી નંબર મૂકી શકે છે. હંમેશા પાસબુક, કાર્ડ કે સત્તાવાર એપનો નંબર વાપરો.',
      },
    },
  },
  {
    id: 'elderly-pre-d1',
    form: 'pre',
    objectiveId: 'D1',
    domain: 'digital-payments',
    lessonId: 'elderly-upi-04',
    difficulty: 'beginner',
    correctChoiceId: 'refuse-verify-app',
    sources: [{ title: 'RBI Be(A)ware Booklet', url: 'https://rbi.org.in/commonman/Upload/english/Content/PDFs/English%20BEAWARE.pdf' }],
    reviewDate: '2026-12-10',
    humanReviewRequired: true,
    translations: {
      en: {
        question: 'A person tells you that entering your UPI PIN is necessary to receive money. What should you do?',
        choices: [
          { id: 'refuse-verify-app', text: 'Refuse and verify the request through your trusted payment app' },
          { id: 'enter-pin', text: 'Enter your UPI PIN to receive the money' },
          { id: 'share-pin', text: 'Tell your UPI PIN to the person' },
          { id: 'unknown', text: 'I don’t know' },
        ],
        explanation: 'A UPI PIN is only ever required to authorize money leaving your account—never to receive money.',
      },
      hi: {
        question: 'कोई व्यक्ति कहता है कि पैसे प्राप्त करने के लिए आपको अपना UPI PIN डालना होगा। आपको क्या करना चाहिए?',
        choices: [
          { id: 'refuse-verify-app', text: 'मना करें और अपने भरोसेमंद भुगतान ऐप में स्थिति की पुष्टि करें' },
          { id: 'enter-pin', text: 'पैसे पाने के लिए अपना UPI PIN डाल दें' },
          { id: 'share-pin', text: 'उस व्यक्ति को अपना UPI PIN बता दें' },
          { id: 'unknown', text: 'मुझे नहीं पता' },
        ],
        explanation: 'UPI PIN केवल खाते से पैसे भेजने के लिए डाला जाता है—पैसे प्राप्त करने के लिए कभी नहीं।',
      },
      gu: {
        question: 'કોઈ વ્યક્તિ તમને કહે છે કે પૈસા મેળવવા માટે UPI PIN દાખલ કરવો જરૂરી છે. તમારે શું કરવું જોઈએ?',
        choices: [
          { id: 'refuse-verify-app', text: 'ના પાડો અને તમારી વિશ્વાસુ ચુકવણી એપમાં વિનંતીની ખાતરી કરો' },
          { id: 'enter-pin', text: 'પૈસા મેળવવા UPI PIN દાખલ કરો' },
          { id: 'share-pin', text: 'તે વ્યક્તિને તમારો UPI PIN કહી દો' },
          { id: 'unknown', text: 'મને ખબર નથી' },
        ],
        explanation: 'UPI PIN ફક્ત તમારા ખાતામાંથી પૈસા મોકલવા માટે જ વપરાય છે—પૈસા મેળવવા માટે ક્યારેય નહીં.',
      },
    },
  },
  {
    id: 'elderly-pre-d2',
    form: 'pre',
    objectiveId: 'D2',
    domain: 'digital-payments',
    lessonId: 'elderly-upi-04',
    difficulty: 'beginner',
    correctChoiceId: 'check-name-amount',
    sources: [{ title: 'RBI Be(A)ware Booklet', url: 'https://rbi.org.in/commonman/Upload/english/Content/PDFs/English%20BEAWARE.pdf' }],
    reviewDate: '2026-12-10',
    humanReviewRequired: true,
    translations: {
      en: {
        question: 'You scan a shopkeeper’s QR code to pay ₹250, and a name appears on your screen that looks unfamiliar. What should you do before entering your PIN?',
        choices: [
          { id: 'check-name-amount', text: 'Pause and confirm the exact registered receiver name and amount with the shopkeeper' },
          { id: 'pay-without-asking', text: 'Enter your PIN immediately without asking' },
          { id: 'ask-stranger-pay', text: 'Hand your unlocked phone to a bystander to complete it' },
          { id: 'unknown', text: 'I don’t know' },
        ],
        explanation: 'Fake QR stickers can sometimes be placed over genuine ones. Checking the receiver name and amount before entering your PIN protects your money.',
      },
      hi: {
        question: 'आप दुकानदार को ₹250 देने के लिए QR स्कैन करते हैं, पर स्क्रीन पर कोई अनजान नाम दिखता है। PIN डालने से पहले क्या करें?',
        choices: [
          { id: 'check-name-amount', text: 'रुकें और दुकानदार से सही नाम व राशि की पुष्टि करें' },
          { id: 'pay-without-asking', text: 'बिना पूछे तुरंत PIN डाल दें' },
          { id: 'ask-stranger-pay', text: 'पास खड़े किसी अनजान व्यक्ति को अपना खुला फोन दे दें' },
          { id: 'unknown', text: 'मुझे नहीं पता' },
        ],
        explanation: 'कभी-कभी असली QR पर नकली स्टिकर चिपका होता है। हमेशा दुकानदार से प्राप्तकर्ता का नाम और राशि पूछकर ही PIN डालें।',
      },
      gu: {
        question: 'તમે દુકાનદારને ₹250 ચૂકવવા QR સ્કેન કરો છો, પણ સ્ક્રીન પર અજાણ્યું નામ દેખાય છે. PIN નાખતા પહેલાં શું કરશો?',
        choices: [
          { id: 'check-name-amount', text: 'થોભો અને દુકાનદાર સાથે સાચું નામ અને રકમ ચકાસો' },
          { id: 'pay-without-asking', text: 'પૂછ્યા વગર તરત જ PIN નાખી દો' },
          { id: 'ask-stranger-pay', text: 'બાજુમાં ઊભેલા અજાણ્યાને તમારો ખુલ્લો ફોન આપી દો' },
          { id: 'unknown', text: 'મને ખબર નથી' },
        ],
        explanation: 'ક્યારેક અસલી QR ઉપર નકલી સ્ટીકર લગાવેલું હોય છે. હંમેશા દુકાનદાર સાથે નામ અને રકમની ખાતરી કરીને જ PIN નાખો.',
      },
    },
  },
  {
    id: 'elderly-pre-e1',
    form: 'pre',
    objectiveId: 'E1',
    domain: 'fraud-awareness',
    lessonId: 'elderly-otp-kyc-05',
    difficulty: 'beginner',
    correctChoiceId: 'hang-up-never-otp',
    sources: [{ title: 'RBI Be(A)ware Booklet', url: 'https://rbi.org.in/commonman/Upload/english/Content/PDFs/English%20BEAWARE.pdf' }],
    reviewDate: '2026-12-10',
    humanReviewRequired: true,
    translations: {
      en: {
        question: 'A caller says your bank account will be blocked tonight unless you share the 6-digit OTP just sent to your phone. What should you do?',
        choices: [
          { id: 'hang-up-never-otp', text: 'Hang up immediately and never share an OTP with any caller' },
          { id: 'share-otp', text: 'Read out the OTP so the account stays open' },
          { id: 'install-support-app', text: 'Install a screen-sharing app so they can see your SMS' },
          { id: 'unknown', text: 'I don’t know' },
        ],
        explanation: 'Real banks never ask for your OTP or use sudden closure threats over a call. Hanging up stops OTP theft.',
      },
      hi: {
        question: 'एक कॉलर कहता है कि यदि आपने फोन पर आया 6 अंकों का OTP नहीं बताया तो आज रात आपका बैंक खाता बंद हो जाएगा। क्या करें?',
        choices: [
          { id: 'hang-up-never-otp', text: 'तुरंत कॉल काट दें और किसी को भी OTP न बताएँ' },
          { id: 'share-otp', text: 'खाता चालू रखने के लिए OTP बता दें' },
          { id: 'install-support-app', text: 'स्क्रीन-शेयरिंग ऐप डालकर उन्हें SMS दिखा दें' },
          { id: 'unknown', text: 'मुझे नहीं पता' },
        ],
        explanation: 'असली बैंक कभी फोन पर OTP नहीं मांगते और न ही खाता बंद करने की धमकी देते हैं। कॉल काट देना ही सुरक्षित कदम है।',
      },
      gu: {
        question: 'એક કૉલર કહે છે કે જો તમે ફોન પર આવેલો 6 અંકનો OTP નહીં આપો તો આજે રાત્રે તમારું બેંક ખાતું બંધ થઈ જશે. શું કરવું જોઈએ?',
        choices: [
          { id: 'hang-up-never-otp', text: 'તરત જ કૉલ કાપો અને કોઈપણ કૉલરને OTP ન આપો' },
          { id: 'share-otp', text: 'ખાતું ચાલુ રાખવા OTP જણાવી દો' },
          { id: 'install-support-app', text: 'તેમને SMS દેખાય તે માટે સ્ક્રીન-શેરિંગ એપ ઇન્સ્ટોલ કરો' },
          { id: 'unknown', text: 'મને ખબર નથી' },
        ],
        explanation: 'સાચી બેંક ક્યારેય ફોન પર OTP માંગતી નથી કે ખાતું બંધ કરવાની ધમકી આપતી નથી. કૉલ કાપી નાખવો એ જ સુરક્ષિત ઉપાય છે.',
      },
    },
  },
  {
    id: 'elderly-pre-e2',
    form: 'pre',
    objectiveId: 'E2',
    domain: 'fraud-awareness',
    lessonId: 'elderly-fraud-action-08',
    difficulty: 'beginner',
    correctChoiceId: 'bank-1930-report',
    sources: [{ title: 'National Cyber Crime Reporting Portal (India)', url: 'https://cybercrime.gov.in/' }],
    reviewDate: '2026-12-10',
    humanReviewRequired: true,
    translations: {
      en: {
        question: 'If money is wrongly taken from your bank account after a scam call, what should you do right away?',
        choices: [
          { id: 'bank-1930-report', text: 'Call your bank to block your card/UPI, dial 1930, inform family, and report on cybercrime.gov.in' },
          { id: 'stay-quiet', text: 'Stay quiet for a few days out of embarrassment' },
          { id: 'pay-recovery-agent', text: 'Pay an unknown online “recovery agent” to get the money back' },
          { id: 'unknown', text: 'I don’t know' },
        ],
        explanation: 'Acting quickly with your bank, dialing 1930, and reporting at cybercrime.gov.in gives authorities the best chance to freeze funds.',
      },
      hi: {
        question: 'यदि किसी ठगी कॉल के बाद आपके खाते से पैसे कट जाएं, तो तुरंत क्या करना चाहिए?',
        choices: [
          { id: 'bank-1930-report', text: 'बैंक को कॉल कर कार्ड/UPI ब्लॉक करवाएँ, 1930 डायल करें, परिवार को बताएँ और cybercrime.gov.in पर रिपोर्ट करें' },
          { id: 'stay-quiet', text: 'शर्म के कारण कुछ दिन चुप रहें' },
          { id: 'pay-recovery-agent', text: 'पैसे वापस पाने के लिए किसी अनजान ऑनलाइन एजेंट को फीस दें' },
          { id: 'unknown', text: 'मुझे नहीं पता' },
        ],
        explanation: 'तुरंत बैंक को सूचित करने, 1930 पर कॉल करने और cybercrime.gov.in पर शिकायत करने से पैसे रोके जाने की संभावना बढ़ जाती है।',
      },
      gu: {
        question: 'જો છેતરપિંડીના કૉલ પછી તમારા ખાતામાંથી પૈસા કપાઈ જાય, તો તરત જ શું કરવું જોઈએ?',
        choices: [
          { id: 'bank-1930-report', text: 'બેંકને કૉલ કરી કાર્ડ/UPI બ્લોક કરાવો, 1930 ડાયલ કરો, પરિવારને કહો અને cybercrime.gov.in પર ફરિયાદ કરો' },
          { id: 'stay-quiet', text: 'સંકોચના કારણે થોડા દિવસ ચૂપ રહો' },
          { id: 'pay-recovery-agent', text: 'પૈસા પાછા લાવવા અજાણ્યા ઓનલાઇન એજન્ટને ફી આપો' },
          { id: 'unknown', text: 'મને ખબર નથી' },
        ],
        explanation: 'ઝડપથી બેંકને જાણ કરવાથી, 1930 ડાયલ કરવાથી અને cybercrime.gov.in પર ફરિયાદ કરવાથી પૈસા હોલ્ડ થવાની શક્યતા વધે છે.',
      },
    },
  },
];

export const POST_ASSESSMENT_QUESTIONS = [
  {
    id: 'elderly-post-a1',
    form: 'post',
    objectiveId: 'A1',
    domain: 'smartphone-fundamentals',
    lessonId: 'elderly-smartphone-01',
    difficulty: 'beginner',
    correctChoiceId: 'sound-settings-app',
    sources: [{ title: 'W3C WCAG 2.2 Accessibility Guidance', url: 'https://www.w3.org/TR/WCAG22/' }],
    reviewDate: '2026-12-10',
    humanReviewRequired: true,
    translations: {
      en: {
        question: 'You often miss family phone calls because the ringtone sounds too quiet. Where is the safest place to turn up the ringtone volume?',
        choices: [
          { id: 'sound-settings-app', text: 'Open your phone’s built-in Settings app under Sound & Vibration' },
          { id: 'install-loud-ad', text: 'Download a “Super Volume” app from a website banner ad' },
          { id: 'tap-unknown-link', text: 'Open a link sent by an unknown caller' },
          { id: 'unknown', text: 'I don’t know' },
        ],
        explanation: 'Your phone’s built-in Settings app safely controls ringtone volume and font size without risking unsafe third-party downloads.',
      },
      hi: {
        question: 'रिंगटोन धीमी होने के कारण अक्सर परिवार की कॉल छूट जाती है। आवाज़ बढ़ाने की सबसे सुरक्षित जगह कौन-सी है?',
        choices: [
          { id: 'sound-settings-app', text: 'फोन की अपनी Settings ऐप में Sound & Vibration खोलें' },
          { id: 'install-loud-ad', text: 'किसी वेबसाइट विज्ञापन से "सुपर वॉल्यूम" ऐप डाउनलोड करें' },
          { id: 'tap-unknown-link', text: 'किसी अनजान कॉलर द्वारा भेजे लिंक को खोलें' },
          { id: 'unknown', text: 'मुझे नहीं पता' },
        ],
        explanation: 'रिंगटोन की आवाज़ और अक्षरों का आकार सुरक्षित रूप से फोन की अपनी Settings से ही बदला जाता है।',
      },
      gu: {
        question: 'રિંગટોન ધીમો હોવાથી ઘણીવાર પરિવારના કૉલ ચૂકી જવાય છે. અવાજ વધારવાની સૌથી સુરક્ષિત જગ્યા કઈ છે?',
        choices: [
          { id: 'sound-settings-app', text: 'ફોનની પોતાની Settings એપમાં Sound & Vibration ખોલો' },
          { id: 'install-loud-ad', text: 'વેબસાઇટ જાહેરાતમાંથી "સુપર વોલ્યુમ" એપ ડાઉનલોડ કરો' },
          { id: 'tap-unknown-link', text: 'અજાણ્યા કૉલરે મોકલેલી લિંક ખોલો' },
          { id: 'unknown', text: 'મને ખબર નથી' },
        ],
        explanation: 'ફોનની પોતાની Settings એપમાંથી જ રિંગટોનનો અવાજ અને અક્ષરોનું કદ સુરક્ષિત રીતે વધારી શકાય છે.',
      },
    },
  },
  {
    id: 'elderly-post-a2',
    form: 'post',
    objectiveId: 'A2',
    domain: 'smartphone-fundamentals',
    lessonId: 'elderly-smartphone-01',
    difficulty: 'beginner',
    correctChoiceId: 'builtin-display-only',
    sources: [{ title: 'Digital Shaathi Smartphone Basics Guide', url: 'https://www.w3.org/TR/WCAG22/' }],
    reviewDate: '2026-12-10',
    humanReviewRequired: true,
    translations: {
      en: {
        question: 'While reading online, a bright pop-up box flashes: “Your phone is slow! Tap here to clean your screen and battery.” What should you do?',
        choices: [
          { id: 'builtin-display-only', text: 'Close or ignore the pop-up; manage phone settings only inside the built-in Settings app' },
          { id: 'install-cleaner-popup', text: 'Tap the pop-up and install the cleaner app immediately' },
          { id: 'share-phone-code', text: 'Enter your bank PIN to verify your phone' },
          { id: 'unknown', text: 'I don’t know' },
        ],
        explanation: 'Web pop-ups claiming your phone is slow or infected are fake traps. Always ignore them and use only built-in phone Settings.',
      },
      hi: {
        question: 'ऑनलाइन पढ़ते समय अचानक पॉप-अप दिखता है: "आपका फोन धीमा है! क्लीनर ऐप डालने के लिए यहाँ टैप करें।" आप क्या करेंगे?',
        choices: [
          { id: 'builtin-display-only', text: 'पॉप-अप को बंद करें और अनदेखा करें; फोन की जांच केवल अपनी Settings से करें' },
          { id: 'install-cleaner-popup', text: 'तुरंत पॉप-अप दबाकर क्लीनर ऐप इंस्टॉल करें' },
          { id: 'share-phone-code', text: 'फोन जांचने के लिए अपना बैंक PIN डालें' },
          { id: 'unknown', text: 'मुझे नहीं पता' },
        ],
        explanation: '"आपका फोन धीमा या खराब है" जैसे वेब पॉप-अप नकली जाल होते हैं। उन्हें बंद कर दें और बाहरी क्लीनर ऐप न डालें।',
      },
      gu: {
        question: 'ઓનલાઇન વાંચતી વખતે પોપ-અપ આવે છે: "તમારો ફોન ધીમો છે! સાફ કરવા અહીં ટેપ કરો." તમારે શું કરવું જોઈએ?',
        choices: [
          { id: 'builtin-display-only', text: 'પોપ-અપ બંધ કરો અને અવગણો; માત્ર ફોનની પોતાની Settings એપ જ વાપરો' },
          { id: 'install-cleaner-popup', text: 'તરત જ પોપ-અપ પર ટેપ કરીને ક્લીનર એપ ઇન્સ્ટોલ કરો' },
          { id: 'share-phone-code', text: 'ફોન ચકાસવા તમારો બેંક PIN નાખો' },
          { id: 'unknown', text: 'મને ખબર નથી' },
        ],
        explanation: '"તમારો ફોન ધીમો છે" તેવા વેબ પોપ-અપ નકલી હોય છે. તેમને અવગણો અને માત્ર ફોનની પોતાની Settings નો જ ઉપયોગ કરો.',
      },
    },
  },
  {
    id: 'elderly-post-b1',
    form: 'post',
    objectiveId: 'B1',
    domain: 'digital-communication',
    lessonId: 'elderly-calls-whatsapp-02',
    difficulty: 'beginner',
    correctChoiceId: 'tap-red-end-button',
    sources: [{ title: 'CERT-In Citizen Cyber Hygiene', url: 'https://www.cert-in.org.in/' }],
    reviewDate: '2026-12-10',
    humanReviewRequired: true,
    translations: {
      en: {
        question: 'You have finished a video call with your grandchildren. What should you tap to make sure your camera and microphone turn off properly?',
        choices: [
          { id: 'tap-red-end-button', text: 'Tap the red Phone Hang-Up button to end the call completely' },
          { id: 'set-phone-down', text: 'Just set the phone down on the table without ending the call' },
          { id: 'share-wa-code', text: 'Send your 6-digit registration code in the chat' },
          { id: 'unknown', text: 'I don’t know' },
        ],
        explanation: 'Always tap the red Hang-Up button after finishing a video call so both your camera and microphone stop right away.',
      },
      hi: {
        question: 'पोते-पोतियों से वीडियो कॉल पर बात पूरी हो गई है। कैमरा और माइक पूरी तरह बंद करने के लिए क्या दबाना चाहिए?',
        choices: [
          { id: 'tap-red-end-button', text: 'कॉल पूरी तरह काटने के लिए लाल Hang-Up (फोन) बटन दबाएँ' },
          { id: 'set-phone-down', text: 'कॉल काटे बिना बस फोन मेज़ पर रख दें' },
          { id: 'share-wa-code', text: 'चैट में अपना 6 अंकों का व्हाट्सएप कोड भेज दें' },
          { id: 'unknown', text: 'मुझे नहीं पता' },
        ],
        explanation: 'वीडियो कॉल समाप्त होने पर हमेशा लाल बटन दबाएँ ताकि कैमरा और माइक तुरंत बंद हो जाएँ।',
      },
      gu: {
        question: 'પૌત્ર-પૌત્રીઓ સાથે વિડિઓ કૉલ પર વાત પૂરી થઈ ગઈ છે. કેમેરા અને માઇક બંધ થાય તે માટે શું દબાવશો?',
        choices: [
          { id: 'tap-red-end-button', text: 'કૉલ પૂરો કરવા માટે લાલ Hang-Up (ફોન) બટન દબાવો' },
          { id: 'set-phone-down', text: 'કૉલ કાપ્યા વગર ફોન ટેબલ પર મૂકી દો' },
          { id: 'share-wa-code', text: 'ચેટમાં તમારો 6 અંકનો વોટ્સએપ કોડ મોકલો' },
          { id: 'unknown', text: 'મને ખબર નથી' },
        ],
        explanation: 'વિડિઓ કૉલ પૂરો થાય ત્યારે હંમેશા લાલ બટન દબાવવું જોઈએ જેથી કેમેરા અને માઇક તરત બંધ થઈ જાય.',
      },
    },
  },
  {
    id: 'elderly-post-b2',
    form: 'post',
    objectiveId: 'B2',
    domain: 'digital-communication',
    lessonId: 'elderly-calls-whatsapp-02',
    difficulty: 'beginner',
    correctChoiceId: 'block-report-never-code',
    sources: [{ title: 'CERT-In Citizen Cyber Hygiene', url: 'https://www.cert-in.org.in/' }],
    reviewDate: '2026-12-10',
    humanReviewRequired: true,
    translations: {
      en: {
        question: 'An unsaved number sends a suspicious bonus link on WhatsApp and asks for a 6-digit code from your SMS. What is the safest action?',
        choices: [
          { id: 'block-report-never-code', text: 'Do not click or share any code; tap Block and Report on that unknown sender' },
          { id: 'send-6-digit-code', text: 'Reply with the 6-digit SMS code so they stop messaging' },
          { id: 'open-bonus-link', text: 'Open the link to check if it is real' },
          { id: 'unknown', text: 'I don’t know' },
        ],
        explanation: 'Sharing a 6-digit WhatsApp SMS code lets scammers take over your account. Blocking and reporting stops unknown spam safely.',
      },
      hi: {
        question: 'एक अनजान नंबर व्हाट्सएप पर संदिग्ध बोनस लिंक भेजता है और आपके SMS का 6 अंकों का कोड मांगता है। सबसे सुरक्षित कदम क्या है?',
        choices: [
          { id: 'block-report-never-code', text: 'लिंक न खोलें और कोई कोड न दें; उस अनजान नंबर को Block और Report करें' },
          { id: 'send-6-digit-code', text: 'संदेश बंद करवाने के लिए 6 अंकों का SMS कोड भेज दें' },
          { id: 'open-bonus-link', text: 'लिंक खोलकर देखें कि सच है या नहीं' },
          { id: 'unknown', text: 'मुझे नहीं पता' },
        ],
        explanation: '6 अंकों का कोड बताने से ठग आपका व्हाट्सएप खाता अपने कब्ज़े में ले सकते हैं। हमेशा Block और Report करें।',
      },
      gu: {
        question: 'અજાણ્યો નંબર વોટ્સએપ પર શંકાસ્પદ બોનસ લિંક મોકલે છે અને તમારા SMS નો 6 અંકનો કોડ માંગે છે. સૌથી સુરક્ષિત પગલું શું છે?',
        choices: [
          { id: 'block-report-never-code', text: 'લિંક ન ખોલો અને કોડ ન આપો; તે અજાણ્યા નંબરને Block અને Report કરો' },
          { id: 'send-6-digit-code', text: 'મેસેજ બંધ થાય તે માટે 6 અંકનો SMS કોડ મોકલી દો' },
          { id: 'open-bonus-link', text: 'સાચું છે કે નહીં તે જોવા લિંક ખોલો' },
          { id: 'unknown', text: 'મને ખબર નથી' },
        ],
        explanation: '6 અંકનો કોડ આપવાથી ઠગ તમારું વોટ્સએપ ખાતું હડપ કરી શકે છે. હંમેશા અજાણ્યા સંપર્કને Block અને Report કરો.',
      },
    },
  },
  {
    id: 'elderly-post-c1',
    form: 'post',
    objectiveId: 'C1',
    domain: 'internet-safety',
    lessonId: 'elderly-services-07',
    difficulty: 'beginner',
    correctChoiceId: 'verify-gov-domain',
    sources: [{ title: 'India.gov.in Official Portal Directory', url: 'https://www.india.gov.in/' }],
    reviewDate: '2026-12-10',
    humanReviewRequired: true,
    translations: {
      en: {
        question: 'Before entering personal details on a government or pension website, which address ending helps you spot an official Indian government portal?',
        choices: [
          { id: 'verify-gov-domain', text: 'An official ending such as .gov.in or .nic.in' },
          { id: 'free-claim-xyz', text: 'An unfamiliar ending such as .free-bonus-claim.xyz' },
          { id: 'personal-upi-page', text: 'Any page asking you to send a fee to a personal UPI ID' },
          { id: 'unknown', text: 'I don’t know' },
        ],
        explanation: 'Verified Indian government websites use .gov.in or .nic.in domains and never ask for fees to personal UPI handles.',
      },
      hi: {
        question: 'सरकारी या पेंशन वेबसाइट पर जानकारी भरने से पहले, किस पते से असली भारतीय सरकारी पोर्टल की पहचान होती है?',
        choices: [
          { id: 'verify-gov-domain', text: '.gov.in या .nic.in पर समाप्त होने वाली आधिकारिक वेबसाइट' },
          { id: 'free-claim-xyz', text: '.free-bonus-claim.xyz जैसी अनजान वेबसाइट' },
          { id: 'personal-upi-page', text: 'कोई भी पेज जो निजी UPI ID पर फीस मांगे' },
          { id: 'unknown', text: 'मुझे नहीं पता' },
        ],
        explanation: 'आधिकारिक भारतीय सरकारी पोर्टल .gov.in या .nic.in पर समाप्त होते हैं और कभी किसी निजी UPI ID पर पैसे नहीं मांगते।',
      },
      gu: {
        question: 'સરકારી કે પેન્શન વેબસાઇટ પર વિગતો ભરતા પહેલાં, કયા સરનામાથી સાચું ભારતીય સરકારી પોર્ટલ ઓળખી શકાય?',
        choices: [
          { id: 'verify-gov-domain', text: '.gov.in અથવા .nic.in થી પૂરી થતી સત્તાવાર વેબસાઇટ' },
          { id: 'free-claim-xyz', text: '.free-bonus-claim.xyz જેવું અજાણ્યું સરનામું' },
          { id: 'personal-upi-page', text: 'ખાનગી UPI ID પર ફી માંગતું કોઈપણ પેજ' },
          { id: 'unknown', text: 'મને ખબર નથી' },
        ],
        explanation: 'સત્તાવાર ભારતીય સરકારી વેબસાઇટો .gov.in અથવા .nic.in ધરાવે છે અને ક્યારેય ખાનગી UPI ID પર પૈસા માંગતી નથી.',
      },
    },
  },
  {
    id: 'elderly-post-c2',
    form: 'post',
    objectiveId: 'C2',
    domain: 'internet-safety',
    lessonId: 'elderly-search-misinfo-03',
    difficulty: 'beginner',
    correctChoiceId: 'check-doctor-official',
    sources: [{ title: 'CERT-In Citizen Cyber Hygiene', url: 'https://www.cert-in.org.in/' }],
    reviewDate: '2026-12-10',
    humanReviewRequired: true,
    translations: {
      en: {
        question: 'A dramatic video forwarded in a group promises an instant cure and urges everyone to share it immediately. What should you do?',
        choices: [
          { id: 'check-doctor-official', text: 'Do not forward it without checking with a qualified doctor or trusted official source' },
          { id: 'forward-everyone', text: 'Forward it to all family groups right away just in case' },
          { id: 'buy-popup-medicine', text: 'Order medicine immediately from a link in the video description' },
          { id: 'unknown', text: 'I don’t know' },
        ],
        explanation: 'Unverified health or panic forwards can harm people or link to scam sites. Always check with your doctor or an official portal first.',
      },
      hi: {
        question: 'एक चैट ग्रुप में आया नाटकीय वीडियो "तुरंत चमत्कारी इलाज" का दावा करता है और सबको भेजने को कहता है। क्या करें?',
        choices: [
          { id: 'check-doctor-official', text: 'डॉक्टर या भरोसेमंद आधिकारिक स्रोत से जांचे बिना इसे आगे न भेजें' },
          { id: 'forward-everyone', text: 'तुरंत सभी परिवार ग्रुपों में फॉरवर्ड कर दें' },
          { id: 'buy-popup-medicine', text: 'वीडियो के नीचे दिए अनजान लिंक से दवाई खरीद लें' },
          { id: 'unknown', text: 'मुझे नहीं पता' },
        ],
        explanation: 'बिना जांचे स्वास्थ्य या डर फैलाने वाले संदेश साझा करना नुकसानदायक हो सकता है। पहले डॉक्टर या आधिकारिक वेबसाइट से पुष्टि करें।',
      },
      gu: {
        question: 'ગ્રુપમાં આવેલો એક વિડિઓ "તાત્કાલિક ચમત્કારિક ઇલાજ" નો દાવો કરે છે અને બધાને મોકલવા કહે છે. તમારે શું કરવું જોઈએ?',
        choices: [
          { id: 'check-doctor-official', text: 'ડોક્ટર કે વિશ્વાસુ સત્તાવાર સ્ત્રોત પાસે તપાસ્યા વગર આગળ ન મોકલો' },
          { id: 'forward-everyone', text: 'તરત જ બધા પરિવારના ગ્રુપમાં ફોરવર્ડ કરી દો' },
          { id: 'buy-popup-medicine', text: 'વિડિઓ નીચેની અજાણી લિંક પરથી દવા મંગાવી લો' },
          { id: 'unknown', text: 'મને ખબર નથી' },
        ],
        explanation: 'ચકાસ્યા વગરની આરોગ્ય કે ડરામણી માહિતી ફોરવર્ડ કરવાથી નુકસાન થઈ શકે છે. પહેલાં ડોક્ટર કે સત્તાવાર પોર્ટલ પર ખાતરી કરો.',
      },
    },
  },
  {
    id: 'elderly-post-d1',
    form: 'post',
    objectiveId: 'D1',
    domain: 'digital-payments',
    lessonId: 'elderly-upi-04',
    difficulty: 'beginner',
    correctChoiceId: 'stop-verify-refund',
    sources: [{ title: 'RBI Be(A)ware Booklet', url: 'https://rbi.org.in/commonman/Upload/english/Content/PDFs/English%20BEAWARE.pdf' }],
    reviewDate: '2026-12-10',
    humanReviewRequired: true,
    translations: {
      en: {
        question: 'A seller says you must enter your UPI PIN to receive a refund. What is the safest action?',
        choices: [
          { id: 'stop-verify-refund', text: 'Stop and independently verify the refund request—you never enter a PIN to receive money' },
          { id: 'enter-pin-refund', text: 'Enter the PIN to receive the refund' },
          { id: 'send-pin-message', text: 'Send your PIN through a message' },
          { id: 'unknown', text: 'I don’t know' },
        ],
        explanation: 'Real refunds never ask for your UPI PIN or scanning a QR code. Entering a PIN always sends money out of your account.',
      },
      hi: {
        question: 'एक विक्रेता कहता है कि रिफंड पाने के लिए आपको अपना UPI PIN डालना होगा। सबसे सुरक्षित कदम क्या है?',
        choices: [
          { id: 'stop-verify-refund', text: 'रुकें और खुद जांचें — पैसे या रिफंड पाने के लिए कभी PIN नहीं डाला जाता' },
          { id: 'enter-pin-refund', text: 'रिफंड पाने के लिए PIN डाल दें' },
          { id: 'send-pin-message', text: 'मैसेज द्वारा अपना PIN भेज दें' },
          { id: 'unknown', text: 'मुझे नहीं पता' },
        ],
        explanation: 'असली रिफंड में कभी भी UPI PIN नहीं मांगते। PIN डालने का मतलब हमेशा आपके खाते से पैसे भेजना होता है।',
      },
      gu: {
        question: 'એક વિક્રેતા કહે છે કે રિફંડ મેળવવા માટે તમારે UPI PIN દાખલ કરવો પડશે. સૌથી સુરક્ષિત પગલું શું છે?',
        choices: [
          { id: 'stop-verify-refund', text: 'થોભો અને જાતે ખાતરી કરો — પૈસા કે રિફંડ મેળવવા ક્યારેય PIN નાખવો પડતો નથી' },
          { id: 'enter-pin-refund', text: 'રિફંડ મેળવવા માટે PIN દાખલ કરો' },
          { id: 'send-pin-message', text: 'મેસેજ દ્વારા તમારો PIN મોકલી દો' },
          { id: 'unknown', text: 'મને ખબર નથી' },
        ],
        explanation: 'સાચા રિફંડ માટે ક્યારેય UPI PIN નાખવો પડતો નથી. PIN નાખવાથી હંમેશા તમારા ખાતામાંથી પૈસા જાય છે.',
      },
    },
  },
  {
    id: 'elderly-post-d2',
    form: 'post',
    objectiveId: 'D2',
    domain: 'digital-payments',
    lessonId: 'elderly-upi-04',
    difficulty: 'beginner',
    correctChoiceId: 'open-bank-app-balance',
    sources: [{ title: 'RBI Be(A)ware Booklet', url: 'https://rbi.org.in/commonman/Upload/english/Content/PDFs/English%20BEAWARE.pdf' }],
    reviewDate: '2026-12-10',
    humanReviewRequired: true,
    translations: {
      en: {
        question: 'Someone sends a payment screenshot saying they transferred ₹4,000 by mistake and asks you to send back ₹1,000 immediately. What should you do first?',
        choices: [
          { id: 'open-bank-app-balance', text: 'Open your own official bank or UPI app directly to check if money actually arrived' },
          { id: 'return-from-screenshot', text: 'Trust the screenshot and transfer ₹1,000 right away' },
          { id: 'click-balance-sms-link', text: 'Tap a link inside their text message to check your balance' },
          { id: 'unknown', text: 'I don’t know' },
        ],
        explanation: 'Payment screenshots and SMS messages can be faked easily. Always open your official bank or UPI app yourself to confirm.',
      },
      hi: {
        question: 'कोई व्यक्ति ₹4,000 भेजने का स्क्रीनशॉट दिखाकर कहता है कि गलती से ज़्यादा भेज दिए, तुरंत ₹1,000 वापस भेजें। पहले क्या करें?',
        choices: [
          { id: 'open-bank-app-balance', text: 'खुद अपना आधिकारिक बैंक या UPI ऐप खोलकर जांचें कि सच में पैसे आए हैं या नहीं' },
          { id: 'return-from-screenshot', text: 'स्क्रीनशॉट देखकर तुरंत ₹1,000 वापस भेज दें' },
          { id: 'click-balance-sms-link', text: 'उनके भेजे संदेश के लिंक से अपना बैलेंस देखें' },
          { id: 'unknown', text: 'मुझे नहीं पता' },
        ],
        explanation: 'भुगतान के स्क्रीनशॉट और SMS आसानी से नकली बनाए जा सकते हैं। हमेशा अपने आधिकारिक ऐप में बैलेंस जांचें।',
      },
      gu: {
        question: 'કોઈ વ્યક્તિ ₹4,000 મોકલ્યાનો સ્ક્રીનશોટ બતાવીને કહે છે કે ભૂલથી વધુ મોકલાઈ ગયા, તરત ₹1,000 પાછા મોકલો. પહેલાં શું કરશો?',
        choices: [
          { id: 'open-bank-app-balance', text: 'જાતે તમારી સત્તાવાર બેંક કે UPI એપ ખોલીને ખરેખર પૈસા આવ્યા છે કે નહીં તે તપાસો' },
          { id: 'return-from-screenshot', text: 'સ્ક્રીનશોટ પર ભરોસો કરીને તરત ₹1,000 મોકલી દો' },
          { id: 'click-balance-sms-link', text: 'તેમના મેસેજમાં આપેલી લિંકથી બેલેન્સ તપાસો' },
          { id: 'unknown', text: 'મને ખબર નથી' },
        ],
        explanation: 'પેમેન્ટના સ્ક્રીનશોટ અને SMS સહેલાઈથી નકલી બનાવી શકાય છે. હંમેશા તમારી સત્તાવાર બેંક એપમાં જ ખાતરી કરો.',
      },
    },
  },
  {
    id: 'elderly-post-e1',
    form: 'post',
    objectiveId: 'E1',
    domain: 'fraud-awareness',
    lessonId: 'elderly-otp-kyc-05',
    difficulty: 'beginner',
    correctChoiceId: 'reject-remote-hangup',
    sources: [{ title: 'Indian Cyber Crime Coordination Centre (I4C)', url: 'https://cybercrime.gov.in/' }],
    reviewDate: '2026-12-10',
    humanReviewRequired: true,
    translations: {
      en: {
        question: 'A video caller wearing a uniform claims you are under “digital arrest” and asks you to stay on the call without telling your family while transferring money. What is true?',
        choices: [
          { id: 'reject-remote-hangup', text: 'It is a scam—there is no “digital arrest”; hang up and tell your family right away' },
          { id: 'pay-verification-fee', text: 'You must transfer money so the caller clears your name' },
          { id: 'keep-secret-family', text: 'You should keep the call secret from your family' },
          { id: 'unknown', text: 'I don’t know' },
        ],
        explanation: 'Real police and courts never conduct arrests over video calls or ask for money online. Hanging up and calling family breaks the scam.',
      },
      hi: {
        question: 'वर्दी पहने एक वीडियो कॉलर कहता है कि आप "डिजिटल अरेस्ट" में हैं और परिवार को बताए बिना पैसे भेजें। सच क्या है?',
        choices: [
          { id: 'reject-remote-hangup', text: 'यह ठगी है — कोई "डिजिटल अरेस्ट" नहीं होता; तुरंत कॉल काटें और परिवार को बताएँ' },
          { id: 'pay-verification-fee', text: 'नाम साफ करने के लिए ऑनलाइन पैसे भेजने पड़ते हैं' },
          { id: 'keep-secret-family', text: 'परिवार को बताए बिना कॉल पर बने रहना चाहिए' },
          { id: 'unknown', text: 'मुझे नहीं पता' },
        ],
        explanation: 'असली पुलिस कभी वीडियो कॉल पर गिरफ्तारी नहीं करती और न ही ऑनलाइन पैसे मांगती है। तुरंत कॉल काटकर परिवार को बताएँ।',
      },
      gu: {
        question: 'યુનિફોર્મ પહેરેલો વિડિઓ કૉલર કહે છે કે તમે "ડિજિટલ અરેસ્ટ" માં છો અને પરિવારને કહ્યા વગર પૈસા ટ્રાન્સફર કરો. સાચી વાત શું છે?',
        choices: [
          { id: 'reject-remote-hangup', text: 'આ છેતરપિંડી છે — કોઈ "ડિજિટલ અરેસ્ટ" નથી; તરત કૉલ કાપો અને પરિવારને કહો' },
          { id: 'pay-verification-fee', text: 'નામ સાફ કરવા ઓનલાઇન પૈસા મોકલવા પડે છે' },
          { id: 'keep-secret-family', text: 'પરિવારથી છુપાવીને કૉલ ચાલુ રાખવો જોઈએ' },
          { id: 'unknown', text: 'મને ખબર નથી' },
        ],
        explanation: 'સાચી પોલીસ ક્યારેય વિડિઓ કૉલ પર ધરપકડ કરતી નથી કે ઓનલાઇન પૈસા માંગતી નથી. તરત કૉલ કાપી પરિવારની મદદ લો.',
      },
    },
  },
  {
    id: 'elderly-post-e2',
    form: 'post',
    objectiveId: 'E2',
    domain: 'fraud-awareness',
    lessonId: 'elderly-fraud-action-08',
    difficulty: 'beginner',
    correctChoiceId: 'freeze-dial-1930',
    sources: [{ title: 'National Cyber Crime Reporting Portal (India)', url: 'https://cybercrime.gov.in/' }],
    reviewDate: '2026-12-10',
    humanReviewRequired: true,
    translations: {
      en: {
        question: 'You accidentally installed an app suggested by a stranger and shared an OTP. Which first action helps protect your account fastest?',
        choices: [
          { id: 'freeze-dial-1930', text: 'Disconnect internet briefly, call your bank to freeze card/UPI, dial 1930, and report at cybercrime.gov.in' },
          { id: 'wait-one-week', text: 'Wait a week to see if anything happens' },
          { id: 'search-paid-hacker', text: 'Pay a stranger online who promises to hack your money back' },
          { id: 'unknown', text: 'I don’t know' },
        ],
        explanation: 'Disconnecting, freezing payment access through your bank, dialing 1930, and reporting at cybercrime.gov.in limits financial harm quickly.',
      },
      hi: {
        question: 'अगर गलती से किसी अनजान के कहने पर ऐप डालकर OTP बता दिया है, तो खाते की सुरक्षा के लिए सबसे तेज़ पहला कदम क्या है?',
        choices: [
          { id: 'freeze-dial-1930', text: 'थोड़ी देर इंटरनेट बंद करें, बैंक को कॉल कर कार्ड/UPI ब्लॉक करवाएँ, 1930 डायल करें और cybercrime.gov.in पर रिपोर्ट करें' },
          { id: 'wait-one-week', text: 'एक हफ्ते तक इंतज़ार करें कि क्या होता है' },
          { id: 'search-paid-hacker', text: 'पैसे वापस दिलाने का दावा करने वाले किसी अनजान को पैसे दें' },
          { id: 'unknown', text: 'मुझे नहीं पता' },
        ],
        explanation: 'तुरंत इंटरनेट बंद करने, बैंक से कार्ड/UPI ब्लॉक करवाने, 1930 पर कॉल करने और cybercrime.gov.in पर रिपोर्ट करने से नुकसान रोका जा सकता है।',
      },
      gu: {
        question: 'જો ભૂલથી અજાણ્યાના કહેવાથી એપ નાખીને OTP અપાઈ ગયો હોય, તો ખાતાને બચાવવા સૌથી ઝડપી પહેલું પગલું શું છે?',
        choices: [
          { id: 'freeze-dial-1930', text: 'થોડીવાર ઇન્ટરનેટ બંધ કરો, બેંકને કૉલ કરી કાર્ડ/UPI બંધ કરાવો, 1930 ડાયલ કરો અને cybercrime.gov.in પર ફરિયાદ કરો' },
          { id: 'wait-one-week', text: 'શું થાય છે તે જોવા એક અઠવાડિયું રાહ જુઓ' },
          { id: 'search-paid-hacker', text: 'પૈસા પાછા અપાવવાનું વચન આપતા અજાણ્યા વ્યક્તિને પૈસા આપો' },
          { id: 'unknown', text: 'મને ખબર નથી' },
        ],
        explanation: 'ઇન્ટરનેટ બંધ કરવાથી, બેંક દ્વારા કાર્ડ/UPI બ્લોક કરાવવાથી, 1930 ડાયલ કરવાથી અને cybercrime.gov.in પર ફરિયાદ કરવાથી નુકસાન અટકાવી શકાય છે.',
      },
    },
  },
];

export const CONFIDENCE_ITEMS = [
  {
    id: 'conf-smartphone',
    domain: 'smartphone-fundamentals',
    translations: {
      en: 'Using basic smartphone controls (text size, sound, settings)',
      hi: 'स्मार्टफोन के बुनियादी नियंत्रण उपयोग करना (अक्षर आकार, आवाज़, सेटिंग्स)',
      gu: 'સ્માર્ટફોનના મૂળભૂત વિકલ્પો વાપરવા (અક્ષરોનું કદ, અવાજ, સેટિંગ્સ)',
    },
  },
  {
    id: 'conf-communication',
    domain: 'digital-communication',
    translations: {
      en: 'Communicating with family using WhatsApp voice notes or video calls',
      hi: 'व्हाट्सएप वॉइस नोट या वीडियो कॉल से परिवार से बात करना',
      gu: 'વોટ્સએપ વોઇસ નોટ અથવા વિડિઓ કૉલથી પરિવાર સાથે વાત કરવી',
    },
  },
  {
    id: 'conf-internet',
    domain: 'internet-safety',
    translations: {
      en: 'Searching safely online and checking whether news or links are trustworthy',
      hi: 'इंटरनेट पर सुरक्षित रूप से खोजना और खबर या लिंक की सच्चाई जांचना',
      gu: 'ઇન્ટરનેટ પર સુરક્ષિત શોધવું અને સમાચાર કે લિંક વિશ્વાસુ છે કે નહીં તે ચકાસવું',
    },
  },
  {
    id: 'conf-payments',
    domain: 'digital-payments',
    translations: {
      en: 'Understanding how to use UPI and digital payments safely',
      hi: 'UPI और डिजिटल भुगतान का सुरक्षित उपयोग समझना',
      gu: 'UPI અને ડિજિટલ ચુકવણીનો સુરક્ષિત ઉપયોગ સમજવો',
    },
  },
  {
    id: 'conf-fraud',
    domain: 'fraud-awareness',
    translations: {
      en: 'Recognizing scam calls or fake messages and knowing how to respond',
      hi: 'फर्जी कॉल या नकली संदेश पहचानना और सही कदम उठाना',
      gu: 'નકલી કૉલ કે સંદેશ ઓળખવા અને યોગ્ય પગલું ભરવું',
    },
  },
];

export const CONFIDENCE_SCALE = [
  {
    value: 1,
    translations: {
      en: '1 — Not confident at all',
      hi: '1 — बिल्कुल आत्मविश्वास नहीं',
      gu: '1 — બિલકુલ આત્મવિશ્વાસ નથી',
    },
  },
  {
    value: 2,
    translations: {
      en: '2 — Slightly confident',
      hi: '2 — थोड़ा आत्मविश्वास',
      gu: '2 — થોડો આત્મવિશ્વાસ',
    },
  },
  {
    value: 3,
    translations: {
      en: '3 — Moderately confident',
      hi: '3 — मध्यम आत्मविश्वास',
      gu: '3 — મધ્યમ આત્મવિશ્વાસ',
    },
  },
  {
    value: 4,
    translations: {
      en: '4 — Confident',
      hi: '4 — आत्मविश्वास है',
      gu: '4 — આત્મવિશ્વાસ છે',
    },
  },
  {
    value: 5,
    translations: {
      en: '5 — Very confident',
      hi: '5 — पूरा आत्मविश्वास',
      gu: '5 — પૂરો આત્મવિશ્વાસ છે',
    },
  },
];

export const FEEDBACK_QUESTIONS = [
  {
    id: 'fb-easy-understand',
    translations: {
      en: 'Was the website easy to understand?',
      hi: 'क्या यह वेबसाइट समझने में आसान थी?',
      gu: 'શું આ વેબસાઇટ સમજવામાં સરળ હતી?',
    },
  },
  {
    id: 'fb-lessons-useful',
    translations: {
      en: 'Were the guides and practice activities useful?',
      hi: 'क्या गाइड और अभ्यास गतिविधियाँ उपयोगी थीं?',
      gu: 'શું માર્ગદર્શિકા અને પ્રેક્ટિસ પ્રવૃત્તિઓ ઉપયોગી હતી?',
    },
  },
  {
    id: 'fb-language-comfortable',
    translations: {
      en: 'Was the selected language comfortable to read?',
      hi: 'क्या चुनी हुई भाषा पढ़ने में आरामदायक थी?',
      gu: 'શું પસંદ કરેલી ભાષા વાંચવામાં સરળ હતી?',
    },
  },
  {
    id: 'fb-practice-easy',
    translations: {
      en: 'Were the buttons and practice screens easy to use?',
      hi: 'क्या बटन और अभ्यास स्क्रीन उपयोग करने में आसान थे?',
      gu: 'શું બટનો અને પ્રેક્ટિસ સ્ક્રીન વાપરવા સરળ હતા?',
    },
  },
  {
    id: 'fb-feel-comfortable',
    translations: {
      en: 'Do you feel more comfortable using digital technology now?',
      hi: 'क्या अब आप डिजिटल तकनीक का उपयोग करने में अधिक सहज महसूस करते हैं?',
      gu: 'શું હવે તમને ડિજિટલ ટેકનોલોજી વાપરવામાં વધુ આરામ લાગે છે?',
    },
  },
];

export const FEEDBACK_OPTIONS = [
  {
    id: 'yes',
    translations: {
      en: 'Yes',
      hi: 'हाँ',
      gu: 'હા',
    },
  },
  {
    id: 'somewhat',
    translations: {
      en: 'Somewhat',
      hi: 'कुछ हद तक',
      gu: 'થોડુંઘણું',
    },
  },
  {
    id: 'no',
    translations: {
      en: 'No',
      hi: 'नहीं',
      gu: 'ના',
    },
  },
];
