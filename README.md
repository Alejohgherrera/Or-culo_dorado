# El Oráculo Dorado

Sitio bilingüe de orientación espiritual desarrollado con React, Vite, TypeScript y React Router.

## Desarrollo

```sh
npm install
npm run dev
```

La aplicación está disponible en `http://localhost:5173`. El build ejecuta TypeScript, Vite y la generación del sitemap:

```sh
npm run build
npm run preview
```

## Arquitectura

- `src/pages`: Inicio, Nosotros, Servicios, Preguntas frecuentes, Contacto y Privacidad.
- `src/components`: navegación, pie de página, tarjetas, acordeón, formulario, metadatos y experiencia interactiva de tarot (`TarotDraw` y `TarotArtwork`).
- `src/i18n`: catálogos ES/EN, tipos y rutas localizadas.
- `src/config`: canales de contacto y conectores de analítica.
- `src/styles`: estilos globales responsive.
- `src/logos`: logotipo y portada proporcionados para la marca.
- `public`: recursos estáticos, favicon y robots.txt.
- `scripts/generate-sitemap.mjs`: genera el sitemap para las doce rutas localizadas durante el build.

## Configuración

Copia `.env.example` como `.env` y completa solo los valores disponibles:

| Variable | Uso |
| --- | --- |
| `VITE_SITE_URL` | URL canónica del sitio; configurada para `https://oraculo-dorado.vercel.app` en producción. Cámbiala si se usa otro dominio. |
| `VITE_WHATSAPP_NUMBER` | Número internacional con código de país, solo dígitos. Mientras esté vacío, WhatsApp permanece desactivado. |
| `VITE_CONTACT_EMAIL` | Dirección oficial de contacto (`el.oraculo.dorado.1@gmail.com` por defecto en `src/config/contact.ts`). Puede sobrescribirse mediante esta variable de entorno y permite preparar mensajes desde el formulario y enlaces `mailto:`. |
| `VITE_FACEBOOK_URL` / `VITE_INSTAGRAM_URL` | Enlaces sociales; por defecto usan los perfiles proporcionados por el cliente y pueden sobrescribirse. |
| `VITE_GA4_ID` | ID de Google Analytics 4 (`G-...`). |
| `VITE_GTM_ID` | ID de Google Tag Manager (`GTM-...`). |
| `VITE_META_PIXEL_ID` | ID numérico de Meta Pixel. |

No se inicializan etiquetas de analítica sin un ID válido. Si configuras GA4 directamente y también Google Tag Manager, evita instalar la misma etiqueta de GA4 desde ambos canales para no duplicar mediciones.

## SEO y dominio

Los títulos, descripciones, idioma, canonical, Open Graph y `hreflang` se actualizan por página e idioma. Las rutas públicas comienzan con `/es/` y `/en/`; las rutas españolas anteriores redirigen a su equivalente nuevo. `.env.production` configura el dominio confirmado para generar las URLs absolutas de `dist/sitemap.xml` y la referencia correspondiente en `robots.txt`. `vercel.json` ejecuta el build completo y configura el fallback de rutas de la SPA. Sobrescribe `VITE_SITE_URL` en el entorno de build si cambia el dominio.

El despliegue de producción en Vercel está conectado a `Alejohgherrera/Or-culo_dorado`, rama `main`, con la raíz del proyecto en `./`.

Los enlaces de Facebook e Instagram suministrados por el cliente ya están conectados; las variables `VITE_FACEBOOK_URL` y `VITE_INSTAGRAM_URL` permiten reemplazarlos si cambia la configuración.
