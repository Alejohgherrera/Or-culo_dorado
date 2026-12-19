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
- **Aviso de cookies:** `src/components/CookieConsent.tsx`. La elección se guarda en `localStorage` (`el-oraculo-consent-preferences-v1`) y puede cambiarse desde «Configurar cookies» en el pie de página. La categoría «Marketing de Meta» solo se muestra si el entorno tiene un Meta Pixel configurado; en producción no lo hay.
- **Google y Meta son independientes:** Analítica solo concede `analytics_storage`. `ad_storage`, `ad_user_data` y `ad_personalization` están siempre en `denied` (`mapGoogleConsent`), y Marketing solo afecta a Meta. Usar Google Ads requeriría una categoría propia. Las cookies de Google Ads (`_gcl_*`, `_gac_*`) se borran siempre; `_fbp` y `_fbc`, cuando Meta no está autorizado.
- **Revocación de Meta:** `src/config/consent.ts` llama a `fbq('consent', 'revoke')` al retirar Marketing y a `fbq('consent', 'grant')` al volver a aceptarlo, sin recargar. Si `fbevents.js` aún no ha cargado, descarta los eventos en cola y coloca la revocación en primer lugar; si GTM crea el Pixel después, lo pausa al crearse.
- **GTM como único gestor:** `index.html` no contiene ningún snippet de GTM. `src/config/analytics.ts` inserta `gtm.js` solo después del consentimiento de Analítica (o de Marketing, si existe Pixel). GA4 y Meta Pixel se configuran dentro del contenedor; el código nunca carga `gtag.js` ni `fbevents.js` directamente.
- **Entornos (`src/config/analytics-config.ts`):** solo en `eloraculodorado.com` y `www.eloraculodorado.com` se usan `GTM-PLPCS9KC` y `G-WL13R6W3FL`. Ningún otro subdominio (por ejemplo, un futuro `staging.`) los hereda: se comporta como cualquier otro host. En cualquier otro host (localhost, previews de Vercel) la analítica está desactivada salvo que se declare de forma explícita un entorno de prueba (`VITE_ANALYTICS_ENV=test` o `window.__ORACULO_ANALYTICS_CONFIG__`), y en ese caso se rechazan los IDs de producción. El entorno de testing usa el contenedor `GTM-5D328WQS` y la propiedad GA4 `G-LRE4TXEDJE`.

- **Revocación:** Consent Mode no silencia los eventos automáticos de GA4 (`scroll`, `user_engagement`) una vez cargado. `src/config/consent.ts` activa `window['ga-disable-<ID de GA4>']` antes de comunicar el rechazo y lo desactiva al volver a aceptar, sin recargar la página. GA4 retiene los eventos unos segundos antes de enviarlos; `src/config/ga4-network-guard.ts` descarta los que quedaron en cola mientras la analítica esté revocada.
- **Datos personales en la URL (`src/config/url-privacy.ts`):** antes de montar React se eliminan de la barra de direcciones los parámetros con datos personales (correo, teléfono, nombre, mensaje…) y los de búsqueda que GA4 lee por su cuenta (`q`, `s`, `search`, `query`, `keyword`; el sitio no tiene buscador). Las campañas y los demás parámetros se conservan, incluido el número de campaña de Google Ads (`gad_campaignid`), que queda solo en la barra de direcciones. A GA4 no llega ningún número que pueda ser un teléfono, tampoco dentro de un UTM: usa nombres y no IDs numéricos largos en `utm_campaign` o `utm_id`. Además, `gtag('set', …)` fija `page_location` y `page_referrer` filtrados como valor por defecto de todos los eventos de GA4, también los automáticos.

### Eventos que envía la aplicación a `dataLayer`

| Evento | Parámetros | Cuándo |
| --- | --- | --- |
| `oraculo_analytics_config` | `oraculo_test_mode`, `oraculo_analytics_consent`, `oraculo_meta_marketing_consent`, `oraculo_ga4_provider_enabled`, `oraculo_meta_provider_enabled`, `ga4_measurement_id`, `meta_pixel_id` | Antes de cargar GTM y cuando cambia el consentimiento |
| `virtual_page_view` | `page_path`, `page_location`, `page_title`, `page_referrer` | Una vez por navegación (deduplicado con la clave de React Router; los enlaces internos como «Saltar al contenido» no cuentan), solo con consentimiento de Analítica |
| `whatsapp_click` | `service`, `placement`, `package_name`, `value`, `currency` | Clic en un botón de WhatsApp, solo con consentimiento de Analítica |
| `meta_page_view` | — | Una vez por navegación, solo con consentimiento de Marketing de Meta y un Pixel configurado |
| `oraculo_consent_update` | `oraculo_analytics_consent`, `oraculo_meta_marketing_consent` | Cambio de preferencias después de cargar GTM |

