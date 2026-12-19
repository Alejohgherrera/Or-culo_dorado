import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { CookieConsentProvider } from './components/CookieConsent';
import ScrollToTop from './components/ScrollToTop';
import { removePersonalDataFromAddressBar } from './config/analytics.ts';
import { bootstrapConsentState } from './config/consent.ts';
import { LocaleProvider } from './i18n/LocaleContext';
import './styles/fonts.css';
import './styles/global.css';

// Consent defaults (all denied) and any saved preference are queued
// synchronously before React mounts, so GTM can never load ahead of them.
bootstrapConsentState();
removePersonalDataFromAddressBar();

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('The application root element was not found.');

const app = (
  <React.StrictMode>
    <CookieConsentProvider>
      <BrowserRouter>
        <ScrollToTop />
        <LocaleProvider>
          <App />
        </LocaleProvider>
      </BrowserRouter>
    </CookieConsentProvider>
  </React.StrictMode>
);

if (rootElement.dataset.prerendered === 'true') {
  hydrateRoot(rootElement, app);
} else {
  createRoot(rootElement).render(app);
}
