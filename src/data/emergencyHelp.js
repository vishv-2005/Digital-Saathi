// Contact guidance: https://www.mha.gov.in/emergency-response-support-system-erss
// https://cybercrime.gov.in/ and https://www.wcd.gov.in/offerings/women--helpline--scheme
// https://wcd.gov.in/public/child/child-helpline
const HELP = {
  "en": {
    "title": "Emergency help",
    "call": "Call for help",
    "report": "Report cybercrime online",
    "reportBody": "Use India’s National Cyber Crime Reporting Portal.",
    "situations": "What happened?",
    "steps": "What to do now",
    "advanced": "Make a step-by-step action plan",
    "danger": "Immediate danger",
    "dangerBody": "Call for police, fire or medical help.",
    "fraud": "Money lost to online fraud",
    "fraudBody": "Call quickly and contact your bank through its official number.",
    "kids": "Child Helpline",
    "kidsBody": "For a child who needs protection or support.",
    "women": "Women Helpline",
    "womenBody": "For support and referrals, including One Stop Centres.",
    "modules": {
      "kids": [
        "Tell a trusted adult right away. You can ask a parent, teacher or another adult you trust to help you.",
        [
          [
            "Pause before replying or tapping a link.",
            "Show the message or account to a trusted adult. Ask them to help you block or report it."
          ],
          [
            "message",
            "Suspicious messages or links",
            "If you opened a link, close it. Keep passwords and codes private and tell a trusted adult."
          ],
          [
            "bullying",
            "Bullying or threats",
            "Leave the conversation if safe. Tell a trusted adult right away and show them the account or messages."
          ],
          [
            "privacy",
            "Someone asks for private details or pictures",
            "Stop chatting. Keep pictures, school and home details private. Tell a trusted adult even if someone asked you to keep it secret."
          ]
        ]
      ],
      "women": [
        "If someone is threatening or monitoring you, move to a safer place or use a trusted device to seek help.",
        [
          [
            "If it is safe, save usernames, links, dates and messages that show what happened.",
            "Keep private images private. Ask someone you trust to help you use the platform’s reporting tools or contact the police."
          ],
          [
            "image-blackmail",
            "Image abuse or blackmail",
            "Stop replying if safe. Keep the threat, account link and demands as evidence. Avoid paying, sending more content or forwarding the image."
          ],
          [
            "fake-profiles",
            "Fake profiles or impersonation",
            "Save the profile link if safe, warn contacts through a channel they know, then report the profile for impersonation."
          ],
          [
            "stalking",
            "Harassment, stalking or tracking",
            "Use a trusted device to seek help. Save records if safe. Seek support before changing settings if a change might alert the person monitoring you."
          ],
          [
            "financial-fraud",
            "Fake jobs, payments or money lost",
            "Verify the employer or request independently. If money was sent, call 1930 promptly and contact your bank through its official number."
          ],
          [
            "clicked-link",
            "Suspicious link or compromised account",
            "Close the page. From a trusted device, review account access and change exposed passwords when safe."
          ],
          [
            "shared-otp",
            "Shared a bank code or PIN",
            "Call your bank using its official number. Ask it to secure the account and call 1930 promptly if a fraudulent payment occurred."
          ]
        ]
      ],
      "elderly": [
        "If a call or message is pressuring you, pause. Ask someone you trust to sit with you while you get help.",
        [
          [
            "End the call or chat. Keep passwords, bank PINs and verification codes private.",
            "If safe, keep the message, phone number and transaction reference. Contact the bank through its official number if money is involved."
          ],
          [
            "payment",
            "An unexpected payment or refund request",
            "Open your bank or payment app yourself. If money was taken or sent fraudulently, call 1930 promptly and contact your bank."
          ],
          [
            "call",
            "A threatening call or suspicious message",
            "End the call. Check the request using the organisation’s official number. Save the message if safe."
          ],
          [
            "phone",
            "Your phone is lost or someone accessed your account",
            "Use a trusted phone to contact your mobile provider and bank if needed. Protect important accounts from a trusted device."
          ]
        ]
      ]
    }
  },
  "hi": {
    "title": "आपातकालीन मदद",
    "call": "मदद के लिए कॉल करें",
    "report": "साइबर अपराध की ऑनलाइन रिपोर्ट करें",
    "reportBody": "भारत के राष्ट्रीय साइबर अपराध रिपोर्टिंग पोर्टल का उपयोग करें।",
    "situations": "क्या हुआ?",
    "steps": "अभी क्या करें",
    "advanced": "चरणों में कार्ययोजना बनाएँ",
    "danger": "तत्काल खतरा",
    "dangerBody": "पुलिस, अग्निशमन या चिकित्सा सहायता के लिए कॉल करें।",
    "fraud": "ऑनलाइन ठगी में पैसे गए",
    "fraudBody": "जल्दी कॉल करें और बैंक के आधिकारिक नंबर पर संपर्क करें।",
    "kids": "बाल हेल्पलाइन",
    "kidsBody": "सुरक्षा या सहायता की ज़रूरत वाले बच्चों के लिए।",
    "women": "महिला हेल्पलाइन",
    "womenBody": "सहायता और वन स्टॉप सेंटर तक पहुँच के लिए।",
    "modules": {
      "kids": [
        "किसी भरोसेमंद बड़े को तुरंत बताएँ। माता-पिता या शिक्षक से मदद माँग सकते हैं।",
        [
          [
            "जवाब देने या लिंक खोलने से पहले रुकें।",
            "संदेश किसी भरोसेमंद बड़े को दिखाएँ और उसे ब्लॉक या रिपोर्ट करने में मदद लें।"
          ],
          [
            "message",
            "संदिग्ध संदेश या लिंक",
            "लिंक खोल लिया हो तो पेज बंद करें। पासवर्ड और कोड निजी रखें और किसी बड़े को बताएँ।"
          ],
          [
            "bullying",
            "बदमाशी या धमकी",
            "सुरक्षित हो तो चैट छोड़ें। किसी भरोसेमंद बड़े को तुरंत बताएँ और संदेश दिखाएँ।"
          ],
          [
            "privacy",
            "कोई निजी जानकारी या तस्वीर माँगता है",
            "बात रोकें। तस्वीर, घर और स्कूल की जानकारी निजी रखें और किसी भरोसेमंद बड़े को बताएँ।"
          ]
        ]
      ],
      "women": [
        "अगर कोई धमका रहा है या निगरानी कर रहा है, सुरक्षित जगह जाएँ या भरोसेमंद डिवाइस से मदद लें।",
        [
          [
            "सुरक्षित हो तो यूज़रनेम, लिंक, तारीख और संदेश सँभालें।",
            "निजी तस्वीरें आगे न भेजें। रिपोर्ट करने के लिए भरोसेमंद व्यक्ति की मदद लें।"
          ],
          [
            "image-blackmail",
            "तस्वीरों का दुरुपयोग या ब्लैकमेल",
            "सुरक्षित हो तो जवाब बंद करें। धमकी, खाता और माँग सँभालें। पैसे या और तस्वीरें न भेजें।"
          ],
          [
            "fake-profiles",
            "नकली प्रोफ़ाइल या पहचान की नकल",
            "सुरक्षित हो तो प्रोफ़ाइल लिंक रखें, परिचित माध्यम से लोगों को बताएँ और नकली खाते को रिपोर्ट करें।"
          ],
          [
            "stalking",
            "उत्पीड़न, पीछा या निगरानी",
            "भरोसेमंद डिवाइस से मदद लें। सुरक्षित हो तो रिकॉर्ड रखें। सेटिंग बदलने से पहले सहायता लें अगर उससे दूसरे व्यक्ति को पता चल सकता है।"
          ],
          [
            "financial-fraud",
            "नकली नौकरी, भुगतान या पैसों की ठगी",
            "कंपनी की जानकारी खुद जाँचें। पैसे गए हों तो 1930 और बैंक के आधिकारिक नंबर पर जल्दी कॉल करें।"
          ],
          [
            "clicked-link",
            "संदिग्ध लिंक या खाते में घुसपैठ",
            "पेज बंद करें। सुरक्षित हो तो भरोसेमंद डिवाइस से खाते की पहुँच जाँचें और लीक हुए पासवर्ड बदलें।"
          ],
          [
            "shared-otp",
            "बैंक का कोड या पिन साझा किया",
            "बैंक के आधिकारिक नंबर पर कॉल करें। गलत भुगतान हुआ हो तो जल्दी 1930 पर कॉल करें।"
          ]
        ]
      ],
      "elderly": [
        "कॉल या संदेश दबाव डाल रहा हो तो रुकें। मदद लेते समय किसी भरोसेमंद व्यक्ति को साथ बैठने को कहें।",
        [
          [
            "कॉल या चैट बंद करें। पासवर्ड, बैंक पिन और सत्यापन कोड निजी रखें।",
            "सुरक्षित हो तो संदेश, नंबर और लेनदेन की जानकारी रखें। पैसे का मामला हो तो बैंक के आधिकारिक नंबर पर कॉल करें।"
          ],
          [
            "payment",
            "अचानक भुगतान या रिफंड का अनुरोध",
            "बैंक या भुगतान ऐप खुद खोलें। ठगी में पैसे गए हों तो 1930 और बैंक को तुरंत कॉल करें।"
          ],
          [
            "call",
            "धमकी भरी कॉल या संदिग्ध संदेश",
            "कॉल बंद करें। संस्था के आधिकारिक नंबर पर जाँचें। सुरक्षित हो तो संदेश सँभालें।"
          ],
          [
            "phone",
            "फ़ोन खो गया या खाते तक किसी की पहुँच है",
            "भरोसेमंद फ़ोन से मोबाइल कंपनी और ज़रूरत होने पर बैंक को कॉल करें। अपने ज़रूरी खाते सुरक्षित करें।"
          ]
        ]
      ]
    }
  },
  "gu": {
    "title": "તાત્કાલિક મદદ",
    "call": "મદદ માટે ફોન કરો",
    "report": "સાયબર ગુનાની ઑનલાઇન ફરિયાદ કરો",
    "reportBody": "ભારતના રાષ્ટ્રીય સાયબર ગુના રિપોર્ટિંગ પોર્ટલનો ઉપયોગ કરો.",
    "situations": "શું થયું?",
    "steps": "હમણાં શું કરવું",
    "advanced": "પગલુંવાર કાર્યયોજના બનાવો",
    "danger": "તાત્કાલિક જોખમ",
    "dangerBody": "પોલીસ, અગ્નિશામક કે તબીબી મદદ માટે ફોન કરો.",
    "fraud": "ઑનલાઇન છેતરપિંડીમાં પૈસા ગયા",
    "fraudBody": "તુરંત ફોન કરો અને બેંકના સત્તાવાર નંબર પર સંપર્ક કરો.",
    "kids": "બાળ હેલ્પલાઇન",
    "kidsBody": "સુરક્ષા કે સહાયની જરૂર હોય તેવા બાળકો માટે.",
    "women": "મહિલા હેલ્પલાઇન",
    "womenBody": "સહાય અને વન સ્ટોપ સેન્ટર સાથે જોડાવા માટે.",
    "modules": {
      "kids": [
        "વિશ્વાસુ વડીલને તરત જણાવો. માતા-પિતા કે શિક્ષકને મદદ માટે કહી શકો છો.",
        [
          [
            "જવાબ આપતાં કે લિંક ખોલતાં પહેલાં અટકો.",
            "મેસેજ વિશ્વાસુ વડીલને બતાવો અને તેને બ્લૉક કે રિપોર્ટ કરવામાં મદદ લો."
          ],
          [
            "message",
            "શંકાસ્પદ મેસેજ કે લિંક",
            "લિંક ખોલી હોય તો પેજ બંધ કરો. પાસવર્ડ અને કોડ ખાનગી રાખો અને વડીલને જણાવો."
          ],
          [
            "bullying",
            "પરેશાની કે ધમકી",
            "સલામત હોય તો ચેટ છોડો. વિશ્વાસુ વડીલને તરત જણાવો અને મેસેજ બતાવો."
          ],
          [
            "privacy",
            "કોઈ ખાનગી માહિતી કે તસવીર માંગે છે",
            "વાત બંધ કરો. તસવીરો, ઘર અને શાળાની વિગતો ખાનગી રાખો અને વિશ્વાસુ વડીલને કહો."
          ]
        ]
      ],
      "women": [
        "કોઈ ધમકાવે કે દેખરેખ રાખે તો સલામત જગ્યાએ જાઓ અથવા વિશ્વાસુ ડિવાઇસથી મદદ લો.",
        [
          [
            "સલામત હોય તો યુઝરનેમ, લિંક, તારીખ અને મેસેજ સાચવો.",
            "ખાનગી તસવીરો આગળ ન મોકલો. રિપોર્ટ કરવા વિશ્વાસુ વ્યક્તિની મદદ લો."
          ],
          [
            "image-blackmail",
            "તસવીરોનો દુરુપયોગ કે બ્લેકમેલ",
            "સલામત હોય તો જવાબ બંધ કરો. ધમકી, ખાતું અને માંગ સાચવો. પૈસા કે વધુ તસવીરો મોકલશો નહીં."
          ],
          [
            "fake-profiles",
            "નકલી પ્રોફાઇલ કે ઓળખની નકલ",
            "સલામત હોય તો પ્રોફાઇલની લિંક સાચવો, પરિચિત માધ્યમથી લોકોને જાણ કરો અને નકલી ખાતું રિપોર્ટ કરો."
          ],
          [
            "stalking",
            "સતામણી, પીછો કે દેખરેખ",
            "વિશ્વાસુ ડિવાઇસથી મદદ લો. સલામત હોય તો રેકોર્ડ રાખો. ફેરફારથી સામેની વ્યક્તિને ખબર પડે તેમ હોય તો પહેલાં સહાય લો."
          ],
          [
            "financial-fraud",
            "નકલી નોકરી, ચુકવણી કે પૈસાની છેતરપિંડી",
            "કંપનીની માહિતી જાતે તપાસો. પૈસા ગયા હોય તો 1930 અને બેંકના સત્તાવાર નંબર પર તુરંત ફોન કરો."
          ],
          [
            "clicked-link",
            "શંકાસ્પદ લિંક કે ખાતામાં અનધિકૃત પ્રવેશ",
            "પેજ બંધ કરો. સલામત હોય ત્યારે વિશ્વાસુ ડિવાઇસથી ખાતાની પહોંચ તપાસો અને ખુલ્લા પડેલા પાસવર્ડ બદલો."
          ],
          [
            "shared-otp",
            "બેંકનો કોડ કે પિન આપ્યો",
            "બેંકના સત્તાવાર નંબર પર ફોન કરો. છેતરપિંડીથી પૈસા ગયા હોય તો તુરંત 1930 પર ફોન કરો."
          ]
        ]
      ],
      "elderly": [
        "કૉલ કે મેસેજમાં દબાણ થાય તો અટકો. મદદ લેતી વખતે કોઈ વિશ્વાસુ વ્યક્તિને સાથે બેસવા કહો.",
        [
          [
            "કૉલ કે ચેટ બંધ કરો. પાસવર્ડ, બેંક પિન અને ચકાસણી કોડ ખાનગી રાખો.",
            "સલામત હોય તો મેસેજ, નંબર અને વ્યવહારની વિગતો સાચવો. પૈસાની વાત હોય તો બેંકના સત્તાવાર નંબર પર ફોન કરો."
          ],
          [
            "payment",
            "અચાનક ચુકવણી કે રિફંડની વિનંતી",
            "બેંક કે ચુકવણી ઍપ જાતે ખોલો. છેતરપિંડીમાં પૈસા ગયા હોય તો 1930 અને બેંકને તરત ફોન કરો."
          ],
          [
            "call",
            "ધમકીભર્યો કૉલ કે શંકાસ્પદ મેસેજ",
            "કૉલ બંધ કરો. સંસ્થાના સત્તાવાર નંબર પર ચકાસો. સલામત હોય તો મેસેજ સાચવો."
          ],
          [
            "phone",
            "ફોન ખોવાયો કે ખાતામાં કોઈને પહોંચ છે",
            "વિશ્વાસુ ફોનથી મોબાઇલ કંપની અને જરૂર હોય તો બેંકનો સંપર્ક કરો. જરૂરી ખાતાં સુરક્ષિત કરો."
          ]
        ]
      ]
    }
  }
};

