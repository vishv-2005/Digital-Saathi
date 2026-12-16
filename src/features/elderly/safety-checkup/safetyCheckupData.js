/**
 * Phase 7 Personal Digital Safety Check-up Curriculum:
 * 8 Safety Domains, 24 Questions (8 Quick Anchors + 16 Detailed), and 16 Prioritized Recommendations.
 * Self-reported educational tool — no secrets collected, no real device scanning.
 */

export const QUESTIONNAIRE_VERSION = 'safety-checkup-v1';

export const ALLOWED_ANSWER_IDS = ['yes', 'no', 'unsure', 'not_applicable', 'prefer_not_to_answer'];

export const SAFETY_DOMAINS = [
  {
    id: 'device-access',
    code: 'A',
    icon: 'lock',
    titles: { en: 'Screen Lock & Device Access', hi: 'स्क्रीन लॉक और फ़ोन सुरक्षा', gu: 'સ્ક્રીન લોક અને ફોન સુરક્ષા' },
  },
  {
    id: 'password-hygiene',
    code: 'B',
    icon: 'key',
    titles: { en: 'Password Hygiene', hi: 'पासवर्ड सुरक्षा', gu: 'પાસવર્ડ સુરક્ષા' },
  },
  {
    id: 'app-permissions',
    code: 'C',
    icon: 'sliders',
    titles: { en: 'App Permissions & Privacy', hi: 'ऐप अनुमतियाँ और गोपनीयता', gu: 'એપ પરવાનગીઓ અને ગોપનીયતા' },
  },
  {
    id: 'account-protection',
    code: 'D',
    icon: 'shield-check',
    titles: { en: 'Account Protection (2SV)', hi: 'खाता सुरक्षा (टू-स्टेप)', gu: 'ખાતાની સુરક્ષા (ટુ-સ્ટેપ)' },
  },
  {
    id: 'software-updates',
    code: 'E',
    icon: 'refresh-cw',
    titles: { en: 'Software Updates', hi: 'सॉफ़्टवेयर अपडेट', gu: 'સોફ્ટવેર અપડેટ' },
  },
  {
    id: 'safe-installs',
    code: 'F',
    icon: 'download',
    titles: { en: 'Safe App Installation', hi: 'सुरक्षित ऐप इंस्टॉल', gu: 'સુરક્ષિત એપ ઇન્સ્ટોલેશન' },
  },
  {
    id: 'fraud-communication',
    code: 'G',
    icon: 'phone-off',
    titles: { en: 'Fraud & Communication Safety', hi: 'ठगी और संवाद सुरक्षा', gu: 'છેતરપિંડી અને સંવાદ સુરક્ષા' },
  },
  {
    id: 'backup-recovery',
    code: 'H',
    icon: 'hard-drive',
    titles: { en: 'Backup, Recovery & Loss Prep', hi: 'बैकअप और फ़ोन गुम तैयारी', gu: 'બેકઅપ અને ફોન ખોવાવાની તૈયારી' },
  },
];

