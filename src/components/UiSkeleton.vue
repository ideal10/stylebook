<template>
  <span class="ui-skeleton" :style="{ width: width, height: height || null }" aria-hidden="true"></span>
</template>

<script>
/** The place of something that is loading. */
export default { name: 'UiSkeleton', props: { width: { type: String, default: '100%' }, height: { type: String, default: '' } } };
</script>
