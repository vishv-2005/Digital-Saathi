import React from 'react';
import {
  ArrowDownLeft,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  History,
  Lock,
  ScanLine,
  ShieldAlert,
  XCircle,
} from 'lucide-react';
import {
  AUTH_EDUCATION_QUESTION,
  FICTIONAL_RECIPIENTS,
  PREDEFINED_AMOUNTS_PAISE,
} from './paymentData';
import { formatPaise } from './paymentUtils';

const RECIPIENT_MAP = new Map(FICTIONAL_RECIPIENTS.map((r) => [r.id, r]));

export default function PaymentPhoneScreen({
  state,
  scenario,
  language,
  copy,
  dispatch,
}) {
  const s = copy.screens;
  const recipient = state.selectedRecipientId
    ? RECIPIENT_MAP.get(state.selectedRecipientId)
    : null;
  const recipientLabel = recipient ? recipient.labels[language] || recipient.labels.en : '—';

  const getTitle = () => {
    if (state.showHistoryOverlay || state.status === 'history') return s.historyTitle;
    if (state.mode === 'demonstration') return `${s.reviewTitle} · ${copy.demoStepLabel} ${state.demoStep + 1}/5`;
    switch (state.status) {
      case 'scan_marker':
        return s.scanTitle;
      case 'recipient_selection':
        return s.recipientTitle;
      case 'amount_selection':
        return s.amountTitle;
      case 'review':
        return s.reviewTitle;
      case 'authorization_education':
        return s.authTitle;
      case 'ready_to_confirm':
        return s.readyConfirmTitle;
      case 'successful':
        return s.statusSuccess;
      case 'pending':
        return s.statusPending;
      case 'failed':
        return s.statusFailed;
      case 'cancelled':
        return s.statusCancelled;
      case 'fraud_response':
        return s.fraudTitle;
      case 'decision':
      default:
        return s.decisionTitle;
    }
  };

  const renderHistoryView = () => {
    const filters = [
      { id: 'all', label: s.filterAll },
      { id: 'sent', label: s.filterSent },
      { id: 'received', label: s.filterReceived },
      { id: 'pending', label: s.filterPending },
      { id: 'failed', label: s.filterFailed },
    ];
    const filtered = state.transactions.filter((tx) => {
      if (state.historyFilter === 'sent') return tx.direction === 'outgoing';
      if (state.historyFilter === 'received') return tx.direction === 'incoming';
      if (state.historyFilter === 'pending') return tx.status === 'pending';
      if (state.historyFilter === 'failed') return tx.status === 'failed';
      return true;
    });

    return (
      <>
        <span className="ds-pay-phone-tag">{copy.phonePracticeTag}</span>
        <div className="ds-pay-filter-row" role="group" aria-label={s.historyTitle}>
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              className="ds-pay-filter-btn"
              aria-pressed={state.historyFilter === f.id}
              onClick={() => dispatch({ type: 'SET_HISTORY_FILTER', filter: f.id })}
            >
              {f.label}
            </button>
          ))}
        </div>
        {scenario.flowType === 'history-flow' && (
          <p style={{ margin: 0, fontSize: '0.9rem', fontWeight: 700 }}>{s.tapToInspect}</p>
        )}
        <div className="ds-pay-choice-list">
          {filtered.length === 0 ? (
            <p style={{ margin: 0 }}>{s.emptyHistory}</p>
          ) : (
            filtered.map((tx) => {
              const rec = RECIPIENT_MAP.get(tx.recipientId);
              const name = rec ? rec.labels[language] || rec.labels.en : tx.recipientId;
              const isIncoming = tx.direction === 'incoming';
              const statusText =
                tx.status === 'successful'
                  ? s.statusSuccess
                  : tx.status === 'pending'
                  ? s.statusPending
                  : s.statusFailed;
              return (
                <button
                  key={tx.id}
                  type="button"
                  data-tx-id={tx.id}
                  className="ds-pay-btn-secondary"
                  style={{ flexDirection: 'column', alignItems: 'stretch', gap: 4 }}
                  onClick={() => dispatch({ type: 'INSPECT_TRANSACTION', txId: tx.id })}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      {isIncoming ? (
                        <ArrowDownLeft size={16} color="#15803d" aria-hidden="true" />
                      ) : (
                        <ArrowUpRight size={16} color="#b91c1c" aria-hidden="true" />
                      )}
                      <strong>{name}</strong>
                    </span>
                    <strong>{formatPaise(tx.amountPaise, language)}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem' }}>
                    <span>{statusText}</span>
                    <span>{tx.reference}</span>
                  </div>
                </button>
              );
            })
          )}
        </div>
        {state.showHistoryOverlay && (
          <button
            type="button"
            className="ds-pay-btn-primary"
            onClick={() => dispatch({ type: 'CLOSE_HISTORY' })}
          >
            {copy.closeHistoryBtn}
          </button>
        )}
      </>
    );
  };

  const renderDemonstration = () => {
    const step = state.demoStep;
    const demoSteps = [
      { label: s.recipientTitle, detail: `${s.recipientLabel}: ${recipientLabel}` },
      { label: s.amountTitle, detail: `${s.amountLabel}: ${formatPaise(state.selectedAmountPaise || 25000, language)}` },
      { label: s.reviewTitle, detail: `${s.directionOutgoing} · ${recipientLabel} · ${formatPaise(state.selectedAmountPaise || 25000, language)}` },
      { label: s.authTitle, detail: s.authNoPinNotice },
      { label: s.statusSuccess, detail: s.receiptBanner },
    ];
    const current = demoSteps[step];
    return (
      <>
        <span className="ds-pay-phone-tag">{copy.phonePracticeTag}</span>
        <div className="ds-pay-phone-card">
          <strong>{current.label}</strong>
          <p style={{ margin: 0 }}>{current.detail}</p>
        </div>
        <div className="ds-pay-coach-actions">
          <button
            type="button"
            className="ds-pay-btn-secondary"
            disabled={step === 0}
            onClick={() => dispatch({ type: 'PREV_DEMO_STEP' })}
          >
            {copy.prevDemoStep}
          </button>
          <button
            type="button"
            className="ds-pay-btn-primary"
            disabled={step === 4}
            onClick={() => dispatch({ type: 'ADVANCE_DEMO_STEP' })}
          >
            {copy.nextDemoStep}
          </button>
        </div>
      </>
    );
  };

  const renderBody = () => {
    if (state.showHistoryOverlay || state.status === 'history') {
      return renderHistoryView();
    }
    if (state.mode === 'demonstration') {
      return renderDemonstration();
    }

    switch (state.status) {
      case 'scan_marker':
        return (
          <>
            <span className="ds-pay-phone-tag">{copy.phonePracticeTag}</span>
            <p style={{ margin: 0, fontSize: '0.92rem' }}>{s.scanNotice}</p>
            <div className="ds-pay-choice-list">
              {FICTIONAL_RECIPIENTS.filter((r) => r.category === 'merchant').map((r) => (
                <button
                  key={r.id}
                  type="button"
                  data-marker={r.id}
                  className="ds-pay-btn-secondary"
                  onClick={() => dispatch({ type: 'SCAN_MARKER', recipientId: r.id })}
                >
                  <ScanLine size={20} color="#0f766e" aria-hidden="true" />
                  <span>
                    <strong style={{ display: 'block' }}>{r.labels[language] || r.labels.en}</strong>
                    <small>{r.markerCode}</small>
                  </span>
                </button>
              ))}
            </div>
          </>
        );

      case 'recipient_selection':
        return (
          <>
            <span className="ds-pay-phone-tag">{copy.phonePracticeTag}</span>
            <div className="ds-pay-choice-list">
              {FICTIONAL_RECIPIENTS.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  data-recipient={r.id}
                  className="ds-pay-btn-secondary"
                  onClick={() => dispatch({ type: 'SELECT_RECIPIENT', recipientId: r.id })}
                >
                  <span>
                    <strong style={{ display: 'block' }}>{r.labels[language] || r.labels.en}</strong>
                    <small>{r.subtitles[language] || r.subtitles.en}</small>
                  </span>
                </button>
              ))}
            </div>
          </>
        );

      case 'amount_selection':
        return (
          <>
            <span className="ds-pay-phone-tag">{copy.phonePracticeTag}</span>
            <div className="ds-pay-phone-card">
              <span>{s.recipientLabel}: <strong>{recipientLabel}</strong></span>
            </div>
            <div className="ds-pay-amount-grid">
              {PREDEFINED_AMOUNTS_PAISE.map((amt) => (
                <button
                  key={amt}
                  type="button"
                  data-amount={amt}
                  className="ds-pay-btn-secondary"
                  style={{ justifyContent: 'center', fontWeight: 800 }}
                  onClick={() => dispatch({ type: 'SELECT_AMOUNT', amountPaise: amt })}
                >
                  {formatPaise(amt, language)}
                </button>
              ))}
            </div>
            <button
              type="button"
              className="ds-pay-btn-danger"
              onClick={() => dispatch({ type: 'CANCEL_PAYMENT' })}
            >
              {s.cancelPayment}
            </button>
          </>
        );

      case 'review':
        return (
          <>
            <span className="ds-pay-phone-tag">{copy.phonePracticeTag}</span>
            <div className="ds-pay-phone-card">
              <span className="ds-pay-direction-pill is-outgoing">
                <ArrowUpRight size={16} aria-hidden="true" />
                {s.directionOutgoing}
              </span>
              <span>{s.recipientLabel}: <strong>{recipientLabel}</strong></span>
              <p className="ds-pay-big-amount">{formatPaise(state.selectedAmountPaise, language)}</p>
            </div>
            <div className="ds-pay-coach-actions">
              <button
                type="button"
                data-action="edit-recipient"
                className="ds-pay-btn-secondary"
                onClick={() => dispatch({ type: 'EDIT_RECIPIENT' })}
              >
                {s.editRecipient}
              </button>
              <button
                type="button"
                data-action="edit-amount"
                className="ds-pay-btn-secondary"
                onClick={() => dispatch({ type: 'EDIT_AMOUNT' })}
              >
                {s.editAmount}
              </button>
            </div>
            <button
              type="button"
              data-action="continue-auth"
              className="ds-pay-btn-primary"
              onClick={() => dispatch({ type: 'GO_TO_AUTH' })}
            >
              {s.continueToAuth}
            </button>
            <button
              type="button"
              data-action="cancel-payment"
              className="ds-pay-btn-danger"
              onClick={() => dispatch({ type: 'CANCEL_PAYMENT' })}
            >
              {s.cancelPayment}
            </button>
          </>
        );

      case 'authorization_education':
        return (
          <>
            <span className="ds-pay-phone-tag">{copy.phonePracticeTag}</span>
            <div className="ds-pay-phone-card">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 800, color: '#0f766e' }}>
                <Lock size={16} aria-hidden="true" />
                {s.authNoPinNotice}
              </span>
              <p style={{ margin: 0, fontWeight: 700 }}>
                {AUTH_EDUCATION_QUESTION.prompts[language] || AUTH_EDUCATION_QUESTION.prompts.en}
              </p>
            </div>
            <div className="ds-pay-choice-list">
              {AUTH_EDUCATION_QUESTION.choices.map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  data-auth-choice={ch.id}
                  className="ds-pay-btn-secondary"
                  onClick={() => dispatch({ type: 'ANSWER_AUTH_QUESTION', choiceId: ch.id })}
                >
                  {ch.labels[language] || ch.labels.en}
                </button>
              ))}
            </div>
          </>
        );

      case 'ready_to_confirm':
        return (
          <>
            <span className="ds-pay-phone-tag">{copy.phonePracticeTag}</span>
            <div className="ds-pay-phone-card">
              <span className="ds-pay-direction-pill is-outgoing">
                <ArrowUpRight size={16} aria-hidden="true" />
                {s.directionOutgoing}
              </span>
              <span>{s.recipientLabel}: <strong>{recipientLabel}</strong></span>
              <p className="ds-pay-big-amount">{formatPaise(state.selectedAmountPaise, language)}</p>
            </div>
            <button
              type="button"
              data-action="confirm-payment"
              className="ds-pay-btn-primary"
              onClick={() => dispatch({ type: 'CONFIRM_PAYMENT' })}
            >
              {s.confirmPaymentBtn}
            </button>
            <button
              type="button"
              data-action="cancel-payment"
              className="ds-pay-btn-danger"
              onClick={() => dispatch({ type: 'CANCEL_PAYMENT' })}
            >
              {s.cancelPayment}
            </button>
          </>
        );

      case 'successful':
      case 'pending':
      case 'failed':
      case 'cancelled': {
        const lastTx = state.transactions[0];
        const Icon =
          state.status === 'successful'
            ? CheckCircle2
            : state.status === 'pending'
            ? Clock
            : XCircle;
        const color =
          state.status === 'successful'
            ? '#15803d'
            : state.status === 'pending'
            ? '#b45309'
            : '#b91c1c';
        return (
          <>
            <span className="ds-pay-phone-tag">{copy.phonePracticeTag}</span>
            <div className="ds-pay-receipt-banner">{s.receiptBanner}</div>
            <div className="ds-pay-phone-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color }}>
                <Icon size={24} aria-hidden="true" />
                <strong>{getTitle()}</strong>
              </div>
              {state.status !== 'cancelled' && (
                <>
                  <span>{s.recipientLabel}: <strong>{recipientLabel}</strong></span>
                  <p className="ds-pay-big-amount">{formatPaise(state.selectedAmountPaise, language)}</p>
                  {lastTx && (
                    <small>{s.referenceLabel}: {lastTx.reference}</small>
                  )}
                </>
              )}
              {state.status === 'pending' && <p style={{ margin: 0 }}>{s.pendingGuidance}</p>}
              {state.status === 'failed' && <p style={{ margin: 0 }}>{s.failedGuidance}</p>}
              {state.status === 'cancelled' && <p style={{ margin: 0 }}>{s.cancelledGuidance}</p>}
            </div>
            <button
              type="button"
              className="ds-pay-btn-secondary"
              onClick={() => dispatch({ type: 'OPEN_HISTORY' })}
            >
              <History size={18} aria-hidden="true" />
              <span>{copy.historyBtn}</span>
            </button>
          </>
        );
      }

      case 'decision':
      case 'fraud_response': {
        const scCopy = scenario.translations[language] || scenario.translations.en;
        return (
          <>
            <span className="ds-pay-phone-tag">{copy.phonePracticeTag}</span>
            <div className="ds-pay-phone-card">
              {state.status === 'fraud_response' && (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#b91c1c', fontWeight: 800 }}>
                  <ShieldAlert size={18} aria-hidden="true" />
                  {s.fraudTitle}
                </span>
              )}
              <p style={{ margin: 0, fontWeight: 700 }}>{scCopy.prompt}</p>
            </div>
            <div className="ds-pay-choice-list">
              {(scenario.decisionChoices || []).map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  data-decision={ch.id}
                  className="ds-pay-btn-secondary"
                  onClick={() => dispatch({ type: 'SELECT_DECISION', choiceId: ch.id })}
                >
                  {ch.labels[language] || ch.labels.en}
                </button>
              ))}
            </div>
          </>
        );
      }

      default:
        return null;
    }
  };

  return {
    screenId: state.showHistoryOverlay ? 'history' : state.status,
    simulationLabel: copy.phoneBrand,
    statusBadge: `${formatPaise(state.balancePaise, language)}`,
    title: getTitle(),
    backLabel: copy.phoneBackBtn,
    homeLabel: copy.phoneHomeBtn,
    content: renderBody(),
  };
}