export const SAFETY_RECOMMENDATIONS = [
  {
    id: 'rec-screen-lock',
    order: 1,
    domainId: 'device-access',
    priorityTier: 1,
    simGuideId: 'screen-lock',
    existingSectionId: 'elderly-smartphone',
    existingLessonId: 'elderly-smartphone-01',
    sourceIds: ['cert-in-mobile', 'android-security', 'apple-privacy-permissions'],
    translations: {
      en: {
        title: 'Set a Strong Screen Lock & Auto-Lock',
        whySeeing: 'You reported not having a screen lock, using a simple code, or being unsure.',
        whyMatters: 'A screen lock prevents someone who picks up your unattended phone from opening your messages, photos, or payment apps.',
        steps: ['Choose a 6+ digit PIN, strong password, or fingerprint/face unlock with a strong fallback passcode.', 'Avoid birth years or 1234.', 'Set auto-lock to 30 seconds or 1 minute.'],
        androidSteps: 'Open Settings → Security & privacy (or Lock screen) → Screen lock.',
        iphoneSteps: 'Open Settings → Face ID & Passcode (or Touch ID & Passcode).',
        notSureSteps: 'Open your Settings app and use the top search bar to search for "Screen lock" or "Passcode".',
      },
      hi: {
        title: 'मज़बूत स्क्रीन लॉक और ऑटो-लॉक लगाएं',
        whySeeing: 'आपने बताया कि स्क्रीन लॉक नहीं है या आप इसके बारे में अनिश्चित हैं।',
        whyMatters: 'स्क्रीन लॉक आपके फ़ोन को किसी अनजान व्यक्ति द्वारा खोले जाने से बचाता है।',
        steps: ['6+ अंकों का PIN, पासवर्ड या फ़िंगरप्रिंट/फ़ेस लॉक चुनें।', 'जन्म वर्ष या 1234 जैसे आसान कोड से बचें।', 'ऑटो-लॉक को 30 सेकंड या 1 मिनट पर सेट करें।'],
        androidSteps: 'Settings → Security & privacy (या Lock screen) → Screen lock खोलें।',
        iphoneSteps: 'Settings → Face ID & Passcode (या Touch ID & Passcode) खोलें।',
        notSureSteps: 'Settings ऐप के ऊपर खोज बार में "Screen lock" या "Passcode" लिखकर खोजें।',
      },
      gu: {
        title: 'મજબૂત સ્ક્રીન લોક અને ઓટો-લોક સેટ કરો',
        whySeeing: 'તમે જણાવ્યું કે સ્ક્રીન લોક નથી અથવા તમે તેના વિશે અનિશ્ચિત છો.',
        whyMatters: 'સ્ક્રીન લોક તમારા ફોનને અજાણ્યા વ્યક્તિ દ્વારા ખોલાતા અટકાવે છે.',
        steps: ['6+ અંકનો PIN, પાસવર્ડ અથવા ફિંગરપ્રિન્ટ/ફેસ લોક પસંદ કરો.', 'જન્મ વર્ષ કે 1234 જેવા સરળ કોડ ટાળો.', 'ઓટો-લોક 30 સેકન્ડ કે 1 મિનિટ પર રાખો.'],
        androidSteps: 'Settings → Security & privacy (અથવા Lock screen) → Screen lock ખોલો.',
        iphoneSteps: 'Settings → Face ID & Passcode (અથવા Touch ID & Passcode) ખોલો.',
        notSureSteps: 'Settings એપમાં ઉપરના સર્ચ બારમાં "Screen lock" કે "Passcode" શોધો.',
      },
    },
  },
  {
    id: 'rec-fraud-verification',
    order: 2,
    domainId: 'fraud-communication',
    priorityTier: 1,
    simGuideId: null,
    existingSectionId: 'elderly-cyber-safety',
    existingLessonId: 'elderly-otp-kyc-05',
    sourceIds: ['cert-in-senior-booklet', 'i4c-1930'],
    translations: {
      en: {
        title: 'Verify Unexpected Requests & Protect OTP/PINs',
        whySeeing: 'You reported needing help with unexpected money/info requests or protecting OTPs/PINs.',
        whyMatters: 'Never sharing OTPs, UPI PINs, or passwords — and verifying urgent requests via a saved number — stops most phone scams.',
        steps: ['Never read out an OTP or UPI PIN on a call.', 'Hang up on urgent threats and call the official number or saved relative number.', 'Practise in the Cyber Safety & Payment modules below.'],
        androidSteps: 'No setting needed — use independent verification before acting.',
        iphoneSteps: 'No setting needed — use independent verification before acting.',
        notSureSteps: 'Ask a trusted person to help verify any unexpected message before responding.',
      },
      hi: {
        title: 'अनजान मांगों की स्वतंत्र जांच करें और OTP/PIN गुप्त रखें',
        whySeeing: 'आपने अनजान कॉल, लिंक या OTP/PIN सुरक्षा में सहायता चुनी है।',
        whyMatters: 'OTP या UPI PIN कभी न बताना और पुराने नंबर से जांच करना अधिकांश ठगी को रोकता है।',
        steps: ['कॉल पर कभी OTP या UPI PIN न बताएं।', 'धमकी या जल्दबाज़ी वाले कॉल काटकर आधिकारिक नंबर से जांचें।', 'नीचे साइबर सुरक्षा और भुगतान अभ्यास करें।'],
        androidSteps: 'किसी सेटिंग की ज़रूरत नहीं — हमेशा पहले स्वतंत्र जांच करें।',
        iphoneSteps: 'किसी सेटिंग की ज़रूरत नहीं — हमेशा पहले स्वतंत्र जांच करें।',
        notSureSteps: 'जवाब देने से पहले किसी भरोसेमंद व्यक्ति से सलाह लें।',
      },
      gu: {
        title: 'અજાણી વિનંતીઓની ચકાસણી કરો અને OTP/PIN ખાનગી રાખો',
        whySeeing: 'તમે અજાણ્યા કૉલ, લિંક કે OTP/PIN સુરક્ષામાં મદદ પસંદ કરી છે.',
        whyMatters: 'OTP કે UPI PIN ક્યારેય ન આપવો અને જાણીતા નંબર પરથી તપાસ કરવી મોટાભાગની છેતરપિંડી અટકાવે છે.',
        steps: ['કૉલ પર ક્યારેય OTP કે UPI PIN ન આપો.', 'ઉતાવળ કે ધમકીવાળો કૉલ કાપી સત્તાવાર નંબર પર તપાસો.', 'નીચે સાયબર સુરક્ષા અને ચુકવણી પ્રેક્ટિસ કરો.'],
        androidSteps: 'કોઈ સેટિંગની જરૂર નથી — હંમેશા પહેલા સ્વતંત્ર ચકાસણી કરો.',
        iphoneSteps: 'કોઈ સેટિંગની જરૂર નથી — હંમેશા પહેલા સ્વતંત્ર ચકાસણી કરો.',
        notSureSteps: 'જવાબ આપતા પહેલા વિશ્વસનીય વ્યક્તિની મદદ લો.',
      },
    },
  },
  {
    id: 'rec-remote-access',
    order: 3,
    domainId: 'safe-installs',
    priorityTier: 1,
    simGuideId: null,
    existingSectionId: 'elderly-cyber-safety',
    existingLessonId: 'elderly-fake-calls-06',
    sourceIds: ['cert-in-senior-booklet', 'google-play-protect'],
    translations: {
      en: {
        title: 'Refuse Screen-Sharing & Unknown App Links',
        whySeeing: 'You reported needing help avoiding unknown app links or unsolicited screen-sharing.',
        whyMatters: 'Screen-sharing apps let callers see your bank alerts and OTPs. Only install apps from official stores.',
        steps: ['Never install an app sent via SMS/WhatsApp or during a support call.', 'Refuse screen-sharing requests from unknown callers.', 'Keep Google Play Protect enabled on Android.'],
        androidSteps: 'Play Store → Profile icon → Play Protect → Settings → Scan apps with Play Protect.',
        iphoneSteps: 'Install apps only from the official Apple App Store.',
        notSureSteps: 'Never tap an app download link inside a message; open your official app store directly.',
      },
      hi: {
        title: 'स्क्रीन-शेयरिंग और अनजान ऐप लिंक से बचें',
        whySeeing: 'आपने अनजान ऐप लिंक या स्क्रीन-शेयरिंग के बारे में सहायता चुनी है।',
        whyMatters: 'स्क्रीन-शेयरिंग से अनजान कॉलर आपके OTP और बैंक अलर्ट देख सकता है।',
        steps: ['मैसेज या कॉल पर आए लिंक से कोई ऐप न डालें।', 'अनजान कॉलर को स्क्रीन देखने की अनुमति न दें।', 'केवल आधिकारिक ऐप स्टोर का उपयोग करें।'],
        androidSteps: 'Play Store → प्रोफ़ाइल आइकन → Play Protect → Settings → Scan apps चालू रखें।',
        iphoneSteps: 'ऐप केवल आधिकारिक Apple App Store से ही डाउनलोड करें।',
        notSureSteps: 'किसी भी संदेश में आए ऐप डाउनलोड लिंक को न छुएं।',
      },
      gu: {
        title: 'સ્ક્રીન-શેરિંગ અને અજાણી એપ લિંકથી બચો',
        whySeeing: 'તમે અજાણી એપ લિંક કે સ્ક્રીન-શેરિંગ વિશે મદદ પસંદ કરી છે.',
        whyMatters: 'સ્ક્રીન-શેરિંગથી અજાણ્યો કૉલર તમારા OTP અને બેંક એલર્ટ જોઈ શકે છે.',
        steps: ['મેસેજ કે કૉલની લિંક પરથી કોઈ એપ ઇન્સ્ટોલ ન કરો.', 'અજાણ્યા કૉલરને સ્ક્રીન જોવાની મંજૂરી ન આપો.', 'ફક્ત સત્તાવાર એપ સ્ટોરનો ઉપયોગ કરો.'],
        androidSteps: 'Play Store → પ્રોફાઇલ → Play Protect → Settings → Scan apps ચાલુ રાખો.',
        iphoneSteps: 'ફક્ત સત્તાવાર Apple App Store માંથી જ એપ ડાઉનલોડ કરો.',
        notSureSteps: 'મેસેજમાં આવેલી કોઈપણ એપ લિંક પર ટેપ ન કરો.',
      },
    },
  },
  {
    id: 'rec-password-hygiene',
    order: 4,
    domainId: 'password-hygiene',
    priorityTier: 2,
    simGuideId: 'password-concepts',
    existingSectionId: 'elderly-safety-checkup',
    existingLessonId: 'elderly-otp-kyc-05',
    sourceIds: ['cisa-secure-world', 'cert-in-senior-booklet'],
    translations: {
      en: {
        title: 'Use Unique, Long Passphrases (Never Reuse)',
        whySeeing: 'You reported reusing passwords, using short passwords, or needing a safe way to manage them.',
        whyMatters: 'If one website leaks a reused password, other accounts using that same password become exposed.',
        steps: ['Use a separate password for banking, email, and social accounts.', 'Combine 3–4 unrelated memorable words into a long passphrase.', 'Store them safely in a trusted password manager or locked personal notebook at home (never share).'],
        androidSteps: 'Optional: Settings → Passwords & accounts (or Google Password Manager).',
        iphoneSteps: 'Optional: Settings → Passwords (or Apple Passwords app).',
        notSureSteps: 'Start by practising password concepts in the Digital Shaathi simulator.',
      },
      hi: {
        title: 'हर महत्वपूर्ण खाते के लिए अलग और लंबा पासवर्ड रखें',
        whySeeing: 'आपने पासवर्ड दोहराने या सुरक्षित रखने के तरीके के बारे में सहायता चुनी है।',
        whyMatters: 'एक जगह पासवर्ड लीक होने पर, वही पासवर्ड इस्तेमाल करने वाले अन्य खाते भी खतरे में पड़ सकते हैं।',
        steps: ['बैंक, ईमेल और सोशल मीडिया के लिए अलग-अलग पासवर्ड रखें।', '3–4 आसान पर अनोखे शब्दों को जोड़कर लंबा पासफ़्रेज़ बनाएं।', 'पासवर्ड को घर की सुरक्षित डायरी या भरोसेमंद पासवर्ड मैनेजर में रखें।'],
        androidSteps: 'वैकल्पिक: Settings → Passwords & accounts।',
        iphoneSteps: 'वैकल्पिक: Settings → Passwords।',
        notSureSteps: 'पहले नीचे अभ्यास फ़ोन में पासवर्ड के नियम सीखें।',
      },
      gu: {
        title: 'દરેક મહત્વના ખાતા માટે અલગ અને લાંબો પાસવર્ડ રાખો',
        whySeeing: 'તમે પાસવર્ડ ફરી વાપરવા કે સુરક્ષિત રાખવા વિશે મદદ પસંદ કરી છે.',
        whyMatters: 'જો એક જગ્યાએ પાસવર્ડ લીક થાય, તો તે જ પાસવર્ડ ધરાવતા બીજા ખાતા પણ જોખમમાં આવે છે.',
        steps: ['બેંક, ઇમેઇલ અને સોશિયલ ખાતા માટે અલગ પાસવર્ડ રાખો.', '3–4 અલગ શબ્દો જોડી લાંબો પાસફ્રેઝ બનાવો.', 'પાસવર્ડ ઘરે સુરક્ષિત ડાયરીમાં અથવા વિશ્વસનીય પાસવર્ડ મેનેજરમાં રાખો.'],
        androidSteps: 'વૈકલ્પિક: Settings → Passwords & accounts.',
        iphoneSteps: 'વૈકલ્પિક: Settings → Passwords.',
        notSureSteps: 'પહેલા નીચે પ્રેક્ટિસ ફોનમાં પાસવર્ડના નિયમો શીખો.',
      },
    },
  },
  {
    id: 'rec-two-step',
    order: 5,
    domainId: 'account-protection',
    priorityTier: 2,
    simGuideId: 'two-step',
    existingSectionId: 'elderly-cyber-safety',
    existingLessonId: 'elderly-calls-whatsapp-02',
    sourceIds: ['cisa-secure-world', 'cert-in-mobile'],
    translations: {
      en: {
        title: 'Enable Two-Step Verification & Plan Recovery',
        whySeeing: 'You reported not using two-step verification, being unsure about recovery, or needing help with login alerts.',
        whyMatters: 'Two-step verification adds a second check even if someone learns your password. Always keep recovery options updated.',
        steps: ['Turn on Two-Step Verification on email and messaging apps.', 'Verify you have a working backup email or phone for account recovery.', 'Ignore or deny unexpected login approval prompts.'],
        androidSteps: 'Google Account → Security → 2-Step Verification.',
        iphoneSteps: 'Settings → [Your Name] → Sign-In & Security → Two-Factor Authentication.',
        notSureSteps: 'Practise the Two-Step concept in our fictional phone simulator first.',
      },
      hi: {
        title: 'टू-स्टेप वेरिफिकेशन चालू करें और रिकवरी तैयार रखें',
        whySeeing: 'आपने टू-स्टेप वेरिफिकेशन या खाता रिकवरी के बारे में सहायता चुनी है।',
        whyMatters: 'पासवर्ड पता चलने पर भी टू-स्टेप वेरिफिकेशन खाते को अतिरिक्त सुरक्षा देता है।',
        steps: ['ईमेल और मैसेजिंग ऐप में टू-स्टेप वेरिफिकेशन चालू करें।', 'रिकवरी ईमेल/फ़ोन अपडेट रखें ताकि खाता लॉक न हो।', 'अनजान लॉगिन अलर्ट को कभी स्वीकार न करें।'],
        androidSteps: 'Google Account → Security → 2-Step Verification।',
        iphoneSteps: 'Settings → [आपका नाम] → Sign-In & Security → Two-Factor Authentication।',
        notSureSteps: 'पहले हमारे काल्पनिक फ़ोन में टू-स्टेप सुरक्षा का अभ्यास करें।',
      },
      gu: {
        title: 'ટુ-સ્ટેપ વેરિફિકેશન ચાલુ કરો અને રિકવરી તૈયાર રાખો',
        whySeeing: 'તમે ટુ-સ્ટેપ વેરિફિકેશન કે ખાતાની રિકવરી વિશે મદદ પસંદ કરી છે.',
        whyMatters: 'પાસવર્ડ ખબર પડી જાય તો પણ ટુ-સ્ટેપ વેરિફિકેશન ખાતાને વધારાની સુરક્ષા આપે છે.',
        steps: ['ઇમેઇલ અને મેસેજિંગ એપમાં ટુ-સ્ટેप વેરિફિકેશન ચાલુ કરો.', 'રિકવરી ઇમેઇલ/ફોન અપડેટ રાખો.', 'અજાણ્યા લોગિન એલર્ટ ક્યારેય મંજૂર ન કરો.'],
        androidSteps: 'Google Account → Security → 2-Step Verification.',
        iphoneSteps: 'Settings → [તમારું નામ] → Sign-In & Security → Two-Factor Authentication.',
        notSureSteps: 'પહેલા અમારા કાલ્પનિક ફોનમાં ટુ-સ્ટેપ સુરક્ષાની પ્રેક્ટિસ કરો.',
      },
    },
  },
  {
    id: 'rec-app-permissions',
    order: 6,
    domainId: 'app-permissions',
    priorityTier: 2,
    simGuideId: 'app-permissions',
    existingSectionId: 'elderly-safety-checkup',
    existingLessonId: 'elderly-smartphone-01',
    sourceIds: ['android-permissions', 'apple-privacy-permissions', 'cert-in-mobile'],
    translations: {
      en: {
        title: 'Review App Permissions Thoughtfully',
        whySeeing: 'You reported not checking permissions or being unsure how to review location, camera, mic, or contacts access.',
        whyMatters: 'Some apps need permissions to work (e.g., Maps needs Location), while others (like a Calculator asking for Contacts) do not.',
        steps: ['Choose "While using the app" for Location where available.', 'Deny Contacts or Microphone if the app does not need them.', 'Keep permissions needed for calling or accessibility tools.'],
        androidSteps: 'Settings → Security & privacy → Privacy → Permission manager (or Settings → Apps).',
        iphoneSteps: 'Settings → Privacy & Security → Location / Camera / Microphone / Contacts.',
        notSureSteps: 'Try the fictional App Permission Manager in our practice phone below.',
      },
      hi: {
        title: 'ऐप अनुमतियों की समझदारी से जांच करें',
        whySeeing: 'आपने ऐप अनुमतियाँ जांचने के बारे में सहायता चुनी है।',
        whyMatters: 'मैप जैसे ऐप को लोकेशन चाहिए होती है, पर कैलकुलेटर को संपर्क (Contacts) की ज़रूरत नहीं होती।',
        steps: ['लोकेशन के लिए "ऐप उपयोग करते समय" (While using) चुनें।', 'गैर-ज़रूरी संपर्क या माइक्रोफ़ोन अनुमति बंद करें।', 'कॉलिंग या एक्सेसिबिलिटी के लिए ज़रूरी अनुमतियाँ न हटाएं।'],
        androidSteps: 'Settings → Security & privacy → Privacy → Permission manager।',
        iphoneSteps: 'Settings → Privacy & Security → Location / Camera / Microphone।',
        notSureSteps: 'नीचे अभ्यास फ़ोन में काल्पनिक ऐप अनुमति प्रबंधक आज़माएं।',
      },
      gu: {
        title: 'એપ પરવાનગીઓ સમજદારીથી તપાસો',
        whySeeing: 'તમે એપ પરવાનગીઓ તપાસવા વિશે મદદ પસંદ કરી છે.',
        whyMatters: 'મેપ એપને લોકેશન જોઈએ, પણ કેલ્ક્યુલેટરને કોન્ટેક્ટ્સની જરૂર હોતી નથી.',
        steps: ['લોકેશન માટે "એપ વાપરતી વખતે" (While using) પસંદ કરો.', 'બિનજરૂરી કોન્ટેક્ટ્સ કે માઇક્રોફોન પરવાનગી બંધ કરો.', 'કૉલિંગ કે એક્સેસિબિલિટી માટે જરૂરી પરવાનગીઓ ચાલુ રાખો.'],
        androidSteps: 'Settings → Security & privacy → Privacy → Permission manager.',
        iphoneSteps: 'Settings → Privacy & Security → Location / Camera / Microphone.',
        notSureSteps: 'નીચે પ્રેક્ટિસ ફોનમાં કાલ્પનિક એપ પરવાનગી મેનેજર અજમાવો.',
      },
    },
  },
  {
    id: 'rec-software-updates',
    order: 7,
    domainId: 'software-updates',
    priorityTier: 2,
    simGuideId: 'software-update',
    existingSectionId: 'elderly-safety-checkup',
    existingLessonId: 'elderly-smartphone-01',
    sourceIds: ['cert-in-mobile', 'cisa-secure-world'],
    translations: {
      en: {
        title: 'Install Official Software & App Updates',
        whySeeing: 'You reported delaying updates or being unsure how to check for official updates.',
        whyMatters: 'Official updates fix known security weaknesses. Never install "updates" from links inside SMS or pop-ups.',
        steps: ['Check updates only inside your phone’s Settings or official App Store / Play Store.', 'Turn on automatic app updates when on Wi-Fi.', 'If a very old phone no longer receives updates, ask a trusted person about safer options.'],
        androidSteps: 'Settings → System (or Software update) → System update.',
        iphoneSteps: 'Settings → General → Software Update → Automatic Updates.',
        notSureSteps: 'Practise distinguishing official updates from fake pop-ups in the simulator below.',
      },
      hi: {
        title: 'आधिकारिक सॉफ़्टवेयर और ऐप अपडेट समय पर करें',
        whySeeing: 'आपने अपडेट में देरी या आधिकारिक अपडेट जांचने के बारे में सहायता चुनी है।',
        whyMatters: 'आधिकारिक अपडेट पुरानी सुरक्षा कमियों को ठीक करते हैं। कभी SMS या पॉप-अप लिंक से अपडेट न करें।',
        steps: ['अपडेट केवल फ़ोन की Settings या आधिकारिक ऐप स्टोर से करें।', 'Wi-Fi पर ऑटो-अपडेट चालू रखें।'],
        androidSteps: 'Settings → System (या Software update) → System update।',
        iphoneSteps: 'Settings → General → Software Update → Automatic Updates।',
        notSureSteps: 'नीचे अभ्यास फ़ोन में असली बनाम नकली अपडेट संदेश पहचानें।',
      },
      gu: {
        title: 'સત્તાવાર સોફ્ટવેર અને એપ અપડેટ સમયસર કરો',
        whySeeing: 'તમે અપડેટમાં વિલંબ અથવા સત્તાવાર અપડેટ તપાસવા વિશે મદદ પસંદ કરી છે.',
        whyMatters: 'સત્તાવાર અપડેટ સુરક્ષા ખામીઓ સુધારે છે. ક્યારેય SMS કે પોપ-અપ લિંકથી અપડેટ ન કરો.',
        steps: ['અપડેટ ફક્ત ફોનની Settings અથવા સત્તાવાર એપ સ્ટોરમાંથી જ કરો.', 'Wi-Fi પર ઓટો-અપડેટ ચાલુ રાખો.'],
        androidSteps: 'Settings → System (અથવા Software update) → System update.',
        iphoneSteps: 'Settings → General → Software Update → Automatic Updates.',
        notSureSteps: 'નીચે પ્રેક્ટિસ ફોનમાં સાચા અને નકલી અપડેટ મેસેજ ઓળખો.',
      },
    },
  },
  {
    id: 'rec-backup-recovery',
    order: 8,
    domainId: 'backup-recovery',
    priorityTier: 3,
    simGuideId: null,
    existingSectionId: 'elderly-help',
    existingLessonId: 'elderly-fraud-action-08',
    sourceIds: ['cert-in-senior-booklet', 'i4c-1930'],
    translations: {
      en: {
        title: 'Prepare Backups, Official Find-Device & Emergency Contacts',
        whySeeing: 'You reported needing help with backups, lost-phone options, or bank/helpline contacts.',
        whyMatters: 'Preparing before a phone is lost helps you recover contacts/photos and block compromised accounts quickly.',
        steps: ['Know your primary Google or Apple account recovery details.', 'Write down your bank’s official customer-care number and National Helpline 1930 in a safe notebook at home.', 'Review the Emergency Help section on this page.'],
        androidSteps: 'Settings → Google → Backup (and Find My Device).',
        iphoneSteps: 'Settings → [Your Name] → iCloud → iCloud Backup (and Find My).',
        notSureSteps: 'Ask a trusted family member to help you review backup settings without sharing your passwords.',
      },
      hi: {
        title: 'बैकअप, फ़ोन खोजने और आपातकालीन नंबरों की तैयारी रखें',
        whySeeing: 'आपने बैकअप, फ़ोन गुम होने की तैयारी या बैंक/हेल्पलाइन नंबरों के बारे में सहायता चुनी है।',
        whyMatters: 'पहले से तैयारी होने पर फ़ोन गुम होने या धोखाधड़ी के समय तुरंत मदद मिलती है।',
        steps: ['अपने मुख्य Google या Apple खाते की रिकवरी जानकारी सुरक्षित रखें।', 'घर की डायरी में बैंक का आधिकारिक नंबर और हेल्पलाइन 1930 लिखकर रखें।', 'इस पेज पर आपातकालीन सहायता अनुभाग देखें।'],
        androidSteps: 'Settings → Google → Backup (और Find My Device)।',
        iphoneSteps: 'Settings → [आपका नाम] → iCloud → iCloud Backup।',
        notSureSteps: 'पासवर्ड बताए बिना किसी भरोसेमंद परिजन के साथ बैकअप सेटिंग्स देखें।',
      },
      gu: {
        title: 'બેકઅપ, ફોન શોધવાની સુવિધા અને કટોકટી નંબરો તૈયાર રાખો',
        whySeeing: 'તમે બેકઅપ, ફોન ખોવાવાની તૈયારી કે બેંક/હેલ્પલાઇન નંબર વિશે મદદ પસંદ કરી છે.',
        whyMatters: 'પહેલેથી તૈયારી હોય તો ફોન ખોવાય કે છેતરપિંડી થાય ત્યારે તરત પગલાં લઈ શકાય છે.',
        steps: ['તમારા મુખ્ય Google કે Apple ખાતાની રિકવરી વિગત સુરક્ષિત રાખો.', 'ઘરની ડાયરીમાં બેંકનો સત્તાવાર નંબર અને હેલ્પલાઇન 1930 લખી રાખો.', 'આ પેજ પર કટોકટી મદદ વિભાગ જુઓ.'],
        androidSteps: 'Settings → Google → Backup (અને Find My Device).',
        iphoneSteps: 'Settings → [તમારું નામ] → iCloud → iCloud Backup.',
        notSureSteps: 'પાસવર્ડ આપ્યા વગર વિશ્વસનીય પરિવારજન સાથે બેકઅપ સેટિંગ્સ જુઓ.',
      },
    },
  },
];

