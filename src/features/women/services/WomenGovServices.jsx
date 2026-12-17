import React from 'react';
import { useWomenUi } from '../i18n/useWomenUi';
import WomenIcon from '../WomenIcon';
import WomenReadAloud from '../WomenReadAloud';
import { servicesNarration } from '../womenNarration';
import { getWomenGovServices } from './womenGovServicesData';

export default function WomenGovServices() {
  const { language, wt } = useWomenUi();
  const services = getWomenGovServices(language);

  return (
    <div className="wsa-view wsa-services">
      <header className="wsa-page-head">
        <div>
          <p className="wsa-kicker">{wt('services.kicker')}</p>
          <h1 className="wsa-page-title" data-wsa-heading tabIndex={-1}>
            {wt('services.title')}
          </h1>
          <p className="wsa-page-sub">{wt('services.sub')}</p>
        </div>
        <span className="wsa-head-badge">
          <WomenIcon name="Landmark" size={17} /> {wt('services.badge')}
        </span>
      </header>

      <WomenReadAloud text={servicesNarration(wt, services)} />

      <div className="wsa-inline-note">
        <WomenIcon name="ShieldCheck" size={18} />
        <p>{wt('services.disclaimer')}</p>
      </div>

      <div className="wsa-service-grid">
        {services.map((service) => (
          <article key={service.id} data-service={service.id} className={`wsa-service-card wsa-tone-${service.tone}`}>
            <span className="wsa-service-icon" aria-hidden="true">
              <WomenIcon name={service.icon} size={23} />
            </span>
            <h2 className="wsa-service-name">{service.name}</h2>
            <dl className="wsa-service-meta">
              <div>
                <dt>{wt('services.purpose')}</dt>
                <dd>{service.purpose}</dd>
              </div>
              <div>
                <dt>{wt('services.helps')}</dt>
                <dd>{service.helps}</dd>
              </div>
            </dl>
            <p className="wsa-service-safe">
              <WomenIcon name="Lock" size={15} />
              <span>{service.safeUse}</span>
            </p>
            <a
              className="wsa-service-link"
              href={service.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>{wt('services.officialSite')}</span>
              <WomenIcon name="ExternalLink" size={15} />
            </a>
          </article>
        ))}
      </div>

      <section className="wsa-service-helpline" aria-labelledby="wsa-service-helpline-title">
        <div className="wsa-section-label">
          <h2 id="wsa-service-helpline-title">{wt('services.helplineTitle')}</h2>
          <span>{wt('services.helplineHint')}</span>
        </div>
        <div className="wsa-service-call-row">
          <a href="tel:181" className="wsa-service-call wsa-tone-rose">
            <span className="wsa-service-call-icon" aria-hidden="true">
              <WomenIcon name="HeartHandshake" size={19} />
            </span>
            <span>
              <strong>181</strong>
              <small>{wt('services.call181')}</small>
            </span>
          </a>
          <a href="tel:1930" className="wsa-service-call wsa-tone-teal">
            <span className="wsa-service-call-icon" aria-hidden="true">
              <WomenIcon name="ShieldAlert" size={19} />
            </span>
            <span>
              <strong>1930</strong>
              <small>{wt('services.call1930')}</small>
            </span>
          </a>
          <a href="tel:112" className="wsa-service-call wsa-tone-gold">
            <span className="wsa-service-call-icon" aria-hidden="true">
              <WomenIcon name="Siren" size={19} />
            </span>
            <span>
              <strong>112</strong>
              <small>{wt('services.call112')}</small>
            </span>
          </a>
        </div>
      </section>
    </div>
  );
}
