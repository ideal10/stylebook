# Ideal 10 Stylebook

Los estilos y las piezas de pantalla de Ideal 10: un solo juego de componentes para Financiero, AMS y los portales.

- **73 componentes y plantillas de página** para Vue 3: botones, formularios, tablas, ventanas, barras, menús y páginas completas.
- **Dos maneras de usarlos, una sola compilación:** archivos `.vue` con `<script setup>` (AMS) y páginas con Vue desde un script, Options API y la plantilla en la página (Financiero).
- **Un tema de Tailwind CSS 4** con los mismos colores y medidas.
- **Seis estilos candidatos** para el único estilo que compartirán AMS y Financiero, en pantallas completas de las dos. Mientras se escoge, siguen los tres aspectos de hoy (Financiero, AMS y portal).
- **Dos densidades**, claro y oscuro.
- **El stylebook**, en español e inglés: todas las variantes funcionando, con el código para copiar en cada aplicación.

## Verlo

Abra `dist/site/index.html` en el navegador. Es un solo archivo y no necesita servidor.

También se publica en GitHub Pages con cada push a `main`, cuando Pages está activo en la configuración del repositorio. Esa dirección es pública aunque el repositorio sea privado: los ejemplos solo llevan personas, entidades y números inventados, y así deben seguir.

Para trabajar en él y ver los cambios al guardar: `npm install` y luego `npm run dev`.

## Los seis estilos

En el stylebook, el selector de estilo cambia todo, **Pantallas** muestra las pantallas reales de AMS y Financiero, y **Comparar estilos** pone dos lado a lado. La dirección guarda lo escogido y se puede compartir: `#/compare/ScreenAms/invoice?a=2&b=3`.

El estilo 6 mezcla 1 y 2, y deja dos cosas por escoger, ambas en `<html>` junto a `data-ui-style="6"`:

- `data-ui-title`: `band` (por defecto), `tab`, `line`, `module`, `icon` o `inline`.
- `data-ui-font`: `both` (por defecto), `plex`, `noto` o `inter`. Con `both`, la oficina lee IBM Plex Sans Condensed, y la densidad cómoda y el portal, Noto Sans Condensed. Por ahora la aplicación carga las fuentes; `site/font.css` muestra cómo.

**Mezcla de 1 y 2**, en el stylebook, las muestra todas juntas.

Para usuarios expertos, `data-ui-density="dense"` sirve sobre cualquier candidato: filas de unos 22 px, alternas, y los atajos de teclado escritos en los botones de `UiToolbar` (`{ key: 'save', shortcut: 'Alt+G' }`). Cada usuario puede tener su densidad.

Para comparar con el punto de partida de cada aplicación, el selector trae además dos bases: **AMS v0.1.x** y **Financiero master**. Solo están en el stylebook (`site/baselines.css`) y no son candidatas.

Para probar uno en una aplicación: `<html data-ui-style="2">`. Es provisional: el que se escoja quedará por defecto y el atributo desaparecerá.

Los valores se escriben `$ 1,234.50`. Con `configure({ thousands: '.' })` se muestran y se escriben `$ 1.234,50`: pase lo que escogió cada usuario.

## Usarlo

```bash
npm install github:ideal10/stylebook
```

Los pasos para cada aplicación están en el stylebook, en **Guías › Usarlo en AMS** y **Guías › Usarlo en Financiero**, y en inglés en el [README](README.md).

Las páginas que siguen en Vue 2 no pueden correr los componentes, pero sí usar las clases: vea **Guías › Clases sin Vue**.

## Trabajar en él

```bash
npm run build       # todo lo de dist/
npm test            # cada ejemplo de las dos maneras, el comportamiento y el dibujo en el servidor
npm run test:types  # los tipos, en una página escrita como en AMS (después de compilar)
```

Corra `npm run build` antes de cada commit: `dist` va en el repositorio porque Financiero no compila.
