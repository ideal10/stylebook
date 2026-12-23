<template>
  <svg class="ui-icon" :class="size ? 'ui-icon--' + size : null" xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" :role="title ? 'img' : null" :aria-label="title || null" :aria-hidden="title ? null : 'true'" focusable="false">
    <path :d="d" />
  </svg>
</template>

<script>
import { computed } from 'vue';
import { icons } from '../icons/index.js';

/** An icon by name, or any path drawn on a "0 -960 960 960" box. */
export default {
  name: 'UiIcon',
  props: {
    name: { type: String, default: '' },
    path: { type: String, default: '' },
    size: { type: String, default: '', validator: (value) => ['', 'sm', 'lg'].includes(value) },
    /** Only when the icon says something the text next to it does not. */
    title: { type: String, default: '' },
  },
  setup(props) {
    return { d: computed(() => props.path || icons[props.name] || '') };
  },
};
</script>
