<template>
  <form class="ui-page" novalidate @submit.prevent="$emit('submit')">
    <div class="ui-heading" :class="status ? 'ui-tone-' + (status.tone || 'neutral') : null">
      <ui-page-title :title="title" :text="text" :icon="icon" :dirty="dirty"><template v-if="slots.actions" #actions><slot name="actions" /></template></ui-page-title>
      <ui-document-card v-if="number !== null || status || data.length" :label="label" :number="number" :last-number="lastNumber" :previous="previous" :next="next" :status="status" :data="data" @go="$emit('go', $event)">
        <template v-for="name in dataSlots" #[name.slice(5)]="cell"><slot :name="name" v-bind="cell" /></template>
      </ui-document-card>
    </div>
    <ui-alert v-if="note || slots.note" :tone="noteTone"><slot name="note">{{ note }}</slot></ui-alert>
    <div class="ui-page__body">
      <slot name="top" />
      <ui-panels :single="!slots.aside"><div class="ui-page__column"><slot /></div><div v-if="slots.aside" class="ui-page__column"><slot name="aside" /></div></ui-panels>
      <slot name="bottom" />
    </div>
    <footer v-if="slots.footer" class="ui-page__footer"><slot name="footer" /></footer>
  </form>
</template>

<script>
import UiAlert from '../components/UiAlert.vue';
import UiDocumentCard from '../components/UiDocumentCard.vue';
import UiPageTitle from '../components/UiPageTitle.vue';
import UiPanels from '../components/UiPanels.vue';

/**
 * A Crear, Editar or Ver screen: its title, the card of the document that is
 * open, a note that says what can be done, and the panels. The form goes in
 * the default slot and its summary in `aside`; long tables go in `bottom`.
 * `data-<key>` slots go on to the card.
 */
export default {
  name: 'UiFormPage',
  components: { UiAlert, UiDocumentCard, UiPageTitle, UiPanels },
  props: {
    title: { type: String, required: true },
    text: { type: String, default: '' },
    /** The one of <ui-page-title>. */
    icon: { type: String, default: 'receipt' },
    dirty: { type: Boolean, default: false },
    /* The ones of <ui-document-card>. */
    label: { type: String, default: '' },
    number: { type: Number, default: null },
    lastNumber: { type: Number, default: 0 },
    previous: { type: Number, default: undefined },
    next: { type: Number, default: undefined },
    status: { type: Object, default: null },
    data: { type: Array, default: () => [] },
    note: { type: String, default: '' },
    noteTone: { type: String, default: 'warning' },
  },
  emits: ['submit', 'go'],
  setup: (_props, { slots }) => ({ slots, dataSlots: Object.keys(slots).filter((name) => name.startsWith('data-')) }),
};
</script>
