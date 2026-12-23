<template>
  <component
    :is="tag"
    class="ui-btn"
    :class="classes"
    :type="tag === 'button' ? type : null"
    :href="href && !isDisabled ? href : null"
    :target="target || null"
    :rel="target === '_blank' ? 'noopener' : null"
    :disabled="tag === 'button' && isDisabled ? true : null"
    :aria-disabled="tag !== 'button' && isDisabled ? 'true' : null"
    :aria-busy="loading ? 'true' : null"
    :aria-label="isIconOnly ? label || title : null"
    :title="title || (isIconOnly ? label : null) || null"
   
  >
    <ui-spinner v-if="loading" />
    <ui-icon v-else-if="icon" :name="icon" />
    <span v-if="!isIconOnly" class="ui-btn__label"><slot>{{ label }}</slot></span>
    <ui-icon v-if="iconEnd" :name="iconEnd" />
  </component>
</template>

<script>
import { computed } from 'vue';
import { linkTag } from '../lib/locale.js';
import UiIcon from './UiIcon.vue';
import UiSpinner from './UiSpinner.vue';

export const buttonVariants = ['outline', 'primary', 'soft', 'secondary', 'danger', 'danger-outline', 'warning', 'info', 'ghost', 'link'];

export default {
  name: 'UiButton',
  components: { UiIcon, UiSpinner },
  props: {
    variant: { type: String, default: 'outline', validator: (value) => buttonVariants.includes(value) },
    size: { type: String, default: 'md', validator: (value) => ['sm', 'md', 'lg'].includes(value) },
    /** The text, when it does not come in the slot. */
    label: { type: String, default: '' },
    icon: { type: String, default: '' },
    iconEnd: { type: String, default: '' },
    /** Shows only the icon; `label` or `title` names it for screen readers. */
    iconOnly: { type: Boolean, default: false },
    title: { type: String, default: '' },
    type: { type: String, default: 'button' },
    href: { type: String, default: '' },
    target: { type: String, default: '' },
    /** Another element or component, such as a router link. */
    as: { type: [String, Object, Function], default: '' },
    loading: { type: Boolean, default: false },
    disabled: { type: Boolean, default: false },
    block: { type: Boolean, default: false },
  },
  setup(props) {
    const isDisabled = computed(() => props.disabled || props.loading);
    return {
      isDisabled,
      tag: computed(() => props.as || (props.href ? linkTag(props.target) : 'button')),
      isIconOnly: computed(() => props.iconOnly),
      classes: computed(() => [
        `ui-btn--${props.variant}`,
        props.size !== 'md' ? `ui-btn--${props.size}` : '',
        props.block ? 'ui-btn--block' : '',
        props.iconOnly ? 'ui-btn--icon' : '',
      ]),
    };
  },
};
</script>
