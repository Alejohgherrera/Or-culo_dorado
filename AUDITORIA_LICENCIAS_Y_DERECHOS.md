# Auditoría integral de licencias y derechos de terceros

## A. Resumen ejecutivo

- **Pendiente de verificación:** los avisos originales de los cinco paquetes con
  código renderizado aparecen íntegros por comparación binaria en
  `public/THIRD_PARTY_NOTICES.txt`; el archivo no identifica por nombre exacto
  todos esos paquetes ni contiene sus versiones verificadas. No se modificó.
- **Cumplido parcialmente:** `public/THIRD_PARTY_NOTICES.txt` y el archivo
  existente en `dist` son idénticos. El `dist` existente difiere del build
  aislado en 19 archivos del mismo nombre y en otros nombres: no demuestra que
  corresponda al código y entorno actuales.
- **Declaración del propietario:** todas las imágenes del proyecto fueron
  generadas mediante ChatGPT. Se registra como procedencia declarada, sin
  deducir origen de nombres de archivo ni prometer exclusividad.
- **Pendiente:** condiciones de recursos externos, exactitud de atribuciones,
  identificación de paquetes no instalados y comprobación del build completo
  con el aviso actual. Este informe no es asesoramiento jurídico.

## B. Dependencias

Se revisaron `package.json` y 158 entradas del lockfile: 85
instaladas y 73 no instaladas en la copia. Las versiones
instaladas del lock coinciden entre la copia y el repositorio. La clasificación
de producción sigue el grafo `dependencies`/`optionalDependencies`; los peers
pueden aparecer por separado en `npm ls`. «No detectado» significa ausencia de
módulos con `renderedLength` positivo en el bundle medido, no prueba universal
de ausencia en otras salidas o futuras compilaciones.

El análisis de Rollup en memoria identificó `lucide-react`, `react`,
`react-dom`, `react-router` y `scheduler`. `react-router-dom` reexporta React
Router, sin módulo propio renderizado en esa medición. La instalación contiene
`@img/sharp-wasm32` 0.35.6, `@emnapi/runtime` 1.11.3 y `tslib` 2.9.1;
`npm ls` los señala como extraneous, mientras el lock los marca de desarrollo
opcionales. No se detectaron módulos suyos en el bundle. Esto no justifica
eliminarlos ni determina su uso en otras plataformas o herramientas.

La expresión de `@img/sharp-wasm32`, **Apache-2.0 AND LGPL-3.0-or-later AND
MIT**, es acumulativa: distribuir los componentes pertinentes puede activar
obligaciones de cada licencia, incluidas condiciones y avisos de Apache y,
según la distribución y el enlace, obligaciones de LGPL. No basta llamarla MIT.
Aquí no se ha demostrado distribución de ese paquete en el sitio.

En la tabla, el archivo de licencia se buscó en la raíz del paquete instalado;
su ausencia requiere revisión, no demuestra ausencia de licencia. Las URL de
repositorio provienen de metadatos de paquetes instalados; «No disponible»
incluye paquetes no instalados. Las obligaciones MIT/ISC de los paquetes
distribuidos comprenden conservar avisos y permisos aplicables; los detalles
de otras expresiones requieren examinar sus textos y forma de distribución.

