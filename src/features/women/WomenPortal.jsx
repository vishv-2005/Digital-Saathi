import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useLanguage } from '../../hooks/useLanguage';
import { stopSpeaking } from '../../utils/speech';
import { useWomenUi } from './i18n/useWomenUi';
import { useWomenProgress } from './useWomenProgress';
import WomenIcon from './WomenIcon';
import WomenDashboard from './WomenDashboard';
import WomenLearn from './WomenLearn';
import WomenPractice from './WomenPractice';
import WomenHelp from './WomenHelp';
import WomenGovServices from './services/WomenGovServices';
import WomenProgress from './WomenProgress';
import './women.css';

const VIEW_DEFS = [
  { id: 'home', labelKey: 'nav.home', shortKey: 'nav.homeShort', icon: 'Home' },
  { id: 'learn', labelKey: 'nav.learn', shortKey: 'nav.learnShort', icon: 'BookOpen' },
  { id: 'practice', labelKey: 'nav.practice', shortKey: 'nav.practiceShort', icon: 'Dumbbell' },
  { id: 'services', labelKey: 'nav.services', shortKey: 'nav.servicesShort', icon: 'Landmark' },
  { id: 'help', labelKey: 'nav.help', shortKey: 'nav.helpShort', icon: 'LifeBuoy' },
  { id: 'progress', labelKey: 'nav.progress', shortKey: 'nav.progressShort', icon: 'BarChart3' },
];

const VALID_VIEWS = new Set(VIEW_DEFS.map((item) => item.id));
const BOTTOM_ITEMS = ['home', 'learn', 'practice', 'help', 'progress'];
const ACTION_PARAM_KEYS = ['module', 'lesson', 'scenario', 'guide'];

