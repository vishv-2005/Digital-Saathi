import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, BookOpen, ClipboardCheck, Wallet, MessageCircle, Users,
} from 'lucide-react';
import { guideNarration } from './guideCopy';
import PhoneReadingPractice from './PhoneReadingPractice';
import SpeechButton from '../../components/SpeechButton';

export default function ElderlyHero({ copy, startLabel, startLessonId, onStartLesson }) {
  const activities = [
    { id: 'payment', icon: Wallet },
    { id: 'practice', icon: MessageCircle, query: '&tab=scam-triage' },
  ];
  const lessons = [
    'lessons',
    'cyber-safety',
    'government-services',
    'family-safety',
    'video-lessons',
  ];
  const community = [
    'community-workshops',
    'volunteer-toolkit',
  ];
  const checks = [
    'safety-checkup',
    'assessment',
    'quiz',
    'report',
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
              <SpeechButton text={guideNarration(copy)} />
            </div>
          </div>
          <img className="guide-art" src={import.meta.env.BASE_URL + 'images/elderly/phone-guide.webp'}
            width="900" height="600" alt="" fetchPriority="high" />
        </div>
      </section>
      <div className="container guide-directory">
        <PhoneReadingPractice />
        <section className="guide-other-practice" aria-labelledby="guide-activities-title">
          <h2 id="guide-activities-title">{copy.explore}</h2>
          <div className="guide-practice-pair">
            {activities.map(({ id, icon: Icon, query = '' }) => (
              <Link key={id} className={'guide-task guide-' + id} to={'?activity=' + id + query}>
                <Icon size={30} aria-hidden="true" />
                <span><strong>{copy[id + 'Action']}</strong><span>{copy[id + 'Detail']}</span></span>
                <ArrowRight size={22} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </section>
        <div className="guide-shelves">
          {[[copy.more, lessons, BookOpen], [copy.record, checks, ClipboardCheck], [copy.community, community, Users]].map(([heading, links, GroupIcon]) => (
            <details key={links[0]}>
              <summary><GroupIcon size={22} aria-hidden="true" /><span>{heading}</span></summary>
              <ul>{links.map((id) => (
                <li key={id}><Link to={'?activity=' + id}>{copy[id]}</Link></li>
              ))}</ul>
            </details>
          ))}
        </div>
      </div>
    </div>
  );
}
