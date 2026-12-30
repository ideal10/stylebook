<template>
  <button type="button" class="ui-fold-handle" :aria-label="label" :title="label" :aria-expanded="folded ? 'false' : 'true'"><ui-icon name="chevron-up" size="sm" /></button>
</template>

<script>
import UiIcon from './UiIcon.vue';

/** The tab under a card that folds. Only for the parts of the library: the card has the class `ui-fold`. */
export default {
  name: 'UiFoldHandle',
  components: { UiIcon },
  props: { label: { type: String, required: true }, folded: { type: Boolean, default: false } },
};
</script>
