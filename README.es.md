# Ideal 10 Stylebook

Los estilos y las piezas de pantalla de Ideal 10: un solo juego de componentes para Financiero, AMS y los portales.

- **88 componentes y plantillas de página** para Vue 3: botones, formularios, tablas, ventanas, barras, menús y páginas completas.
- **Dos maneras de usarlos, una sola compilación:** archivos `.vue` con `<script setup>` (AMS) y páginas con Vue desde un script, Options API y la plantilla en la página (Financiero).
- **Un tema de Tailwind CSS 4** con los mismos colores y medidas.
- **Un solo estilo** para AMS, Financiero y los portales, en pantallas completas de las aplicaciones.
- **Dos densidades**, claro y oscuro.
- **El stylebook**, en español e inglés: todas las variantes funcionando, con el código para copiar en cada aplicación.

## Verlo

Abra `dist/site/index.html` en el navegador. Es un solo archivo y no necesita servidor.

También se publica en GitHub Pages con cada push a `main`, cuando Pages está activo en la configuración del repositorio. El repositorio y esa dirección son públicos: los ejemplos solo llevan personas, entidades y números inventados, y así deben seguir.

Tres guías del sitio, en **Guías**, ayudan a escribir las pantallas:

| Guía | En el sitio | Fuente |
| --- | --- | --- |
| Migrar una pantalla de los estilos viejos | `dist/site/index.html#/guide/migration` | [migration.js](site/guides/migration.js) |
| Actualizar las páginas a una versión nueva | `dist/site/index.html#/guide/updates` | [updates.js](site/guides/updates.js) |
| Buenas prácticas | `dist/site/index.html#/guide/practices` | [practices.js](site/guides/practices.js) |

Para trabajar en él y ver los cambios al guardar: `npm install` y luego `npm run dev`.

## El estilo

Viene por defecto: no hay que poner ningún atributo. Tiene dos verdes y ningún otro: `#00bc7d`, el primario, y `#d0fae5`, el secundario. El texto es blanco sobre el primero, por decisión aunque el contraste es bajo (2.5:1; el mínimo es 4.5:1), y oscuro sobre el segundo.

- **Letra.** Inter, en `dist/fonts` (licencia OFL). Las dos hojas de estilos la cargan: la aplicación no hace nada. Una aplicación que deje escoger puede ofrecer también Noto Sans Condensed, con `data-ui-font="noto"` en `<html>`, y otros colores, con `data-ui-colors="proposed"`.
- **Densidad.** `normal` por defecto. Los atajos de teclado de `UiToolbar` (`{ key: 'save', shortcut: 'Alt+G' }`) salen solo en la ayuda emergente del botón. `data-ui-density="dense"` muestra más, con filas alternas de unos 22 px, para tablas largas. Va en `<html>` o en cualquier bloque: cada usuario puede tener la suya.
- **Tamaño de la letra.** `data-ui-text` en `<html>`, uno por usuario: `smaller`, `small`, `normal` (por defecto), `large` o `larger`. Los campos y las filas crecen con ella.
- **Oscuro.** La clase `dark`, o `data-ui-mode="dark"`, en `<html>` o en cualquier bloque.

Lo que sigue cada pantalla, y por qué, está en [docs/DECISIONS.md](docs/DECISIONS.md). Los estilos de donde se escogió están en la historia de [docs/HANDOFF.md](docs/HANDOFF.md). `examples/obligaciones-crear.html` es una página completa de Financiero con datos inventados, en un solo archivo.

Los valores se escriben `$ 1,234.50`. Con `configure({ thousands: '.' })` se muestran y se escriben `$ 1.234,50`: pase lo que escogió cada usuario.

## Usarlo

```bash
npm install github:ideal10/stylebook#v0.11.0
```

Los pasos para cada aplicación están en el stylebook, en **Guías › Usarlo en AMS** y **Guías › Usarlo en Financiero**, y en inglés en el [README](README.md).

Las páginas que siguen en Vue 2 no pueden correr los componentes, pero sí usar las clases: vea **Guías › Clases sin Vue**. También pueden tener la misma barra y el mismo menú de las pantallas nuevas, con `dist/stylebook.frame.js`: vea **Guías › Usarlo en Financiero**.

## Trabajar en él

```bash
npm run build       # todo lo de dist/
npm test            # cada ejemplo de las dos maneras, el comportamiento y el dibujo en el servidor
npm run test:types  # los tipos, en una página escrita como en AMS (después de compilar)
```

Corra `npm run build` antes de cada commit: `dist` va en el repositorio porque Financiero no compila.

Para sacar una versión siga los pasos del [README en inglés](README.md#work-on-it). **Si la versión cambia cómo se escribe una página, agregue su sección en `site/guides/updates.js`**: qué buscar, el antes y el ahora.
