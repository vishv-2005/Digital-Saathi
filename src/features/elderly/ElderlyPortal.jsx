import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, ChevronRight, LifeBuoy } from 'lucide-react';
import { ElderlyTextSize } from '../../components/AccessibilityToolbar';
import EmergencyHelp from '../../components/EmergencyHelp';
import { getEmergencyHelpCopy } from '../../data/emergencyHelp';
import './elderly.css';
import './learningGuide.css';
import { GUIDE_COPY } from './guideCopy';
import { ELDERLY_LESSONS } from './elderlyData';
import { useLanguage } from '../../hooks/useLanguage';
import { useElderlyProgress } from './useElderlyProgress';
import { useElderlyAssessment } from './assessments/useElderlyAssessment';
import { getAssessmentCopy } from './assessments/assessmentUtils';
import { stopSpeaking } from '../../utils/speech';
import ElderlyHero from './ElderlyHero';
import ElderlyProgress from './ElderlyProgress';
import ElderlyLessons from './ElderlyLessons';
import ElderlyPracticeLab from './ElderlyPracticeLab';
import ElderlyQuiz from './ElderlyQuiz';
import ElderlyAssessmentSection from './assessments/ElderlyAssessmentSection';
import ElderlyAssessmentReport from './assessments/ElderlyAssessmentReport';
import ElderlyHelpNow from './assistance/ElderlyHelpNow';
import { AssistanceErrorBoundary } from './assistance/EmergencyHelpFallback';
import {
  getBrowserStorage as getAssistanceStorage,
  loadAssistanceProgress,
  resetAssistanceProgress,
  saveAssistanceCompletion,
} from './assistance/progress/assistanceProgress';

const SmartphoneLearningSection = React.lazy(() => import('./smartphone/SmartphoneLearningSection'));
const ElderlyPaymentLearning = React.lazy(() => import('./payment-learning/ElderlyPaymentLearning'));
const ElderlyCyberSafety = React.lazy(() => import('./cyber-safety/ElderlyCyberSafety'));
const ElderlySafetyCheckup = React.lazy(() => import('./safety-checkup/ElderlySafetyCheckup'));
const ElderlyGovernmentServices = React.lazy(() => import('./assistance/government-services/ElderlyGovernmentServices'));
const ElderlyFamilySafety = React.lazy(() => import('./assistance/family-safety/ElderlyFamilySafety'));
const ElderlyVideoLearning = React.lazy(() => import('./video-learning/ElderlyVideoLearning'));
const ElderlyCommunityWorkshops = React.lazy(() => import('./community-learning/ElderlyCommunityWorkshops'));
const ElderlyVolunteerToolkit = React.lazy(() => import('./community-learning/ElderlyVolunteerToolkit'));

const ACTIVITY_IDS = [
  'lessons',
  'practice',
  'smartphone',
  'payment',
  'cyber-safety',
  'safety-checkup',
  'help-now',
  'government-services',
  'family-safety',
  'video-lessons',
  'community-workshops',
  'volunteer-toolkit',
  'assessment',
  'quiz',
  'report',
  'help',
];

// Keep unfinished answers and simulator steps when the learner visits another activity.
function Activity({ active, children }) {
  const [visited, setVisited] = useState(active);
  useEffect(() => {
    if (active) setVisited(true);
  }, [active]);
  return <div hidden={!active}>{(active || visited) && children}</div>;
}

