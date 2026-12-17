import React from 'react';
import { Link } from 'react-router-dom';
import { PlayCircle } from 'lucide-react';
import SpeechButton from '../../components/SpeechButton';
import { getVideoCopy, womenVideoIds } from '../lesson-videos/lessonVideos';
import {
  findWomenLesson,
  findWomenModule,
  getWomenModules,
} from './learn/womenLearnData';
import { useWomenUi } from './i18n/useWomenUi';
import WomenIcon from './WomenIcon';
import WomenReadAloud from './WomenReadAloud';
import { learnListNarration, lessonNarration, moduleNarration } from './womenNarration';

function moduleTone(module) {
  return `wsa-tone-${module.tone || 'rose'}`;
}

function nextLessonTarget(module, lesson, modules) {
  const index = module.lessons.findIndex((item) => item.id === lesson.id);
  if (index < module.lessons.length - 1) {
    return { moduleId: module.id, lessonId: module.lessons[index + 1].id };
  }
  const moduleIndex = modules.findIndex((item) => item.id === module.id);
  const nextModule = modules[moduleIndex + 1];
  if (nextModule) {
    return { moduleId: nextModule.id, lessonId: nextModule.lessons[0].id };
  }
  return null;
}

function ModuleListView({ modules, progress, stats, onNavigate, wt, language }) {
  return (
    <div className="wsa-view wsa-learn">
      <header className="wsa-page-head">
        <div>
          <p className="wsa-kicker">{wt('learn.kicker')}</p>
          <h1 className="wsa-page-title" data-wsa-heading tabIndex={-1}>
            {wt('learn.title')}
          </h1>
          <p className="wsa-page-sub">{wt('learn.sub')}</p>
        </div>
        <div
          className="wsa-head-stat"
          aria-label={wt('learn.statAria', {
            done: stats.lessonsDone,
            total: stats.totalLessons,
          })}
        >
          <span className="wsa-head-stat-number">{stats.lessonsDone}</span>
          <span className="wsa-head-stat-label">
            {wt('learn.statLabel', { total: stats.totalLessons })}
          </span>
          <div className="wsa-bar" aria-hidden="true">
            <span style={{ width: `${stats.lessonPct}%` }} />
          </div>
        </div>
      </header>

      <Link to="?view=videos" className="module-guide-secondary"><PlayCircle size={20} aria-hidden="true" /> {getVideoCopy(language).heading}</Link>
      <WomenReadAloud text={learnListNarration(wt)} />

      <div className="wsa-module-grid">
        {modules.map((module) => {
          const done = module.lessons.filter((lesson) =>
            progress.completedLessons.includes(lesson.id)
          ).length;
          const pct = Math.round((done / module.lessons.length) * 100);
          const complete = done === module.lessons.length;
          return (
            <article key={module.id} className={`wsa-module-card ${moduleTone(module)}`}>
              <div className="wsa-module-top">
                <span className="wsa-icon-box">
                  <WomenIcon name={module.icon} size={24} />
                </span>
                <span className="wsa-module-number">
                  {wt('learn.module', { number: module.number })}
                </span>
                {complete && (
                  <span className="wsa-chip wsa-chip-success">
                    <WomenIcon name="Check" size={13} /> {wt('learn.done')}
                  </span>
                )}
              </div>
              <h2>{module.title}</h2>
              <p>{module.description}</p>
              <div className="wsa-module-progress">
                <div className="wsa-bar" aria-hidden="true">
                  <span style={{ width: `${pct}%` }} />
                </div>
                <span>
                  {wt('learn.lessonsCount', {
                    done,
                    total: module.lessons.length,
                  })}
                </span>
              </div>
              <button
                type="button"
                className="wsa-card-action"
                onClick={() => onNavigate('learn', { module: module.id })}
              >
                {complete
                  ? wt('learn.reviewModule')
                  : done
                    ? wt('learn.continueModule')
                    : wt('learn.openModule')}
                <WomenIcon name="ArrowRight" size={17} />
              </button>
            </article>
          );
        })}
      </div>

      <div className="wsa-inline-note">
        <WomenIcon name="Lightbulb" size={18} />
        <p>{wt('learn.note')}</p>
      </div>
    </div>
  );
}

