// Each row keeps a learner-facing message beside its Hindi and Gujarati equivalents.
const labels = {
  title: ['Practise using a smartphone', 'स्मार्टफ़ोन चलाने का अभ्यास', 'સ્માર્ટફોન વાપરવાનો અભ્યાસ'],
  nav: ['Practice phone', 'अभ्यास फ़ोन', 'અભ્યાસ ફોન'],
  intro: ['Try a task with a guide, then try it on your own. Your own phone may look a little different.', 'पहले निर्देशों के साथ अभ्यास करें, फिर अपने आप आज़माएँ। आपका फ़ोन थोड़ा अलग दिख सकता है।', 'પહેલાં સૂચનાઓ સાથે અભ્યાસ કરો, પછી જાતે અજમાવો. તમારો પોતાનો ફોન થોડો જુદો દેખાઈ શકે છે.'],
  notice: ['This is a practice phone. Your real phone settings will stay the same.', 'यह अभ्यास का फ़ोन है। आपके असली फ़ोन की सेटिंग नहीं बदलेंगी।', 'આ અભ્યાસ માટેનો ફોન છે. તમારા સાચા ફોનનાં સેટિંગ્સ બદલાશે નહીં.'],
  selectTask: ['Choose a task', 'एक काम चुनें', 'એક કાર્ય પસંદ કરો'],
  guided: ['Guided practice', 'निर्देशों के साथ अभ्यास', 'સૂચનાઓ સાથે અભ્યાસ'],
  independent: ['Independent practice', 'अपने आप अभ्यास', 'જાતે અભ્યાસ'],
  hint: ['Show a hint', 'संकेत देखें', 'સંકેત જુઓ'],
  restart: ['Restart task', 'काम फिर से शुरू करें', 'કાર્ય ફરી શરૂ કરો'],
  exit: ['Return to tasks', 'कामों की सूची पर लौटें', 'કાર્યસૂચિ પર પાછા જાઓ'],
  next: ['Next task', 'अगला काम', 'આગળનું કાર્ય'],
  retry: ['Practise again', 'फिर अभ्यास करें', 'ફરી અભ્યાસ કરો'],
  reset: ['Reset phone practice progress', 'फ़ोन अभ्यास की प्रगति मिटाएँ', 'ફોન અભ્યાસની પ્રગતિ ભૂંસો'],
  confirmReset: ['Erase your completed phone tasks on this browser?', 'इस ब्राउज़र में पूरे किए फ़ोन अभ्यास का रिकॉर्ड मिटाएँ?', 'આ બ્રાઉઝરમાં પૂરાં કરેલાં ફોનનાં કાર્યોનો રેકોર્ડ ભૂંસવો છે?'],
  resetFailed: ['Cleared for this session. Saved tasks may return when you reload.', 'इस सत्र की प्रगति मिट गई। पेज फिर खोलने पर सहेजे हुए काम वापस दिख सकते हैं।', 'આ સત્રની પ્રગતિ ભૂંસાઈ ગઈ છે. પેજ ફરી ખોલશો ત્યારે સાચવેલાં કાર્યો પાછાં દેખાઈ શકે છે.'],
  resetWarning: ['The browser could not confirm the reset. Saved completions may reappear when you return.', 'ब्राउज़र रिकॉर्ड मिटने की पुष्टि नहीं कर सका। लौटने पर पुराने पूरे किए काम फिर दिख सकते हैं।', 'બ્રાઉઝર રેકોર્ડ ભૂંસાયો હોવાની ખાતરી કરી શક્યું નથી. પાછા આવતાં જૂનાં પૂરાં કરેલાં કાર્યો ફરી દેખાઈ શકે છે.'],
  cancel: ['Cancel', 'रद्द करें', 'રદ કરો'],
  progress: ['Your phone practice progress', 'आपके फ़ोन अभ्यास की प्रगति', 'તમારા ફોન અભ્યાસની પ્રગતિ'],
  complete: ['Completed', 'पूरा हुआ', 'પૂર્ણ થયું'],
  incomplete: ['Still to practise', 'अभ्यास बाकी है', 'અભ્યાસ બાકી છે'],
  storageWarning: ['The browser could not confirm your saved progress. You can keep practising in this session.', 'ब्राउज़र आपकी प्रगति सहेजे जाने की पुष्टि नहीं कर सका। आप इस सत्र में अभ्यास जारी रख सकते हैं।', 'બ્રાઉઝર તમારી પ્રગતિ સાચવાઈ હોવાની ખાતરી કરી શક્યું નથી. આ સત્રમાં તમે અભ્યાસ ચાલુ રાખી શકો છો.'],
  guidedDone: ['Completed with guidance', 'निर्देशों के साथ पूरा', 'સૂચનાઓ સાથે પૂર્ણ'],
  independentDone: ['Completed independently', 'अपने आप पूरा किया', 'જાતે પૂર્ણ કર્યું'],
  assistedDone: ['Completed with a hint', 'संकेत की मदद से पूरा', 'સંકેતની મદદથી પૂર્ણ'],
  start: ['Begin task', 'काम शुरू करें', 'કાર્ય શરૂ કરો'],
  step: ['Step', 'चरण', 'પગલું'],
  of: ['of', '/', '/'],
  taskList: ['Phone practice tasks', 'फ़ोन अभ्यास के काम', 'ફોન અભ્યાસનાં કાર્યો'],
  success: ['Task complete', 'काम पूरा हुआ', 'કાર્ય પૂર્ણ થયું'],
  correct: ['That worked.', 'यह चरण पूरा हुआ।', 'આ પગલું પૂરું થયું.'],
  recovery: ['You can explore or return to the task. Use a hint if you need one.', 'आप फ़ोन के दूसरे हिस्से देख सकते हैं या काम पर लौट सकते हैं। ज़रूरत हो तो संकेत देखें।', 'તમે ફોનના બીજા ભાગો જોઈ શકો અથવા કાર્ય પર પાછા જઈ શકો. જરૂર હોય તો સંકેત જુઓ.'],
  easy: ['Beginner', 'शुरुआती', 'શરૂઆત માટે'],
  home: ['Home', 'होम', 'હોમ'],
  back: ['Back', 'वापस', 'પાછા'],
  settings: ['Settings', 'सेटिंग', 'સેટિંગ્સ'],
  quick: ['Quick settings', 'झटपट सेटिंग', 'ઝડપી સેટિંગ્સ'],
  closeQuick: ['Close quick settings', 'झटपट सेटिंग बंद करें', 'ઝડપી સેટિંગ્સ બંધ કરો'],
  wifi: ['Wi-Fi', 'वाई-फ़ाई', 'વાઇ-ફાઇ'],
  networks: ['Wi-Fi networks', 'वाई-फ़ाई नेटवर्क', 'વાઇ-ફાઇ નેટવર્ક'],
  data: ['Mobile data', 'मोबाइल डेटा', 'મોબાઇલ ડેટા'],
  display: ['Display', 'डिस्प्ले', 'ડિસ્પ્લે'],
  brightness: ['Brightness', 'चमक', 'તેજ'],
  textSize: ['Text size', 'लिखावट का आकार', 'લખાણનું કદ'],
  normal: ['Standard', 'सामान्य', 'સામાન્ય'],
  large: ['Large', 'बड़ा', 'મોટું'],
  preview: ['This is how your message looks.', 'आपका संदेश ऐसा दिखता है।', 'તમારો સંદેશ આ રીતે દેખાય છે.'],
  on: ['On', 'चालू', 'ચાલુ'],
  off: ['Off', 'बंद', 'બંધ'],
  connected: ['Connected', 'जुड़ा है', 'જોડાયેલું છે'],
  disconnected: ['No network selected', 'कोई नेटवर्क नहीं चुना', 'કોઈ નેટવર્ક પસંદ કર્યું નથી'],
  enableFirst: ['Turn on Wi-Fi to see practice networks.', 'अभ्यास के नेटवर्क देखने के लिए वाई-फ़ाई चालू करें।', 'અભ્યાસનાં નેટવર્ક જોવા વાઇ-ફાઇ ચાલુ કરો.'],
  'home-network': ['Practice Home Wi-Fi', 'अभ्यास घर वाई-फ़ाई', 'અભ્યાસ ઘર વાઇ-ફાઇ'],
  'community-network': ['Practice Community Wi-Fi', 'अभ्यास सामुदायिक वाई-फ़ाई', 'અભ્યાસ સમુદાય વાઇ-ફાઇ'],
};

