import React, { useState } from 'react';
import SpeechButton from '../../components/SpeechButton';
import { getWomenScenarios } from './practice/womenPracticeData';
import { useWomenUi } from './i18n/useWomenUi';
import WomenIcon from './WomenIcon';
import WomenReadAloud from './WomenReadAloud';
import {
  practiceListNarration,
  scenarioFeedbackNarration,
  scenarioNarration,
} from './womenNarration';

function PracticeListView({ scenarios, progress, stats, onNavigate, wt }) {
  return (
    <div className="wsa-view wsa-practice">
      <header className="wsa-page-head">
        <div>
          <p className="wsa-kicker">{wt('practice.kicker')}</p>
          <h1 className="wsa-page-title" data-wsa-heading tabIndex={-1}>
            {wt('practice.title')}
          </h1>
          <p className="wsa-page-sub">{wt('practice.sub')}</p>
        </div>
        <div
          className="wsa-head-stat"
          aria-label={wt('practice.statAria', {
            done: stats.scenariosDone,
            total: stats.totalScenarios,
          })}
        >
          <span className="wsa-head-stat-number">{stats.scenariosDone}</span>
          <span className="wsa-head-stat-label">
            {wt('practice.statLabel', { total: stats.totalScenarios })}
          </span>
          <div className="wsa-bar" aria-hidden="true">
            <span style={{ width: `${stats.scenarioPct}%` }} />
          </div>
        </div>
      </header>

      <WomenReadAloud text={practiceListNarration(wt)} />

      <div className="wsa-scenario-grid">
        {scenarios.map((scenario) => {
          const result = progress.scenarioResults[scenario.id];
          const status =
            result === true ? 'correct' : result === false ? 'tried' : 'new';
          return (
            <button
              key={scenario.id}
              type="button"
              className={`wsa-scenario-card is-${status}`}
              onClick={() => onNavigate('practice', { scenario: scenario.id })}
            >
              <span className="wsa-scenario-number">{scenario.number}</span>
              <span className="wsa-scenario-card-copy">
                <span className="wsa-chip wsa-chip-category">{scenario.category}</span>
                <strong>{scenario.title}</strong>
                <span className="wsa-scenario-snippet">{scenario.situation}</span>
              </span>
              <span
                className="wsa-scenario-state"
                aria-label={
                  status === 'correct'
                    ? wt('practice.statusCorrect')
                    : status === 'tried'
                      ? wt('practice.statusTried')
                      : wt('practice.statusNew')
                }
              >
                {status === 'correct' ? (
                  <WomenIcon name="CheckCircle2" size={19} />
                ) : status === 'tried' ? (
                  <WomenIcon name="RefreshCw" size={17} />
                ) : (
                  <WomenIcon name="ChevronRight" size={19} />
                )}
              </span>
            </button>
          );
        })}
      </div>

      <div className="wsa-inline-note">
        <WomenIcon name="Volume2" size={18} />
        <p>{wt('practice.note')}</p>
      </div>
    </div>
  );
}

