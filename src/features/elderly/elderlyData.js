/**
 * Elderly Portal curriculum, safe practice simulator scenarios, quiz questions,
 * and emergency cyber-fraud action steps in English (en), Hindi (hi), and Gujarati (gu).
 *
 * All scenarios are 100% fictional Practice Mode examples.
 * All choices use stable string IDs (`correctChoiceId`) rather than positional indices.
 */

export const ELDERLY_LESSONS = [
  {
    id: 'elderly-smartphone-01',
    number: 1,
    icon: 'Smartphone',
    category: 'smartphone-basics',
    estimatedMinutes: 5,
    sources: [
      {
        title: 'Digital Shaathi Accessibility Guidelines (WCAG 2.2 AA)',
        url: 'https://www.w3.org/TR/WCAG22/',
        verifiedOn: '2026-12-09',
      },
    ],
    reviewDate: '2026-12-09',
    en: {
      title: 'Smartphone Comfort: Bigger Text & Clear Sound',
      description: 'Adjust screen brightness, font size, and ringtone volume so your phone feels comfortable.',
      objectives: [
        'Increase text size in phone Settings so messages are easy to read.',
        'Adjust ringtone and media volume comfortably.',
        'Control brightness and reduce unwanted notifications.',
      ],
      steps: [
        'Open the Settings app (the gear icon) on your home screen.',
        'Tap Display or Accessibility, then choose Font Size and slide it larger.',
        'Open Sound & Vibration to raise ringtone volume so you do not miss family calls.',
        'If too many apps disturb you, turn off notifications for shopping or news apps.',
      ],
      visualExample: {
        description: 'Practice example: Settings → Display → Font Size moved from Small to Large.',
        alt: 'Diagram showing Settings menu leading to larger readable text.',
      },
      realWorldRelevance:
        'When text is large and clear, you are less likely to tap the wrong button or miss an important warning message.',
      dos: [
        'Use the Larger Text button at the top of Digital Shaathi anytime.',
        'Keep your phone screen brightness comfortable for your eyes.',
        'Ask a trusted family member to help save emergency contacts on speed dial.',
      ],
      donts: [
        'Do not install unknown “screen booster” or “cleaner” apps from pop-up ads.',
        'Do not rush when tapping small links or pop-up boxes.',
      ],
      safetyWarning:
        'Only change settings inside your phone’s built-in Settings app. Ignore web pop-ups claiming your phone is slow or infected.',
      readAloud:
        'Guide 1: Smartphone Comfort. Open your built-in Settings app to make text larger, raise ringtone volume, and turn off noisy notifications. Never install cleaner apps from pop-up ads.',
      quickCheck: {
        question: 'Where is the safest place to make your phone text bigger?',
        options: [
          { id: 'builtin-settings', label: 'Your phone’s built-in Settings app' },
          { id: 'popup-ad', label: 'A pop-up ad saying “Make text bigger now”' },
          { id: 'unknown-link', label: 'A link sent by an unknown number' },
        ],
        correctChoiceId: 'builtin-settings',
        explanation:
          'Your phone already has built-in Display and Accessibility settings. You never need a third-party app or link to resize text.',
      },
    },
    hi: {
      title: 'स्मार्टफोन की सुविधा: बड़े अक्षर और साफ आवाज़',
      description: 'स्क्रीन की रोशनी, अक्षरों का आकार और रिंगटोन की आवाज़ अपनी सुविधा के अनुसार सेट करें।',
      objectives: [
        'फोन की Settings में जाकर अक्षरों का आकार बड़ा करना सीखें।',
        'रिंगटोन और कॉल की आवाज़ आराम से सुनने लायक सेट करें।',
        'अनावश्यक नोटिफिकेशन कम करना सीखें।',
      ],
      steps: [
        'अपनी होम स्क्रीन पर Settings ऐप (गियर वाला आइकन) खोलें।',
        'Display या Accessibility चुनें, फिर Font Size पर जाकर स्लाइडर को बड़े की तरफ करें।',
        'Sound & Vibration में जाकर रिंगटोन की आवाज़ बढ़ाएँ ताकि परिवार की कॉल न छूटे।',
        'जो ऐप बार-बार बेकार संदेश भेजते हैं, उनके नोटिफिकेशन बंद कर दें।',
      ],
      visualExample: {
        description: 'अभ्यास उदाहरण: Settings → Display → Font Size को छोटे से बड़े पर सेट किया गया।',
        alt: 'Settings मेनू से बड़े अक्षर सेट करने का उदाहरण।',
      },
      realWorldRelevance:
        'जब अक्षर बड़े और साफ दिखते हैं, तो गलत बटन दबने और चेतावनी संदेश छूटने की संभावना कम हो जाती है।',
      dos: [
        'डिजिटल साथी के ऊपर दिए गए "बड़ा टेक्स्ट" बटन का उपयोग करें।',
        'अपनी आँखों के आराम के अनुसार स्क्रीन की चमक रखें।',
        'भरोसेमंद परिवारजन से ज़रूरी नंबर स्पीड डायल पर सेव करवाएँ।',
      ],
      donts: [
        'पॉप-अप विज्ञापन से कोई "फोन क्लीनर" या "बूस्टर" ऐप इंस्टॉल न करें।',
        'छोटे लिंक या अचानक खुले बॉक्स पर जल्दबाज़ी में टैप न करें।',
      ],
      safetyWarning:
        'अक्षर बदलने के लिए हमेशा फोन की अपनी Settings का उपयोग करें। "आपका फोन धीमा है" जैसे पॉप-अप पर ध्यान न दें।',
      readAloud:
        'गाइड 1: स्मार्टफोन की सुविधा। अक्षर बड़े करने और आवाज़ बढ़ाने के लिए हमेशा फोन की अपनी Settings खोलें। किसी भी पॉप-अप विज्ञापन से क्लीनर ऐप डाउनलोड न करें।',
      quickCheck: {
        question: 'फोन के अक्षर बड़े करने की सबसे सुरक्षित जगह कौन-सी है?',
        options: [
          { id: 'builtin-settings', label: 'फोन की अपनी Settings ऐप' },
          { id: 'popup-ad', label: 'पॉप-अप विज्ञापन वाला लिंक' },
          { id: 'unknown-link', label: 'अनजान नंबर से आया लिंक' },
        ],
        correctChoiceId: 'builtin-settings',
        explanation:
          'हर स्मार्टफोन में पहले से Display और Accessibility सेटिंग्स होती हैं। इसके लिए किसी बाहरी ऐप की ज़रूरत नहीं होती।',
      },
    },
    gu: {
      title: 'સ્માર્ટફોનની સુવિધા: મોટા અક્ષરો અને સ્પષ્ટ અવાજ',
      description: 'તમારા ફોનની બ્રાઇટનેસ, અક્ષરોનું કદ અને રિંગટોનનો અવાજ આરામદાયક બનાવો.',
      objectives: [
        'ફોનના Settings માં જઈને અક્ષરો મોટા કરતા શીખો.',
        'કૉલ અને રિંગટોનનો અવાજ સ્પષ્ટ સંભળાય તેવો સેટ કરો.',
        'બિનજરૂરી નોટિફિકેશન બંધ કરતા શીખો.',
      ],
      steps: [
        'તમારી હોમ સ્ક્રીન પર Settings એપ (ગિયર આઇકન) ખોલો.',
        'Display અથવા Accessibility પસંદ કરો અને Font Size મોટું કરો.',
        'Sound & Vibration માં જઈ રિંગટોનનો અવાજ વધારો જેથી પરિવારના કૉલ ચૂકી ન જવાય.',
        'જે એપ્સ વારંવાર ખલેલ પહોંચાડે છે તેમના નોટિફિકેશન બંધ કરો.',
      ],
      visualExample: {
        description: 'પ્રેક્ટિસ ઉદાહરણ: Settings → Display → Font Size નાનાથી મોટું કર્યું.',
        alt: 'Settings મેનુમાંથી મોટા અક્ષરો સેટ કરવાનું ઉદાહરણ.',
      },
      realWorldRelevance:
        'જ્યારે અક્ષરો મોટા અને સ્પષ્ટ હોય, ત્યારે ખોટું બટન દબાવાની શક્યતા ઘટે છે અને ચેતવણી સ્પષ્ટ વંચાય છે.',
      dos: [
        'ડિજિટલ સાથીની ઉપર આપેલા "મોટા અક્ષરો" બટનનો ઉપયોગ કરો.',
        'આંખોને અનુકૂળ આવે તેવી સ્ક્રીન બ્રાઇટનેસ રાખો.',
        'પરિવારના સભ્યની મદદથી મહત્વના નંબરો સ્પીડ ડાયલ પર સેવ કરો.',
      ],
      donts: [
        'પોપ-અપ જાહેરાતમાંથી "ફોન ક્લીનર" કે "બૂસ્ટર" એપ ઇન્સ્ટોલ ન કરો.',
        'અચાનક આવતા બોક્સ કે નાની લિંક પર ઉતાવળમાં ટેપ ન કરો.',
      ],
      safetyWarning:
        'માત્ર ફોનની પોતાની Settings એપનો જ ઉપયોગ કરો. "ફોન ધીમો છે" તેવી જાહેરાતોને અવગણો.',
      readAloud:
        'માર્ગદર્શિકા 1: સ્માર્ટફોનની સુવિધા. અક્ષરો મોટા કરવા અને અવાજ વધારવા માટે હંમેશા ફોનની પોતાની Settings એપ વાપરો.',
      quickCheck: {
        question: 'ફોનના અક્ષરો મોટા કરવાની સૌથી સુરક્ષિત રીત કઈ છે?',
        options: [
          { id: 'builtin-settings', label: 'ફોનની પોતાની Settings એપ' },
          { id: 'popup-ad', label: 'પોપ-અપ જાહેરાતની લિંક' },
          { id: 'unknown-link', label: 'અજાણ્યા નંબરની લિંક' },
        ],
        correctChoiceId: 'builtin-settings',
        explanation:
          'તમારા ફોનમાં પહેલેથી Display અને Accessibility વિકલ્પો છે. કોઈ વધારાની એપ કે લિંકની જરૂર નથી.',
      },
    },
  },

  {
    id: 'elderly-calls-whatsapp-02',
    number: 2,
    icon: 'MessageCircle',
    category: 'communication',
    estimatedMinutes: 6,
    sources: [
      {
        title: 'Digital Shaathi Safe Communication Guidance',
        url: 'https://www.cert-in.org.in/',
        verifiedOn: '2026-12-09',
      },
    ],
    reviewDate: '2026-12-09',
    en: {
      title: 'WhatsApp Messages, Voice Notes & Video Calls',
      description: 'Stay connected with family using voice notes and video calls, while staying safe from strangers.',
      objectives: [
        'Send a simple voice note instead of typing long messages.',
        'Use video call controls: camera, mute microphone, and red end-call button.',
        'Know how to ignore, block, and report unknown suspicious messages.',
      ],
      steps: [
        'Open a saved family member’s chat—never reply to unknown numbers asking for money.',
        'Press and hold the Microphone icon to speak a voice note, then release to send.',
        'Tap the Video Camera icon at the top to start a video call; tap the red Phone button to hang up.',
        'If an unknown number sends a strange link or video call, tap Block and Report.',
      ],
      visualExample: {
        description: 'Practice Mode: A chat with “Daughter Priya (Saved Contact)” vs. an unsaved number “+91-00000-11111”.',
        alt: 'Comparison showing saved family contact versus an unknown unsaved number.',
      },
      realWorldRelevance:
        'Voice notes save effort when typing feels tiring, and knowing how to block strangers protects your peace of mind.',
      dos: [
        'Save close family members with clear names and photos.',
        'Check who is calling before answering an unknown video call.',
        'Enable Two-Step Verification in WhatsApp Settings → Account.',
      ],
      donts: [
        'Never share a 6-digit WhatsApp registration code with anyone.',
        'Never forward unverified medical cures or scary news without checking.',
      ],
      safetyWarning:
        'Scammers sometimes use a relative’s photo on a new number and ask for urgent money. Always call the relative’s old saved number to verify.',
      readAloud:
        'Guide 2: WhatsApp and Video Calls. Hold the microphone icon to send a voice note, tap the red button to end calls, and never share a WhatsApp verification code with anyone.',
      quickCheck: {
        question: 'An unsaved number using your nephew’s photo asks for urgent money on WhatsApp. What should you do?',
        options: [
          { id: 'call-saved', label: 'Call your nephew on his original saved phone number to verify' },
          { id: 'send-fast', label: 'Send the money right away without calling' },
          { id: 'share-code', label: 'Send them your 6-digit SMS code' },
        ],
        correctChoiceId: 'call-saved',
        explanation:
          'Impersonators copy profile photos to trick families. Calling the saved number directly stops impersonation scams.',
      },
    },
    hi: {
      title: 'व्हाट्सएप संदेश, वॉइस नोट और वीडियो कॉल',
      description: 'परिवार से वॉइस नोट और वीडियो कॉल से जुड़ें और अनजान लोगों से सुरक्षित रहें।',
      objectives: [
        'लंबा टाइप किए बिना आसान वॉइस नोट भेजना सीखें।',
        'वीडियो कॉल के बटन (कैमरा, माइक म्यूट, लाल कॉल बंद बटन) समझें।',
        'अनजान संदिग्ध नंबर को ब्लॉक और रिपोर्ट करना सीखें।',
      ],
      steps: [
        'केवल सेव किए गए परिवार के सदस्य की चैट खोलें।',
        'बोलकर संदेश भेजने के लिए माइक आइकन को दबाकर रखें, बोलें और छोड़ दें।',
        'वीडियो कॉल करने के लिए ऊपर वीडियो कैमरा आइकन दबाएँ; कॉल काटने के लिए लाल बटन दबाएँ।',
        'अगर अनजान नंबर से अजीब लिंक या कॉल आए, तो Block और Report दबाएँ।',
      ],
      visualExample: {
        description: 'अभ्यास मोड: सेव किया गया संपर्क "बेटी प्रिया" बनाम अनजान नंबर "+91-00000-11111"।',
        alt: 'सेव किए संपर्क और अनजान नंबर की तुलना।',
      },
      realWorldRelevance:
        'वॉइस नोट टाइपिंग की परेशानी कम करते हैं और ब्लॉक करना सीखने से आप फर्जी कॉल व मैसेज से बचते हैं।',
      dos: [
        'परिवार के सदस्यों के नंबर साफ नाम और फोटो के साथ सेव करें।',
        'अनजान वीडियो कॉल उठाने से पहले सोचें।',
        'व्हाट्सएप Settings → Account में Two-Step Verification चालू करें।',
      ],
      donts: [
        'कभी भी 6 अंकों का व्हाट्सएप वेरिफिकेशन कोड किसी को न बताएँ।',
        'बिना जांच किए डरावनी या नकली स्वास्थ्य खबरें आगे न भेजें।',
      ],
      safetyWarning:
        'धोखेबाज़ नए नंबर पर आपके किसी रिश्तेदार की फोटो लगाकर तुरंत पैसे मांग सकते हैं। हमेशा उनके पुराने सेव नंबर पर कॉल करके पुष्टि करें।',
      readAloud:
        'गाइड 2: व्हाट्सएप और वीडियो कॉल। वॉइस नोट के लिए माइक दबाकर रखें, कॉल काटने के लिए लाल बटन दबाएँ और 6 अंकों का कोड किसी को न दें।',
      quickCheck: {
        question: 'एक अनजान नंबर पर आपके भतीजे की फोटो लगी है और वह तुरंत पैसे मांग रहा है। आप क्या करेंगे?',
        options: [
          { id: 'call-saved', label: 'भतीजे के पुराने सेव नंबर पर कॉल करके सच पूछेंगे' },
          { id: 'send-fast', label: 'बिना पूछे तुरंत पैसे भेज देंगे' },
          { id: 'share-code', label: 'अपना 6 अंकों का SMS कोड भेज देंगे' },
        ],
        correctChoiceId: 'call-saved',
        explanation:
          'ठग प्रोफाइल फोटो की नकल कर लेते हैं। पुराने सेव नंबर पर कॉल करने से सच तुरंत पता चल जाता है।',
      },
    },
    gu: {
      title: 'વોટ્સએપ સંદેશ, વોઇસ નોટ અને વિડિઓ કૉલ',
      description: 'પરિવાર સાથે વોઇસ નોટ અને વિડિઓ કૉલથી જોડાયેલા રહો અને અજાણ્યા લોકોથી સુરક્ષિત રહો.',
      objectives: [
        'લાંબુ ટાઇપ કર્યા વગર સરળ વોઇસ નોટ મોકલતા શીખો.',
        'વિડિઓ કૉલના બટનો (કેમેરા, માઇક મ્યૂટ, લાલ કૉલ બંધ બટન) સમજો.',
        'અજાણ્યા શંકાસ્પદ નંબરને Block અને Report કરતા શીખો.',
      ],
      steps: [
        'ફક્ત સેવ કરેલા પરિવારના સભ્યની ચેટ ખોલો.',
        'બોલીને સંદેશ મોકલવા માઇક આઇકન દબાવી રાખો, બોલો અને છોડી દો.',
        'વિડિઓ કૉલ માટે ઉપર વિડિઓ કેમેરા આઇકન દબાવો; કૉલ કાપવા લાલ બટન દબાવો.',
        'જો અજાણ્યા નંબરથી શંકાસ્પદ લિંક કે કૉલ આવે તો Block અને Report કરો.',
      ],
      visualExample: {
        description: 'પ્રેક્ટિસ મોડ: સેવ કરેલ સંપર્ક "દીકરી પ્રિયા" વિરુદ્ધ અજાણ્યો નંબર "+91-00000-11111".',
        alt: 'સેવ કરેલા સંપર્ક અને અજાણ્યા નંબર વચ્ચેનો તફાવત.',
      },
      realWorldRelevance:
        'વોઇસ નોટથી ટાઇપિંગ સરળ બને છે અને અજાણ્યા નંબર બ્લોક કરવાથી માનસિક શાંતિ રહે છે.',
      dos: [
        'પરિવારના સભ્યોના નંબર સ્પષ્ટ નામ સાથે સેવ કરો.',
        'અજાણ્યો વિડિઓ કૉલ ઉપાડતા પહેલાં ચકાસો.',
        'વોટ્સએપ Settings → Account માં Two-Step Verification ચાલુ કરો.',
      ],
      donts: [
        'ક્યારેય 6 અંકનો વોટ્સએપ કોડ કોઈને ન આપો.',
        'ચકાસ્યા વગર ખોટા સમાચાર કે દવાની સલાહ ફોરવર્ડ ન કરો.',
      ],
      safetyWarning:
        'ઠગ લોકો નવા નંબર પર તમારા સગાનો ફોટો મૂકીને તાત્કાલિક પૈસા માંગી શકે છે. હંમેશા તેમના જૂના સેવ કરેલા નંબર પર કૉલ કરીને ખાતરી કરો.',
      readAloud:
        'માર્ગદર્શિકા 2: વોટ્સએપ અને વિડિઓ કૉલ. વોઇસ નોટ માટે માઇક દબાવી રાખો, કૉલ કાપવા લાલ બટન દબાવો અને 6 અંકનો કોડ કોઈને ન આપો.',
      quickCheck: {
        question: 'અજાણ્યા નંબર પર તમારા ભત્રીજાનો ફોટો છે અને તે તાત્કાલિક પૈસા માંગે છે. તમે શું કરશો?',
        options: [
          { id: 'call-saved', label: 'ભત્રીજાના જૂના સેવ કરેલા નંબર પર કૉલ કરીને પૂછીશ' },
          { id: 'send-fast', label: 'પૂછ્યા વગર તરત જ પૈસા મોકલી દઈશ' },
          { id: 'share-code', label: 'મારો 6 અંકનો SMS કોડ મોકલી દઈશ' },
        ],
        correctChoiceId: 'call-saved',
        explanation:
          'છેતરપિંડી કરનારાઓ ફોટો કોપી કરી લે છે. જૂના સેવ કરેલા નંબર પર કૉલ કરવાથી સાચી હકીકત તરત ખબર પડે છે.',
      },
    },
  },

  {
    id: 'elderly-search-misinfo-03',
    number: 3,
    icon: 'Search',
    category: 'information-safety',
    estimatedMinutes: 5,
    sources: [
      {
        title: 'Digital Shaathi Media Literacy Guidance',
        url: 'https://www.cert-in.org.in/',
        verifiedOn: '2026-12-09',
      },
    ],
    reviewDate: '2026-12-09',
    en: {
      title: 'Safe Internet Search & Checking Forwarded News',
      description: 'Search safely for health or government information and avoid fake ads and rumours.',
      objectives: [
        'Distinguish paid “Sponsored” ads from official websites in search results.',
        'Look for official domains like .gov.in or trusted news/hospital websites.',
        'Pause before believing or forwarding scary or “miracle cure” messages.',
      ],
      steps: [
        'Never search for bank or customer care numbers on random websites—use the number printed on your bank passbook or card.',
        'In search results, check the website address carefully before tapping.',
        'Look for words like “Sponsored” or “Ad” at the top—scammers sometimes buy ads with fake helpline numbers.',
        'For health or pension news, check with your doctor, bank, or official .gov.in portal.',
      ],
      visualExample: {
        description: 'Practice Mode: Official bank website (examplebank.example) vs. a “Sponsored” fake customer care ad.',
        alt: 'Search result showing Sponsored label warning.',
      },
      realWorldRelevance:
        'Many frauds start when people search online for a “bank helpline” or “gas agency number” and call a fake ad number.',
      dos: [
        'Use customer care numbers from your passbook, official bill, or official app.',
        'Check the web address for .gov.in when looking for government schemes.',
        'Verify sensational forwards before sharing with family groups.',
      ],
      donts: [
        'Do not call the first phone number shown in a web search ad without checking the site.',
        'Do not follow medical advice from unverified forwarded videos.',
      ],
      safetyWarning:
        'Fake customer-care numbers placed in online ads are a top scam tactic. Never trust an unverified phone number from a search snippet.',
      readAloud:
        'Guide 3: Safe Internet Search. Avoid calling customer care numbers from Sponsored search ads. Always get bank and service numbers from your passbook or official app.',
      quickCheck: {
        question: 'You need your bank’s customer care number. Where should you get it?',
        options: [
          { id: 'passbook-card', label: 'Printed on the back of your debit card or passbook' },
          { id: 'top-ad', label: 'The first phone number in a random search ad' },
          { id: 'forwarded-msg', label: 'A forwarded WhatsApp message' },
        ],
        correctChoiceId: 'passbook-card',
        explanation:
          'Numbers printed on your physical bank card, passbook, or inside your official bank app are verified and safe.',
      },
    },
    hi: {
      title: 'सुरक्षित इंटरनेट खोज और फॉरवर्ड खबरों की जांच',
      description: 'स्वास्थ्य या सरकारी जानकारी सुरक्षित तरीके से खोजें और नकली विज्ञापनों से बचें।',
      objectives: [
        'खोज परिणामों में "Sponsored" (विज्ञापन) और असली वेबसाइट का अंतर पहचानें।',
        '.gov.in जैसी आधिकारिक वेबसाइट पहचानना सीखें।',
        'डरावनी या "चमत्कारी इलाज" वाली खबरों को आगे भेजने से पहले जांचें।',
      ],
      steps: [
        'बैंक या कस्टमर केयर का नंबर इंटरनेट पर खोजने के बजाय अपनी पासबुक या कार्ड पर देखें।',
        'किसी भी लिंक पर टैप करने से पहले वेबसाइट का पता ध्यान से पढ़ें।',
        '"Sponsored" या "Ad" लिखे परिणामों से सावधान रहें—ठग इनमें नकली हेल्पलाइन नंबर डाल देते हैं।',
        'पेंशन या स्वास्थ्य की खबर पर भरोसा करने से पहले डॉक्टर या बैंक से पूछें।',
      ],
      visualExample: {
        description: 'अभ्यास मोड: असली बैंक वेबसाइट बनाम "Sponsored" लिखा नकली कस्टमर केयर विज्ञापन।',
        alt: 'Sponsored विज्ञापन से सावधान रहने का उदाहरण।',
      },
      realWorldRelevance:
        'कई ठगी तब शुरू होती हैं जब लोग इंटरनेट पर कस्टमर केयर नंबर खोजकर नकली विज्ञापन वाले नंबर पर कॉल कर बैठते हैं।',
      dos: [
        'पासबुक, आधिकारिक बिल या आधिकारिक ऐप से ही हेल्पलाइन नंबर लें।',
        'सरकारी योजनाओं के लिए .gov.in वेबसाइट जांचें।',
        'किसी भी सनसनीखेज संदेश को आगे भेजने से पहले सच्चाई जांचें।',
      ],
      donts: [
        'इंटरनेट खोज के पहले विज्ञापन नंबर पर बिना जांचे कॉल न करें।',
        'अनजान वीडियो में बताए गए इलाज पर बिना डॉक्टर से पूछे भरोसा न करें।',
      ],
      safetyWarning:
        'ऑनलाइन विज्ञापनों में नकली कस्टमर केयर नंबर डालना आम ठगी है। पासबुक या आधिकारिक ऐप के नंबर का ही उपयोग करें।',
      readAloud:
        'गाइड 3: सुरक्षित इंटरनेट खोज। ऑनलाइन विज्ञापन से कस्टमर केयर नंबर न लें। बैंक या सेवा का नंबर हमेशा पासबुक या आधिकारिक ऐप से ही देखें।',
      quickCheck: {
        question: 'आपको अपने बैंक का कस्टमर केयर नंबर चाहिए। आप इसे कहाँ से लेंगे?',
        options: [
          { id: 'passbook-card', label: 'अपने एटीएम कार्ड के पीछे या पासबुक से' },
          { id: 'top-ad', label: 'इंटरनेट खोज के सबसे ऊपर दिखने वाले विज्ञापन से' },
          { id: 'forwarded-msg', label: 'किसी फॉरवर्ड किए गए व्हाट्सएप संदेश से' },
        ],
        correctChoiceId: 'passbook-card',
        explanation:
          'पासबुक, बैंक कार्ड और आधिकारिक ऐप में छपा नंबर सुरक्षित और सत्यापित होता है।',
      },
    },
    gu: {
      title: 'સુરક્ષિત ઇન્ટરનેટ શોધ અને ફોરવર્ડ સમાચારની તપાસ',
      description: 'આરોગ્ય કે સરકારી માહિતી સુરક્ષિત રીતે શોધો અને નકલી જાહેરાતોથી બચો.',
      objectives: [
        'શોધ પરિણામોમાં "Sponsored" જાહેરાત અને સત્તાવાર વેબસાઇટ વચ્ચેનો તફાવત ઓળખો.',
        '.gov.in જેવી સત્તાવાર વેબસાઇટ તપાસતા શીખો.',
        'ડરામણા કે અફવાવાળા સંદેશા ફોરવર્ડ કરતા પહેલાં ચકાસો.',
      ],
      steps: [
        'બેંક કે કસ્ટમર કેર નંબર ગૂગલ પર શોધવાને બદલે તમારી પાસબુક કે કાર્ડ પર જુઓ.',
        'લિંક પર ટેપ કરતા પહેલાં વેબસાઇટનું સરનામું ધ્યાનથી વાંચો.',
        '"Sponsored" કે "Ad" લખેલા પરિણામોથી સાવધાન રહો—ઠગ લોકો તેમાં નકલી નંબર મૂકે છે.',
        'પેન્શન કે આરોગ્યની માહિતી ડોક્ટર, બેંક અથવા .gov.in સાઇટ પરથી ચકાસો.',
      ],
      visualExample: {
        description: 'પ્રેક્ટિસ મોડ: સત્તાવાર બેંક સાઇટ વિરુદ્ધ "Sponsored" લખેલી નકલી જાહેરાત.',
        alt: 'Sponsored જાહેરાતથી સાવધાન રહેવાનું ઉદાહરણ.',
      },
      realWorldRelevance:
        'ઘણી છેતરપિંડી ત્યારે થાય છે જ્યારે લોકો ઓનલાઇન કસ્ટમર કેર નંબર શોધીને નકલી જાહેરાતના નંબર પર કૉલ કરે છે.',
      dos: [
        'પાસબુક, સત્તાવાર બિલ કે સત્તાવાર એપમાંથી જ હેલ્પલાઇન નંબર લો.',
        'સરકારી યોજનાઓ માટે .gov.in સરનામું તપાસો.',
        'કોઈપણ ચોંકાવનારો સંદેશ ફોરવર્ડ કરતા પહેલાં ખાતરી કરો.',
      ],
      donts: [
        'સર્ચ જાહેરાતમાં દેખાતા પહેલા નંબર પર તપાસ્યા વગર કૉલ ન કરો.',
        'અજાણ્યા વિડિઓમાં બતાવેલા ઉપચાર પર ડોક્ટરની સલાહ વગર વિશ્વાસ ન કરો.',
      ],
      safetyWarning:
        'ઓનલાઇન જાહેરાતોમાં નકલી કસ્ટમર કેર નંબર મૂકવા એ મોટી છેતરપિંડીની રીત છે. હંમેશા પાસબુક કે સત્તાવાર એપ પરથી જ નંબર લો.',
      readAloud:
        'માર્ગદર્શિકા 3: સુરક્ષિત ઇન્ટરનેટ શોધ. ઓનલાઇન જાહેરાતમાંથી કસ્ટમર કેર નંબર ન લો. હંમેશા પાસબુક કે સત્તાવાર એપનો નંબર વાપરો.',
      quickCheck: {
        question: 'તમારે તમારી બેંકનો કસ્ટમર કેર નંબર જોઈએ છે. તમે તે ક્યાંથી લેશો?',
        options: [
          { id: 'passbook-card', label: 'તમારા ડેબિટ કાર્ડની પાછળ અથવા પાસબુક પરથી' },
          { id: 'top-ad', label: 'સર્ચમાં સૌથી ઉપર દેખાતી જાહેરાતમાંથી' },
          { id: 'forwarded-msg', label: 'ફોરવર્ડ થયેલા વોટ્સએપ મેસેજમાંથી' },
        ],
        correctChoiceId: 'passbook-card',
        explanation:
          'પાસબુક, બેંક કાર્ડ કે સત્તાવાર એપમાં આપેલ નંબર ચકાસાયેલ અને સુરક્ષિત હોય છે.',
      },
    },
  },

  {
    id: 'elderly-upi-04',
    number: 4,
    icon: 'QrCode',
    category: 'payment-safety',
    estimatedMinutes: 6,
    sources: [
      {
        title: 'Reserve Bank of India, Be(A)ware Booklet',
        url: 'https://rbi.org.in/commonman/Upload/english/Content/PDFs/English%20BEAWARE.pdf',
        verifiedOn: '2026-12-09',
      },
    ],
    reviewDate: '2026-12-09',
    en: {
      title: 'UPI & QR Code Safety: Keep Your PIN Private',
      description: 'Understand the golden rule of UPI: you enter your PIN only to SEND money, never to RECEIVE money.',
      objectives: [
        'Remember that receiving money never requires entering your UPI PIN or scanning a QR code.',
        'Check the recipient’s name and amount before tapping Pay.',
        'Recognize fake “collect payment” or refund requests.',
      ],
      steps: [
        'If someone wants to send you money, they only need your UPI ID or phone number—you do nothing.',
        'Never scan a QR code or enter your UPI PIN to receive a refund, prize, or pension.',
        'When paying a shopkeeper, check the shop name displayed on screen before entering your PIN.',
        'Keep your 4- or 6-digit UPI PIN completely private—even from callers claiming to be bank staff.',
      ],
      visualExample: {
        description: 'Practice Mode: A fictional message says “Scan QR & enter PIN to receive ₹2,000 refund.” Entering a PIN sends money OUT.',
        alt: 'Practice warning showing that entering a UPI PIN authorizes sending money, not receiving it.',
      },
      realWorldRelevance:
        'A UPI PIN is like the key to your bank vault. Entering it always gives permission for money to leave your account.',
      dos: [
        'Pause and read the screen carefully: does it say “Pay” or “Request”?',
        'Verify the shopkeeper’s or receiver’s name on screen.',
        'Decline unexpected payment requests from strangers.',
      ],
      donts: [
        'Never enter your UPI PIN to receive money or a refund.',
        'Never share your UPI PIN with anyone.',
      ],
      safetyWarning:
        'Entering your UPI PIN ALWAYS sends money out of your account. It is NEVER needed to receive money.',
      readAloud:
        'Guide 4: UPI and QR Safety. Remember the golden rule: you enter your UPI PIN only to send money, never to receive money or refunds. Always check the receiver name on screen.',
      quickCheck: {
        question: 'A caller says you must scan a QR code and enter your UPI PIN to receive ₹1,500. What is true?',
        options: [
          { id: 'scam-stop', label: 'It is a scam—entering a UPI PIN only sends money out' },
          { id: 'enter-pin', label: 'Entering the PIN puts money into my account' },
          { id: 'scan-only', label: 'Scanning unknown QR codes is required for refunds' },
        ],
        correctChoiceId: 'scam-stop',
        explanation:
          'You never need to scan a QR code or enter a PIN to receive money. Doing so will actually debit money from your account.',
      },
    },
    hi: {
      title: 'UPI और QR कोड सुरक्षा: अपना PIN गुप्त रखें',
      description: 'UPI का सुनहरा नियम समझें: PIN केवल पैसे भेजने के लिए होता है, पैसे पाने के लिए कभी नहीं।',
      objectives: [
        'याद रखें कि पैसे प्राप्त करने के लिए कभी UPI PIN डालने या QR कोड स्कैन करने की ज़रूरत नहीं होती।',
        'भुगतान करने से पहले स्क्रीन पर प्राप्तकर्ता का नाम और राशि जांचें।',
        'नकली "रिफंड" या "पैसे अनुरोध" (Collect Request) को पहचानें।',
      ],
      steps: [
        'अगर कोई आपको पैसे भेजना चाहता है, तो आपको PIN डालने या कोई बटन दबाने की ज़रूरत नहीं है।',
        'रिफंड, इनाम या पेंशन पाने के नाम पर कभी QR कोड स्कैन न करें और न PIN डालें।',
        'दुकान पर भुगतान करते समय PIN डालने से पहले स्क्रीन पर दुकान का नाम पढ़ें।',
        'अपना UPI PIN हमेशा गुप्त रखें—बैंक कर्मचारी बताने वाले को भी न बताएँ।',
      ],
      visualExample: {
        description: 'अभ्यास मोड: काल्पनिक संदेश कहता है "₹2,000 रिफंड पाने के लिए QR स्कैन करें और PIN डालें।" PIN डालने से पैसे कटते हैं।',
        alt: 'अभ्यास चेतावनी: UPI PIN केवल पैसे भेजने के लिए होता है।',
      },
      realWorldRelevance:
        'UPI PIN आपके बैंक लॉकर की चाबी जैसा है। इसे डालने का मतलब है खाते से पैसे निकालने की अनुमति देना।',
      dos: [
        'रुकें और स्क्रीन पढ़ें: क्या वहाँ "Pay" या "Request" लिखा है?',
        'भुगतान से पहले प्राप्तकर्ता का नाम जाँचें।',
        'अनजान व्यक्ति के पैसे मांगने वाले अनुरोध को Decline (अस्वीकार) करें।',
      ],
      donts: [
        'पैसे या रिफंड पाने के लिए कभी UPI PIN न डालें।',
        'अपना UPI PIN किसी के साथ साझा न करें।',
      ],
      safetyWarning:
        'UPI PIN डालने से हमेशा आपके खाते से पैसे जाते हैं। पैसे प्राप्त करने के लिए PIN की कभी ज़रूरत नहीं होती।',
      readAloud:
        'गाइड 4: UPI और QR सुरक्षा। सुनहरा नियम याद रखें: UPI PIN केवल पैसे भेजने के लिए होता है, पैसे या रिफंड पाने के लिए कभी नहीं।',
      quickCheck: {
        question: 'कोई कहता है कि ₹1,500 पाने के लिए QR कोड स्कैन करके UPI PIN डालें। सच क्या है?',
        options: [
          { id: 'scam-stop', label: 'यह ठगी है — PIN डालने से पैसे खाते से कट जाते हैं' },
          { id: 'enter-pin', label: 'PIN डालने से खाते में पैसे आते हैं' },
          { id: 'scan-only', label: 'रिफंड पाने के लिए QR स्कैन करना ज़रूरी होता है' },
        ],
        correctChoiceId: 'scam-stop',
        explanation:
          'पैसे पाने के लिए कभी भी QR कोड स्कैन करने या PIN डालने की आवश्यकता नहीं होती।',
      },
    },
    gu: {
      title: 'UPI અને QR કોડ સુરક્ષા: તમારો PIN ખાનગી રાખો',
      description: 'UPI નો સોનેરી નિયમ સમજો: PIN ફક્ત પૈસા મોકલવા માટે છે, પૈસા મેળવવા માટે ક્યારેય નહીં.',
      objectives: [
        'યાદ રાખો કે પૈસા મેળવવા માટે ક્યારેય UPI PIN નાખવાની કે QR કોડ સ્કેન કરવાની જરૂર નથી.',
        'ચુકવણી કરતા પહેલાં સ્ક્રીન પર મેળવનારનું નામ અને રકમ તપાસો.',
        'નકલી "રિફંડ" કે "પેમેન્ટ રિક્વેસ્ટ" ઓળખતા શીખો.',
      ],
      steps: [
        'જો કોઈ તમને પૈસા મોકલવા માંગતું હોય, તો તમારે PIN નાખવાની કે કોઈ બટન દબાવવાની જરૂર નથી.',
        'રિફંડ, ઇનામ કે પેન્શન મેળવવા માટે ક્યારેય QR કોડ સ્કેન ન કરો અને PIN ન નાખો.',
        'દુકાને ચુકવણી કરતી વખતે PIN નાખતા પહેલાં દુકાનનું નામ સ્ક્રીન પર તપાસો.',
        'તમારો UPI PIN સંપૂર્ણપણે ગુપ્ત રાખો—બેંક અધિકારી કહેનારને પણ ન આપો.',
      ],
      visualExample: {
        description: 'પ્રેક્ટિસ મોડ: કાલ્પનિક સંદેશ કહે છે "₹2,000 રિફંડ મેળવવા QR સ્કેન કરી PIN નાખો." PIN નાખવાથી પૈસા કપાય છે.',
        alt: 'પ્રેક્ટિસ ચેતવણી: UPI PIN ફક્ત પૈસા મોકલવા માટે જ વપરાય છે.',
      },
      realWorldRelevance:
        'UPI PIN તમારા બેંક ખાતાની ચાવી છે. તેને દાખલ કરવાનો અર્થ પૈસા બહાર મોકલવાની મંજૂરી આપવી થાય છે.',
      dos: [
        'થોભો અને સ્ક્રીન વાંચો: શું ત્યાં "Pay" કે "Request" લખ્યું છે?',
        'ચુકવણી પહેલાં મેળવનારનું નામ તપાસો.',
        'અજાણ્યા લોકોની પેમેન્ટ રિક્વેસ્ટ Decline કરો.',
      ],
      donts: [
        'પૈસા કે રિફંડ મેળવવા માટે ક્યારેય UPI PIN દાખલ ન કરો.',
        'તમારો UPI PIN કોઈને પણ ન કહો.',
      ],
      safetyWarning:
        'UPI PIN દાખલ કરવાથી હંમેશા તમારા ખાતામાંથી પૈસા જાય છે. પૈસા મેળવવા માટે PIN ક્યારેય જરૂરી નથી.',
      readAloud:
        'માર્ગદર્શિકા 4: UPI અને QR સુરક્ષા. સોનેરી નિયમ યાદ રાખો: UPI PIN ફક્ત પૈસા મોકલવા માટે છે, પૈસા કે રિફંડ મેળવવા માટે ક્યારેય નહીં.',
      quickCheck: {
        question: 'કોઈ કહે છે કે ₹1,500 મેળવવા QR કોડ સ્કેન કરીને UPI PIN નાખો. સાચી વાત શું છે?',
        options: [
          { id: 'scam-stop', label: 'આ છેતરપિંડી છે — PIN નાખવાથી ખાતામાંથી પૈસા કપાય છે' },
          { id: 'enter-pin', label: 'PIN નાખવાથી ખાતામાં પૈસા આવે છે' },
          { id: 'scan-only', label: 'રિફંડ માટે QR સ્કેન કરવો જરૂરી છે' },
        ],
        correctChoiceId: 'scam-stop',
        explanation:
          'પૈસા મેળવવા માટે ક્યારેય QR કોડ સ્કેન કરવાની કે PIN દાખલ કરવાની જરૂર હોતી નથી.',
      },
    },
  },

  {
    id: 'elderly-otp-kyc-05',
    number: 5,
    icon: 'KeyRound',
    category: 'payment-safety',
    estimatedMinutes: 5,
    sources: [
      {
        title: 'Reserve Bank of India, Be(A)ware Booklet',
        url: 'https://rbi.org.in/commonman/Upload/english/Content/PDFs/English%20BEAWARE.pdf',
        verifiedOn: '2026-12-09',
      },
    ],
    reviewDate: '2026-12-09',
    en: {
      title: 'OTP, ATM PIN & Fake KYC Update Scams',
      description: 'Protect your OTPs and learn why real banks never ask for KYC updates through urgent SMS links.',
      objectives: [
        'Understand that an OTP (One-Time Password) is strictly for you—never for bank staff.',
        'Spot fake “Your account/SIM/electricity will be blocked tonight” KYC messages.',
        'Know how to verify KYC safely at your bank branch.',
      ],
      steps: [
        'Read every OTP SMS slowly: it tells you what action the OTP will approve.',
        'If anyone calls asking for an OTP “to cancel a wrong debit” or “update KYC”, hang up immediately.',
        'Never tap short unknown links in SMS messages threatening account closure.',
        'To check KYC status, visit your bank branch or use your official bank app directly.',
      ],
      visualExample: {
        description: 'Practice Mode: Fictional SMS “Dear customer, KYC expired, account blocks in 2 hours. Tap link.”',
        alt: 'Example of a fake urgent KYC message warning.',
      },
      realWorldRelevance:
        'Scammers create artificial panic (“2 hours left!”) so you act before thinking. Real banks give proper notice and never ask for OTPs on the phone.',
      dos: [
        'Treat every OTP like cash in your hand—keep it private.',
        'Hang up and visit your bank branch if you feel pressured.',
      ],
      donts: [
        'Never read an OTP aloud to any caller, even if they sound polite or official.',
        'Never enter card numbers, CVV, or PIN into an SMS link.',
      ],
      safetyWarning:
        'No real bank, RBI officer, or electricity board ever asks for your OTP, ATM PIN, or CVV over a phone call or SMS link.',
      readAloud:
        'Guide 5: OTP and Fake KYC Scams. Never share an OTP with any caller, even to cancel a transaction. Ignore urgent SMS links threatening to block your account.',
      quickCheck: {
        question: 'An SMS warns your bank account will close in 2 hours unless you click a link for KYC. What should you do?',
        options: [
          { id: 'ignore-verify', label: 'Do not click the link; check directly with your bank branch or official app' },
          { id: 'click-fast', label: 'Click quickly and enter your ATM PIN' },
          { id: 'call-sms-num', label: 'Call the mobile number written inside that SMS' },
        ],
        correctChoiceId: 'ignore-verify',
        explanation:
          'Creating panic with a 2-hour deadline is a classic KYC scam trick. Always verify directly at your bank branch.',
      },
    },
    hi: {
      title: 'OTP, ATM PIN और नकली KYC अपडेट से बचाव',
      description: 'अपना OTP सुरक्षित रखें और जानें कि असली बैंक SMS लिंक से KYC अपडेट नहीं मांगते।',
      objectives: [
        'समझें कि OTP केवल आपके लिए होता है—बैंक कर्मचारी कभी नहीं मांगते।',
        '"आज रात खाता/बिजली/सिम बंद हो जाएगा" जैसे नकली KYC संदेश पहचानें।',
        'बैंक शाखा में सुरक्षित तरीके से KYC जांचना सीखें।',
      ],
      steps: [
        'हर OTP संदेश को ध्यान से पढ़ें—उसमें लिखा होता है कि वह किस काम के लिए है।',
        'यदि कोई "गलत कटौती रोकने" या "KYC अपडेट" के लिए OTP मांगे, तो तुरंत फोन काट दें।',
        'खाता बंद होने की धमकी देने वाले SMS लिंक पर कभी टैप न करें।',
        'KYC की स्थिति जानने के लिए सीधे अपनी बैंक शाखा जाएं या आधिकारिक बैंक ऐप खोलें।',
      ],
      visualExample: {
        description: 'अभ्यास मोड: काल्पनिक SMS "आपकी KYC समाप्त हो गई है, 2 घंटे में खाता बंद होगा। लिंक दबाएँ।"',
        alt: 'नकली KYC संदेश चेतावनी का उदाहरण।',
      },
      realWorldRelevance:
        'ठग डर और जल्दबाज़ी ("सिर्फ 2 घंटे बचे हैं") पैदा करते हैं ताकि आप सोच न पाएँ। असली बैंक फोन पर OTP कभी नहीं मांगते।',
      dos: [
        'हर OTP को अपनी तिजोरी की चाबी की तरह गुप्त रखें।',
        'कोई दबाव डाले तो फोन काटें और बैंक शाखा जाकर पुष्टि करें।',
      ],
      donts: [
        'किसी भी कॉलर को OTP बोलकर न बताएँ।',
        'SMS लिंक में कार्ड नंबर, CVV या ATM PIN कभी न भरें।',
      ],
      safetyWarning:
        'कोई भी असली बैंक, RBI या बिजली विभाग फोन कॉल या SMS लिंक पर कभी आपका OTP, PIN या CVV नहीं मांगता।',
      readAloud:
        'गाइड 5: OTP और नकली KYC ठगी। किसी भी कॉलर को OTP न बताएँ और खाता बंद होने की धमकी वाले SMS लिंक पर क्लिक न करें।',
      quickCheck: {
        question: 'एक SMS में लिखा है कि KYC न करने पर 2 घंटे में खाता बंद हो जाएगा। आपको क्या करना चाहिए?',
        options: [
          { id: 'ignore-verify', label: 'लिंक न दबाएँ; सीधे अपनी बैंक शाखा या आधिकारिक ऐप में जांचें' },
          { id: 'click-fast', label: 'तुरंत लिंक खोलकर ATM PIN भर दें' },
          { id: 'call-sms-num', label: 'SMS में लिखे मोबाइल नंबर पर कॉल करें' },
        ],
        correctChoiceId: 'ignore-verify',
        explanation:
          '2 घंटे की धमकी देकर घबराहट फैलाना नकली KYC ठगी की पहचान है। हमेशा बैंक शाखा में जांचें।',
      },
    },
    gu: {
      title: 'OTP, ATM PIN અને નકલી KYC અપડેટથી બચાવ',
      description: 'તમારો OTP સુરક્ષિત રાખો અને જાણો કે સાચી બેંક SMS લિંક દ્વારા KYC માંગતી નથી.',
      objectives: [
        'સમજો કે OTP ફક્ત તમારા માટે છે—બેંક કર્મચારી ક્યારેય OTP માંગતા નથી.',
        '"આજે રાત્રે ખાતું/વીજળી/સિમ બંધ થઈ જશે" જેવા નકલી સંદેશ ઓળખો.',
        'બેંક શાખામાં સુરક્ષિત રીતે KYC તપાસતા શીખો.',
      ],
      steps: [
        'દરેક OTP સંદેશ ધ્યાનથી વાંચો—તેમાં લખ્યું હોય છે કે OTP શેના માટે છે.',
        'જો કોઈ "ખોટું ટ્રાન્ઝેક્શન રદ કરવા" કે "KYC અપડેટ" માટે OTP માંગે તો તરત કૉલ કાપી નાખો.',
        'ખાતું બંધ કરવાની ધમકી આપતી SMS લિંક પર ક્યારેય ટેપ ન કરો.',
        'KYC તપાસવા માટે સીધા તમારી બેંક શાખાએ જાઓ અથવા સત્તાવાર બેંક એપ વાપરો.',
      ],
      visualExample: {
        description: 'પ્રેક્ટિસ મોડ: કાલ્પનિક SMS "તમારી KYC પૂરી થઈ ગઈ છે, 2 કલાકમાં ખાતું બંધ થશે. લિંક દબાવો."',
        alt: 'નકલી KYC સંદેશ ચેતવણીનું ઉદાહરણ.',
      },
      realWorldRelevance:
        'છેતરપિંડી કરનારા ઉતાવળ અને ડર ("ફક્ત 2 કલાક બાકી") ઊભો કરે છે. સાચી બેંક ક્યારેય ફોન પર OTP માંગતી નથી.',
      dos: [
        'દરેક OTP ને સંપૂર્ણપણે ગુપ્ત રાખો.',
        'કોઈ દબાણ કરે તો કૉલ કાપીને બેંક શાખાએ જઈ ખાતરી કરો.',
      ],
      donts: [
        'કોઈપણ કૉલ કરનારને OTP બોલીને ન જણાવો.',
        'SMS લિંકમાં કાર્ડ નંબર, CVV કે ATM PIN ક્યારેય ન નાખો.',
      ],
      safetyWarning:
        'કોઈપણ સાચી બેંક, RBI કે વીજળી કંપની ફોન કૉલ કે SMS લિંક પર ક્યારેય OTP, PIN કે CVV માંગતી નથી.',
      readAloud:
        'માર્ગદર્શિકા 5: OTP અને નકલી KYC છેતરપિંડી. કોઈપણ કૉલરને OTP ન આપો અને ખાતું બંધ થવાની ધમકી આપતી SMS લિંક પર ક્લિક ન કરો.',
      quickCheck: {
        question: 'એક SMS કહે છે કે KYC ન કરવાથી 2 કલાકમાં ખાતું બંધ થશે. તમારે શું કરવું જોઈએ?',
        options: [
          { id: 'ignore-verify', label: 'લિંક પર ક્લિક ન કરો; સીધા બેંક શાખા અથવા સત્તાવાર એપમાં તપાસો' },
          { id: 'click-fast', label: 'તાત્કાલિક લિંક ખોલીને ATM PIN નાખો' },
          { id: 'call-sms-num', label: 'SMS માં લખેલા મોબાઇલ નંબર પર કૉલ કરો' },
        ],
        correctChoiceId: 'ignore-verify',
        explanation:
          '2 કલાકની સમયમર્યાદા આપીને ડરાવવું એ નકલી KYC ઠગાઈની નિશાની છે. હંમેશા બેંક શાખામાં ખાતરી કરો.',
      },
    },
  },

  {
    id: 'elderly-fake-calls-06',
    number: 6,
    icon: 'PhoneOff',
    category: 'scam-awareness',
    estimatedMinutes: 6,
    sources: [
      {
        title: 'Indian Cyber Crime Coordination Centre (I4C) Advisories',
        url: 'https://cybercrime.gov.in/',
        verifiedOn: '2026-12-09',
      },
    ],
    reviewDate: '2026-12-09',
    en: {
      title: 'Fake Police/Officer Calls & Screen-Sharing Scams',
      description: 'Spot “digital arrest” threats, lottery calls, and scammers asking you to install screen-sharing apps.',
      objectives: [
        'Recognize fake intimidation calls claiming to be police, CBI, customs, or courier officials.',
        'Know that Indian police or courts do not conduct “digital arrests” over video calls or demand money to clear a case.',
        'Refuse requests to install remote-access apps (screen-sharing apps) from strangers.',
      ],
      steps: [
        'If a caller threatens arrest, parcel seizure, or legal trouble on a video/voice call and demands money or secrecy—hang up immediately.',
        'Do not stay on the call just because someone is wearing a uniform on video.',
        'Never install any app suggested by an unknown caller (such as remote screen-sharing tools).',
        'Call a trusted family member right away and verify at your nearest local police station if needed.',
      ],
      visualExample: {
        description: 'Practice Mode: Caller says “Stay on video call, do not tell family, transfer money to clear your parcel.”',
        alt: 'Warning card explaining fake digital arrest call signs.',
      },
      realWorldRelevance:
        'Scammers rely on fear and keeping you isolated from your family. Real law enforcement never demands online transfers to settle a case.',
      dos: [
        'Disconnect the call and tell a family member immediately.',
        'Remember: real officials never ask you to keep a call secret from your family.',
      ],
      donts: [
        'Never transfer money for “verification” or “bail” on a phone or video call.',
        'Never install screen-sharing or remote-control apps for a caller.',
      ],
      safetyWarning:
        'There is NO such thing as a “digital arrest” or online money verification by police/RBI. Hang up immediately and talk to family.',
      readAloud:
        'Guide 6: Fake Officer Calls and Screen-Sharing Scams. Real police never arrest people on video calls or ask for money to clear your name. Never install apps suggested by strangers.',
      quickCheck: {
        question: 'A video caller in uniform says you are under “digital arrest” and must not tell your family while sending money. What is true?',
        options: [
          { id: 'hangup-scam', label: 'It is 100% a scam—hang up immediately and tell your family' },
          { id: 'pay-to-clear', label: 'Sending money clears the case quickly' },
          { id: 'stay-silent', label: 'Keep it secret and stay on the video call' },
        ],
        correctChoiceId: 'hangup-scam',
        explanation:
          'Law enforcement never conducts “digital arrests” or asks for money over calls. Hanging up and speaking to family breaks the scammer’s control.',
      },
    },
    hi: {
      title: 'नकली अधिकारी कॉल ("डिजिटल अरेस्ट") और स्क्रीन-शेयरिंग ठगी',
      description: 'फर्जी पुलिस/CBI कॉल, लॉटरी कॉल और अनजान ऐप इंस्टॉल करवाने वाले घोटालों को पहचानें।',
      objectives: [
        'पुलिस, CBI, कस्टम या कूरियर अधिकारी बनकर डराने वाली फर्जी कॉल पहचानें।',
        'जानें कि असली पुलिस वीडियो कॉल पर "डिजिटल अरेस्ट" नहीं करती और न पैसे मांगती है।',
        'अनजान कॉलर के कहने पर स्क्रीन-शेयरिंग ऐप इंस्टॉल करने से साफ मना करें।',
      ],
      steps: [
        'अगर कोई कॉल पर गिरफ्तारी, पार्सल या केस की धमकी देकर पैसे या गोपनीयता मांगे, तो तुरंत फोन काट दें।',
        'वीडियो कॉल पर वर्दी देखकर डरें नहीं—नकली बैकग्राउंड बनाना बहुत आसान है।',
        'किसी अनजान कॉलर के कहने पर फोन में कोई भी रिमोट या स्क्रीन-शेयरिंग ऐप इंस्टॉल न करें।',
        'तुरंत परिवार के किसी सदस्य को बताएँ और जरूरत हो तो स्थानीय थाने से पुष्टि करें।',
      ],
      visualExample: {
        description: 'अभ्यास मोड: कॉलर कहता है "वीडियो कॉल पर बने रहें, परिवार को न बताएँ, जांच के लिए पैसे भेजें।"',
        alt: 'नकली डिजिटल अरेस्ट कॉल चेतावनी का उदाहरण।',
      },
      realWorldRelevance:
        'ठग डर पैदा करके आपको परिवार से बात करने से रोकते हैं। असली पुलिस कभी केस खत्म करने के लिए ऑनलाइन पैसे नहीं मांगती।',
      dos: [
        'तुरंत कॉल काटें और परिवार के सदस्य को पूरी बात बताएँ।',
        'याद रखें: असली अधिकारी कभी परिवार से बात छिपाने को नहीं कहते।',
      ],
      donts: [
        'फोन या वीडियो कॉल पर "जांच" या "जमानत" के लिए कभी पैसे न भेजें।',
        'कॉलर के कहने पर कोई भी स्क्रीन-शेयरिंग या अनजान ऐप इंस्टॉल न करें।',
      ],
      safetyWarning:
        '"डिजिटल अरेस्ट" जैसा कोई कानून नहीं होता। पुलिस या RBI कभी कॉल पर पैसे ट्रांसफर करने को नहीं कहते। तुरंत कॉल काटें।',
      readAloud:
        'गाइड 6: नकली अधिकारी कॉल और स्क्रीन-शेयरिंग ठगी। असली पुलिस कभी वीडियो कॉल पर डिजिटल अरेस्ट नहीं करती और न ही पैसे मांगती है। तुरंत फोन काटकर परिवार को बताएँ।',
      quickCheck: {
        question: 'वीडियो कॉल पर वर्दी पहने व्यक्ति कहता है कि आप "डिजिटल अरेस्ट" में हैं और परिवार को बताए बिना पैसे भेजें। सच क्या है?',
        options: [
          { id: 'hangup-scam', label: 'यह 100% ठगी है — तुरंत कॉल काटें और परिवार को बताएँ' },
          { id: 'pay-to-clear', label: 'पैसे भेजने से केस तुरंत खत्म हो जाएगा' },
          { id: 'stay-silent', label: 'चुपचाप कॉल पर बने रहना चाहिए' },
        ],
        correctChoiceId: 'hangup-scam',
        explanation:
          'असली पुलिस या अदालत कभी वीडियो कॉल पर गिरफ्तारी या पैसों की मांग नहीं करती। कॉल काटकर परिवार से बात करें।',
      },
    },
    gu: {
      title: 'નકલી અધિકારી કૉલ ("ડિજિટલ અરેસ્ટ") અને સ્ક્રીન-શેરિંગ ઠગાઈ',
      description: 'નકલી પોલીસ/CBI કૉલ, લોટરી કૉલ અને અજાણી એપ ઇન્સ્ટોલ કરાવતી છેતરપિંડી ઓળખો.',
      objectives: [
        'પોલીસ, CBI, કસ્ટમ કે કુરિયર અધિકારી બનીને ડરાવતા નકલી કૉલ ઓળખો.',
        'જાણો કે સાચી પોલીસ વિડિઓ કૉલ પર "ડિજિટલ અરેસ્ટ" કરતી નથી કે પૈસા માંગતી નથી.',
        'અજાણ્યા કૉલરના કહેવાથી સ્ક્રીન-શેરિંગ એપ ઇન્સ્ટોલ કરવાની ના પાડો.',
      ],
      steps: [
        'જો કોઈ કૉલ પર ધરપકડ કે પાર્સલ કેસની ધમકી આપીને પૈસા કે ગુપ્તતા માંગે, તો તરત કૉલ કાપી નાખો.',
        'વિડિઓ કૉલ પર યુનિફોર્મ જોઈને ગભરાશો નહીં—નકલી સેટઅપ બનાવવું સરળ છે.',
        'અજાણ્યા કૉલરના કહેવાથી ક્યારેય કોઈ રિમોટ કે સ્ક્રીન-શેરિંગ એપ ઇન્સ્ટોલ ન કરો.',
        'તરત જ પરિવારના સભ્યને જાણ કરો અને જરૂર જણાય તો નજીકના પોલીસ સ્ટેશને પૂછો.',
      ],
      visualExample: {
        description: 'પ્રેક્ટિસ મોડ: કૉલર કહે છે "વિડિઓ કૉલ ચાલુ રાખો, પરિવારને ન કહો, તપાસ માટે પૈસા મોકલો."',
        alt: 'નકલી ડિજિટલ અરેસ્ટ કૉલ ચેતવણીનું ઉદાહરણ.',
      },
      realWorldRelevance:
        'ઠગ લોકો ડર ઊભો કરીને તમને પરિવારથી દૂર રાખે છે. સાચી પોલીસ ક્યારેય ઓનલાઇન પૈસા ટ્રાન્સફર કરવાનું કહેતી નથી.',
      dos: [
        'તરત જ કૉલ કાપીને પરિવારના સભ્યને વાત કરો.',
        'યાદ રાખો: સાચા અધિકારી ક્યારેય પરિવારથી વાત છુપાવવાનું કહેતા નથી.',
      ],
      donts: [
        'ફોન કે વિડિઓ કૉલ પર "વેરિફિકેશન" માટે ક્યારેય પૈસા ન મોકલો.',
        'કૉલરના કહેવાથી કોઈપણ સ્ક્રીન-શેરિંગ એપ ઇન્સ્ટોલ ન કરો.',
      ],
      safetyWarning:
        '"ડિજિટલ અરેસ્ટ" જેવો કોઈ કાયદો નથી. પોલીસ કે RBI ક્યારેય કૉલ પર પૈસા માંગતા નથી. તરત જ કૉલ કાપી નાખો.',
      readAloud:
        'માર્ગદર્શિકા 6: નકલી અધિકારી કૉલ અને સ્ક્રીન-શેરિંગ ઠગાઈ. સાચી પોલીસ ક્યારેય વિડિઓ કૉલ પર ધરપકડ કે પૈસાની માંગ કરતી નથી. તરત કૉલ કાપી પરિવારને કહો.',
      quickCheck: {
        question: 'વિડિઓ કૉલ પર યુનિફોર્મમાં વ્યક્તિ કહે છે કે તમે "ડિજિટલ અરેસ્ટ" માં છો અને પરિવારને કહ્યા વગર પૈસા મોકલો. શું સાચું છે?',
        options: [
          { id: 'hangup-scam', label: 'આ 100% છેતરપિંડી છે — તરત કૉલ કાપો અને પરિવારને જણાવો' },
          { id: 'pay-to-clear', label: 'પૈસા મોકલવાથી કેસ જલ્દી પૂરો થશે' },
          { id: 'stay-silent', label: 'ચૂપચાપ વિડિઓ કૉલ પર ચાલુ રહેવું જોઈએ' },
        ],
        correctChoiceId: 'hangup-scam',
        explanation:
          'સાચી પોલીસ ક્યારેય વિડિઓ કૉલ પર ડિજિટલ અરેસ્ટ કે પૈસાની માંગ કરતી નથી. કૉલ કાપીને પરિવારની મદદ લો.',
      },
    },
  },

  {
    id: 'elderly-services-07',
    number: 7,
    icon: 'Landmark',
    category: 'essential-services',
    estimatedMinutes: 5,
    sources: [
      {
        title: 'Official Government of India Portal Directory',
        url: 'https://www.india.gov.in/',
        verifiedOn: '2026-12-09',
      },
    ],
    reviewDate: '2026-12-09',
    en: {
      title: 'Using Essential Digital Services Safely',
      description: 'Access verified government, pension, health, and utility portals safely without middleman scams.',
      objectives: [
        'Identify genuine government websites ending in .gov.in or .nic.in.',
        'Keep digital copies of important documents safely in official apps.',
        'Avoid paying unofficial agents or clicking lookalike service links.',
      ],
      steps: [
        'Type the official website address directly or ask a family member to bookmark it for you.',
        'Check that the address ends with .gov.in or .nic.in before entering details.',
        'Download apps only from the official Google Play Store or Apple App Store—never from an SMS or WhatsApp APK file.',
        'Keep a folder or trusted family backup for pension and hospital appointment records.',
      ],
      visualExample: {
        description: 'Practice Mode: Official “.gov.in” portal vs. lookalike “.com” website charging extra fees.',
        alt: 'Comparison between official .gov.in portal and unofficial lookalike site.',
      },
      realWorldRelevance:
        'Lookalike websites mimic pension, train ticket, or electricity portals to steal money or personal data.',
      dos: [
        'Bookmark official portals you use often (pension, electricity, hospital).',
        'Download apps only from Google Play Store or Apple App Store.',
      ],
      donts: [
        'Never install “.apk” files sent over WhatsApp.',
        'Do not pay middleman websites claiming “fast pension approval”.',
      ],
      safetyWarning:
        'Official government portals never ask you to install an “.apk” file sent on WhatsApp or pay bribes through personal UPI IDs.',
      readAloud:
        'Guide 7: Essential Digital Services. Check for .gov.in or .nic.in addresses, bookmark trusted portals, and never install APK files sent on WhatsApp.',
      quickCheck: {
        question: 'Someone sends a “.apk” file on WhatsApp saying it is for pension updates. What should you do?',
        options: [
          { id: 'delete-refuse', label: 'Do not install it; delete it and use only official Play Store / App Store or .gov.in sites' },
          { id: 'install-apk', label: 'Install the APK file right away' },
          { id: 'forward-friends', label: 'Forward it to your senior citizens group' },
        ],
        correctChoiceId: 'delete-refuse',
        explanation:
          'APK files sent over WhatsApp are frequently harmful malware designed to steal SMS OTPs and banking access.',
      },
    },
    hi: {
      title: 'ज़रूरी सरकारी और डिजिटल सेवाओं का सुरक्षित उपयोग',
      description: 'पेंशन, स्वास्थ्य और बिजली जैसी आधिकारिक सेवाओं का उपयोग नकली वेबसाइटों से बचते हुए करें।',
      objectives: [
        '.gov.in या .nic.in पर समाप्त होने वाली असली सरकारी वेबसाइट पहचानें।',
        'आधिकारिक ऐप स्टोर से ही सुरक्षित ऐप डाउनलोड करना सीखें।',
        'नकली एजेंट और मिलती-जुलती फर्जी वेबसाइटों से बचें।',
      ],
      steps: [
        'आधिकारिक वेबसाइट का पता सीधे लिखें या परिवार की मदद से बुकमार्क सेव कर लें।',
        'कोई जानकारी भरने से पहले जांचें कि पते के अंत में .gov.in या .nic.in लिखा है।',
        'ऐप हमेशा केवल Google Play Store या Apple App Store से ही डाउनलोड करें—व्हाट्सएप से भेजी फाइल से नहीं।',
        'पेंशन या अस्पताल के रिकॉर्ड सुरक्षित रखने में भरोसेमंद परिवारजन की मदद लें।',
      ],
      visualExample: {
        description: 'अभ्यास मोड: आधिकारिक ".gov.in" पोर्टल बनाम अतिरिक्त पैसे लेने वाली मिलती-जुलती फर्जी वेबसाइट।',
        alt: 'असली और नकली सेवा वेबसाइट की तुलना।',
      },
      realWorldRelevance:
        'पेंशन, बिजली बिल या रेल टिकट की नकली वेबसाइटें पैसे और जानकारी चुराने के लिए बनाई जाती हैं।',
      dos: [
        'अक्सर उपयोग होने वाली आधिकारिक वेबसाइटों को बुकमार्क करें।',
        'ऐप केवल Play Store या App Store से ही लें।',
      ],
      donts: [
        'व्हाट्सएप पर भेजी गई ".apk" फाइल कभी इंस्टॉल न करें।',
        '"तेज़ पेंशन मंज़ूरी" का दावा करने वाली निजी वेबसाइटों पर पैसे न दें।',
      ],
      safetyWarning:
        'असली सरकारी पोर्टल कभी व्हाट्सएप पर ".apk" फाइल नहीं भेजते और न ही व्यक्तिगत UPI ID पर पैसे मांगते हैं।',
      readAloud:
        'गाइड 7: ज़रूरी डिजिटल सेवाएं। सरकारी वेबसाइट के लिए .gov.in जांचें और व्हाट्सएप पर भेजी गई कोई भी APK फाइल इंस्टॉल न करें।',
      quickCheck: {
        question: 'कोई व्हाट्सएप पर पेंशन अपडेट के नाम से ".apk" फाइल भेजता है। आपको क्या करना चाहिए?',
        options: [
          { id: 'delete-refuse', label: 'इसे इंस्टॉल न करें; हटा दें और केवल आधिकारिक ऐप स्टोर या .gov.in का उपयोग करें' },
          { id: 'install-apk', label: 'तुरंत APK फाइल इंस्टॉल कर लें' },
          { id: 'forward-friends', label: 'दोस्तों के ग्रुप में भेज दें' },
        ],
        correctChoiceId: 'delete-refuse',
        explanation:
          'व्हाट्सएप पर भेजी जाने वाली APK फाइलें अक्सर आपके फोन से OTP और बैंक जानकारी चुराने वाला खतरनाक वायरस होती हैं।',
      },
    },
    gu: {
      title: 'જરૂરી સરકારી અને ડિજિટલ સેવાઓનો સુરક્ષિત ઉપયોગ',
      description: 'પેન્શન, આરોગ્ય અને વીજળી જેવી સત્તાવાર સેવાઓ નકલી વેબસાઇટોથી બચીને વાપરો.',
      objectives: [
        '.gov.in અથવા .nic.in થી પૂરી થતી સાચી સરકારી વેબસાઇટ ઓળખો.',
        'માત્ર સત્તાવાર એપ સ્ટોર પરથી જ એપ ડાઉનલોડ કરતા શીખો.',
        'નકલી એજન્ટો અને મળતી આવતી છેતરપિંડીવાળી સાઇટ્સથી બચો.',
      ],
      steps: [
        'સત્તાવાર વેબસાઇટનું સરનામું સીધું ટાઇપ કરો અથવા પરિવારની મદદથી બુકમાર્ક સેવ કરો.',
        'વિગતો ભરતા પહેલાં તપાસો કે સરનામાના અંતે .gov.in કે .nic.in લખેલું છે.',
        'એપ હંમેશા Google Play Store કે Apple App Store માંથી જ લો—વોટ્સએપ ફાઇલમાંથી નહીં.',
        'પેન્શન કે હોસ્પિટલના રેકોર્ડ સાચવવા પરિવારના વિશ્વાસુ સભ્યની મદદ લો.',
      ],
      visualExample: {
        description: 'પ્રેક્ટિસ મોડ: સત્તાવાર ".gov.in" પોર્ટલ વિરુદ્ધ વધારાની ફી માંગતી નકલી સાઇટ.',
        alt: 'અસલી અને નકલી સેવા વેબસાઇટની સરખામણી.',
      },
      realWorldRelevance:
        'પેન્શન, વીજળી બિલ કે ટિકિટની નકલી વેબસાઇટો પૈસા અને વિગતો ચોરવા માટે બનાવવામાં આવે છે.',
      dos: [
        'વારંવાર વપરાતી સત્તાવાર વેબસાઇટોને બુકમાર્ક કરો.',
        'માત્ર Play Store કે App Store પરથી જ એપ ડાઉનલોડ કરો.',
      ],
      donts: [
        'વોટ્સએપ પર આવેલી ".apk" ફાઇલ ક્યારેય ઇન્સ્ટોલ ન કરો.',
        '"ઝડપી પેન્શન મંજૂરી" કહેતી અજાણી સાઇટ પર પૈસા ન ભરો.',
      ],
      safetyWarning:
        'સાચા સરકારી પોર્ટલ ક્યારેય વોટ્સએપ પર ".apk" ફાઇલ મોકલતા નથી કે ખાનગી UPI ID પર પૈસા માંગતા નથી.',
      readAloud:
        'માર્ગદર્શિકા 7: જરૂરી ડિજિટલ સેવાઓ. સરકારી સાઇટ માટે .gov.in તપાસો અને વોટ્સએપ પર આવેલી કોઈપણ APK ફાઇલ ઇન્સ્ટોલ ન કરો.',
      quickCheck: {
        question: 'કોઈ વોટ્સએપ પર પેન્શન અપડેટ માટે ".apk" ફાઇલ મોકલે છે. તમારે શું કરવું જોઈએ?',
        options: [
          { id: 'delete-refuse', label: 'ઇન્સ્ટોલ ન કરો; ડિલીટ કરો અને માત્ર સત્તાવાર એપ સ્ટોર કે .gov.in વાપરો' },
          { id: 'install-apk', label: 'તરત જ APK ફાઇલ ઇન્સ્ટોલ કરો' },
          { id: 'forward-friends', label: 'મિત્રોના ગ્રુપમાં ફોરવર્ડ કરો' },
        ],
        correctChoiceId: 'delete-refuse',
        explanation:
          'વોટ્સએપ પર આવતી APK ફાઇલો મોટે ભાગે તમારા ફોનમાંથી OTP અને બેંક વિગતો ચોરનારું ખતરનાક સોફ્ટવેર હોય છે.',
      },
    },
  },

  {
    id: 'elderly-fraud-action-08',
    number: 8,
    icon: 'LifeBuoy',
    category: 'fraud-response',
    estimatedMinutes: 5,
    sources: [
      {
        title: 'National Cyber Crime Reporting Portal (India)',
        url: 'https://cybercrime.gov.in/',
        verifiedOn: '2026-12-09',
      },
    ],
    reviewDate: '2026-12-09',
    en: {
      title: 'What to Do After Suspected Cyber Fraud',
      description: 'Never feel embarrassed—stay calm and take these fast protective steps to limit damage.',
      objectives: [
        'Know the immediate steps if you accidentally clicked a link, shared an OTP, or lost money.',
        'Remember India’s National Cyber Crime Helpline 1930 and cybercrime.gov.in.',
        'Notify your bank immediately to freeze your card or UPI.',
      ],
      steps: [
        'Pause and disconnect: hang up the scam call and turn off internet/Wi-Fi briefly if a remote app was installed.',
        'Call your bank’s official helpline (from your passbook/card) immediately to block your debit card, net banking, or UPI.',
        'Call 1930 (National Cyber Crime Helpline in India) right away—reporting early improves chances of freezing stolen funds.',
        'Tell a trusted family member and file a detailed complaint at cybercrime.gov.in with screenshots and transaction IDs.',
      ],
      visualExample: {
        description: 'Checklist card: 1. Call Bank to Block → 2. Dial 1930 → 3. Report at cybercrime.gov.in.',
        alt: '3-step cyber fraud response checklist.',
      },
      realWorldRelevance:
        'Acting within the first golden hour gives banks and cyber police the best chance to put a hold on transferred money.',
      dos: [
        'Tell your family immediately—scammers are professionals, and it is never your fault.',
        'Save screenshots, SMS alerts, and transaction numbers for the report.',
      ],
      donts: [
        'Do not stay silent out of fear or embarrassment.',
        'Do not pay “recovery agents” online who promise to get stolen money back for a fee.',
      ],
      safetyWarning:
        'If anyone online claims they can “hack back” or recover your money for a fee, that is a second scam. Use only your bank, 1930, and cybercrime.gov.in.',
      readAloud:
        'Guide 8: What to Do After Suspected Fraud. Do not feel embarrassed. Call your bank right away to block your card or UPI, dial 1930, tell your family, and report on cybercrime.gov.in.',
      quickCheck: {
        question: 'If money is wrongly debited after a scam call, what should you do first?',
        options: [
          { id: 'act-fast', label: 'Call your bank immediately to block the card/UPI, dial 1930, and inform family' },
          { id: 'hide-it', label: 'Wait a few days and do not tell anyone' },
          { id: 'pay-recovery', label: 'Pay an unknown online “recovery agent” to get the money back' },
        ],
        correctChoiceId: 'act-fast',
        explanation:
          'Fast reporting to your bank and the 1930 Cyber Crime Helpline helps freeze funds before scammers withdraw them.',
      },
    },
    hi: {
      title: 'साइबर धोखाधड़ी का संदेह होने पर क्या करें',
      description: 'शर्म या डर महसूस न करें—शांत रहकर तुरंत ये सुरक्षा कदम उठाएँ।',
      objectives: [
        'यदि गलती से OTP साझा हो गया या पैसे कट गए, तो तुरंत उठाने वाले कदम जानें।',
        'राष्ट्रीय साइबर क्राइम हेल्पलाइन 1930 और cybercrime.gov.in के बारे में जानें।',
        'कार्ड या UPI तुरंत ब्लॉक करवाने के लिए बैंक को सूचित करें।',
      ],
      steps: [
        'कॉल काटें और यदि कोई अनजान ऐप डलवाया गया हो, तो कुछ समय के लिए इंटरनेट बंद कर दें।',
        'पासबुक या कार्ड वाले आधिकारिक नंबर से तुरंत बैंक को कॉल करके कार्ड, नेट बैंकिंग या UPI ब्लॉक करवाएँ।',
        'तुरंत 1930 (राष्ट्रीय साइबर क्राइम हेल्पलाइन, भारत) पर कॉल करें—जल्दी रिपोर्ट करने से पैसे रोके जा सकते हैं।',
        'परिवार को बताएँ और लेन-देन के स्क्रीनशॉट के साथ cybercrime.gov.in पर शिकायत दर्ज करें।',
      ],
      visualExample: {
        description: 'चेकलिस्ट: 1. बैंक को कॉल कर ब्लॉक करें → 2. 1930 डायल करें → 3. cybercrime.gov.in पर रिपोर्ट करें।',
        alt: 'साइबर धोखाधड़ी के बाद के 3 कदम।',
      },
      realWorldRelevance:
        'पहले एक घंटे (गोल्डन आवर) में रिपोर्ट करने से बैंक और साइबर पुलिस को चोरी हुए पैसे होल्ड करने का सबसे अच्छा मौका मिलता है।',
      dos: [
        'तुरंत परिवार को बताएँ—इसमें आपकी कोई गलती नहीं है, ठग पेशेवर होते हैं।',
        'SMS अलर्ट, कॉल नंबर और ट्रांज़ैक्शन ID के स्क्रीनशॉट संभालकर रखें।',
      ],
      donts: [
        'शर्म या डर की वजह से चुप न रहें।',
        'पैसे वापस दिलाने का वादा करने वाले ऑनलाइन "रिकवरी एजेंट" को पैसे न दें।',
      ],
      safetyWarning:
        'अगर कोई ऑनलाइन व्यक्ति फीस लेकर पैसे वापस दिलाने की बात करे, तो वह दूसरा घोटाला है। केवल बैंक, 1930 और cybercrime.gov.in का उपयोग करें।',
      readAloud:
        'गाइड 8: धोखाधड़ी के बाद क्या करें। घबराएँ या शर्मिंदा न हों। तुरंत बैंक को कॉल करके कार्ड या UPI बंद करवाएँ, 1930 पर कॉल करें और परिवार को बताएँ।',
      quickCheck: {
        question: 'अगर किसी ठगी कॉल के बाद खाते से पैसे कट जाएं, तो सबसे पहले क्या करना चाहिए?',
        options: [
          { id: 'act-fast', label: 'तुरंत बैंक को कॉल कर कार्ड/UPI ब्लॉक करवाएँ, 1930 डायल करें और परिवार को बताएँ' },
          { id: 'hide-it', label: 'कुछ दिन इंतज़ार करें और किसी को न बताएँ' },
          { id: 'pay-recovery', label: 'पैसे वापस पाने के लिए किसी अनजान ऑनलाइन एजेंट को फीस दें' },
        ],
        correctChoiceId: 'act-fast',
        explanation:
          'बैंक और 1930 हेल्पलाइन पर तुरंत रिपोर्ट करने से ठगों के पैसे निकालने से पहले ही रकम को रोका जा सकता है।',
      },
    },
    gu: {
      title: 'સાયબર છેતરપિંડીની શંકા હોય તો શું કરવું',
      description: 'સંકોચ કે ડર ન રાખો—શાંત રહીને તરત જ આ સુરક્ષાના પગલાં લો.',
      objectives: [
        'જો ભૂલથી OTP અપાઈ ગયો હોય કે પૈસા કપાયા હોય, તો તરત શું કરવું તે જાણો.',
        'નેશનલ સાયબર ક્રાઇમ હેલ્પલાઇન 1930 અને cybercrime.gov.in વિશે જાણો.',
        'કાર્ડ અથવા UPI બ્લોક કરવા તરત બેંકને જાણ કરતા શીખો.',
      ],
      steps: [
        'કૉલ કાપો અને જો કોઈ અજાણી એપ નખાવી હોય તો થોડા સમય માટે ઇન્ટરનેટ બંધ કરો.',
        'પાસબુક કે કાર્ડ પરના નંબરથી તરત બેંકને કૉલ કરી કાર્ડ કે UPI બ્લોક કરાવો.',
        'તરત જ 1930 (નેશનલ સાયબર ક્રાઇમ હેલ્પલાઇન) પર કૉલ કરો—ઝડપી ફરિયાદથી પૈસા અટકાવી શકાય છે.',
        'પરિવારને જાણ કરો અને સ્ક્રીનશોટ તથા ટ્રાન્ઝેક્શન ID સાથે cybercrime.gov.in પર ફરિયાદ નોંધાવો.',
      ],
      visualExample: {
        description: 'ચેકલિસ્ટ: 1. બેંકને કૉલ કરી બ્લોક કરો → 2. 1930 ડાયલ કરો → 3. cybercrime.gov.in પર ફરિયાદ કરો.',
        alt: 'સાયબર છેતરપિંડી પછીના 3 તાત્કાલિક પગલાં.',
      },
      realWorldRelevance:
        'પ્રથમ કલાકમાં ફરિયાદ કરવાથી બેંક અને સાયબર પોલીસને પૈસા હોલ્ડ કરવાની સૌથી વધુ તક મળે છે.',
      dos: [
        'તરત જ પરિવારને જણાવો—આમાં તમારો કોઈ વાંક નથી, ઠગ લોકો વ્યવસાયિક હોય છે.',
        'SMS, કૉલ નંબર અને ટ્રાન્ઝેક્શન ID ના સ્ક્રીનશોટ સાચવો.',
      ],
      donts: [
        'શરમ કે ડરના કારણે ચૂપ ન રહો.',
        'પૈસા પાછા અપાવવાનો દાવો કરતા ઓનલાઇન "રિકવરી એજન્ટ" ને પૈસા ન આપો.',
      ],
      safetyWarning:
        'જો કોઈ ઓનલાઇન ફી લઈને પૈસા પાછા લાવી આપવાની વાત કરે, તો તે બીજી છેતરપિંડી છે. માત્ર બેંક, 1930 અને cybercrime.gov.in પર જ ભરોસો કરો.',
      readAloud:
        'માર્ગદર્શિકા 8: છેતરપિંડી પછી શું કરવું. ગભરાશો નહીં. તરત બેંકને કૉલ કરી કાર્ડ કે UPI બ્લોક કરાવો, 1930 પર કૉલ કરો અને પરિવારને જણાવો.',
      quickCheck: {
        question: 'જો છેતરપિંડીના કૉલ પછી ખાતામાંથી પૈસા કપાઈ જાય, તો સૌથી પહેલા શું કરવું જોઈએ?',
        options: [
          { id: 'act-fast', label: 'તરત બેંકને કૉલ કરી કાર્ડ/UPI બ્લોક કરાવો, 1930 ડાયલ કરો અને પરિવારને કહો' },
          { id: 'hide-it', label: 'થોડા દિવસ રાહ જુઓ અને કોઈને ન કહો' },
          { id: 'pay-recovery', label: 'અજાણ્યા ઓનલાઇન એજન્ટને પૈસા પાછા લાવવા ફી આપો' },
        ],
        correctChoiceId: 'act-fast',
        explanation:
          'બેંક અને 1930 હેલ્પલાઇન પર ઝડપી ફરિયાદ કરવાથી ઠગ પૈસા ઉપાડે તે પહેલાં રકમ અટકાવી શકાય છે.',
      },
    },
  },
];

