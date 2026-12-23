<template>
  <template v-for="(part, index) in parts(text)" :key="index"><code v-if="part.isCode" class="inline-code">{{ part.text }}</code><template v-else>{{ part.text }}</template></template>
</template>

<script setup>
import { parts } from './state.js';

defineProps({ text: { type: String, required: true } });
</script>
