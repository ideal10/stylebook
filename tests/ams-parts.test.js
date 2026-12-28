import { afterEach, describe, expect, it, vi } from 'vitest';
import { configure } from '@ideal10/stylebook';
import { mount, press, settle, unmountAll } from './helpers.js';

afterEach(() => {
  unmountAll();
  configure({ thousands: ',' });
  document.body.innerHTML = '';
});

const items = ['Inicio', 'Predios', 'Documentos', 'Procesos'].map((label) => ({ label, href: `#${label}` }));
/** jsdom draws nothing: every entry is 98 + 2 wide in a bar of `room`. */
function withRoom(room) {
  vi.spyOn(HTMLElement.prototype, 'offsetWidth', 'get').mockReturnValue(98);
  vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(room);
}
const inBar = (root) => [...root.querySelectorAll('ul .ui-module-nav__link:not(.ui-module-nav__link--more)')].map((link) => link.textContent.trim());

describe('UiModuleNav', () => {
  it('shows every entry when they fit', async () => {
    withRoom(400);
    const { root } = mount('<ui-module-nav :items="items" />', { data: { items } });
    await settle();
    expect(inBar(root)).toEqual(['Inicio', 'Predios', 'Documentos', 'Procesos']);
    expect(root.querySelector('.ui-module-nav__link--more')).toBeNull();
  });

  it.each([[399, 2], [250, 1], [90, 0]])('in %i px puts what does not fit under "Más" and loses none', async (room, fits) => {
    withRoom(room);
    const { root } = mount('<ui-module-nav :items="items" />', { data: { items } });
    await settle();
    const shown = inBar(root);
    expect(shown).toHaveLength(fits);
    root.querySelector('.ui-module-nav__link--more').click();
    await settle();
    const rest = [...document.querySelectorAll('.ui-menu__item')].map((item) => item.textContent.trim());
    expect([...shown, ...rest]).toEqual(items.map((item) => item.label));
  });

  it('asks for the search with Ctrl+K, only when it has one', async () => {
    const search = vi.fn();
    const { unmount } = mount('<ui-module-nav :items="[]" searchable @search="search" />', { methods: { search } });
    press(document, 'k', { ctrlKey: true });
    expect(search).toHaveBeenCalledTimes(1);
    unmount();
    press(document, 'k', { ctrlKey: true });
    expect(search).toHaveBeenCalledTimes(1);
  });

  it('compact leaves out brand, modules and user', () => {
    const { root } = mount('<ui-module-nav compact product="AMS" :modules="[{ key: \'a\', label: \'Tesorería\', icon: \'building\', href: \'#\' }]" module="a" :items="items" :user="{ name: \'Ana\' }" />', { data: { items } });
    expect(root.textContent).not.toMatch(/AMS|Tesorería|Ana|Cerrar sesión/);
    expect(root.textContent).toContain('Predios');
  });
});

describe('UiTable with details', () => {
  it('stripes a record with its lines, every other record', () => {
    const { root } = mount('<ui-table :columns="columns" :rows="rows" :details="(row) => row.lines" />', { data: { columns: [{ key: 'a', label: 'A' }], rows: [{ id: 1, a: 1, lines: [{ a: 2 }] }, { id: 2, a: 3, lines: [{ a: 4 }] }] } });
    expect([...root.querySelectorAll('.ui-table__body tr')].map((row) => row.classList.contains('ui-table__row--stripe'))).toEqual([true, true, false, false]);
  });

  const data = { columns: [{ key: 'year', label: 'Vigencia' }, { key: 'total', label: 'Total', format: 'money', decimals: 0 }], rows: [{ id: 1, year: 2026, total: 300, lines: [{ year: 'Predial', total: 200 }, { total: null }] }] };

  it('draws the lines under their row, and only the row can be selected', () => {
    const { root } = mount('<ui-table selectable :columns="columns" :rows="rows" :details="(row) => row.lines" />', { data });
    const lines = [...root.querySelectorAll('.ui-table__row--detail')];
    expect(lines).toHaveLength(2);
    expect(lines[0].textContent).toContain('$\u00a0200');
    expect(lines[1].textContent).toContain('—');
    expect(lines.flatMap((line) => [...line.querySelectorAll('input')])).toEqual([]);
    expect(root.querySelectorAll('tbody input')).toHaveLength(1);
  });
});

describe('the other parts', () => {
  it('a group in the sidebar is a text, not a link', () => {
    const { root } = mount('<ui-sidebar :items="[{ group: true, label: \'Contenido\' }, { label: \'Clientes\', href: \'#c\' }]" />');
    expect(root.querySelector('.ui-sidebar__group').textContent).toBe('Contenido');
    expect(root.querySelectorAll('a, button')).toHaveLength(1);
  });

  it('a total follows the separator while the page is open', async () => {
    const { root } = mount('<ui-summary :items="[{ label: \'Total\', value: 860548, format: \'money\', decimals: 0 }]" />');
    expect(root.querySelector('dd').textContent).toBe('$\u00a0860,548');
    configure({ thousands: '.' });
    await settle();
    expect(root.querySelector('dd').textContent).toBe('$\u00a0860.548');
  });
});