export default function ElderlyPortal() {
  const { language, t } = useLanguage();
  const copy = GUIDE_COPY[language];
  const location = useLocation();
  const navigate = useNavigate();
  const activityId = new URLSearchParams(location.search).get('activity') ||
    location.hash.replace(/^#elderly-/, '');
  const active = ACTIVITY_IDS.includes(activityId) ? activityId : 'overview';
  const previousActivity = useRef(active);
  const enteredFromStart = useRef(false);
  const pageRef = useRef(null);
  const assessmentCopy = getAssessmentCopy(language);
  const [resetGeneration, setResetGeneration] = useState(0);
  const [runnerActive, setRunnerActive] = useState(false);
  const [assistanceRecord, setAssistanceRecord] = useState(() =>
    loadAssistanceProgress(getAssistanceStorage())
  );
  const speechOwnerRef = useRef(null);

  const {
    progress,
    completeLesson,
    completeSimulator,
    recordQuizScore,
    resetProgress,
  } = useElderlyProgress();

  const trainingExposure = useMemo(
    () => ({
      completedLessons: progress.completedLessons,
      completedSimulators: progress.completedSimulators,
    }),
    [progress.completedLessons, progress.completedSimulators]
  );

  const assessment = useElderlyAssessment(trainingExposure);

  useEffect(() => {
    const from = previousActivity.current;
    if (from === active) return;
    previousActivity.current = active;
    stopSpeaking();
    pageRef.current?.querySelectorAll('video').forEach((v) => v.pause?.());
    speechOwnerRef.current = null;
    const homeSelector = from === 'lessons' && enteredFromStart.current
      ? '.guide-start'
      : `a[href$="?activity=${from}"]`;
    const focusTarget = active === 'overview'
      ? pageRef.current?.querySelector(homeSelector)
      : pageRef.current?.querySelector(active === 'help' || active === 'help-now' ? '#emergency-title' : '.guide-current');
    if (active === 'overview') enteredFromStart.current = false;
    focusTarget?.focus({ preventScroll: true });
    if (active === 'overview' && focusTarget) {
      focusTarget.scrollIntoView({ behavior: 'instant', block: 'nearest' });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [active]);

  const handleNavigateSection = (sectionId) => {
    const id = sectionId.replace('elderly-', '');
    if (id === 'report') setRunnerActive(false);
    navigate({ search: '?activity=' + id });
  };

  const handleStartPostFromReport = () => {
    assessment.startPost();
    setRunnerActive(true);
    handleNavigateSection('elderly-assessment');
  };

  const handleResetAll = () => {
    resetProgress();
    setResetGeneration((prev) => prev + 1);
    if (speechOwnerRef.current && speechOwnerRef.current !== 'assessment') {
      stopSpeaking();
      speechOwnerRef.current = null;
    }
  };

  const handlePageClickCapture = (event) => {
    if (!(event.target instanceof Element)) return;
    const ttsBtn = event.target.closest('.tts-btn');
    if (!ttsBtn) return;
    const simPanel = ttsBtn.closest('[id^="elderly-sim-panel-"]');
    if (simPanel) {
      speechOwnerRef.current = `sim:${simPanel.id.replace('elderly-sim-panel-', '')}`;
      return;
    }
    if (ttsBtn.closest('#elderly-assessment') || ttsBtn.closest('#elderly-report')) {
      speechOwnerRef.current = 'assessment';
      return;
    }
    speechOwnerRef.current = 'portal';
  };

  const handleBeforeLeaveSimTab = (leavingTabId) => {
    if (speechOwnerRef.current === `sim:${leavingTabId}`) {
      stopSpeaking();
      speechOwnerRef.current = null;
    }
  };

  const handleClearSpeechOwner = (ownerKey) => {
    if (speechOwnerRef.current === ownerKey) {
      stopSpeaking();
      speechOwnerRef.current = null;
    }
  };

  const nextLesson = ELDERLY_LESSONS.find(lesson => !progress.completedLessons.includes(lesson.id));
  const startLabel = progress.completedLessons.length === 0 ? copy.start : nextLesson ? copy.resume + " · " + nextLesson[language].title : copy.review;

  return (
    <div className="elderly-page learning-guide" ref={pageRef} onClickCapture={handlePageClickCapture}>
      <div className="guide-bar elderly-no-print">
        <div className="container guide-bar-inner">
          {active === 'overview' ? (
            <div className="guide-breadcrumb">
              <Link to="/">{t('nav.home')}</Link>
              <ChevronRight size={16} aria-hidden="true" />
              <span>{copy.home}</span>
            </div>
          ) : (
            <Link className="guide-back" to="/elderly"><ArrowLeft size={20} aria-hidden="true" />{copy.back}</Link>
          )}
          <div className="guide-bar-tools">
            <ElderlyTextSize />
            {active !== 'help' && active !== 'help-now' && (
              <Link className="guide-help" to="?activity=help-now">
                <LifeBuoy size={20} aria-hidden="true" />{getEmergencyHelpCopy(language).title}
              </Link>
            )}
          </div>
        </div>
      </div>
      {active === 'overview' ? (
        <ElderlyHero copy={copy} startLabel={startLabel}
          startLessonId={(nextLesson || ELDERLY_LESSONS[0]).id}
          onStartLesson={() => { enteredFromStart.current = true; }} />
      ) : active !== 'help' && active !== 'help-now' && (
        <div className="guide-chapter container elderly-no-print">
          <h1 className="guide-current" tabIndex={-1}>{copy[active]}</h1>
        </div>
      )}
      <Activity active={active === 'assessment'}>
        <ElderlyAssessmentSection assessment={assessment} trainingExposure={trainingExposure}
          runnerActive={runnerActive} onSetRunnerActive={setRunnerActive}
          onNavigateSection={handleNavigateSection} onClearSpeechOwner={handleClearSpeechOwner} />
      </Activity>
      <Activity active={active === 'lessons'}>
        <ElderlyLessons key={resetGeneration} completedLessons={progress.completedLessons}
          onMarkComplete={completeLesson} />
      </Activity>
      <Activity active={active === 'practice'}>
        <ElderlyPracticeLab key={resetGeneration}
          requestedTab={active === 'practice' ? new URLSearchParams(location.search).get('tab') : null} completedSimulators={progress.completedSimulators}
          onCompleteSimulator={completeSimulator} onBeforeLeaveTab={handleBeforeLeaveSimTab} />
      </Activity>
      <Activity active={active === 'smartphone'}>
        <React.Suspense fallback={<p className="container" role="status">{copy.loading}</p>}>
          <SmartphoneLearningSection />
        </React.Suspense>
      </Activity>
      <Activity active={active === 'payment'}>
        <React.Suspense fallback={<p className="container" role="status">{copy.loading}</p>}>
          <ElderlyPaymentLearning />
        </React.Suspense>
      </Activity>
      <Activity active={active === 'cyber-safety'}>
        <React.Suspense fallback={<p className="container" role="status">{copy.loading}</p>}>
          <ElderlyCyberSafety />
        </React.Suspense>
      </Activity>
      <Activity active={active === 'safety-checkup'}>
        <React.Suspense fallback={<p className="container" role="status">{copy.loading}</p>}>
          <ElderlySafetyCheckup onNavigateSection={handleNavigateSection} />
        </React.Suspense>
      </Activity>
      <Activity active={active === 'help-now' || active === 'help'}>
        <EmergencyHelp audience="elderly">
          <AssistanceErrorBoundary language={language}>
            <ElderlyHelpNow />
          </AssistanceErrorBoundary>
        </EmergencyHelp>
      </Activity>
      <Activity active={active === 'government-services'}>
        <React.Suspense fallback={<p className="container" role="status">{copy.loading}</p>}>
          <ElderlyGovernmentServices
            completedIds={assistanceRecord.progress.completedGovernmentTaskIds}
            storageAvailable={assistanceRecord.available}
            onCompleteTask={(cat, id) => {
              const res = saveAssistanceCompletion(
                getAssistanceStorage(),
                assistanceRecord.progress,
                cat,
                id
              );
              setAssistanceRecord(res);
            }}
            onResetProgress={() => {
              const res = resetAssistanceProgress(getAssistanceStorage());
              setAssistanceRecord({ progress: res.progress, available: res.available });
            }}
          />
        </React.Suspense>
      </Activity>
      <Activity active={active === 'family-safety'}>
        <React.Suspense fallback={<p className="container" role="status">{copy.loading}</p>}>
          <ElderlyFamilySafety
            completedIds={assistanceRecord.progress.completedFamilyTaskIds}
            onCompleteTask={(cat, id) => {
              const res = saveAssistanceCompletion(
                getAssistanceStorage(),
                assistanceRecord.progress,
                cat,
                id
              );
              setAssistanceRecord(res);
            }}
          />
        </React.Suspense>
      </Activity>
      <Activity active={active === 'video-lessons'}>
        <React.Suspense fallback={<p className="container" role="status">{copy.loading}</p>}>
          <ElderlyVideoLearning onNavigateSection={handleNavigateSection} />
        </React.Suspense>
      </Activity>
      <Activity active={active === 'community-workshops'}>
        <React.Suspense fallback={<p className="container" role="status">{copy.loading}</p>}>
          <ElderlyCommunityWorkshops onNavigateSection={handleNavigateSection} />
        </React.Suspense>
      </Activity>
      <Activity active={active === 'volunteer-toolkit'}>
        <React.Suspense fallback={<p className="container" role="status">{copy.loading}</p>}>
          <ElderlyVolunteerToolkit onNavigateSection={handleNavigateSection} />
        </React.Suspense>
      </Activity>
      <Activity active={active === 'quiz'}>
        <ElderlyQuiz key={resetGeneration} onRecordQuizScore={recordQuizScore} />
      </Activity>
      <Activity active={active === 'report'}>
        <ElderlyProgress progress={progress} onResetProgress={handleResetAll} />
        <ElderlyAssessmentReport state={assessment.state} language={language} copy={assessmentCopy}
          trainingExposure={trainingExposure} storageAvailable={assessment.storageAvailable}
          onSaveFeedback={assessment.saveFeedback}
          onStartPost={handleStartPostFromReport} />
      </Activity>
      {active !== 'overview' && (
        <div className="container guide-end elderly-no-print">
          <Link className="guide-back" to="/elderly"><ArrowLeft size={20} aria-hidden="true" />{copy.back}</Link>
        </div>
      )}
    </div>
  );
}
