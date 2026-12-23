import { contactConfig } from '../config/contact';
import { canonicalSiteUrl, isUnlistedPage, routes, serviceRoutes, unlistedRoutes } from '../i18n/paths';
import type { PageKey, SeoPageKey, ServiceKey, Translation } from '../i18n/types';

export interface SeoMetaTag {
  attribute: 'name' | 'property';
  key: string;
  content: string;
}

export interface SeoLinkTag {
  rel: 'canonical';
  href: string;
}

export interface PageSeoMetadata {
  language: 'es';
  title: string;
  meta: SeoMetaTag[];
  links: SeoLinkTag[];
  structuredData: Record<string, unknown>;
}

// Alternative spellings Google may show when it does not use the main name.
const brandAlternateNames = ['Oráculo Dorado', 'El Oraculo Dorado'];
const serviceArea = { '@type': 'Country', name: 'United States' };

// Social profile URLs without tracking parameters (mibextid, utm_source...).
const withoutQuery = (url: string) => {
  try {
    const parsed = new URL(url);
    parsed.search = '';
    parsed.hash = '';
    return parsed.href;
  } catch {
    return '';
  }
};

const getPagePaths = (page: SeoPageKey) =>
  isUnlistedPage(page)
    ? unlistedRoutes[page]
    : routes[page as PageKey] ?? serviceRoutes[page as ServiceKey];

export function createPageSeoMetadata(
  page: SeoPageKey,
  t: Translation,
): PageSeoMetadata {
  const siteUrl = canonicalSiteUrl;
  const canonicalUrl = `${siteUrl}${getPagePaths(page)}`;
  const imageUrl = new URL('/cover.webp', `${siteUrl}/`).href;
  const logoUrl = new URL('/brand-mark.webp', `${siteUrl}/`).href;
  const pageMetadata = t.seo[page];
  const unlisted = isUnlistedPage(page);

  const meta: SeoMetaTag[] = [
    // Unlisted pages are informative notes, not services: kept out of search results.
    { attribute: 'name', key: 'robots', content: unlisted ? 'noindex,follow' : 'index,follow,max-image-preview:large' },
    { attribute: 'name', key: 'description', content: pageMetadata.description },
    { attribute: 'property', key: 'og:site_name', content: t.brand.name },
    { attribute: 'property', key: 'og:title', content: pageMetadata.title },
    { attribute: 'property', key: 'og:description', content: pageMetadata.description },
    { attribute: 'property', key: 'og:url', content: canonicalUrl },
    { attribute: 'property', key: 'og:locale', content: 'es_US' },
    { attribute: 'property', key: 'og:image', content: imageUrl },
    { attribute: 'property', key: 'og:type', content: 'website' },
    { attribute: 'name', key: 'twitter:card', content: 'summary_large_image' },
    { attribute: 'name', key: 'twitter:title', content: pageMetadata.title },
    { attribute: 'name', key: 'twitter:description', content: pageMetadata.description },
    { attribute: 'name', key: 'twitter:image', content: imageUrl },
  ];

  const links: SeoLinkTag[] = [{ rel: 'canonical', href: canonicalUrl }];

  const organizationId = `${siteUrl}/#organization`;
  const isServicePage = page in serviceRoutes;
  const graph: Record<string, unknown>[] = [
    {
      '@type': 'Organization',
      '@id': organizationId,
      name: t.brand.name,
      alternateName: brandAlternateNames,
      url: siteUrl,
      description: t.brand.description,
      logo: { '@type': 'ImageObject', url: logoUrl, width: 900, height: 900 },
      image: logoUrl,
      email: contactConfig.email,
      areaServed: serviceArea,
      sameAs: [contactConfig.facebookUrl, contactConfig.instagramUrl]
        .map(withoutQuery)
        .filter(Boolean),
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: siteUrl,
      name: t.brand.name,
      alternateName: brandAlternateNames,
      publisher: { '@id': organizationId },
      inLanguage: 'es-US',
    },
  ];

  const webPage: Record<string, unknown> = {
    '@type': 'WebPage',
    '@id': `${canonicalUrl}#webpage`,
    url: canonicalUrl,
    name: pageMetadata.title,
    description: pageMetadata.description,
    isPartOf: { '@id': `${siteUrl}/#website` },
    inLanguage: 'es-US',
  };
  if (page === 'home') webPage.about = { '@id': organizationId };
  graph.push(webPage);

  // Unlisted pages have no menu entry, so they get no breadcrumb.
  if (page !== 'home' && !unlisted) {
    const breadcrumbItems: Record<string, unknown>[] = [
      {
        '@type': 'ListItem',
        position: 1,
        name: t.nav.home,
        item: `${siteUrl}${routes.home}`,
      },
    ];

    if (isServicePage) {
      const serviceKey = page as ServiceKey;
      breadcrumbItems.push(
        {
          '@type': 'ListItem',
          position: 2,
          name: t.nav.services,
          item: `${siteUrl}${routes.services}`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: t.services.items[serviceKey].title,
          item: canonicalUrl,
        },
      );
    } else {
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: 2,
        name: t.nav[page as PageKey],
        item: canonicalUrl,
      });
    }

    webPage.breadcrumb = { '@id': `${canonicalUrl}#breadcrumb` };
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumb`,
      itemListElement: breadcrumbItems,
    });
  }

  if (isServicePage) {
    const serviceKey = page as ServiceKey;
    const service: Record<string, unknown> = {
      '@type': 'Service',
      '@id': `${canonicalUrl}#service`,
      name: t.services.items[serviceKey].title,
      description: pageMetadata.description,
      serviceType: t.services.items[serviceKey].title,
      url: canonicalUrl,
      areaServed: serviceArea,
      provider: { '@id': organizationId },
    };
    // Tarot is the only service with published fixed prices: one Offer per
    // package, from the same data the page shows.
    if (serviceKey === 'tarot') {
      service.offers = t.tarotPackages.items.map((item) => ({
        '@type': 'Offer',
        name: item.name,
        description: `${item.duration}. ${item.features.slice(1).join(' ')}`,
        price: item.price.replace(/[^\d.]/g, ''),
        priceCurrency: 'USD',
        url: canonicalUrl,
      }));
    }
    // The love page states how the service is attended: by WhatsApp
    // (messages, calls or video calls), only in Spanish, every day, 24 hours.
    if (serviceKey === 'love') {
      service.availableChannel = {
        '@type': 'ServiceChannel',
        name: 'WhatsApp',
        description: 'Mensajes, llamada o videollamada por WhatsApp, todos los días, las 24 horas.',
        availableLanguage: { '@type': 'Language', name: 'Spanish', alternateName: 'es' },
      };
    }
    graph.push(service);
    webPage.mainEntity = { '@id': `${canonicalUrl}#service` };
  }

  return {
    language: 'es',
    title: pageMetadata.title,
    meta,
    links,
    structuredData: {
      '@context': 'https://schema.org',
      '@graph': graph,
    },
  };
}

