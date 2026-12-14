import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  MessageCircle,
  MessageSquareWarning,
  PhoneOff,
  RotateCcw,
  SearchCheck,
  ShieldAlert,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { CYBER_SAFETY_MODULES, CYBER_SAFETY_SCENARIOS } from './cyberSafetyData';
import { FACT_CHECK_CLAIMS, STOP_CHECKLIST_STEPS } from './factCheckData';

const MODULE_ICONS = {
  'phone-off': PhoneOff,
  'shield-alert': ShieldAlert,
  users: Users,
  'message-square-warning': MessageSquareWarning,
  'message-circle': MessageCircle,
  'search-check': SearchCheck,
};

export default function CyberSafetyDashboard({
  language,
  copy,
  mode,
  onSelectMode,
  progress,
  storageAvailable,
  resetWarning,
  onStartScenario,
  onStartClaim,
  onResetProgress,
}) {
  const [confirmingReset, setConfirmingReset] = useState(false);
  const [skippedSensitive, setSkippedSensitive] = useState(false);

  const totalItems = CYBER_SAFETY_SCENARIOS.length + FACT_CHECK_CLAIMS.length;
  const completedSkillIds = new Set([
    ...progress.completedGuidedTaskIds,
    ...progress.completedIndependentTaskIds,
    ...progress.assistedTaskIds,
  ]);

  const getStatusBadge = (id) => {
    if (progress.completedIndependentTaskIds.includes(id)) {
      return { text: copy.independentBadge, done: true };
    }
    if (progress.assistedTaskIds.includes(id)) {
      return { text: copy.assistedBadge, done: true };
    }
    if (progress.completedGuidedTaskIds.includes(id)) {
      return { text: copy.completedBadge, done: true };
    }
    if (progress.completedDemonstrationIds.includes(id)) {
      return { text: copy.demonstratedBadge, done: false };
    }
    return { text: copy.incompleteBadge, done: false };
  };

  return (
    <>
      <div className="ds-cs-banner" role="note">
        <span className="ds-cs-badge">
          <ShieldCheck size={16} aria-hidden="true" />
          {copy.practiceBanner}
        </span>
        <span className="ds-cs-banner-text">{copy.practiceSubnote}</span>
      </div>

      {(!storageAvailable || resetWarning) && (
        <div className="ds-cs-warning" role="status">
          <ShieldAlert size={22} style={{ flexShrink: 0 }} aria-hidden="true" />
          <span>{resetWarning ? copy.resetWarning : copy.storageWarning}</span>
        </div>
      )}

      <div className="ds-cs-summary-row">
        <div className="ds-cs-stat-card">
          <span style={{ display: 'block', fontSize: '0.92rem', fontWeight: 700, color: 'var(--ds-text-muted)' }}>
            {copy.progressLabel}
          </span>
          <span style={{ display: 'block', fontSize: '1.6rem', fontWeight: 800, color: 'var(--elderly-teal, #0f766e)' }}>
            {completedSkillIds.size} / {totalItems}
          </span>
        </div>
      </div>

      <div>
        <h3 style={{ margin: '0 0 6px' }}>{copy.modeTitle}</h3>
        <div className="ds-cs-mode-group" role="group" aria-label={copy.modeTitle}>
          {['demonstration', 'guided', 'independent'].map((m) => (
            <button
              key={m}
              type="button"
              data-cs-mode={m}
              aria-pressed={mode === m}
              className="ds-cs-mode-btn"
              onClick={() => onSelectMode(m)}
            >
              {copy.modes[m]}
            </button>
          ))}
        </div>
      </div>

      <div className="ds-cs-modules-grid">
        {CYBER_SAFETY_MODULES.map((mod) => {
          const IconComp = MODULE_ICONS[mod.icon] || ShieldCheck;
          const isFactCheck = mod.id === 'fake-or-real';
          const items = isFactCheck
            ? FACT_CHECK_CLAIMS
            : CYBER_SAFETY_SCENARIOS.filter((s) => s.moduleId === mod.id);

          return (
            <article key={mod.id} className="ds-cs-module-card">
              <div className="ds-cs-module-head">
                <span className="ds-cs-module-icon">
                  <IconComp size={24} aria-hidden="true" />
                </span>
                <h3 style={{ margin: 0, fontSize: '1.15rem' }}>
                  {mod.titles[language] || mod.titles.en}
                </h3>
              </div>
              <p style={{ margin: 0, color: 'var(--ds-text-muted)', fontSize: '0.95rem' }}>
                {mod.descriptions[language] || mod.descriptions.en}
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {items.map((item) => {
                  const tr = item.translations[language] || item.translations.en;
                  const badge = getStatusBadge(item.id);
                  const hiddenSensitive = item.isSensitive && skippedSensitive;
                  return (
                    <div key={item.id} className="ds-cs-item-card">
                      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 8, fontSize: '0.86rem', fontWeight: 700 }}>
                        <span>{item.objectiveId}</span>
                        {item.isSensitive && (
                          <span className="ds-cs-sensitive-pill">{copy.sensitiveTag}</span>
                        )}
                        <span className={`ds-cs-status-pill ${badge.done ? 'is-done' : ''}`}>
                          {badge.done && <CheckCircle2 size={14} aria-hidden="true" />}
                          {badge.text}
                        </span>
                      </div>
                      <strong style={{ fontSize: '1rem' }}>{tr.title || tr.claimTitle}</strong>
                      <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--ds-text-muted)' }}>
                        {tr.objective || tr.claimText}
                      </p>
                      {!hiddenSensitive && (
                        <div className="ds-cs-actions">
                          <button
                            type="button"
                            data-cs-item={item.id}
                            className="ds-cs-btn-primary"
                            style={{ flex: 1 }}
                            onClick={() => (isFactCheck ? onStartClaim(item.id) : onStartScenario(item.id))}
                          >
                            {badge.done ? copy.continueBtn : copy.startBtn}
                          </button>
                          {item.isSensitive && (
                            <button
                              type="button"
                              data-cs-action="skip-sensitive"
                              className="ds-cs-btn-secondary"
                              onClick={() => setSkippedSensitive(true)}
                            >
                              {copy.skipSensitiveBtn}
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </article>
          );
        })}
      </div>

      <div className="ds-cs-checklist-box">
        <h3 style={{ margin: '0 0 8px', fontSize: '1.1rem', color: '#0c4a6e' }}>
          {copy.factCheck.checklistTitle}
        </h3>
        <ul style={{ margin: 0, paddingLeft: 20, display: 'grid', gap: 4 }}>
          {STOP_CHECKLIST_STEPS.map((st) => (
            <li key={st.id} style={{ fontWeight: 600 }}>
              {st.labels[language] || st.labels.en}
            </li>
          ))}
        </ul>
      </div>

      <div className="ds-cs-pib-box">
        <h3 style={{ margin: '0 0 6px', fontSize: '1.1rem', color: '#14532d' }}>
          {copy.factCheck.pibNoteTitle}
        </h3>
        <p style={{ margin: 0, color: '#14532d', fontWeight: 600 }}>
          {copy.factCheck.pibNoteBody}
        </p>
      </div>

      <div className="ds-cs-fact-card" style={{ marginBottom: 16 }}>
        <h3 style={{ margin: '0 0 6px' }}>
          {language === 'hi'
            ? 'SMS सुरक्षा जाँच (SMS Suraksha)'
            : language === 'gu'
              ? 'SMS સુરક્ષા તપાસ (SMS Suraksha)'
              : 'SMS Safety Checker (SMS Suraksha)'}
        </h3>
        <p style={{ margin: '0 0 12px', color: 'var(--ds-text-muted)' }}>
          {language === 'hi'
            ? 'कोई संदिग्ध बैंक, KYC या OTP संदेश मिला है? अपने डिवाइस पर सुरक्षित रूप से जाँचें।'
            : language === 'gu'
              ? 'કોઈ શંકાસ્પદ બેંક, KYC કે OTP સંદેશ મળ્યો છે? તમારા ઉપકરણ પર સુરક્ષિત રીતે તપાસો.'
              : 'Received a suspicious bank, KYC, or OTP SMS? Check it privately on your device.'}
        </p>
        <Link to="/cyber-safety/sms-checker" className="ds-cs-btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, textDecoration: 'none' }}>
          <SearchCheck size={18} aria-hidden="true" />
          <span>
            {language === 'hi'
              ? 'SMS सुरक्षा जाँच खोलें'
              : language === 'gu'
                ? 'SMS સુરક્ષા તપાસ ખોલો'
                : 'Open SMS Safety Checker'}
          </span>
        </Link>
      </div>

      <div className="ds-cs-reset-box">
        {!confirmingReset ? (
          <button
            type="button"
            data-cs-action="request-reset"
            className="ds-cs-btn-secondary"
            onClick={() => setConfirmingReset(true)}
          >
            <RotateCcw size={18} aria-hidden="true" />
            <span>{copy.resetBtn}</span>
          </button>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, width: '100%' }}>
            <p style={{ margin: 0, fontWeight: 700 }}>{copy.confirmResetText}</p>
            <div className="ds-cs-actions">
              <button
                type="button"
                data-cs-action="confirm-reset"
                className="ds-cs-btn-danger"
                onClick={() => {
                  onResetProgress();
                  setConfirmingReset(false);
                }}
              >
                {copy.confirmResetBtn}
              </button>
              <button
                type="button"
                data-cs-action="cancel-reset"
                className="ds-cs-btn-secondary"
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
