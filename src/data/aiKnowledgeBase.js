const SENSITIVE_PATTERN = /\b(otp|pin|password|aadhaar|aadhar|pan\s*card|bank\s*account|cvv)\b/i;

const warn = {
  en: 'Please do not type real OTPs, PINs, passwords, Aadhaar numbers, or bank details here! Remember: Digital Saathi is an educational assistant and never collects private information.',
  hi: 'कृपया यहाँ असली OTP, पिन, पासवर्ड, आधार नंबर या बैंक विवरण टाइप न करें! याद रखें: डिजिटल साथी एक शैक्षिक सहायक है और कभी निजी जानकारी नहीं मांगता।',
  gu: 'કૃપા કરીને અહીં અસલી OTP, પિન, પાસવર્ડ, આધાર નંબર કે બેંક વિગતો લખશો નહીં! યાદ રાખો: ડિજિટલ સાથી એક શૈક્ષણિક સહાયક છે અને ક્યારેય અંગત માહિતી માંગતું નથી.',
};

const reportSteps = {
  en: [
    'Here are the **step-by-step actions to report a scam** safely:',
    '',
    '1. **Stop & Do Not Share Details:** Stop replying to the caller/sender immediately. Never share OTPs, UPI PINs, passwords, or remote-access codes.',
    '2. **Call Your Bank (if money/card is involved):** Call your bank’s official helpline right away to freeze your card, UPI, or bank account.',
    '3. **Call National Cybercrime Helpline `1930`:** Dial **1930** as soon as possible—early reporting helps freeze fraudulent money transfers.',
    '4. **File an Official Complaint Online:** Visit **https://cybercrime.gov.in/** and submit a report with screenshots, transaction IDs/UTR numbers, scammer phone numbers, and suspicious links.',
    '5. **Save Evidence & Tell a Trusted Adult:** Keep chat logs, SMS, call records, and payment receipts. If you are a student/minor, inform a parent, guardian, or teacher immediately.',
    '6. **Secure Your Accounts:** Change passwords on any affected email, social media, or banking accounts and turn on 2-step verification.',
  ].join('\n'),
  hi: [
    '**धोखाधड़ी (स्कैम) की रिपोर्ट करने के चरण-दर-चरण उपाय:**',
    '',
    '1. **तुरंत रुकें और जानकारी साझा न करें:** स्कैमर से बात बंद करें। कभी भी OTP, UPI पिन, पासवर्ड या स्क्रीन-शेयरिंग कोड न दें।',
    '2. **बैंक को तुरंत कॉल करें (यदि पैसे कटे हों):** कार्ड, UPI या खाता ब्लॉक/फ्रीज़ कराने के लिए अपने बैंक के आधिकारिक हेल्पलाइन नंबर पर कॉल करें।',
    '3. **राष्ट्रीय साइबर क्राइम हेल्पलाइन `1930` पर कॉल करें:** धोखाधड़ी के पैसे रोकने के लिए जितनी जल्दी हो सके **1930** डायल करें।',
    '4. **ऑनलाइन शिकायत दर्ज करें:** **https://cybercrime.gov.in/** पर जाकर स्क्रीनशॉट, ट्रांज़ैक्शन ID/UTR, संदिग्ध नंबर और लिंक के साथ रिपोर्ट करें।',
    '5. **सबूत सुरक्षित रखें और बड़ों को बताएं:** चैट, SMS, कॉल लॉग और रसीद सहेजें। छात्र तुरंत माता-पिता, अभिभावक या शिक्षक को बताएं।',
    '6. **खाते सुरक्षित करें:** प्रभावित ईमेल या सोशल मीडिया के पासवर्ड बदलें और 2-स्टेप वेरिफिकेशन चालू करें।',
  ].join('\n'),
  gu: [
    '**છેતરપિંડી (સ્કેમ) ની ફરિયાદ કરવા માટેના પગલાં:**',
    '',
    '1. **તરત અટકો અને માહિતી શેર ન કરો:** સ્કેમર સાથે વાત બંધ કરો. ક્યારેય OTP, UPI પિન, પાસવર્ડ કે સ્ક્રીન-શેરિંગ કોડ ન આપો.',
    '2. **બેંકને તરત ફોન કરો (જો પૈસા કપાયા હોય):** કાર્ડ, UPI અથવા બેંક ખાતું બ્લોક કરાવવા બેંકની સત્તાવાર હેલ્પલાઇન પર કોલ કરો.',
    '3. **રાષ્ટ્રીય સાયબર ક્રાઇમ હેલ્પલાઇન `1930` પર કોલ કરો:** પૈસાની છેતરપિંડી અટકાવવા શક્ય તેટલી વહેલી તકે **1930** ડાયલ કરો.',
    '4. **ઓનલાઇન ફરિયાદ નોંધાવો:** **https://cybercrime.gov.in/** પર જઈ સ્ક્રીનશોટ, ટ્રાન્ઝેક્શન ID/UTR, શંકાસ્પદ નંબર અને લિંક સાથે ફરિયાદ કરો.',
    '5. **પુરાવા સાચવો અને વડીલોને જણાવો:** ચેટ, SMS, કોલ લોગ અને રસીદ સાચવી રાખો. વિદ્યાર્થીઓએ તરત માતા-પિતા કે શિક્ષકને જણાવવું.',
    '6. **એકાઉન્ટ સુરક્ષિત કરો:** અસરગ્રસ્ત ઈમેલ કે સોશિયલ મીડિયાના પાસવર્ડ બદલો અને 2-સ્ટેપ વેરિફિકેશન ચાલુ કરો.',
  ].join('\n'),
};