| Paquete | Versión instalada o lock | Tipo | Licencia declarada | Archivo original | Repositorio declarado | Código en bundle | Estado de cumplimiento |
| --- | --- | --- | --- | --- | --- | --- | --- |
| @babel/code-frame | 7.29.17 | desarrollo | MIT | `node_modules/@babel/code-frame/LICENSE` | https://github.com/babel/babel | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| @babel/compat-data | 7.29.17 | desarrollo | MIT | `node_modules/@babel/compat-data/LICENSE` | https://github.com/babel/babel | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| @babel/core | 7.29.17 | desarrollo | MIT | `node_modules/@babel/core/LICENSE` | https://github.com/babel/babel | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| @babel/generator | 7.29.17 | desarrollo | MIT | `node_modules/@babel/generator/LICENSE` | https://github.com/babel/babel | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| @babel/helper-compilation-targets | 7.29.17 | desarrollo | MIT | `node_modules/@babel/helper-compilation-targets/LICENSE` | https://github.com/babel/babel | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| @babel/helper-globals | 7.29.17 | desarrollo | MIT | `node_modules/@babel/helper-globals/LICENSE` | https://github.com/babel/babel | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| @babel/helper-module-imports | 7.29.17 | desarrollo | MIT | `node_modules/@babel/helper-module-imports/LICENSE` | https://github.com/babel/babel | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| @babel/helper-module-transforms | 7.29.17 | desarrollo | MIT | `node_modules/@babel/helper-module-transforms/LICENSE` | https://github.com/babel/babel | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| @babel/helper-plugin-utils | 7.29.17 | desarrollo | MIT | `node_modules/@babel/helper-plugin-utils/LICENSE` | https://github.com/babel/babel | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| @babel/helper-string-parser | 7.29.17 | desarrollo | MIT | `node_modules/@babel/helper-string-parser/LICENSE` | https://github.com/babel/babel | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| @babel/helper-validator-identifier | 7.29.17 | desarrollo | MIT | `node_modules/@babel/helper-validator-identifier/LICENSE` | https://github.com/babel/babel | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| @babel/helper-validator-option | 7.29.17 | desarrollo | MIT | `node_modules/@babel/helper-validator-option/LICENSE` | https://github.com/babel/babel | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| @babel/helpers | 7.29.17 | desarrollo | MIT | `node_modules/@babel/helpers/LICENSE` | https://github.com/babel/babel | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| @babel/parser | 7.29.17 | desarrollo | MIT | `node_modules/@babel/parser/LICENSE` | https://github.com/babel/babel | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| @babel/plugin-transform-react-jsx-self | 7.29.7 | desarrollo | MIT | `node_modules/@babel/plugin-transform-react-jsx-self/LICENSE` | https://github.com/babel/babel | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| @babel/plugin-transform-react-jsx-source | 7.29.7 | desarrollo | MIT | `node_modules/@babel/plugin-transform-react-jsx-source/LICENSE` | https://github.com/babel/babel | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| @babel/template | 7.29.17 | desarrollo | MIT | `node_modules/@babel/template/LICENSE` | https://github.com/babel/babel | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| @babel/traverse | 7.29.17 | desarrollo | MIT | `node_modules/@babel/traverse/LICENSE` | https://github.com/babel/babel | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| @babel/types | 7.29.17 | desarrollo | MIT | `node_modules/@babel/types/LICENSE` | https://github.com/babel/babel | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| @emnapi/runtime | 1.11.3 | desarrollo, opcional, extraneous en npm ls | MIT | `node_modules/@emnapi/runtime/LICENSE` | https://github.com/toyobayashi/emnapi | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| @esbuild/aix-ppc64 | No instalada; lock 0.25.12 | desarrollo, opcional, no instalada | MIT | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @esbuild/android-arm | No instalada; lock 0.25.12 | desarrollo, opcional, no instalada | MIT | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @esbuild/android-arm64 | No instalada; lock 0.25.12 | desarrollo, opcional, no instalada | MIT | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @esbuild/android-x64 | No instalada; lock 0.25.12 | desarrollo, opcional, no instalada | MIT | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @esbuild/darwin-arm64 | No instalada; lock 0.25.12 | desarrollo, opcional, no instalada | MIT | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @esbuild/darwin-x64 | 0.25.12 | desarrollo, opcional | MIT | No localizado | https://github.com/evanw/esbuild | No detectado | Pendiente: no se localizó archivo en raíz del paquete |
| @esbuild/freebsd-arm64 | No instalada; lock 0.25.12 | desarrollo, opcional, no instalada | MIT | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @esbuild/freebsd-x64 | No instalada; lock 0.25.12 | desarrollo, opcional, no instalada | MIT | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @esbuild/linux-arm | No instalada; lock 0.25.12 | desarrollo, opcional, no instalada | MIT | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @esbuild/linux-arm64 | No instalada; lock 0.25.12 | desarrollo, opcional, no instalada | MIT | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @esbuild/linux-ia32 | No instalada; lock 0.25.12 | desarrollo, opcional, no instalada | MIT | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @esbuild/linux-loong64 | No instalada; lock 0.25.12 | desarrollo, opcional, no instalada | MIT | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @esbuild/linux-mips64el | No instalada; lock 0.25.12 | desarrollo, opcional, no instalada | MIT | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @esbuild/linux-ppc64 | No instalada; lock 0.25.12 | desarrollo, opcional, no instalada | MIT | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @esbuild/linux-riscv64 | No instalada; lock 0.25.12 | desarrollo, opcional, no instalada | MIT | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @esbuild/linux-s390x | No instalada; lock 0.25.12 | desarrollo, opcional, no instalada | MIT | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @esbuild/linux-x64 | No instalada; lock 0.25.12 | desarrollo, opcional, no instalada | MIT | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @esbuild/netbsd-arm64 | No instalada; lock 0.25.12 | desarrollo, opcional, no instalada | MIT | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @esbuild/netbsd-x64 | No instalada; lock 0.25.12 | desarrollo, opcional, no instalada | MIT | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @esbuild/openbsd-arm64 | No instalada; lock 0.25.12 | desarrollo, opcional, no instalada | MIT | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @esbuild/openbsd-x64 | No instalada; lock 0.25.12 | desarrollo, opcional, no instalada | MIT | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @esbuild/openharmony-arm64 | No instalada; lock 0.25.12 | desarrollo, opcional, no instalada | MIT | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @esbuild/sunos-x64 | No instalada; lock 0.25.12 | desarrollo, opcional, no instalada | MIT | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @esbuild/win32-arm64 | No instalada; lock 0.25.12 | desarrollo, opcional, no instalada | MIT | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @esbuild/win32-ia32 | No instalada; lock 0.25.12 | desarrollo, opcional, no instalada | MIT | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @esbuild/win32-x64 | No instalada; lock 0.25.12 | desarrollo, opcional, no instalada | MIT | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @img/colour | 1.1.0 | desarrollo | MIT | `node_modules/@img/colour/LICENSE.md` | https://github.com/lovell/colour | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| @img/sharp-darwin-arm64 | No instalada; lock 0.35.6 | desarrollo, opcional, no instalada | Apache-2.0 | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @img/sharp-darwin-x64 | 0.35.6 | desarrollo, opcional | Apache-2.0 | `node_modules/@img/sharp-darwin-x64/LICENSE` | https://github.com/lovell/sharp | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| @img/sharp-freebsd-wasm32 | No instalada; lock 0.35.6 | desarrollo, opcional, no instalada | Apache-2.0 | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @img/sharp-libvips-darwin-arm64 | No instalada; lock 1.3.5 | desarrollo, opcional, no instalada | LGPL-3.0-or-later | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @img/sharp-libvips-darwin-x64 | 1.3.5 | desarrollo, opcional | LGPL-3.0-or-later | No localizado | https://github.com/lovell/sharp-libvips | No detectado | Pendiente: no se localizó archivo en raíz del paquete |
| @img/sharp-libvips-linux-arm | No instalada; lock 1.3.5 | desarrollo, opcional, no instalada | LGPL-3.0-or-later | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @img/sharp-libvips-linux-arm64 | No instalada; lock 1.3.5 | desarrollo, opcional, no instalada | LGPL-3.0-or-later | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @img/sharp-libvips-linux-ppc64 | No instalada; lock 1.3.5 | desarrollo, opcional, no instalada | LGPL-3.0-or-later | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @img/sharp-libvips-linux-riscv64 | No instalada; lock 1.3.5 | desarrollo, opcional, no instalada | LGPL-3.0-or-later | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @img/sharp-libvips-linux-s390x | No instalada; lock 1.3.5 | desarrollo, opcional, no instalada | LGPL-3.0-or-later | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @img/sharp-libvips-linux-x64 | No instalada; lock 1.3.5 | desarrollo, opcional, no instalada | LGPL-3.0-or-later | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @img/sharp-libvips-linuxmusl-arm64 | No instalada; lock 1.3.5 | desarrollo, opcional, no instalada | LGPL-3.0-or-later | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @img/sharp-libvips-linuxmusl-x64 | No instalada; lock 1.3.5 | desarrollo, opcional, no instalada | LGPL-3.0-or-later | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @img/sharp-linux-arm | No instalada; lock 0.35.6 | desarrollo, opcional, no instalada | Apache-2.0 | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @img/sharp-linux-arm64 | No instalada; lock 0.35.6 | desarrollo, opcional, no instalada | Apache-2.0 | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @img/sharp-linux-ppc64 | No instalada; lock 0.35.6 | desarrollo, opcional, no instalada | Apache-2.0 | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @img/sharp-linux-riscv64 | No instalada; lock 0.35.6 | desarrollo, opcional, no instalada | Apache-2.0 | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @img/sharp-linux-s390x | No instalada; lock 0.35.6 | desarrollo, opcional, no instalada | Apache-2.0 | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @img/sharp-linux-x64 | No instalada; lock 0.35.6 | desarrollo, opcional, no instalada | Apache-2.0 | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @img/sharp-linuxmusl-arm64 | No instalada; lock 0.35.6 | desarrollo, opcional, no instalada | Apache-2.0 | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @img/sharp-linuxmusl-x64 | No instalada; lock 0.35.6 | desarrollo, opcional, no instalada | Apache-2.0 | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @img/sharp-wasm32 | 0.35.6 | desarrollo, opcional, extraneous en npm ls | Apache-2.0 AND LGPL-3.0-or-later AND MIT | `node_modules/@img/sharp-wasm32/LICENSE` | https://github.com/lovell/sharp | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| @img/sharp-webcontainers-wasm32 | No instalada; lock 0.35.6 | desarrollo, opcional, no instalada | Apache-2.0 | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @img/sharp-win32-arm64 | No instalada; lock 0.35.6 | desarrollo, opcional, no instalada | Apache-2.0 AND LGPL-3.0-or-later | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @img/sharp-win32-ia32 | No instalada; lock 0.35.6 | desarrollo, opcional, no instalada | Apache-2.0 AND LGPL-3.0-or-later | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @img/sharp-win32-x64 | No instalada; lock 0.35.6 | desarrollo, opcional, no instalada | Apache-2.0 AND LGPL-3.0-or-later | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @jridgewell/gen-mapping | 0.3.13 | desarrollo | MIT | `node_modules/@jridgewell/gen-mapping/LICENSE` | https://github.com/jridgewell/sourcemaps | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| @jridgewell/remapping | 2.3.5 | desarrollo | MIT | `node_modules/@jridgewell/remapping/LICENSE` | https://github.com/jridgewell/sourcemaps | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| @jridgewell/resolve-uri | 3.1.3 | desarrollo | MIT | `node_modules/@jridgewell/resolve-uri/LICENSE` | https://github.com/jridgewell/resolve-uri | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| @jridgewell/sourcemap-codec | 1.6.0 | desarrollo | MIT | `node_modules/@jridgewell/sourcemap-codec/LICENSE` | https://github.com/jridgewell/sourcemaps | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| @jridgewell/trace-mapping | 0.3.31 | desarrollo | MIT | `node_modules/@jridgewell/trace-mapping/LICENSE` | https://github.com/jridgewell/sourcemaps | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| @rolldown/pluginutils | 1.0.0-beta.27 | desarrollo | MIT | `node_modules/@rolldown/pluginutils/LICENSE` | https://github.com/rolldown/rolldown | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| @rollup/rollup-android-arm-eabi | No instalada; lock 4.70.1 | desarrollo, opcional, no instalada | MIT | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @rollup/rollup-android-arm64 | No instalada; lock 4.70.1 | desarrollo, opcional, no instalada | MIT | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @rollup/rollup-android-x64 | No instalada; lock 4.70.1 | desarrollo, opcional, no instalada | MIT | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @rollup/rollup-darwin-arm64 | No instalada; lock 4.70.1 | desarrollo, opcional, no instalada | MIT | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @rollup/rollup-darwin-x64 | 4.70.1 | desarrollo, opcional | MIT | `node_modules/@rollup/rollup-darwin-x64/LICENSE.md` | https://github.com/rollup/rollup | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| @rollup/rollup-freebsd-arm64 | No instalada; lock 4.70.1 | desarrollo, opcional, no instalada | MIT | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @rollup/rollup-freebsd-x64 | No instalada; lock 4.70.1 | desarrollo, opcional, no instalada | MIT | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @rollup/rollup-linux-arm-gnueabihf | No instalada; lock 4.70.1 | desarrollo, opcional, no instalada | MIT | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @rollup/rollup-linux-arm-musleabihf | No instalada; lock 4.70.1 | desarrollo, opcional, no instalada | MIT | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @rollup/rollup-linux-arm64-gnu | No instalada; lock 4.70.1 | desarrollo, opcional, no instalada | MIT | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @rollup/rollup-linux-arm64-musl | No instalada; lock 4.70.1 | desarrollo, opcional, no instalada | MIT | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @rollup/rollup-linux-loong64-gnu | No instalada; lock 4.70.1 | desarrollo, opcional, no instalada | MIT | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @rollup/rollup-linux-loong64-musl | No instalada; lock 4.70.1 | desarrollo, opcional, no instalada | MIT | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @rollup/rollup-linux-ppc64-gnu | No instalada; lock 4.70.1 | desarrollo, opcional, no instalada | MIT | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @rollup/rollup-linux-ppc64-musl | No instalada; lock 4.70.1 | desarrollo, opcional, no instalada | MIT | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @rollup/rollup-linux-riscv64-gnu | No instalada; lock 4.70.1 | desarrollo, opcional, no instalada | MIT | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @rollup/rollup-linux-riscv64-musl | No instalada; lock 4.70.1 | desarrollo, opcional, no instalada | MIT | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @rollup/rollup-linux-s390x-gnu | No instalada; lock 4.70.1 | desarrollo, opcional, no instalada | MIT | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @rollup/rollup-linux-x64-gnu | No instalada; lock 4.70.1 | desarrollo, opcional, no instalada | MIT | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @rollup/rollup-linux-x64-musl | No instalada; lock 4.70.1 | desarrollo, opcional, no instalada | MIT | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @rollup/rollup-openbsd-x64 | No instalada; lock 4.70.1 | desarrollo, opcional, no instalada | MIT | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @rollup/rollup-openharmony-arm64 | No instalada; lock 4.70.1 | desarrollo, opcional, no instalada | MIT | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @rollup/rollup-win32-arm64-msvc | No instalada; lock 4.70.1 | desarrollo, opcional, no instalada | MIT | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @rollup/rollup-win32-ia32-msvc | No instalada; lock 4.70.1 | desarrollo, opcional, no instalada | MIT | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @rollup/rollup-win32-x64-gnu | No instalada; lock 4.70.1 | desarrollo, opcional, no instalada | MIT | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @rollup/rollup-win32-x64-msvc | No instalada; lock 4.70.1 | desarrollo, opcional, no instalada | MIT | No localizado | No disponible | No detectado | Pendiente: paquete no instalado |
| @types/babel__core | 7.20.5 | desarrollo | MIT | `node_modules/@types/babel__core/LICENSE` | https://github.com/DefinitelyTyped/DefinitelyTyped | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| @types/babel__generator | 7.27.0 | desarrollo | MIT | `node_modules/@types/babel__generator/LICENSE` | https://github.com/DefinitelyTyped/DefinitelyTyped | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| @types/babel__template | 7.4.4 | desarrollo | MIT | `node_modules/@types/babel__template/LICENSE` | https://github.com/DefinitelyTyped/DefinitelyTyped | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| @types/babel__traverse | 7.28.0 | desarrollo | MIT | `node_modules/@types/babel__traverse/LICENSE` | https://github.com/DefinitelyTyped/DefinitelyTyped | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| @types/estree | 1.0.11 | desarrollo | MIT | `node_modules/@types/estree/LICENSE` | https://github.com/DefinitelyTyped/DefinitelyTyped | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| @types/prop-types | 15.7.15 | transitiva/por clasificar | MIT | `node_modules/@types/prop-types/LICENSE` | https://github.com/DefinitelyTyped/DefinitelyTyped | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| @types/react | 18.3.32 | transitiva/por clasificar | MIT | `node_modules/@types/react/LICENSE` | https://github.com/DefinitelyTyped/DefinitelyTyped | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| @types/react-dom | 18.3.7 | desarrollo | MIT | `node_modules/@types/react-dom/LICENSE` | https://github.com/DefinitelyTyped/DefinitelyTyped | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| @vitejs/plugin-react | 4.7.0 | desarrollo | MIT | `node_modules/@vitejs/plugin-react/LICENSE` | https://github.com/vitejs/vite-plugin-react | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| baseline-browser-mapping | 2.11.43 | desarrollo | Apache-2.0 | `node_modules/baseline-browser-mapping/LICENSE.txt` | https://github.com/web-platform-dx/baseline-browser-mapping | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| browserslist | 4.29.6 | desarrollo | MIT | `node_modules/browserslist/LICENSE` | No disponible | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| caniuse-lite | 1.0.30001832 | desarrollo | CC-BY-4.0 | `node_modules/caniuse-lite/LICENSE` | No disponible | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| convert-source-map | 2.0.0 | desarrollo | MIT | `node_modules/convert-source-map/LICENSE` | No disponible | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| cookie | 1.1.1 | producción transitiva | MIT | `node_modules/cookie/LICENSE` | No disponible | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| csstype | 3.2.4 | transitiva/por clasificar | MIT | `node_modules/csstype/LICENSE` | https://github.com/frenic/csstype | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| debug | 4.4.3 | desarrollo | MIT | `node_modules/debug/LICENSE` | No disponible | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| detect-libc | 2.1.2 | desarrollo | Apache-2.0 | `node_modules/detect-libc/LICENSE` | No disponible | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| electron-to-chromium | 1.5.502 | desarrollo | ISC | `node_modules/electron-to-chromium/LICENSE` | https://github.com/Kilian/electron-to-chromium | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| esbuild | 0.25.12 | desarrollo | MIT | `node_modules/esbuild/LICENSE.md` | https://github.com/evanw/esbuild | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| escalade | 3.2.0 | desarrollo | MIT | `node_modules/escalade/license` | No disponible | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| fdir | 6.5.0 | desarrollo | MIT | `node_modules/fdir/LICENSE` | https://github.com/thecodrr/fdir | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| fsevents | 2.3.3 | desarrollo, opcional | MIT | `node_modules/fsevents/LICENSE` | https://github.com/fsevents/fsevents | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| gensync | 1.0.0-beta.2 | desarrollo | MIT | `node_modules/gensync/LICENSE` | https://github.com/loganfsmyth/gensync | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| js-tokens | 4.0.0 | producción transitiva | MIT | `node_modules/js-tokens/LICENSE` | No disponible | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| jsesc | 3.1.0 | desarrollo | MIT | `node_modules/jsesc/LICENSE-MIT.txt` | https://github.com/mathiasbynens/jsesc | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| json5 | 2.2.3 | desarrollo | MIT | `node_modules/json5/LICENSE.md` | https://github.com/json5/json5 | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| loose-envify | 1.4.0 | producción transitiva | MIT | `node_modules/loose-envify/LICENSE` | No disponible | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| lru-cache | 5.1.1 | desarrollo | ISC | `node_modules/lru-cache/LICENSE` | No disponible | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| lucide-react | 0.468.0 | producción directa | ISC | `node_modules/lucide-react/LICENSE` | https://github.com/lucide-icons/lucide | Sí | Aviso íntegro presente; identificación de paquete/versión pendiente |
| ms | 2.1.3 | desarrollo | MIT | `node_modules/ms/license.md` | No disponible | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| nanoid | 3.3.20 | desarrollo | MIT | `node_modules/nanoid/LICENSE` | No disponible | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| node-releases | 2.0.67 | desarrollo | MIT | `node_modules/node-releases/LICENSE` | https://github.com/chicoxyzzy/node-releases | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| picocolors | 1.1.1 | desarrollo | ISC | `node_modules/picocolors/LICENSE` | No disponible | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| picomatch | 4.0.7 | desarrollo | MIT | `node_modules/picomatch/LICENSE` | No disponible | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| postcss | 8.5.34 | desarrollo | MIT | `node_modules/postcss/LICENSE` | No disponible | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| react | 18.3.1 | producción directa | MIT | `node_modules/react/LICENSE` | https://github.com/facebook/react | Sí | Aviso íntegro presente; identificación de paquete/versión pendiente |
| react-dom | 18.3.1 | producción directa | MIT | `node_modules/react-dom/LICENSE` | https://github.com/facebook/react | Sí | Aviso íntegro presente; identificación de paquete/versión pendiente |
| react-refresh | 0.17.0 | desarrollo | MIT | `node_modules/react-refresh/LICENSE` | https://github.com/facebook/react | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| react-router | 7.18.7 | producción directa | MIT | `node_modules/react-router/LICENSE.md` | https://github.com/remix-run/react-router | Sí | Aviso íntegro presente; identificación de paquete/versión pendiente |
| react-router-dom | 7.18.7 | producción directa | MIT | `node_modules/react-router-dom/LICENSE.md` | https://github.com/remix-run/react-router | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| rollup | 4.70.1 | desarrollo | MIT | `node_modules/rollup/LICENSE.md` | https://github.com/rollup/rollup | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| scheduler | 0.23.2 | producción transitiva | MIT | `node_modules/scheduler/LICENSE` | https://github.com/facebook/react | Sí | Aviso íntegro presente; identificación de paquete/versión pendiente |
| semver | 6.3.2 | desarrollo | ISC | `node_modules/semver/LICENSE` | https://github.com/npm/node-semver | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| set-cookie-parser | 2.7.3 | producción transitiva | MIT | `node_modules/set-cookie-parser/LICENSE` | No disponible | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| sharp | 0.35.6 | desarrollo | Apache-2.0 | `node_modules/sharp/LICENSE` | https://github.com/lovell/sharp | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| semver | 7.8.6 | desarrollo | ISC | `node_modules/sharp/node_modules/semver/LICENSE` | https://github.com/npm/node-semver | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| source-map-js | 1.3.0 | desarrollo | BSD-3-Clause | `node_modules/source-map-js/LICENSE` | No disponible | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| tinyglobby | 0.2.17 | desarrollo | MIT | `node_modules/tinyglobby/LICENSE` | https://github.com/SuperchupuDev/tinyglobby | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| tslib | 2.9.1 | desarrollo, opcional, extraneous en npm ls | 0BSD | `node_modules/tslib/LICENSE.txt` | https://github.com/Microsoft/tslib | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| typescript | 5.9.3 | desarrollo | Apache-2.0 | `node_modules/typescript/LICENSE.txt` | https://github.com/microsoft/TypeScript | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| update-browserslist-db | 1.4.0 | desarrollo | MIT | `node_modules/update-browserslist-db/LICENSE` | No disponible | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| vite | 6.4.6 | desarrollo | MIT | `node_modules/vite/LICENSE.md` | https://github.com/vitejs/vite | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |
| yallist | 3.1.1 | desarrollo | ISC | `node_modules/yallist/LICENSE` | https://github.com/isaacs/yallist | No detectado | No demostrado en bundle; revisar si se distribuye por otra vía |

