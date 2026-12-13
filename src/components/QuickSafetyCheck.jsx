import React, { useState } from 'react';
import { CheckCircle2, AlertTriangle, MessageSquareWarning } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';

const WIDGET_COPY = {
  en: {
    eyebrow: 'Would you trust this message?',
    sender: 'Practice SMS · +91 98XXX XXXXX',
    message: '“Your KYC is expired! Click bit.ly/verify-now within 10 mins to avoid account block.”',
    safeBtn: "It's Safe",
    scamBtn: "It's a Scam",
    scamFeedback: 'Correct — urgent deadlines and shortened links (bit.ly) are classic phishing tricks. Never tap them.',
    safeFeedback: 'Careful — urgent KYC threats and shortened links (bit.ly) are strong signs of a phishing scam.',
  },
  hi: {
    eyebrow: 'क्या आप इस संदेश पर भरोसा करेंगे?',
    sender: 'अभ्यास का संदेश · +91 98XXX XXXXX',
    message: '“आपका KYC समाप्त हो गया है! खाता बंद होने से बचाने के लिए 10 मिनट में bit.ly/verify-now पर क्लिक करें।”',
    safeBtn: 'यह सुरक्षित है',
    scamBtn: 'यह स्कैम है',
    scamFeedback: 'सही जवाब — जल्दबाज़ी की धमकी और छोटे लिंक (bit.ly) फ़िशिंग धोखाधड़ी के संकेत हैं। इन पर कभी क्लिक न करें।',
    safeFeedback: 'सावधान — KYC बंद होने का डर और छोटे लिंक (bit.ly) फ़िशिंग स्कैम के स्पष्ट संकेत हैं।',
  },
  gu: {
    eyebrow: 'શું તમે આ સંદેશ પર ભરોસો કરશો?',
    sender: 'પ્રેક્ટિસ માટેનો સંદેશ · +91 98XXX XXXXX',
    message: '“તમારું KYC સમાપ્ત થઈ ગયું છે! ખાતું બંધ થતું બચાવવા 10 મિનિટમાં bit.ly/verify-now પર ક્લિક કરો.”',
    safeBtn: 'આ સુરક્ષિત છે',
    scamBtn: 'આ સ્કેમ છે',
    scamFeedback: 'સાચો જવાબ — ઉતાવળની ધમકી અને ટૂંકી લિંક (bit.ly) ફિશિંગ છેતરપિંડીની નિશાની છે. તેના પર ક્યારેય ક્લિક ન કરો.',
    safeFeedback: 'સાવધાન — KYC બંધ થવાનો ડર અને ટૂંકી લિંક (bit.ly) ફિશિંગ સ્કેમના સ્પષ્ટ સંકેત છે.',
  },
};

export default function QuickSafetyCheck() {
  const { language } = useLanguage();
  const [choice, setChoice] = useState(null);
  const copy = WIDGET_COPY[language] || WIDGET_COPY.en;

  return (
    <aside className="qsc-card" aria-label={copy.eyebrow}>
      <div className="qsc-header">
        <MessageSquareWarning size={18} strokeWidth={1.75} aria-hidden="true" />
        <h2>{copy.eyebrow}</h2>
      </div>

      <div className="qsc-mock-sms">
        <div className="qsc-sender">{copy.sender}</div>
        <p className="qsc-message">{copy.message}</p>
      </div>

      <div className="qsc-actions">
        <button
          type="button"
          className={`qsc-btn ${choice === 'safe' ? 'is-selected-warn' : ''}`}
          aria-pressed={choice === 'safe'}
          onClick={() => setChoice('safe')}
        >
          {copy.safeBtn}
        </button>
        <button
          type="button"
          className={`qsc-btn qsc-btn-scam ${choice === 'scam' ? 'is-selected-ok' : ''}`}
          aria-pressed={choice === 'scam'}
          onClick={() => setChoice('scam')}
        >
          {copy.scamBtn}
        </button>
      </div>

      <div role="status">
        {choice && (
          <div
            className={`qsc-feedback ${choice === 'scam' ? 'is-ok' : 'is-warn'}`}
          >
            {choice === 'scam' ? (
              <CheckCircle2 size={18} strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <AlertTriangle size={18} strokeWidth={1.75} aria-hidden="true" />
            )}
          <span>{choice === 'scam' ? copy.scamFeedback : copy.safeFeedback}</span>
        </div>
      )}
      </div>
    </aside>
  );
}
