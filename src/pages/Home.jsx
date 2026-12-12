import React from 'react';
import {
  Sparkles,
  Shield,
  Users,
  BookOpen,
  Lock,
  AlertOctagon,
  Globe,
} from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import SectionCard from '../components/SectionCard';
import QuickSafetyCheck from '../components/QuickSafetyCheck';

const WHY_ICONS = {
  literacy: BookOpen,
  privacy: Lock,
  fraud: AlertOctagon,
  usage: Globe,
};

const EYEBROW_COPY = {
  en: 'FREE PUBLIC DIGITAL LITERACY INITIATIVE',
  hi: 'निःशुल्क सार्वजनिक डिजिटल साक्षरता पहल',
  gu: 'મફત જાહેર ડિજિટલ સાક્ષરતા પહેલ',
};

function stripLeadingNumber(str) {
  if (typeof str !== 'string') return '';
  return str.replace(/^(8\+|3|4\+|100%)\s+/, '');
}

export default function Home() {
  const { language, t } = useLanguage();
  const whyCards = t('home.whyCards');
  const learnItems = t('home.learnItems');

  const scrollToId = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main id="main-content" tabIndex={-1} className="home-editorial">
      {/* B. Editorial Split Hero */}
      <section className="home-hero">
        <div className="container home-hero-grid">
          <div className="home-hero-copy">
            <span className="home-eyebrow">
              {EYEBROW_COPY[language] || EYEBROW_COPY.en}
            </span>
            <h1 className="home-hero-title">{t('home.heroTitle')}</h1>
            <p className="home-hero-subtitle">{t('home.heroSubtitle')}</p>
            <div className="home-hero-actions">
              <button
                type="button"
                className="ds-btn-primary"
                onClick={() => scrollToId('explore-sections')}
              >
                {t('home.exploreSectionsBtn')}
              </button>
              <button
                type="button"
                className="ds-btn-outline"
                onClick={() => scrollToId('why-safety')}
              >
                {t('home.discoverSafetyBtn')}
              </button>
            </div>
          </div>

          <div className="home-hero-widget">
            <QuickSafetyCheck />
          </div>
        </div>
      </section>

      {/* C. Mission & Impact Strip */}
      <section className="home-section">
        <div className="container">
          <div className="mission-card">
            <div className="mission-copy">
              <span className="mission-meta">KHJ227 • {t('brand.university')}</span>
              <h2>{t('home.aboutTitle')}</h2>
              <p>{t('home.aboutDesc')}</p>
            </div>

            <div className="mission-metrics">
              <div className="metric-cell">
                <strong>8+</strong>
                <span>{stripLeadingNumber(t('home.statTopics'))}</span>
              </div>
              <div className="metric-cell">
                <strong>3</strong>
                <span>{stripLeadingNumber(t('home.statLanguages'))}</span>
              </div>
              <div className="metric-cell">
                <strong>4+</strong>
                <span>{stripLeadingNumber(t('home.statGames'))}</span>
              </div>
              <div className="metric-cell">
                <strong>100%</strong>
                <span>{stripLeadingNumber(t('home.statAccess'))}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* D. Tailored Learning Portals */}
      <section id="explore-sections" className="home-section">
        <div className="container">
          <div className="editorial-section-head">
            <h2>{t('home.sectionsHeading')}</h2>
            <p>{t('home.sectionsSubheading')}</p>
          </div>

          <div className="portals-grid">
            <SectionCard
              variant="kids"
              activePortal
              tag={t('home.kidsCardTag')}
              title={t('home.kidsCardTitle')}
              description={t('home.kidsCardDesc')}
              buttonText={t('home.kidsCardBtn')}
              to="/kids"
              icon={Sparkles}
            />
            <SectionCard
              variant="women"
              activePortal={false}
              tag={t('home.womenCardTag')}
              title={t('home.womenCardTitle')}
              description={t('home.womenCardDesc')}
              buttonText={t('home.womenCardBtn')}
              to="/women"
              icon={Shield}
            />
            <SectionCard
              variant="elderly"
              activePortal
              tag={t('home.elderlyCardTag')}
              title={t('home.elderlyCardTitle')}
              description={t('home.elderlyCardDesc')}
              buttonText={t('home.elderlyCardBtn')}
              to="/elderly"
              icon={Users}
            />
          </div>
        </div>
      </section>

      {/* E. Four Pillars */}
      <section id="why-safety" className="home-section">
        <div className="container">
          <div className="editorial-section-head">
            <h2>{t('home.whyHeading')}</h2>
            <p>{t('home.whySubheading')}</p>
          </div>

          <div className="pillars-grid">
            {whyCards.map((card) => {
              const IconComp = WHY_ICONS[card.id] || BookOpen;
              return (
                <article key={card.id} className="pillar-card">
                  <div className="pillar-icon-box">
                    <IconComp size={22} strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <div>
                    <h3>{card.title}</h3>
                    <p>{card.desc}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* F. Practical Learning Features (01 to 05) */}
      <section className="home-section home-section-last">
        <div className="container">
          <div className="editorial-section-head">
            <h2>{t('home.learnHeading')}</h2>
            <p>{t('home.learnSubheading')}</p>
          </div>

          <ol className="learn-bento-list">
            {learnItems.map((item, idx) => (
              <li key={idx} className="learn-bento-item">
                <span className="learn-num" aria-hidden="true">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </main>
  );
}
