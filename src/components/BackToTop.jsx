import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 360);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      className="back-to-top-btn"
      onClick={() => {
        document.getElementById('site-brand')?.focus({ preventScroll: true });
        window.scrollTo({ top: 0 });
      }}
    >
      <ArrowUp size={18} aria-hidden="true" />
      <span>{t('backToTop')}</span>
    </button>
  );
}