Paquetes instalados sin archivo LICENSE/COPYING/NOTICE localizado en su raíz:
`@esbuild/darwin-x64`, `@img/sharp-libvips-darwin-x64`.
Revisar posibles avisos en subdirectorios o empaquetados en otros archivos.

## C. Licencias y avisos

- Lucide 0.468.0 declara ISC; su `LICENSE` reconoce contribuciones de Feather.
  Su licencia original aparece una vez completa en el aviso público.
- React 18.3.1, React DOM 18.3.1 y scheduler 0.23.2 comparten un archivo MIT
  idéntico que aparece tres veces; React Router y React Router DOM 7.18.7
  comparten otro que aparece dos veces. La repetición no se considera
  innecesaria sin verificar la asociación y atribución de cada sección.
- La comparación de bytes demuestra integridad de cada bloque buscado, no
  demuestra por sí sola que todos los avisos de subcomponentes estén presentes.
  Las cadenas de versión comprobadas no aparecen en el archivo; los nombres
  exactos de varios paquetes tampoco. Revisar identificación, atribuciones y
  avisos adicionales sin reemplazar textos originales por resúmenes.
- Fuentes originales: `node_modules/lucide-react/LICENSE`,
  `node_modules/react/LICENSE`, `node_modules/react-dom/LICENSE`,
  `node_modules/react-router/LICENSE.md`,
  `node_modules/react-router-dom/LICENSE.md` y `node_modules/scheduler/LICENSE`.
  Se consultaron las copias instaladas aisladas de las mismas versiones.

