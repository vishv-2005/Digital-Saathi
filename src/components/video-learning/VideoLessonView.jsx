import React, { useEffect, useState } from 'react';
import { ArrowLeft, BookOpen, CheckCircle2, Info, PlayCircle } from 'lucide-react';
import AccessibleVideoPlayer from './AccessibleVideoPlayer';
import VideoTranscript from './VideoTranscript';

const LANG_OPTIONS = ['en', 'hi', 'gu'];

export default function VideoLessonView({
  lesson,
  uiLang,
  copy,
  isReviewed,
  savedPosition,
  sources = [],
  initialShowTranscript = false,
  onBack,
  onMarkReviewed,
  onMarkTranscriptRead,
  onSavePosition,
  onNavigateSection,
  onOpenPractice,
  onOpenHelp,
}) {
  const [mediaLang, setMediaLang] = useState(uiLang);
  const [showTranscript, setShowTranscript] = useState(initialShowTranscript);
  const [sessionStatus, setSessionStatus] = useState('opened');

  useEffect(() => {
    setMediaLang(uiLang);
  }, [uiLang, lesson.lessonId]);

  const variant = lesson.languageVariants?.[mediaLang];
  const isPlayable = Boolean(
    variant?.videoSource &&
    (variant?.technicalStatus === 'technical_review_passed' ||
      variant?.publicationStatus === 'approved' ||
      variant?.publicationStatus === 'published')
  );
  const title = lesson.titleByLanguage?.[mediaLang] || lesson.titleByLanguage?.[uiLang] || lesson.titleByLanguage?.en;
  const desc = lesson.descriptionByLanguage?.[uiLang] || lesson.descriptionByLanguage?.en;
  const practiceLabel = lesson.practiceLabel?.[uiLang] || lesson.practiceLabel?.en;

  // Callers can supply their own routes; the defaults preserve the elderly portal behavior.
  const openPractice = onOpenPractice
    ? () => onOpenPractice(lesson)
    : () => onNavigateSection?.(`elderly-${lesson.practiceActivityId}`);
  const openHelp = onOpenHelp || (() => onNavigateSection?.('elderly-help-now'));

  const handleToggleTranscript = () => {
    const next = !showTranscript;
    setShowTranscript(next);
    if (next) {
      onMarkTranscriptRead?.(lesson.lessonId);
    }
  };

  const langLabel = (code) => {
    if (code === 'hi') return copy.langHi;
    if (code === 'gu') return copy.langGu;
    return copy.langEn;
  };

  const statusText = () => {
    if (isReviewed) return copy.reviewedStatus;
    if (sessionStatus === 'playing') return copy.playingStatus;
    if (sessionStatus === 'ended') return copy.endedStatus;
    return copy.openedStatus;
  };

  return (
    <div className="vl-lesson-view">
      <div className="vl-lesson-topbar">
        <button type="button" className="vl-btn vl-btn-secondary" onClick={onBack}>
          <ArrowLeft size={18} aria-hidden="true" /> {copy.backToLibrary}
        </button>
        <span className={`vl-status-pill ${isReviewed ? 'is-done' : ''}`}>
          {isReviewed && <CheckCircle2 size={16} aria-hidden="true" />}
          {statusText()}
        </span>
      </div>

      <h2 className="vl-lesson-title">{title}</h2>
      <p className="vl-lesson-desc">{desc}</p>

      <div className="vl-lang-bar" role="group" aria-label={copy.videoLanguageLabel}>
        <span className="vl-toolbar-label">{copy.videoLanguageLabel}:</span>
        {LANG_OPTIONS.map((code) => {
          const v = lesson.languageVariants?.[code];
          const ready = Boolean(v?.videoSource && v?.technicalStatus === 'technical_review_passed');
          return (
            <button
              key={code}
              type="button"
              className={`vl-lang-btn ${mediaLang === code ? 'is-active' : ''}`}
              aria-pressed={mediaLang === code}
              onClick={() => setMediaLang(code)}
            >
              {langLabel(code)} {ready ? '' : `(${copy.transcriptOnlyBadge})`}
            </button>
          );
        })}
      </div>

      {isPlayable ? (
        <AccessibleVideoPlayer
          lessonTitle={title}
          variant={variant}
          posterUrl={lesson.posterSource}
          copy={copy}
          savedPositionSeconds={savedPosition || 0}
          onStatusChange={setSessionStatus}
          onSavePosition={(pos) => onSavePosition?.(lesson.lessonId, mediaLang, lesson.contentVersion, pos)}
          onToggleTranscript={handleToggleTranscript}
          transcriptOpen={showTranscript}
          onOpenPractice={openPractice}
          practiceLabel={practiceLabel}
          onOpenHelpNow={openHelp}
        />
      ) : (
        <div className="vl-unavailable-box" role="region" aria-label={copy.unavailableNoticeTitle}>
          <div className="vl-unavailable-head">
            <Info size={22} aria-hidden="true" />
            <h3>{copy.unavailableNoticeTitle}</h3>
          </div>
          <p>{copy.unavailableNoticeBody}</p>
          <div className="vl-unavailable-actions">
            <button type="button" className="vl-btn vl-btn-primary" onClick={() => setMediaLang('en')}>
              <PlayCircle size={18} aria-hidden="true" /> {copy.switchToEn}
            </button>
            <button type="button" className="vl-btn vl-btn-secondary" onClick={() => setMediaLang('hi')}>
              <PlayCircle size={18} aria-hidden="true" /> {copy.switchToHi}
            </button>
            <button type="button" className="vl-btn vl-btn-secondary" onClick={handleToggleTranscript}>
              <BookOpen size={18} aria-hidden="true" />{' '}
              {showTranscript ? copy.hideTranscript : copy.readInstead}
            </button>
          </div>
        </div>
      )}

      <div className="vl-lesson-cta-row">
        <button
          type="button"
          className={`vl-btn ${isReviewed ? 'vl-btn-done' : 'vl-btn-primary'}`}
          onClick={() => onMarkReviewed?.(lesson.lessonId)}
        >
          <CheckCircle2 size={18} aria-hidden="true" />{' '}
          {isReviewed ? copy.reviewedStatus : copy.markReviewed}
        </button>
        <button type="button" className="vl-btn vl-btn-practice" onClick={openPractice}>
          {practiceLabel}
        </button>
      </div>

      {(showTranscript || !isPlayable) && (
        <VideoTranscript lesson={lesson} lang={mediaLang} copy={copy} sources={sources} />
      )}
    </div>
  );
}
