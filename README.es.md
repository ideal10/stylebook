# Ideal 10 Stylebook

Los estilos y las piezas de pantalla de Ideal 10: un solo juego de componentes para Financiero, AMS y los portales.

- **73 componentes y plantillas de página** para Vue 3: botones, formularios, tablas, ventanas, barras, menús y páginas completas.
- **Dos maneras de usarlos, una sola compilación:** archivos `.vue` con `<script setup>` (AMS) y páginas con Vue desde un script, Options API y la plantilla en la página (Financiero).
- **Un tema de Tailwind CSS 4** con los mismos colores y medidas.
- **Un solo estilo** para AMS, Financiero y los portales, en pantallas completas de las aplicaciones.
- **Tres densidades**, claro y oscuro.
- **El stylebook**, en español e inglés: todas las variantes funcionando, con el código para copiar en cada aplicación.

## Verlo

Abra `dist/site/index.html` en el navegador. Es un solo archivo y no necesita servidor.

También se publica en GitHub Pages con cada push a `main`, cuando Pages está activo en la configuración del repositorio. Esa dirección es pública aunque el repositorio sea privado: los ejemplos solo llevan personas, entidades y números inventados, y así deben seguir.

Para trabajar en él y ver los cambios al guardar: `npm install` y luego `npm run dev`.

## El estilo

Viene por defecto: no hay que poner ningún atributo. Tiene dos verdes y ningún otro: `#00bc7d`, el primario, y `#d0fae5`, el secundario. El texto es blanco sobre el primero, por decisión aunque el contraste es bajo (2.5:1; el mínimo es 4.5:1), y oscuro sobre el segundo.

- **Letra.** Noto Sans Condensed. Por ahora la carga la aplicación; `site/font.css` muestra cómo.
- **Densidad.** `dense` por defecto: filas de unos 22 px, alternas, y los atajos de teclado escritos en los botones de `UiToolbar` (`{ key: 'save', shortcut: 'Alt+G' }`). `data-ui-density="compact"` da un poco más de espacio, y `"comfortable"` es para ciudadanos y pantallas táctiles. Va en `<html>` o en cualquier bloque: cada usuario puede tener la suya.
- **Oscuro.** La clase `dark`, o `data-ui-mode="dark"`, en `<html>` o en cualquier bloque.

Los estilos de donde se escogió están en la historia de [docs/HANDOFF.md](docs/HANDOFF.md). `examples/obligaciones-crear.html` es una página completa de Financiero con datos inventados, en un solo archivo.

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
