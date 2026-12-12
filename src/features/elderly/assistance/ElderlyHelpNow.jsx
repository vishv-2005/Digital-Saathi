import React, { useState } from 'react';
import { CheckSquare, Printer, RotateCcw, ShieldAlert, Smartphone, Square } from 'lucide-react';
import { useLanguage } from '../../../hooks/useLanguage';
import SpeechButton from '../../../components/SpeechButton';
import { ASSISTANCE_SOURCES } from './assistanceSources';
import { getAssistanceCopy } from './assistanceTranslations';
import { INCIDENT_CATEGORIES, routeIncident } from './incidentRouting';
import { EmergencyHelpFallbackCard } from './EmergencyHelpFallback';
import OfficialResourceLink from './OfficialResourceLink';
import './assistance.css';

const SOURCE_MAP = new Map(ASSISTANCE_SOURCES.map((s) => [s.sourceId, s]));

export default function ElderlyHelpNow() {
  const { language } = useLanguage();
  const copy = getAssistanceCopy(language);

  // Ephemeral in-memory incident state — NEVER persisted to localStorage or URL
  const [incidentId, setIncidentId] = useState('not-sure');
  const [physicalDanger, setPhysicalDanger] = useState('no');
  const [financialLoss, setFinancialLoss] = useState('unsure');
  const [deviceType, setDeviceType] = useState('not_sure');
  const [checkedActions, setCheckedActions] = useState({});

  const plan = routeIncident({
    incidentId,
    financialLoss,
    immediatePhysicalDanger: physicalDanger,
    deviceType,
  });

  const toggleAction = (actionId) => {
    setCheckedActions((prev) => ({ ...prev, [actionId]: !prev[actionId] }));
  };

  const clearSelection = () => {
    setIncidentId('not-sure');
    setPhysicalDanger('no');
    setFinancialLoss('unsure');
    setDeviceType('not_sure');
    setCheckedActions({});
  };

  const speechSummary = [
    copy.urgentPhysical,
    copy.urgentFraud,
    copy.actionPlanTitle,
    ...plan.immediateActions.map((id) => copy.actions[id]).filter(Boolean),
  ].join('. ');

  return (
    <section
      id="elderly-help"
      className="elderly-section ds-help-section"
      aria-labelledby="elderly-help-now-title"
    >
      <div className="container">
        <div className="elderly-section-header">
          <div>
            <h2 id="elderly-help-now-title" className="elderly-section-title">
              {copy.helpNowTitle}
            </h2>
            <p className="elderly-section-desc">{copy.helpNowSubtitle}</p>
          </div>
          <SpeechButton text={speechSummary} />
        </div>

        <EmergencyHelpFallbackCard language={language} />

        {/* Immediate Safety & Financial Toggles */}
        <div className="ds-help-card">
          <div>
            <strong style={{ display: 'block', marginBottom: 8 }}>{copy.physicalDangerToggle}</strong>
            <div className="ds-help-actions" role="group" aria-label={copy.physicalDangerToggle}>
              {['yes', 'no'].map((val) => (
                <button
                  key={val}
                  type="button"
                  data-help-danger={val}
                  aria-pressed={physicalDanger === val}
                  className="ds-help-btn-secondary"
                  onClick={() => setPhysicalDanger(val)}
                >
                  {val === 'yes' ? copy.yesLabel : copy.noLabel}
                </button>
              ))}
            </div>
          </div>

          <div>
            <strong style={{ display: 'block', marginBottom: 8 }}>{copy.financialLossToggle}</strong>
            <div className="ds-help-actions" role="group" aria-label={copy.financialLossToggle}>
              {['yes', 'no', 'unsure'].map((val) => (
                <button
                  key={val}
                  type="button"
                  data-help-loss={val}
                  aria-pressed={financialLoss === val}
                  className="ds-help-btn-secondary"
                  onClick={() => setFinancialLoss(val)}
                >
                  {val === 'yes' ? copy.yesLabel : val === 'no' ? copy.noLabel : copy.unsureLabel}
                </button>
              ))}
            </div>
          </div>

          <div className="ds-help-grid" role="group" aria-label={copy.helpNowTitle}>
            {INCIDENT_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                data-help-incident={cat.id}
                aria-pressed={incidentId === cat.id}
                className="ds-help-btn-secondary"
                onClick={() => setIncidentId(cat.id)}
              >
                {cat.labels[language] || cat.labels.en}
              </button>
            ))}
          </div>

          {incidentId === 'lost-phone' && (
            <div>
              <strong style={{ display: 'block', marginBottom: 8 }}>
                <Smartphone size={18} aria-hidden="true" /> {copy.deviceTypeTitle}
              </strong>
              <div className="ds-help-actions" role="group" aria-label={copy.deviceTypeTitle}>
                {['android', 'iphone', 'not_sure'].map((dev) => (
                  <button
                    key={dev}
                    type="button"
                    data-help-device={dev}
                    aria-pressed={deviceType === dev}
                    className="ds-help-btn-secondary"
                    onClick={() => setDeviceType(dev)}
                  >
                    {copy.devices[dev]}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Deterministic Action Plan */}
        <div className="ds-help-card">
          <h3 style={{ margin: 0, fontSize: '1.25rem' }}>{copy.actionPlanTitle}</h3>
          {plan.safetyWarnings.map((wId) => (
            <div key={wId} className="ds-help-warning-box" role="note">
              <ShieldAlert size={18} aria-hidden="true" style={{ verticalAlign: 'text-bottom', marginRight: 6 }} />
              {copy.warnings[wId]}
            </div>
          ))}

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {plan.immediateActions.map((actId) => {
              const checked = Boolean(checkedActions[actId]);
              return (
                <button
                  key={actId}
                  type="button"
                  aria-pressed={checked}
                  className="ds-help-btn-secondary"
                  onClick={() => toggleAction(actId)}
                >
                  {checked ? <CheckSquare size={20} aria-hidden="true" /> : <Square size={20} aria-hidden="true" />}
                  <span>{copy.actions[actId]}</span>
                </button>
              );
            })}
          </div>

          {plan.followUpActions.length > 0 && (
            <>
              <h4 style={{ margin: '8px 0 0', fontSize: '1.08rem' }}>{copy.followUpTitle}</h4>
              <ul style={{ margin: 0, paddingLeft: 20, display: 'grid', gap: 6 }}>
                {plan.followUpActions.map((actId) => (
                  <li key={actId} style={{ fontWeight: 600 }}>{copy.actions[actId]}</li>
                ))}
              </ul>
            </>
          )}

          <h4 style={{ margin: '8px 0 0', fontSize: '1.08rem' }}>{copy.officialLinksTitle}</h4>
          <div className="ds-help-actions">
            {plan.relevantOfficialResourceIds.map((resId) => (
              <OfficialResourceLink
                key={resId}
                resource={SOURCE_MAP.get(resId)}
                externalLabel={copy.externalNotice}
              />
            ))}
          </div>

          <div className="ds-help-actions">
            <button
              type="button"
              data-help-action="clear"
              className="ds-help-btn-secondary"
              onClick={clearSelection}
            >
              <RotateCcw size={18} aria-hidden="true" />
              <span>{copy.clearSessionBtn}</span>
            </button>
            <button
              type="button"
              data-help-action="print"
              className="ds-help-btn-secondary"
              onClick={() => {
                if (typeof window !== 'undefined' && window.print) window.print();
              }}
            >
              <Printer size={18} aria-hidden="true" />
              <span>{copy.printCardBtn}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
