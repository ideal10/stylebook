<template>
  <article class="page">
    <header class="page__head">
      <p class="page__kicker">Ideal 10 Stylebook</p>
      <h1 class="page__title">{{ L('Los estilos y las piezas de pantalla de Ideal 10', 'The styles and screen parts of Ideal 10') }}</h1>
      <p class="page__lead">{{ L('Un solo juego de componentes para Financiero, AMS y los portales. Aquí se ven, se prueban y se copian.', 'One set of components for Financiero, AMS and the portals. Here you see them, try them and copy them.') }}</p>
    </header>

    <div class="start">
      <a v-for="card in cards" :key="card.href" class="ui-module start__card" :href="card.href">
        <span class="ui-module__body"><ui-icon :name="card.icon" size="lg" class="start__icon" /><strong class="ui-module__name">{{ card.title }}</strong><span class="ui-module__text">{{ card.text }}</span></span>
      </a>
    </div>

    <h2 class="page__subtitle">{{ L('Los componentes', 'The components') }}</h2>
    <div class="start">
      <section v-for="group in groups" :key="group.id" class="ui-panel">
        <h3 class="ui-panel__title"><ui-icon :name="group.icon" />{{ L(group.title) }}</h3>
        <ul class="start__list"><li v-for="entry in group.items" :key="entry.component"><a class="ui-link" :href="'#/c/' + entry.component">{{ L(entry.title) }}</a></li></ul>
      </section>
    </div>

    <h2 class="page__subtitle">{{ L('Cómo leer cada página', 'How to read each page') }}</h2>
    <ul class="page__list">
      <li><rich-text :text="L('**Vista**: el componente funcionando. Lo que se ve es el mismo código que se copia.', '**Preview**: the component at work. What you see is the same code you copy.').replaceAll('**', '')" /></li>
      <li><rich-text :text="L('`.vue (AMS)`: el ejemplo como un archivo `.vue` con `<script setup>`.', '`.vue (AMS)`: the example as a `.vue` file with `<script setup>`.')" /></li>
      <li><rich-text :text="L('`JS / PHP (Financiero)`: el mismo ejemplo con la plantilla en la página y Options API.', '`JS / PHP (Financiero)`: the same example with its template in the page and the Options API.')" /></li>
      <li>{{ L('Arriba cambian el idioma, el estilo, el separador de miles, la densidad y el modo claro u oscuro de todo el sitio.', 'The bar on top changes the language, the style, the thousands separator, the density and the light or dark mode of the whole site.') }}</li>
    </ul>
  </article>
</template>

<script setup>
import { computed } from 'vue';
import RichText from '../RichText.vue';
import { groups } from '../content/index.js';
import { L } from '../state.js';

const cards = computed(() => [
  { href: '#/guide/ams', icon: 'download', title: L('Usarlo en AMS', 'Use it in AMS'), text: L('Archivos .vue, Composition API y Tailwind', '.vue files, Composition API and Tailwind') },
  { href: '#/guide/financiero', icon: 'download', title: L('Usarlo en Financiero', 'Use it in Financiero'), text: L('Páginas PHP y JS con Options API, sin compilar', 'PHP and JS pages with the Options API, no build') },
  { href: '#/compare', icon: 'eye', title: L('Comparar estilos', 'Compare styles'), text: L('Las pantallas reales en dos de los seis estilos', 'The real screens in two of the six styles') },
  { href: '#/guide/foundations', icon: 'settings', title: L('Fundamentos', 'Foundations'), text: L('Colores, letra, espacio, íconos y aspectos', 'Colors, type, space, icons and looks') },
  { href: '#/review', icon: 'eye', title: L('Revisión completa', 'Full review'), text: L('Todas las variantes en una sola página', 'Every variant on one page') },
]);
</script>
