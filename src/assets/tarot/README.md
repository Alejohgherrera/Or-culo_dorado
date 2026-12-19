# Optimización y procedencia de imágenes

El sitio utiliza derivados WebP generados localmente con `npm run optimize:images`.
El optimizador conserva los originales de `src/logos` y `src/cartas`, reduce las
imágenes sin ampliarlas y escribe los derivados en `public/cover.webp` y
`src/assets/webp`.

## Ilustraciones de Tarot generadas mediante ImageGen

El propietario del proyecto confirma que las nueve ilustraciones fueron
generadas por ChatGPT mediante OpenAI ImageGen para El Oráculo Dorado.
Las rutas originales y sus derivados son:

| Carta | Archivo original | Versión WebP | Procedencia | Uso previsto | Observación |
| --- | --- | --- | --- | --- | --- |
| The Star | [src/cartas/la extrella.jpeg](<../../cartas/la extrella.jpeg>) | [src/assets/webp/tarot-star.webp](../webp/tarot-star.webp) | OpenAI ImageGen | Sitio web comercial de El Oráculo Dorado | Generada mediante IA; sin certificado individual de licencia. |
| The High Priestess | [src/cartas/La Sacerdotisa Dorada.png](<../../cartas/La Sacerdotisa Dorada.png>) | [src/assets/webp/tarot-high-priestess.webp](../webp/tarot-high-priestess.webp) | OpenAI ImageGen | Sitio web comercial de El Oráculo Dorado | Generada mediante IA; sin certificado individual de licencia. |
| The Sun | [src/cartas/el sol.jpeg](<../../cartas/el sol.jpeg>) | [src/assets/webp/tarot-sun.webp](../webp/tarot-sun.webp) | OpenAI ImageGen | Sitio web comercial de El Oráculo Dorado | Generada mediante IA; sin certificado individual de licencia. |
| The Hermit | [src/cartas/El Hermitaño.jpeg](<../../cartas/El Hermitaño.jpeg>) | [src/assets/webp/tarot-hermit.webp](../webp/tarot-hermit.webp) | OpenAI ImageGen | Sitio web comercial de El Oráculo Dorado | Generada mediante IA; sin certificado individual de licencia. |
| Temperance | [src/cartas/la templanza.jpeg](<../../cartas/la templanza.jpeg>) | [src/assets/webp/tarot-temperance.webp](../webp/tarot-temperance.webp) | OpenAI ImageGen | Sitio web comercial de El Oráculo Dorado | Generada mediante IA; sin certificado individual de licencia. |
| The Empress | [src/cartas/La Emperatriz_ Reina de la Naturaleza.png](<../../cartas/La Emperatriz_ Reina de la Naturaleza.png>) | [src/assets/webp/tarot-empress.webp](../webp/tarot-empress.webp) | OpenAI ImageGen | Sitio web comercial de El Oráculo Dorado | Generada mediante IA; sin certificado individual de licencia. |
| Five of Pentacles | [src/cartas/Five of Pentacles _ Vintage, Spiritual _ Framed Prints & Posters_ – Animato.jpg](<../../cartas/Five of Pentacles _ Vintage, Spiritual _ Framed Prints & Posters_ – Animato.jpg>) | [src/assets/webp/tarot-five-pentacles.webp](../webp/tarot-five-pentacles.webp) | OpenAI ImageGen | Sitio web comercial de El Oráculo Dorado | Generada mediante IA; sin certificado individual de licencia. |
| Wheel of Fortune | [src/cartas/Giant Rider-Waite® Tarot Deck _ U. S. Games Systems, Inc._ – Archaic Sanctum.jpg](<../../cartas/Giant Rider-Waite® Tarot Deck _ U. S. Games Systems, Inc._ – Archaic Sanctum.jpg>) | [src/assets/webp/tarot-wheel-of-fortune.webp](../webp/tarot-wheel-of-fortune.webp) | OpenAI ImageGen | Sitio web comercial de El Oráculo Dorado | Generada mediante IA; sin certificado individual de licencia. |
| The Lovers | [src/cartas/The Lovers Tarot card meaning_ Attraction, love, beauty, trials.jpg](<../../cartas/The Lovers Tarot card meaning_ Attraction, love, beauty, trials.jpg>) | [src/assets/webp/tarot-lovers.webp](../webp/tarot-lovers.webp) | OpenAI ImageGen | Sitio web comercial de El Oráculo Dorado | Generada mediante IA; sin certificado individual de licencia. |

Las ilustraciones de Tarot enumeradas fueron generadas mediante OpenAI ImageGen
para el proyecto El Oráculo Dorado. Entre OpenAI y el usuario, los resultados
generados pertenecen al usuario en la medida permitida por la legislación
aplicable y están sujetos a los términos de OpenAI. Esta declaración documenta
la procedencia informada por el propietario; no constituye una garantía de
exclusividad ni de ausencia de similitudes con obras de terceros.

La ilustración de Temperance contiene el texto “Tarot Josnell”; su relación con
una fuente o licencia no está verificada y no se atribuye a ese nombre.
La interfaz presenta las ilustraciones como reinterpretaciones digitales, no
como escaneos originales de Rider-Waite-Smith.

## Otros recursos gráficos

- **Fotografías e imágenes de servicios:** Procedencia pendiente de verificación.
- **Logotipo:** Procedencia pendiente de verificación. `src/logos/logo.jpeg` es
  el original utilizado para generar `src/assets/webp/brand-mark.webp`.
