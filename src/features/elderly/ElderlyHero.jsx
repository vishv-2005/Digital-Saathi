import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, BookOpen, ChartColumnIncreasing, ClipboardCheck,
  ListChecks, ShieldCheck, Smartphone,
} from 'lucide-react';
import SpeechButton from '../../components/SpeechButton';

export default function ElderlyHero({ copy, startLabel, startLessonId, onStartLesson }) {
  const activities = [
    { id: 'lessons', icon: BookOpen },
    { id: 'smartphone', icon: Smartphone },
    { id: 'practice', icon: ShieldCheck },
  ];
  const checks = [
    { id: 'assessment', icon: ClipboardCheck },
    { id: 'quiz', icon: ListChecks },
    { id: 'report', icon: ChartColumnIncreasing },
  ];

  return (
    <div id="elderly-overview" className="guide-home">
      <section className="guide-intro">
        <div className="container guide-spread">
          <div className="guide-lead">
            <h1>{copy.title} <em>{copy.emphasis}</em></h1>
            <p>{copy.intro}</p>
            <div className="guide-actions">
              <Link to={`?activity=lessons&lesson=${startLessonId}`} className="guide-start" onClick={onStartLesson}>
                {startLabel} <ArrowRight size={21} aria-hidden="true" />
              </Link>
              <SpeechButton text={[copy.title, copy.emphasis + '.', copy.intro, copy.explore,
                ...activities.map(({ id }) => copy[id])].join(' ')} />
            </div>
          </div>
          <img className="guide-art" src={import.meta.env.BASE_URL + 'images/elderly/phone-guide.webp'}
            width="900" height="600" alt="" fetchPriority="high" />
        </div>
      </section>
      <div className="container guide-directory">
        <section aria-labelledby="guide-activities-title">
          <h2 id="guide-activities-title">{copy.explore}</h2>
          <div className="guide-activities">
            {activities.map(({ id, icon: Icon }) => (
              <Link className={'guide-activity guide-' + id} key={id} to={'?activity=' + id}>
                <Icon size={32} strokeWidth={1.6} aria-hidden="true" />
                <h3>{copy[id]}</h3>
                <p>{copy[id + 'Detail']}</p>
                <ArrowRight className="guide-card-arrow" size={22} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </section>
        <section className="guide-record" aria-labelledby="guide-record-title">
          <h2 id="guide-record-title">{copy.record}</h2>
          <div>
            {checks.map(({ id, icon: Icon }) => (
              <Link key={id} to={'?activity=' + id}>
                <Icon size={20} aria-hidden="true" /> {copy[id]}
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
