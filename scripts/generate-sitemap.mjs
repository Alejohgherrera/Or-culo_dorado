import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
const outputDirectory = resolve('dist');

const manifestRaw = await readFile(resolve('src/i18n/routeManifest.json'), 'utf8');
const manifest = JSON.parse(manifestRaw);
const siteUrl = new URL(manifest.siteUrl).origin;

const routes = [
  ...Object.values(manifest.routes),
  ...Object.values(manifest.serviceRoutes),
];

if (siteUrl !== 'https://eloraculodorado.com') {
  throw new Error(`Unexpected sitemap domain: ${siteUrl}`);
}
if (new Set(routes).size !== routes.length) {
  throw new Error('The route manifest contains duplicate sitemap paths.');
}
if (routes.some((pathname) => !pathname.startsWith('/es/'))) {
  throw new Error('The sitemap can contain only Spanish routes.');
}

const escapeXml = (value) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
const entries = routes
  .map((pathname) => {
    const loc = escapeXml(new URL(pathname, siteUrl).href);
    return ['  <url>', `    <loc>${loc}</loc>`, '  </url>'].join('\n');
  })
  .join('\n');

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;

await mkdir(outputDirectory, { recursive: true });
await writeFile(resolve(outputDirectory, 'sitemap.xml'), sitemap);
await writeFile(
  resolve(outputDirectory, 'robots.txt'),
  `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`,
);
console.log(`Generated sitemap with ${routes.length} Spanish routes.`);
