import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CirclePlay,
  ClipboardCheck,
  Landmark,
  Lightbulb,
  ShieldCheck,
  Trophy,
} from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { useProgress } from '../../hooks/useProgress';
import { kidsLessons } from '../../data/lessons';
import SpeechButton from '../../components/SpeechButton';
import TopicIllustration from '../../components/TopicIllustration';
import { GuideHero } from '../../components/ModuleGuide';
import { kidsVideoTitles } from '../lesson-videos/lessonVideos';
import { activityBookCopy, kidsGuideTitle, kidsIntroNarration } from './activityBookCopy';

const CARD_THEMES = {
  green: { bg: '#dcfce7', border: '#bbf7d0', accent: '#15803d' },
  yellow: { bg: '#fef9c3', border: '#fde047', accent: '#ca8a04' },
  blue: { bg: '#e0f2fe', border: '#bae6fd', accent: '#0284c7' },
  orange: { bg: '#ffedd5', border: '#fed7aa', accent: '#ea580c' },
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
  ['communication', '?section=kids-play&tab=games&game=real-fake'],
  ['safety', '?section=kids-play&tab=games&game=password'],
  ['gaming', '?section=kids-play&tab=adventure'],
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
              <CirclePlay size={20} aria-hidden="true" /> {kidsVideoTitles[language]}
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
        </aside>
      </div>
      <section className="book-games">
        <div className="container"><h2>{copy.games}</h2>
          <div className="book-covers">{games.map(([art, url], i) => (
            <Link to={url} key={url}><div aria-hidden="true"><TopicIllustration variant={art} compact /></div>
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
