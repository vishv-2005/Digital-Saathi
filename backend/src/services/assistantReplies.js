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
    en: "I'm Digital Saathi, a digital literacy and cyber safety assistant — I don't have verified educational sources on that topic. Try asking about **steps to report a scam**, **UPI safety**, **strong passwords**, **phishing links**, or **online privacy**!",
    hi: 'मैं डिजिटल साथी हूँ, एक डिजिटल साक्षरता और साइबर सुरक्षा सहायक — मेरे पास इस विषय पर सत्यापित शैक्षिक स्रोत नहीं हैं। कृपया **स्कैम की रिपोर्ट करने के चरण**, **UPI सुरक्षा**, **मजबूत पासवर्ड**, या **फ़िशिंग लिंक** के बारे में पूछें!',
    gu: 'હું ડિજિટલ સાથી છું, એક ડિજિટલ સાક્ષરતા અને સાયબર સુરક્ષા સહાયક — મારી પાસે આ વિષય પર ચકાસાયેલ શૈક્ષણિક સ્ત્રોતો નથી. કૃપા કરીને **સ્કેમની ફરિયાદ કરવાના પગલાં**, **UPI સુરક્ષા**, **મજબૂત પાસવર્ડ**, અથવા **ફિશિંગ લિંક** વિશે પૂછો!',
  };
  return map[lang] || map.en;
}