const directions = {
  settings: ['Open Settings on the home screen.', 'होम स्क्रीन पर सेटिंग खोलें।', 'હોમ સ્ક્રીન પર સેટિંગ્સ ખોલો.'],
  home: ['Use Home to return to the home screen.', 'होम स्क्रीन पर लौटने के लिए होम दबाएँ।', 'હોમ સ્ક્રીન પર પાછા જવા હોમ દબાવો.'],
  back: ['Press Back to go to the previous screen.', 'पिछली स्क्रीन पर जाने के लिए वापस दबाएँ।', 'પાછલી સ્ક્રીન પર જવા પાછા દબાવો.'],
  quick: ['Use the quick settings button to change panels.', 'पैनल बदलने के लिए झटपट सेटिंग का बटन दबाएँ।', 'પેનલ બદલવા ઝડપી સેટિંગ્સનું બટન દબાવો.'],
  wifi: ['Turn on Wi-Fi.', 'वाई-फ़ाई चालू करें।', 'વાઇ-ફાઇ ચાલુ કરો.'],
  networks: ['Open Wi-Fi networks to see your choices.', 'विकल्प देखने के लिए वाई-फ़ाई नेटवर्क खोलें।', 'વિકલ્પો જોવા વાઇ-ફાઇ નેટવર્ક ખોલો.'],
  'community-network': ['Choose Practice Community Wi-Fi.', 'अभ्यास सामुदायिक वाई-फ़ाई चुनें।', 'અભ્યાસ સમુદાય વાઇ-ફાઇ પસંદ કરો.'],
  'home-network': ['Choose Practice Home Wi-Fi.', 'अभ्यास घर वाई-फ़ाई चुनें।', 'અભ્યાસ ઘર વાઇ-ફાઇ પસંદ કરો.'],
  data: ['Turn on mobile data.', 'मोबाइल डेटा चालू करें।', 'મોબાઇલ ડેટા ચાલુ કરો.'],
  brightness: ['Move the brightness slider to any value from 60% to 80%.', 'चमक के स्लाइडर को 60% से 80% के बीच रखें।', 'તેજનું સ્લાઇડર 60% થી 80% વચ્ચે રાખો.'],
  display: ['Open Display in Settings.', 'सेटिंग में डिस्प्ले खोलें।', 'સેટિંગ્સમાં ડિસ્પ્લે ખોલો.'],
  large: ['Under Text size, select Large and read the sample.', 'लिखावट के आकार में बड़ा चुनें और उदाहरण पढ़ें।', 'લખાણના કદમાં મોટું પસંદ કરો અને નમૂનો વાંચો.'],
  normal: ['Select the standard text size.', 'सामान्य आकार चुनें।', 'લખાણનું સામાન્ય કદ પસંદ કરો.'],
};

