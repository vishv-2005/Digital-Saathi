import React from 'react';
import { PhoneIncoming, MessageSquareWarning } from 'lucide-react';
import { SCAM_CALL_SMS_SCENARIOS } from './elderlyData';
import ScenarioTriageCard from './ScenarioTriageCard';

export default function ScamCallSmsSimulator({ onCompleteSimulator }) {
  return (
    <ScenarioTriageCard
      scenarios={SCAM_CALL_SMS_SCENARIOS}
      simulatorId="scam-triage"
      onCompleteSimulator={onCompleteSimulator}
      getPromptText={(copy) => copy.message}
      renderCardHeader={(copy, scenario) => {
        const IconComp = scenario.kind === 'call' ? PhoneIncoming : MessageSquareWarning;
        return (
          <div className="elderly-mock-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <IconComp size={22} color="#b91c1c" aria-hidden="true" />
              <div>
                <strong style={{ display: 'block', color: 'var(--ds-navy)' }}>{copy.header}</strong>
                <span style={{ fontSize: '0.88rem', color: 'var(--ds-text-muted)' }}>
                  {copy.sender}
                </span>
              </div>
            </div>
          </div>
        );
      }}
    />
  );
}
