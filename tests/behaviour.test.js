import { afterEach, describe, expect, it, vi } from 'vitest';
import { alert, configure, confirm, formatDate, formatMoney, matchesWords, t, toast } from '@ideal10/stylebook';
import { mount, nextTick, press, settle, type, unmountAll } from './helpers.js';

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const byText = (selector, text) => $$(selector).find((element) => element.textContent.trim() === text);

afterEach(unmountAll);

describe('money', () => {
  it('writes amounts as Financiero does', () => {
    configure({ numberLocale: 'en-US' });
    expect([formatMoney(1234.5), formatMoney(-3), formatMoney('1,200'), formatMoney(null)]).toEqual(['$\u00a01,234.50', '-$\u00a03.00', '$\u00a01,200.00', '$\u00a00.00']);
  });

  it('puts the commas in while typing and gives the page a number', async () => {
    const { vm } = mount('<ui-money-input v-model="value" label="Valor"></ui-money-input>', { data: { value: null } });
    await type($('input'), '1500000.5');
    expect($('input').value).toBe('1,500,000.5');
    expect(vm.value).toBe(1500000.5);
    $('input').dispatchEvent(new Event('blur'));
    await nextTick();
    expect($('input').value).toBe('1,500,000.50');
    await type($('input'), '');
    expect(vm.value).toBe(null);
  });

  it('shows what the page changes', async () => {
    const { vm } = mount('<ui-money-input v-model="value"></ui-money-input>', { data: { value: 10 } });
    vm.value = 2500;
    await nextTick();
    expect($('input').value).toBe('2,500.00');
  });
});

describe('dates', () => {
  it('reads a date typed as dd/mm/aaaa and gives YYYY-MM-DD', async () => {
    const { vm } = mount('<ui-date-input v-model="date" label="Fecha"></ui-date-input>', { data: { date: '' } });
    await type($('input'), '23122026');
    expect($('input').value).toBe('23/12/2026');
    expect(vm.date).toBe('2026-12-23');
    expect(formatDate('2026-12-23 10:00:00')).toBe('23/12/2026');
  });

  it('says what is wrong with a date that does not exist or is out of range', async () => {
    const { vm } = mount('<ui-date-input v-model="date" max="2026-12-31"></ui-date-input>', { data: { date: '' } });
    await type($('input'), '31022026');
    $('input').dispatchEvent(new Event('blur'));
    await nextTick();
    expect($('.ui-field__error').textContent).toContain('Esa fecha no existe.');
    expect(vm.date).toBe('');
    await type($('input'), '01012027');
    $('input').dispatchEvent(new Event('blur'));
    await nextTick();
    expect($('.ui-field__error').textContent).toContain('31/12/2026');
  });

  it('opens the calendar, picks a day and gives the focus back', async () => {
    const { vm } = mount('<ui-date-input v-model="date"></ui-date-input>', { data: { date: '2026-12-23' } });
    $('.ui-btn').click();
    await settle();
    expect($('[role=dialog]')).not.toBe(null);
    $$('[role=dialog] button').find((button) => button.textContent.trim() === '15').click();
    await settle();
    expect(vm.date).toBe('2026-12-15');
    expect(document.activeElement).toBe($('input'));
  });

  it('closes the calendar with its button, without a change, and gives the focus back', async () => {
    const { vm } = mount('<ui-date-input v-model="date"></ui-date-input>', { data: { date: '2026-12-23' } });
    $('.ui-btn').click();
    await settle();
    expect($('.ui-calendar__logo').getAttribute('aria-label')).toBe('IDEAL 10');
    $('.ui-calendar__close').click();
    await settle();
    expect([$('.ui-btn').getAttribute('aria-expanded'), vm.date, document.activeElement]).toEqual(['false', '2026-12-23', $('input')]);
  });

  it('goes twelve years at a time in the grid of years, and has no close button on its own', async () => {
    mount('<ui-calendar value="2026-12-23"></ui-calendar>');
    expect($('.ui-calendar__close')).toBe(null);
    $$('.ui-calendar__open')[1].click();
    await nextTick();
    const years = () => $$('.ui-calendar__choice').map((choice) => choice.textContent);
    expect([years()[0], years()[11], $$('.ui-calendar__move').length]).toEqual(['2019', '2030', 2]);
    $$('.ui-calendar__move')[0].click();
    await nextTick();
    expect([years()[0], years()[11]]).toEqual(['2007', '2018']);
  });

  it('limits each date of a range with the other', () => {
    mount('<ui-date-range v-model="range" label="Fechas"></ui-date-range>', { data: { range: { from: '2026-12-10', to: '2026-12-20' } } });
    expect($$('input').map((input) => input.value)).toEqual(['10/12/2026', '20/12/2026']);
  });
});

