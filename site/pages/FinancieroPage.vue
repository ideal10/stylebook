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

    <h2 class="page__subtitle">{{ L('Junto a lo que ya hay', 'Next to what is there') }}</h2>
    <ul class="page__list">
      <li><rich-text :text="L('Una pantalla que pasa a la librería se escribe de nuevo desde cero, sin `css/style.css` ni la barra de botones de antes, e importa lo compartido de un solo lugar.', 'A screen that moves to the library is written again from the start, without `css/style.css` or the old button bar, and imports what is shared from one place.')" /></li>
      <li><rich-text :text="L('Todas las clases empiezan por `ui-` y las variables por `--ui-`: `css/style.css` sigue igual y las pantallas viejas no cambian.', 'Every class starts with `ui-` and every variable with `--ui-`: `css/style.css` stays the same and the old screens do not change.')" /></li>
      <li><rich-text :text="L('En las páginas con Vue 2 no corren los componentes. Sí sirven los estilos: vea Clases sin Vue.', 'The components do not run on pages with Vue 2. The styles do work there: see Classes without Vue.')" /></li>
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

<div id="myapp" class="ui-root" v-cloak>
    <ui-form-grid>
        <ui-input v-model="objeto" label="${L('Objeto', 'Purpose')}" required :error="errores.objeto"></ui-input>
        <ui-money-input v-model="valor" label="${L('Valor', 'Amount')}"></ui-money-input>
    </ui-form-grid>
    <ui-button variant="primary" icon="save" :loading="guardando" @click="guardar">${L('Guardar', 'Save')}</ui-button>
</div>

<!-- ${L('Al final, en este orden', 'At the end, in this order')} -->
<script src="node_modules/vue3/dist/vue.global.js"><\/script>
<script src="node_modules/@ideal10/stylebook/dist/stylebook.global.js"><\/script>
<script src="presupuesto/js/crear_cdp.js"><\/script>`);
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
