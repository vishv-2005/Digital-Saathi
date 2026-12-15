import shortLessons from '../lesson-videos/shortLessons.json' with { type: 'json' };

export const adultTopics = shortLessons.filter(lesson => lesson.topic === 'adult');
export const ADULT_TOPICS_MODULE = 'everyday-adult-safety';

export const adultAudiences = [
  { id: 'women', topics: ['harassment', 'deepfakes', 'cybercrime-response-04', 'shopping-refunds', 'digital-surveillance', 'social-media-privacy-04'] },
  { id: 'men', topics: ['lottery-fee', 'car-accessories', 'lic-impersonation', 'upi-banking-fraud-01', 'job-scams'] },
  { id: 'teens', topics: ['teen-private-chats', 'impersonation', 'dating-grooming', 'deepfakes', 'cybercrime-reporting'] },
];

const translations = {
  en: {
    moreLearning: 'More ways to learn', checkLearning: 'Check your learning', servicesAndSupport: 'Services and support',
    learn: 'Read lesson', practice: 'Practise', video: 'Watch video',
    name: 'Adults & Teens', title: 'Stay safe online', emphasis: 'at every age',
    intro: "Explore scams you might see in chats, online shops, games or financial offers. Learn how to spot them and practise what to do.", watchAndLearn: "Watch and Learn", filterAudience: "Filter by audience", allVideos: "All", nextLesson: "Next lesson",
    all: 'Explore all resources', lessons: 'Written lessons', exercises: 'Practice scenarios', progress: 'My progress', services: 'Government services',
    question: 'What would you do?', retry: 'Try another response.', correct: 'Good choice.', back: 'All learning paths',
    addedTopics: 'Everyday scams and online pressure', done: 'Lesson complete', markDone: 'Mark as complete',
    women: ['Women', 'Fake images, online harassment, blackmail and shopping scams.'],
    men: ['Men', 'Lottery fees, car accessory offers, insurance impersonation and payment fraud.'],
    teens: ['Teens', 'Private-chat pressure, fake accounts, personal photos and how to get support.'],
  },
  hi: {
    moreLearning: 'सीखने के और तरीके', checkLearning: 'अपनी सीख जाँचें', servicesAndSupport: 'सेवाएँ और सहायता',
    learn: 'पाठ पढ़ें', practice: 'अभ्यास करें', video: 'वीडियो देखें',
    name: 'वयस्क और किशोर', title: 'ऑनलाइन सुरक्षित रहें', emphasis: 'हर उम्र में',
    intro: "चैट, खरीदारी, गेम और पैसों से जुड़ी ठगी पहचानें और सही कदम का अभ्यास करें।", watchAndLearn: "देखें और सीखें", filterAudience: "दर्शक समूह चुनें", allVideos: "सभी", nextLesson: "अगला पाठ",
    all: 'सभी संसाधन देखें', lessons: 'लिखित पाठ', exercises: 'अभ्यास की स्थितियाँ', progress: 'मेरी प्रगति', services: 'सरकारी सेवाएँ',
    question: 'आप क्या करेंगे?', retry: 'दूसरा जवाब आज़माएँ।', correct: 'सही चुनाव।', back: 'सभी सीखने के रास्ते',
    addedTopics: 'रोज़मर्रा की ठगी और ऑनलाइन दबाव', done: 'पाठ पूरा हुआ', markDone: 'पूरा हुआ चिह्नित करें',
    women: ['महिलाएँ', 'नकली तस्वीरें, ऑनलाइन उत्पीड़न, ब्लैकमेल और खरीदारी की ठगी।'],
    men: ['पुरुष', 'लॉटरी शुल्क, कार एक्सेसरी के ऑफर, बीमा के नाम पर ठगी और भुगतान धोखाधड़ी।'],
    teens: ['किशोर', 'निजी चैट का दबाव, नकली खाते, निजी तस्वीरें और मदद लेने के तरीके।'],
  },
  gu: {
    moreLearning: 'શીખવાની વધુ રીતો', checkLearning: 'તમે શું શીખ્યા તે તપાસો', servicesAndSupport: 'સેવાઓ અને સહાય',
    learn: 'પાઠ વાંચો', practice: 'અભ્યાસ કરો', video: 'વિડિયો જુઓ',
    name: 'પુખ્ત વયના લોકો અને કિશોરો', title: 'ઑનલાઇન સલામત રહો', emphasis: 'દરેક ઉંમરે',
    intro: "ચેટ, ખરીદી, રમતો અને પૈસાની ઑફરમાં થતી છેતરપિંડી ઓળખો અને યોગ્ય પગલાંનો અભ્યાસ કરો.", watchAndLearn: "જુઓ અને શીખો", filterAudience: "પ્રેક્ષક જૂથ પસંદ કરો", allVideos: "બધા", nextLesson: "આગળનો પાઠ",
    all: 'બધાં સાધનો જુઓ', lessons: 'લખેલા પાઠ', exercises: 'અભ્યાસની પરિસ્થિતિઓ', progress: 'મારી પ્રગતિ', services: 'સરકારી સેવાઓ',
    question: 'તમે શું કરશો?', retry: 'બીજો જવાબ અજમાવો.', correct: 'યોગ્ય પસંદગી.', back: 'શીખવાના બધા માર્ગ',
    addedTopics: 'રોજિંદી છેતરપિંડી અને ઑનલાઇન દબાણ', done: 'પાઠ પૂરો થયો', markDone: 'પાઠ પૂરો થયો તે નોંધો',
    women: ['મહિલાઓ', 'ખોટી તસવીરો, ઑનલાઇન સતામણી, બ્લેકમેલ અને ખરીદીની છેતરપિંડી.'],
    men: ['પુરુષો', 'લોટરીની ફી, કાર ઍક્સેસરીની ઑફર, વીમાના નામે છેતરપિંડી અને ચુકવણીની ઠગાઈ.'],
    teens: ['કિશોરો', 'ખાનગી ચેટનું દબાણ, ખોટાં ખાતાં, ખાનગી તસવીરો અને મદદ કેવી રીતે મેળવવી.'],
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
  'teen-private-chats': {
    en: ['Move to the private chat and keep it secret.', 'Leave safely and tell a trusted adult.'],
    hi: ['निजी चैट में जाएँ और बात छिपाएँ।', 'सुरक्षित तरीके से चैट छोड़ें और भरोसेमंद बड़े को बताएँ।'],
    gu: ['ખાનગી ચેટમાં જાઓ અને વાત ગુપ્ત રાખો.', 'સલામત રીતે ચેટ છોડો અને વિશ્વાસુ વડીલને કહો.'],
  },
};
