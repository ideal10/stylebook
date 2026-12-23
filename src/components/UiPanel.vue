<template>
  <section class="ui-panel" :class="[flush ? 'ui-panel--flush' : null, plain ? 'ui-panel--plain' : null]">
    <header v-if="title || slots.title || slots.actions" class="ui-panel__header">
      <div>
        <h2 class="ui-panel__title"><ui-icon v-if="icon" :name="icon" /><slot name="title">{{ title }}</slot><span v-if="count !== null" class="ui-count">{{ count }}</span></h2>
        <p v-if="description" class="ui-panel__description">{{ description }}</p>
      </div>
      <div v-if="slots.actions" class="ui-panel__actions"><slot name="actions" /></div>
    </header>
    <slot />
    <footer v-if="slots.footer" class="ui-panel__footer"><slot name="footer" /></footer>
  </section>
</template>

<script>
import UiIcon from './UiIcon.vue';

/** A white card with a title, for a part of a form or a document. `flush` lets a table reach its edges. */
export default {
  name: 'UiPanel',
  components: { UiIcon },
  props: {
    title: { type: String, default: '' },
    description: { type: String, default: '' },
    icon: { type: String, default: '' },
    count: { type: Number, default: null },
    flush: { type: Boolean, default: false },
    plain: { type: Boolean, default: false },
  },
  setup: (_props, { slots }) => ({ slots }),
};
</script>
