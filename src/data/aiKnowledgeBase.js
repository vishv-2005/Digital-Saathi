const SENSITIVE_PATTERN = /\b(otp|pin|password|aadhaar|aadhar|pan\s*card|bank\s*account|cvv)\b/i;

export function getOfflineAiReply(query = '', language = 'en') {
  const q = query.trim().toLowerCase();

  // Child-safety check: if user appears to be sharing sensitive digits or asking to enter PIN/OTP
  if (/\b\d{4,12}\b/.test(q) && SENSITIVE_PATTERN.test(q)) {
    const warn = {
      en: 'Please do not type real OTPs, PINs, passwords, Aadhaar numbers, or bank details here! Remember: Digital Saathi is an educational assistant and never collects private information.',
      hi: 'कृपया यहाँ असली OTP, पिन, पासवर्ड, आधार नंबर या बैंक विवरण टाइप न करें! याद रखें: डिजिटल साथी एक शैक्षिक सहायक है और कभी निजी जानकारी नहीं मांगता।',
      gu: 'કૃપા કરીને અહીં અસલી OTP, પિન, પાસવર્ડ, આધાર નંબર કે બેંક વિગતો લખશો નહીં! યાદ રાખો: ડિજિટલ સાથી એક શૈક્ષણિક સહાયક છે અને ક્યારેય અંગત માહિતી માંગતું નથી.',
    };
    return {
      reply: warn[language] || warn.en,
      relatedLessonIndex: 1,
      relatedSection: 'kids-help',
      mode: 'demo',
    };
  }

  if (q.includes('upi') || q.includes('pay') || q.includes('qr') || q.includes('પૈસા') || q.includes('पैसे')) {
    const upi = {
      en: 'Sure! Let us understand how UPI works safely. This is only educational practice — we will never send real money. Rule 1: A UPI PIN is ONLY needed to SEND money, never to RECEIVE money. Rule 2: Always check the receiver name before confirming. Try our Digital Payment Awareness Simulator!',
      hi: 'बिल्कुल! आइए समझते हैं कि UPI सुरक्षित रूप से कैसे काम करता है। यह केवल शैक्षिक अभ्यास है — हम कोई असली पैसे नहीं भेजेंगे। नियम 1: पैसे पाने के लिए कभी भी UPI पिन नहीं डालना होता। नियम 2: हमेशा प्राप्तकर्ता का नाम जांचें। हमारे डिजिटल भुगतान सिमुलेटर को आज़माएं!',
      gu: 'ચોક્કસ! ચાલો આપણે UPI દ્વારા પૈસા મોકલવાની પ્રક્રિયા સમજીએ. આ માત્ર શૈક્ષણિક પ્રેક્ટિસ છે. આપણે કોઈ વાસ્તવિક પૈસા મોકલીશું નહીં. નિયમ 1: પૈસા મેળવવા માટે ક્યારેય UPI પિન નાખવો પડતો નથી. નિયમ 2: હંમેશા મેળવનારનું નામ તપાસો!',
    };
    return {
      reply: upi[language] || upi.en,
      relatedLessonIndex: 6,
      relatedSection: 'kids-play',
      practiceTab: 'payment',
      mode: 'demo',
    };
  }

  if (q.includes('password') || q.includes('पासवर्ड') || q.includes('પાસવર્ડ')) {
    const pwd = {
      en: 'A strong password is like a sturdy lock! Mix at least 8–12 characters using uppercase letters, lowercase letters, numbers, and symbols (example: Blue!Kite#842). Never use your name or birthday, and never share passwords with friends or strangers.',
      hi: 'मजबूत पासवर्ड एक मजबूत ताले की तरह होता है! बड़े अक्षर, छोटे अक्षर, अंक और प्रतीकों के साथ कम से कम 8–12 वर्ण मिलाएं (जैसे: Blue!Kite#842)। कभी भी अपना नाम या जन्मदिन पासवर्ड न बनाएं और इसे किसी के साथ साझा न करें।',
      gu: 'મજબૂત પાસવર્ડ એક મજબૂત તાળા જેવો હોય છે! મોટા અક્ષરો, નાના અક્ષરો, અંકો અને ચિહ્નો સાથે ઓછામાં ઓછા 8–12 અક્ષરો વાપરો (દા.ત.: Blue!Kite#842). ક્યારેય તમારું નામ કે જન્મદિવસ ન વાપરો.',
    };
    return {
      reply: pwd[language] || pwd.en,
      relatedLessonIndex: 2,
      relatedSection: 'kids-play',
      practiceTab: 'games',
      mode: 'demo',
    };
  }

  if (q.includes('scam') || q.includes('fake') || q.includes('prize') || q.includes('धोखा') || q.includes('इनाम') || q.includes('ઈનામ') || q.includes('છેતરપિંડી')) {
    const scam = {
      en: 'If you receive a fake prize or urgent message: 1) Stop and do NOT click any link. 2) Never share OTPs, passwords, or personal info. 3) Show the message to a parent, teacher, or trusted adult. You can practise spotting fake messages in our Fraud Awareness Simulator!',
      hi: 'यदि आपको नकली इनाम या तात्कालिक संदेश मिले: 1) रुकें और किसी लिंक पर क्लिक न करें। 2) कभी OTP, पासवर्ड या निजी जानकारी साझा न करें। 3) माता-पिता, शिक्षक या भरोसेमंद बड़े को दिखाएं।',
      gu: 'જો તમને નકલી ઈનામ કે તાત્કાલિક સંદેશ મળે: 1) થોભો અને કોઈ લિંક પર ક્લિક ન કરો. 2) ક્યારેય OTP, પાસવર્ડ કે અંગત માહિતી શેર ન કરો. 3) માતા-પિતા, શિક્ષક કે વિશ્વાસુ વડીલને બતાવો.',
    };
    return {
      reply: scam[language] || scam.en,
      relatedLessonIndex: 3,
      relatedSection: 'kids-play',
      practiceTab: 'scam',
      mode: 'demo',
    };
  }

  if (q.includes('digilocker') || q.includes('aadhaar') || q.includes('umang') || q.includes('government')) {
    const gov = {
      en: 'DigiLocker is an official Indian digital document wallet used by citizens (with parent/guardian help for students) to store certificates like marksheets safely. Note: This is educational information — Digital Saathi is not a government portal and never asks for Aadhaar numbers.',
      hi: 'DigiLocker भारत की एक आधिकारिक डिजिटल दस्तावेज़ सेवा है जहाँ नागरिक (और माता-पिता की मदद से छात्र) मार्कशीट जैसे प्रमाणपत्र सुरक्षित रख सकते हैं। नोट: यह केवल शैक्षिक जानकारी है — डिजिटल साथी कोई सरकारी पोर्टल नहीं है।',
      gu: 'DigiLocker એ ભારતની એક સત્તાવાર ડિજિટલ દસ્તાવેજ સેવા છે જ્યાં નાગરિકો (અને માતા-પિતાની મદદથી વિદ્યાર્થીઓ) માર્કશીટ જેવા પ્રમાણપત્રો સુરક્ષિત રાખી શકે છે. નોંધ: આ માત્ર શૈક્ષણિક માહિતી છે — ડિજિટલ સાથી કોઈ સરકારી પોર્ટલ નથી.',
    };
    return {
      reply: gov[language] || gov.en,
      relatedLessonIndex: 0,
      relatedSection: 'kids-services',
      mode: 'demo',
    };
  }

  const general = {
    en: 'Great question! Remember the 4 Golden Cyber Safety Rules: 1) Keep personal info and passwords private, 2) Pause before clicking unknown links, 3) Never share OTPs or UPI PINs, and 4) Always ask a parent or teacher when unsure. Would you like to explore our Lessons or Practice Centre?',
    hi: 'बहुत अच्छा सवाल! साइबर सुरक्षा के 4 सुनहरे नियम याद रखें: 1) निजी जानकारी और पासवर्ड गुप्त रखें, 2) अनजान लिंक पर क्लिक करने से पहले रुकें, 3) OTP या UPI पिन कभी साझा न करें, और 4) संदेह होने पर माता-पिता या शिक्षक से पूछें।',
    gu: 'સરસ પ્રશ્ન! સાયબર સુરક્ષાના 4 સુવર્ણ નિયમો યાદ રાખો: 1) અંગત માહિતી અને પાસવર્ડ ખાનગી રાખો, 2) અજાણી લિંક પર ક્લિક કરતા પહેલા થોભો, 3) OTP કે UPI પિન ક્યારેય શેર ન કરો, અને 4) શંકા હોય ત્યારે માતા-પિતા કે શિક્ષકને પૂછો.',
  };

  return {
    reply: general[language] || general.en,
    relatedLessonIndex: 0,
    relatedSection: 'kids-learn',
    mode: 'demo',
  };
}
