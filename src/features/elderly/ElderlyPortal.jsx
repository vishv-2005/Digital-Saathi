import React, { useState, useEffect, useRef } from 'react';
import './elderly.css';
import { useElderlyProgress } from './useElderlyProgress';
import { stopSpeaking } from '../../utils/speech';
import ElderlyHero from './ElderlyHero';
import ElderlyProgress from './ElderlyProgress';
import ElderlyLessons from './ElderlyLessons';
import ElderlyPracticeLab from './ElderlyPracticeLab';
import ElderlyQuiz from './ElderlyQuiz';
import ElderlyEmergencyHelp from './ElderlyEmergencyHelp';

const SECTION_IDS = [
  'elderly-overview',
  'elderly-lessons',
  'elderly-practice',
  'elderly-quiz',
  'elderly-help',
];

export default function ElderlyPortal() {
  const [activeSection, setActiveSection] = useState('elderly-overview');
  const [resetGeneration, setResetGeneration] = useState(0);
  const speechOwnerSimRef = useRef(null);
  const {
    progress,
    completeLesson,
    completeSimulator,
    recordQuizScore,
    resetProgress,
  } = useElderlyProgress();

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

  const handleNavigateSection = (sectionId) => {
    setActiveSection(sectionId);
    const target = document.getElementById(sectionId);
    if (target) {
      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  const handleResetAll = () => {
    resetProgress();
    setResetGeneration((prev) => prev + 1);
    speechOwnerSimRef.current = null;
  };

  const handlePageClickCapture = (event) => {
    if (!(event.target instanceof Element)) return;
    const ttsBtn = event.target.closest('.tts-btn');
    if (!ttsBtn) return;
    const simPanel = ttsBtn.closest('[id^="elderly-sim-panel-"]');
    speechOwnerSimRef.current = simPanel
      ? simPanel.id.replace('elderly-sim-panel-', '')
      : null;
  };

  const handleBeforeLeaveSimTab = (leavingTabId) => {
    if (speechOwnerSimRef.current === leavingTabId) {
      stopSpeaking();
      speechOwnerSimRef.current = null;
    }
  };

  return (
    <div className="elderly-page" onClickCapture={handlePageClickCapture}>
      <ElderlyHero
        activeSection={activeSection}
        onNavigateSection={handleNavigateSection}
      />
      <ElderlyProgress progress={progress} onResetProgress={handleResetAll} />
      <ElderlyLessons
        key={`elderly-lessons-${resetGeneration}`}
        completedLessons={progress.completedLessons}
        onMarkComplete={completeLesson}
      />
      <ElderlyPracticeLab
        key={`elderly-practice-${resetGeneration}`}
        completedSimulators={progress.completedSimulators}
        onCompleteSimulator={completeSimulator}
        onBeforeLeaveTab={handleBeforeLeaveSimTab}
      />
      <ElderlyQuiz
        key={`elderly-quiz-${resetGeneration}`}
        onRecordQuizScore={recordQuizScore}
      />
      <ElderlyEmergencyHelp />
    </div>
  );
}
