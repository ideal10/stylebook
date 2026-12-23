/*
 * Numbers and dates as Ideal 10 shows and types them. typeMoney() behaves
 * like enMiles() in Financiero (solicitud_cdp_comun.js), without the event.
 */
import { numberLocale } from './locale.js';

/** 1234.5 → "1,234.50". Empty, null and what is not a number give 0. */
export function formatNumber(value, decimals = 2) {
  const number = typeof value === 'string' ? parseNumber(value) : Number(value || 0);
  return (Number.isFinite(number) ? number : 0).toLocaleString(numberLocale(), {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

/** 1234.5 → "$1,234.50"; negatives as "-$1,234.50". */
export function formatMoney(value, decimals = 2) {
  const text = formatNumber(value, decimals);
  return text.startsWith('-') ? `-$${text.slice(1)}` : `$${text}`;
}

/** The number in a text typed with thousands commas; 0 when there is none. */
export function parseNumber(text) {
  const value = Number(String(text ?? '').replace(/,/g, '').trim());
  return Number.isFinite(value) ? value : 0;
}

/**
 * The text of a money field after a keystroke: digits, one decimal point,
 * thousands commas, and the caret after the same digit it was.
 *
 * @returns {{text: string, caret: number}}
 */
export function typeMoney(raw, caret = raw.length, { decimals = 2, negative = false } = {}) {
  const sign = negative && raw.trim().startsWith('-') ? '-' : '';
  const kept = raw.slice(0, caret).replace(/[^\d.]/g, '').length;
  let clean = raw.replace(/[^\d.]/g, '');
  const point = clean.indexOf('.');
  if (point >= 0) {
    clean = decimals > 0 ? clean.slice(0, point + 1) + clean.slice(point + 1).replace(/\./g, '').slice(0, decimals) : clean.slice(0, point);
  }
  const [whole, fraction] = clean.split('.');
  let text = whole.replace(/^0+(?=\d)/, '').replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  if (fraction !== undefined) {
    text += '.' + fraction;
  }
  let position = 0;
  for (let counted = 0; position < text.length && counted < kept; position++) {
    if (text[position] !== ',') {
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
