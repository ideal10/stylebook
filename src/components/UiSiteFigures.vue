<template>
  <section class="ui-site ui-site-figures">
    <dl class="ui-site__inner ui-site-figures__list">
      <div v-for="item in items" :key="item.label" class="ui-site-figures__item">
        <dt class="ui-site-figures__label">{{ item.label }}</dt>
        <dd class="ui-site-figures__value"><span v-if="item.prefix" class="ui-site-figures__prefix">{{ item.prefix }}</span>{{ ' ' }}{{ item.value }}</dd>
      </div>
    </dl>
  </section>
</template>

<script>
/** Three or four figures that say who one is, in a strip. items: {value, label, prefix}. */
export default { name: 'UiSiteFigures', props: { items: { type: Array, default: () => [] } } };
</script>
