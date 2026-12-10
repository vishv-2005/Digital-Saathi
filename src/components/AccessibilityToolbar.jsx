import React from 'react';
import { Type } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';

export default function AccessibilityToolbar({ largeText, onToggleLargeText }) {
  const { t } = useLanguage();

  return (
    <div className="a11y-toolbar">
      <button
        type="button"
        className={`a11y-btn ${largeText ? 'active' : ''}`}
        onClick={onToggleLargeText}
        aria-pressed={largeText}
        aria-label={largeText ? t('nav.normalText') : t('nav.largerText')}
      >
        <Type size={16} aria-hidden="true" />
        <span>{largeText ? t('nav.normalText') : t('nav.largerText')}</span>
      </button>
    </div>
  );
}
