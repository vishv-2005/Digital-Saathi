import React, { useEffect, useRef, useState } from 'react';
import { getWomenModules } from './learn/womenLearnData';
import { useWomenUi } from './i18n/useWomenUi';
import WomenIcon from './WomenIcon';
import WomenReadAloud from './WomenReadAloud';
import { progressNarration } from './womenNarration';
import { adultTopics, ADULT_TOPICS_MODULE, getAdultCopy } from '../adults/adultPaths';

function ProgressRing({ value, label, tone = 'rose', ariaLabel }) {
  return (
    <div
      className={`wsa-progress-ring wsa-tone-${tone}`}
      style={{ '--wsa-progress': `${Math.max(0, Math.min(100, value)) * 3.6}deg` }}
      role="img"
      aria-label={ariaLabel}
    >
      <div className="wsa-progress-ring-inner">
        <strong>{value}%</strong>
        <span>{label}</span>
      </div>
    </div>
  );
}

export default function WomenProgress({ stats, progress, onReset, onNavigate }) {
  const { language, wt } = useWomenUi();
  const modules = [...getWomenModules(language), {
    id: ADULT_TOPICS_MODULE, title: getAdultCopy(language).addedTopics, lessons: adultTopics, icon: 'ShieldCheck', tone: 'rose',
  }];
  const [confirming, setConfirming] = useState(false);
  const confirmButtonRef = useRef(null);

  useEffect(() => {
    if (confirming) confirmButtonRef.current?.focus();
  }, [confirming]);

  return (
    <div className="wsa-view wsa-progress">
      <header className="wsa-page-head">
        <div>
          <p className="wsa-kicker">{wt('progress.kicker')}</p>
          <h1 className="wsa-page-title" data-wsa-heading tabIndex={-1}>
            {wt('progress.title')}
          </h1>
          <p className="wsa-page-sub">{wt('progress.sub')}</p>
        </div>
        <span className="wsa-head-badge">
          <WomenIcon name="Lock" size={17} /> {wt('progress.badge')}
        </span>
      </header>

      <WomenReadAloud text={progressNarration(wt, stats)} />

      <section className="wsa-progress-hero" aria-label={wt('progress.summaryLabel')}>
        <div className="wsa-progress-rings">
          <ProgressRing
            value={stats.lessonPct}
            label={wt('progress.lessons')}
            tone="rose"
            ariaLabel={wt('progress.ringAria', {
              label: wt('progress.lessons'),
              value: stats.lessonPct,
            })}
          />
          <ProgressRing
            value={stats.scenarioPct}
            label={wt('progress.practice')}
            tone="teal"
            ariaLabel={wt('progress.ringAria', {
              label: wt('progress.practice'),
              value: stats.scenarioPct,
            })}
          />
        </div>
        <div className="wsa-progress-summary">
          <h2>
            {stats.hasActivity
              ? wt('progress.building')
              : wt('progress.firstStep')}
          </h2>
          <p>
            {stats.hasActivity
              ? wt('progress.summaryActive', {
                  lessons: stats.lessonsDone,
                  totalLessons: stats.totalLessons,
                  scenarios: stats.scenariosDone,
                  totalScenarios: stats.totalScenarios,
                })
              : wt('progress.summaryEmpty')}
          </p>
          <div className="wsa-progress-stats">
            <div>
              <strong>
                {stats.modulesDone}/{stats.totalModules}
              </strong>
              <span>{wt('progress.modulesCompleted')}</span>
            </div>
            <div>
              <strong>
                {stats.lessonsDone}/{stats.totalLessons}
              </strong>
              <span>{wt('progress.lessonsCompleted')}</span>
            </div>
            <div>
              <strong>
                {stats.correctScenarios}/{stats.totalScenarios}
              </strong>
              <span>{wt('progress.scenariosCorrect')}</span>
            </div>
          </div>
          <div className="wsa-button-row">
            {stats.nextLesson ? (
              <button
                type="button"
                className="wsa-btn wsa-btn-primary"
                onClick={() =>
                  onNavigate('learn', {
                    module: stats.nextLesson.module.id,
                    lesson: stats.nextLesson.lesson.id,
                  })
                }
              >
                <WomenIcon name="Play" size={17} />
                {wt('progress.continueLearning')}
              </button>
            ) : (
              <button
                type="button"
                className="wsa-btn wsa-btn-primary"
                onClick={() => onNavigate('practice')}
              >
                <WomenIcon name="Dumbbell" size={17} />
                {wt('progress.keepPractising')}
              </button>
            )}
            <button
              type="button"
              className="wsa-btn wsa-btn-quiet"
              onClick={() => onNavigate('practice')}
            >
              <WomenIcon name="ListChecks" size={17} /> {wt('progress.practiceScenarios')}
            </button>
          </div>
        </div>
      </section>

      <section className="wsa-progress-modules" aria-labelledby="wsa-progress-modules-title">
        <div className="wsa-section-label">
          <h2 id="wsa-progress-modules-title">{wt('progress.moduleByModule')}</h2>
          <span>
            {wt('progress.completeOf', {
              done: stats.modulesDone,
              total: stats.totalModules,
            })}
          </span>
        </div>
        <div className="wsa-progress-module-list">
          {modules.map((module) => {
            const done = module.lessons.filter((lesson) =>
              progress.completedLessons.includes(lesson.id)
            ).length;
            const pct = Math.round((done / module.lessons.length) * 100);
            return (
              <div key={module.id} className={`wsa-progress-module wsa-tone-${module.tone}`}>
                <span className="wsa-progress-module-icon">
                  <WomenIcon name={module.icon} size={19} />
                </span>
                <span className="wsa-progress-module-copy">
                  <strong>{module.title}</strong>
                  <span>
                    {wt('progress.lessonsOf', {
                      done,
                      total: module.lessons.length,
                    })}
                  </span>
                </span>
                <div className="wsa-progress-module-bar">
                  <div className="wsa-bar" aria-hidden="true">
                    <span style={{ width: `${pct}%` }} />
                  </div>
                  <span>{pct}%</span>
                </div>
                <button
                  type="button"
                  className="wsa-text-btn"
                  onClick={() => onNavigate('learn', { module: module.id })}
                >
                  {done === module.lessons.length
                    ? wt('progress.review')
                    : wt('progress.open')}
                  <WomenIcon name="ChevronRight" size={15} />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      <section className="wsa-progress-practice" aria-labelledby="wsa-progress-practice-title">
        <div className="wsa-section-label">
          <h2 id="wsa-progress-practice-title">{wt('progress.practice')}</h2>
          <span>{wt('progress.attempted', { pct: stats.scenarioPct })}</span>
        </div>
        <div className="wsa-practice-summary-card">
          <div className="wsa-bar" aria-hidden="true">
            <span style={{ width: `${stats.scenarioPct}%` }} />
          </div>
          <p>
            {wt('progress.practiceText', {
              done: stats.scenariosDone,
              total: stats.totalScenarios,
              correct: stats.correctScenarios,
            })}
          </p>
        </div>
      </section>

      <footer className="wsa-reset-zone">
        <div>
          <h2>{wt('progress.resetTitle')}</h2>
          <p>{wt('progress.resetText')}</p>
        </div>
        {!confirming ? (
          <button
            type="button"
            className="wsa-btn wsa-btn-danger-quiet"
            onClick={() => setConfirming(true)}
          >
            <WomenIcon name="Trash2" size={17} /> {wt('progress.reset')}
          </button>
        ) : (
          <div
            className="wsa-confirm-box"
            role="alertdialog"
            aria-label={wt('progress.confirmAria')}
          >
            <p>{wt('progress.confirm')}</p>
            <div className="wsa-button-row">
              <button
                ref={confirmButtonRef}
                type="button"
                className="wsa-btn wsa-btn-danger"
                onClick={() => {
                  onReset();
                  setConfirming(false);
                }}
              >
                {wt('progress.yesReset')}
              </button>
              <button
                type="button"
                className="wsa-btn wsa-btn-quiet"
                onClick={() => setConfirming(false)}
              >
                {wt('progress.cancel')}
              </button>
            </div>
          </div>
        )}
      </footer>

      <p className="wsa-privacy-note wsa-privacy-note-wide">
        <WomenIcon name="Info" size={15} />
        {wt('progress.privacyNote')}
      </p>
    </div>
  );
}
