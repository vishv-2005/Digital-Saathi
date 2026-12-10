import React from 'react';
import {
  CheckCircle2,
  MessageSquare,
  PhoneIncoming,
  SearchCheck,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import {
  FACT_CHECK_CLASSIFICATIONS,
  SHARING_ACTIONS,
} from './factCheckData';

export default function CyberSafetyPhoneScreen({
  state,
  item,
  language,
  copy,
  dispatch,
}) {
  if (state.paused) {
    return {
      screenId: 'paused',
      simulationLabel: copy.phoneBrand,
      statusBadge: copy.pauseBtn,
      title: copy.pauseBtn,
      backLabel: copy.backPhoneBtn,
      homeLabel: copy.homePhoneBtn,
      content: (
        <>
          <span className="ds-cs-phone-tag">{copy.phoneSimTag}</span>
          <div className="ds-cs-phone-card">
            <p style={{ margin: 0 }}>{copy.pausedNotice}</p>
          </div>
          <button
            type="button"
            data-cs-action="resume"
            className="ds-cs-btn-primary"
            onClick={() => dispatch({ type: 'RESUME_SCENARIO' })}
          >
            {copy.resumeBtn}
          </button>
        </>
      ),
    };
  }

  if (state.mode === 'demonstration') {
    const tr = item.translations[language] || item.translations.en;
    const demoSteps = [
      { title: tr.title || tr.claimTitle, detail: tr.objective || tr.claimText },
      { title: copy.demoTitle, detail: tr.hint },
      {
        title: copy.completedBadge,
        detail:
          tr.explanation ||
          (item.nodes && Object.values(item.nodes).find((n) => n.type === 'complete')?.outcome?.[language]) ||
          tr.objective,
      },
    ];
    const current = demoSteps[state.demoStep] || demoSteps[0];
    return {
      screenId: `demo-${state.demoStep}`,
      simulationLabel: copy.phoneBrand,
      statusBadge: `${state.demoStep + 1}/3`,
      title: current.title,
      backLabel: copy.backPhoneBtn,
      homeLabel: copy.homePhoneBtn,
      content: (
        <>
          <span className="ds-cs-phone-tag">{copy.phoneSimTag}</span>
          <div className="ds-cs-phone-card">
            <p style={{ margin: 0 }}>{current.detail}</p>
          </div>
          <div className="ds-cs-actions">
            <button
              type="button"
              className="ds-cs-btn-secondary"
              disabled={state.demoStep === 0}
              onClick={() => dispatch({ type: 'PREV_DEMO' })}
            >
              {copy.prevDemoBtn}
            </button>
            <button
              type="button"
              className="ds-cs-btn-primary"
              disabled={state.demoStep === 2}
              onClick={() => dispatch({ type: 'ADVANCE_DEMO' })}
            >
              {copy.nextDemoBtn}
            </button>
          </div>
        </>
      ),
    };
  }

  if (state.kind === 'claim') {
    const fc = copy.factCheck;
    const tr = item.translations[language] || item.translations.en;
    const allInspected = state.inspectedEvidenceIds.length >= item.evidence.length;

    return {
      screenId: `claim-${state.factCheckStep}`,
      simulationLabel: copy.phoneBrand,
      statusBadge: `${state.inspectedEvidenceIds.length}/${item.evidence.length}`,
      title: tr.claimTitle,
      backLabel: copy.backPhoneBtn,
      homeLabel: copy.homePhoneBtn,
      content: (
        <>
          <span className="ds-cs-phone-tag">{copy.phoneSimTag}</span>
          <div className="ds-cs-phone-card">
            <small style={{ fontWeight: 700, color: '#475569' }}>{tr.senderLabel}</small>
            <p style={{ margin: 0, fontWeight: 700 }}>{tr.claimText}</p>
          </div>

          <strong style={{ fontSize: '0.92rem' }}>{fc.evidenceTitle}</strong>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {item.evidence.map((ev) => {
              const evTr = ev.translations[language] || ev.translations.en;
              const inspected = state.inspectedEvidenceIds.includes(ev.id);
              return (
                <button
                  key={ev.id}
                  type="button"
                  data-cs-evidence={ev.id}
                  aria-pressed={inspected}
                  className={`ds-cs-evidence-btn ${inspected ? 'is-inspected' : ''}`}
                  onClick={() => dispatch({ type: 'INSPECT_EVIDENCE', evidenceId: ev.id })}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                    <strong>{evTr.title}</strong>
                    <span className={`ds-cs-status-pill ${inspected ? 'is-done' : ''}`}>
                      {inspected ? fc.inspectedTag : fc.inspectPrompt}
                    </span>
                  </div>
                  {inspected && <span style={{ fontSize: '0.9rem' }}>{evTr.detail}</span>}
                </button>
              );
            })}
          </div>

          {allInspected && state.factCheckStep === 'classify' && (
            <>
              <strong style={{ fontSize: '0.92rem' }}>{fc.stepClassify}</strong>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {FACT_CHECK_CLASSIFICATIONS.map((cls) => (
                  <button
                    key={cls}
                    type="button"
                    data-cs-classify={cls}
                    className="ds-cs-btn-secondary"
                    onClick={() => dispatch({ type: 'SELECT_CLASSIFICATION', classification: cls })}
                  >
                    <SearchCheck size={18} aria-hidden="true" />
                    <span>{fc.classifications[cls]}</span>
                  </button>
                ))}
              </div>
            </>
          )}

          {state.factCheckStep === 'share' && (
            <>
              <strong style={{ fontSize: '0.92rem' }}>{fc.stepShare}</strong>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {SHARING_ACTIONS.map((act) => (
                  <button
                    key={act}
                    type="button"
                    data-cs-share={act}
                    className="ds-cs-btn-secondary"
                    onClick={() => dispatch({ type: 'SELECT_SHARING_ACTION', sharingAction: act })}
                  >
                    {fc.sharingActions[act]}
                  </button>
                ))}
              </div>
            </>
          )}

          {state.factCheckStep === 'complete' && (
            <div className="ds-cs-phone-card" style={{ borderColor: '#15803d', background: '#f0fdf4' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#14532d', fontWeight: 800 }}>
                <CheckCircle2 size={20} aria-hidden="true" />
                {copy.completedBadge}
              </span>
              <p style={{ margin: 0 }}>{tr.explanation}</p>
            </div>
          )}
        </>
      ),
    };
  }

  // Branching decision-graph scenario screen
  const node = item.nodes[state.currentNodeId];
  const tr = item.translations[language] || item.translations.en;
  const headerLabel =
    node.callerLabel?.[language] ||
    node.callerLabel?.en ||
    node.senderLabel?.[language] ||
    node.senderLabel?.en ||
    tr.title;

  const NodeIcon =
    node.type === 'call'
      ? PhoneIncoming
      : node.type === 'message'
      ? MessageSquare
      : node.type === 'feedback'
      ? ShieldAlert
      : node.type === 'complete'
      ? CheckCircle2
      : ShieldCheck;

  return {
    screenId: node.id,
    simulationLabel: copy.phoneBrand,
    statusBadge: item.objectiveId,
    title: headerLabel,
    backLabel: copy.backPhoneBtn,
    homeLabel: copy.homePhoneBtn,
    content: (
      <>
        <span className="ds-cs-phone-tag">{copy.phoneSimTag}</span>
        <div className="ds-cs-phone-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: node.type === 'feedback' ? '#b91c1c' : '#0f766e' }}>
            <NodeIcon size={20} aria-hidden="true" />
            <strong>{tr.title}</strong>
          </div>
          {node.summary && (
            <p style={{ margin: 0 }}>{node.summary[language] || node.summary.en}</p>
          )}
          {node.consequence && (
            <p style={{ margin: 0, color: '#7f1d1d', fontWeight: 700 }}>
              {node.consequence[language] || node.consequence.en}
            </p>
          )}
          {node.outcome && (
            <p style={{ margin: 0, color: '#14532d', fontWeight: 700 }}>
              {node.outcome[language] || node.outcome.en}
            </p>
          )}
        </div>

        {Array.isArray(node.choices) && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {node.choices.map((ch) => (
              <button
                key={ch.id}
                type="button"
                data-cs-choice={ch.id}
                className="ds-cs-btn-secondary"
                onClick={() => dispatch({ type: 'SELECT_CHOICE', choiceId: ch.id })}
              >
                {ch.labels[language] || ch.labels.en}
              </button>
            ))}
          </div>
        )}
      </>
    ),
  };
}
