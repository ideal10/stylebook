<template>
  <h3 class="ui-step"><span v-if="number" class="ui-step__number">{{ number }}</span><slot>{{ title }}</slot></h3>
</template>

<script>
/** The numbered heading of a step inside a panel. */
export default {
  name: 'UiStepTitle',
  props: { number: { type: [Number, String], default: '' }, title: { type: String, default: '' } },
};
</script>
