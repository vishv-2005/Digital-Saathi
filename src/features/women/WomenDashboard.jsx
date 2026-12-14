import React from 'react';
import { Link } from 'react-router-dom';
import SpeechButton from '../../components/SpeechButton';
import { getSmsText } from '../cyber-safety/sms-checker/data/smsTranslations';
import { useWomenUi } from './i18n/useWomenUi';
import WomenIcon from './WomenIcon';
import { homeNarration } from './womenNarration';

const FEATURE_DEFS = [
  {
    view: 'learn',
    icon: 'BookOpen',
    tone: 'rose',
    titleKey: 'dashboard.featureLearnTitle',
    descKey: 'dashboard.featureLearnDesc',
  },
  {
    view: 'practice',
    icon: 'Dumbbell',
    tone: 'teal',
    titleKey: 'dashboard.featurePracticeTitle',
    descKey: 'dashboard.featurePracticeDesc',
  },
  {
    view: 'services',
    icon: 'Landmark',
    tone: 'gold',
    wide: true,
    titleKey: 'dashboard.featureServicesTitle',
    descKey: 'dashboard.featureServicesDesc',
  },
  {
    view: 'help',
    icon: 'LifeBuoy',
    tone: 'plum',
    titleKey: 'dashboard.featureHelpTitle',
    descKey: 'dashboard.featureHelpDesc',
  },
  {
    view: 'progress',
    icon: 'BarChart3',
    tone: 'rose',
    titleKey: 'dashboard.featureProgressTitle',
    descKey: 'dashboard.featureProgressDesc',
  },
];

export default function WomenDashboard({ stats, onNavigate }) {
  const { language, wt } = useWomenUi();
  const nextLesson = stats.nextLesson;

  return (
    <div className="wsa-view wsa-dashboard">
      <section className="wsa-hero" aria-labelledby="wsa-hero-title">
        <div className="wsa-hero-copy">
          <p className="wsa-kicker">{wt('dashboard.heroKicker')}</p>
          <h1 id="wsa-hero-title" className="wsa-hero-title" data-wsa-heading tabIndex={-1}>
            <span className="wsa-hero-title-top">{wt('dashboard.heroTitleTop')}</span>
            <span className="wsa-hero-title-sub">{wt('dashboard.heroTitleSub')}</span>
          </h1>
          <p className="wsa-hero-lead">{wt('dashboard.heroLead')}</p>

          <div className="wsa-hero-actions">
            <button
              type="button"
              className="wsa-btn wsa-btn-primary"
              onClick={() =>
                nextLesson
                  ? onNavigate('learn', {
                      module: nextLesson.module.id,
                      lesson: nextLesson.lesson.id,
                    })
                  : onNavigate('learn')
              }
            >
              <WomenIcon name={nextLesson ? 'Play' : 'BookOpen'} size={18} />
              {nextLesson ? wt('dashboard.continueLearning') : wt('dashboard.startLearning')}
            </button>
            <button
              type="button"
              className="wsa-btn wsa-btn-quiet"
              onClick={() => onNavigate('practice')}
            >
              <WomenIcon name="Dumbbell" size={18} /> {wt('nav.practice')}
            </button>
          </div>

          <div className="wsa-hero-badges" aria-label={wt('dashboard.badgesLabel')}>
            <span>
              <WomenIcon name="Lock" size={14} /> {wt('dashboard.badgeNoLogin')}
            </span>
            <span>
              <WomenIcon name="ShieldCheck" size={14} /> {wt('dashboard.badgeStored')}
            </span>
            <span>
              <WomenIcon name="Globe2" size={14} /> {wt('dashboard.badgeLanguages')}
            </span>
          </div>
        </div>

        <figure className="wsa-hero-art">
          <img
            src={import.meta.env.BASE_URL + 'images/women/women-cyber-safety.png'}
            width="1152"
            height="864"
            alt=""
            fetchpriority="high"
          />
        </figure>
      </section>

      <section className="wsa-hero-guide" aria-labelledby="wsa-guide-title">
        <span className="wsa-hero-guide-icon" aria-hidden="true">
          <WomenIcon name="Volume2" size={24} />
        </span>
        <div className="wsa-hero-guide-copy">
          <h2 id="wsa-guide-title">{wt('dashboard.guideTitle')}</h2>
          <p>{wt('dashboard.guideText')}</p>
        </div>
        <div className="wsa-hero-guide-action">
          <SpeechButton text={homeNarration(wt)} />
        </div>
      </section>

      <section className="wsa-home-section" aria-labelledby="wsa-features-title">
        <div className="wsa-section-label">
          <div>
            <p className="wsa-kicker">{wt('dashboard.sectionKicker')}</p>
            <h2 id="wsa-features-title">{wt('dashboard.sectionTitle')}</h2>
          </div>
          {nextLesson && (
            <button
              type="button"
              className="wsa-text-btn"
              onClick={() =>
                onNavigate('learn', {
                  module: nextLesson.module.id,
                  lesson: nextLesson.lesson.id,
                })
              }
            >
              {wt('dashboard.pickUp')} <WomenIcon name="ArrowRight" size={16} />
            </button>
          )}
        </div>

        <div className="wsa-feature-grid">
          {FEATURE_DEFS.map((feature) => (
            <button
              key={feature.view}
              type="button"
              className={`wsa-feature-card wsa-tone-${feature.tone} ${feature.wide ? 'is-wide' : ''}`}
              onClick={() => onNavigate(feature.view)}
            >
              <span className="wsa-feature-icon">
                <WomenIcon name={feature.icon} size={24} />
              </span>
              <span className="wsa-feature-copy">
                <strong>{wt(feature.titleKey)}</strong>
                <span>{wt(feature.descKey)}</span>
              </span>
              <span className="wsa-feature-arrow" aria-hidden="true">
                <WomenIcon name="ArrowRight" size={18} />
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className="wsa-home-section" aria-labelledby="wsa-confidence-title">
        <div className="wsa-confidence-banner">
          <span className="wsa-confidence-icon" aria-hidden="true">
            <WomenIcon name="HeartHandshake" size={28} />
          </span>
          <div>
            <h2 id="wsa-confidence-title">{wt('dashboard.confidenceTitle')}</h2>
            <p>{wt('dashboard.confidenceText')}</p>
          </div>
          <button type="button" className="wsa-btn wsa-btn-quiet" onClick={() => onNavigate('practice')}>
            <WomenIcon name="Dumbbell" size={18} /> {wt('nav.practice')}
          </button>
          <Link to="/cyber-safety/message-checker" className="wsa-btn wsa-btn-primary" style={{ textDecoration: 'none' }}>
            <WomenIcon name="ScanSearch" size={18} />{' '}
            {getSmsText(language, 'sms.open')}
          </Link>
        </div>
      </section>
    </div>
  );
}
