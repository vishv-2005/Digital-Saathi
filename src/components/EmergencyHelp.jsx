import React from 'react';
import { ExternalLink, LifeBuoy, Phone } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { getEmergencyHelpCopy } from '../data/emergencyHelp';
import SpeechButton from './SpeechButton';
import '../styles/emergencyHelp.css';

const adultFirstSteps = {
  en: [
    'If you feel unsafe, move somewhere safer or use a trusted device to get help.',
    'If it is safe, save dates, account links and transaction references. Keep private images private.',
    'If money was taken, contact your bank through its official number. If you are under 18, tell a trusted adult.',
  ],
  hi: [
    'अगर आप असुरक्षित महसूस करें, तो सुरक्षित जगह जाएँ या भरोसेमंद डिवाइस से मदद लें।',
    'सुरक्षित हो तो तारीखें, खाते के लिंक और लेनदेन की जानकारी सँभालें। निजी तस्वीरें आगे न भेजें।',
    'पैसे गए हों तो बैंक के आधिकारिक नंबर पर संपर्क करें। अगर आप 18 साल से कम हैं, तो किसी भरोसेमंद बड़े को बताएँ।',
  ],
  gu: [
    'અસલામતી લાગે તો સલામત જગ્યાએ જાઓ અથવા વિશ્વાસુ ડિવાઇસથી મદદ લો.',
    'સલામત હોય તો તારીખો, ખાતાની લિંક્સ અને વ્યવહારની વિગતો સાચવો. ખાનગી તસવીરો આગળ ન મોકલો.',
    'પૈસા ગયા હોય તો બેંકના સત્તાવાર નંબર પર સંપર્ક કરો. તમારી ઉંમર 18 વર્ષથી ઓછી હોય તો વિશ્વાસુ વડીલને જણાવો.',
  ],
};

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
  const copy = getEmergencyHelpCopy(language);
  const [defaultIntro, [defaultSteps, ...incidents]] = copy.modules[audience === 'adults' ? 'women' : audience];
  const [intro, ...steps] = audience === 'adults'
    ? adultFirstSteps[language] || adultFirstSteps.en
    : [defaultIntro, ...defaultSteps];
  const numbers = [
    ['112', copy.danger, copy.dangerBody],
    ['1930', copy.fraud, copy.fraudBody],
  ];
  if (['kids', 'adults'].includes(audience)) numbers.push(['1098', copy.kids, copy.kidsBody]);
  if (['women', 'adults'].includes(audience)) numbers.push(['181', copy.women, copy.womenBody]);

  return (
    <section className="container emergency-help" aria-labelledby="emergency-title">
      <header className="emergency-header">
        <div>
          <h1 id="emergency-title" tabIndex={-1} data-wsa-heading>{copy.title}</h1>
          <p>{intro}</p>
        </div>
        <SpeechButton text={[copy.title, intro, ...numbers.map(([number, label, body]) =>
          `${number.split('').join(' ')}. ${label}. ${body}`), ...steps].join('. ')} />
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