function ModuleView({ module, progress, onNavigate, wt }) {
  const done = module.lessons.filter((lesson) =>
    progress.completedLessons.includes(lesson.id)
  ).length;
  const pct = Math.round((done / module.lessons.length) * 100);
  const next = module.lessons.find(
    (lesson) => !progress.completedLessons.includes(lesson.id)
  );

  return (
    <div className={`wsa-view wsa-module-view ${moduleTone(module)}`}>
      <button
        type="button"
        className="wsa-back"
        onClick={() => onNavigate('learn')}
      >
        <WomenIcon name="ArrowLeft" size={18} /> {wt('learn.allModules')}
      </button>

      <header className="wsa-module-hero">
        <span className="wsa-icon-box wsa-icon-box-lg">
          <WomenIcon name={module.icon} size={30} />
        </span>
        <div className="wsa-module-hero-copy">
          <p className="wsa-kicker">
            {wt('learn.moduleKicker', {
              number: module.number,
              kicker: module.kicker,
            })}
          </p>
          <h1 className="wsa-page-title" data-wsa-heading tabIndex={-1}>
            {module.title}
          </h1>
          <p className="wsa-page-sub">{module.description}</p>
          <div className="wsa-module-progress wsa-module-progress-wide">
            <div className="wsa-bar" aria-hidden="true">
              <span style={{ width: `${pct}%` }} />
            </div>
            <span>
              {wt('learn.completeOf', {
                done,
                total: module.lessons.length,
              })}
            </span>
          </div>
        </div>
      </header>

      <WomenReadAloud text={moduleNarration(wt, module, done)} />

      <div className="wsa-lesson-list">
        {module.lessons.map((lesson) => {
          const complete = progress.completedLessons.includes(lesson.id);
          return (
            <button
              key={lesson.id}
              type="button"
              className={`wsa-lesson-row ${complete ? 'is-complete' : ''}`}
              onClick={() =>
                onNavigate('learn', { module: module.id, lesson: lesson.id })
              }
            >
              <span className="wsa-lesson-status" aria-hidden="true">
                {complete ? (
                  <WomenIcon name="Check" size={16} />
                ) : (
                  lesson.number
                )}
              </span>
              <span className="wsa-lesson-copy">
                <strong>{lesson.title}</strong>
                <span>{lesson.summary}</span>
                <span className="wsa-lesson-meta">
                  <WomenIcon name="Clock" size={13} />{' '}
                  {wt('learn.minutes', { minutes: lesson.minutes })}
                  {complete ? ` · ${wt('learn.completed')}` : ''}
                </span>
              </span>
              <WomenIcon name="ChevronRight" size={20} className="wsa-row-chevron" />
            </button>
          );
        })}
      </div>

      <div className="wsa-button-row">
        {next && (
          <button
            type="button"
            className="wsa-btn wsa-btn-primary"
            onClick={() =>
              onNavigate('learn', { module: module.id, lesson: next.id })
            }
          >
            <WomenIcon name="Play" size={17} />
            {done ? wt('learn.continueWithLesson') : wt('learn.startLesson')} {next.number}
          </button>
        )}
        <button
          type="button"
          className="wsa-btn wsa-btn-quiet"
          onClick={() => onNavigate('practice')}
        >
          <WomenIcon name="Dumbbell" size={17} /> {wt('learn.practiseTopic')}
        </button>
      </div>
    </div>
  );
}