describe('fields', () => {
  it('ties the label, the error and the control together', () => {
    mount('<ui-input label="Celular" error="Escriba los 10 dígitos." required name="phone" class="own"></ui-input>');
    const input = $('input');
    expect($('label').getAttribute('for')).toBe(input.id);
    expect(document.getElementById(input.getAttribute('aria-describedby')).textContent).toContain('Escriba los 10 dígitos.');
    expect(input.getAttribute('aria-invalid')).toBe('true');
    expect(input.name).toBe('phone');
    expect($('.own').contains(input)).toBe(true);
    expect(input.classList.contains('own')).toBe(false);
  });

  it('keeps numbers as numbers in a select', async () => {
    const { vm } = mount('<ui-select v-model="year" :options="[2025, 2026]"></ui-select>', { data: { year: 2025 } });
    $('select').selectedIndex = 1;
    $('select').dispatchEvent(new Event('change', { bubbles: true }));
    await nextTick();
    expect(vm.year).toBe(2026);
  });

  it('searches a combobox in any order and without accents, with the keyboard', async () => {
    expect(matchesWords('Potable, Agua · Saneamiento Básico', 'agua basico')).toBe(true);
    const { vm } = mount('<ui-combobox v-model="value" label="Sector" :options="options"></ui-combobox>', { data: { value: null, options: [{ value: 1, label: 'Educación' }, { value: 2, label: 'Agua potable' }] } });
    $('[role=combobox]').click();
    await settle();
    await type($('.ui-popover input'), 'potable agua');
    expect($$('[role=option]').length).toBe(1);
    press($('.ui-popover input'), 'Enter');
    await settle();
    expect(vm.value).toBe(2);
    expect($('[role=combobox]').textContent).toContain('Agua potable');
  });

  it('adds and removes values of a multiple combobox', async () => {
    const { vm } = mount('<ui-combobox v-model="value" multiple :options="[1, 2, 3]"></ui-combobox>', { data: { value: [1] } });
    $('[role=combobox]').click();
    await settle();
    $$('[role=option]')[2].click();
    await nextTick();
    expect(vm.value).toEqual([1, 3]);
    $$('[role=option]')[0].click();
    await nextTick();
    expect(vm.value).toEqual([3]);
  });

  it('keeps a list in a group of checkboxes', async () => {
    const { vm } = mount('<ui-checkbox v-model="docs" value="rut" label="RUT"></ui-checkbox><ui-checkbox v-model="docs" value="cc" label="CC"></ui-checkbox>', { data: { docs: ['rut'] } });
    $$('input')[1].click();
    await nextTick();
    expect(vm.docs).toEqual(['rut', 'cc']);
    $$('input')[0].click();
    await nextTick();
    expect(vm.docs).toEqual(['cc']);
  });

  it('moves between options with the arrows', async () => {
    const { vm } = mount('<ui-segmented v-model="value" label="Fondos" :options="[\'CSF\', \'SSF\']"></ui-segmented>', { data: { value: 'CSF' } });
    $$('[role=radio]')[0].focus();
    press($$('[role=radio]')[0], 'ArrowRight');
    await nextTick();
    expect(vm.value).toBe('SSF');
  });

  it('refuses a file that is too large or of another type', async () => {
    const { vm } = mount('<ui-file-input v-model="file" accept=".pdf" :max-size="10"></ui-file-input>', { data: { file: null } });
    const drop = async (file) => {
      const event = new Event('drop', { bubbles: true, cancelable: true });
      event.dataTransfer = { files: [file] };
      $('.ui-file').dispatchEvent(event);
      await nextTick();
    };
    await drop(new File(['x'.repeat(20)], 'big.pdf'));
    expect(vm.file).toBe(null);
    expect(document.body.textContent).toContain('big.pdf');
    await drop(new File(['x'], 'photo.png'));
    expect(vm.file).toBe(null);
    await drop(new File(['x'], 'ok.pdf'));
    expect(vm.file.name).toBe('ok.pdf');
  });

  it('picks a row of a catalog that the server searched, and drops an answer that comes late', async () => {
    const answers = [];
    const { vm } = mount('<ui-lookup v-model="party" label="Tercero" :columns="columns" :search="search" :delay="0"></ui-lookup>', {
      data: { party: null, columns: [{ key: 'code', label: 'Documento' }, { key: 'name', label: 'Nombre' }] },
      methods: { search: (term) => new Promise((resolve) => { answers.push({ term, resolve }); }) },
    });
    $('.ui-lookup, .ui-control').click();
    await settle(10);
    await type($('.ui-modal input'), 'ana');
    await settle(10);
    answers[1].resolve({ rows: [{ code: '2', name: 'Ana' }], total: 1 });
    await settle();
    answers[0].resolve({ rows: [{ code: '1', name: 'Tarde' }], total: 1 });
    await settle();
    expect($$('.ui-modal tbody tr').map((row) => row.textContent)).toHaveLength(1);
    expect($('.ui-modal tbody tr').textContent).toContain('Ana');
    $('.ui-modal tbody tr').click();
    await settle();
    expect(vm.party).toEqual({ code: '2', name: 'Ana' });
  });
});

