/*
 * Calendar days as the `YYYY-MM-DD` the server reads and writes. They are
 * days, not instants: no time zone takes part, so none of them moves to the
 * day before. Same rules as resources/js/shared/dates/calendar.ts in AMS.
 */
const DATE = /^(\d{4})-(\d{2})-(\d{2})$/;

export const daysInMonth = (year, month) => new Date(Date.UTC(year, month, 0)).getUTCDate();

export const toIso = ({ year, month, day }) => `${String(year).padStart(4, '0')}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

/** Null for what is not a day of the calendar, such as February 30. */
export function parseIso(value) {
  const match = DATE.exec(value ?? '');
  if (!match) {
    return null;
  }
  const [year, month, day] = match.slice(1).map(Number);
  return year >= 1000 && month >= 1 && month <= 12 && day >= 1 && day <= daysInMonth(year, month) ? { year, month, day } : null;
}

/** Today in Colombia, whatever the time zone of the computer. */
export const todayIso = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Bogota', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());

export function addDays(iso, days) {
  const { year, month, day } = parseIso(iso);
  return new Date(Date.UTC(year, month - 1, day + days)).toISOString().slice(0, 10);
}

/** The same day of another month, or its last one: January 31 and a month is February 28. */
export function addMonths(iso, months) {
  const { year, month, day } = parseIso(iso);
  const count = year * 12 + month - 1 + months;
  const target = { year: Math.floor(count / 12), month: (count % 12) + 1 };
  return toIso({ ...target, day: Math.min(day, daysInMonth(target.year, target.month)) });
}

/** From 0, Monday. */
export function weekday(iso) {
  const { year, month, day } = parseIso(iso);
  return (new Date(Date.UTC(year, month - 1, day)).getUTCDay() + 6) % 7;
}

/** The weeks of a month, from Monday; null where a week has days of another month. */
export function monthWeeks(year, month) {
  const days = Array(weekday(toIso({ year, month, day: 1 }))).fill(null);
  for (let day = 1; day <= daysInMonth(year, month); day++) {
    days.push(toIso({ year, month, day }));
  }
  while (days.length % 7) {
    days.push(null);
  }
  return Array.from({ length: days.length / 7 }, (_, week) => days.slice(week * 7, week * 7 + 7));
}

export const isWithin = (iso, min, max) => (!min || iso >= min) && (!max || iso <= max);

export function clamp(iso, min, max) {
  if (max && iso > max) {
    return max;
  }
  return min && iso < min ? min : iso;
}

/** "2026-12-13" as "13/12/2026", and nothing for what is not a day. */
export function toDayFirst(iso) {
  const date = parseIso(iso);
  return date ? toIso(date).split('-').reverse().join('/') : '';
}

/** "13/12/2026" as "2026-12-13", and nothing while it is incomplete or is not a day. */
export function fromDayFirst(text) {
  const iso = /^\d{2}\/\d{2}\/\d{4}$/.test(text) ? text.split('/').reverse().join('-') : '';
  return parseIso(iso) ? iso : '';
}

/**
 * What is typed, as dd/mm/aaaa: digits, with the slashes put in. A slash after
 * one digit completes it ("1/" is "01"), and a pasted YYYY-MM-DD is turned around.
 */
export function maskDayFirst(text) {
  if (DATE.test(text.trim())) {
    return toDayFirst(text.trim());
  }
  const parts = text.replace(/[^\d/]/g, '').split('/');
  const digits = parts
    .reduce((all, part, index) => all + (index < parts.length - 1 && index < 2 && all.length === index * 2 && part.length === 1 ? `0${part}` : part), '')
    .slice(0, 8);
  return [digits.slice(0, 2), digits.slice(2, 4), digits.slice(4)].filter(Boolean).join('/');
}

/** Where the caret goes in a masked text to stay after the same digit. */
export function caretAfterDigits(text, count) {
  let seen = 0;
  for (let index = 0; index < text.length && count > 0; index++) {
    if (/\d/.test(text[index]) && ++seen === count) {
      return index + 1;
    }
  }
  return count > 0 ? text.length : 0;
}
