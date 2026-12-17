import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, PlayCircle } from 'lucide-react';
import { kidsLessons } from '../../data/lessons';
import { useLanguage } from '../../hooks/useLanguage';
import { useProgress } from '../../hooks/useProgress';
import LessonCard from '../../components/LessonCard';
import { getVideoCopy, kidsVideoIds, kidsVideoTitles } from '../lesson-videos/lessonVideos';

export default function KidsLessons({
  activeIndex: controlledIndex,
  onChangeIndex,
  onOpenArticle,
}) {
  const { language, t } = useLanguage();
  const { progress, completeLesson } = useProgress();
  const [internalIndex, setInternalIndex] = useState(0);

  const activeIndex = controlledIndex !== undefined ? controlledIndex : internalIndex;
  const setActiveIndex = onChangeIndex || setInternalIndex;

  const currentLesson = kidsLessons[activeIndex] || kidsLessons[0];

  return (
    <section id="kids-learn" className="kids-section">
      <div className="container">
        <div className="kids-section-header">
          <div>
            <h2 className="kids-section-title">{t('kids.lessonsSection.title')}</h2>
            <p className="kids-section-desc">{t('kids.lessonsSection.subtitle')}</p>
          </div>
          <Link className="module-guide-secondary"
            to={kidsVideoIds.includes(currentLesson.id) ? `?section=kids-videos&video=${currentLesson.id}` : '?section=kids-videos'}>
            <PlayCircle size={20} aria-hidden="true" />
            {kidsVideoIds.includes(currentLesson.id) ? getVideoCopy(language).watchLesson : kidsVideoTitles[language]}
          </Link>
        </div>

        <div className="lessons-layout">
          <div className="lessons-sidebar" role="tablist" aria-label={t('kids.lessonsSection.title')}>
            {kidsLessons.map((lesson, idx) => {
              const title = (lesson[language] || lesson.en).title;
              const isDone = progress.completedLessons.includes(lesson.id);
              const isActive = idx === activeIndex;

              return (
                <button
                  key={lesson.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`lesson-list-btn ${isActive ? 'active' : ''}`}
                  onClick={() => setActiveIndex(idx)}
                >
                  <span className="lesson-num-badge">{lesson.number}</span>
                  <span style={{ flex: 1, fontSize: '0.94rem' }}>{title}</span>
                  {isDone && (
                    <CheckCircle2
                      size={18}
                      color={isActive ? '#ffffff' : '#16a34a'}
                      aria-label={t('kids.lessonsSection.completedLabel')}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <LessonCard
            lesson={currentLesson}
            isCompleted={progress.completedLessons.includes(currentLesson.id)}
            onMarkComplete={completeLesson}
            onPrev={() => setActiveIndex(Math.max(0, activeIndex - 1))}
            onNext={() => setActiveIndex(Math.min(kidsLessons.length - 1, activeIndex + 1))}
            hasPrev={activeIndex > 0}
            hasNext={activeIndex < kidsLessons.length - 1}
            onOpenArticle={onOpenArticle}
          />
        </div>
      </div>
    </section>
  );
}
