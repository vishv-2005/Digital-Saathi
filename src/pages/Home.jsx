import { getSmsText } from '../features/cyber-safety/sms-checker/data/smsTranslations';
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, LifeBuoy } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { getEmergencyHelpCopy } from '../data/emergencyHelp';
import QuickSafetyCheck from '../components/QuickSafetyCheck';
import { getAdultCopy } from '../features/adults/adultPaths';

import { homeCopy, homeIntroNarration } from '../data/homeCopy';
import SpeechButton from '../components/SpeechButton';

const emergencyRoutes = [
  ['kids', '/kids?section=kids-help'],
  ['elderly', '/elderly?activity=help-now'],
  ['adults', '/adults?view=help'],
];

export default function Home() {
  const { language } = useLanguage();
  const copy = homeCopy[language] || homeCopy.en;
  const helpTitle = getEmergencyHelpCopy(language).title;
  const adultName = getAdultCopy(language).name;

  return (
    <main id="main-content" tabIndex={-1} className="home-editorial">
      <section className="home-hero">
        <div className="container home-hero-grid">
          <div>
            <h1 className="home-hero-title">{copy.title} <em>{copy.titleAccent}</em></h1>
            <p className="home-hero-subtitle">{copy.intro}</p>
            <div className="home-hero-actions">
              <a className="home-start" href="#explore-sections">{copy.choose} <ArrowRight size={20} aria-hidden="true" /></a>
              <details className="home-help">
                <summary className="home-help-shortcut">
                  <LifeBuoy size={18} aria-hidden="true" /> {helpTitle}
                </summary>
                <nav className="home-help-options" id="emergency-help" aria-label={helpTitle}>
                  {emergencyRoutes.map(([audience, to]) => (
                    <Link key={audience} className={`home-help-option emergency-audience-${audience}`} to={to}>
                      <strong>{audience === 'adults' ? adultName : copy[audience][0]}</strong>
                      <ArrowRight size={18} aria-hidden="true" />
                    </Link>
                  ))}
                </nav>
              </details>
              <SpeechButton text={homeIntroNarration(copy)} />
            </div>
          </div>
          <img className="home-scene" src={`${import.meta.env.BASE_URL}images/home/community-learning.webp`} width="1000" height="667" alt="" fetchPriority="high" />
        </div>
      </section>
      <nav id="explore-sections" className="container home-guides" aria-labelledby="guide-choice-title">
        <h2 id="guide-choice-title">{copy.choose}</h2>
        <div className="home-guide-cards">
          {['kids', 'adults', 'elderly'].map(portal => (
            <Link className="home-guide-link" key={portal} to={'/' + portal}>
              <img src={`${import.meta.env.BASE_URL}images/home/guide-${portal}.webp`} width="400" height="400" loading="lazy" alt="" />
              <strong>{portal === 'adults' ? adultName : copy[portal][0]}</strong>
              <span>{portal === 'adults' ? copy.adults : copy[portal][1]}</span>
              <ArrowRight size={22} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </nav>
      <section className="home-practice">
        <div className="container home-practice-inner">
          <div>
            <h2>{copy.exercise}</h2>
            <p>{getSmsText(language, 'sms.subtitle')}</p>
            <Link className="home-start" to="/cyber-safety/message-checker" style={{ marginTop: '1rem' }}>
              {getSmsText(language, 'sms.open')} <ArrowRight size={20} aria-hidden="true" />
            </Link>
          </div>
          <QuickSafetyCheck />
        </div>
      </section>
    </main>
  );
}
