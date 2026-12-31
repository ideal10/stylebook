<template>
  <section class="ui-site ui-site-hero">
    <div class="ui-site__inner" :class="$slots.default ? 'ui-site__split' : null">
      <div class="ui-site-hero__words">
        <p v-if="kicker" class="ui-site__kicker">{{ kicker }}</p>
        <h1 class="ui-site-hero__title"><slot name="title">{{ title }}</slot></h1>
        <p v-if="text" class="ui-site__text">{{ text }}</p>
        <div v-if="$slots.actions" class="ui-site__actions"><slot name="actions" /></div>
        <ul v-if="points.length" class="ui-site-hero__points"><li v-for="point in points" :key="point"><ui-icon name="check" />{{ point }}</li></ul>
      </div>
      <div v-if="$slots.default" class="ui-site__aside"><slot /></div>
    </div>
  </section>
</template>

<script>
import UiIcon from './UiIcon.vue';

/** What a public page opens with: its h1, what it is about and what to do first. The slot goes beside it. */
export default {
  name: 'UiSiteHero',
  components: { UiIcon },
  props: {
    kicker: { type: String, default: '' },
    title: { type: String, default: '' },
    text: { type: String, default: '' },
    points: { type: Array, default: () => [] },
  },
};
</script>
