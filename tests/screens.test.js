import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { mount, nextTick, press, settle, type, unmountAll } from './helpers.js';

/* What was decided on 2026-12-27 for every screen: docs/DECISIONS.md. */
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const texts = (selector) => $$(selector).map((element) => element.textContent.trim());

afterEach(unmountAll);

describe('the title of a page', () => {
  it('warns of unsaved changes only while there are some', async () => {
    const { vm } = mount('<ui-page-title title="Editar Solicitud de CDP" :dirty="dirty" />', { data: { dirty: false } });
    expect($('.ui-title').textContent.trim()).toBe('Editar Solicitud de CDP');
    /* It is there from the start, so a screen reader hears what comes into it. */
    expect($('[role="status"]').textContent).toBe('');
    vm.dirty = true;
    await nextTick();
    expect($('[role="status"]').textContent).toBe('Cambios sin guardar');
  });
  it('has an icon, another one or none', () => {
    mount('<div><ui-page-title title="Uno" /><ui-page-title title="Dos" icon="home" /><ui-page-title title="Tres" icon="" /></div>');
    const [one, two, three] = $$('.ui-title').map((title) => title.querySelector('.ui-title__icon path')?.getAttribute('d'));
    expect(one && two && one !== two).toBe(true);
    expect(three).toBeUndefined();
  });
  it('is a card apart from the one with the data of the document, and only that one has the color of the status', () => {
    mount('<ui-form-page title="Editar Solicitud de CDP" :number="5" :status="{ label: \'Anulado\', tone: \'danger\' }" />');
    expect([...$('.ui-page').children].slice(0, 2).map((child) => child.classList[0])).toEqual(['ui-title', 'ui-doc']);
    expect($$('.ui-tone-danger')[0].classList[0]).toBe('ui-doc');
  });
});

describe('the card of the document', () => {
  const template = '<ui-document-card label="Solicitud" :number="5" :last-number="9" :previous="previous" :next="next" :status="{ label: \'Anulado\', tone: \'danger\' }" :data="[{ label: \'Valor\', value: 10, format: \'money\' }]" @go="go" />';
  it('shows its status and its data, and goes where the arrows say', () => {
    const go = vi.fn();
    mount(template, { data: { previous: 2, next: null }, methods: { go } });
    expect(texts('.ui-details__value')).toEqual(['Anulado', '$\u00a010.00']);
    const [previous, next] = $$('.ui-stepper button');
    expect(next.disabled).toBe(true);
    previous.click();
    expect(go.mock.calls).toEqual([[2]]);
  });
  it('moves by one when no numbers are given, up to the last', async () => {
    const go = vi.fn();
    const { vm } = mount('<ui-document-card :number="number" :last-number="6" @go="go" />', { data: { number: 5 }, methods: { go } });
    $$('.ui-stepper button')[1].click();
    expect(go).toHaveBeenCalledWith(6);
    vm.number = 6;
    await nextTick();
    expect($$('.ui-stepper button')[1].disabled).toBe(true);
  });
});

describe('the tab that folds', () => {
  it('starts with the data of the document in sight, folds it, and tells the page', async () => {
    const { vm } = mount('<ui-document-card :number="5" /><ui-document-card v-model="folded" :number="6" />', { data: { folded: true } });
    const [own, held] = $$('.ui-doc');
    const state = (card) => [card.querySelector('.ui-doc__body').style.display, card.querySelector('.ui-fold-handle').getAttribute('aria-expanded')];
    expect([state(own), state(held)]).toEqual([['', 'true'], ['none', 'false']]);
    $$('.ui-fold-handle').forEach((handle) => handle.click());
    await nextTick();
    expect([state(own), state(held), vm.folded]).toEqual([['none', 'false'], ['', 'true'], false]);
  });
  it('does not send the form it is in', () => {
    const submit = vi.fn();
    mount('<ui-form-page title="Ver" :number="5" @submit="submit" />', { methods: { submit } });
    $('.ui-fold-handle').click();
    expect(submit).not.toHaveBeenCalled();
  });
});

describe('the number of a document', () => {
  it('goes back when the page does not go to the one typed', async () => {
    const heard = vi.fn();
    mount('<ui-stepper :model-value="5" @update:model-value="heard" />', { methods: { heard } });
    $('input').value = '7';
    $('input').dispatchEvent(new Event('change'));
    await settle();
    expect(heard).toHaveBeenCalledWith(7);
    expect($('input').value).toBe('5');
  });
});

