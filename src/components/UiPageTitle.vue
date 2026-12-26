<template>
  <header class="ui-title">
    <span v-if="icon" class="ui-title__icon"><ui-icon :name="icon" /></span>
    <div class="ui-title__text">
      <p v-if="kicker" class="ui-title__kicker">{{ kicker }}</p>
      <h1 class="ui-title__heading"><span v-if="module" class="ui-title__module">{{ module }}<span class="ui-title__dash">{{ '\u00a0- ' }}</span></span>{{ title }}</h1>
      <p v-if="text" class="ui-title__lead">{{ text }}</p>
    </div>
    <div v-if="slots.actions" class="ui-title__actions"><slot name="actions" /></div>
  </header>
</template>

<script>
import UiIcon from './UiIcon.vue';

/**
 * The title of a page. Its form (a band, a small bar, a line) is the one of the
 * style, which also decides if the icon shows and where the module goes.
 */
export default {
  name: 'UiPageTitle',
  components: { UiIcon },
  props: { title: { type: String, required: true }, module: { type: String, default: '' }, icon: { type: String, default: '' }, kicker: { type: String, default: '' }, text: { type: String, default: '' } },
  setup: (_props, { slots }) => ({ slots }),
};
</script>