export const UPI_SIMULATOR_SCENARIOS = [
  {
    id: 'upi-sim-1',
    correctChoiceId: 'refuse-pin',
    en: {
      sender: 'Fictional Buyer: "Rohan Mehta"',
      badge: 'Simulated Payment Screen',
      amount: '₹2,000',
      prompt:
        'You are selling an old dining table. Rohan sends a payment screen saying: “Enter your UPI PIN to receive ₹2,000 in your bank account.”',
      choices: [
        { id: 'refuse-pin', label: 'Stop & Refuse — PIN is never needed to receive money' },
        { id: 'enter-pin', label: 'Proceed to enter UPI PIN to get ₹2,000' },
        { id: 'ask-code', label: 'Send him your bank ATM PIN instead' },
      ],
      successTitle: 'Safe Choice! You protected your money.',
      successExplanation:
        'Receiving money never requires entering a UPI PIN. That request was actually trying to debit ₹2,000 from your account.',
      wrongTitle: 'Watch out — that would send money OUT!',
      wrongExplanation:
        'Any screen asking for your UPI PIN authorizes money leaving your account. Never enter a PIN to receive money.',
    },
    hi: {
      sender: 'काल्पनिक खरीदार: "रोहन मेहता"',
      badge: 'अभ्यास भुगतान स्क्रीन',
      amount: '₹2,000',
      prompt:
        'आप पुरानी मेज़ बेच रहे हैं। रोहन एक स्क्रीन भेजकर कहता है: "अपने खाते में ₹2,000 पाने के लिए UPI PIN डालें।"',
      choices: [
        { id: 'refuse-pin', label: 'रुकें और मना करें — पैसे पाने के लिए PIN नहीं लगता' },
        { id: 'enter-pin', label: '₹2,000 पाने के लिए UPI PIN डालें' },
        { id: 'ask-code', label: 'उसे अपना ATM PIN बता दें' },
      ],
      successTitle: 'सुरक्षित निर्णय! आपने अपने पैसे बचा लिए।',
      successExplanation:
        'पैसे प्राप्त करने के लिए कभी UPI PIN नहीं डालना पड़ता। वह स्क्रीन आपके खाते से ₹2,000 काटने की कोशिश कर रही थी।',
      wrongTitle: 'सावधान — इससे आपके पैसे कट जाते!',
      wrongExplanation:
        'UPI PIN हमेशा खाते से पैसे भेजने की अनुमति देता है। पैसे पाने के लिए कभी PIN न डालें।',
    },
    gu: {
      sender: 'કાલ્પનિક ખરીદનાર: "રોહન મહેતા"',
      badge: 'પ્રેક્ટિસ ચુકવણી સ્ક્રીન',
      amount: '₹2,000',
      prompt:
        'તમે જૂનું ટેબલ વેચી રહ્યા છો. રોહન એક સ્ક્રીન મોકલીને કહે છે: "તમારા ખાતામાં ₹2,000 મેળવવા UPI PIN દાખલ કરો."',
      choices: [
        { id: 'refuse-pin', label: 'થોભો અને ના પાડો — પૈસા મેળવવા PIN ની જરૂર નથી' },
        { id: 'enter-pin', label: '₹2,000 મેળવવા UPI PIN દાખલ કરો' },
        { id: 'ask-code', label: 'તેમને તમારો ATM PIN આપી દો' },
      ],
      successTitle: 'સુરક્ષિત નિર્ણય! તમે તમારા પૈસા બચાવી લીધા.',
      successExplanation:
        'પૈસા મેળવવા માટે ક્યારેય UPI PIN નાખવો પડતો નથી. તે સ્ક્રીન તમારા ખાતામાંથી ₹2,000 કાપવાનો પ્રયાસ કરી રહી હતી.',
      wrongTitle: 'સાવધાન — આનાથી તમારા પૈસા કપાઈ જાત!',
      wrongExplanation:
        'UPI PIN હંમેશા ખાતામાંથી પૈસા મોકલવાની મંજૂરી આપે છે. પૈસા મેળવવા ક્યારેય PIN ન નાખો.',
    },
  },
  {
    id: 'upi-sim-2',
    correctChoiceId: 'verify-name',
    en: {
      sender: 'Fictional Pharmacy: "Seva Medical Store"',
      badge: 'Simulated Shop QR Pay',
      amount: '₹350',
      prompt:
        'At a local pharmacy, you scan the counter QR code for ₹350. Your screen shows the receiver name “Unknown Personal Wallet 99”. What should you do?',
      choices: [
        { id: 'verify-name', label: 'Pause and ask the shopkeeper to confirm the exact registered name before paying' },
        { id: 'pay-blindly', label: 'Enter PIN right away without asking' },
        { id: 'share-phone', label: 'Hand your unlocked phone to a stranger nearby to pay' },
      ],
      successTitle: 'Smart habit! Always verify the receiver name.',
      successExplanation:
        'Occasionally scammers stick a fake QR sticker over a shop’s real QR code. Confirming the receiver name with the shopkeeper keeps your payment safe.',
      wrongTitle: 'Be careful before tapping Pay!',
      wrongExplanation:
        'Always verify that the displayed receiver name matches the shopkeeper, and never hand your unlocked phone to a stranger.',
    },
    hi: {
      sender: 'काल्पनिक मेडिकल स्टोर: "सेवा मेडिकल"',
      badge: 'अभ्यास दुकान QR भुगतान',
      amount: '₹350',
      prompt:
        'दुकान पर ₹350 देने के लिए आप QR कोड स्कैन करते हैं। स्क्रीन पर नाम दिखता है "Unknown Personal Wallet 99"। आप क्या करेंगे?',
      choices: [
        { id: 'verify-name', label: 'रुकें और भुगतान से पहले दुकानदार से नाम की पुष्टि करें' },
        { id: 'pay-blindly', label: 'बिना पूछे तुरंत PIN डाल दें' },
        { id: 'share-phone', label: 'अपना खुला फोन किसी अनजान व्यक्ति को दे दें' },
      ],
      successTitle: 'बहुत बढ़िया आदत! हमेशा नाम की पुष्टि करें।',
      successExplanation:
        'कभी-कभी ठग दुकान के असली QR के ऊपर अपना नकली स्टिकर चिपका देते हैं। दुकानदार से नाम पूछकर भुगतान करना सुरक्षित रहता है।',
      wrongTitle: 'भुगतान करने से पहले सावधान रहें!',
      wrongExplanation:
        'हमेशा सुनिश्चित करें कि स्क्रीन पर दिख रहा नाम दुकानदार का ही है, और अपना अनलॉक फोन किसी अनजान को न दें।',
    },
    gu: {
      sender: 'કાલ્પનિક મેડિકલ સ્ટોર: "સેવા મેડિકલ"',
      badge: 'પ્રેક્ટિસ દુકાન QR ચુકવણી',
      amount: '₹350',
      prompt:
        'દુકાને ₹350 ચૂકવવા તમે QR કોડ સ્કેન કરો છો. સ્ક્રીન પર નામ દેખાય છે "Unknown Personal Wallet 99". તમે શું કરશો?',
      choices: [
        { id: 'verify-name', label: 'થોભો અને ચુકવણી પહેલાં દુકાનદારને નામ પૂછીને ખાતરી કરો' },
        { id: 'pay-blindly', label: 'પૂછ્યા વગર તરત જ PIN નાખી દો' },
        { id: 'share-phone', label: 'તમારો ખુલ્લો ફોન બાજુમાં ઊભેલા અજાણ્યાને આપી દો' },
      ],
      successTitle: 'ઉત્તમ ટેવ! હંમેશા મેળવનારનું નામ ચકાસો.',
      successExplanation:
        'ક્યારેક ઠગ લોકો દુકાનના અસલી QR ઉપર નકલી સ્ટીકર ચોંટાડી દે છે. દુકાનદાર સાથે નામ ચકાસવું સુરક્ષિત છે.',
      wrongTitle: 'ચુકવણી કરતા પહેલાં સાવધાન રહો!',
      wrongExplanation:
        'હંમેશા ખાતરી કરો કે સ્ક્રીન પર દેખાતું નામ દુકાનદારનું જ છે અને તમારો અનલોક ફોન કોઈ અજાણ્યાને ન આપો.',
    },
  },
  {
    id: 'upi-sim-3',
    correctChoiceId: 'decline-request',
    en: {
      sender: 'Fictional Caller: "Refund Desk"',
      badge: 'Simulated Collect Request',
      amount: '₹1,250',
      prompt:
        'A notification pops up on your payment app: “Refund Desk requests ₹1,250 — Tap Accept & Enter PIN”. You did not request any payment.',
      choices: [
        { id: 'decline-request', label: 'Tap Decline and close the request' },
        { id: 'accept-pin', label: 'Tap Accept and enter PIN hoping it is a refund' },
        { id: 'call-back', label: 'Read your bank card details aloud to the caller' },
      ],
      successTitle: 'Well done! You stopped a collect-request trap.',
      successExplanation:
        'A UPI “Request” asks YOU to pay money. Real refunds arrive automatically without tapping Accept or entering a PIN.',
      wrongTitle: 'Careful — “Accept” sends your money!',
      wrongExplanation:
        'If a pop-up says someone “requests” money, tapping Accept and entering your PIN will pay them ₹1,250.',
    },
    hi: {
      sender: 'काल्पनिक कॉलर: "रिफंड डेस्क"',
      badge: 'अभ्यास कलेक्ट अनुरोध',
      amount: '₹1,250',
      prompt:
        'आपके ऐप पर संदेश आता है: "Refund Desk ने ₹1,250 का अनुरोध किया है — स्वीकार करें और PIN डालें।" आपने कोई खरीदारी नहीं की थी।',
      choices: [
        { id: 'decline-request', label: 'Decline (अस्वीकार) दबाएँ और अनुरोध बंद करें' },
        { id: 'accept-pin', label: 'रिफंड समझकर Accept और PIN डाल दें' },
        { id: 'call-back', label: 'कॉलर को अपने बैंक कार्ड के नंबर बता दें' },
      ],
      successTitle: 'शाबाश! आपने कलेक्ट-रिक्वेस्ट जाल को रोक दिया।',
      successExplanation:
        'UPI में "Request" का मतलब आपसे पैसे मांगना होता है। असली रिफंड अपने आप खाते में आता है, उसमें PIN नहीं लगता।',
      wrongTitle: 'सावधान — Accept करने से पैसे कट जाते हैं!',
      wrongExplanation:
        'यदि कोई ऐप में आपसे पैसे "Request" कर रहा है, तो Accept करके PIN डालने पर आपके ₹1,250 चले जाएंगे।',
    },
    gu: {
      sender: 'કાલ્પનિક કૉલર: "રિફંડ ડેસ્ક"',
      badge: 'પ્રેક્ટિસ કલેક્ટ રિક્વેસ્ટ',
      amount: '₹1,250',
      prompt:
        'તમારી એપ પર સૂચના આવે છે: "Refund Desk એ ₹1,250 ની વિનંતી કરી છે — Accept કરો અને PIN નાખો." તમે કોઈ ખરીદી કરી નહોતી.',
      choices: [
        { id: 'decline-request', label: 'Decline (અસ્વીકાર) દબાવો અને વિનંતી બંધ કરો' },
        { id: 'accept-pin', label: 'રિફંડ સમજીને Accept અને PIN દાખલ કરો' },
        { id: 'call-back', label: 'કૉલરને તમારા બેંક કાર્ડની વિગતો વાંચી સંભળાવો' },
      ],
      successTitle: 'ખૂબ સરસ! તમે કલેક્ટ-રિક્વેસ્ટ જાળ અટકાવી.',
      successExplanation:
        'UPI માં "Request" નો અર્થ તમારી પાસેથી પૈસા માંગવા થાય છે. સાચું રિફંડ PIN વગર આપમેળે ખાતામાં આવે છે.',
      wrongTitle: 'સાવધાન — Accept દબાવવાથી પૈસા જશે!',
      wrongExplanation:
        'જો કોઈ એપમાં પૈસાની "Request" મોકલે, તો Accept કરીને PIN નાખવાથી તમારા ₹1,250 કપાઈ જશે.',
    },
  },
  {
    id: 'upi-sim-4',
    correctChoiceId: 'check-official-app',
    en: {
      sender: 'Fictional Tenant / Friend Message',
      badge: 'Simulated Balance Check',
      amount: '₹5,000',
      prompt:
        'Someone sends you an SMS screenshot claiming “₹5,000 credited to your account”, then asks you to return ₹1,000 they sent “by mistake”.',
      choices: [
        { id: 'check-official-app', label: 'Open your official bank/UPI app directly and check actual balance first' },
        { id: 'send-1000', label: 'Believe the screenshot and send ₹1,000 immediately' },
        { id: 'tap-sms-link', label: 'Tap a link inside their SMS to check balance' },
      ],
      successTitle: 'Excellent! Never trust screenshots alone.',
      successExplanation:
        'Scammers send edited fake SMS or payment screenshots. Always open your official bank or UPI app yourself to check if money truly arrived.',
      wrongTitle: 'Hold on — screenshots can be faked!',
      wrongExplanation:
        'Anyone can edit a screenshot or send a fake SMS. Always verify your real balance inside your official bank app first.',
    },
    hi: {
      sender: 'काल्पनिक संदेश',
      badge: 'अभ्यास बैलेंस जांच',
      amount: '₹5,000',
      prompt:
        'एक अनजान व्यक्ति "आपके खाते में ₹5,000 जमा हुए" जैसा SMS स्क्रीनशॉट भेजकर कहता है कि गलती से ज़्यादा भेज दिए, ₹1,000 वापस भेजें।',
      choices: [
        { id: 'check-official-app', label: 'पहले खुद अपना आधिकारिक बैंक/UPI ऐप खोलकर असली बैलेंस जांचें' },
        { id: 'send-1000', label: 'स्क्रीनशॉट पर भरोसा करके तुरंत ₹1,000 भेज दें' },
        { id: 'tap-sms-link', label: 'उनके भेजे SMS लिंक पर क्लिक करके बैलेंस देखें' },
      ],
      successTitle: 'बहुत बढ़िया! केवल स्क्रीनशॉट पर भरोसा न करें।',
      successExplanation:
        'ठग नकली SMS या एडिट किए गए स्क्रीनशॉट भेजते हैं। हमेशा खुद अपना आधिकारिक बैंक ऐप खोलकर असली बैलेंस जांचें।',
      wrongTitle: 'रुकें — स्क्रीनशॉट नकली हो सकते हैं!',
      wrongExplanation:
        'कोई भी नकली स्क्रीनशॉट या SMS बना सकता है। बिना अपने आधिकारिक ऐप में बैलेंस देखे पैसे वापस न भेजें।',
    },
    gu: {
      sender: 'કાલ્પનિક સંદેશ',
      badge: 'પ્રેક્ટિસ બેલેન્સ તપાસ',
      amount: '₹5,000',
      prompt:
        'એક અજાણી વ્યક્તિ "તમારા ખાતામાં ₹5,000 જમા થયા" એવો SMS સ્ક્રીનશોટ મોકલીને કહે છે કે ભૂલથી વધારે મોકલાઈ ગયા, ₹1,000 પાછા મોકલો.',
      choices: [
        { id: 'check-official-app', label: 'પહેલાં જાતે તમારી સત્તાવાર બેંક/UPI એપ ખોલીને સાચું બેલેન્સ તપાસો' },
        { id: 'send-1000', label: 'સ્ક્રીનશોટ પર વિશ્વાસ કરીને તરત ₹1,000 મોકલી દો' },
        { id: 'tap-sms-link', label: 'તેમણે મોકલેલી SMS લિંક પર ક્લિક કરીને બેલેન્સ જુઓ' },
      ],
      successTitle: 'ખૂબ સરસ! માત્ર સ્ક્રીનશોટ પર વિશ્વાસ ન કરો.',
      successExplanation:
        'ઠગ લોકો નકલી SMS કે એડિટ કરેલા સ્ક્રીનશોટ મોકલે છે. હંમેશા જાતે સત્તાવાર બેંક એપમાં અસલી બેલેન્સ તપાસો.',
      wrongTitle: 'થોભો — સ્ક્રીનશોટ નકલી હોઈ શકે છે!',
      wrongExplanation:
        'કોઈપણ નકલી સ્ક્રીનશોટ બનાવી શકે છે. તમારી સત્તાવાર બેંક એપમાં પૈસા આવ્યાની ખાતરી કર્યા વગર પૈસા ન મોકલો.',
    },
  },
];

