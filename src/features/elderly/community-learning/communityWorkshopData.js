/**
 * Community Workshop Registry & Volunteer Toolkit Templates for Phase 9.
 * VERIFIED_WORKSHOPS contains only genuinely verified public events.
 * Because no organizer-confirmed workshop schedule is verified yet, it is intentionally empty ([]).
 * Synthetic test fixtures must NEVER be placed in this production file.
 */

export const VERIFIED_WORKSHOPS = [];

export const WORKSHOP_TOPICS = [
  { id: 'smartphone', label: { en: 'Smartphone Basics', hi: 'स्मार्टफोन की बुनियादी बातें', gu: 'સ્માર્ટફોનની મૂળભૂત વાતો' } },
  { id: 'payments', label: { en: 'Safe Payments & Fraud', hi: 'सुरक्षित भुगतान और धोखाधड़ी', gu: 'સુરક્ષિત ચુકવણી અને છેતરપિંડી' } },
  { id: 'government', label: { en: 'Government Services & Safety', hi: 'सरकारी सेवाएं और सुरक्षा', gu: 'સરકારી સેવાઓ અને સુરક્ષા' } },
];

export const SESSION_TIMELINE_45M = [
  {
    stepId: 't1',
    minutes: '0–5 min',
    title: {
      en: 'Welcome & Accessibility Setup',
      hi: 'स्वागत और सुविधा सेटअप',
      gu: 'સ્વાગત અને સુવિધા સેટઅપ',
    },
    detail: {
      en: 'Ask the learner’s preferred language (English, Hindi, or Gujarati) and turn on Larger Text if helpful.',
      hi: 'सीखने वाले की पसंदीदा भाषा पूछें और ज़रूरत हो तो बड़ा टेक्स्ट चालू करें।',
      gu: 'શીખનારની પસંદગીની ભાષા પૂછો અને જરૂર હોય તો મોટા અક્ષરો ચાલુ કરો.',
    },
  },
  {
    stepId: 't2',
    minutes: '5–10 min',
    title: {
      en: 'Everyday Digital Concerns',
      hi: 'रोज़मर्रा की डिजिटल चिंताएं',
      gu: 'રોજિંદી ડિજિટલ ચિંતાઓ',
    },
    detail: {
      en: 'Discuss common questions gently without asking for private bank, OTP, or incident details.',
      hi: 'बिना निजी बैंक, OTP या व्यक्तिगत घटना पूछे आम सवालों पर शांति से बात करें।',
      gu: 'અંગત બેંક, OTP કે ઘટનાની વિગતો પૂછ્યા વિના સામાન્ય પ્રશ્નો પર શાંતિથી વાત કરો.',
    },
  },
  {
    stepId: 't3',
    minutes: '10–20 min',
    title: {
      en: 'Watch One Short Video Lesson',
      hi: 'एक छोटा वीडियो पाठ देखें',
      gu: 'એક ટૂંકો વિડિયો પાઠ જુઓ',
    },
    detail: {
      en: 'Watch together or read the descriptive transcript, pausing to discuss key safety reminders.',
      hi: 'साथ मिलकर देखें या लिखित विवरण पढ़ें और मुख्य सुरक्षा नियमों पर रुककर चर्चा करें।',
      gu: 'સાથે જુઓ અથવા લેખિત વર્ણન વાંચો અને મુખ્ય સુરક્ષા નિયમો પર ચર્ચા કરો.',
    },
  },
  {
    stepId: 't4',
    minutes: '20–35 min',
    title: {
      en: 'Guided Fictional Practice',
      hi: 'काल्पनिक सिम्युलेटर में अभ्यास',
      gu: 'કાલ્પનિક સિમ્યુલેટરમાં અભ્યાસ',
    },
    detail: {
      en: 'Let the learner tap and try the Digital Shaathi practice screen independently with gentle hints.',
      hi: 'सीखने वाले को स्वयं अभ्यास स्क्रीन पर प्रयास करने दें और आवश्यकता पर हल्का संकेत दें।',
      gu: 'શીખનારને જાતે પ્રેક્ટિસ સ્ક્રીન પર પ્રયાસ કરવા દો અને જરૂર પડ્યે હળવો સંકેત આપો.',
    },
  },
  {
    stepId: 't5',
    minutes: '35–40 min',
    title: {
      en: 'Official Help & Verification Recap',
      hi: 'आधिकारिक मदद और जांच का सार',
      gu: 'સત્તાવાર મદદ અને ચકાસણીનો સારાંશ',
    },
    detail: {
      en: 'Review 112 (emergency), 1930 (financial cyber fraud), cybercrime.gov.in, and trusted family verification.',
      hi: '112 (आपातकाल), 1930 (वित्तीय साइबर धोखाधड़ी), cybercrime.gov.in और परिवार सत्यापन दोहराएं।',
      gu: '112 (કટોકટી), 1930 (નાણાકીય સાયબર છેતરપિંડી), cybercrime.gov.in અને પરિવાર ચકાસણી યાદ કરાવો.',
    },
  },
  {
    stepId: 't6',
    minutes: '40–45 min',
    title: {
      en: 'Optional Reflection & Printout',
      hi: 'वैकल्पिक पुनरावलोकन और प्रिंट गाइड',
      gu: 'વૈકલ્પિક પુનરાવર્તન અને પ્રિન્ટ માર્ગદર્શિકા',
    },
    detail: {
      en: 'Share a printable checklist for home reference. Never rush or impose strict timers.',
      hi: 'घर पर संदर्भ के लिए एक प्रिंट करने योग्य सूची दें। कभी जल्दबाज़ी न करें।',
      gu: 'ઘરે સંદર્ભ માટે પ્રિન્ટ કરી શકાય તેવી સૂચિ આપો. ક્યારેય ઉતાવળ ન કરો.',
    },
  },
];

