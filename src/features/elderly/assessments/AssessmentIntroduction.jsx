import React, { useState, useRef, useEffect } from 'react';
import {
  ClipboardCheck,
  Play,
  ArrowRight,
  RotateCcw,
  ShieldCheck,
  BookOpen,
  FileBarChart2,
  AlertTriangle,
  CheckCircle2,
  SkipForward,
} from 'lucide-react';
import SpeechButton from '../../../components/SpeechButton';
import GameFeedback from '../../../components/GameFeedback';
import { ELDERLY_LESSONS } from '../elderlyData';
import { ASSESSMENT_STATES } from './assessmentUtils';

export default function AssessmentIntroduction({
  state,
  copy,
  trainingExposure,
  storageAvailable,
  resetStorageWarning,
  justSubmittedPre,
  onStartPre,
  onStartPost,
  onSkip,
  onGoToGuides,
  onGoToPractice,
  onGoToReport,
  onResetAssessment,
}) {
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const resetBtnRef = useRef(null);
  const cancelBtnRef = useRef(null);
  const wasConfirmOpenRef = useRef(false);

  useEffect(() => {
    if (confirmResetOpen) {
      cancelBtnRef.current?.focus();
    } else if (wasConfirmOpenRef.current) {
      resetBtnRef.current?.focus();
    }
    wasConfirmOpenRef.current = confirmResetOpen;
  }, [confirmResetOpen]);

  const lessonsDone = trainingExposure.completedLessons.length;
  const simsDone = trainingExposure.completedSimulators.length;
  const hasPriorTraining = lessonsDone > 0 || simsDone > 0;
  const statusLabel = copy.intro.statusLabels[state.status] || copy.intro.statusLabels.not_started;

  const speechText = [
    copy.intro.heading,
    copy.intro.body,
    copy.intro.notExamNote,
    copy.intro.highlights.join('. '),
    copy.intro.privacyNoticeBody,
  ].join(' ');

  const partialReminder = copy.intro.partialTrainingPromptBody
    .replace('{lessonsDone}', String(lessonsDone))
    .replace('{lessonsTotal}', String(ELDERLY_LESSONS.length))
    .replace('{simsDone}', String(simsDone))
    .replace('{simsTotal}', '3');

  return (
    <div className="elderly-assessment-card">
      <div className="elderly-assessment-header">
        <div style={{ flex: '1 1 260px', minWidth: 0 }}>
          <span className="elderly-assessment-status-pill">
            <ClipboardCheck size={16} aria-hidden="true" />
            <span>{statusLabel}</span>
          </span>
          <h3 className="elderly-assessment-heading">{copy.intro.heading}</h3>
          <p className="elderly-section-desc">{copy.intro.body}</p>
        </div>
        <SpeechButton text={speechText} />
      </div>

      {!storageAvailable && (
        <GameFeedback
          type="danger"
          title={copy.storageWarningTitle}
          explanation={copy.storageWarningBody}
        />
      )}

      {resetStorageWarning && (
        <GameFeedback
          type="danger"
          title={copy.reset.storageDeleteFailed}
        />
      )}

      {justSubmittedPre && (
        <div style={{ marginTop: 18 }}>
          <GameFeedback
            type="success"
            title={
              storageAvailable
                ? copy.review.baselineSubmittedTitle
                : copy.review.baselineRecordedInMemoryTitle
            }
            explanation={
              storageAvailable
                ? copy.review.baselineSubmittedBody
                : copy.review.baselineRecordedInMemoryBody
            }
          />
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 14 }}>
            <button type="button" className="btn btn-primary" onClick={onGoToGuides}>
              <BookOpen size={18} aria-hidden="true" />
              <span>{copy.review.goToGuidesBtn}</span>
            </button>
            <button type="button" className="btn btn-secondary" onClick={onGoToPractice}>
              <ShieldCheck size={18} aria-hidden="true" />
              <span>{copy.review.goToPracticeBtn}</span>
            </button>
          </div>
        </div>
      )}

      <div className="elderly-assessment-info-box" role="note">
        <p style={{ margin: '0 0 10px', fontWeight: 700, color: 'var(--ds-navy)' }}>
          {copy.intro.notExamNote}
        </p>
        <ul className="elderly-bullet-list">
          {copy.intro.highlights.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      </div>

      {!state.baseline?.completed && hasPriorTraining && (
        <div className="elderly-safety-box" role="note">
          <strong style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
            <AlertTriangle size={19} aria-hidden="true" />
            <span>{copy.report.priorTrainingBadge}</span>
          </strong>
          <p style={{ margin: 0 }}>{copy.intro.priorTrainingNotice}</p>
        </div>
      )}

      {state.baseline?.completed && !state.postAssessment?.completed && (
        <div className="elderly-example-box" style={{ marginBottom: 18 }} role="note">
          <strong style={{ display: 'block', marginBottom: 4 }}>
            {copy.intro.partialTrainingPromptTitle}
          </strong>
          <p style={{ margin: 0 }}>{partialReminder}</p>
        </div>
      )}

      <div className="elderly-assessment-privacy" role="note">
        <strong style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
          <ShieldCheck size={18} color="#0f766e" aria-hidden="true" />
          <span>{copy.intro.privacyNoticeTitle}</span>
        </strong>
        <p style={{ margin: 0, color: 'var(--ds-text-muted)' }}>{copy.intro.privacyNoticeBody}</p>
      </div>

      <div className="elderly-assessment-actions">
        {!state.baseline?.completed && (
          <>
            <button type="button" className="btn btn-primary" onClick={onStartPre}>
              <Play size={18} aria-hidden="true" />
              <span>
                {state.draft?.form === 'pre'
                  ? copy.intro.resumeBaselineBtn
                  : copy.intro.startBaselineBtn}
              </span>
            </button>

            {state.status !== ASSESSMENT_STATES.SKIPPED ? (
              <button type="button" className="btn btn-secondary" onClick={onSkip}>
                <SkipForward size={18} aria-hidden="true" />
                <span>{copy.intro.skipBtn}</span>
              </button>
            ) : (
              <button type="button" className="btn btn-secondary" onClick={onGoToGuides}>
                <BookOpen size={18} aria-hidden="true" />
                <span>{copy.intro.continueLearningBtn}</span>
              </button>
            )}
          </>
        )}

        {state.baseline?.completed && !state.postAssessment?.completed && (
          <>
            <button type="button" className="btn btn-primary" onClick={onStartPost}>
              <Play size={18} aria-hidden="true" />
              <span>
                {state.draft?.form === 'post'
                  ? copy.intro.resumePostBtn
                  : copy.intro.startPostBtn}
              </span>
            </button>

            <button type="button" className="btn btn-secondary" onClick={onGoToGuides}>
              <BookOpen size={18} aria-hidden="true" />
              <span>{copy.intro.continueLearningBtn}</span>
            </button>

            <button type="button" className="btn btn-secondary" onClick={onGoToReport}>
              <FileBarChart2 size={18} aria-hidden="true" />
              <span>{copy.intro.viewReportBtn}</span>
            </button>
          </>
        )}

        {state.baseline?.completed && state.postAssessment?.completed && (
          <>
            <button type="button" className="btn btn-primary" onClick={onGoToReport}>
              <FileBarChart2 size={18} aria-hidden="true" />
              <span>{copy.intro.viewReportBtn}</span>
              <ArrowRight size={18} aria-hidden="true" />
            </button>

            <button type="button" className="btn btn-secondary" onClick={onGoToGuides}>
              <BookOpen size={18} aria-hidden="true" />
              <span>{copy.intro.continueLearningBtn}</span>
            </button>
          </>
        )}

        {(state.baseline?.completed ||
          state.draft ||
          state.status === ASSESSMENT_STATES.SKIPPED) && (
          <button
            ref={resetBtnRef}
            type="button"
            className="btn btn-secondary"
            aria-expanded={confirmResetOpen}
            onClick={() => setConfirmResetOpen(true)}
          >
            <RotateCcw size={17} aria-hidden="true" />
            <span>{copy.reset.btn}</span>
          </button>
        )}
      </div>

      {!state.baseline?.completed && (
        <p style={{ margin: '14px 0 0', fontSize: '0.92rem', color: 'var(--ds-text-muted)' }}>
          <CheckCircle2
            size={15}
            style={{ display: 'inline', verticalAlign: 'middle', marginRight: 6 }}
            aria-hidden="true"
          />
          {copy.intro.postBlockedNote}
        </p>
      )}

      {confirmResetOpen && (
        <div
          className="elderly-confirm-box"
          role="alertdialog"
          aria-labelledby="elderly-assessment-reset-title"
          aria-describedby="elderly-assessment-reset-desc"
        >
          <strong id="elderly-assessment-reset-title" style={{ display: 'block', marginBottom: 6 }}>
            {copy.reset.confirmTitle}
          </strong>
          <p id="elderly-assessment-reset-desc" style={{ margin: '0 0 14px' }}>
            {copy.reset.confirmBody}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                onResetAssessment();
                setConfirmResetOpen(false);
              }}
            >
              {copy.reset.confirmBtn}
            </button>
            <button
              ref={cancelBtnRef}
              type="button"
              className="btn btn-secondary"
              onClick={() => setConfirmResetOpen(false)}
            >
              {copy.reset.cancelBtn}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
