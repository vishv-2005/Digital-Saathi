import React, { useMemo, useState } from 'react';
import { BookOpen, CheckCircle2, Clock, Landmark, MessageCircle, PlayCircle, RotateCcw, ShieldCheck, Wallet } from 'lucide-react';
import { useLanguage } from '../../../hooks/useLanguage';
import { VIDEO_LESSONS, VIDEO_TOPICS } from './videoLearningData';
import { VIDEO_LEARNING_TRANSLATIONS } from '../../../components/video-learning/videoLearningCopy';
import { VIDEO_LEARNING_SOURCES } from './videoLearningSources';
import {
  getBrowserVideoStorage,
  loadVideoProgress,
  resetVideoProgress,
  saveVideoProgress,
} from './videoLearningProgress';
import VideoLessonView from '../../../components/video-learning/VideoLessonView';
import '../../../components/video-learning/videoLearning.css';

const VALID_LESSON_IDS = new Set(VIDEO_LESSONS.map((l) => l.lessonId));

function getDuration(lessonId, lang) {
  const found = VIDEO_LESSONS.find((l) => l.lessonId === lessonId);
  return found?.languageVariants?.[lang]?.durationSeconds;
}

const ICONS = {
  Wallet,
  MessageCircle,
  Landmark,
};

export default function ElderlyVideoLearning({ onNavigateSection }) {
  const { language } = useLanguage();
  const copy = VIDEO_LEARNING_TRANSLATIONS[language] || VIDEO_LEARNING_TRANSLATIONS.en;

  const [selectedTopic, setSelectedTopic] = useState('all');
  const [activeLessonId, setActiveLessonId] = useState(null);
  const [openWithTranscript, setOpenWithTranscript] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const [storageState, setStorageState] = useState(() =>
    loadVideoProgress(getBrowserVideoStorage(), VALID_LESSON_IDS, getDuration)
  );

  const progress = storageState.progress;

  const filteredLessons = useMemo(() => {
    if (selectedTopic === 'all') return VIDEO_LESSONS;
    return VIDEO_LESSONS.filter((l) => l.topicId === selectedTopic);
  }, [selectedTopic]);

  const activeLesson = useMemo(
    () => VIDEO_LESSONS.find((l) => l.lessonId === activeLessonId) || null,
    [activeLessonId]
  );

  const persist = (nextProgress) => {
    const res = saveVideoProgress(getBrowserVideoStorage(), nextProgress, VALID_LESSON_IDS, getDuration);
    setStorageState(res);
  };

  const handleMarkReviewed = (lessonId) => {
    if (progress.reviewedLessonIds.includes(lessonId)) return;
    persist({
      ...progress,
      reviewedLessonIds: [...progress.reviewedLessonIds, lessonId],
    });
  };

  const handleMarkTranscriptRead = (lessonId) => {
    if (progress.reviewedTranscriptIds.includes(lessonId)) return;
    persist({
      ...progress,
      reviewedTranscriptIds: [...progress.reviewedTranscriptIds, lessonId],
    });
  };

  const handleSavePosition = (lessonId, lang, contentVersion, positionSeconds) => {
    if (!Number.isFinite(positionSeconds) || positionSeconds < 0) return;
    const key = `${lessonId}:${lang}`;
    persist({
      ...progress,
      playbackPositions: {
        ...progress.playbackPositions,
        [key]: { positionSeconds: Math.round(positionSeconds * 100) / 100, contentVersion },
      },
    });
  };

  const handleReset = () => {
    const res = resetVideoProgress(getBrowserVideoStorage());
    setStorageState(res);
    setConfirmReset(false);
  };

  const openLesson = (lessonId, withTranscript = false) => {
    setOpenWithTranscript(withTranscript);
    setActiveLessonId(lessonId);
  };

  const baseUrl = import.meta.env?.BASE_URL || '/';

  return (
    <section className="container vl-root" aria-labelledby="vl-main-heading">
      {!storageState.available && (
        <div className="vl-storage-warning" role="status">
          {copy.storageWarning}
        </div>
      )}

      {activeLesson ? (
        <VideoLessonView
          lesson={activeLesson}
          uiLang={language}
          copy={copy}
          isReviewed={progress.reviewedLessonIds.includes(activeLesson.lessonId)}
          savedPosition={
            progress.playbackPositions[`${activeLesson.lessonId}:${language}`]?.positionSeconds || 0
          }
          initialShowTranscript={openWithTranscript}
          sources={VIDEO_LEARNING_SOURCES}
          onBack={() => setActiveLessonId(null)}
          onMarkReviewed={handleMarkReviewed}
          onMarkTranscriptRead={handleMarkTranscriptRead}
          onSavePosition={handleSavePosition}
          onNavigateSection={onNavigateSection}
        />
      ) : (
        <>
          <header className="vl-header">
            <h2 id="vl-main-heading">{copy.heading}</h2>
            <p className="vl-subheading">{copy.subheading}</p>
          </header>

          <div className="vl-filter-bar" role="group" aria-label={copy.allTopics}>
            <button
              type="button"
              className={`vl-filter-btn ${selectedTopic === 'all' ? 'is-active' : ''}`}
              aria-pressed={selectedTopic === 'all'}
              onClick={() => setSelectedTopic('all')}
            >
              {copy.allTopics}
            </button>
            {VIDEO_TOPICS.map((topic) => (
              <button
                key={topic.id}
                type="button"
                className={`vl-filter-btn ${selectedTopic === topic.id ? 'is-active' : ''}`}
                aria-pressed={selectedTopic === topic.id}
                onClick={() => setSelectedTopic(topic.id)}
              >
                {topic.label[language] || topic.label.en}
              </button>
            ))}
          </div>

          {filteredLessons.length === 0 ? (
            <p className="vl-empty-topic">{copy.noLessonsInTopic}</p>
          ) : (
            <div className="vl-grid">
              {filteredLessons.map((lesson) => {
                const Icon = ICONS[lesson.icon] || PlayCircle;
                const title = lesson.titleByLanguage[language] || lesson.titleByLanguage.en;
                const desc = lesson.descriptionByLanguage[language] || lesson.descriptionByLanguage.en;
                const practiceLabel = lesson.practiceLabel[language] || lesson.practiceLabel.en;
                const variant = lesson.languageVariants[language] || lesson.languageVariants.en;
                const isPlayable = Boolean(variant?.videoSource && variant?.technicalStatus === 'technical_review_passed');
                const duration = variant?.durationSeconds || lesson.languageVariants.en?.durationSeconds;
                const reviewed = progress.reviewedLessonIds.includes(lesson.lessonId);

                return (
                  <article key={lesson.lessonId} className="vl-card">
                    <div className="vl-card-poster-wrap">
                      <img
                        src={`${baseUrl}${lesson.posterSource}`}
                        alt=""
                        className="vl-card-poster"
                        loading="lazy"
                        width="640"
                        height="360"
                      />
                      <span className={`vl-card-badge ${isPlayable ? 'is-video' : 'is-text'}`}>
                        {isPlayable ? copy.availableBadge : copy.transcriptOnlyBadge}
                      </span>
                    </div>
                    <div className="vl-card-body">
                      <div className="vl-card-meta">
                        <Icon size={20} aria-hidden="true" />
                        {duration && (
                          <span className="vl-duration">
                            <Clock size={16} aria-hidden="true" /> {Math.round(duration)} {copy.durationUnit}
                          </span>
                        )}
                        {reviewed && (
                          <span className="vl-reviewed-tag">
                            <CheckCircle2 size={16} aria-hidden="true" /> {copy.reviewedStatus}
                          </span>
                        )}
                      </div>
                      <h3>{title}</h3>
                      <p>{desc}</p>
                      <div className="vl-card-actions">
                        <button
                          type="button"
                          className="vl-btn vl-btn-primary"
                          onClick={() => openLesson(lesson.lessonId, false)}
                        >
                          <PlayCircle size={18} aria-hidden="true" /> {copy.watchLesson}
                        </button>
                        <button
                          type="button"
                          className="vl-btn vl-btn-secondary"
                          onClick={() => openLesson(lesson.lessonId, true)}
                        >
                          <BookOpen size={18} aria-hidden="true" /> {copy.readInstead}
                        </button>
                        <button
                          type="button"
                          className="vl-btn vl-btn-practice"
                          onClick={() => onNavigateSection?.(`elderly-${lesson.practiceActivityId}`)}
                        >
                          {practiceLabel}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          <aside className="vl-progress-card" aria-labelledby="vl-progress-title">
            <div>
              <h3 id="vl-progress-title">{copy.progressSummaryTitle}</h3>
              <p>{copy.progressSummaryBody}</p>
              <p className="vl-progress-count">
                {progress.reviewedLessonIds.length} / {VIDEO_LESSONS.length} {copy.reviewedStatus}
              </p>
            </div>
            <div>
              {!confirmReset ? (
                <button
                  type="button"
                  className="vl-btn vl-btn-secondary"
                  onClick={() => setConfirmReset(true)}
                >
                  <RotateCcw size={18} aria-hidden="true" /> {copy.resetProgressBtn}
                </button>
              ) : (
                <div className="vl-confirm-box" role="alert">
                  <p>{copy.resetConfirmText}</p>
                  <div className="vl-confirm-actions">
                    <button type="button" className="vl-btn vl-btn-primary" onClick={handleReset}>
                      {copy.resetConfirmYes}
                    </button>
                    <button
                      type="button"
                      className="vl-btn vl-btn-secondary"
                      onClick={() => setConfirmReset(false)}
                    >
                      {copy.resetConfirmCancel}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </aside>

          <footer className="vl-footer-notes">
            <p><ShieldCheck size={16} aria-hidden="true" /> {copy.privacyNote}</p>
            <p>{copy.humanReviewNote}</p>
          </footer>
        </>
      )}
    </section>
  );
}
