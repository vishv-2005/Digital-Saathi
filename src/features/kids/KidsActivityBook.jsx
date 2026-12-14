import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Lightbulb } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { useProgress } from '../../hooks/useProgress';
import { kidsLessons } from '../../data/lessons';
import SpeechButton from '../../components/SpeechButton';
import TopicIllustration from '../../components/TopicIllustration';
import { activityBookCopy } from './activityBookCopy';

const games = [
  ['communication', '?section=kids-play&tab=games&game=real-fake'],
  ['safety', '?section=kids-play&tab=games&game=password'],
  ['gaming', '?section=kids-play&tab=adventure'],
];

export default function KidsActivityBook() {
  const { language, t } = useLanguage();
  const copy = activityBookCopy[language];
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
      <section className="book-story container">
        <div className="book-picture">
          <img src="/images/kids/prize-story.webp" width="900" height="600" alt="" fetchPriority="high" />
          <blockquote>{hint || answer ? <>{before}<mark>{markedWords}</mark>{after}</> : message}</blockquote>
        </div>
        <div className="book-question">
          <h1>{question}</h1>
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
      </section>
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
        <section><h2>{progress.completedLessons.length ? copy.next : copy.learn}</h2>
          <Link to={'?section=kids-learn&lesson=' + next.id}><BookOpen size={22} aria-hidden="true" />{next[language].title}</Link>
          <Link to="?section=kids-quiz">{t('kids.subnav.quiz')}</Link>
          <Link to="?section=kids-progress">{copy.progress}</Link>
        </section>
        <section><h2>{copy.family}</h2>
          <Link to="?section=kids-articles">{t('kids.subnav.articles')}</Link>
          <Link to="?section=kids-services">{t('kids.subnav.services')}</Link>
          <Link to="?section=kids-ai">{t('kids.subnav.assistant')}</Link>
        </section>
      </div>
    </>
  );
}
