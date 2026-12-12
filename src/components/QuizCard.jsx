import React from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import GameFeedback from './GameFeedback';
import SpeechButton from './SpeechButton';

export default function QuizCard({
  questionObj,
  questionNumber,
  totalQuestions,
  selectedOption,
  onSelectOption,
  questionLabel,
  correctText,
  wrongText,
}) {
  const isAnswered = selectedOption !== null;
  const isCorrect = selectedOption === questionObj.correctIndex;

  return (
    <div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 12,
          marginBottom: 14,
        }}
      >
        <span
          style={{
            fontWeight: 800,
            color: 'var(--kids-sky)',
            fontSize: '0.95rem',
          }}
        >
          {questionLabel} {questionNumber} / {totalQuestions}
        </span>
        <SpeechButton text={`${questionObj.q}. ${questionObj.options.join('. ')}`} />
      </div>

      <h3 style={{ margin: '0 0 18px', fontSize: '1.3rem', color: 'var(--ds-navy)' }}>
        {questionObj.q}
      </h3>

      <div className="option-btn-grid">
        {questionObj.options.map((opt, idx) => {
          let cls = 'option-choice-btn';
          if (isAnswered) {
            if (idx === selectedOption) {
              cls += isCorrect ? ' selected-correct' : ' selected-wrong';
            } else if (idx === questionObj.correctIndex) {
              cls += ' selected-correct';
            }
          }

          return (
            <button
              key={idx}
              type="button"
              className={cls}
              disabled={isAnswered}
              onClick={() => onSelectOption(idx)}
            >
              {isAnswered && idx === questionObj.correctIndex && (
                <CheckCircle2 size={18} aria-hidden="true" />
              )}
              {isAnswered && idx === selectedOption && !isCorrect && (
                <XCircle size={18} aria-hidden="true" />
              )}
              <span>{opt}</span>
            </button>
          );
        })}
      </div>

      {isAnswered && (
        <GameFeedback
          type={isCorrect ? 'success' : 'danger'}
          title={isCorrect ? correctText : wrongText}
          explanation={questionObj.explanation}
        />
      )}
    </div>
  );
}