function ScenarioView({ scenario, scenarios, onNavigate, onRecord, wt }) {
  const [selectedId, setSelectedId] = useState(null);

  const selected = scenario.options.find((option) => option.id === selectedId) || null;
  const answered = Boolean(selected);
  const correct = selected?.id === scenario.correctOptionId;

  function handleAnswer(option) {
    if (selectedId) return;
    setSelectedId(option.id);
    onRecord(scenario.id, option.id === scenario.correctOptionId);
  }

  const nextScenario =
    scenarios[scenarios.findIndex((item) => item.id === scenario.id) + 1] || null;

  return (
    <div className="wsa-view wsa-scenario-view">
      <div className="wsa-scenario-toolbar">
        <button type="button" className="wsa-back" onClick={() => onNavigate('practice')}>
          <WomenIcon name="ArrowLeft" size={18} /> {wt('practice.allScenarios')}
        </button>
        <span className="wsa-chip wsa-chip-category">{scenario.category}</span>
        <span className="wsa-toolbar-count">
          {wt('practice.scenarioCount', {
            number: scenario.number,
            total: scenarios.length,
          })}
        </span>
      </div>

      <header className="wsa-scenario-head">
        <p className="wsa-kicker">{wt('practice.questionKicker')}</p>
        <h1 className="wsa-page-title" data-wsa-heading tabIndex={-1}>
          {scenario.title}
        </h1>
      </header>

      <WomenReadAloud
        text={scenarioNarration(wt, { ...scenario, total: scenarios.length })}
      />

      <section className="wsa-situation-card" aria-labelledby="wsa-situation-label">
        <div className="wsa-situation-top">
          <span className="wsa-icon-box">
            <WomenIcon name="MessageCircle" size={22} />
          </span>
          <span id="wsa-situation-label" className="wsa-kicker">
            {wt('practice.situation')}
          </span>
        </div>
        <p>{scenario.situation}</p>
      </section>

      <section className="wsa-answer-section" aria-labelledby="wsa-answer-title">
        <div className="wsa-answer-head">
          <h2 id="wsa-answer-title">{wt('practice.choose')}</h2>
        </div>

        <div className="wsa-option-list">
          {scenario.options.map((option) => {
            const isSelected = selectedId === option.id;
            const isCorrectOption = option.id === scenario.correctOptionId;
            let stateClass = '';
            if (answered && isCorrectOption) stateClass = 'is-correct';
            if (answered && isSelected && !isCorrectOption) stateClass = 'is-wrong';
            return (
              <button
                key={option.id}
                type="button"
                className={`wsa-option ${stateClass}`}
                onClick={() => handleAnswer(option)}
                disabled={answered}
                aria-pressed={isSelected}
              >
                <span className="wsa-option-letter">{option.letter}</span>
                <span>{option.label}</span>
                {answered && isCorrectOption && (
                  <WomenIcon name="CheckCircle2" size={20} className="wsa-option-mark" />
                )}
                {answered && isSelected && !isCorrectOption && (
                  <WomenIcon name="XCircle" size={20} className="wsa-option-mark" />
                )}
              </button>
            );
          })}
        </div>
      </section>

      {answered && (
        <section
          className={`wsa-feedback-card ${correct ? 'is-correct' : 'is-wrong'}`}
          aria-labelledby="wsa-feedback-title"
          role="status"
        >
          <div className="wsa-feedback-head">
            <span className="wsa-feedback-icon">
              <WomenIcon name={correct ? 'CheckCircle2' : 'Info'} size={26} />
            </span>
            <div>
              <p className="wsa-kicker">
                {correct ? wt('practice.safestChoice') : wt('practice.saferHighlighted')}
              </p>
              <h2 id="wsa-feedback-title">
                {correct ? wt('practice.wellSpotted') : wt('practice.commonTrap')}
              </h2>
            </div>
            <SpeechButton
              text={scenarioFeedbackNarration(wt, scenario, correct)}
            />
          </div>
          <p className="wsa-feedback-explanation">{scenario.explanation}</p>
          <div className="wsa-learning-points">
            <h3>{wt('practice.keepPoints')}</h3>
            <ul>
              {scenario.learningPoints.map((point) => (
                <li key={point}>
                  <WomenIcon name="BadgeCheck" size={16} />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="wsa-button-row">
            {nextScenario ? (
              <button
                type="button"
                className="wsa-btn wsa-btn-primary"
                onClick={() => onNavigate('practice', { scenario: nextScenario.id })}
              >
                {wt('practice.nextScenario')} <WomenIcon name="ArrowRight" size={17} />
              </button>
            ) : (
              <button
                type="button"
                className="wsa-btn wsa-btn-primary"
                onClick={() => onNavigate('progress')}
              >
                {wt('practice.seeProgress')} <WomenIcon name="BarChart3" size={17} />
              </button>
            )}
            <button
              type="button"
              className="wsa-btn wsa-btn-quiet"
              onClick={() => onNavigate('practice')}
            >
              <WomenIcon name="ListChecks" size={17} /> {wt('practice.allScenarios')}
            </button>
          </div>
        </section>
      )}
    </div>
  );
}

export default function WomenPractice({
  scenarioId,
  progress,
  stats,
  onNavigate,
  onRecord,
}) {
  const { language, wt } = useWomenUi();
  const scenarios = getWomenScenarios(language);
  const scenario = scenarioId
    ? scenarios.find((item) => item.id === scenarioId)
    : null;

  if (scenario) {
    return (
      <ScenarioView
        key={scenario.id}
        scenario={scenario}
        scenarios={scenarios}
        onNavigate={onNavigate}
        onRecord={onRecord}
        wt={wt}
      />
    );
  }

  return (
    <PracticeListView
      scenarios={scenarios}
      progress={progress}
      stats={stats}
      onNavigate={onNavigate}
      wt={wt}
    />
  );
}
