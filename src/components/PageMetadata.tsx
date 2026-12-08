import { useEffect } from 'react';
import { contactConfig } from '../config/contact';
import { useLocale } from '../i18n/LocaleContext';
import { routes, serviceRoutes } from '../i18n/paths';
import type { PageKey, SeoPageKey, ServiceKey } from '../i18n/types';
import brandMark from '../assets/webp/brand-mark.webp';

export default function PageMetadata({ page }: { page: SeoPageKey }) {
  const { t, language } = useLocale();
  const metadata = t.seo[page];

  useEffect(() => {
    const siteUrl = (import.meta.env.VITE_SITE_URL || window.location.origin).replace(/\/+$/, '');
    const pagePaths =
      routes[page as PageKey] ?? serviceRoutes[page as ServiceKey];
    const spanishUrl = `${siteUrl}${pagePaths.es}`;
    const englishUrl = `${siteUrl}${pagePaths.en}`;
    const canonicalUrl = language === 'es' ? spanishUrl : englishUrl;
    const imageUrl = new URL('/cover.webp', `${siteUrl}/`).href;
    const logoUrl = new URL(brandMark, `${siteUrl}/`).href;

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
    updateMeta('meta[property="og:locale"]', 'property', 'og:locale', language === 'es' ? 'es_US' : 'en_US');
    updateMeta(
      'meta[property="og:locale:alternate"]',
      'property',
      'og:locale:alternate',
      language === 'es' ? 'en_US' : 'es_US',
    );
    updateMeta('meta[property="og:image"]', 'property', 'og:image', imageUrl);
    updateMeta('meta[property="og:type"]', 'property', 'og:type', 'website');
    updateMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    updateMeta('meta[name="twitter:title"]', 'name', 'twitter:title', metadata.title);
    updateMeta('meta[name="twitter:description"]', 'name', 'twitter:description', metadata.description);
    updateMeta('meta[name="twitter:image"]', 'name', 'twitter:image', imageUrl);

    const verificationCode = import.meta.env.VITE_GSC_VERIFICATION?.trim() ?? '';
    if (verificationCode) {
      updateMeta(
        'meta[name="google-site-verification"]',
        'name',
        'google-site-verification',
        verificationCode,
      );
    }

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
    updateAlternate('es-US', spanishUrl);
    updateAlternate('en', englishUrl);
    updateAlternate('en-US', englishUrl);
    updateAlternate('x-default', spanishUrl);

    let structuredData = document.getElementById('seo-structured-data');
    if (!structuredData) {
      structuredData = document.createElement('script');
      structuredData.id = 'seo-structured-data';
      structuredData.setAttribute('type', 'application/ld+json');
      document.head.appendChild(structuredData);
    }

    const organizationId = `${siteUrl}/#organization`;
    const graph: Record<string, unknown>[] = [
      {
        '@type': 'Organization',
        '@id': organizationId,
        name: t.brand.name,
        url: siteUrl,
        logo: { '@type': 'ImageObject', url: logoUrl },
        sameAs: [contactConfig.facebookUrl, contactConfig.instagramUrl],
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: siteUrl,
        name: t.brand.name,
        publisher: { '@id': organizationId },
        inLanguage: language === 'es' ? 'es-US' : 'en-US',
      },
    ];

    if (page in serviceRoutes) {
      const serviceKey = page as ServiceKey;
      graph.push({
        '@type': 'Service',
        '@id': `${canonicalUrl}#service`,
        name: t.services.items[serviceKey].title,
        description: metadata.description,
        serviceType: t.services.items[serviceKey].title,
        url: canonicalUrl,
        provider: { '@id': organizationId },
      });
    }

    structuredData.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': graph,
    });
  }, [language, metadata.description, metadata.title, page]);

  return null;
}
