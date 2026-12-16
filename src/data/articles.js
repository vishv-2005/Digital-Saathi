export const ARTICLE_CATEGORIES = [
  {
    id: 'smartphone',
    icon: 'Smartphone',
    en: 'Smartphone Basics',
    hi: 'स्मार्टफोन की मूल बातें',
    gu: 'સ્માર્ટફોનની મૂળભૂત વાતો',
  },
  {
    id: 'internet',
    icon: 'Globe',
    en: 'Internet Fundamentals',
    hi: 'इंटरनेट के मूल सिद्धांत',
    gu: 'ઇન્ટરનેટના મૂળ સિદ્ધાંતો',
  },
  {
    id: 'communication',
    icon: 'Mail',
    en: 'Digital Communication',
    hi: 'डिजिटल संवाद',
    gu: 'ડિજિટલ સંવાદ',
  },
  {
    id: 'safety',
    icon: 'ShieldCheck',
    en: 'Cyber Safety',
    hi: 'साइबर सुरक्षा',
    gu: 'સાયબર સુરક્ષા',
  },
  {
    id: 'social',
    icon: 'Users',
    en: 'Social Media Awareness',
    hi: 'सोशल मीडिया जागरूकता',
    gu: 'સોશિયલ મીડિયા જાગૃતિ',
  },
  {
    id: 'gaming',
    icon: 'Gamepad2',
    en: 'Online Gaming Safety',
    hi: 'ऑनलाइन गेमिंग सुरक्षा',
    gu: 'ઓનલાઇન ગેમિંગ સુરક્ષા',
  },
  {
    id: 'payments',
    icon: 'Wallet',
    en: 'Digital Payment Awareness',
    hi: 'डिजिटल भुगतान जागरूकता',
    gu: 'ડિજિટલ ચુકવણી જાગૃતિ',
  },
  {
    id: 'ai',
    icon: 'Bot',
    en: 'AI Awareness',
    hi: 'AI जागरूकता',
    gu: 'AI જાગૃતિ',
  },
];

