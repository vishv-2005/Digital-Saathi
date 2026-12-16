import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BarChart3, BookOpen, Landmark, PlayCircle, Shield, Smartphone } from 'lucide-react';
import { GuideDirectory, GuideHero, GuideTask } from '../../components/ModuleGuide';
import SpeechButton from '../../components/SpeechButton';
import { getPermissionGuideCopy } from './AdultPermissionGuide';
import { adultTopicNarration, adultTopics, getAdultCopy, practiceOptions } from './adultPaths';

export function AdultDashboard({ language }) {
  const copy = getAdultCopy(language);
  const permissionGuide = getPermissionGuideCopy(language);
  return (
    <>
      <GuideHero title={<>{copy.title} <em>{copy.emphasis}</em></>} intro={copy.intro}
        image="images/adults/shop.webp" imageSize={[1080, 720]} actionsClass="guide-actions">
        <Link className="guide-start" to="?view=learn">{copy.lessons}<ArrowRight size={20} aria-hidden="true" /></Link>
        <Link className="guide-secondary" to="?view=videos"><PlayCircle size={20} aria-hidden="true" />{copy.watchAndLearn}</Link>
        <SpeechButton text={copy.intro} />
      </GuideHero>
      <GuideDirectory id="adult-paths" title={copy.all} shelvesOpen
        tasks={[
          { to: '?view=practice', icon: Shield, label: copy.exercises },
          {
            to: '?view=permissions',
            icon: Smartphone,
            label: permissionGuide.title,
            description: permissionGuide.summary,
          },
        ]}
        groups={[
          { title: copy.moreLearning, icon: BookOpen, links: [
            { to: '?view=learn', label: copy.lessons },
            { to: '?view=videos', label: copy.watchAndLearn },
          ] },
          { title: copy.checkLearning, icon: BarChart3, links: [{ to: '?view=progress', label: copy.progress }] },
          { title: copy.servicesAndSupport, icon: Landmark, links: [{ to: '?view=services', label: copy.services }] },
        ]} />
    </>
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
