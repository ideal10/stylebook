<template>
  <article class="page page--full">
    <header class="page__head">
      <h1 class="page__title">{{ L('Comparar estilos', 'Compare styles') }}</h1>
      <p class="page__lead">{{ L('La misma pantalla en dos estilos. La dirección guarda lo que escoja.', 'The same screen in two styles. The address keeps what you choose.') }}</p>
      <div class="compare__controls">
        <ui-select v-model="name" :label="L('Pantalla', 'Screen')" :options="screens" />
        <ui-select v-model="a" :label="L('Primer estilo', 'First style')" :options="options" />
        <ui-select v-model="b" :label="L('Segundo estilo', 'Second style')" :options="options" />
        <ui-segmented v-model="width" :aria-label="L('Ancho', 'Width')" :options="[{ value: '1440', label: L('Computador', 'Desktop') }, { value: '390', label: L('Teléfono', 'Phone') }]" />
      </div>
    </header>
    <div class="compare">
      <section v-for="(look, index) in [a, b]" :key="index" class="compare__side">
        <div v-if="look === '6'" class="compare__controls compare__controls--side">
          <ui-select v-model="picked[index].title" :label="L('Título', 'Title')" :options="named(titles)" />
          <ui-select v-model="picked[index].font" :label="L('Letra', 'Font')" :options="named(fonts)" />
        </div>
        <h2 class="compare__title"><a :href="frame(look, index)" target="_blank" rel="noopener">{{ L(looks.find((item) => item.value === look).label) }}</a></h2>
        <div :ref="(element) => { sides[index] = element; }" class="compare__box" :style="{ height: 900 * scale + 'px' }"><iframe :key="frame(look, index)" class="compare__frame" :src="frame(look, index)" :title="L(looks.find((item) => item.value === look).label)" :style="{ width: width + 'px', transform: `scale(${scale})` }"></iframe></div>
      </section>
    </div>
  </article>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue';
import { groups } from '../content/index.js';
import { fonts, looks, titles } from '../looks.js';
import { L, query, route, settings as site } from '../state.js';

const framed = groups.flatMap((group) => group.items).filter((entry) => entry.frame);
const names = framed.flatMap((entry) => entry.examples.map((example) => `${entry.component}/${example.id}`));
const asked = new URLSearchParams(window.location.hash.split('?')[1] || '');
const known = (value, fallback, list = looks) => (list.some((item) => item.value === value) ? value : fallback);
const named = (list) => list.map((item) => ({ value: item.value, label: L(item.label) }));
const asName = () => route.path.slice(1, 3).join('/');

const name = ref(names.includes(asName()) ? asName() : names[0]);
const a = ref(known(asked.get('a'), '6'));
const b = ref(known(asked.get('b'), '2'));
/* The title and the font of style 6, for each side: &at=tab&af=plex&bt=icon&bf=noto. */
const picked = reactive(['a', 'b'].map((side) => ({ title: known(asked.get(`${side}t`), site.title, titles), font: known(asked.get(`${side}f`), site.font, fonts) })));
const width = ref('1440');
const sides = [];
const room = ref(640);
/* A whole desktop screen, made small enough to see the two at once. */
const scale = computed(() => Math.min(1, room.value / Number(width.value)));

const options = computed(() => named(looks));
const screens = computed(() => framed.flatMap((entry) => entry.examples.map((example) => ({ value: `${entry.component}/${example.id}`, label: `${L(entry.title)}: ${L(example.title)}` }))));
const frame = (look, index) => {
  const settings = new URLSearchParams(query.value);
  settings.set('look', look);
  settings.set('title', picked[index].title);
  settings.set('font', picked[index].font);
  return `#/frame/${name.value}?${settings}`;
};

watch([name, a, b, picked], () => {
  const extra = [a.value, b.value].map((look, index) => (look === '6' ? `&${'ab'[index]}t=${picked[index].title}&${'ab'[index]}f=${picked[index].font}` : '')).join('');
  window.history.replaceState(null, '', `#/compare/${name.value}?a=${a.value}&b=${b.value}${extra}`);
});
const measure = () => { room.value = sides[0] ? sides[0].clientWidth : 640; };
onMounted(() => { measure(); window.addEventListener('resize', measure); });
onBeforeUnmount(() => window.removeEventListener('resize', measure));
</script>
