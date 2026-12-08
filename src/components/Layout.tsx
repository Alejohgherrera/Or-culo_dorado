import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { initializeAnalytics, trackPageView } from '../config/analytics';
import { useLocale } from '../i18n/LocaleContext';
import Footer from './Footer';
import Header from './Header';
import TarotDraw from './TarotDraw';

function Analytics() {
  const { pathname } = useLocation();

  useEffect(() => {
    initializeAnalytics();
  }, []);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => trackPageView(pathname));
    return () => window.cancelAnimationFrame(frame);
  }, [pathname]);

  return null;
}

export default function Layout() {
  const { t } = useLocale();
  const { pathname } = useLocation();
  const isHome = /^\/(es|en)\/?$/.test(pathname);

  return (
    <>
      <Analytics />
      <a className="skip-link" href="#main-content">{t.shared.skipToContent}</a>
      {isHome && <TarotDraw />}
      <Header inFlow={isHome} />
      <main id="main-content">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