const escapeHtml = (value: string) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');

export function renderSeoHead(metadata: PageSeoMetadata) {
  const metaTags = metadata.meta
    .map(({ attribute, key, content }) =>
      `<meta ${attribute}="${escapeHtml(key)}" content="${escapeHtml(content)}" />`,
    )
    .join('\n');
  const linkTags = metadata.links
    .map(({ rel, href }) => `<link rel="${rel}" href="${escapeHtml(href)}" />`)
    .join('\n');
  const structuredData = JSON.stringify(metadata.structuredData).replaceAll('<', '\\u003c');

  return [
    `<title>${escapeHtml(metadata.title)}</title>`,
    metaTags,
    linkTags,
    `<script id="seo-structured-data" type="application/ld+json">${structuredData}</script>`,
  ].join('\n');
}

export function renderNotFoundSeoHead(title: string) {
  return [
    `<title>${escapeHtml(title)}</title>`,
    '<meta name="robots" content="noindex,follow" />',
  ].join('\n');
}

export function applyPageSeoMetadata(metadata: PageSeoMetadata) {
  document.title = metadata.title;
  document.documentElement.lang = metadata.language;

  for (const { attribute, key, content } of metadata.meta) {
    const selector = `meta[${attribute}="${key}"]`;
    let meta = document.head.querySelector<HTMLMetaElement>(selector);
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute(attribute, key);
      document.head.appendChild(meta);
    }
    meta.content = content;
  }

  for (const { rel, href } of metadata.links) {
    const selector = `link[rel="${rel}"]`;
    let link = document.head.querySelector<HTMLLinkElement>(selector);
    if (!link) {
      link = document.createElement('link');
      link.rel = rel;
      document.head.appendChild(link);
    }
    link.href = href;
  }

  const verificationCode = import.meta.env.VITE_GSC_VERIFICATION?.trim() ?? '';
  if (verificationCode) {
    let verification = document.head.querySelector<HTMLMetaElement>(
      'meta[name="google-site-verification"]',
    );
    if (!verification) {
      verification = document.createElement('meta');
      verification.name = 'google-site-verification';
      document.head.appendChild(verification);
    }
    verification.content = verificationCode;
  }

  let structuredData = document.getElementById('seo-structured-data');
  if (!structuredData) {
    structuredData = document.createElement('script');
    structuredData.id = 'seo-structured-data';
    structuredData.setAttribute('type', 'application/ld+json');
    document.head.appendChild(structuredData);
  }
  structuredData.textContent = JSON.stringify(metadata.structuredData);
}
