import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import ScrollToTop from './components/ScrollToTop';
import { LocaleProvider } from './i18n/LocaleContext';
import './styles/global.css';

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('The application root element was not found.');

const app = (
  <React.StrictMode>
    <BrowserRouter>
      <ScrollToTop />
      <LocaleProvider>
        <App />
      </LocaleProvider>
    </BrowserRouter>
  </React.StrictMode>
);

if (rootElement.dataset.prerendered === 'true') {
  hydrateRoot(rootElement, app);
} else {
  createRoot(rootElement).render(app);
}
