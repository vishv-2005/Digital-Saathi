import { getSmsText } from '../features/cyber-safety/sms-checker/data/smsTranslations';
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import QuickSafetyCheck from '../components/QuickSafetyCheck';

const homeCopy = {
  en: {
    title: 'Everyday skills for life online',
    intro: 'Learn in your own language. Try everyday phone tasks and practise spotting a scam.',
    choose: 'Choose your learning guide',
    exercise: 'Try a safety exercise',
    kids: ['Children', 'Play a game about sharing safely.'],
    women: ['Women', 'Explore online services and payment safety.'],
    elderly: ['Older adults', 'Use your phone and recognise suspicious messages.'],
  },
  hi: {
    title: 'रोज़मर्रा के काम ऑनलाइन करना सीखें',
    intro: 'अपनी भाषा में सीखें। फ़ोन चलाने और धोखाधड़ी पहचानने का अभ्यास करें।',
    choose: 'अपनी सीखने की गाइड चुनें',
    exercise: 'सुरक्षा का अभ्यास करें',
    kids: ['बच्चे', 'खेल के ज़रिए सीखें कि ऑनलाइन क्या साझा करना सुरक्षित है।'],
    women: ['महिलाएँ', 'ऑनलाइन सेवाओं और सुरक्षित भुगतान के बारे में जानें।'],
    elderly: ['वरिष्ठ नागरिक', 'फ़ोन चलाना और संदिग्ध संदेश पहचानना सीखें।'],
  },
  gu: {
    title: 'રોજિંદાં કામ ઑનલાઇન કરતાં શીખો',
    intro: 'તમારી ભાષામાં શીખો. ફોન વાપરવાની અને છેતરપિંડી ઓળખવાની પ્રેક્ટિસ કરો.',
    choose: 'તમારા માટે માર્ગદર્શિકા પસંદ કરો',
    exercise: 'સુરક્ષાની પ્રેક્ટિસ કરો',
    kids: ['બાળકો', 'રમત દ્વારા શીખો કે ઑનલાઇન શું શેર કરવું સલામત છે.'],
    women: ['મહિલાઓ', 'ઑનલાઇન સેવાઓ અને સુરક્ષિત ચુકવણી વિશે જાણો.'],
    elderly: ['વડીલો', 'ફોન વાપરતાં અને શંકાસ્પદ સંદેશા ઓળખતાં શીખો.'],
  },
};

export default function Home() {
  const { language, t } = useLanguage();
  const copy = homeCopy[language] || homeCopy.en;

  return (
    <main id="main-content" tabIndex={-1} className="home-editorial">
      <section className="home-hero">
        <div className="container home-hero-grid">
          <div>
            <h1 className="home-hero-title">{copy.title}</h1>
            <p className="home-hero-subtitle">{copy.intro}</p>
            <a className="home-start" href="#explore-sections">{copy.choose} <ArrowRight size={20} aria-hidden="true" /></a>
          </div>
          <img className="home-scene" src="/images/home/community-learning.webp" width="1000" height="667" alt="" fetchPriority="high" />
        </div>
      </section>
      <nav id="explore-sections" className="container home-guides" aria-labelledby="guide-choice-title">
        <h2 id="guide-choice-title">{copy.choose}</h2>
        <div className="home-guide-cards">
          {Object.entries({
            kids: 'kids/cyber-buddy.svg',
            women: 'women/women-emblem.svg',
            elderly: 'elderly/elderly-emblem.svg',
          }).map(([portal, image]) => (
            <Link className={'home-guide-link audience-' + portal} key={portal} to={'/' + portal}>
              <img src={'/images/' + image} width="76" height="76" alt="" />
              <strong>{copy[portal][0]}</strong>
              <span>{copy[portal][1]}</span>
              <ArrowRight size={22} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </nav>
      <section className="home-practice">
        <div className="container home-practice-inner">
          <div>
            <h2>{copy.exercise}</h2>
<<<<<<< Updated upstream
            <p>{t('home.whyCards').find(card => card.id === 'fraud')?.desc}</p>
=======
            <p>{getSmsText(language, 'sms.subtitle')}</p>
            <Link className="home-start" to="/cyber-safety/message-checker" style={{ marginTop: '1rem' }}>
              {getSmsText(language, 'sms.open')} <ArrowRight size={20} aria-hidden="true" />
            </Link>
>>>>>>> Stashed changes
          </div>
          <QuickSafetyCheck />
        </div>
      </section>
    </main>
  );
}
