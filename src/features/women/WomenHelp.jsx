import React, { useState } from 'react';
import {
  findWomenHelpGuide,
  findWomenHelpline,
  findWomenOfficialLink,
  getWomenHelpGuides,
  getWomenHelpSuggestions,
  getWomenHelplines,
  getWomenOfficialLinks,
} from './help/womenHelpData';
import { useWomenUi } from './i18n/useWomenUi';
import WomenIcon from './WomenIcon';
import WomenReadAloud from './WomenReadAloud';
import { guideNarration, helpHomeNarration } from './womenNarration';

function HelplineStrip({ ids, language }) {
  const helplines = ids
    ? ids.map((id) => findWomenHelpline(id, language)).filter(Boolean)
    : getWomenHelplines(language).slice(0, 3);

  return (
    <div className="wsa-helpline-strip">
      {helplines.map((helpline) => (
        <a
          key={helpline.id}
          href={`tel:${helpline.number}`}
          className={`wsa-helpline-card wsa-tone-${helpline.tone}`}
        >
          <span className="wsa-helpline-icon">
            <WomenIcon name="Phone" size={19} />
          </span>
          <span>
            <strong>{helpline.number}</strong>
            <small>{helpline.label}</small>
          </span>
        </a>
      ))}
    </div>
  );
}

function OfficialLinks({ ids, language }) {
  const links = ids
    ? ids.map((id) => findWomenOfficialLink(id, language)).filter(Boolean)
    : getWomenOfficialLinks(language);
  return (
    <div className="wsa-official-links">
      {links.map((link) => (
        <a
          key={link.id}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className="wsa-official-link"
        >
          <span className="wsa-official-icon">
            <WomenIcon name="Globe2" size={18} />
          </span>
          <span>
            <strong>{link.label}</strong>
            <small>{link.description}</small>
          </span>
          <WomenIcon name="ExternalLink" size={16} />
        </a>
      ))}
    </div>
  );
}

function GuideCard({ guide, onOpen, wt }) {
  return (
    <article className={`wsa-guide-card wsa-tone-${guide.tone}`}>
      <span className="wsa-icon-box">
        <WomenIcon name={guide.icon} size={23} />
      </span>
      <h3>{guide.shortTitle}</h3>
      <p>{guide.summary}</p>
      <button type="button" className="wsa-card-action" onClick={() => onOpen(guide.id)}>
        {wt('help.openGuide')} <WomenIcon name="ArrowRight" size={16} />
      </button>
    </article>
  );
}

function HelpHome({ onNavigate, language, wt }) {
  const [query, setQuery] = useState('');
  const [searchedQuery, setSearchedQuery] = useState('');
  const [searched, setSearched] = useState(false);

  const guides = getWomenHelpGuides(language);
  const results = searched ? getWomenHelpSuggestions(searchedQuery, 3, language) : [];

  const submit = (event) => {
    event.preventDefault();
    setSearchedQuery(query);
    setSearched(true);
  };

  const openGuide = (id) => onNavigate('help', { guide: id });

  return (
    <div className="wsa-view wsa-help">
      <header className="wsa-help-hero">
        <div>
          <p className="wsa-kicker">{wt('help.kicker')}</p>
          <h1 className="wsa-page-title" data-wsa-heading tabIndex={-1}>
            {wt('help.title')}
          </h1>
          <p className="wsa-page-sub">{wt('help.sub')}</p>
        </div>
        <span className="wsa-help-emblem" aria-hidden="true">
          <WomenIcon name="HeartHandshake" size={38} />
        </span>
      </header>

      <WomenReadAloud text={helpHomeNarration(wt, guides)} />

      <section className="wsa-helpline-section" aria-labelledby="wsa-helpline-title">
        <div className="wsa-section-label">
          <h2 id="wsa-helpline-title">{wt('help.callRight')}</h2>
          <span>{wt('help.tapToCall')}</span>
        </div>
        <HelplineStrip ids={['112', '1930', '181']} language={language} />
        <p className="wsa-helpline-note">
          <WomenIcon name="Info" size={15} />
          <span>
            <strong>112</strong> {wt('help.note112')} <strong>1930</strong> {wt('help.note1930')}{' '}
            <strong>181</strong> {wt('help.note181')}
          </span>
        </p>
      </section>

      <section className="wsa-match-section" aria-labelledby="wsa-match-title">
        <div className="wsa-section-label">
          <h2 id="wsa-match-title">{wt('help.tellWhat')}</h2>
          <span>{wt('help.freeText')}</span>
        </div>
        <form className="wsa-match-form" onSubmit={submit}>
          <label htmlFor="wsa-help-query" className="wsa-visually-hidden">
            {wt('help.describeHidden')}
          </label>
          <textarea
            id="wsa-help-query"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={wt('help.placeholder')}
            rows={3}
            maxLength={500}
          />
          <button type="submit" className="wsa-btn wsa-btn-primary">
            <WomenIcon name="Search" size={18} /> {wt('help.findHelp')}
          </button>
        </form>

        {searched && (
          <div className="wsa-match-results" role="status" aria-live="polite">
            {results.length ? (
              <>
                <p className="wsa-match-intro">
                  {results.length > 1 ? wt('help.closestMany') : wt('help.closestOne')}
                </p>
                {results.map(({ guide }, index) => (
                  <article
                    key={guide.id}
                    className={`wsa-match-card ${index === 0 ? 'is-best' : ''} wsa-tone-${guide.tone}`}
                  >
                    <WomenIcon name={guide.icon} size={21} />
                    <div>
                      <h3>
                        {index === 0 ? wt('help.bestMatch') : ''}
                        {guide.shortTitle}
                      </h3>
                      <p>{guide.summary}</p>
                    </div>
                    <button
                      type="button"
                      className="wsa-text-btn"
                      onClick={() => openGuide(guide.id)}
                    >
                      {wt('help.open')} <WomenIcon name="ArrowRight" size={15} />
                    </button>
                  </article>
                ))}
              </>
            ) : (
              <p className="wsa-empty-note">{wt('help.noMatch')}</p>
            )}
          </div>
        )}
      </section>

      <section className="wsa-guide-section" aria-labelledby="wsa-guide-title">
        <div className="wsa-section-label">
          <h2 id="wsa-guide-title">{wt('help.sixSituations')}</h2>
        </div>
        <div className="wsa-guide-grid">
          {guides.map((guide) => (
            <GuideCard key={guide.id} guide={guide} onOpen={openGuide} wt={wt} />
          ))}
        </div>
      </section>

      <button type="button" className="wsa-services-cta" onClick={() => onNavigate('services')}>
        <span className="wsa-services-cta-icon" aria-hidden="true">
          <WomenIcon name="Landmark" size={21} />
        </span>
        <span className="wsa-services-cta-copy">
          <strong>{wt('help.govTitle')}</strong>
          <span>{wt('help.govText')}</span>
        </span>
        <WomenIcon name="ArrowRight" size={18} />
      </button>

      <section className="wsa-portal-section" aria-labelledby="wsa-portal-title">
        <div className="wsa-section-label">
          <h2 id="wsa-portal-title">{wt('help.official')}</h2>
          <span>{wt('help.govResources')}</span>
        </div>
        <OfficialLinks language={language} />
        <p className="wsa-portal-note">{wt('help.portalNote')}</p>
      </section>
    </div>
  );
}

