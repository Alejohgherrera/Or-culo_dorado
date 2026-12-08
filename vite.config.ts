import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const verificationCode = loadEnv(mode, process.cwd(), '').VITE_GSC_VERIFICATION?.trim();

  return {
    plugins: [
      react(),
      {
        name: 'google-site-verification-meta',
        transformIndexHtml(html) {
          if (!verificationCode) return html;
          const safeCode = verificationCode
            .replaceAll('&', '&amp;')
            .replaceAll('"', '&quot;')
            .replaceAll('<', '&lt;');
          return html.replace(
            '</head>',
            `    <meta name="google-site-verification" content="${safeCode}" />\n  </head>`,
          );
        },
      },
    ],
    build: {
      rollupOptions: {
        output: {
          assetFileNames: (asset) => {
            if (asset.name === 'Portada.jpeg' || asset.name === 'logo.jpeg') {
              return 'assets/[name][extname]';
            }
            return 'assets/[name]-[hash][extname]';
          },
        },
      },
    },
  };
});
