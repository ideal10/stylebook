<template>
  <header class="ui-title">
    <ui-icon v-if="icon" class="ui-title__icon" :name="icon" />
    <div class="ui-title__text">
      <h1 class="ui-title__heading">{{ title }}</h1>
      <p v-if="text" class="ui-title__lead">{{ text }}</p>
    </div>
    <div class="ui-title__actions"><ui-form-status :dirty="dirty" /><slot name="actions" /></div>
  </header>
</template>

<script>
import UiFormStatus from './UiFormStatus.vue';
import UiIcon from './UiIcon.vue';

/**
 * The title of a page: what the screen does, in full ("Crear solicitud de
 * CDP"). Where it is in the menu is not repeated here: the bar above says it.
 */
export default {
  name: 'UiPageTitle',
  components: { UiFormStatus, UiIcon },
  props: {
    title: { type: String, required: true },
    text: { type: String, default: '' },
    dirty: { type: Boolean, default: false },
    /** The one of the documents of Financiero, unless another says better what the screen is; '' for none. */
    icon: { type: String, default: 'receipt' },
  },
};
</script>
