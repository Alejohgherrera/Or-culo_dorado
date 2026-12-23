import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { createServer } from 'vite';

const projectRoot = process.cwd();
const outputDirectory = resolve(projectRoot, 'dist');
const manifest = JSON.parse(
  await readFile(resolve(projectRoot, 'src/i18n/routeManifest.json'), 'utf8'),
);
// Unlisted routes (noindex, not in the sitemap) are prerendered as well.
const routes = [
  ...Object.values(manifest.routes),
  ...Object.values(manifest.serviceRoutes),
  ...Object.values(manifest.unlistedRoutes ?? {}),
];

if (new Set(routes).size !== routes.length) {
  throw new Error('The route manifest contains duplicate prerender paths.');
}
if (routes.some((pathname) => !pathname.startsWith('/es/'))) {
  throw new Error('The route manifest must contain only Spanish routes.');
}

const template = await readFile(resolve(outputDirectory, 'index.html'), 'utf8');
const seoRegionPattern = /<!-- SEO_HEAD_START -->[\s\S]*?<!-- SEO_HEAD_END -->/;
if (!seoRegionPattern.test(template)) {
  throw new Error('The built HTML is missing the SEO head markers.');
}

const rootPattern = /<div id="root">\s*<\/div>/;
if (!rootPattern.test(template)) {
  throw new Error('The built HTML is missing the empty React root element.');
}

const vite = await createServer({
  mode: 'production',
  resolve: {
    alias: [{ find: /^react-router-dom$/, replacement: 'react-router' }],
  },
  ssr: { noExternal: ['react-router'] },
  server: { middlewareMode: true },
  appType: 'custom',
});

try {
  const [{ render, renderNotFound }, { renderSeoHead, renderNotFoundSeoHead }] =
    await Promise.all([
      vite.ssrLoadModule('/src/entry-server.tsx'),
      vite.ssrLoadModule('/src/seo/metadata.ts'),
    ]);

  for (const pathname of routes) {
    const { html, metadata } = render(pathname);
    const document = template
      .replace(
        seoRegionPattern,
        () => `<!-- SEO_HEAD_START -->\n${renderSeoHead(metadata)}\n<!-- SEO_HEAD_END -->`,
      )
      .replace(rootPattern, `<div id="root" data-prerendered="true">${html}</div>`)
      .replace(/<html lang="[^"]*">/, `<html lang="${metadata.language}">`);
    const pathSegments = pathname.split('/').filter(Boolean);
    const outputPaths = pathname.endsWith('/')
      ? [resolve(outputDirectory, ...pathSegments, 'index.html')]
      : [
          resolve(
            outputDirectory,
            ...pathSegments.slice(0, -1),
            `${pathSegments.at(-1)}.html`,
          ),
          resolve(outputDirectory, ...pathSegments, 'index.html'),
        ];

    for (const outputPath of outputPaths) {
      await mkdir(dirname(outputPath), { recursive: true });
      await writeFile(outputPath, document);
    }
  }

  const notFound = renderNotFound();
  const notFoundDocument = template
    .replace(
      seoRegionPattern,
      () => `<!-- SEO_HEAD_START -->\n${renderNotFoundSeoHead(notFound.title)}\n<!-- SEO_HEAD_END -->`,
    )
    .replace(rootPattern, `<div id="root">${notFound.html}</div>`)
    .replace(/<html lang="[^"]*">/, `<html lang="${notFound.language}">`);
  await writeFile(resolve(outputDirectory, '404.html'), notFoundDocument);

  console.log(`Prerendered ${routes.length} Spanish routes (${Object.keys(manifest.unlistedRoutes ?? {}).length} unlisted).`);
} finally {
  await vite.close();
}