describe('a form page', () => {
  it('passes the data-<key> slots on to the card of the document', () => {
    mount('<ui-form-page title="Ver" :data="data"><template #data-cdp="{ item }"><a href="#cdp">N.º {{ item.value }}</a></template></ui-form-page>', { data: { data: [{ key: 'cdp', label: 'CDP', value: 4 }] } });
    expect($('.ui-doc a[href="#cdp"]').textContent).toBe('N.º 4');
  });
});

describe('a form in steps', () => {
  const steps = [{ label: 'Datos' }, { label: 'Rubros' }];
  it('asks the page to move, and saves from the last step', async () => {
    const go = vi.fn();
    const save = vi.fn();
    const { vm } = mount('<ui-step-form :steps="steps" :current="current" :saving="saving" @go="go" @save="save">Campos<template #footer>Total</template></ui-step-form>', { data: { steps, current: 0, saving: false }, methods: { go, save } });
    expect(texts('.ui-panel__footer button')).toEqual(['Siguiente']);
    expect($('.ui-step-form__content .ui-panel__footer').textContent).toContain('Total');
    $('.ui-panel__footer button').focus();
    $('.ui-panel__footer button').click();
    $$('.ui-steps__box')[1].click();
    expect(go.mock.calls).toEqual([[1], [1]]);
    vm.current = 1;
    await nextTick();
    await settle();
    expect(texts('.ui-panel__footer button')).toEqual(['Anterior', 'Guardar']);
    expect(document.activeElement).toBe($('.ui-step-form__content'));
    expect($('[aria-current="step"]').textContent).toContain('Rubros');
    $$('.ui-panel__footer button')[1].click();
    expect(save).toHaveBeenCalledTimes(1);
    vm.saving = true;
    await nextTick();
    $$('.ui-steps__box')[0].click();
    expect(go).toHaveBeenCalledTimes(2);
  });
});

describe('the parts of a step and its review', () => {
  it('puts each part in its card, with the text under the steps and the buttons apart', () => {
    mount('<ui-step-form cards :steps="steps"><ui-panel title="Uno" /><ui-panel title="Dos" /><template #footer>Total</template></ui-step-form>', { data: { steps: [{ label: 'Soporte', text: 'Diga con qué' }, { label: 'Revisar' }] } });
    expect(texts('.ui-panel__title')).toEqual(['Uno', 'Dos']);
    expect($('.ui-step-form__steps').textContent).toContain('Diga con qué');
    expect($('.ui-step-form__content--cards > .ui-panel__footer').textContent).toContain('Total');
    expect($('.ui-step-form__content').getAttribute('aria-label')).toBe('Soporte');
  });
  it('writes the value and where it comes from', () => {
    mount('<ui-total label="Valor" :value="1200" :items="items" />', { data: { items: [{ label: 'Certificado 1', detail: 'Del 01/12/2026', value: 1200, href: '/c/1' }, { label: 'Otro', value: 5 }] } });
    expect($('.ui-total__value').textContent).toBe('$\u00a01,200.00');
    expect(texts('.ui-total__amount')).toEqual(['$\u00a01,200.00', '$\u00a05.00']);
    expect($$('.ui-total a').map((link) => link.getAttribute('href'))).toEqual(['/c/1']);
  });
  it('says also in words what is there and what is not', () => {
    mount('<ui-checklist :items="items" />', { data: { items: [{ label: 'Plan', done: true }, { label: 'CDP', detail: 'Falta expedirlo' }] } });
    expect($$('.ui-checklist__item').map((item) => [item.querySelector('.ui-sr-only').textContent, item.querySelector('svg') !== null])).toEqual([['Listo: ', true], ['Falta: ', false]]);
  });
});

describe('the filters', () => {
  it('always fold, with or without v-model', async () => {
    const { vm } = mount('<ui-filters><input id="own"></ui-filters><ui-filters v-model="folded" />', { data: { folded: true } });
    const [own, held] = $$('.ui-filters');
    own.querySelector('.ui-fold-handle').click();
    held.querySelector('.ui-fold-handle').click();
    await nextTick();
    expect([own.classList.contains('ui-fold--folded'), vm.folded]).toEqual([true, false]);
  });
});

