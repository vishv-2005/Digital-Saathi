import React, { useEffect, useReducer, useRef, useState } from 'react';
import { useLanguage } from '../../../hooks/useLanguage';
import { PAYMENT_SCENARIOS } from './paymentData';
import { getPaymentCopy } from './paymentTranslations';
import { createInitialPaymentState, paymentReducer } from './paymentReducer';
import {
  getBrowserStorage,
  loadPaymentProgress,
  resetPaymentProgress,
  savePaymentCompletion,
} from './paymentProgress';
import PaymentDashboard from './PaymentDashboard';
import PaymentPracticeRunner from './PaymentPracticeRunner';
import './paymentLearning.css';

const SCENARIO_MAP = new Map(PAYMENT_SCENARIOS.map((s) => [s.id, s]));

export default function ElderlyPaymentLearning() {
  const { language } = useLanguage();
  const copy = getPaymentCopy(language);
  const [mode, setMode] = useState('guided');
  const [hintsUsed, setHintsUsed] = useState(0);
  const [record, setRecord] = useState(() => loadPaymentProgress(getBrowserStorage()));
  const [resetWarning, setResetWarning] = useState(false);
  const [replaceAfterReset, setReplaceAfterReset] = useState(false);
  const [state, dispatch] = useReducer(paymentReducer, null, () =>
    createInitialPaymentState(null, 'guided')
  );
  const sectionRef = useRef(null);
  const savedCompletionRef = useRef(null);

  const activeScenario = state.scenarioId ? SCENARIO_MAP.get(state.scenarioId) || null : null;

  useEffect(() => {
    if (!state.complete || !state.scenarioId) return;
    const completionKey = `${state.scenarioId}:${state.mode}`;
    if (savedCompletionRef.current === completionKey) return;
    savedCompletionRef.current = completionKey;

    const saved = savePaymentCompletion(
      getBrowserStorage(),
      record.progress,
      state.scenarioId,
      state.mode,
      hintsUsed,
      replaceAfterReset
    );
    setRecord(saved);
    setReplaceAfterReset(replaceAfterReset && !saved.available);
  }, [state.complete, state.scenarioId, state.mode, hintsUsed, record.progress, replaceAfterReset]);

  const handleStartScenario = (scenarioId) => {
    savedCompletionRef.current = null;
    setHintsUsed(0);
    dispatch({ type: 'START_SCENARIO', scenarioId, mode });
    requestAnimationFrame(() => {
      sectionRef.current?.querySelector('[data-pay-scenario-title]')?.focus();
    });
  };

  const handleRestartScenario = () => {
    savedCompletionRef.current = null;
    setHintsUsed(0);
    dispatch({ type: 'RESTART_SCENARIO' });
  };

  const handleExitScenario = () => {
    savedCompletionRef.current = null;
    setHintsUsed(0);
    dispatch({ type: 'EXIT_SCENARIO' });
  };

  const handleResetProgress = () => {
    const res = resetPaymentProgress(getBrowserStorage());
    setRecord({ progress: res.progress, available: res.available });
    setResetWarning(res.warning);
    setReplaceAfterReset(res.warning);
  };

  return (
    <section
      id="elderly-payment"
      ref={sectionRef}
      className="elderly-section elderly-section-alt ds-pay-section"
      aria-labelledby="elderly-payment-title"
    >
      <div className="container">
        <div className="elderly-section-header">
          <div>
            <h2 id="elderly-payment-title" className="elderly-section-title">
              {copy.sectionTitle}
            </h2>
            <p className="elderly-section-desc">{copy.sectionSubtitle}</p>
          </div>
        </div>

        {!activeScenario ? (
          <PaymentDashboard
            language={language}
            copy={copy}
            mode={mode}
            onSelectMode={setMode}
            progress={record.progress}
            storageAvailable={record.available}
            resetWarning={resetWarning}
            onStartScenario={handleStartScenario}
            onResetProgress={handleResetProgress}
          />
        ) : (
          <PaymentPracticeRunner
            state={state}
            scenario={activeScenario}
            language={language}
            copy={copy}
            dispatch={dispatch}
            onUseHint={() => setHintsUsed((h) => h + 1)}
            onRestart={handleRestartScenario}
            onExit={handleExitScenario}
          />
        )}
      </div>
    </section>
  );
}