## D. Recursos gráficos, fuentes y servicios

El propietario declara que las imágenes del proyecto se generaron mediante
ChatGPT en esta conversación. La declaración incluye imágenes de servicios,
portada, logotipo y Tarot, independientemente de sus nombres. Es evidencia
declarada, no verificación técnica independiente; las condiciones aplicables,
la titularidad de marcas y la ausencia de similitudes siguen pendientes.
El README histórico conserva estados pendientes anteriores y debe revisarse
solo con autorización: no se cambió durante esta auditoría.

La tabla enumera todos los recursos locales gráficos, tipográficos y de vídeo
localizados. «Coincide» es igualdad de bytes con el `dist` existente, no
prueba que el recurso se solicite en tiempo de ejecución. La búsqueda de
referencias literales no excluye imports dinámicos, transformaciones o rutas
compuestas; los originales pueden usarse en `scripts/optimize-images.mjs`.

| Archivo | Presencia idéntica en dist existente | Referencia literal | Procedencia |
| --- | --- | --- | --- |
| `public/brand-mark.webp` | Sí: `dist/brand-mark.webp` | `src/components/BrandMark.tsx`, `src/components/TarotDraw.tsx`, `src/seo/metadata.ts`, `src/pages/HomePage.tsx` | ImageGen declarado por propietario; no verificación independiente |
| `public/cover-mobile.avif` | Sí: `dist/cover-mobile.avif` | `src/pages/HomePage.tsx`, `scripts/optimize-images.mjs` | ImageGen declarado por propietario; no verificación independiente |
| `public/cover.avif` | Sí: `dist/cover.avif` | `src/pages/HomePage.tsx`, `scripts/optimize-images.mjs` | ImageGen declarado por propietario; no verificación independiente |
| `public/cover.webp` | Sí: `dist/cover.webp` | `src/seo/metadata.ts`, `src/pages/HomePage.tsx`, `scripts/optimize-images.mjs`, `index.html` | ImageGen declarado por propietario; no verificación independiente |
| `public/favicon.svg` | Sí: `dist/favicon.svg` | `index.html` | ImageGen declarado por propietario; no verificación independiente; distinguir iconos y marcas de terceros |
| `public/service-cleansing.webp` | Sí: `dist/service-cleansing.webp` | `src/components/ServiceCard.tsx`, `scripts/optimize-images.mjs` | ImageGen declarado por propietario; no verificación independiente |
| `public/service-love.webp` | Sí: `dist/service-love.webp` | `src/components/ServiceCard.tsx`, `scripts/optimize-images.mjs` | ImageGen declarado por propietario; no verificación independiente |
| `public/service-sweetening.webp` | Sí: `dist/service-sweetening.webp` | `src/components/ServiceCard.tsx`, `scripts/optimize-images.mjs` | ImageGen declarado por propietario; no verificación independiente |
| `public/service-tarot.webp` | Sí: `dist/service-tarot.webp` | `src/components/ServiceCard.tsx`, `scripts/optimize-images.mjs` | ImageGen declarado por propietario; no verificación independiente |
| `public/tarot-hermit.webp` | Sí: `dist/tarot-hermit.webp`, `dist/assets/tarot-hermit-DksaTg_m.webp` | `src/components/TarotDraw.tsx`, `src/components/ServiceCard.tsx`, `scripts/optimize-images.mjs` | ImageGen declarado por propietario; no verificación independiente |
| `src/assets/images/13 erros em banhos energéticos e como evitá-los - Seja guiado por conhecimentos milenares e encontre a magia que reside dentro de você.jpg` | No idéntico detectado | Sin referencia literal detectada | ImageGen declarado por propietario; no verificación independiente |
| `src/assets/images/Free Tarot Readings Online — Card Spreads _ MysticPull.jpg` | No idéntico detectado | Sin referencia literal detectada | ImageGen declarado por propietario; no verificación independiente |
| `src/assets/images/Ritual de Fin de Año para atraer el Amor_ pareja, reconciliación o fortalecer vínculo.jpg` | No idéntico detectado | Sin referencia literal detectada | ImageGen declarado por propietario; no verificación independiente |
| `src/assets/images/Sauge et esprits _ 4 traditions, un même rituel_ – Aura Senteurs.jpg` | No idéntico detectado | Sin referencia literal detectada | ImageGen declarado por propietario; no verificación independiente |
| `src/assets/images/Shop The Perfect Valentine's Day Gifts Collection_ – IGLU.jpg` | No idéntico detectado | Sin referencia literal detectada | ImageGen declarado por propietario; no verificación independiente |
| `src/assets/webp/brand-mark.webp` | Sí: `dist/brand-mark.webp` | `src/components/BrandMark.tsx`, `src/components/TarotDraw.tsx`, `src/seo/metadata.ts`, `src/pages/HomePage.tsx` | ImageGen declarado por propietario; no verificación independiente |
| `src/assets/webp/service-cleansing.webp` | Sí: `dist/service-cleansing.webp` | `src/components/ServiceCard.tsx`, `scripts/optimize-images.mjs` | ImageGen declarado por propietario; no verificación independiente |
| `src/assets/webp/service-love.webp` | Sí: `dist/service-love.webp` | `src/components/ServiceCard.tsx`, `scripts/optimize-images.mjs` | ImageGen declarado por propietario; no verificación independiente |
| `src/assets/webp/service-sweetening.webp` | Sí: `dist/service-sweetening.webp` | `src/components/ServiceCard.tsx`, `scripts/optimize-images.mjs` | ImageGen declarado por propietario; no verificación independiente |
| `src/assets/webp/service-tarot.webp` | Sí: `dist/service-tarot.webp` | `src/components/ServiceCard.tsx`, `scripts/optimize-images.mjs` | ImageGen declarado por propietario; no verificación independiente |
| `src/assets/webp/tarot-empress.webp` | Sí: `dist/assets/tarot-empress-U-vj2O_E.webp` | `src/components/TarotDraw.tsx`, `scripts/optimize-images.mjs` | ImageGen declarado por propietario; no verificación independiente |
| `src/assets/webp/tarot-five-pentacles.webp` | Sí: `dist/assets/tarot-five-pentacles-B6mQ6hsA.webp` | `src/components/TarotDraw.tsx`, `scripts/optimize-images.mjs` | ImageGen declarado por propietario; no verificación independiente |
| `src/assets/webp/tarot-hermit.webp` | Sí: `dist/tarot-hermit.webp`, `dist/assets/tarot-hermit-DksaTg_m.webp` | `src/components/TarotDraw.tsx`, `src/components/ServiceCard.tsx`, `scripts/optimize-images.mjs` | ImageGen declarado por propietario; no verificación independiente |
| `src/assets/webp/tarot-high-priestess.webp` | Sí: `dist/assets/tarot-high-priestess-nxGBJagM.webp` | `src/components/TarotDraw.tsx`, `scripts/optimize-images.mjs` | ImageGen declarado por propietario; no verificación independiente |
| `src/assets/webp/tarot-lovers.webp` | Sí: `dist/assets/tarot-lovers-CfExKO1Y.webp` | `src/components/TarotDraw.tsx`, `scripts/optimize-images.mjs` | ImageGen declarado por propietario; no verificación independiente |
| `src/assets/webp/tarot-star.webp` | Sí: `dist/assets/tarot-star-yEMSDOvP.webp` | `src/components/TarotDraw.tsx`, `scripts/optimize-images.mjs` | ImageGen declarado por propietario; no verificación independiente |
| `src/assets/webp/tarot-sun.webp` | Sí: `dist/assets/tarot-sun-BjsRXbg2.webp` | `src/components/TarotDraw.tsx`, `scripts/optimize-images.mjs` | ImageGen declarado por propietario; no verificación independiente |
| `src/assets/webp/tarot-temperance.webp` | Sí: `dist/assets/tarot-temperance-CsRB4VmN.webp` | `src/components/TarotDraw.tsx`, `scripts/optimize-images.mjs` | ImageGen declarado por propietario; no verificación independiente |
| `src/assets/webp/tarot-wheel-of-fortune.webp` | Sí: `dist/assets/tarot-wheel-of-fortune-BjA0SNu5.webp` | `src/components/TarotDraw.tsx`, `scripts/optimize-images.mjs` | ImageGen declarado por propietario; no verificación independiente |
| `src/cartas/El Hermitaño.jpeg` | No idéntico detectado | Sin referencia literal detectada | ImageGen declarado por propietario; no verificación independiente |
| `src/cartas/Five of Pentacles _ Vintage, Spiritual _ Framed Prints & Posters_ – Animato.jpg` | No idéntico detectado | `scripts/optimize-images.mjs` | ImageGen declarado por propietario; no verificación independiente |
| `src/cartas/Giant Rider-Waite® Tarot Deck _ U. S. Games Systems, Inc._ – Archaic Sanctum.jpg` | No idéntico detectado | `scripts/optimize-images.mjs` | ImageGen declarado por propietario; no verificación independiente |
| `src/cartas/La Emperatriz_ Reina de la Naturaleza.png` | No idéntico detectado | `scripts/optimize-images.mjs` | ImageGen declarado por propietario; no verificación independiente |
| `src/cartas/La Sacerdotisa Dorada.png` | No idéntico detectado | `scripts/optimize-images.mjs` | ImageGen declarado por propietario; no verificación independiente |
| `src/cartas/The Lovers Tarot card meaning_ Attraction, love, beauty, trials.jpg` | No idéntico detectado | `scripts/optimize-images.mjs` | ImageGen declarado por propietario; no verificación independiente |
| `src/cartas/el sol.jpeg` | No idéntico detectado | `scripts/optimize-images.mjs` | ImageGen declarado por propietario; no verificación independiente |
| `src/cartas/la extrella.jpeg` | No idéntico detectado | `scripts/optimize-images.mjs` | ImageGen declarado por propietario; no verificación independiente |
| `src/cartas/la templanza.jpeg` | No idéntico detectado | `scripts/optimize-images.mjs` | ImageGen declarado por propietario; no verificación independiente |
| `src/logos/Portada.jpeg` | No idéntico detectado | `scripts/optimize-images.mjs` | ImageGen declarado por propietario; no verificación independiente |
| `src/logos/logo.jpeg` | No idéntico detectado | `scripts/optimize-images.mjs` | ImageGen declarado por propietario; no verificación independiente |
| `src/assets/images/filosofia-oraculo-dorado.png` | No aplica: original fuente | `scripts/optimize-images.mjs` | OpenAI ImageGen declarado por propietario, editado para retirar texto y logotipo; ver «Imagen de "Nuestra filosofía"» |
| `src/assets/webp/philosophy-oracle.webp` | No verificado | `scripts/optimize-images.mjs` | Derivado WebP del original anterior; ver «Imagen de "Nuestra filosofía"» |
| `public/philosophy-oracle.webp` | No verificado | `src/pages/HomePage.tsx` | Copia pública idéntica del derivado WebP; ver «Imagen de "Nuestra filosofía"» |
| `src/assets/images/prosperidad-abundancia.png` | No aplica: original fuente | `scripts/optimize-images.mjs` | OpenAI ImageGen declarado por propietario; ver «Imagen de "Ritual de Prosperidad y Abundancia"» |
| `src/assets/webp/service-prosperity.webp` | No verificado | `scripts/optimize-images.mjs` | Derivado WebP del original anterior; ver «Imagen de "Ritual de Prosperidad y Abundancia"» |
| `public/service-prosperity.webp` | No verificado | `src/components/ServiceCard.tsx` | Copia pública idéntica del derivado WebP; ver «Imagen de "Ritual de Prosperidad y Abundancia"» |

