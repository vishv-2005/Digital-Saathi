import React, { useEffect, useId, useRef, useState } from 'react';
import {
  AlertTriangle,
  ExternalLink,
  HelpCircle,
  Info,
  Lock,
  PhoneCall,
  RotateCcw,
  SearchCheck,
  ShieldAlert,
  ShieldCheck,
  Square,
  Volume2,
} from 'lucide-react';
import { useLanguage } from '../../../../hooks/useLanguage';
import { speakText, stopSpeaking } from '../../../../utils/speech';
import { analyzeSms, MAX_SMS_LENGTH, OFFICIAL_RESOURCES, RISK_LEVELS } from '../engine';
import { getSmsText } from '../data/smsTranslations';
import { getSampleMessages } from '../data/sampleMessages';
import './smsChecker.css';

function RiskIcon({ riskLevel }) {
  if (riskLevel === RISK_LEVELS.HIGH) return <ShieldAlert size={20} aria-hidden="true" />;
  if (riskLevel === RISK_LEVELS.MEDIUM) return <AlertTriangle size={20} aria-hidden="true" />;
  if (riskLevel === RISK_LEVELS.LOW) return <ShieldCheck size={20} aria-hidden="true" />;
  return <HelpCircle size={20} aria-hidden="true" />;
}

export default function SmsChecker({ audience = 'general', headingLevel = 'h2' }) {
  const { language } = useLanguage();
  const [message, setMessage] = useState('');
  const [result, setResult] = useState(null);
  const [validationError, setValidationError] = useState(null);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const inputRef = useRef(null);
  const inputId = useId();
  const privacyId = useId();
  const errorId = useId();
  const speechOwnerRef = useRef(Symbol('sms-checker'));

  const HeadingTag = headingLevel === 'h1' ? 'h1' : 'h2';
  const samples = getSampleMessages(language, audience);

  // Clear transient SMS state and stop speech on unmount
  useEffect(() => {
    const owner = speechOwnerRef.current;
    return () => {
      stopSpeaking(owner);
      setMessage('');
      setResult(null);
    };
  }, []);

  const st = (path) => getSmsText(language, path);

  const handleMessageChange = (event) => {
    const next = event.target.value;
    setMessage(next);
    // Prevent stale results from being shown after message edits
    if (result) setResult(null);
    if (validationError) setValidationError(null);
    if (isSpeaking) {
      stopSpeaking(speechOwnerRef.current);
      setIsSpeaking(false);
    }
  };

  const handleAnalyze = (event) => {
    if (event) event.preventDefault();
    stopSpeaking(speechOwnerRef.current);
    setIsSpeaking(false);

    const analysis = analyzeSms({ message, locale: language });
    if (analysis.analysisStatus !== 'completed') {
      setValidationError(analysis.errorKey);
      setResult(null);
      return;
    }

    setValidationError(null);
    setResult(analysis);
  };

  const handleClear = () => {
    stopSpeaking(speechOwnerRef.current);
    setIsSpeaking(false);
    setMessage('');
    setResult(null);
    setValidationError(null);
  };

  const handleSelectSample = (sampleText) => {
    stopSpeaking(speechOwnerRef.current);
    setIsSpeaking(false);
    setMessage(sampleText);
    inputRef.current?.focus();
    setValidationError(null);
    setResult(null);
  };

  const handleToggleSpeech = () => {
    if (!result) return;
    if (isSpeaking) {
      stopSpeaking(speechOwnerRef.current);
      setIsSpeaking(false);
      return;
    }

    // Read ONLY localized guidance & explanations — never raw SMS content
    const parts = [
      st(result.riskLabelKey),
      st(`sms.riskExplanation.${result.riskLevel}`),
      ...result.indicators.map((ind) => st(ind.messageKey)),
      ...result.recommendationKeys.map((key) => st(key)),
    ].filter(Boolean);

    setIsSpeaking(true);
    const started = speakText(parts.join('\n'), language, {
      owner: speechOwnerRef.current,
      onEnd: () => setIsSpeaking(false),
      onError: () => setIsSpeaking(false),
    });
    if (!started) setIsSpeaking(false);
  };

  const isTooLong = message.length > MAX_SMS_LENGTH;
  const isCheckDisabled = !message.trim() || isTooLong;

  return (
    <section className="sms-suraksha" aria-label={st('sms.title')}>
      <header className="sms-suraksha-header">
        <HeadingTag className="sms-suraksha-title">{st('sms.title')}</HeadingTag>
        <p className="sms-suraksha-subtitle">{st('sms.subtitle')}</p>
      </header>

      <div id={privacyId} className="sms-suraksha-privacy">
        <Lock size={18} aria-hidden="true" />
        <span>{st('sms.privacyNotice')}</span>
      </div>

      <form className="sms-suraksha-form" onSubmit={handleAnalyze} noValidate>
        <label htmlFor={inputId} className="sms-suraksha-label">
          {st('sms.input.label')}
        </label>
        <textarea
          ref={inputRef}
          spellCheck={false}
          autoComplete="off"
          id={inputId}
          className="sms-suraksha-textarea"
          value={message}
          onChange={handleMessageChange}
          placeholder={st('sms.input.placeholder')}
          aria-describedby={validationError || isTooLong ? `${privacyId} ${errorId}` : privacyId}
          aria-invalid={Boolean(validationError || isTooLong)}
          rows={4}
        />

        <div className="sms-suraksha-meta">
          <span>
            {message.length} / {MAX_SMS_LENGTH} {st('sms.input.charCount')}
          </span>
        </div>

        {(validationError || isTooLong) && (
          <div id={errorId} className="sms-suraksha-error" role="alert">
            <AlertTriangle size={18} aria-hidden="true" />
            <span>{st(isTooLong ? 'sms.error.tooLong' : validationError)}</span>
          </div>
        )}

        <div className="sms-suraksha-actions">
          <button
            type="submit"
            className="sms-btn sms-btn-primary"
            disabled={isCheckDisabled}
          >
            <SearchCheck size={18} aria-hidden="true" />
            <span>{st('sms.action.check')}</span>
          </button>

          <button
            type="button"
            className="sms-btn sms-btn-secondary"
            onClick={handleClear}
            disabled={!message && !result && !validationError}
          >
            <RotateCcw size={18} aria-hidden="true" />
            <span>{st('sms.action.clear')}</span>
          </button>
        </div>
      </form>

      <div role="status" aria-live="polite">
        {result && (
          <article
            className={`sms-result-card is-${result.riskLevel}`}
            aria-label={st('sms.result.heading')}
          >
            <div className="sms-result-header">
              <span className={`sms-risk-badge is-${result.riskLevel}`}>
                <RiskIcon riskLevel={result.riskLevel} />
                <span>{st(result.riskLabelKey)}</span>
              </span>

              <button
                type="button"
                className="sms-btn sms-btn-secondary"
                onClick={handleToggleSpeech}
              >
                {isSpeaking ? (
                  <>
                    <Square size={16} aria-hidden="true" />
                    <span>{st('sms.action.stopReading')}</span>
                  </>
                ) : (
                  <>
                    <Volume2 size={18} aria-hidden="true" />
                    <span>{st('sms.action.readGuidance')}</span>
                  </>
                )}
              </button>
            </div>

            <p className="sms-result-explanation">
              {st(`sms.riskExplanation.${result.riskLevel}`)}
            </p>

            {result.categories.length > 0 && (
              <div className="sms-result-section">
                <h3>{st('sms.result.categoriesHeading')}</h3>
                <ul className="sms-category-list">
                  {result.categories.map((cat) => (
                    <li key={cat} className="sms-category-pill">
                      {st(`sms.category.${cat}`)}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="sms-result-section">
              <h3>{st('sms.result.indicatorsHeading')}</h3>
              {result.indicators.length > 0 ? (
                <ul className="sms-bullet-list">
                  {result.indicators.map((ind) => (
                    <li key={ind.ruleId}>{st(ind.messageKey)}</li>
                  ))}
                </ul>
              ) : (
                <p>{st('sms.result.noIndicators')}</p>
              )}
              {result.urlSummary.count > 0 && (
                <p className="sms-url-note">{st('sms.result.urlNotice')}</p>
              )}
            </div>

            <div className="sms-result-section">
              <h3>{st('sms.result.adviceHeading')}</h3>
              <ul className="sms-bullet-list">
                {result.recommendationKeys.map((recKey) => (
                  <li key={recKey}>{st(recKey)}</li>
                ))}
              </ul>
            </div>
          </article>
        )}
      </div>

      <details className="sms-samples">
        <summary className="sms-samples-title">{st('sms.action.trySamples')}</summary>
        <div className="sms-samples-grid">
          {samples.map((sample) => (
            <button
              key={sample.id}
              type="button"
              className="sms-sample-chip"
              onClick={() => handleSelectSample(sample.text)}
            >
              <span
                className={`sms-sample-tag ${
                  sample.kind === 'scam' ? 'is-scam' : 'is-safe'
                }`}
              >
                {st(
                  sample.kind === 'scam'
                    ? 'sms.action.sampleBadgeScam'
                    : 'sms.action.sampleBadgeSafe'
                )}
              </span>
              <span>{sample.label}</span>
            </button>
          ))}
        </div>
      </details>

      <aside className="sms-resources" aria-label={st('sms.result.resourcesHeading')}>
        <h3>{st('sms.result.resourcesHeading')}</h3>
        <div className="sms-resources-grid">
          <div className="sms-resource-item">
            <span>{st('sms.result.portalLinkLabel')}</span>
            <a
              className="sms-resource-link"
              href={OFFICIAL_RESOURCES.cyberCrimePortalUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>cybercrime.gov.in</span>
              <ExternalLink size={15} aria-hidden="true" />
            </a>
          </div>
          <div className="sms-resource-item">
            <span>{st('sms.result.helplineLabel')}</span>
            <strong>
              <PhoneCall size={15} aria-hidden="true" style={{ verticalAlign: 'middle', marginRight: '0.35rem' }} />
              {OFFICIAL_RESOURCES.cyberCrimeHelpline}
            </strong>
          </div>
          <div className="sms-resource-item">
            <span>{st('sms.result.emergencyLabel')}</span>
            <strong>
              <PhoneCall size={15} aria-hidden="true" style={{ verticalAlign: 'middle', marginRight: '0.35rem' }} />
              {OFFICIAL_RESOURCES.policeEmergency}
            </strong>
          </div>
        </div>
      </aside>

      <div className="sms-disclaimer">
        <Info size={18} aria-hidden="true" />
        <span>{st('sms.disclaimer')}</span>
      </div>
    </section>
  );
}
