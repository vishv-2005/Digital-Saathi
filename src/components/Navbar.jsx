import React, { useRef, useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, Home, Sparkles, Shield, Users } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import LanguageSelector from './LanguageSelector';
import { getAdultCopy } from '../features/adults/adultPaths';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef(null);
  const { language, t } = useLanguage();

  const navItems = [
    { to: '/', label: t('nav.home'), icon: Home },
    { to: '/kids', label: t('nav.kids'), icon: Sparkles },
    { to: '/adults', label: getAdultCopy(language).name, icon: Shield },
    { to: '/elderly', label: t('nav.elderly'), icon: Users },
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className="site-header"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && menuOpen) {
          closeMenu();
          menuButton.current?.focus();
        }
      }}
    >
      <a href="#main-content" className="skip-link">
        {t('nav.skipToContent')}
      </a>

      <div className="site-navbar">
        <div className="container navbar-inner">
          <Link to="/" id="site-brand" className="navbar-brand" onClick={closeMenu}>
            <img
              src={`${import.meta.env.BASE_URL}images/logo/saathi-book.png`}
              alt=""
              width="40"
              height="40"
              className="navbar-logo-img"
            />
            <div className="navbar-brand-text">
              <span className="navbar-title">{t('brand.name')}</span>
              <span className="navbar-subtitle">{t('brand.subtitle')}</span>
            </div>
          </Link>

          <nav className="navbar-right" aria-label={t('nav.navigationLabel')}>
            <ul className="navbar-links">
              {navItems.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `nav-link-item ${isActive ? 'active' : ''}`
                    }
                  >
                    <span>{item.label}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <LanguageSelector id="header-language" />
          <button
            type="button"
            ref={menuButton}
            className="navbar-menu-btn"
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? t('nav.menuClose') : t('nav.menuOpen')}
          >
            {menuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div className={`mobile-drawer ${menuOpen ? 'open' : ''}`}>
        <nav id="mobile-navigation" aria-label={t('nav.navigationLabel')}>
          <ul className="mobile-nav-links">
            {navItems.map((item) => {
              const IconComp = item.icon;
              return (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      `nav-link-item ${isActive ? 'active' : ''}`
                    }
                  >
                    <IconComp size={18} aria-hidden="true" />
                    <span>{item.label}</span>
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