Duplicados idénticos: cada uno de `service-cleansing.webp`, `service-tarot.webp`,
`service-love.webp`, `service-sweetening.webp`, `brand-mark.webp` y
`tarot-hermit.webp` aparece tanto en `src/assets/webp` como en `public`.
Los derivados AVIF/WebP y los originales no se consideran duplicados binarios.
Los nueve WebP de Tarot se importan en `src/components/TarotDraw.tsx`; los
originales y la imagen adicional pueden no estar en el bundle.

### Imagen de "Nuestra filosofía"

Registro de procedencia de la ilustración de la sección «Nuestra filosofía» de
Inicio (`public/philosophy-oracle.webp`):

- **Origen declarado por el propietario:** generada mediante OpenAI ImageGen,
  creada para el proyecto El Oráculo Dorado.
- **No procede** de un banco de imágenes ni de una fotografía descargada de
  terceros, según la misma declaración.
- **Edición posterior:** se eliminaron el texto y el logotipo defectuosos
  incrustados en la imagen generada (emblema, nombre mal escrito, subtítulo
  ilegible y símbolo «®»), reconstruyendo solo esas zonas a partir del fondo
  circundante. No se añadió ningún texto ni logotipo; el resto de la escena se
  conserva sin cambios. El resultado editado es
  `src/assets/images/filosofia-oraculo-dorado.png`.
