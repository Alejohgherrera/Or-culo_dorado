import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { trackWhatsAppClick } from '../config/analytics';
import { contactConfig, whatsappUrlWithMessage } from '../config/contact';
import { useLocale } from '../i18n/LocaleContext';
import type { PageKey } from '../i18n/types';
import BrandMark from './BrandMark';
import { useCookieConsent } from './CookieConsent';

const navItems: PageKey[] = ['about', 'services', 'faq', 'contact', 'privacy'];

export default function Footer() {
  const { t, pathFor } = useLocale();
  const { openPreferences } = useCookieConsent();
  const whatsappUrl = whatsappUrlWithMessage(t.shared.whatsappMessage);

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <BrandMark />
            <p>{t.footer.description}</p>
          </div>
          <div className="footer-column">
            <h2>{t.footer.navigation}</h2>
            {navItems.map((item) => (
              <Link key={item} to={pathFor(item)}>
                {t.nav[item]}
              </Link>
            ))}
            <button className="footer-settings-link" onClick={openPreferences} type="button">
              Configurar cookies
            </button>
          </div>
          <div className="footer-column">
            <h2>{t.footer.connect}</h2>
            <a
              aria-disabled={!whatsappUrl}
              href={whatsappUrl}
              onClick={(event) => {
                if (!whatsappUrl) {
                  event.preventDefault();
                  return;
                }
                trackWhatsAppClick({ service: 'general', placement: 'footer' });
              }}
              rel="noreferrer"
              target="_blank"
              title={!whatsappUrl ? t.contact.whatsappUnavailable : undefined}
            >
              {t.shared.whatsapp}
            </a>
            <a
              href={contactConfig.facebookUrl || undefined}
              aria-disabled={!contactConfig.facebookUrl}
              onClick={(event) => !contactConfig.facebookUrl && event.preventDefault()}
              rel="noreferrer"
              target="_blank"
            >
              {t.footer.socialFacebook}
            </a>
            <a
              href={contactConfig.instagramUrl || undefined}
              aria-disabled={!contactConfig.instagramUrl}
              onClick={(event) => !contactConfig.instagramUrl && event.preventDefault()}
              rel="noreferrer"
              target="_blank"
            >
              {t.footer.socialInstagram}
            </a>
            {contactConfig.email && (
              <a href={`mailto:${contactConfig.email}`}>
                {contactConfig.email} <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {t.brand.name}. {t.footer.copyright}</span>
          <span>{t.footer.disclaimer}</span>
        </div>
      </div>
    </footer>
  );
}