const hints = {
  settings: ['Look for the gear symbol.', 'पहिए जैसा सेटिंग का निशान ढूँढ़ें।', 'ચક્ર જેવું સેટિંગ્સનું ચિહ્ન શોધો.'],
  home: ['Look for the house at the bottom of the practice phone.', 'अभ्यास फ़ोन के नीचे घर का निशान देखें।', 'અભ્યાસ ફોનના નીચેના ભાગે ઘરનું ચિહ્ન જુઓ.'],
  back: ['The left arrow is at the bottom of the phone.', 'बाईं ओर का तीर फ़ोन के नीचे है।', 'ડાબી તરફનું તીર ફોનના નીચેના ભાગે છે.'],
  quick: ['The panel button is just below the connection indicators.', 'पैनल का बटन कनेक्शन के संकेतों के ठीक नीचे है।', 'પેનલનું બટન જોડાણના સંકેતોની નીચે છે.'],
  wifi: ['Find the curved lines beside Wi-Fi. Use the button once and check the new state.', 'वाई-फ़ाई के पास मुड़ी हुई रेखाएँ देखें। बटन एक बार दबाकर स्थिति देखें।', 'વાઇ-ફાઇ પાસે વળાંકવાળી રેખાઓ જુઓ. બટન એક વાર દબાવીને સ્થિતિ જુઓ.'],
  networks: ['The networks button opens a list of names.', 'नेटवर्क वाले बटन से नामों की सूची खुलती है।', 'નેટવર્કનું બટન નામોની યાદી ખોલે છે.'],
  'community-network': ['Read each name and look for Community.', 'हर नाम पढ़ें और सामुदायिक शब्द ढूँढ़ें।', 'દરેક નામ વાંચો અને સમુદાય શબ્દ શોધો.'],
  'home-network': ['Read each name and look for Home.', 'हर नाम पढ़ें और घर शब्द ढूँढ़ें।', 'દરેક નામ વાંચો અને ઘર શબ્દ શોધો.'],
  data: ['Look for the signal bars next to Mobile data.', 'मोबाइल डेटा के पास सिग्नल की पट्टियाँ देखें।', 'મોબાઇલ ડેટા પાસે સિગ્નલની પટ્ટીઓ જુઓ.'],
  brightness: ['Use the arrow keys on the slider, or tap its track. Check the percentage as it changes.', 'स्लाइडर पर तीर कुंजियाँ दबाएँ या उसकी पट्टी पर टैप करें। बदलता प्रतिशत देखें।', 'સ્લાઇડર પર તીરવાળી કી દબાવો અથવા તેની પટ્ટી પર ટૅપ કરો. બદલાતી ટકાવારી જુઓ.'],
  display: ['Look for the screen symbol inside Settings.', 'सेटिंग में स्क्रीन का निशान देखें।', 'સેટિંગ્સમાં સ્ક્રીનનું ચિહ્ન જુઓ.'],
  normal: ['The text size choices appear under the brightness slider.', 'लिखावट के आकार के विकल्प चमक के स्लाइडर के नीचे हैं।', 'લખાણના કદના વિકલ્પો તેજના સ્લાઇડર નીચે છે.'],
  large: ['The text size choices appear under the brightness slider.', 'लिखावट के आकार के विकल्प चमक के स्लाइडर के नीचे हैं।', 'લખાણના કદના વિકલ્પો તેજના સ્લાઇડર નીચે છે.'],
};

