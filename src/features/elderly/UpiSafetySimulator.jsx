import React from 'react';
import { QrCode } from 'lucide-react';
import { UPI_SIMULATOR_SCENARIOS } from './elderlyData';
import ScenarioTriageCard from './ScenarioTriageCard';

export default function UpiSafetySimulator({ onCompleteSimulator }) {
  return (
    <ScenarioTriageCard
      scenarios={UPI_SIMULATOR_SCENARIOS}
      simulatorId="upi-safety"
      onCompleteSimulator={onCompleteSimulator}
      getPromptText={(copy) => copy.prompt}
      renderCardHeader={(copy) => (
        <div className="elderly-mock-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <QrCode size={22} color="#0f766e" aria-hidden="true" />
            <div>
              <strong style={{ display: 'block', color: 'var(--ds-navy)' }}>{copy.sender}</strong>
              <span style={{ fontSize: '0.88rem', color: 'var(--ds-text-muted)' }}>
                {copy.badge}
              </span>
            </div>
          </div>
          <span
            style={{
              padding: '6px 14px',
              borderRadius: 9999,
              background: '#dcfce7',
              color: '#14532d',
              fontWeight: 800,
            }}
          >
            {copy.amount}
          </span>
        </div>
      )}
    />
  );
}
