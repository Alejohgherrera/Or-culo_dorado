# El Oráculo Dorado

Sitio en español de orientación espiritual desarrollado con React, Vite, TypeScript y React Router.

## Desarrollo

El proyecto utiliza Node.js 22.23.5, fijado en `.nvmrc`. La versión de Node
configurada en Vercel debe comprobarse por separado antes de desplegar.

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
- `src/i18n`: catálogo español, tipos y manifiesto de rutas.
- `src/config`: canales de contacto y conectores de analítica.
- `src/styles`: estilos globales responsive.
- `src/logos`: logotipo y portada proporcionados para la marca.
- `public`: recursos estáticos, favicon y robots.txt.
- `src/entry-server.tsx` y `scripts/prerender.mjs`: renderizan las rutas españolas del manifiesto durante el build.
- `scripts/generate-sitemap.mjs`: genera sitemap y robots.txt a partir del mismo manifiesto de rutas.

## Configuración

El código consulta `VITE_WHATSAPP_NUMBER`, `VITE_CONTACT_EMAIL`,
`VITE_FACEBOOK_URL`, `VITE_INSTAGRAM_URL` y `VITE_GSC_VERIFICATION`. Para pruebas de analítica fuera de producción también lee `VITE_ANALYTICS_ENV`, `VITE_TEST_GTM_ID`, `VITE_TEST_GA4_MEASUREMENT_ID` y `VITE_TEST_META_PIXEL_ID`.

Copia `.env.example` como `.env` y completa solo los valores disponibles:

| Variable | Uso |
| --- | --- |
| `VITE_SITE_URL` | No se consulta actualmente; la URL canónica se define en `src/i18n/routeManifest.json`. |
| `VITE_WHATSAPP_NUMBER` | Número internacional con código de país, solo dígitos. Si falta o no es válido, se usa el número oficial definido en `src/config/contact.ts`. |
| `VITE_CONTACT_EMAIL` | Dirección oficial de contacto (`el.oraculo.dorado.1@gmail.com` por defecto en `src/config/contact.ts`). Puede sobrescribirse mediante esta variable de entorno y permite preparar mensajes desde el formulario y enlaces `mailto:`. |
| `VITE_FACEBOOK_URL` / `VITE_INSTAGRAM_URL` | Enlaces sociales; por defecto usan los perfiles proporcionados por el cliente y pueden sobrescribirse. |
| `VITE_GSC_VERIFICATION` | Token de verificación de Google Search Console (opcional si ya se usa archivo HTML). |
| `VITE_ANALYTICS_ENV` | Solo pruebas. Con el valor `test`, habilita los destinos `VITE_TEST_*` en hosts que no son de producción. |
| `VITE_TEST_GTM_ID` / `VITE_TEST_GA4_MEASUREMENT_ID` / `VITE_TEST_META_PIXEL_ID` | Solo pruebas. Contenedor GTM, GA4 y Meta Pixel de prueba. Los IDs de producción se rechazan aquí. |

### Variables recomendadas en Vercel (Producción)

Configura estas variables en **Project Settings → Environment Variables** en Vercel antes de desplegar:

- `VITE_WHATSAPP_NUMBER=15205981736`
- `VITE_CONTACT_EMAIL=el.oraculo.dorado.1@gmail.com`

No configures `VITE_ANALYTICS_ENV` ni `VITE_TEST_*` en Producción.

## Analítica y consentimiento

- **Consent Mode v2:** `src/main.tsx` ejecuta `bootstrapConsentState()` antes de montar React. Encola `gtag('consent', 'default', …)` con `analytics_storage`, `ad_storage`, `ad_user_data` y `ad_personalization` en `denied` y, a continuación, aplica la preferencia guardada (`consent update`).
- **Aviso de cookies:** `src/components/CookieConsent.tsx`. La elección se guarda en `localStorage` (`el-oraculo-consent-preferences-v1`) y puede cambiarse desde «Configurar cookies» en el pie de página. La categoría Marketing solo se muestra si el entorno tiene un Meta Pixel configurado; en producción no lo hay, así que los indicadores publicitarios permanecen siempre denegados.
- **GTM como único gestor:** `index.html` no contiene ningún snippet de GTM. `src/config/analytics.ts` inserta `gtm.js` solo después del consentimiento de Analítica (o de Marketing, si existe Pixel). GA4 y Meta Pixel se configuran dentro del contenedor; el código nunca carga `gtag.js` ni `fbevents.js` directamente.
- **Entornos (`src/config/analytics-config.ts`):** en `eloraculodorado.com` y sus subdominios se usan siempre `GTM-5D328WQS` y `G-3C0CS42VSM`. En cualquier otro host (localhost, previews de Vercel) la analítica está desactivada salvo que se declare de forma explícita un entorno de prueba (`VITE_ANALYTICS_ENV=test` o `window.__ORACULO_ANALYTICS_CONFIG__`), y en ese caso se rechazan los IDs de producción.

