import React, { useState } from 'react';
import { ArrowLeft, HelpCircle, History, RotateCcw } from 'lucide-react';
import SpeechButton from '../../../components/SpeechButton';
import GameFeedback from '../../../components/GameFeedback';
import VirtualPhone from '../smartphone/VirtualPhone';
import PaymentPhoneScreen from './PaymentPhoneScreen';
import { formatPaise } from './paymentUtils';

export default function PaymentPracticeRunner({
  state,
  scenario,
  language,
  copy,
  dispatch,
  onUseHint,
  onRestart,
  onExit,
}) {
  const [showHint, setShowHint] = useState(false);
  const tr = scenario.translations[language] || scenario.translations.en;

  const errorText =
    state.mismatchReason && copy.errors[state.mismatchReason]
      ? copy.errors[state.mismatchReason]
      : null;

  const narrationText = [
    tr.title,
    tr.objective,
    tr.prompt,
    state.complete ? tr.successMessage : '',
    errorText || '',
    showHint ? tr.hint : '',
  ]
    .filter(Boolean)
    .join(' ');

  const customScreen = PaymentPhoneScreen({
    state,
    scenario,
    language,
    copy,
    dispatch,
  });

  const handlePhoneNav = (actionId) => {
    if (actionId === 'back') {
      dispatch({ type: 'BACK' });
    } else if (actionId === 'home') {
      onExit();
    }
  };

  return (
    <div className="ds-pay-runner-grid">
      <div className="ds-pay-coach">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 8 }}>
          <span className="ds-pay-badge">{copy.practiceBanner}</span>
          <span style={{ fontWeight: 800, color: '#0f766e' }}>
            {copy.balanceLabel}: {formatPaise(state.balancePaise, language)}
          </span>
        </div>

        <p style={{ margin: 0, fontWeight: 700, color: 'var(--ds-text-muted)' }}>
          {scenario.objectiveId} · {copy.modes[state.mode]}
        </p>

        <h3 data-pay-scenario-title tabIndex={-1} style={{ margin: 0, fontSize: '1.35rem' }}>
          {tr.title}
        </h3>
        <p style={{ margin: 0, fontSize: '1.05rem', fontWeight: 600 }}>{tr.prompt}</p>

        <SpeechButton text={narrationText} />

        {state.complete && (
          <GameFeedback
            type={state.status === 'failed' ? 'info' : 'success'}
            title={copy.completedBadge}
            explanation={tr.successMessage}
          />
        )}

        {!state.complete && errorText && (
          <GameFeedback
            type="danger"
            title={tr.wrongMessage}
            explanation={errorText}
          />
        )}

        {showHint && !state.complete && (
          <GameFeedback type="info" title={copy.hintBtn} explanation={tr.hint} />
        )}

        <div className="ds-pay-coach-actions">
          {!state.complete && (
            <button
              type="button"
              data-pay-action="hint"
              className="ds-pay-btn-secondary"
              aria-expanded={showHint}
              onClick={() => {
                const next = !showHint;
                setShowHint(next);
                if (next) onUseHint();
              }}
            >
              <HelpCircle size={18} aria-hidden="true" />
              <span>{showHint ? copy.hideHintBtn : copy.hintBtn}</span>
            </button>
          )}

          <button
            type="button"
            data-pay-action="toggle-history"
            className="ds-pay-btn-secondary"
            onClick={() =>
              dispatch({ type: state.showHistoryOverlay ? 'CLOSE_HISTORY' : 'OPEN_HISTORY' })
            }
          >
            <History size={18} aria-hidden="true" />
            <span>{state.showHistoryOverlay ? copy.closeHistoryBtn : copy.historyBtn}</span>
          </button>

          <button
            type="button"
            data-pay-action="restart"
            className="ds-pay-btn-secondary"
            onClick={() => {
              setShowHint(false);
              onRestart();
            }}
          >
            <RotateCcw size={18} aria-hidden="true" />
            <span>{copy.restartActivity}</span>
          </button>

          <button
            type="button"
            data-pay-action="exit"
            className="ds-pay-btn-secondary"
            onClick={onExit}
          >
            <ArrowLeft size={18} aria-hidden="true" />
            <span>{copy.backToDashboard}</span>
          </button>
        </div>
      </div>

      <VirtualPhone
        phone={{ screen: 'home', history: [], quickOpen: false }}
        copy={{ back: copy.phoneBackBtn, home: copy.phoneHomeBtn }}
        customScreen={customScreen}
        onAction={handlePhoneNav}
      />
    </div>
  );
}
