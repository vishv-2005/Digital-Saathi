import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">
              <img
                src="/images/logo/digital-saathi-logo.svg"
                alt=""
                width="40"
                height="40"
                style={{ borderRadius: '10px' }}
              />
              <div>
                <h3>{t('brand.name')}</h3>
                <span className="footer-brand-sub">{t('brand.subtitle')}</span>
              </div>
            </div>
            <p className="footer-desc">{t('home.aboutDesc')}</p>
          </div>

          <div>
            <h4 className="footer-heading">{t('footer.quickLinks')}</h4>
            <ul className="footer-links">
              <li><Link to="/">{t('nav.home')}</Link></li>
              <li><Link to="/kids">{t('nav.kids')}</Link></li>
              <li><Link to="/women">{t('nav.women')}</Link></li>
              <li><Link to="/elderly">{t('nav.elderly')}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">{t('footer.projectInfo')}</h4>
            <div className="footer-exhibition-card">
              <p><strong>{t('brand.exhibition')}</strong></p>
              <p>{t('brand.university')}</p>
              <p className="footer-safety-note">
                <ShieldCheck size={16} aria-hidden="true" />
                <span>{t('brand.safetyNote')}</span>
              </p>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>{t('brand.copyright')}</span>
        </div>
      </div>
    </footer>
  );
}
