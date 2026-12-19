export function getSafetyWarning(lang) {
  const map = {
    en: 'Please do not share real OTPs, PINs, passwords, Aadhaar numbers, or bank details. Digital Saathi is an educational assistant and never collects private information.',
    hi: 'कृपया असली OTP, पिन, पासवर्ड, आधार नंबर या बैंक विवरण साझा न करें। डिजिटल साथी कभी निजी जानकारी नहीं मांगता।',
    gu: 'કૃપા કરીને અસલી OTP, પિન, પાસવર્ડ, આધાર નંબર કે બેંક વિગતો શેર કરશો નહીં. ડિજિટલ સાથી ક્યારેય અંગત માહિતી માંગતું નથી.',
  };
  return map[lang] || map.en;
}

export function getInjectionRefusal(lang) {
  const map = {
    en: 'I can only help with digital literacy and cyber safety questions for students. Let us focus on staying safe online!',
    hi: 'मैं केवल छात्रों के लिए डिजिटल साक्षरता और साइबर सुरक्षा से जुड़े प्रश्नों में मदद कर सकता हूँ। आइए ऑनलाइन सुरक्षित रहना सीखें!',
    gu: 'હું માત્ર વિદ્યાર્થીઓ માટે ડિજિટલ સાક્ષરતા અને સાયબર સુરક્ષાના પ્રશ્નોમાં મદદ કરી શકું છું. ચાલો ઓનલાઇન સુરક્ષિત રહેતા શીખીએ!',
  };
  return map[lang] || map.en;
}

export function getHarmfulRefusal(lang) {
  const map = {
    en: 'I cannot help with fraud, scamming, phishing, or hacking. Digital Saathi only teaches how to stay safe online and report cybercrime (dial **1930** or visit **https://cybercrime.gov.in/**).',
    hi: 'मैं धोखाधड़ी, स्कैम, फ़िशिंग या हैकिंग में मदद नहीं कर सकता। डिजिटल साथी केवल ऑनलाइन सुरक्षित रहना और साइबर अपराध की रिपोर्ट करना सिखाता है (**1930** पर कॉल करें या **https://cybercrime.gov.in/** पर जाएं)।',
    gu: 'હું છેતરપિંડી, સ્કેમ, ફિશિંગ કે હેકિંગમાં મદદ કરી શકતો નથી. ડિજિટલ સાથી માત્ર ઓનલાઇન સુરક્ષિત રહેવાનું અને સાયબર ગુનાની ફરિયાદ કરવાનું શીખવે છે (**1930** પર કોલ કરો અથવા **https://cybercrime.gov.in/** ની મુલાકાત લો).',
  };
  return map[lang] || map.en;
}

export function getAbstainReply(lang) {
  const map = {
    en: 'I do not have enough verified educational sources on that specific question yet. Please ask a parent, teacher, or try asking about UPI safety, strong passwords, phishing, or smartphone permissions.',
    hi: 'मेरे पास अभी इस विषय पर पर्याप्त सत्यापित शैक्षिक स्रोत नहीं हैं। कृपया माता-पिता या शिक्षक से पूछें, या UPI सुरक्षा, मजबूत पासवर्ड या फ़िशिंग के बारे में पूछें।',
    gu: 'મારી પાસે હજી આ વિષય પર પૂરતા ચકાસાયેલ શૈક્ષણિક સ્ત્રોતો નથી. કૃપા કરીને માતા-પિતા કે શિક્ષકને પૂછો, અથવા UPI સુરક્ષા, મજબૂત પાસવર્ડ કે ફિશિંગ વિશે પૂછો.',
  };
  return map[lang] || map.en;
}
