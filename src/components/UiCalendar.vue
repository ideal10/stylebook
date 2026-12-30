<template>
  <div ref="root" class="ui-calendar" role="group" :aria-label="t('calendar')" @keydown="onKeydown">
    <div class="ui-calendar__top">
      <span class="ui-calendar__title"><ui-icon name="calendar" />{{ t('calendar') }}</span>
      <svg class="ui-calendar__logo" xmlns="http://www.w3.org/2000/svg" viewBox="0 950 1267 220" role="img" aria-label="IDEAL 10">
        <path class="ui-calendar__logo-name" fill-rule="evenodd" :d="wordmark.name" />
        <path class="ui-calendar__logo-ten" fill-rule="evenodd" :d="wordmark.ten" />
      </svg>
      <button v-if="closable" type="button" class="ui-calendar__close" :aria-label="t('close')" :title="t('close')" @click="$emit('close')">×</button>
    </div>
    <div class="ui-calendar__nav">
      <button v-if="view === 'years'" type="button" class="ui-calendar__move ui-calendar__move--wide" :aria-label="t('previousYears')" :title="t('previousYears')" :disabled="!canMove(-144)" @click="move(-144)">‹</button>
      <template v-else>
        <button type="button" class="ui-calendar__move" :aria-label="t('previousYear')" :title="t('previousYear')" :disabled="!canMove(-12)" @click="move(-12)">«</button>
        <button type="button" class="ui-calendar__move" :aria-label="t('previousMonth')" :title="t('previousMonth')" :disabled="!canMove(-1)" @click="move(-1)">‹</button>
      </template>
      <button type="button" class="ui-calendar__open" :aria-label="t('pickMonth')" :aria-expanded="view === 'months' ? 'true' : 'false'" @click="toggle('months')">{{ t('months')[shown.month - 1] }}</button>
      <button type="button" class="ui-calendar__open" :aria-label="t('pickYear')" :aria-expanded="view === 'years' ? 'true' : 'false'" @click="toggle('years')">{{ shown.year }}</button>
      <button v-if="view === 'years'" type="button" class="ui-calendar__move ui-calendar__move--wide" :aria-label="t('nextYears')" :title="t('nextYears')" :disabled="!canMove(144)" @click="move(144)">›</button>
      <template v-else>
        <button type="button" class="ui-calendar__move" :aria-label="t('nextMonth')" :title="t('nextMonth')" :disabled="!canMove(1)" @click="move(1)">›</button>
        <button type="button" class="ui-calendar__move" :aria-label="t('nextYear')" :title="t('nextYear')" :disabled="!canMove(12)" @click="move(12)">»</button>
      </template>
    </div>
    <table v-if="view === 'days'" class="ui-calendar__days">
      <thead class="ui-calendar__head">
        <tr><th v-for="name in t('weekdays')" :key="name" scope="col" class="ui-calendar__weekday">{{ name }}</th></tr>
      </thead>
      <tbody>
        <tr v-for="(week, index) in weeks" :key="index">
          <td v-for="(iso, position) in week" :key="position" class="ui-calendar__cell">
            <button v-if="iso" type="button" class="ui-calendar__day" :class="dayClass(iso)" :disabled="!isWithin(iso, min, max)" :tabindex="iso === cursor ? 0 : -1" :data-cursor="iso === cursor ? 'true' : null" :aria-label="toDayFirst(iso)" :aria-pressed="iso === value ? 'true' : 'false'" :aria-current="iso === today ? 'date' : null" @click="$emit('choose', iso)">{{ Number(iso.slice(8)) }}</button>
          </td>
        </tr>
      </tbody>
    </table>
    <div v-else class="ui-calendar__choices">
      <button v-for="choice in choices" :key="choice.value" type="button" class="ui-calendar__choice" :class="choice.isShown ? 'ui-calendar__day--selected' : null" :disabled="!choice.isEnabled" @click="pick(choice.value)">{{ choice.label }}</button>
    </div>
    <div v-if="quick" class="ui-calendar__quick">
      <button v-for="day in quickDays" :key="day.name" type="button" class="ui-calendar__quick-day" :disabled="!isWithin(isoOf(day), min, max)" :aria-pressed="value === isoOf(day) ? 'true' : 'false'" @click="chooseDay(day)">{{ t(day.name) }}</button>
    </div>
  </div>
</template>

