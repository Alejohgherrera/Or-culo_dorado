import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useLocale } from '../i18n/LocaleContext';
import type { Language, PageKey } from '../i18n/types';
import BrandMark from './BrandMark';

const navItems: PageKey[] = ['home', 'about', 'services', 'faq', 'contact'];

export default function Header({ inFlow = false }: { inFlow?: boolean }) {
  const { language, t, pathFor, switchLanguage } = useLocale();
  const [menuOpen, setMenuOpen] = useState(false);

  const changeLanguage = (nextLanguage: Language) => {
    setMenuOpen(false);
    switchLanguage(nextLanguage);
  };

  return (
    <header className={`site-header${inFlow ? ' site-header-in-flow' : ''}`}>
      <div className="header-inner container">
        <BrandMark />
        <button
          aria-label={menuOpen ? t.shared.closeMenu : t.shared.menu}
          aria-expanded={menuOpen}
          aria-controls="header-navigation"
          className="mobile-menu-toggle"
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
          type="button"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <div className={`header-navigation${menuOpen ? ' is-open' : ''}`} id="header-navigation">
          <nav aria-label={language === 'es' ? 'Navegación principal' : 'Main navigation'}>
            {navItems.map((item) => (
              <NavLink
                end={item === 'home'}
                key={item}
                onClick={() => setMenuOpen(false)}
                to={pathFor(item)}
              >
                {t.nav[item]}
              </NavLink>
            ))}
          </nav>
          <div className="language-switch" aria-label={t.shared.language}>
            <button
              aria-pressed={language === 'es'}
              onClick={() => changeLanguage('es')}
              type="button"
            >
              ES
            </button>
            <span aria-hidden="true">/</span>
            <button
              aria-pressed={language === 'en'}
              onClick={() => changeLanguage('en')}
              type="button"
            >
              EN
            </button>
          </div>
          <Link className="button button-small button-outline header-cta" to={pathFor('contact')} onClick={() => setMenuOpen(false)}>
            {t.shared.contactUs}
          </Link>
        </div>
      </div>
    </header>
  );
}
