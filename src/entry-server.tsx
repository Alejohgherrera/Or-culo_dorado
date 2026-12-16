import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import App from './App';
import { CookieConsentProvider } from './components/CookieConsent';
import ScrollToTop from './components/ScrollToTop';
import { createPageSeoMetadata } from './seo/metadata';
import { LocaleProvider } from './i18n/LocaleContext';
import { getSeoPageKey } from './i18n/paths';
import es from './i18n/es';

// Same provider tree as main.tsx so hydration matches. On the server the
// provider has no stored preference and never renders the banner.
function renderApplication(pathname: string) {
  return renderToString(
    <StrictMode>
      <CookieConsentProvider>
        <StaticRouter location={pathname}>
          <ScrollToTop />
          <LocaleProvider>
            <App />
          </LocaleProvider>
        </StaticRouter>
      </CookieConsentProvider>
    </StrictMode>,
  );
}

export function render(url: string) {
  const pathname = new URL(url, 'https://prerender.invalid').pathname;
  const page = getSeoPageKey(pathname);
  if (!page) {
    throw new Error(`Cannot prerender an unregistered route: ${pathname}`);
  }

  const metadata = createPageSeoMetadata(page, es);

  return { html: renderApplication(pathname), metadata };
}

export function renderNotFound() {
  const pathname = '/__not-found__';

  return {
    html: renderApplication(pathname),
    language: 'es',
    title: es.notFound.seoTitle,
  };
}
