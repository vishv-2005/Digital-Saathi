/**
 * Authored Kids video scripts (8 lessons x 6 scenes x en/hi/gu).
 * Each scene feeds the transcript, the slide text, the narration caption and
 * the WebVTT cue. Scene text is written from a child's point of view
 * (second person, short sentences, always ends with a safe next step).
 */

const SCENE_KEYS = ['intro', 'situation', 'steps', 'mistake', 'takeaway', 'practice'];
const SCENE_TONES = ['info', 'neutral', 'safe', 'warn', 'safe', 'info'];

const SCENE_HEADINGS = {
  en: ['Welcome', 'Imagine This', 'What To Do', 'Avoid This Trap', 'Remember', 'Try It'],
  hi: ['स्वागत है', 'ऐसा सोचो', 'क्या करना है', 'इस जाल से बचो', 'याद रखो', 'अभ्यास करो'],
  gu: ['સ્વાગત છે', 'એવું વિચારો', 'શું કરવું', 'આ જાળ ટાળો', 'યાદ રાખો', 'પ્રેક્ટિસ કરો'],
};

const SCENE_VISUALS = {
  en: [
    'Cyber Buddy waves beside the lesson title.',
    'A cartoon of the everyday situation.',
    'Numbered step cards appear.',
    'A red warning card appears.',
    'A trophy shows the key rule.',
    'An arrow points to the practice activity.',
  ],
  hi: [
    'साइबर बडी पाठ के शीर्षक के पास हाथ हिलाता है।',
    'रोज़मर्रा की स्थिति का कार्टून चित्र।',
    'क्रमांकित चरण कार्ड दिखते हैं।',
    'लाल चेतावनी कार्ड दिखता है।',
    'ट्रॉफी मुख्य नियम दिखाती है।',
    'तीर अभ्यास गतिविधि की ओर इशारा करता है।',
  ],
  gu: [
    'સાયબર બડી પાઠના શીર્ષક પાસે હાથ હલાવે છે.',
    'રોજિંદી પરિસ્થિતિનું કાર્ટૂન ચિત્ર.',
    'ક્રમાંકિત પગલાં કાર્ડ દેખાય છે.',
    'લાલ ચેતવણી કાર્ડ દેખાય છે.',
    'ટ્રોફી મુખ્ય નિયમ બતાવે છે.',
    'તીર પ્રેક્ટિસ પ્રવૃત્તિ તરફ ઇશારો કરે છે.',
  ],
};

