<template>
  <article class="page">
    <header class="page__head">
      <p class="page__kicker">Vue 3 · Options API · {{ L('sin compilar', 'no build') }}</p>
      <h1 class="page__title">{{ L('Usarlo en Financiero', 'Use it in Financiero') }}</h1>
      <p class="page__lead">{{ L('Dos archivos en la página, como Vue: una hoja de estilos y un script que deja Stylebook disponible.', 'Two files on the page, like Vue: a style sheet and a script that leaves Stylebook available.') }}</p>
    </header>

    <h2 class="page__subtitle">1. {{ L('Instalar', 'Install') }}</h2>
    <code-block code="npm install github:ideal10/stylebook" />
    <p>{{ L('Los archivos ya vienen compilados en node_modules, de donde Financiero ya sirve Vue.', 'The files come already built in node_modules, where Financiero already serves Vue from.') }}</p>

    <h2 class="page__subtitle">2. {{ L('En la página PHP', 'On the PHP page') }}</h2>
    <code-block :code="page" />

    <h2 class="page__subtitle">3. {{ L('En el archivo JS', 'In the JS file') }}</h2>
    <code-block :code="script" />

    <h2 class="page__subtitle">{{ L('Cuatro reglas de una plantilla escrita en la página', 'Four rules for a template written in the page') }}</h2>
    <p>{{ L('El navegador lee el HTML antes que Vue y pasa los nombres a minúsculas. Por eso:', 'The browser reads the HTML before Vue does and turns the names into lower case. So:') }}</p>
    <ul class="page__list">
      <li><rich-text :text="L('Componentes y atributos con guiones: `ui-money-input`, `:row-tone`.', 'Components and props with hyphens: `ui-money-input`, `:row-tone`.')" /></li>
      <li><rich-text :text="L('Siempre con cierre: `<ui-input …></ui-input>`, nunca `<ui-input … />`.', 'Always closed: `<ui-input …></ui-input>`, never `<ui-input … />`.')" /></li>
      <li><rich-text :text="L('Las celdas de una tabla también: la columna `statusName` se dibuja con `#cell-status-name`.', 'The cells of a table too: the column `statusName` is drawn with `#cell-status-name`.')" /></li>
      <li><rich-text :text="L('Dentro de una `<table>` del navegador no va un componente suelto: use `ui-table`.', 'A component cannot sit loose inside a browser `<table>`: use `ui-table`.')" /></li>
    </ul>

    <h2 class="page__subtitle">{{ L('La misma barra y el mismo menú en las páginas de antes', 'The same bar and menu on the pages from before') }}</h2>
    <p><rich-text :text="L('`stylebook.frame.js` dibuja en cualquier página la barra y el menú de `ui-app-frame`, con su propio Vue y sus estilos adentro. Viven en un shadow root: ni la página los cambia ni ellos cambian la página, tenga Vue 2, jQuery o nada.', '`stylebook.frame.js` draws on any page the bar and the menu of `ui-app-frame`, with its own Vue and styles inside. They live in a shadow root: neither the page changes them nor they change the page, whether it has Vue 2, jQuery or nothing.')" /></p>
    <code-block :code="legacy" />
    <ul class="page__list">
      <li><rich-text :text="L('El script va sin `defer` y la llamada justo después del elemento. Así la primera imagen de la página ya los trae y nada se mueve.', 'The script goes without `defer` and the call right after the element. So the first paint of the page already has them and nothing moves.')" /></li>
      <li><rich-text :text="L('El elemento va fuera de lo que otro Vue vuelve a dibujar, como `#myapp`, y la página le deja arriba los 3.375rem de la barra.', 'The element goes outside what another Vue draws again, such as `#myapp`, and the page leaves the 3.375rem of the bar on top.')" /></li>
      <li><rich-text :text="L('Para que Apariencia se note en la barra y el menú, ponga antes en `<html>` lo guardado en `uiFont`, `uiColors`, `uiText` y `uiDensity` (`localStorage`), como en una pantalla nueva.', 'For Appearance to show in the bar and the menu, put before on `<html>` what is kept in `uiFont`, `uiColors`, `uiText` and `uiDensity` (`localStorage`), as on a new screen.')" /></li>
      <li><rich-text :text="L('Los `rem` son los de `<html>`: si la página le cambia el tamaño de letra (`62.5%`, como Bootstrap 3), la barra y el menú también cambian.', 'The `rem` are the ones of `<html>`: if the page changes its font size (`62.5%`, as Bootstrap 3), the bar and the menu change too.')" /></li>
      <li><rich-text :text="L('El archivo trae solo los íconos que dibuja: los `icon` del menú no salen aquí.', 'The file has only the icons it draws: the `icon` of the menu entries do not show here.')" /></li>
    </ul>

    <h2 class="page__subtitle">{{ L('Junto a lo que ya hay', 'Next to what is there') }}</h2>
    <ul class="page__list">
      <li><rich-text :text="L('Una pantalla que pasa a la librería se escribe de nuevo desde cero, sin `css/style.css` ni la barra de botones de antes, e importa lo compartido de un solo lugar.', 'A screen that moves to the library is written again from the start, without `css/style.css` or the old button bar, and imports what is shared from one place.')" /></li>
      <li><rich-text :text="L('Todas las clases empiezan por `ui-` y las variables por `--ui-`: `css/style.css` sigue igual y las pantallas viejas no cambian.', 'Every class starts with `ui-` and every variable with `--ui-`: `css/style.css` stays the same and the old screens do not change.')" /></li>
      <li><rich-text :text="L('En las páginas con Vue 2 no corren los componentes sueltos. Sí sirven los estilos: vea Clases sin Vue.', 'Loose components do not run on pages with Vue 2. The styles do work there: see Classes without Vue.')" /></li>
      <li><rich-text :text="L('`toast`, `confirm` y `alert` están en `Stylebook.toast(…)` y, dentro de la aplicación, en `this.$ui`.', '`toast`, `confirm` and `alert` are in `Stylebook.toast(…)` and, inside the app, in `this.$ui`.')" /></li>
    </ul>
  </article>