describe('the search of the menu', () => {
  it('goes away with its input focused, as in a dialog closed with Escape', async () => {
    const errors = [];
    const { vm } = mount('<ui-menu-search v-if="isShown" :items="[]" />', { data: { isShown: true } });
    const search = $('.ui-menu-search');
    const onError = (event) => { event.preventDefault(); errors.push(event.message); };
    window.addEventListener('error', onError);
    $('.ui-menu-search input').focus();
    vm.isShown = false;
    await nextTick();
    /* The browser says that the focus went when the input is already out of the page. */
    try { search.dispatchEvent(new Event('focusout', { bubbles: true })); } catch (error) { errors.push(error.message); }
    window.removeEventListener('error', onError);
    expect(errors).toEqual([]);
  });
});

describe('fields of a form with nothing yet', () => {
  it.each(['ui-input', 'ui-textarea', 'ui-date-input', 'ui-select', 'ui-combobox', 'ui-checkbox', 'ui-switch', 'ui-money-input'])('%s takes null and shows nothing', (name) => {
    const { root } = mount(`<${name} :model-value="null"${/select|combobox/.test(name) ? ' :options="[]"' : ''} label="Campo" />`);
    const control = root.querySelector('input, textarea, select');
    if (control) {
      expect(control.type === 'checkbox' ? control.checked : control.value).toBe(control.type === 'checkbox' ? false : '');
    }
  });
  it('a range of dates takes null in each side', () => {
    mount('<ui-date-range :model-value="{ from: null, to: null }" />');
    expect([...document.querySelectorAll('input')].map((input) => input.value)).toEqual(['', '']);
  });
});

describe('the scroll bar of a table', () => {
  const move = (target, clientX, more = {}) => target.dispatchEvent(Object.assign(new Event('pointermove', { bubbles: true }), { clientX, clientY: 50, buttons: 0, pointerType: 'mouse', ...more }));
  const table = (scrollHeight) => {
    mount('<ui-table fill :columns="[{ key: \'a\', label: \'A\' }]" :rows="[{ a: 1 }]" />');
    const wrap = $('.ui-table-wrap');
    Object.defineProperties(wrap, { scrollHeight: { value: scrollHeight }, clientHeight: { value: 100 } });
    wrap.getBoundingClientRect = () => ({ left: 0, right: 400, top: 0, bottom: 100 });
    return wrap;
  };
  it('opens when the mouse reaches its edge, stays while it is dragged and closes after', () => {
    const wrap = table(900);
    const isOpen = () => wrap.hasAttribute('data-ui-bar');
    move(wrap, 200);
    expect(isOpen()).toBe(false);
    move(wrap, 395);
    expect(isOpen()).toBe(true);
    move(document.body, 900, { buttons: 1 });
    expect(isOpen()).toBe(true);
    move(wrap, 300);
    expect(isOpen()).toBe(false);
  });
  it('does not open where there is nothing to scroll, nor with a finger', () => {
    const short = table(100);
    move(short, 395);
    expect(short.hasAttribute('data-ui-bar')).toBe(false);
    unmountAll();
    const long = table(900);
    move(long, 395, { pointerType: 'touch' });
    expect(long.hasAttribute('data-ui-bar')).toBe(false);
  });
});

