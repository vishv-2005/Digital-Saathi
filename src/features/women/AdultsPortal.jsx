import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Navigate, useLocation, useSearchParams } from 'react-router-dom';
import { useLanguage } from '../../hooks/useLanguage';
import { getEmergencyHelpCopy } from '../../data/emergencyHelp';
import { stopSpeaking } from '../../utils/speech';
import { GuideBar } from '../../components/ModuleGuide';
import LessonVideoLibrary from '../lesson-videos/LessonVideoLibrary';
import { adultVideoLessons } from '../lesson-videos/lessonVideos';
import { AdultDashboard, AdultTopic, AdultTopicList } from '../adults/AdultLearning';
import AdultPermissionGuide from '../adults/AdultPermissionGuide';
import { adultAudiences, adultTopics, ADULT_TOPICS_MODULE, getAdultCopy } from '../adults/adultPaths';
import { useWomenProgress } from './useWomenProgress';
import WomenLearn from './WomenLearn';
import WomenPractice from './WomenPractice';
import EmergencyHelp from '../../components/EmergencyHelp';
import WomenGovServices from './services/WomenGovServices';
import WomenProgress from './WomenProgress';
import './women.css';

const VIEWS = ['home', 'learn', 'videos', 'practice', 'services', 'help', 'progress', 'permissions'];

export default function AdultsPortal() {
  const { search } = useLocation();
  const [params, setParams] = useSearchParams();
  const { t, language } = useLanguage();
  const requestedView = params.get('view');
  const view = VIEWS.includes(requestedView) ? requestedView : 'home';
  const copy = getAdultCopy(language);
  const newTopic = ['learn', 'practice'].includes(view) && adultTopics.find(item => item.id === params.get('lesson'));
  const { progress, stats, completeLesson, recordScenarioAnswer, resetProgress } = useWomenProgress();
  const [resetGeneration, setResetGeneration] = useState(0);
  const content = useRef(null);
  const previousSearch = useRef(search);

  useEffect(() => {
    if (previousSearch.current === search) return;
    const previous = new URLSearchParams(previousSearch.current);
    const current = new URLSearchParams(search);
    previousSearch.current = search;
    previous.delete('topic');
    current.delete('topic');
    previous.delete('audience');
    current.delete('audience');
    if (previous.toString() === current.toString()) return;
    stopSpeaking();
    window.scrollTo({ top: 0, behavior: 'instant' });
    const heading = content.current?.querySelector('[data-wsa-heading]');
    (heading || content.current)?.focus({ preventScroll: true });
  }, [search]);

  const go = useCallback((nextView, nextParams = {}) => {
    setParams(nextView === 'home' ? {} : { view: nextView, ...nextParams });
  }, [setParams]);

  function handleReset() {
    resetProgress();
    stopSpeaking();
    setResetGeneration(value => value + 1);
  }

  if (requestedView === 'track') {
    const audience = adultAudiences.find(item => item.id === params.get('track'));
    return <Navigate replace to={audience ? `?view=videos&audience=${audience.id}` : '?view=videos'} />;
  }

  return (
    <div className="women-shell module-guide module-guide-women"
      data-audience={view === 'videos' ? params.get('audience') : null}>
      <GuideBar home={t('nav.home')} name={copy.name} backTo={view === 'home' ? undefined : '/adults'}
        helpTo={view === 'help' ? undefined : '?view=help'} help={getEmergencyHelpCopy(language).title} />
      <div ref={content} id="adults-main" className="module-guide-content" tabIndex={-1}>
        {view === 'home' && <AdultDashboard language={language} stats={stats} />}
        {view === 'permissions' && <AdultPermissionGuide language={language} />}
        {newTopic && <AdultTopic key={`${view}-${newTopic.id}`} lesson={newTopic} language={language} practice={view === 'practice'}
          completed={progress.completedLessons.includes(newTopic.id)} onComplete={completeLesson} onAnswer={recordScenarioAnswer} />}
        {view === 'videos' && <LessonVideoLibrary
          getLessons={adultVideoLessons} selectedVideo={params.get('video')} libraryTo="?view=videos"
          audienceFilters={{
            label: copy.filterAudience, allLabel: copy.allVideos,
            options: adultAudiences.map(({ id, topics }) => ({ id, label: copy[id][0], lessonIds: topics })),
          }} />}
        {view === 'help' && <EmergencyHelp audience="adults" selected={params.get('guide')} />}
        {!newTopic && ['learn', 'practice', 'services', 'progress'].includes(view) && (
          <div className="container module-activity">
            {view === 'learn' && params.get('module') !== ADULT_TOPICS_MODULE && <WomenLearn
              key={`learn-${resetGeneration}`} moduleId={params.get('module')} lessonId={params.get('lesson')}
              progress={progress} stats={stats} onNavigate={go} onCompleteLesson={completeLesson} />}
            {view === 'practice' && <WomenPractice
              key={`practice-${resetGeneration}`} scenarioId={params.get('scenario')}
              progress={progress} stats={stats} onNavigate={go} onRecord={recordScenarioAnswer} />}
            {view === 'services' && <WomenGovServices />}
            {view === 'progress' && <WomenProgress
              stats={stats} progress={progress} onReset={handleReset} onNavigate={go} />}
            {((view === 'learn' && (!params.has('module') || params.get('module') === ADULT_TOPICS_MODULE)) || (view === 'practice' && !params.has('scenario'))) &&
              <AdultTopicList language={language} practice={view === 'practice'} />}
          </div>
        )}
      </div>
    </div>
  );
}