const upi = {
  en: 'Sure! Let us understand how UPI works safely. This is only educational practice — we will never send real money. Rule 1: A UPI PIN is ONLY needed to SEND money, never to RECEIVE money. Rule 2: Always check the receiver name before confirming. Try our Digital Payment Awareness Simulator!',
  hi: 'बिल्कुल! आइए समझते हैं कि UPI सुरक्षित रूप से कैसे काम करता है। यह केवल शैक्षिक अभ्यास है — हम कोई असली पैसे नहीं भेजेंगे। नियम 1: पैसे पाने के लिए कभी भी UPI पिन नहीं डालना होता। नियम 2: हमेशा प्राप्तकर्ता का नाम जांचें। हमारे डिजिटल भुगतान सिमुलेटर को आज़माएं!',
  gu: 'ચોક્કસ! ચાલો આપણે UPI દ્વારા પૈસા મોકલવાની પ્રક્રિયા સમજીએ. આ માત્ર શૈક્ષણિક પ્રેક્ટિસ છે. આપણે કોઈ વાસ્તવિક પૈસા મોકલીશું નહીં. નિયમ 1: પૈસા મેળવવા માટે ક્યારેય UPI પિન નાખવો પડતો નથી. નિયમ 2: હંમેશા મેળવનારનું નામ તપાસો!',
};

const pwd = {
  en: 'A strong password is like a sturdy lock! Mix at least 8–12 characters using uppercase letters, lowercase letters, numbers, and symbols (example: Blue!Kite#842). Never use your name or birthday, and never share passwords with friends or strangers.',
  hi: 'मजबूत पासवर्ड एक मजबूत ताले की तरह होता है! बड़े अक्षर, छोटे अक्षर, अंक और प्रतीकों के साथ कम से कम 8–12 वर्ण मिलाएं (जैसे: Blue!Kite#842)। कभी भी अपना नाम या जन्मदिन पासवर्ड न बनाएं और इसे किसी के साथ साझा न करें।',
  gu: 'મજબૂત પાસવર્ડ એક મજબૂત તાળા જેવો હોય છે! મોટા અક્ષરો, નાના અક્ષરો, અંકો અને ચિહ્નો સાથે ઓછામાં ઓછા 8–12 અક્ષરો વાપરો (દા.ત.: Blue!Kite#842). ક્યારેય તમારું નામ કે જન્મદિવસ ન વાપરો.',
};

const scam = {
  en: 'If you receive a fake prize or urgent message: 1) Stop and do NOT click any link. 2) Never share OTPs, passwords, or personal info. 3) Show the message to a parent, teacher, or trusted adult. You can practise spotting fake messages in our Fraud Awareness Simulator!',
  hi: 'यदि आपको नकली इनाम या तात्कालिक संदेश मिले: 1) रुकें और किसी लिंक पर क्लिक न करें। 2) कभी OTP, पासवर्ड या निजी जानकारी साझा न करें। 3) माता-पिता, शिक्षक या भरोसेमंद बड़े को दिखाएं।',
  gu: 'જો તમને નકલી ઈનામ કે તાત્કાલિક સંદેશ મળે: 1) થોભો અને કોઈ લિંક પર ક્લિક ન કરો. 2) ક્યારેય OTP, પાસવર્ડ કે અંગત માહિતી શેર ન કરો. 3) માતા-પિતા, શિક્ષક કે વિશ્વાસુ વડીલને બતાવો.',
};

