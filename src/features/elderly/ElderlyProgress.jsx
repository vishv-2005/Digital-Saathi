import React, { useState, useRef, useEffect } from 'react';
import { RotateCcw } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import ProgressBar from '../../components/ProgressBar';
import { ELDERLY_LESSONS } from './elderlyData';

const TOTAL_SIMULATORS = 3;

export default function ElderlyProgress({ progress, onResetProgress }) {
  const { t } = useLanguage();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const resetBtnRef = useRef(null);
  const cancelBtnRef = useRef(null);
  const wasConfirmOpenRef = useRef(false);

  useEffect(() => {
    if (confirmOpen) {
      cancelBtnRef.current?.focus();
    } else if (wasConfirmOpenRef.current) {
      resetBtnRef.current?.focus();
    }
    wasConfirmOpenRef.current = confirmOpen;
  }, [confirmOpen]);

  const lessonsDone = progress.completedLessons.length;
  const simsDone = progress.completedSimulators.length;
  const quizDone = progress.bestQuizScore !== null ? 1 : 0;

  const totalUnits = ELDERLY_LESSONS.length + TOTAL_SIMULATORS + 1;
  const completedUnits = lessonsDone + simsDone + quizDone;

  const handleConfirmReset = () => {
    onResetProgress();
    setConfirmOpen(false);
  };

  return (
    <section className="elderly-section elderly-no-print">
      <div className="container">
        <div className="elderly-progress-card">
          <div className="elderly-section-header" style={{ marginBottom: 12 }}>
            <div>
              <h2 className="elderly-section-title" style={{ fontSize: '1.55rem' }}>
                {t('elderly.progress.title')}
              </h2>
              <p className="elderly-section-desc">{t('elderly.progress.subtitle')}</p>
            </div>

            <button
              ref={resetBtnRef}
              type="button"
              className="btn btn-secondary"
              aria-expanded={confirmOpen}
              onClick={() => setConfirmOpen(true)}
            >
              <RotateCcw size={17} aria-hidden="true" />
              <span>{t('elderly.progress.resetBtn')}</span>
            </button>
          </div>

          <div className="elderly-progress-stats">
            <div className="elderly-stat-box">
              <span className="elderly-stat-value">
                {lessonsDone} / {ELDERLY_LESSONS.length}
              </span>
              <span className="elderly-stat-label">{t('elderly.progress.lessonsLabel')}</span>
            </div>

            <div className="elderly-stat-box">
              <span className="elderly-stat-value">
                {simsDone} / {TOTAL_SIMULATORS}
              </span>
              <span className="elderly-stat-label">{t('elderly.progress.practiceLabel')}</span>
            </div>

            <div className="elderly-stat-box">
              <span className="elderly-stat-value">
                {progress.bestQuizScore !== null ? `${progress.bestQuizScore}%` : '—'}
              </span>
              <span className="elderly-stat-label">{t('elderly.progress.quizBestLabel')}</span>
            </div>
          </div>

          <ProgressBar
            value={completedUnits}
            max={totalUnits}
            label={t('elderly.progress.overallLabel')}
          />

          {confirmOpen && (
            <div
              className="elderly-confirm-box"
              role="alertdialog"
              aria-labelledby="elderly-reset-title"
              aria-describedby="elderly-reset-desc"
            >
              <strong id="elderly-reset-title" style={{ display: 'block', marginBottom: 6 }}>
                {t('elderly.progress.resetConfirmTitle')}
              </strong>
              <p id="elderly-reset-desc" style={{ margin: '0 0 14px' }}>
                {t('elderly.progress.resetConfirmDesc')}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={handleConfirmReset}
                >
                  {t('elderly.progress.confirmResetBtn')}
                </button>
                <button
                  ref={cancelBtnRef}
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setConfirmOpen(false)}
                >
                  {t('elderly.progress.cancelResetBtn')}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
