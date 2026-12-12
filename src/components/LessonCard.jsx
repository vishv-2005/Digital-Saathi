import React, { useState, useEffect } from 'react';
import {
  Globe,
  UserCheck,
  KeyRound,
  AlertTriangle,
  HeartHandshake,
  Gamepad2,
  ShieldCheck,
  LifeBuoy,
  CheckCircle2,
  XCircle,
  ArrowLeft,
  ArrowRight,
  Target,
  Lightbulb,
  BookOpen,
  ChevronDown,
  FileText,
} from 'lucide-react';
import SpeechButton from './SpeechButton';
import GameFeedback from './GameFeedback';
import TopicIllustration from './TopicIllustration';
import { kidsArticles } from '../data/articles';
import { useLanguage } from '../hooks/useLanguage';

const LESSON_ILLUSTRATIONS = {
  1: 'internet',
  2: 'safety',
  3: 'safety',
  4: 'communication',
  5: 'social',
  6: 'gaming',
  7: 'payments',
  8: 'ai',
};

const ICON_MAP = {
  Globe,
  UserCheck,
  KeyRound,
  AlertTriangle,
  HeartHandshake,
  Gamepad2,
  ShieldCheck,
  LifeBuoy,
};

export default function LessonCard({
  lesson,
  isCompleted,
  onMarkComplete,
  onPrev,
  onNext,
  hasPrev,
  hasNext,
  onOpenArticle,
}) {
  const { language, t } = useLanguage();
  const content = lesson[language] || lesson.en;
  const [selectedOption, setSelectedOption] = useState(null);
  const [justCompleted, setJustCompleted] = useState(false);

  useEffect(() => {
    setSelectedOption(null);
    setJustCompleted(false);
  }, [lesson.id]);

  const relatedArticles = kidsArticles.filter((a) => a.relatedLessonId === lesson.id);

  const IconComp = ICON_MAP[lesson.icon] || BookOpen;
  const check = content.knowledgeCheck;
  const isAnswered = selectedOption !== null;
  const isCorrect = selectedOption === check.correctIndex;

  const handleSelectOption = (idx) => {
    setSelectedOption(idx);
    if (idx === check.correctIndex && !isCompleted) {
      onMarkComplete(lesson.id, content.title);
      setJustCompleted(true);
    }
  };

  const speechScript = `${t('kids.lessonsSection.lessonLabel')} ${lesson.number}: ${content.title}. ${content.intro}. ${content.explanation}. ${content.dos.join('. ')}. ${content.donts.join('. ')}`;

  return (
    <article className="lesson-detail-card" aria-live="polite">
      <div className="lesson-top-bar">
        <div className="lesson-header-info">
          <div className="lesson-hero-icon" aria-hidden="true">
            <IconComp size={32} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <span
                style={{
                  fontSize: '0.85rem',
                  fontWeight: 800,
                  color: 'var(--kids-sky)',
                  textTransform: 'uppercase',
                }}
              >
                {t('kids.lessonsSection.lessonLabel')} {lesson.number} / 8
              </span>
              {isCompleted && (
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                    padding: '3px 10px',
                    borderRadius: 9999,
                    background: 'var(--success-bg)',
                    color: 'var(--success-text)',
                    fontSize: '0.8rem',
                    fontWeight: 800,
                  }}
                >
                  <CheckCircle2 size={14} aria-hidden="true" />
                  {t('kids.lessonsSection.completedLabel')}
                </span>
              )}
            </div>
            <h3 style={{ margin: '4px 0 4px', fontSize: '1.55rem', color: 'var(--ds-navy)' }}>
              {content.title}
            </h3>
            <p style={{ margin: 0, color: 'var(--ds-text-muted)' }}>{content.intro}</p>
          </div>
        </div>

        <SpeechButton text={speechScript} />
      </div>

      <div className="lesson-block">
        <h4>
          <Target size={18} color="#0284c7" aria-hidden="true" />
          {t('kids.lessonsSection.objectives')}
        </h4>
        <ul className="lesson-list">
          {content.objectives.map((obj, i) => (
            <li key={i}>{obj}</li>
          ))}
        </ul>
      </div>

      <div className="article-split-grid" style={{ marginTop: 14 }}>
        <div className="lesson-block" style={{ margin: 0 }}>
          <h4>
            <BookOpen size={18} color="#0f766e" aria-hidden="true" />
            {t('kids.lessonsSection.explanation')}
          </h4>
          <p style={{ margin: 0, fontSize: '1.03rem', color: 'var(--ds-navy)' }}>
            {content.explanation}
          </p>
        </div>

        <TopicIllustration
          variant={LESSON_ILLUSTRATIONS[lesson.id] || 'internet'}
          caption={content.title}
          compact
        />
      </div>

      <details className="lesson-expandable">
        <summary>
          <span>{t('kids.lessonsExtra.expandDeepDive')}</span>
          <ChevronDown size={18} aria-hidden="true" />
        </summary>
        <div className="lesson-expandable-body">
          <p style={{ margin: '0 0 8px' }}>
            <strong>{t('kids.lessonsSection.objectives')}:</strong> {content.objectives.join(' • ')}
          </p>
          <p style={{ margin: 0 }}>
            <strong>{t('kids.lessonsSection.quickCheck')}:</strong> {check.explanation}
          </p>
        </div>
      </details>

      <div className="lesson-block">
        <h4>
          <Lightbulb size={18} color="#d97706" aria-hidden="true" />
          {t('kids.lessonsSection.examples')}
        </h4>
        <ul className="lesson-list">
          {content.examples.map((ex, i) => (
            <li key={i}>{ex}</li>
          ))}
        </ul>
      </div>

      <div className="dos-donts-grid">
        <div className="dos-card">
          <h4>
            <CheckCircle2 size={18} aria-hidden="true" />
            {t('kids.lessonsSection.dos')}
          </h4>
          <ul className="lesson-list" style={{ color: '#14532d' }}>
            {content.dos.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="donts-card">
          <h4>
            <XCircle size={18} aria-hidden="true" />
            {t('kids.lessonsSection.donts')}
          </h4>
          <ul className="lesson-list" style={{ color: '#7f1d1d' }}>
            {content.donts.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="knowledge-check-box">
        <h4 style={{ margin: '0 0 8px', color: 'var(--ds-navy)' }}>
          {t('kids.lessonsSection.quickCheck')}
        </h4>
        <p style={{ margin: 0, fontWeight: 700, color: 'var(--ds-navy)' }}>{check.question}</p>

        <div className="option-btn-grid">
          {check.options.map((opt, idx) => {
            let btnClass = 'option-choice-btn';
            if (selectedOption === idx) {
              btnClass += idx === check.correctIndex ? ' selected-correct' : ' selected-wrong';
            }
            return (
              <button
                key={idx}
                type="button"
                className={btnClass}
                onClick={() => handleSelectOption(idx)}
              >
                {selectedOption === idx && (
                  idx === check.correctIndex ? (
                    <CheckCircle2 size={18} aria-hidden="true" />
                  ) : (
                    <XCircle size={18} aria-hidden="true" />
                  )
                )}
                <span>{opt}</span>
              </button>
            );
          })}
        </div>

        {isAnswered && (
          <GameFeedback
            type={isCorrect ? 'success' : 'danger'}
            title={
              isCorrect
                ? t('kids.lessonsSection.correctLabel')
                : t('kids.lessonsSection.incorrectLabel')
            }
            explanation={
              isCorrect
                ? check.explanation
                : `${t('kids.lessonsExtra.whyWrongPrefix')} ${check.explanation}`
            }
          />
        )}
      </div>

      {justCompleted && (
        <div className="lesson-completion-banner" role="status">
          <CheckCircle2 size={20} aria-hidden="true" />
          <span>{t('kids.lessonsExtra.completionToast')}</span>
        </div>
      )}

      {relatedArticles.length > 0 && onOpenArticle && (
        <div className="lesson-block" style={{ marginTop: 18 }}>
          <h4>
            <FileText size={18} color="#0284c7" aria-hidden="true" />
            {t('kids.lessonsExtra.relatedArticles')}
          </h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            {relatedArticles.map((art) => {
              const artContent = art[language] || art.en;
              return (
                <button
                  key={art.id}
                  type="button"
                  className="btn btn-secondary"
                  style={{ fontSize: '0.88rem', padding: '8px 14px' }}
                  onClick={() => onOpenArticle(art.id)}
                >
                  <FileText size={15} aria-hidden="true" />
                  <span>{artContent.title}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="lesson-nav-footer">
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onPrev}
            disabled={!hasPrev}
          >
            <ArrowLeft size={17} aria-hidden="true" />
            <span>{t('kids.lessonsSection.prevLesson')}</span>
          </button>

          <button
            type="button"
            className="btn btn-primary"
            onClick={onNext}
            disabled={!hasNext}
          >
            <span>{t('kids.lessonsSection.nextLesson')}</span>
            <ArrowRight size={17} aria-hidden="true" />
          </button>
        </div>

        {!isCompleted && (
          <button
            type="button"
            className="btn btn-yellow"
            onClick={() => {
              onMarkComplete(lesson.id, content.title);
              setJustCompleted(true);
            }}
          >
            <CheckCircle2 size={18} aria-hidden="true" />
            <span>{t('kids.lessonsSection.markComplete')}</span>
          </button>
        )}
      </div>
    </article>
  );
}