function LessonView({
  module,
  lesson,
  modules,
  language,
  progress,
  onNavigate,
  onCompleteLesson,
  wt,
}) {
  const completed = progress.completedLessons.includes(lesson.id);
  const hasVideo = womenVideoIds.includes(lesson.id);
  const videoCopy = getVideoCopy(language);
  const nextTarget = nextLessonTarget(module, lesson, modules);
  const nextLesson = nextTarget
    ? findWomenLesson(nextTarget.moduleId, nextTarget.lessonId, language)
    : null;

  return (
    <div className={`wsa-view wsa-lesson-view ${moduleTone(module)}`}>
      <button
        type="button"
        className="wsa-back"
        onClick={() => onNavigate('learn', { module: module.id })}
      >
        <WomenIcon name="ArrowLeft" size={18} /> {module.shortTitle}
      </button>

      <header className="wsa-lesson-head">
        <div>
          <p className="wsa-kicker">
            {wt('learn.lessonKicker', {
              module: module.number,
              lesson: lesson.number,
            })}
          </p>
          <h1 className="wsa-page-title" data-wsa-heading tabIndex={-1}>
            {lesson.title}
          </h1>
          <p className="wsa-page-sub">{lesson.summary}</p>
        </div>
        <span className="wsa-chip wsa-chip-time">
          <WomenIcon name="Clock" size={14} />{' '}
          {wt('learn.minutes', { minutes: lesson.minutes })}
        </span>
      </header>

      <section className="wsa-narration-card" aria-labelledby="wsa-narration-title">
        <div className="wsa-narration-top">
          <div>
            {!hasVideo && <p className="wsa-kicker">{wt('learn.narration')}</p>}
            <h2 id="wsa-narration-title">{hasVideo ? videoCopy.heading : wt('learn.listenFollow')}</h2>
          </div>
          {hasVideo ? (
            <Link to={`?view=videos&video=${lesson.id}`} className="module-guide-secondary">
              <PlayCircle size={20} aria-hidden="true" /> {videoCopy.watchLesson}
            </Link>
          ) : <SpeechButton text={lessonNarration(lesson)} />}
        </div>
        <div className="wsa-transcript">
          {lesson.transcript.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section className="wsa-lesson-section" aria-labelledby="wsa-objectives-title">
        <h2 id="wsa-objectives-title">
          <WomenIcon name="Target" size={19} /> {wt('learn.objectives')}
        </h2>
        <ul className="wsa-check-list">
          {lesson.objectives.map((objective) => (
            <li key={objective}>
              <WomenIcon name="CheckCircle2" size={17} />
              <span>{objective}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="wsa-callout wsa-callout-gold" aria-labelledby="wsa-example-title">
        <div className="wsa-callout-icon">
          <WomenIcon name="Lightbulb" size={21} />
        </div>
        <div>
          <h2 id="wsa-example-title">{wt('learn.example')}</h2>
          <p>{lesson.practicalExample}</p>
        </div>
      </section>

      <section className="wsa-callout wsa-callout-rose" aria-labelledby="wsa-scenario-title">
        <div className="wsa-callout-icon">
          <WomenIcon name="MessageCircle" size={21} />
        </div>
        <div>
          <h2 id="wsa-scenario-title">{wt('learn.situation')}</h2>
          <p>{lesson.scenario}</p>
          <button
            type="button"
            className="wsa-text-btn"
            onClick={() => onNavigate('practice')}
          >
            {wt('learn.tryScenario')} <WomenIcon name="ArrowRight" size={16} />
          </button>
        </div>
      </section>

      <section className="wsa-lesson-section" aria-labelledby="wsa-tips-title">
        <h2 id="wsa-tips-title">
          <WomenIcon name="ShieldCheck" size={19} /> {wt('learn.tips')}
        </h2>
        <ul className="wsa-tip-list">
          {lesson.safetyTips.map((tip) => (
            <li key={tip}>
              <WomenIcon name="BadgeCheck" size={17} />
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </section>

      <footer className="wsa-lesson-footer">
        <button
          type="button"
          className={`wsa-btn ${completed ? 'wsa-btn-done' : 'wsa-btn-primary'}`}
          onClick={() => onCompleteLesson(lesson.id)}
          disabled={completed}
        >
          <WomenIcon name={completed ? 'CheckCircle2' : 'Check'} size={18} />
          {completed ? wt('learn.lessonCompleted') : wt('learn.markComplete')}
        </button>
        {nextTarget && nextLesson && (
          <button
            type="button"
            className="wsa-btn wsa-btn-quiet"
            onClick={() =>
              onNavigate('learn', {
                module: nextTarget.moduleId,
                lesson: nextTarget.lessonId,
              })
            }
          >
            {wt('learn.next', { title: nextLesson.title })} <WomenIcon name="ArrowRight" size={17} />
          </button>
        )}
      </footer>
    </div>
  );
}

export default function WomenLearn({
  moduleId,
  lessonId,
  progress,
  stats,
  onNavigate,
  onCompleteLesson,
}) {
  const { language, wt } = useWomenUi();
  const modules = getWomenModules(language);
  const module = moduleId ? findWomenModule(moduleId, language) : null;
  const lesson = module && lessonId ? findWomenLesson(module.id, lessonId, language) : null;

  if (module && lesson) {
    return (
      <LessonView
        module={module}
        lesson={lesson}
        modules={modules}
        language={language}
        progress={progress}
        onNavigate={onNavigate}
        onCompleteLesson={onCompleteLesson}
        wt={wt}
      />
    );
  }

  if (module) {
    return (
      <ModuleView
        module={module}
        progress={progress}
        onNavigate={onNavigate}
        wt={wt}
      />
    );
  }

  return (
    <ModuleListView
      modules={modules}
      progress={progress}
      stats={stats}
      language={language}
      onNavigate={onNavigate}
      wt={wt}
    />
  );
}
