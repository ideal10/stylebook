<template>
  <section class="ui-site ui-site-section" :class="soft ? 'ui-site-section--soft' : null">
    <div ref="part" class="ui-site__inner" :class="[split ? 'ui-site__split' : null, revealClass]">
      <div v-if="title || $slots.actions" class="ui-site-section__head" :class="centered ? 'ui-site-section__head--centered' : null">
        <p v-if="kicker" class="ui-site__kicker">{{ kicker }}</p>
        <h2 v-if="title" class="ui-site__heading">{{ title }}</h2>
        <p v-if="text" class="ui-site__text">{{ text }}</p>
        <div v-if="$slots.actions" class="ui-site__actions"><slot name="actions" /></div>
      </div>
      <div v-if="$slots.default" class="ui-site-section__body" :class="columns ? 'ui-site-section__body--grid' : null" :style="columns ? { '--ui-site-columns': columns } : null"><slot /></div>
    </div>
  </section>
</template>

<script>
import { useReveal } from '../lib/reveal.js';

/** A band of a public page: its heading and what goes under it, or beside it with `split`. */
export default {
  name: 'UiSiteSection',
  props: {
    kicker: { type: String, default: '' },
    title: { type: String, default: '' },
    text: { type: String, default: '' },
    /** On the light green, to tell it from the ones around it. */
    soft: { type: Boolean, default: false },
    split: { type: Boolean, default: false },
    centered: { type: Boolean, default: false },
    /** Puts what is in it in a grid, of this many columns at most. */
    columns: { type: Number, default: 0 },
    still: { type: Boolean, default: false },
  },
  setup: (props) => useReveal(() => props.still),
};
</script>