export const SAFETY_CHECKUP_QUESTIONS = [
  // Domain A: Screen Lock & Device Access
  {
    id: 'safety-a1',
    domainId: 'device-access',
    isAnchor: true,
    priorityTier: 1,
    allowedAnswerIds: ['yes', 'no', 'unsure', 'prefer_not_to_answer'],
    recommendationIds: ['rec-screen-lock'],
    sourceIds: ['cert-in-mobile', 'android-security'],
    translations: {
      en: {
        question: 'Do you use a screen lock (PIN, password, or fingerprint/face lock) on your smartphone?',
        explanation: 'A screen lock stops strangers from opening your phone if it is left on a table or lost.',
      },
      hi: {
        question: 'क्या आप अपने स्मार्टफ़ोन पर स्क्रीन लॉक (PIN, पासवर्ड या फ़िंगरप्रिंट/फ़ेस लॉक) का उपयोग करते हैं?',
        explanation: 'स्क्रीन लॉक फ़ोन छूटने या गुम होने पर अनजान लोगों को आपका डेटा खोलने से रोकता है।',
      },
      gu: {
        question: 'શું તમે તમારા સ્માર્ટફોન પર સ્ક્રીન લોક (PIN, પાસવર્ડ કે ફિંગરપ્રિન્ટ/ફેસ લોક) વાપરો છો?',
        explanation: 'ફોન ક્યાંક રહી જાય કે ખોવાય ત્યારે સ્ક્રીન લોક અજાણ્યા લોકોને ફોન ખોલતા અટકાવે છે.',
      },
    },
  },
  {
    id: 'safety-a2',
    domainId: 'device-access',
    isAnchor: false,
    priorityTier: 1,
    allowedAnswerIds: ['yes', 'no', 'unsure', 'prefer_not_to_answer'],
    recommendationIds: ['rec-screen-lock'],
    sourceIds: ['cert-in-senior-booklet'],
    translations: {
      en: {
        question: 'Do you keep your screen unlock method private and avoid easily guessed codes like 1234 or birth years?',
        explanation: 'Never enter your actual PIN here. Simply reflect on whether your unlock code is hard to guess.',
      },
      hi: {
        question: 'क्या आप अपना स्क्रीन लॉक गुप्त रखते हैं और 1234 या जन्म वर्ष जैसे आसान कोड से बचते हैं?',
        explanation: 'यहाँ कभी अपना असली PIN न डालें; बस अपनी सामान्य आदत बताएं।',
      },
      gu: {
        question: 'શું તમે તમારો સ્ક્રીન લોક ખાનગી રાખો છો અને 1234 કે જન્મ વર્ષ જેવા સરળ કોડ ટાળો છો?',
        explanation: 'અહીં ક્યારેય તમારો સાચો PIN ન નાખો; ફક્ત તમારી આદત જણાવો.',
      },
    },
  },
  {
    id: 'safety-a3',
    domainId: 'device-access',
    isAnchor: false,
    priorityTier: 2,
    allowedAnswerIds: ['yes', 'no', 'unsure', 'prefer_not_to_answer'],
    recommendationIds: ['rec-screen-lock'],
    sourceIds: ['cert-in-mobile'],
    translations: {
      en: {
        question: 'Does your phone lock automatically after a short time when you are not using it?',
        explanation: 'Auto-lock protects your screen if you forget to press the power button.',
      },
      hi: {
        question: 'क्या उपयोग न करने पर आपका फ़ोन थोड़े समय बाद अपने आप लॉक हो जाता है?',
        explanation: 'यदि आप पावर बटन दबाना भूल जाएं, तो ऑटो-लॉक स्क्रीन को सुरक्षित रखता है।',
      },
      gu: {
        question: 'શું ઉપયોગ ન કરતા હો ત્યારે તમારો ફોન થોડા સમયમાં આપોઆપ લોક થઈ જાય છે?',
        explanation: 'જો તમે પાવર બટન દબાવવાનું ભૂલી જાઓ, તો ઓટો-લોક સ્ક્રીનને સુરક્ષિત રાખે છે.',
      },
    },
  },

  // Domain B: Password Hygiene
  {
    id: 'safety-b1',
    domainId: 'password-hygiene',
    isAnchor: true,
    priorityTier: 2,
    allowedAnswerIds: ['yes', 'no', 'unsure', 'not_applicable', 'prefer_not_to_answer'],
    recommendationIds: ['rec-password-hygiene'],
    sourceIds: ['cisa-secure-world'],
    translations: {
      en: {
        question: 'Do you use different passwords for your important accounts (like email and banking)?',
        explanation: 'Using the same password everywhere puts multiple accounts at risk if one leaks.',
      },
      hi: {
        question: 'क्या आप अपने महत्वपूर्ण खातों (जैसे ईमेल और बैंकिंग) के लिए अलग-अलग पासवर्ड रखते हैं?',
        explanation: 'हर जगह एक ही पासवर्ड रखने से एक खाता लीक होने पर बाकी भी खतरे में आ सकते हैं।',
      },
      gu: {
        question: 'શું તમે તમારા મહત્વના ખાતાઓ (જેમ કે ઇમેઇલ અને બેંકિંગ) માટે અલગ-અલગ પાસવર્ડ રાખો છો?',
        explanation: 'દરેક જગ્યાએ એક જ પાસવર્ડ રાખવાથી એક ખાતું લીક થાય તો બીજા પણ જોખમમાં આવી શકે છે.',
      },
    },
  },
  {
    id: 'safety-b2',
    domainId: 'password-hygiene',
    isAnchor: false,
    priorityTier: 2,
    allowedAnswerIds: ['yes', 'no', 'unsure', 'not_applicable', 'prefer_not_to_answer'],
    recommendationIds: ['rec-password-hygiene'],
    sourceIds: ['cisa-secure-world'],
    translations: {
      en: {
        question: 'Do you use long passwords or passphrases that avoid your name, phone number, or birthday?',
        explanation: 'Longer passphrases are harder to guess while still being easy for you to remember.',
      },
      hi: {
        question: 'क्या आप ऐसे लंबे पासवर्ड बनाते हैं जिनमें आपका नाम, फ़ोन नंबर या जन्मदिन न हो?',
        explanation: 'लंबे पासफ़्रेज़ अनुमान लगाना कठिन होता है और याद रखना आसान रहता है।',
      },
      gu: {
        question: 'શું તમે એવા લાંબા પાસવર્ડ વાપરો છો જેમાં તમારું નામ, ફોન નંબર કે જન્મદિવસ ન હોય?',
        explanation: 'લાંબા પાસફ્રેઝ ધારવા અઘરા હોય છે અને યાદ રાખવા સરળ રહે છે.',
      },
    },
  },
  {
    id: 'safety-b3',
    domainId: 'password-hygiene',
    isAnchor: false,
    priorityTier: 2,
    allowedAnswerIds: ['yes', 'no', 'unsure', 'not_applicable', 'prefer_not_to_answer'],
    recommendationIds: ['rec-password-hygiene'],
    sourceIds: ['cisa-secure-world'],
    translations: {
      en: {
        question: 'Do you have a safe way to remember your passwords without sharing them with strangers?',
        explanation: 'A trusted password manager or a private notebook kept safely at home can help.',
      },
      hi: {
        question: 'क्या आपके पास किसी अनजान को बताए बिना पासवर्ड याद रखने का सुरक्षित तरीका है?',
        explanation: 'भरोसेमंद पासवर्ड मैनेजर या घर पर सुरक्षित निजी डायरी मदद कर सकती है।',
      },
      gu: {
        question: 'શું તમારી પાસે અજાણ્યા લોકોને કહ્યા વગર પાસવર્ડ યાદ રાખવાની સુરક્ષિત રીત છે?',
        explanation: 'વિશ્વસનીય પાસવર્ડ મેનેજર અથવા ઘરે સુરક્ષિત ખાનગી ડાયરી મદદરૂપ થાય છે.',
      },
    },
  },

  // Domain C: App Permissions & Privacy
  {
    id: 'safety-c1',
    domainId: 'app-permissions',
    isAnchor: true,
    priorityTier: 2,
    allowedAnswerIds: ['yes', 'no', 'unsure', 'prefer_not_to_answer'],
    recommendationIds: ['rec-app-permissions'],
    sourceIds: ['android-permissions', 'apple-privacy-permissions'],
    translations: {
      en: {
        question: 'Do you check what an app wants to access (such as Contacts or Location) before tapping Allow?',
        explanation: 'Some permissions are needed (like Location for Maps), while others may be unnecessary.',
      },
      hi: {
        question: 'क्या आप Allow दबाने से पहले देखते हैं कि ऐप किस चीज़ (जैसे संपर्क या लोकेशन) की अनुमति मांग रहा है?',
        explanation: 'कुछ अनुमतियाँ ज़रूरी होती हैं (जैसे मैप के लिए लोकेशन), पर कुछ अनावश्यक हो सकती हैं।',
      },
      gu: {
        question: 'શું તમે Allow દબાવતા પહેલા જુઓ છો કે એપ શેની પરવાનગી (જેમ કે કોન્ટેક્ટ્સ કે લોકેશન) માંગે છે?',
        explanation: 'અમુક પરવાનગીઓ જરૂરી હોય છે (જેમ કે મેપ્સ માટે લોકેશન), જ્યારે અમુક બિનજરૂરી હોઈ શકે છે.',
      },
    },
  },
  {
    id: 'safety-c2',
    domainId: 'app-permissions',
    isAnchor: false,
    priorityTier: 3,
    allowedAnswerIds: ['yes', 'no', 'unsure', 'prefer_not_to_answer'],
    recommendationIds: ['rec-app-permissions'],
    sourceIds: ['android-permissions', 'apple-privacy-permissions'],
    translations: {
      en: {
        question: 'Do you occasionally review existing app permissions in your phone settings?',
        explanation: 'Reviewing permissions helps you remove access you no longer need while keeping essential tools working.',
      },
      hi: {
        question: 'क्या आप कभी-कभी फ़ोन की सेटिंग्स में पुराने ऐप्स की अनुमतियाँ जांचते हैं?',
        explanation: 'समय-समय पर जांचने से आप गैर-ज़रूरी अनुमतियाँ हटा सकते हैं।',
      },
      gu: {
        question: 'શું તમે ક્યારેક ફોનના સેટિંગ્સમાં જૂની એપ્સની પરવાનગીઓ તપાસો છો?',
        explanation: 'સમયાંતરે તપાસવાથી તમે બિનજરૂરી પરવાનગીઓ હટાવી શકો છો.',
      },
    },
  },
  {
    id: 'safety-c3',
    domainId: 'app-permissions',
    isAnchor: false,
    priorityTier: 2,
    allowedAnswerIds: ['yes', 'no', 'unsure', 'prefer_not_to_answer'],
    recommendationIds: ['rec-app-permissions'],
    sourceIds: ['android-permissions', 'apple-privacy-permissions'],
    translations: {
      en: {
        question: 'Do you limit sensitive access (like Location, Camera, Microphone, or Contacts) when an app does not need it?',
        explanation: 'Choosing "While using the app" or "Don’t allow" protects privacy without breaking essential apps.',
      },
      hi: {
        question: 'जब ऐप को ज़रूरत न हो, तो क्या आप लोकेशन, कैमरा, माइक या संपर्क की अनुमति सीमित रखते हैं?',
        explanation: '"ऐप उपयोग करते समय" या "अनुमति न दें" चुनने से निजता सुरक्षित रहती है।',
      },
      gu: {
        question: 'જ્યારે એપને જરૂર ન હોય, ત્યારે શું તમે લોકેશન, કેમેરા, માઇક કે કોન્ટેક્ટ્સની પરવાનગી મર્યાદિત રાખો છો?',
        explanation: '"એપ વાપરતી વખતે" કે "મંજૂરી ન આપો" પસંદ કરવાથી ગોપનીયતા જળવાય છે.',
      },
    },
  },

  // Domain D: Account Protection
  {
    id: 'safety-d1',
    domainId: 'account-protection',
    isAnchor: true,
    priorityTier: 2,
    allowedAnswerIds: ['yes', 'no', 'unsure', 'not_applicable', 'prefer_not_to_answer'],
    recommendationIds: ['rec-two-step'],
    sourceIds: ['cisa-secure-world'],
    translations: {
      en: {
        question: 'Do you use two-step verification on important accounts (like email or messaging) where available?',
        explanation: 'Two-step verification adds an extra check so a password alone is not enough to enter your account.',
      },
      hi: {
        question: 'क्या आप अपने महत्वपूर्ण खातों (जैसे ईमेल या मैसेजिंग) पर उपलब्ध होने पर टू-स्टेप वेरिफिकेशन उपयोग करते हैं?',
        explanation: 'टू-स्टेप वेरिफिकेशन पासवर्ड के अलावा एक अतिरिक्त सुरक्षा परत जोड़ता है।',
      },
      gu: {
        question: 'શું તમે તમારા મહત્વના ખાતાઓ (જેમ કે ઇમેઇલ કે મેસેજિંગ) પર ઉપલબ્ધ હોય ત્યાં ટુ-સ્ટેપ વેરિફિકેશન વાપરો છો?',
        explanation: 'ટુ-સ્ટેપ વેરિફિકેશન પાસવર્ડ ઉપરાંત વધારાની સુરક્ષા આપે છે.',
      },
    },
  },
  {
    id: 'safety-d2',
    domainId: 'account-protection',
    isAnchor: false,
    priorityTier: 3,
    allowedAnswerIds: ['yes', 'no', 'unsure', 'not_applicable', 'prefer_not_to_answer'],
    recommendationIds: ['rec-two-step'],
    sourceIds: ['cisa-secure-world'],
    translations: {
      en: {
        question: 'Do you know how to recover access to your important accounts if you get locked out?',
        explanation: 'Keeping a recovery email or phone number updated helps prevent losing access permanently.',
      },
      hi: {
        question: 'क्या आप जानते हैं कि खाता लॉक हो जाने पर उसे वापस कैसे प्राप्त (Recover) किया जाता है?',
        explanation: 'रिकवरी ईमेल या फ़ोन नंबर अपडेट रखने से खाता हमेशा के लिए बंद होने से बचता है।',
      },
      gu: {
        question: 'શું તમે જાણો છો કે ખાતું લોક થઈ જાય તો તેને ફરીથી કેવી રીતે મેળવવું (Recover)?',
        explanation: 'રિકવરી ઇમેઇલ કે ફોન નંબર અપડેટ રાખવાથી ખાતું કાયમ માટે બંધ થતું બચે છે.',
      },
    },
  },
  {
    id: 'safety-d3',
    domainId: 'account-protection',
    isAnchor: false,
    priorityTier: 1,
    allowedAnswerIds: ['yes', 'no', 'unsure', 'not_applicable', 'prefer_not_to_answer'],
    recommendationIds: ['rec-two-step'],
    sourceIds: ['cert-in-senior-booklet'],
    translations: {
      en: {
        question: 'Do you refuse unexpected login approval prompts instead of accepting them without checking?',
        explanation: 'If you did not just try to sign in, never approve a login notification.',
      },
      hi: {
        question: 'यदि कोई अनजान लॉगिन अनुमति संदेश आए, तो क्या आप बिना जांचे उसे स्वीकार करने से मना करते हैं?',
        explanation: 'यदि आपने स्वयं लॉगिन नहीं किया है, तो कभी किसी लॉगिन अलर्ट को स्वीकार न करें।',
      },
      gu: {
        question: 'જો કોઈ અજાણ્યો લોગિન મંજૂરી મેસેજ આવે, તો શું તમે તપાસ્યા વગર તેને મંજૂર કરવાની ના પાડો છો?',
        explanation: 'જો તમે જાતે લોગિન ન કર્યું હોય, તો ક્યારેય લોગિન એલર્ટ મંજૂર ન કરો.',
      },
    },
  },

  // Domain E: Software Updates
  {
    id: 'safety-e1',
    domainId: 'software-updates',
    isAnchor: true,
    priorityTier: 2,
    allowedAnswerIds: ['yes', 'no', 'unsure', 'prefer_not_to_answer'],
    recommendationIds: ['rec-software-updates'],
    sourceIds: ['cert-in-mobile', 'cisa-secure-world'],
    translations: {
      en: {
        question: 'Do you install official security updates for your smartphone and important apps?',
        explanation: 'Updates fix newly discovered bugs and security weaknesses.',
      },
      hi: {
        question: 'क्या आप अपने स्मार्टफ़ोन और महत्वपूर्ण ऐप्स के आधिकारिक सुरक्षा अपडेट इंस्टॉल करते हैं?',
        explanation: 'अपडेट नई सुरक्षा कमियों को ठीक करके आपके फ़ोन को सुरक्षित रखते हैं।',
      },
      gu: {
        question: 'શું તમે તમારા સ્માર્ટફોન અને મહત્વની એપ્સના સત્તાવાર સુરક્ષા અપડેટ ઇન્સ્ટોલ કરો છો?',
        explanation: 'અપડેટ નવી સુરક્ષા ખામીઓને સુધારી તમારા ફોનને સુરક્ષિત રાખે છે.',
      },
    },
  },
  {
    id: 'safety-e2',
    domainId: 'software-updates',
    isAnchor: false,
    priorityTier: 2,
    allowedAnswerIds: ['yes', 'no', 'unsure', 'prefer_not_to_answer'],
    recommendationIds: ['rec-software-updates'],
    sourceIds: ['cert-in-mobile'],
    translations: {
      en: {
        question: 'Do you check for updates only through official phone Settings or trusted app stores (not message links)?',
        explanation: 'Pop-ups or SMS links claiming "Your phone needs an update" can be scams.',
      },
      hi: {
        question: 'क्या आप अपडेट केवल फ़ोन की आधिकारिक Settings या ऐप स्टोर से ही करते हैं (मैसेज लिंक से नहीं)?',
        explanation: 'मैसेज या पॉप-अप में आए अपडेट लिंक नकली हो सकते हैं।',
      },
      gu: {
        question: 'શું તમે અપડેટ ફક્ત ફોનની સત્તાવાર Settings કે એપ સ્ટોરમાંથી જ કરો છો (મેસેજ લિંકથી નહીં)?',
        explanation: 'મેસેજ કે પોપ-અપમાં આવતી અપડેટ લિંક નકલી હોઈ શકે છે.',
      },
    },
  },
  {
    id: 'safety-e3',
    domainId: 'software-updates',
    isAnchor: false,
    priorityTier: 3,
    allowedAnswerIds: ['yes', 'no', 'unsure', 'prefer_not_to_answer'],
    recommendationIds: ['rec-software-updates'],
    sourceIds: ['cisa-secure-world'],
    translations: {
      en: {
        question: 'Do you use automatic updates where supported, or check regularly for new updates?',
        explanation: 'Automatic updates help keep important apps current without manual effort.',
      },
      hi: {
        question: 'क्या आप ऑटोमैटिक अपडेट का उपयोग करते हैं या नियमित रूप से नए अपडेट जांचते हैं?',
        explanation: 'ऑटो-अपडेट बिना मेहनत के ऐप्स को सुरक्षित रखने में मदद करता है।',
      },
      gu: {
        question: 'શું તમે ઓટોમેટિક અપડેટ વાપરો છો અથવા નિયમિતપણે નવા અપડેટ તપાસો છો?',
        explanation: 'ઓટો-અપડેટ વધારાની મહેનત વગર એપ્સને અપડેટ રાખવામાં મદદ કરે છે.',
      },
    },
  },

  // Domain F: Safe Application Installation
  {
    id: 'safety-f1',
    domainId: 'safe-installs',
    isAnchor: true,
    priorityTier: 2,
    allowedAnswerIds: ['yes', 'no', 'unsure', 'prefer_not_to_answer'],
    recommendationIds: ['rec-remote-access'],
    sourceIds: ['google-play-protect', 'cert-in-senior-booklet'],
    translations: {
      en: {
        question: 'Do you install apps only from trusted official app stores and check the app developer name?',
        explanation: 'Checking the official store and publisher helps avoid lookalike fake apps.',
      },
      hi: {
        question: 'क्या आप ऐप केवल आधिकारिक ऐप स्टोर से डालते हैं और प्रकाशक (Developer) का नाम जांचते हैं?',
        explanation: 'आधिकारिक स्टोर और प्रकाशक का नाम जांचने से नकली ऐप्स से बचाव होता है।',
      },
      gu: {
        question: 'શું તમે એપ ફક્ત સત્તાવાર એપ સ્ટોરમાંથી જ ઇન્સ્ટોલ કરો છો અને પબ્લિશરનું નામ તપાસો છો?',
        explanation: 'સત્તાવાર સ્ટોર અને પબ્લિશર તપાસવાથી નકલી એપ્સથી બચી શકાય છે.',
      },
    },
  },
  {
    id: 'safety-f2',
    domainId: 'safe-installs',
    isAnchor: false,
    priorityTier: 1,
    allowedAnswerIds: ['yes', 'no', 'unsure', 'prefer_not_to_answer'],
    recommendationIds: ['rec-remote-access'],
    sourceIds: ['cert-in-senior-booklet'],
    translations: {
      en: {
        question: 'Do you avoid installing unfamiliar apps sent through unexpected SMS or WhatsApp messages?',
        explanation: 'Unknown app files sent in messages can harm your phone or steal information.',
      },
      hi: {
        question: 'क्या आप अनजान SMS या व्हाट्सएप संदेश में भेजे गए अपरिचित ऐप डालने से बचते हैं?',
        explanation: 'संदेश में भेजी गई अनजान ऐप फ़ाइलें फ़ोन को नुकसान पहुँचा सकती हैं।',
      },
      gu: {
        question: 'શું તમે અજાણ્યા SMS કે વોટ્સએપ મેસેજમાં આવેલી અપરિચિત એપ ઇન્સ્ટોલ કરવાનું ટાળો છો?',
        explanation: 'મેસેજમાં આવતી અજાણી એપ ફાઇલો ફોનને નુકસાન પહોંચાડી શકે છે.',
      },
    },
  },
  {
    id: 'safety-f3',
    domainId: 'safe-installs',
    isAnchor: false,
    priorityTier: 1,
    allowedAnswerIds: ['yes', 'no', 'unsure', 'prefer_not_to_answer'],
    recommendationIds: ['rec-remote-access'],
    sourceIds: ['cert-in-senior-booklet'],
    translations: {
      en: {
        question: 'Do you refuse screen-sharing or remote-control access when requested by an unsolicited caller?',
        explanation: 'Never let a stranger view or control your phone screen.',
      },
      hi: {
        question: 'क्या आप अनजान कॉलर के कहने पर स्क्रीन-शेयरिंग या रिमोट कंट्रोल देने से मना करते हैं?',
        explanation: 'कभी किसी अनजान व्यक्ति को अपने फ़ोन की स्क्रीन देखने या चलाने न दें।',
      },
      gu: {
        question: 'શું તમે અજાણ્યા કૉલરના કહેવાથી સ્ક્રીન-શેરિંગ કે રિમોટ કંટ્રોલ આપવાની ના પાડો છો?',
        explanation: 'ક્યારેય કોઈ અજાણ્યા વ્યક્તિને તમારા ફોનની સ્ક્રીન જોવા કે ચલાવવા ન દો.',
      },
    },
  },

  // Domain G: Fraud & Communication Safety
  {
    id: 'safety-g1',
    domainId: 'fraud-communication',
    isAnchor: true,
    priorityTier: 1,
    allowedAnswerIds: ['yes', 'no', 'unsure', 'prefer_not_to_answer'],
    recommendationIds: ['rec-fraud-verification'],
    sourceIds: ['cert-in-senior-booklet', 'i4c-1930'],
    translations: {
      en: {
        question: 'Do you independently verify unexpected requests for money or personal information before acting?',
        explanation: 'Calling back on a saved or official number catches impersonation scams.',
      },
      hi: {
        question: 'क्या आप पैसे या निजी जानकारी की किसी अनजान मांग पर कदम उठाने से पहले अलग से जांच करते हैं?',
        explanation: 'पुराने सेव या आधिकारिक नंबर पर कॉल करने से नकली कॉलर पकड़े जाते हैं।',
      },
      gu: {
        question: 'શું તમે પૈસા કે ખાનગી માહિતીની કોઈપણ અજાણી વિનંતી પર પગલું ભરતાં પહેલાં અલગથી તપાસ કરો છો?',
        explanation: 'જૂના સેવ કરેલા કે સત્તાવાર નંબર પર કૉલ કરવાથી છેતરપિંડી પકડાઈ જાય છે.',
      },
    },
  },
  {
    id: 'safety-g2',
    domainId: 'fraud-communication',
    isAnchor: false,
    priorityTier: 1,
    allowedAnswerIds: ['yes', 'no', 'unsure', 'prefer_not_to_answer'],
    recommendationIds: ['rec-fraud-verification'],
    sourceIds: ['cert-in-senior-booklet'],
    translations: {
      en: {
        question: 'Do you always keep OTPs, UPI PINs, and banking passwords private from callers and messages?',
        explanation: 'Genuine banks and government offices never ask for your PIN or OTP.',
      },
      hi: {
        question: 'क्या आप OTP, UPI PIN और बैंकिंग पासवर्ड हमेशा कॉलर और संदेशों से गुप्त रखते हैं?',
        explanation: 'असली बैंक और सरकारी अधिकारी कभी आपका PIN या OTP नहीं मांगते।',
      },
      gu: {
        question: 'શું તમે OTP, UPI PIN અને બેંકિંગ પાસવર્ડ હંમેશા કૉલર અને મેસેજથી ખાનગી રાખો છો?',
        explanation: 'સાચી બેંક કે સરકારી અધિકારી ક્યારેય તમારો PIN કે OTP માંગતા નથી.',
      },
    },
  },
  {
    id: 'safety-g3',
    domainId: 'fraud-communication',
    isAnchor: false,
    priorityTier: 2,
    allowedAnswerIds: ['yes', 'no', 'unsure', 'prefer_not_to_answer'],
    recommendationIds: ['rec-fraud-verification'],
    sourceIds: ['cert-in-senior-booklet'],
    translations: {
      en: {
        question: 'Do you pause and check unexpected links or forwarded claims before tapping or sharing them?',
        explanation: 'Pausing before tapping or forwarding protects both you and your family.',
      },
      hi: {
        question: 'क्या आप अनजान लिंक खोलने या फॉरवर्ड संदेश आगे भेजने से पहले रुककर जांचते हैं?',
        explanation: 'थोड़ा ठहरकर जांच करने से आप और आपका परिवार दोनों सुरक्षित रहते हैं।',
      },
      gu: {
        question: 'શું તમે અજાણી લિંક ખોલતા કે ફોરવર્ડ મેસેજ આગળ મોકલતા પહેલાં થોભીને તપાસો છો?',
        explanation: 'થોભીને તપાસ કરવાથી તમે અને તમારો પરિવાર બંને સુરક્ષિત રહો છો.',
      },
    },
  },

  // Domain H: Backup, Recovery & Loss Preparation
  {
    id: 'safety-h1',
    domainId: 'backup-recovery',
    isAnchor: true,
    priorityTier: 3,
    allowedAnswerIds: ['yes', 'no', 'unsure', 'prefer_not_to_answer'],
    recommendationIds: ['rec-backup-recovery'],
    sourceIds: ['cert-in-senior-booklet'],
    translations: {
      en: {
        question: 'Do you have a safe way to recover important contacts or photos if your phone stops working or is lost?',
        explanation: 'Account or device backups help keep important memories and contacts safe.',
      },
      hi: {
        question: 'यदि आपका फ़ोन खराब हो जाए या गुम हो जाए, तो क्या आपके पास ज़रूरी संपर्क और फोटो वापस पाने का बैकअप है?',
        explanation: 'बैकअप रखने से ज़रूरी नंबर और यादें सुरक्षित रहती हैं।',
      },
      gu: {
        question: 'જો તમારો ફોન બગડી જાય કે ખોવાય, તો શું તમારી પાસે જરૂરી કોન્ટેક્ટ્સ અને ફોટા પાછા મેળવવાનો બેકઅપ છે?',
        explanation: 'બેકઅપ રાખવાથી જરૂરી નંબરો અને યાદો સુરક્ષિત રહે છે.',
      },
    },
  },
  {
    id: 'safety-h2',
    domainId: 'backup-recovery',
    isAnchor: false,
    priorityTier: 3,
    allowedAnswerIds: ['yes', 'no', 'unsure', 'not_applicable', 'prefer_not_to_answer'],
    recommendationIds: ['rec-backup-recovery'],
    sourceIds: ['android-security'],
    translations: {
      en: {
        question: 'Do you know where your phone’s official lost-device recovery option is located in Settings?',
        explanation: 'Knowing where Find My Device / Find My iPhone lives helps in an emergency.',
      },
      hi: {
        question: 'क्या आप जानते हैं कि फ़ोन की Settings में फ़ोन गुम होने पर उसे खोजने का आधिकारिक विकल्प कहाँ है?',
        explanation: 'Find My Device / Find My iPhone की जानकारी आपात स्थिति में बहुत मदद करती है।',
      },
      gu: {
        question: 'શું તમે જાણો છો કે ફોન ખોવાય ત્યારે તેને શોધવાનો સત્તાવાર વિકલ્પ Settings માં ક્યાં છે?',
        explanation: 'Find My Device / Find My iPhone ની જાણકારી કટોકટીમાં ખૂબ મદદરૂપ થાય છે.',
      },
    },
  },
  {
    id: 'safety-h3',
    domainId: 'backup-recovery',
    isAnchor: false,
    priorityTier: 1,
    allowedAnswerIds: ['yes', 'no', 'unsure', 'prefer_not_to_answer'],
    recommendationIds: ['rec-backup-recovery'],
    sourceIds: ['i4c-1930'],
    translations: {
      en: {
        question: 'Do you know how to contact your bank’s official helpline and 1930 if your phone or account is compromised?',
        explanation: 'Keeping official numbers written safely at home lets you act quickly without searching random ads.',
      },
      hi: {
        question: 'क्या आप जानते हैं कि फ़ोन या खाते में गड़बड़ी होने पर बैंक की आधिकारिक हेल्पलाइन और 1930 पर कैसे संपर्क करें?',
        explanation: 'घर पर लिखे आधिकारिक नंबर रखने से आपको इंटरनेट पर नकली नंबर नहीं खोजने पड़ते।',
      },
      gu: {
        question: 'શું તમે જાણો છો કે ફોન કે ખાતામાં શંકાસ્પદ બનાવ બને ત્યારે બેંકની સત્તાવાર હેલ્પલાઇન અને 1930 નો સંપર્ક કેવી રીતે કરવો?',
        explanation: 'ઘરે લખેલા સત્તાવાર નંબર રાખવાથી તમારે ઇન્ટરનેટ પર નકલી નંબર શોધવા પડતા નથી.',
      },
    },
  },
];

export function getQuestionsForMode(mode) {
  return mode === 'quick'
    ? SAFETY_CHECKUP_QUESTIONS.filter((q) => q.isAnchor)
    : SAFETY_CHECKUP_QUESTIONS;
}
