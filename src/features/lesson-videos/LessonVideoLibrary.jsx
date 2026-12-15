import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpen, LifeBuoy, PlayCircle } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { getEmergencyHelpCopy } from '../../data/emergencyHelp';
import AccessibleVideoPlayer from '../../components/video-learning/AccessibleVideoPlayer';
import { getCategoryLabel, getVideoCopy, videoCategories } from './lessonVideos';
import VideoLibraryCard from './VideoLibraryCard';
import '../../components/video-learning/videoLearning.css';

function VideoLesson({ getLessons, id, language, copy, libraryTo, readFirst }) {
  const [mediaLanguage, setMediaLanguage] = useState(language);
  const [reading, setReading] = useState(readFirst);
  const [notesOpen, setNotesOpen] = useState(readFirst);
  const lesson = getLessons(mediaLanguage).find(item => item.id === id);

  return (
    <div className="vl-lesson-view">
      <Link to={libraryTo} className="vl-btn vl-btn-secondary lesson-video-back">
        <ArrowLeft size={18} aria-hidden="true" /> {copy.backToLibrary}
      </Link>
      <h1 className="vl-lesson-title" data-wsa-heading tabIndex={-1} lang={mediaLanguage}>{lesson.title}</h1>
      <p className="vl-lesson-desc" lang={mediaLanguage}>{lesson.summary}</p>
      <div className="vl-lang-bar" role="group" aria-label={copy.videoLanguageLabel}>
        <span className="vl-toolbar-label">{copy.videoLanguageLabel}</span>
        {['en', 'hi', 'gu'].map(code => (
          <button key={code} type="button" lang={code}
            className={`vl-lang-btn ${mediaLanguage === code ? 'is-active' : ''}`}
            aria-pressed={mediaLanguage === code} onClick={() => setMediaLanguage(code)}>
            {getVideoCopy(code).name}
          </button>
        ))}
      </div>
      {reading && <button type="button" className="vl-btn vl-btn-primary"
        onClick={() => setReading(false)}><PlayCircle size={18} aria-hidden="true" /> {copy.showVideo}</button>}
      {!reading && <AccessibleVideoPlayer
        key={mediaLanguage}
        lessonTitle={lesson.title}
        variant={lesson.variant}
        posterUrl={lesson.poster}
        copy={copy}
        transcriptOpen={notesOpen}
        onToggleTranscript={() => setNotesOpen(value => !value)}
      />}
      {notesOpen && (
        <section className="lesson-video-notes" lang={mediaLanguage} aria-labelledby="video-notes-heading">
          <h2 id="video-notes-heading">{getVideoCopy(mediaLanguage).notesHeading}</h2>
          {lesson.notes.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
        </section>
      )}
      <div className="vl-lesson-cta-row">
        {lesson.theoryTo && <Link className="vl-btn vl-btn-secondary lesson-video-theory" to={lesson.theoryTo}>
          <BookOpen size={18} aria-hidden="true" /> {copy.theory}
        </Link>}
        {lesson.practiceTo && <Link className="vl-btn vl-btn-primary" to={lesson.practiceTo}>
          {copy.practiseActivity} <ArrowRight size={18} aria-hidden="true" />
        </Link>}
        {lesson.helpTo && <Link className="vl-btn vl-btn-secondary" to={lesson.helpTo}>
          <LifeBuoy size={18} aria-hidden="true" /> {getEmergencyHelpCopy(language).title}
        </Link>}
      </div>
    </div>
  );
}

export default function LessonVideoLibrary({ getLessons, selectedVideo, libraryTo, heading, audienceFilters }) {
  const { language } = useLanguage();
  const copy = getVideoCopy(language);
  const lessons = getLessons(language);
  const [params] = useSearchParams();
  const readFirst = params.get('read') === '1';
  const counts = new Map();
  for (const lesson of lessons) counts.set(lesson.topic, (counts.get(lesson.topic) || 0) + 1);
  const filterParam = audienceFilters ? 'audience' : 'topic';
  const filters = audienceFilters?.options || Object.keys(videoCategories).filter(id => counts.has(id)).map(id => ({
    id, label: getCategoryLabel(id, language), count: counts.get(id),
  }));
  const active = filters.find(filter => filter.id === params.get(filterParam));
  const filtered = active ? lessons.filter(lesson =>
    audienceFilters ? active.lessonIds.includes(lesson.id) : lesson.topic === active.id
  ) : lessons;
  const returnTo = active ? `${libraryTo}&${filterParam}=${active.id}` : libraryTo;
  const formatCount = count => `${new Intl.NumberFormat(language).format(count)} ${language === 'en' && count === 1 ? 'video' : copy.videoCount}`;

  return (
    <section className="container lesson-video-library">
      {lessons.some(lesson => lesson.id === selectedVideo) ? (
        <VideoLesson key={`${selectedVideo}-${language}-${readFirst}`} getLessons={getLessons} id={selectedVideo}
          language={language} copy={copy} libraryTo={returnTo} readFirst={readFirst} />
      ) : (
        <>
          <header className="vl-header">
            <h1 data-wsa-heading tabIndex={-1}>{heading || copy.heading}</h1>
            <p className="vl-subheading">{copy.subheading}</p>
          </header>
          {audienceFilters ? (
            <nav className="vl-filter-bar adult-video-filters" aria-label={audienceFilters.label}>
              {[{ id: null, label: audienceFilters.allLabel }, ...filters].map(filter => {
                const selected = (active?.id ?? null) === filter.id;
                return (
                  <Link key={filter.id ?? 'all'} data-audience={filter.id} className={`vl-filter-btn${selected ? ' is-active' : ''}`}
                    to={filter.id ? `${libraryTo}&audience=${filter.id}` : libraryTo}
                    aria-current={selected ? 'page' : undefined}>{filter.label}</Link>
                );
              })}
            </nav>
          ) : (
            <nav className="lesson-video-categories" aria-labelledby="video-categories-heading">
              <h2 id="video-categories-heading">{copy.categoriesHeading}</h2>
              <div className="vl-filter-bar">
                <Link to={libraryTo} aria-current={active ? undefined : 'page'}>
                  <strong>{copy.allTopics}</strong><span>{formatCount(lessons.length)}</span>
                </Link>
                {filters.map(({ id, label, count }) => (
                  <Link key={id} to={`${libraryTo}&topic=${id}`} aria-current={active?.id === id ? 'page' : undefined}>
                    <strong>{label}</strong><span>{formatCount(count)}</span>
                  </Link>
                ))}
              </div>
            </nav>
          )}
          <div className="vl-grid">
            {filtered.map(lesson => (
              <VideoLibraryCard key={lesson.id} title={lesson.title} description={lesson.summary}
                duration={lesson.variant.durationSeconds} durationUnit={copy.durationUnit} mediaLabel={copy.availableBadge}>
                <Link to={`${returnTo}&video=${lesson.id}`} className="vl-btn vl-btn-primary">
                  <PlayCircle size={18} aria-hidden="true" /> {copy.watchLesson}
                </Link>
                <Link to={`${returnTo}&video=${lesson.id}&read=1`} className="vl-btn vl-btn-secondary">
                  <BookOpen size={18} aria-hidden="true" /> {copy.readInstead}
                </Link>
                {lesson.practiceTo && <Link to={lesson.practiceTo} className="vl-btn vl-btn-practice">
                  {copy.practiseActivity}
                </Link>}
              </VideoLibraryCard>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
