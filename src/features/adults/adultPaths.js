import shortLessons from '../lesson-videos/shortLessons.json' with { type: 'json' };

export const adultTopics = shortLessons.filter(lesson => lesson.topic === 'adult' && lesson.id !== 'teen-private-chats');
export const ADULT_TOPICS_MODULE = 'everyday-adult-safety';

export const adultAudiences = [
  { id: 'women', topics: ['harassment', 'deepfakes', 'cybercrime-response-04', 'shopping-refunds', 'digital-surveillance', 'social-media-privacy-04'] },
  { id: 'men', topics: ['lottery-fee', 'car-accessories', 'lic-impersonation', 'upi-banking-fraud-01', 'job-scams'] },
];

const translations = {
  en: {
    moreLearning: 'More ways to learn', checkLearning: 'Check your learning', servicesAndSupport: 'Services and support',
    learn: 'Read lesson', practice: 'Practise', video: 'Watch video',
    name: 'Adults', title: 'Everyday', emphasis: 'online safety',
    intro: "Check a payment request, spot a fake shopping offer or decide what an app can access. Practise with everyday examples.", watchAndLearn: "Watch and Learn", filterAudience: "Filter by audience", allVideos: "All", nextLesson: "Next lesson",
    all: 'Explore all resources', lessons: 'Written lessons', exercises: 'Practice scenarios', progress: 'My progress', services: 'Government services',
    question: 'What would you do?', retry: 'Try another response.', correct: 'Good choice.', back: 'All learning paths',
    addedTopics: 'Everyday scams and online pressure', done: 'Lesson complete', markDone: 'Mark as complete',
    women: ['Women', 'Fake images, online harassment, blackmail and shopping scams.'],
    men: ['Men', 'Lottery fees, car accessory offers, insurance impersonation and payment fraud.'],
    homeBadge: 'For everyday life · No login needed',
    homeStart: 'Start learning', homeContinue: 'Continue learning',
    homeResourcesKicker: 'Pick what you need', homeResourcesTitle: 'Everything in one place',
    homeLessonsDesc: 'Short, clear lessons on social media privacy, UPI and banking fraud, cybercrime response and more.',
    homeLessonsMeta: '24 lessons · 5 modules',
    homePracticeDesc: 'Everyday scam situations with four answer choices. Pick the safest one and learn why.',
    homePracticeMeta: '15 scenarios + 4 extra topics',
    homeVideosDesc: 'Short videos with real examples. Filter by Women or Men.',
    homeVideosMeta: 'Short videos · Women & Men',
    homePermissionsMeta: 'Android & iPhone',
    homeServicesDesc: 'Official schemes, portals and helplines for adults in one list.',
    homeServicesMeta: 'Schemes · Portals · Helplines',
    homeProgressDesc: 'Your lessons and practice answers are saved only on this device.',
    homeProgressMeta: '{lessons}/{totalLessons} lessons · {scenarios}/{totalScenarios} scenarios',
    homeTopicsKicker: 'More everyday topics',
    homeHelpKicker: 'If something goes wrong', homeHelpTitle: 'Need help right now?',
    homeHelpBody: 'Call 112 for immediate danger or 1930 if money was lost to online fraud. Women can call 181 for support and referrals.',
    homeHelpCta: 'Open emergency help',
  },
  hi: {
    moreLearning: 'सीखने के और तरीके', checkLearning: 'अपनी सीख जाँचें', servicesAndSupport: 'सेवाएँ और सहायता',
    learn: 'पाठ पढ़ें', practice: 'अभ्यास करें', video: 'वीडियो देखें',
    name: 'वयस्क', title: 'रोज़मर्रा की', emphasis: 'ऑनलाइन सुरक्षा',
    intro: "भुगतान का अनुरोध जाँचें, खरीदारी के नकली ऑफ़र पहचानें और तय करें कि ऐप को कौन सी अनुमति देनी है। उदाहरणों के साथ अभ्यास करें।", watchAndLearn: "देखें और सीखें", filterAudience: "दर्शक समूह चुनें", allVideos: "सभी", nextLesson: "अगला पाठ",
    all: 'सभी संसाधन देखें', lessons: 'लिखित पाठ', exercises: 'अभ्यास की स्थितियाँ', progress: 'मेरी प्रगति', services: 'सरकारी सेवाएँ',
    question: 'आप क्या करेंगे?', retry: 'दूसरा जवाब आज़माएँ।', correct: 'सही चुनाव।', back: 'सभी सीखने के रास्ते',
    addedTopics: 'रोज़मर्रा की ठगी और ऑनलाइन दबाव', done: 'पाठ पूरा हुआ', markDone: 'पूरा हुआ चिह्नित करें',
    women: ['महिलाएँ', 'नकली तस्वीरें, ऑनलाइन उत्पीड़न, ब्लैकमेल और खरीदारी की ठगी।'],
    men: ['पुरुष', 'लॉटरी शुल्क, कार एक्सेसरी के ऑफर, बीमा के नाम पर ठगी और भुगतान धोखाधड़ी।'],
    homeBadge: 'रोज़मर्रा की ज़िंदगी के लिए · लॉगिन की ज़रूरत नहीं',
    homeStart: 'सीखना शुरू करें', homeContinue: 'सीखना जारी रखें',
    homeResourcesKicker: 'जो चाहिए वह चुनें', homeResourcesTitle: 'सब कुछ एक ही जगह',
    homeLessonsDesc: 'सोशल मीडिया प्राइवेसी, UPI और बैंकिंग धोखाधड़ी, साइबर अपराध से निपटने और अन्य विषयों पर छोटे, सरल पाठ।',
    homeLessonsMeta: '24 पाठ · 5 मॉड्यूल',
    homePracticeDesc: 'रोज़मर्रा की ठगी की स्थितियाँ और चार जवाब। सबसे सुरक्षित जवाब चुनें और कारण जानें।',
    homePracticeMeta: '15 स्थितियाँ + 4 अतिरिक्त विषय',
    homeVideosDesc: 'असली उदाहरणों वाले छोटे वीडियो। महिलाओं या पुरुषों के अनुसार छाँटें।',
    homeVideosMeta: 'छोटे वीडियो · महिलाएँ और पुरुष',
    homePermissionsMeta: 'एंड्रॉइड और आईफ़ोन',
    homeServicesDesc: 'वयस्कों के लिए आधिकारिक योजनाएँ, पोर्टल और हेल्पलाइन एक ही सूची में।',
    homeServicesMeta: 'योजनाएँ · पोर्टल · हेल्पलाइन',
    homeProgressDesc: 'आपके पाठ और अभ्यास के जवाब सिर्फ़ इसी डिवाइस पर सहेजे जाते हैं।',
    homeProgressMeta: '{lessons}/{totalLessons} पाठ · {scenarios}/{totalScenarios} स्थितियाँ',
    homeTopicsKicker: 'रोज़मर्रा के और विषय',
    homeHelpKicker: 'अगर कुछ गलत हो जाए', homeHelpTitle: 'अभी मदद चाहिए?',
    homeHelpBody: 'तुरंत ख़तरे में 112 पर कॉल करें और ऑनलाइन ठगी में पैसे गए हों तो 1930 पर। महिलाएँ सहायता और आगे की मदद के लिए 181 पर कॉल कर सकती हैं।',
    homeHelpCta: 'आपातकालीन मदद खोलें',
  },
  gu: {
    moreLearning: 'શીખવાની વધુ રીતો', checkLearning: 'તમે શું શીખ્યા તે તપાસો', servicesAndSupport: 'સેવાઓ અને સહાય',
    learn: 'પાઠ વાંચો', practice: 'અભ્યાસ કરો', video: 'વિડિયો જુઓ',
    name: 'પુખ્ત વયના લોકો', title: 'રોજિંદી', emphasis: 'ઑનલાઇન સુરક્ષા',
    intro: "ચુકવણીની વિનંતી તપાસો, ખરીદીની નકલી ઑફર ઓળખો અને ઍપને કઈ પરવાનગી આપવી તે નક્કી કરો. ઉદાહરણો સાથે અભ્યાસ કરો.", watchAndLearn: "જુઓ અને શીખો", filterAudience: "પ્રેક્ષક જૂથ પસંદ કરો", allVideos: "બધા", nextLesson: "આગળનો પાઠ",
    all: 'બધાં સાધનો જુઓ', lessons: 'લખેલા પાઠ', exercises: 'અભ્યાસની પરિસ્થિતિઓ', progress: 'મારી પ્રગતિ', services: 'સરકારી સેવાઓ',
    question: 'તમે શું કરશો?', retry: 'બીજો જવાબ અજમાવો.', correct: 'યોગ્ય પસંદગી.', back: 'શીખવાના બધા માર્ગ',
    addedTopics: 'રોજિંદી છેતરપિંડી અને ઑનલાઇન દબાણ', done: 'પાઠ પૂરો થયો', markDone: 'પાઠ પૂરો થયો તે નોંધો',
    women: ['મહિલાઓ', 'ખોટી તસવીરો, ઑનલાઇન સતામણી, બ્લેકમેલ અને ખરીદીની છેતરપિંડી.'],
    men: ['પુરુષો', 'લોટરીની ફી, કાર ઍક્સેસરીની ઑફર, વીમાના નામે છેતરપિંડી અને ચુકવણીની ઠગાઈ.'],
    homeBadge: 'રોજિંદા જીવન માટે · લૉગિનની જરૂર નથી',
    homeStart: 'શીખવાનું શરૂ કરો', homeContinue: 'શીખવાનું ચાલુ રાખો',
    homeResourcesKicker: 'જે જોઈએ તે પસંદ કરો', homeResourcesTitle: 'બધું એક જ જગ્યાએ',
    homeLessonsDesc: 'સોશિયલ મીડિયા ગોપનીયતા, UPI અને બૅન્કિંગ છેતરપિંડી, સાઇબર ગુનાનો સામનો અને વધુ વિષયો પર ટૂંકા, સરળ પાઠ.',
    homeLessonsMeta: '24 પાઠ · 5 મૉડ્યૂલ',
    homePracticeDesc: 'રોજિંદી છેતરપિંડીની પરિસ્થિતિઓ અને ચાર જવાબ. સૌથી સલામત જવાબ પસંદ કરો અને કારણ જાણો.',
    homePracticeMeta: '15 પરિસ્થિતિઓ + 4 વધારાના વિષયો',
    homeVideosDesc: 'સાચાં ઉદાહરણો સાથે ટૂંકા વિડિયો. મહિલાઓ કે પુરુષો પ્રમાણે ગાળો.',
    homeVideosMeta: 'ટૂંકા વિડિયો · મહિલાઓ અને પુરુષો',
    homePermissionsMeta: 'ઍન્ડ્રૉઇડ અને આઇફોન',
    homeServicesDesc: 'પુખ્ત વયના લોકો માટે સત્તાવાર યોજનાઓ, પોર્ટલ અને હેલ્પલાઇન એક જ યાદીમાં.',
    homeServicesMeta: 'યોજનાઓ · પોર્ટલ · હેલ્પલાઇન',
    homeProgressDesc: 'તમારા પાઠ અને અભ્યાસના જવાબો ફક્ત આ જ ઉપકરણમાં સચવાય છે.',
    homeProgressMeta: '{lessons}/{totalLessons} પાઠ · {scenarios}/{totalScenarios} પરિસ્થિતિઓ',
    homeTopicsKicker: 'રોજિંદા વધુ વિષયો',
    homeHelpKicker: 'જો કંઈક ખોટું થાય તો', homeHelpTitle: 'હમણાં જ મદદ જોઈએ છે?',
    homeHelpBody: 'તરતના ભયમાં 112 પર કૉલ કરો અને ઑનલાઇન છેતરપિંડીમાં પૈસા ગયા હોય તો 1930 પર. મહિલાઓ સહાય અને માર્ગદર્શન માટે 181 પર કૉલ કરી શકે છે.',
    homeHelpCta: 'તાત્કાલિક મદદ ખોલો',
  },
};

