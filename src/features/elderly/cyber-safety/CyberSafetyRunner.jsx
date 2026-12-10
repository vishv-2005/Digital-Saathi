import React, { useState } from 'react';
import { ArrowLeft, HelpCircle, PauseCircle, PlayCircle, RotateCcw } from 'lucide-react';
import SpeechButton from '../../../components/SpeechButton';
import GameFeedback from '../../../components/GameFeedback';
import VirtualPhone from '../smartphone/VirtualPhone';
import CyberSafetyPhoneScreen from './CyberSafetyPhoneScreen';

export default function CyberSafetyRunner({
  state,
  item,
  language,
  copy,
  dispatch,
  onUseHint,
  onRestart,
  onExit,
}) {
  const [showHint, setShowHint] = useState(false);
  const tr = item.translations[language] || item.translations.en;

  const feedbackBanner = (() => {
    if (state.complete) {
      const msg =
        tr.explanation ||
        (item.nodes && item.nodes[state.currentNodeId]?.outcome?.[language]) ||
        (item.nodes && item.nodes[state.currentNodeId]?.outcome?.en) ||
        '';
      return { type: 'success', title: copy.completedBadge, explanation: msg };
    }
    if (state.feedbackKey === 'wrong-classification') {
      return { type: 'danger', title: copy.factCheck.stepClassify, explanation: copy.factCheck.wrongClassification };
    }
    if (state.feedbackKey === 'unsafe-sharing') {
      return { type: 'danger', title: copy.factCheck.stepShare, explanation: copy.factCheck.unsafeSharing };
    }
    return null;
  })();

  const narrationText = [
    tr.title || tr.claimTitle,
    tr.objective || tr.claimText,
    feedbackBanner?.explanation || '',
    showHint ? tr.hint : '',
  ]
    .filter(Boolean)
    .join(' ');

  const customScreen = CyberSafetyPhoneScreen({
    state,
    item,
    language,
    copy,
    dispatch,
  });

  const handlePhoneNav = (actionId) => {
    if (actionId === 'back') dispatch({ type: 'BACK' });
    else if (actionId === 'home') onExit();
  };

  return (
    <div className="ds-cs-runner-grid">
      <div className="ds-cs-coach">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 8 }}>
          <span className="ds-cs-badge">{copy.practiceBanner}</span>
          {item.isSensitive && <span className="ds-cs-sensitive-pill">{copy.sensitiveTag}</span>}
        </div>

        <p style={{ margin: 0, fontWeight: 700, color: 'var(--ds-text-muted)' }}>
          {item.objectiveId} · {copy.modes[state.mode]}
        </p>

        <h3 data-cs-active-title tabIndex={-1} style={{ margin: 0, fontSize: '1.35rem' }}>
          {tr.title || tr.claimTitle}
        </h3>
        <p style={{ margin: 0, fontSize: '1.05rem', fontWeight: 600 }}>
          {tr.objective || tr.claimText}
        </p>

        <SpeechButton text={narrationText} />

        {feedbackBanner && (
          <GameFeedback
            type={feedbackBanner.type}
            title={feedbackBanner.title}
            explanation={feedbackBanner.explanation}
          />
        )}

        {showHint && !state.complete && (
          <GameFeedback type="info" title={copy.hintBtn} explanation={tr.hint} />
        )}

        <div className="ds-cs-actions">
          {!state.complete && (
            <button
              type="button"
              data-cs-action="hint"
              className="ds-cs-btn-secondary"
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

          {!state.complete && (
            <button
              type="button"
              data-cs-action={state.paused ? 'resume' : 'pause'}
              className="ds-cs-btn-secondary"
              onClick={() => dispatch({ type: state.paused ? 'RESUME_SCENARIO' : 'PAUSE_SCENARIO' })}
            >
              {state.paused ? <PlayCircle size={18} aria-hidden="true" /> : <PauseCircle size={18} aria-hidden="true" />}
              <span>{state.paused ? copy.resumeBtn : copy.pauseBtn}</span>
            </button>
          )}

          <button
            type="button"
            data-cs-action="restart"
            className="ds-cs-btn-secondary"
            onClick={() => {
              setShowHint(false);
              onRestart();
            }}
          >
            <RotateCcw size={18} aria-hidden="true" />
            <span>{copy.restartBtn}</span>
          </button>

          <button
            type="button"
            data-cs-action="exit"
            className="ds-cs-btn-secondary"
            onClick={onExit}
          >
            <ArrowLeft size={18} aria-hidden="true" />
            <span>{copy.backToDashboard}</span>
          </button>
        </div>
      </div>

      <VirtualPhone
        phone={{ screen: 'home', history: [], quickOpen: false }}
        copy={{ back: copy.backPhoneBtn, home: copy.homePhoneBtn }}
        customScreen={customScreen}
        onAction={handlePhoneNav}
      />
    </div>
  );
}
