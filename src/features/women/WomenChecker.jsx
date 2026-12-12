import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  analyzeSafetyText,
  isRemoteAnalysisConfigured,
} from './checker/safetyService';
import { consumeCheckerPrefill } from './checker/checkerPrefill';
import { useWomenUi } from './i18n/useWomenUi';
import WomenIcon from './WomenIcon';

const LINK_EXAMPLES = [
  'https://sbi-kyc-update.top/login',
  'https://amazon-offer.xyz/claim',
  'https://www.cybercrime.gov.in/',
];

function riskLabel(risk, wt) {
  if (risk === 'HIGH') return wt('checker.riskHigh');
  if (risk === 'MEDIUM') return wt('checker.riskMedium');
  return wt('checker.riskLow');
}

function riskTone(risk) {
  if (risk === 'HIGH') return 'is-high';
  if (risk === 'MEDIUM') return 'is-medium';
  return 'is-low';
}

function SourceLine({ result, wt }) {
  const remote = result.source === 'api';
  return (
    <p className={`wsa-source-line ${remote ? 'is-remote' : ''}`}>
      <WomenIcon name={remote ? 'Globe2' : 'Lock'} size={14} />
      {remote ? wt('checker.remoteSource') : wt('checker.localSource')}
      {result.fallback ? ` ${wt('checker.fallback')}` : ''}
    </p>
  );
}