export const kidsArticles = [
  {
    id: 'art-smartphone-permissions',
    categoryId: 'smartphone',
    readingMinutes: 4,
    illustrationVariant: 'smartphone',
    relatedLessonId: 1,
    relatedActivitySection: 'kids-play',
    relatedArticleIds: ['art-internet-links', 'art-strong-passwords'],
    en: {
      title: 'Understanding Your Smartphone & Application Permissions',
      intro: 'Learn what smartphone settings and app permissions do, and how to spot when an app asks for too much access.',
      objectives: [
        'Understand why apps ask for permissions like Camera, Location, or Contacts',
        'Know how to check and manage device settings safely',
        'Spot suspicious permission requests before installing an app',
      ],
      explanation:
        'A smartphone is a pocket computer that runs small programs called apps. When you install an app, it may ask for permission to use parts of your phone — like the camera, microphone, or location. Safe apps only ask for what they truly need to work.',
      illustratedExample:
        'A flashlight app only needs access to the phone light. If it asks to read your contacts or messages, that is a warning sign!',
      realWorldExamples: [
        'A video-call app needs the camera and microphone so your family can see and hear you.',
        'A map app needs location only while you are looking for directions.',
        'A puzzle game does NOT need your phone contacts or photo gallery.',
      ],
      safetyInstructions: [
        'Always ask a parent or guardian before downloading any new app.',
        'Download apps only from official stores like Google Play Store or Apple App Store.',
        'Review app permissions in Settings and turn off access that is not needed.',
      ],
      dos: [
        'Keep your phone screen locked with a PIN or pattern.',
        'Check who developed the app and read reviews with an adult.',
      ],
      donts: [
        'Do not tap "Allow All" without reading what the app is asking for.',
        'Do not install APK files or apps sent through unknown chat links.',
      ],
      knowledgeCheck: {
        question: 'You download a simple calculator app and it asks for access to your Contacts and Camera. What should you do?',
        options: [
          'Deny the permission and tell a parent or guardian',
          'Allow everything quickly so the app opens',
          'Share your home address in the app',
          'Send the app link to all your friends',
        ],
        correctIndex: 0,
        explanation:
          'A calculator does not need your Contacts or Camera. Denying unnecessary permissions and asking a trusted adult keeps your device safe.',
      },
      relatedActivityLabel: 'Practise in the Smartphone Simulator',
      keyTakeaways: [
        'Apps should only get permissions they genuinely need.',
        'Official app stores are much safer than random download links.',
        'Regularly checking Settings keeps your device private.',
      ],
    },
    hi: {
      title: 'अपने स्मार्टफोन और ऐप अनुमतियों को समझना',
      intro: 'जानें कि स्मार्टफोन सेटिंग्स और ऐप अनुमतियाँ क्या करती हैं, और जब कोई ऐप अधिक जानकारी मांगे तो कैसे पहचानें।',
      objectives: [
        'समझें कि ऐप कैमरा, लोकेशन या कॉन्टैक्ट्स जैसी अनुमतियाँ क्यों मांगते हैं',
        'डिवाइस सेटिंग्स को सुरक्षित रूप से जांचना और प्रबंधित करना सीखें',
        'ऐप इंस्टॉल करने से पहले संदिग्ध अनुमति अनुरोधों को पहचानें',
      ],
      explanation:
        'स्मार्टफोन एक छोटा कंप्यूटर है जो ऐप चलाता है। जब आप कोई ऐप इंस्टॉल करते हैं, तो वह कैमरा, माइक्रोफ़ोन या लोकेशन जैसी अनुमति मांग सकता है। सुरक्षित ऐप केवल वही अनुमतियां मांगते हैं जिनकी उन्हें वास्तव में आवश्यकता होती है।',
      illustratedExample:
        'एक टॉर्च ऐप को केवल फोन की लाइट की आवश्यकता होती है। यदि वह आपके कॉन्टैक्ट्स या संदेश पढ़ने की अनुमति मांगे, तो यह एक चेतावनी संकेत है!',
      realWorldExamples: [
        'वीडियो-कॉल ऐप को कैमरा और माइक्रोफ़ोन चाहिए ताकि आपका परिवार आपको देख और सुन सके।',
        'मैप ऐप को केवल रास्ता दिखाते समय लोकेशन की आवश्यकता होती है।',
        'पहेली गेम को आपके फोन कॉन्टैक्ट्स या फोटो गैलरी की आवश्यकता नहीं होती।',
      ],
      safetyInstructions: [
        'कोई भी नया ऐप डाउनलोड करने से पहले हमेशा माता-पिता या अभिभावक से पूछें।',
        'केवल Google Play Store या Apple App Store जैसे आधिकारिक स्टोर से ही ऐप डाउनलोड करें।',
        'सेटिंग्स में ऐप अनुमतियों की समीक्षा करें और अनावश्यक पहुँच बंद करें।',
      ],
      dos: [
        'अपने फोन की स्क्रीन को पिन या पैटर्न से लॉक रखें।',
        'बड़ों के साथ ऐप बनाने वाले और समीक्षाओं की जाँच करें।',
      ],
      donts: [
        'बिना पढ़े "सभी की अनुमति दें (Allow All)" पर टैप न करें।',
        'अनजान चैट लिंक से भेजी गई ऐप फ़ाइलें इंस्टॉल न करें।',
      ],
      knowledgeCheck: {
        question: 'आप एक साधारण कैलकुलेटर ऐप डाउनलोड करते हैं और वह आपके कॉन्टैक्ट्स और कैमरा की अनुमति मांगता है। आपको क्या करना चाहिए?',
        options: [
          'अनुमति अस्वीकार करें और माता-पिता या अभिभावक को बताएं',
          'ऐप खोलने के लिए तुरंत सब कुछ स्वीकार करें',
          'ऐप में अपना घर का पता साझा करें',
          'ऐप का लिंक अपने सभी दोस्तों को भेजें',
        ],
        correctIndex: 0,
        explanation:
          'कैलकुलेटर को आपके कॉन्टैक्ट्स या कैमरा की आवश्यकता नहीं होती। अनावश्यक अनुमतियां रोकना और बड़ों को बताना आपको सुरक्षित रखता है।',
      },
      relatedActivityLabel: 'स्मार्टफोन सिमुलेटर में अभ्यास करें',
      keyTakeaways: [
        'ऐप्स को केवल वही अनुमतियां मिलनी चाहिए जिनकी उन्हें वास्तव में जरूरत है।',
        'आधिकारिक ऐप स्टोर अनजान लिंक से कहीं अधिक सुरक्षित हैं।',
        'सेटिंग्स की नियमित जाँच आपके डिवाइस को निजी रखती है।',
      ],
    },
    gu: {
      title: 'તમારો સ્માર્ટફોન અને એપ પરવાનગીઓને સમજવી',
      intro: 'જાણો કે સ્માર્ટફોન સેટિંગ્સ અને એપ પરવાનગીઓ શું કરે છે, અને જ્યારે કોઈ એપ વધુ પડતી ઍક્સેસ માંગે ત્યારે કેવી રીતે ઓળખવું.',
      objectives: [
        'સમજો કે એપ્સ કેમેરા, લોકેશન કે કોન્ટેક્ટ્સ જેવી પરવાનગીઓ કેમ માંગે છે',
        'ડિવાઇસ સેટિંગ્સ સુરક્ષિત રીતે તપાસતા અને સંચાલિત કરતા શીખો',
        'એપ ઇન્સ્ટોલ કરતા પહેલા શંકાસ્પદ પરવાનગી વિનંતીઓ ઓળખો',
      ],
      explanation:
        'સ્માર્ટફોન એક નાનું કમ્પ્યુટર છે જે એપ્સ ચલાવે છે. જ્યારે તમે કોઈ એપ ઇન્સ્ટોલ કરો છો, ત્યારે તે કેમેરા, માઇક્રોફોન કે લોકેશન વાપરવાની પરવાનગી માંગી શકે છે. સુરક્ષિત એપ્સ માત્ર તેટલી જ પરવાનગી માંગે છે જેટલી તેમને કામ કરવા માટે જરૂરી હોય.',
      illustratedExample:
        'ફ્લેશલાઇટ એપને માત્ર ફોનની લાઇટની જરૂર હોય છે. જો તે તમારા કોન્ટેક્ટ્સ કે સંદેશા વાંચવાની પરવાનગી માંગે, તો તે ચેતવણીની નિશાની છે!',
      realWorldExamples: [
        'વીડિયો-કોલ એપને કેમેરા અને માઇક્રોફોનની જરૂર હોય છે જેથી તમારો પરિવાર તમને જોઈ અને સાંભળી શકે.',
        'મેપ એપને માત્ર રસ્તો શોધતી વખતે જ લોકેશનની જરૂર હોય છે.',
        'પઝલ ગેમને તમારા ફોન કોન્ટેક્ટ્સ કે ફોટો ગેલેરીની જરૂર હોતી નથી.',
      ],
      safetyInstructions: [
        'કોઈપણ નવી એપ ડાઉનલોડ કરતા પહેલા હંમેશા માતા-પિતા અથવા વાલીને પૂછો.',
        'માત્ર Google Play Store કે Apple App Store જેવા સત્તાવાર સ્ટોરમાંથી જ એપ ડાઉનલોડ કરો.',
        'સેટિંગ્સમાં એપ પરવાનગીઓ તપાસો અને બિનજરૂરી ઍક્સેસ બંધ કરો.',
      ],
      dos: [
        'તમારા ફોનની સ્ક્રીનને પિન અથવા પેટર્નથી લોક રાખો.',
        'વડીલ સાથે એપ કોણે બનાવી છે તે અને રિવ્યુ તપાસો.',
      ],
      donts: [
        'વાંચ્યા વિના "બધાની પરવાનગી આપો" પર ટેપ કરશો નહીં.',
        'અજાણી ચેટ લિંક દ્વારા મોકલેલી એપ ફાઇલો ઇન્સ્ટોલ કરશો નહીં.',
      ],
      knowledgeCheck: {
        question: 'તમે એક સાદી કેલ્ક્યુલેટર એપ ડાઉનલોડ કરો છો અને તે તમારા કોન્ટેક્ટ્સ અને કેમેરાની પરવાનગી માંગે છે. તમારે શું કરવું જોઈએ?',
        options: [
          'પરવાનગી નકારો અને માતા-પિતા અથવા વાલીને જણાવો',
          'એપ ખોલવા માટે ઝડપથી બધું સ્વીકારી લો',
          'એપમાં તમારા ઘરનું સરનામું શેર કરો',
          'એપની લિંક તમારા બધા મિત્રોને મોકલો',
        ],
        correctIndex: 0,
        explanation:
          'કેલ્ક્યુલેટરને તમારા કોન્ટેક્ટ્સ કે કેમેરાની જરૂર હોતી નથી. બિનજરૂરી પરવાનગી નકારવી અને વિશ્વાસુ વડીલને જણાવવું તમને સુરક્ષિત રાખે છે.',
      },
      relatedActivityLabel: 'સ્માર્ટફોન સિમ્યુલેટરમાં અભ્યાસ કરો',
      keyTakeaways: [
        'એપ્સને માત્ર તેટલી જ પરવાનગી મળવી જોઈએ જેટલી તેમને ખરેખર જરૂર હોય.',
        'સત્તાવાર એપ સ્ટોર અજાણી લિંક્સ કરતાં વધુ સુરક્ષિત છે.',
        'નિયમિત સેટિંગ્સ તપાસવાથી તમારું ડિવાઇસ ખાનગી રહે છે.',
      ],
    },
  },
  {
    id: 'art-internet-links',
    categoryId: 'internet',
    readingMinutes: 4,
    illustrationVariant: 'internet',
    relatedLessonId: 1,
    relatedActivitySection: 'kids-play',
    relatedArticleIds: ['art-smartphone-permissions', 'art-phishing-messages'],
    en: {
      title: 'Websites, Search Engines & Understanding Links Safely',
      intro: 'Discover how browsers and search engines work, and how to check if a web link is safe before clicking.',
      objectives: [
        'Know the difference between a web browser and a search engine',
        'Identify safe website addresses (HTTPS and trusted domains)',
        'Avoid misleading ads and unsafe download buttons',
      ],
      explanation:
        'A web browser (like Chrome or Safari) is the window you use to open websites. A search engine helps you find websites by typing keywords. Every website has an address (URL). Checking the address carefully helps you stay away from fake look-alike sites.',
      illustratedExample:
        'Trusted websites start with "https://" with a padlock icon and have clear, correctly spelled names. Fake sites often use strange spellings like "g00gle-free-prize.xyz".',
      realWorldExamples: [
        'Using a school-approved science portal for a project.',
        'Reading the web address carefully before clicking a search result.',
        'Ignoring flashing "Download Now!" ads that appear on the side of a page.',
      ],
      safetyInstructions: [
        'Look for "https://" and check the exact spelling of the website name.',
        'Ask a parent or teacher before downloading any file from the internet.',
        'Use child-safe search settings when researching school topics.',
      ],
      dos: [
        'Bookmark trusted educational websites so you can open them directly.',
        'Close pop-up tabs that claim your device has a virus.',
      ],
      donts: [
        'Do not click shortened or unfamiliar links sent by strangers.',
        'Do not download files ending in unknown extensions without adult approval.',
      ],
      knowledgeCheck: {
        question: 'Which website address looks safest for checking school information?',
        options: [
          'https://ncert.nic.in',
          'http://free-school-gift-win99.xyz',
          'http://ncert-login-prize.click',
          'bit.ly/unknown-download-now',
        ],
        correctIndex: 0,
        explanation:
          'Official domains with https:// and clear, accurate spelling are trustworthy. Random prize or shortened unknown links are risky.',
      },
      relatedActivityLabel: 'Play "Real or Fake?" in Practice Centre',
      keyTakeaways: [
        'Always inspect the website address before clicking or entering info.',
        'Flashing "You Won!" or "Download Here!" banners are often tricks.',
        'Bookmarking trusted sites is a smart habit.',
      ],
    },
    hi: {
      title: 'वेबसाइट, सर्च इंजन और लिंक को सुरक्षित रूप से समझना',
      intro: 'जानें कि ब्राउज़र और सर्च इंजन कैसे काम करते हैं, और क्लिक करने से पहले वेब लिंक सुरक्षित है या नहीं, यह कैसे जांचें।',
      objectives: [
        'वेब ब्राउज़र और सर्च इंजन के बीच अंतर समझें',
        'सुरक्षित वेबसाइट पते (HTTPS और भरोसेमंद डोमेन) की पहचान करें',
        'भ्रामक विज्ञापनों और असुरक्षित डाउनलोड बटन से बचें',
      ],
      explanation:
        'वेब ब्राउज़र (जैसे Chrome या Safari) वह खिड़की है जिससे आप वेबसाइट खोलते हैं। सर्च इंजन आपको कीवर्ड टाइप करके वेबसाइट खोजने में मदद करता है। हर वेबसाइट का एक पता (URL) होता है। पते को ध्यान से देखने से आप नकली वेबसाइटों से बच सकते हैं।',
      illustratedExample:
        'भरोसेमंद वेबसाइट "https://" और ताले के निशान से शुरू होती हैं और उनकी स्पेलिंग सही होती है। नकली साइटें अक्सर "g00gle-free-prize.xyz" जैसी अजीब स्पेलिंग का उपयोग करती हैं।',
      realWorldExamples: [
        'प्रोजेक्ट के लिए स्कूल द्वारा अनुमोदित विज्ञान पोर्टल का उपयोग करना।',
        'सर्च परिणाम पर क्लिक करने से पहले वेब पता ध्यान से पढ़ना।',
        'पेज के किनारे दिखने वाले चमकते "Download Now!" विज्ञापनों को अनदेखा करना।',
      ],
      safetyInstructions: [
        '"https://" देखें और वेबसाइट के नाम की सही स्पेलिंग जांचें।',
        'इंटरनेट से कोई भी फ़ाइल डाउनलोड करने से पहले माता-पिता या शिक्षक से पूछें।',
        'स्कूल के विषय खोजते समय चाइल्ड-सेफ सर्च सेटिंग्स का उपयोग करें।',
      ],
      dos: [
        'भरोसेमंद शैक्षिक वेबसाइटों को बुकमार्क करें ताकि आप उन्हें सीधे खोल सकें।',
        'उन पॉप-अप टैब को बंद करें जो दावा करते हैं कि आपके डिवाइस में वायरस है।',
      ],
      donts: [
        'अजनबियों द्वारा भेजे गए छोटे या अनजान लिंक पर क्लिक न करें।',
        'बड़ों की अनुमति के बिना अनजान फ़ाइलें डाउनलोड न करें।',
      ],
      knowledgeCheck: {
        question: 'स्कूल की जानकारी देखने के लिए कौन सा वेबसाइट पता सबसे सुरक्षित लगता है?',
        options: [
          'https://ncert.nic.in',
          'http://free-school-gift-win99.xyz',
          'http://ncert-login-prize.click',
          'bit.ly/unknown-download-now',
        ],
        correctIndex: 0,
        explanation:
          'https:// और सही स्पेलिंग वाले आधिकारिक डोमेन भरोसेमंद होते हैं। अनजान इनाम या छोटे किए गए लिंक जोखिम भरे होते हैं।',
      },
      relatedActivityLabel: 'प्रैक्टिस सेंटर में "असली या नकली?" खेलें',
      keyTakeaways: [
        'क्लिक करने से पहले हमेशा वेबसाइट का पता जांचें।',
        'चमकते "आप जीत गए!" बैनर अक्सर जाल होते हैं।',
        'भरोसेमंद साइटों को बुकमार्क करना एक स्मार्ट आदत है।',
      ],
    },
    gu: {
      title: 'વેબસાઇટ્સ, સર્ચ એન્જિન અને લિંક્સને સુરક્ષિત રીતે સમજવી',
      intro: 'જાણો કે બ્રાઉઝર અને સર્ચ એન્જિન કેવી રીતે કામ કરે છે, અને ક્લિક કરતા પહેલા વેબ લિંક સુરક્ષિત છે કે નહીં તે કેવી રીતે તપાસવું.',
      objectives: [
        'વેબ બ્રાઉઝર અને સર્ચ એન્જિન વચ્ચેનો તફાવત સમજો',
        'સુરક્ષિત વેબસાઇટ સરનામાં (HTTPS અને વિશ્વાસુ ડોમેન) ઓળખો',
        'ભ્રામક જાહેરાતો અને અસુરક્ષિત ડાઉનલોડ બટનોથી બચો',
      ],
      explanation:
        'વેબ બ્રાઉઝર (જેમ કે Chrome કે Safari) એ બારી છે જેનાથી તમે વેબસાઇટ ખોલો છો. સર્ચ એન્જિન તમને કીવર્ડ લખીને વેબસાઇટ શોધવામાં મદદ કરે છે. દરેક વેબસાઇટનું સરનામું (URL) હોય છે. સરનામું ધ્યાનથી તપાસવાથી તમે નકલી સાઇટ્સથી બચી શકો છો.',
      illustratedExample:
        'વિશ્વાસુ વેબસાઇટ્સ "https://" અને તાળાના નિશાનથી શરૂ થાય છે અને તેમની જોડણી સાચી હોય છે. નકલી સાઇટ્સ ઘણીવાર "g00gle-free-prize.xyz" જેવી વિચિત્ર જોડણી વાપરે છે.',
      realWorldExamples: [
        'પ્રોજેક્ટ માટે શાળા દ્વારા માન્ય વિજ્ઞાન પોર્ટલનો ઉપયોગ કરવો.',
        'સર્ચ પરિણામ પર ક્લિક કરતા પહેલા વેબ સરનામું ધ્યાનથી વાંચવું.',
        'પેજની બાજુમાં દેખાતી ચમકતી "Download Now!" જાહેરાતોને અવગણવી.',
      ],
      safetyInstructions: [
        '"https://" જુઓ અને વેબસાઇટના નામની ચોક્કસ જોડણી તપાસો.',
        'ઇન્ટરનેટ પરથી કોઈપણ ફાઇલ ડાઉનલોડ કરતા પહેલા માતા-પિતા કે શિક્ષકને પૂછો.',
        'શાળાના વિષયો શોધતી વખતે ચાઇલ્ડ-સેફ સર્ચ સેટિંગ્સનો ઉપયોગ કરો.',
      ],
      dos: [
        'વિશ્વાસુ શૈક્ષણિક વેબસાઇટ્સને બુકમાર્ક કરો જેથી તમે તેને સીધી ખોલી શકો.',
        'તમારા ડિવાઇસમાં વાયરસ હોવાનો દાવો કરતા પોપ-અપ ટેબ બંધ કરો.',
      ],
      donts: [
        'અજાણ્યા લોકોએ મોકલેલી ટૂંકી કે અજાણી લિંક્સ પર ક્લિક કરશો નહીં.',
        'વડીલની મંજૂરી વિના અજાણી ફાઇલો ડાઉનલોડ કરશો નહીં.',
      ],
      knowledgeCheck: {
        question: 'શાળાની માહિતી તપાસવા માટે કયું વેબસાઇટ સરનામું સૌથી સુરક્ષિત લાગે છે?',
        options: [
          'https://ncert.nic.in',
          'http://free-school-gift-win99.xyz',
          'http://ncert-login-prize.click',
          'bit.ly/unknown-download-now',
        ],
        correctIndex: 0,
        explanation:
          'https:// અને સાચી જોડણી ધરાવતા સત્તાવાર ડોમેન વિશ્વાસપાત્ર હોય છે. અજાણી ઈનામ કે ટૂંકી લિંક્સ જોખમી હોય છે.',
      },
      relatedActivityLabel: 'પ્રેક્ટિસ સેન્ટરમાં "સાચું કે નકલી?" રમો',
      keyTakeaways: [
        'ક્લિક કરતા પહેલા હંમેશા વેબસાઇટનું સરનામું તપાસો.',
        'ચમકતા "તમે જીતી ગયા!" બેનરો ઘણીવાર જાળ હોય છે.',
        'વિશ્વાસુ સાઇટ્સને બુકમાર્ક કરવી એ સારી ટેવ છે.',
      ],
    },
  },
  {
    id: 'art-digital-communication',
    categoryId: 'communication',
    readingMinutes: 3,
    illustrationVariant: 'communication',
    relatedLessonId: 5,
    relatedActivitySection: 'kids-play',
    relatedArticleIds: ['art-social-footprint', 'art-phishing-messages'],
    en: {
      title: 'Responsible Email & Messaging Communication',
      intro: 'Learn how emails and messaging apps work, and how to communicate politely and safely online.',
      objectives: [
        'Understand how email addresses and chat messages work',
        'Practise respectful and kind online communication',
        'Know when not to reply to unknown senders',
      ],
      explanation:
        'Emails and messaging apps let us send notes, homework, and greetings to friends, teachers, and family in seconds. Just like talking in a classroom, we should use kind, clear words and never send angry or hurtful messages.',
      illustratedExample:
        'A polite email to a teacher has a clear subject line, a respectful greeting ("Hello Ma\'am"), and your name at the end.',
      realWorldExamples: [
        'Sending a school assignment to your teacher\'s verified email address.',
        'Wishing grandparents "Happy Birthday" in a family group chat.',
        'Asking a parent before replying to an email from an unknown sender.',
      ],
      safetyInstructions: [
        'Never open attachments from unknown email senders.',
        'Do not forward rumours or unverified messages to others.',
        'Keep your tone respectful — remember there is a real person on the other side.',
      ],
      dos: [
        'Think before you send: would you say this in person?',
        'Verify the sender\'s address before replying.',
      ],
      donts: [
        'Do not reply to rude or threatening messages — save a screenshot and tell an adult.',
        'Do not share family phone numbers in public chat groups.',
      ],
      knowledgeCheck: {
        question: 'You receive an email from someone you do not know with an attachment called "Free_Gift.zip". What should you do?',
        options: [
          'Do not open it and show it to a parent or teacher',
          'Download and open the file immediately',
          'Forward it to all your classmates',
          'Reply with your phone number',
        ],
        correctIndex: 0,
        explanation:
          'Unknown attachments can contain harmful software. Always avoid opening them and ask a trusted adult.',
      },
      relatedActivityLabel: 'Play "Safe or Unsafe?" in Practice Centre',
      keyTakeaways: [
        'Be polite, clear, and thoughtful in every message.',
        'Never open attachments from strangers.',
        'Pause and verify before forwarding messages.',
      ],
    },
    hi: {
      title: 'जिम्मेदार ईमेल और मैसेजिंग संवाद',
      intro: 'जानें कि ईमेल और मैसेजिंग ऐप कैसे काम करते हैं, और ऑनलाइन विनम्रता व सुरक्षा से बात कैसे करें।',
      objectives: [
        'समझें कि ईमेल पते और चैट संदेश कैसे काम करते हैं',
        'सम्मानजनक और दयालु ऑनलाइन संवाद का अभ्यास करें',
        'जानें कि अनजान प्रेषकों को जवाब कब नहीं देना है',
      ],
      explanation:
        'ईमेल और मैसेजिंग ऐप हमें सेकंडों में दोस्तों, शिक्षकों और परिवार को संदेश व होमवर्क भेजने देते हैं। कक्षा में बात करने की तरह, हमें स्पष्ट और विनम्र शब्दों का उपयोग करना चाहिए।',
      illustratedExample:
        'शिक्षक को भेजे गए विनम्र ईमेल में एक स्पष्ट विषय (Subject), सम्मानजनक अभिवादन और अंत में आपका नाम होता है।',
      realWorldExamples: [
        'अपने शिक्षक के सत्यापित ईमेल पते पर स्कूल असाइनमेंट भेजना।',
        'परिवार के ग्रुप चैट में दादा-दादी को जन्मदिन की बधाई देना।',
        'अनजान व्यक्ति के ईमेल का जवाब देने से पहले माता-पिता से पूछना।',
      ],
      safetyInstructions: [
        'अनजान ईमेल प्रेषकों के अटैचमेंट कभी न खोलें।',
        'अफवाहें या बिना जाँचे संदेश आगे न भेजें।',
        'हमेशा सम्मानजनक भाषा रखें — स्क्रीन के दूसरी तरफ एक असली व्यक्ति है।',
      ],
      dos: [
        'भेजने से पहले सोचें: क्या आप यह बात सामने कह सकते हैं?',
        'जवाब देने से पहले भेजने वाले का पता जाँचें।',
      ],
      donts: [
        'अभद्र या धमकी भरे संदेशों का जवाब न दें — स्क्रीनशॉट सहेजें और बड़ों को बताएं।',
        'सार्वजनिक चैट समूहों में परिवार के फोन नंबर साझा न करें।',
      ],
      knowledgeCheck: {
        question: 'आपको किसी अनजान व्यक्ति से "Free_Gift.zip" अटैचमेंट वाला ईमेल मिलता है। आपको क्या करना चाहिए?',
        options: [
          'इसे न खोलें और माता-पिता या शिक्षक को दिखाएं',
          'फ़ाइल को तुरंत डाउनलोड करके खोलें',
          'इसे अपने सभी सहपाठियों को भेजें',
          'अपने फोन नंबर के साथ जवाब दें',
        ],
        correctIndex: 0,
        explanation:
          'अनजान अटैचमेंट में नुकसानदायक सॉफ़्टवेयर हो सकता है। इन्हें कभी न खोलें और भरोसेमंद बड़े से पूछें।',
      },
      relatedActivityLabel: 'प्रैक्टिस सेंटर में "सुरक्षित या असुरक्षित?" खेलें',
      keyTakeaways: [
        'हर संदेश में विनम्र और विचारशील रहें।',
        'अजनबियों के अटैचमेंट कभी न खोलें।',
        'संदेश आगे भेजने से पहले रुकें और जांचें।',
      ],
    },
    gu: {
      title: 'જવાબદાર ઈમેલ અને મેસેજિંગ સંવાદ',
      intro: 'જાણો કે ઈમેલ અને મેસેજિંગ એપ્સ કેવી રીતે કામ કરે છે, અને ઓનલાઇન વિનમ્રતા અને સુરક્ષા સાથે વાત કેવી રીતે કરવી.',
      objectives: [
        'સમજો કે ઈમેલ સરનામાં અને ચેટ સંદેશા કેવી રીતે કામ કરે છે',
        'આદરપૂર્ણ અને દયાળુ ઓનલાઇન સંવાદનો અભ્યાસ કરો',
        'જાણો કે અજાણ્યા મોકલનારાઓને જવાબ ક્યારે ન આપવો',
      ],
      explanation:
        'ઈમેલ અને મેસેજિંગ એપ્સ આપણને સેકન્ડોમાં મિત્રો, શિક્ષકો અને પરિવારને સંદેશા અને હોમવર્ક મોકલવા દે છે. વર્ગખંડમાં વાત કરવાની જેમ, આપણે સ્પષ્ટ અને વિનમ્ર શબ્દો વાપરવા જોઈએ.',
      illustratedExample:
        'શિક્ષકને મોકલેલા વિનમ્ર ઈમેલમાં સ્પષ્ટ વિષય (Subject), આદરપૂર્ણ સંબોધન અને અંતે તમારું નામ હોય છે.',
      realWorldExamples: [
        'તમારા શિક્ષકના ચકાસાયેલ ઈમેલ પર શાળાનું અસાઇનમેન્ટ મોકલવું.',
        'પરિવારના ગ્રુપ ચેટમાં દાદા-દાદીને જન્મદિવસની શુભેચ્છા પાઠવવી.',
        'અજાણ્યા મોકલનારના ઈમેલનો જવાબ આપતા પહેલા માતા-પિતાને પૂછવું.',
      ],
      safetyInstructions: [
        'અજાણ્યા ઈમેલ મોકલનારાઓના અટેચમેન્ટ ક્યારેય ખોલશો નહીં.',
        'અફવાઓ કે તપાસ્યા વિનાના સંદેશા આગળ મોકલશો નહીં.',
        'હંમેશા આદરપૂર્ણ ભાષા રાખો — સ્ક્રીનની બીજી બાજુ એક વાસ્તવિક વ્યક્તિ છે.',
      ],
      dos: [
        'મોકલતા પહેલા વિચારો: શું તમે આ વાત રૂબરૂ કહી શકો?',
        'જવાબ આપતા પહેલા મોકલનારનું સરનામું તપાસો.',
      ],
      donts: [
        'અભદ્ર કે ધમકીભર્યા સંદેશાઓનો જવાબ ન આપો — સ્ક્રીનશોટ સાચવો અને વડીલને જણાવો.',
        'જાહેર ચેટ ગ્રુપમાં પરિવારના ફોન નંબર શેર કરશો નહીં.',
      ],
      knowledgeCheck: {
        question: 'તમને અજાણી વ્યક્તિ તરફથી "Free_Gift.zip" અટેચમેન્ટ સાથેનો ઈમેલ મળે છે. તમારે શું કરવું જોઈએ?',
        options: [
          'તેને ન ખોલો અને માતા-પિતા અથવા શિક્ષકને બતાવો',
          'ફાઇલ તરત જ ડાઉનલોડ કરીને ખોલો',
          'તેને તમારા બધા મિત્રોને ફોરવર્ડ કરો',
          'તમારા ફોન નંબર સાથે જવાબ આપો',
        ],
        correctIndex: 0,
        explanation:
          'અજાણ્યા અટેચમેન્ટમાં નુકસાનકારક સોફ્ટવેર હોઈ શકે છે. તેને ક્યારેય ન ખોલો અને વિશ્વાસુ વડીલને પૂછો.',
      },
      relatedActivityLabel: 'પ્રેક્ટિસ સેન્ટરમાં "સુરક્ષિત કે અસુરક્ષિત?" રમો',
      keyTakeaways: [
        'દરેક સંદેશમાં વિનમ્ર અને વિચારશીલ રહો.',
        'અજાણ્યા લોકોના અટેચમેન્ટ ક્યારેય ખોલશો નહીં.',
        'સંદેશ આગળ મોકલતા પહેલા થોભો અને તપાસો.',
      ],
    },
  },
  {
    id: 'art-strong-passwords',
    categoryId: 'safety',
    readingMinutes: 4,
    illustrationVariant: 'safety',
    relatedLessonId: 3,
    relatedActivitySection: 'kids-play',
    relatedArticleIds: ['art-phishing-messages', 'art-smartphone-permissions'],
    en: {
      title: 'Creating Strong Passwords & Protecting Online Accounts',
      intro: 'Learn how strong passwords act like sturdy locks for your accounts and why you must never share them.',
      objectives: [
        'Know what makes a password strong and hard to guess',
        'Avoid common weak passwords like birthdays or "123456"',
        'Understand why every account needs its own password',
      ],
      explanation:
        'A password is like the key to your house. If your key is too simple — like "123456" or your own name — someone could guess it easily. A strong password mixes uppercase letters, lowercase letters, numbers, and symbols.',
      illustratedExample:
        'Weak: "rahul2014" • Strong: "Blue!Kite#842" (easy for you to remember as a phrase, hard for others to guess).',
      realWorldExamples: [
        'Using a passphrase based on your favourite colour, animal, and lucky number.',
        'Logging out of a shared school computer after finishing your work.',
        'Turning on two-step verification with your parent\'s help.',
      ],
      safetyInstructions: [
        'Never share your password with friends, classmates, or online players.',
        'Do not write passwords on sticky notes in public places.',
        'Change your password with a parent if you think someone else saw it.',
      ],
      dos: [
        'Use at least 8–12 characters with letters, numbers, and symbols.',
        'Log out after using a shared tablet or computer.',
      ],
      donts: [
        'Do not use your name, school name, or phone number as a password.',
        'Do not save passwords on public computers.',
      ],
      knowledgeCheck: {
        question: 'Which of these is the strongest password?',
        options: [
          'Green*River#92',
          'password123',
          'aman2013',
          '11111111',
        ],
        correctIndex: 0,
        explanation:
          '"Green*River#92" combines uppercase, lowercase, symbols, and numbers, making it much harder to guess.',
      },
      relatedActivityLabel: 'Build one in Password Builder Game',
      keyTakeaways: [
        'Strong passwords mix letters, numbers, and symbols.',
        'Never share passwords with friends or strangers.',
        'Always log out on shared devices.',
      ],
    },
    hi: {
      title: 'मजबूत पासवर्ड बनाना और ऑनलाइन खातों की सुरक्षा',
      intro: 'जानें कि मजबूत पासवर्ड आपके खातों के लिए ताले की तरह कैसे काम करते हैं और इन्हें कभी साझा क्यों नहीं करना चाहिए।',
      objectives: [
        'जानें कि पासवर्ड मजबूत और अनुमान लगाने में कठिन कैसे बनता है',
        'जन्मदिन या "123456" जैसे कमजोर पासवर्ड से बचें',
        'समझें कि हर खाते के लिए अलग पासवर्ड क्यों जरूरी है',
      ],
      explanation:
        'पासवर्ड आपके घर की चाबी की तरह है। यदि आपकी चाबी बहुत आसान है — जैसे "123456" या आपका नाम — तो कोई भी इसका अनुमान लगा सकता है। मजबूत पासवर्ड में बड़े अक्षर, छोटे अक्षर, अंक और प्रतीक होते हैं।',
      illustratedExample:
        'कमज़ोर: "rahul2014" • मजबूत: "Blue!Kite#842" (याद रखने में आसान, लेकिन अनुमान लगाना कठिन)।',
      realWorldExamples: [
        'अपने पसंदीदा रंग, जानवर और नंबर को मिलाकर पासवर्ड बनाना।',
        'स्कूल के साझा कंप्यूटर पर काम पूरा करने के बाद लॉग आउट करना।',
        'माता-पिता की मदद से टू-स्टेप वेरिफिकेशन चालू करना।',
      ],
      safetyInstructions: [
        'अपना पासवर्ड कभी भी दोस्तों, सहपाठियों या ऑनलाइन खिलाड़ियों के साथ साझा न करें।',
        'सार्वजनिक स्थानों पर कागज पर पासवर्ड न लिखें।',
        'यदि आपको लगे कि किसी ने आपका पासवर्ड देख लिया है, तो बड़ों की मदद से उसे बदलें।',
      ],
      dos: [
        'अक्षरों, अंकों और प्रतीकों के साथ कम से कम 8–12 वर्णों का उपयोग करें।',
        'साझा टैबलेट या कंप्यूटर का उपयोग करने के बाद लॉग आउट करें।',
      ],
      donts: [
        'अपने नाम, स्कूल के नाम या फोन नंबर को पासवर्ड न बनाएं।',
        'सार्वजनिक कंप्यूटरों पर पासवर्ड सेव न करें।',
      ],
      knowledgeCheck: {
        question: 'इनमें से कौन सा पासवर्ड सबसे मजबूत है?',
        options: [
          'Green*River#92',
          'password123',
          'aman2013',
          '11111111',
        ],
        correctIndex: 0,
        explanation:
          '"Green*River#92" में बड़े अक्षर, छोटे अक्षर, प्रतीक और अंक शामिल हैं, जिससे इसका अनुमान लगाना कठिन है।',
      },
      relatedActivityLabel: 'पासवर्ड बिल्डर गेम में अभ्यास करें',
      keyTakeaways: [
        'मजबूत पासवर्ड में अक्षर, अंक और प्रतीक होते हैं।',
        'दोस्तों या अजनबियों के साथ पासवर्ड कभी साझा न करें।',
        'साझा डिवाइस पर हमेशा लॉग आउट करें।',
      ],
    },
    gu: {
      title: 'મજબૂત પાસવર્ડ બનાવવો અને ઓનલાઇન એકાઉન્ટની સુરક્ષા',
      intro: 'જાણો કે મજબૂત પાસવર્ડ તમારા એકાઉન્ટ માટે તાળાની જેમ કેવી રીતે કામ કરે છે અને તેને ક્યારેય શેર કેમ ન કરવો જોઈએ.',
      objectives: [
        'જાણો કે પાસવર્ડ મજબૂત અને અનુમાન લગાવવામાં મુશ્કેલ કેવી રીતે બને છે',
        'જન્મદિવસ કે "123456" જેવા નબળા પાસવર્ડથી બચો',
        'સમજો કે દરેક એકાઉન્ટ માટે અલગ પાસવર્ડ કેમ જરૂરી છે',
      ],
      explanation:
        'પાસવર્ડ તમારા ઘરની ચાવી જેવો છે. જો તમારી ચાવી ખૂબ સરળ હોય — જેમ કે "123456" કે તમારું નામ — તો કોઈપણ તેનું અનુમાન લગાવી શકે છે. મજબૂત પાસવર્ડમાં મોટા અક્ષરો, નાના અક્ષરો, અંકો અને ચિહ્નો હોય છે.',
      illustratedExample:
        'નબળો: "rahul2014" • મજબૂત: "Blue!Kite#842" (યાદ રાખવામાં સરળ, પણ અનુમાન લગાવવું મુશ્કેલ).',
      realWorldExamples: [
        'તમારા મનપસંદ રંગ, પ્રાણી અને નંબરને જોડીને પાસવર્ડ બનાવવો.',
        'શાળાના શેર કરેલા કમ્પ્યુટર પર કામ પૂરું થયા પછી લોગ આઉટ કરવું.',
        'માતા-પિતાની મદદથી ટુ-સ્ટેપ વેરિફિકેશન ચાલુ કરવું.',
      ],
      safetyInstructions: [
        'તમારો પાસવર્ડ ક્યારેય મિત્રો, સહપાઠીઓ કે ઓનલાઇન ખેલાડીઓ સાથે શેર કરશો નહીં.',
        'જાહેર જગ્યાએ કાગળ પર પાસવર્ડ લખશો નહીં.',
        'જો તમને લાગે કે કોઈએ તમારો પાસવર્ડ જોઈ લીધો છે, તો વડીલની મદદથી તે બદલો.',
      ],
      dos: [
        'અક્ષરો, અંકો અને ચિહ્નો સાથે ઓછામાં ઓછા 8–12 અક્ષરોનો ઉપયોગ કરો.',
        'શેર કરેલા ટેબલેટ કે કમ્પ્યુટરનો ઉપયોગ કર્યા પછી લોગ આઉટ કરો.',
      ],
      donts: [
        'તમારું નામ, શાળાનું નામ કે ફોન નંબર પાસવર્ડ તરીકે ન રાખો.',
        'જાહેર કમ્પ્યુટર પર પાસવર્ડ સેવ કરશો નહીં.',
      ],
      knowledgeCheck: {
        question: 'આમાંથી કયો પાસવર્ડ સૌથી મજબૂત છે?',
        options: [
          'Green*River#92',
          'password123',
          'aman2013',
          '11111111',
        ],
        correctIndex: 0,
        explanation:
          '"Green*River#92" માં મોટા અક્ષરો, નાના અક્ષરો, ચિહ્નો અને અંકો સામેલ છે, જેથી તેનું અનુમાન લગાવવું મુશ્કેલ છે.',
      },
      relatedActivityLabel: 'પાસવર્ડ બિલ્ડર ગેમમાં અભ્યાસ કરો',
      keyTakeaways: [
        'મજબૂત પાસવર્ડમાં અક્ષરો, અંકો અને ચિહ્નો હોય છે.',
        'મિત્રો કે અજાણ્યા લોકો સાથે પાસવર્ડ ક્યારેય શેર ન કરો.',
        'શેર કરેલા ડિવાઇસ પર હંમેશા લોગ આઉટ કરો.',
      ],
    },
  },
  {
    id: 'art-phishing-messages',
    categoryId: 'safety',
    readingMinutes: 4,
    illustrationVariant: 'safety',
    relatedLessonId: 4,
    relatedActivitySection: 'kids-play',
    relatedArticleIds: ['art-internet-links', 'art-upi-safety'],
    en: {
      title: 'Identifying Phishing & Fake Urgent Messages',
      intro: 'Spot the tricks scammers use in fake prize, scholarship, and urgent alert messages.',
      objectives: [
        'Recognise common warning signs in fake SMS, WhatsApp, and email messages',
        'Understand why scammers create fake urgency ("Act in 5 minutes!")',
        'Learn the safe response: Pause, Do Not Click, Ask a Trusted Adult',
      ],
      explanation:
        'Phishing is when someone sends a fake message pretending to be a bank, school, or prize team to trick you into clicking a link or sharing secrets. They often promise free gifts or try to scare you into acting fast.',
      illustratedExample:
        'Red Flags: "Congratulations! You won ₹10,000! Click bit.ly/claim-now in 5 minutes and enter OTP."',
      realWorldExamples: [
        'A message claiming you won a lottery you never entered.',
        'A fake scholarship message asking for a registration fee.',
        'A pop-up saying your account will be blocked unless you click a link.',
      ],
      safetyInstructions: [
        'If an offer sounds too good to be true, it is almost always a trick.',
        'Never click links or share OTPs in response to urgent messages.',
        'Show suspicious messages to a parent or teacher right away.',
      ],
      dos: [
        'Check who sent the message and verify independently with an adult.',
        'Block and report suspicious senders with parent help.',
      ],
      donts: [
        'Do not reply to unknown prize or lottery messages.',
        'Do not enter personal details on pages opened from random links.',
      ],
      knowledgeCheck: {
        question: 'You get a message: "URGENT! Your school scholarship will expire in 10 minutes. Click here and enter your parent\'s OTP." What is this?',
        options: [
          'A phishing scam — do not click and tell a parent',
          'A normal school announcement',
          'A safe reward you should claim quickly',
          'A message you should forward to friends',
        ],
        correctIndex: 0,
        explanation:
          'Real schools never ask for OTPs or threaten a 10-minute deadline over random links. This is a classic phishing trick.',
      },
      relatedActivityLabel: 'Practise in Fraud Awareness Simulator',
      keyTakeaways: [
        'Fake urgency and free prizes are major scam signs.',
        'Never click unknown links or share OTPs.',
        'Always verify with a trusted adult.',
      ],
    },
    hi: {
      title: 'फ़िशिंग और नकली तात्कालिक संदेशों की पहचान',
      intro: 'नकली इनाम, छात्रवृत्ति और तात्कालिक चेतावनी संदेशों में धोखेबाजों की चालों को पहचानें।',
      objectives: [
        'नकली SMS, व्हाट्सएप और ईमेल संदेशों के सामान्य चेतावनी संकेतों को पहचानें',
        'समझें कि धोखेबाज नकली जल्दबाज़ी ("5 मिनट में क्लिक करें!") क्यों दिखाते हैं',
        'सुरक्षित प्रतिक्रिया सीखें: रुकें, क्लिक न करें, भरोसेमंद बड़े से पूछें',
      ],
      explanation:
        'फ़िशिंग तब होती है जब कोई व्यक्ति बैंक, स्कूल या इनाम टीम होने का नाटक करके आपको लिंक पर क्लिक करने या गुप्त जानकारी साझा करने के लिए नकली संदेश भेजता है। वे अक्सर मुफ्त उपहार का लालच देते हैं या आपको डराकर जल्दी कार्रवाई करवाते हैं।',
      illustratedExample:
        'खतरे के संकेत: "बधाई हो! आप ₹10,000 जीते हैं! 5 मिनट में bit.ly/claim-now पर क्लिक करें और OTP दर्ज करें।"',
      realWorldExamples: [
        'एक संदेश जो दावा करता है कि आपने ऐसी लॉटरी जीती है जिसमें आपने कभी भाग नहीं लिया।',
        'पंजीकरण शुल्क मांगने वाला नकली छात्रवृत्ति संदेश।',
        'एक पॉप-अप जो कहता है कि लिंक पर क्लिक न करने पर आपका खाता बंद हो जाएगा।',
      ],
      safetyInstructions: [
        'यदि कोई ऑफ़र सच होने के लिए बहुत अच्छा लगता है, तो वह लगभग हमेशा एक जाल होता है।',
        'तात्कालिक संदेशों के जवाब में कभी भी लिंक पर क्लिक न करें या OTP साझा न करें।',
        'संदिग्ध संदेश तुरंत माता-पिता या शिक्षक को दिखाएं।',
      ],
      dos: [
        'जांचें कि संदेश किसने भेजा है और बड़ों के साथ सत्यापित करें।',
        'माता-पिता की मदद से संदिग्ध प्रेषकों को ब्लॉक और रिपोर्ट करें।',
      ],
      donts: [
        'अनजान इनाम या लॉटरी संदेशों का जवाब न दें।',
        'अनजान लिंक से खुलने वाले पेजों पर व्यक्तिगत विवरण दर्ज न करें।',
      ],
      knowledgeCheck: {
        question: 'आपको संदेश मिलता है: "तुरंत! आपकी स्कूल छात्रवृत्ति 10 मिनट में समाप्त हो जाएगी। यहाँ क्लिक करें और माता-पिता का OTP डालें।" यह क्या है?',
        options: [
          'यह एक फ़िशिंग घोटाला है — क्लिक न करें और माता-पिता को बताएं',
          'एक सामान्य स्कूल घोषणा',
          'एक सुरक्षित इनाम जिसे आपको जल्दी लेना चाहिए',
          'एक संदेश जिसे दोस्तों को भेजना चाहिए',
        ],
        correctIndex: 0,
        explanation:
          'असली स्कूल कभी भी OTP नहीं मांगते या 10 मिनट की धमकी नहीं देते। यह एक सामान्य फ़िशिंग चाल है।',
      },
      relatedActivityLabel: 'धोखाधड़ी जागरूकता सिमुलेटर में अभ्यास करें',
      keyTakeaways: [
        'नकली जल्दबाज़ी और मुफ्त इनाम धोखाधड़ी के बड़े संकेत हैं।',
        'अनजान लिंक पर क्लिक न करें और OTP कभी साझा न करें।',
        'हमेशा किसी भरोसेमंद बड़े से पुष्टि करें।',
      ],
    },
    gu: {
      title: 'ફિશિંગ અને નકલી તાત્કાલિક સંદેશાઓની ઓળખ',
      intro: 'નકલી ઈનામ, શિષ્યવૃત્તિ અને તાત્કાલિક ચેતવણી સંદેશાઓમાં છેતરપિંડી કરનારાઓની યુક્તિઓ ઓળખો.',
      objectives: [
        'નકલી SMS, વોટ્સએપ અને ઈમેલ સંદેશાઓમાં સામાન્ય ચેતવણી સંકેતો ઓળખો',
        'સમજો કે છેતરપિંડી કરનારા નકલી ઉતાવળ ("5 મિનિટમાં ક્લિક કરો!") કેમ બતાવે છે',
        'સુરક્ષિત પ્રતિભાવ શીખો: થોભો, ક્લિક ન કરો, વિશ્વાસુ વડીલને પૂછો',
      ],
      explanation:
        'ફિશિંગ ત્યારે થાય છે જ્યારે કોઈ વ્યક્તિ બેંક, શાળા કે ઈનામ ટીમ હોવાનો ઢોંગ કરીને તમને લિંક પર ક્લિક કરવા કે ગુપ્ત માહિતી શેર કરવા નકલી સંદેશ મોકલે છે. તેઓ ઘણીવાર મફત ભેટની લાલચ આપે છે અથવા ડરાવીને ઉતાવળ કરાવે છે.',
      illustratedExample:
        'ખતરાના સંકેતો: "અભિનંદન! તમે ₹10,000 જીત્યા છો! 5 મિનિટમાં bit.ly/claim-now પર ક્લિક કરો અને OTP દાખલ કરો."',
      realWorldExamples: [
        'એવો સંદેશ જે દાવો કરે કે તમે એવી લોટરી જીતી છે જેમાં તમે ક્યારેય ભાગ લીધો નથી.',
        'નોંધણી ફી માંગતો નકલી શિષ્યવૃત્તિ સંદેશ.',
        'એવું પોપ-અપ જે કહે કે લિંક પર ક્લિક નહીં કરો તો તમારું એકાઉન્ટ બંધ થઈ જશે.',
      ],
      safetyInstructions: [
        'જો કોઈ ઓફર સાચી હોવા માટે ખૂબ સારી લાગે, તો તે લગભગ હંમેશા જાળ હોય છે.',
        'તાત્કાલિક સંદેશાઓના જવાબમાં ક્યારેય લિંક પર ક્લિક ન કરો કે OTP શેર ન કરો.',
        'શંકાસ્પદ સંદેશ તરત જ માતા-પિતા અથવા શિક્ષકને બતાવો.',
      ],
      dos: [
        'સંદેશ કોણે મોકલ્યો છે તે તપાસો અને વડીલ સાથે ચકાસણી કરો.',
        'માતા-પિતાની મદદથી શંકાસ્પદ મોકલનારને બ્લોક અને રિપોર્ટ કરો.',
      ],
      donts: [
        'અજાણ્યા ઈનામ કે લોટરી સંદેશાઓનો જવાબ ન આપો.',
        'અજાણી લિંકથી ખુલતા પેજ પર અંગત વિગતો દાખલ ન કરો.',
      ],
      knowledgeCheck: {
        question: 'તમને સંદેશ મળે છે: "તાત્કાલિક! તમારી શાળાની શિષ્યવૃત્તિ 10 મિનિટમાં સમાપ્ત થશે. અહીં ક્લિક કરો અને માતા-પિતાનો OTP નાખો." આ શું છે?',
        options: [
          'આ ફિશિંગ છેતરપિંડી છે — ક્લિક ન કરો અને માતા-પિતાને જણાવો',
          'એક સામાન્ય શાળાની જાહેરાત',
          'એક સુરક્ષિત ઈનામ જે તમારે ઝડપથી લેવું જોઈએ',
          'એવો સંદેશ જે મિત્રોને મોકલવો જોઈએ',
        ],
        correctIndex: 0,
        explanation:
          'સાચી શાળાઓ ક્યારેય OTP માંગતી નથી કે 10 મિનિટની ધમકી આપતી નથી. આ એક સામાન્ય ફિશિંગ યુક્તિ છે.',
      },
      relatedActivityLabel: 'છેતરપિંડી જાગૃતિ સિમ્યુલેટરમાં અભ્યાસ કરો',
      keyTakeaways: [
        'નકલી ઉતાવળ અને મફત ઈનામો છેતરપિંડીના મોટા સંકેતો છે.',
        'અજાણી લિંક્સ પર ક્લિક ન કરો અને OTP ક્યારેય શેર ન કરો.',
        'હંમેશા વિશ્વાસુ વડીલ સાથે ચકાસણી કરો.',
      ],
    },
  },
  {
    id: 'art-social-footprint',
    categoryId: 'social',
    readingMinutes: 4,
    illustrationVariant: 'social',
    relatedLessonId: 2,
    relatedActivitySection: 'kids-play',
    relatedArticleIds: ['art-digital-communication', 'art-gaming-safety'],
    en: {
      title: 'Social Media Privacy, Digital Footprints & Kindness',
      intro: 'Understand what a digital footprint is, how privacy settings protect you, and how to be a kind digital citizen.',
      objectives: [
        'Understand that what you post online can stay for a long time (digital footprint)',
        'Know why private accounts are safer than public accounts',
        'Learn how to respond to cyberbullying safely',
      ],
      explanation:
        'Every photo, comment, or video shared online leaves a trail called a digital footprint — just like footprints in sand, except online trails can stay for years. Using privacy settings ensures only trusted family and friends see what you share.',
      illustratedExample:
        'Before posting a photo, ask: "Does this show my school uniform, home address, or someone else without permission?" If yes, do not post it!',
      realWorldExamples: [
        'Setting a profile to "Private" instead of "Public".',
        'Blurring or hiding school names and house numbers in photos.',
        'Blocking and reporting a bully instead of arguing back.',
      ],
      safetyInstructions: [
        'Only use social platforms with parent permission and age-appropriate settings.',
        'Never share your live location or daily routine publicly.',
        'If someone is unkind online, save evidence and tell a trusted adult.',
      ],
      dos: [
        'Think carefully before posting photos or comments.',
        'Ask friends before sharing a photo that includes them.',
      ],
      donts: [
        'Do not accept friend requests from strangers.',
        'Do not post hurtful comments or join online teasing.',
      ],
      knowledgeCheck: {
        question: 'Why should you avoid posting a photo of your school ID card online?',
        options: [
          'It reveals your full name, school, and personal details to strangers',
          'Because photos cannot be uploaded online',
          'Because it makes your phone battery drain faster',
          'There is no problem sharing an ID card publicly',
        ],
        correctIndex: 0,
        explanation:
          'School ID cards contain private details like your name, photo, and school location that strangers should not see.',
      },
      relatedActivityLabel: 'Play "Cyber Challenge" in Practice Centre',
      keyTakeaways: [
        'Your digital footprint can last a long time — post thoughtfully.',
        'Keep profiles private and never share school/home details.',
        'Kindness and privacy make social spaces safer.',
      ],
    },
    hi: {
      title: 'सोशल मीडिया गोपनीयता, डिजिटल फुटप्रिंट और दयालुता',
      intro: 'समझें कि डिजिटल फुटप्रिंट क्या है, प्राइवेसी सेटिंग्स आपकी सुरक्षा कैसे करती हैं, और एक दयालु डिजिटल नागरिक कैसे बनें।',
      objectives: [
        'समझें कि आप जो ऑनलाइन पोस्ट करते हैं वह लंबे समय तक रह सकता है (डिजिटल फुटप्रिंट)',
        'जानें कि निजी (Private) खाते सार्वजनिक (Public) खातों से अधिक सुरक्षित क्यों हैं',
        'साइबरबुलिंग का सुरक्षित रूप से जवाब देना सीखें',
      ],
      explanation:
        'ऑनलाइन साझा की गई हर फोटो, टिप्पणी या वीडियो एक निशान छोड़ती है जिसे डिजिटल फुटप्रिंट कहते हैं। प्राइवेसी सेटिंग्स का उपयोग करने से केवल आपके भरोसेमंद परिवार और दोस्त ही आपकी पोस्ट देख पाते हैं।',
      illustratedExample:
        'फोटो पोस्ट करने से पहले पूछें: "क्या इसमें मेरी स्कूल यूनिफॉर्म, घर का पता या बिना अनुमति किसी और की तस्वीर दिख रही है?" यदि हाँ, तो पोस्ट न करें!',
      realWorldExamples: [
        'प्रोफ़ाइल को "Public" के बजाय "Private" पर सेट करना।',
        'तस्वीरों में स्कूल का नाम और घर का नंबर छिपाना।',
        'बहस करने के बजाय धमकाने वाले को ब्लॉक और रिपोर्ट करना।',
      ],
      safetyInstructions: [
        'माता-पिता की अनुमति और आयु-उपयुक्त सेटिंग्स के साथ ही सोशल प्लेटफॉर्म का उपयोग करें।',
        'अपनी लाइव लोकेशन या दैनिक दिनचर्या सार्वजनिक रूप से कभी साझा न करें।',
        'यदि कोई ऑनलाइन अभद्र व्यवहार करे, तो सबूत सहेजें और भरोसेमंद बड़े को बताएं।',
      ],
      dos: [
        'फोटो या टिप्पणी पोस्ट करने से पहले ध्यान से सोचें।',
        'दोस्तों की तस्वीर साझा करने से पहले उनसे पूछें।',
      ],
      donts: [
        'अजनबियों के फ्रेंड रिक्वेस्ट स्वीकार न करें।',
        'चोट पहुँचाने वाली टिप्पणियाँ न लिखें और न ही ऑनलाइन चिढ़ाने में शामिल हों।',
      ],
      knowledgeCheck: {
        question: 'आपको अपने स्कूल आईडी कार्ड की फोटो ऑनलाइन पोस्ट करने से क्यों बचना चाहिए?',
        options: [
          'इससे आपका पूरा नाम, स्कूल और निजी जानकारी अजनबियों को दिख जाती है',
          'क्योंकि फोटो ऑनलाइन अपलोड नहीं हो सकती',
          'क्योंकि इससे फोन की बैटरी जल्दी खत्म होती है',
          'आईडी कार्ड सार्वजनिक करने में कोई समस्या नहीं है',
        ],
        correctIndex: 0,
        explanation:
          'स्कूल आईडी कार्ड में आपका नाम, फोटो और स्कूल का पता जैसी निजी जानकारी होती है जिसे अजनबियों को नहीं देखना चाहिए।',
      },
      relatedActivityLabel: 'प्रैक्टिस सेंटर में "साइबर चैलेंज" खेलें',
      keyTakeaways: [
        'आपका डिजिटल फुटप्रिंट लंबे समय तक रह सकता है — सोच-समझकर पोस्ट करें।',
        'प्रोफ़ाइल निजी रखें और स्कूल या घर का विवरण साझा न करें।',
        'दयालुता और गोपनीयता ऑनलाइन दुनिया को सुरक्षित बनाती है।',
      ],
    },
    gu: {
      title: 'સોશિયલ મીડિયા ગોપનીયતા, ડિજિટલ ફૂટપ્રિન્ટ અને દયાળુતા',
      intro: 'સમજો કે ડિજિટલ ફૂટપ્રિન્ટ શું છે, પ્રાઇવસી સેટિંગ્સ તમારી રક્ષા કેવી રીતે કરે છે, અને દયાળુ ડિજિટલ નાગરિક કેવી રીતે બનવું.',
      objectives: [
        'સમજો કે તમે ઓનલાઇન જે પોસ્ટ કરો છો તે લાંબા સમય સુધી રહી શકે છે (ડિજિટલ ફૂટપ્રિન્ટ)',
        'જાણો કે ખાનગી (Private) એકાઉન્ટ્સ જાહેર (Public) એકાઉન્ટ્સ કરતાં કેમ વધુ સુરક્ષિત છે',
        'સાયબરબુલિંગનો સુરક્ષિત રીતે જવાબ આપતા શીખો',
      ],
      explanation:
        'ઓનલાઇન શેર કરેલો દરેક ફોટો, કોમેન્ટ કે વીડિયો એક નિશાન છોડે છે જેને ડિજિટલ ફૂટપ્રિન્ટ કહેવાય છે. પ્રાઇવસી સેટિંગ્સ વાપરવાથી માત્ર તમારા વિશ્વાસુ પરિવાર અને મિત્રો જ તમારી પોસ્ટ જોઈ શકે છે.',
      illustratedExample:
        'ફોટો પોસ્ટ કરતા પહેલા પૂછો: "શું આમાં મારી સ્કૂલ યુનિફોર્મ, ઘરનું સરનામું કે પરવાનગી વિના બીજા કોઈ દેખાય છે?" જો હા, તો પોસ્ટ ન કરો!',
      realWorldExamples: [
        'પ્રોફાઇલને "Public" ને બદલે "Private" રાખવી.',
        'ફોટામાં શાળાનું નામ અને ઘરનો નંબર છુપાવવો.',
        'દલીલ કરવાને બદલે હેરાન કરનારને બ્લોક અને રિપોર્ટ કરવો.',
      ],
      safetyInstructions: [
        'માતા-પિતાની પરવાનગી અને ઉંમર-યોગ્ય સેટિંગ્સ સાથે જ સોશિયલ પ્લેટફોર્મ વાપરો.',
        'તમારું લાઇવ લોકેશન કે દૈનિક સમયપત્રક જાહેરમાં ક્યારેય શેર ન કરો.',
        'જો કોઈ ઓનલાઇન ખરાબ વર્તન કરે, તો પુરાવા સાચવો અને વિશ્વાસુ વડીલને જણાવો.',
      ],
      dos: [
        'ફોટો કે કોમેન્ટ પોસ્ટ કરતા પહેલા ધ્યાનથી વિચારો.',
        'મિત્રોનો ફોટો શેર કરતા પહેલા તેમની પરવાનગી લો.',
      ],
      donts: [
        'અજાણ્યા લોકોની ફ્રેન્ડ રિક્વેસ્ટ સ્વીકારશો નહીં.',
        'દુઃખ પહોંચાડે તેવી કોમેન્ટ ન લખો કે ઓનલાઇન મજાકમાં જોડાશો નહીં.',
      ],
      knowledgeCheck: {
        question: 'તમારે તમારા સ્કૂલ આઈડી કાર્ડનો ફોટો ઓનલાઇન પોસ્ટ કરવાનું કેમ ટાળવું જોઈએ?',
        options: [
          'તેનાથી તમારું પૂરું નામ, શાળા અને અંગત વિગતો અજાણ્યા લોકોને દેખાઈ જાય છે',
          'કારણ કે ફોટો ઓનલાઇન અપલોડ થઈ શકતો નથી',
          'કારણ કે તેનાથી ફોનની બેટરી જલ્દી પૂરી થાય છે',
          'આઈડી કાર્ડ જાહેરમાં શેર કરવામાં કોઈ વાંધો નથી',
        ],
        correctIndex: 0,
        explanation:
          'સ્કૂલ આઈડી કાર્ડમાં તમારું નામ, ફોટો અને શાળાની વિગતો જેવી અંગત માહિતી હોય છે જે અજાણ્યા લોકોએ જોવી ન જોઈએ.',
      },
      relatedActivityLabel: 'પ્રેક્ટિસ સેન્ટરમાં "સાયબર ચેલેન્જ" રમો',
      keyTakeaways: [
        'તમારી ડિજિટલ ફૂટપ્રિન્ટ લાંબા સમય સુધી રહી શકે છે — વિચારીને પોસ્ટ કરો.',
        'પ્રોફાઇલ ખાનગી રાખો અને શાળા કે ઘરની વિગતો શેર ન કરો.',
        'દયાળુતા અને ગોપનીયતા ઓનલાઇન જગ્યાને સુરક્ષિત બનાવે છે.',
      ],
    },
  },
  {
    id: 'art-gaming-safety',
    categoryId: 'gaming',
    readingMinutes: 4,
    illustrationVariant: 'gaming',
    relatedLessonId: 6,
    relatedActivitySection: 'kids-play',
    relatedArticleIds: ['art-social-footprint', 'art-upi-safety'],
    en: {
      title: 'Safe Online Gaming, Fake Rewards & In-App Purchases',
      intro: 'Enjoy online games safely by spotting fake free-coin offers, protecting your account, and staying safe in game chats.',
      objectives: [
        'Recognise fake "Free Coins / Free Skins" websites and messages',
        'Understand what in-app purchases are and why parent permission is essential',
        'Know how to stay safe when chatting in multiplayer games',
      ],
      explanation:
        'Online games are fun, but some tricksters pretend to offer free coins, gems, or rare skins if you enter your game password or click an outside link. Real game rewards never ask for your password or parent\'s bank details.',
      illustratedExample:
        'Fake Trap: "Get 5,000 Free Diamonds! Enter your game ID and password on free-gems-now.xyz".',
      realWorldExamples: [
        'Turning off voice chat with strangers in a multiplayer game.',
        'Asking parents before buying any in-game item.',
        'Using a fun nickname instead of your real full name as your gamer tag.',
      ],
      safetyInstructions: [
        'Never share your game password or OTP to get free rewards.',
        'Keep in-app purchases locked with a parent\'s PIN.',
        'If another player is rude or asks personal questions, mute, block, and tell an adult.',
      ],
      dos: [
        'Play games rated appropriate for your age.',
        'Take healthy breaks between gaming sessions.',
      ],
      donts: [
        'Do not click outside links shared in game chat.',
        'Do not meet online gaming friends in real life.',
      ],
      knowledgeCheck: {
        question: 'Another player in your game says: "Give me your password and I will add 1,000 free coins to your account." What should you do?',
        options: [
          'Refuse, block/report the player, and tell a parent',
          'Give them your password so you get the coins',
          'Create a new account and share that password',
          'Ask them for their home address first',
        ],
        correctIndex: 0,
        explanation:
          'No real player or game needs your password to give rewards. They will steal your account if you share it.',
      },
      relatedActivityLabel: 'Explore Mission 2 in Digital Safety Adventure',
      keyTakeaways: [
        'Free-coin websites asking for passwords are always scams.',
        'Use nicknames, not your real name or school.',
        'Always ask parents before any in-app purchase.',
      ],
    },
    hi: {
      title: 'सुरक्षित ऑनलाइन गेमिंग, नकली इनाम और इन-ऐप खरीदारी',
      intro: 'नकली मुफ्त-कॉइन ऑफ़र पहचानकर, अपने खाते की सुरक्षा करके और गेम चैट में सुरक्षित रहकर ऑनलाइन गेम का आनंद लें।',
      objectives: [
        'नकली "मुफ्त कॉइन / मुफ्त स्किन" वेबसाइट और संदेशों को पहचानें',
        'समझें कि इन-ऐप खरीदारी क्या है और माता-पिता की अनुमति क्यों आवश्यक है',
        'मल्टीप्लेयर गेम में चैट करते समय सुरक्षित रहना सीखें',
      ],
      explanation:
        'ऑनलाइन गेम मज़ेदार हैं, लेकिन कुछ धोखेबाज मुफ्त कॉइन या जेम्स देने का बहाना करके आपका गेम पासवर्ड या बाहरी लिंक पर जानकारी मांगते हैं। असली गेम इनाम कभी भी आपका पासवर्ड नहीं मांगते।',
      illustratedExample:
        'नकली जाल: "5,000 मुफ्त डायमंड पाएं! free-gems-now.xyz पर अपना गेम आईडी और पासवर्ड डालें।"',
      realWorldExamples: [
        'मल्टीप्लेयर गेम में अजनबियों के साथ वॉयस चैट बंद रखना।',
        'गेम में कोई भी सामान खरीदने से पहले माता-पिता से पूछना।',
        'अपने असली पूरे नाम के बजाय एक मज़ेदार निकनेम का उपयोग करना।',
      ],
      safetyInstructions: [
        'मुफ्त इनाम पाने के लिए कभी भी अपना गेम पासवर्ड या OTP साझा न करें।',
        'इन-ऐप खरीदारी को माता-पिता के पिन से लॉक रखें।',
        'यदि कोई खिलाड़ी अभद्र व्यवहार करे या निजी सवाल पूछे, तो उसे म्यूट/ब्लॉक करें और बड़ों को बताएं।',
      ],
      dos: [
        'अपनी उम्र के उपयुक्त गेम खेलें।',
        'गेमिंग सत्रों के बीच स्वस्थ ब्रेक लें।',
      ],
      donts: [
        'गेम चैट में साझा किए गए बाहरी लिंक पर क्लिक न करें।',
        'ऑनलाइन गेमिंग दोस्तों से असल जिंदगी में न मिलें।',
      ],
      knowledgeCheck: {
        question: 'गेम में एक खिलाड़ी कहता है: "मुझे अपना पासवर्ड दो और मैं तुम्हारे खाते में 1,000 मुफ्त कॉइन डाल दूँगा।" आपको क्या करना चाहिए?',
        options: [
          'मना करें, खिलाड़ी को ब्लॉक/रिपोर्ट करें और माता-पिता को बताएं',
          'कॉइन पाने के लिए उन्हें पासवर्ड दे दें',
          'नया खाता बनाकर उसका पासवर्ड साझा करें',
          'पहले उनसे उनके घर का पता पूछें',
        ],
        correctIndex: 0,
        explanation:
          'किसी भी असली खिलाड़ी या गेम को इनाम देने के लिए आपके पासवर्ड की जरूरत नहीं होती। पासवर्ड देने से आपका खाता चोरी हो सकता है।',
      },
      relatedActivityLabel: 'डिजिटल सुरक्षा साहसिक यात्रा में मिशन 2 देखें',
      keyTakeaways: [
        'पासवर्ड मांगने वाली मुफ्त-कॉइन वेबसाइटें हमेशा धोखाधड़ी होती हैं।',
        'अपने असली नाम की जगह निकनेम का उपयोग करें।',
        'किसी भी इन-ऐप खरीदारी से पहले हमेशा माता-पिता से पूछें।',
      ],
    },
    gu: {
      title: 'સુરક્ષિત ઓનલાઇન ગેમિંગ, નકલી ઈનામો અને ઇન-એપ ખરીદી',
      intro: 'નકલી મફત-કોઈન ઓફર ઓળખીને, તમારા એકાઉન્ટને સુરક્ષિત રાખીને અને ગેમ ચેટમાં સુરક્ષિત રહીને ઓનલાઇન ગેમ્સનો આનંદ લો.',
      objectives: [
        'નકલી "મફત કોઈન્સ / મફત સ્કિન્સ" વેબસાઇટ્સ અને સંદેશાઓ ઓળખો',
        'સમજો કે ઇન-એપ ખરીદી શું છે અને માતા-પિતાની પરવાનગી કેમ જરૂરી છે',
        'મલ્ટિપ્લેયર ગેમ્સમાં ચેટ કરતી વખતે સુરક્ષિત રહેતા શીખો',
      ],
      explanation:
        'ઓનલાઇન ગેમ્સ મજાની હોય છે, પરંતુ કેટલાક છેતરપિંડી કરનારાઓ મફત કોઈન્સ કે જેમ્સ આપવાના બહાને તમારો ગેમ પાસવર્ડ માંગે છે અથવા બહારની લિંક પર ક્લિક કરાવે છે. સાચા ગેમ ઈનામો ક્યારેય પાસવર્ડ માંગતા નથી.',
      illustratedExample:
        'નકલી જાળ: "5,000 મફત ડાયમંડ મેળવો! free-gems-now.xyz પર તમારું ગેમ આઈડી અને પાસવર્ડ દાખલ કરો."',
      realWorldExamples: [
        'મલ્ટિપ્લેયર ગેમમાં અજાણ્યા લોકો સાથે વોઇસ ચેટ બંધ રાખવી.',
        'ગેમમાં કોઈપણ વસ્તુ ખરીદતા પહેલા માતા-પિતાને પૂછવું.',
        'તમારા સાચા પૂરા નામની જગ્યાએ મજાનું નિકનેમ વાપરવું.',
      ],
      safetyInstructions: [
        'મફત ઈનામ મેળવવા માટે ક્યારેય તમારો ગેમ પાસવર્ડ કે OTP શેર કરશો નહીં.',
        'ઇન-એપ ખરીદીને માતા-પિતાના પિનથી લોક રાખો.',
        'જો કોઈ ખેલાડી ખરાબ વર્તન કરે કે અંગત પ્રશ્નો પૂછે, તો તેને મ્યૂટ/બ્લોક કરો અને વડીલને જણાવો.',
      ],
      dos: [
        'તમારી ઉંમરને યોગ્ય ગેમ્સ રમો.',
        'ગેમિંગ સત્રો વચ્ચે આરામ લો.',
      ],
      donts: [
        'ગેમ ચેટમાં શેર કરેલી બહારની લિંક્સ પર ક્લિક કરશો નહીં.',
        'ઓનલાઇન ગેમિંગ મિત્રોને વાસ્તવિક જીવનમાં મળશો નહીં.',
      ],
      knowledgeCheck: {
        question: 'ગેમમાં બીજો ખેલાડી કહે છે: "મને તારો પાસવર્ડ આપ અને હું તારા એકાઉન્ટમાં 1,000 મફત કોઈન્સ ઉમેરી દઈશ." તમારે શું કરવું જોઈએ?',
        options: [
          'ના પાડો, ખેલાડીને બ્લોક/રિપોર્ટ કરો અને માતા-પિતાને જણાવો',
          'કોઈન્સ મેળવવા માટે તેમને પાસવર્ડ આપી દો',
          'નવું એકાઉન્ટ બનાવીને તેનો પાસવર્ડ શેર કરો',
          'પહેલા તેમની પાસેથી તેમના ઘરનું સરનામું પૂછો',
        ],
        correctIndex: 0,
        explanation:
          'કોઈપણ સાચા ખેલાડી કે ગેમને ઈનામ આપવા માટે તમારા પાસવર્ડની જરૂર હોતી નથી. પાસવર્ડ આપવાથી તમારું એકાઉન્ટ ચોરાઈ શકે છે.',
      },
      relatedActivityLabel: 'ડિજિટલ સુરક્ષા સાહસ યાત્રામાં મિશન 2 જુઓ',
      keyTakeaways: [
        'પાસવર્ડ માંગતી મફત-કોઈન વેબસાઇટ્સ હંમેશા છેતરપિંડી હોય છે.',
        'તમારા સાચા નામને બદલે નિકનેમ વાપરો.',
        'કોઈપણ ઇન-એપ ખરીદી પહેલા હંમેશા માતા-પિતાને પૂછો.',
      ],
    },
  },
  {
    id: 'art-upi-safety',
    categoryId: 'payments',
    readingMinutes: 5,
    illustrationVariant: 'payments',
    relatedLessonId: 7,
    relatedActivitySection: 'kids-play',
    relatedArticleIds: ['art-phishing-messages', 'art-strong-passwords'],
    en: {
      title: 'Understanding UPI, QR Codes & Why PINs/OTPs Stay Private',
      intro: 'Learn how digital payments like UPI and QR codes work, and the golden rule: you NEVER enter a UPI PIN to receive money!',
      objectives: [
        'Understand how UPI and QR codes work in everyday life',
        'Know the difference between sending money and receiving money',
        'Recognise fake payment screenshots and fraudulent payment requests',
      ],
      explanation:
        'UPI (Unified Payments Interface) lets adults send or receive money safely using a phone. A QR code is simply a square pattern that holds the shopkeeper\'s payment ID so you don\'t have to type it. Remember: a UPI PIN is ONLY needed to SEND money — never to RECEIVE money!',
      illustratedExample:
        'Golden Rule: Receiving Money = NO PIN Needed! • Sending Money = UPI PIN Needed.',
      realWorldExamples: [
        'Watching a parent scan a grocery store QR code and verify the shop name before paying.',
        'Knowing that a screenshot of a payment can be faked — adults always check their own bank/UPI app balance.',
        'Refusing a "Collect Request" from an unknown buyer.',
      ],
      safetyInstructions: [
        'Children should only learn about digital payments with a parent or guardian.',
        'Never share a UPI PIN or OTP with anyone over phone, chat, or screen-sharing.',
        'Always verify the receiver\'s name before confirming any simulated or real payment.',
      ],
      dos: [
        'Learn how payment safety works using our fictional educational simulator.',
        'Remind family members to check their own app balance instead of trusting screenshots.',
      ],
      donts: [
        'Do not scan QR codes sent by strangers promising prizes or refunds.',
        'Do not enter a PIN or OTP to "receive" money.',
      ],
      knowledgeCheck: {
        question: 'Someone says: "I am sending you ₹500 for your old bicycle. Scan this QR code and enter your UPI PIN to receive it." Is this safe?',
        options: [
          'No! You never enter a UPI PIN or scan a QR code to receive money',
          'Yes, entering a PIN is required to receive money',
          'Yes, if they send a screenshot first',
          'Only if you do it within 2 minutes',
        ],
        correctIndex: 0,
        explanation:
          'You NEVER enter a UPI PIN or scan a payment QR code to receive money. Entering a PIN sends money OUT of the account!',
      },
      relatedActivityLabel: 'Try the Digital Payment Awareness Simulator',
      keyTakeaways: [
        'UPI PINs are ONLY for sending money, never for receiving.',
        'Screenshots can be edited; always verify in the official app.',
        'Never share OTPs or PINs with anyone.',
      ],
    },
    hi: {
      title: 'UPI, QR कोड और पिन/OTP को निजी रखने का महत्व',
      intro: 'जानें कि UPI और QR कोड कैसे काम करते हैं, और सुनहरा नियम याद रखें: पैसे पाने के लिए कभी भी UPI पिन नहीं डालना होता!',
      objectives: [
        'समझें कि रोज़मर्रा के जीवन में UPI और QR कोड कैसे काम करते हैं',
        'पैसे भेजने और पैसे पाने के बीच का अंतर जानें',
        'नकली भुगतान स्क्रीनशॉट और धोखाधड़ी वाले अनुरोधों को पहचानें',
      ],
      explanation:
        'UPI (यूनिफाइड पेमेंट्स इंटरफेस) बड़ों को फोन के माध्यम से सुरक्षित रूप से पैसे भेजने या प्राप्त करने की सुविधा देता है। QR कोड एक चौकोर पैटर्न है जिसमें दुकानदार की भुगतान आईडी होती है। याद रखें: UPI पिन केवल पैसे भेजने के लिए होता है — पैसे प्राप्त करने के लिए कभी नहीं!',
      illustratedExample:
        'सुनहरा नियम: पैसे प्राप्त करना = कोई पिन नहीं! • पैसे भेजना = UPI पिन आवश्यक।',
      realWorldExamples: [
        'माता-पिता को किराना दुकान का QR कोड स्कैन करते और भुगतान से पहले दुकान का नाम जांचते देखना।',
        'यह जानना कि भुगतान का स्क्रीनशॉट नकली हो सकता है — बड़े हमेशा अपने ऐप में बैलेंस जांचते हैं।',
        'अनजान खरीदार के "कलेक्ट रिक्वेस्ट" को अस्वीकार करना।',
      ],
      safetyInstructions: [
        'बच्चों को केवल माता-पिता या अभिभावक के साथ ही डिजिटल भुगतान के बारे में सीखना चाहिए।',
        'फोन, चैट या स्क्रीन-शेयरिंग पर कभी भी UPI पिन या OTP साझा न करें।',
        'किसी भी भुगतान की पुष्टि करने से पहले हमेशा प्राप्तकर्ता का नाम जांचें।',
      ],
      dos: [
        'हमारे काल्पनिक शैक्षिक सिमुलेटर का उपयोग करके भुगतान सुरक्षा सीखें।',
        'परिवार को याद दिलाएं कि स्क्रीनशॉट पर नहीं, अपने आधिकारिक ऐप में बैलेंस जांचें।',
      ],
      donts: [
        'इनाम या रिफंड का वादा करने वाले अजनबियों के QR कोड स्कैन न करें।',
        'पैसे "पाने" के लिए पिन या OTP दर्ज न करें।',
      ],
      knowledgeCheck: {
        question: 'कोई कहता है: "मैं आपकी पुरानी साइकिल के लिए ₹500 भेज रहा हूँ। पैसे पाने के लिए यह QR कोड स्कैन करें और अपना UPI पिन डालें।" क्या यह सुरक्षित है?',
        options: [
          'नहीं! पैसे पाने के लिए कभी भी UPI पिन नहीं डालना होता और न ही QR स्कैन करना होता है',
          'हाँ, पैसे पाने के लिए पिन डालना जरूरी है',
          'हाँ, अगर वे पहले स्क्रीनशॉट भेज दें',
          'केवल तभी जब आप 2 मिनट में करें',
        ],
        correctIndex: 0,
        explanation:
          'पैसे प्राप्त करने के लिए कभी भी UPI पिन नहीं डाला जाता। पिन डालने से खाते से पैसे कट जाते हैं!',
      },
      relatedActivityLabel: 'डिजिटल भुगतान जागरूकता सिमुलेटर आज़माएं',
      keyTakeaways: [
        'UPI पिन केवल पैसे भेजने के लिए होता है, पाने के लिए कभी नहीं।',
        'स्क्रीनशॉट संपादित हो सकते हैं; हमेशा अपने ऐप में जांचें।',
        'OTP या पिन कभी किसी के साथ साझा न करें।',
      ],
    },
    gu: {
      title: 'UPI, QR કોડ અને પિન/OTP ને ખાનગી રાખવાનું મહત્વ',
      intro: 'જાણો કે UPI અને QR કોડ કેવી રીતે કામ કરે છે, અને સુવર્ણ નિયમ યાદ રાખો: પૈસા મેળવવા માટે ક્યારેય UPI પિન નાખવો પડતો નથી!',
      objectives: [
        'સમજો કે રોજિંદા જીવનમાં UPI અને QR કોડ કેવી રીતે કામ કરે છે',
        'પૈસા મોકલવા અને પૈસા મેળવવા વચ્ચેનો તફાવત જાણો',
        'નકલી ચુકવણી સ્ક્રીનશોટ અને છેતરપિંડીભરી વિનંતીઓ ઓળખો',
      ],
      explanation:
        'UPI (યુનિફાઇડ પેમેન્ટ્સ ઇન્ટરફેસ) વડીલોને ફોન દ્વારા સુરક્ષિત રીતે પૈસા મોકલવા કે મેળવવા દે છે. QR કોડ એ એક ચોરસ પેટર્ન છે જેમાં દુકાનદારનું પેમેન્ટ આઈડી હોય છે. યાદ રાખો: UPI પિન માત્ર પૈસા મોકલવા માટે જ જરૂરી છે — પૈસા મેળવવા માટે ક્યારેય નહીં!',
      illustratedExample:
        'સુવર્ણ નિયમ: પૈસા મેળવવા = કોઈ પિન નહીં! • પૈસા મોકલવા = UPI પિન જરૂરી.',
      realWorldExamples: [
        'માતા-પિતાને કરિયાણાની દુકાનનો QR કોડ સ્કેન કરતા અને ચુકવણી પહેલા દુકાનનું નામ તપાસતા જોવા.',
        'એ જાણવું કે ચુકવણીનો સ્ક્રીનશોટ નકલી હોઈ શકે છે — વડીલો હંમેશા પોતાની એપમાં બેલેન્સ તપાસે છે.',
        'અજાણ્યા ખરીદનારની "કલેક્ટ રિક્વેસ્ટ" નકારવી.',
      ],
      safetyInstructions: [
        'બાળકોએ માત્ર માતા-પિતા અથવા વાલી સાથે જ ડિજિટલ ચુકવણી વિશે શીખવું જોઈએ.',
        'ફોન, ચેટ કે સ્ક્રીન-શેરિંગ પર ક્યારેય UPI પિન કે OTP શેર કરશો નહીં.',
        'કોઈપણ ચુકવણીની પુષ્ટિ કરતા પહેલા હંમેશા મેળવનારનું નામ તપાસો.',
      ],
      dos: [
        'અમારા કાલ્પનિક શૈક્ષણિક સિમ્યુલેટર દ્વારા ચુકવણી સુરક્ષા શીખો.',
        'પરિવારને યાદ અપાવો કે સ્ક્રીનશોટ પર નહીં, પોતાની સત્તાવાર એપમાં બેલેન્સ તપાસે.',
      ],
      donts: [
        'ઈનામ કે રિફંડનું વચન આપતા અજાણ્યા લોકોના QR કોડ સ્કેન કરશો નહીં.',
        'પૈસા "મેળવવા" માટે પિન કે OTP દાખલ કરશો નહીં.',
      ],
      knowledgeCheck: {
        question: 'કોઈ કહે છે: "હું તમારી જૂની સાયકલ માટે ₹500 મોકલું છું. પૈસા મેળવવા આ QR કોડ સ્કેન કરો અને તમારો UPI પિન નાખો." શું આ સુરક્ષિત છે?',
        options: [
          'ના! પૈસા મેળવવા માટે ક્યારેય UPI પિન નાખવો પડતો નથી કે QR સ્કેન કરવો પડતો નથી',
          'હા, પૈસા મેળવવા માટે પિન નાખવો જરૂરી છે',
          'હા, જો તેઓ પહેલા સ્ક્રીનશોટ મોકલે',
          'માત્ર ત્યારે જ જો તમે 2 મિનિટમાં કરો',
        ],
        correctIndex: 0,
        explanation:
          'પૈસા મેળવવા માટે ક્યારેય UPI પિન નાખવામાં આવતો નથી. પિન નાખવાથી ખાતામાંથી પૈસા કપાઈ જાય છે!',
      },
      relatedActivityLabel: 'ડિજિટલ ચુકવણી જાગૃતિ સિમ્યુલેટર અજમાવો',
      keyTakeaways: [
        'UPI પિન માત્ર પૈસા મોકલવા માટે છે, મેળવવા માટે ક્યારેય નહીં.',
        'સ્ક્રીનશોટ એડિટ થઈ શકે છે; હંમેશા પોતાની એપમાં તપાસો.',
        'OTP કે પિન ક્યારેય કોઈની સાથે શેર ન કરો.',
      ],
    },
  },
  {
    id: 'art-ai-deepfakes',
    categoryId: 'ai',
    readingMinutes: 4,
    illustrationVariant: 'ai',
    relatedLessonId: 8,
    relatedActivitySection: 'kids-ai',
    relatedArticleIds: ['art-internet-links', 'art-phishing-messages'],
    en: {
      title: 'Artificial Intelligence, Deepfakes & Verifying Information',
      intro: 'Learn what AI is, how AI can create realistic images or voices (deepfakes), and how to use AI tools responsibly.',
      objectives: [
        'Understand what Artificial Intelligence (AI) is in simple words',
        'Know that AI-generated images, videos, and voices are not always real',
        'Learn how to verify surprising news or videos with a trusted adult',
      ],
      explanation:
        'Artificial Intelligence (AI) is a smart computer program that learns patterns from examples to answer questions, draw pictures, or write text. Sometimes AI can create fake photos, voices, or videos that look real — these are called deepfakes. So we should always check before believing!',
      illustratedExample:
        'Clues in AI Images: Strange fingers, blurry background text, unnatural lighting, or a voice that sounds slightly robotic.',
      realWorldExamples: [
        'Using an AI learning assistant to explain a science concept in simple words.',
        'Seeing a surprising video of a celebrity giving away free phones — and checking with parents before believing it.',
        'Never entering personal secrets or school passwords into any AI chatbot.',
      ],
      safetyInstructions: [
        'Do not believe shocking videos or voice calls without verifying.',
        'Never share personal photos, addresses, or passwords with AI tools.',
        'Use AI to learn and understand — not to copy homework blindly.',
      ],
      dos: [
        'Double-check surprising facts with trusted textbooks, teachers, or parents.',
        'Ask questions to learn step-by-step.',
      ],
      donts: [
        'Do not create or share fake images of classmates or friends.',
        'Do not trust an urgent voice call asking for money without calling the person back on a known number.',
      ],
      knowledgeCheck: {
        question: 'You see a video online where a famous cricketer appears to say "Send ₹100 to get a free bat." What should you think?',
        options: [
          'It could be an AI-generated fake (deepfake) — verify with an adult and do not send money',
          'It must be 100% real because it is a video',
          'Share it with everyone right away',
          'Send money immediately before the offer ends',
        ],
        correctIndex: 0,
        explanation:
          'AI can mimic faces and voices in fake videos. Always verify surprising offers with a trusted adult.',
      },
      relatedActivityLabel: 'Ask Digital Shaathi – AI Learning Assistant',
      keyTakeaways: [
        'AI is a helpful tool for learning, not a human friend.',
        'AI can generate fake images and voices (deepfakes) — always verify.',
        'Never share private details with AI tools.',
      ],
    },
    hi: {
      title: 'आर्टिफिशियल इंटेलिजेंस (AI), डीपफेक और जानकारी की जाँच',
      intro: 'जानें कि AI क्या है, AI कैसे असली दिखने वाली तस्वीरें या आवाज़ें (डीपफेक) बना सकता है, और AI टूल का जिम्मेदारी से उपयोग कैसे करें।',
      objectives: [
        'सरल शब्दों में समझें कि आर्टिफिशियल इंटेलिजेंस (AI) क्या है',
        'जानें कि AI द्वारा बनाई गई तस्वीरें, वीडियो और आवाज़ें हमेशा असली नहीं होतीं',
        'भरोसेमंद बड़े के साथ चौंकाने वाली खबरों या वीडियो की जाँच करना सीखें',
      ],
      explanation:
        'आर्टिफिशियल इंटेलिजेंस (AI) एक स्मार्ट कंप्यूटर प्रोग्राम है जो सवालों के जवाब देने, चित्र बनाने या पाठ लिखने के लिए उदाहरणों से सीखता है। कभी-कभी AI ऐसी नकली तस्वीरें, आवाज़ें या वीडियो बना सकता है जो असली दिखते हैं — इन्हें डीपफेक कहते हैं। इसलिए विश्वास करने से पहले हमेशा जाँच करें!',
      illustratedExample:
        'AI तस्वीरों में संकेत: अजीब उंगलियाँ, धुंधला बैकग्राउंड टेक्स्ट, या थोड़ी रोबोट जैसी आवाज़।',
      realWorldExamples: [
        'विज्ञान के विषय को सरल शब्दों में समझने के लिए AI शिक्षण सहायक का उपयोग करना।',
        'मुफ्त फोन बांटने वाले किसी प्रसिद्ध व्यक्ति का चौंकाने वाला वीडियो देखना — और विश्वास करने से पहले माता-पिता से पूछना।',
        'किसी भी AI चैटबॉट में कभी भी निजी रहस्य या स्कूल पासवर्ड न डालना।',
      ],
      safetyInstructions: [
        'बिना सत्यापित किए चौंकाने वाले वीडियो या वॉयस कॉल पर विश्वास न करें।',
        'AI टूल्स के साथ कभी भी निजी तस्वीरें, पते या पासवर्ड साझा न करें।',
        'सीखने और समझने के लिए AI का उपयोग करें — होमवर्क की नकल करने के लिए नहीं।',
      ],
      dos: [
        'चौंकाने वाले तथ्यों की जाँच भरोसेमंद किताबों, शिक्षकों या माता-पिता से करें।',
        'चरण-दर-चरण सीखने के लिए प्रश्न पूछें।',
      ],
      donts: [
        'सहपाठियों या दोस्तों की नकली तस्वीरें न बनाएं और न साझा करें।',
        'पैसे मांगने वाले किसी भी तात्कालिक वॉयस कॉल पर बिना जाँचे भरोसा न करें।',
      ],
      knowledgeCheck: {
        question: 'आप ऑनलाइन एक वीडियो देखते हैं जिसमें एक प्रसिद्ध क्रिकेटर कहते दिखते हैं "मुफ्त बैट पाने के लिए ₹100 भेजें।" आपको क्या सोचना चाहिए?',
        options: [
          'यह AI से बना नकली वीडियो (डीपफेक) हो सकता है — बड़ों से जाँच करें और पैसे न भेजें',
          'यह 100% असली होगा क्योंकि यह वीडियो है',
          'इसे तुरंत सभी के साथ साझा करें',
          'ऑफ़र खत्म होने से पहले तुरंत पैसे भेज दें',
        ],
        correctIndex: 0,
        explanation:
          'AI नकली वीडियो में चेहरों और आवाज़ों की नकल कर सकता है। चौंकाने वाले ऑफ़र की हमेशा भरोसेमंद बड़े से पुष्टि करें।',
      },
      relatedActivityLabel: 'डिजिटल साथी – AI शिक्षण सहायक से पूछें',
      keyTakeaways: [
        'AI सीखने के लिए एक उपयोगी उपकरण है, इंसान दोस्त नहीं।',
        'AI नकली तस्वीरें और आवाज़ें (डीपफेक) बना सकता है — हमेशा जाँचें।',
        'AI टूल्स के साथ निजी विवरण कभी साझा न करें।',
      ],
    },
    gu: {
      title: 'આર્ટિફિશિયલ ઇન્ટેલિજન્સ (AI), ડીપફેક અને માહિતીની ચકાસણી',
      intro: 'જાણો કે AI શું છે, AI કેવી રીતે સાચા જેવા લાગતા ફોટા કે અવાજ (ડીપફેક) બનાવી શકે છે, અને AI સાધનોનો જવાબદારીપૂર્વક ઉપયોગ કેવી રીતે કરવો.',
      objectives: [
        'સરળ શબ્દોમાં સમજો કે આર્ટિફિશિયલ ઇન્ટેલિજન્સ (AI) શું છે',
        'જાણો કે AI દ્વારા બનાવેલા ફોટા, વીડિયો અને અવાજો હંમેશા સાચા હોતા નથી',
        'વિશ્વાસુ વડીલ સાથે ચોંકાવનારા સમાચાર કે વીડિયોની ચકાસણી કરતા શીખો',
      ],
      explanation:
        'આર્ટિફિશિયલ ઇન્ટેલિજન્સ (AI) એ એક સ્માર્ટ કમ્પ્યુટર પ્રોગ્રામ છે જે પ્રશ્નોના જવાબ આપવા, ચિત્રો દોરવા કે લખાણ લખવા માટે ઉદાહરણોમાંથી શીખે છે. ક્યારેક AI એવા નકલી ફોટા, અવાજો કે વીડિયો બનાવી શકે છે જે સાચા લાગે — તેને ડીપફેક કહેવાય છે. તેથી વિશ્વાસ કરતા પહેલા હંમેશા ચકાસણી કરો!',
      illustratedExample:
        'AI ફોટામાં સંકેતો: વિચિત્ર આંગળીઓ, ઝાંખું બેકગ્રાઉન્ડ લખાણ, અથવા થોડો રોબોટ જેવો અવાજ.',
      realWorldExamples: [
        'વિજ્ઞાનનો મુદ્દો સરળ શબ્દોમાં સમજવા માટે AI લર્નિંગ આસિસ્ટન્ટનો ઉપયોગ કરવો.',
        'મફત ફોન આપતા કોઈ પ્રખ્યાત વ્યક્તિનો ચોંકાવનારો વીડિયો જોવો — અને વિશ્વાસ કરતા પહેલા માતા-પિતાને પૂછવું.',
        'કોઈપણ AI ચેટબોટમાં ક્યારેય અંગત રહસ્યો કે શાળાના પાસવર્ડ ન નાખવા.',
      ],
      safetyInstructions: [
        'ચકાસણી કર્યા વિના ચોંકાવનારા વીડિયો કે વોઇસ કોલ પર વિશ્વાસ ન કરો.',
        'AI સાધનો સાથે ક્યારેય અંગત ફોટા, સરનામાં કે પાસવર્ડ શેર ન કરો.',
        'શીખવા અને સમજવા માટે AI નો ઉપયોગ કરો — હોમવર્કની નકલ કરવા માટે નહીં.',
      ],
      dos: [
        'ચોંકાવનારી હકીકતોની ચકાસણી વિશ્વાસુ પુસ્તકો, શિક્ષકો કે માતા-પિતા સાથે કરો.',
        'પગલાંવાર શીખવા માટે પ્રશ્નો પૂછો.',
      ],
      donts: [
        'સહપાઠીઓ કે મિત્રોના નકલી ફોટા ન બનાવો અને ન શેર કરો.',
        'પૈસા માંગતા કોઈપણ તાત્કાલિક વોઇસ કોલ પર તપાસ્યા વિના વિશ્વાસ ન કરો.',
      ],
      knowledgeCheck: {
        question: 'તમે ઓનલાઇન એક વીડિયો જુઓ છો જેમાં એક પ્રખ્યાત ક્રિકેટર કહેતા દેખાય છે "મફત બેટ મેળવવા ₹100 મોકલો." તમારે શું વિચારવું જોઈએ?',
        options: [
          'તે AI થી બનેલો નકલી વીડિયો (ડીપફેક) હોઈ શકે છે — વડીલ સાથે તપાસ કરો અને પૈસા ન મોકલો',
          'તે 100% સાચો જ હશે કારણ કે તે વીડિયો છે',
          'તેને તરત જ બધા સાથે શેર કરો',
          'ઓફર પૂરી થાય તે પહેલા તરત પૈસા મોકલી દો',
        ],
        correctIndex: 0,
        explanation:
          'AI નકલી વીડિયોમાં ચહેરા અને અવાજની નકલ કરી શકે છે. ચોંકાવનારી ઓફરની હંમેશા વિશ્વાસુ વડીલ સાથે ચકાસણી કરો.',
      },
      relatedActivityLabel: 'ડિજિટલ સાથી – AI લર્નિંગ આસિસ્ટન્ટને પૂછો',
      keyTakeaways: [
        'AI શીખવા માટે ઉપયોગી સાધન છે, માનવીય મિત્ર નહીં.',
        'AI નકલી ફોટા અને અવાજો (ડીપફેક) બનાવી શકે છે — હંમેશા તપાસો.',
        'AI સાધનો સાથે અંગત વિગતો ક્યારેય શેર ન કરો.',
      ],
    },
  },
  {
    id: 'art-digital-arrest-scam',
    categoryId: 'safety',
    readingMinutes: 4,
    illustrationVariant: 'safety',
    relatedLessonId: 4,
    relatedActivitySection: 'kids-help',
    relatedArticleIds: ['art-phishing-scams', 'art-upi-safety'],
    verifiedAt: '2026-12-10',
    sourceReference: 'I4C / National Cybercrime Reporting Portal (cybercrime.gov.in) & Helpline 1930',
    en: {
      title: 'Understanding Digital Arrest Scams & Staying Safe on Video Calls',
      intro: 'Learn what a "digital arrest" scam is, how fraudsters pretend to be police or officials on video calls, and what to do immediately.',
      objectives: [
        'Understand that "digital arrest" is a cybercrime scam — real police do not arrest people over video calls',
        'Recognize common warning signs like urgent threats, fake uniforms, and demands for money',
        'Know how to disconnect, inform a parent or guardian, and report on cybercrime.gov.in or helpline 1930',
      ],
      explanation:
        'A "digital arrest" scam happens when fraudsters call or video-call someone (on phone, WhatsApp, or Skype) pretending to be police, CBI, customs, or cybercrime officers. They falsely claim your phone number, parcel, or bank account is linked to a crime and tell you not to hang up or talk to anyone. In reality, Indian law enforcement and government authorities NEVER conduct arrests over video calls and NEVER demand money or UPI/bank transfers to "clear your name" or "avoid arrest."',
      illustratedExample:
        'A stranger in a uniform on a video call says "You are under digital arrest, stay on camera and transfer money to verify your account." That is 100% a scam — hang up immediately and tell a trusted adult.',
      realWorldExamples: [
        'A caller claims a courier parcel in your name has illegal items and transfers you to a fake "police officer" on video call.',
        'Scammers show fake arrest warrants or logos and pressure victims not to tell family members.',
        'Fraudsters ask you to transfer money to a "safe government account" for verification.',
      ],
      safetyInstructions: [
        'Hang up immediately — legitimate police or court authorities never arrest anyone via video call.',
        'Never transfer money, share OTPs, UPI PINs, Aadhaar, or bank details during any threatening call.',
        'Do not stay isolated on camera; immediately tell a parent, guardian, or teacher.',
        'Save screenshots or call logs so an adult can report the incident at cybercrime.gov.in or by calling toll-free helpline 1930.',
      ],
      dos: [
        'Disconnect suspicious threatening calls right away and talk to a parent or trusted adult.',
        'Report suspected cybercrime through the official National Cybercrime Reporting Portal (cybercrime.gov.in) or helpline 1930.',
      ],
      donts: [
        'Do not believe claims of "digital arrest" or online interrogation over video calls.',
        'Do not pay any money or share personal documents to "close a case."',
      ],
      knowledgeCheck: {
        question: 'Someone on a video call wearing a uniform says you are under "digital arrest" and must pay money to avoid jail. What is true?',
        options: [
          'It is a cyber scam — real police never arrest or demand money on video calls; hang up and tell a parent/report on 1930',
          'You must stay on the video call and pay to prove you are innocent',
          'You should share your Aadhaar and bank details immediately',
          'You should keep it secret from your family',
        ],
        correctIndex: 0,
        explanation:
          'There is no such thing as a "digital arrest" under Indian law. Legitimate authorities never demand money over video calls.',
      },
      relatedActivityLabel: 'Report & Get Help (1930 / cybercrime.gov.in)',
      keyTakeaways: [
        'Real police and government agencies NEVER conduct "digital arrests" over video calls.',
        'Legitimate authorities NEVER demand money or UPI transfers on a call to settle a case.',
        'Hang up, inform a parent or guardian, and report at cybercrime.gov.in or helpline 1930.',
      ],
    },
    hi: {
      title: 'डिजिटल अरेस्ट घोटाला: वीडियो कॉल पर नकली पुलिस से कैसे बचें',
      intro: 'जानें कि "डिजिटल अरेस्ट" घोटाला क्या है, ठग वीडियो कॉल पर पुलिस या अधिकारी बनकर कैसे डराते हैं, और तुरंत क्या करना चाहिए।',
      objectives: [
        'समझें कि "डिजिटल अरेस्ट" एक साइबर ठगी है — असली पुलिस वीडियो कॉल पर गिरफ्तारी नहीं करती',
        'नकली वर्दी, झूठे वारंट और पैसे मांगने जैसे चेतावनी संकेतों को पहचानें',
        'कॉल काटकर माता-पिता को बताना और cybercrime.gov.in या हेल्पलाइन 1930 पर रिपोर्ट करना सीखें',
      ],
      explanation:
        '"डिजिटल अरेस्ट" एक साइबर घोटाला है जिसमें ठग फोन या वीडियो कॉल (व्हाट्सएप आदि) पर पुलिस, CBI या कस्टम अधिकारी होने का नाटक करते हैं। वे झूठा आरोप लगाते हैं कि आपका नंबर या पार्सल किसी अपराध से जुड़ा है और कॉल न काटने की धमकी देते हैं। सच यह है कि असली पुलिस या सरकारी एजेंसियाँ कभी भी वीडियो कॉल पर गिरफ्तारी नहीं करतीं और न ही मामला खत्म करने के लिए पैसे, UPI ट्रांसफर या OTP मांगती हैं।',
      illustratedExample:
        'वीडियो कॉल पर वर्दी पहने कोई अजनबी कहे "आप डिजिटल अरेस्ट में हैं, कैमरे के सामने रहें और पैसे भेजें" — यह 100% धोखाधड़ी है। तुरंत कॉल काटें और बड़ों को बताएं।',
      realWorldExamples: [
        'कोई कॉल करके कहे कि आपके नाम के पार्सल में अवैध सामान मिला है और नकली पुलिस अधिकारी से वीडियो कॉल जोड़ दे।',
        'ठग नकली गिरफ्तारी वारंट दिखाकर परिवार को कुछ न बताने का दबाव डालें।',
        'जांच के नाम पर "सरकारी खाते" में पैसे ट्रांसफर करने को कहें।',
      ],
      safetyInstructions: [
        'तुरंत कॉल काट दें — असली पुलिस कभी भी वीडियो कॉल पर गिरफ्तारी नहीं करती।',
        'किसी भी धमकी भरे कॉल पर पैसे न भेजें और न ही OTP, UPI पिन या आधार साझा करें।',
        'अकेले कैमरे के सामने न रहें; तुरंत माता-पिता, अभिभावक या शिक्षक को बताएं।',
        'कॉल विवरण या स्क्रीनशॉट सुरक्षित रखें ताकि बड़े cybercrime.gov.in या हेल्पलाइन 1930 पर रिपोर्ट कर सकें।',
      ],
      dos: [
        'धमकी भरे वीडियो कॉल तुरंत काटें और माता-पिता से बात करें।',
        'संदिग्ध साइबर अपराध की रिपोर्ट आधिकारिक पोर्टल cybercrime.gov.in या हेल्पलाइन 1930 पर करें।',
      ],
      donts: [
        'वीडियो कॉल पर "डिजिटल अरेस्ट" या ऑनलाइन पूछताछ के दावों पर भरोसा न करें।',
        'केस बंद करने के नाम पर कोई पैसा या निजी दस्तावेज़ न भेजें।',
      ],
      knowledgeCheck: {
        question: 'वीडियो कॉल पर वर्दी में कोई व्यक्ति कहता है कि आप "डिजिटल अरेस्ट" में हैं और जेल से बचने के लिए पैसे भेजें। सच क्या है?',
        options: [
          'यह साइबर घोटाला है — असली पुलिस वीडियो कॉल पर गिरफ्तारी या पैसे नहीं मांगती; कॉल काटें और बड़ों/1930 को बताएं',
          'खुद को निर्दोष साबित करने के लिए पैसे भेजने होंगे',
          'तुरंत आधार और बैंक विवरण साझा करना चाहिए',
          'परिवार से यह बात छिपानी चाहिए',
        ],
        correctIndex: 0,
        explanation:
          'भारतीय कानून में "डिजिटल अरेस्ट" जैसा कुछ नहीं है। असली अधिकारी वीडियो कॉल पर कभी पैसे नहीं मांगते।',
      },
      relatedActivityLabel: 'मदद और रिपोर्ट (1930 / cybercrime.gov.in)',
      keyTakeaways: [
        'असली पुलिस और सरकारी एजेंसियाँ कभी भी वीडियो कॉल पर "डिजिटल अरेस्ट" नहीं करतीं।',
        'कोई भी असली अधिकारी कॉल पर पैसे या UPI ट्रांसफर नहीं मांगता।',
        'कॉल काटें, माता-पिता को बताएं और cybercrime.gov.in या 1930 पर रिपोर्ट करें।',
      ],
    },
    gu: {
      title: 'ડિજિટલ અરેસ્ટ કૌભાંડ: વીડિયો કોલ પર નકલી પોલીસથી કેવી રીતે બચવું',
      intro: 'જાણો કે "ડિજિટલ અરેસ્ટ" કૌભાંડ શું છે, ઠગ લોકો વીડિયો કોલ પર પોલીસ કે અધિકારી બનીને કેવી રીતે ડરાવે છે, અને તરત શું કરવું જોઈએ.',
      objectives: [
        'સમજો કે "ડિજિટલ અરેસ્ટ" એક સાયબર છેતરપિંડી છે — અસલી પોલીસ વીડિયો કોલ પર ધરપકડ કરતી નથી',
        'નકલી યુનિફોર્મ, ખોટા વોરંટ અને પૈસાની માંગણી જેવા ચેતવણી સંકેતો ઓળખો',
        'કોલ કાપીને માતા-પિતાને જણાવવું અને cybercrime.gov.in કે હેલ્પલાઇન 1930 પર ફરિયાદ કરવી શીખો',
      ],
      explanation:
        '"ડિજિટલ અરેસ્ટ" એ એક સાયબર કૌભાંડ છે જેમાં ઠગ લોકો ફોન કે વીડિયો કોલ (વોટ્સએપ વગેરે) પર પોલીસ, CBI કે કસ્ટમ અધિકારી હોવાનો ઢોંગ કરે છે. તેઓ ખોટો આરોપ મૂકે છે કે તમારો નંબર કે પાર્સલ કોઈ ગુના સાથે જોડાયેલ છે અને કોલ ન કાપવાની ધમકી આપે છે. હકીકતમાં અસલી પોલીસ કે સરકારી સંસ્થાઓ ક્યારેય વીડિયો કોલ પર ધરપકડ કરતી નથી અને કેસ બંધ કરવા પૈસા, UPI ટ્રાન્સફર કે OTP માંગતી નથી.',
      illustratedExample:
        'વીડિયો કોલ પર યુનિફોર્મમાં કોઈ અજાણ્યો વ્યક્તિ કહે "તમે ડિજિટલ અરેસ્ટમાં છો, કેમેરા સામે રહો અને પૈસા મોકલો" — આ 100% કૌભાંડ છે. તરત કોલ કાપો અને વડીલોને જણાવો.',
      realWorldExamples: [
        'કોઈ કોલ કરીને કહે કે તમારા નામના પાર્સલમાં ગેરકાયદેસર સામાન છે અને નકલી પોલીસ અધિકારી સાથે વીડિયો કોલ જોડે.',
        'ઠગ નકલી ધરપકડ વોરંટ બતાવીને પરિવારને કંઈ ન કહેવાનું દબાણ કરે.',
        'તપાસના નામે "સુરક્ષિત સરકારી ખાતામાં" પૈસા ટ્રાન્સફર કરવાનું કહે.',
      ],
      safetyInstructions: [
        'તરત જ કોલ કાપી નાખો — અસલી પોલીસ ક્યારેય વીડિયો કોલ પર ધરપકડ કરતી નથી.',
        'કોઈપણ ધમકીભર્યા કોલ પર પૈસા ન મોકલો અને OTP, UPI પિન કે આધાર શેર ન કરો.',
        'કેમેરા સામે એકલા ન રહો; તરત માતા-પિતા, વાલી કે શિક્ષકને જણાવો.',
        'કોલ લોગ કે સ્ક્રીનશોટ સાચવો જેથી વડીલો cybercrime.gov.in અથવા ટોલ-ફ્રી હેલ્પલાઇન 1930 પર ફરિયાદ કરી શકે.',
      ],
      dos: [
        'શંકાસ્પદ ધમકીભર્યા કોલ તરત કાપો અને માતા-પિતા સાથે વાત કરો.',
        'શંકાસ્પદ સાયબર ક્રાઇમની જાણ સત્તાવાર પોર્ટલ cybercrime.gov.in અથવા હેલ્પલાઇન 1930 પર કરો.',
      ],
      donts: [
        'વીડિયો કોલ પર "ડિજિટલ અરેસ્ટ" કે ઓનલાઇન પૂછપરછના દાવાઓ પર વિશ્વાસ ન કરો.',
        'કેસ બંધ કરવા માટે કોઈ પૈસા કે અંગત દસ્તાવેજો ન મોકલો.',
      ],
      knowledgeCheck: {
        question: 'વીડિયો કોલ પર યુનિફોર્મમાં કોઈ કહે છે કે તમે "ડિજિટલ અરેસ્ટ"માં છો અને જેલથી બચવા પૈસા મોકલો. સાચું શું છે?',
        options: [
          'આ સાયબર કૌભાંડ છે — અસલી પોલીસ વીડિયો કોલ પર ધરપકડ કે પૈસા માંગતી નથી; કોલ કાપો અને વડીલો/1930 ને જણાવો',
          'નિર્દોષ સાબિત થવા પૈસા મોકલવા જ પડે',
          'તરત આધાર અને બેંક વિગતો શેર કરવી જોઈએ',
          'પરિવારથી આ વાત છુપાવવી જોઈએ',
        ],
        correctIndex: 0,
        explanation:
          'ભારતીય કાયદામાં "ડિજિટલ અરેસ્ટ" જેવું કંઈ નથી. અસલી અધિકારીઓ વીડિયો કોલ પર ક્યારેય પૈસા માંગતા નથી.',
      },
      relatedActivityLabel: 'મદદ અને ફરિયાદ (1930 / cybercrime.gov.in)',
      keyTakeaways: [
        'અસલી પોલીસ અને સરકારી સંસ્થાઓ ક્યારેય વીડિયો કોલ પર "ડિજિટલ અરેસ્ટ" કરતી નથી.',
        'કોઈપણ અસલી અધિકારી કોલ પર પૈસા કે UPI ટ્રાન્સફર માંગતો નથી.',
        'કોલ કાપો, માતા-પિતાને જણાવો અને cybercrime.gov.in અથવા 1930 પર ફરિયાદ કરો.',
      ],
    },
  },
];
