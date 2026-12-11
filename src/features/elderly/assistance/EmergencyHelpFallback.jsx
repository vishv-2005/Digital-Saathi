import React from 'react';
import { PhoneCall, ShieldAlert } from 'lucide-react';
import { OFFICIAL_HELPLINES } from './assistanceSources';
import { getAssistanceCopy } from './assistanceTranslations';

/**
 * Lightweight, zero-lazy-dependency emergency fallback & React ErrorBoundary.
 * Ensures 112, 1930, cybercrime.gov.in, and bank-contact guidance stay visible even if chunks fail.
 */
export function EmergencyHelpFallbackCard({ language = 'en' }) {
  const copy = getAssistanceCopy(language);
  return (
    <div className="ds-help-urgent-bar" role="region" aria-label={copy.urgentTitle}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
        <span className="ds-help-badge-real">
          <ShieldAlert size={15} aria-hidden="true" />
          {copy.realHelpBadge}
        </span>
        <strong style={{ color: '#7f1d1d', fontSize: '1.08rem' }}>{copy.urgentTitle}</strong>
      </div>
      <div className="ds-help-urgent-numbers">
        <span className="ds-help-num-pill">
          <PhoneCall size={18} aria-hidden="true" />
          <span>{OFFICIAL_HELPLINES.emergency112} — {copy.urgentPhysical}</span>
        </span>
        <span className="ds-help-num-pill">
          <PhoneCall size={18} aria-hidden="true" />
          <span>{OFFICIAL_HELPLINES.cyberFraud1930} — {copy.urgentFraud}</span>
        </span>
      </div>
      <p style={{ margin: 0, fontWeight: 700, color: '#7f1d1d' }}>
        Official Portal: https://cybercrime.gov.in/ · {copy.urgentNoSubmitNote}
      </p>
    </div>
  );
}

export class AssistanceErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="container" style={{ paddingBlock: 24 }}>
          <EmergencyHelpFallbackCard language={this.props.language || 'en'} />
        </div>
      );
    }
    return this.props.children;
  }
}