export function getEmergencyHelpCopy(language) {
  return HELP[language] || HELP.en;
}

const adultFirstSteps = {
  en: [
    'If you feel unsafe, move somewhere safer or use a trusted device to get help.',
    'If it is safe, save dates, account links and transaction references. Keep private images private.',
    'If money was taken, contact your bank through its official number. If you are under 18, tell a trusted adult.',
  ],
  hi: [
    'अगर आप असुरक्षित महसूस करें, तो सुरक्षित जगह जाएँ या भरोसेमंद डिवाइस से मदद लें।',
    'सुरक्षित हो तो तारीखें, खाते के लिंक और लेनदेन की जानकारी सँभालें। निजी तस्वीरें आगे न भेजें।',
    'पैसे गए हों तो बैंक के आधिकारिक नंबर पर संपर्क करें। अगर आप 18 साल से कम हैं, तो किसी भरोसेमंद बड़े को बताएँ।',
  ],
  gu: [
    'અસલામતી લાગે તો સલામત જગ્યાએ જાઓ અથવા વિશ્વાસુ ડિવાઇસથી મદદ લો.',
    'સલામત હોય તો તારીખો, ખાતાની લિંક્સ અને વ્યવહારની વિગતો સાચવો. ખાનગી તસવીરો આગળ ન મોકલો.',
    'પૈસા ગયા હોય તો બેંકના સત્તાવાર નંબર પર સંપર્ક કરો. તમારી ઉંમર 18 વર્ષથી ઓછી હોય તો વિશ્વાસુ વડીલને જણાવો.',
  ],
};

export function emergencyContent(language, audience) {
  const copy = getEmergencyHelpCopy(language);
  const [defaultIntro, [defaultSteps, ...incidents]] = copy.modules[audience === 'adults' ? 'women' : audience];
  const [intro, ...steps] = audience === 'adults'
    ? adultFirstSteps[language] || adultFirstSteps.en
    : [defaultIntro, ...defaultSteps];
  const numbers = [
    ['112', copy.danger, copy.dangerBody],
    ['1930', copy.fraud, copy.fraudBody],
  ];
  if (['kids', 'adults'].includes(audience)) numbers.push(['1098', copy.kids, copy.kidsBody]);
  if (['women', 'adults'].includes(audience)) numbers.push(['181', copy.women, copy.womenBody]);
  const contacts = numbers.map(([number, label, body]) =>
    `${number.split('').join(' ')}. ${label}. ${body}`);
  const narration = [copy.title, intro, ...contacts, ...steps].join('. ');
  return { copy, intro, steps, numbers, incidents, narration };
}