export const SCAM_CALL_SMS_SCENARIOS = [
  {
    id: 'scam-sim-1',
    kind: 'sms',
    correctChoiceId: 'ignore-official',
    en: {
      header: 'Fictional SMS Alert',
      sender: '+91-00000-22222 (Unknown)',
      message:
        '“URGENT: Your electricity connection will be disconnected tonight at 9:30 PM because last bill was not updated. Call 00000-99999 immediately.”',
      choices: [
        { id: 'ignore-official', label: 'Ignore SMS & check your electricity bill using your official utility app or paper bill number' },
        { id: 'call-urgent', label: 'Call the mobile number written in the SMS quickly' },
        { id: 'install-helper', label: 'Install any screen-sharing app they ask for' },
      ],
      successTitle: 'Great catch! You spotted an electricity disconnection scam.',
      successExplanation:
        'Scammers use late-night urgency (“tonight at 9:30 PM”) to panic people. Official electricity boards never ask you to call a random personal mobile number or install remote apps.',
      wrongTitle: 'Watch out for artificial urgency!',
      wrongExplanation:
        'Calling the number inside a threatening SMS puts you straight on the line with a scammer. Always check your official bill or utility app.',
    },
    hi: {
      header: 'काल्पनिक SMS चेतावनी',
      sender: '+91-00000-22222 (अनजान)',
      message:
        '"अति आवश्यक: पिछला बिल अपडेट न होने के कारण आज रात 9:30 बजे आपकी बिजली काट दी जाएगी। तुरंत 00000-99999 पर कॉल करें।"',
      choices: [
        { id: 'ignore-official', label: 'SMS अनदेखा करें और आधिकारिक बिजली ऐप या पुराने बिल के नंबर से जांचें' },
        { id: 'call-urgent', label: 'SMS में दिए गए मोबाइल नंबर पर तुरंत कॉल करें' },
        { id: 'install-helper', label: 'वे जो भी स्क्रीन-शेयरिंग ऐप बोलें, इंस्टॉल कर लें' },
      ],
      successTitle: 'सही पहचान! यह बिजली काटने वाला नकली घोटाला था।',
      successExplanation:
        'ठग रात में लाइन कटने का डर दिखाकर घबराहट फैलाते हैं। बिजली विभाग कभी निजी मोबाइल नंबर पर कॉल करके रिमोट ऐप नहीं डलवाता।',
      wrongTitle: 'जल्दबाज़ी वाले डर से सावधान रहें!',
      wrongExplanation:
        'धमकी भरे SMS में लिखे नंबर पर कॉल करने से आप सीधे ठग से जुड़ जाते हैं। हमेशा आधिकारिक ऐप या पेपर बिल से जांचें।',
    },
    gu: {
      header: 'કાલ્પનિક SMS ચેતવણી',
      sender: '+91-00000-22222 (અજાણ્યો)',
      message:
        '"તાત્કાલિક: છેલ્લું બિલ અપડેટ ન થવાને કારણે આજે રાત્રે 9:30 વાગ્યે તમારી વીજળી કાપી નાખવામાં આવશે. તરત 00000-99999 પર કૉલ કરો."',
      choices: [
        { id: 'ignore-official', label: 'SMS અવગણો અને સત્તાવાર વીજળી એપ અથવા કાગળના બિલના નંબરથી તપાસો' },
        { id: 'call-urgent', label: 'SMS માં લખેલા મોબાઇલ નંબર પર તરત કૉલ કરો' },
        { id: 'install-helper', label: 'તેઓ કહે તે સ્ક્રીન-શેરિંગ એપ ઇન્સ્ટોલ કરો' },
      ],
      successTitle: 'સરસ ઓળખ્યું! આ વીજળી કનેક્શન કાપવાની નકલી છેતરપિંડી હતી.',
      successExplanation:
        'ઠગ લોકો રાત્રે લાઇન કપાઈ જવાનો ડર બતાવીને ઉતાવળ કરાવે છે. વીજળી કંપની ક્યારેય અજાણ્યા મોબાઇલ નંબર પર કૉલ કરવાનું કહેતી નથી.',
      wrongTitle: 'ખોટા ડર અને ઉતાવળથી સાવધાન રહો!',
      wrongExplanation:
        'ધમકીભર્યા SMS માં લખેલા નંબર પર કૉલ કરવાથી સીધો ઠગ સાથે સંપર્ક થાય છે. હંમેશા સત્તાવાર બિલ કે એપમાં તપાસો.',
    },
  },
  {
    id: 'scam-sim-2',
    kind: 'call',
    correctChoiceId: 'hangup-tell-family',
    en: {
      header: 'Fictional Phone Call',
      sender: 'Unknown Voice Call',
      message:
        '“Hello, I am calling from Bank Head Office. Your debit card is expiring. Tell me the 6-digit OTP that just came to your phone so I can renew it.”',
      choices: [
        { id: 'hangup-tell-family', label: 'Hang up immediately — never read any OTP to a caller' },
        { id: 'share-otp', label: 'Read out the 6-digit OTP politely' },
        { id: 'give-pin', label: 'Give your ATM PIN instead of OTP' },
      ],
      successTitle: 'Safe response! You hung up on an OTP thief.',
      successExplanation:
        'Bank officials never need your OTP to renew a card. Reading out that OTP allows scammers to approve a transaction from your account.',
      wrongTitle: 'Never share an OTP or PIN on a call!',
      wrongExplanation:
        'Even if a caller knows your name or sounds polite, sharing an OTP gives them direct access to take money from your account.',
    },
    hi: {
      header: 'काल्पनिक फोन कॉल',
      sender: 'अनजान वॉइस कॉल',
      message:
        '"नमस्ते, मैं बैंक हेड ऑफिस से बोल रहा हूँ। आपका डेबिट कार्ड बंद होने वाला है। इसे चालू रखने के लिए फोन पर आया 6 अंकों का OTP बताएँ।"',
      choices: [
        { id: 'hangup-tell-family', label: 'तुरंत फोन काट दें — किसी भी कॉलर को OTP न बताएँ' },
        { id: 'share-otp', label: 'विनम्रता से 6 अंकों का OTP बता दें' },
        { id: 'give-pin', label: 'OTP की जगह अपना ATM PIN बता दें' },
      ],
      successTitle: 'सुरक्षित कदम! आपने OTP चोर का कॉल काट दिया।',
      successExplanation:
        'कार्ड रिन्यू करने के लिए बैंक कभी OTP नहीं मांगता। OTP बताने से ठग आपके खाते से पैसे निकाल लेते हैं।',
      wrongTitle: 'कॉल पर कभी OTP या PIN न बताएँ!',
      wrongExplanation:
        'भले ही कॉलर आपका नाम जानता हो या मीठी बात करे, OTP बताने से वह आपके खाते से पैसे निकाल सकता है।',
    },
    gu: {
      header: 'કાલ્પનિક ફોન કૉલ',
      sender: 'અજાણ્યો વોઇસ કૉલ',
      message:
        '"નમસ્તે, હું બેંક હેડ ઓફિસથી બોલું છું. તમારું ડેબિટ કાર્ડ બંધ થવાનું છે. તેને ચાલુ રાખવા ફોન પર આવેલો 6 અંકનો OTP જણાવો."',
      choices: [
        { id: 'hangup-tell-family', label: 'તરત જ કૉલ કાપો — કોઈપણ કૉલરને OTP ન આપો' },
        { id: 'share-otp', label: 'વિનમ્રતાથી 6 અંકનો OTP વાંચી સંભળાવો' },
        { id: 'give-pin', label: 'OTP ને બદલે તમારો ATM PIN આપી દો' },
      ],
      successTitle: 'સુરક્ષિત પ્રતિસાદ! તમે OTP ચોરનો કૉલ કાપી નાખ્યો.',
      successExplanation:
        'કાર્ડ રિન્યૂ કરવા માટે બેંક ક્યારેય OTP માંગતી નથી. OTP આપવાથી ઠગ તમારા ખાતામાંથી પૈસા ઉપાડી લે છે.',
      wrongTitle: 'કૉલ પર ક્યારેય OTP કે PIN ન જણાવો!',
      wrongExplanation:
        'ભલે કૉલર તમારું નામ જાણતો હોય કે મીઠું બોલે, OTP આપવાથી તે તમારા ખાતામાંથી પૈસા લઈ શકે છે.',
    },
  },
  {
    id: 'scam-sim-3',
    kind: 'call',
    correctChoiceId: 'refuse-app',
    en: {
      header: 'Fictional Support Call',
      sender: 'Fake Customer Support',
      message:
        '“Sir/Madam, your pension KYC form is stuck. Please open Play Store and install ‘QuickView Support’ so I can see your screen and help you.”',
      choices: [
        { id: 'refuse-app', label: 'Refuse and hang up — never install screen-sharing apps for strangers' },
        { id: 'install-screen-app', label: 'Install the screen-sharing app and give them the code' },
        { id: 'open-bank-app', label: 'Open your bank app while sharing your screen' },
      ],
      successTitle: 'Protected! Never let strangers see your phone screen.',
      successExplanation:
        'Remote screen-sharing apps let scammers watch your OTPs, passwords, and banking apps in real time.',
      wrongTitle: 'Danger! Screen-sharing gives scammers full visibility.',
      wrongExplanation:
        'Once a stranger sees your phone screen via a remote app, they can read your SMS OTPs and steal banking access.',
    },
    hi: {
      header: 'काल्पनिक सहायता कॉल',
      sender: 'नकली कस्टमर सपोर्ट',
      message:
        '"सर/मैडम, आपका पेंशन KYC फॉर्म अटक गया है। कृपया Play Store से ‘QuickView Support’ ऐप डालें ताकि मैं आपकी स्क्रीन देखकर मदद कर सकूँ।"',
      choices: [
        { id: 'refuse-app', label: 'मना करें और कॉल काट दें — अनजान लोगों के लिए स्क्रीन-शेयरिंग ऐप न डालें' },
        { id: 'install-screen-app', label: 'ऐप इंस्टॉल करके उन्हें कोड बता दें' },
        { id: 'open-bank-app', label: 'स्क्रीन शेयर करते हुए अपना बैंक ऐप खोलें' },
      ],
      successTitle: 'बहुत बढ़िया! अनजान लोगों को अपनी स्क्रीन न दिखाएँ।',
      successExplanation:
        'रिमोट स्क्रीन-शेयरिंग ऐप से ठग आपके फोन पर आने वाले OTP और बैंक ऐप को सीधे देख सकते हैं।',
      wrongTitle: 'खतरा! स्क्रीन-शेयरिंग से ठग सब कुछ देख सकते हैं।',
      wrongExplanation:
        'जब कोई अनजान रिमोट ऐप से आपकी स्क्रीन देखता है, तो वह आपके SMS OTP पढ़कर पैसे चुरा सकता है।',
    },
    gu: {
      header: 'કાલ્પનિક સપોર્ટ કૉલ',
      sender: 'નકલી કસ્ટમર સપોર્ટ',
      message:
        '"સર/મેડમ, તમારું પેન્શન KYC ફોર્મ અટકી ગયું છે. કૃપા કરીને Play Store માંથી ‘QuickView Support’ એપ ઇન્સ્ટોલ કરો જેથી હું તમારી સ્ક્રીન જોઈને મદદ કરી શકું."',
      choices: [
        { id: 'refuse-app', label: 'ના પાડો અને કૉલ કાપો — અજાણ્યા માટે સ્ક્રીન-શેરિંગ એપ ન નાખો' },
        { id: 'install-screen-app', label: 'સ્ક્રીન-શેરિંગ એપ નાખીને તેમને કોડ આપી દો' },
        { id: 'open-bank-app', label: 'સ્ક્રીન શેર કરીને તમારી બેંક એપ ખોલો' },
      ],
      successTitle: 'સુરક્ષિત! અજાણ્યા લોકોને ક્યારેય તમારી સ્ક્રીન ન બતાવો.',
      successExplanation:
        'રિમોટ સ્ક્રીન-શેરિંગ એપથી ઠગ લોકો તમારા OTP, પાસવર્ડ અને બેંક એપ સીધા જોઈ શકે છે.',
      wrongTitle: 'જોખમ! સ્ક્રીન-શેરિંગથી ઠગ બધું જ જોઈ શકે છે.',
      wrongExplanation:
        'એકવાર અજાણ્યો વ્યક્તિ રિમોટ એપથી તમારી સ્ક્રીન જુએ, તો તે તમારા SMS OTP વાંચીને ખાતું ખાલી કરી શકે છે.',
    },
  },
  {
    id: 'scam-sim-4',
    kind: 'sms',
    correctChoiceId: 'delete-ignore',
    en: {
      header: 'Fictional Prize SMS',
      sender: 'Unknown Sender',
      message:
        '“Congratulations! You won ₹25,00,000 in a Senior Citizen Lucky Draw! Pay a small ₹999 processing fee to claim your prize today.”',
      choices: [
        { id: 'delete-ignore', label: 'Delete and ignore — genuine prizes never ask you to pay a fee first' },
        { id: 'pay-999', label: 'Pay ₹999 to unlock the ₹25,00,000 prize' },
        { id: 'send-aadhaar', label: 'Send a photo of your Aadhaar and bank passbook' },
      ],
      successTitle: 'Right decision! Lottery fee scams are very common.',
      successExplanation:
        'You cannot win a lottery you never entered, and real prizes never ask you to send money first.',
      wrongTitle: 'Do not pay fees for fake prizes!',
      wrongExplanation:
        'Scammers ask for a “small fee” first, then invent taxes and extra charges until you lose much more.',
    },
    hi: {
      header: 'काल्पनिक इनाम संदेश',
      sender: 'अनजान नंबर',
      message:
        '"बधाई हो! आपने वरिष्ठ नागरिक लकी ड्रॉ में ₹25,00,000 जीते हैं! इनाम पाने के लिए आज ही केवल ₹999 प्रोसेसिंग फीस जमा करें।"',
      choices: [
        { id: 'delete-ignore', label: 'संदेश हटाएँ — असली इनाम के लिए पहले पैसे नहीं देने पड़ते' },
        { id: 'pay-999', label: '₹25,00,000 पाने के लिए ₹999 भेज दें' },
        { id: 'send-aadhaar', label: 'अपने आधार कार्ड और पासबुक की फोटो भेज दें' },
      ],
      successTitle: 'सही निर्णय! नकली लॉटरी फीस ठगी से बचे।',
      successExplanation:
        'जिस प्रतियोगिता में आपने भाग ही नहीं लिया उसमें इनाम नहीं निकल सकता, और असली इनाम में पहले फीस नहीं ली जाती।',
      wrongTitle: 'नकली इनाम के लिए पैसे न भेजें!',
      wrongExplanation:
        'ठग पहले छोटी फीस मांगते हैं और फिर टैक्स व अन्य बहानों से और पैसे ऐंठते रहते हैं।',
    },
    gu: {
      header: 'કાલ્પનિક ઇનામ સંદેશ',
      sender: 'અજાણ્યો મોકલનાર',
      message:
        '"અભિનંદન! તમે સીનિયર સિટીઝન લકી ડ્રોમાં ₹25,00,000 જીત્યા છો! તમારું ઇનામ મેળવવા આજે જ ફક્ત ₹999 પ્રોસેસિંગ ફી ભરો."',
      choices: [
        { id: 'delete-ignore', label: 'ડિલીટ કરો અને અવગણો — સાચા ઇનામમાં પહેલાં પૈસા ભરવા પડતા નથી' },
        { id: 'pay-999', label: '₹25,00,000 મેળવવા ₹999 ચૂકવી દો' },
        { id: 'send-aadhaar', label: 'તમારા આધાર કાર્ડ અને પાસબુકનો ફોટો મોકલો' },
      ],
      successTitle: 'સાચો નિર્ણય! લોટરી ફી છેતરપિંડીથી બચ્યા.',
      successExplanation:
        'જે હરીફાઈમાં તમે ભાગ જ ન લીધો હોય તેમાં ઇનામ ન લાગે, અને સાચા ઇનામ માટે પહેલાં ફી માંગવામાં આવતી નથી.',
      wrongTitle: 'નકલી ઇનામ માટે ફી ન ભરો!',
      wrongExplanation:
        'ઠગ લોકો પહેલાં નાની ફી માંગે છે અને પછી ટેક્સ વગેરેના નામે વધુ પૈસા પડાવે છે.',
    },
  },
];

