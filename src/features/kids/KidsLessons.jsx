import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { kidsLessons } from '../../data/lessons';
import { useLanguage } from '../../hooks/useLanguage';
import { useProgress } from '../../hooks/useProgress';
import LessonCard from '../../components/LessonCard';

export default function KidsLessons() {
  const { language, t } = useLanguage();
  const { progress, completeLesson } = useProgress();
  const [activeIndex, setActiveIndex] = useState(0);

  const currentLesson = kidsLessons[activeIndex];

  return (
    <section id="kids-learn" className="kids-section">
      <div className="container">
        <div className="kids-section-header">
          <div>
            <h2 className="kids-section-title">{t('kids.lessonsSection.title')}</h2>
            <p className="kids-section-desc">{t('kids.lessonsSection.subtitle')}</p>
          </div>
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
            onPrev={() => setActiveIndex((i) => Math.max(0, i - 1))}
            onNext={() => setActiveIndex((i) => Math.min(kidsLessons.length - 1, i + 1))}
            hasPrev={activeIndex > 0}
            hasNext={activeIndex < kidsLessons.length - 1}
          />
        </div>
      </div>
    </section>
  );
}
