import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BarChart3, BookOpen, Dumbbell, Landmark, LifeBuoy, PlayCircle, ScanSearch } from 'lucide-react';
import SpeechButton from '../../components/SpeechButton';
import { getEmergencyHelpCopy } from '../../data/emergencyHelp';
import { GuideHero, GuideTask } from '../../components/ModuleGuide';
import { getSmsText } from '../cyber-safety/sms-checker/data/smsTranslations';
import { getVideoCopy } from '../lesson-videos/lessonVideos';
import { useWomenUi } from './i18n/useWomenUi';
import { homeNarration } from './womenNarration';

const tasks = [
  ['learn', 'Learn', BookOpen],
  ['practice', 'Practice', Dumbbell],
  ['services', 'Services', Landmark],
  ['help', 'Help', LifeBuoy],
  ['progress', 'Progress', BarChart3],
];

export default function WomenDashboard({ stats }) {
  const { language, wt } = useWomenUi();
  const copy = getVideoCopy(language);
  const next = stats.nextLesson;
  const start = next ? `?view=learn&module=${next.module.id}&lesson=${next.lesson.id}` : '?view=learn';

  return (
    <>
      <GuideHero
        title={<>{wt('dashboard.heroTitleTop')} <em>{wt('dashboard.heroTitleSub')}</em></>}
        intro={wt('dashboard.heroLead')}
        image="images/women/women-cyber-safety.png" imageSize={[1152, 864]}
      >
        <Link to={start} className="home-start">
          {wt(next ? 'dashboard.continueLearning' : 'dashboard.startLearning')} <ArrowRight size={20} aria-hidden="true" />
        </Link>
        <Link to="?view=videos" className="module-guide-secondary">
          <PlayCircle size={20} aria-hidden="true" /> {copy.heading}
        </Link>
        <SpeechButton text={homeNarration(wt)} />
      </GuideHero>

      <section className="container module-guide-directory" aria-labelledby="women-activities">
        <h2 id="women-activities">{wt('dashboard.sectionTitle')}</h2>
        <div className="module-guide-grid">
          {tasks.map(([view, key, icon]) => (
            <GuideTask key={view} to={`?view=${view}`} icon={icon}
              title={view === 'help' ? getEmergencyHelpCopy(language).title : wt(`dashboard.feature${key}Title`)}>
              {wt(`dashboard.feature${key}Desc`)}
            </GuideTask>
          ))}
          <GuideTask to="?view=videos" icon={PlayCircle} title={copy.heading}>{copy.subheading}</GuideTask>
        </div>
      </section>

      <section className="module-guide-band" aria-labelledby="women-safety-check">
        <div className="container module-guide-grid">
          <div>
            <h2 id="women-safety-check">{wt('dashboard.confidenceTitle')}</h2>
            <p>{wt('dashboard.confidenceText')}</p>
          </div>
          <GuideTask to="/cyber-safety/message-checker" icon={ScanSearch}
            title={getSmsText(language, 'sms.open')}>{getSmsText(language, 'sms.subtitle')}</GuideTask>
        </div>
      </section>
    </>
  );
}
