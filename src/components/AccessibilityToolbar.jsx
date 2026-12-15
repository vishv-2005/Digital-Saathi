import React from 'react';
import { Type, Contrast, Compass } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { useAccessibility } from '../hooks/useAccessibility';

export function ElderlyTextSize() {
  const { t } = useLanguage();
  const { textSize, cycleTextSize, largeText } = useAccessibility();
  const textSizeLabel =
    textSize === 'normal'
      ? t('nav.largerText')
      : textSize === 'large'
      ? t('nav.extraLargeText', 'Extra Large Text')
      : t('nav.normalText');

  return (
      <button
        type="button"
        className={`a11y-btn ${largeText ? 'active' : ''}`}
        onClick={cycleTextSize}
        aria-label={textSizeLabel}
        title={textSizeLabel}
      >
        <Type size={16} aria-hidden="true" />
        <span>{textSizeLabel}</span>
      </button>
  );
}

export default function AccessibilityToolbar() {
  const { t } = useLanguage();
  const {
    highContrast,
    toggleHighContrast,
    simplifiedNav,
    toggleSimplifiedNav,
  } = useAccessibility();

  return (
    <div className="a11y-toolbar" role="group" aria-label={t('nav.accessibilityGroup', 'Accessibility controls')}>
      <button
        type="button"
        className={`a11y-btn ${highContrast ? 'active' : ''}`}
        onClick={toggleHighContrast}
        aria-pressed={highContrast}
        aria-label={t('nav.highContrast', 'High Contrast')}
        title={t('nav.highContrast', 'High Contrast')}
      >
        <Contrast size={16} aria-hidden="true" />
        <span className="a11y-btn-hide-sm">{t('nav.highContrast', 'High Contrast')}</span>
      </button>

      <button
        type="button"
        className={`a11y-btn ${simplifiedNav ? 'active' : ''}`}
        onClick={toggleSimplifiedNav}
        aria-pressed={simplifiedNav}
        aria-label={t('nav.simplifiedView', 'Simple View')}
        title={t('nav.simplifiedView', 'Simple View')}
      >
        <Compass size={16} aria-hidden="true" />
        <span className="a11y-btn-hide-sm">{t('nav.simplifiedView', 'Simple View')}</span>
      </button>
    </div>
  );
}