export const VOLUNTEER_WORKSHOP_PLANS = [
  {
    planId: 'w1-smartphone-confidence',
    topicId: 'smartphone',
    linkedActivityId: 'smartphone',
    title: {
      en: 'Workshop Template W1: Smartphone Confidence',
      hi: 'कार्यशाला टेम्पलेट W1: स्मार्टफोन आत्मविश्वास',
      gu: 'વર્કશોપ ટેમ્પલેટ W1: સ્માર્ટફોન આત્મવિશ્વાસ',
    },
    goal: {
      en: 'Build comfort with text size, volume, Wi-Fi, and family WhatsApp video calls.',
      hi: 'अक्षरों का आकार, आवाज़, Wi-Fi और परिवार के साथ WhatsApp वीडियो कॉल का अभ्यास।',
      gu: 'અક્ષરોનું કદ, અવાજ, Wi-Fi અને પરિવાર સાથે WhatsApp વિડિયો કૉલનો અભ્યાસ.',
    },
    steps: {
      en: [
        'Start in the Practice Phone activity to adjust text size and brightness.',
        'Watch or read Lesson 2: WhatsApp and Video Calls Safely.',
        'Practise recognizing saved family contacts versus unknown numbers.',
      ],
      hi: [
        'अभ्यास फ़ोन में अक्षर बड़े करने और रोशनी बदलने से शुरुआत करें।',
        'पाठ 2 (WhatsApp और वीडियो कॉल) देखें या पढ़ें।',
        'सेव किए गए परिवार के संपर्क और अनजान नंबर में अंतर करना सीखें।',
      ],
      gu: [
        'પ્રેક્ટિસ ફોનમાં અક્ષરો મોટા કરવા અને બ્રાઇટનેસ બદલવાથી શરૂઆત કરો.',
        'પાઠ 2 (WhatsApp અને વિડિયો કૉલ) જુઓ અથવા વાંચો.',
        'સેવ કરેલા પરિવારના સંપર્કો અને અજાણ્યા નંબર વચ્ચેનો તફાવત સમજો.',
      ],
    },
  },
  {
    planId: 'w2-safe-payments-fraud',
    topicId: 'payments',
    linkedActivityId: 'payment',
    title: {
      en: 'Workshop Template W2: Safe Payments & Fraud Awareness',
      hi: 'कार्यशाला टेम्पलेट W2: सुरक्षित भुगतान और धोखाधड़ी जागरूकता',
      gu: 'વર્કશોપ ટેમ્પલેટ W2: સુરક્ષિત ચુકવણી અને છેતરપિંડી જાગૃતિ',
    },
    goal: {
      en: 'Practise verifying recipient names and amounts, keeping UPI PIN private, and spotting scam calls.',
      hi: 'नाम और राशि की जांच, UPI PIN की सुरक्षा और संदिग्ध कॉल पहचानने का अभ्यास।',
      gu: 'નામ અને રકમની તપાસ, UPI PIN ની સુરક્ષા અને શંકાસ્પદ કૉલ ઓળખવાનો અભ્યાસ.',
    },
    steps: {
      en: [
        'Watch Lesson 1: Pay Safely Using UPI (Demo Grocery Store ₹250 example).',
        'Try the Safe UPI Payment Simulator together using Practice Mode only.',
        'Review Scam Calls & Fake or Real? and Help Now (112 / 1930) steps.',
      ],
      hi: [
        'पाठ 1 (UPI से सुरक्षित भुगतान — डेमो किराना स्टोर 250 रुपये) देखें।',
        'केवल अभ्यास मोड में सुरक्षित UPI भुगतान सिम्युलेटर आज़माएं।',
        'स्कैम कॉल, असली या नकली? और अभी मदद (112 / 1930) की जानकारी दोहराएं।',
      ],
      gu: [
        'પાઠ 1 (UPI વડે સુરક્ષિત ચુકવણી — ડેમો કરિયાણા સ્ટોર 250 રૂપિયા) જુઓ.',
        'ફક્ત પ્રેક્ટિસ મોડમાં સુરક્ષિત UPI ચુકવણી સિમ્યુલેટર અજમાવો.',
        'સ્કેમ કૉલ, સાચું કે ખોટું? અને અત્યારે મદદ (112 / 1930) ના પગલાં સમજો.',
      ],
    },
  },
  {
    planId: 'w3-government-personal-safety',
    topicId: 'government',
    linkedActivityId: 'government-services',
    title: {
      en: 'Workshop Template W3: Government Services & Personal Safety',
      hi: 'कार्यशाला टेम्पलेट W3: सरकारी सेवाएं और व्यक्तिगत सुरक्षा',
      gu: 'વર્કશોપ ટેમ્પલેટ W3: સરકારી સેવાઓ અને વ્યક્તિગત સુરક્ષા',
    },
    goal: {
      en: 'Understand DigiLocker, UMANG, myScheme, screen locks, app permissions, and trusted family assistance.',
      hi: 'DigiLocker, UMANG, myScheme, स्क्रीन लॉक, ऐप अनुमतियां और पारिवारिक सहायता समझें।',
      gu: 'DigiLocker, UMANG, myScheme, સ્ક્રીન લોક, એપ પરવાનગી અને કૌટુંબિક મદદ સમજો.',
    },
    steps: {
      en: [
        'Watch Lesson 3: Government Digital Services Safely (.gov.in verification).',
        'Explore Learn Government Services using fictional document cards only.',
        'Review Personal Safety Check-up and Family Safety & Learn Together.',
      ],
      hi: [
        'पाठ 3 (सरकारी डिजिटल सेवाएं — .gov.in जांच) देखें।',
        'केवल काल्पनिक कार्ड के साथ सरकारी डिजिटल सेवाएं सीखें खोलें।',
        'मेरी सुरक्षा जांच और परिवार सुरक्षा व साथ सीखें गतिविधि देखें।',
      ],
      gu: [
        'પાઠ 3 (સરકારી ડિજિટલ સેવાઓ — .gov.in તપાસ) જુઓ.',
        'ફક્ત કાલ્પનિક કાર્ડ સાથે સરકારી ડિજિટલ સેવાઓ શીખો ખોલો.',
        'મારી સુરક્ષા તપાસ અને પરિવાર સુરક્ષા વગેરે પ્રવૃત્તિઓ જુઓ.',
      ],
    },
  },
];

