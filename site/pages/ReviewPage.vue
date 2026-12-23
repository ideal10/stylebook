<template>
  <article class="page page--wide">
    <header class="page__head">
      <h1 class="page__title">{{ L('Revisión completa', 'Full review') }}</h1>
      <p class="page__lead">{{ L('Todos los componentes y todas sus variantes, uno tras otro. Cambie el aspecto, la densidad o el modo arriba y recorra la página.', 'Every component and every variant, one after another. Change the look, the density or the mode above and go down the page.') }}</p>
      <ui-segmented :model-value="only" @update:model-value="open" :aria-label="L('Grupo', 'Group')" :options="options" />
    </header>
    <section v-for="group in shown" :key="group.id" class="review">
      <h2 class="review__title">{{ L(group.title) }}</h2>
      <div v-for="entry in group.items" :key="entry.component" class="review__entry">
        <h3 class="review__name"><a :href="'#/c/' + entry.component">{{ L(entry.title) }}</a> <code>{{ entry.component }}</code></h3>
        <example v-for="item in entry.examples" :key="item.id" bare :entry="entry" :example="item" />
      </div>
    </section>
  </article>
</template>

<script setup>
import { computed } from 'vue';
import Example from '../Example.vue';
import { groups } from '../content/index.js';
import { L, route } from '../state.js';

/* The group is in the address, so a review can be shared: #/review/forms. */
const only = computed(() => route.path[1] || 'actions');
const open = (id) => { window.location.hash = `#/review/${id}`; };
const options = computed(() => [...groups.map((group) => ({ value: group.id, label: L(group.title) })), { value: 'all', label: L('Todo', 'Everything') }]);
const shown = computed(() => groups.filter((group) => only.value === 'all' || group.id === only.value));
</script>