- **Optimización:** el original editado se convirtió a WebP (1280×720, 16:9)
  con `scripts/optimize-images.mjs` como
  `src/assets/webp/philosophy-oracle.webp`, copiado de forma idéntica en
  `public/philosophy-oracle.webp` para su uso en la página web.
- **Pendiente:** como el resto de imágenes generadas, la procedencia es
  declarada y no verificada de forma independiente; las condiciones aplicables
  al contenido generado por IA siguen pendientes de revisión (sección F). No se
  registran fechas, licencias ni identificadores porque no constan.

### Imagen de "Ritual de Prosperidad y Abundancia"

Registro de procedencia de la ilustración del servicio «Ritual de Prosperidad y
Abundancia» (`public/service-prosperity.webp`), usada en su tarjeta del
catálogo y de Inicio:

- **Origen declarado por el propietario:** generada mediante OpenAI ImageGen
  para el proyecto El Oráculo Dorado.
- **No procede** de un banco de imágenes ni de una fotografía descargada de
  terceros, según la misma declaración.
- **Edición posterior:** ninguna. Se conserva sin cambios como
  `src/assets/images/prosperidad-abundancia.png`.
- **Optimización:** el original se convirtió a WebP (960×640, 3:2) con
  `scripts/optimize-images.mjs` como `src/assets/webp/service-prosperity.webp`,
  copiado de forma idéntica en `public/service-prosperity.webp` para su uso en
  la página web.
