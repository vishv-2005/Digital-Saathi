import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { SmsChecker } from '../features/cyber-safety/sms-checker';

const BACK_LABEL = {
  en: 'Back to Home',
  hi: 'होम पर वापस जाएं',
  gu: 'હોમ પર પાછા જાઓ',
};

export default function SmsSuraksha() {
  const { language } = useLanguage();

  return (
    <main id="main-content" tabIndex={-1} className="sms-suraksha-page">
      <div className="container">
        <div style={{ marginBottom: '1rem' }}>
          <Link
            to="/"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              fontWeight: 700,
              color: 'var(--ds-teal)',
            }}
          >
            <ArrowLeft size={18} aria-hidden="true" />
            <span>{BACK_LABEL[language] || BACK_LABEL.en}</span>
          </Link>
        </div>
        <SmsChecker audience="general" headingLevel="h1" />
      </div>
    </main>
  );
}
