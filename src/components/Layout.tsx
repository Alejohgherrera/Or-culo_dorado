import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { initializeAnalytics, trackPageView } from '../config/analytics';
import { useLocale } from '../i18n/LocaleContext';
import { useCookieConsent } from './CookieConsent';
import Footer from './Footer';
import Header from './Header';

function Analytics() {
  const { pathname, search, key } = useLocation();
  const { preferences } = useCookieConsent();

  useEffect(() => {
    initializeAnalytics();
    if (!preferences) return;
    // Wait a frame so PageMetadata has applied the new document title.
    // The navigation key deduplicates StrictMode re-runs of this effect.
    const frame = window.requestAnimationFrame(() => trackPageView(pathname, search, key));
    return () => window.cancelAnimationFrame(frame);
  }, [preferences, pathname, search, key]);

  return null;
}

export default function Layout() {
  const { t } = useLocale();
  const { pathname } = useLocation();
  const isHome = /^\/es\/?$/.test(pathname);

  return (
    <>
      <Analytics />
      <a className="skip-link" href="#main-content">{t.shared.skipToContent}</a>
      <Header inFlow={isHome} />
      <main id="main-content">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
