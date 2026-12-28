<template>
  <header class="ui-title">
    <div class="ui-title__text">
      <h1 class="ui-title__heading">{{ title }}</h1>
      <p v-if="text" class="ui-title__lead">{{ text }}</p>
    </div>
    <div class="ui-title__actions"><ui-form-status :dirty="dirty" /><slot name="actions" /></div>
  </header>
</template>

<script>
import UiFormStatus from './UiFormStatus.vue';

/**
 * The title of a page: what the screen does, in full ("Crear solicitud de
 * CDP"). Where it is in the menu is not repeated here: the bar above says it.
 */
export default {
  name: 'UiPageTitle',
  components: { UiFormStatus },
  props: { title: { type: String, required: true }, text: { type: String, default: '' }, dirty: { type: Boolean, default: false } },
};
</script>
