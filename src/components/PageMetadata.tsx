import { useEffect } from 'react';
import { useLocale } from '../i18n/LocaleContext';
import { routes } from '../i18n/paths';
import type { PageKey } from '../i18n/types';
import portada from '../logos/Portada.jpeg';
import logo from '../logos/logo.jpeg';

export default function PageMetadata({ page }: { page: PageKey }) {
  const { t, language } = useLocale();
  const metadata = t.seo[page];

  useEffect(() => {
    const siteUrl = (import.meta.env.VITE_SITE_URL || window.location.origin).replace(/\/+$/, '');
    const spanishUrl = `${siteUrl}${routes[page].es}`;
    const englishUrl = `${siteUrl}${routes[page].en}`;
    const canonicalUrl = language === 'es' ? spanishUrl : englishUrl;

    document.title = metadata.title;
    document.documentElement.lang = language;

    const updateMeta = (
      selector: string,
      attribute: 'name' | 'property',
      key: string,
      content: string,
    ) => {
      let meta = document.head.querySelector<HTMLMetaElement>(selector);
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute(attribute, key);
        document.head.appendChild(meta);
      }
      meta.content = content;
    };

    updateMeta('meta[name="description"]', 'name', 'description', metadata.description);
    updateMeta('meta[property="og:title"]', 'property', 'og:title', metadata.title);
    updateMeta('meta[property="og:description"]', 'property', 'og:description', metadata.description);
    updateMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    updateMeta('meta[property="og:locale"]', 'property', 'og:locale', language === 'es' ? 'es_ES' : 'en_US');
    updateMeta(
      'meta[property="og:locale:alternate"]',
      'property',
      'og:locale:alternate',
      language === 'es' ? 'en_US' : 'es_ES',
    );
    updateMeta('meta[property="og:image"]', 'property', 'og:image', new URL(portada, `${siteUrl}/`).href);

    let icon = document.head.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (!icon) {
      icon = document.createElement('link');
      icon.rel = 'icon';
      document.head.appendChild(icon);
    }
    icon.type = 'image/jpeg';
    icon.href = new URL(logo, `${siteUrl}/`).href;

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    const updateAlternate = (lang: string, href: string) => {
      let alternate = document.head.querySelector<HTMLLinkElement>(`link[rel="alternate"][hreflang="${lang}"]`);
      if (!alternate) {
        alternate = document.createElement('link');
        alternate.rel = 'alternate';
        alternate.hreflang = lang;
        document.head.appendChild(alternate);
      }
      alternate.href = href;
    };

    updateAlternate('es', spanishUrl);
    updateAlternate('en', englishUrl);
    updateAlternate('x-default', `${siteUrl}${routes.home.es}`);
  }, [language, metadata.description, metadata.title, page]);

  return null;
}
