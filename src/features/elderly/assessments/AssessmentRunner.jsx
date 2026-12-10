import React, { useState, useRef, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  PauseCircle,
  Send,
} from 'lucide-react';
import SpeechButton from '../../../components/SpeechButton';
import GameFeedback from '../../../components/GameFeedback';
import {
  PRE_ASSESSMENT_QUESTIONS,
  POST_ASSESSMENT_QUESTIONS,
  CONFIDENCE_ITEMS,
  CONFIDENCE_SCALE,
} from './assessmentData';
import { calculateKnowledgeScore, validateAssessmentSubmission } from './assessmentUtils';

export default function AssessmentRunner({
  draft,
  language,
  copy,
  storageAvailable,
  onSelectAnswer,
  onSelectConfidence,
  onSetIndex,
  onSetStep,
  onSubmit,
  onExitToPortal,
}) {
  const [confirmChecked, setConfirmChecked] = useState(false);
  const submittingRef = useRef(false);
  const headingRef = useRef(null);

  useEffect(() => {
    setConfirmChecked(false);
    submittingRef.current = false;
    headingRef.current?.focus();
  }, [draft.step, draft.currentIndex, draft.form]);

  const questions =
    draft.form === 'pre' ? PRE_ASSESSMENT_QUESTIONS : POST_ASSESSMENT_QUESTIONS;
  const total = questions.length;
  const currentQuestion = questions[draft.currentIndex] || questions[0];
  const localizedQ =
    currentQuestion.translations[language] || currentQuestion.translations.en;

  const scoreSummary = calculateKnowledgeScore(questions, draft.answers);
  const submissionCheck = validateAssessmentSubmission(questions, draft.answers);
  const selectedChoice = draft.answers[currentQuestion.id] || '';
  const formTitle = draft.form === 'pre' ? copy.runner.preTitle : copy.runner.postTitle;

  const handleConfirmSubmit = () => {
    if (submittingRef.current || !submissionCheck.valid || !confirmChecked) return;
    submittingRef.current = true;
    onSubmit();
  };

  if (draft.step === 'confidence') {
    const confTitle =
      draft.form === 'pre' ? copy.confidence.titleBefore : copy.confidence.titleAfter;
    const confSpeech = [
      confTitle,
      copy.confidence.subtitle,
      ...CONFIDENCE_ITEMS.map(
        (item, i) => `${copy.confidence.itemLabel} ${i + 1}: ${item.translations[language] || item.translations.en}`
      ),
    ].join(' ');

    return (
      <div className="elderly-assessment-card">
        <div className="elderly-assessment-header">
          <div style={{ flex: '1 1 260px', minWidth: 0 }}>
            <span className="elderly-assessment-status-pill">{formTitle}</span>
            <h3 ref={headingRef} tabIndex={-1} className="elderly-assessment-heading">
              {confTitle}
            </h3>
            <p className="elderly-section-desc">{copy.confidence.subtitle}</p>
          </div>
          <SpeechButton text={confSpeech} />
        </div>

        {!storageAvailable && (
          <GameFeedback
            type="danger"
            title={copy.storageWarningTitle}
            explanation={copy.storageWarningBody}
          />
        )}

        <div className="elderly-confidence-list">
          {CONFIDENCE_ITEMS.map((item, idx) => {
            const label = item.translations[language] || item.translations.en;
            const currentRating = draft.confidence[item.id] ?? null;

            return (
              <fieldset key={item.id} className="elderly-confidence-fieldset">
                <legend className="elderly-confidence-legend">
                  {copy.confidence.itemLabel} {idx + 1} / {CONFIDENCE_ITEMS.length}: {label}
                </legend>

                <div className="elderly-confidence-scale">
                  {CONFIDENCE_SCALE.map((scaleItem) => {
                    const scaleLabel =
                      scaleItem.translations[language] || scaleItem.translations.en;
                    const checked = currentRating === scaleItem.value;
                    return (
                      <label
                        key={scaleItem.value}
                        className={`elderly-radio-card elderly-scale-option ${
                          checked ? 'is-selected' : ''
                        }`}
                      >
                        <input
                          type="radio"
                          name={`conf-${item.id}`}
                          value={scaleItem.value}
                          checked={checked}
                          onChange={() => onSelectConfidence(item.id, scaleItem.value)}
                          className="elderly-native-radio"
                        />
                        <span>{scaleLabel}</span>
                      </label>
                    );
                  })}
                </div>

                {currentRating !== null && (
                  <button
                    type="button"
                    className="btn btn-secondary"
                    style={{ marginTop: 10 }}
                    onClick={() => onSelectConfidence(item.id, null)}
                  >
                    {copy.confidence.skipItemBtn}
                  </button>
                )}
              </fieldset>
            );
          })}
        </div>

        <div className="elderly-lesson-footer">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => onSetStep('questions')}
            >
              <ArrowLeft size={18} aria-hidden="true" />
              <span>{copy.confidence.backToQuestionsBtn}</span>
            </button>

            <button
              type="button"
              className="btn btn-secondary"
              onClick={onExitToPortal}
            >
              <PauseCircle size={18} aria-hidden="true" />
              <span>{copy.runner.exitToLearningBtn}</span>
            </button>
          </div>

          <button
            type="button"
            className="btn btn-primary"
            onClick={() => onSetStep('review')}
          >
            <span>{copy.confidence.continueReviewBtn}</span>
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
    );
  }

  if (draft.step === 'review') {
    const submitLabel =
      draft.form === 'pre' ? copy.review.submitPreBtn : copy.review.submitPostBtn;

    return (
      <div className="elderly-assessment-card">
        <div className="elderly-assessment-header">
          <div style={{ flex: '1 1 260px', minWidth: 0 }}>
            <span className="elderly-assessment-status-pill">{formTitle}</span>
            <h3 ref={headingRef} tabIndex={-1} className="elderly-assessment-heading">
              {copy.review.title}
            </h3>
            <p className="elderly-section-desc">{copy.review.subtitle}</p>
          </div>
          <SpeechButton text={`${copy.review.title}. ${copy.review.subtitle}`} />
        </div>

        {!storageAvailable && (
          <GameFeedback
            type="danger"
            title={copy.storageWarningTitle}
            explanation={copy.storageWarningBody}
          />
        )}

        <div className="elderly-progress-stats">
          <div className="elderly-stat-box">
            <span className="elderly-stat-value">{total}</span>
            <span className="elderly-stat-label">{copy.review.totalQuestions}</span>
          </div>
          <div className="elderly-stat-box">
            <span className="elderly-stat-value">{scoreSummary.answeredCount}</span>
            <span className="elderly-stat-label">{copy.review.answeredCount}</span>
          </div>
          <div className="elderly-stat-box">
            <span className="elderly-stat-value">{scoreSummary.unanswered}</span>
            <span className="elderly-stat-label">{copy.review.unansweredCount}</span>
          </div>
        </div>

        <div className="elderly-review-grid">
          {questions.map((q, idx) => {
            const answered = Boolean(draft.answers[q.id]);
            return (
              <button
                key={q.id}
                type="button"
                className={`elderly-review-chip ${answered ? 'is-answered' : 'is-missing'}`}
                onClick={() => {
                  onSetIndex(idx);
                  onSetStep('questions');
                }}
              >
                <span>
                  {copy.runner.questionLabel} {idx + 1}
                </span>
                <span className="elderly-review-chip-status">
                  {answered
                    ? copy.review.questionStatusAnswered
                    : copy.review.questionStatusUnanswered}
                </span>
              </button>
            );
          })}
        </div>

        {!submissionCheck.valid && (
          <GameFeedback
            type="danger"
            title={copy.review.incompleteWarning}
          />
        )}

        {submissionCheck.valid && (
          <label className="elderly-confirm-checkbox-row">
            <input
              type="checkbox"
              checked={confirmChecked}
              onChange={(e) => setConfirmChecked(e.target.checked)}
              className="elderly-native-checkbox"
            />
            <span>{copy.review.confirmCheckboxLabel}</span>
          </label>
        )}

        <div className="elderly-lesson-footer">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => onSetStep('questions')}
            >
              <ArrowLeft size={18} aria-hidden="true" />
              <span>{copy.review.returnBtn}</span>
            </button>

            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => onSetStep('confidence')}
            >
              <span>{copy.review.goToConfidenceBtn}</span>
            </button>

            <button
              type="button"
              className="btn btn-secondary"
              onClick={onExitToPortal}
            >
              <PauseCircle size={18} aria-hidden="true" />
              <span>{copy.runner.exitToLearningBtn}</span>
            </button>
          </div>

          <button
            type="button"
            className="btn btn-yellow"
            disabled={!submissionCheck.valid || !confirmChecked}
            onClick={handleConfirmSubmit}
          >
            <Send size={18} aria-hidden="true" />
            <span>{submitLabel}</span>
          </button>
        </div>
      </div>
    );
  }

  // Default step: 'questions'
  // IMPORTANT: Never read or expose correctChoiceId or explanation before submission!
  const questionSpeech = `${copy.runner.questionLabel} ${draft.currentIndex + 1} ${
    copy.runner.ofLabel
  } ${total}. ${localizedQ.question}. ${localizedQ.choices.map((c) => c.text).join('. ')}`;

  return (
    <div className="elderly-assessment-card">
      <div className="elderly-assessment-header">
        <div style={{ flex: '1 1 260px', minWidth: 0 }}>
          <span className="elderly-assessment-status-pill">
            <ClipboardCheck size={16} aria-hidden="true" />
            <span>
              {formTitle} • {copy.runner.questionLabel} {draft.currentIndex + 1}{' '}
              {copy.runner.ofLabel} {total} • {copy.runner.answeredLabel}:{' '}
              {scoreSummary.answeredCount} / {total}
            </span>
          </span>
        </div>
        <SpeechButton text={questionSpeech} />
      </div>

      {!storageAvailable && (
        <GameFeedback
          type="danger"
          title={copy.storageWarningTitle}
          explanation={copy.storageWarningBody}
        />
      )}

      <fieldset className="elderly-question-fieldset">
        <legend
          ref={headingRef}
          tabIndex={-1}
          className="elderly-question-legend"
        >
          {localizedQ.question}
        </legend>

        <p style={{ margin: '0 0 14px', color: 'var(--ds-text-muted)' }}>
          {copy.runner.selectionHint}
        </p>

        <div className="elderly-choice-grid">
          {localizedQ.choices.map((choice) => {
            const checked = selectedChoice === choice.id;
            return (
              <label
                key={choice.id}
                className={`elderly-radio-card ${checked ? 'is-selected' : ''}`}
              >
                <input
                  type="radio"
                  name={`assessment-${currentQuestion.id}`}
                  value={choice.id}
                  checked={checked}
                  onChange={() => onSelectAnswer(currentQuestion.id, choice.id)}
                  className="elderly-native-radio"
                />
                {checked && <CheckCircle2 size={20} color="#0f766e" aria-hidden="true" />}
                <span style={{ flex: 1 }}>{choice.text}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="elderly-lesson-footer">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <button
            type="button"
            className="btn btn-secondary"
            disabled={draft.currentIndex === 0}
            onClick={() => onSetIndex(Math.max(0, draft.currentIndex - 1))}
          >
            <ArrowLeft size={18} aria-hidden="true" />
            <span>{copy.runner.prevBtn}</span>
          </button>

          {draft.currentIndex < total - 1 ? (
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onSetIndex(Math.min(total - 1, draft.currentIndex + 1))}
            >
              <span>{copy.runner.nextBtn}</span>
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              className="btn btn-yellow"
              onClick={() => onSetStep('confidence')}
            >
              <span>{copy.runner.reviewBtn}</span>
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          )}
        </div>

        <button
          type="button"
          className="btn btn-secondary"
          onClick={onExitToPortal}
        >
          <PauseCircle size={18} aria-hidden="true" />
          <span>{copy.runner.exitToLearningBtn}</span>
        </button>
      </div>
    </div>
  );
}
