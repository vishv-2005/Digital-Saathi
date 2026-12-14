import React, { useState, useRef, useEffect } from 'react';
import { QrCode, PhoneOff, MessageCircle, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import UpiSafetySimulator from './UpiSafetySimulator';
import ScamCallSmsSimulator from './ScamCallSmsSimulator';
import WhatsAppPracticeSimulator from './WhatsAppPracticeSimulator';

export default function ElderlyPracticeLab({
  completedSimulators,
  onCompleteSimulator,
  onBeforeLeaveTab,
  requestedTab,
}) {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState('upi-safety');
  const tabRefs = useRef([]);
  const previousTabRef = useRef('upi-safety');

  useEffect(() => {
    const prevTab = previousTabRef.current;
    if (prevTab !== activeTab && onBeforeLeaveTab) {
      onBeforeLeaveTab(prevTab);
    }
    previousTabRef.current = activeTab;
  }, [activeTab, onBeforeLeaveTab]);

  useEffect(() => {
    if (requestedTab === 'scam-triage') setActiveTab(requestedTab);
  }, [requestedTab]);

  const tabs = [
    { id: 'upi-safety', label: t('elderly.practiceSection.tabs.upi'), icon: QrCode },
    { id: 'scam-triage', label: t('elderly.practiceSection.tabs.scam'), icon: PhoneOff },
    { id: 'whatsapp-practice', label: t('elderly.practiceSection.tabs.whatsapp'), icon: MessageCircle },
  ];

  const handleTabKeyDown = (event, idx) => {
    const count = tabs.length;
    let nextIdx = null;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIdx = (idx + 1) % count;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIdx = (idx - 1 + count) % count;
    } else if (event.key === 'Home') {
      nextIdx = 0;
    } else if (event.key === 'End') {
      nextIdx = count - 1;
    }
    if (nextIdx !== null) {
      event.preventDefault();
      setActiveTab(tabs[nextIdx].id);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <section id="elderly-practice" className="elderly-section elderly-section-alt">
      <div className="container">
        <div className="elderly-section-header">
          <div>
            <h2 className="elderly-section-title">{t('elderly.practiceSection.title')}</h2>
            <p className="elderly-section-desc">{t('elderly.practiceSection.subtitle')}</p>
          </div>
        </div>

        <div className="elderly-practice-banner" role="note">
          <span className="elderly-practice-badge">
            <ShieldCheck size={16} aria-hidden="true" />
            {t('elderly.practiceSection.modeBadge')}
          </span>
          <span style={{ flex: 1, fontWeight: 600 }}>{t('elderly.practiceSection.modeNote')}</span>
        </div>

        <div className="elderly-sim-tabs" role="tablist" aria-label={t('elderly.practiceSection.title')}>
          {tabs.map((tab, idx) => {
            const IconComp = tab.icon;
            const isActive = activeTab === tab.id;
            const isDone = completedSimulators.includes(tab.id);
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                id={`elderly-sim-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`elderly-sim-panel-${tab.id}`}
                tabIndex={isActive ? 0 : -1}
                className={`elderly-sim-tab-btn ${isActive ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
              >
                <IconComp size={19} aria-hidden="true" />
                <span>{tab.label}</span>
                {isDone && (
                  <CheckCircle2
                    size={18}
                    color={isActive ? '#ffffff' : '#15803d'}
                    aria-label={t('elderly.practiceSection.completedLabel')}
                  />
                )}
              </button>
            );
          })}
        </div>

        <div
          id="elderly-sim-panel-upi-safety"
          role="tabpanel"
          aria-labelledby="elderly-sim-tab-upi-safety"
          hidden={activeTab !== 'upi-safety'}
        >
          <UpiSafetySimulator onCompleteSimulator={onCompleteSimulator} />
        </div>

        <div
          id="elderly-sim-panel-scam-triage"
          role="tabpanel"
          aria-labelledby="elderly-sim-tab-scam-triage"
          hidden={activeTab !== 'scam-triage'}
        >
          <ScamCallSmsSimulator onCompleteSimulator={onCompleteSimulator} />
        </div>

        <div
          id="elderly-sim-panel-whatsapp-practice"
          role="tabpanel"
          aria-labelledby="elderly-sim-tab-whatsapp-practice"
          hidden={activeTab !== 'whatsapp-practice'}
        >
          <WhatsAppPracticeSimulator onCompleteSimulator={onCompleteSimulator} />
        </div>
      </div>
    </section>
  );
}
