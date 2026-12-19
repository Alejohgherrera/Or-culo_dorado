import { mkdtempSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const projectRoot = dirname(fileURLToPath(import.meta.url));
const localNodeModules = join(projectRoot, 'node_modules');

// Vite reads environment files only from this newly created empty directory.
// It is created inside this isolated copy, not in the original checkout.
const emptyEnvDir = mkdtempSync(join(localNodeModules, '.oraculo-vite-test-env-'));

const testRuntimeConfig = {
  environment: 'test',
  // Testing container. Never use the production GTM ID (GTM-PLPCS9KC) here.
  gtmId: 'GTM-5D328WQS',
  ga4MeasurementId: 'G-LRE4TXEDJE',
  metaPixelId: '',
};

export default defineConfig({
  root: projectRoot,
  envDir: emptyEnvDir,
  // Do not expose arbitrary VITE_* process variables to this test application.
  envPrefix: [],
  cacheDir: join(localNodeModules, '.vite-test-cache'),
  plugins: [
    react(),
    {
      name: 'oraculo-testing-runtime-config',
      transformIndexHtml: {
        order: 'pre',
        handler(html) {
          if (!html.includes('</head>')) {
            throw new Error('Testing runtime configuration could not be inserted: </head> missing.');
          }
          const runtimeScript = `<script>window.__ORACULO_ANALYTICS_CONFIG__ = Object.freeze(${JSON.stringify(testRuntimeConfig)});</script>`;
          return html.replace('</head>', `  ${runtimeScript}\n  </head>`);
        },
      },
    },
  ],
  server: {
    host: '127.0.0.1',
    port: 4173,
    strictPort: true,
  },
  preview: {
    host: '127.0.0.1',
    port: 4173,
    strictPort: true,
  },
});
