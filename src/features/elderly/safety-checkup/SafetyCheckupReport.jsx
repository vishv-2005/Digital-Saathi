import React, { useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Printer,
  RefreshCw,
  RotateCcw,
  ShieldAlert,
  Smartphone,
} from 'lucide-react';
import VirtualPhone from '../smartphone/VirtualPhone';
import {
  SAFETY_CHECKUP_QUESTIONS,
  SAFETY_DOMAINS,
  SAFETY_RECOMMENDATIONS,
  getQuestionsForMode,
} from './safetyCheckupData';
import {
  compareSnapshots,
  computeCheckupSummary,
  generateRecommendations,
} from './safetyCheckupUtils';
import SafetySettingsPhoneScreen from './SafetySettingsPhoneScreen';

const DOMAIN_MAP = new Map(SAFETY_DOMAINS.map((d) => [d.id, d]));

export default function SafetyCheckupReport({
  state,
  language,
  copy,
  dispatch,
  onResetCheckup,
  onNavigateSection = null,
}) {
  const [confirmingReset, setConfirmingReset] = useState(false);
  const [showFullPlan, setShowFullPlan] = useState(false);

  const snapshot = state.latestSnapshot;
  if (!snapshot) return null;

  const questions = getQuestionsForMode(snapshot.formId);
  const summary = computeCheckupSummary(questions, snapshot.answers);
  const recommendations = generateRecommendations(
    questions,
    snapshot.answers,
    SAFETY_RECOMMENDATIONS
  );
  const comparison = state.previousSnapshot
    ? compareSnapshots(state.previousSnapshot, snapshot, SAFETY_CHECKUP_QUESTIONS)
    : null;

  const primaryRec = recommendations[0] || null;
  const visibleRecs = showFullPlan ? recommendations : primaryRec ? [primaryRec] : [];

  const handleOpenSection = (sectionId) => {
    if (onNavigateSection) {
      onNavigateSection(sectionId);
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const renderDeviceSteps = (tr) => {
    if (state.selectedDeviceType === 'android') return tr.androidSteps;
    if (state.selectedDeviceType === 'iphone') return tr.iphoneSteps;
    return tr.notSureSteps;
  };

  return (
    <div>
      <div className="ds-sc-card">
        <h3 data-sc-report-heading tabIndex={-1} style={{ margin: 0, fontSize: '1.4rem' }}>
          {copy.reportTitle}
        </h3>

        <div className="ds-sc-disclaimer" role="note">
          {copy.reportDisclaimer}
        </div>

        <div className="ds-sc-stats-grid">
          {summary.coverageSufficient && summary.reportedHabitsPercent !== null ? (
            <div className="ds-sc-stat-box">
              <strong style={{ display: 'block', fontSize: '0.9rem', color: 'var(--ds-text-muted)' }}>
                {copy.reportedHabitsLabel}
              </strong>
              <span style={{ fontSize: '1.6rem', fontWeight: 800, color: '#0f766e' }}>
                {summary.reportedHabitsPercent}%
              </span>
            </div>
          ) : (
            <div className="ds-sc-stat-box" style={{ gridColumn: '1 / -1' }}>
              <p style={{ margin: 0, fontWeight: 700 }}>{copy.insufficientCoverageNote}</p>
            </div>
          )}

          <div className="ds-sc-stat-box">
            <strong style={{ display: 'block', fontSize: '0.9rem', color: 'var(--ds-text-muted)' }}>
              {copy.coverageLabel}
            </strong>
            <span style={{ fontSize: '1.4rem', fontWeight: 800 }}>
              {summary.coveragePercent !== null ? `${summary.coveragePercent}%` : '—'}
            </span>
          </div>

          <div className="ds-sc-stat-box">
            <strong>{copy.countsLabels.followed}: </strong>
            <span>{summary.yesCount}</span>
          </div>
          <div className="ds-sc-stat-box">
            <strong>{copy.countsLabels.improve}: </strong>
            <span>{summary.noCount}</span>
          </div>
          <div className="ds-sc-stat-box">
            <strong>{copy.countsLabels.verify}: </strong>
            <span>{summary.unsureCount}</span>
          </div>
          <div className="ds-sc-stat-box">
            <strong>{copy.countsLabels.skipped}: </strong>
            <span>{summary.skippedCount}</span>
          </div>
          <div className="ds-sc-stat-box">
            <strong>{copy.countsLabels.na}: </strong>
            <span>{summary.notApplicableCount}</span>
          </div>
        </div>
      </div>

      {/* 8-Domain Summary */}
      <div className="ds-sc-card">
        <h3 style={{ margin: 0, fontSize: '1.2rem' }}>{copy.domainsTitle}</h3>
        <div className="ds-sc-domain-grid">
          {summary.domainSummaries.map((dom) => {
            const meta = DOMAIN_MAP.get(dom.domainId);
            const title = meta ? meta.titles[language] || meta.titles.en : dom.domainId;
            let statusText = copy.domainStatuses.insufficient;
            if (dom.noCount > 0) statusText = copy.domainStatuses.improve;
            else if (dom.unsureCount > 0) statusText = copy.domainStatuses.verify;
            else if (dom.yesCount > 0) statusText = copy.domainStatuses.followed;

            return (
              <div key={dom.domainId} className="ds-sc-domain-card">
                <strong>
                  {meta?.code}. {title}
                </strong>
                <span style={{ fontSize: '0.9rem', fontWeight: 700, color: '#0f766e' }}>
                  {statusText}
                </span>
                <small style={{ color: 'var(--ds-text-muted)' }}>
                  {copy.countsLabels.followed}: {dom.yesCount} · {copy.countsLabels.improve}: {dom.noCount} · {copy.countsLabels.verify}: {dom.unsureCount}
                </small>
              </div>
            );
          })}
        </div>
      </div>

      {/* Personalized Recommendations */}
      <div className="ds-sc-card">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 10 }}>
          <h3 style={{ margin: 0, fontSize: '1.25rem' }}>
            {showFullPlan ? copy.fullPlanTitle : copy.firstRecTitle}
          </h3>
          {recommendations.length > 1 && (
            <button
              type="button"
              data-sc-action="toggle-full-plan"
              className="ds-sc-btn-secondary"
              onClick={() => setShowFullPlan((v) => !v)}
            >
              {showFullPlan ? copy.firstRecTitle : `${copy.fullPlanTitle} (${recommendations.length})`}
            </button>
          )}
        </div>

        <div>
          <strong style={{ display: 'block', marginBottom: 6 }}>{copy.deviceSelectTitle}</strong>
          <div className="ds-sc-actions" role="group" aria-label={copy.deviceSelectTitle}>
            {['android', 'iphone', 'not_sure'].map((dev) => (
              <button
                key={dev}
                type="button"
                data-sc-device={dev}
                aria-pressed={state.selectedDeviceType === dev}
                className={
                  state.selectedDeviceType === dev ? 'ds-sc-btn-primary' : 'ds-sc-btn-secondary'
                }
                onClick={() => dispatch({ type: 'SET_DEVICE_TYPE', deviceType: dev })}
              >
                {copy.devices[dev]}
              </button>
            ))}
          </div>
          <small style={{ display: 'block', marginTop: 6, color: 'var(--ds-text-muted)' }}>
            {copy.deviceVersionNote}
          </small>
        </div>

        {visibleRecs.length === 0 ? (
          <p style={{ margin: 0, fontWeight: 700, color: '#14532d' }}>{copy.noRecsMessage}</p>
        ) : (
          visibleRecs.map((rec) => {
            const tr = rec.translations[language] || rec.translations.en;
            const recStatus = state.recommendationProgress[rec.id] || 'not_started';
            return (
              <article
                key={rec.id}
                data-sc-rec={rec.id}
                style={{
                  border: '1.5px solid #cbd5e1',
                  borderRadius: 16,
                  padding: 16,
                  background: '#f8fafc',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                }}
              >
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 8 }}>
                  <span className={`ds-sc-tier-pill tier-${rec.priorityTier}`}>
                    Tier {rec.priorityTier} · {rec.actionKind === 'verify' ? copy.countsLabels.verify : copy.countsLabels.improve}
                  </span>
                  <span style={{ fontWeight: 700, color: '#0f766e' }}>
                    {copy.recStatuses[recStatus]}
                  </span>
                </div>

                <h4 style={{ margin: 0, fontSize: '1.15rem' }}>{tr.title}</h4>
                <p style={{ margin: 0 }}>
                  <strong>{copy.recSections.whySeeing}</strong> {tr.whySeeing}
                </p>
                <p style={{ margin: 0 }}>
                  <strong>{copy.recSections.whyMatters}</strong> {tr.whyMatters}
                </p>
                <div>
                  <strong>{copy.recSections.steps}</strong>
                  <ul style={{ margin: '6px 0 0', paddingLeft: 20 }}>
                    {tr.steps.map((st, idx) => (
                      <li key={idx}>{st}</li>
                    ))}
                  </ul>
                </div>
                <p style={{ margin: 0 }}>
                  <strong>{copy.recSections.whereSettings}</strong> {renderDeviceSteps(tr)}
                </p>

                <div className="ds-sc-actions">
                  {rec.simGuideId && (
                    <button
                      type="button"
                      data-sc-open-sim={rec.simGuideId}
                      className="ds-sc-btn-primary"
                      onClick={() =>
                        dispatch({
                          type: state.activeSimGuideId === rec.simGuideId ? 'CLOSE_SIM_GUIDE' : 'OPEN_SIM_GUIDE',
                          guideId: rec.simGuideId,
                        })
                      }
                    >
                      <Smartphone size={18} aria-hidden="true" />
                      <span>
                        {state.activeSimGuideId === rec.simGuideId ? copy.closeSimBtn : copy.openSimBtn}
                      </span>
                    </button>
                  )}

                  {rec.existingSectionId && rec.existingSectionId !== 'elderly-safety-checkup' && (
                    <button
                      type="button"
                      className="ds-sc-btn-secondary"
                      onClick={() => handleOpenSection(rec.existingSectionId)}
                    >
                      <ExternalLink size={16} aria-hidden="true" />
                      <span>{copy.openRelatedModuleBtn}</span>
                    </button>
                  )}

                  <button
                    type="button"
                    data-sc-mark-reviewed={rec.id}
                    className="ds-sc-btn-secondary"
                    onClick={() =>
                      dispatch({
                        type: 'SET_REC_STATUS',
                        recId: rec.id,
                        recStatus: 'instructions_reviewed',
                      })
                    }
                  >
                    {copy.markReviewedBtn}
                  </button>

                  <button
                    type="button"
                    data-sc-mark-completed={rec.id}
                    className="ds-sc-btn-secondary"
                    onClick={() =>
                      dispatch({
                        type: 'SET_REC_STATUS',
                        recId: rec.id,
                        recStatus: 'user_reports_completed',
                      })
                    }
                  >
                    <CheckCircle2 size={16} aria-hidden="true" />
                    <span>{copy.markCompletedBtn}</span>
                  </button>

                  <button
                    type="button"
                    className="ds-sc-btn-secondary"
                    onClick={() =>
                      dispatch({
                        type: 'SET_REC_STATUS',
                        recId: rec.id,
                        recStatus: 'needs_help',
                      })
                    }
                  >
                    {copy.markHelpBtn}
                  </button>
                </div>

                {state.activeSimGuideId === rec.simGuideId && rec.simGuideId && (
                  <div className="ds-sc-sim-grid" style={{ marginTop: 10 }}>
                    <div className="ds-sc-phone-card">
                      <strong>{copy.trustedHelpTitle}</strong>
                      <p style={{ margin: 0 }}>{copy.trustedHelpNote}</p>
                    </div>
                    <VirtualPhone
                      phone={{ screen: 'home', history: [], quickOpen: false }}
                      copy={{ back: copy.backPhoneBtn, home: copy.homePhoneBtn }}
                      customScreen={SafetySettingsPhoneScreen({
                        guideId: rec.simGuideId,
                        simPracticeState: state.simPracticeState,
                        language,
                        copy,
                        dispatch,
                        onCompleteGuide: () =>
                          dispatch({
                            type: 'SET_REC_STATUS',
                            recId: rec.id,
                            recStatus: 'practised_in_simulator',
                          }),
                      })}
                      onAction={(act) => {
                        if (act === 'home' || act === 'back') {
                          dispatch({ type: 'CLOSE_SIM_GUIDE' });
                        }
                      }}
                    />
                  </div>
                )}
              </article>
            );
          })
        )}
      </div>

      {/* Follow-up Recheck & Comparison */}
      <div className="ds-sc-card">
        <h3 style={{ margin: 0, fontSize: '1.2rem' }}>{copy.recheckTitle}</h3>
        <p style={{ margin: 0, color: 'var(--ds-text-muted)' }}>{copy.recheckNote}</p>

        {comparison && comparison.compatible && (
          <div className="ds-sc-stats-grid">
            <div className="ds-sc-stat-box">
              <strong>{copy.recheckMatchedLabel}: </strong>
              <span>{comparison.matchedCount}</span>
            </div>
            <div className="ds-sc-stat-box">
              <strong>{copy.recheckNewlyFollowed}: </strong>
              <span>{comparison.newlyFollowed}</span>
            </div>
            <div className="ds-sc-stat-box">
              <strong>{copy.recheckStillAttention}: </strong>
              <span>{comparison.stillNeedsAttention}</span>
            </div>
            <div className="ds-sc-stat-box">
              <strong>{copy.recheckNowUnsure}: </strong>
              <span>{comparison.nowUnsure}</span>
            </div>
          </div>
        )}

        {comparison && !comparison.compatible && (
          <p style={{ margin: 0, fontWeight: 700 }}>{copy.recheckIncompatible}</p>
        )}

        <div className="ds-sc-actions">
          <button
            type="button"
            data-sc-action="recheck"
            className="ds-sc-btn-primary"
            onClick={() => dispatch({ type: 'START_RECHECK', formId: snapshot.formId })}
          >
            <RefreshCw size={18} aria-hidden="true" />
            <span>{copy.recheckBtn}</span>
          </button>

          <button
            type="button"
            className="ds-sc-btn-secondary"
            onClick={() => {
              if (typeof window !== 'undefined' && window.print) window.print();
            }}
          >
            <Printer size={18} aria-hidden="true" />
            <span>{copy.printChecklistBtn}</span>
          </button>
        </div>
      </div>

      {/* Reset Confirmation */}
      <div className="ds-sc-card">
        {!confirmingReset ? (
          <div className="ds-sc-actions">
            <button
              type="button"
              data-sc-action="request-reset"
              className="ds-sc-btn-secondary"
              onClick={() => setConfirmingReset(true)}
            >
              <RotateCcw size={18} aria-hidden="true" />
              <span>{copy.resetBtn}</span>
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <p style={{ margin: 0, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}>
              <ShieldAlert size={20} color="#b91c1c" aria-hidden="true" />
              {copy.confirmResetText}
            </p>
            <div className="ds-sc-actions">
              <button
                type="button"
                data-sc-action="confirm-reset"
                className="ds-sc-btn-danger"
                onClick={() => {
                  onResetCheckup();
                  setConfirmingReset(false);
                }}
              >
                {copy.confirmResetBtn}
              </button>
              <button
                type="button"
                data-sc-action="cancel-reset"
                className="ds-sc-btn-secondary"
                onClick={() => setConfirmingReset(false)}
              >
                {copy.cancelResetBtn}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
