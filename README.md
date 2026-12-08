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
| `VITE_SITE_URL` | URL canónica del sitio; genera las URLs absolutas del sitemap y la referencia en `robots.txt`. |
| `VITE_WHATSAPP_NUMBER` | Número internacional con código de país, solo dígitos. Mientras esté vacío, WhatsApp permanece desactivado. |
| `VITE_CONTACT_EMAIL` | Dirección de recepción. Permite que el formulario prepare el mensaje en la aplicación de correo del visitante. |
| `VITE_FACEBOOK_URL` / `VITE_INSTAGRAM_URL` | Enlaces sociales; por defecto usan los perfiles proporcionados por el cliente y pueden sobrescribirse. |
| `VITE_GA4_ID` | ID de Google Analytics 4 (`G-...`). |
| `VITE_GTM_ID` | ID de Google Tag Manager (`GTM-...`). |
| `VITE_META_PIXEL_ID` | ID numérico de Meta Pixel. |

No se inicializan etiquetas de analítica sin un ID válido. Si configuras GA4 directamente y también Google Tag Manager, evita instalar la misma etiqueta de GA4 desde ambos canales para no duplicar mediciones.

## SEO y dominio

Los títulos, descripciones, idioma, canonical, Open Graph y `hreflang` se actualizan por página e idioma. Las rutas públicas comienzan con `/es/` y `/en/`; las rutas españolas anteriores redirigen a su equivalente nuevo. Para generar entradas válidas y absolutas en `dist/sitemap.xml`, configura `VITE_SITE_URL` en `.env` o en el entorno de build. Sin dominio configurado, el sitemap se deja intencionalmente vacío y `robots.txt` no anuncia una URL inventada.

Los enlaces de Facebook e Instagram suministrados por el cliente ya están conectados; las variables `VITE_FACEBOOK_URL` y `VITE_INSTAGRAM_URL` permiten reemplazarlos si cambia la configuración.
