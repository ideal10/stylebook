import { afterEach, describe, expect, it, vi } from 'vitest';
import { nextTick } from 'vue';
import { mount, settle, unmountAll } from './helpers.js';

afterEach(() => {
  unmountAll();
  document.body.innerHTML = '';
});

const items = ['Uno', 'Dos', 'Tres'].map((label, index) => ({ id: index + 1, label }));

/** jsdom draws nothing: each line is 40 high, in a frame of `room`. */
function withRoom(room) {
  vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockImplementation(function height() { return this.children.length * 40; });
  vi.spyOn(HTMLElement.prototype, 'clientHeight', 'get').mockReturnValue(room);
}
const lists = (root) => [...root.querySelectorAll('.ui-list')];
const isMoving = (root) => root.querySelector('.ui-rotating').classList.contains('ui-rotating--moving');

describe('UiRotatingList', () => {
  it('stays still when it fits', async () => {
    withRoom(120);
    const { root } = mount('<ui-rotating-list :items="items" />', { data: { items } });
    await settle();
    expect(isMoving(root)).toBe(false);
    expect(lists(root)).toHaveLength(1);
  });

  it('moves when it does not fit, with a copy that neither Tab nor a screen reader finds', async () => {
    withRoom(100);
    const { root } = mount('<ui-rotating-list clickable aria-label="Publicaciones" :items="items" />', { data: { items } });
    await settle();
    expect(isMoving(root)).toBe(true);
    const [list, copy] = lists(root);
    expect(copy.textContent).toBe(list.textContent);
    expect(list.getAttribute('aria-label')).toBe('Publicaciones');
    expect(copy.getAttribute('aria-hidden')).toBe('true');
    expect([...list.querySelectorAll('button')].map((line) => line.tabIndex)).toEqual([0, 0, 0]);
    expect([...copy.querySelectorAll('button')].map((line) => line.tabIndex)).toEqual([-1, -1, -1]);
  });

  it('goes at the same speed however long it is', async () => {
    withRoom(100);
    const many = Array.from({ length: 18 }, (_, index) => ({ label: `Aviso ${index}` }));
    const { root } = mount('<ui-rotating-list :items="items" />', { data: { items: many } });
    await settle();
    expect(root.querySelector('.ui-rotating__track').style.animationDuration).toBe('40s');
  });

  it('stops once what is left fits', async () => {
    withRoom(100);
    const { root, vm } = mount('<ui-rotating-list :items="items" />', { data: { items } });
    await settle();
    vm.items = items.slice(0, 2);
    await settle();
    expect(isMoving(root)).toBe(false);
    expect(lists(root)).toHaveLength(1);
  });

  it('gives the item of the line pressed, also in the copy', async () => {
    withRoom(100);
    const select = vi.fn();
    const { root } = mount('<ui-rotating-list clickable :items="items" @select="select" />', { data: { items }, methods: { select } });
    await settle();
    lists(root).forEach((list) => list.querySelectorAll('button')[1].click());
    expect(select.mock.calls.map(([item]) => item.label)).toEqual(['Dos', 'Dos']);
  });

  it('goes back to its start for the keyboard, and moves again when the focus leaves', async () => {
    withRoom(100);
    const { root } = mount('<ui-rotating-list clickable :items="items" />', { data: { items } });
    await settle();
    const frame = root.querySelector('.ui-rotating');
    const line = root.querySelectorAll('button')[1];
    vi.spyOn(line, 'matches').mockReturnValue(true);
    line.focus();
    await nextTick();
    expect(frame.classList.contains('ui-rotating--held')).toBe(true);
    line.blur();
    await nextTick();
    expect(frame.classList.contains('ui-rotating--held')).toBe(false);
  });

  it('takes the focus given back to the copy to the same line of the list', async () => {
    withRoom(100);
    const { root } = mount('<ui-rotating-list clickable :items="items" />', { data: { items } });
    await settle();
    vi.spyOn(HTMLElement.prototype, 'matches').mockReturnValue(true);
    const [list, copy] = lists(root);
    copy.querySelectorAll('button')[2].focus();
    await nextTick();
    expect(document.activeElement).toBe(list.querySelectorAll('button')[2]);
    expect(root.querySelector('.ui-rotating').classList.contains('ui-rotating--held')).toBe(true);
  });

  it('is what a panel of the home page with `rotate` has', () => {
    const { root } = mount('<ui-home-page :panels="[{ title: \'Publicaciones\', rotate: true, items }, { title: \'Tareas\', items }]" />', { data: { items } });
    expect([...root.querySelectorAll('.ui-panel')].map((panel) => panel.querySelector('.ui-rotating') !== null)).toEqual([true, false]);
  });
});

describe('UiList', () => {
  it('shows the date and the picture of an item', () => {
    const { root } = mount('<ui-list :items="[{ label: \'Cierre\', date: \'2026-12-28\', image: \'#foto\' }]" />');
    expect(root.querySelector('.ui-list__date').textContent).toBe('28/12/2026');
    expect(root.querySelector('img').getAttribute('src')).toBe('#foto');
  });

  it('can be pressed only when it is clickable', () => {
    const select = vi.fn();
    const { root } = mount('<div><ui-list :items="items" @select="select" /><ui-list clickable :items="items" @select="select" /></div>', { data: { items }, methods: { select } });
    const [still, pressed] = lists(root);
    still.querySelector('.ui-list__link').click();
    expect(still.querySelector('button')).toBeNull();
    expect(select).not.toHaveBeenCalled();
    pressed.querySelector('button').click();
    expect(select.mock.calls[0][0].label).toBe('Uno');
  });
});
