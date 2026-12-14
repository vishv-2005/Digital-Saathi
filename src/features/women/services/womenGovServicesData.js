/**
 * Government services for women.
 * Curated official portals only, each with the safety habit that keeps the
 * visit useful. All links are government domains (.gov.in / .nic.in).
 * Content is written per language so the section works with the same
 * English / Hindi / Gujarati switch as the rest of the Women portal.
 */
export const WOMEN_GOV_SERVICES = [
  {
    id: 'ncw',
    icon: 'HeartHandshake',
    tone: 'rose',
    officialUrl: 'https://ncw.gov.in/',
    en: {
      name: 'National Commission for Women',
      purpose:
        'Official complaint portal for harassment, domestic violence, workplace issues and other crimes against women.',
      helps:
        'Women who want to file or track a complaint, or speak to the NCW helpline 14490.',
      safeUse:
        'Filing a complaint is free. Keep a copy of what you submit, and never pay an agent to “speed it up”.',
    },
    hi: {
      name: 'राष्ट्रीय महिला आयोग',
      purpose:
        'उत्पीड़न, घरेलू हिंसा, कार्यस्थल की समस्या और महिलाओं के खिलाफ अन्य अपराधों की आधिकारिक शिकायत पोर्टल।',
      helps:
        'वे महिलाएँ जो शिकायत दर्ज या ट्रैक करना चाहती हैं, या आयोग की हेल्पलाइन 14490 पर बात करना चाहती हैं।',
      safeUse:
        'शिकायत दर्ज करना मुफ़्त है। जो जमा करें उसकी प्रति रखें, और “जल्दी कराने” के लिए किसी एजेंट को पैसे न दें।',
    },
    gu: {
      name: 'રાષ્ટ્રીય મહિલા આયોગ',
      purpose:
        'હેરાનગતિ, ઘરેલું હિંસા, કાર્યસ્થળની સમસ્યા અને મહિલાઓ વિરુદ્ધના અન્ય ગુનાઓની સત્તાવાર ફરિયાદ પોર્ટલ.',
      helps:
        'જે મહિલાઓ ફરિયાદ નોંધાવવા કે ટ્રૅક કરવા માંગે છે, અથવા આયોગની હેલ્પલાઇન 14490 પર વાત કરવા માંગે છે.',
      safeUse:
        'ફરિયાદ નોંધાવવી મફત છે. જે સબમિટ કરો તેની નકલ રાખો, અને “ઝડપી કરવા” માટે કોઈ એજન્ટને પૈસા ન આપો.',
    },
  },
  {
    id: 'cybercrime',
    icon: 'ShieldAlert',
    tone: 'teal',
    officialUrl: 'https://cybercrime.gov.in/',
    en: {
      name: 'National Cyber Crime Reporting Portal',
      purpose:
        'Report money fraud, fake profiles, image abuse, online stalking and suspicious links.',
      helps: 'Anyone cheated or threatened online. If money was taken, call 1930 straight away.',
      safeUse:
        'Report quickly and keep screenshots. Never pay a “recovery agent” who promises your money back.',
    },
    hi: {
      name: 'राष्ट्रीय साइबर अपराध रिपोर्टिंग पोर्टल',
      purpose:
        'पैसे की धोखाधड़ी, नकली प्रोफ़ाइल, तस्वीरों का दुरुपयोग, ऑनलाइन पीछा और संदिग्ध लिंक की रिपोर्ट करें।',
      helps:
        'जिसके साथ भी ऑनलाइन धोखा या धमकी हुई हो। अगर पैसे कट गए हैं, तो तुरंत 1930 पर कॉल करें।',
      safeUse:
        'जल्दी रिपोर्ट करें और स्क्रीनशॉट रखें। ऐसे “रिकवरी एजेंट” को कभी पैसे न दें जो पैसे वापस दिलाने का वादा करे।',
    },
    gu: {
      name: 'રાષ્ટ્રીય સાયબર ગુનો રિપોર્ટિંગ પોર્ટલ',
      purpose:
        'પૈસાની છેતરપિંડી, નકલી પ્રોફાઇલ, ફોટાનો દુરુપયોગ, ઓનલાઇન પીછો અને શંકાસ્પદ લિંકની ફરિયાદ કરો.',
      helps:
        'જેની સાથે પણ ઓનલાઇન છેતરપિંડી કે ધમકી થઈ હોય. જો પૈસા કપાઈ ગયા હોય, તો તરત 1930 પર કૉલ કરો.',
      safeUse:
        'ઝડપથી ફરિયાદ કરો અને સ્ક્રીનશોટ રાખો. પૈસા પાછા મળવાનું વચન આપતા “રિકવરી એજન્ટ”ને ક્યારેય પૈસા ન આપો.',
    },
  },
  {
    id: 'sanchar-saathi',
    icon: 'Phone',
    tone: 'plum',
    officialUrl: 'https://sancharsaathi.gov.in/',
    en: {
      name: 'Sanchar Saathi',
      purpose:
        'Report fraud calls and messages, block a lost phone, and check which SIM cards are issued in your name.',
      helps: 'Women getting threatening calls or messages, or who have lost a phone.',
      safeUse:
        'Open only sancharsaathi.gov.in. No support person ever needs remote access to your phone.',
    },
    hi: {
      name: 'संचार साथी',
      purpose:
        'धोखाधड़ी वाली कॉल और संदेश की रिपोर्ट करें, खोया फ़ोन ब्लॉक करें, और देखें कि आपके नाम पर कौन-से सिम हैं।',
      helps: 'वे महिलाएँ जिन्हें धमकी भरी कॉल या संदेश आ रहे हैं, या जिनका फ़ोन खो गया है।',
      safeUse:
        'केवल sancharsaathi.gov.in खोलें। किसी भी सहायक को आपके फ़ोन पर रिमोट एक्सेस की ज़रूरत नहीं होती।',
    },
    gu: {
      name: 'સંચાર સાથી',
      purpose:
        'છેતરપિંડીના કૉલ અને સંદેશની ફરિયાદ કરો, ખોવાયેલો ફોન બ્લોક કરો, અને તમારા નામ પર કયા સિમ છે તે તપાસો.',
      helps: 'જે મહિલાઓને ધમકીભર્યા કૉલ કે સંદેશ આવે છે, અથવા જેનો ફોન ખોવાઈ ગયો છે.',
      safeUse:
        'ફક્ત sancharsaathi.gov.in ખોલો. કોઈ પણ સહાયકને તમારા ફોનની રિમોટ એક્સેસની જરૂર નથી.',
    },
  },
  {
    id: 'myscheme',
    icon: 'Sparkles',
    tone: 'gold',
    officialUrl: 'https://www.myscheme.gov.in/',
    en: {
      name: 'myScheme',
      purpose: 'Find central and state government schemes you may be eligible for in one place.',
      helps: 'Women looking for scholarships, pensions, housing, health cover or business loans.',
      safeUse: 'Applying is free. An agent asking for money is not part of a government scheme.',
    },
    hi: {
      name: 'मायस्कीम (myScheme)',
      purpose: 'एक ही जगह पर केंद्र और राज्य की वे सरकारी योजनाएँ खोजें जिनके लिए आप पात्र हो सकती हैं।',
      helps: 'वे महिलाएँ जो छात्रवृत्ति, पेंशन, आवास, स्वास्थ्य बीमा या व्यापार ऋण खोज रही हैं।',
      safeUse: 'आवेदन करना मुफ़्त है। पैसे मांगने वाला एजेंट सरकारी योजना का हिस्सा नहीं है।',
    },
    gu: {
      name: 'માયસ્કીમ (myScheme)',
      purpose: 'એક જ જગ્યાએ કેન્દ્ર અને રાજ્યની સરકારી યોજનાઓ શોધો જેના માટે તમે પાત્ર હોઈ શકો.',
      helps: 'જે મહિલાઓ શિષ્યવૃત્તિ, પેન્શન, આવાસ, આરોગ્ય વીમો કે વ્યવસાય લોન શોધે છે.',
      safeUse: 'અરજી કરવી મફત છે. પૈસા માંગતો એજન્ટ સરકારી યોજનાનો ભાગ નથી.',
    },
  },
  {
    id: 'india-post',
    icon: 'WalletCards',
    tone: 'teal',
    officialUrl: 'https://www.indiapost.gov.in/',
    en: {
      name: 'India Post savings schemes',
      purpose:
        'Official information on Sukanya Samriddhi, Mahila Samman Savings Certificate and other small savings.',
      helps: 'Women saving for themselves or a daughter, at any post office.',
      safeUse: 'Open accounts at a post office or bank. No agent needs your OTP or PIN.',
    },
    hi: {
      name: 'डाक विभाग की बचत योजनाएँ',
      purpose:
        'सुकन्या समृद्धि, महिला सम्मान बचत प्रमाणपत्र और अन्य छोटी बचत योजनाओं की आधिकारिक जानकारी।',
      helps: 'वे महिलाएँ जो अपने या बेटी के भविष्य के लिए किसी भी डाकघर में बचत कर रही हैं।',
      safeUse: 'खाता डाकघर या बैंक में खुलवाएँ। किसी एजेंट को आपका OTP या PIN न दें।',
    },
    gu: {
      name: 'તપાલ વિભાગની બચત યોજનાઓ',
      purpose:
        'સુકન્યા સમૃદ્ધિ, મહિલા સન્માન બચત પ્રમાણપત્ર અને અન્ય નાની બચત યોજનાઓની સત્તાવાર માહિતી.',
      helps: 'જે મહિલાઓ પોતાના કે દીકરીના ભવિષ્ય માટે કોઈ પણ ટપાલ કચેરીમાં બચત કરે છે.',
      safeUse: 'ખાતું ટપાલ કચેરી કે બેંકમાં ખોલાવો. કોઈ એજન્ટને તમારો OTP કે PIN ન આપો.',
    },
  },
  {
    id: 'digilocker',
    icon: 'Lock',
    tone: 'rose',
    officialUrl: 'https://www.digilocker.gov.in/',
    en: {
      name: 'DigiLocker',
      purpose: 'Keep verified copies of Aadhaar, marksheets and certificates in one secure wallet.',
      helps: 'Women who need documents for applications, schools or schemes.',
      safeUse: 'Never share your DigiLocker PIN or OTP, even with someone offering help.',
    },
    hi: {
      name: 'डिजिलॉकर',
      purpose: 'आधार, मार्कशीट और प्रमाणपत्रों की सत्यापित प्रतियाँ एक सुरक्षित वॉलेट में रखें।',
      helps: 'वे महिलाएँ जिन्हें आवेदन, स्कूल या योजनाओं के लिए दस्तावेज़ चाहिए।',
      safeUse: 'अपना डिजिलॉकर PIN या OTP कभी साझा न करें, मदद देने वाले किसी व्यक्ति के साथ भी नहीं।',
    },
    gu: {
      name: 'ડિજીલોકર',
      purpose: 'આધાર, માર્કશીટ અને પ્રમાણપત્રોની ચકાસાયેલી નકલો એક સુરક્ષિત વોલેટમાં રાખો.',
      helps: 'જે મહિલાઓને અરજી, શાળા કે યોજનાઓ માટે દસ્તાવેજોની જરૂર છે.',
      safeUse: 'તમારો ડિજીલોકર PIN કે OTP ક્યારેય શેર ન કરો, મદદ કરવાનું કહેનાર વ્યક્તિ સાથે પણ નહીં.',
    },
  },
];

export function getWomenGovServices(language = 'en') {
  return WOMEN_GOV_SERVICES.map((service) => ({
    id: service.id,
    icon: service.icon,
    tone: service.tone,
    officialUrl: service.officialUrl,
    ...(service[language] || service.en),
  }));
}
