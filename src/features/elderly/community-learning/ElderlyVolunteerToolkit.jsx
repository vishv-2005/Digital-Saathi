import React from 'react';
import { BookOpen, Clock, Info, Printer, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../../../hooks/useLanguage';
import {
  PRINTABLE_GUIDES,
  SESSION_TIMELINE_45M,
  VOLUNTEER_PRINCIPLES,
  VOLUNTEER_WORKSHOP_PLANS,
} from './communityWorkshopData';
import { COMMUNITY_TRANSLATIONS } from './communityTranslations';
import './communityLearning.css';

export default function ElderlyVolunteerToolkit({ onNavigateSection }) {
  const { language } = useLanguage();
  const copy = COMMUNITY_TRANSLATIONS[language] || COMMUNITY_TRANSLATIONS.en;
  const principles = VOLUNTEER_PRINCIPLES[language] || VOLUNTEER_PRINCIPLES.en;

  return (
    <section className="container cl-root" aria-labelledby="vt-heading">
      <header className="cl-header elderly-no-print">
        <h2 id="vt-heading">{copy.toolkitHeading}</h2>
        <p className="cl-subheading">{copy.toolkitSubheading}</p>
        <div className="cl-notice-banner" role="note">
          <Info size={18} aria-hidden="true" />
          <span>{copy.templateNotice}</span>
        </div>
      </header>

      <section className="cl-section elderly-no-print" aria-labelledby="vt-session-title">
        <h3 id="vt-session-title">{copy.sessionStructureTitle}</h3>
        <div className="cl-timeline-grid">
          {SESSION_TIMELINE_45M.map((item) => (
            <div key={item.stepId} className="cl-timeline-card">
              <span className="cl-time-pill">
                <Clock size={15} aria-hidden="true" /> {item.minutes}
              </span>
              <h4>{item.title[language] || item.title.en}</h4>
              <p>{item.detail[language] || item.detail.en}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="cl-section elderly-no-print" aria-labelledby="vt-plans-title">
        <h3 id="vt-plans-title">{copy.plansTitle}</h3>
        <div className="cl-grid">
          {VOLUNTEER_WORKSHOP_PLANS.map((plan) => (
            <article key={plan.planId} className="cl-card">
              <h4>{plan.title[language] || plan.title.en}</h4>
              <p>{plan.goal[language] || plan.goal.en}</p>
              <ol className="cl-plan-steps">
                {(plan.steps[language] || plan.steps.en).map((st, idx) => (
                  <li key={idx}>{st}</li>
                ))}
              </ol>
              <button
                type="button"
                className="vl-btn vl-btn-practice"
                onClick={() => onNavigateSection?.(`elderly-${plan.linkedActivityId}`)}
              >
                <BookOpen size={18} aria-hidden="true" /> {copy.openLinkedActivity}
              </button>
            </article>
          ))}
        </div>
      </section>

      <section className="cl-section elderly-no-print" aria-labelledby="vt-principles-title">
        <h3 id="vt-principles-title">{copy.principlesTitle}</h3>
        <ul className="cl-principles-list">
          {principles.map((p, idx) => (
            <li key={idx}>{p}</li>
          ))}
        </ul>
      </section>

      <section className="cl-section elderly-no-print" aria-labelledby="vt-obs-title">
        <h3 id="vt-obs-title">{copy.observationTitle}</h3>
        <p className="cl-meta-detail">{copy.observationNote}</p>
        <div className="cl-obs-pills">
          {copy.observationItems.map((item, idx) => (
            <span key={idx} className="cl-obs-pill">{item}</span>
          ))}
        </div>
      </section>

      <section className="cl-section cl-printable-area" aria-labelledby="vt-print-title">
        <div className="cl-print-head">
          <div>
            <h3 id="vt-print-title">{copy.printableTitle}</h3>
            <p className="cl-meta-detail">{copy.printPrivacyNote}</p>
          </div>
          <button
            type="button"
            className="vl-btn vl-btn-primary elderly-no-print"
            onClick={() => window.print?.()}
          >
            <Printer size={18} aria-hidden="true" /> {copy.printButton}
          </button>
        </div>

        <div className="cl-grid">
          {PRINTABLE_GUIDES.map((guide) => (
            <article key={guide.id} className="cl-print-card">
              <h4>{guide.title[language] || guide.title.en}</h4>
              <ul>
                {(guide.items[language] || guide.items.en).map((it, idx) => (
                  <li key={idx}>{it}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <footer className="cl-footer-note elderly-no-print">
        <ShieldCheck size={16} aria-hidden="true" /> {copy.privacyNotice}
      </footer>
    </section>
  );
}