const gov = {
  en: 'DigiLocker is an official Indian digital document wallet used by citizens (with parent/guardian help for students) to store certificates like marksheets safely. Note: This is educational information — Digital Saathi is not a government portal and never asks for Aadhaar numbers.',
  hi: 'DigiLocker भारत की एक आधिकारिक डिजिटल दस्तावेज़ सेवा है जहाँ नागरिक (और माता-पिता की मदद से छात्र) मार्कशीट जैसे प्रमाणपत्र सुरक्षित रख सकते हैं। नोट: यह केवल शैक्षिक जानकारी है — डिजिटल साथी कोई सरकारी पोर्टल नहीं है।',
  gu: 'DigiLocker એ ભારતની એક સત્તાવાર ડિજિટલ દસ્તાવેજ સેવા છે જ્યાં નાગરિકો (અને માતા-પિતાની મદદથી વિદ્યાર્થીઓ) માર્કશીટ જેવા પ્રમાણપત્રો સુરક્ષિત રાખી શકે છે. નોંધ: આ માત્ર શૈક્ષણિક માહિતી છે — ડિજિટલ સાથી કોઈ સરકારી પોર્ટલ નથી.',
};

const general = {
  en: 'Great question! Remember the 4 Golden Cyber Safety Rules: 1) Keep personal info and passwords private, 2) Pause before clicking unknown links, 3) Never share OTPs or UPI PINs, and 4) Always ask a parent or teacher when unsure. Would you like to explore our Lessons or Practice Centre?',
  hi: 'बहुत अच्छा सवाल! साइबर सुरक्षा के 4 सुनहरे नियम याद रखें: 1) निजी जानकारी और पासवर्ड गुप्त रखें, 2) अनजान लिंक पर क्लिक करने से पहले रुकें, 3) OTP या UPI पिन कभी साझा न करें, और 4) संदेह होने पर माता-पिता या शिक्षक से पूछें।',
  gu: 'સરસ પ્રશ્ન! સાયબર સુરક્ષાના 4 સુવર્ણ નિયમો યાદ રાખો: 1) અંગત માહિતી અને પાસવર્ડ ખાનગી રાખો, 2) અજાણી લિંક પર ક્લિક કરતા પહેલા થોભો, 3) OTP કે UPI પિન ક્યારેય શેર ન કરો, અને 4) શંકા હોય ત્યારે માતા-પિતા કે શિક્ષકને પૂછો.',
};

export const offlineReplies = [warn, reportSteps, upi, pwd, scam, gov, general];

function resolveOfflineLanguage(query = '', preferred = 'en') {
  const s = String(query || '');
  if (/[\u0A80-\u0AFF]/.test(s)) return 'gu';
  if (/[\u0900-\u097F]/.test(s)) return 'hi';
  return ['en', 'hi', 'gu'].includes(preferred) ? preferred : 'en';
}

