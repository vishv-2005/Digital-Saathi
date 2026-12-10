/**
 * Curated fictional claims and evidence cards for "Fake or Real?" (Phase 6 Media Literacy).
 * Neutral, non-political, clearly labeled as fictional practice material.
 * Covers all 4 classifications: supported, contradicted, misleading, insufficient-evidence.
 */

export const FACT_CHECK_CLASSIFICATIONS = [
  'supported',
  'contradicted',
  'misleading',
  'insufficient-evidence',
];

export const SHARING_ACTIONS = [
  'do-not-share-unverified',
  'do-not-share-false',
  'verify-further',
  'share-with-context',
];

export const STOP_CHECKLIST_STEPS = [
  {
    id: 'stop',
    labels: {
      en: 'STOP — Pause before forwarding any message.',
      hi: 'रुकें (STOP) — किसी भी संदेश को आगे भेजने से पहले ठहरें।',
      gu: 'થોભો (STOP) — કોઈપણ મેસેજ આગળ મોકલતા પહેલા વિચારો.',
    },
  },
  {
    id: 'source',
    labels: {
      en: 'SOURCE — Who originally published this?',
      hi: 'स्रोत (SOURCE) — इसे मूल रूप से किसने जारी किया?',
      gu: 'સ્રોત (SOURCE) — આ મૂળ રીતે કોણે પ્રકાશિત કર્યું?',
    },
  },
  {
    id: 'date',
    labels: {
      en: 'DATE — Is the date current and accurate?',
      hi: 'तारीख (DATE) — क्या तारीख ताज़ा और सही है?',
      gu: 'તારીખ (DATE) — શું તારીખ હાલની અને સાચી છે?',
    },
  },
  {
    id: 'evidence',
    labels: {
      en: 'EVIDENCE — What reliable evidence supports the claim?',
      hi: 'सबूत (EVIDENCE) — दावे के समर्थन में क्या पक्का सबूत है?',
      gu: 'પુરાવો (EVIDENCE) — દાવાના સમર્થનમાં કયો વિશ્વસનીય પુરાવો છે?',
    },
  },
  {
    id: 'context',
    labels: {
      en: 'CONTEXT — Is any important condition or detail missing?',
      hi: 'संदर्भ (CONTEXT) — क्या कोई ज़रूरी शर्त या बात छिपी है?',
      gu: 'સંદર્ભ (CONTEXT) — શું કોઈ મહત્વની શરત કે વિગત ખૂટે છે?',
    },
  },
  {
    id: 'verify',
    labels: {
      en: 'VERIFY — Can an independent primary source confirm it?',
      hi: 'जांच (VERIFY) — क्या कोई स्वतंत्र विश्वसनीय स्रोत इसकी पुष्टि करता है?',
      gu: 'ચકાસણી (VERIFY) — શું કોઈ સ્વતંત્ર વિશ્વસનીય સ્રોત તેની પુષ્ટિ કરે છે?',
    },
  },
];

