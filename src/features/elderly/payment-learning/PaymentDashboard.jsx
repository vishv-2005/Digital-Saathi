import React, { useState } from 'react';
import {
  ArrowLeftRight,
  CheckCircle2,
  History,
  LifeBuoy,
  ScanLine,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Wallet,
} from 'lucide-react';
import { PAYMENT_MODULES, PAYMENT_SCENARIOS } from './paymentData';
import { formatPaise, OPENING_BALANCE_PAISE } from './paymentUtils';

const MODULE_ICONS = {
  wallet: Wallet,
  scan: ScanLine,
  'arrow-left-right': ArrowLeftRight,
  history: History,
  'shield-alert': ShieldAlert,
  'life-buoy': LifeBuoy,
};

export default function PaymentDashboard({
  language,
  copy,
  mode,
  onSelectMode,
  progress,
  storageAvailable,
  resetWarning,
  onStartScenario,
  onResetProgress,
}) {
  const [confirmingReset, setConfirmingReset] = useState(false);
  const completedSkillIds = new Set([
    ...progress.completedGuidedTaskIds,
    ...progress.completedIndependentTaskIds,
    ...progress.assistedTaskIds,
  ]);

  const getScenarioStatusBadge = (scenarioId) => {
    if (progress.completedIndependentTaskIds.includes(scenarioId)) {
      return { text: copy.independentBadge, done: true };
    }
    if (progress.assistedTaskIds.includes(scenarioId)) {
      return { text: copy.assistedBadge, done: true };
    }
    if (progress.completedGuidedTaskIds.includes(scenarioId)) {
      return { text: copy.completedBadge, done: true };
    }
    if (progress.completedDemonstrationIds.includes(scenarioId)) {
      return { text: copy.demonstratedBadge, done: false };
    }
    return { text: copy.incompleteBadge, done: false };
  };

  return (
    <>
      <div className="ds-pay-banner" role="note">
        <span className="ds-pay-badge">
          <ShieldCheck size={16} aria-hidden="true" />
          {copy.practiceBanner}
        </span>
        <span className="ds-pay-banner-text">{copy.practiceSubnote}</span>
      </div>

      {(!storageAvailable || resetWarning) && (
        <div className="ds-pay-warning" role="status">
          <ShieldAlert size={22} style={{ flexShrink: 0 }} aria-hidden="true" />
          <span>{resetWarning ? copy.resetWarning : copy.storageWarning}</span>
        </div>
      )}

      <div className="ds-pay-summary-row">
        <div className="ds-pay-stat-card">
          <span className="ds-pay-stat-label">{copy.balanceLabel}</span>
          <span className="ds-pay-stat-value">{formatPaise(OPENING_BALANCE_PAISE, language)}</span>
        </div>
        <div className="ds-pay-stat-card">
          <span className="ds-pay-stat-label">{copy.progressLabel}</span>
          <span className="ds-pay-stat-value">
            {completedSkillIds.size} / {PAYMENT_SCENARIOS.length}
          </span>
        </div>
      </div>

      <div>
        <h3 style={{ margin: '0 0 6px' }}>{copy.modeTitle}</h3>
        <div className="ds-pay-mode-group" role="group" aria-label={copy.modeTitle}>
          {['demonstration', 'guided', 'independent'].map((m) => (
            <button
              key={m}
              type="button"
              data-pay-mode={m}
              aria-pressed={mode === m}
              className="ds-pay-mode-btn"
              onClick={() => onSelectMode(m)}
            >
              {copy.modes[m]}
            </button>
          ))}
        </div>
        <p style={{ margin: '0 0 20px', color: 'var(--ds-text-muted)' }}>
          {copy.modeNotes[mode]}
        </p>
      </div>

      <div className="ds-pay-modules-grid">
        {PAYMENT_MODULES.map((mod) => {
          const IconComp = MODULE_ICONS[mod.icon] || Wallet;
          const scenarios = PAYMENT_SCENARIOS.filter((s) => s.moduleId === mod.id);
          return (
            <article key={mod.id} className="ds-pay-module-card">
              <div className="ds-pay-module-head">
                <span className="ds-pay-module-icon">
                  <IconComp size={24} aria-hidden="true" />
                </span>
                <div>
                  <h3 style={{ margin: 0, fontSize: '1.15rem' }}>
                    {mod.titles[language] || mod.titles.en}
                  </h3>
                </div>
              </div>
              <p style={{ margin: 0, color: 'var(--ds-text-muted)', fontSize: '0.95rem' }}>
                {mod.descriptions[language] || mod.descriptions.en}
              </p>

              <div className="ds-pay-scenario-list">
                {scenarios.map((sc) => {
                  const tr = sc.translations[language] || sc.translations.en;
                  const badge = getScenarioStatusBadge(sc.id);
                  return (
                    <div key={sc.id} className="ds-pay-scenario-item">
                      <div className="ds-pay-scenario-meta">
                        <span>{sc.objectiveId}</span>
                        <span className={`ds-pay-status-pill ${badge.done ? 'is-done' : ''}`}>
                          {badge.done && <CheckCircle2 size={14} aria-hidden="true" />}
                          {badge.text}
                        </span>
                      </div>
                      <strong style={{ fontSize: '1rem' }}>{tr.title}</strong>
                      <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--ds-text-muted)' }}>
                        {tr.objective}
                      </p>
                      <button
                        type="button"
                        data-pay-scenario={sc.id}
                        className="ds-pay-btn-primary"
                        onClick={() => onStartScenario(sc.id)}
                      >
                        {badge.done ? copy.continueBtn : copy.startBtn}
                      </button>
                    </div>
                  );
                })}
              </div>
            </article>
          );
        })}
      </div>

      <div className="ds-pay-genuine-help">
        <h3 style={{ margin: '0 0 6px', fontSize: '1.1rem', color: '#14532d' }}>
          {copy.screens.genuineHelpTitle}
        </h3>
        <p style={{ margin: 0, color: '#14532d', fontWeight: 600 }}>
          {copy.screens.genuineHelpNote}
        </p>
      </div>

      <div className="ds-pay-reset-box">
        {!confirmingReset ? (
          <button
            type="button"
            data-pay-action="request-reset"
            className="ds-pay-btn-secondary"
            onClick={() => setConfirmingReset(true)}
          >
            <RotateCcw size={18} aria-hidden="true" />
            <span>{copy.resetProgressBtn}</span>
          </button>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, width: '100%' }}>
            <p style={{ margin: 0, fontWeight: 700 }}>{copy.confirmResetText}</p>
            <div className="ds-pay-coach-actions">
              <button
                type="button"
                data-pay-action="confirm-reset"
                className="ds-pay-btn-danger"
                onClick={() => {
                  onResetProgress();
                  setConfirmingReset(false);
                }}
              >
                {copy.confirmResetBtn}
              </button>
              <button
                type="button"
                data-pay-action="cancel-reset"
                className="ds-pay-btn-secondary"
                onClick={() => setConfirmingReset(false)}
              >
                {copy.cancelResetBtn}
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
