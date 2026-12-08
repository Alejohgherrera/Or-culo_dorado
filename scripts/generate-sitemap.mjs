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
];

const entries = siteUrl
  ? routes
      .flatMap(([spanish, english]) => [
        `<url><loc>${siteUrl}${spanish}</loc><xhtml:link rel="alternate" hreflang="es" href="${siteUrl}${spanish}"/><xhtml:link rel="alternate" hreflang="en" href="${siteUrl}${english}"/><xhtml:link rel="alternate" hreflang="x-default" href="${siteUrl}/es/"/></url>`,
        `<url><loc>${siteUrl}${english}</loc><xhtml:link rel="alternate" hreflang="es" href="${siteUrl}${spanish}"/><xhtml:link rel="alternate" hreflang="en" href="${siteUrl}${english}"/><xhtml:link rel="alternate" hreflang="x-default" href="${siteUrl}/es/"/></url>`,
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

if (siteUrl) {
  await writeFile(
    resolve(outputDirectory, 'robots.txt'),
    `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`,
  );
} else {
  console.warn('VITE_SITE_URL is not set; sitemap is empty and robots.txt omits its sitemap URL.');
}