export const VOLUNTEER_PRINCIPLES = {
  en: [
    'Ask the learner’s preferred language and enable Larger Text if desired.',
    'Allow generous time for independent attempts before offering hints.',
    'Explain actions respectfully; never take the phone away unnecessarily.',
    'NEVER ask for real passwords, UPI PINs, OTPs, or bank details.',
    'NEVER handle real financial transactions or collect government ID documents.',
    'NEVER record photos, audio, or video of learners without explicit consent.',
    'Use only Digital Shaathi fictional simulations during practice.',
    'Note: Viewing this toolkit does not certify a volunteer; use official helplines (112 / 1930) for real incidents.',
  ],
  hi: [
    'सीखने वाले की पसंदीदा भाषा पूछें और ज़रूरत हो तो बड़ा टेक्स्ट चालू करें।',
    'संकेत देने से पहले स्वयं प्रयास करने के लिए पर्याप्त समय दें।',
    'हर चरण सम्मानपूर्वक समझाएं; अनावश्यक रूप से फोन अपने हाथ में न लें।',
    'कभी भी असली पासवर्ड, UPI PIN, OTP या बैंक विवरण न पूछें।',
    'कभी भी असली पैसों का लेन-देन न करें और न ही पहचान पत्र की कॉपी लें।',
    'बिना स्पष्ट अनुमति के सीखने वालों की फोटो, आवाज़ या वीडियो रिकॉर्ड न करें।',
    'अभ्यास के लिए केवल डिजिटल साथी के काल्पनिक सिम्युलेटर का उपयोग करें।',
    'ध्यान दें: यह टूलकिट देखने से कोई प्रमाणित प्रशिक्षक नहीं बनता; वास्तविक घटना में 112 / 1930 का उपयोग करें।',
  ],
  gu: [
    'શીખનારની પસંદગીની ભાષા પૂછો અને જરૂર હોય તો મોટા અક્ષરો ચાલુ કરો.',
    'સંકેત આપતા પહેલાં જાતે પ્રયાસ કરવા માટે પૂરતો સમય આપો.',
    'દરેક પગલું આદરપૂર્વક સમજાવો; બિનજરૂરી રીતે ફોન હાથમાંથી ન લો.',
    'ક્યારેય અસલી પાસવર્ડ, UPI PIN, OTP કે બેંક વિગતો પૂછશો નહીં.',
    'ક્યારેય અસલી નાણાકીય વ્યવહાર કરશો નહીં કે ઓળખના દસ્તાવેજો લેશો નહીં.',
    'સ્પષ્ટ સંમતિ વિના શીખનારાઓનો ફોટો, અવાજ કે વિડિયો રેકોર્ડ કરશો નહીં.',
    'અભ્યાસ માટે ફક્ત ડિજિટલ સાથીના કાલ્પનિક સિમ્યુલેટરનો જ ઉપયોગ કરો.',
    'નોંધ: આ ટૂલકિટ વાંચવાથી કોઈ પ્રમાણિત સ્વયંસેવક બનતું નથી; સાચી ઘટનામાં 112 / 1930 વાપરો.',
  ],
};

