<template>
  <a class="ui-site-float" :href="href" target="_blank" rel="noopener nofollow" :aria-label="label" :title="label"><slot><ui-icon :name="icon" /></slot><span class="ui-site-float__label" aria-hidden="true">{{ label }}</span></a>
</template>

<script>
import UiIcon from './UiIcon.vue';

/** A chat always at hand, at the bottom of a public page. The slot takes the logo of the service. */
export default {
  name: 'UiSiteFloat',
  components: { UiIcon },
  props: { href: { type: String, required: true }, label: { type: String, required: true }, icon: { type: String, default: 'chat' } },
};
</script>
