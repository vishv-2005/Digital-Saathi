import React from 'react';
import { PhoneOff, ShieldAlert, FileCheck2, HeartHandshake, PhoneCall } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import SpeechButton from '../../components/SpeechButton';
import { ELDERLY_EMERGENCY_STEPS } from './elderlyData';

const STEP_ICONS = {
  PhoneOff,
  ShieldAlert,
  FileCheck2,
};

export default function ElderlyEmergencyHelp() {
  const { language, t } = useLanguage();

  const speechSummary = [
    t('elderly.helpSection.title'),
    t('elderly.helpSection.subtitle'),
    ...ELDERLY_EMERGENCY_STEPS.map((step) => {
      const c = step[language] || step.en;
      return `${step.number}. ${c.title}. ${c.desc}`;
    }),
    t('elderly.helpSection.helplineNote'),
  ].join(' ');

  return (
    <section id="elderly-help" className="elderly-section elderly-section-alt">
      <div className="container">
        <div className="elderly-section-header">
          <div>
            <h2 className="elderly-section-title">{t('elderly.helpSection.title')}</h2>
            <p className="elderly-section-desc">{t('elderly.helpSection.subtitle')}</p>
          </div>
          <SpeechButton text={speechSummary} />
        </div>

        <h3 style={{ margin: '0 0 16px', color: 'var(--ds-navy)', fontSize: '1.25rem' }}>
          {t('elderly.helpSection.stepsTitle')}
        </h3>

        <div className="elderly-help-grid">
          {ELDERLY_EMERGENCY_STEPS.map((step) => {
            const copy = step[language] || step.en;
            const IconComp = STEP_ICONS[step.icon] || ShieldAlert;
            return (
              <article key={step.number} className="elderly-help-card">
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                  <span className="elderly-step-badge">{step.number}</span>
                  <IconComp size={22} color="#0f766e" aria-hidden="true" />
                  <h4 style={{ margin: 0, color: 'var(--ds-navy)', fontSize: '1.12rem' }}>
                    {copy.title}
                  </h4>
                </div>
                <p style={{ margin: 0, color: 'var(--ds-text-muted)' }}>{copy.desc}</p>
              </article>
            );
          })}
        </div>

        <div className="elderly-helpline-banner">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
              <HeartHandshake size={24} color="#15803d" aria-hidden="true" />
              <h3 style={{ margin: 0, color: 'var(--ds-navy)', fontSize: '1.2rem' }}>
                {t('elderly.helpSection.familyTitle')}
              </h3>
            </div>
            <p style={{ margin: 0, color: 'var(--ds-text-muted)' }}>
              {t('elderly.helpSection.familyDesc')}
            </p>
          </div>

          <div
            style={{
              background: '#f0fdf4',
              border: '1.5px solid #bbf7d0',
              borderRadius: 'var(--radius-md)',
              padding: 18,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
              <PhoneCall size={22} color="#0f766e" aria-hidden="true" />
              <h3 style={{ margin: 0, color: 'var(--ds-navy)', fontSize: '1.2rem' }}>
                {t('elderly.helpSection.helplineTitle')}
              </h3>
            </div>
            <p style={{ margin: 0, color: '#14532d', fontWeight: 600 }}>
              {t('elderly.helpSection.helplineNote')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
