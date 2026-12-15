import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Lock, MessageSquareWarning, CreditCard, Briefcase, ArrowLeft, Hammer } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';

const CATEGORY_ICONS = [Lock, MessageSquareWarning, CreditCard, Briefcase];

export default function WomenPlaceholder() {
  const { t } = useLanguage();
  const categories = t('women.categories');

  return (
    <div className="women-page">
      <section className="women-hero">
        <div className="container women-hero-grid">
          <div>
            <span className="home-hero-pill">
              <Shield size={16} aria-hidden="true" />
              {t('women.badge')}
            </span>
            <h1 className="home-hero-title">{t('women.title')}</h1>
            <p className="home-hero-subtitle">{t('women.subtitle')}</p>
            <Link to="/" className="btn btn-outline-light">
              <ArrowLeft size={17} aria-hidden="true" />
              <span>{t('women.backHome')}</span>
            </Link>
          </div>

          <div className="women-emblem-card">
            <img
              src={`${import.meta.env.BASE_URL}images/women/women-emblem.svg`}
              alt="Women digital safety and confidence emblem"
            />
            <strong>{t('brand.name')} — {t('nav.women')}</strong>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          <div className="women-status-box" role="status">
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
              <Hammer size={26} color="#7e22ce" aria-hidden="true" />
              <h2 style={{ margin: 0, color: '#581c87', fontSize: '1.45rem' }}>
                {t('women.noticeTitle')}
              </h2>
            </div>
            <p style={{ margin: 0, color: '#4c1d95', fontSize: '1.02rem' }}>
              {t('women.noticeDesc')}
            </p>
          </div>

          <h2 className="section-title" style={{ marginBottom: 22, fontSize: '1.65rem' }}>
            {t('women.categoriesTitle')}
          </h2>

          <div className="placeholder-categories-grid">
            {Array.isArray(categories) &&
              categories.map((cat, idx) => {
                const IconComp = CATEGORY_ICONS[idx % CATEGORY_ICONS.length];
                return (
                  <article key={idx} className="women-cat-card">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                      <IconComp size={22} color="#7e22ce" aria-hidden="true" />
                      <h3 style={{ margin: 0, color: 'var(--ds-navy)' }}>{cat.title}</h3>
                    </div>
                    <p style={{ margin: 0, color: 'var(--ds-text-muted)' }}>{cat.desc}</p>
                  </article>
                );
              })}
          </div>
        </div>
      </section>
    </div>
  );
}
