import React from 'react';
import { LifeBuoy } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import SpeechButton from '../../components/SpeechButton';

export default function KidsHelp() {
  const { t } = useLanguage();
  const steps = t('kids.helpSection.steps');
  const fullSpeech = `${t('kids.helpSection.title')}. ${t('kids.helpSection.message')} ${
    Array.isArray(steps) ? steps.map((s, i) => `${i + 1}. ${s}`).join(' ') : ''
  }`;

  return (
    <section id="kids-help" className="kids-section">
      <div className="container">
        <div className="help-banner">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              gap: 16,
            }}
          >
            <div style={{ maxWidth: 680 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                <LifeBuoy size={30} color="#fde047" aria-hidden="true" />
                <h2 className="kids-section-title" style={{ color: '#ffffff', margin: 0 }}>
                  {t('kids.helpSection.title')}
                </h2>
              </div>
              <p style={{ margin: 0, fontSize: '1.08rem', color: '#e0f2fe' }}>
                {t('kids.helpSection.message')}
              </p>
            </div>

            <SpeechButton text={fullSpeech} />
          </div>

          <div className="help-steps-grid">
            {Array.isArray(steps) &&
              steps.map((step, idx) => (
                <div key={idx} className="help-step-card">
                  <span className="help-step-num">{idx + 1}</span>
                  <p style={{ margin: 0, fontWeight: 700, fontSize: '0.96rem' }}>{step}</p>
                </div>
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}
