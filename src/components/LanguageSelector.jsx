import React from 'react';
import { Globe } from 'lucide-react';
import { SUPPORTED_LANGUAGES, useLanguage } from '../hooks/useLanguage';

export default function LanguageSelector({ id = 'lang-select' }) {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div className="lang-selector">
      <Globe size={17} className="lang-selector-icon" aria-hidden="true" />
      <label htmlFor={id} className="sr-only" style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0,0,0,0)' }}>
        {t('nav.languageLabel')}
      </label>
      <select
        id={id}
        name="language"
        className="lang-select"
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
        aria-label={t('nav.languageLabel')}
      >
        {SUPPORTED_LANGUAGES.map((lang) => (
          <option key={lang.code} lang={lang.code} value={lang.code}>
            {lang.label}
          </option>
        ))}
      </select>
    </div>
  );
}