- **Portadas y fondos:** Procedencia pendiente de verificación.
  `src/logos/Portada.jpeg` es el original utilizado para generar la portada WebP
  y sus variantes AVIF.
- **Iconos y otros recursos gráficos:** Procedencia pendiente de verificación.
  La aplicación utiliza iconos de `lucide-react`; sus condiciones de licencia
  se detallan más abajo y las de otros iconos deben revisarse por separado.

### Inventario individual y evidencias pendientes

Las relaciones entre originales y derivados constan en
[`scripts/optimize-images.mjs`](../../../scripts/optimize-images.mjs). Las cuatro
imágenes de servicios y la marca de `public` son idénticas a sus derivados de
`src/assets/webp`. Para los recursos marcados como pendientes, la existencia
de un archivo o de un derivado no acredita por sí sola el permiso comercial.

| Recurso | Rutas y evidencia disponible | Procedencia conocida | Evidencia pendiente | Autorización comercial |
| --- | --- | --- | --- | --- |
| Servicio de amor | [Original](<../images/Shop The Perfect Valentine's Day Gifts Collection_ – IGLU.jpg>), [derivado](../webp/service-love.webp) y [copia pública](../../../public/service-love.webp). | Procedencia pendiente de verificación. | Fuente, titular, licencia y atribución aplicable. | Pendiente. |
| Servicio de endulzamiento | [Original](<../images/Ritual de Fin de Año para atraer el Amor_ pareja, reconciliación o fortalecer vínculo.jpg>), [derivado](../webp/service-sweetening.webp) y [copia pública](../../../public/service-sweetening.webp). | Procedencia pendiente de verificación. | Fuente, titular, licencia y atribución aplicable. | Pendiente. |
| Servicio de Tarot | [Original](<../images/Free Tarot Readings Online — Card Spreads _ MysticPull.jpg>), [derivado](../webp/service-tarot.webp) y [copia pública](../../../public/service-tarot.webp). | Procedencia pendiente de verificación; no forma parte de las nueve cartas. | Fuente, titular, licencia y atribución aplicable. | Pendiente. |
| Servicio de limpieza | [Original](<../images/Sauge et esprits _ 4 traditions, un même rituel_ – Aura Senteurs.jpg>), [derivado](../webp/service-cleansing.webp) y [copia pública](../../../public/service-cleansing.webp). | Procedencia pendiente de verificación. | Fuente, titular, licencia y atribución aplicable. | Pendiente. |
| Lecturas espirituales | [El Ermitaño](../webp/tarot-hermit.webp) y su [copia pública](../../../public/tarot-hermit.webp), utilizadas en Tarot y servicios. | Una de las nueve ilustraciones ImageGen confirmadas por el propietario. | Verificar las condiciones aplicables al uso previsto; no hay certificado individual. | Pendiente de verificar condiciones. |
| Imagen adicional almacenada | [Original](<../images/13 erros em banhos energéticos e como evitá-los - Seja guiado por conhecimentos milenares e encontre a magia que reside dentro de você.jpg>); no se identificó un uso en componentes ni en el optimizador. | Procedencia pendiente de verificación. | Fuente, titular, licencia, atribución y uso previsto. | Desconocida. |
| Logotipo | [Original](../../logos/logo.jpeg), [derivado](../webp/brand-mark.webp), [copia pública](../../../public/brand-mark.webp) y [copia ligera de 228 px](../../../public/brand-mark-small.webp) para la cabecera y el Tarot; iconos del sitio (`favicon.ico`, `favicon-48.png`, `favicon-96.png`, `apple-touch-icon.png`, `icon-192.png` e `icon-512.png` en `public/`), reducidos sin cambios de diseño por [`scripts/generate-icons.mjs`](../../../scripts/generate-icons.mjs). | Archivo proporcionado para la marca; autoría y derechos no documentados. | Titularidad y permisos comerciales y de marca. | Pendiente. |
| Portada y fondo principal | [Original](../../logos/Portada.jpeg), [WebP](../../../public/cover.webp), [AVIF](../../../public/cover.avif) y [AVIF móvil](../../../public/cover-mobile.avif). | Archivo proporcionado para la portada; autoría y derechos no documentados. | Fuente, titular, licencia y atribución aplicable. | Pendiente. |
| Iconos Lucide | `lucide-react`, declarado en [package.json](../../../package.json); el paquete instalado incluye su archivo `LICENSE`. | Paquete Lucide 0.468.0, con licencia ISC declarada. | Comprobar la conservación de avisos en la distribución y los derechos de marcas representadas. | Confirmada bajo ISC, sujeta a sus condiciones. |
| Favicon anterior | [public/favicon.svg](../../../public/favicon.svg); se conserva el archivo, pero [index.html](../../../index.html) ya no lo enlaza (los iconos actuales derivan del logotipo). | Procedencia pendiente de verificación. | Autoría, titularidad, licencia y permisos comerciales. | Pendiente. |

La licencia ISC del paquete Lucide permite el uso comercial condicionado a
conservar sus avisos de copyright y permiso en todas las copias. El archivo
de licencia también reconoce partes de Feather bajo MIT. Sus avisos deben
revisarse al distribuir el software; el texto revisado no exige un crédito
visible específico en la interfaz. Esta licencia no documenta por sí sola los
derechos de otros iconos o marcas.
