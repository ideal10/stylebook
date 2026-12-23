<template>
  <footer class="ui-footer">
    <div class="ui-footer__inner">
      <p class="ui-footer__text"><slot>{{ text }}</slot></p>
      <nav v-if="links.length" class="ui-footer__links"><a v-for="(link, index) in links" :key="index" class="ui-link" :href="link.href">{{ link.label }}</a></nav>
    </div>
  </footer>
</template>

<script>
export default { name: 'UiFooter', props: { text: { type: String, default: '' }, links: { type: Array, default: () => [] } } };
</script>
