<template>
  <div v-if="isFrame" class="frame"><preview v-if="frameEntry" :name="route.path[1] + '/' + route.path[2]" /></div>
  <ui-app-layout v-else plain class="site">
    <template #navbar="{ toggle }">
      <header class="top">
        <ui-button class="top__menu" variant="ghost" icon="menu" icon-only :label="L('Menú', 'Menu')" @click="toggle" />
        <a class="top__brand" href="#/"><span class="top__mark">10</span><span><strong>Stylebook</strong><span class="top__version">v{{ version }}</span></span></a>
        <div class="top__search"><ui-menu-search :items="everything" :placeholder="L('Buscar un componente', 'Find a component')" /></div>
        <div class="top__controls">
          <div class="top__look"><ui-select v-model="settings.look" :aria-label="L('Estilo', 'Style')" :options="looks" /></div>
          <template v-if="settings.look === '6'">
            <div class="top__look"><ui-select v-model="settings.title" :aria-label="L('Título', 'Title')" :options="named(titles)" /></div>
            <div class="top__look"><ui-select v-model="settings.font" :aria-label="L('Letra', 'Font')" :options="named(fonts)" /></div>
          </template>
          <ui-segmented v-model="settings.thousands" :aria-label="L('Separador de miles', 'Thousands separator')" :options="[{ value: 'comma', label: '1,234.5' }, { value: 'dot', label: '1.234,5' }]" />
          <ui-segmented v-model="settings.density" :aria-label="L('Densidad', 'Density')" :options="[{ value: 'dense', label: L('Densa', 'Dense') }, { value: 'compact', label: L('Compacta', 'Compact') }, { value: 'comfortable', label: L('Cómoda', 'Comfortable') }]" />
          <ui-segmented v-model="settings.mode" :aria-label="L('Modo', 'Mode')" :options="[{ value: 'light', label: L('Claro', 'Light') }, { value: 'dark', label: L('Oscuro', 'Dark') }]" />
          <ui-segmented v-model="settings.lang" :aria-label="L('Idioma', 'Language')" :options="[{ value: 'es', label: 'ES' }, { value: 'en', label: 'EN' }]" />
        </div>
      </header>
    </template>
    <template #sidebar><ui-sidebar :key="settings.lang" :items="menu" :active="active" :label="L('Componentes', 'Components')" /></template>
    <div ref="scroller" class="site__scroll">
      <component-page v-if="entry" :key="entry.component" :entry="entry" />
      <component :is="page" v-else-if="page" />
      <ui-message-page v-else inline :title="L('Aquí no hay nada', 'There is nothing here')" :text="L('Puede que el componente haya cambiado de nombre.', 'The component may have been renamed.')" home-href="#/" />
    </div>
  </ui-app-layout>
</template>

<script setup>
import { computed, nextTick, onMounted, ref, watch } from 'vue';
import { version } from '../package.json';
import Preview from './Preview.vue';
import { fonts, looks as allLooks, titles } from './looks.js';
import { entries, groups } from './content/index.js';
import AmsPage from './pages/AmsPage.vue';
import BlendPage from './pages/BlendPage.vue';
import ComparePage from './pages/ComparePage.vue';
import ClassesPage from './pages/ClassesPage.vue';
import ComponentPage from './pages/ComponentPage.vue';
import FinancieroPage from './pages/FinancieroPage.vue';
import FoundationsPage from './pages/FoundationsPage.vue';
import ReviewPage from './pages/ReviewPage.vue';
import StartPage from './pages/StartPage.vue';
import { isFrame, L, route, settings } from './state.js';

const pages = { '': StartPage, 'guide/ams': AmsPage, 'guide/financiero': FinancieroPage, 'guide/foundations': FoundationsPage, 'guide/classes': ClassesPage };
const scroller = ref(null);

const frameEntry = computed(() => isFrame.value && entries.some((item) => item.component === route.path[1] && item.examples.some((example) => example.id === route.path[2])));
const entry = computed(() => (route.path[0] === 'c' ? entries.find((item) => item.component === route.path[1]) : null));
const page = computed(() => ({ review: ReviewPage, compare: ComparePage, blend: BlendPage }[route.path[0]] || pages[route.path.join('/')]));
const active = computed(() => (entry.value ? `#/c/${entry.value.component}` : `#/${['review', 'compare', 'blend'].includes(route.path[0]) ? route.path[0] : route.path.join('/')}`));

const named = (list) => list.map((item) => ({ value: item.value, label: L(item.label) }));
const looks = computed(() => named(allLooks));
const menu = computed(() => [
  { label: L('Inicio', 'Start'), icon: 'home', href: '#/' },
  { label: L('Comparar estilos', 'Compare styles'), icon: 'eye', href: '#/compare' },
  { label: L('Mezcla de 1 y 2', 'Blend of 1 and 2'), icon: 'star', href: '#/blend' },
  { label: L('Guías', 'Guides'), icon: 'book', children: [
    { label: L('Usarlo en AMS', 'Use it in AMS'), href: '#/guide/ams' },
    { label: L('Usarlo en Financiero', 'Use it in Financiero'), href: '#/guide/financiero' },
    { label: L('Fundamentos', 'Foundations'), href: '#/guide/foundations' },
    { label: L('Clases sin Vue', 'Classes without Vue'), href: '#/guide/classes' },
  ] },
  ...groups.map((group) => ({ label: L(group.title), icon: group.icon, children: group.items.map((item) => ({ label: L(item.title), href: `#/c/${item.component}` })) })),
  { label: L('Revisión completa', 'Full review'), icon: 'check', href: '#/review' },
]);
/* Both names find it, whichever language is on. */
const everything = computed(() => entries.map((item) => ({ label: L(item.title), module: item.component, href: `#/c/${item.component}` })));

async function place() {
  await nextTick();
  document.title = `${entry.value ? `${L(entry.value.title)} · ` : ''}Stylebook · Ideal 10`;
  const target = entry.value && route.path[2] ? document.getElementById(`${route.path[1]}-${route.path[2]}`) : null;
  if (target) {
    target.scrollIntoView();
  } else if (scroller.value) {
    scroller.value.scrollTop = 0;
  }
}
onMounted(place);
watch(() => route.path.join('/'), place);
watch(() => settings.lang, () => { document.title = `${entry.value ? `${L(entry.value.title)} · ` : ''}Stylebook · Ideal 10`; });
</script>
