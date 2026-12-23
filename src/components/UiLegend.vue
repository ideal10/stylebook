<template>
  <ul class="ui-legend">
    <li v-for="(item, index) in items" :key="index" class="ui-legend__item" :class="'ui-tone-' + item.tone">{{ item.label }}</li>
  </ul>
</template>

<script>
/** What the colors of the rows mean. items: {label, tone}. */
export default { name: 'UiLegend', props: { items: { type: Array, required: true } } };
</script>
