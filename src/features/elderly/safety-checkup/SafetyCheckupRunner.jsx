import React from 'react';
import { ArrowLeft, ArrowRight, PauseCircle, PlayCircle, SkipForward } from 'lucide-react';
import SpeechButton from '../../../components/SpeechButton';
import { SAFETY_DOMAINS, getQuestionsForMode } from './safetyCheckupData';

const DOMAIN_MAP = new Map(SAFETY_DOMAINS.map((d) => [d.id, d]));

export default function SafetyCheckupRunner({
  state,
  language,
  copy,
  dispatch,
  onFocusReport,
}) {
  const questions = getQuestionsForMode(state.formId);

  if (state.status === 'paused') {
    return (
      <div className="ds-sc-card" role="status">
        <p style={{ margin: 0, fontWeight: 700, fontSize: '1.1rem' }}>{copy.pausedNotice}</p>
        <div className="ds-sc-actions">
          <button
            type="button"
            data-sc-action="resume"
            className="ds-sc-btn-primary"
            onClick={() => dispatch({ type: 'RESUME_CHECKUP' })}
          >
            <PlayCircle size={18} aria-hidden="true" />
            <span>{copy.resumeBtn}</span>
          </button>
          <button
            type="button"
            data-sc-action="exit"
            className="ds-sc-btn-secondary"
            onClick={() => dispatch({ type: 'EXIT_TO_INTRO' })}
          >
            {copy.backToQuestionsBtn}
          </button>
        </div>
      </div>
    );
  }

  if (state.status === 'review') {
    let answered = 0;
    let skipped = 0;
    let unanswered = 0;
    for (const q of questions) {
      const a = state.answers[q.id];
      if (!a) unanswered += 1;
      else if (a === 'skipped' || a === 'prefer_not_to_answer') skipped += 1;
      else answered += 1;
    }

    return (
      <div className="ds-sc-card">
        <h3 style={{ margin: 0, fontSize: '1.35rem' }}>{copy.reviewTitle}</h3>
        <div className="ds-sc-stats-grid">
          <div className="ds-sc-stat-box">
            <strong>{copy.answeredCountLabel}: </strong>
            <span>{answered} / {questions.length}</span>
          </div>
          <div className="ds-sc-stat-box">
            <strong>{copy.skippedCountLabel}: </strong>
            <span>{skipped}</span>
          </div>
          <div className="ds-sc-stat-box">
            <strong>{copy.unansweredCountLabel}: </strong>
            <span>{unanswered}</span>
          </div>
        </div>
        <div className="ds-sc-actions">
          <button
            type="button"
            data-sc-action="submit"
            className="ds-sc-btn-primary"
            onClick={() => {
              dispatch({ type: 'SUBMIT_CHECKUP' });
              if (onFocusReport) onFocusReport();
            }}
          >
            {copy.submitBtn}
          </button>
          <button
            type="button"
            data-sc-action="back-to-questions"
            className="ds-sc-btn-secondary"
            onClick={() => dispatch({ type: 'PREVIOUS_QUESTION' })}
          >
            <ArrowLeft size={18} aria-hidden="true" />
            <span>{copy.backToQuestionsBtn}</span>
          </button>
        </div>
      </div>
    );
  }

  const question = questions[state.questionIndex] || questions[0];
  const domain = DOMAIN_MAP.get(question.domainId);
  const qTr = question.translations[language] || question.translations.en;
  const domainTitle = domain ? domain.titles[language] || domain.titles.en : '';
  const selectedAnswer = state.answers[question.id] || '';
  const isLast = state.questionIndex >= questions.length - 1;

  const narration = [domainTitle, qTr.question, qTr.explanation].filter(Boolean).join('. ');

  return (
    <div className="ds-sc-card">
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 10 }}>
        <span className="ds-sc-badge">
          {domain?.code}. {domainTitle}
        </span>
        <span style={{ fontWeight: 800, color: '#0f766e' }}>
          {copy.questionLabel} {state.questionIndex + 1} {copy.ofLabel} {questions.length}
        </span>
      </div>

      <h3 data-sc-question-title tabIndex={-1} style={{ margin: 0, fontSize: '1.3rem' }}>
        {qTr.question}
      </h3>
      <p style={{ margin: 0, color: 'var(--ds-text-muted)' }}>{qTr.explanation}</p>

      <SpeechButton text={narration} />

      <fieldset style={{ border: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <legend className="sr-only">{qTr.question}</legend>
        {question.allowedAnswerIds.map((ansId) => {
          const checked = selectedAnswer === ansId;
          return (
            <label
              key={ansId}
              className={`ds-sc-radio-label ${checked ? 'is-selected' : ''}`}
            >
              <input
                type="radio"
                name={`sc-q-${question.id}`}
                value={ansId}
                checked={checked}
                data-sc-answer={ansId}
                onChange={() =>
                  dispatch({
                    type: 'SELECT_ANSWER',
                    questionId: question.id,
                    answerId: ansId,
                  })
                }
              />
              <span>{copy.answers[ansId]}</span>
            </label>
          );
        })}
      </fieldset>

      <div className="ds-sc-actions">
        <button
          type="button"
          data-sc-action="prev"
          className="ds-sc-btn-secondary"
          disabled={state.questionIndex === 0}
          onClick={() => dispatch({ type: 'PREVIOUS_QUESTION' })}
        >
          <ArrowLeft size={18} aria-hidden="true" />
          <span>{copy.prevBtn}</span>
        </button>

        <button
          type="button"
          data-sc-action="next"
          className="ds-sc-btn-primary"
          onClick={() => dispatch({ type: isLast ? 'REVIEW_ANSWERS' : 'NEXT_QUESTION' })}
        >
          <span>{isLast ? copy.reviewTitle : copy.nextBtn}</span>
          <ArrowRight size={18} aria-hidden="true" />
        </button>

        <button
          type="button"
          data-sc-action="skip"
          className="ds-sc-btn-secondary"
          onClick={() => dispatch({ type: 'SKIP_QUESTION' })}
        >
          <SkipForward size={18} aria-hidden="true" />
          <span>{copy.skipBtn}</span>
        </button>

        <button
          type="button"
          data-sc-action="pause"
          className="ds-sc-btn-secondary"
          onClick={() => dispatch({ type: 'PAUSE_CHECKUP' })}
        >
          <PauseCircle size={18} aria-hidden="true" />
          <span>{copy.pauseBtn}</span>
        </button>
      </div>
    </div>
  );
}