export const WHATSAPP_PRACTICE_TASKS = [
  {
    id: 'wa-task-1',
    correctButton: 'mic',
    en: {
      title: 'Task 1: Send a Voice Note to Family',
      instruction:
        'Typing feels small on screen. In this Practice Mode chat with your saved contact “Son Aarav”, tap the Microphone button to send a voice greeting.',
      contactName: 'Son Aarav (Saved Contact)',
      contactStatus: 'Trusted Family Member',
      incomingMsg: '“Good morning Mom & Dad! Let me know once you reach home safely.”',
      successMsg: 'Voice Note Sent (Practice)! Holding or tapping the microphone makes messaging family effortless.',
      wrongMsg: 'That button does something else. Look for the green Microphone button at the bottom right.',
    },
    hi: {
      title: 'अभ्यास 1: परिवार को वॉइस नोट भेजें',
      instruction:
        'स्क्रीन पर टाइप करना मुश्किल लगे तो बोलकर संदेश भेजें। अपने सेव किए संपर्क "बेटा आरव" की इस अभ्यास चैट में माइक (Microphone) बटन दबाएँ।',
      contactName: 'बेटा आरव (सेव किया संपर्क)',
      contactStatus: 'भरोसेमंद परिवार सदस्य',
      incomingMsg: '"सुप्रभात मम्मी-पापा! घर सुरक्षित पहुँचकर मुझे बताइएगा।"',
      successMsg: 'वॉइस नोट भेजा गया (अभ्यास)! माइक बटन से परिवार को बोलकर संदेश भेजना बहुत आसान होता है।',
      wrongMsg: 'यह दूसरा बटन है। नीचे दाईं ओर हरा माइक (Microphone) बटन चुनें।',
    },
    gu: {
      title: 'કાર્ય 1: પરિવારને વોઇસ નોટ મોકલો',
      instruction:
        'સ્ક્રીન પર ટાઇપ કરવું અઘરું લાગે તો બોલીને સંદેશ મોકલો. તમારા સેવ કરેલા સંપર્ક "દીકરો આરવ" ની આ પ્રેક્ટિસ ચેટમાં માઇક (Microphone) બટન દબાવો.',
      contactName: 'દીકરો આરવ (સેવ કરેલ સંપર્ક)',
      contactStatus: 'વિશ્વાસુ પરિવાર સભ્ય',
      incomingMsg: '"શુભ સવાર મમ્મી-પપ્પા! ઘરે સુરક્ષિત પહોંચીને મને જણાવજો."',
      successMsg: 'વોઇસ નોટ મોકલાઈ ગઈ (પ્રેક્ટિસ)! માઇક બટનથી પરિવારને બોલીને સંદેશ મોકલવો ખૂબ સરળ છે.',
      wrongMsg: 'આ બીજું બટન છે. નીચે જમણી બાજુ લીલું માઇક (Microphone) બટન દબાવો.',
    },
  },
  {
    id: 'wa-task-2',
    correctButton: 'end-call',
    en: {
      title: 'Task 2: Safely End a Video Call',
      instruction:
        'You finished talking with your granddaughter on a video call. Tap the clear Red Hang-Up button to end the call properly.',
      contactName: 'Granddaughter Ananya',
      contactStatus: 'Practice Video Call Active',
      incomingMsg: '“Bye Dadi! Talk to you tomorrow!”',
      successMsg: 'Call Ended Safely (Practice)! Always tap the red phone button so the camera and microphone turn off completely.',
      wrongMsg: 'Try the Red Hang-Up button with the phone icon to end the call.',
    },
    hi: {
      title: 'अभ्यास 2: वीडियो कॉल सुरक्षित रूप से समाप्त करें',
      instruction:
        'पोती से वीडियो कॉल पर बात पूरी हो गई है। कॉल पूरी तरह बंद करने के लिए लाल Hang-Up (फोन काटने वाला) बटन दबाएँ।',
      contactName: 'पोती अनन्या',
      contactStatus: 'अभ्यास वीडियो कॉल चालू',
      incomingMsg: '"बाय दादी! कल फिर बात करेंगे!"',
      successMsg: 'कॉल सुरक्षित रूप से समाप्त हुआ (अभ्यास)! कॉल काटने के लिए हमेशा लाल बटन दबाएँ ताकि कैमरा और माइक बंद हो जाएँ।',
      wrongMsg: 'कॉल समाप्त करने के लिए लाल फोन वाला Hang-Up बटन दबाएँ।',
    },
    gu: {
      title: 'કાર્ય 2: વિડિઓ કૉલ સુરક્ષિત રીતે બંધ કરો',
      instruction:
        'પૌત્રી સાથે વિડિઓ કૉલ પર વાત પૂરી થઈ ગઈ છે. કૉલ બંધ કરવા માટે લાલ Hang-Up બટન દબાવો.',
      contactName: 'પૌત્રી અનન્યા',
      contactStatus: 'પ્રેક્ટિસ વિડિઓ કૉલ ચાલુ',
      incomingMsg: '"બાય દાદી! કાલે ફરી વાત કરીશું!"',
      successMsg: 'કૉલ સુરક્ષિત રીતે પૂરો થયો (પ્રેક્ટિસ)! કેમેરા અને માઇક બંધ થાય તે માટે હંમેશા લાલ બટન દબાવો.',
      wrongMsg: 'કૉલ પૂરો કરવા માટે લાલ ફોન વાળું Hang-Up બટન દબાવો.',
    },
  },
  {
    id: 'wa-task-3',
    correctButton: 'block-report',
    en: {
      title: 'Task 3: Block & Report a Suspicious Unknown Message',
      instruction:
        'An unsaved international number sends a link promising “Free Senior Pension Bonus”. Choose the safest action below.',
      contactName: '+00-999-000-123 (Unsaved)',
      contactStatus: 'Unknown Sender Warning',
      incomingMsg: '“Claim ₹15,000 Senior Bonus NOW! Click http://example-bonus-fake.invalid”',
      successMsg: 'Blocked & Reported (Practice)! Never click links from unknown senders—blocking stops future spam.',
      wrongMsg: 'Never open unknown links or reply to scammers. Choose “Block & Report” to stay safe.',
    },
    hi: {
      title: 'अभ्यास 3: संदिग्ध अनजान संदेश को ब्लॉक और रिपोर्ट करें',
      instruction:
        'एक अनजान विदेशी नंबर से "मुफ्त वरिष्ठ पेंशन बोनस" का लिंक आया है। नीचे से सबसे सुरक्षित विकल्प चुनें।',
      contactName: '+00-999-000-123 (अनजान)',
      contactStatus: 'अनजान प्रेषक चेतावनी',
      incomingMsg: '"अभी ₹15,000 वरिष्ठ बोनस पाएँ! क्लिक करें http://example-bonus-fake.invalid"',
      successMsg: 'ब्लॉक और रिपोर्ट किया गया (अभ्यास)! अनजान लिंक पर कभी क्लिक न करें—ब्लॉक करने से आगे ऐसे संदेश रुक जाते हैं।',
      wrongMsg: 'अनजान लिंक कभी न खोलें और न जवाब दें। सुरक्षित रहने के लिए "Block & Report" चुनें।',
    },
    gu: {
      title: 'કાર્ય 3: શંકાસ્પદ અજાણ્યા સંદેશને Block અને Report કરો',
      instruction:
        'એક અજાણ્યા વિદેશી નંબર પરથી "મફત પેન્શન બોનસ" ની લિંક આવી છે. નીચેથી સૌથી સુરક્ષિત પગલું પસંદ કરો.',
      contactName: '+00-999-000-123 (અજાણ્યો)',
      contactStatus: 'અજાણ્યા મોકલનારની ચેતવણી',
      incomingMsg: '"હમણાં ₹15,000 સીનિયર બોનસ મેળવો! ક્લિક કરો http://example-bonus-fake.invalid"',
      successMsg: 'બ્લોક અને રિપોર્ટ કર્યું (પ્રેક્ટિસ)! અજાણી લિંક પર ક્યારેય ક્લિક ન કરો—બ્લોક કરવાથી સ્પેમ બંધ થાય છે.',
      wrongMsg: 'અજાણી લિંક ક્યારેય ન ખોલો અને જવાબ ન આપો. સુરક્ષિત રહેવા "Block & Report" પસંદ કરો.',
    },
  },
];