- **Pendiente:** como el resto de imágenes generadas, la procedencia es
  declarada y no verificada de forma independiente; las condiciones aplicables
  al contenido generado por IA siguen pendientes de revisión (sección F). No se
  registran fechas, licencias ni identificadores porque no constan.

No se localizaron fuentes ni vídeos locales en `src` y `public`. `index.html`
carga Cormorant Garamond y DM Sans desde Google Fonts; los metadatos oficiales
declaran OFL ([Cormorant](https://raw.githubusercontent.com/google/fonts/main/ofl/cormorantgaramond/METADATA.pb),
[DM Sans](https://raw.githubusercontent.com/google/fonts/main/ofl/dmsans/METADATA.pb)).
La versión servida y las condiciones operativas del CDN requieren verificación.
Lucide aporta iconos bajo su licencia; `public/favicon.svg` y marcas no quedan
automáticamente cubiertos. Las animaciones son CSS/React del proyecto; revisar
otros recursos externos en tiempo de ejecución.

`index.html` carga Google Tag Manager y sus posibles etiquetas configuradas
externamente no pueden inventariarse desde el código. `src/config/analytics.ts`
prevé GA4 y Meta Pixel condicionales; `src/config/contact.ts` enlaza WhatsApp,
Facebook e Instagram. Revisar términos de sus proveedores, privacidad y
consentimiento aplicables; no se consultaron variables ni configuración remota.
Las URL de schema.org/W3C son identificadores de esquema/namespace, no prueba
de descarga de recursos.

## E. Producción y pruebas

- `npm ls --omit=dev --all`: se completó y mostró tres paquetes extraneous.
- `npm run build`: correcto en copia aislada con Node 22.23.5 y npm 10.9.9;
  11 rutas prerenderizadas. La copia corresponde al código actual, pero no
  incluye el aviso añadido después; **no valida el build completo del candidato**.
- `dist/THIRD_PARTY_NOTICES.txt` existe en el artefacto original disponible y
  coincide con `public/THIRD_PARTY_NOTICES.txt`. La diferencia general entre
  ambos artefactos impide afirmar que ese dist sea el build actual.
- No se instalaron dependencias ni se efectuó despliegue. No se leyeron
  archivos `.env*`, credenciales o tokens.

## F. Riesgos y pendientes

| Estado | Hallazgo |
| --- | --- |
| Cumplido | Bloques originales de licencias de los cinco paquetes medidos presentes; comparación public/dist de avisos idéntica. |
| Requiere acción | Identificar claramente paquetes y versiones en los avisos y revisar atribuciones y avisos adicionales, sin alterar textos originales. |
| Pendiente de verificación | Build completo del candidato, y correspondencia del dist existente con el código actual. |
| Pendiente de verificación | Paquetes no instalados o sin archivo localizado; distribución por rutas distintas del bundle medido. |
| Pendiente de verificación | Alcance de licencias de fuentes externas, integraciones y condiciones del contenido generado por IA. |
| No aplicable al bundle medido | Atribuir automáticamente al sitio obligaciones de paquetes opcionales/dev que no se detectaron como distribuidos. |

## G. Recomendaciones

1. Con autorización, mejorar la identificación de nombres y versiones en los
   avisos conservando íntegros los textos originales y sus secciones existentes.
2. Ejecutar un build aislado completo y verificar que el aviso generado coincide
   con el archivo fuente; revisar también el resultado en el Preview autorizado.
3. Contrastar el inventario gráfico histórico con la declaración actual del
   propietario y verificar marcas, condiciones de ImageGen y servicios externos.
4. Investigar solo si se distribuyen los paquetes sin aviso localizado o los
   opcionales en una plataforma concreta; no eliminarlos por este informe.