function GuideDetail({ guide, onNavigate, language, wt }) {
  return (
    <div className={`wsa-view wsa-guide-view wsa-tone-${guide.tone}`}>
      <button type="button" className="wsa-back" onClick={() => onNavigate('help')}>
        <WomenIcon name="ArrowLeft" size={18} /> {wt('help.allGuides')}
      </button>

      <header className="wsa-guide-hero">
        <span className="wsa-icon-box wsa-icon-box-lg">
          <WomenIcon name={guide.icon} size={30} />
        </span>
        <div>
          <p className="wsa-kicker">{wt('help.emergencyGuide')}</p>
          <h1 className="wsa-page-title" data-wsa-heading tabIndex={-1}>
            {guide.title}
          </h1>
          <p className="wsa-page-sub">{guide.summary}</p>
        </div>
      </header>

      <WomenReadAloud text={guideNarration(wt, guide)} />

      <HelplineStrip ids={guide.helplineIds} language={language} />

      <div className="wsa-urgent-banner">
        <WomenIcon name="Siren" size={20} />
        <p>{wt('help.urgent')}</p>
      </div>

      <div className="wsa-guide-steps">
        <section className="wsa-step-section">
          <h2>
            <span className="wsa-step-number">1</span> {wt('help.step1')}
          </h2>
          <ol>
            {guide.immediate.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </section>

        <section className="wsa-step-section">
          <h2>
            <span className="wsa-step-number">2</span> {wt('help.step2')}
          </h2>
          <ul className="wsa-evidence-list">
            {guide.evidence.map((item) => (
              <li key={item}>
                <WomenIcon name="ScrollText" size={16} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="wsa-step-section">
          <h2>
            <span className="wsa-step-number">3</span> {wt('help.step3')}
          </h2>
          <ol>
            {guide.reporting.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </section>
      </div>

      <div className="wsa-dos-donts">
        <section className="wsa-dos-card">
          <h2>
            <WomenIcon name="CheckCircle2" size={19} /> {wt('help.do')}
          </h2>
          <ul>
            {guide.dos.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
        <section className="wsa-donts-card">
          <h2>
            <WomenIcon name="XCircle" size={19} /> {wt('help.dont')}
          </h2>
          <ul>
            {guide.donts.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </div>

      <section className="wsa-portal-section" aria-labelledby="wsa-guide-portal-title">
        <div className="wsa-section-label">
          <h2 id="wsa-guide-portal-title">{wt('help.officialLinks')}</h2>
        </div>
        <OfficialLinks ids={guide.officialLinkIds} language={language} />
      </section>

      <footer className="wsa-button-row">
        <button
          type="button"
          className="wsa-btn wsa-btn-quiet"
          onClick={() => onNavigate('help')}
        >
          <WomenIcon name="LifeBuoy" size={17} /> {wt('help.otherSituations')}
        </button>
      </footer>

      <p className="wsa-care-note">
        <WomenIcon name="HeartHandshake" size={17} />
        {wt('help.careNote')}
      </p>
    </div>
  );
}

export default function WomenHelp({ guideId, onNavigate }) {
  const { language, wt } = useWomenUi();
  const guide = guideId ? findWomenHelpGuide(guideId, language) : null;
  if (guide) {
    return (
      <GuideDetail guide={guide} onNavigate={onNavigate} language={language} wt={wt} />
    );
  }
  return <HelpHome onNavigate={onNavigate} language={language} wt={wt} />;
}
