<template>
  <ol class="ui-steps">
    <li v-for="(step, index) in steps" :key="index" class="ui-steps__item" :class="'ui-steps__item--' + state(step, index)" :aria-current="state(step, index) === 'current' ? 'step' : null">
      <span class="ui-steps__mark"><ui-icon v-if="state(step, index) === 'done'" name="check" size="sm" /><ui-icon v-else-if="state(step, index) === 'error'" name="close" size="sm" /><span v-else>{{ index + 1 }}</span></span>
      <span class="ui-steps__text"><span class="ui-steps__title">{{ step.label }}</span><span v-if="step.note" class="ui-steps__note">{{ step.note }}</span></span>
    </li>
  </ol>
</template>

<script>
import UiIcon from './UiIcon.vue';

/** The steps of a process. steps: {label, note, state}; without `state`, `current` (from 0) says which are done. */
export default {
  name: 'UiSteps',
  components: { UiIcon },
  props: { steps: { type: Array, required: true }, current: { type: Number, default: 0 } },
  setup: (props) => ({
    state: (step, index) => step.state || (index < props.current ? 'done' : index === props.current ? 'current' : 'pending'),
  }),
};
</script>
