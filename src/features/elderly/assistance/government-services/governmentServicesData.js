/**
 * Phase 8 Government Digital Services Learning Data (GS-01 to GS-10).
 * 100% fictional demo cards — no real Aadhaar/PAN/DigiLocker login or document uploads.
 */

export const GOVERNMENT_SERVICES = [
  {
    id: 'gs-digilocker-01',
    serviceKey: 'digilocker',
    sourceId: 'digilocker-official',
    officialDomain: 'https://www.digilocker.gov.in/',
    titles: {
      en: 'DigiLocker — Digital Document Wallet',
      hi: 'DigiLocker — डिजिटल दस्तावेज़ वॉलेट',
      gu: 'DigiLocker — ડિજિટલ દસ્તાવેજ વોલેટ',
    },
    descriptions: {
      en: 'Understand issued digital documents vs user-uploaded copies, and practise safe sharing.',
      hi: 'आधिकारिक जारी दस्तावेज़ बनाम अपलोड की गई प्रतियों का अंतर और सुरक्षित साझा करना सीखें।',
      gu: 'સત્તાવાર જારી થયેલા દસ્તાવેજો અને અપલોડ કરેલી નકલ વચ્ચેનો તફાવત અને સુરક્ષિત શેરિંગ શીખો.',
    },
    demoCard: {
      badge: 'DEMO DOCUMENT — FICTIONAL PRACTICE',
      title: {
        en: 'Fictional Learning Certificate',
        hi: 'काल्पनिक शिक्षण प्रमाणपत्र',
        gu: 'કાલ્પનિક શિક્ષણ પ્રમાણપત્ર',
      },
      issuer: {
        en: 'Issued by: Demo Education Service (Not an official ID)',
        hi: 'जारीकर्ता: डेमो शिक्षा सेवा (असली पहचान पत्र नहीं)',
        gu: 'જારીકર્તા: ડેમો શિક્ષણ સેવા (સાચું ઓળખપત્ર નથી)',
      },
    },
    question: {
      en: 'An unknown caller on WhatsApp asks you to send a screenshot of your Aadhaar or DigiLocker PIN. What is safe?',
      hi: 'व्हाट्सएप पर एक अनजान कॉलर आपसे आधार का स्क्रीनशॉट या DigiLocker PIN मांगता है। सुरक्षित क्या है?',
      gu: 'વોટ્સએપ પર એક અજાણ્યો કૉલર આધારનો સ્ક્રીનશોટ કે DigiLocker PIN માંગે છે. સુરક્ષિત શું છે?',
    },
    correctChoiceId: 'refuse-and-keep-private',
    choices: [
      {
        id: 'refuse-and-keep-private',
        labels: {
          en: 'Refuse — never share your PIN, OTP, or identity documents with unsolicited callers',
          hi: 'मना करें — अनजान कॉलर को कभी PIN, OTP या पहचान दस्तावेज़ न भेजें',
          gu: 'ના પાડો — અજાણ્યા કૉલરને ક્યારેય PIN, OTP કે ઓળખ દસ્તાવેજો ન મોકલો',
        },
      },
      {
        id: 'send-screenshot',
        labels: {
          en: 'Send the screenshot right away',
          hi: 'तुरंत स्क्रीनशॉट भेज दें',
          gu: 'તરત સ્ક્રીનશોટ મોકલી દો',
        },
      },
    ],
  },
  {
    id: 'gs-umang-01',
    serviceKey: 'umang',
    sourceId: 'umang-official',
    officialDomain: 'https://web.umang.gov.in/',
    titles: {
      en: 'UMANG — Unified Government Services',
      hi: 'UMANG — एकीकृत सरकारी सेवाएं',
      gu: 'UMANG — એકીકૃત સરકારી સેવાઓ',
    },
    descriptions: {
      en: 'Learn how UMANG brings central and state services together in one official app (availability varies by department/state).',
      hi: 'जानें कि UMANG कैसे एक ऐप में केंद्र और राज्य सेवाएं लाता है (उपलब्धता राज्य/विभाग के अनुसार बदलती है)।',
      gu: 'જાણો કે UMANG કેવી રીતે એક એપમાં કેન્દ્ર અને રાજ્યની સેવાઓ લાવે છે.',
    },
    demoCard: {
      badge: 'FICTIONAL SERVICE DEMO',
      title: {
        en: 'Demo Pension & Utility Info Lookup',
        hi: 'डेमो पेंशन और सेवा जानकारी खोज',
        gu: 'ડેમો પેન્શન અને સેવા માહિતી શોધ',
      },
      issuer: {
        en: 'Practice only — no real login or application submitted',
        hi: 'केवल अभ्यास — कोई असली लॉगिन या आवेदन नहीं',
        gu: 'ફક્ત પ્રેક્ટિસ — કોઈ સાચો લોગિન કે અરજી નહીં',
      },
    },
    question: {
      en: 'Before using a government service app, how do you verify it is genuine?',
      hi: 'सरकारी सेवा ऐप उपयोग करने से पहले आप कैसे जांचेंगे कि वह असली है?',
      gu: 'સરકારી સેવા એપ વાપરતા પહેલા તે સાચી છે કે કેમ તે કેવી રીતે તપાસશો?',
    },
    correctChoiceId: 'check-gov-in-official-store',
    choices: [
      {
        id: 'check-gov-in-official-store',
        labels: {
          en: 'Check the official .gov.in website or official app store publisher, and never pay "agent fees" to unknown callers',
          hi: 'आधिकारिक .gov.in वेबसाइट या ऐप स्टोर प्रकाशक जांचें, और अनजान कॉलर को शुल्क न दें',
          gu: 'સત્તાવાર .gov.in વેબસાઇટ કે એપ સ્ટોર પબ્લિશર તપાસો, અને અજાણ્યા કૉલરને ફી ન આપો',
        },
      },
      {
        id: 'click-sms-apk',
        labels: {
          en: 'Download an app link sent in an unknown SMS',
          hi: 'अनजान SMS में आए लिंक से ऐप डाउनलोड करें',
          gu: 'અજાણ્યા SMS માં આવેલી લિંકથી એપ ડાઉનલોડ કરો',
        },
      },
    ],
  },
  {
    id: 'gs-myscheme-01',
    serviceKey: 'myscheme',
    sourceId: 'myscheme-official',
    officialDomain: 'https://www.myscheme.gov.in/',
    titles: {
      en: 'myScheme — Scheme Discovery',
      hi: 'myScheme — सरकारी योजना खोज',
      gu: 'myScheme — સરકારી યોજના શોધ',
    },
    descriptions: {
      en: 'Understand that finding a scheme on myScheme helps you check official details — it is not automatic approval.',
      hi: 'समझें कि myScheme पर योजना खोजना जानकारी देता है — यह अपने आप स्वीकृति नहीं है।',
      gu: 'સમજો કે myScheme પર યોજના શોધવાથી માહિતી મળે છે — તે આપોઆપ મંજૂરી નથી.',
    },
    demoCard: {
      badge: 'FICTIONAL DEMO PROFILE',
      title: {
        en: 'Demo Learner Exploring Senior-Support Schemes',
        hi: 'वरिष्ठ सहायता योजनाएं देखता डेमो शिक्षार्थी',
        gu: 'વરિષ્ઠ સહાય યોજનાઓ જોતા ડેમો શીખનાર',
      },
      issuer: {
        en: 'No real age, income, or ID numbers collected here',
        hi: 'यहाँ कोई असली आयु, आय या पहचान संख्या नहीं ली जाती',
        gu: 'અહીં કોઈ સાચી ઉંમર, આવક કે ઓળખ નંબર લેવાતો નથી',
      },
    },
    question: {
      en: 'A forwarded message promises "₹10,000 instant government benefit — pay ₹200 registration fee now." What should you do?',
      hi: 'एक फॉरवर्ड संदेश कहता है: "₹10,000 तुरंत सरकारी लाभ — अभी ₹200 शुल्क भरें।" आप क्या करेंगे?',
      gu: 'એક ફોરવર્ડ મેસેજ કહે છે: "₹10,000 તાત્કાલિક સરકારી લાભ — અત્યારે ₹200 ફી ભરો." તમે શું કરશો?',
    },
    correctChoiceId: 'verify-official-myscheme',
    choices: [
      {
        id: 'verify-official-myscheme',
        labels: {
          en: 'Stop — do not pay advance fees; verify independently on official myscheme.gov.in or PIB Fact Check',
          hi: 'रुकें — कोई अग्रिम शुल्क न दें; आधिकारिक myscheme.gov.in या PIB Fact Check पर जांचें',
          gu: 'થોભો — કોઈ અગાઉથી ફી ન ભરો; સત્તાવાર myscheme.gov.in કે PIB Fact Check પર તપાસો',
        },
      },
      {
        id: 'pay-200-fee',
        labels: {
          en: 'Pay ₹200 quickly before the offer expires',
          hi: 'ऑफर खत्म होने से पहले ₹200 भेज दें',
          gu: 'ઓફર પૂરી થાય તે પહેલાં ₹200 મોકલી દો',
        },
      },
    ],
  },
];