describe('the rows of a table', () => {
  it('says when the last ones are near, so the page adds more', async () => {
    const { vm } = mount('<ui-search-page dense :columns="[{ key: \'a\', label: \'A\' }]" :rows="[{ a: 1 }]" @end="ends++" />', { data: { ends: 0 } });
    const wrap = $('.ui-table-wrap--scroll');
    Object.defineProperties(wrap, { scrollHeight: { value: 2000 }, clientHeight: { value: 500 } });
    wrap.scrollTop = 100;
    wrap.dispatchEvent(new Event('scroll'));
    expect(vm.ends).toBe(0);
    wrap.scrollTop = 1300;
    wrap.dispatchEvent(new Event('scroll'));
    expect(vm.ends).toBe(1);
    expect($('.ui-table--sm')).not.toBe(null);
  });

  const data = () => ({ columns: [{ key: 'name', label: 'Nombre' }], rows: [{ id: 1, name: 'A' }, { id: 2, name: 'B', off: true }], picked: [] });
  it('open with a double click or Enter, and not with one click', () => {
    const open = vi.fn();
    mount('<ui-table openable :columns="columns" :rows="rows" @open="open" />', { data: data(), methods: { open } });
    const row = $('tbody tr');
    row.click();
    expect(open).not.toHaveBeenCalled();
    row.dispatchEvent(new MouseEvent('dblclick', { bubbles: true }));
    press(row, 'Enter');
    expect(open).toHaveBeenCalledTimes(2);
    expect(row.title).toBe('Doble clic para abrir');
  });
  it('end with a button that takes them out, which does not open them', () => {
    const removed = vi.fn();
    const open = vi.fn();
    mount('<ui-table openable removable remove-text="Quitar el rubro" :columns="columns" :rows="rows" :totals="{ name: 2 }" @remove="removed" @open="open" />', { data: data(), methods: { removed, open } });
    const button = $('tbody tr button');
    expect(button.getAttribute('aria-label')).toBe('Quitar el rubro');
    button.click();
    button.dispatchEvent(new MouseEvent('dblclick', { bubbles: true }));
    expect(removed.mock.calls[0][0].id).toBe(1);
    expect(open).not.toHaveBeenCalled();
  });
  it('that are off cannot be chosen, opened or selected', async () => {
    const heard = vi.fn();
    const { vm } = mount('<ui-table clickable openable selectable :selected="picked" :row-disabled="(row) => Boolean(row.off)" :columns="columns" :rows="rows" @row-click="heard" @open="heard" @select="picked = $event" />', { data: data(), methods: { heard } });
    const row = $$('tbody tr')[1];
    row.click();
    row.dispatchEvent(new MouseEvent('dblclick', { bubbles: true }));
    press(row, 'Enter');
    expect(heard).not.toHaveBeenCalled();
    expect([row.getAttribute('aria-disabled'), row.querySelector('input').disabled]).toEqual(['true', true]);
    $('thead input').click();
    await nextTick();
    expect(vm.picked).toEqual([1]);
    expect($('thead input').checked).toBe(true);
  });
});

describe('a lookup with rows that cannot be chosen', () => {
  it('leaves them in sight, but neither a click nor Enter picks them', async () => {
    const items = [{ id: 1, code: '7', name: 'Agotado', left: 0 }, { id: 2, code: '7', name: 'Disponible', left: 5 }];
    const columns = [{ key: 'code' }, { key: 'name' }];
    const { vm } = mount('<ui-lookup v-model="row" label="Certificado" row-key="id" :columns="columns" :items="items" :row-disabled="(item) => item.left === 0" />', { data: { row: null, items, columns } });
    $('.ui-lookup').click();
    await settle();
    const [used, free] = $$('.ui-modal tbody tr');
    expect(used.getAttribute('aria-disabled')).toBe('true');
    used.click();
    await type($('.ui-modal input'), 'agotado');
    press($('.ui-modal input'), 'Enter');
    await settle();
    expect(vm.row).toBe(null);
    await type($('.ui-modal input'), '7');
    press($('.ui-modal input'), 'Enter');
    await settle();
    expect(vm.row.id).toBe(2);
    expect(free.getAttribute('aria-disabled')).toBe(null);
  });
  it('waits when several free rows have the code', async () => {
    const items = [{ id: 1, code: '7', name: 'Uno' }, { id: 2, code: '7', name: 'Dos' }];
    const { vm } = mount('<ui-lookup v-model="row" label="Certificado" row-key="id" :columns="columns" :items="items" />', { data: { row: null, items, columns: [{ key: 'code' }, { key: 'name' }] } });
    $('.ui-lookup').click();
    await settle();
    await type($('.ui-modal input'), '7');
    press($('.ui-modal input'), 'Enter');
    await settle();
    expect(vm.row).toBe(null);
    expect($('.ui-modal')).not.toBe(null);
  });
});

describe('a change the page refuses', () => {
  const options = [{ value: 1, label: 'Uno' }, { value: 2, label: 'Dos' }];
  const refuse = (tag) => mount(`<${tag} :model-value="value" :options="options" @update:model-value="heard" />`, { data: { value: 1, options }, methods: { heard: () => {} } });
  it('goes back in a select', async () => {
    refuse('ui-select');
    $('select').selectedIndex = 1;
    $('select').dispatchEvent(new Event('change'));
    await settle();
    expect($('select').selectedIndex).toBe(0);
  });
  it('goes back in a radio group', async () => {
    refuse('ui-radio-group');
    $$('input')[1].click();
    await settle();
    expect($$('input').map((input) => input.checked)).toEqual([true, false]);
  });
  it('goes back in a switch', async () => {
    mount('<ui-switch :model-value="true" label="Activo" />');
    $('input').click();
    await settle();
    expect($('input').checked).toBe(true);
  });
  it('stays when the page takes it', async () => {
    const { vm } = mount('<ui-select v-model="value" :options="options" /><ui-radio-group v-model="other" :options="options" /><ui-switch v-model="on" />', { data: { value: 1, other: 1, on: false, options } });
    $('select').selectedIndex = 1;
    $('select').dispatchEvent(new Event('change'));
    $$('input[type="radio"]')[1].click();
    $('input[type="checkbox"]').click();
    await settle();
    expect([vm.value, vm.other, vm.on]).toEqual([2, 2, true]);
    expect([$('select').selectedIndex, $$('input[type="radio"]')[1].checked, $('input[type="checkbox"]').checked]).toEqual([1, true, true]);
  });
});

