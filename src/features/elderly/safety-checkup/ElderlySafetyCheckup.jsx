import React, { useEffect, useReducer, useRef, useState } from 'react';
import { ClipboardCheck, ShieldAlert, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../../../hooks/useLanguage';
import { getSafetyCheckupCopy } from './safetyCheckupTranslations';
import { createInitialCheckupState, safetyCheckupReducer } from './safetyCheckupReducer';
import {
  clearCheckupRecord,
  getBrowserStorage,
  loadCheckupRecord,
  saveCheckupRecord,
} from './safetyCheckupProgress';
import SafetyCheckupRunner from './SafetyCheckupRunner';
import SafetyCheckupReport from './SafetyCheckupReport';
import './safetyCheckup.css';

export default function ElderlySafetyCheckup({ onNavigateSection = null }) {
  const { language } = useLanguage();
  const copy = getSafetyCheckupCopy(language);
  const sectionRef = useRef(null);

  // Privacy-first default: in-memory only unless user opts in OR a saved record already exists from prior opt-in
  const [initialLoaded] = useState(() => loadCheckupRecord(getBrowserStorage()));
  const [persistOptIn, setPersistOptIn] = useState(() => initialLoaded.hasSavedData);
  const [storageAvailable, setStorageAvailable] = useState(() => initialLoaded.available);
  const [resetWarning, setResetWarning] = useState(false);

  const [state, dispatch] = useReducer(safetyCheckupReducer, initialLoaded.record, (rec) =>
    createInitialCheckupState(initialLoaded.hasSavedData ? rec : null)
  );

  useEffect(() => {
    if (!persistOptIn) return;
    const saved = saveCheckupRecord(getBrowserStorage(), state);
    setStorageAvailable(saved.available);
  }, [
    persistOptIn,
    state.status,
    state.formId,
    state.questionIndex,
    state.answers,
    state.hasDraft,
    state.previousSnapshot,
    state.latestSnapshot,
    state.recommendationProgress,
    state.selectedDeviceType,
  ]);

  const handleTogglePersist = (checked) => {
    setPersistOptIn(checked);
    setResetWarning(false);
    if (!checked) {
      const cleared = clearCheckupRecord(getBrowserStorage());
      setResetWarning(cleared.warning);
    } else {
      const saved = saveCheckupRecord(getBrowserStorage(), state);
      setStorageAvailable(saved.available);
    }
  };

  const handleResetCheckup = () => {
    dispatch({ type: 'RESET_CHECKUP' });
    if (persistOptIn) {
      const cleared = clearCheckupRecord(getBrowserStorage());
      setStorageAvailable(cleared.available);
      setResetWarning(cleared.warning);
    }
  };

  const handleStartPrivateSession = () => {
    setPersistOptIn(false);
    dispatch({ type: 'START_PRIVATE_SESSION' });
  };

  const focusReportHeading = () => {
    requestAnimationFrame(() => {
      sectionRef.current?.querySelector('[data-sc-report-heading]')?.focus();
    });
  };

  return (
    <section
      id="elderly-safety-checkup"
      ref={sectionRef}
      className="elderly-section elderly-section-alt ds-sc-section"
      aria-labelledby="elderly-safety-checkup-title"
    >
      <div className="container">
        <div className="elderly-section-header">
          <div>
            <h2 id="elderly-safety-checkup-title" className="elderly-section-title">
              {copy.sectionTitle}
            </h2>
            <p className="elderly-section-desc">{copy.sectionSubtitle}</p>
          </div>
        </div>

        <div className="ds-sc-banner" role="note">
          <span className="ds-sc-badge">
            <ShieldCheck size={16} aria-hidden="true" />
            {copy.privacyBadge}
          </span>
          <span className="ds-sc-banner-text">{copy.introNotice}</span>
        </div>

        {((persistOptIn && !storageAvailable) || resetWarning) && (
          <div className="ds-sc-warning" role="status">
            <ShieldAlert size={22} style={{ flexShrink: 0 }} aria-hidden="true" />
            <span>{resetWarning ? copy.resetWarning : copy.storageWarning}</span>
          </div>
        )}

        <div style={{ marginBottom: 18 }}>
          <label className="ds-sc-optin-label">
            <input
              type="checkbox"
              data-sc-optin="persist"
              checked={persistOptIn}
              onChange={(e) => handleTogglePersist(e.target.checked)}
            />
            <span>
              <strong style={{ display: 'block' }}>{copy.persistOptInLabel}</strong>
              <small style={{ color: 'var(--ds-text-muted)', fontWeight: 500 }}>
                {copy.persistOptInNote}
              </small>
            </span>
          </label>
        </div>

        {state.status === 'introduction' && (
          <>
            <div className="ds-sc-mode-grid">
              <div className="ds-sc-card" style={{ marginBottom: 0 }}>
                <h3 style={{ margin: 0, fontSize: '1.2rem' }}>{copy.quickTitle}</h3>
                <p style={{ margin: 0, color: 'var(--ds-text-muted)' }}>{copy.quickDesc}</p>
                <button
                  type="button"
                  data-sc-start="quick"
                  className="ds-sc-btn-primary"
                  onClick={() => dispatch({ type: 'START_CHECKUP', formId: 'quick' })}
                >
                  <ClipboardCheck size={18} aria-hidden="true" />
                  <span>{copy.startQuickBtn}</span>
                </button>
              </div>

              <div className="ds-sc-card" style={{ marginBottom: 0 }}>
                <h3 style={{ margin: 0, fontSize: '1.2rem' }}>{copy.detailedTitle}</h3>
                <p style={{ margin: 0, color: 'var(--ds-text-muted)' }}>{copy.detailedDesc}</p>
                <button
                  type="button"
                  data-sc-start="detailed"
                  className="ds-sc-btn-secondary"
                  onClick={() => dispatch({ type: 'START_CHECKUP', formId: 'detailed' })}
                >
                  <ClipboardCheck size={18} aria-hidden="true" />
                  <span>{copy.startDetailedBtn}</span>
                </button>
              </div>
            </div>

            {(state.hasDraft || state.latestSnapshot) && (
              <div className="ds-sc-actions">
                {state.hasDraft && (
                  <button
                    type="button"
                    data-sc-action="continue-draft"
                    className="ds-sc-btn-primary"
                    onClick={() => dispatch({ type: 'CONTINUE_DRAFT' })}
                  >
                    {copy.continueDraftBtn}
                  </button>
                )}
                {state.latestSnapshot && (
                  <button
                    type="button"
                    data-sc-action="view-report"
                    className="ds-sc-btn-secondary"
                    onClick={() => {
                      dispatch({ type: 'VIEW_REPORT' });
                      focusReportHeading();
                    }}
                  >
                    {copy.viewReportBtn}
                  </button>
                )}
                <button
                  type="button"
                  data-sc-action="private-session"
                  className="ds-sc-btn-secondary"
                  onClick={handleStartPrivateSession}
                >
                  {copy.privateSessionBtn}
                </button>
              </div>
            )}
          </>
        )}

        {['in_progress', 'paused', 'review'].includes(state.status) && (
          <SafetyCheckupRunner
            state={state}
            language={language}
            copy={copy}
            dispatch={dispatch}
            onFocusReport={focusReportHeading}
          />
        )}

        {state.status === 'submitted' && (
          <SafetyCheckupReport
            state={state}
            language={language}
            copy={copy}
            dispatch={dispatch}
            onResetCheckup={handleResetCheckup}
            onNavigateSection={onNavigateSection}
          />
        )}
      </div>
    </section>
  );
}
