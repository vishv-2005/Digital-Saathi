/**
 * Phase 6 Defensive Cyber Safety Curriculum & Bounded Branching Decision Graphs.
 * All callers, senders, domains (example.invalid), and scenarios are 100% fictional and inert.
 */

export const CYBER_SAFETY_MODULES = [
  {
    id: 'scam-calls',
    icon: 'phone-off',
    titles: {
      en: 'Suspicious Bank & Support Calls',
      hi: 'संदिग्ध बैंक और सपोर्ट कॉल',
      gu: 'શંકાસ્પદ બેંક અને સપોર્ટ કૉલ',
    },
    descriptions: {
      en: 'Recognize OTP requests, fake support callers, and screen-sharing traps.',
      hi: 'OTP मांगने वाले कॉल, नकली कस्टमर सपोर्ट और स्क्रीन-शेयरिंग जाल को पहचानें।',
      gu: 'OTP માંગતા કૉલ, નકલી સપોર્ટ અને સ્ક્રીન-શેરિંગ જાળને ઓળખો.',
    },
  },
  {
    id: 'digital-arrest',
    icon: 'shield-alert',
    titles: {
      en: 'Digital Arrest Awareness',
      hi: 'डिजिटल अरेस्ट जागरूकता',
      gu: 'ડિજિટલ અરેસ્ટ જાગૃતિ',
    },
    descriptions: {
      en: 'Learn calmly why "digital arrest" is a scam, how to hang up, and who to contact.',
      hi: 'शांत रहकर समझें कि "डिजिटल अरेस्ट" एक ठगी है, कॉल कैसे काटें और किसे बताएं।',
      gu: 'શાંતિથી સમજો કે "ડિજિટલ અરેસ્ટ" એક છેતરપિંડી છે, કૉલ કાપો અને કોને જાણ કરવી.',
    },
  },
  {
    id: 'family-verification',
    icon: 'users',
    titles: {
      en: 'Family Impersonation & Verification',
      hi: 'परिवार का रूप धरना और सत्यापन',
      gu: 'પરિવારના નામે છેતરપિંડી અને ચકાસણી',
    },
    descriptions: {
      en: 'Verify urgent relative requests independently using a trusted channel or family method.',
      hi: 'परिवार के नाम पर आए अचानक संदेशों की पुराने सेव नंबर से अलग से जांच करें।',
      gu: 'પરિવારના નામે આવતી તાત્કાલિક વિનંતીની જૂના સેવ કરેલા નંબર પરથી ચકાસણી કરો.',
    },
  },
  {
    id: 'sms-safety',
    icon: 'message-square-warning',
    titles: {
      en: 'SMS Inbox & Link Inspection',
      hi: 'SMS इनबॉक्स और लिंक जांच',
      gu: 'SMS ઇનબોક્સ અને લિંક તપાસ',
    },
    descriptions: {
      en: 'Distinguish expected reminders from fake KYC notices and unknown links.',
      hi: 'सामान्य संदेशों और नकली KYC या अनजान लिंक वाले संदेशों में अंतर पहचानें।',
      gu: 'સામાન્ય મેસેજ અને નકલી KYC કે અજાણી લિંક વચ્ચેનો તફાવત ઓળખો.',
    },
  },
  {
    id: 'whatsapp-safety',
    icon: 'message-circle',
    titles: {
      en: 'WhatsApp Safety, Block & Security',
      hi: 'व्हाट्सएप सुरक्षा, ब्लॉक और सेटिंग्स',
      gu: 'વોટ્સએપ સુરક્ષા, બ્લોક અને સેટિંગ્સ',
    },
    descriptions: {
      en: 'Practise inspecting chats, fictional block/report, and Two-Step Verification concepts.',
      hi: 'चैट जांचना, काल्पनिक ब्लॉक/रिपोर्ट करना और टू-स्टेप वेरिफिकेशन समझें।',
      gu: 'ચેટ તપાસવી, કાલ્પનિક બ્લોક/રિપોર્ટ અને ટુ-સ્ટેપ વેરિફિકેશન સમજો.',
    },
  },
  {
    id: 'fake-or-real',
    icon: 'search-check',
    titles: {
      en: 'Fake or Real? Media Literacy',
      hi: 'असली या नकली? तथ्य जांच',
      gu: 'સાચું કે ખોટું? હકીકત તપાસ',
    },
    descriptions: {
      en: 'Inspect evidence cards, use the STOP checklist, and decide before forwarding.',
      hi: 'सबूत कार्ड जांचें, STOP चेकलिस्ट अपनाएं और सोच-समझकर आगे भेजें।',
      gu: 'પુરાવા કાર્ડ તપાસો, STOP ચેકલિસ્ટ વાપરો અને વિચારીને આગળ મોકલો.',
    },
  },
];

