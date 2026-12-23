# Ideal 10 Stylebook

Los estilos y las piezas de pantalla de Ideal 10: un solo juego de componentes para Financiero, AMS y los portales.

- **69 componentes y plantillas de página** para Vue 3: botones, formularios, tablas, ventanas, barras, menús y páginas completas.
- **Dos maneras de usarlos, una sola compilación:** archivos `.vue` con `<script setup>` (AMS) y páginas con Vue desde un script, Options API y la plantilla en la página (Financiero).
- **Un tema de Tailwind CSS 4** con los mismos colores y medidas.
- **Tres aspectos** (Financiero, AMS y portal), dos densidades, claro y oscuro.
- **El stylebook**, en español e inglés: todas las variantes funcionando, con el código para copiar en cada aplicación.

## Verlo

Abra `dist/site/index.html` en el navegador. Es un solo archivo y no necesita servidor.

También se publica en GitHub Pages con cada push a `main`, cuando Pages está activo en la configuración del repositorio. Esa dirección es pública aunque el repositorio sea privado: los ejemplos solo llevan personas, entidades y números inventados, y así deben seguir.

Para trabajar en él y ver los cambios al guardar: `npm install` y luego `npm run dev`.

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
