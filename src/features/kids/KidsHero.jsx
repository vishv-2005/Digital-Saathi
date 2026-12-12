import React from 'react';
import {
  BookOpen,
  Gamepad2,
  Award,
  ArrowDown,
  Sparkles,
  Search,
  HelpCircle,
  Home,
  FileText,
  Landmark,
  Bot,
} from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';

export default function KidsHero({ activeTab, onNavigateSection }) {
  const { t } = useLanguage();

  const subnavItems = [
    { id: 'kids-home', label: t('kids.subnav.home'), icon: Home },
    { id: 'kids-learn', label: t('kids.subnav.learn'), icon: BookOpen },
    { id: 'kids-articles', label: t('kids.subnav.articles'), icon: FileText },
    { id: 'kids-play', label: t('kids.subnav.play'), icon: Gamepad2 },
    { id: 'kids-quiz', label: t('kids.subnav.quiz'), icon: Award },
    { id: 'kids-ai', label: t('kids.subnav.assistant'), icon: Bot },
    { id: 'kids-services', label: t('kids.subnav.services'), icon: Landmark },
    { id: 'kids-help', label: t('kids.subnav.help'), icon: HelpCircle },
  ];

  return (
    <>
      <section id="kids-home" className="kids-hero">
        <div className="container kids-hero-grid">
          <div>
            <span className="home-hero-pill">
              <Sparkles size={16} aria-hidden="true" />
              {t('kids.heroBadge')}
            </span>
            <h1 className="kids-hero-title">{t('kids.heroTitle')}</h1>
            <p className="kids-hero-subtitle">{t('kids.heroSubtitle')}</p>

            <div className="kids-highlights">
              <span className="kids-highlight-pill">
                <BookOpen size={17} aria-hidden="true" />
                {t('kids.highlight1')}
              </span>
              <span className="kids-highlight-pill">
                <Gamepad2 size={17} aria-hidden="true" />
                {t('kids.highlight2')}
              </span>
              <span className="kids-highlight-pill">
                <Award size={17} aria-hidden="true" />
                {t('kids.highlight3')}
              </span>
            </div>

            <button
              type="button"
              className="btn btn-yellow"
              onClick={() => onNavigateSection('kids-learn')}
            >
              <span>{t('kids.startLearningBtn')}</span>
              <ArrowDown size={18} aria-hidden="true" />
            </button>
          </div>

          <aside className="kids-mascot-card" aria-label={t('kids.mascotName')}>
            <img
              src="/images/kids/cyber-buddy.svg"
              alt="Cyber Buddy, the friendly Digital Saathi robot mascot"
              className="kids-mascot-img"
            />
            <span className="kids-mascot-badge">{t('kids.mascotName')}</span>
            <p className="kids-mascot-speech">“{t('kids.mascotQuote')}”</p>
          </aside>
        </div>
      </section>

      <div className="kids-subnav-wrap">
        <div className="container">
          <nav className="kids-subnav" aria-label="Kids portal sections">
            {subnavItems.map((item) => {
              const IconComp = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`kids-subnav-btn ${activeTab === item.id ? 'active' : ''}`}
                  onClick={() => onNavigateSection(item.id)}
                >
                  <IconComp size={16} aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </>
  );
}