// lesson id -> language -> 6 scene texts (intro, situation, steps, mistake, takeaway, practice)
const TEXTS = {
  1: {
    en: [
      'Hi friend! I am Cyber Buddy. Today we find out what the internet is.',
      'Think of the internet like a giant highway. It connects phones, tablets and computers all over the world.',
      'People use it to learn, play, talk to family and find answers. You are already travelling on it when you open a website.',
      'The highway is busy! Do not click strange pop-ups or talk to strangers you meet there.',
      'The internet is a tool. Use it for learning and fun, with a grown-up nearby.',
      'Now open the kids video lesson and see if you can spot safe internet use.',
    ],
    hi: [
      'हैलो दोस्त! मैं साइबर बडी हूँ। आज हम जानेंगे कि इंटरनेट क्या है।',
      'इंटरनेट को एक बड़े राजमार्ग की तरह सोचो। यह दुनिया भर के फ़ोन, टैबलेट और कंप्यूटर को जोड़ता है।',
      'लोग इसका इस्तेमाल सीखने, खेलने, परिवार से बात करने और जवाब खोजने के लिए करते हैं। जब आप कोई वेबसाइट खोलते हैं तो आप भी इस पर सफ़र कर रहे होते हैं।',
      'यह राजमार्ग व्यस्त है! अजीब पॉप-अप पर क्लिक न करें और वहाँ मिले अनजान लोगों से बात न करें।',
      'इंटरनेट एक औज़ार है। इसे बड़ों के साथ सीखने और मज़े के लिए इस्तेमाल करें।',
      'अब बच्चों वाला वीडियो पाठ आज़माएं और देखें कि आप सुरक्षित इंटरनेट उपयोग पहचान पाते हैं या नहीं।',
    ],
    gu: [
      'હેલો મિત્ર! હું સાયબર બડી છું. આજે આપણે જાણીશું કે ઇન્ટરનેટ શું છે.',
      'ઇન્ટરનેટને એક મોટા માર્ગ જેવું વિચારો. તે દુનિયાભરના ફોન, ટેબ્લેટ અને કમ્પ્યુટરને જોડે છે.',
      'લોકો તેનો ઉપયોગ શીખવા, રમવા, પરિવાર સાથે વાત કરવા અને જવાબ શોધવા માટે કરે છે. જ્યારે તમે વેબસાઇટ ખોલો છો ત્યારે તમે પણ આ માર્ગ પર મુસાફરી કરો છો.',
      'આ માર્ગ વ્યસ્ત છે! અજીબ પોપ-અપ પર ક્લિક ન કરો અને ત્યાં મળેલા અજાણ્યા લોકો સાથે વાત ન કરો.',
      'ઇન્ટરનેટ એક સાધન છે. તેનો ઉપયોગ વડીલો સાથે શીખવા અને મજા માટે કરો.',
      'હવે બાળકોનો વિડિયો પાઠ અજમાવો અને જુઓ કે તમે સુરક્ષિત ઇન્ટરનેટ ઉપયોગ ઓળખી શકો છો કે નહીં.',
    ],
  },
  2: {
    en: [
      'Hi friend! Today we learn about your personal information.',
      'Some things belong only to you: your full name, address, school, phone number and passwords.',
      'Keep them private. Use a fun nickname online, and ask a parent before sharing anything about yourself.',
      'A friendly stranger online may ask where you live or which school you go to. That is a warning sign!',
      'Remember: private means safe. Never share your address, school or phone number with people you only know online.',
      'Try the practice activity and sort what is safe to share and what is private.',
    ],
    hi: [
      'हैलो दोस्त! आज हम तुम्हारी व्यक्तिगत जानकारी के बारे में सीखेंगे।',
      'कुछ चीज़ें सिर्फ़ तुम्हारी होती हैं: तुम्हारा पूरा नाम, पता, स्कूल, फ़ोन नंबर और पासवर्ड।',
      'इन्हें गुप्त रखो। ऑनलाइन मज़ेदार उपनाम का इस्तेमाल करो, और अपने बारे में कुछ भी बताने से पहले माता-पिता से पूछो।',
      'ऑनलाइन कोई मिलनसार अनजान व्यक्ति पूछ सकता है कि तुम कहाँ रहते हो या किस स्कूल जाते हो। यह खतरे का संकेत है!',
      'याद रखो: निजी का मतलब सुरक्षित। अपना पता, स्कूल या फ़ोन नंबर सिर्फ़ ऑनलाइन जाने-पहचाने लोगों को कभी न बताओ।',
      'अभ्यास गतिविधि आज़माओ और सोचो कि क्या बाँटना सुरक्षित है और क्या निजी है।',
    ],
    gu: [
      'હેલો મિત્ર! આજે આપણે તમારી અંગત માહિતી વિશે શીખીશું.',
      'કેટલીક વસ્તુઓ ફક્ત તમારી જ છે: તમારું પૂરું નામ, સરનામું, શાળા, ફોન નંબર અને પાસવર્ડ.',
      'તેમને ખાનગી રાખો. ઓનલાઇન મજાનું ઉપનામ વાપરો, અને તમારા વિશે કંઈપણ શેર કરતા પહેલા માતા-પિતાને પૂછો.',
      'ઓનલાઇન કોઈ મિત્રતાભર્યો અજાણ્યો વ્યક્તિ પૂછી શકે છે કે તમે ક્યાં રહો છો કે કઈ શાળામાં જાઓ છો. તે ચેતવણીનો સંકેત છે!',
      'યાદ રાખો: ખાનગી એટલે સુરક્ષિત. તમારું સરનામું, શાળા કે ફોન નંબર ફક્ત ઓનલાઇન મળેલા લોકોને ક્યારેય ન આપો.',
      'પ્રેક્ટિસ પ્રવૃત્તિ અજમાવો અને વિચારો કે શું શેર કરવું સુરક્ષિત છે અને શું ખાનગી છે.',
    ],
  },
  3: {
    en: [
      'Hi friend! I am Cyber Buddy. Today you will learn how to build a super-strong password.',
      'Imagine your favourite game asks you to make a password. What should you type?',
      'First, make it long. Second, mix words, numbers and a symbol. Third, keep it secret, like your toothbrush.',
      'Do not use 123456 or your birthday. Anyone can guess those in seconds.',
      'Remember: long, mixed and secret. That is a strong password!',
      'Now open the Password Builder and make a pretend password. Never type your real one!',
    ],
    hi: [
      'हैलो दोस्त! मैं साइबर बडी हूँ। आज तुम सुपर मज़बूत पासवर्ड बनाना सीखोगे।',
      'सोचो तुम्हारा पसंदीदा गेम पासवर्ड बनाने को कहे। तुम क्या लिखोगे?',
      'पहले इसे लंबा बनाओ। दूसरे शब्द, नंबर और एक चिह्न मिलाओ। तीसरे इसे गुप्त रखो, जैसे अपना टूथब्रश।',
      '123456 या अपना जन्मदिन मत लिखो। कोई भी उन्हें सेकंडों में अनुमान लगा सकता है।',
      'याद रखो: लंबा, मिला-जुला और गुप्त। यही मज़बूत पासवर्ड है!',
      'अब पासवर्ड बिल्डर खोलो और काल्पनिक पासवर्ड बनाओ। अपना असली पासवर्ड कभी न लिखो!',
    ],
    gu: [
      'હેલો મિત્ર! હું સાયબર બડી છું. આજે તમે સુપર મજબૂત પાસવર્ડ બનાવતા શીખશો.',
      'વિચારો તમારી પ્રિય રમત પાસવર્ડ બનાવવા કહે છે. તમે શું લખશો?',
      'પહેલા તેને લાંબો બનાવો. બીજું શબ્દો, નંબરો અને એક ચિહ્ન ભેગા કરો. ત્રીજું તેને ખાનગી રાખો, જેમ તમારું ટૂથબ્રશ.',
      '123456 કે તમારો જન્મદિવસ ન વાપરો. કોઈપણ તેમને સેકન્ડોમાં અનુમાન કરી શકે છે.',
      'યાદ રાખો: લાંબો, મિશ્રિત અને ખાનગી. એ જ મજબૂત પાસવર્ડ છે!',
      'હવે પાસવર્ડ બિલ્ડર ખોલો અને કાલ્પનિક પાસવર્ડ બનાવો. તમારો અસલી પાસવર્ડ ક્યારેય ન લખો!',
    ],
  },
  4: {
    en: [
      'Hi friend! Today we become message detectives.',
      'A fake message often rushes you: “Click now or your account will close!”',
      'Check three clues: Is it urgent? Does it ask for a password or money? Is the link strange? If yes, stop.',
      'Never click a prize link you did not expect, and never type your password after clicking a link.',
      'Remember: stop, check, and show a trusted adult. Real friends and real apps do not rush you.',
      'Play Spot the Fake Message and test your detective eyes.',
    ],
    hi: [
      'हैलो दोस्त! आज हम संदेश जासूस बनेंगे।',
      'नकली संदेश अक्सर जल्दी करने को कहता है: “अभी क्लिक करो वरना खाता बंद हो जाएगा!”',
      'तीन संकेत जाँचो: क्या यह जल्दबाज़ी कर रहा है? क्या यह पासवर्ड या पैसे माँग रहा है? क्या लिंक अजीब है? अगर हाँ, तो रुको।',
      'ऐसे इनाम लिंक पर कभी क्लिक न करो जिसकी तुम्हें उम्मीद नहीं थी, और लिंक खोलने के बाद कभी पासवर्ड न लिखो।',
      'याद रखो: रुको, जाँचो और किसी भरोसेमंद बड़े को दिखाओ। असली दोस्त और असली ऐप जल्दी नहीं कराते।',
      '“नकली संदेश पकड़ो” खेलो और अपनी जासूसी नज़र जाँचो।',
    ],
    gu: [
      'હેલો મિત્ર! આજે આપણે સંદેશ ડિટેક્ટિવ બનીશું.',
      'નકલી સંદેશ ઘણી વાર ઉતાવળ કરાવે છે: “હમણાં ક્લિક કરો નહીં તો એકાઉન્ટ બંધ થઈ જશે!”',
      'ત્રણ સંકેત તપાસો: શું તે ઉતાવળ કરાવે છે? શું તે પાસવર્ડ કે પૈસા માંગે છે? શું લિંક અજીબ છે? જો હા, તો થોભો.',
      'જે ઇનામની લિંકની તમે અપેક્ષા ન રાખી હોય તેના પર ક્યારેય ક્લિક ન કરો, અને લિંક ખોલ્યા પછી ક્યારેય પાસવર્ડ ન લખો.',
      'યાદ રાખો: થોભો, તપાસો અને વિશ્વાસુ વડીલને બતાવો. સાચા મિત્રો અને સાચી એપ્સ ઉતાવળ કરાવતા નથી.',
      '“નકલી સંદેશ પકડો” રમત રમો અને તમારી ડિટેક્ટિવ નજર કસો.',
    ],
  },
  5: {
    en: [
      'Hi friend! Today we talk about being kind online.',
      'Cyberbullying is when someone keeps sending mean messages, teasing or leaving someone out online. It hurts, and it is not okay.',
      'If it happens to you: do not reply, take a screenshot, block the person, and tell a parent or teacher.',
      'Do not join in, and do not forward mean messages. Laughing along makes the hurt bigger.',
      'Remember: it is not your fault, and you are not alone. A trusted adult can help.',
      'Try the Cyber Safety Challenge and choose the kindest, safest action.',
    ],
    hi: [
      'हैलो दोस्त! आज हम ऑनलाइन दयालु रहने के बारे में बात करेंगे।',
      'साइबरबुलिंग तब होती है जब कोई बार-बार बुरे संदेश भेजे, चिढ़ाए या किसी को ऑनलाइन अलग रखे। इससे दुख होता है, और यह सही नहीं है।',
      'अगर तुम्हारे साथ ऐसा हो: जवाब मत दो, स्क्रीनशॉट लो, उस व्यक्ति को ब्लॉक करो और माता-पिता या शिक्षक को बताओ।',
      'इसमें शामिल मत हो, और बुरे संदेश आगे मत भेजो। साथ हँसने से दुख बढ़ता है।',
      'याद रखो: यह तुम्हारी गलती नहीं है, और तुम अकेले नहीं हो। कोई भरोसेमंद बड़ा मदद कर सकता है।',
      'साइबर सुरक्षा चैलेंज खेलो और सबसे दयालु और सुरक्षित कदम चुनो।',
    ],
    gu: [
      'હેલો મિત્ર! આજે આપણે ઓનલાઇન દયાળુ રહેવા વિશે વાત કરીશું.',
      'સાયબરબુલિંગ ત્યારે થાય છે જ્યારે કોઈ વારંવાર ખરાબ સંદેશા મોકલે, ચીડવે અથવા કોઈને ઓનલાઇન અલગ રાખે. તેમાં દુઃખ થાય છે, અને તે યોગ્ય નથી.',
      'જો તમારી સાથે એવું થાય: જવાબ ન આપો, સ્ક્રીનશોટ લો, તે વ્યક્તિને બ્લોક કરો અને માતા-પિતા કે શિક્ષકને જણાવો.',
      'તેમાં જોડાશો નહીં, અને ખરાબ સંદેશા આગળ મોકલશો નહીં. સાથે હસવાથી દુઃખ વધે છે.',
      'યાદ રાખો: આ તમારી ભૂલ નથી, અને તમે એકલા નથી. વિશ્વાસુ વડીલ મદદ કરી શકે છે.',
      'સાયબર સુરક્ષા ચેલેન્જ રમો અને સૌથી દયાળુ અને સુરક્ષિત પગલું પસંદ કરો.',
    ],
  },
  6: {
    en: [
      'Hi friend! Let’s play games safely.',
      'Games are fun, but some players are strangers. Use a nickname, not your real name or school.',
      'Never share your password or coin links. A real game admin will never ask for your password.',
      'If someone asks to meet, offers free coins, or makes you uncomfortable, stop and tell an adult.',
      'Remember: play smart. Block, report, and keep your private info out of chat.',
      'Try the gaming practice and spot the unsafe player.',
    ],
    hi: [
      'हैलो दोस्त! चलो सुरक्षित तरीके से खेलें।',
      'गेम मज़ेदार होते हैं, लेकिन कुछ खिलाड़ी अनजान होते हैं। अपना असली नाम या स्कूल नहीं, उपनाम इस्तेमाल करो।',
      'अपना पासवर्ड या कॉइन लिंक कभी साझा न करो। असली गेम एडमिन कभी पासवर्ड नहीं मांगता।',
      'अगर कोई मिलने को कहे, मुफ़्त कॉइन दे या तुम्हें असहज करे, तो रुको और किसी बड़े को बताओ।',
      'याद रखो: समझदारी से खेलो। ब्लॉक करो, रिपोर्ट करो और अपनी निजी जानकारी चैट से बाहर रखो।',
      'गेमिंग अभ्यास आज़माओ और असुरक्षित खिलाड़ी पहचानो।',
    ],
    gu: [
      'હેલો મિત્ર! ચાલો સુરક્ષિત રીતે રમીએ.',
      'રમતો મજાની હોય છે, પણ કેટલાક ખેલાડી અજાણ્યા હોય છે. તમારું અસલી નામ કે શાળા નહીં, ઉપનામ વાપરો.',
      'તમારો પાસવર્ડ કે કોઇન લિંક ક્યારેય શેર ન કરો. સાચો ગેમ એડમિન ક્યારેય પાસવર્ડ માંગતો નથી.',
      'જો કોઈ મળવા કહે, મફત કોઇન આપે કે તમને અસ્વસ્થ કરે, તો થોભો અને વડીલને જણાવો.',
      'યાદ રાખો: સમજદારીથી રમો. બ્લોક કરો, રિપોર્ટ કરો અને તમારી ખાનગી માહિતી ચેટની બહાર રાખો.',
      'ગેમિંગ પ્રેક્ટિસ અજમાવો અને અસુરક્ષિત ખેલાડી ઓળખો.',
    ],
  },
  7: {
    en: [
      'Hi friend! Let’s be smart on social media.',
      'Keep your account private, and think before you post. A photo can stay online forever.',
      'Ask a friend before posting their photo, and never post your address, school or phone number.',
      'A cartoon profile picture can still be a stranger. Do not trust a friendly picture alone.',
      'Remember: pause before posting. If you would not show it to a parent, do not post it.',
      'Practise with the social media simulator and decide what is safe to share.',
    ],
    hi: [
      'हैलो दोस्त! चलो सोशल मीडिया पर समझदार बनें।',
      'अपना अकाउंट प्राइवेट रखो, और पोस्ट करने से पहले सोचो। कोई फ़ोटो ऑनलाइन हमेशा के लिए रह सकती है।',
      'दोस्त की फ़ोटो पोस्ट करने से पहले उससे पूछो, और अपना पता, स्कूल या फ़ोन नंबर कभी पोस्ट न करो।',
      'कार्टून वाली प्रोफ़ाइल फ़ोटो भी अनजान व्यक्ति की हो सकती है। सिर्फ़ मिलनसार तस्वीर पर भरोसा न करो।',
      'याद रखो: पोस्ट करने से पहले रुको। जो तुम माता-पिता को नहीं दिखाओगे, उसे पोस्ट मत करो।',
      'सोशल मीडिया सिम्युलेटर से अभ्यास करो और तय करो कि क्या साझा करना सुरक्षित है।',
    ],
    gu: [
      'હેલો મિત્ર! ચાલો સોશિયલ મીડિયા પર સમજદાર બનીએ.',
      'તમારું એકાઉન્ટ ખાનગી રાખો, અને પોસ્ટ કરતા પહેલા વિચારો. ફોટો ઓનલાઇન કાયમ રહી શકે છે.',
      'મિત્રનો ફોટો પોસ્ટ કરતા પહેલા તેને પૂછો, અને તમારું સરનામું, શાળા કે ફોન નંબર ક્યારેય પોસ્ટ ન કરો.',
      'કાર્ટૂન પ્રોફાઇલ ફોટો પણ અજાણ્યા વ્યક્તિનો હોઈ શકે. ફક્ત મિત્રતાભર્યા ચિત્ર પર ભરોસો ન કરો.',
      'યાદ રાખો: પોસ્ટ કરતા પહેલા થોભો. જે તમે માતા-પિતાને ન બતાવો તે પોસ્ટ ન કરો.',
      'સોશિયલ મીડિયા સિમ્યુલેટર સાથે પ્રેક્ટિસ કરો અને નક્કી કરો કે શું શેર કરવું સુરક્ષિત છે.',
    ],
  },
  8: {
    en: [
      'Hi friend! Everyone makes mistakes online. What matters is what you do next.',
      'If something feels wrong: stop, do not reply, and take a screenshot if you can.',
      'Tell a trusted adult right away: a parent, teacher or elder. You will not get in trouble for asking for help.',
      'For money fraud, call 1930. For danger, call 112. You can also visit cybercrime.gov.in with an adult.',
      'Remember: you are not alone, and asking for help is brave, not silly.',
      'Check the Kids Help section to see the five safety steps.',
    ],
    hi: [
      'हैलो दोस्त! ऑनलाइन सबसे गलती करते हैं। ज़रूरी यह है कि आगे तुम क्या करते हो।',
      'अगर कुछ गलत लगे: रुको, जवाब मत दो, और हो सके तो स्क्रीनशॉट लो।',
      'तुरंत किसी भरोसेमंद बड़े को बताओ: माता-पिता, शिक्षक या बड़े। मदद माँगने पर तुम्हें डाँट नहीं पड़ेगी।',
      'पैसे की धोखाधड़ी के लिए 1930 पर कॉल करो। खतरे में 112। किसी बड़े के साथ cybercrime.gov.in भी देख सकते हो।',
      'याद रखो: तुम अकेले नहीं हो, और मदद माँगना बहादुरी है, बेवकूफ़ी नहीं।',
      'बच्चों की मदद वाला हिस्सा देखो और पाँच सुरक्षा कदम जानो।',
    ],
    gu: [
      'હેલો મિત્ર! ઓનલાઇન દરેક ભૂલ કરે છે. મહત્ત્વનું એ છે કે તમે આગળ શું કરો.',
      'જો કંઈ ખોટું લાગે: થોભો, જવાબ ન આપો, અને શક્ય હોય તો સ્ક્રીનશોટ લો.',
      'તરત જ વિશ્વાસુ વડીલને જણાવો: માતા-પિતા, શિક્ષક કે વડીલ. મદદ માંગવા બદલ તમને વઢવામાં નહીં આવે.',
      'પૈસાની છેતરપિંડી માટે 1930 પર કૉલ કરો. ખતરા માટે 112. વડીલ સાથે cybercrime.gov.in પણ જોઈ શકો.',
      'યાદ રાખો: તમે એકલા નથી, અને મદદ માંગવી બહાદુરી છે, મૂર્ખાઈ નથી.',
      'બાળકોની મદદ વિભાગ જુઓ અને પાંચ સુરક્ષા પગલાં જાણો.',
    ],
  },
};

function estimateSeconds(text) {
  const words = text.trim().split(/\s+/).length;
  return Math.min(16, Math.max(5, Math.round(words / 2.2) + 2));
}

export const KIDS_VIDEO_SCRIPTS = Object.fromEntries(
  Object.entries(TEXTS).map(([lessonId, byLang]) => [
    Number(lessonId),
    Object.fromEntries(
      ['en', 'hi', 'gu'].map((lang) => [
        lang,
        byLang[lang].map((text, i) => ({
          sceneId: `s${i + 1}-${SCENE_KEYS[i]}`,
          heading: SCENE_HEADINGS[lang][i],
          visual: SCENE_VISUALS[lang][i],
          text,
          tone: SCENE_TONES[i],
          seconds: estimateSeconds(text),
        })),
      ])
    ),
  ])
);
