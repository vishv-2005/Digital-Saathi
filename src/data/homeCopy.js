export const homeCopy = {
  en: {
    title: 'Everyday skills for',
    titleAccent: 'life online',
    intro: 'Learn in your own language. Try everyday phone tasks and practise spotting a scam.',
    choose: 'Choose your learning guide',
    exercise: 'Try a safety exercise',
    kids: ['Children', 'Play a game about sharing safely.'],
    adults: "Practise spotting scams while shopping, chatting or handling money.",
    elderly: ['Elderly People', 'Use your phone and recognise suspicious messages.'],
  },
  hi: {
    title: 'रोज़मर्रा के काम',
    titleAccent: 'ऑनलाइन करना सीखें',
    intro: 'अपनी भाषा में सीखें। फ़ोन चलाने और धोखाधड़ी पहचानने का अभ्यास करें।',
    choose: 'अपनी सीखने की गाइड चुनें',
    exercise: 'सुरक्षा का अभ्यास करें',
    kids: ['बच्चे', 'खेल के ज़रिए सीखें कि ऑनलाइन क्या साझा करना सुरक्षित है।'],
    adults: "खरीदारी, चैट और भुगतान से जुड़ी ठगी पहचानने का अभ्यास करें।",
    elderly: ['वरिष्ठ नागरिक', 'फ़ोन चलाना और संदिग्ध संदेश पहचानना सीखें।'],
  },
  gu: {
    title: 'રોજિંદાં કામ',
    titleAccent: 'ઑનલાઇન કરતાં શીખો',
    intro: 'તમારી ભાષામાં શીખો. ફોન વાપરવાની અને છેતરપિંડી ઓળખવાની પ્રેક્ટિસ કરો.',
    choose: 'તમારા માટે માર્ગદર્શિકા પસંદ કરો',
    exercise: 'સુરક્ષાની પ્રેક્ટિસ કરો',
    kids: ['બાળકો', 'રમત દ્વારા શીખો કે ઑનલાઇન શું શેર કરવું સલામત છે.'],
    adults: "ખરીદી, ચેટ અને ચુકવણી સાથે જોડાયેલી છેતરપિંડી ઓળખવાનો અભ્યાસ કરો.",
    elderly: ['વડીલો', 'ફોન વાપરતાં અને શંકાસ્પદ સંદેશા ઓળખતાં શીખો.'],
  },
};

export function homeIntroNarration(copy) {
  return [copy.title + ' ' + copy.titleAccent, copy.intro].join('. ');
}
