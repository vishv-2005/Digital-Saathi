import React, { useState } from 'react';
import { CheckCircle2, XCircle, ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import SpeechButton from '../../components/SpeechButton';
import GameFeedback from '../../components/GameFeedback';

export default function ScenarioTriageCard({
  scenarios,
  simulatorId,
  onCompleteSimulator,
  renderCardHeader,
  getPromptText,
}) {
  const { language, t } = useLanguage();
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({});

  const scenario = scenarios[index];
  const copy = scenario[language] || scenario.en;
  const selectedId = answers[scenario.id] ?? null;
  const isAnswered = selectedId !== null;
  const isCorrect = selectedId === scenario.correctChoiceId;

  const safeCount = scenarios.filter(
    (item) => answers[item.id] === item.correctChoiceId
  ).length;
  const allSolvedCorrectly = safeCount === scenarios.length;

  const handleSelect = (choiceId) => {
    const nextAnswers = { ...answers, [scenario.id]: choiceId };
    setAnswers(nextAnswers);

    const solvedAll = scenarios.every(
      (item) => nextAnswers[item.id] === item.correctChoiceId
    );
    if (solvedAll) {
      onCompleteSimulator(simulatorId);
    }
  };

  const handleReset = () => {
    setAnswers({});
    setIndex(0);
  };

  const promptText = getPromptText(copy);

  return (
    <div className="elderly-sim-card">
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 12,
          marginBottom: 14,
        }}
      >
        <span style={{ fontWeight: 800, color: 'var(--elderly-teal)' }}>
          {t('elderly.practiceSection.scenarioLabel')} {index + 1} / {scenarios.length} •{' '}
          {t('elderly.practiceSection.scoreLabel')}: {safeCount} / {scenarios.length}
        </span>
        <SpeechButton text={promptText} />
      </div>

      <div className="elderly-mock-phone">
        {renderCardHeader(copy, scenario)}
        <p style={{ margin: 0, fontSize: '1.08rem', fontWeight: 600, color: 'var(--ds-navy)' }}>
          {promptText}
        </p>
      </div>

      <div className="elderly-choice-grid">
        {copy.choices.map((choice) => {
          const picked = selectedId === choice.id;
          let cls = 'elderly-choice-btn';
          if (picked) {
            cls += choice.id === scenario.correctChoiceId ? ' is-correct' : ' is-wrong';
          }

          return (
            <button
              key={choice.id}
              type="button"
              className={cls}
              onClick={() => handleSelect(choice.id)}
            >
              {picked &&
                (choice.id === scenario.correctChoiceId ? (
                  <CheckCircle2 size={20} aria-hidden="true" />
                ) : (
                  <XCircle size={20} aria-hidden="true" />
                ))}
              <span>{choice.label}</span>
            </button>
          );
        })}
      </div>

      {isAnswered && (
        <GameFeedback
          type={isCorrect ? 'success' : 'danger'}
          title={isCorrect ? copy.successTitle : copy.wrongTitle}
          explanation={isCorrect ? copy.successExplanation : copy.wrongExplanation}
          tip={!isCorrect ? t('elderly.lessonsSection.tryAgainHint') : undefined}
        />
      )}

      {allSolvedCorrectly && (
        <GameFeedback
          type="success"
          title={`${t('elderly.practiceSection.completedLabel')}! (${safeCount} / ${scenarios.length})`}
          explanation={t('elderly.progress.subtitle')}
        />
      )}

      <div className="elderly-lesson-footer">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setIndex((i) => Math.max(0, i - 1))}
            disabled={index === 0}
          >
            <ArrowLeft size={18} aria-hidden="true" />
            <span>{t('elderly.practiceSection.prevScenarioBtn')}</span>
          </button>

          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setIndex((i) => Math.min(scenarios.length - 1, i + 1))}
            disabled={index === scenarios.length - 1}
          >
            <span>{t('elderly.practiceSection.nextScenarioBtn')}</span>
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>

        <button type="button" className="btn btn-secondary" onClick={handleReset}>
          <RotateCcw size={17} aria-hidden="true" />
          <span>{t('elderly.practiceSection.tryAgainBtn')}</span>
        </button>
      </div>
    </div>
  );
}