describe('table', () => {
  const data = () => ({ sort: { key: 'value', direction: 'desc' }, picked: [], opened: null, columns: [{ key: 'name', label: 'Nombre' }, { key: 'value', label: 'Valor', format: 'money', sortable: true }], rows: [{ id: 7, name: 'A', value: 5 }, { id: 8, name: 'B', value: 1200 }] });

  it('sorts, writes the amounts and says how it is sorted', async () => {
    mount('<ui-table :columns="columns" :rows="rows" :sort="sort" client-sort @sort="sort = $event"></ui-table>', { data: data() });
    expect($$('tbody tr').map((row) => row.textContent.replace(/\s+/g, ''))).toEqual(['B$1,200.00', 'A$5.00']);
    expect($$('th')[1].getAttribute('aria-sort')).toBe('descending');
    $('.ui-table__sort').click();
    await nextTick();
    expect($$('tbody tr')[0].textContent).toContain('A');
    expect($$('th')[1].getAttribute('aria-sort')).toBe('ascending');
  });

  it('opens a row with a click or Enter, but not from a button in it', async () => {
    const { vm } = mount('<ui-table clickable :columns="columns" :rows="rows" @row-click="opened = $event.id"><template #cell-name="{ value }"><button>{{ value }}</button></template></ui-table>', { data: data() });
    $('tbody button').click();
    expect(vm.opened).toBe(null);
    press($$('tbody tr')[1], 'Enter');
    expect(vm.opened).toBe(8);
  });

  it('selects one and all', async () => {
    const { vm } = mount('<ui-table selectable :selected="picked" :columns="columns" :rows="rows" @select="picked = $event"></ui-table>', { data: data() });
    $$('tbody input')[1].click();
    await nextTick();
    expect(vm.picked).toEqual([8]);
    $('thead input').click();
    await nextTick();
    expect(vm.picked).toEqual([8, 7].sort());
  });
});

