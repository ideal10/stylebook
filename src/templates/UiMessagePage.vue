<template>
  <main class="ui-message" :class="inline ? 'ui-message--inline' : null">
    <p v-if="code" class="ui-message__code">{{ code }}</p>
    <h1 class="ui-message__title">{{ title }}</h1>
    <p v-if="text || slots.default" class="ui-message__text"><slot>{{ text }}</slot></p>
    <div v-if="slots.actions || homeHref" class="ui-message__actions"><slot name="actions"><ui-button variant="primary" icon="home" :href="homeHref" :label="t('home')" /></slot></div>
  </main>
</template>

<script>
import { t } from '../lib/locale.js';
import UiButton from '../components/UiButton.vue';

/** A page that only says something: not found, no permission, session closed, maintenance. */
export default {
  name: 'UiMessagePage',
  components: { UiButton },
  props: {
    code: { type: [String, Number], default: '' },
    title: { type: String, required: true },
    text: { type: String, default: '' },
    homeHref: { type: String, default: '' },
    inline: { type: Boolean, default: false },
  },
  setup: (_props, { slots }) => ({ t, slots }),
};
</script>
