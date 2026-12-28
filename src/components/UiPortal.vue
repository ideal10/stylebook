<template>
  <span ref="mark" hidden></span>
  <teleport v-if="isReady" to="body">
    <div class="ui-portal" v-bind="scope"><slot /></div>
  </teleport>
</template>

<script>
import { onMounted, reactive, ref } from 'vue';

const SCOPES = ['data-ui-density', 'data-ui-text', 'data-ui-mode'];

/**
 * Shows its content at the end of <body>, over the page and outside any box
 * that would clip it, with the density, text size and mode of where it was put.
 */
export default {
  name: 'UiPortal',
  inheritAttrs: false,
  setup() {
    const mark = ref(null);
    const scope = reactive({});
    const isReady = ref(false);
    onMounted(() => {
      isReady.value = true;
      SCOPES.forEach((name) => {
        const element = mark.value.closest(`[${name}]`);
        if (element && element !== document.documentElement && element !== document.body) {
          scope[name] = element.getAttribute(name);
        }
      });
    });
    return { mark, scope, isReady };
  },
};
</script>