- `page_location` usa el dominio canónico y conserva solo los parámetros de atribución de la lista permitida (`utm_*`, `gclid`, `gclsrc`, `gbraid`, `wbraid`, `dclid`, `fbclid`, `msclkid`, `ttclid`). Descarta los valores con forma de correo o de teléfono internacional. Si el visitante acepta después de navegar, la primera vista conserva los parámetros de la página de llegada.
- `page_referrer` contiene la página anterior dentro del sitio. En la primera vista es el referente del navegador sin parámetros ni fragmento, o `undefined` si no existe.
- `whatsapp_click` representa intención de contacto, no una compra. `package_name`, `value` (USD, tomado del precio publicado) y `currency` solo tienen valor en los paquetes de tarot; en el resto se envían como `undefined` para que el modelo de datos de GTM no arrastre valores de un clic anterior. Nunca se envían el teléfono, la URL de WhatsApp ni el mensaje prellenado.

### Configuración requerida en GTM (`GTM-PLPCS9KC`)

1. **Consentimiento:** activa la vista general de consentimiento. La etiqueta de Google de GA4 debe requerir `analytics_storage`.
2. **Etiqueta de Google `G-WL13R6W3FL`:** desactiva el envío automático de `page_view` para evitar duplicados. No hace falta definir `page_location` ni `page_referrer` en esta etiqueta: la aplicación los fija con `gtag('set', …)`.
3. **Vista de página:** crea una etiqueta de evento GA4 `page_view` con el activador de evento personalizado `virtual_page_view` y los parámetros `page_location`, `page_referrer` y `page_title`.
4. **WhatsApp:** crea una etiqueta de evento GA4 `whatsapp_click` con el activador de evento personalizado `whatsapp_click` y los parámetros `service`, `placement`, `package_name`, `value` y `currency`. Márcalo como evento clave en GA4. No uses además un activador nativo de clic en enlaces de WhatsApp, porque duplicaría el evento.
5. Elimina del contenedor la etiqueta `whatsapp_click` basada en clics de enlaces de WhatsApp. Replica primero la configuración en el contenedor de testing `GTM-5D328WQS` (con `G-LRE4TXEDJE`) y no publiques en producción hasta validar en Vista previa y en DebugView.
6. **Meta Pixel (no configurado):** antes de añadirlo, su etiqueta debe activarse con `meta_page_view` y exigir `oraculo_meta_marketing_consent` = `true`. No la condiciones a `ad_storage`: ese permiso es de Google y siempre está denegado.

### Antes de activar Meta Pixel (pendiente)

Comprobado con la librería real de Meta (`fbevents.js`), sin red y con un ID ficticio:

1. **Reaceptar antes de que cargue (resuelto en `consent.ts`):** si `fbq('consent', 'revoke')` está en la cola cuando carga la librería, esta deja de procesar la cola y nunca lee un `grant` posterior. Al volver a aceptar con la librería aún sin cargar, el sitio quita la revocación de la cola en lugar de añadir `grant`.
2. **Reaceptar con la librería cargada (resuelto en `consent.ts`):** mientras está revocada, la librería guarda los eventos y los envía al recibir `grant`. Por eso, si el Pixel ya cargó y recibió una revocación en esa página, volver a aceptar Marketing de Meta **recarga la página** (la preferencia ya está guardada) en lugar de enviar `grant`. Lo registrado durante la revocación nunca se envía.
3. **Orden Meta → Analítica:** si GTM carga solo con Marketing, la etiqueta de Google (activador `Initialization - All Pages`) no se activa y GA4 no mide hasta recargar. Añade a esa etiqueta un activador `oraculo_consent_update` con `oraculo_analytics_consent` = `true`, limitado a una vez por página.
4. **Bloqueo de red propio:** la librería envía por imagen (vía principal), `fetch`, `sendBeacon` y formulario oculto. Un bloqueo limitado a `facebook.com`, `facebook.net` e `instagram.com`, activo solo sin consentimiento, debe cubrir esas cuatro vías y la inserción de scripts. No cubre `setAttribute`, HTML insertado ni iframes: por eso se combina con la recarga del punto 2.

