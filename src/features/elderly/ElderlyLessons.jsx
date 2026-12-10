import React, { useState, useRef, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Smartphone,
  MessageCircle,
  Search,
  QrCode,
  KeyRound,
  PhoneOff,
  Landmark,
  LifeBuoy,
  BookOpen,
  CheckCircle2,
  XCircle,
  Target,
  ShieldAlert,
  ArrowLeft,
  ArrowRight,
  Clock,
  Lightbulb,
} from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import SpeechButton from '../../components/SpeechButton';
import GameFeedback from '../../components/GameFeedback';
import { ELDERLY_LESSONS } from './elderlyData';

const ELDERLY_ICON_MAP = {
  Smartphone,
  MessageCircle,
  Search,
  QrCode,
  KeyRound,
  PhoneOff,
  Landmark,
  LifeBuoy,
};

export default function ElderlyLessons({
  completedLessons,
  onMarkComplete,
}) {
  const { language, t } = useLanguage();
  const [params, setParams] = useSearchParams();
  const [lastIndex, setLastIndex] = useState(0);
  const linkedIndex = ELDERLY_LESSONS.findIndex(lesson => lesson.id === params.get('lesson'));
  const activeIndex = linkedIndex >= 0 ? linkedIndex : lastIndex;
  const [selectedChoicesByLesson, setSelectedChoicesByLesson] = useState({});
  const tabRefs = useRef([]);
  const panelHeadingRef = useRef(null);

  useEffect(() => {
    if (linkedIndex >= 0) setLastIndex(linkedIndex);
  }, [linkedIndex]);

  const selectLesson = (index) => {
    setParams({ activity: 'lessons', lesson: ELDERLY_LESSONS[index].id }, { replace: true });
  };

  const currentLesson = ELDERLY_LESSONS[activeIndex];
  const content = currentLesson[language] || currentLesson.en;
  const isCompleted = completedLessons.includes(currentLesson.id);
  const IconComp = ELDERLY_ICON_MAP[currentLesson.icon] || BookOpen;

  const selectedChoiceId = selectedChoicesByLesson[currentLesson.id] ?? null;
  const check = content.quickCheck;
  const isAnswered = selectedChoiceId !== null;
  const isCorrect = selectedChoiceId === check.correctChoiceId;

  const handleSelectChoice = (choiceId) => {
    setSelectedChoicesByLesson((prev) => ({
      ...prev,
      [currentLesson.id]: choiceId,
    }));
    if (choiceId === check.correctChoiceId && !isCompleted) {
      onMarkComplete(currentLesson.id);
    }
  };

  const handleTabKeyDown = (event, idx) => {
    const count = ELDERLY_LESSONS.length;
    let nextIdx = null;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      nextIdx = (idx + 1) % count;
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      nextIdx = (idx - 1 + count) % count;
    } else if (event.key === 'Home') {
      nextIdx = 0;
    } else if (event.key === 'End') {
      nextIdx = count - 1;
    }
    if (nextIdx !== null) {
      event.preventDefault();
      selectLesson(nextIdx);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  const goToLesson = (nextIdx) => {
    selectLesson(nextIdx);
    panelHeadingRef.current?.focus();
  };

  const fullSpeechText = [
    content.readAloud,
    content.steps.join('. '),
    content.safetyWarning,
  ].join(' ');

  return (
    <section id="elderly-lessons" className="elderly-section">
      <div className="container">
        <div className="elderly-section-header">
          <div>
            <h2 className="elderly-section-title">{t('elderly.lessonsSection.title')}</h2>
            <p className="elderly-section-desc">{t('elderly.lessonsSection.subtitle')}</p>
          </div>
        </div>

        <div className="elderly-lessons-layout">
          <label className="guide-lesson-picker">
            <span>{t('elderly.subnav.lessons')}</span>
            <select value={activeIndex} onChange={event => selectLesson(Number(event.target.value))}>
              {ELDERLY_LESSONS.map((lesson, index) => (
                <option key={lesson.id} value={index}>
                  {lesson.number}. {(lesson[language] || lesson.en).title}
                  {completedLessons.includes(lesson.id) ? ' — ' + t('elderly.lessonsSection.completedBadge') : ''}
                </option>
              ))}
            </select>
          </label>
          <div
            className="elderly-lessons-sidebar"
            role="tablist"
            aria-orientation="vertical"
            aria-label={t('elderly.lessonsSection.title')}
          >
            {ELDERLY_LESSONS.map((lesson, idx) => {
              const lessonCopy = lesson[language] || lesson.en;
              const done = completedLessons.includes(lesson.id);
              const active = idx === activeIndex;
              return (
                <button
                  key={lesson.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  id={`elderly-lesson-tab-${lesson.id}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls="elderly-lesson-panel"
                  tabIndex={active ? 0 : -1}
                  className={`elderly-lesson-tab ${active ? 'active' : ''}`}
                  onClick={() => selectLesson(idx)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                >
                  <span className="elderly-lesson-num">{lesson.number}</span>
                  <span style={{ flex: 1 }}>{lessonCopy.title}</span>
                  {done && (
                    <CheckCircle2
                      size={20}
                      color={active ? '#ffffff' : '#15803d'}
                      aria-label={t('elderly.lessonsSection.completedBadge')}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <article
            id="elderly-lesson-panel"
            role="tabpanel"
            aria-labelledby={`elderly-lesson-tab-${currentLesson.id}`}
            className="elderly-lesson-card"
          >
            <div className="elderly-lesson-header">
              <div className="elderly-lesson-title-group">
                <div className="elderly-lesson-icon-wrap" aria-hidden="true">
                  <IconComp size={30} />
                </div>
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
                    <span
                      style={{
                        fontWeight: 800,
                        color: 'var(--elderly-teal)',
                        fontSize: '0.92rem',
                        textTransform: 'uppercase',
                      }}
                    >
                      {t('elderly.lessonsSection.guideLabel')} {currentLesson.number}{' '}
                      {t('elderly.lessonsSection.ofLabel')} {ELDERLY_LESSONS.length}
                    </span>

                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 5,
                        color: 'var(--ds-text-muted)',
                        fontWeight: 700,
                        fontSize: '0.88rem',
                      }}
                    >
                      <Clock size={15} aria-hidden="true" />
                      {currentLesson.estimatedMinutes} {t('elderly.lessonsSection.minutesLabel')}
                    </span>

                    {isCompleted && (
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 5,
                          padding: '4px 12px',
                          borderRadius: 9999,
                          background: 'var(--success-bg)',
                          color: 'var(--success-text)',
                          fontWeight: 800,
                          fontSize: '0.85rem',
                        }}
                      >
                        <CheckCircle2 size={15} aria-hidden="true" />
                        {t('elderly.lessonsSection.completedBadge')}
                      </span>
                    )}
                  </div>

                  <h3
                    ref={panelHeadingRef}
                    tabIndex={-1}
                    style={{ margin: '6px 0 6px', fontSize: '1.5rem', color: 'var(--ds-navy)' }}
                  >
                    {content.title}
                  </h3>
                  <p style={{ margin: 0, color: 'var(--ds-text-muted)' }}>{content.description}</p>
                </div>
              </div>

              <SpeechButton text={fullSpeechText} />
            </div>

            <div className="elderly-lesson-block">
              <h4>
                <Target size={19} color="#0f766e" aria-hidden="true" />
                {t('elderly.lessonsSection.objectivesTitle')}
              </h4>
              <ul className="elderly-bullet-list">
                {content.objectives.map((obj, idx) => (
                  <li key={idx}>{obj}</li>
                ))}
              </ul>
            </div>

            <div className="elderly-lesson-block">
              <h4>
                <BookOpen size={19} color="#15803d" aria-hidden="true" />
                {t('elderly.lessonsSection.stepsTitle')}
              </h4>
              <ol className="elderly-steps-list">
                {content.steps.map((step, idx) => (
                  <li key={idx} className="elderly-step-item">
                    <span className="elderly-step-badge">{idx + 1}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="elderly-lesson-block">
              <h4>
                <Lightbulb size={19} color="#ca8a04" aria-hidden="true" />
                {t('elderly.lessonsSection.visualExampleTitle')}
              </h4>
              <div className="elderly-example-box">
                <p style={{ margin: '0 0 8px', fontWeight: 700 }}>
                  {content.visualExample.description}
                </p>
                <p style={{ margin: 0, color: 'var(--ds-text-muted)' }}>
                  <strong>{t('elderly.lessonsSection.relevanceTitle')}: </strong>
                  {content.realWorldRelevance}
                </p>
              </div>
            </div>

            <div className="elderly-safety-box" role="note">
              <strong style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                <ShieldAlert size={20} aria-hidden="true" />
                {t('elderly.lessonsSection.safetyBannerTitle')}
              </strong>
              <p style={{ margin: 0 }}>{content.safetyWarning}</p>
            </div>

            <div className="elderly-dos-donts">
              <div className="elderly-dos-card">
                <h4>
                  <CheckCircle2 size={19} aria-hidden="true" />
                  {t('elderly.lessonsSection.dosTitle')}
                </h4>
                <ul className="elderly-bullet-list">
                  {content.dos.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="elderly-donts-card">
                <h4>
                  <XCircle size={19} aria-hidden="true" />
                  {t('elderly.lessonsSection.dontsTitle')}
                </h4>
                <ul className="elderly-bullet-list">
                  {content.donts.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div
              style={{
                background: '#f8fafc',
                border: '2px solid var(--ds-border)',
                borderRadius: 'var(--radius-md)',
                padding: 20,
              }}
            >
              <h4 style={{ margin: '0 0 8px', color: 'var(--ds-navy)' }}>
                {t('elderly.lessonsSection.quickCheckTitle')}
              </h4>
              <p style={{ margin: 0, fontWeight: 700 }}>{check.question}</p>

              <div className="elderly-choice-grid">
                {check.options.map((opt) => {
                  const isPicked = selectedChoiceId === opt.id;
                  let cls = 'elderly-choice-btn';
                  if (isPicked) {
                    cls += opt.id === check.correctChoiceId ? ' is-correct' : ' is-wrong';
                  }

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      className={cls}
                      aria-pressed={isPicked}
                      onClick={() => handleSelectChoice(opt.id)}
                    >
                      {isPicked &&
                        (opt.id === check.correctChoiceId ? (
                          <CheckCircle2 size={20} aria-hidden="true" />
                        ) : (
                          <XCircle size={20} aria-hidden="true" />
                        ))}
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
                      ? t('elderly.lessonsSection.correctLabel')
                      : t('elderly.lessonsSection.incorrectLabel')
                  }
                  explanation={isCorrect ? check.explanation : t('elderly.lessonsSection.tryAgainHint')}
                />
              )}
            </div>

            <div className="elderly-lesson-footer">
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => goToLesson(Math.max(0, activeIndex - 1))}
                  disabled={activeIndex === 0}
                >
                  <ArrowLeft size={18} aria-hidden="true" />
                  <span>{t('elderly.lessonsSection.prevBtn')}</span>
                </button>

                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => goToLesson(Math.min(ELDERLY_LESSONS.length - 1, activeIndex + 1))}
                  disabled={activeIndex === ELDERLY_LESSONS.length - 1}
                >
                  <span>{t('elderly.lessonsSection.nextBtn')}</span>
                  <ArrowRight size={18} aria-hidden="true" />
                </button>
              </div>

              {!isCompleted && (
                <button
                  type="button"
                  className="btn btn-yellow"
                  onClick={() => onMarkComplete(currentLesson.id)}
                >
                  <CheckCircle2 size={18} aria-hidden="true" />
                  <span>{t('elderly.lessonsSection.markCompleteBtn')}</span>
                </button>
              )}
            </div>

            {currentLesson.sources?.[0] && (
              <p className="elderly-source-note">
                {t('elderly.lessonsSection.sourceLabel')}: {currentLesson.sources[0].title} (
                {currentLesson.reviewDate})
              </p>
            )}
          </article>
        </div>
      </div>
    </section>
  );
}
