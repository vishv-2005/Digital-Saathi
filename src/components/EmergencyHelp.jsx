import React from 'react';
import { ExternalLink, LifeBuoy, Phone } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { emergencyContent } from '../data/emergencyHelp';
import SpeechButton from './SpeechButton';
import '../styles/emergencyHelp.css';

function IncidentList({ incidents, selected, heading }) {
  return (
    <section aria-labelledby="help-situations">
      <h2 id="help-situations">{heading}</h2>
      <div className="emergency-incidents">
        {incidents.map(([id, title, action]) => (
          <details key={id} name="help-incident" open={selected === id}>
            <summary>{title}</summary>
            <p>{action}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export default function EmergencyHelp({ audience, selected, children }) {
  const { language } = useLanguage();
  const { copy, intro, steps, numbers, incidents, narration } = emergencyContent(language, audience);

  return (
    <section className="container emergency-help" aria-labelledby="emergency-title">
      <header className="emergency-header">
        <div>
          <h1 id="emergency-title" tabIndex={-1} data-wsa-heading>{copy.title}</h1>
          <p>{intro}</p>
        </div>
        <SpeechButton text={narration} />
      </header>
      <section aria-labelledby="help-calls">
        <h2 id="help-calls">{copy.call}</h2>
        <div className="emergency-contacts">
          {numbers.map(([number, label, body]) => (
            <a className="emergency-phone" key={number} href={`tel:${number}`}>
              <span><Phone size={20} aria-hidden="true" /><strong>{number}</strong></span>
              <strong>{label}</strong>
              <span>{body}</span>
            </a>
          ))}
        </div>
      </section>
      <section className="emergency-next" aria-labelledby="help-next">
        <h2 id="help-next"><LifeBuoy size={21} aria-hidden="true" /> {copy.steps}</h2>
        <ol>{steps.map(step => <li key={step}>{step}</li>)}</ol>
        <a className="emergency-report" href="https://cybercrime.gov.in/" target="_blank" rel="noopener noreferrer">
          {copy.report} <ExternalLink size={18} aria-hidden="true" />
        </a>
        <p>{copy.reportBody}</p>
      </section>
      <IncidentList key={selected || audience} incidents={incidents} selected={selected} heading={copy.situations} />
      {children && <details className="emergency-advanced"><summary>{copy.advanced}</summary>{children}</details>}
    </section>
  );
}

