import React, { useState } from 'react';
import {
  Search,
  AlertTriangle,
  ShieldCheck,
  ArrowRight,
  RotateCcw,
  MessageSquareWarning,
} from 'lucide-react';
import { scamSimulatorScenarios } from '../../data/games';
import { useLanguage } from '../../hooks/useLanguage';
import { useProgress } from '../../hooks/useProgress';
import ProgressBar from '../../components/ProgressBar';
import GameFeedback from '../../components/GameFeedback';
import SpeechButton from '../../components/SpeechButton';

export default function ScamSimulator() {
  const { language, t } = useLanguage();
  const { recordScamScore } = useProgress();

  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState(null); // true = scam, false = safe
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const scenario = scamSimulatorScenarios[index];
  const content = scenario[language] || scenario.en;
  const answered = choice !== null;
  const isRight = answered && choice === scenario.isScam;

  const handleDecision = (pickedScam) => {
    if (answered) return;
    setChoice(pickedScam);
    if (pickedScam === scenario.isScam) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (index + 1 < scamSimulatorScenarios.length) {
      setIndex((i) => i + 1);
      setChoice(null);
    } else {
      setFinished(true);
      recordScamScore(score, scamSimulatorScenarios.length);
    }
  };

  const handleRestart = () => {
    setIndex(0);
    setChoice(null);
    setScore(0);
    setFinished(false);
  };

  return (
    <section id="kids-scam" className="kids-section">
      <div className="container">
        <div className="kids-section-header">
          <div>
            <h2 className="kids-section-title">{t('kids.scamSection.title')}</h2>
            <p className="kids-section-desc">{t('kids.scamSection.subtitle')}</p>
          </div>
          <SpeechButton
            text={`${t('kids.scamSection.title')}. ${t('kids.scamSection.subtitle')}`}
          />
        </div>

        <div className="scam-sim-box">
          {finished ? (
            <div>
              <h3 style={{ marginTop: 0 }}>{t('kids.scamSection.finishTitle')}</h3>
              <p style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--ds-teal)' }}>
                {t('kids.gamesSection.scoreLabel')}: {score} / {scamSimulatorScenarios.length}
              </p>
              <GameFeedback
                type="success"
                title={t('kids.gamesSection.gameCompletedMsg')}
                explanation={t('kids.quizSection.encourageHigh')}
              />
              <div style={{ marginTop: 18 }}>
                <button type="button" className="btn btn-primary" onClick={handleRestart}>
                  <RotateCcw size={17} aria-hidden="true" />
                  <span>{t('kids.scamSection.restartBtn')}</span>
                </button>
              </div>
            </div>
          ) : (
            <>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: 10,
                  marginBottom: 14,
                }}
              >
                <span style={{ fontWeight: 800, color: '#b45309' }}>
                  <Search size={17} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 6 }} aria-hidden="true" />
                  {t('kids.scamSection.progressLabel')} {index + 1} / {scamSimulatorScenarios.length} — {content.category}
                </span>
                <span style={{ fontWeight: 800, color: 'var(--kids-sky)' }}>
                  {t('kids.gamesSection.scoreLabel')}: {score}
                </span>
              </div>

              <ProgressBar
                value={index + (answered ? 1 : 0)}
                max={scamSimulatorScenarios.length}
              />

              <div className="scam-phone-bubble">
                <div className="scam-sender-bar">
                  <span>
                    <MessageSquareWarning size={15} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 6 }} aria-hidden="true" />
                    {content.sender}
                  </span>
                  <span>{content.time}</span>
                </div>
                <p style={{ margin: 0, fontSize: '1.1rem', lineHeight: 1.55 }}>{content.message}</p>
              </div>

              <p style={{ fontWeight: 700, marginBottom: 12 }}>{t('kids.scamSection.inspectPrompt')}</p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                <button
                  type="button"
                  className="btn"
                  style={{ background: '#fee2e2', color: '#7f1d1d', borderColor: '#dc2626' }}
                  disabled={answered}
                  onClick={() => handleDecision(true)}
                >
                  <AlertTriangle size={18} aria-hidden="true" />
                  <span>{t('kids.scamSection.suspiciousBtn')}</span>
                </button>

                <button
                  type="button"
                  className="btn"
                  style={{ background: '#dcfce7', color: '#14532d', borderColor: '#16a34a' }}
                  disabled={answered}
                  onClick={() => handleDecision(false)}
                >
                  <ShieldCheck size={18} aria-hidden="true" />
                  <span>{t('kids.scamSection.safeBtn')}</span>
                </button>
              </div>

              {answered && (
                <div style={{ marginTop: 18 }}>
                  <GameFeedback
                    type={isRight ? 'success' : 'danger'}
                    title={
                      isRight
                        ? t('kids.lessonsSection.correctLabel')
                        : t('kids.lessonsSection.incorrectLabel')
                    }
                  />

                  <div className="scam-flag-grid" style={{ marginTop: 14 }}>
                    <div className="card" style={{ padding: 16, background: '#fffbeb', borderColor: '#fde68a' }}>
                      <strong style={{ display: 'block', marginBottom: 6, color: '#92400e' }}>
                        {t('kids.scamSection.whatSuspicious')}
                      </strong>
                      <p style={{ margin: 0, fontSize: '0.95rem' }}>{content.suspiciousDetails}</p>
                    </div>
                    <div className="card" style={{ padding: 16, background: '#fef2f2', borderColor: '#fecaca' }}>
                      <strong style={{ display: 'block', marginBottom: 6, color: '#991b1b' }}>
                        {t('kids.scamSection.whyDangerous')}
                      </strong>
                      <p style={{ margin: 0, fontSize: '0.95rem' }}>{content.whyDangerous}</p>
                    </div>
                  </div>

                  <div className="card" style={{ padding: 16, background: '#f0fdf4', borderColor: '#bbf7d0' }}>
                    <strong style={{ display: 'block', marginBottom: 6, color: '#166534' }}>
                      {t('kids.scamSection.whatToDo')}
                    </strong>
                    <p style={{ margin: 0, fontSize: '0.96rem', fontWeight: 600 }}>{content.whatToDo}</p>
                  </div>

                  <div style={{ marginTop: 16 }}>
                    <button type="button" className="btn btn-primary" onClick={handleNext}>
                      <span>{t('kids.scamSection.nextScenario')}</span>
                      <ArrowRight size={17} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