describe('status toggle', () => {
  const draw = (attrs) => mount(`<ui-table :columns="[{ key: 'on', label: 'Estado' }]" :rows="[{ id: 1 }]" openable @open="opened++"><template #cell-on><ui-status-toggle ${attrs}></ui-status-toggle></template></ui-table>`, { data: { on: true, isStuck: true, opened: 0 } });

  it('changes with a click, says what the click does and does not open its row', async () => {
    const { root, vm } = draw('v-model="on"');
    const toggle = root.querySelector('.ui-status--toggle');
    expect(toggle.className).toContain('ui-tone-success');
    expect(toggle.title).toBe('Cambiar a Inactivo');
    toggle.click();
    toggle.dispatchEvent(new MouseEvent('dblclick', { bubbles: true }));
    await settle();
    expect(vm.on).toBe(false);
    expect(vm.opened).toBe(0);
    expect(toggle.className).toContain('ui-tone-neutral');
    expect(toggle.title).toBe('Cambiar a Activo');
  });

  it('stays as it was when the page does not take the change', async () => {
    const { root } = draw(':model-value="isStuck" on-label="Se acepta" off-label="Se devuelve"');
    root.querySelector('.ui-status--toggle').click();
    await settle();
    expect(root.querySelector('.ui-status__texts > :not(.ui-status__other)').textContent).toBe('Se acepta');
  });

  it('asks before turning off, and not to turn on', async () => {
    const { root, vm } = draw('v-model="on" ask-off="Deja de cobrarse."');
    const toggle = root.querySelector('.ui-status--toggle');
    const answer = async (index) => { $$('.ui-confirm__actions button')[index].click(); await settle(400); };
    toggle.click();
    await settle();
    expect(document.body.textContent).toContain('¿Cambiar a Inactivo?');
    expect(document.body.textContent).toContain('Deja de cobrarse.');
    await answer(0);
    expect(vm.on).toBe(true);
    toggle.click();
    await settle();
    await answer(1);
    expect(vm.on).toBe(false);
    toggle.click();
    await settle();
    expect(vm.on).toBe(true);
  });

  it('locked, it is a status to read', () => {
    const toggle = draw('v-model="on" disabled').root.querySelector('.ui-status--toggle');
    expect(toggle.disabled).toBe(true);
    expect(toggle.querySelector('.ui-icon')).toBe(null);
    expect(toggle.hasAttribute('title')).toBe(false);
  });
});

describe('windows', () => {
  it('takes the focus, keeps Tab inside, closes on Escape and gives the focus back', async () => {
    const { vm } = mount('<button id="opener" @click="isOpen = true">Abrir</button><ui-modal v-model="isOpen" title="Tercero"><input id="one"><template #footer><button id="last">Guardar</button></template></ui-modal>', { data: { isOpen: false } });
    vi.spyOn(HTMLElement.prototype, 'getClientRects').mockReturnValue([{}]);
    vi.spyOn(HTMLElement.prototype, 'offsetParent', 'get').mockReturnValue(document.body);
    $('#opener').focus();
    $('#opener').click();
    await settle();
    expect(document.activeElement.id).toBe('one');
    expect($('.ui-modal').getAttribute('aria-labelledby')).toBe($('.ui-modal__title').id);
    $('#last').focus();
    press($('#last'), 'Tab');
    expect($('.ui-modal').contains(document.activeElement)).toBe(true);
    expect(document.activeElement.id).not.toBe('last');
    press(document.activeElement, 'Escape');
    await settle();
    expect(vm.isOpen).toBe(false);
    expect(document.activeElement.id).toBe('opener');
  });

  it.each(['modal', 'drawer'])('puts what acts on the whole %s beside its title, out of its name and of the first focus', async (tag) => {
    vi.spyOn(HTMLElement.prototype, 'getClientRects').mockReturnValue([{}]);
    const { vm } = mount(`<ui-${tag} v-model="isOpen" title="Detalle"><template #actions="{ close }"><button id="act" @click="close">Ver historial</button></template><input id="one"></ui-${tag}>`, { data: { isOpen: true } });
    await settle();
    const box = $('[role=dialog]');
    expect(document.getElementById(box.getAttribute('aria-labelledby')).textContent).toBe('Detalle');
    expect([...box.querySelectorAll('.ui-modal__header button')].map((button) => button.id || button.className)).toEqual(['act', 'ui-close']);
    expect(document.activeElement.id).toBe('one');
    $('#act').click();
    await settle();
    expect(vm.isOpen).toBe(false);
  });

  it('shows the actions of a persistent window without a title, and no empty heading', async () => {
    mount('<ui-modal :model-value="true" persistent aria-label="Detalle"><template #actions><button id="act">Ver</button></template>x</ui-modal>');
    await settle();
    expect([$('.ui-modal__header #act') !== null, $('.ui-modal__title'), $('.ui-close'), $('.ui-modal').getAttribute('aria-label')]).toEqual([true, null, null, 'Detalle']);
  });

  it('draws no header in a persistent window with nothing to put in it', async () => {
    mount('<ui-modal :model-value="true" persistent aria-label="Detalle">x</ui-modal>');
    await settle();
    expect($('.ui-modal__header')).toBe(null);
  });

  it('closes only the window on top', async () => {
    const { vm } = mount('<ui-modal v-model="one" title="1"><ui-modal v-model="two" title="2">x</ui-modal></ui-modal>', { data: { one: true, two: false } });
    vm.two = true;
    await settle();
    press(document.body, 'Escape');
    await settle();
    expect([vm.one, vm.two]).toEqual([true, false]);
  });

  it('asks and waits for the answer', async () => {
    const answer = confirm({ title: '¿Anular?', confirmText: 'Anular', tone: 'danger' });
    await settle();
    expect($('[role=alertdialog]').textContent).toContain('¿Anular?');
    byText('button', 'Anular').click();
    expect(await answer).toBe(true);
    const other = confirm('¿Seguir?');
    await settle();
    press(document.body, 'Escape');
    expect(await other).toBe(false);
    await settle(400);
    const read = alert('La caja está cerrada');
    await settle();
    expect($$('[role=alertdialog] button').length).toBe(1);
    $('[role=alertdialog] button').click();
    await read;
  });

  it('puts the page back as it was after asking', async () => {
    const before = document.body.children.length;
    const answer = confirm('¿Seguir?');
    await settle();
    byText('button', t('cancel')).click();
    await answer;
    await settle(400);
    expect(document.body.children.length).toBe(before);
    expect(document.body.style.overflow).toBe('');
  });

  it('shows a toast that goes away, and an error that stays', async () => {
    vi.useFakeTimers();
    toast('Guardado');
    toast.error('Sin conexión');
    await nextTick();
    expect($('.ui-toaster').textContent).toContain('Guardado');
    await vi.advanceTimersByTimeAsync(6000);
    expect($$('.ui-toast:not(.ui-slide-leave-active)').map((item) => item.textContent.trim())).toEqual(['Sin conexión']);
    vi.useRealTimers();
  });
});

