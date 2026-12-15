import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CirclePlay,
  ClipboardCheck,
  Landmark,
  Lightbulb,
  Gamepad2,
  MailOpen,
  KeyRound,
  MessageCircleMore,
  ShieldCheck,
  Trophy,
} from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { useProgress } from '../../hooks/useProgress';
import { kidsLessons } from '../../data/lessons';
import SpeechButton from '../../components/SpeechButton';
import { GuideHero } from '../../components/ModuleGuide';
import { activityBookCopy, kidsGuideTitle, kidsIntroNarration } from './activityBookCopy';

const CARD_THEMES = {
  green: { bg: '#e4efdf', border: '#c0d7ba', accent: '#275a41' },
  yellow: { bg: '#fff0c8', border: '#efd699', accent: '#845608' },
  blue: { bg: '#e5f0f3', border: '#bdd7de', accent: '#20546a' },
  orange: { bg: '#fae5d6', border: '#eac4af', accent: '#974624' },
};

function ActivityCard({ to, title, description, icon: Icon, theme }) {
  const palette = CARD_THEMES[theme] || CARD_THEMES.blue;
  return (
    <Link to={to} className="book-nav-card" aria-label={description ? `${title} — ${description}` : title}>
      <div
        className="book-nav-card-art"
        aria-hidden="true"
        style={{ background: palette.bg, borderColor: palette.border }}
      >
        <div className="book-nav-card-frame" style={{ borderColor: palette.border }}>
          <Icon size={40} strokeWidth={2} color={palette.accent} />
        </div>
      </div>
      <strong className="book-nav-card-title">
        <span>{title}</span>
        <ArrowRight size={19} aria-hidden="true" />
      </strong>
      {description && <p className="book-nav-card-desc">{description}</p>}
    </Link>
  );
}

const games = [
  [MailOpen, '?section=kids-play&tab=games&game=real-fake'],
  [KeyRound, '?section=kids-play&tab=games&game=password'],
  [Gamepad2, '?section=kids-play&tab=adventure'],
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
      <div className="kids-hero-split container">
        <div className="kids-hero-col">
          <GuideHero title={<>{title} <em>{emphasis}</em></>} intro={t('kids.heroSubtitle')}
            image="images/kids/prize-story.webp" imageSize={[900, 600]} actionsClass="guide-actions">
            <a href="#kids-safety-story" className="guide-start">{t('kids.subnav.play')} <ArrowRight size={21} aria-hidden="true" /></a>
            <Link to="?section=kids-videos" className="guide-secondary">
              <CirclePlay size={20} aria-hidden="true" /> {copy.watchStories}
            </Link>
            <SpeechButton text={kidsIntroNarration(language, t('kids.heroSubtitle'))} />
          </GuideHero>
        </div>
        <aside className="kids-challenge-col">
          <section className="book-story" id="kids-safety-story" aria-labelledby="kids-safety-heading" tabIndex={-1}>
            <div className="book-story-panel">
              <header className="book-story-header">
                <h2 id="kids-safety-heading">{copy.storyTitle}</h2>
                <p>{copy.storyIntro}</p>
              </header>
              <div className="book-picture">
                <MessageCircleMore size={30} aria-hidden="true" />
                <blockquote>{hint || answer ? <>{before}<mark>{markedWords}</mark>{after}</> : message}</blockquote>
              </div>
              <div className="book-question">
                <h3>{question}</h3>
                <div className="book-answers">
                  <button aria-pressed={answer === 'share'} onClick={() => setAnswer('share')}>{harder ? copy.send : copy.share}</button>
                  <button aria-pressed={answer === 'safe'} onClick={() => setAnswer('safe')}>{harder ? copy.wait : copy.keep}</button>
                </div>
                <div className="book-tools">
                  <SpeechButton text={message + ' ' + question} />
                  <button className="book-hint" aria-expanded={hint} onClick={() => setHint(!hint)}><Lightbulb size={19} aria-hidden="true" />{copy.hint}</button>
                </div>
                {hint && <p className="book-clue">{clue}</p>}
                <div role="status">{answer && <p className="book-feedback">{response}</p>}</div>
                {answer === 'safe' && <button className="book-next" onClick={changeStory}>{harder ? copy.again : copy.harder} <ArrowRight size={18} aria-hidden="true" /></button>}
              </div>
            </div>
          </section>
        </aside>
      </div>
      <section className="book-games">
        <div className="container"><h2>{copy.games}</h2>
          <div className="book-covers">{games.map(([Icon, url], i) => (
            <Link to={url} key={url}><div aria-hidden="true"><Icon size={46} strokeWidth={1.7} /></div>
              <strong>{copy.covers[i]} <ArrowRight size={19} aria-hidden="true" /></strong>
            </Link>
          ))}</div>
        </div>
      </section>
      <div className="book-library container">
        <section className="book-library-section">
          <h2>{progress.completedLessons.length ? copy.next : copy.learn}</h2>
          <div className="book-nav-grid">
            <ActivityCard
              to={'?section=kids-learn&lesson=' + next.id}
              title={next[language].title}
              description={copy.cardDescriptions.learn}
              icon={ShieldCheck}
              theme="green"
            />
            <ActivityCard
              to="?section=kids-quiz"
              title={t('kids.subnav.quiz')}
              description={copy.cardDescriptions.quiz}
              icon={ClipboardCheck}
              theme="yellow"
            />
            <ActivityCard
              to="?section=kids-progress"
              title={copy.progress}
              description={copy.cardDescriptions.progress}
              icon={Trophy}
              theme="blue"
            />
          </div>
        </section>
        <section className="book-library-section">
          <h2>{copy.family}</h2>
          <div className="book-nav-grid">
            <ActivityCard
              to="?section=kids-articles"
              title={t('kids.subnav.articles')}
              description={copy.cardDescriptions.articles}
              icon={BookOpen}
              theme="yellow"
            />
            <ActivityCard
              to="?section=kids-services"
              title={t('kids.subnav.services')}
              description={copy.cardDescriptions.services}
              icon={Landmark}
              theme="green"
            />
            <ActivityCard
              to="?section=kids-videos"
              title={copy.videos}
              description={copy.cardDescriptions.videos}
              icon={CirclePlay}
              theme="orange"
            />
          </div>
        </section>
      </div>
    </>
  );
}
