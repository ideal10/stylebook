<template>
  <div class="ui-panels" :class="single ? 'ui-panels--one' : null"><slot /></div>
</template>

<script>
/** Two panels side by side: the form at the left, its summary at the right. One under the other when they do not fit. */
export default { name: 'UiPanels', props: { single: { type: Boolean, default: false } } };
</script>
