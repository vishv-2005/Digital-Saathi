import React, { useState } from 'react';
import './assessment.css';
import { useLanguage } from '../../../hooks/useLanguage';
import { stopSpeaking } from '../../../utils/speech';
import { getAssessmentCopy } from './assessmentUtils';
import AssessmentIntroduction from './AssessmentIntroduction';
import AssessmentRunner from './AssessmentRunner';

export default function ElderlyAssessmentSection({
  assessment,
  trainingExposure,
  runnerActive,
  onSetRunnerActive,
  onNavigateSection,
  onClearSpeechOwner,
}) {
  const { language } = useLanguage();
  const copy = getAssessmentCopy(language);
  const {
    state,
    storageAvailable,
    resetStorageWarning,
    startPre,
    startPost,
    setAnswer,
    setConfidence,
    setQuestionIndex,
    setStep,
    submitCurrent,
    skip,
    resetAssessment,
  } = assessment;

  const [justSubmittedPre, setJustSubmittedPre] = useState(false);

  const handleStartPre = () => {
    setJustSubmittedPre(false);
    startPre();
    onSetRunnerActive(true);
  };

  const handleStartPost = () => {
    setJustSubmittedPre(false);
    startPost();
    onSetRunnerActive(true);
  };

  const handleSubmit = () => {
    const form = state.draft?.form;
    submitCurrent();
    onSetRunnerActive(false);
    if (form === 'pre') {
      setJustSubmittedPre(true);
    } else if (form === 'post') {
      onNavigateSection('elderly-report');
    }
  };

  const handleResetAssessment = () => {
    if (onClearSpeechOwner) {
      onClearSpeechOwner('assessment');
    } else {
      stopSpeaking();
    }
    onSetRunnerActive(false);
    setJustSubmittedPre(false);
    resetAssessment();
  };

  const showRunner = Boolean(runnerActive && state.draft);

  return (
    <section id="elderly-assessment" className="elderly-section elderly-assessment elderly-no-print">
      <div className="container">
        <div className="elderly-section-header">
          <div>
            <h2 className="elderly-section-title">{copy.sectionTitle}</h2>
            <p className="elderly-section-desc">{copy.sectionSubtitle}</p>
          </div>
        </div>

        {showRunner ? (
          <AssessmentRunner
            draft={state.draft}
            language={language}
            copy={copy}
            storageAvailable={storageAvailable}
            onSelectAnswer={setAnswer}
            onSelectConfidence={setConfidence}
            onSetIndex={setQuestionIndex}
            onSetStep={setStep}
            onSubmit={handleSubmit}
            onExitToPortal={() => onSetRunnerActive(false)}
          />
        ) : (
          <AssessmentIntroduction
            state={state}
            copy={copy}
            trainingExposure={trainingExposure}
            storageAvailable={storageAvailable}
            resetStorageWarning={resetStorageWarning}
            justSubmittedPre={justSubmittedPre}
            onStartPre={handleStartPre}
            onStartPost={handleStartPost}
            onSkip={() => {
              skip();
              onNavigateSection('elderly-lessons');
            }}
            onGoToGuides={() => onNavigateSection('elderly-lessons')}
            onGoToPractice={() => onNavigateSection('elderly-practice')}
            onGoToReport={() => onNavigateSection('elderly-report')}
            onResetAssessment={handleResetAssessment}
          />
        )}
      </div>
    </section>
  );
}
