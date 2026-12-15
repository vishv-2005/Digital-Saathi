import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  Clock,
  Gamepad2,
  Globe,
  HeartHandshake,
  KeyRound,
  LifeBuoy,
  PlayCircle,
  RotateCcw,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { useLanguage } from '../../../hooks/useLanguage';
import { VIDEO_LEARNING_TRANSLATIONS } from '../../../components/video-learning/videoLearningCopy';
import VideoLessonView from '../../../components/video-learning/VideoLessonView';
import '../../../components/video-learning/videoLearning.css';
import './kidsVideoLearning.css';
import { KIDS_VIDEO_LESSONS, KIDS_VIDEO_TOPICS } from './kidsVideoData';
import { KIDS_VIDEO_SOURCES } from './kidsVideoSources';
import {
  getKidsVideoStorage,
  loadKidsVideoProgress,
  resetKidsVideoProgress,
  saveKidsVideoProgress,
} from './kidsVideoProgress';

const VALID_LESSON_IDS = new Set(KIDS_VIDEO_LESSONS.map((l) => l.lessonId));

const ICONS = {
  Globe,
  UserCheck,
  KeyRound,
  AlertTriangle,
  HeartHandshake,
  Gamepad2,
  ShieldCheck,
  LifeBuoy,
};

const KIDS_COPY_OVERRIDES = {
  en: {
    heading: 'Video Learning',
    subheading: 'Pick a lesson, watch or read it, then practise what you learned.',
    helpNowLink: 'Need help? Open Kids Help',
    unavailableNoticeTitle: 'This lesson is a written guide for now',
    unavailableNoticeBody:
      'The video for this lesson is not recorded yet. You can read the full lesson transcript below, and the video will appear here once it is ready.',
    practiseActivity: 'Practise this topic',
  },
  hi: {
    heading: 'वीडियो से सीखें',
    subheading: 'पाठ चुनें, देखें या पढ़ें, और फिर जो सीखा उसका अभ्यास करें।',
    helpNowLink: 'मदद चाहिए? बच्चों की मदद खोलें',
    unavailableNoticeTitle: 'यह पाठ अभी लिखित गाइड है',
    unavailableNoticeBody:
      'इस पाठ का वीडियो अभी रिकॉर्ड नहीं हुआ है। आप नीचे पूरा लिखित विवरण पढ़ सकते हैं, और वीडियो तैयार होने पर यहीं दिखेगा।',
    practiseActivity: 'इस विषय का अभ्यास करें',
  },
  gu: {
    heading: 'વિડિયો દ્વારા શીખો',
    subheading: 'પાઠ પસંદ કરો, જુઓ કે વાંચો, અને પછી શીખેલું પ્રેક્ટિસ કરો.',
    helpNowLink: 'મદદ જોઈએ? બાળકોની મદદ ખોલો',
    unavailableNoticeTitle: 'આ પાઠ હાલ લેખિત માર્ગદર્શિકા છે',
    unavailableNoticeBody:
      'આ પાઠનો વિડિયો હજી રેકોર્ડ થયો નથી. તમે નીચે આખું લેખિત વર્ણન વાંચી શકો છો, અને વિડિયો તૈયાર થશે ત્યારે અહીં દેખાશે.',
    practiseActivity: 'આ વિષયની પ્રેક્ટિસ કરો',
  },
};

