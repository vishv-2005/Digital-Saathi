import React, { useState, useEffect, useRef, useMemo } from 'react';
import './elderly.css';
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
import ElderlyEmergencyHelp from './ElderlyEmergencyHelp';
import ElderlyAssessmentSection from './assessments/ElderlyAssessmentSection';
import ElderlyAssessmentReport from './assessments/ElderlyAssessmentReport';

const SmartphoneLearningSection = React.lazy(() => import('./smartphone/SmartphoneLearningSection'));
const ElderlyPaymentLearning = React.lazy(() => import('./payment-learning/ElderlyPaymentLearning'));
const ElderlyCyberSafety = React.lazy(() => import('./cyber-safety/ElderlyCyberSafety'));

const SECTION_IDS = [
  'elderly-overview',
  'elderly-assessment',
  'elderly-lessons',
  'elderly-practice',
  'elderly-smartphone',
  'elderly-payment',
  'elderly-cyber-safety',
  'elderly-quiz',
  'elderly-report',
  'elderly-help',
];

export default function ElderlyPortal() {
  const { language } = useLanguage();
  const assessmentCopy = getAssessmentCopy(language);
  const [activeSection, setActiveSection] = useState('elderly-overview');
  const [resetGeneration, setResetGeneration] = useState(0);
  const [requestedLessonSelection, setRequestedLessonSelection] = useState(null);
  const [runnerActive, setRunnerActive] = useState(false);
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
    if (typeof window === 'undefined') return undefined;

    let rafId = null;
    const updateActiveFromScroll = () => {
      rafId = null;
      const offset = 210;
      let current = SECTION_IDS[0];

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= offset) {
          current = id;
        }
      }

      setActiveSection((prev) => (prev === current ? prev : current));
    };

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateActiveFromScroll);
    };

    updateActiveFromScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  const scrollToElementById = (sectionId) => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const scrollRun = () => {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({
          behavior: prefersReduced ? 'auto' : 'smooth',
          block: 'start',
        });
      }
    };
    if (typeof window !== 'undefined' && window.requestAnimationFrame) {
      window.requestAnimationFrame(scrollRun);
    } else {
      scrollRun();
    }
  };

  const handleNavigateSection = (sectionId) => {
    setActiveSection(sectionId);
    if (sectionId === 'elderly-report' && runnerActive) {
      setRunnerActive(false);
    }
    scrollToElementById(sectionId);
  };

  const handleOpenRecommendedLesson = (lessonId) => {
    setActiveSection('elderly-lessons');
    setRequestedLessonSelection({ lessonId, requestId: Date.now() });
    scrollToElementById('elderly-lessons');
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

  return (
    <div className="elderly-page" onClickCapture={handlePageClickCapture}>
      <ElderlyHero
        activeSection={activeSection}
        onNavigateSection={handleNavigateSection}
      />
      <ElderlyAssessmentSection
        assessment={assessment}
        trainingExposure={trainingExposure}
        runnerActive={runnerActive}
        onSetRunnerActive={setRunnerActive}
        onNavigateSection={handleNavigateSection}
        onClearSpeechOwner={handleClearSpeechOwner}
      />
      <ElderlyProgress progress={progress} onResetProgress={handleResetAll} />
      <ElderlyLessons
        key={`elderly-lessons-${resetGeneration}`}
        completedLessons={progress.completedLessons}
        onMarkComplete={completeLesson}
        requestedLessonSelection={requestedLessonSelection}
      />
      <ElderlyPracticeLab
        key={`elderly-practice-${resetGeneration}`}
        completedSimulators={progress.completedSimulators}
        onCompleteSimulator={completeSimulator}
        onBeforeLeaveTab={handleBeforeLeaveSimTab}
      />
      <React.Suspense fallback={null}>
        <SmartphoneLearningSection />
      </React.Suspense>
      <React.Suspense fallback={null}>
        <ElderlyPaymentLearning />
      </React.Suspense>
      <React.Suspense fallback={null}>
        <ElderlyCyberSafety />
      </React.Suspense>
      <ElderlyQuiz
        key={`elderly-quiz-${resetGeneration}`}
        onRecordQuizScore={recordQuizScore}
      />
      <ElderlyAssessmentReport
        state={assessment.state}
        language={language}
        copy={assessmentCopy}
        trainingExposure={trainingExposure}
        storageAvailable={assessment.storageAvailable}
        onOpenLesson={handleOpenRecommendedLesson}
        onSaveFeedback={assessment.saveFeedback}
        onStartPost={handleStartPostFromReport}
      />
      <ElderlyEmergencyHelp />
    </div>
  );
}
