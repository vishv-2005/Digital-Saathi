import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Compass, KeyRound, Lightbulb, MessageCircle, PlayCircle, Trophy, Users } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { useProgress } from '../../hooks/useProgress';
import { kidsLessons } from '../../data/lessons';
import SpeechButton from '../../components/SpeechButton';
import { GuideDirectory, GuideHero } from '../../components/ModuleGuide';
import { kidsVideoTitles } from '../lesson-videos/lessonVideos';
import { activityBookCopy, kidsGuideTitle, kidsIntroNarration } from './activityBookCopy';

const games = [
  [MessageCircle, '?section=kids-play&tab=games&game=real-fake'],
  [KeyRound, '?section=kids-play&tab=games&game=password'],
  [Compass, '?section=kids-play&tab=adventure'],
];

export default function KidsActivityBook() {
  const { language, t } = useLanguage();
  const copy = activityBookCopy[language];
  const [title, emphasis] = kidsGuideTitle[language];
  const { progress } = useProgress();
  const [harder, setHarder] = useState(false);
  const [answer, setAnswer] = useState(null);
  const [hint, setHint] = useState(false);
  const question = harder ? copy.second : copy.question;
  const message = harder ? copy.secondMessage : copy.message;
  const markedWords = copy.clues[harder ? 1 : 0];
  const [before, after] = message.split(markedWords);
  const clue = harder ? copy.secondHint : copy.clue;
  const next = kidsLessons.find(lesson => !progress.completedLessons.includes(lesson.id)) || kidsLessons[0];
  const response = answer === 'safe' ? (harder ? copy.finish : copy.correct) : (harder ? copy.secondRetry : copy.retry);

  function changeStory() {
    setHarder(!harder);
    setAnswer(null);
    setHint(false);
  }

  return (
    <>
      <GuideHero title={<>{title} <em>{emphasis}</em></>} intro={t('kids.heroSubtitle')}
        image="images/kids/prize-story.webp" imageSize={[900, 600]} actionsClass="guide-actions">
        <a href="#kids-safety-story" className="guide-start">{t('kids.subnav.play')} <ArrowRight size={21} aria-hidden="true" /></a>
        <Link to="?section=kids-videos" className="guide-secondary">
          <PlayCircle size={20} aria-hidden="true" /> {kidsVideoTitles[language]}
        </Link>
        <SpeechButton text={kidsIntroNarration(language, t('kids.heroSubtitle'))} />
      </GuideHero>
      <section className="book-story container" id="kids-safety-story" aria-labelledby="kids-safety-heading" tabIndex={-1}>
        <div className="book-story-panel">
          <header className="book-story-header">
            <h2 id="kids-safety-heading">{copy.storyTitle}</h2>
            <p>{copy.storyIntro}</p>
          </header>
          <div className="book-picture">
            <img src="/images/kids/cyber-buddy.svg" width="112" height="112" alt="" />
            <blockquote>{hint || answer ? <>{before}<mark>{markedWords}</mark>{after}</> : message}</blockquote>
          </div>
          <div className="book-question">
            <h3>{question}</h3>
            <SpeechButton text={message + ' ' + question} />
            <div className="book-answers">
              <button aria-pressed={answer === 'share'} onClick={() => setAnswer('share')}>{harder ? copy.send : copy.share}</button>
              <button aria-pressed={answer === 'safe'} onClick={() => setAnswer('safe')}>{harder ? copy.wait : copy.keep}</button>
            </div>
            <button className="book-hint" aria-expanded={hint} onClick={() => setHint(!hint)}><Lightbulb size={19} aria-hidden="true" />{copy.hint}</button>
            {hint && <div className="book-buddy"><img src="/images/kids/cyber-buddy.svg" width="52" height="52" alt="" /><p>{clue}</p></div>}
            <div role="status">{answer && <p className="book-feedback">{response}</p>}</div>
            {answer === 'safe' && <button className="book-next" onClick={changeStory}>{harder ? copy.again : copy.harder} <ArrowRight size={18} aria-hidden="true" /></button>}
          </div>
        </div>
      </section>
      <GuideDirectory title={copy.games}
        tasks={games.map(([icon, to], i) => ({ icon, to, label: copy.covers[i] }))}
        groups={[
          { title: progress.completedLessons.length ? copy.next : copy.learn, icon: BookOpen, links: [
            { to: '?section=kids-learn&lesson=' + next.id, label: next[language].title },
            { to: '?section=kids-videos', label: kidsVideoTitles[language] },
          ] },
          { title: copy.checkLearning, icon: Trophy, links: [
            { to: '?section=kids-quiz', label: t('kids.subnav.quiz') },
            { to: '?section=kids-progress', label: copy.progress },
          ] },
          { title: copy.family, icon: Users, links: [
            { to: '?section=kids-articles', label: t('kids.subnav.articles') },
            { to: '?section=kids-services', label: t('kids.subnav.services') },
            { to: '?section=kids-ai', label: t('kids.subnav.assistant') },
          ] },
        ]} />
    </>
  );
}
