/*
 * Numbers and dates as Ideal 10 shows and types them. The user chooses what
 * separates thousands (configure({ thousands })). What comes from the server
 * is read apart from what a person types: "1200.50" from the server is always
 * 1200.5, also for who writes 1.200,50.
 */
import { separators } from './locale.js';

const group = (digits, thousands) => digits.replace(/\B(?=(\d{3})+(?!\d))/g, thousands);

/** 1234.5 → "1,234.50" or "1.234,50". Empty, null and what is not a number give 0. */
export function formatNumber(value, decimals = 2) {
  const { thousands, decimal } = separators();
  const number = typeof value === 'string' ? parseNumber(value) : Number(value || 0);
  const [whole, fraction] = (Number.isFinite(number) ? number : 0).toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
    useGrouping: false,
  }).split('.');
  return group(whole, thousands) + (fraction ? decimal + fraction : '');
}

/** 1234.5 → "$ 1,234.50"; negatives as "-$ 1,234.50". The space does not break the line. */
export function formatMoney(value, decimals = 2) {
  const text = formatNumber(value, decimals);
  return text.startsWith('-') ? `-$\u00a0${text.slice(1)}` : `$\u00a0${text}`;
}

/** The value of an item that says how to write it: {value, format: 'money' | 'number' | 'date', decimals}. */
export function writeValue({ value, format, decimals }) {
  if (value === null || value === undefined || value === '') {
    return '';
  }
  if (format === 'money') {
    return formatMoney(value, decimals);
  }
  if (format === 'number') {
    return formatNumber(value, decimals ?? 0);
  }
  return format === 'date' ? formatDate(value) : value;
}

/** The number in a value of the server: a decimal point, with or without thousands commas. 0 when there is none. */
export function parseNumber(value) {
  const number = Number(String(value ?? '').replace(/,/g, '').trim());
  return Number.isFinite(number) ? number : 0;
}

/** The number in a text typed with the separators of the user; 0 when there is none. */
export function parseTyped(text) {
  const { thousands, decimal } = separators();
  return parseNumber(String(text ?? '').split(thousands).join('').replace(decimal, '.'));
}

/**
 * The number in a pasted text, which may come from the other app: with both
 * separators the last one is the decimal; one that repeats separates
 * thousands; one before three digits means what the user chose. null when
 * there is no number.
 */
export function readPasted(text) {
  const clean = String(text ?? '').replace(/[^\d.,-]/g, '');
  if (!/\d/.test(clean)) {
    return null;
  }
  const marks = clean.match(/[.,]/g) || [];
  const last = marks[marks.length - 1];
  const isMixed = marks.some((mark) => mark !== last);
  const after = last ? clean.length - clean.lastIndexOf(last) - 1 : 0;
  const isDecimal = isMixed || (marks.length === 1 && (after !== 3 || last === separators().decimal));
  const digits = isDecimal
    ? `${clean.slice(0, clean.lastIndexOf(last)).replace(/\D/g, '')}.${clean.slice(clean.lastIndexOf(last) + 1).replace(/\D/g, '')}`
    : clean.replace(/\D/g, '');
  return Number(digits) * (clean.startsWith('-') ? -1 : 1);
}

/**
 * The text of a money field after a keystroke: digits, one decimal separator,
 * the thousands ones, and the caret after the same digit it was.
 *
 * @returns {{text: string, caret: number}}
 */
export function typeMoney(raw, caret = raw.length, { decimals = 2, negative = false } = {}) {
  const { thousands, decimal } = separators();
  const only = (text) => [...text].filter((letter) => /\d/.test(letter) || letter === decimal).join('');
  const sign = negative && raw.trim().startsWith('-') ? '-' : '';
  const kept = only(raw.slice(0, caret)).length;
  const [first, ...rest] = only(raw).split(decimal);
  let text = group(first.replace(/^0+(?=\d)/, ''), thousands);
  if (rest.length > 0 && decimals > 0) {
    text += decimal + rest.join('').slice(0, decimals);
  }
  let position = 0;
  for (let counted = 0; position < text.length && counted < kept; position++) {
    if (text[position] !== thousands) {
      counted++;
    }
  }
  return { text: sign + text, caret: position + sign.length };
}

/** 2026-12-23 (with or without a time) → 23/12/2026. Anything else stays as it is. */
export function formatDate(value) {
  return String(value ?? '').replace(/^(\d{4})-(\d{2})-(\d{2})(?:[T ].*)?$/, '$3/$2/$1');
}

/** A Date → "2026-12-23" in local time (toISOString() would move it to UTC). */
export function toDateInput(date) {
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');
}

export function formatBytes(bytes) {
  const units = ['B', 'KB', 'MB', 'GB'];
  let value = bytes;
  let unit = 0;
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024;
    unit++;
  }
  return `${unit === 0 ? value : value.toFixed(1)} ${units[unit]}`;
}

/** Lower case and without accents, to compare what people type. */
export function normalize(text) {
  return String(text ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

/** Whether every word is in the text, in any order. */
export function matchesWords(text, words) {
  const haystack = normalize(text);
  return normalize(words).split(/\s+/).every((word) => haystack.includes(word));
}
