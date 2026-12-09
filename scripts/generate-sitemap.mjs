import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { loadEnv } from 'vite';

const fileEnv = loadEnv('production', process.cwd(), '');
const siteUrl = (
  process.env.VITE_SITE_URL ||
  process.env.SITE_URL ||
  fileEnv.VITE_SITE_URL ||
  fileEnv.SITE_URL ||
  ''
).replace(/\/+$/, '');
const outputDirectory = resolve('dist');
const routes = [
  ['/es/', '/en/'],
  ['/es/nosotros', '/en/about'],
  ['/es/servicios', '/en/services'],
  ['/es/preguntas-frecuentes', '/en/faq'],
  ['/es/contacto', '/en/contact'],
  ['/es/privacidad', '/en/privacy'],
  ['/es/servicios/lecturas-espirituales', '/en/services/spiritual-readings'],
  ['/es/servicios/lecturas-de-tarot', '/en/services/tarot-readings'],
  ['/es/servicios/endulzamientos-tradicionales', '/en/services/traditional-sweetening-rituals'],
  ['/es/servicios/rituales-tradicionales-del-amor', '/en/services/traditional-love-rituals'],
  ['/es/servicios/limpiezas-energeticas', '/en/services/energy-cleansing'],
  ['/es/servicios/armonizacion-espiritual', '/en/services/spiritual-harmony'],
  ['/es/servicios/despojos', '/en/services/spiritual-cleansings'],
];

const escapeXml = (value) =>
  value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
const canonicalSiteUrl = siteUrl ? new URL(siteUrl).origin : '';
const entries = siteUrl
  ? routes
      .flatMap(([spanish, english]) => [
        `<url><loc>${escapeXml(canonicalSiteUrl + spanish)}</loc><xhtml:link rel="alternate" hreflang="es" href="${escapeXml(canonicalSiteUrl + spanish)}"/><xhtml:link rel="alternate" hreflang="es-US" href="${escapeXml(canonicalSiteUrl + spanish)}"/><xhtml:link rel="alternate" hreflang="en" href="${escapeXml(canonicalSiteUrl + english)}"/><xhtml:link rel="alternate" hreflang="en-US" href="${escapeXml(canonicalSiteUrl + english)}"/><xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(canonicalSiteUrl + spanish)}"/></url>`,
        `<url><loc>${escapeXml(canonicalSiteUrl + english)}</loc><xhtml:link rel="alternate" hreflang="es" href="${escapeXml(canonicalSiteUrl + spanish)}"/><xhtml:link rel="alternate" hreflang="es-US" href="${escapeXml(canonicalSiteUrl + spanish)}"/><xhtml:link rel="alternate" hreflang="en" href="${escapeXml(canonicalSiteUrl + english)}"/><xhtml:link rel="alternate" hreflang="en-US" href="${escapeXml(canonicalSiteUrl + english)}"/><xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(canonicalSiteUrl + spanish)}"/></url>`,
      ])
      .join('\n')
  : '';

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries}
</urlset>
`;

await mkdir(outputDirectory, { recursive: true });
await writeFile(resolve(outputDirectory, 'sitemap.xml'), sitemap);
await writeFile(
  resolve(outputDirectory, 'robots.txt'),
  `User-agent: *\nAllow: /\n${siteUrl ? `Sitemap: ${canonicalSiteUrl}/sitemap.xml\n` : ''}`,
);

if (!siteUrl) {
  console.warn('VITE_SITE_URL is not set; sitemap is empty and robots.txt omits its sitemap URL.');
}