### Cabeceras de seguridad

`vercel.json` envía en todas las rutas `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin` (los sitios externos solo reciben el dominio de origen), `X-Frame-Options: DENY` (el sitio no se puede insertar en iframes; la Vista previa de GTM usa una ventana aparte y no se ve afectada) y una `Permissions-Policy` que desactiva cámara, micrófono, ubicación, pagos, USB y demás funciones que el sitio no usa. Esa lista solo incluye funciones que Chrome reconoce, para no generar avisos en la consola. Vercel ya añade `Strict-Transport-Security`.

### Política de seguridad de contenidos (CSP)

`vercel.json` envía `Content-Security-Policy-Report-Only` en todas las rutas: el navegador **no bloquea nada**, solo anota en la consola lo que la política bloquearía. No hay `report-uri`: los informes de CSP incluyen la URL de la página (con su consulta) y no salen del navegador hasta decidir un receptor que los filtre.

| Directiva | Valor | Motivo |
|---|---|---|
| `default-src` | `'self'` | Todo lo no citado, solo del propio sitio |
| `script-src` | `'self' https://www.googletagmanager.com` | Bundle propio, `gtm.js` y `gtag/js`. Producción no tiene scripts en línea (el JSON-LD es un bloque de datos y no se ejecuta) |
| `style-src` / `style-src-attr` | `'self'` / `'unsafe-inline'` | Hoja propia; atributos `style` del prerenderizado y de React. No permite `<style>` en línea |
| `font-src` | `'self'` | Fuentes alojadas en `public/fonts/` |
| `img-src` | `'self' https://www.googletagmanager.com https://*.google-analytics.com` | Imágenes propias y píxeles de GTM y GA4 |
| `connect-src` | `'self' https://www.googletagmanager.com https://*.google-analytics.com` | Envíos de GA4 (`www.` y `region1.google-analytics.com`) |
| `frame-src`, `object-src`, `frame-ancestors` | `'none'` | Sin iframes, plugins ni inserción del sitio en otras páginas |
| `form-action`, `base-uri` | `'self'` | El formulario de contacto solo se envía al propio sitio; `mailto:` y WhatsApp son navegaciones, no envíos |

La política no depende de los IDs: sirve igual para producción (`GTM-PLPCS9KC` / `G-WL13R6W3FL`) y testing (`GTM-5D328WQS` / `G-LRE4TXEDJE`). Antes de aplicarla de verdad:

- **Vista previa de GTM:** su insignia usa estilos, fuentes de Google e imágenes externas; con la CSP aplicada la insignia se vería sin estilo, pero la depuración en Tag Assistant sigue funcionando. No se añaden esos dominios a producción.
- **Testing con `vite.testing.config.ts`:** inyecta un `<script>` en línea con la configuración; si se despliega con CSP aplicada, necesita su hash `sha256` en `script-src`.
- **Funciones nuevas:** Google Ads, Google Signals, datos proporcionados por usuarios o Meta Pixel necesitan dominios adicionales (por ejemplo `*.google.com`, `*.g.doubleclick.net`, `connect.facebook.net`, `www.facebook.com`).

### Pruebas

`npm run test:analytics` ejecuta `tests/analytics-consent.test.mjs` con Node (≥ 22.6, eliminación de tipos de TypeScript). `vite.testing.config.ts` sirve la aplicación con la configuración de testing (`GTM-5D328WQS` y `G-LRE4TXEDJE`), que nunca usa los IDs de producción.

## SEO, Prerenderizado y dominio

El build prerenderiza las rutas españolas del manifiesto en `dist/`, incluyendo contenido React, título, descripción, canonical, Open Graph y JSON-LD. El cliente hidrata esas páginas y actualiza los metadatos al navegar sin recargar. `scripts/generate-sitemap.mjs` genera un sitemap exclusivamente español desde el mismo manifiesto. Vercel tiene redirecciones permanentes para las rutas inglesas antiguas y el build genera `404.html`; la respuesta HTTP 404 debe confirmarse en un Preview autorizado, no con Vite Preview.

Los enlaces de Facebook e Instagram suministrados por el cliente ya están conectados; las variables `VITE_FACEBOOK_URL` y `VITE_INSTAGRAM_URL` permiten reemplazarlos si cambia la configuración.
