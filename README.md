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
`VITE_FACEBOOK_URL`, `VITE_INSTAGRAM_URL`, `VITE_GA4_ID`,
`VITE_META_PIXEL_ID` y `VITE_GSC_VERIFICATION`.

Copia `.env.example` como `.env` y completa solo los valores disponibles:

| Variable | Uso |
| --- | --- |
| `VITE_SITE_URL` | No se consulta actualmente; la URL canónica se define en `src/i18n/routeManifest.json`. |
| `VITE_WHATSAPP_NUMBER` | Número internacional con código de país, solo dígitos. Si falta o no es válido, se usa el número oficial definido en `src/config/contact.ts`. |
| `VITE_CONTACT_EMAIL` | Dirección oficial de contacto (`el.oraculo.dorado.1@gmail.com` por defecto en `src/config/contact.ts`). Puede sobrescribirse mediante esta variable de entorno y permite preparar mensajes desde el formulario y enlaces `mailto:`. |
| `VITE_FACEBOOK_URL` / `VITE_INSTAGRAM_URL` | Enlaces sociales; por defecto usan los perfiles proporcionados por el cliente y pueden sobrescribirse. |
| `VITE_GA4_ID` | ID de GA4 (`G-WL13R6W3FL`), usado como alternativa directa solo si GTM no está instalado. En producción, GA4 se gestiona mediante GTM. |
| `VITE_GSC_VERIFICATION` | Token de verificación de Google Search Console (opcional si ya se usa archivo HTML). |
| `VITE_META_PIXEL_ID` | ID numérico de Meta Pixel (opcional). |

### Variables recomendadas en Vercel (Producción)

Configura estas variables en **Project Settings → Environment Variables** en Vercel antes de desplegar:

- `VITE_WHATSAPP_NUMBER=15205981736`
- `VITE_CONTACT_EMAIL=el.oraculo.dorado.1@gmail.com`

Google Tag Manager se instala con el snippet del contenedor `GTM-PLPCS9KC` en `index.html`; no requiere una variable de entorno. La configuración de GA4 en producción debe usar el ID `G-WL13R6W3FL` dentro del contenedor GTM. Con el snippet presente, `analytics.ts` no carga gtag.js directamente y envía los eventos de la aplicación a `dataLayer`, evitando una segunda inicialización directa de GA4. La alternativa `VITE_GA4_ID` solo se utiliza si el snippet GTM no está presente.

### Eventos de clic de WhatsApp

Cada enlace de WhatsApp instrumentado envía una sola entrada `whatsapp_click` desde React a `dataLayer`, con `service`, `placement`, `page_path`, `page_title`, `link_url` y `link_text`. Los clics de paquetes de Tarot conservan además sus parámetros de paquete y precio.

Para consumir esos parámetros en GTM, crea variables de tipo **Variable de capa de datos** para cada clave. Configura la etiqueta existente `GA4 - WhatsApp Click` con el activador **Evento personalizado** cuyo nombre sea exactamente `whatsapp_click`, y asigna los seis parámetros GA4 a sus variables de capa de datos. Retira `Click - WhatsApp` de esa etiqueta; no dejes ambos activadores conectados a la misma etiqueta, porque el clic nativo de GTM y el evento de React son señales distintas y podrían enviar dos eventos. No publiques el contenedor hasta validar el flujo en Vista previa.

### Navegación SPA en GTM

React envía un evento `virtual_page_view` en cada cambio de ruta, con `page_path`, `page_location` y `page_title`. En GTM, configura el activador de tipo **Evento personalizado** con nombre `virtual_page_view` y úsalo en una etiqueta de evento GA4 `page_view`, asignando esos tres parámetros. Desactiva el envío automático de `page_view` en la etiqueta de configuración de GA4 para evitar duplicados; valida en Vista previa y DebugView antes de publicar.

## SEO, Prerenderizado y dominio

El build prerenderiza las rutas españolas del manifiesto en `dist/`, incluyendo contenido React, título, descripción, canonical, Open Graph y JSON-LD. El cliente hidrata esas páginas y actualiza los metadatos al navegar sin recargar. `scripts/generate-sitemap.mjs` genera un sitemap exclusivamente español desde el mismo manifiesto. Vercel tiene redirecciones permanentes para las rutas inglesas antiguas y el build genera `404.html`; la respuesta HTTP 404 debe confirmarse en un Preview autorizado, no con Vite Preview.

Los enlaces de Facebook e Instagram suministrados por el cliente ya están conectados; las variables `VITE_FACEBOOK_URL` y `VITE_INSTAGRAM_URL` permiten reemplazarlos si cambia la configuración.
