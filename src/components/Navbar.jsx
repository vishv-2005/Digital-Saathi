import React, { useRef, useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, Home, Sparkles, Shield, Users } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import LanguageSelector from './LanguageSelector';
import AccessibilityToolbar from './AccessibilityToolbar';

export default function Navbar({ largeText, onToggleLargeText }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef(null);
  const { t } = useLanguage();

  const navItems = [
    { to: '/', label: t('nav.home'), icon: Home, activeClass: '' },
    { to: '/kids', label: t('nav.kids'), icon: Sparkles, activeClass: 'kids-active' },
    { to: '/women', label: t('nav.women'), icon: Shield, activeClass: 'women-active' },
    { to: '/elderly', label: t('nav.elderly'), icon: Users, activeClass: 'elderly-active' },
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-navbar" onKeyDown={(event) => {
      if (event.key === 'Escape' && menuOpen) {
        closeMenu();
        menuButton.current?.focus();
      }
    }}>
      <a href="#main-content" className="skip-link">
        {t('nav.skipToContent')}
      </a>
      <div className="container navbar-inner">
        <Link to="/" id="site-brand" className="navbar-brand" onClick={closeMenu}>
          <img
            src="/images/logo/digital-saathi-logo.svg"
            alt=""
            width="44" height="44"
            className="navbar-logo-img"
          />
          <div className="navbar-brand-text">
            <span className="navbar-title">{t('brand.name')}</span>
            <span className="navbar-subtitle">{t('brand.subtitle')}</span>
          </div>
        </Link>

        <nav className="navbar-right" aria-label={t('nav.navigationLabel')}>
          <ul className="navbar-links">
            {navItems.map((item) => {
              const IconComp = item.icon;
              return (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `nav-link-item ${isActive ? `active ${item.activeClass}` : ''}`
                    }
                  >
                    <IconComp size={16} aria-hidden="true" />
                    <span>{item.label}</span>
                  </NavLink>
                </li>
              );
            })}
          </ul>

          <div className="navbar-controls">
            <LanguageSelector id="desktop-lang-select" />
            <AccessibilityToolbar
              largeText={largeText}
              onToggleLargeText={onToggleLargeText}
            />
          </div>
        </nav>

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
                      `nav-link-item ${isActive ? `active ${item.activeClass}` : ''}`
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
        <div className="mobile-controls">
          <LanguageSelector id="mobile-lang-select" />
          <AccessibilityToolbar
            largeText={largeText}
            onToggleLargeText={onToggleLargeText}
          />
        </div>
      </div>
    </header>
  );
}
