import React from 'react';
import { Link } from 'react-router-dom';
import { Users, Smartphone, CreditCard, PhoneOff, HeartHandshake, ArrowLeft, Hammer } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';

const CATEGORY_ICONS = [Smartphone, CreditCard, PhoneOff, HeartHandshake];

export default function ElderlyPlaceholder() {
  const { t } = useLanguage();
  const categories = t('elderly.categories');

  return (
    <div className="elderly-page">
      <section className="elderly-hero">
        <div className="container elderly-hero-grid">
          <div>
            <span className="home-hero-pill">
              <Users size={16} aria-hidden="true" />
              {t('elderly.badge')}
            </span>
            <h1 className="home-hero-title">{t('elderly.title')}</h1>
            <p className="home-hero-subtitle">{t('elderly.subtitle')}</p>
            <Link to="/" className="btn btn-outline-light">
              <ArrowLeft size={17} aria-hidden="true" />
              <span>{t('elderly.backHome')}</span>
            </Link>
          </div>

          <div className="elderly-emblem-card">
            <img
              src={`${import.meta.env.BASE_URL}images/elderly/elderly-emblem.svg`}
              alt="Elderly people technology made easy emblem"
            />
            <strong>{t('brand.name')} — {t('nav.elderly')}</strong>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          <div className="elderly-status-box" role="status">
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
              <Hammer size={26} color="#15803d" aria-hidden="true" />
              <h2 style={{ margin: 0, color: '#14532d', fontSize: '1.45rem' }}>
                {t('elderly.noticeTitle')}
              </h2>
            </div>
            <p style={{ margin: 0, color: '#166534', fontSize: '1.02rem' }}>
              {t('elderly.noticeDesc')}
            </p>
          </div>

          <h2 className="section-title" style={{ marginBottom: 22, fontSize: '1.65rem' }}>
            {t('elderly.categoriesTitle')}
          </h2>

          <div className="placeholder-categories-grid">
            {Array.isArray(categories) &&
              categories.map((cat, idx) => {
                const IconComp = CATEGORY_ICONS[idx % CATEGORY_ICONS.length];
                return (
                  <article key={idx} className="elderly-cat-card">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                      <IconComp size={22} color="#0f766e" aria-hidden="true" />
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
