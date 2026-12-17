import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BarChart3, BookOpen, Landmark, LifeBuoy, PlayCircle, Shield, ShieldCheck, Smartphone } from 'lucide-react';
import { GuideTask } from '../../components/ModuleGuide';
import SpeechButton from '../../components/SpeechButton';
import { getEmergencyHelpCopy } from '../../data/emergencyHelp';
import { getPermissionGuideCopy } from './AdultPermissionGuide';
import { adultTopicNarration, adultTopics, getAdultCopy, practiceOptions } from './adultPaths';

function formatProgressMeta(template, stats) {
  return template
    .replace('{lessons}', stats.lessonsDone)
    .replace('{totalLessons}', stats.totalLessons)
    .replace('{scenarios}', stats.scenariosDone)
    .replace('{totalScenarios}', stats.totalScenarios);
}

export function AdultDashboard({ language, stats }) {
  const copy = getAdultCopy(language);
  const permissionGuide = getPermissionGuideCopy(language);
  const help = getEmergencyHelpCopy(language);
  const safeStats = stats || {
    lessonsDone: 0, totalLessons: 24, scenariosDone: 0, totalScenarios: 19,
    hasActivity: false, nextLesson: null,
  };
  const next = safeStats.nextLesson;
  const startTo = next ? `?view=learn&module=${next.module.id}&lesson=${next.lesson.id}` : '?view=learn';
  const cards = [
    { to: '?view=learn', icon: BookOpen, title: copy.lessons, desc: copy.homeLessonsDesc, meta: copy.homeLessonsMeta },
    { to: '?view=practice', icon: Shield, title: copy.exercises, desc: copy.homePracticeDesc, meta: copy.homePracticeMeta },
    { to: '?view=videos', icon: PlayCircle, title: copy.watchAndLearn, desc: copy.homeVideosDesc, meta: copy.homeVideosMeta },
    { to: '?view=permissions', icon: Smartphone, title: permissionGuide.title, desc: permissionGuide.summary, meta: copy.homePermissionsMeta },
    { to: '?view=services', icon: Landmark, title: copy.services, desc: copy.homeServicesDesc, meta: copy.homeServicesMeta },
    {
      to: '?view=progress', icon: BarChart3, title: copy.progress, desc: copy.homeProgressDesc,
      meta: formatProgressMeta(copy.homeProgressMeta, safeStats),
    },
  ];
  return (
    <div className="adult-home">
      <section className="adult-hero" aria-labelledby="adult-home-title">
        <div className="container adult-hero-grid">
          <div className="adult-hero-copy">
            <p className="adult-hero-badge">
              <ShieldCheck size={16} aria-hidden="true" />
              <span>{copy.homeBadge}</span>
            </p>
            <h1 id="adult-home-title" className="adult-hero-title" data-wsa-heading tabIndex={-1}>
              {copy.title} <em>{copy.emphasis}</em>
            </h1>
            <p className="adult-hero-lead">{copy.intro}</p>
            <div className="adult-hero-actions">
              <Link className="adult-cta" to={startTo}>
                {safeStats.hasActivity ? copy.homeContinue : copy.homeStart}
                <ArrowRight size={20} aria-hidden="true" />
              </Link>
              <Link className="adult-cta-ghost" to="?view=practice">
                <Shield size={20} aria-hidden="true" />
                {copy.exercises}
              </Link>
              <SpeechButton text={copy.intro} />
            </div>
          </div>
          <div className="adult-hero-art">
            <img src={import.meta.env.BASE_URL + 'images/adults/shop.webp'} width="1080" height="720" alt="" fetchpriority="high" />
          </div>
        </div>
      </section>

      <section className="container adult-home-section" aria-labelledby="adult-resources-title">
        <header className="adult-home-head">
          <p className="adult-home-kicker">{copy.homeResourcesKicker}</p>
          <h2 id="adult-resources-title">{copy.homeResourcesTitle}</h2>
        </header>
        <div className="adult-card-grid">
          {cards.map(({ to, icon: Icon, title, desc, meta }) => (
            <Link key={to} className="adult-card" to={to}>
              <span className="adult-card-icon"><Icon size={24} aria-hidden="true" /></span>
              <h3>{title}</h3>
              <p>{desc}</p>
              <span className="adult-card-foot">
                <span>{meta}</span>
                <ArrowRight size={18} aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="container adult-home-section" aria-labelledby="adult-topics-title">
        <header className="adult-home-head">
          <p className="adult-home-kicker">{copy.homeTopicsKicker}</p>
          <h2 id="adult-topics-title">{copy.addedTopics}</h2>
        </header>
        <ul className="adult-topic-links">
          {adultTopics.map(lesson => (
            <li key={lesson.id}>
              <Link to={`?view=learn&lesson=${lesson.id}`}>
                <span>{(lesson[language] || lesson.en)[0]}</span>
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="container adult-home-section adult-home-help" aria-labelledby="adult-help-title">
        <div className="adult-help-banner">
          <div className="adult-help-copy">
            <span className="adult-help-icon"><LifeBuoy size={26} aria-hidden="true" /></span>
            <div>
              <p className="adult-home-kicker">{copy.homeHelpKicker}</p>
              <h2 id="adult-help-title">{copy.homeHelpTitle}</h2>
              <p className="adult-help-body">{copy.homeHelpBody}</p>
            </div>
          </div>
          <div className="adult-help-side">
            <Link className="adult-cta adult-cta-light" to="?view=help">
              {copy.homeHelpCta}
              <ArrowRight size={20} aria-hidden="true" />
            </Link>
            <ul className="adult-help-numbers">
              <li><a href="tel:112"><strong>112</strong><span>{help.danger}</span></a></li>
              <li><a href="tel:1930"><strong>1930</strong><span>{help.fraud}</span></a></li>
              <li><a href="tel:181"><strong>181</strong><span>{help.women}</span></a></li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}

const correctOption = { 'lottery-fee': 1, 'car-accessories': 1, 'lic-impersonation': 0, 'shopping-refunds': 0 };

export function AdultTopic({ lesson, language, practice, completed, onComplete, onAnswer }) {
  const [choice, setChoice] = useState(null);
  const copy = getAdultCopy(language);
  const [title, situation, action] = lesson[language] || lesson.en;
  const next = adultTopics[adultTopics.indexOf(lesson) + 1];
  const correct = choice === correctOption[lesson.id];
  return (
    <section className="container module-activity" aria-labelledby="adult-topic-title">
      <div className="adult-topic adult-topic-detail">
        <h1 className="adult-title" id="adult-topic-title" tabIndex={-1} data-wsa-heading>{title}</h1>
        <p>{situation}</p>
        <SpeechButton text={adultTopicNarration(lesson, language, practice)} />
        {practice ? (
          <>
            <h2>{copy.question}</h2>
            <div className="adult-choices" role="group" aria-label={copy.question}>
              {practiceOptions[lesson.id][language].map((label, index) => (
                <button key={label} type="button" className="module-guide-secondary" aria-pressed={choice === index}
                  onClick={() => {
                    setChoice(index);
                    onAnswer(lesson.id, index === correctOption[lesson.id]);
                  }}>{label}</button>
              ))}
            </div>
            <div role="status">{choice !== null && <p><strong>{correct ? copy.correct : copy.retry}</strong> {action}</p>}</div>
          </>
        ) : <p>{action}</p>}
        {!practice && (
          <footer className="wsa-lesson-footer">
            <button type="button" className={`wsa-btn ${completed ? 'wsa-btn-done' : 'wsa-btn-primary'}`}
              disabled={completed} onClick={() => onComplete(lesson.id)}>{completed ? copy.done : copy.markDone}</button>
            {next && <Link className="wsa-btn wsa-btn-quiet" to={`?view=learn&lesson=${next.id}`}>
              {copy.nextLesson} <ArrowRight size={18} aria-hidden="true" />
            </Link>}
          </footer>
        )}
        <div className="adult-actions">
          <Link className="home-start" to={`?view=videos&video=${lesson.id}`}>{copy.video}</Link>
          <Link className="module-guide-secondary" to={`?view=${practice ? 'learn' : 'practice'}&lesson=${lesson.id}`}>
            {practice ? copy.learn : copy.practice}
          </Link>
        </div>
      </div>
    </section>
  );
}

export function AdultTopicList({ practice, language }) {
  const copy = getAdultCopy(language);
  return (
    <section className="adult-topic-list">
      <h2 data-wsa-heading tabIndex={-1}>{copy.addedTopics}</h2>
      <div className="module-guide-grid">
        {adultTopics.map(lesson => (
          <GuideTask key={lesson.id} to={`?view=${practice ? 'practice' : 'learn'}&lesson=${lesson.id}`}
            icon={practice ? Shield : BookOpen} title={(lesson[language] || lesson.en)[0]} />
        ))}
      </div>
    </section>
  );
}
