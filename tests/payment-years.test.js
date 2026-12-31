import { afterEach, describe, expect, it } from 'vitest';
import { mount, nextTick, unmountAll } from './helpers.js';

afterEach(() => {
  unmountAll();
  document.body.innerHTML = '';
});

const columns = [{ key: 'base', label: 'Avalúo', sum: false }, { key: 'interest', label: 'Intereses' }];
/* The server of AMS sends the amounts as text. */
const items = [
  { year: 2026, base: 100, interest: '0.10', total: '1000.10', lines: [{ label: 'Predial', interest: null, total: '1000.10' }] },
  { year: 2025, base: 100, interest: '0.20', total: '500.20', lines: [{ label: 'Predial', interest: '0.20', total: '500.20' }] },
  { year: 2024, base: 100, interest: 5, total: 50, disabled: true },
];
function start(selected = [], more = '') {
  const { root, vm } = mount(`<ui-payment-years v-model="selected" :items="items" :columns="columns" ${more}><template #actions="{ total }"><button id="pay">{{ total }}</button></template></ui-payment-years>`, { data: { selected, items, columns } });
  const boxes = [...root.querySelectorAll('input[type="checkbox"]')];
  const press = async (index) => { boxes[index].click(); await nextTick(); };
  const foot = () => root.querySelector('.ui-years__row--foot').textContent.replace(/\u00a0/g, ' ');
  return { root, vm, boxes, press, foot };
}

describe('UiPaymentYears', () => {
  it('adds up the years chosen, but not what is not added up', async () => {
    const { vm, press, foot, root } = start();
    expect(foot()).toContain('0 de 3 vigencias');
    await press(2);
    await press(1);
    expect(vm.selected).toEqual([2026, 2025]);
    expect(foot()).toContain('2 de 3 vigencias');
    expect(foot()).toContain('Intereses$ 0.30');
    expect(foot()).toContain('Total a pagar$ 1,500.30');
    expect(foot()).not.toContain('100.00');
    expect(root.querySelector('#pay').textContent).toBe('1500.3');
  });

  it('chooses all the ones that can be chosen, and takes them away', async () => {
    const { vm, press, boxes } = start([2025]);
    expect(boxes[0].indeterminate).toBe(true);
    await press(0);
    expect(vm.selected).toEqual([2026, 2025]);
    expect(boxes[0].checked).toBe(true);
    await press(0);
    expect(vm.selected).toEqual([]);
  });

  it('keeps and counts one that the page chose and cannot change', async () => {
    const { vm, press, foot } = start([2024]);
    expect(foot()).toContain('1 de 3 vigencias');
    await press(0);
    await press(0);
    expect(vm.selected).toEqual([2024]);
  });

  it('opens each year by itself, and says so', async () => {
    const { root } = start();
    const [first, second] = root.querySelectorAll('.ui-years__toggle');
    const lines = root.querySelector(`[id="${first.getAttribute('aria-controls')}"]`);
    expect(first.getAttribute('aria-label')).toBe('Detalle de 2026');
    expect([first.getAttribute('aria-expanded'), lines.style.display]).toEqual(['false', 'none']);
    first.click();
    await nextTick();
    expect([first.getAttribute('aria-expanded'), lines.style.display]).toEqual(['true', '']);
    expect(second.getAttribute('aria-expanded')).toBe('false');
    expect(lines.textContent).toContain('—');
  });

  it('cannot be changed while disabled', () => {
    const { boxes } = start([2026], 'disabled');
    expect(boxes.every((box) => box.disabled)).toBe(true);
  });
});