export const FACT_CHECK_CLAIMS = [
  {
    id: 'fc-01-community-camp',
    moduleId: 'fake-or-real',
    objectiveId: 'P6-FC-01',
    lessonId: 'elderly-search-misinfo-03',
    classification: 'supported',
    recommendedSharingAction: 'share-with-context',
    isFictional: true,
    scenarioVersion: 1,
    educationalSources: ['unesco-mil'],
    evidence: [
      {
        id: 'ev-01-source',
        type: 'source',
        stance: 'supports',
        translations: {
          en: {
            title: 'Original Source',
            detail: 'Published on the fictional "Sunrise Senior Center" official notice board and community newsletter.',
          },
          hi: {
            title: 'मूल स्रोत',
            detail: 'काल्पनिक "सनराइज सीनियर सेंटर" के आधिकारिक सूचना पट्ट और न्यूज़लेटर में प्रकाशित।',
          },
          gu: {
            title: 'મૂળ સ્રોત',
            detail: 'કાલ્પનિક "સનરાઇઝ સિનિયર સેન્ટર" ના સત્તાવાર નોટિસ બોર્ડ અને ન્યૂઝલેટરમાં પ્રકાશિત.',
          },
        },
      },
      {
        id: 'ev-01-date',
        type: 'date',
        stance: 'supports',
        translations: {
          en: {
            title: 'Date Check',
            detail: 'Dated this week for Saturday morning 9:00 AM–12:00 PM at the Community Hall.',
          },
          hi: {
            title: 'तारीख जांच',
            detail: 'इस सप्ताह की तारीख है — शनिवार सुबह 9:00 से 12:00 बजे सामुदायिक भवन में।',
          },
          gu: {
            title: 'તારીખ તપાસ',
            detail: 'આ અઠવાડિયાની તારીખ છે — શનિવાર સવારે 9:00 થી 12:00 વાગ્યે કોમ્યુનિટી હોલમાં.',
          },
        },
      },
      {
        id: 'ev-01-verify',
        type: 'verification',
        stance: 'supports',
        translations: {
          en: {
            title: 'Independent Confirmation',
            detail: 'Two independent community organizers and the center’s printed bulletin confirm the exact time and free eye check-up.',
          },
          hi: {
            title: 'स्वतंत्र पुष्टि',
            detail: 'दो अलग आयोजकों और केंद्र के मुद्रित बुलेटिन में यही समय और मुफ्त नेत्र जांच की पुष्टि है।',
          },
          gu: {
            title: 'સ્વતંત્ર પુષ્ટિ',
            detail: 'બે સ્વતંત્ર આયોજકો અને કેન્દ્રના પ્રિન્ટેડ બુલેટિનમાં આ જ સમય અને મફત આંખ તપાસની પુષ્ટિ છે.',
          },
        },
      },
    ],
    translations: {
      en: {
        senderLabel: 'Fictional Neighborhood Group',
        claimTitle: 'Free Senior Eye Check-up Camp This Saturday',
        claimText: 'Sunrise Senior Center is hosting a free eye check-up camp this Saturday, 9 AM to 12 PM at the Community Hall.',
        explanation: 'Supported by evidence! The original source, current date, and independent confirmation all match.',
        hint: 'Check all three evidence cards: source, date, and independent confirmation.',
      },
      hi: {
        senderLabel: 'काल्पनिक मोहल्ला समूह',
        claimTitle: 'इस शनिवार मुफ्त वरिष्ठ नेत्र जांच शिविर',
        claimText: 'सनराइज सीनियर सेंटर इस शनिवार सुबह 9 से 12 बजे तक सामुदायिक भवन में मुफ्त नेत्र जांच शिविर लगा रहा है।',
        explanation: 'सबूत से समर्थित! मूल स्रोत, ताज़ा तारीख और स्वतंत्र पुष्टि सभी मेल खाते हैं।',
        hint: 'तीनों सबूत कार्ड देखें: स्रोत, तारीख और स्वतंत्र पुष्टि।',
      },
      gu: {
        senderLabel: 'કાલ્પનિક સોસાયટી ગ્રુપ',
        claimTitle: 'આ શનિવારે મફત વરિષ્ઠ આંખ તપાસ કેમ્પ',
        claimText: 'સનરાઇઝ સિનિયર સેન્ટર આ શનિવારે સવારે 9 થી 12 કોમ્યુનિટી હોલમાં મફત આંખ તપાસ કેમ્પ યોજી રહ્યું છે.',
        explanation: 'પુરાવા દ્વારા સમર્થિત! મૂળ સ્રોત, હાલની તારીખ અને સ્વતંત્ર પુષ્ટિ બધું મેળ ખાય છે.',
        hint: 'ત્રણેય પુરાવા કાર્ડ જુઓ: સ્રોત, તારીખ અને સ્વતંત્ર પુષ્ટિ.',
      },
    },
  },
  {
    id: 'fc-02-old-event',
    moduleId: 'fake-or-real',
    objectiveId: 'P6-FC-02',
    lessonId: 'elderly-search-misinfo-03',
    classification: 'misleading',
    recommendedSharingAction: 'do-not-share-unverified',
    isFictional: true,
    scenarioVersion: 1,
    educationalSources: ['unesco-mil'],
    evidence: [
      {
        id: 'ev-02-date',
        type: 'date',
        stance: 'contradicts',
        translations: {
          en: {
            title: 'Original Date Check',
            detail: 'The poster is from 2 years ago (2024), even though the message says "Today only!"',
          },
          hi: {
            title: 'मूल तारीख जांच',
            detail: 'पोस्टर 2 साल पुराना (2024) है, जबकि संदेश में लिखा है "केवल आज!"',
          },
          gu: {
            title: 'મૂળ તારીખ તપાસ',
            detail: 'પોસ્ટર 2 વર્ષ જૂનું (2024) છે, ભલે મેસેજમાં લખ્યું હોય "ફક્ત આજે જ!"',
          },
        },
      },
      {
        id: 'ev-02-context',
        type: 'context',
        stance: 'neutral',
        translations: {
          en: {
            title: 'Missing Context',
            detail: 'The event did happen once in the past, but forwarding it now sends people to a closed hall.',
          },
          hi: {
            title: 'छूटा हुआ संदर्भ',
            detail: 'यह कार्यक्रम दो साल पहले हुआ था, पर अब भेजने से लोग बंद हॉल पर जाएंगे।',
          },
          gu: {
            title: 'ખૂટતો સંદર્ભ',
            detail: 'આ કાર્યક્રમ બે વર્ષ પહેલાં થયો હતો, પણ અત્યારે મોકલવાથી લોકો બંધ હોલ પર જશે.',
          },
        },
      },
    ],
    translations: {
      en: {
        senderLabel: 'Forwarded Many Times',
        claimTitle: 'Old Park Yoga Event Shared as "Today Only"',
        claimText: '"Urgent: Free Yoga & Breakfast at Lotus Park Today Only! Forward to all elders!"',
        explanation: 'Misleading / Out of Context! The event was real two years ago, but sharing it as "Today Only" misleads people.',
        hint: 'Look closely at the Date card — when did this event actually happen?',
      },
      hi: {
        senderLabel: 'कई बार फॉरवर्ड किया गया',
        claimTitle: 'पुराने पार्क योग कार्यक्रम को "केवल आज" बताकर भेजना',
        claimText: '"तुरंत: आज केवल लोटस पार्क में मुफ्त योग और नाश्ता! सभी बुजुर्गों को भेजें!"',
        explanation: 'भ्रामक / संदर्भ से बाहर! यह कार्यक्रम दो साल पहले हुआ था, आज का बताकर भेजना गलत है।',
        hint: 'तारीख कार्ड ध्यान से देखें — यह कार्यक्रम असल में कब हुआ था?',
      },
      gu: {
        senderLabel: 'ઘણી વાર ફોરવર્ડ થયેલ',
        claimTitle: 'જૂના પાર્ક યોગ કાર્યક્રમને "ફક્ત આજે" કહીને શેર કરવો',
        claimText: '"તાત્કાલિક: આજે ફક્ત લોટસ પાર્કમાં મફત યોગ અને નાસ્તો! બધા વડીલોને મોકલો!"',
        explanation: 'ભ્રામક / સંદર્ભ વિનાનું! આ કાર્યક્રમ બે વર્ષ પહેલાં થયો હતો, આજનો ગણાવીને મોકલવો ખોટું છે.',
        hint: 'તારીખ કાર્ડ ધ્યાનથી જુઓ — આ કાર્યક્રમ ખરેખર ક્યારે થયો હતો?',
      },
    },
  },
  {
    id: 'fc-03-contradicted-grant',
    moduleId: 'fake-or-real',
    objectiveId: 'P6-FC-03',
    lessonId: 'elderly-search-misinfo-03',
    classification: 'contradicted',
    recommendedSharingAction: 'do-not-share-false',
    isFictional: true,
    scenarioVersion: 1,
    educationalSources: ['pib-fact-check', 'i4c-1930'],
    evidence: [
      {
        id: 'ev-03-source',
        type: 'source',
        stance: 'contradicts',
        translations: {
          en: {
            title: 'Official Clarification',
            detail: 'A fictional official notice states NO ₹15,000 bonus is given for filling a WhatsApp form, and official schemes never ask for a registration fee.',
          },
          hi: {
            title: 'आधिकारिक स्पष्टीकरण',
            detail: 'काल्पनिक आधिकारिक सूचना बताती है कि किसी व्हाट्सएप फॉर्म से ₹15,000 बोनस नहीं मिलता और न ही कोई शुल्क लगता है।',
          },
          gu: {
            title: 'સત્તાવાર સ્પષ્ટતા',
            detail: 'કાલ્પનિક સત્તાવાર નોટિસ જણાવે છે કે કોઈ વોટ્સએપ ફોર્મ ભરવાથી ₹15,000 બોનસ મળતું નથી અને કોઈ ફી નથી.',
          },
        },
      },
      {
        id: 'ev-03-verify',
        type: 'verification',
        stance: 'contradicts',
        translations: {
          en: {
            title: 'Scope of Fact-Checking',
            detail: 'For real Union Government scheme claims, PIB Fact Check (factcheck.pib.gov.in) verifies against official ministry records.',
          },
          hi: {
            title: 'फैक्ट-चेक का दायरा',
            detail: 'असली केंद्र सरकार की योजनाओं के दावों के लिए PIB Fact Check (factcheck.pib.gov.in) आधिकारिक मंत्रालय रिकॉर्ड से जांचता है।',
          },
          gu: {
            title: 'ફેક્ટ-ચેકનો વ્યાપ',
            detail: 'સાચી કેન્દ્ર સરકારની યોજનાના દાવાઓ માટે PIB Fact Check (factcheck.pib.gov.in) સત્તાવાર મંત્રાલયના રેકોર્ડથી તપાસે છે.',
          },
        },
      },
    ],
    translations: {
      en: {
        senderLabel: 'Unknown Forward',
        claimTitle: 'Fake ₹15,000 Senior Bonus Form',
        claimText: '"Every senior citizen gets ₹15,000 bonus today! Fill your bank details on example.invalid/bonus-demo"',
        explanation: 'Contradicted by evidence! Official clarification confirms this scheme is fake and never requests bank details or fees.',
        hint: 'Check the Official Clarification card — does the scheme exist?',
      },
      hi: {
        senderLabel: 'अनजान फॉरवर्ड',
        claimTitle: 'नकली ₹15,000 वरिष्ठ बोनस फॉर्म',
        claimText: '"हर वरिष्ठ नागरिक को आज ₹15,000 बोनस! example.invalid/bonus-demo पर बैंक विवरण भरें"',
        explanation: 'सबूत से खंडित (झूठा)! आधिकारिक स्पष्टीकरण बताता है कि ऐसी कोई योजना नहीं है।',
        hint: 'आधिकारिक स्पष्टीकरण कार्ड देखें — क्या ऐसी कोई योजना है?',
      },
      gu: {
        senderLabel: 'અજાણ્યું ફોરવર્ડ',
        claimTitle: 'નકલી ₹15,000 વરિષ્ઠ બોનસ ફોર્મ',
        claimText: '"દરેક વરિષ્ઠ નાગરિકને આજે ₹15,000 બોનસ! example.invalid/bonus-demo પર બેંક વિગત ભરો"',
        explanation: 'પુરાવા દ્વારા ખંડિત (ખોટું)! સત્તાવાર સ્પષ્ટતા મુજબ આવી કોઈ યોજના નથી.',
        hint: 'સત્તાવાર સ્પષ્ટતા કાર્ડ જુઓ — શું આવી કોઈ યોજના અસ્તિત્વમાં છે?',
      },
    },
  },
  {
    id: 'fc-04-insufficient-evidence',
    moduleId: 'fake-or-real',
    objectiveId: 'P6-FC-04',
    lessonId: 'elderly-search-misinfo-03',
    classification: 'insufficient-evidence',
    recommendedSharingAction: 'do-not-share-unverified',
    isFictional: true,
    scenarioVersion: 1,
    educationalSources: ['unesco-mil'],
    evidence: [
      {
        id: 'ev-04-source',
        type: 'source',
        stance: 'neutral',
        translations: {
          en: {
            title: 'Source Missing',
            detail: 'The message names no reporter, no hospital, and no official municipal notice.',
          },
          hi: {
            title: 'स्रोत अनुपस्थित',
            detail: 'संदेश में न किसी रिपोर्टर का नाम है, न अस्पताल का, और न ही नगरपालिका की सूचना।',
          },
          gu: {
            title: 'સ્રોત ગાયબ છે',
            detail: 'મેસેજમાં ન તો કોઈ રિપોર્ટરનું નામ છે, ન હોસ્પિટલનું, કે ન નગરપાલિકાની નોટિસ.',
          },
        },
      },
      {
        id: 'ev-04-missing',
        type: 'missing',
        stance: 'neutral',
        translations: {
          en: {
            title: 'Verification Not Yet Available',
            detail: 'Neither an official confirmation nor a denial has been published yet. We cannot prove it true OR false yet.',
          },
          hi: {
            title: 'पुष्टि अभी उपलब्ध नहीं',
            detail: 'अभी तक न तो कोई आधिकारिक पुष्टि आई है और न ही खंडन। इसलिए इसे अभी सच या झूठ नहीं कहा जा सकता।',
          },
          gu: {
            title: 'ચકાસણી હજુ ઉપલબ્ધ નથી',
            detail: 'હજુ સુધી ન તો કોઈ સત્તાવાર પુષ્ટિ આવી છે કે ન રદિયો. તેથી તેને સાચું કે ખોટું કહી શકાય નહીં.',
          },
        },
      },
    ],
    translations: {
      en: {
        senderLabel: 'Unverified Neighborhood Rumor',
        claimTitle: 'Unconfirmed Bus Route Change Rumor',
        claimText: '"Heard that Route 12 bus stop is moving tomorrow morning. Pass it on!"',
        explanation: 'Not Enough Evidence! When source and confirmation are missing, do not guess True or False — and do not forward it.',
        hint: 'When evidence is missing on both sides, which category fits best?',
      },
      hi: {
        senderLabel: 'असत्यापित मोहल्ला अफवाह',
        claimTitle: 'बस रूट बदलने की अपुष्ट खबर',
        claimText: '"सुना है कि कल सुबह रूट 12 बस स्टॉप बदल रहा है। सबको भेजें!"',
        explanation: 'पर्याप्त सबूत नहीं! जब स्रोत और पुष्टि न हो, तो सच या झूठ न मानें और आगे न भेजें।',
        hint: 'जब दोनों तरफ पक्का सबूत न हो, तो कौन-सी श्रेणी सही है?',
      },
      gu: {
        senderLabel: 'અચકાસાયેલ અફવા',
        claimTitle: 'બસ રૂટ બદલાવાની અપુષ્ટ વાત',
        claimText: '"સાંભળ્યું છે કે કાલે સવારે રૂટ 12 બસ સ્ટોપ બદલાય છે. બધાને મોકલો!"',
        explanation: 'પૂરતો પુરાવો નથી! જ્યારે સ્રોત અને પુષ્ટિ ન હોય, ત્યારે સાચું કે ખોટું ન ધારો અને આગળ ન મોકલો.',
        hint: 'જ્યારે બંને બાજુ પૂરતો પુરાવો ન હોય, ત્યારે કઈ શ્રેણી યોગ્ય છે?',
      },
    },
  },
];