export const getAdultCopy = lang => translations[lang] || translations.en;

export const practiceOptions = {
  'lottery-fee': {
    en: ['Pay the small fee and wait for the prize.', 'Pause and check through a contact listed by the organiser.'],
    hi: ['छोटा शुल्क देकर इनाम का इंतज़ार करें।', 'रुकें और आयोजक के आधिकारिक संपर्क से जाँचें।'],
    gu: ['થોડી ફી ભરીને ઇનામની રાહ જુઓ.', 'અટકો અને આયોજકના સત્તાવાર સંપર્કથી તપાસો.'],
  },
  'car-accessories': {
    en: ['Pay the deposit in a private chat.', 'Check the seller and use the marketplace checkout.'],
    hi: ['निजी चैट में अग्रिम रकम भेजें।', 'विक्रेता की जाँच करें और मार्केटप्लेस में भुगतान करें।'],
    gu: ['ખાનગી ચેટમાં આગોતરી રકમ મોકલો.', 'વેચનારને તપાસો અને માર્કેટપ્લેસ પરથી ચૂકવો.'],
  },
  'lic-impersonation': {
    en: ['End the call and verify with LIC independently.', 'Pay the caller before the bonus expires.'],
    hi: ['कॉल बंद करें और एल आई सी से खुद पुष्टि करें।', 'बोनस खत्म होने से पहले कॉलर को भुगतान करें।'],
    gu: ['કૉલ બંધ કરીને એલ આઈ સી પાસેથી જાતે ખાતરી કરો.', 'બોનસ પૂરો થાય તે પહેલાં કૉલ કરનારને ચૂકવો.'],
  },
  'shopping-refunds': {
    en: ['Check the refund in the official shopping app.', 'Enter the payment PIN to accept the refund.'],
    hi: ['आधिकारिक खरीदारी ऐप में रिफंड जाँचें।', 'रिफंड पाने के लिए भुगतान पिन डालें।'],
    gu: ['સત્તાવાર ખરીદી ઍપમાં રિફંડ તપાસો.', 'રિફંડ મેળવવા ચુકવણી પિન નાખો.'],
  },
};

export function adultTopicNarration(lesson, language, practice) {
  const [title, situation, action] = lesson[language];
  const copy = getAdultCopy(language);
  const details = practice ? [copy.question, ...practiceOptions[lesson.id][language]] : [action];
  return [title, situation, ...details].join(' ').trim();
}
