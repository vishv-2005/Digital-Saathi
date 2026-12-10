import React, { useState } from 'react';
import { Star, Trophy, RotateCcw, BookCheck, Gamepad2, Award } from 'lucide-react';
import { useProgress } from '../../hooks/useProgress';
import { useLanguage } from '../../hooks/useLanguage';
import ProgressBar from '../../components/ProgressBar';

export default function KidsProgress() {
  const { progress, resetProgress, unlockedBadges } = useProgress();
  const { t } = useLanguage();
  const [confirmOpen, setConfirmOpen] = useState(false);

  const quizCount = Object.keys(progress.quizScores || {}).length;
  const totalMilestones = 8 + 4 + 8; // 8 lessons + 4 games + 8 quizzes
  const doneMilestones =
    progress.completedLessons.length +
    Math.min(4, progress.gamesCompleted.length) +
    quizCount;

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

          <ProgressBar value={doneMilestones} max={totalMilestones} label="Digital Safety Journey" />

          <div className="progress-stats-grid">
            <div className="progress-stat-card">
              <BookCheck size={24} color="#0284c7" style={{ margin: '0 auto' }} aria-hidden="true" />
              <strong>{progress.completedLessons.length} / 8</strong>
              <span>{t('kids.progress.lessonsCompleted')}</span>
            </div>
            <div className="progress-stat-card">
              <Gamepad2 size={24} color="#f97316" style={{ margin: '0 auto' }} aria-hidden="true" />
              <strong>{progress.gamesCompleted.length}</strong>
              <span>{t('kids.progress.gamesCompleted')}</span>
            </div>
            <div className="progress-stat-card">
              <Award size={24} color="#0f766e" style={{ margin: '0 auto' }} aria-hidden="true" />
              <strong>{quizCount} / 8</strong>
              <span>{t('kids.progress.quizzesPassed')}</span>
            </div>
            <div className="progress-stat-card">
              <Star size={24} color="#eab308" style={{ margin: '0 auto' }} aria-hidden="true" />
              <strong>{progress.stars}</strong>
              <span>{t('kids.progress.starsEarned')}</span>
            </div>
          </div>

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
        </div>
      </div>
    </section>
  );
}