export default function KidsVideoLearning({ onNavigateSection }) {
  const { language } = useLanguage();
  const base = VIDEO_LEARNING_TRANSLATIONS[language] || VIDEO_LEARNING_TRANSLATIONS.en;
  const overrides = KIDS_COPY_OVERRIDES[language] || KIDS_COPY_OVERRIDES.en;
  const copy = { ...base, ...overrides };

  const [selectedTopic, setSelectedTopic] = useState('all');
  const [activeLessonId, setActiveLessonId] = useState(null);
  const [openWithTranscript, setOpenWithTranscript] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const [storageState, setStorageState] = useState(() =>
    loadKidsVideoProgress(getKidsVideoStorage(), VALID_LESSON_IDS)
  );
  const progress = storageState.progress;

  const filteredLessons = useMemo(() => {
    if (selectedTopic === 'all') return KIDS_VIDEO_LESSONS;
    return KIDS_VIDEO_LESSONS.filter((l) => l.topicId === selectedTopic);
  }, [selectedTopic]);

  const activeLesson = useMemo(
    () => KIDS_VIDEO_LESSONS.find((l) => l.lessonId === activeLessonId) || null,
    [activeLessonId]
  );

  const persist = (nextProgress) => {
    setStorageState(saveKidsVideoProgress(getKidsVideoStorage(), nextProgress, VALID_LESSON_IDS));
  };

  const handleMarkReviewed = (lessonId) => {
    if (progress.reviewedLessonIds.includes(lessonId)) return;
    persist({ ...progress, reviewedLessonIds: [...progress.reviewedLessonIds, lessonId] });
  };

  const handleMarkTranscriptRead = (lessonId) => {
    if (progress.reviewedTranscriptIds.includes(lessonId)) return;
    persist({ ...progress, reviewedTranscriptIds: [...progress.reviewedTranscriptIds, lessonId] });
  };

  const handleSavePosition = (lessonId, lang, contentVersion, positionSeconds) => {
    if (!Number.isFinite(positionSeconds) || positionSeconds < 0) return;
    persist({
      ...progress,
      playbackPositions: {
        ...progress.playbackPositions,
        [`${lessonId}:${lang}`]: { positionSeconds: Math.round(positionSeconds * 100) / 100, contentVersion },
      },
    });
  };

  const handleReset = () => {
    setStorageState(resetKidsVideoProgress(getKidsVideoStorage()));
    setConfirmReset(false);
  };

  const openLesson = (lessonId, withTranscript = false) => {
    setOpenWithTranscript(withTranscript);
    setActiveLessonId(lessonId);
  };

  const openPractice = (lesson) => onNavigateSection?.('kids-play', { tab: lesson.practiceActivityId });
  const openHelp = () => onNavigateSection?.('kids-help');

  const baseUrl = import.meta.env?.BASE_URL || '/';

  return (
    <section className="container vl-root kv-video-root" aria-labelledby="kv-main-heading">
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
          sources={KIDS_VIDEO_SOURCES}
          isReviewed={progress.reviewedLessonIds.includes(activeLesson.lessonId)}
          savedPosition={
            progress.playbackPositions[`${activeLesson.lessonId}:${language}`]?.positionSeconds || 0
          }
          initialShowTranscript={openWithTranscript}
          onBack={() => setActiveLessonId(null)}
          onMarkReviewed={handleMarkReviewed}
          onMarkTranscriptRead={handleMarkTranscriptRead}
          onSavePosition={handleSavePosition}
          onOpenPractice={openPractice}
          onOpenHelp={openHelp}
        />
      ) : (
        <>
          <header className="vl-header">
            <h2 id="kv-main-heading" tabIndex={-1}>{copy.heading}</h2>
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
            {KIDS_VIDEO_TOPICS.map((topic) => (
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
                        {variant?.durationSeconds && (
                          <span className="vl-duration">
                            <Clock size={16} aria-hidden="true" /> {Math.round(variant.durationSeconds)}{' '}
                            {copy.durationUnit}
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
                        <button type="button" className="vl-btn vl-btn-primary" onClick={() => openLesson(lesson.lessonId, false)}>
                          <PlayCircle size={18} aria-hidden="true" /> {copy.watchLesson}
                        </button>
                        <button type="button" className="vl-btn vl-btn-secondary" onClick={() => openLesson(lesson.lessonId, true)}>
                          <BookOpen size={18} aria-hidden="true" /> {copy.readInstead}
                        </button>
                        <button type="button" className="vl-btn vl-btn-practice" onClick={() => openPractice(lesson)}>
                          {practiceLabel}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          <aside className="vl-progress-card" aria-labelledby="kv-progress-title">
            <div>
              <h3 id="kv-progress-title">{copy.progressSummaryTitle}</h3>
              <p>{copy.progressSummaryBody}</p>
              <p className="vl-progress-count">
                {progress.reviewedLessonIds.length} / {KIDS_VIDEO_LESSONS.length} {copy.reviewedStatus}
              </p>
            </div>
            <div>
              {!confirmReset ? (
                <button type="button" className="vl-btn vl-btn-secondary" onClick={() => setConfirmReset(true)}>
                  <RotateCcw size={18} aria-hidden="true" /> {copy.resetProgressBtn}
                </button>
              ) : (
                <div className="vl-confirm-box" role="alert">
                  <p>{copy.resetConfirmText}</p>
                  <div className="vl-confirm-actions">
                    <button type="button" className="vl-btn vl-btn-primary" onClick={handleReset}>
                      {copy.resetConfirmYes}
                    </button>
                    <button type="button" className="vl-btn vl-btn-secondary" onClick={() => setConfirmReset(false)}>
                      {copy.resetConfirmCancel}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </aside>

          <footer className="vl-footer-notes">
            <p>
              <ShieldCheck size={16} aria-hidden="true" /> {copy.privacyNote}
            </p>
            <p>{copy.humanReviewNote}</p>
          </footer>
        </>
      )}
    </section>
  );
}