function ScoreCard({ result, wt }) {
  const tone = riskTone(result.risk);
  return (
    <section className={`wsa-result-card ${tone}`} aria-labelledby="wsa-result-title">
      <div className="wsa-result-top">
        <div className="wsa-score-gauge" style={{ '--wsa-score': `${result.score * 3.6}deg` }}>
          <div className="wsa-score-inner">
            <strong>{result.score}</strong>
            <span>/100</span>
          </div>
        </div>
        <div className="wsa-result-heading">
          <span className={`wsa-risk-badge ${tone}`}>{riskLabel(result.risk, wt)}</span>
          <h2 id="wsa-result-title">{result.category}</h2>
          <SourceLine result={result} wt={wt} />
        </div>
      </div>

      {result.critical && (
        <div className="wsa-critical-note">
          <WomenIcon name="ShieldAlert" size={19} />
          <p>{wt('checker.criticalNote')}</p>
        </div>
      )}

      <p className="wsa-result-explanation">{result.explanation}</p>

      {result.type === 'link' && result.parsed && (
        <div className="wsa-link-facts">
          <div>
            <span>{wt('checker.realHost')}</span>
            <code>{result.parsed.host || wt('checker.notDetected')}</code>
          </div>
          <div>
            <span>{wt('checker.domain')}</span>
            <code>{result.parsed.domain || wt('checker.notDetected')}</code>
          </div>
          <div>
            <span>{wt('checker.connection')}</span>
            <code>{result.parsed.scheme || wt('checker.unknown')}://</code>
          </div>
        </div>
      )}

      <div className="wsa-result-section">
        <h3>
          <WomenIcon name="ListChecks" size={18} /> {wt('checker.whatMatched')}
        </h3>
        {result.matched.length ? (
          <ul className="wsa-matched-list">
            {result.matched.map((check) => (
              <li key={check.id}>
                <span className="wsa-match-weight">+{check.weight}</span>
                <span>
                  <strong>{check.label}</strong>
                  {check.evidence ? <code>{check.evidence}</code> : null}
                </span>
                {check.critical && (
                  <span className="wsa-chip wsa-chip-danger">{wt('checker.critical')}</span>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <p className="wsa-empty-note">{wt('checker.noMatchNote')}</p>
        )}
      </div>

      <div className="wsa-result-section">
        <h3>
          <WomenIcon name="ShieldCheck" size={18} /> {wt('checker.whatToDo')}
        </h3>
        <ul className="wsa-action-list">
          {result.actions.map((action) => (
            <li key={action}>
              <WomenIcon name="ArrowRight" size={15} />
              <span>{action}</span>
            </li>
          ))}
        </ul>
      </div>

      <details className="wsa-all-checks">
        <summary>
          <WomenIcon name="Search" size={17} />
          {wt('checker.seeAllChecks', { count: result.checks.length })}
          <span>
            {wt('checker.matchedCount', {
              count: result.checks.filter((check) => check.matched).length,
            })}
          </span>
        </summary>
        <div className="wsa-check-table" role="list">
          {result.checks.map((check) => (
            <div
              key={check.id}
              className={`wsa-check-row ${check.matched ? 'is-matched' : ''}`}
              role="listitem"
            >
              <span className="wsa-check-icon">
                <WomenIcon name={check.matched ? 'XCircle' : 'Check'} size={15} />
              </span>
              <span className="wsa-check-label">
                {check.label}
                <small>
                  {check.category} · {wt('checker.weight', { weight: check.weight })}
                  {check.critical ? ` · ${wt('checker.criticalSuffix')}` : ''}
                </small>
              </span>
              <span className="wsa-check-score">{check.matched ? `+${check.weight}` : '0'}</span>
            </div>
          ))}
        </div>
        <p className="wsa-score-note">{wt('checker.scoreNote')}</p>
      </details>

      <p className="wsa-disclaimer">{result.disclaimer}</p>
    </section>
  );
}

export default function WomenChecker({ initialTab = 'message' }) {
  const { language, wt } = useWomenUi();
  const [tab, setTab] = useState(initialTab === 'link' ? 'link' : 'message');
  const [messageText, setMessageText] = useState('');
  const [linkText, setLinkText] = useState('');
  const [messageResult, setMessageResult] = useState(null);
  const [linkResult, setLinkResult] = useState(null);
  const [loading, setLoading] = useState('');
  const [error, setError] = useState('');
  const mountedRef = useRef(true);
  const remoteConfigured = isRemoteAnalysisConfigured();

  const messageExamples = useMemo(
    () => [
      { label: wt('checker.example1Label'), text: wt('checker.example1Text') },
      { label: wt('checker.example2Label'), text: wt('checker.example2Text') },
      { label: wt('checker.example3Label'), text: wt('checker.example3Text') },
    ],
    [wt]
  );

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    setTab(initialTab === 'link' ? 'link' : 'message');
  }, [initialTab]);

  const runAnalysis = useCallback(
    async (type, text) => {
      const value = String(text || '').trim();
      if (!value) {
        setError(
          type === 'link' ? wt('checker.errorEmptyLink') : wt('checker.errorEmptyMessage')
        );
        return;
      }
      setError('');
      setLoading(type);
      try {
        const result = await analyzeSafetyText(type, value, language);
        if (!mountedRef.current) return;
        if (type === 'message') setMessageResult(result);
        else setLinkResult(result);
      } catch {
        if (mountedRef.current) {
          setError(wt('checker.errorFailed'));
        }
      } finally {
        if (mountedRef.current) setLoading('');
      }
    },
    [language, wt]
  );

  useEffect(() => {
    const prefill = consumeCheckerPrefill();
    if (!prefill) return;
    if (prefill.type === 'link') {
      setTab('link');
      setLinkText(prefill.text);
      runAnalysis('link', prefill.text);
    } else {
      setTab('message');
      setMessageText(prefill.text);
      runAnalysis('message', prefill.text);
    }
  }, [runAnalysis]);

  useEffect(() => {
    if (messageResult && messageText.trim()) {
      analyzeSafetyText('message', messageText.trim(), language).then((res) => {
        if (mountedRef.current) setMessageResult(res);
      });
    }
    if (linkResult && linkText.trim()) {
      analyzeSafetyText('link', linkText.trim(), language).then((res) => {
        if (mountedRef.current) setLinkResult(res);
      });
    }
    // Re-translate existing result cards when language switches.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [language]);

  const activeResult = tab === 'message' ? messageResult : linkResult;
  const isLoading = loading === tab;

  const handleTabKeyDown = (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    const next = tab === 'message' ? 'link' : 'message';
    setTab(next);
    window.requestAnimationFrame(() => {
      document.getElementById(`wsa-tab-${next}`)?.focus();
    });
  };

  return (
    <div className="wsa-view wsa-checker">
      <header className="wsa-page-head">
        <div>
          <p className="wsa-kicker">{wt('checker.kicker')}</p>
          <h1 className="wsa-page-title" data-wsa-heading tabIndex={-1}>
            {wt('checker.title')}
          </h1>
          <p className="wsa-page-sub">{wt('checker.sub')}</p>
        </div>
        <div className="wsa-head-badge">
          <WomenIcon name="Lock" size={17} />
          <span>{remoteConfigured ? wt('checker.enabled') : wt('checker.noUpload')}</span>
        </div>
      </header>

      <div className="wsa-tabs" role="tablist" aria-label={wt('checker.tabsLabel')}>
        <button
          type="button"
          id="wsa-tab-message"
          role="tab"
          aria-selected={tab === 'message'}
          aria-controls="wsa-panel-message"
          className={tab === 'message' ? 'is-active' : ''}
          onClick={() => setTab('message')}
          onKeyDown={handleTabKeyDown}
        >
          <WomenIcon name="MessageCircle" size={18} /> {wt('checker.tabMessage')}
        </button>
        <button
          type="button"
          id="wsa-tab-link"
          role="tab"
          aria-selected={tab === 'link'}
          aria-controls="wsa-panel-link"
          className={tab === 'link' ? 'is-active' : ''}
          onClick={() => setTab('link')}
          onKeyDown={handleTabKeyDown}
        >
          <WomenIcon name="Link2" size={18} /> {wt('checker.tabLink')}
        </button>
      </div>

      <div
        id="wsa-panel-message"
        role="tabpanel"
        aria-labelledby="wsa-tab-message"
        hidden={tab !== 'message'}
        className="wsa-check-panel"
      >
        <div className="wsa-check-form">
          <label htmlFor="wsa-message-input">{wt('checker.messageLabel')}</label>
          <textarea
            id="wsa-message-input"
            value={messageText}
            onChange={(event) => {
              setMessageText(event.target.value);
              setError('');
            }}
            placeholder={wt('checker.messagePlaceholder')}
            rows={6}
            maxLength={6000}
          />
          <div className="wsa-form-foot">
            <span>{wt('checker.charCount', { count: messageText.length })}</span>
            <div className="wsa-example-chips">
              <span>{wt('checker.try')}</span>
              {messageExamples.map((example) => (
                <button
                  key={example.label}
                  type="button"
                  onClick={() => {
                    setMessageText(example.text);
                    setMessageResult(null);
                    setError('');
                  }}
                >
                  {example.label}
                </button>
              ))}
            </div>
          </div>
          <div className="wsa-button-row">
            <button
              type="button"
              className="wsa-btn wsa-btn-primary"
              onClick={() => runAnalysis('message', messageText)}
              disabled={isLoading}
            >
              <WomenIcon
                name={isLoading ? 'RefreshCw' : 'ScanSearch'}
                size={18}
                className={isLoading ? 'wsa-spin' : ''}
              />
              {isLoading ? wt('checker.checking') : wt('checker.checkMessage')}
            </button>
            {messageText && (
              <button
                type="button"
                className="wsa-btn wsa-btn-quiet"
                onClick={() => {
                  setMessageText('');
                  setMessageResult(null);
                  setError('');
                }}
              >
                <WomenIcon name="Trash2" size={17} /> {wt('checker.clear')}
              </button>
            )}
          </div>
          <p className="wsa-privacy-note">
            <WomenIcon name="Lock" size={14} />
            {remoteConfigured
              ? wt('checker.privacyMessageRemote')
              : wt('checker.privacyMessageLocal')}
          </p>
        </div>
      </div>

      <div
        id="wsa-panel-link"
        role="tabpanel"
        aria-labelledby="wsa-tab-link"
        hidden={tab !== 'link'}
        className="wsa-check-panel"
      >
        <div className="wsa-check-form">
          <label htmlFor="wsa-link-input">{wt('checker.linkLabel')}</label>
          <input
            id="wsa-link-input"
            type="text"
            value={linkText}
            onChange={(event) => {
              setLinkText(event.target.value);
              setError('');
            }}
            placeholder={wt('checker.linkPlaceholder')}
            spellCheck={false}
            autoComplete="off"
            maxLength={2000}
          />
          <div className="wsa-form-foot">
            <span>{wt('checker.linkFoot')}</span>
            <div className="wsa-example-chips">
              <span>{wt('checker.try')}</span>
              {LINK_EXAMPLES.map((example) => (
                <button
                  key={example}
                  type="button"
                  onClick={() => {
                    setLinkText(example);
                    setLinkResult(null);
                    setError('');
                  }}
                >
                  {example.replace(/^https?:\/\//, '').slice(0, 26)}
                </button>
              ))}
            </div>
          </div>
          <div className="wsa-button-row">
            <button
              type="button"
              className="wsa-btn wsa-btn-primary"
              onClick={() => runAnalysis('link', linkText)}
              disabled={isLoading}
            >
              <WomenIcon
                name={isLoading ? 'RefreshCw' : 'Link2'}
                size={18}
                className={isLoading ? 'wsa-spin' : ''}
              />
              {isLoading ? wt('checker.checking') : wt('checker.checkLink')}
            </button>
            {linkText && (
              <button
                type="button"
                className="wsa-btn wsa-btn-quiet"
                onClick={() => {
                  setLinkText('');
                  setLinkResult(null);
                  setError('');
                }}
              >
                <WomenIcon name="Trash2" size={17} /> {wt('checker.clear')}
              </button>
            )}
          </div>
          <p className="wsa-privacy-note">
            <WomenIcon name="Lock" size={14} />
            {remoteConfigured
              ? wt('checker.privacyLinkRemote')
              : wt('checker.privacyLinkLocal')}
          </p>
        </div>
      </div>

      {error && (
        <p className="wsa-error-text" role="alert">
          <WomenIcon name="AlertTriangle" size={16} /> {error}
        </p>
      )}

      {activeResult ? (
        <ScoreCard result={activeResult} wt={wt} />
      ) : (
        <div className="wsa-empty-state">
          <span className="wsa-empty-icon">
            <WomenIcon name={tab === 'link' ? 'Link2' : 'MessageCircle'} size={28} />
          </span>
          <h2>{wt('checker.noResult')}</h2>
          <p>{tab === 'link' ? wt('checker.noResultLink') : wt('checker.noResultMessage')}</p>
        </div>
      )}
    </div>
  );
}
