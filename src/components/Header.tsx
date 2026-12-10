import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { TranslationBundle } from '../data/translations';
import { Language } from '../types/medicine';
import { LanguageSelector } from './LanguageSelector';

interface HeaderProps {
  t: TranslationBundle;
  pathname: string;
  language: Language;
  onLanguageChange: (language: Language) => void;
}

export const Header: React.FC<HeaderProps> = ({ t, pathname, language, onLanguageChange }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [
    { href: '/', label: t.nav.search },
    { href: '/home-vs-hospital', label: t.nav.safety },
    { href: '/collection-map', label: t.nav.collectionLocator },
    { href: '/annexures', label: t.nav.annexures },
    { href: '/official-guidance', label: t.nav.guidance },
  ];
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <a href="/" onClick={closeMenu} className="brand-link">
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <path d="M18 2.5 4.7 8v9.4c0 8.5 5.6 15.9 13.3 18.1 7.7-2.2 13.3-9.6 13.3-18.1V8L18 2.5Z" fill="#0F766E" />
            <path d="M18 9c-3.4 0-6.1 2.7-6.1 6.1v5.7c0 3.4 2.7 6.1 6.1 6.1s6.1-2.7 6.1-6.1v-5.7C24.1 11.7 21.4 9 18 9Z" fill="#fff" />
            <path d="M12 18h12" stroke="#0F766E" strokeWidth="2.2" />
            <path d="M21.5 13.2c1.9 0 3.7 1.2 4.5 3-1.9.4-3.7-.6-4.5-3Z" fill="#39B98D" />
          </svg>
          <span className="brand-name">{t.brandName}<small>Pharmacology | NRIIMS</small></span>
        </a>

        <nav aria-label="Primary navigation" className="desktop-nav">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              data-focus-search={link.href === '/' ? 'true' : undefined}
              className={pathname === link.href ? 'nav-current' : ''}
              aria-current={pathname === link.href ? 'page' : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          {pathname === '/'
            ? <a href="/" data-focus-search="true" className="header-cta">{t.hero.searchButton}</a>
            : <LanguageSelector language={language} onChange={onLanguageChange} />}
          <button
            type="button"
            className="mobile-menu-button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <nav id="mobile-navigation" aria-label="Mobile navigation" className="mobile-nav">
          <div className="mobile-language-selector"><LanguageSelector language={language} onChange={onLanguageChange} /></div>
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              data-focus-search={link.href === '/' ? 'true' : undefined}
              className={pathname === link.href ? 'nav-current' : ''}
              aria-current={pathname === link.href ? 'page' : undefined}
            >
              {link.label}
            </a>
          ))}
          <a href="/" onClick={closeMenu} data-focus-search="true" className="mobile-guidance-link">{t.hero.searchButton}</a>
        </nav>
      )}
    </header>
  );
};
