<template>
  <article class="page page--full">
    <header class="page__head">
      <h1 class="page__title">{{ L('Mezcla de 1 y 2', 'Blend of 1 and 2') }}</h1>
      <p class="page__lead">{{ L('Lo que falta escoger dentro del estilo 6: el título, la letra y cuánto cabe en la pantalla.', 'What is left to choose inside style 6: the title, the font and how much fits on the screen.') }}</p>
      <div class="compare__controls"><ui-select v-model="name" :label="L('Pantalla', 'Screen')" :options="screens" /></div>
    </header>
    <template v-for="part in sections" :key="part.key">
      <h2 class="page__subtitle">{{ part.title }}</h2>
      <p>{{ part.text }}</p>
      <div class="blend">
        <section v-for="(item, index) in part.items" :key="item.value" class="candidates__item">
          <h3><a :href="frame({ [part.key]: item.value, ...item.more })" target="_blank" rel="noopener">{{ L(item.label) }}</a></h3>
          <p class="ui-field__hint">{{ L(item.text) }}</p>
          <div :ref="(element) => { if (part.key === 'title' && index === 0) first = element; }" class="blend__box" :style="{ height: part.height * scale + 'px' }"><iframe class="compare__frame" :src="frame({ [part.key]: item.value, ...item.more }, item.name)" :title="L(item.label)" loading="lazy" :style="{ width: '1440px', height: part.height + 'px', transform: `scale(${scale})` }"></iframe></div>
        </section>
      </div>
    </template>
  </article>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { groups } from '../content/index.js';
import { x } from '../content/text.js';
import { fonts, titles } from '../looks.js';
import { L, query } from '../state.js';

const name = ref('ScreenFinanciero/search');
const screens = computed(() => groups.flatMap((group) => group.items).filter((entry) => entry.frame).flatMap((entry) => entry.examples.map((example) => ({ value: `${entry.component}/${example.id}`, label: `${L(entry.title)}: ${L(example.title)}` }))));
const users = [
  { value: 'dense', label: x('Densa: usuarios expertos', 'Dense: power users'), text: x('Filas de 22 px, atajos escritos en los botones, columnas con línea y filas alternas. El texto no se achica.', 'Rows of 22 px, shortcuts written on the buttons, lined columns and striped rows. The text does not shrink.') },
  { value: 'compact', label: x('Compacta: la oficina', 'Compact: the office'), text: x('La de todos los días, y la que viene por defecto.', 'The everyday one, and the default.') },
  { value: 'comfortable', label: x('Cómoda: ciudadanos y uso ocasional', 'Comfortable: citizens and occasional use'), text: x('Más aire y controles grandes, también para pantallas táctiles.', 'More room and large controls, also for touch screens.') },
];
const sections = computed(() => [
  { key: 'title', height: 420, title: L('El título', 'The title'), text: L('La misma pantalla con cada uno. Pulse un nombre para verla completa.', 'The same screen with each one. Press a name to see it whole.'), items: titles },
  { key: 'density', height: 900, title: L('Para quién es', 'Who it is for'), text: L('Cada usuario puede tener la suya: es un atributo, `data-ui-density`.', 'Each user can have their own: it is one attribute, `data-ui-density`.').replaceAll('`', ''), items: users },
  { key: 'font', height: 560, title: L('La letra', 'The font'), text: L('Las dos condensadas son libres (licencia OFL). «Las dos» usa Plex en la oficina y Noto en el portal; aquí se ve en el portal.', 'Both condensed fonts are free (OFL license). “Both” uses Plex in the office and Noto in the portal; here it shows in the portal.'), items: fonts.map((font) => (font.value === 'both' ? { ...font, name: 'ScreenPortal/home' } : font)) },
]);
const frame = (more, other) => {
  const settings = new URLSearchParams(query.value);
  Object.entries({ look: '6', ...more }).forEach(([key, value]) => settings.set(key, value));
  return `#/frame/${other || name.value}?${settings}`;
};

const room = ref(640);
const scale = computed(() => Math.min(1, room.value / 1440));
let first = null;
const measure = () => { room.value = first ? first.clientWidth : 640; };
onMounted(() => { measure(); window.addEventListener('resize', measure); });
onBeforeUnmount(() => window.removeEventListener('resize', measure));
</script>