export default function WomenPortal() {
  const location = useLocation();
  const navigate = useNavigate();
  const { t } = useLanguage();
  const { wt } = useWomenUi();
  const params = new URLSearchParams(location.search);

  const rawView = params.get('view') || 'home';
  const view = VALID_VIEWS.has(rawView) ? rawView : 'home';
  const moduleId = params.get('module') || '';
  const lessonId = params.get('lesson') || '';
  const scenarioId = params.get('scenario') || '';
  const guideId = params.get('guide') || '';

  const { progress, stats, completeLesson, recordScenarioAnswer, resetProgress } =
    useWomenProgress();

  const [resetGeneration, setResetGeneration] = useState(0);
  const mainRef = useRef(null);
  const previousSearchRef = useRef(location.search);

  const viewItems = useMemo(
    () =>
      VIEW_DEFS.map((item) => ({
        ...item,
        label: wt(item.labelKey),
        shortLabel: wt(item.shortKey),
      })),
    [wt]
  );

  useEffect(() => {
    document.body.classList.add('women-route');
    return () => document.body.classList.remove('women-route');
  }, []);

  useEffect(() => {
    if (previousSearchRef.current === location.search) return undefined;
    previousSearchRef.current = location.search;
    stopSpeaking();
    const main = mainRef.current;
    if (main) main.scrollTop = 0;
    const frame = window.requestAnimationFrame(() => {
      const heading = main?.querySelector('[data-wsa-heading]');
      heading?.focus({ preventScroll: true });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [location.search]);

  const go = useCallback(
    (nextView, nextParams = {}) => {
      const next = new URLSearchParams();
      if (nextView && nextView !== 'home') next.set('view', nextView);
      for (const [key, value] of Object.entries(nextParams)) {
        if (ACTION_PARAM_KEYS.includes(key) && value !== undefined && value !== null && value !== '') {
          next.set(key, String(value));
        }
      }
      const query = next.toString();
      navigate({ pathname: location.pathname, search: query ? `?${query}` : '' });
    },
    [location.pathname, navigate]
  );

  const handleReset = useCallback(() => {
    resetProgress();
    stopSpeaking();
    setResetGeneration((value) => value + 1);
  }, [resetProgress]);

  const activeLabel =
    viewItems.find((item) => item.id === view)?.label ||
    `${wt('portal.brandName')} ${wt('portal.brandAccent')}`;

  return (
    <div className="women-shell">
      <div className="wsa-guide-bar">
        <div className="wsa-guide-bar-inner">
          {view === 'home' ? (
            <div className="wsa-guide-breadcrumb">
              <Link to="/">{t('nav.home')}</Link>
              <WomenIcon name="ChevronRight" size={16} />
              <span>{wt('portal.womenPortal')}</span>
            </div>
          ) : (
            <button
              type="button"
              className="wsa-guide-back"
              onClick={() => go('home')}
            >
              <WomenIcon name="ArrowLeft" size={19} />
              <span>{wt('portal.back')}</span>
            </button>
          )}
          {view !== 'help' && (
            <button
              type="button"
              className="wsa-guide-help"
              onClick={() => go('help')}
              aria-label={wt('portal.openEmergencyHelp')}
            >
              <WomenIcon name="LifeBuoy" size={19} />
              <span>{wt('nav.help')}</span>
            </button>
          )}
        </div>
      </div>

      <div className="wsa-layout">
        <aside className="wsa-rail">
          <div className="wsa-rail-header">
            <p className="wsa-kicker">{wt('portal.railKicker')}</p>
            <h2>{wt('portal.railTitle')}</h2>
          </div>

          <nav className="wsa-rail-nav" aria-label={wt('portal.sectionsLabel')}>
            {viewItems.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`wsa-rail-link ${view === item.id ? 'is-active' : ''}`}
                onClick={() => go(item.id)}
                aria-current={view === item.id ? 'page' : undefined}
              >
                <WomenIcon name={item.icon} size={19} />
                <span>{item.label}</span>
                {view === item.id && <span className="wsa-rail-dot" aria-hidden="true" />}
              </button>
            ))}
          </nav>

          <div className="wsa-rail-progress">
            <div className="wsa-rail-progress-row">
              <span>{wt('portal.lessons')}</span>
              <strong>
                {stats.lessonsDone}/{stats.totalLessons}
              </strong>
            </div>
            <div className="wsa-bar" aria-hidden="true">
              <span style={{ width: `${stats.lessonPct}%` }} />
            </div>
            <div className="wsa-rail-progress-row">
              <span>{wt('portal.practice')}</span>
              <strong>
                {stats.scenariosDone}/{stats.totalScenarios}
              </strong>
            </div>
            <div className="wsa-bar" aria-hidden="true">
              <span style={{ width: `${stats.scenarioPct}%` }} />
            </div>
            <button type="button" className="wsa-text-btn" onClick={() => go('progress')}>
              {wt('portal.viewProgress')} <WomenIcon name="ArrowRight" size={15} />
            </button>
          </div>

          <div className="wsa-rail-help">
            <span className="wsa-rail-help-icon">
              <WomenIcon name="Siren" size={20} />
            </span>
            <h3>{wt('portal.needHelpNow')}</h3>
            <p>
              <a href="tel:112">112</a> {wt('portal.emergency')} · <a href="tel:1930">1930</a>{' '}
              {wt('portal.fraud')} · <a href="tel:181">181</a> {wt('portal.support')}
            </p>
            <button type="button" className="wsa-btn wsa-btn-small wsa-btn-primary" onClick={() => go('help')}>
              {wt('portal.openHelp')}
            </button>
            <a
              className="wsa-rail-official"
              href="https://cybercrime.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
            >
              cybercrime.gov.in <WomenIcon name="ExternalLink" size={13} />
            </a>
          </div>

          <p className="wsa-rail-note">
            <WomenIcon name="Lock" size={14} />
            {wt('portal.privateNote')}
          </p>
        </aside>

        <div
          id="women-main"
          ref={mainRef}
          className="wsa-main"
          tabIndex={-1}
          role="region"
          aria-label={wt('portal.mainLabel', { view: activeLabel })}
        >
          {view === 'home' && <WomenDashboard stats={stats} onNavigate={go} />}
          {view === 'learn' && (
            <WomenLearn
              key={`learn-${resetGeneration}`}
              moduleId={moduleId}
              lessonId={lessonId}
              progress={progress}
              stats={stats}
              onNavigate={go}
              onCompleteLesson={completeLesson}
            />
          )}
          {view === 'practice' && (
            <WomenPractice
              key={`practice-${resetGeneration}`}
              scenarioId={scenarioId}
              progress={progress}
              stats={stats}
              onNavigate={go}
              onRecord={recordScenarioAnswer}
            />
          )}
          {view === 'help' && <WomenHelp guideId={guideId} onNavigate={go} />}
          {view === 'services' && <WomenGovServices />}
          {view === 'progress' && (
            <WomenProgress
              stats={stats}
              progress={progress}
              onReset={handleReset}
              onNavigate={go}
            />
          )}
        </div>
      </div>

      <nav className="wsa-bottomnav" aria-label={wt('portal.primaryNavLabel')}>
        {BOTTOM_ITEMS.map((id) => {
          const item = viewItems.find((entry) => entry.id === id);
          if (!item) return null;
          return (
            <button
              key={item.id}
              type="button"
              className={`wsa-bottomnav-item ${view === item.id ? 'is-active' : ''}`}
              onClick={() => go(item.id)}
              aria-current={view === item.id ? 'page' : undefined}
            >
              <WomenIcon name={item.icon} size={21} />
              <span>{item.shortLabel}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
