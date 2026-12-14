import React, { useEffect, useRef, useState } from 'react';
import { AlertTriangle, BookOpen, LifeBuoy, RotateCcw } from 'lucide-react';
import { stopSpeaking } from '../../../utils/speech';

const SPEEDS = [0.75, 1, 1.25];

export default function AccessibleVideoPlayer({
  lessonTitle,
  variant,
  posterUrl,
  copy,
  savedPositionSeconds = 0,
  onStatusChange,
  onSavePosition,
  onToggleTranscript,
  transcriptOpen,
  onOpenPractice,
  practiceLabel,
  onOpenHelpNow,
}) {
  const videoRef = useRef(null);
  const [speed, setSpeed] = useState(1);
  const [loadState, setLoadState] = useState('idle'); // idle | loading | ready | error
  const [retryCount, setRetryCount] = useState(0);
  const appliedResumeRef = useRef(false);

  const baseUrl = import.meta.env?.BASE_URL || '/';
  const videoSrc = variant?.videoSource ? `${baseUrl}${variant.videoSource}` : '';
  const captionSrc = variant?.captionSource ? `${baseUrl}${variant.captionSource}` : '';
  const poster = posterUrl ? `${baseUrl}${posterUrl}` : undefined;

  useEffect(() => {
    appliedResumeRef.current = false;
    setLoadState('idle');
    const el = videoRef.current;
    if (el) {
      el.pause();
      el.playbackRate = speed;
    }
    return () => {
      if (el) {
        el.pause();
      }
    };
  }, [videoSrc, retryCount]);

  const handleLoadedMetadata = () => {
    setLoadState('ready');
    const el = videoRef.current;
    if (!el) return;
    el.playbackRate = speed;
    if (!appliedResumeRef.current && savedPositionSeconds > 0 && Number.isFinite(el.duration)) {
      const clamped = Math.min(Math.max(0, savedPositionSeconds), Math.max(0, el.duration - 1));
      if (clamped > 0.5) {
        el.currentTime = clamped;
      }
      appliedResumeRef.current = true;
    }
  };

  const handlePlay = () => {
    stopSpeaking();
    onStatusChange?.('playing');
  };

  const handlePause = () => {
    const el = videoRef.current;
    if (el && Number.isFinite(el.currentTime)) {
      onSavePosition?.(el.currentTime);
    }
  };

  const handleEnded = () => {
    onStatusChange?.('ended');
    onSavePosition?.(0);
  };

  const handleError = () => {
    setLoadState('error');
    onStatusChange?.('error');
  };

  const handleSpeedChange = (nextSpeed) => {
    setSpeed(nextSpeed);
    if (videoRef.current) {
      videoRef.current.playbackRate = nextSpeed;
    }
  };

  const handleReplay = () => {
    const el = videoRef.current;
    if (!el) return;
    stopSpeaking();
    el.currentTime = 0;
    el.play?.().catch(() => {});
  };

  const handleRetry = () => {
    setLoadState('loading');
    setRetryCount((c) => c + 1);
  };

  if (loadState === 'error') {
    return (
      <div className="vl-error-box" role="alert">
        <div className="vl-error-head">
          <AlertTriangle size={24} aria-hidden="true" />
          <h3>{copy.errorTitle}</h3>
        </div>
        <p>{copy.errorBody}</p>
        <div className="vl-error-actions">
          <button type="button" className="vl-btn vl-btn-primary" onClick={handleRetry}>
            <RotateCcw size={18} aria-hidden="true" /> {copy.retryVideo}
          </button>
          <button type="button" className="vl-btn vl-btn-secondary" onClick={onToggleTranscript}>
            <BookOpen size={18} aria-hidden="true" /> {copy.readInstead}
          </button>
          {onOpenPractice && <button type="button" className="vl-btn vl-btn-secondary" onClick={onOpenPractice}>
            {practiceLabel}
          </button>}
          {onOpenHelpNow && <button type="button" className="vl-btn vl-btn-help" onClick={onOpenHelpNow}>
            <LifeBuoy size={18} aria-hidden="true" /> {copy.helpNowLink}
          </button>}
        </div>
      </div>
    );
  }

  return (
    <div className="vl-player-wrap">
      <div className="vl-video-frame">
        <video
          key={`${videoSrc}-${retryCount}`}
          ref={videoRef}
          className="vl-video-el"
          controls
          preload="none"
          playsInline
          poster={poster}
          aria-label={lessonTitle}
          onLoadStart={() => setLoadState('loading')}
          onLoadedMetadata={handleLoadedMetadata}
          onCanPlay={() => setLoadState('ready')}
          onPlay={handlePlay}
          onPause={handlePause}
          onEnded={handleEnded}
          onError={handleError}
        >
          <source src={videoSrc} type="video/mp4" onError={handleError} />
          {captionSrc && (
            <track
              kind="captions"
              src={captionSrc}
              srcLang={variant.captionLang}
              label={variant.captionLabel}
              default
            />
          )}
        </video>
      </div>

      {loadState === 'loading' && (
        <p className="vl-loading-msg" role="status">{copy.loadingVideo}</p>
      )}

      <div className="vl-player-toolbar">
        <div className="vl-speed-group" role="group" aria-label={copy.speedLabel}>
          <span className="vl-toolbar-label">{copy.speedLabel}:</span>
          {SPEEDS.map((s, index) => (
            <button
              key={s}
              type="button"
              className={`vl-speed-btn ${speed === s ? 'is-active' : ''}`}
              aria-pressed={speed === s}
              onClick={() => handleSpeedChange(s)}
            >
              {copy.speedOptions?.[index] || `${s}x`}
            </button>
          ))}
        </div>
        <div className="vl-toolbar-actions">
          <button type="button" className="vl-btn vl-btn-secondary" onClick={handleReplay}>
            <RotateCcw size={18} aria-hidden="true" /> {copy.replayBtn}
          </button>
          <button
            type="button"
            className="vl-btn vl-btn-secondary"
            aria-expanded={transcriptOpen}
            onClick={onToggleTranscript}
          >
            <BookOpen size={18} aria-hidden="true" />{' '}
            {transcriptOpen ? copy.hideTranscript : copy.readInstead}
          </button>
        </div>
      </div>
    </div>
  );
}
