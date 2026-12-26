import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { configure, formatMoney, formatNumber, parseNumber, parseTyped, readPasted, typeMoney } from '@ideal10/stylebook';
import { mount, nextTick, type, unmountAll } from './helpers.js';

const $ = (selector) => document.querySelector(selector);
/* What separates the symbol does not break the line: U+00A0. */
const plain = (text) => text.replace(/\u00a0/g, ' ');

beforeEach(() => configure({ thousands: ',' }));
afterEach(() => { unmountAll(); configure({ thousands: ',' }); });

describe('amounts on screen', () => {
  it('keeps the symbol apart, with a space that does not break', () => {
    expect(formatMoney(1234.5)).toBe('$\u00a01,234.50');
    expect(formatMoney(-3)).toBe('-$\u00a03.00');
    expect(formatMoney(null)).toBe('$\u00a00.00');
  });

  it('follows the separator of the user', () => {
    configure({ thousands: '.' });
    expect([formatMoney(1234567.5), formatMoney(-3), formatNumber(1234, 0)].map(plain)).toEqual(['$ 1.234.567,50', '-$ 3,00', '1.234']);
  });

  it('takes the decimals of the context', () => {
    expect(plain(formatMoney(200000000, 0))).toBe('$ 200,000,000');
  });

  it('reads what the server sends the same with any setting', () => {
    for (const thousands of [',', '.']) {
      configure({ thousands });
      expect([parseNumber('1200.50'), parseNumber('1,200.50'), parseNumber('x')]).toEqual([1200.5, 1200.5, 0]);
    }
    expect(plain(formatMoney('1200.50'))).toBe('$ 1.200,50');
  });

  it('still takes numberLocale', () => {
    configure({ numberLocale: 'es-CO' });
    expect(plain(formatMoney(1234.5))).toBe('$ 1.234,50');
    configure({ numberLocale: 'en-US' });
    expect(plain(formatMoney(1234.5))).toBe('$ 1,234.50');
  });

  it('refuses another separator', () => {
    configure({ thousands: ' ' });
    expect(plain(formatMoney(1234.5))).toBe('$ 1,234.50');
  });

  it('shows a column with its own decimals, and changes with the setting', async () => {
    mount('<ui-table :columns="columns" :rows="[{ id: 1, tax: 1500, total: 1500 }]"></ui-table>', { data: { columns: [{ key: 'tax', format: 'money', decimals: 0 }, { key: 'total', format: 'money' }] } });
    const cells = () => [...document.querySelectorAll('tbody td')].map((cell) => plain(cell.textContent));
    expect(cells()).toEqual(['$ 1,500', '$ 1,500.00']);
    configure({ thousands: '.' });
    await nextTick();
    expect(cells()).toEqual(['$ 1.500', '$ 1.500,00']);
  });
});

describe('amounts typed', () => {
  it('reads and writes with the separator of the user', () => {
    configure({ thousands: '.' });
    expect(typeMoney('1500000,5')).toEqual({ text: '1.500.000,5', caret: 11 });
    expect(typeMoney('1.2345', 6)).toEqual({ text: '12.345', caret: 6 });
    expect([parseTyped('1.234,50'), parseTyped('-1.234,50'), parseTyped('')]).toEqual([1234.5, -1234.5, 0]);
  });

  it('keeps the number when the setting changes on a field with a value', async () => {
    const { vm } = mount('<ui-money-input v-model="value"></ui-money-input>', { data: { value: '1200.50' } });
    expect($('input').value).toBe('1,200.50');
    configure({ thousands: '.' });
    await nextTick();
    expect($('input').value).toBe('1.200,50');
    expect($('input').placeholder).toBe('0,00');
    await type($('input'), '1.200,75');
    expect(vm.value).toBe(1200.75);
  });

  it('writes the decimal separator with the key of the number pad', async () => {
    configure({ thousands: '.' });
    const { vm } = mount('<ui-money-input v-model="value"></ui-money-input>', { data: { value: null } });
    await type($('input'), '15');
    const event = new KeyboardEvent('keydown', { key: '.', code: 'NumpadDecimal', bubbles: true, cancelable: true });
    $('input').dispatchEvent(event);
    await nextTick();
    expect(event.defaultPrevented).toBe(true);
    expect($('input').value).toBe('15,');
    await type($('input'), '15,5');
    expect(vm.value).toBe(15.5);
  });
});

describe('amounts pasted', () => {
  it('reads them whichever way they are written', () => {
    for (const thousands of [',', '.']) {
      configure({ thousands });
      expect(['$ 1.234,50', '$ 1,234.50', '1234.5', '1234,5', '1.234.567', '1,234,567', '-$ 1.234,50', 'abc'].map(readPasted)).toEqual([1234.5, 1234.5, 1234.5, 1234.5, 1234567, 1234567, -1234.5, null]);
    }
  });

  it('asks the setting when it could be both', () => {
    expect(readPasted('1.234')).toBe(1.234);
    expect(readPasted('1,234')).toBe(1234);
    configure({ thousands: '.' });
    expect(readPasted('1.234')).toBe(1234);
    expect(readPasted('1,234')).toBe(1.234);
  });

  it('replaces the whole field', async () => {
    configure({ thousands: '.' });
    const { vm } = mount('<ui-money-input v-model="value"></ui-money-input>', { data: { value: null } });
    const event = new Event('paste', { bubbles: true, cancelable: true });
    event.clipboardData = { getData: () => '$ 1,234.50' };
    $('input').dispatchEvent(event);
    await nextTick();
    expect(vm.value).toBe(1234.5);
    expect($('input').value).toBe('1.234,50');
  });
});