### Eventos que envía la aplicación a `dataLayer`

| Evento | Parámetros | Cuándo |
| --- | --- | --- |
| `oraculo_analytics_config` | `oraculo_test_mode`, `oraculo_analytics_consent`, `oraculo_meta_marketing_consent`, `oraculo_ga4_provider_enabled`, `oraculo_meta_provider_enabled`, `ga4_measurement_id`, `meta_pixel_id` | Antes de cargar GTM y cuando cambia el consentimiento |
| `virtual_page_view` | `page_path`, `page_location`, `page_title`, `page_referrer` | Una vez por navegación (deduplicado con la clave de React Router), solo con consentimiento de Analítica |
| `whatsapp_click` | `service`, `placement`, `package_name`, `value`, `currency` | Clic en un botón de WhatsApp, solo con consentimiento de Analítica |
| `oraculo_consent_update` | `oraculo_analytics_consent`, `oraculo_meta_marketing_consent` | Cambio de preferencias después de cargar GTM |

- `page_location` usa el dominio canónico y conserva solo los parámetros de atribución de la lista permitida (`utm_*`, `gclid`, `gclsrc`, `gbraid`, `wbraid`, `dclid`, `fbclid`, `msclkid`, `ttclid`). Descarta los valores con forma de correo o de teléfono internacional. Si el visitante acepta después de navegar, la primera vista conserva los parámetros de la página de llegada.
- `page_referrer` contiene la página anterior dentro del sitio. En la primera vista vale `undefined`, de modo que GA4 usa el referente real del navegador.
- `whatsapp_click` representa intención de contacto, no una compra. `package_name`, `value` (USD, tomado del precio publicado) y `currency` solo tienen valor en los paquetes de tarot; en el resto se envían como `undefined` para que el modelo de datos de GTM no arrastre valores de un clic anterior. Nunca se envían el teléfono, la URL de WhatsApp ni el mensaje prellenado.

### Configuración requerida en GTM (`GTM-5D328WQS`)

1. **Consentimiento:** activa la vista general de consentimiento. La etiqueta de Google de GA4 debe requerir `analytics_storage`.
2. **Etiqueta de Google `G-3C0CS42VSM`:** desactiva el envío automático de `page_view` para evitar duplicados. Define `page_location` y `page_referrer` con variables de capa de datos (`page_location`, `page_referrer`), para que GA4 use siempre la URL filtrada y nunca la URL completa del navegador.
3. **Vista de página:** crea una etiqueta de evento GA4 `page_view` con el activador de evento personalizado `virtual_page_view` y los parámetros `page_location`, `page_referrer` y `page_title`.
4. **WhatsApp:** crea una etiqueta de evento GA4 `whatsapp_click` con el activador de evento personalizado `whatsapp_click` y los parámetros `service`, `placement`, `package_name`, `value` y `currency`. Márcalo como evento clave en GA4. No uses además un activador nativo de clic en enlaces de WhatsApp, porque duplicaría el evento.
5. Retira el contenedor anterior `GTM-PLPCS9KC` y no publiques hasta validar en Vista previa y en DebugView.

### Pruebas

`npm run test:analytics` ejecuta `tests/analytics-consent.test.mjs` con Node (≥ 22.6, eliminación de tipos de TypeScript). `vite.testing.config.ts` sirve la aplicación con una configuración de prueba que nunca usa los IDs de producción.

## SEO, Prerenderizado y dominio

El build prerenderiza las rutas españolas del manifiesto en `dist/`, incluyendo contenido React, título, descripción, canonical, Open Graph y JSON-LD. El cliente hidrata esas páginas y actualiza los metadatos al navegar sin recargar. `scripts/generate-sitemap.mjs` genera un sitemap exclusivamente español desde el mismo manifiesto. Vercel tiene redirecciones permanentes para las rutas inglesas antiguas y el build genera `404.html`; la respuesta HTTP 404 debe confirmarse en un Preview autorizado, no con Vite Preview.

Los enlaces de Facebook e Instagram suministrados por el cliente ya están conectados; las variables `VITE_FACEBOOK_URL` y `VITE_INSTAGRAM_URL` permiten reemplazarlos si cambia la configuración.