describe('navigation', () => {
  it('opens the menu where the page is', () => {
    mount('<ui-sidebar active="#b" :items="items"></ui-sidebar>', { data: { items: [{ label: 'A', children: [{ label: 'B', href: '#b' }] }, { label: 'C', children: [{ label: 'D', href: '#d' }] }] } });
    expect($$('.ui-sidebar button').map((button) => button.getAttribute('aria-expanded'))).toEqual(['true', 'false']);
    expect($('[aria-current=page]').textContent.trim()).toBe('B');
  });

  it('opens the menu of the page one goes to, also after opening another closed it', async () => {
    const items = [{ label: 'A', children: [{ label: 'A1', href: '#a' }] }, { label: 'C', children: [{ label: 'C1', href: '#c' }] }];
    const { vm } = mount('<ui-sidebar :active="active" :items="items"></ui-sidebar>', { data: { items, active: '#c' } });
    const open = () => $$('.ui-sidebar [aria-expanded=true]').map((button) => button.textContent.trim());
    $$('.ui-sidebar button').find((button) => button.textContent.trim() === 'A').click();
    await settle();
    expect(open()).toEqual(['A']);
    vm.active = '';
    await settle();
    vm.active = '#c';
    await settle();
    expect(open()).toEqual(['C']);
  });

  it('closes the menus beside the one that opens, and not the one it is in', async () => {
    const items = [{ label: 'A', children: [{ label: 'A1', children: [{ label: 'B', href: '#b' }] }, { label: 'A2', children: [{ label: 'E', href: '#e' }] }] }, { label: 'C', children: [{ label: 'D', href: '#d' }] }];
    mount('<ui-sidebar active="#b" :items="items"></ui-sidebar>', { data: { items } });
    const open = () => $$('.ui-sidebar [aria-expanded=true]').map((button) => button.textContent.trim());
    const press = async (name) => { $$('.ui-sidebar button').find((button) => button.textContent.trim() === name).click(); await settle(); };
    expect(open()).toEqual(['A', 'A1']);
    await press('A2');
    expect(open()).toEqual(['A', 'A2']);
    await press('C');
    expect(open()).toEqual(['C']);
    await press('C');
    expect(open()).toEqual([]);
  });

  it('opens a dropdown with the arrow and chooses', async () => {
    const { vm } = mount('<ui-dropdown label="Exportar" :items="items" @select="last = $event.label"></ui-dropdown>', { data: { last: '', items: [{ label: 'PDF' }, { divider: true }, { label: 'Excel' }] } });
    $('.ui-btn').click();
    await settle();
    expect($$('[role=menuitem]').length).toBe(2);
    $$('[role=menuitem]')[1].click();
    await settle();
    expect(vm.last).toBe('Excel');
  });

  it('closes with Escape a dropdown opened with the mouse, and not the window around it', async () => {
    const { vm } = mount('<ui-modal v-model="isOpen" title="Datos"><ui-dropdown label="Exportar" :items="[{ label: \'PDF\' }]"></ui-dropdown></ui-modal>', { data: { isOpen: true } });
    await settle();
    const button = $('.ui-dropdown .ui-btn');
    button.focus();
    button.click();
    await settle();
    press(button, 'Escape');
    await settle(250); // The fade.
    expect($('[role=menu]')).toBeNull();
    expect(vm.isOpen).toBe(true);
    press(button, 'Escape');
    expect(vm.isOpen).toBe(false);
  });

  it('asks for a page and draws five around it', async () => {
    const { vm } = mount('<ui-pagination :page="page" :pages="26" @change="page = $event"></ui-pagination>', { data: { page: 10 } });
    expect($$('.ui-pagination__page').map((page) => page.textContent.trim()).filter(Boolean)).toEqual(['8', '9', '10', '11', '12']);
    $('[aria-label="Siguiente"]').click();
    await nextTick();
    expect(vm.page).toBe(11);
  });

  it('draws the links with the component of the app', async () => {
    configure({ linkComponent: { props: ['href'], template: '<a data-own :href="href"><slot /></a>' } });
    mount('<ui-button href="/x" label="Ir"></ui-button>');
    expect($('[data-own]').getAttribute('href')).toBe('/x');
    configure({ linkComponent: null });
  });
});