<script>
import { computed, nextTick, ref } from 'vue';
import { addDays, addMonths, clamp, daysInMonth, isWithin, monthWeeks, parseIso, toDayFirst, todayIso, toIso, weekday } from '../lib/calendar.js';
import { t } from '../lib/locale.js';
import { WORDMARK } from '../lib/wordmark.js';
import UiIcon from './UiIcon.vue';

const QUICK_DAYS = [{ name: 'yesterday', ago: 1 }, { name: 'today', ago: 0 }];
/** Worked out each time: a page left open overnight has another today. */
const isoOf = ({ ago }) => addDays(todayIso(), -ago);

/**
 * A month to choose a day from, with the look of the calendar of Financiero
 * (css/calendario.css there) and of AMS. The arrows move by day and week, Page Up and
 * Page Down by month (with Shift, by year), Home and End to the ends of the
 * week. The month and the year open a grid in place of the days.
 * `quick` adds the buttons Ayer and Hoy at its foot.
 */
export default {
  name: 'UiCalendar',
  components: { UiIcon },
  props: {
    value: { type: String, default: '' },
    min: { type: String, default: '' },
    max: { type: String, default: '' },
    quick: { type: Boolean, default: false },
    closable: { type: Boolean, default: false },
  },
  emits: ['choose', 'close'],
  setup(props, { emit }) {
    const root = ref(null);
    const today = todayIso();
    const cursor = ref(clamp(parseIso(props.value) ? props.value : today, props.min, props.max));
    const view = ref('days');
    const shown = computed(() => parseIso(cursor.value));

    const hasDays = (year, month) => (!props.max || toIso({ year, month, day: 1 }) <= props.max) && (!props.min || toIso({ year, month, day: daysInMonth(year, month) }) >= props.min);
    const hasYear = (year) => hasDays(year, props.min && year === Number(props.min.slice(0, 4)) ? 12 : 1);
    const canMove = (months) => {
      const target = parseIso(addMonths(cursor.value, months));
      return target !== null && (Math.abs(months) >= 12 ? hasYear(target.year) : hasDays(target.year, target.month));
    };
    const focusCursor = () => nextTick(() => {
      const day = root.value && root.value.querySelector('[data-cursor]');
      if (day) {
        day.focus();
      }
    });
    const go = (iso) => { cursor.value = clamp(iso, props.min, props.max); };

    return {
      wordmark: WORDMARK,
      t, root, today, cursor, view, shown, isWithin, toDayFirst, canMove, focusCursor, isoOf, quickDays: QUICK_DAYS,
      weeks: computed(() => monthWeeks(shown.value.year, shown.value.month)),
      choices: computed(() => {
        if (view.value === 'months') {
          return t('months').map((label, index) => ({ value: index + 1, label, isShown: index + 1 === shown.value.month, isEnabled: hasDays(shown.value.year, index + 1) }));
        }
        return Array.from({ length: 12 }, (_, index) => shown.value.year - 7 + index).map((year) => ({ value: year, label: String(year), isShown: year === shown.value.year, isEnabled: hasYear(year) }));
      }),
      dayClass: (iso) => ({ 'ui-calendar__day--selected': iso === props.value, 'ui-calendar__day--today': iso === today }),
      chooseDay(day) {
        const iso = isoOf(day);
        if (isWithin(iso, props.min, props.max)) {
          emit('choose', iso);
        }
      },
      move: (months) => go(addMonths(cursor.value, months)),
      toggle: (grid) => { view.value = view.value === grid ? 'days' : grid; },
      pick(value) {
        const { year, month, day } = shown.value;
        const target = view.value === 'months' ? { year, month: value } : { year: value, month };
        go(toIso({ ...target, day: Math.min(day, daysInMonth(target.year, target.month)) }));
        view.value = 'days';
        focusCursor();
      },
      onKeydown(event) {
        if (view.value !== 'days' || !event.target.hasAttribute('data-cursor')) {
          return;
        }
        const steps = {
          ArrowLeft: () => addDays(cursor.value, -1),
          ArrowRight: () => addDays(cursor.value, 1),
          ArrowUp: () => addDays(cursor.value, -7),
          ArrowDown: () => addDays(cursor.value, 7),
          Home: () => addDays(cursor.value, -weekday(cursor.value)),
          End: () => addDays(cursor.value, 6 - weekday(cursor.value)),
          PageUp: () => addMonths(cursor.value, event.shiftKey ? -12 : -1),
          PageDown: () => addMonths(cursor.value, event.shiftKey ? 12 : 1),
        };
        if (steps[event.key]) {
          event.preventDefault();
          go(steps[event.key]());
          focusCursor();
        }
      },
    };
  },
};
</script>