</template>

<script setup>
import { computed } from 'vue';
import CodeBlock from '../CodeBlock.vue';
import RichText from '../RichText.vue';
import { L } from '../state.js';

const page = computed(() => `<!-- ${L('En el head. Una pantalla nueva no carga css/style.css', 'In the head. A new screen does not load css/style.css')} -->
<link rel="stylesheet" href="node_modules/@ideal10/stylebook/dist/stylebook.min.css">

<!-- ${L('ui-root en el body: la letra, el fondo y ningún margen, sin otra hoja de estilos', 'ui-root on the body: the font, the background and no margin, with no other style sheet')} -->
<body class="ui-root">
<div id="myapp" v-cloak>
    <ui-form-grid>
        <ui-input v-model="objeto" label="${L('Objeto', 'Purpose')}" required :error="errores.objeto"></ui-input>
        <ui-money-input v-model="valor" label="${L('Valor', 'Amount')}"></ui-money-input>
    </ui-form-grid>
    <ui-button variant="primary" icon="save" :loading="guardando" @click="guardar">${L('Guardar', 'Save')}</ui-button>
</div>

<!-- ${L('Al final, en este orden', 'At the end, in this order')} -->
<script src="node_modules/vue3/dist/vue.global.js"><\/script>
<script src="node_modules/@ideal10/stylebook/dist/stylebook.global.js"><\/script>
<script src="presupuesto/js/crear_cdp.js"><\/script>
</body>`);
const legacy = computed(() => `<script src="node_modules/@ideal10/stylebook/dist/stylebook.frame.js"><\/script>

<div style="display: flex; height: 100vh; padding-top: 3.375rem; box-sizing: border-box">
    <ui-frame></ui-frame>
    <script type="application/json"><?= $frame->toJson() ?><\/script>
    <script>
        const datos = document.currentScript.previousElementSibling;
        const { menu, setBadge } = StylebookFrame.mount(datos.previousElementSibling, {
            frame: JSON.parse(datos.textContent),
            folded: false,
            onFold: (plegado) => { /* ${L('recordarlo', 'remember it')} */ },
            onCloseNotice: () => { /* ${L('recordar que se cerró el aviso', 'remember that the notice was closed')} */ },
            readHelp: () => fetch('ayuda').then((respuesta) => respuesta.json()),
        });
    <\/script>
    <div id="myapp">…</div>
</div>`);
const script = computed(() => `const URL = 'presupuesto/controllers/crear_cdp_controller.php';

Vue.createApp({
    data() {
        return { objeto: '', valor: null, guardando: false, errores: {} };
    },
    methods: {
        async guardar() {
            this.errores = this.objeto === '' ? { objeto: '${L('Escriba para qué se pide.', 'Write what it is for.')}' } : {};
            if (this.errores.objeto) {
                return;
            }
            const datos = new FormData();
            datos.append('action', 'save');
            datos.append('objeto', this.objeto);
            datos.append('valor', this.valor);
            this.guardando = true;
            const respuesta = await (await fetch(URL, { method: 'POST', body: datos })).json();
            this.guardando = false;
            if (respuesta.status) {
                this.$ui.toast.success('${L('CDP guardado.', 'Certificate saved.')}');
            } else {
                this.$ui.alert({ title: '${L('No se guardó', 'Not saved')}', message: respuesta.msg, tone: 'danger' });
            }
        },
    },
})
    .use(Stylebook)
    .mount('#myapp');`);
</script>
