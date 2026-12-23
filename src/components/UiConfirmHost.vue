<template>
  <ui-confirm v-bind="options" :model-value="isOpen" @confirm="finish(true)" @cancel="finish(false)" />
</template>

<script>
import { nextTick, ref } from 'vue';
import UiConfirm from './UiConfirm.vue';

/** What confirm() mounts: it opens, waits for the answer and says when the window has faded. */
export default {
  name: 'UiConfirmHost',
  components: { UiConfirm },
  props: { options: { type: Object, required: true } },
  emits: ['settle', 'gone'],
  setup(_props, { emit }) {
    const isOpen = ref(false);
    nextTick(() => { isOpen.value = true; });
    return {
      isOpen,
      finish(answer) {
        isOpen.value = false;
        emit('settle', answer);
        setTimeout(() => emit('gone'), 250);
      },
    };
  },
};
</script>
