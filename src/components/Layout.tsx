import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { initializeAnalytics, trackPageView } from '../config/analytics';
import { resolvePageViewKey, type TrackedLocation } from '../config/analytics-policy';
import { useLocale } from '../i18n/LocaleContext';
import { useCookieConsent } from './CookieConsent';
import Footer from './Footer';
import Header from './Header';

function Analytics() {
  const { pathname, search, hash, key } = useLocation();
  const { preferences } = useCookieConsent();
  const trackedLocation = useRef<TrackedLocation | null>(null);

  useEffect(() => {
    const pageViewKey = resolvePageViewKey(trackedLocation.current, { key, pathname, search, hash });
    trackedLocation.current = { key: pageViewKey, pathname, search, hash };
    initializeAnalytics();
    if (!preferences) return;
    // Wait a frame so PageMetadata has applied the new document title.
    // The navigation key deduplicates StrictMode re-runs of this effect.
    const frame = window.requestAnimationFrame(() => trackPageView(pathname, search, pageViewKey));
    return () => window.cancelAnimationFrame(frame);
  }, [preferences, pathname, search, hash, key]);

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
      <main id="main-content" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
