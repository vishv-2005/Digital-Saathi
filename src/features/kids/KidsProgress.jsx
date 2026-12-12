import React, { useState } from 'react';
import {
  Star,
  Trophy,
  RotateCcw,
  BookCheck,
  Gamepad2,
  Award,
  FileText,
  Compass,
  Clock,
  ArrowRight,
} from 'lucide-react';
import { kidsLessons } from '../../data/lessons';
import { kidsArticles } from '../../data/articles';
import { kidsQuizzes } from '../../data/quizzes';
import { useProgress } from '../../hooks/useProgress';
import { useLanguage } from '../../hooks/useLanguage';
import ProgressBar from '../../components/ProgressBar';

export default function KidsProgress({ onJumpToLesson, onNavigateSection }) {
  const { progress, resetProgress, unlockedBadges } = useProgress();
  const { language, t } = useLanguage();
  const [confirmOpen, setConfirmOpen] = useState(false);

  const totalLessons = kidsLessons.length;
  const totalArticles = kidsArticles.length;
  const totalQuizzes = Object.keys(kidsQuizzes).length;
  const totalGames = 6; // 4 core games + scam simulator + smartphone/payment sims
  const totalMissions = 6;

  const quizCount = Object.keys(progress.quizScores || {}).length;
  const articlesDoneCount = (progress.completedArticles || []).length;
  const missionsDoneCount = (progress.completedMissions || []).length;

  const totalMilestones = totalLessons + totalArticles + totalGames + totalQuizzes + totalMissions;
  const doneMilestones =
    progress.completedLessons.length +
    articlesDoneCount +
    Math.min(totalGames, progress.gamesCompleted.length) +
    quizCount +
    missionsDoneCount;

  const nextIncompleteLessonIdx = kidsLessons.findIndex(
    (l) => !progress.completedLessons.includes(l.id)
  );
  const nextLesson =
    nextIncompleteLessonIdx >= 0 ? kidsLessons[nextIncompleteLessonIdx] : kidsLessons[0];
  const nextLessonTitle = (nextLesson[language] || nextLesson.en).title;

  const handleConfirmReset = () => {
    resetProgress();
    setConfirmOpen(false);
  };

  return (
    <section className="kids-section" style={{ paddingBottom: 20 }}>
      <div className="container">
        <div className="kids-progress-panel">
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
            <div>
              <h2 className="kids-section-title" style={{ marginBottom: 4 }}>
                {t('kids.progress.title')}
              </h2>
              <p className="kids-section-desc">{t('kids.progress.subtitle')}</p>
            </div>

            {!confirmOpen ? (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setConfirmOpen(true)}
              >
                <RotateCcw size={16} aria-hidden="true" />
                <span>{t('kids.progress.resetBtn')}</span>
              </button>
            ) : (
              <div
                role="alertdialog"
                aria-label={t('kids.progress.resetBtn')}
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  gap: 10,
                  background: '#fef2f2',
                  border: '2px solid #fca5a5',
                  padding: '10px 14px',
                  borderRadius: 14,
                }}
              >
                <span style={{ fontWeight: 700, color: '#7f1d1d', fontSize: '0.9rem' }}>
                  {t('kids.progress.resetConfirmText')}
                </span>
                <button
                  type="button"
                  className="btn"
                  style={{ background: '#dc2626', color: '#fff', padding: '8px 14px' }}
                  onClick={handleConfirmReset}
                >
                  {t('kids.progress.resetYes')}
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  style={{ padding: '8px 14px' }}
                  onClick={() => setConfirmOpen(false)}
                >
                  {t('kids.progress.resetCancel')}
                </button>
              </div>
            )}
          </div>

          <ProgressBar
            value={doneMilestones}
            max={totalMilestones}
            label={t('kids.dashboard.overallProgress')}
          />

          <div className="progress-stats-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))' }}>
            <div className="progress-stat-card">
              <BookCheck size={24} color="#0284c7" style={{ margin: '0 auto' }} aria-hidden="true" />
              <strong>{progress.completedLessons.length} / {totalLessons}</strong>
              <span>{t('kids.progress.lessonsCompleted')}</span>
            </div>
            <div className="progress-stat-card">
              <FileText size={24} color="#0f766e" style={{ margin: '0 auto' }} aria-hidden="true" />
              <strong>{articlesDoneCount} / {totalArticles}</strong>
              <span>{t('kids.dashboard.articlesCompleted')}</span>
            </div>
            <div className="progress-stat-card">
              <Gamepad2 size={24} color="#f97316" style={{ margin: '0 auto' }} aria-hidden="true" />
              <strong>{progress.gamesCompleted.length}</strong>
              <span>{t('kids.progress.gamesCompleted')}</span>
            </div>
            <div className="progress-stat-card">
              <Compass size={24} color="#7e22ce" style={{ margin: '0 auto' }} aria-hidden="true" />
              <strong>{missionsDoneCount} / {totalMissions}</strong>
              <span>{t('kids.dashboard.missionsCompleted')}</span>
            </div>
            <div className="progress-stat-card">
              <Award size={24} color="#0f766e" style={{ margin: '0 auto' }} aria-hidden="true" />
              <strong>{quizCount} / {totalQuizzes}</strong>
              <span>{t('kids.progress.quizzesPassed')}</span>
            </div>
            <div className="progress-stat-card">
              <Star size={24} color="#eab308" style={{ margin: '0 auto' }} aria-hidden="true" />
              <strong>{progress.stars}</strong>
              <span>{t('kids.progress.starsEarned')}</span>
            </div>
          </div>

          <div className="dashboard-two-col" style={{ marginTop: 18 }}>
            <div>
              <strong style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--ds-navy)' }}>
                <Trophy size={18} color="#eab308" aria-hidden="true" />
                {t('kids.progress.badgesTitle')}
              </strong>
              <div className="badges-row">
                {unlockedBadges.map((badge) => (
                  <span
                    key={badge.id}
                    className={`badge-chip ${badge.unlocked ? 'unlocked' : 'locked'}`}
                  >
                    <Trophy size={15} aria-hidden="true" />
                    <span>{t(`kids.progress.badges.${badge.id}`)}</span>
                  </span>
                ))}
              </div>
            </div>

            <div style={{ background: '#f8fafc', border: '1.5px solid var(--ds-border)', borderRadius: 14, padding: 14 }}>
              <strong style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--ds-navy)', marginBottom: 8 }}>
                <Clock size={17} color="#0284c7" aria-hidden="true" />
                {t('kids.dashboard.recentActivityTitle')}
              </strong>
              {(!progress.recentActivities || progress.recentActivities.length === 0) ? (
                <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--ds-text-muted)' }}>
                  {t('kids.dashboard.noRecentActivity')}
                </p>
              ) : (
                <ul className="lesson-list" style={{ margin: 0, paddingLeft: 18, fontSize: '0.88rem' }}>
                  {progress.recentActivities.slice(0, 4).map((act, idx) => (
                    <li key={idx}>
                      <strong>{act.title}</strong> ({act.type})
                    </li>
                  ))}
                </ul>
              )}

              {onJumpToLesson && (
                <div style={{ marginTop: 10, paddingTop: 10, borderTop: '1px solid var(--ds-border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '0.86rem', fontWeight: 700, color: 'var(--ds-teal)' }}>
                    {nextIncompleteLessonIdx >= 0 ? nextLessonTitle : t('kids.dashboard.allLessonsDone')}
                  </span>
                  <button
                    type="button"
                    className="btn btn-primary"
                    style={{ padding: '6px 12px', fontSize: '0.84rem' }}
                    onClick={() => {
                      if (nextIncompleteLessonIdx >= 0) {
                        onJumpToLesson(nextIncompleteLessonIdx);
                      } else if (onNavigateSection) {
                        onNavigateSection('kids-quiz');
                      }
                    }}
                  >
                    <span>{t('kids.dashboard.continueLearning')}</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