describe('Ayer and Hoy in a date', () => {
  beforeEach(() => { vi.useFakeTimers({ now: new Date('2026-01-01T23:30-05:00'), toFake: ['Date'] }); });
  afterEach(() => { vi.useRealTimers(); });
  const quick = () => $$('.ui-calendar__quick-day');
  it('are off unless asked for, and never beside the field', async () => {
    mount('<div><ui-date-input /><ui-calendar /></div>');
    $('.ui-input-group button').click();
    await nextTick();
    expect([$$('.ui-calendar').length, quick().length]).toEqual([2, 0]);
    unmountAll();
    mount('<ui-date-input quick />');
    expect($$('.ui-input-group button').length).toBe(1);
  });
  it('put the day of here, also across a year, close the calendar and respect the limits', async () => {
    const { vm } = mount('<ui-date-input v-model="date" quick :min="min" />', { data: { date: '', min: '' } });
    const open = async () => { $('.ui-input-group button').click(); await nextTick(); };
    await open();
    expect(texts('.ui-calendar__quick-day')).toEqual(['Ayer', 'Hoy']);
    quick()[0].click();
    await nextTick();
    expect([vm.date, $('input').value]).toEqual(['2025-12-31', '31/12/2025']);
    expect($('.ui-input-group button').getAttribute('aria-expanded')).toBe('false');
    vm.min = '2026-01-01';
    await open();
    expect(quick().slice(-2).map((day) => day.disabled)).toEqual([true, false]);
    /* The page was left open past midnight. */
    vi.setSystemTime(new Date('2026-01-02T00:05-05:00'));
    quick().at(-1).click();
    expect(vm.date).toBe('2026-01-02');
  });
  it('are in the two calendars of a range, each with the limit of the other', async () => {
    const { vm } = mount('<ui-date-range v-model="range" quick />', { data: { range: { from: '2026-01-01', to: '' } } });
    $$('.ui-input-group button')[1].click();
    await nextTick();
    expect(quick().map((day) => day.disabled)).toEqual([true, false]);
    quick()[1].click();
    expect(vm.range).toEqual({ from: '2026-01-01', to: '2026-01-01' });
  });
});

describe('a menu in the toolbar', () => {
  it('has the known names of its actions and says which was chosen', async () => {
    const act = vi.fn();
    mount('<ui-toolbar :actions="[\'save\', { key: \'export\', items: [\'pdf\', false, \'excel\'] }]" @action="act" />', { methods: { act: (key) => act(key) } });
    expect(texts('.ui-toolbar button')).toEqual(['Guardar', 'Exportar']);
    $$('.ui-toolbar button')[1].click();
    await nextTick();
    expect(texts('.ui-menu__item')).toEqual(['Exportar PDF', 'Exportar Excel']);
    $$('.ui-menu__item')[1].click();
    expect(act.mock.calls).toEqual([['excel']]);
  });
});

describe('the page sizes', () => {
  it('go from the search to its pages, and 0 reads as all', () => {
    mount('<ui-search-page title="Buscar" :pages="1" :per-page="0" :per-page-options="[25, 500, 0]" />');
    expect(texts('.ui-pagination__size option')).toEqual(['25', '500', 'Todos']);
    expect($('.ui-pagination__size select').value).toBe('0');
  });
});

describe('the menu on the side', () => {
  it('moves only once it is pressed', async () => {
    mount('<ui-app-layout><template #sidebar>Menú</template>Página</ui-app-layout>');
    expect($('.ui-app').classList.contains('ui-app--moving')).toBe(false);
    $('.ui-app__handle').click();
    await nextTick();
    expect([...$('.ui-app').classList]).toEqual(['ui-app', 'ui-app--folded', 'ui-app--moving']);
  });
});
