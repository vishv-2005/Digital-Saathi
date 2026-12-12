import React, { useState } from 'react';
import { CheckCircle2, Landmark, RotateCcw } from 'lucide-react';
import { useLanguage } from '../../../../hooks/useLanguage';
import GameFeedback from '../../../../components/GameFeedback';
import SpeechButton from '../../../../components/SpeechButton';
import VirtualPhone from '../../smartphone/VirtualPhone';
import { ASSISTANCE_SOURCES } from '../assistanceSources';
import { getAssistanceCopy } from '../assistanceTranslations';
import { GOVERNMENT_SERVICES } from './governmentServicesData';
import OfficialResourceLink from '../OfficialResourceLink';
import '../assistance.css';

const SOURCE_MAP = new Map(ASSISTANCE_SOURCES.map((s) => [s.sourceId, s]));

export default function ElderlyGovernmentServices({
  completedIds = [],
  storageAvailable = true,
  onCompleteTask,
  onResetProgress,
}) {
  const { language } = useLanguage();
  const copy = getAssistanceCopy(language);
  const [activeId, setActiveId] = useState(null);
  const [selectedChoiceId, setSelectedChoiceId] = useState(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const activeService = GOVERNMENT_SERVICES.find((s) => s.id === activeId) || null;
  const isCorrect = activeService && selectedChoiceId === activeService.correctChoiceId;

  const handleSelectChoice = (choiceId) => {
    setSelectedChoiceId(choiceId);
    if (activeService && choiceId === activeService.correctChoiceId && onCompleteTask) {
      onCompleteTask('government', activeService.id);
    }
  };

  return (
    <section
      id="elderly-government-services"
      className="elderly-section elderly-section-alt ds-help-section"
      aria-labelledby="elderly-gov-title"
    >
      <div className="container">
        <div className="elderly-section-header">
          <div>
            <span className="ds-help-badge-practice">{copy.practiceBadge}</span>
            <h2 id="elderly-gov-title" className="elderly-section-title" style={{ marginTop: 8 }}>
              {copy.govTitle}
            </h2>
            <p className="elderly-section-desc">{copy.govSubtitle}</p>
          </div>
        </div>

        {!storageAvailable && (
          <div className="ds-help-warning-box" role="status" style={{ marginBottom: 16 }}>
            {copy.storageWarning}
          </div>
        )}

        {!activeService ? (
          <>
            <div className="ds-help-grid" style={{ marginBottom: 18 }}>
              {GOVERNMENT_SERVICES.map((svc) => {
                const done = completedIds.includes(svc.id);
                return (
                  <article key={svc.id} className="ds-help-card" style={{ marginBottom: 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                      <Landmark size={22} color="#0f766e" aria-hidden="true" />
                      {done && <CheckCircle2 size={20} color="#15803d" aria-hidden="true" />}
                    </div>
                    <h3 style={{ margin: 0, fontSize: '1.15rem' }}>
                      {svc.titles[language] || svc.titles.en}
                    </h3>
                    <p style={{ margin: 0, color: 'var(--ds-text-muted)' }}>
                      {svc.descriptions[language] || svc.descriptions.en}
                    </p>
                    <button
                      type="button"
                      data-gov-service={svc.id}
                      className="ds-help-btn-primary"
                      onClick={() => {
                        setActiveId(svc.id);
                        setSelectedChoiceId(null);
                      }}
                    >
                      {svc.titles[language] || svc.titles.en}
                    </button>
                  </article>
                );
              })}
            </div>

            <div className="ds-help-card">
              {!confirmReset ? (
                <button
                  type="button"
                  data-gov-action="request-reset"
                  className="ds-help-btn-secondary"
                  onClick={() => setConfirmReset(true)}
                >
                  <RotateCcw size={18} aria-hidden="true" />
                  <span>{copy.resetBtn}</span>
                </button>
              ) : (
                <div className="ds-help-actions">
                  <p style={{ margin: 0, width: '100%', fontWeight: 700 }}>{copy.confirmResetText}</p>
                  <button
                    type="button"
                    data-gov-action="confirm-reset"
                    className="ds-help-btn-primary"
                    onClick={() => {
                      if (onResetProgress) onResetProgress();
                      setConfirmReset(false);
                    }}
                  >
                    {copy.confirmResetBtn}
                  </button>
                  <button
                    type="button"
                    className="ds-help-btn-secondary"
                    onClick={() => setConfirmReset(false)}
                  >
                    {copy.cancelResetBtn}
                  </button>
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="ds-help-sim-grid">
            <div className="ds-help-card">
              <span className="ds-help-badge-practice">{copy.practiceBadge}</span>
              <h3 style={{ margin: 0 }}>{activeService.titles[language] || activeService.titles.en}</h3>
              <p style={{ margin: 0 }}>{activeService.question[language] || activeService.question.en}</p>
              <SpeechButton
                text={`${activeService.titles[language] || activeService.titles.en}. ${activeService.question[language] || activeService.question.en}`}
              />
              {selectedChoiceId && (
                <GameFeedback
                  type={isCorrect ? 'success' : 'danger'}
                  title={isCorrect ? 'Safe Choice!' : 'Careful — try again'}
                  explanation={activeService.descriptions[language] || activeService.descriptions.en}
                />
              )}
              <OfficialResourceLink
                resource={SOURCE_MAP.get(activeService.sourceId)}
                externalLabel={copy.externalNotice}
              />
              <button
                type="button"
                data-gov-action="back"
                className="ds-help-btn-secondary"
                onClick={() => setActiveId(null)}
              >
                {copy.govTitle}
              </button>
            </div>

            <VirtualPhone
              phone={{ screen: 'home', history: [], quickOpen: false }}
              copy={{ back: 'Back', home: 'Close' }}
              customScreen={{
                screenId: activeService.id,
                simulationLabel: activeService.titles[language] || activeService.titles.en,
                statusBadge: 'DEMO',
                title: activeService.demoCard.title[language] || activeService.demoCard.title.en,
                backLabel: 'Back',
                homeLabel: 'Close',
                content: (
                  <>
                    <span className="ds-help-phone-tag">{activeService.demoCard.badge}</span>
                    <div className="ds-help-phone-card">
                      <strong>{activeService.demoCard.title[language] || activeService.demoCard.title.en}</strong>
                      <small>{activeService.demoCard.issuer[language] || activeService.demoCard.issuer.en}</small>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                      {activeService.choices.map((ch) => (
                        <button
                          key={ch.id}
                          type="button"
                          data-gov-choice={ch.id}
                          aria-pressed={selectedChoiceId === ch.id}
                          className="ds-help-btn-secondary"
                          onClick={() => handleSelectChoice(ch.id)}
                        >
                          {ch.labels[language] || ch.labels.en}
                        </button>
                      ))}
                    </div>
                  </>
                ),
              }}
              onAction={(act) => {
                if (act === 'home' || act === 'back') setActiveId(null);
              }}
            />
          </div>
        )}
      </div>
    </section>
  );
}
