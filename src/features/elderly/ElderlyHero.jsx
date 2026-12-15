import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, BookOpen, ClipboardCheck, Wallet, MessageCircle, PlayCircle, Users,
} from 'lucide-react';
import { guideNarration } from './guideCopy';
import PhoneReadingPractice from './PhoneReadingPractice';
import SpeechButton from '../../components/SpeechButton';
import { GuideDirectory } from '../../components/ModuleGuide';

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
              <Link to="?activity=video-lessons" className="guide-secondary">
                <PlayCircle size={20} aria-hidden="true" /> {copy['video-lessons']}
              </Link>
              <SpeechButton text={guideNarration(copy)} />
            </div>
          </div>
          <img className="guide-art" src={import.meta.env.BASE_URL + 'images/elderly/phone-guide.webp'}
            width="900" height="600" alt="" fetchPriority="high" />
        </div>
      </section>
      <GuideDirectory title={copy.explore}
        tasks={activities.map(({ id, icon, query = '' }) => ({
          to: '?activity=' + id + query, icon, label: copy[id + 'Action'], description: copy[id + 'Detail'],
        }))}
        groups={[
          [copy.more, lessons, BookOpen], [copy.record, checks, ClipboardCheck], [copy.community, community, Users],
        ].map(([title, ids, icon]) => ({
          title, icon, links: ids.map(id => ({ to: '?activity=' + id, label: copy[id] })),
        }))}>
        <PhoneReadingPractice />
      </GuideDirectory>
    </div>
  );
}
