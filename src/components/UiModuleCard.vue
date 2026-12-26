<template>
  <component :is="disabled ? 'div' : linkTag()" class="ui-module" :class="[disabled ? 'ui-module--disabled' : null, row ? 'ui-module--row' : null]" :href="disabled ? null : href" :aria-disabled="disabled ? 'true' : null">
    <span class="ui-module__cover"><img v-if="image" class="ui-module__image" :src="image" alt="" loading="lazy"><ui-icon v-else :name="icon" /></span>
    <span class="ui-module__body"><strong class="ui-module__name">{{ name }}</strong><span v-if="text" class="ui-module__text">{{ text }}</span></span>
    <ui-badge v-if="badge" class="ui-module__badge" tone="danger" solid pill :label="badge" />
  </component>
</template>

<script>
import { linkTag } from '../lib/locale.js';
import UiBadge from './UiBadge.vue';
import UiIcon from './UiIcon.vue';

/** A module on the home page. `disabled` for the ones the user may not open. Put them in <div class="ui-modules">. */
export default {
  name: 'UiModuleCard',
  components: { UiBadge, UiIcon },
  props: {
    name: { type: String, required: true },
    text: { type: String, default: '' },
    href: { type: String, default: '#' },
    icon: { type: String, default: 'folder' },
    image: { type: String, default: '' },
    badge: { type: [String, Number], default: '' },
    /** The icon beside the text instead of the cover above it. */
    row: { type: Boolean, default: false },
    disabled: { type: Boolean, default: false },
  },
  setup: () => ({ linkTag }),
};
</script>
