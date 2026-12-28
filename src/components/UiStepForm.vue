<template>
  <div ref="root" class="ui-steps-room"><div class="ui-step-form">
    <div class="ui-step-form__steps ui-panel"><ui-steps :steps="steps" :current="current" clickable @go="goTo" /></div>
    <ui-panel ref="content" class="ui-step-form__content" tabindex="-1" :title="steps[current].label" :description="steps[current].text || ''">
      <template v-if="slots.actions" #actions><slot name="actions" /></template>
      <slot :step="steps[current]" :index="current" />
      <template #footer>
        <div class="ui-step-form__note"><slot name="footer" /><strong class="ui-step-form__missing" role="alert">{{ missing }}</strong></div>
        <ui-btn-group>
          <ui-button v-if="current > 0" icon="chevron-left" :label="t('previous')" :disabled="saving" @click="goTo(current - 1)" />
          <ui-button v-if="current < steps.length - 1" variant="primary" icon-end="chevron-right" :label="t('next')" :disabled="saving" @click="goTo(current + 1)" />
          <ui-button v-else-if="savable" variant="primary" icon="save" :label="saveText || t('actions.save')" :loading="saving" @click="$emit('save')" />
        </ui-btn-group>
      </template>
    </ui-panel>
  </div></div>
</template>

<script>
import { nextTick, ref, watch } from 'vue';
import { t } from '../lib/locale.js';
import UiButton from './UiButton.vue';
import UiButtonGroup from './UiButtonGroup.vue';
import UiPanel from './UiPanel.vue';
import UiSteps from './UiSteps.vue';

/**
 * A form in steps: the card of the steps and, under it, the card of the
 * current one with its totals and buttons at the bottom. Both are as wide as
 * the most halves of 768px that fit, from 768px on, so they line up. The page
 * holds `current` and decides on `go` whether the step can be left.
 */
export default {
  name: 'UiStepForm',
  components: { UiBtnGroup: UiButtonGroup, UiButton, UiPanel, UiSteps },
  props: {
    /** The ones of <ui-steps>, with `text`: a line under the title of the step. */
    steps: { type: Array, required: true },
    current: { type: Number, default: 0 },
    /** Whether the last step has the button that saves. */
    savable: { type: Boolean, default: true },
    saving: { type: Boolean, default: false },
    saveText: { type: String, default: '' },
    /** What the current step lacks to be left. */
    missing: { type: String, default: '' },
  },
  emits: ['go', 'save'],
  setup(props, { emit, slots }) {
    const root = ref(null);
    const content = ref(null);
    /* Another step is read from its start. The button that was pressed may be gone: the focus goes to the step. */
    watch(() => props.current, () => {
      const hadFocus = root.value?.contains(document.activeElement);
      nextTick(() => {
        root.value?.scrollIntoView?.({ block: 'start' });
        if (hadFocus) {
          content.value.$el.focus({ preventScroll: true });
        }
      });
    });
    return {
      t,
      root,
      content,
      slots,
      goTo(index) {
        if (index !== props.current && !props.saving) {
          emit('go', index);
        }
      },
    };
  },
};
</script>
