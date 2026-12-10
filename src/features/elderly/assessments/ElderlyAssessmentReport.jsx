import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Printer,
  BookOpen,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  HeartHandshake,
  ArrowRight,
  Info,
} from 'lucide-react';
import ProgressBar from '../../../components/ProgressBar';
import SpeechButton from '../../../components/SpeechButton';
import GameFeedback from '../../../components/GameFeedback';
import { ELDERLY_LESSONS } from '../elderlyData';
import {
  ASSESSMENT_VERSION,
  ASSESSMENT_DOMAINS,
  CONFIDENCE_ITEMS,
  POST_ASSESSMENT_QUESTIONS,
  FEEDBACK_QUESTIONS,
  FEEDBACK_OPTIONS,
} from './assessmentData';
import {
  calculateLearningImprovement,
  calculateMatchedConfidenceChange,
  getRecommendedLessons,
} from './assessmentUtils';

function formatDelta(delta, unit) {
  if (delta === null || delta === undefined) return '—';
  const sign = delta > 0 ? '+' : delta < 0 ? '−' : '';
  return `${sign}${Math.abs(delta)} ${unit}`;
}

export default function ElderlyAssessmentReport({
  state,
  language,
  copy,
  trainingExposure,
  storageAvailable,
  onSaveFeedback,
  onStartPost,
}) {
  const [feedbackDraft, setFeedbackDraft] = useState(
    () => state.feedback?.responses || {}
  );
  const [feedbackSkipped, setFeedbackSkipped] = useState(false);

  const baseline = state.baseline;
  const post = state.postAssessment;

  if (!baseline?.completed) {
    return (
      <section id="elderly-report" className="elderly-section elderly-assessment">
        <div className="container">
          <div className="elderly-assessment-card">
            <div className="elderly-assessment-header">
              <div>
                <h3 className="elderly-assessment-heading">{copy.report.title}</h3>
                <p className="elderly-section-desc">{copy.report.subtitle}</p>
              </div>
            </div>
            <div className="elderly-assessment-info-box">
              <strong style={{ display: 'block', marginBottom: 6 }}>{copy.report.emptyTitle}</strong>
              <p style={{ margin: 0 }}>{copy.report.emptyBody}</p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const improvement = calculateLearningImprovement(baseline, post);
  const confidenceStats = calculateMatchedConfidenceChange(
    state.confidenceBefore,
    state.confidenceAfter
  );
  const recommendations = getRecommendedLessons(post?.answers, baseline.answers);

  const missingConfidence =
    confidenceStats.beforeAnsweredCount < CONFIDENCE_ITEMS.length ||
    (post?.completed && confidenceStats.afterAnsweredCount < CONFIDENCE_ITEMS.length);

  const exposureToCheck = post?.completed ? post.trainingExposure : trainingExposure;
  const isFullTraining =
    exposureToCheck.completedLessons.length >= ELDERLY_LESSONS.length &&
    exposureToCheck.completedSimulators.length >= 3;

  const lessonMap = new Map(ELDERLY_LESSONS.map((l) => [l.id, l]));

  const reportSpeechSummary = [
    copy.report.title,
    `${copy.report.beforeLabel}: ${baseline.percentage}% (${baseline.score} ${copy.report.correctOutOf} ${baseline.totalQuestions}).`,
    improvement
      ? `${copy.report.afterLabel}: ${improvement.postPercentage}%. ${copy.report.changeLabel}: ${formatDelta(
          improvement.percentagePointChange,
          copy.report.percentagePointsUnit
        )}.`
      : copy.report.baselineOnlyNotice,
  ].join(' ');

  const handleFeedbackSubmit = () => {
    if (Object.keys(feedbackDraft).length === 0) return;
    onSaveFeedback(feedbackDraft);
  };

  return (
    <section id="elderly-report" className="elderly-section elderly-assessment">
      <div className="container">
        <div className="elderly-assessment-card elderly-printable-report">
      <div className="elderly-print-only-header">
        <h2>{copy.report.printHeaderTitle}</h2>
        <p>
          {copy.report.printHeaderMeta}: {ASSESSMENT_VERSION} • {copy.report.noPersonalDetailsNote}
        </p>
      </div>

      <div className="elderly-assessment-header">
        <div style={{ flex: '1 1 260px', minWidth: 0 }}>
          <h3 className="elderly-assessment-heading">{copy.report.title}</h3>
          <p className="elderly-section-desc">{copy.report.subtitle}</p>
        </div>

        <div className="elderly-no-print" style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <SpeechButton text={reportSpeechSummary} />
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => window.print()}
          >
            <Printer size={18} aria-hidden="true" />
            <span>{copy.report.printBtn}</span>
          </button>
        </div>
      </div>

      {/* Status Badges */}
      <div className="elderly-report-badges">
        <span className="elderly-report-badge">
          {baseline.priorTrainingDetected ? (
            <AlertTriangle size={15} aria-hidden="true" />
          ) : (
            <CheckCircle2 size={15} aria-hidden="true" />
          )}
          <span>
            {baseline.priorTrainingDetected
              ? copy.report.priorTrainingBadge
              : copy.report.cleanBaselineBadge}
          </span>
        </span>

        {post?.completed && (
          <span className="elderly-report-badge">
            <Info size={15} aria-hidden="true" />
            <span>
              {isFullTraining
                ? copy.report.completeTrainingBadge
                : copy.report.partialTrainingBadge}
            </span>
          </span>
        )}

        {missingConfidence && (
          <span className="elderly-report-badge">
            <Info size={15} aria-hidden="true" />
            <span>{copy.report.missingConfidenceBadge}</span>
          </span>
        )}

        {!storageAvailable && (
          <span className="elderly-report-badge is-warn">
            <AlertTriangle size={15} aria-hidden="true" />
            <span>{copy.storageWarningTitle}</span>
          </span>
        )}
      </div>

      {!post?.completed && (
        <div className="elderly-example-box" style={{ marginBottom: 20 }}>
          <p style={{ margin: '0 0 12px', fontWeight: 700 }}>{copy.report.baselineOnlyNotice}</p>
          <button type="button" className="btn btn-primary elderly-no-print" onClick={onStartPost}>
            <span>{copy.intro.startPostBtn}</span>
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>
      )}

      {/* A. Overall Knowledge */}
      <div className="elderly-report-block">
        <h4>
          <TrendingUp size={20} color="#0f766e" aria-hidden="true" />
          <span>{copy.report.overallTitle}</span>
        </h4>

        <div className="elderly-progress-stats">
          <div className="elderly-stat-box">
            <span className="elderly-stat-value">{baseline.percentage}%</span>
            <span className="elderly-stat-label">
              {copy.report.beforeLabel} ({baseline.score} {copy.report.correctOutOf}{' '}
              {baseline.totalQuestions})
            </span>
          </div>

          <div className="elderly-stat-box">
            <span className="elderly-stat-value">
              {improvement ? `${improvement.postPercentage}%` : '—'}
            </span>
            <span className="elderly-stat-label">
              {post?.completed
                ? `${copy.report.afterLabel} (${post.score} ${copy.report.correctOutOf} ${post.totalQuestions})`
                : `${copy.report.afterLabel}: ${copy.report.pendingAfterLabel}`}
            </span>
          </div>

          <div className="elderly-stat-box">
            <span className="elderly-stat-value">
              {improvement
                ? formatDelta(improvement.percentagePointChange, copy.report.percentagePointsUnit)
                : '—'}
            </span>
            <span className="elderly-stat-label">{copy.report.changeLabel}</span>
          </div>
        </div>
      </div>

      {/* B. Skill Comparison */}
      <div className="elderly-report-block">
        <h4>{copy.report.domainsTitle}</h4>
        <p style={{ margin: '0 0 14px', color: 'var(--ds-text-muted)' }}>{copy.report.domainNote}</p>

        <div className="elderly-domain-grid">
          {ASSESSMENT_DOMAINS.map((domain) => {
            const preDom = baseline.domainScores[domain.id] || { correct: 0, total: 2, percentage: 0 };
            const postDom = post?.domainScores?.[domain.id] || null;
            const delta = postDom ? postDom.percentage - preDom.percentage : null;
            const latestPct = postDom ? postDom.percentage : preDom.percentage;
            const encouragement =
              latestPct >= 100
                ? copy.report.domainEncouragementGood
                : latestPct >= 50
                  ? copy.report.domainEncouragementPractice
                  : copy.report.domainEncouragementReview;

            return (
              <div key={domain.id} className="elderly-domain-card">
                <div className="elderly-domain-top">
                  <strong>{copy.report.domains[domain.id]}</strong>
                  <span style={{ fontWeight: 700, color: 'var(--elderly-teal)' }}>
                    {copy.report.beforeLabel}: {preDom.correct}/{preDom.total} ({preDom.percentage}%)
                    {postDom &&
                      ` • ${copy.report.afterLabel}: ${postDom.correct}/${postDom.total} (${postDom.percentage}%) • ${formatDelta(
                        delta,
                        copy.report.percentagePointsUnit
                      )}`}
                  </span>
                </div>
                <ProgressBar
                  value={postDom ? postDom.correct : preDom.correct}
                  max={postDom ? postDom.total : preDom.total}
                  label={
                    postDom
                      ? `${copy.report.afterLabel}: ${copy.report.domains[domain.id]}`
                      : `${copy.report.beforeLabel}: ${copy.report.domains[domain.id]}`
                  }
                />
                <p style={{ margin: '8px 0 0', fontSize: '0.94rem', color: 'var(--ds-text-muted)' }}>
                  {encouragement}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* C. Digital Confidence */}
      <div className="elderly-report-block">
        <h4>
          <HeartHandshake size={20} color="#15803d" aria-hidden="true" />
          <span>{copy.report.confidenceTitle}</span>
        </h4>
        <p style={{ margin: '0 0 14px', color: 'var(--ds-text-muted)' }}>
          {copy.report.confidenceSubtitle}
        </p>

        {confidenceStats.matchedCount > 0 ? (
          <div className="elderly-progress-stats">
            <div className="elderly-stat-box">
              <span className="elderly-stat-value">{confidenceStats.beforeAverage}</span>
              <span className="elderly-stat-label">{copy.report.confidenceBeforeAvg}</span>
            </div>
            <div className="elderly-stat-box">
              <span className="elderly-stat-value">{confidenceStats.afterAverage}</span>
              <span className="elderly-stat-label">{copy.report.confidenceAfterAvg}</span>
            </div>
            <div className="elderly-stat-box">
              <span className="elderly-stat-value">
                {confidenceStats.change > 0
                  ? `+${confidenceStats.change}`
                  : confidenceStats.change < 0
                    ? `−${Math.abs(confidenceStats.change)}`
                    : '0'}
              </span>
              <span className="elderly-stat-label">
                {copy.report.confidenceChangeLabel} ({copy.report.confidenceMatchedItems}:{' '}
                {confidenceStats.matchedCount}/{CONFIDENCE_ITEMS.length})
              </span>
            </div>
          </div>
        ) : (
          <p style={{ margin: 0, color: 'var(--ds-text-muted)' }}>
            {copy.report.confidenceNoMatched}
          </p>
        )}
      </div>

      {/* D. Training Exposure */}
      <div className="elderly-report-block">
        <h4>{copy.report.exposureTitle}</h4>
        <div className="elderly-exposure-grid">
          <div className="elderly-stat-box">
            <span className="elderly-stat-value">
              {trainingExposure.completedLessons.length} / {ELDERLY_LESSONS.length}
            </span>
            <span className="elderly-stat-label">{copy.report.exposureGuides}</span>
          </div>
          <div className="elderly-stat-box">
            <span className="elderly-stat-value">
              {trainingExposure.completedSimulators.length} / 3
            </span>
            <span className="elderly-stat-label">{copy.report.exposureLabs}</span>
          </div>
        </div>
        <p style={{ margin: '10px 0 0', fontSize: '0.94rem', color: 'var(--ds-text-muted)' }}>
          {copy.report.exposureBaselineSnapshot}: {baseline.trainingExposure.completedLessons.length}/
          {ELDERLY_LESSONS.length}
          {post?.completed &&
            ` • ${copy.report.exposurePostSnapshot}: ${post.trainingExposure.completedLessons.length}/${ELDERLY_LESSONS.length}`}
        </p>
      </div>

      {/* E. Recommended Revision */}
      <div className="elderly-report-block">
        <h4>
          <BookOpen size={20} color="#0f766e" aria-hidden="true" />
          <span>{copy.report.recommendationsTitle}</span>
        </h4>

        {recommendations.length === 0 ? (
          <GameFeedback type="success" title={copy.report.recommendationsAllGood} />
        ) : (
          <div className="elderly-rec-list">
            {recommendations.map((rec) => {
              const lesson = lessonMap.get(rec.lessonId);
              if (!lesson) return null;
              const lessonCopy = lesson[language] || lesson.en;
              return (
                <div key={rec.lessonId} className="elderly-rec-card">
                  <div>
                    <strong style={{ display: 'block', color: 'var(--ds-navy)' }}>
                      {lesson.number}. {lessonCopy.title}
                    </strong>
                    <span style={{ fontSize: '0.92rem', color: 'var(--ds-text-muted)' }}>
                      {copy.report.domains[rec.domain]}
                    </span>
                  </div>
                  <Link
                    className="btn btn-primary elderly-no-print"
                    to={`?activity=lessons&lesson=${rec.lessonId}`}
                  >
                    <span>{copy.report.openGuideBtn}</span>
                    <ArrowRight size={17} aria-hidden="true" />
                  </Link>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* F. Explanations (Post-Submission Only) */}
      {post?.completed && (
        <div className="elderly-report-block elderly-no-print">
          <h4>{copy.report.explanationsTitle}</h4>
          <div className="elderly-explanations-list">
            {POST_ASSESSMENT_QUESTIONS.map((q, idx) => {
              const qCopy = q.translations[language] || q.translations.en;
              const chosenId = post.answers[q.id];
              const chosenText =
                qCopy.choices.find((c) => c.id === chosenId)?.text || '—';
              const safeText =
                qCopy.choices.find((c) => c.id === q.correctChoiceId)?.text || '';
              const isSafe = chosenId === q.correctChoiceId;

              return (
                <div
                  key={q.id}
                  className={`elderly-explanation-item ${isSafe ? 'is-safe' : 'is-review'}`}
                >
                  <p style={{ margin: '0 0 6px', fontWeight: 700 }}>
                    {idx + 1}. {qCopy.question}
                  </p>
                  <p style={{ margin: '0 0 4px' }}>
                    <strong>{copy.report.yourChoiceLabel}:</strong> {chosenText}
                  </p>
                  {!isSafe && (
                    <p style={{ margin: '0 0 4px' }}>
                      <strong>{copy.report.safeChoiceLabel}:</strong> {safeText}
                    </p>
                  )}
                  <p style={{ margin: 0, color: 'var(--ds-text-muted)' }}>{qCopy.explanation}</p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* G. Optional Local Feedback */}
      {post?.completed && !feedbackSkipped && (
        <div className="elderly-report-block elderly-no-print">
          <h4>{copy.feedback.title}</h4>
          <p style={{ margin: '0 0 8px', color: 'var(--ds-text-muted)' }}>
            {copy.feedback.subtitle}
          </p>
          <p style={{ margin: '0 0 14px', fontSize: '0.92rem', color: 'var(--ds-text-muted)' }}>
            {copy.feedback.localOnlyNotice}
          </p>

          {state.feedback ? (
            <GameFeedback
              type="success"
              title={
                storageAvailable
                  ? copy.feedback.savedTitle
                  : copy.feedback.recordedInMemoryTitle
              }
              explanation={
                storageAvailable
                  ? copy.feedback.savedBody
                  : copy.feedback.recordedInMemoryBody
              }
            />
          ) : (
            <div>
              <div className="elderly-feedback-list">
                {FEEDBACK_QUESTIONS.map((fq) => {
                  const fqText = fq.translations[language] || fq.translations.en;
                  const val = feedbackDraft[fq.id] || '';
                  return (
                    <fieldset key={fq.id} className="elderly-confidence-fieldset">
                      <legend className="elderly-confidence-legend">{fqText}</legend>
                      <div className="elderly-feedback-options">
                        {FEEDBACK_OPTIONS.map((opt) => {
                          const optText = opt.translations[language] || opt.translations.en;
                          const checked = val === opt.id;
                          return (
                            <label
                              key={opt.id}
                              className={`elderly-radio-card elderly-scale-option ${
                                checked ? 'is-selected' : ''
                              }`}
                            >
                              <input
                                type="radio"
                                name={`fb-${fq.id}`}
                                value={opt.id}
                                checked={checked}
                                onChange={() =>
                                  setFeedbackDraft((prev) => ({ ...prev, [fq.id]: opt.id }))
                                }
                                className="elderly-native-radio"
                              />
                              <span>{optText}</span>
                            </label>
                          );
                        })}
                      </div>
                    </fieldset>
                  );
                })}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 16 }}>
                <button
                  type="button"
                  className="btn btn-primary"
                  disabled={Object.keys(feedbackDraft).length === 0}
                  onClick={handleFeedbackSubmit}
                >
                  {copy.feedback.submitBtn}
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setFeedbackSkipped(true)}
                >
                  {copy.feedback.skipBtn}
                </button>
              </div>
            </div>
          )}
        </div>
      )}
        </div>
      </div>
    </section>
  );
}
