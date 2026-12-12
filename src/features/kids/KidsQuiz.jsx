import React, { useState, useMemo } from 'react';
import { Award, ArrowRight, RotateCcw, CheckCircle2, BookOpen, History, BarChart3 } from 'lucide-react';
import { kidsQuizzes } from '../../data/quizzes';
import { kidsLessons } from '../../data/lessons';
import { useLanguage } from '../../hooks/useLanguage';
import { useProgress } from '../../hooks/useProgress';
import QuizCard from '../../components/QuizCard';
import ProgressBar from '../../components/ProgressBar';

function getDifficultyFilteredQuestions(questions, difficulty) {
  if (difficulty === 'easy') return questions.slice(0, 2);
  if (difficulty === 'medium') return questions.slice(2, 4);
  if (difficulty === 'advanced') return questions.slice(4);
  return questions;
}

export default function KidsQuiz({ onJumpToLesson }) {
  const { language, t } = useLanguage();
  const { progress, recordQuizScore } = useProgress();

  const [selectedLessonId, setSelectedLessonId] = useState(1);
  const [difficulty, setDifficulty] = useState('all');
  const [retryPool, setRetryPool] = useState(null);
  const [qIndex, setQIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongQuestions, setWrongQuestions] = useState([]);
  const [finished, setFinished] = useState(false);

  const quizGroup = kidsQuizzes[selectedLessonId];
  const quizContent = quizGroup[language] || quizGroup.en;

  const questions = useMemo(() => {
    if (retryPool && retryPool.length > 0) return retryPool;
    return getDifficultyFilteredQuestions(quizContent.questions, difficulty);
  }, [quizContent.questions, difficulty, retryPool]);

  const currentQ = questions[qIndex] || questions[0];

  const resetAttemptState = () => {
    setQIndex(0);
    setSelectedOption(null);
    setCorrectCount(0);
    setWrongQuestions([]);
    setFinished(false);
  };

  const handleSelectTopic = (lessonId) => {
    setSelectedLessonId(lessonId);
    setRetryPool(null);
    resetAttemptState();
  };

  const handleSelectDifficulty = (diff) => {
    setDifficulty(diff);
    setRetryPool(null);
    resetAttemptState();
  };

  const handleSelectOption = (idx) => {
    if (selectedOption !== null) return;
    setSelectedOption(idx);
    if (idx === currentQ.correctIndex) {
      setCorrectCount((c) => c + 1);
    } else {
      setWrongQuestions((prev) => [...prev, currentQ]);
    }
  };

  const handleNext = () => {
    if (qIndex + 1 < questions.length) {
      setQIndex((i) => i + 1);
      setSelectedOption(null);
    } else {
      setFinished(true);
      recordQuizScore(
        selectedLessonId,
        correctCount,
        questions.length,
        retryPool ? 'retry' : difficulty,
        quizContent.topicTitle
      );
    }
  };

  const handleTryAgain = () => {
    setRetryPool(null);
    resetAttemptState();
  };

  const handleRetryIncorrect = () => {
    if (wrongQuestions.length === 0) return;
    setRetryPool(wrongQuestions);
    resetAttemptState();
  };

  const pct = questions.length > 0 ? Math.round((correctCount / questions.length) * 100) : 0;
  const encourageMsg =
    pct >= 80
      ? t('kids.quizSection.encourageHigh')
      : pct >= 50
      ? t('kids.quizSection.encourageMid')
      : t('kids.quizSection.encourageLow');

  const recommendedLessonObj = kidsLessons.find((l) => l.id === selectedLessonId);
  const recommendedLessonTitle = recommendedLessonObj
    ? (recommendedLessonObj[language] || recommendedLessonObj.en).title
    : quizContent.topicTitle;

  return (
    <section id="kids-quiz" className="kids-section">
      <div className="container">
        <div className="kids-section-header">
          <div>
            <h2 className="kids-section-title">{t('kids.quizSection.title')}</h2>
            <p className="kids-section-desc">{t('kids.quizSection.subtitle')}</p>
          </div>
        </div>

        <div className="quiz-topic-pills" role="tablist" aria-label={t('kids.quizSection.title')}>
          {Object.keys(kidsQuizzes).map((idKey) => {
            const lessonId = Number(idKey);
            const topicData = kidsQuizzes[lessonId][language] || kidsQuizzes[lessonId].en;
            const bestScore = progress.quizScores?.[lessonId];
            return (
              <button
                key={lessonId}
                type="button"
                role="tab"
                aria-selected={selectedLessonId === lessonId}
                className={`quiz-topic-btn ${selectedLessonId === lessonId ? 'active' : ''}`}
                onClick={() => handleSelectTopic(lessonId)}
              >
                <span>{topicData.topicTitle}</span>
                {bestScore !== undefined && (
                  <span style={{ marginLeft: 8, opacity: 0.9 }}>({bestScore}%)</span>
                )}
              </button>
            );
          })}
        </div>

        <div className="quiz-difficulty-bar" role="group" aria-label={t('kids.quizExtra.difficultyLabel')}>
          <span style={{ fontWeight: 800, color: 'var(--ds-navy)', fontSize: '0.92rem' }}>
            {t('kids.quizExtra.difficultyLabel')}:
          </span>
          {['all', 'easy', 'medium', 'advanced'].map((diff) => (
            <button
              key={diff}
              type="button"
              className={`a11y-btn ${difficulty === diff && !retryPool ? 'active' : ''}`}
              onClick={() => handleSelectDifficulty(diff)}
              aria-pressed={difficulty === diff && !retryPool}
            >
              {t(`kids.quizExtra.difficulties.${diff}`)}
            </button>
          ))}
        </div>

        <div className="quiz-card-box">
          {finished ? (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                <Award size={30} color="#eab308" aria-hidden="true" />
                <h3 style={{ margin: 0, fontSize: '1.5rem' }}>{quizContent.topicTitle}</h3>
              </div>

              <div className="progress-stats-grid" style={{ marginTop: 14 }}>
                <div className="progress-stat-card">
                  <strong>{questions.length}</strong>
                  <span>{t('kids.quizSection.totalQuestions')}</span>
                </div>
                <div className="progress-stat-card">
                  <strong style={{ color: '#16a34a' }}>{correctCount}</strong>
                  <span>{t('kids.quizSection.correctAnswers')}</span>
                </div>
                <div className="progress-stat-card">
                  <strong style={{ color: '#dc2626' }}>{questions.length - correctCount}</strong>
                  <span>{t('kids.quizSection.incorrectAnswers')}</span>
                </div>
                <div className="progress-stat-card">
                  <strong>{pct}%</strong>
                  <span>{t('kids.quizSection.scorePercent')}</span>
                </div>
              </div>

              <div className="feedback-banner success" role="status">
                <CheckCircle2 size={22} aria-hidden="true" />
                <strong>{encourageMsg}</strong>
              </div>

              <div style={{ marginTop: 18, padding: 16, borderRadius: 14, background: '#f8fafc', border: '1.5px solid var(--ds-border)' }}>
                <h4 style={{ margin: '0 0 8px', display: 'flex', alignItems: 'center', gap: 8 }}>
                  <BookOpen size={18} color="#0284c7" aria-hidden="true" />
                  {t('kids.quizExtra.recommendedLessons')}
                </h4>
                {wrongQuestions.length === 0 ? (
                  <p style={{ margin: 0, color: '#15803d', fontWeight: 700 }}>
                    {t('kids.quizExtra.allCorrectMsg')}
                  </p>
                ) : (
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                    <p style={{ margin: 0, color: 'var(--ds-text-muted)' }}>
                      {t('kids.quizExtra.reviewNote')} <strong>{recommendedLessonTitle}</strong>
                    </p>
                    {onJumpToLesson && (
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => onJumpToLesson(selectedLessonId - 1)}
                      >
                        <BookOpen size={16} aria-hidden="true" />
                        <span>{recommendedLessonTitle}</span>
                      </button>
                    )}
                  </div>
                )}
              </div>

              <div style={{ marginTop: 20, display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                <button type="button" className="btn btn-primary" onClick={handleTryAgain}>
                  <RotateCcw size={17} aria-hidden="true" />
                  <span>{t('kids.quizSection.tryAgain')}</span>
                </button>
                {wrongQuestions.length > 0 && (
                  <button type="button" className="btn btn-yellow" onClick={handleRetryIncorrect}>
                    <RotateCcw size={17} aria-hidden="true" />
                    <span>
                      {t('kids.quizExtra.retryIncorrect')} ({wrongQuestions.length})
                    </span>
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div>
              <div style={{ marginBottom: 18 }}>
                <ProgressBar
                  value={qIndex + (selectedOption !== null ? 1 : 0)}
                  max={questions.length}
                  label={quizContent.topicTitle}
                />
              </div>

              <QuizCard
                questionObj={currentQ}
                questionNumber={qIndex + 1}
                totalQuestions={questions.length}
                selectedOption={selectedOption}
                onSelectOption={handleSelectOption}
                questionLabel={t('kids.quizSection.questionLabel')}
                correctText={t('kids.lessonsSection.correctLabel')}
                wrongText={t('kids.lessonsSection.incorrectLabel')}
              />

              {selectedOption !== null && (
                <div style={{ marginTop: 18 }}>
                  <button type="button" className="btn btn-primary" onClick={handleNext}>
                    <span>
                      {qIndex + 1 < questions.length
                        ? t('kids.quizSection.nextQuestion')
                        : t('kids.quizSection.finishQuiz')}
                    </span>
                    <ArrowRight size={17} aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="quiz-summary-grid">
          <div className="lesson-detail-card" style={{ padding: 20 }}>
            <h3 style={{ margin: '0 0 12px', display: 'flex', alignItems: 'center', gap: 8, fontSize: '1.15rem' }}>
              <BarChart3 size={18} color="#0284c7" aria-hidden="true" />
              {t('kids.quizExtra.topicPerformance')}
            </h3>
            <div style={{ display: 'grid', gap: 10 }}>
              {Object.keys(kidsQuizzes).map((idKey) => {
                const id = Number(idKey);
                const topic = kidsQuizzes[id][language] || kidsQuizzes[id].en;
                const score = progress.quizScores?.[id] ?? 0;
                return (
                  <div key={id} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{ flex: 1, fontSize: '0.88rem', fontWeight: 700 }}>{topic.topicTitle}</span>
                    <div style={{ width: 110, height: 8, borderRadius: 99, background: '#e2e8f0', overflow: 'hidden' }}>
                      <div style={{ width: `${score}%`, height: '100%', background: score >= 80 ? '#16a34a' : '#0284c7' }} />
                    </div>
                    <span style={{ width: 40, textAlign: 'right', fontSize: '0.84rem', fontWeight: 800 }}>
                      {progress.quizScores?.[id] !== undefined ? `${score}%` : '—'}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lesson-detail-card" style={{ padding: 20 }}>
            <h3 style={{ margin: '0 0 12px', display: 'flex', alignItems: 'center', gap: 8, fontSize: '1.15rem' }}>
              <History size={18} color="#0f766e" aria-hidden="true" />
              {t('kids.quizExtra.quizHistory')}
            </h3>
            {(!progress.quizHistory || progress.quizHistory.length === 0) ? (
              <p style={{ margin: 0, color: 'var(--ds-text-muted)', fontSize: '0.92rem' }}>
                {t('kids.quizExtra.noHistory')}
              </p>
            ) : (
              <ul className="lesson-list" style={{ margin: 0, paddingLeft: 18 }}>
                {progress.quizHistory.slice(0, 6).map((item, idx) => (
                  <li key={idx} style={{ fontSize: '0.9rem', marginBottom: 6 }}>
                    <strong>{item.topicTitle}</strong> — {item.correct}/{item.total} ({item.percentage}%)
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
