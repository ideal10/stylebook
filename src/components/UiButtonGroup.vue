<template>
  <div class="ui-btn-group" :class="attached ? 'ui-btn-group--attached' : null" role="group" :aria-label="label || null"><slot /></div>
</template>

<script>
export default {
  name: 'UiButtonGroup',
  props: { attached: { type: Boolean, default: false }, label: { type: String, default: '' } },
};
</script>
