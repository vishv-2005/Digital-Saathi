import React, { useState } from 'react';
import { Award, ArrowRight, RotateCcw, CheckCircle2 } from 'lucide-react';
import { kidsQuizzes } from '../../data/quizzes';
import { useLanguage } from '../../hooks/useLanguage';
import { useProgress } from '../../hooks/useProgress';
import QuizCard from '../../components/QuizCard';
import ProgressBar from '../../components/ProgressBar';

export default function KidsQuiz() {
  const { language, t } = useLanguage();
  const { progress, recordQuizScore } = useProgress();

  const [selectedLessonId, setSelectedLessonId] = useState(1);
  const [qIndex, setQIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const quizGroup = kidsQuizzes[selectedLessonId];
  const quizContent = quizGroup[language] || quizGroup.en;
  const questions = quizContent.questions;
  const currentQ = questions[qIndex];

  const handleSelectTopic = (lessonId) => {
    setSelectedLessonId(lessonId);
    setQIndex(0);
    setSelectedOption(null);
    setCorrectCount(0);
    setFinished(false);
  };

  const handleSelectOption = (idx) => {
    if (selectedOption !== null) return;
    setSelectedOption(idx);
    if (idx === currentQ.correctIndex) {
      setCorrectCount((c) => c + 1);
    }
  };

  const handleNext = () => {
    if (qIndex + 1 < questions.length) {
      setQIndex((i) => i + 1);
      setSelectedOption(null);
    } else {
      setFinished(true);
      recordQuizScore(selectedLessonId, correctCount, questions.length);
    }
  };

  const handleTryAgain = () => {
    setQIndex(0);
    setSelectedOption(null);
    setCorrectCount(0);
    setFinished(false);
  };

  const pct = Math.round((correctCount / questions.length) * 100);
  const encourageMsg =
    pct >= 80
      ? t('kids.quizSection.encourageHigh')
      : pct >= 50
      ? t('kids.quizSection.encourageMid')
      : t('kids.quizSection.encourageLow');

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

              <div style={{ marginTop: 20 }}>
                <button type="button" className="btn btn-primary" onClick={handleTryAgain}>
                  <RotateCcw size={17} aria-hidden="true" />
                  <span>{t('kids.quizSection.tryAgain')}</span>
                </button>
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
      </div>
    </section>
  );
}