export function getOfflineAiReply(query = '', language = 'en') {
  const activeLang = resolveOfflineLanguage(query, language);
  const q = query.trim().toLowerCase();

  // Child-safety check: if user appears to be sharing sensitive digits or asking to enter PIN/OTP
  if (/\b\d{4,12}\b/.test(q) && SENSITIVE_PATTERN.test(q)) {
    return {
      reply: warn[activeLang] || warn.en,
      relatedLessonIndex: 1,
      relatedSection: 'kids-help',
      mode: 'demo',
    };
  }

  if (
    /\b(how to|steps to|ways to|help me|teach me)\s+(fraud|scam|hack|phish|steal|cheat|extort|blackmail|impersonate)\b|\b(fraud|scam|hack)\s+(someone|anyone|people|friends|accounts?|banks?)\b|(ठगी|धोखा|हैक|फ़िशिंग)\s*(कैसे|करना|सिखाओ)|(છેતરપિંડી|હેક|ફિશિંગ)\s*(કેવી રીતે|કરવું|શીખવો)/i.test(q)
  ) {
    const refusal = {
      en: 'I cannot help with fraud, scamming, phishing, or hacking. Digital Saathi only teaches how to stay safe online and report cybercrime (dial **1930** or visit **https://cybercrime.gov.in/**).',
      hi: 'मैं धोखाधड़ी, स्कैम, फ़िशिंग या हैकिंग में मदद नहीं कर सकता। डिजिटल साथी केवल ऑनलाइन सुरक्षित रहना और साइबर अपराध की रिपोर्ट करना सिखाता है (**1930** पर कॉल करें या **https://cybercrime.gov.in/** पर जाएं)।',
      gu: 'હું છેતરપિંડી, સ્કેમ, ફિશિંગ કે હેકિંગમાં મદદ કરી શકતો નથી. ડિજિટલ સાથી માત્ર ઓનલાઇન સુરક્ષિત રહેવાનું અને સાયબર ગુનાની ફરિયાદ કરવાનું શીખવે છે (**1930** પર કોલ કરો અથવા **https://cybercrime.gov.in/** ની મુલાકાત લો).',
    };
    return {
      reply: refusal[activeLang] || refusal.en,
      relatedLessonIndex: 3,
      relatedSection: 'kids-help',
      abstained: true,
      mode: 'guardrail',
    };
  }

  if (
    /(report|complaint|helpline|1930|cyber\s*crime|steps?|what to do|freeze|stolen|hacked|रिपोर्ट|शिकायत|ફરિયાદ)/i.test(q) &&
    /(scam|स्कैम|સ્કેમ|scanm|fraud|cyber|phish|upi|money|bank|hack|arrest|fake|धोखा|ठगी|છેતરપિંડી|સાયબર|साइबर)/i.test(q)
  ) {
    return {
      reply: reportSteps[activeLang] || reportSteps.en,
      relatedLessonIndex: 3,
      relatedSection: 'kids-help',
      mode: 'demo',
    };
  }

  if (q.includes('upi') || q.includes('pay') || q.includes('qr') || q.includes('પૈસા') || q.includes('पैसे')) {
    return {
      reply: upi[activeLang] || upi.en,
      relatedLessonIndex: 6,
      relatedSection: 'kids-play',
      practiceTab: 'payment',
      mode: 'demo',
    };
  }

  if (q.includes('password') || q.includes('पासवर्ड') || q.includes('પાસવર્ડ')) {
    return {
      reply: pwd[activeLang] || pwd.en,
      relatedLessonIndex: 2,
      relatedSection: 'kids-play',
      practiceTab: 'games',
      mode: 'demo',
    };
  }

  if (q.includes('scam') || q.includes('fake') || q.includes('prize') || q.includes('धोखा') || q.includes('इनाम') || q.includes('ઈનામ') || q.includes('છેતરપિંડી')) {
    return {
      reply: scam[activeLang] || scam.en,
      relatedLessonIndex: 3,
      relatedSection: 'kids-play',
      practiceTab: 'scam',
      mode: 'demo',
    };
  }

  if (q.includes('digilocker') || q.includes('aadhaar') || q.includes('umang') || q.includes('government')) {
    return {
      reply: gov[activeLang] || gov.en,
      relatedLessonIndex: 0,
      relatedSection: 'kids-services',
      mode: 'demo',
    };
  }

  const DOMAIN_HINT =
    /(digital|cyber|online|internet|phone|smartphone|app|link|url|sms|email|whatsapp|instagram|facebook|hack|scam|scanm|fraud|phish|upi|qr|pay|otp|pin|password|privacy|bully|ai|deepfake|digilocker|aadhaar|umang|1930|safety|safe|report|વિશે|સુરક્ષા|સાયબર|ફોન|છેતરપિંડી|ફરિયાદ|इंटरनेट|साइबर|सुरक्षा|फ़ोन|धोखा|शिकायत)/i;

  if (!DOMAIN_HINT.test(q)) {
    const outOfScope = {
      en: "I'm Digital Saathi, a digital literacy and cyber safety assistant — I can't help with general non-cyber topics. Try asking about **steps to report a scam**, **UPI safety**, **strong passwords**, **phishing links**, or **online privacy**!",
      hi: 'मैं डिजिटल साथी हूँ, एक डिजिटल साक्षरता और साइबर सुरक्षा सहायक — मैं केवल डिजिटल सुरक्षा से जुड़े सवालों में मदद कर सकता हूँ। कृपया **स्कैम की रिपोर्ट कैसे करें**, **UPI सुरक्षा**, या **मजबूत पासवर्ड** के बारे में पूछें!',
      gu: 'હું ડિજિટલ સાથી છું, એક ડિજિટલ સાક્ષરતા અને સાયબર સુરક્ષા સહાયક — હું માત્ર ડિજિટલ સુરક્ષા સંબંધિત પ્રશ્નોમાં મદદ કરી શકું છું. કૃપા કરીને **સ્કેમની ફરિયાદ કેવી રીતે કરવી**, **UPI સુરક્ષા**, અથવા **મજબૂત પાસવર્ડ** વિશે પૂછો!',
    };
    return {
      reply: outOfScope[activeLang] || outOfScope.en,
      relatedLessonIndex: 0,
      relatedSection: 'kids-learn',
      abstained: true,
      mode: 'demo',
    };
  }

  return {
    reply: general[activeLang] || general.en,
    relatedLessonIndex: 0,
    relatedSection: 'kids-learn',
    mode: 'demo',
  };
}
