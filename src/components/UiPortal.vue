<template>
  <span ref="mark" hidden></span>
  <teleport v-if="isReady" :to="target">
    <div class="ui-portal" v-bind="scope"><slot /></div>
  </teleport>
</template>

<script>
import { inject, onMounted, reactive, ref } from 'vue';

const SCOPES = ['data-ui-density', 'data-ui-text', 'data-ui-mode'];

/**
 * Shows its content at the end of <body>, over the page and outside any box
 * that would clip it, with the density, text size and mode of where it was put.
 * Inside a shadow root the end is another one: the app provides `ui-portal-target`.
 */
export default {
  name: 'UiPortal',
  inheritAttrs: false,
  setup() {
    const target = inject('ui-portal-target', 'body');
    const mark = ref(null);
    const scope = reactive({});
    const isReady = ref(false);
    onMounted(() => {
      isReady.value = true;
      SCOPES.forEach((name) => {
        const element = mark.value.closest(`[${name}]`);
        /* What holds the end of the page too gives it already, and keeps giving it when it changes. */
        if (element && !element.contains(target === 'body' ? document.body : target)) {
          scope[name] = element.getAttribute(name);
        }
      });
    });
    return { target, mark, scope, isReady };
  },
};
</script>