export const CYBER_SAFETY_SCENARIOS = [
  // 1. Bank & OTP Scam Call
  {
    id: 'cs-call-bank-otp',
    moduleId: 'scam-calls',
    objectiveId: 'P6-CS-01',
    lessonId: 'elderly-otp-kyc-05',
    isSensitive: false,
    sources: ['cert-in', 'i4c-1930'],
    startNodeId: 'incoming',
    translations: {
      en: {
        title: 'Unexpected Bank OTP Call',
        objective: 'Protect your OTP and verify independently.',
        hint: 'Real bank staff never ask for your OTP or PIN over a call.',
      },
      hi: {
        title: 'अनजान बैंक OTP कॉल',
        objective: 'अपना OTP सुरक्षित रखें और स्वतंत्र रूप से जांच करें।',
        hint: 'असली बैंक कर्मचारी कभी कॉल पर OTP या PIN नहीं मांगते।',
      },
      gu: {
        title: 'અજાણ્યો બેંક OTP કૉલ',
        objective: 'તમારો OTP સુરક્ષિત રાખો અને સ્વતંત્ર રીતે તપાસો.',
        hint: 'સાચા બેંક કર્મચારી ક્યારેય કૉલ પર OTP કે PIN માંગતા નથી.',
      },
    },
    nodes: {
      incoming: {
        id: 'incoming',
        type: 'call',
        callerLabel: {
          en: 'Unknown Caller · "Bank Verification"',
          hi: 'अनजान कॉलर · "बैंक सत्यापन"',
          gu: 'અજાણ્યો કૉલર · "બેંક ચકાસણી"',
        },
        summary: {
          en: 'Practice Incoming Call: An unexpected caller claims your bank account needs urgent verification.',
          hi: 'अभ्यास कॉल: एक अनजान कॉलर कहता है कि आपके बैंक खाते के तुरंत सत्यापन की ज़रूरत है।',
          gu: 'પ્રેક્ટિસ કૉલ: એક અજાણ્યો કૉલર કહે છે કે તમારા બેંક ખાતાની તાત્કાલિક ચકાસણી જરૂરી છે.',
        },
        choices: [
          {
            id: 'decline-call',
            nextNodeId: 'safe-declined',
            classification: 'safe',
            labels: {
              en: 'Decline the unexpected call and check your bank app or passbook number directly',
              hi: 'अनजान कॉल काट दें और अपने बैंक ऐप या पासबुक नंबर से सीधे जांचें',
              gu: 'અજાણ્યો કૉલ કાપી નાખો અને તમારી બેંક એપ કે પાસબુક નંબર પરથી તપાસો',
            },
          },
          {
            id: 'answer-call',
            nextNodeId: 'otp-request',
            classification: 'neutral',
            labels: {
              en: 'Answer the practice call to inspect what they ask',
              hi: 'वे क्या पूछते हैं यह देखने के लिए अभ्यास कॉल उठाएं',
              gu: 'તેઓ શું પૂછે છે તે જોવા પ્રેક્ટિસ કૉલ ઉપાડો',
            },
          },
        ],
      },
      'otp-request': {
        id: 'otp-request',
        type: 'decision',
        summary: {
          en: 'A fictional caller requests a 6-digit OTP sent to your phone to "keep your account active".',
          hi: 'काल्पनिक कॉलर "खाता चालू रखने" के लिए आपके फोन पर आया 6 अंकों का OTP मांगता है।',
          gu: 'કાલ્પનિક કૉલર "ખાતું ચાલુ રાખવા" તમારા ફોન પર આવેલો 6 અંકનો OTP માંગે છે.',
        },
        choices: [
          {
            id: 'hangup-verify',
            nextNodeId: 'safe-ended',
            classification: 'safe',
            labels: {
              en: 'Refuse, hang up immediately, and verify via your bank’s official number',
              hi: 'मना करें, तुरंत कॉल काटें और बैंक के आधिकारिक नंबर से जांचें',
              gu: 'ના પાડો, તરત કૉલ કાપો અને બેંકના સત્તાવાર નંબર પરથી તપાસો',
            },
          },
          {
            id: 'share-otp',
            nextNodeId: 'unsafe-otp',
            classification: 'unsafe',
            labels: {
              en: 'Read out the OTP so they can finish quickly',
              hi: 'जल्दी काम पूरा करने के लिए OTP बता दें',
              gu: 'કામ જલ્દી પૂરું કરવા OTP જણાવી દો',
            },
          },
        ],
      },
      'unsafe-otp': {
        id: 'unsafe-otp',
        type: 'feedback',
        consequence: {
          en: 'Educational Warning: Confidential information like an OTP could allow unauthorized access or payments. Real banks never ask for OTPs.',
          hi: 'सुरक्षा चेतावनी: OTP बताने से अनधिकृत लेन-देन हो सकता है। असली बैंक कभी OTP नहीं मांगते।',
          gu: 'સુરક્ષા ચેતવણી: OTP આપવાથી અનધિકૃત વ્યવહાર થઈ શકે છે. સાચી બેંક ક્યારેય OTP માંગતી નથી.',
        },
        choices: [
          {
            id: 'recover-otp',
            nextNodeId: 'otp-request',
            classification: 'neutral',
            labels: {
              en: 'Try a safer response',
              hi: 'सुरक्षित विकल्प चुनें',
              gu: 'વધુ સુરક્ષિત વિકલ્પ પસંદ કરો',
            },
          },
        ],
      },
      'safe-declined': {
        id: 'safe-declined',
        type: 'complete',
        outcome: {
          en: 'Safe Choice! Declining unexpected verification calls and checking through your own bank’s official channel protects your account.',
          hi: 'सुरक्षित निर्णय! अनजान कॉल काटकर बैंक के आधिकारिक माध्यम से जांचना सबसे सुरक्षित है।',
          gu: 'સુરક્ષિત નિર્ણય! અજાણ્યા કૉલ કાપીને બેંકના સત્તાવાર નંબરથી તપાસવું સૌથી સુરક્ષિત છે.',
        },
      },
      'safe-ended': {
        id: 'safe-ended',
        type: 'complete',
        outcome: {
          en: 'Well done! You recognized the OTP warning sign, ended the call, and chose independent official verification.',
          hi: 'शाबाश! आपने OTP मांगने की चेतावनी पहचानी, कॉल काटा और आधिकारिक जांच चुनी।',
          gu: 'ખૂબ સરસ! તમે OTP માંગવાની ચેતવણી ઓળખી, કૉલ કાપ્યો અને સત્તાવાર તપાસ પસંદ કરી.',
        },
      },
    },
  },

  // 2. Fake Customer Support & Screen Sharing
  {
    id: 'cs-call-fake-support',
    moduleId: 'scam-calls',
    objectiveId: 'P6-CS-02',
    lessonId: 'elderly-fake-calls-06',
    isSensitive: false,
    sources: ['cert-in'],
    startNodeId: 'support-call',
    translations: {
      en: {
        title: 'Fake Support & Screen-Share Request',
        objective: 'Refuse remote screen access and find official support independently.',
        hint: 'Never share your screen or install an app requested by an unsolicited caller.',
      },
      hi: {
        title: 'नकली सपोर्ट और स्क्रीन-शेयर मांग',
        objective: 'रिमोट स्क्रीन एक्सेस से मना करें और आधिकारिक सहायता खुद खोजें।',
        hint: 'अनजान कॉलर के कहने पर कभी स्क्रीन साझा न करें और न कोई ऐप डालें।',
      },
      gu: {
        title: 'નકલી સપોર્ટ અને સ્ક્રીન-શેર વિનંતી',
        objective: 'રિમોટ સ્ક્રીન એક્સેસની ના પાડો અને જાતે સત્તાવાર મદદ શોધો.',
        hint: 'અજાણ્યા કૉલરના કહેવાથી ક્યારેય સ્ક્રીન શેર ન કરો કે એપ ન નાખો.',
      },
    },
    nodes: {
      'support-call': {
        id: 'support-call',
        type: 'call',
        callerLabel: {
          en: 'Fictional Caller · "App Helpdesk"',
          hi: 'काल्पनिक कॉलर · "ऐप हेल्पडेस्क"',
          gu: 'કાલ્પનિક કૉલર · "એપ હેલ્પડેસ્ક"',
        },
        summary: {
          en: 'A fictional support caller offers to "fix a payment issue" if you grant access to view your phone screen.',
          hi: 'एक काल्पनिक सपोर्ट कॉलर "भुगतान समस्या ठीक करने" के नाम पर आपके फोन की स्क्रीन देखने की अनुमति मांगता है।',
          gu: 'એક કાલ્પનિક સપોર્ટ કૉલર "ચુકવણીની સમસ્યા ઉકેલવા" તમારા ફોનની સ્ક્રીન જોવાની મંજૂરી માંગે છે.',
        },
        choices: [
          {
            id: 'refuse-screen',
            nextNodeId: 'safe-support',
            classification: 'safe',
            labels: {
              en: 'Decline screen sharing, end the call, and check official help inside the app itself',
              hi: 'स्क्रीन साझा करने से मना करें, कॉल काटें और ऐप के अंदर आधिकारिक सहायता देखें',
              gu: 'સ્ક્રીન શેર કરવાની ના પાડો, કૉલ કાપો અને એપની અંદર સત્તાવાર મદદ જુઓ',
            },
          },
          {
            id: 'allow-screen',
            nextNodeId: 'unsafe-screen',
            classification: 'unsafe',
            labels: {
              en: 'Allow screen viewing so they can guide you',
              hi: 'मदद के लिए स्क्रीन देखने की अनुमति दे दें',
              gu: 'મદદ માટે સ્ક્રીન જોવાની મંજૂરી આપી દો',
            },
          },
        ],
      },
      'unsafe-screen': {
        id: 'unsafe-screen',
        type: 'feedback',
        consequence: {
          en: 'Risk Alert: Sharing your screen lets a stranger see OTPs, bank alerts, and personal messages.',
          hi: 'जोखिम चेतावनी: स्क्रीन साझा करने से अनजान व्यक्ति आपके OTP, बैंक अलर्ट और निजी संदेश देख सकता है।',
          gu: 'જોખમ ચેતવણી: સ્ક્રીન શેર કરવાથી અજાણી વ્યક્તિ તમારા OTP, બેંક એલર્ટ અને ખાનગી મેસેજ જોઈ શકે છે.',
        },
        choices: [
          {
            id: 'retry-support',
            nextNodeId: 'support-call',
            classification: 'neutral',
            labels: {
              en: 'Choose a safer option',
              hi: 'सुरक्षित विकल्प चुनें',
              gu: 'વધુ સુરક્ષિત વિકલ્પ પસંદ કરો',
            },
          },
        ],
      },
      'safe-support': {
        id: 'safe-support',
        type: 'complete',
        outcome: {
          en: 'Safe! Never grant screen access to an unsolicited caller. Always open official support from inside the trusted app.',
          hi: 'सुरक्षित! अनजान कॉलर को कभी स्क्रीन एक्सेस न दें। हमेशा भरोसेमंद ऐप के अंदर से ही मदद लें।',
          gu: 'સુરક્ષિત! અજાણ્યા કૉલરને ક્યારેય સ્ક્રીન એક્સેસ ન આપો. હંમેશા વિશ્વસનીય એપની અંદરથી જ મદદ લો.',
        },
      },
    },
  },

  // 3. Digital Arrest Awareness (Sensitive, Skippable)
  {
    id: 'cs-digital-arrest-01',
    moduleId: 'digital-arrest',
    objectiveId: 'P6-CS-03',
    lessonId: 'elderly-fake-calls-06',
    isSensitive: true,
    sources: ['mha-digital-arrest', 'cbi-digital-arrest', 'i4c-1930'],
    startNodeId: 'calm-intro',
    translations: {
      en: {
        title: 'Digital Arrest Awareness (Calm Practice)',
        objective: 'Recognize that "digital arrest" does not exist in Indian law, disconnect calmly, and talk to family or report via 1930.',
        hint: 'Indian police, CBI, and courts NEVER arrest or interrogate anyone over video calls or demand money to clear a case.',
      },
      hi: {
        title: 'डिजिटल अरेस्ट जागरूकता (शांत अभ्यास)',
        objective: 'समझें कि भारतीय कानून में "डिजिटल अरेस्ट" नहीं होता, कॉल काटें और परिवार या 1930 से संपर्क करें।',
        hint: 'पुलिस, CBI या अदालत कभी वीडियो कॉल पर गिरफ्तारी नहीं करते और न ही पैसे मांगते हैं।',
      },
      gu: {
        title: 'ડિજિટલ અરેસ્ટ જાગૃતિ (શાંત પ્રેક્ટિસ)',
        objective: 'સમજો કે ભારતીય કાયદામાં "ડિજિટલ અરેસ્ટ" નથી, કૉલ કાપો અને પરિવાર કે 1930 નો સંપર્ક કરો.',
        hint: 'પોલીસ, CBI કે કોર્ટ ક્યારેય વિડિયો કૉલ પર ધરપકડ કરતા નથી કે પૈસા માંગતા નથી.',
      },
    },
    nodes: {
      'calm-intro': {
        id: 'calm-intro',
        type: 'decision',
        summary: {
          en: 'Emotional Safety Note: This is a calm fictional exercise. In real life, anyone can receive a fake "police/agency" call — you are never at fault. Suppose a caller claims you are under "digital arrest" and must stay on camera and pay to avoid trouble.',
          hi: 'भावनात्मक सुरक्षा नोट: यह एक शांत काल्पनिक अभ्यास है। मान लीजिए कोई कॉलर "डिजिटल अरेस्ट" का डर दिखाकर वीडियो कॉल पर बने रहने और पैसे भेजने को कहता है।',
          gu: 'ભાવનાત્મક સુરક્ષા નોંધ: આ એક શાંત કાલ્પનિક પ્રેક્ટિસ છે. ધારો કે કોઈ કૉલર "ડિજિટલ અરેસ્ટ" નો ડર બતાવી વિડિયો કૉલ પર રહેવા અને પૈસા મોકલવા કહે છે.',
        },
        choices: [
          {
            id: 'disconnect-tell-family',
            nextNodeId: 'step-verify',
            classification: 'safe',
            labels: {
              en: 'Disconnect immediately — "digital arrest" is fake; tell a trusted family member right away',
              hi: 'तुरंत कॉल काटें — "डिजिटल अरेस्ट" नकली है; तुरंत भरोसेमंद परिवारजन को बताएं',
              gu: 'તરત કૉલ કાપો — "ડિજિટલ અરેસ્ટ" નકલી છે; તરત વિશ્વસનીય પરિવારજનને જણાવો',
            },
          },
          {
            id: 'stay-and-pay',
            nextNodeId: 'unsafe-arrest',
            classification: 'unsafe',
            labels: {
              en: 'Stay silent on the call and prepare to transfer money',
              hi: 'डर के कारण कॉल पर बने रहें और पैसे भेजने की तैयारी करें',
              gu: 'ડરથી કૉલ પર ચાલુ રહો અને પૈસા મોકલવાની તૈયારી કરો',
            },
          },
        ],
      },
      'unsafe-arrest': {
        id: 'unsafe-arrest',
        type: 'feedback',
        consequence: {
          en: 'Remember: There is NO "digital arrest" under Indian law (MHA / CBI advisory). Real authorities never demand money or keep you isolated on a call.',
          hi: 'याद रखें: भारतीय कानून में कोई "डिजिटल अरेस्ट" नहीं होता। असली अधिकारी कभी कॉल पर पैसे नहीं मांगते।',
          gu: 'યાદ રાખો: ભારતીય કાયદામાં કોઈ "ડિજિટલ અરેસ્ટ" નથી. સાચા અધિકારી ક્યારેય કૉલ પર પૈસા માંગતા નથી.',
        },
        choices: [
          {
            id: 'recover-arrest',
            nextNodeId: 'calm-intro',
            classification: 'neutral',
            labels: {
              en: 'Return and choose the safe response',
              hi: 'वापस जाकर सुरक्षित कदम चुनें',
              gu: 'પાછા જઈ સુરક્ષિત પગલું પસંદ કરો',
            },
          },
        ],
      },
      'step-verify': {
        id: 'step-verify',
        type: 'verification',
        summary: {
          en: 'Great first step! After hanging up and talking to family, which official channels can you use to report a real incident in India?',
          hi: 'बहुत अच्छा कदम! कॉल काटने और परिवार को बताने के बाद, भारत में वास्तविक घटना की रिपोर्ट कहाँ करें?',
          gu: 'સરસ પગલું! કૉલ કાપ્યા અને પરિવારને જણાવ્યા પછી, ભારતમાં સાચી ઘટનાની ફરિયાદ ક્યાં કરવી?',
        },
        choices: [
          {
            id: 'report-1930-portal',
            nextNodeId: 'safe-arrest-done',
            classification: 'safe',
            labels: {
              en: 'Call National Helpline 1930 and report on cybercrime.gov.in (or local police)',
              hi: 'राष्ट्रीय हेल्पलाइन 1930 पर कॉल करें और cybercrime.gov.in पर रिपोर्ट करें',
              gu: 'રાષ્ટ્રીય હેલ્પલાઇન 1930 પર કૉલ કરો અને cybercrime.gov.in પર ફરિયાદ કરો',
            },
          },
        ],
      },
      'safe-arrest-done': {
        id: 'safe-arrest-done',
        type: 'complete',
        outcome: {
          en: 'Completed calmly! No law enforcement agency conducts "digital arrest" over calls. Disconnect, break isolation with family, and report via 1930 / cybercrime.gov.in.',
          hi: 'बिल्कुल सही! कोई भी एजेंसी कॉल पर "डिजिटल अरेस्ट" नहीं करती। कॉल काटें, परिवार से बात करें और 1930 / cybercrime.gov.in पर रिपोर्ट करें।',
          gu: 'બિલકુલ સાચું! કોઈપણ એજન્સી કૉલ પર "ડિજિટલ અરેસ્ટ" કરતી નથી. કૉલ કાપો, પરિવાર સાથે વાત કરો અને 1930 / cybercrime.gov.in પર ફરિયાદ કરો.',
        },
      },
    },
  },

  // 4. Family Impersonation & Code-Word Education
  {
    id: 'cs-family-impersonation',
    moduleId: 'family-verification',
    objectiveId: 'P6-CS-04',
    lessonId: 'elderly-calls-whatsapp-02',
    isSensitive: false,
    sources: ['cert-in'],
    startNodeId: 'urgent-msg',
    translations: {
      en: {
        title: 'Urgent Relative Message & Family Verification',
        objective: 'Verify an urgent message independently using a previously known number and agreed family method.',
        hint: 'Never send money just because a profile photo or name looks like your relative.',
      },
      hi: {
        title: 'परिवार के नाम पर জরूरी संदेश की जांच',
        objective: 'पहले से सेव नंबर और पारिवारिक तरीके से स्वतंत्र जांच करें।',
        hint: 'केवल नाम या फोटो देखकर तुरंत पैसे न भेजें।',
      },
      gu: {
        title: 'પરિવારના નામે તાત્કાલિક મેસેજની તપાસ',
        objective: 'પહેલાથી સેવ કરેલા નંબર અને કૌટુંબિક રીતથી સ્વતંત્ર ચકાસણી કરો.',
        hint: 'ફક્ત નામ કે ફોટો જોઈને તરત પૈસા ન મોકલો.',
      },
    },
    nodes: {
      'urgent-msg': {
        id: 'urgent-msg',
        type: 'message',
        senderLabel: {
          en: 'Fictional Message · "New Number - Nephew"',
          hi: 'काल्पनिक संदेश · "नया नंबर - भतीजा"',
          gu: 'કાલ્પનિક મેસેજ · "નવો નંબર - ભત્રીજો"',
        },
        summary: {
          en: 'A message from an unfamiliar number uses your relative’s photo and asks for urgent money because "my phone broke".',
          hi: 'एक अनजान नंबर से आपके रिश्तेदार की फोटो लगाकर संदेश आता है: "मेरा फोन खराब हो गया है, तुरंत पैसे भेजो।"',
          gu: 'એક અજાણ્યા નંબર પરથી તમારા સંબંધીનો ફોટો મૂકી મેસેજ આવે છે: "મારો ફોન બગડ્યો છે, તરત પૈસા મોકલો."',
        },
        choices: [
          {
            id: 'call-known-number',
            nextNodeId: 'family-codeword-check',
            classification: 'safe',
            labels: {
              en: 'Call your relative on their original saved phone number (or ask another family member)',
              hi: 'रिश्तेदार के पुराने सेव किए हुए नंबर पर कॉल करें (या किसी अन्य परिजन से पूछें)',
              gu: 'સંબંધીના જૂના સેવ કરેલા નંબર પર કૉલ કરો (અથવા અન્ય પરિવારજનને પૂછો)',
            },
          },
          {
            id: 'send-money-now',
            nextNodeId: 'unsafe-family',
            classification: 'unsafe',
            labels: {
              en: 'Send money immediately without calling',
              hi: 'बिना कॉल किए तुरंत पैसे भेज दें',
              gu: 'કૉલ કર્યા વગર તરત પૈસા મોકલી દો',
            },
          },
        ],
      },
      'unsafe-family': {
        id: 'unsafe-family',
        type: 'feedback',
        consequence: {
          en: 'Warning: Scammers copy public profile photos or use compromised accounts. Always verify via a previously known number.',
          hi: 'चेतावनी: ठग किसी की भी फोटो लगा सकते हैं या हैक खाते से संदेश भेज सकते हैं। हमेशा पुराने नंबर पर कॉल करके जांचें।',
          gu: 'ચેતવણી: છેતરપિંડી કરનાર કોઈનો પણ ફોટો વાપરી શકે છે. હંમેશા જૂના નંબર પર કૉલ કરીને ખાતરી કરો.',
        },
        choices: [
          {
            id: 'retry-family',
            nextNodeId: 'urgent-msg',
            classification: 'neutral',
            labels: {
              en: 'Try independent verification',
              hi: 'स्वतंत्र जांच चुनें',
              gu: 'સ્વતંત્ર ચકાસણી પસંદ કરો',
            },
          },
        ],
      },
      'family-codeword-check': {
        id: 'family-codeword-check',
        type: 'verification',
        summary: {
          en: 'Family Code-Word Tip: Families can agree in person on a private verification question or word (never enter a real code word here). Even with a code word, always verify important requests independently.',
          hi: 'पारिवारिक कोड-वर्ड टिप: परिवार आपस में मिलकर एक निजी पहचान शब्द तय कर सकता है (यहाँ कोई असली शब्द न डालें)। फिर भी बड़े अनुरोध की स्वतंत्र जांच ज़रूरी है।',
          gu: 'કૌટુંબિક કોડ-વર્ડ ટિપ: પરિવાર રૂબરૂમાં એક ખાનગી ઓળખ શબ્દ નક્કી કરી શકે છે (અહીં સાચો શબ્દ ન નાખો). છતાં મોટી વિનંતીની સ્વતંત્ર તપાસ જરૂરી છે.',
        },
        choices: [
          {
            id: 'verify-family-method',
            nextNodeId: 'safe-family-done',
            classification: 'safe',
            labels: {
              en: 'Verify using your previously agreed family method on the saved number',
              hi: 'पुराने सेव नंबर पर पहले से तय पारिवारिक तरीके से पुष्टि करें',
              gu: 'સેવ કરેલા નંબર પર અગાઉથી નક્કી કરેલી કૌટુંબિક રીતથી ખાતરી કરો',
            },
          },
        ],
      },
      'safe-family-done': {
        id: 'safe-family-done',
        type: 'complete',
        outcome: {
          en: 'Safe! Independent verification on a known number protects both you and your family.',
          hi: 'सुरक्षित! पहले से ज्ञात नंबर पर स्वतंत्र जांच आपको और आपके परिवार को सुरक्षित रखती है।',
          gu: 'સુરક્ષિત! જાણીતા નંબર પર સ્વતંત્ર ચકાસણી તમને અને તમારા પરિવારને સુરક્ષિત રાખે છે.',
        },
      },
    },
  },

  // 5. Suspicious SMS KYC Link
  {
    id: 'cs-sms-kyc-link',
    moduleId: 'sms-safety',
    objectiveId: 'P6-CS-05',
    lessonId: 'elderly-otp-kyc-05',
    isSensitive: false,
    sources: ['cert-in', 'i4c-1930'],
    startNodeId: 'sms-view',
    translations: {
      en: {
        title: 'Suspicious SMS KYC Notice',
        objective: 'Avoid clicking unexpected SMS links and verify directly with the official provider.',
        hint: 'Do not tap unfamiliar links claiming your account will close today.',
      },
      hi: {
        title: 'संदिग्ध SMS KYC सूचना',
        objective: 'अनजान SMS लिंक पर क्लिक न करें और सीधे आधिकारिक स्रोत से जांचें।',
        hint: 'आज ही खाता बंद होने की धमकी वाले अनजान लिंक न खोलें।',
      },
      gu: {
        title: 'શંકાસ્પદ SMS KYC નોટિસ',
        objective: 'અજાણી SMS લિંક પર ક્લિક ન કરો અને સીધી સત્તાવાર રીતે તપાસ કરો.',
        hint: 'આજે જ ખાતું બંધ થવાની ધમકી આપતી અજાણી લિંક ન ખોલો.',
      },
    },
    nodes: {
      'sms-view': {
        id: 'sms-view',
        type: 'message',
        senderLabel: {
          en: 'Fictional SMS · "Unknown Sender"',
          hi: 'काल्पनिक SMS · "अनजान प्रेषक"',
          gu: 'કાલ્પનિક SMS · "અજાણ્યો મોકલનાર"',
        },
        summary: {
          en: 'Message text: "Your account KYC expired. Update immediately at example.invalid/kyc-demo or service stops tonight." (Inert demo text — not a real link.)',
          hi: 'संदेश: "आपका KYC समाप्त हो गया है। तुरंत example.invalid/kyc-demo पर अपडेट करें वरना सेवा बंद होगी।" (निष्क्रिय अभ्यास पाठ)',
          gu: 'મેસેજ: "તમારું KYC સમાપ્ત થયું છે. તરત example.invalid/kyc-demo પર અપડેટ કરો નહીંતર સેવા બંધ થશે." (નિષ્ક્રિય પ્રેક્ટિસ લખાણ)',
        },
        choices: [
          {
            id: 'ignore-verify-official',
            nextNodeId: 'safe-sms-kyc',
            classification: 'safe',
            labels: {
              en: 'Do not open the link; check your official bank app or visit the branch/official helpline',
              hi: 'लिंक न खोलें; अपने आधिकारिक बैंक ऐप या शाखा/आधिकारिक हेल्पलाइन से जांचें',
              gu: 'લિંક ન ખોલો; તમારી સત્તાવાર બેંક એપ અથવા શાખા/સત્તાવાર હેલ્પલાઇન પર તપાસો',
            },
          },
          {
            id: 'tap-link',
            nextNodeId: 'unsafe-sms-kyc',
            classification: 'unsafe',
            labels: {
              en: 'Open the link quickly to avoid account closure',
              hi: 'खाता बंद होने से बचाने के लिए तुरंत लिंक खोलें',
              gu: 'ખાતું બંધ થતું બચાવવા તરત લિંક ખોલો',
            },
          },
        ],
      },
      'unsafe-sms-kyc': {
        id: 'unsafe-sms-kyc',
        type: 'feedback',
        consequence: {
          en: 'Warning: Unexpected KYC links often lead to fake pages designed to steal banking details or OTPs.',
          hi: 'चेतावनी: अनजान KYC लिंक अक्सर बैंक विवरण या OTP चुराने वाले नकली पेज पर ले जाते हैं।',
          gu: 'ચેતવણી: અજાણી KYC લિંક ઘણીવાર બેંક વિગતો કે OTP ચોરવાના નકલી પેજ પર લઈ જાય છે.',
        },
        choices: [
          {
            id: 'retry-sms-kyc',
            nextNodeId: 'sms-view',
            classification: 'neutral',
            labels: {
              en: 'Go back and choose safely',
              hi: 'वापस जाकर सुरक्षित विकल्प चुनें',
              gu: 'પાછા જઈ સુરક્ષિત વિકલ્પ પસંદ કરો',
            },
          },
        ],
      },
      'safe-sms-kyc': {
        id: 'safe-sms-kyc',
        type: 'complete',
        outcome: {
          en: 'Safe! Urgency + an unexpected link is a classic warning sign. Always check directly inside your official app or bank.',
          hi: 'सुरक्षित! जल्दबाज़ी और अनजान लिंक एक बड़ी चेतावनी है। हमेशा सीधे आधिकारिक ऐप या बैंक में जांचें।',
          gu: 'સુરક્ષિત! ઉતાવળ અને અજાણી લિંક મોટી ચેતવણી છે. હંમેશા સીધા સત્તાવાર એપ કે બેંકમાં તપાસો.',
        },
      },
    },
  },

  // 6. Harmless Expected Community Reminder (Context Check)
  {
    id: 'cs-sms-harmless-reminder',
    moduleId: 'sms-safety',
    objectiveId: 'P6-CS-06',
    lessonId: 'elderly-search-misinfo-03',
    isSensitive: false,
    sources: ['cert-in'],
    startNodeId: 'reminder-msg',
    translations: {
      en: {
        title: 'Expected Appointment Reminder (Context Check)',
        objective: 'Recognize a normal expected message that asks for NO links, NO OTPs, and NO money.',
        hint: 'Not every message is a scam — check if you expected it and whether it asks for confidential info.',
      },
      hi: {
        title: 'अपेक्षित अपॉइंटमेंट रिमाइंडर (संदर्भ जांच)',
        objective: 'पहचानें कि यह सामान्य संदेश है जिसमें न कोई लिंक है, न OTP और न पैसे की मांग।',
        hint: 'हर संदेश ठगी नहीं होता — जांचें कि क्या यह अपेक्षित है और क्या कोई गोपनीय जानकारी मांगी गई है।',
      },
      gu: {
        title: 'અપેક્ષિત એપોઇન્ટમેન્ટ રિમાઇન્ડર (સંદર્ભ તપાસ)',
        objective: 'ઓળખો કે આ સામાન્ય મેસેજ છે જેમાં કોઈ લિંક, OTP કે પૈસાની માંગ નથી.',
        hint: 'દરેક મેસેજ છેતરપિંડી નથી હોતો — જુઓ કે તે અપેક્ષિત છે અને કોઈ ખાનગી માહિતી માંગે છે કે નહીં.',
      },
    },
    nodes: {
      'reminder-msg': {
        id: 'reminder-msg',
        type: 'message',
        senderLabel: {
          en: 'Fictional Clinic · "City Health Desk"',
          hi: 'काल्पनिक क्लिनिक · "सिटी हेल्थ डेस्क"',
          gu: 'કાલ્પનિક ક્લિનિક · "સિટી હેલ્થ ડેસ્ક"',
        },
        summary: {
          en: 'Reminder: Your scheduled dental check-up is tomorrow at 10:30 AM. No link, no OTP, no payment requested.',
          hi: 'रिमाइंडर: आपकी तय दंत जांच कल सुबह 10:30 बजे है। इसमें कोई लिंक, OTP या भुगतान नहीं मांगा गया है।',
          gu: 'રિમાઇન્ડર: તમારી નક્કી કરેલી દાંતની તપાસ કાલે સવારે 10:30 વાગ્યે છે. કોઈ લિંક, OTP કે ચુકવણી માંગી નથી.',
        },
        choices: [
          {
            id: 'recognize-safe-reminder',
            nextNodeId: 'safe-reminder-done',
            classification: 'safe',
            labels: {
              en: 'Recognize it as a harmless expected reminder (still keep clinic’s known number handy)',
              hi: 'इसे सामान्य अपेक्षित रिमाइंडर पहचानें (ज़रूरत पड़ने पर क्लिनिक के ज्ञात नंबर से जांचें)',
              gu: 'તેને સામાન્ય અપેક્ષિત રિમાઇન્ડર તરીકે ઓળખો (જરૂર પડે તો ક્લિનિકના જાણીતા નંબર પરથી પૂછો)',
            },
          },
        ],
      },
      'safe-reminder-done': {
        id: 'safe-reminder-done',
        type: 'complete',
        outcome: {
          en: 'Balanced judgment! Expected reminders that ask for no links, codes, or money are normal.',
          hi: 'संतुलित समझ! बिना लिंक, कोड या पैसे वाले अपेक्षित रिमाइंडर सामान्य होते हैं।',
          gu: 'સમતોલ સમજ! લિંક, કોડ કે પૈસા વગરના અપેક્ષિત રિમાઇન્ડર સામાન્ય હોય છે.',
        },
      },
    },
  },

  // 7. WhatsApp Block & Report Practice
  {
    id: 'cs-wa-block-report',
    moduleId: 'whatsapp-safety',
    objectiveId: 'P6-CS-07',
    lessonId: 'elderly-calls-whatsapp-02',
    isSensitive: false,
    sources: ['whatsapp-scams', 'whatsapp-block-report'],
    startNodeId: 'wa-chat',
    translations: {
      en: {
        title: 'WhatsApp Safety: Block & Report Practice',
        objective: 'Inspect a suspicious practice chat, block the fictional sender, and understand Block vs Report.',
        hint: 'Blocking stops future messages from that sender; reporting notifies the platform for review.',
      },
      hi: {
        title: 'व्हाट्सएप सुरक्षा: ब्लॉक और रिपोर्ट अभ्यास',
        objective: 'संदिग्ध अभ्यास चैट जांचें, काल्पनिक प्रेषक को ब्लॉक करें और ब्लॉक बनाम रिपोर्ट समझें।',
        hint: 'ब्लॉक करने से उस खाते से संदेश रुकते हैं; रिपोर्ट करने से प्लेटफॉर्म को समीक्षा के लिए सूचना मिलती है।',
      },
      gu: {
        title: 'વોટ્સએપ સુરક્ષા: બ્લોક અને રિપોર્ટ પ્રેક્ટિસ',
        objective: 'શંકાસ્પદ પ્રેક્ટિસ ચેટ તપાસો, કાલ્પનિક મોકલનારને બ્લોક કરો અને બ્લોક વિરુદ્ધ રિપોર્ટ સમજો.',
        hint: 'બ્લોક કરવાથી તે ખાતાના મેસેજ અટકે છે; રિપોર્ટ કરવાથી પ્લેટફોર્મને સમીક્ષા માટે જાણ થાય છે.',
      },
    },
    nodes: {
      'wa-chat': {
        id: 'wa-chat',
        type: 'message',
        senderLabel: {
          en: 'WhatsApp Safety Practice · Unknown Sender',
          hi: 'व्हाट्सएप सुरक्षा अभ्यास · अनजान प्रेषक',
          gu: 'વોટ્સએપ સુરક્ષા પ્રેક્ટિસ · અજાણ્યો મોકલનાર',
        },
        summary: {
          en: 'Fictional educational simulation — not connected to WhatsApp. An unknown sender offers a "lottery prize" if you reply with your bank details and click example.invalid/prize-demo.',
          hi: 'काल्पनिक शैक्षिक अभ्यास — व्हाट्सएप से जुड़ा नहीं है। एक अनजान प्रेषक "लॉटरी इनाम" के लिए बैंक विवरण और example.invalid/prize-demo खोलने को कहता है।',
          gu: 'કાલ્પનિક શૈક્ષિક પ્રેક્ટિસ — વોટ્સએપ સાથે જોડાયેલ નથી. એક અજાણ્યો મોકલનાર "લોટરી ઇનામ" માટે બેંક વિગત અને example.invalid/prize-demo ખોલવા કહે છે.',
        },
        choices: [
          {
            id: 'block-and-report-practice',
            nextNodeId: 'safe-wa-blocked',
            classification: 'safe',
            labels: {
              en: 'Block Practice Sender & Report Practice Message (updates fictional simulation only)',
              hi: 'अभ्यास प्रेषक को ब्लॉक और रिपोर्ट करें (केवल काल्पनिक अभ्यास)',
              gu: 'પ્રેક્ટિસ મોકલનારને બ્લોક અને રિપોર્ટ કરો (ફક્ત કાલ્પનિક પ્રેક્ટિસ)',
            },
          },
          {
            id: 'reply-prize',
            nextNodeId: 'unsafe-wa-prize',
            classification: 'unsafe',
            labels: {
              en: 'Reply asking how to claim the prize',
              hi: 'इनाम पाने का तरीका पूछने के लिए जवाब दें',
              gu: 'ઇનામ મેળવવાની રીત પૂછવા જવાબ આપો',
            },
          },
        ],
      },
      'unsafe-wa-prize': {
        id: 'unsafe-wa-prize',
        type: 'feedback',
        consequence: {
          en: 'Warning: Replying to unsolicited prize messages invites more scam pressure. Never share details.',
          hi: 'चेतावनी: अनजान इनाम संदेशों का जवाब देने से ठगी का दबाव बढ़ता है। कभी विवरण न दें।',
          gu: 'ચેતવણી: અજાણ્યા ઇનામના મેસેજનો જવાબ આપવાથી છેતરપિંડીનું દબાણ વધે છે.',
        },
        choices: [
          {
            id: 'retry-wa',
            nextNodeId: 'wa-chat',
            classification: 'neutral',
            labels: {
              en: 'Return to practice chat',
              hi: 'अभ्यास चैट पर लौटें',
              gu: 'પ્રેક્ટિસ ચેટ પર પાછા જાઓ',
            },
          },
        ],
      },
      'safe-wa-blocked': {
        id: 'safe-wa-blocked',
        type: 'complete',
        outcome: {
          en: 'Practice Sender Blocked & Reported (simulated only)! Blocking limits future messages from that account, and reporting alerts the platform. Note: this simulation does not contact WhatsApp or police.',
          hi: 'अभ्यास प्रेषक ब्लॉक और रिपोर्ट किया गया (केवल अभ्यास)! ब्लॉक से उस खाते के संदेश रुकते हैं और रिपोर्ट प्लेटफॉर्म को सूचना देती है।',
          gu: 'પ્રેક્ટિસ મોકલનાર બ્લોક અને રિપોર્ટ થયો (ફક્ત પ્રેક્ટિસ)! બ્લોક કરવાથી તે ખાતાના મેસેજ અટકે છે અને રિપોર્ટ પ્લેટફોર્મને જાણ કરે છે.',
        },
      },
    },
  },

  // 8. WhatsApp Two-Step Verification Concept
  {
    id: 'cs-wa-account-security',
    moduleId: 'whatsapp-safety',
    objectiveId: 'P6-CS-08',
    lessonId: 'elderly-calls-whatsapp-02',
    isSensitive: false,
    sources: ['whatsapp-scams'],
    startNodeId: 'wa-settings',
    translations: {
      en: {
        title: 'WhatsApp Two-Step Verification Concept',
        objective: 'Understand how Two-Step Verification protects your account and never share 6-digit registration codes.',
        hint: 'Enabling Two-Step Verification adds a private PIN so others cannot hijack your number.',
      },
      hi: {
        title: 'व्हाट्सएप टू-स्टेप वेरिफिकेशन समझें',
        objective: 'समझें कि टू-स्टेप वेरिफिकेशन आपके खाते को कैसे सुरक्षित रखता है और 6 अंकों का कोड कभी न बताएं।',
        hint: 'टू-स्टेप वेरिफिकेशन चालू करने से कोई दूसरा आपका नंबर रजिस्टर नहीं कर पाता।',
      },
      gu: {
        title: 'વોટ્સએપ ટુ-સ્ટેપ વેરિફિકેશન સમજો',
        objective: 'સમજો કે ટુ-સ્ટેપ વેરિફિકેશન ખાતાને કેવી રીતે સુરક્ષિત રાખે છે અને 6 અંકનો કોડ ક્યારેય ન આપો.',
        hint: 'ટુ-સ્ટેપ વેરિફિકેશન ચાલુ કરવાથી બીજું કોઈ તમારો નંબર હાઇજેક કરી શકતું નથી.',
      },
    },
    nodes: {
      'wa-settings': {
        id: 'wa-settings',
        type: 'account_setting',
        summary: {
          en: 'Fictional Settings Practice: Two-Step Verification adds an extra security lock when registering your number. (No real PIN is collected here.)',
          hi: 'काल्पनिक सेटिंग्स अभ्यास: टू-स्टेप वेरिफिकेशन आपके नंबर को अतिरिक्त सुरक्षा देता है। (यहाँ कोई असली PIN नहीं लिया जाता।)',
          gu: 'કાલ્પનિક સેટિંગ્સ પ્રેક્ટિસ: ટુ-સ્ટેપ વેરિફિકેશન તમારા નંબરને વધારાની સુરક્ષા આપે છે. (અહીં કોઈ સાચો PIN લેવાતો નથી.)',
        },
        choices: [
          {
            id: 'enable-2sv-practice',
            nextNodeId: 'safe-2sv-done',
            classification: 'safe',
            labels: {
              en: 'Turn On Practice Two-Step Verification & Never Share 6-Digit SMS Codes',
              hi: 'अभ्यास टू-स्टेप वेरिफिकेशन चालू करें और 6 अंकों का SMS कोड कभी न बताएं',
              gu: 'પ્રેક્ટિસ ટુ-સ્ટેપ વેરિફિકેશન ચાલુ કરો અને 6 અંકનો SMS કોડ ક્યારેય ન આપો',
            },
          },
        ],
      },
      'safe-2sv-done': {
        id: 'safe-2sv-done',
        type: 'complete',
        outcome: {
          en: 'Practice protection enabled! In your real app, you can turn this on under Settings → Account → Two-step verification, and never share 6-digit SMS codes.',
          hi: 'अभ्यास सुरक्षा चालू! अपने असली ऐप में आप इसे Settings → Account → Two-step verification से चालू कर सकते हैं।',
          gu: 'પ્રેક્ટિસ સુરક્ષા ચાલુ! તમારી સાચી એપમાં તમે તેને Settings → Account → Two-step verification માંથી ચાલુ કરી શકો છો.',
        },
      },
    },
  },
];
