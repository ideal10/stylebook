<template>
  <span class="ui-avatar" :class="size ? 'ui-avatar--' + size : null" :title="name || null">
    <img v-if="src && !isBroken" class="ui-avatar__image" :src="src" :alt="name" @error="isBroken = true">
    <span v-else>{{ initials }}</span>
  </span>
</template>

<script>
import { computed, ref, watch } from 'vue';

/** A photo, or the initials when there is none or it does not load. */
export default {
  name: 'UiAvatar',
  props: { name: { type: String, default: '' }, src: { type: String, default: '' }, size: { type: String, default: '' } },
  setup(props) {
    const isBroken = ref(false);
    watch(() => props.src, () => { isBroken.value = false; });
    return { isBroken, initials: computed(() => props.name.split(/\s+/).filter(Boolean).slice(0, 2).map((word) => word[0].toUpperCase()).join('') || '?') };
  },
};
</script>