const curriculum = {
  'phone-navigation': {
    title: ['Find your way home', 'होम स्क्रीन पर लौटें', 'હોમ સ્ક્રીન પર પાછા આવો'],
    objective: ['Open Settings, then return to the home screen.', 'सेटिंग खोलें, फिर होम स्क्रीन पर लौटें।', 'સેટિંગ્સ ખોલો, પછી હોમ સ્ક્રીન પર પાછા આવો.'],
    skills: ['Opening an app and finding Home', 'ऐप खोलना और होम पर लौटना', 'ઍપ ખોલવી અને હોમ પર પાછા ફરવું'],
    success: ['You opened Settings and returned home.', 'आपने सेटिंग खोली और होम पर लौटे।', 'તમે સેટિંગ્સ ખોલીને હોમ પર પાછા આવ્યા.'],
    reminder: ['Back takes you to the previous screen. Home takes you directly to the home screen.', 'वापस से पिछली स्क्रीन खुलती है। होम से आप सीधे होम स्क्रीन पर लौटते हैं।', 'પાછા દબાવવાથી પાછલી સ્ક્રીન ખૂલે છે. હોમ દબાવવાથી સીધા હોમ સ્ક્રીન પર જવાય છે.'],
    controls: ['settings', 'home'],
  },
  'enable-wifi': {
    title: ['Turn on Wi-Fi', 'वाई-फ़ाई चालू करें', 'વાઇ-ફાઇ ચાલુ કરો'],
    objective: ['Enable Wi-Fi on the practice phone.', 'अभ्यास फ़ोन का वाई-फ़ाई चालू करें।', 'અભ્યાસ ફોનનું વાઇ-ફાઇ ચાલુ કરો.'],
    skills: ['Finding the Wi-Fi switch', 'वाई-फ़ाई का स्विच पहचानना', 'વાઇ-ફાઇની સ્વિચ ઓળખવી'],
    success: ['Wi-Fi is on. You can now choose a network.', 'वाई-फ़ाई चालू है। अब आप नेटवर्क चुन सकते हैं।', 'વાઇ-ફાઇ ચાલુ છે. હવે તમે નેટવર્ક પસંદ કરી શકો છો.'],
    reminder: ['Turning on Wi-Fi lets a phone look for networks. A connection has its own status.', 'वाई-फ़ाई चालू करने से फ़ोन नेटवर्क ढूँढ़ सकता है। जुड़ने की स्थिति अलग से दिखती है।', 'વાઇ-ફાઇ ચાલુ કરવાથી ફોન નેટવર્ક શોધી શકે છે. જોડાણની સ્થિતિ અલગ દેખાય છે.'],
    controls: ['quick', 'wifi'],
  },
  'connect-network': {
    title: ['Join a practice network', 'अभ्यास नेटवर्क से जुड़ें', 'અભ્યાસ નેટવર્ક સાથે જોડાઓ'],
    objective: ['Connect this phone to Practice Community Wi-Fi.', 'फ़ोन को अभ्यास सामुदायिक वाई-फ़ाई से जोड़ें।', 'ફોનને અભ્યાસ સમુદાય વાઇ-ફાઇ સાથે જોડો.'],
    skills: ['Choosing a network by name', 'नाम से नेटवर्क चुनना', 'નામ પરથી નેટવર્ક પસંદ કરવું'],
    success: ['The practice phone is connected to Practice Community Wi-Fi.', 'अभ्यास फ़ोन सामुदायिक अभ्यास नेटवर्क से जुड़ गया।', 'અભ્યાસ ફોન સમુદાયના અભ્યાસ નેટવર્ક સાથે જોડાઈ ગયો.'],
    reminder: ['In public places, check the network name with the venue before joining.', 'सार्वजनिक जगह पर जुड़ने से पहले वहाँ के कर्मचारियों से नेटवर्क का नाम पूछें।', 'જાહેર સ્થળે જોડાતાં પહેલાં ત્યાંના કર્મચારી પાસે નેટવર્કનું નામ તપાસો.'],
    controls: ['quick', 'networks', 'wifi', 'community-network'],
  },
  'enable-mobile-data': {
    title: ['Use mobile data', 'मोबाइल डेटा चलाएँ', 'મોબાઇલ ડેટા વાપરો'],
    objective: ['Enable mobile data and check its status.', 'मोबाइल डेटा चालू करें और उसकी स्थिति देखें।', 'મોબાઇલ ડેટા ચાલુ કરો અને તેની સ્થિતિ જુઓ.'],
    skills: ['Reading the data indicator', 'डेटा का संकेत पहचानना', 'ડેટાનો સંકેત ઓળખવો'],
    success: ['Mobile data now shows On.', 'मोबाइल डेटा अब चालू दिख रहा है।', 'મોબાઇલ ડેટા હવે ચાલુ દેખાય છે.'],
    reminder: ['Wi-Fi uses a nearby network. Real mobile data uses your mobile plan and may cost money.', 'वाई-फ़ाई पास के नेटवर्क से चलता है। असली फ़ोन में मोबाइल डेटा आपके मोबाइल प्लान से चलता है और शुल्क लग सकता है।', 'વાઇ-ફાઇ નજીકનું નેટવર્ક વાપરે છે. સાચા ફોનમાં મોબાઇલ ડેટા તમારા પ્લાનમાંથી વપરાય છે અને ખર્ચ થઈ શકે છે.'],
    controls: ['quick', 'data'],
  },
  'adjust-brightness': {
    title: ['Adjust brightness', 'चमक बदलें', 'તેજ બદલો'],
    objective: ['Set the practice display brightness between 60% and 80%.', 'अभ्यास डिस्प्ले की चमक 60% से 80% के बीच रखें।', 'અભ્યાસ ડિસ્પ્લેનું તેજ 60% થી 80% વચ્ચે રાખો.'],
    skills: ['Adjusting a slider', 'स्लाइडर चलाना', 'સ્લાઇડર વાપરવું'],
    success: ['The practice screen is within the requested brightness range.', 'अभ्यास स्क्रीन की चमक बताई गई सीमा में है।', 'અભ્યાસ સ્ક્રીનનું તેજ જણાવેલી મર્યાદામાં છે.'],
    reminder: ['On your own phone, choose a brightness that feels comfortable to read.', 'अपने फ़ोन पर ऐसी चमक रखें जिसमें पढ़ना आरामदायक हो।', 'તમારા ફોન પર વાંચવામાં આરામદાયક લાગે તેવું તેજ રાખો.'],
    controls: ['quick', 'brightness'],
  },
  'enlarge-text': {
    title: ['Make text easier to read', 'लिखावट बड़ी करें', 'લખાણ મોટું કરો'],
    objective: ['Choose Large text in the practice display settings.', 'अभ्यास फ़ोन की डिस्प्ले सेटिंग में बड़ी लिखावट चुनें।', 'અભ્યાસ ફોનના ડિસ્પ્લે સેટિંગ્સમાં મોટું લખાણ પસંદ કરો.'],
    skills: ['Adjusting text size', 'लिखावट का आकार बदलना', 'લખાણનું કદ બદલવું'],
    success: ['The practice phone now shows a larger sample.', 'अभ्यास फ़ोन पर अब उदाहरण बड़ी लिखावट में है।', 'અભ્યાસ ફોનમાં હવે નમૂનો મોટા અક્ષરોમાં દેખાય છે.'],
    reminder: ['On your phone, look under Display or Accessibility for text size.', 'अपने फ़ोन में लिखावट के आकार के लिए डिस्प्ले या सुलभता सेटिंग देखें।', 'તમારા ફોનમાં લખાણનાં કદ માટે ડિસ્પ્લે અથવા સુલભતા સેટિંગ્સ જુઓ.'],
    controls: ['settings', 'display', 'large'],
  },
};

function localizedRows(rows, index) {
  return Object.fromEntries(Object.entries(rows).map(([key, row]) => [key, row[index]]));
}

const copies = Object.fromEntries(['en', 'hi', 'gu'].map((language, index) => {
  const copy = localizedRows(labels, index);
  copy.instructions = localizedRows(directions, index);
  copy.hints = localizedRows(hints, index);
  copy.categories = [
    ['Navigation', 'आना-जाना', 'સ્ક્રીન બદલવી'],
    ['Connectivity', 'कनेक्शन', 'જોડાણ'],
    ['Display', 'डिस्प्ले', 'ડિસ્પ્લે'],
  ].map((row) => row[index]);
  copy.tasks = Object.fromEntries(Object.entries(curriculum).map(([id, { controls, ...messages }]) => [
    id, {
      ...localizedRows(messages, index),
      difficulty: copy.easy,
      steps: controls.map((control) => copy.instructions[control]),
    },
  ]));
  return [language, copy];
}));

export function getPhoneCopy(language) {
  return copies[language] ?? copies.en;
}