export const ELDERLY_QUIZ_QUESTIONS = [
  {
    id: 'eq-1',
    lessonId: 'elderly-upi-04',
    correctChoiceId: 'only-send',
    en: {
      q: 'When should you enter your UPI PIN?',
      options: [
        { id: 'only-send', label: 'Only when YOU want to send money from your account' },
        { id: 'to-receive', label: 'Whenever someone wants to send you money or a refund' },
        { id: 'for-kyc', label: 'When a caller asks for it to update bank KYC' },
      ],
      explanation: 'A UPI PIN is only for authorizing outgoing payments—never to receive money or update KYC.',
    },
    hi: {
      q: 'आपको अपना UPI PIN कब डालना चाहिए?',
      options: [
        { id: 'only-send', label: 'केवल तब जब आप अपने खाते से पैसे भेजना चाहते हों' },
        { id: 'to-receive', label: 'जब कोई आपको पैसे या रिफंड भेज रहा हो' },
        { id: 'for-kyc', label: 'जब कोई कॉलर बैंक KYC के लिए मांगे' },
      ],
      explanation: 'UPI PIN केवल खाते से पैसे भेजने की अनुमति देता है—पैसे पाने या KYC के लिए कभी नहीं।',
    },
    gu: {
      q: 'તમારે તમારો UPI PIN ક્યારે દાખલ કરવો જોઈએ?',
      options: [
        { id: 'only-send', label: 'ફક્ત ત્યારે જ જ્યારે તમે તમારા ખાતામાંથી પૈસા મોકલવા માંગતા હોવ' },
        { id: 'to-receive', label: 'જ્યારે કોઈ તમને પૈસા કે રિફંડ મોકલતું હોય' },
        { id: 'for-kyc', label: 'જ્યારે કોઈ કૉલર બેંક KYC માટે માંગે' },
      ],
      explanation: 'UPI PIN ફક્ત તમારા ખાતામાંથી પૈસા મોકલવા માટે જ હોય છે—પૈસા મેળવવા કે KYC માટે ક્યારેય નહીં.',
    },
  },
  {
    id: 'eq-2',
    lessonId: 'elderly-otp-kyc-05',
    correctChoiceId: 'never-share',
    en: {
      q: 'A polite caller claims to be your bank manager and asks for the 6-digit OTP sent to your phone. What should you do?',
      options: [
        { id: 'never-share', label: 'Never share the OTP and hang up immediately' },
        { id: 'share-if-polite', label: 'Share it because they knew your full name' },
        { id: 'share-half', label: 'Tell them only the first 3 digits' },
      ],
      explanation: 'Scammers often know basic names from leaked lists. Real bank managers never ask for your OTP.',
    },
    hi: {
      q: 'एक विनम्र कॉलर खुद को बैंक मैनेजर बताकर आपके फोन पर आया 6 अंकों का OTP मांगता है। आप क्या करेंगे?',
      options: [
        { id: 'never-share', label: 'OTP कभी न बताएँ और तुरंत फोन काट दें' },
        { id: 'share-if-polite', label: 'चूंकि वह आपका नाम जानते हैं, इसलिए बता दें' },
        { id: 'share-half', label: 'केवल शुरुआती 3 अंक बता दें' },
      ],
      explanation: 'ठगों के पास आपका नाम हो सकता है। असली बैंक मैनेजर कभी भी OTP नहीं मांगते।',
    },
    gu: {
      q: 'એક નમ્ર કૉલર પોતાને બેંક મેનેજર જણાવીને તમારા ફોન પર આવેલો 6 અંકનો OTP માંગે છે. તમે શું કરશો?',
      options: [
        { id: 'never-share', label: 'OTP ક્યારેય ન આપો અને તરત જ કૉલ કાપી નાખો' },
        { id: 'share-if-polite', label: 'તેઓ તમારું નામ જાણે છે એટલે જણાવી દો' },
        { id: 'share-half', label: 'માત્ર પહેલા 3 અંક જણાવી દો' },
      ],
      explanation: 'ઠગ લોકો પાસે તમારું નામ હોઈ શકે છે. સાચા બેંક મેનેજર ક્યારેય OTP માંગતા નથી.',
    },
  },
  {
    id: 'eq-3',
    lessonId: 'elderly-fake-calls-06',
    correctChoiceId: 'fake-digital-arrest',
    en: {
      q: 'What is true about “digital arrest” video calls where someone in a police uniform demands money?',
      options: [
        { id: 'fake-digital-arrest', label: 'There is no “digital arrest” in law—it is always a scam; hang up and tell family' },
        { id: 'stay-on-video', label: 'You must stay on video call until you pay a fine' },
        { id: 'hide-from-family', label: 'You must keep it secret from your children' },
      ],
      explanation: 'Law enforcement never conducts arrests over video calls or demands online money transfers.',
    },
    hi: {
      q: 'वीडियो कॉल पर पुलिस वर्दी में "डिजिटल अरेस्ट" की धमकी देकर पैसे मांगने के बारे में क्या सच है?',
      options: [
        { id: 'fake-digital-arrest', label: 'कानून में कोई "डिजिटल अरेस्ट" नहीं होता—यह हमेशा ठगी है; कॉल काटकर परिवार को बताएँ' },
        { id: 'stay-on-video', label: 'जुर्माना भरने तक वीडियो कॉल पर बने रहना ज़रूरी है' },
        { id: 'hide-from-family', label: 'इसे अपने बच्चों से छिपाना चाहिए' },
      ],
      explanation: 'असली पुलिस कभी वीडियो कॉल पर गिरफ्तारी नहीं करती और न ही ऑनलाइन पैसे मांगती है।',
    },
    gu: {
      q: 'વિડિઓ કૉલ પર પોલીસ યુનિફોર્મમાં "ડિજિટલ અરેસ્ટ" ની ધમકી આપી પૈસા માંગવા વિશે શું સાચું છે?',
      options: [
        { id: 'fake-digital-arrest', label: 'કાયદામાં કોઈ "ડિજિટલ અરેસ્ટ" નથી—આ હંમેશા ઠગાઈ છે; કૉલ કાપી પરિવારને કહો' },
        { id: 'stay-on-video', label: 'દંડ ન ભરાય ત્યાં સુધી વિડિઓ કૉલ ચાલુ રાખવો પડે છે' },
        { id: 'hide-from-family', label: 'આ વાત બાળકોથી છુપાવવી જોઈએ' },
      ],
      explanation: 'સાચી પોલીસ ક્યારેય વિડિઓ કૉલ પર ધરપકડ કરતી નથી કે ઓનલાઇન પૈસા માંગતી નથી.',
    },
  },
  {
    id: 'eq-4',
    lessonId: 'elderly-search-misinfo-03',
    correctChoiceId: 'official-passbook',
    en: {
      q: 'Which is the safest source for your bank’s customer care phone number?',
      options: [
        { id: 'official-passbook', label: 'Printed on your bank passbook, debit card, or official bank app' },
        { id: 'sponsored-ad', label: 'The top “Sponsored” ad on a search engine' },
        { id: 'random-sms', label: 'A phone number inside an unknown urgent SMS' },
      ],
      explanation: 'Scammers frequently place fake customer care numbers inside search engine ads and urgent SMS alerts.',
    },
    hi: {
      q: 'बैंक का कस्टमर केयर नंबर पाने का सबसे सुरक्षित तरीका कौन-सा है?',
      options: [
        { id: 'official-passbook', label: 'बैंक पासबुक, डेबिट कार्ड या आधिकारिक बैंक ऐप पर लिखा नंबर' },
        { id: 'sponsored-ad', label: 'इंटरनेट खोज में सबसे ऊपर दिखने वाला "Sponsored" विज्ञापन' },
        { id: 'random-sms', label: 'किसी अनजान धमकी भरे SMS में लिखा नंबर' },
      ],
      explanation: 'ठग अक्सर सर्च विज्ञापनों और नकली SMS में फर्जी कस्टमर केयर नंबर डाल देते हैं।',
    },
    gu: {
      q: 'બેંકનો કસ્ટમર કેર નંબર મેળવવાની સૌથી સુરક્ષિત રીત કઈ છે?',
      options: [
        { id: 'official-passbook', label: 'બેંક પાસબુક, ડેબિટ કાર્ડ અથવા સત્તાવાર બેંક એપમાં આપેલ નંબર' },
        { id: 'sponsored-ad', label: 'સર્ચ એન્જિનમાં સૌથી ઉપર દેખાતી "Sponsored" જાહેરાત' },
        { id: 'random-sms', label: 'કોઈ અજાણ્યા તાત્કાલિક SMS માં લખેલો નંબર' },
      ],
      explanation: 'ઠગ લોકો ઘણીવાર સર્ચ જાહેરાતો અને નકલી SMS માં ખોટા કસ્ટમર કેર નંબર મૂકે છે.',
    },
  },
  {
    id: 'eq-5',
    lessonId: 'elderly-fake-calls-06',
    correctChoiceId: 'refuse-remote',
    en: {
      q: 'Why should you never install a remote screen-sharing app on a stranger’s advice?',
      options: [
        { id: 'refuse-remote', label: 'It lets the stranger view your screen, OTPs, and banking apps' },
        { id: 'helps-battery', label: 'It drains your phone battery slightly faster' },
        { id: 'makes-text-small', label: 'It only changes your wallpaper' },
      ],
      explanation: 'Remote screen-sharing tools show everything on your phone to the caller, allowing them to steal OTPs and money.',
    },
    hi: {
      q: 'अनजान व्यक्ति के कहने पर रिमोट स्क्रीन-शेयरिंग ऐप इंस्टॉल क्यों नहीं करना चाहिए?',
      options: [
        { id: 'refuse-remote', label: 'इससे अनजान व्यक्ति आपकी स्क्रीन, OTP और बैंक ऐप देख सकता है' },
        { id: 'helps-battery', label: 'इससे केवल बैटरी थोड़ी जल्दी खत्म होती है' },
        { id: 'makes-text-small', label: 'इससे केवल वॉलपेपर बदलता है' },
      ],
      explanation: 'रिमोट ऐप से कॉलर को आपके फोन पर दिखने वाला हर OTP और पासवर्ड साफ दिखाई देता है।',
    },
    gu: {
      q: 'અજાણ્યા વ્યક્તિના કહેવાથી રિમોટ સ્ક્રીન-શેરિંગ એપ કેમ ઇન્સ્ટોલ ન કરવી જોઈએ?',
      options: [
        { id: 'refuse-remote', label: 'તેનાથી અજાણ્યો વ્યક્તિ તમારી સ્ક્રીન, OTP અને બેંક એપ જોઈ શકે છે' },
        { id: 'helps-battery', label: 'તેનાથી ફક્ત બેટરી થોડી જલ્દી પૂરી થાય છે' },
        { id: 'makes-text-small', label: 'તેનાથી ફક્ત વોલપેપર બદલાય છે' },
      ],
      explanation: 'રિમોટ એપથી કૉલર તમારા ફોન પર આવતા દરેક OTP અને બેંક વિગતો લાઈવ જોઈ શકે છે.',
    },
  },
  {
    id: 'eq-6',
    lessonId: 'elderly-calls-whatsapp-02',
    correctChoiceId: 'verify-old-number',
    en: {
      q: 'An unknown WhatsApp number with your friend’s photo says they are in a hospital emergency and need money immediately. What is safest?',
      options: [
        { id: 'verify-old-number', label: 'Call your friend on their original saved number first to verify' },
        { id: 'transfer-immediately', label: 'Transfer the money without calling so you look helpful' },
        { id: 'reply-with-pin', label: 'Reply asking where to send your ATM PIN' },
      ],
      explanation: 'Anyone can save a photo from social media and put it on a new WhatsApp number. A quick call to the saved number stops impersonation.',
    },
    hi: {
      q: 'आपके दोस्त की फोटो लगे एक नए अनजान व्हाट्सएप नंबर से अस्पताल के लिए तुरंत पैसे मांगे जाते हैं। सबसे सुरक्षित क्या है?',
      options: [
        { id: 'verify-old-number', label: 'पहले दोस्त के पुराने सेव किए नंबर पर कॉल करके पुष्टि करें' },
        { id: 'transfer-immediately', label: 'बिना कॉल किए तुरंत पैसे भेज दें' },
        { id: 'reply-with-pin', label: 'अपना ATM PIN भेजने के बारे में पूछें' },
      ],
      explanation: 'कोई भी किसी की फोटो लगाकर नया नंबर चला सकता है। पुराने सेव नंबर पर एक कॉल सारी सच्चाई सामने ला देती है।',
    },
    gu: {
      q: 'તમારા મિત્રનો ફોટો રાખીને એક નવા અજાણ્યા વોટ્સએપ નંબરથી હોસ્પિટલ માટે તાત્કાલિક પૈસા માંગવામાં આવે છે. સૌથી સુરક્ષિત શું છે?',
      options: [
        { id: 'verify-old-number', label: 'પહેલાં મિત્રના જૂના સેવ કરેલા નંબર પર કૉલ કરીને ખાતરી કરો' },
        { id: 'transfer-immediately', label: 'કૉલ કર્યા વગર તરત જ પૈસા મોકલી દો' },
        { id: 'reply-with-pin', label: 'ATM PIN ક્યાં મોકલવો તે પૂછો' },
      ],
      explanation: 'કોઈપણ વ્યક્તિ બીજાનો ફોટો નવા નંબર પર મૂકી શકે છે. જૂના સેવ કરેલા નંબર પર એક કૉલ સાચી હકીકત જણાવે છે.',
    },
  },
  {
    id: 'eq-7',
    lessonId: 'elderly-services-07',
    correctChoiceId: 'gov-in-check',
    en: {
      q: 'Which web address ending indicates an official Indian government portal?',
      options: [
        { id: 'gov-in-check', label: '.gov.in or .nic.in' },
        { id: 'apk-download', label: 'A WhatsApp “.apk” file' },
        { id: 'free-prize-xyz', label: '.free-bonus-claim.xyz' },
      ],
      explanation: 'Official Indian government portals use .gov.in or .nic.in domains and never distribute government apps as WhatsApp APK files.',
    },
    hi: {
      q: 'आधिकारिक भारतीय सरकारी वेबसाइट के पते के अंत में क्या लिखा होता है?',
      options: [
        { id: 'gov-in-check', label: '.gov.in या .nic.in' },
        { id: 'apk-download', label: 'व्हाट्सएप की ".apk" फाइल' },
        { id: 'free-prize-xyz', label: '.free-bonus-claim.xyz' },
      ],
      explanation: 'आधिकारिक सरकारी पोर्टल .gov.in या .nic.in पर समाप्त होते हैं और कभी व्हाट्सएप APK फाइल नहीं भेजते।',
    },
    gu: {
      q: 'સત્તાવાર ભારતીય સરકારી વેબસાઇટના સરનામાના અંતે શું હોય છે?',
      options: [
        { id: 'gov-in-check', label: '.gov.in અથવા .nic.in' },
        { id: 'apk-download', label: 'વોટ્સએપની ".apk" ફાઇલ' },
        { id: 'free-prize-xyz', label: '.free-bonus-claim.xyz' },
      ],
      explanation: 'સત્તાવાર સરકારી વેબસાઇટ .gov.in અથવા .nic.in પર પૂરી થાય છે અને ક્યારેય વોટ્સએપ APK ફાઇલ મોકલતી નથી.',
    },
  },
  {
    id: 'eq-8',
    lessonId: 'elderly-fraud-action-08',
    correctChoiceId: 'dial-1930',
    en: {
      q: 'If you suspect financial cyber fraud in India, which national helpline number should you call immediately along with your bank?',
      options: [
        { id: 'dial-1930', label: '1930 (and file a report at cybercrime.gov.in)' },
        { id: 'pay-agent', label: 'An online recovery agent charging ₹2,000' },
        { id: 'wait-month', label: 'Wait a month before telling anyone' },
      ],
      explanation: 'Dialing 1930 quickly and notifying your bank helps freeze the stolen money before it can be withdrawn.',
    },
    hi: {
      q: 'भारत में वित्तीय साइबर धोखाधड़ी होने पर बैंक के साथ किस राष्ट्रीय हेल्पलाइन नंबर पर तुरंत कॉल करना चाहिए?',
      options: [
        { id: 'dial-1930', label: '1930 (और cybercrime.gov.in पर शिकायत दर्ज करें)' },
        { id: 'pay-agent', label: '₹2,000 लेने वाला ऑनलाइन रिकवरी एजेंट' },
        { id: 'wait-month', label: 'किसी को बताए बिना एक महीने इंतज़ार करें' },
      ],
      explanation: 'तुरंत 1930 पर कॉल करने और बैंक को सूचित करने से ठगों के पैसे निकालने से पहले ही रकम को रोका जा सकता है।',
    },
    gu: {
      q: 'ભારતમાં નાણાકીય સાયબર છેતરપિંડી થાય ત્યારે બેંકની સાથે કયા રાષ્ટ્રીય હેલ્પલાઇન નંબર પર તરત કૉલ કરવો જોઈએ?',
      options: [
        { id: 'dial-1930', label: '1930 (અને cybercrime.gov.in પર ફરિયાદ નોંધાવો)' },
        { id: 'pay-agent', label: '₹2,000 લેતો ઓનલાઇન રિકવરી એજન્ટ' },
        { id: 'wait-month', label: 'કોઈને કહ્યા વગર એક મહિનો રાહ જુઓ' },
      ],
      explanation: 'તરત 1930 પર કૉલ કરવાથી અને બેંકને જાણ કરવાથી ઠગ પૈસા ઉપાડે તે પહેલાં ખાતું કે રકમ ફ્રીઝ કરી શકાય છે.',
    },
  },
];