describe('language', () => {
  it('changes every text on the page at once', async () => {
    mount('<ui-pagination :page="1" :pages="3"></ui-pagination>');
    expect($('.ui-pagination').textContent).toContain('Página 1 de 3');
    configure({ locale: 'en' });
    await nextTick();
    expect($('.ui-pagination').textContent).toContain('Page 1 of 3');
    configure({ locale: 'es' });
  });

  it('takes the words of one app', () => {
    configure({ locale: { search: 'Consultar', actions: { save: 'Radicar' } } });
    expect([t('search'), t('actions.save'), t('cancel')]).toEqual(['Consultar', 'Radicar', 'Cancelar']);
    configure({ locale: 'es' });
  });
});

describe('the amber alert', () => {
  it('has no icon unless one is asked for, and the others keep theirs', () => {
    mount('<ui-alert tone="warning">Uno</ui-alert><ui-alert tone="warning" icon="lock">Dos</ui-alert><ui-alert tone="danger">Tres</ui-alert><ui-alert tone="danger" icon="none">Cuatro</ui-alert>');
    expect($$('.ui-alert').map((alert) => alert.querySelectorAll('.ui-alert__icon').length)).toEqual([0, 1, 1, 0]);
  });
  it('is in italics only when it says how the page works', () => {
    mount('<ui-alert tone="warning" hint>Uno</ui-alert><ui-alert tone="warning">Dos</ui-alert><ui-form-page title="Ver" note="Tres"></ui-form-page><ui-form-page title="Ver" note="Cuatro" note-tone="danger"></ui-form-page>');
    expect($$('.ui-alert').map((alert) => alert.classList.contains('ui-alert--hint'))).toEqual([true, false, true, false]);
  });
});
