import React from 'react';
import { CheckCircle2, AlertCircle, Info } from 'lucide-react';

export default function GameFeedback({ type = 'info', title, explanation, tip }) {
  const IconComp =
    type === 'success' ? CheckCircle2 : type === 'danger' ? AlertCircle : Info;

  return (
    <div className={`feedback-banner ${type}`} role="status" aria-live="polite">
      <IconComp size={24} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
      <div>
        {title && <strong style={{ display: 'block', marginBottom: 4 }}>{title}</strong>}
        {explanation && <p style={{ margin: 0 }}>{explanation}</p>}
        {tip && (
          <p style={{ margin: '8px 0 0', fontWeight: 700 }}>
            {tip}
          </p>
        )}
      </div>
    </div>
  );
}
