import React, { createContext, useContext, useState, useEffect } from 'react';
import { getStoredItem, setStoredItem } from '../utils/storage';
import { translations } from '../data/translations';

const LanguageContext = createContext(null);

export const SUPPORTED_LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिंदी' },
  { code: 'gu', label: 'ગુજરાતી' },
];

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    const saved = getStoredItem('language', 'en');
    return ['en', 'hi', 'gu'].includes(saved) ? saved : 'en';
  });

  useEffect(() => {
    setStoredItem('language', language);
    document.documentElement.lang = language;
  }, [language]);

  const t = (path, fallbackText = '') => {
    const resolve = (obj, keys) => {
      let current = obj;
      for (const k of keys) {
        if (current && typeof current === 'object' && k in current) {
          current = current[k];
        } else {
          return undefined;
        }
      }
      return current;
    };

    const keys = path.split('.');
    const localized = resolve(translations[language], keys);
    if (localized !== undefined) return localized;

    const englishFallback = resolve(translations.en, keys);
    if (englishFallback !== undefined) return englishFallback;

    return fallbackText || path;
  };

  return React.createElement(
    LanguageContext.Provider,
    { value: { language, setLanguage, t } },
    children
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return ctx;
}