export const PRINTABLE_GUIDES = [
  {
    id: 'pg-upi',
    title: {
      en: 'Safe UPI Payment Checklist',
      hi: 'सुरक्षित UPI भुगतान चेकलिस्ट',
      gu: 'સુરક્ષિત UPI ચુકવણી ચેકલિસ્ટ',
    },
    items: {
      en: [
        'Check the recipient’s exact name before tapping Pay.',
        'Check the exact rupee amount.',
        'Remember: Receiving money or a refund NEVER needs your UPI PIN.',
        'Never share your UPI PIN or OTP with anyone.',
      ],
      hi: [
        'Pay दबाने से पहले प्राप्तकर्ता का सही नाम जांचें।',
        'सही राशि (रुपये) की पुष्टि करें।',
        'याद रखें: पैसे या रिफंड पाने के लिए कभी UPI PIN नहीं लगता।',
        'अपना UPI PIN या OTP किसी को न बताएं।',
      ],
      gu: [
        'Pay દબાવતા પહેલાં પ્રાપ્તકર્તાનું સાચું નામ તપાસો.',
        'ચોક્કસ રકમ તપાસો.',
        'યાદ રાખો: પૈસા કે રિફંડ મેળવવા માટે ક્યારેય UPI PIN ની જરૂર નથી.',
        'તમારો UPI PIN કે OTP કોઈને પણ કહેશો નહીં.',
      ],
    },
  },
  {
    id: 'pg-scam-whatsapp',
    title: {
      en: 'WhatsApp, Scam Calls & Ask Before You Forward',
      hi: 'WhatsApp, स्कैम कॉल और फॉरवर्ड से पहले जांच',
      gu: 'WhatsApp, સ્કેમ કૉલ અને ફોરવર્ડ કરતા પહેલાં તપાસ',
    },
    items: {
      en: [
        'Pause if a caller creates urgency, fear, or “Digital Arrest” threats — hang up safely.',
        'Verify unexpected family money requests by calling their saved number directly.',
        'Check source and date before forwarding any news or health claim.',
        'Use Block & Report for suspicious unknown numbers.',
      ],
      hi: [
        'यदि कोई कॉलर डर, जल्दबाज़ी या "डिजिटल अरेस्ट" की धमकी दे — तुरंत कॉल काटें।',
        'परिवार के नाम पर पैसे की मांग की पुष्टि सीधे उनके सेव किए नंबर पर कॉल करके करें।',
        'कोई भी खबर या दावा फॉरवर्ड करने से पहले स्रोत और तारीख जांचें।',
        'संदिग्ध अनजान नंबरों को ब्लॉक और रिपोर्ट करें।',
      ],
      gu: [
        'જો કોઈ કૉલર ડર, ઉતાવળ કે "ડિજિટલ અરેસ્ટ" ની ધમકી આપે — તરત જ કૉલ કાપી નાખો.',
        'પરિવારના નામે પૈસાની માંગની ખાતરી તેમના સેવ કરેલા નંબર પર સીધો કૉલ કરીને કરો.',
        'કોઈ પણ સમાચાર ફોરવર્ડ કરતા પહેલાં સ્ત્રોત અને તારીખ તપાસો.',
        'શંકાસ્પદ અજાણ્યા નંબરોને બ્લોક અને રિપોર્ટ કરો.',
      ],
    },
  },
  {
    id: 'pg-gov-emergency',
    title: {
      en: 'Official Portals & Emergency Reference',
      hi: 'आधिकारिक पोर्टल और आपातकालीन संदर्भ',
      gu: 'સત્તાવાર પોર્ટલ અને કટોકટી સંદર્ભ',
    },
    items: {
      en: [
        'Genuine government portals use https:// and .gov.in (digilocker.gov.in, web.umang.gov.in, myscheme.gov.in).',
        'Physical danger: Call 112.',
        'Financial cyber fraud: Contact your bank, call 1930, and report at cybercrime.gov.in.',
        'Lost phone: Block SIM with your telecom provider and block handset via ceir.sancharsaathi.gov.in.',
      ],
      hi: [
        'असली सरकारी पोर्टल https:// और .gov.in पर होते हैं (digilocker.gov.in, web.umang.gov.in, myscheme.gov.in)।',
        'शारीरिक खतरा होने पर 112 पर कॉल करें।',
        'वित्तीय साइबर धोखाधड़ी में बैंक से संपर्क करें, 1930 पर कॉल करें और cybercrime.gov.in पर रिपोर्ट करें।',
        'फोन खोने पर सिम ब्लॉक कराएं और ceir.sancharsaathi.gov.in पर हैंडसेट ब्लॉक करें।',
      ],
      gu: [
        'અસલી સરકારી પોર્ટલ https:// અને .gov.in પર હોય છે (digilocker.gov.in, web.umang.gov.in, myscheme.gov.in).',
        'શારીરિક જોખમ હોય ત્યારે 112 પર કૉલ કરો.',
        'નાણાકીય સાયબર છેતરપિંડીમાં બેંકનો સંપર્ક કરો, 1930 પર કૉલ કરો અને cybercrime.gov.in પર રિપોર્ટ કરો.',
        'ફોન ખોવાઈ જાય તો સિમ બ્લોક કરાવો અને ceir.sancharsaathi.gov.in પર હેન્ડસેટ બ્લોક કરો.',
      ],
    },
  },
];
