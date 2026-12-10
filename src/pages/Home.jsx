import React from 'react';
import {
  ShieldCheck,
  Sparkles,
  Shield,
  Users,
  BookOpen,
  Lock,
  AlertOctagon,
  Globe,
  Compass,
  Gamepad2,
  Award,
  Volume2,
  Briefcase,
} from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import SectionCard from '../components/SectionCard';
import HomeHeroIllustration from '../components/HomeHeroIllustration';

const WHY_ICONS = {
  literacy: BookOpen,
  privacy: Lock,
  fraud: AlertOctagon,
  usage: Globe,
};

const LEARN_ICONS = [BookOpen, Compass, Gamepad2, Award, Volume2];

export default function Home() {
  const { t } = useLanguage();
  const whyCards = t('home.whyCards');
  const learnItems = t('home.learnItems');

  const scrollToId = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main id="main-content" tabIndex={-1}>
      {/* A. Hero Section */}
      <section className="home-hero">
        <div className="container home-hero-grid">
          <div>
            <span className="home-hero-pill">
              <ShieldCheck size={17} aria-hidden="true" />
              {t('home.heroBadge')}
            </span>
            <h1 className="home-hero-title">{t('home.heroTitle')}</h1>
            <p className="home-hero-subtitle">{t('home.heroSubtitle')}</p>
            <div className="home-hero-actions">
              <button
                type="button"
                className="btn btn-yellow"
                onClick={() => scrollToId('explore-sections')}
              >
                {t('home.exploreSectionsBtn')}
              </button>
              <button
                type="button"
                className="btn btn-outline-light"
                onClick={() => scrollToId('why-safety')}
              >
                {t('home.discoverSafetyBtn')}
              </button>
            </div>
          </div>

          <div className="home-hero-illustration">
            <HomeHeroIllustration />
          </div>
        </div>
      </section>

      {/* B. About Digital Saathi */}
      <section className="section-pad">
        <div className="container">
          <div className="about-box">
            <div>
              <span className="section-badge">
                <Briefcase size={15} aria-hidden="true" />
                KHJ227 • {t('brand.university')}
              </span>
              <h2>{t('home.aboutTitle')}</h2>
              <p>{t('home.aboutDesc')}</p>
            </div>

            <div className="about-highlights">
              <div className="about-stat">
                <strong>8+</strong>
                <span>{t('home.statTopics')}</span>
              </div>
              <div className="about-stat">
                <strong>3</strong>
                <span>{t('home.statLanguages')}</span>
              </div>
              <div className="about-stat">
                <strong>4+</strong>
                <span>{t('home.statGames')}</span>
              </div>
              <div className="about-stat">
                <strong>100%</strong>
                <span>{t('home.statAccess')}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* C. Explore Our Sections */}
      <section id="explore-sections" className="section-pad" style={{ paddingTop: 16 }}>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">{t('home.sectionsHeading')}</h2>
            <p className="section-subtitle">{t('home.sectionsSubheading')}</p>
          </div>

          <div className="sections-grid">
            <SectionCard
              variant="kids"
              tag={t('home.kidsCardTag')}
              title={t('home.kidsCardTitle')}
              description={t('home.kidsCardDesc')}
              buttonText={t('home.kidsCardBtn')}
              to="/kids"
              icon={Sparkles}
            />
            <SectionCard
              variant="women"
              tag={t('home.womenCardTag')}
              title={t('home.womenCardTitle')}
              description={t('home.womenCardDesc')}
              buttonText={t('home.womenCardBtn')}
              to="/women"
              icon={Shield}
            />
            <SectionCard
              variant="elderly"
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

      {/* D. Why Digital Safety Matters */}
      <section id="why-safety" className="section-pad">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">{t('home.whyHeading')}</h2>
            <p className="section-subtitle">{t('home.whySubheading')}</p>
          </div>

          <div className="why-grid">
            {Array.isArray(whyCards) &&
              whyCards.map((item) => {
                const IconComp = WHY_ICONS[item.id] || ShieldCheck;
                return (
                  <article key={item.id} className="why-card">
                    <div className="why-icon-wrap" aria-hidden="true">
                      <IconComp size={26} />
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </article>
                );
              })}
          </div>
        </div>
      </section>

      {/* E. What You Can Learn */}
      <section className="section-pad learn-overview-band">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">{t('home.learnHeading')}</h2>
            <p className="section-subtitle">{t('home.learnSubheading')}</p>
          </div>

          <div className="learn-features-grid">
            {Array.isArray(learnItems) &&
              learnItems.map((item, idx) => {
                const IconComp = LEARN_ICONS[idx % LEARN_ICONS.length];
                return (
                  <article key={idx} className="learn-feature-tile">
                    <div className="learn-feature-icon" aria-hidden="true">
                      <IconComp size={24} />
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </article>
                );
              })}
          </div>
        </div>
      </section>
    </main>
  );
}