export const ELDERLY_EMERGENCY_STEPS = [
  {
    number: 1,
    icon: 'PhoneOff',
    en: {
      title: 'Stop & Disconnect',
      desc: 'Hang up on the suspicious caller immediately. If you installed any remote app they asked for, turn off Wi-Fi/mobile data or switch off the phone briefly.',
    },
    hi: {
      title: 'रुकें और कॉल काटें',
      desc: 'संदिग्ध कॉलर का फोन तुरंत काट दें। यदि कोई रिमोट ऐप इंस्टॉल किया हो, तो कुछ देर के लिए इंटरनेट बंद कर दें।',
    },
    gu: {
      title: 'થોભો અને કૉલ કાપો',
      desc: 'શંકાસ્પદ કૉલરનો ફોન તરત જ કાપી નાખો. જો કોઈ રિમોટ એપ ઇન્સ્ટોલ કરી હોય, તો થોડા સમય માટે ઇન્ટરનેટ બંધ કરો.',
    },
  },
  {
    number: 2,
    icon: 'ShieldAlert',
    en: {
      title: 'Call Your Bank & Dial 1930',
      desc: 'Call your bank’s official passbook/card helpline to freeze your card or UPI, and dial 1930 (National Cyber Crime Helpline) right away.',
    },
    hi: {
      title: 'बैंक को कॉल करें और 1930 डायल करें',
      desc: 'पासबुक या कार्ड वाले नंबर से तुरंत बैंक को कॉल कर कार्ड/UPI ब्लॉक करवाएँ और राष्ट्रीय हेल्पलाइन 1930 डायल करें।',
    },
    gu: {
      title: 'બેંકને કૉલ કરો અને 1930 ડાયલ કરો',
      desc: 'પાસબુક કે કાર્ડ પરના નંબરથી બેંકને કૉલ કરી કાર્ડ/UPI બ્લોક કરાવો અને તરત 1930 હેલ્પલાઇન ડાયલ કરો.',
    },
  },
  {
    number: 3,
    icon: 'FileCheck2',
    en: {
      title: 'Tell Family & Report Online',
      desc: 'Speak to a trusted family member without hesitation, save SMS/screenshot evidence, and submit a report at cybercrime.gov.in.',
    },
    hi: {
      title: 'परिवार को बताएँ और ऑनलाइन रिपोर्ट करें',
      desc: 'बिना झिझक परिवार के सदस्य से बात करें, SMS/स्क्रीनशॉट संभालें और cybercrime.gov.in पर शिकायत दर्ज करें।',
    },
    gu: {
      title: 'પરિવારને કહો અને ઓનલાઇન ફરિયાદ કરો',
      desc: 'સંકોચ રાખ્યા વગર પરિવારના સભ્યને વાત કરો, SMS/સ્ક્રીનશોટ સાચવો અને cybercrime.gov.in પર ફરિયાદ નોંધાવો.',
    },
  },
];
