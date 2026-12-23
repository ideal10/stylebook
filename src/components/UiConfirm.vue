<template>
  <ui-portal>
    <transition name="ui-fade">
      <div v-if="modelValue" class="ui-overlay">
        <div v-bind="$attrs" ref="box" class="ui-modal ui-modal--sm" role="alertdialog" aria-modal="true" :aria-labelledby="id + '-title'" :aria-describedby="message ? id + '-text' : null" tabindex="-1">
          <div class="ui-confirm">
            <span class="ui-confirm__icon" :class="'ui-tone-' + tone"><ui-icon :name="icon || (tone === 'danger' ? 'warning' : toneIcons[tone])" /></span>
            <h2 :id="id + '-title'" class="ui-confirm__title">{{ title }}</h2>
            <p v-if="message" :id="id + '-text'" class="ui-confirm__message">{{ message }}</p>
            <slot />
            <div class="ui-confirm__actions">
              <ui-button v-if="!alert" :label="cancelText || t('cancel')" @click="answer(false)" />
              <ui-button :variant="tone === 'danger' ? 'danger' : 'primary'" :label="confirmText || t(alert ? 'accept' : 'confirm')" :loading="loading" @click="answer(true)" />
            </div>
          </div>
        </div>
      </div>
    </transition>
  </ui-portal>
</template>

<script>
import { t } from '../lib/locale.js';
import { toneIcons, toneProp } from '../lib/tones.js';
import { useOverlay } from '../lib/useOverlay.js';
import UiButton from './UiButton.vue';
import UiIcon from './UiIcon.vue';
import UiPortal from './UiPortal.vue';

/**
 * A question before something that cannot be undone. Emits `confirm` or
 * `cancel`; Escape cancels, a click outside does nothing. From code, use
 * confirm() (see lib/services.js). With `alert` there is only one button.
 */
export default {
  name: 'UiConfirm',
  inheritAttrs: false,
  components: { UiButton, UiIcon, UiPortal },
  props: {
    modelValue: { type: Boolean, default: false },
    title: { type: String, required: true },
    message: { type: String, default: '' },
    tone: { ...toneProp, default: 'warning' },
    icon: { type: String, default: '' },
    confirmText: { type: String, default: '' },
    cancelText: { type: String, default: '' },
    alert: { type: Boolean, default: false },
    /** Keeps it open, with the button busy, until the page closes it. */
    loading: { type: Boolean, default: false },
  },
  emits: ['update:modelValue', 'confirm', 'cancel'],
  setup(props, { emit }) {
    function answer(isYes) {
      emit(isYes ? 'confirm' : 'cancel');
      emit('update:modelValue', false);
    }
    return { ...useOverlay(() => props.modelValue, () => answer(false), () => !props.loading), t, toneIcons, answer };
  },
};
</script>
