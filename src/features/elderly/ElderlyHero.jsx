import React from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  BookOpen,
  ShieldCheck,
  Award,
  LifeBuoy,
  Home,
  ArrowDown,
  ArrowLeft,
  ClipboardCheck,
  FileBarChart2,
  Smartphone,
  Wallet,
} from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import SpeechButton from '../../components/SpeechButton';
import { getAssessmentCopy } from './assessments/assessmentUtils';

export default function ElderlyHero({ activeSection, onNavigateSection }) {
  const { language, t } = useLanguage();
  const assessmentCopy = getAssessmentCopy(language);

  const subnavItems = [
    { id: 'elderly-overview', label: t('elderly.subnav.overview'), icon: Home },
    { id: 'elderly-assessment', label: assessmentCopy.subnavLabel, icon: ClipboardCheck },
    { id: 'elderly-lessons', label: t('elderly.subnav.lessons'), icon: BookOpen },
    { id: 'elderly-practice', label: t('elderly.subnav.practice'), icon: ShieldCheck },
    { id: 'elderly-smartphone', label: { en: 'Practice phone', hi: 'अभ्यास फ़ोन', gu: 'અભ્યાસ ફોન' }[language], icon: Smartphone },
    { id: 'elderly-payment', label: { en: 'Payment practice', hi: 'भुगतान अभ्यास', gu: 'ચુકવણી પ્રેક્ટિસ' }[language], icon: Wallet },
    { id: 'elderly-cyber-safety', label: { en: 'Cyber & Fake/Real', hi: 'साइबर और असली/नकली', gu: 'સાયબર અને સાચું/ખોટું' }[language], icon: ShieldCheck },
    { id: 'elderly-quiz', label: t('elderly.subnav.quiz'), icon: Award },
    { id: 'elderly-report', label: assessmentCopy.reportNavLabel, icon: FileBarChart2 },
    { id: 'elderly-help', label: t('elderly.subnav.help'), icon: LifeBuoy },
  ];

  return (
    <>
      <section id="elderly-overview" className="elderly-hero">
        <div className="container elderly-hero-grid">
          <div>
            <span className="home-hero-pill">
              <Users size={18} aria-hidden="true" />
              {t('elderly.badge')}
            </span>
            <h1 className="home-hero-title">{t('elderly.title')}</h1>
            <p className="home-hero-subtitle">{t('elderly.subtitle')}</p>

            <div className="elderly-hero-actions">
              <button
                type="button"
                className="btn btn-yellow"
                onClick={() => onNavigateSection('elderly-lessons')}
              >
                <BookOpen size={18} aria-hidden="true" />
                <span>{t('elderly.startLearningBtn')}</span>
                <ArrowDown size={18} aria-hidden="true" />
              </button>

              <button
                type="button"
                className="btn btn-outline-light"
                onClick={() => onNavigateSection('elderly-practice')}
              >
                <ShieldCheck size={18} aria-hidden="true" />
                <span>{t('elderly.practiceBtn')}</span>
              </button>

              <button
                type="button"
                className="btn btn-outline-light"
                onClick={() => onNavigateSection('elderly-help')}
              >
                <LifeBuoy size={18} aria-hidden="true" />
                <span>{t('elderly.subnav.help')}</span>
              </button>

              <Link to="/" className="btn btn-outline-light">
                <ArrowLeft size={18} aria-hidden="true" />
                <span>{t('elderly.backHome')}</span>
              </Link>
            </div>

            <div className="elderly-hero-tts-wrap">
              <SpeechButton text={t('elderly.readHeroAloud')} />
            </div>
          </div>

          <aside className="elderly-emblem-card" aria-label={t('elderly.emblemCaption')}>
            <img
              src={`${import.meta.env.BASE_URL}images/elderly/elderly-emblem.svg`}
              alt={t('elderly.emblemCaption')}
            />
            <strong>{t('elderly.emblemCaption')}</strong>
            <p style={{ margin: '8px 0 0', color: 'var(--ds-text-muted)' }}>
              {t('elderly.noticeTitle')}
            </p>
          </aside>
        </div>
      </section>

      <div className="elderly-subnav-wrap">
        <div className="container">
          <nav className="elderly-subnav" aria-label={`${t('nav.elderly')} — ${t('elderly.subnav.overview')}`}>
            {subnavItems.map((item) => {
              const IconComp = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`elderly-subnav-btn ${isActive ? 'active' : ''}`}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={() => onNavigateSection(item.id)}
                >
                  <IconComp size={18} aria-hidden="true" />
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
