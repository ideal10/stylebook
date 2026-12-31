<template>
  <ui-portal>
    <transition name="ui-fade">
      <div v-if="modelValue" class="ui-overlay" @mousedown.self="onBackdrop">
        <div v-bind="$attrs" ref="box" class="ui-modal" :class="size !== 'md' ? 'ui-modal--' + size : null" role="dialog" aria-modal="true" :aria-labelledby="title || slots.title ? id + '-title' : null" :aria-label="title || slots.title ? null : ariaLabel || null" tabindex="-1">
          <header v-if="title || slots.title || slots.actions || !persistent" class="ui-modal__header">
            <div class="ui-modal__heading">
              <div v-if="title || slots.title || description">
                <h2 v-if="title || slots.title" :id="id + '-title'" class="ui-modal__title"><slot name="title">{{ title }}</slot></h2>
                <p v-if="description" class="ui-modal__description">{{ description }}</p>
              </div>
              <div v-if="slots.actions" class="ui-modal__actions"><slot name="actions" :close="close" /></div>
            </div>
            <button v-if="!persistent" type="button" class="ui-close" :aria-label="t('close')" :title="t('close')" @click="close"><ui-icon name="close" /></button>
          </header>
          <div class="ui-modal__body"><slot :close="close" /></div>
          <footer v-if="slots.footer" class="ui-modal__footer"><slot name="footer" :close="close" /></footer>
        </div>
      </div>
    </transition>
  </ui-portal>
</template>

<script>
import { t } from '../lib/locale.js';
import { useOverlay } from '../lib/useOverlay.js';
import UiIcon from './UiIcon.vue';
import UiPortal from './UiPortal.vue';

/**
 * A window over the page. v-model opens and closes it. It closes with its
 * button, Escape or a click outside; `persistent` leaves only the buttons
 * the page puts in it. What acts on the whole window goes in `actions`,
 * beside the title and not in it, so it is not part of the name of the window.
 */
export default {
  name: 'UiModal',
  inheritAttrs: false,
  components: { UiIcon, UiPortal },
  props: {
    modelValue: { type: Boolean, default: false },
    title: { type: String, default: '' },
    description: { type: String, default: '' },
    ariaLabel: { type: String, default: '' },
    size: { type: String, default: 'md', validator: (value) => ['sm', 'md', 'lg', 'xl', 'full'].includes(value) },
    persistent: { type: Boolean, default: false },
  },
  emits: ['update:modelValue', 'close'],
  setup(props, { emit, slots }) {
    function close() {
      emit('update:modelValue', false);
      emit('close');
    }
    return {
      ...useOverlay(() => props.modelValue, close, () => !props.persistent),
      t, slots, close,
      onBackdrop() {
        if (!props.persistent) {
          close();
        }
      },
    };
  },
};
</script>
