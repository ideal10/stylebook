<template>
  <ui-portal>
    <transition name="ui-fade">
      <div v-if="modelValue" class="ui-overlay ui-overlay--drawer" :class="side === 'left' ? 'ui-overlay--drawer-left' : null" @mousedown.self="close">
        <div v-bind="$attrs" ref="box" class="ui-drawer" :class="size !== 'md' ? 'ui-drawer--' + size : null" role="dialog" aria-modal="true" :aria-labelledby="id + '-title'" tabindex="-1">
          <header class="ui-modal__header">
            <div class="ui-modal__heading">
              <h2 :id="id + '-title'" class="ui-modal__title"><slot name="title">{{ title }}</slot></h2>
              <div v-if="slots.actions" class="ui-modal__actions"><slot name="actions" :close="close" /></div>
            </div>
            <button type="button" class="ui-close" :aria-label="t('close')" :title="t('close')" @click="close"><ui-icon name="close" /></button>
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

/** A panel from the side, for details or filters that leave the page in sight. */
export default {
  name: 'UiDrawer',
  inheritAttrs: false,
  components: { UiIcon, UiPortal },
  props: {
    modelValue: { type: Boolean, default: false },
    title: { type: String, default: '' },
    side: { type: String, default: 'right', validator: (value) => ['left', 'right'].includes(value) },
    size: { type: String, default: 'md', validator: (value) => ['sm', 'md', 'lg'].includes(value) },
  },
  emits: ['update:modelValue', 'close'],
  setup(props, { emit, slots }) {
    function close() {
      emit('update:modelValue', false);
      emit('close');
    }
    return { ...useOverlay(() => props.modelValue, close, () => true), t, slots, close };
  },
};
</script>
