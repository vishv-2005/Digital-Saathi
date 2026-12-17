import React, { createContext, useContext, useState, useEffect } from 'react';
import { useMatch } from 'react-router-dom';
import { getStoredItem, setStoredItem } from '../utils/storage';

const AccessibilityContext = createContext(null);

export function AccessibilityProvider({ children }) {
  const inGuide = Boolean(useMatch('/elderly/*'));
  const [textSize, setTextSize] = useState(() => {
    const savedSize = getStoredItem('text_size', null);
    if (['normal', 'large', 'xlarge'].includes(savedSize)) return savedSize;
    const legacyLarge = getStoredItem('large_text', false);
    return legacyLarge ? 'large' : 'normal';
  });

  const [highContrast, setHighContrast] = useState(() =>
    Boolean(getStoredItem('high_contrast', false))
  );

  const [simplifiedNav, setSimplifiedNav] = useState(() =>
    Boolean(getStoredItem('simplified_nav', false))
  );

  useEffect(() => {
    setStoredItem('text_size', textSize);
    setStoredItem('large_text', textSize !== 'normal');
    const root = document.documentElement;
    root.classList.remove('large-text', 'xlarge-text', 'text-scale-lg');
    if (!inGuide) return;
    if (textSize === 'large') root.classList.add('large-text', 'text-scale-lg');
    if (textSize === 'xlarge') root.classList.add('xlarge-text', 'text-scale-lg');
  }, [textSize, inGuide]);

  useEffect(() => {
    setStoredItem('high_contrast', highContrast);
    document.documentElement.classList.toggle('high-contrast', highContrast);
  }, [highContrast]);

  useEffect(() => {
    setStoredItem('simplified_nav', simplifiedNav);
    document.documentElement.classList.toggle('simplified-nav', simplifiedNav);
    document.documentElement.classList.toggle('simple-view', simplifiedNav);
  }, [simplifiedNav]);

  const cycleTextSize = () => {
    setTextSize((prev) =>
      prev === 'normal' ? 'large' : prev === 'large' ? 'xlarge' : 'normal'
    );
  };

  return React.createElement(
    AccessibilityContext.Provider,
    {
      value: {
        textSize,
        setTextSize,
        cycleTextSize,
        largeText: textSize !== 'normal',
        highContrast,
        setHighContrast,
        toggleHighContrast: () => setHighContrast((prev) => !prev),
        simplifiedNav,
        setSimplifiedNav,
        toggleSimplifiedNav: () => setSimplifiedNav((prev) => !prev),
      },
    },
    children
  );
}

export function useAccessibility() {
  const ctx = useContext(AccessibilityContext);
  if (!ctx) {
    throw new Error('useAccessibility must be used within AccessibilityProvider');
  }
  return ctx;
}
