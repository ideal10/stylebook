<template>
  <ui-field v-bind="{ ...fieldBind, error: message }" :class="$attrs.class" :style="$attrs.style">
    <div ref="anchor" class="ui-input-group">
      <input ref="input" v-bind="{ ...controlAttrs(), ...aria }" :id="inputId" type="text" inputmode="numeric" autocomplete="off" maxlength="10" :placeholder="t('dateFormat')" :class="[controlClass, message ? 'ui-control--invalid' : '']" :value="text" :disabled="disabled" :readonly="readonly" @input="onInput" @blur="wasLeft = true" @keydown.alt.down.prevent="openCalendar">
      <ui-button icon="calendar" icon-only :label="t('openCalendar')" :disabled="disabled || readonly" aria-haspopup="dialog" :aria-expanded="isOpen ? 'true' : 'false'" @click="isOpen ? close() : openCalendar()" />
      <ui-button v-for="day in quick ? quickDays : []" :key="day.name" :label="t(day.name)" :disabled="disabled || readonly || !isAllowed(isoOf(day))" :aria-pressed="modelValue === isoOf(day) ? 'true' : 'false'" :variant="modelValue === isoOf(day) ? 'primary' : 'outline'" @click="chooseDay(day)" />
    </div>
    <ui-portal>
      <transition name="ui-fade">
        <div v-if="isOpen" ref="panel" class="ui-popover" role="dialog" :aria-label="t('calendar')" @keydown.esc.stop.prevent="closeAndReturn">
          <ui-calendar ref="calendar" :value="modelValue || ''" :min="min" :max="max" closable @choose="choose" @close="closeAndReturn" />
        </div>
      </transition>
    </ui-portal>
  </ui-field>
</template>

<script>
import { computed, nextTick, ref, watch } from 'vue';
import { caretAfterDigits, fromDayFirst, isWithin, maskDayFirst, toDayFirst } from '../lib/calendar.js';
import { toDateInput } from '../lib/format.js';
import { errorList, fieldProps, useField } from '../lib/field.js';
import { t } from '../lib/locale.js';
import { usePopover } from '../lib/usePopover.js';
import UiButton from './UiButton.vue';
import UiCalendar from './UiCalendar.vue';
import UiField from './UiField.vue';
import UiPortal from './UiPortal.vue';

const QUICK_DAYS = [{ name: 'yesterday', ago: 1 }, { name: 'today', ago: 0 }];

/**
 * A date written as dd/mm/aaaa in any browser, or chosen in the calendar its
 * icon (or Alt and the down arrow) opens. v-model is `YYYY-MM-DD`, or '' while
 * there is no whole date. What is left half written is said, not lost.
 * `quick` adds the buttons Ayer and Hoy.
 */
export default {
  name: 'UiDateInput',
  components: { UiButton, UiCalendar, UiField, UiPortal },
  inheritAttrs: false,
  props: {
    ...fieldProps,
    modelValue: { type: String, default: '' },
    min: { type: String, default: '' },
    max: { type: String, default: '' },
    readonly: { type: Boolean, default: false },
    quick: { type: Boolean, default: false },
  },
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    const input = ref(null);
    const calendar = ref(null);
    const text = ref(toDayFirst(props.modelValue));
    const wasLeft = ref(false);
    const popover = usePopover();

    const problem = computed(() => {
      const iso = fromDayFirst(text.value);
      if (!wasLeft.value || !text.value || (iso && isWithin(iso, props.min, props.max))) {
        return '';
      }
      if (!iso) {
        return t(text.value.length < 10 ? 'dateIncomplete' : 'dateUnknown');
      }
      return props.max && iso > props.max ? t('dateMax', toDayFirst(props.max)) : t('dateMin', toDayFirst(props.min));
    });

    // The page changed the date; what is being typed already stands for the model.
    watch(() => props.modelValue, (iso) => {
      if ((iso ?? '') !== fromDayFirst(text.value)) {
        text.value = toDayFirst(iso);
      }
    });

    function set(iso) {
      if (iso !== (props.modelValue ?? '')) {
        emit('update:modelValue', iso);
      }
    }
    function setDay(iso) {
      text.value = toDayFirst(iso);
      set(iso);
    }
    const isAllowed = (iso) => isWithin(iso, props.min, props.max);
    /** Worked out each time: a page left open overnight has another today. */
    function isoOf({ ago }) {
      const date = new Date();
      date.setDate(date.getDate() - ago);
      return toDateInput(date);
    }
    function chooseDay(day) {
      const iso = isoOf(day);
      if (isAllowed(iso)) {
        setDay(iso);
      }
    }
    function closeAndReturn() {
      popover.close();
      input.value.focus();
    }

    return {
      ...useField(props),
      ...popover,
      t, input, calendar, text, wasLeft, quickDays: QUICK_DAYS, isAllowed, isoOf, chooseDay, closeAndReturn,
      message: computed(() => (errorList(props.error).length > 0 ? props.error : problem.value)),
      onInput(event) {
        const element = event.target;
        const caret = element.selectionStart ?? element.value.length;
        const digits = element.value.slice(0, caret).replace(/\D/g, '').length;
        const isAtEnd = caret >= element.value.length;
        text.value = maskDayFirst(element.value);
        if (element.value !== text.value) {
          element.value = text.value;
          const position = isAtEnd ? text.value.length : caretAfterDigits(text.value, digits);
          element.setSelectionRange(position, position);
        }
        wasLeft.value = false;
        set(fromDayFirst(text.value));
      },
      openCalendar() {
        popover.open();
        nextTick(() => {
          popover.place();
          calendar.value.focusCursor();
        });
      },
      choose(iso) {
        setDay(iso);
        closeAndReturn();
      },
    };
  },
};
</script>
