import React, { useEffect, useReducer, useRef, useState } from 'react';
import { useLanguage } from '../../../hooks/useLanguage';
import { CYBER_SAFETY_SCENARIOS } from './cyberSafetyData';
import { FACT_CHECK_CLAIMS } from './factCheckData';
import { getCyberSafetyCopy } from './cyberSafetyTranslations';
import { createInitialCyberSafetyState, cyberSafetyReducer } from './cyberSafetyReducer';
import {
  getBrowserStorage,
  loadCyberSafetyProgress,
  resetCyberSafetyProgress,
  saveCyberSafetyCompletion,
} from './cyberSafetyProgress';
import CyberSafetyDashboard from './CyberSafetyDashboard';
import CyberSafetyRunner from './CyberSafetyRunner';
import './cyberSafety.css';

const SCENARIO_MAP = new Map(CYBER_SAFETY_SCENARIOS.map((s) => [s.id, s]));
const CLAIM_MAP = new Map(FACT_CHECK_CLAIMS.map((c) => [c.id, c]));

export default function ElderlyCyberSafety() {
  const { language } = useLanguage();
  const copy = getCyberSafetyCopy(language);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [record, setRecord] = useState(() => loadCyberSafetyProgress(getBrowserStorage()));
  const [resetWarning, setResetWarning] = useState(false);
  const [replaceAfterReset, setReplaceAfterReset] = useState(false);
  const [state, dispatch] = useReducer(cyberSafetyReducer, null, () =>
    createInitialCyberSafetyState('guided')
  );
  const sectionRef = useRef(null);
  const savedKeyRef = useRef(null);

  const activeItem =
    state.kind === 'scenario'
      ? SCENARIO_MAP.get(state.activeId) || null
      : state.kind === 'claim'
      ? CLAIM_MAP.get(state.activeId) || null
      : null;

  useEffect(() => {
    if (!state.complete || !state.activeId) return;
    const key = `${state.activeId}:${state.mode}`;
    if (savedKeyRef.current === key) return;
    savedKeyRef.current = key;

    const saved = saveCyberSafetyCompletion(
      getBrowserStorage(),
      record.progress,
      state.activeId,
      state.mode,
      hintsUsed,
      replaceAfterReset
    );
    setRecord(saved);
    setReplaceAfterReset(replaceAfterReset && !saved.available);
  }, [state.complete, state.activeId, state.mode, hintsUsed, record.progress, replaceAfterReset]);

  const handleStartScenario = (scenarioId) => {
    savedKeyRef.current = null;
    setHintsUsed(0);
    dispatch({ type: 'START_SCENARIO', scenarioId, mode: state.mode });
    requestAnimationFrame(() => {
      sectionRef.current?.querySelector('[data-cs-active-title]')?.focus();
    });
  };

  const handleStartClaim = (claimId) => {
    savedKeyRef.current = null;
    setHintsUsed(0);
    dispatch({ type: 'START_CLAIM', claimId, mode: state.mode });
    requestAnimationFrame(() => {
      sectionRef.current?.querySelector('[data-cs-active-title]')?.focus();
    });
  };

  const handleResetProgress = () => {
    const res = resetCyberSafetyProgress(getBrowserStorage());
    setRecord({ progress: res.progress, available: res.available });
    setResetWarning(res.warning);
    setReplaceAfterReset(res.warning);
  };

  return (
    <section
      id="elderly-cyber-safety"
      ref={sectionRef}
      className="elderly-section ds-cs-section"
      aria-labelledby="elderly-cyber-safety-title"
    >
      <div className="container">
        <div className="elderly-section-header">
          <div>
            <h2 id="elderly-cyber-safety-title" className="elderly-section-title">
              {copy.sectionTitle}
            </h2>
            <p className="elderly-section-desc">{copy.sectionSubtitle}</p>
          </div>
        </div>

        {!activeItem ? (
          <CyberSafetyDashboard
            language={language}
            copy={copy}
            mode={state.mode}
            onSelectMode={(m) => dispatch({ type: 'SET_MODE', mode: m })}
            progress={record.progress}
            storageAvailable={record.available}
            resetWarning={resetWarning}
            onStartScenario={handleStartScenario}
            onStartClaim={handleStartClaim}
            onResetProgress={handleResetProgress}
          />
        ) : (
          <CyberSafetyRunner
            state={state}
            item={activeItem}
            language={language}
            copy={copy}
            dispatch={dispatch}
            onUseHint={() => setHintsUsed((h) => h + 1)}
            onRestart={() => {
              savedKeyRef.current = null;
              setHintsUsed(0);
              dispatch({ type: 'RESTART_ACTIVE' });
            }}
            onExit={() => {
              savedKeyRef.current = null;
              setHintsUsed(0);
              dispatch({ type: 'EXIT_ACTIVE' });
            }}
          />
        )}
      </div>
    </section>
  );
}
