import React, { useState, useRef, useEffect } from 'react';
import {
  CheckCircle2,
  XCircle,
  ArrowLeft,
  ArrowRight,
  Award,
  RotateCcw,
} from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import SpeechButton from '../../components/SpeechButton';
import GameFeedback from '../../components/GameFeedback';
import { ELDERLY_QUIZ_QUESTIONS } from './elderlyData';

export default function ElderlyQuiz({ onRecordQuizScore }) {
  const { language, t } = useLanguage();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [showSummary, setShowSummary] = useState(false);

  const summaryHeadingRef = useRef(null);
  const questionHeadingRef = useRef(null);
  const [showMissingAnswer, setShowMissingAnswer] = useState(false);
  const previousView = useRef({ currentIdx, showSummary });

  useEffect(() => {
    if (previousView.current.currentIdx !== currentIdx || previousView.current.showSummary !== showSummary) {
      (showSummary ? summaryHeadingRef : questionHeadingRef).current?.focus();
    }
    previousView.current = { currentIdx, showSummary };
  }, [currentIdx, showSummary]);

  const total = ELDERLY_QUIZ_QUESTIONS.length;
  const question = ELDERLY_QUIZ_QUESTIONS[currentIdx];
  const copy = question[language] || question.en;
  const selectedId = selectedAnswers[question.id] ?? null;
  const isAnswered = selectedId !== null;
  const isCorrect = selectedId === question.correctChoiceId;

  const correctCount = ELDERLY_QUIZ_QUESTIONS.filter(
    (item) => selectedAnswers[item.id] === item.correctChoiceId
  ).length;

  const handlePickOption = (optionId) => {
    if (isAnswered) return;
    setShowMissingAnswer(false);
    setSelectedAnswers((prev) => ({ ...prev, [question.id]: optionId }));
  };

  const handleFinish = () => {
    const missing = ELDERLY_QUIZ_QUESTIONS.findIndex(item => !selectedAnswers[item.id]);
    if (missing >= 0) {
      setShowMissingAnswer(true);
      setCurrentIdx(missing);
      if (missing === currentIdx) questionHeadingRef.current?.focus();
      return;
    }
    onRecordQuizScore(correctCount, total);
    setShowSummary(true);
  };

  const handleRetake = () => {
    setSelectedAnswers({});
    setCurrentIdx(0);
    setShowSummary(false);
  };

  const encouragement =
    correctCount >= Math.ceil(total * 0.7)
      ? t('elderly.quizSection.encouragementHigh')
      : t('elderly.quizSection.encouragementMid');

  const summarySpeechText = `${t('elderly.quizSection.summaryTitle')}. ${t(
    'elderly.quizSection.summaryScore'
  )} ${correctCount} ${t('elderly.quizSection.summaryOutOf')} ${total} ${t(
    'elderly.quizSection.summaryRight'
  )} ${encouragement}`;

  return (
    <section id="elderly-quiz" className="elderly-section">
      <div className="container">
        <div className="elderly-section-header">
          <div>
            <h2 className="elderly-section-title">{t('elderly.quizSection.title')}</h2>
            <p className="elderly-section-desc">{t('elderly.quizSection.subtitle')}</p>
          </div>
        </div>

        <div className="elderly-sim-card">
          {showSummary ? (
            <div style={{ textAlign: 'center', padding: '16px 8px' }}>
              <Award
                size={52}
                color="#0f766e"
                style={{ margin: '0 auto 12px' }}
                aria-hidden="true"
              />
              <h3
                ref={summaryHeadingRef}
                tabIndex={-1}
                style={{ margin: '0 0 10px', fontSize: '1.6rem', color: 'var(--ds-navy)' }}
              >
                {t('elderly.quizSection.summaryTitle')}
              </h3>
              <p style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--elderly-teal)' }}>
                {t('elderly.quizSection.summaryScore')} {correctCount}{' '}
                {t('elderly.quizSection.summaryOutOf')} {total}{' '}
                {t('elderly.quizSection.summaryRight')}
              </p>
              <p style={{ maxWidth: 620, margin: '0 auto 20px', color: 'var(--ds-text-muted)' }}>
                {encouragement}
              </p>

              <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
                <SpeechButton text={summarySpeechText} />
                <button type="button" className="btn btn-primary" onClick={handleRetake}>
                  <RotateCcw size={18} aria-hidden="true" />
                  <span>{t('elderly.quizSection.retakeBtn')}</span>
                </button>
              </div>
            </div>
          ) : (
            <div>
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
                  {t('elderly.quizSection.questionLabel')} {currentIdx + 1} / {total}
                </span>
                <SpeechButton
                  text={`${copy.q}. ${copy.options.map((opt) => opt.label).join('. ')}`}
                />
              </div>

              <h3
                ref={questionHeadingRef}
                tabIndex={-1}
                style={{ margin: '0 0 18px', fontSize: '1.35rem', color: 'var(--ds-navy)' }}
              >
                {copy.q}
              </h3>

              {showMissingAnswer && !isAnswered && (
                <p role="alert">{t('elderly.quizSection.answerToFinish')}</p>
              )}
              <div className="elderly-choice-grid">
                {copy.options.map((opt) => {
                  let cls = 'elderly-choice-btn';
                  if (isAnswered) {
                    if (opt.id === selectedId) {
                      cls += isCorrect ? ' is-correct' : ' is-wrong';
                    } else if (opt.id === question.correctChoiceId) {
                      cls += ' is-correct';
                    }
                  }

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      className={cls}
                      aria-disabled={isAnswered || undefined}
                      aria-pressed={isAnswered ? opt.id === selectedId : undefined}
                      tabIndex={isAnswered && opt.id !== selectedId ? -1 : 0}
                      onClick={() => handlePickOption(opt.id)}
                    >
                      {isAnswered && opt.id === question.correctChoiceId && (
                        <CheckCircle2 size={20} aria-hidden="true" />
                      )}
                      {isAnswered && opt.id === selectedId && !isCorrect && (
                        <XCircle size={20} aria-hidden="true" />
                      )}
                      <span>{opt.label}</span>
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <GameFeedback
                  type={isCorrect ? 'success' : 'danger'}
                  title={
                    isCorrect
                      ? t('elderly.quizSection.correctText')
                      : t('elderly.quizSection.wrongText')
                  }
                  explanation={copy.explanation}
                />
              )}

              <div className="elderly-lesson-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                  disabled={currentIdx === 0}
                >
                  <ArrowLeft size={18} aria-hidden="true" />
                  <span>{t('elderly.quizSection.prevBtn')}</span>
                </button>

                {currentIdx < total - 1 ? (
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => setCurrentIdx((i) => Math.min(total - 1, i + 1))}
                  >
                    <span>{t('elderly.quizSection.nextBtn')}</span>
                    <ArrowRight size={18} aria-hidden="true" />
                  </button>
                ) : (
                  <button type="button" className="btn btn-yellow" onClick={handleFinish}>
                    <Award size={18} aria-hidden="true" />
                    <span>{t('elderly.quizSection.finishBtn')}</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
