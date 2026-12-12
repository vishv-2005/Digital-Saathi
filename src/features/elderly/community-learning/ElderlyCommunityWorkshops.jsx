import React, { useMemo, useState } from 'react';
import { Calendar, ExternalLink, MapPin, PlayCircle, ShieldCheck, Users } from 'lucide-react';
import { useLanguage } from '../../../hooks/useLanguage';
import { VERIFIED_WORKSHOPS, WORKSHOP_TOPICS } from './communityWorkshopData';
import { COMMUNITY_TRANSLATIONS } from './communityTranslations';
import { filterUpcomingWorkshops, isValidHttpsUrl } from './communityWorkshopUtils';
import './communityLearning.css';

export default function ElderlyCommunityWorkshops({
  workshops = VERIFIED_WORKSHOPS,
  nowIso,
  onNavigateSection,
}) {
  const { language } = useLanguage();
  const copy = COMMUNITY_TRANSLATIONS[language] || COMMUNITY_TRANSLATIONS.en;

  const [city, setCity] = useState('all');
  const [langFilter, setLangFilter] = useState('all');
  const [topicId, setTopicId] = useState('all');

  const upcoming = useMemo(
    () => filterUpcomingWorkshops(workshops, { city, language: langFilter, topicId }, nowIso),
    [workshops, city, langFilter, topicId, nowIso]
  );

  const cities = useMemo(() => {
    const set = new Set();
    for (const w of workshops) {
      if (w?.city) set.add(w.city);
    }
    return Array.from(set);
  }, [workshops]);

  return (
    <section className="container cl-root" aria-labelledby="cw-heading">
      <header className="cl-header">
        <h2 id="cw-heading">{copy.workshopsHeading}</h2>
        <p className="cl-subheading">{copy.workshopsSubheading}</p>
      </header>

      <div className="cl-filters" role="region" aria-label={copy.workshopsHeading}>
        <label className="cl-filter-field">
          <span>{copy.filterCity}</span>
          <select value={city} onChange={(e) => setCity(e.target.value)}>
            <option value="all">{copy.allOption}</option>
            {cities.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </label>

        <label className="cl-filter-field">
          <span>{copy.filterLanguage}</span>
          <select value={langFilter} onChange={(e) => setLangFilter(e.target.value)}>
            <option value="all">{copy.allOption}</option>
            <option value="en">English</option>
            <option value="hi">हिंदी (Hindi)</option>
            <option value="gu">ગુજરાતી (Gujarati)</option>
          </select>
        </label>

        <label className="cl-filter-field">
          <span>{copy.filterTopic}</span>
          <select value={topicId} onChange={(e) => setTopicId(e.target.value)}>
            <option value="all">{copy.allOption}</option>
            {WORKSHOP_TOPICS.map((t) => (
              <option key={t.id} value={t.id}>
                {t.label[language] || t.label.en}
              </option>
            ))}
          </select>
        </label>
      </div>

      {upcoming.length === 0 ? (
        <div className="cl-empty-card" role="status">
          <h3>{copy.emptyTitle}</h3>
          <p>{copy.emptyBody}</p>
          <div className="cl-empty-actions">
            <button
              type="button"
              className="vl-btn vl-btn-primary"
              onClick={() => onNavigateSection?.('elderly-family-safety')}
            >
              <Users size={18} aria-hidden="true" /> {copy.openLearnTogether}
            </button>
            <button
              type="button"
              className="vl-btn vl-btn-secondary"
              onClick={() => onNavigateSection?.('elderly-volunteer-toolkit')}
            >
              {copy.openVolunteerToolkit}
            </button>
            <button
              type="button"
              className="vl-btn vl-btn-practice"
              onClick={() => onNavigateSection?.('elderly-video-lessons')}
            >
              <PlayCircle size={18} aria-hidden="true" /> {copy.openVideoLessons}
            </button>
          </div>
        </div>
      ) : (
        <div className="cl-grid">
          {upcoming.map((w) => {
            const title = w.title?.[language] || w.title?.en || w.id;
            const feeText = w.feeStatus && w.feeStatus !== 'unknown' ? w.feeStatus : copy.feeUnknown;
            const accessText = w.accessibilityInformation || copy.accessUnknown;
            const regUrl = isValidHttpsUrl(w.officialRegistrationUrl)
              ? w.officialRegistrationUrl
              : w.organizerOfficialUrl;

            return (
              <article key={w.id} className="cl-card">
                <span className="cl-status-badge">{copy.statusConfirmed}</span>
                <h3>{title}</h3>
                <p className="cl-meta-row">
                  <Calendar size={16} aria-hidden="true" /> {w.startDateTime} ({w.timezone || 'Asia/Kolkata'})
                </p>
                <p className="cl-meta-row">
                  <MapPin size={16} aria-hidden="true" /> {w.venueName}, {w.publicVenueAddress}, {w.city}
                </p>
                <p className="cl-meta-detail">{w.organizerName}</p>
                <p className="cl-meta-detail">{feeText}</p>
                <p className="cl-meta-detail">{accessText}</p>
                <p className="cl-ext-note">{copy.externalRegNote}</p>
                <a
                  href={regUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="vl-btn vl-btn-primary"
                >
                  {copy.openOfficialSite} <ExternalLink size={16} aria-hidden="true" />
                </a>
              </article>
            );
          })}
        </div>
      )}

      <footer className="cl-footer-note">
        <ShieldCheck size={16} aria-hidden="true" /> {copy.privacyNotice}
      </footer>
    </section>
  );
}
