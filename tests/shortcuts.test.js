import { afterEach, describe, expect, it, vi } from 'vitest';
import { mount, press, settle, unmountAll } from './helpers.js';

afterEach(() => {
  unmountAll();
  document.body.innerHTML = '';
});

const template = '<ui-toolbar :actions="actions" @action="done" />';
const bar = (actions, extra = '') => {
  const done = vi.fn();
  mount(`${template}${extra}`, { data: { actions }, methods: { done } });
  return done;
};

describe('the shortcuts of UiToolbar', () => {
  it('press their button, with those keys and no others', () => {
    const done = bar([{ key: 'save', shortcut: 'Alt+G' }, 'new']);
    press(document, 'g');
    press(document, 'g', { altKey: true, ctrlKey: true });
    expect(done).not.toHaveBeenCalled();
    press(document, 'g', { altKey: true });
    expect(done).toHaveBeenCalledTimes(1);
    expect(done.mock.calls[0][0]).toBe('save');
  });

  it('work on a Mac, where Alt and a letter write another character', () => {
    const done = bar([{ key: 'save', shortcut: 'Alt+G' }]);
    press(document, '©', { altKey: true, code: 'KeyG' });
    expect(done).toHaveBeenCalledTimes(1);
  });

  it('do nothing on a disabled button, or when the key is held down', () => {
    const done = bar([{ key: 'save', shortcut: 'Alt+G', disabled: true }, { key: 'new', shortcut: 'Alt+N' }]);
    press(document, 'g', { altKey: true });
    press(document, 'n', { altKey: true, repeat: true });
    expect(done).not.toHaveBeenCalled();
  });

  it('do not reach the page behind an open window, and do inside it', async () => {
    const done = bar([{ key: 'save', shortcut: 'Alt+G' }], `<ui-modal :model-value="true" title="Uno">${template}</ui-modal>`);
    await settle();
    press(document, 'g', { altKey: true });
    expect(done).toHaveBeenCalledTimes(1);
  });

  it('are told to who sees the button and to who hears it', () => {
    bar([{ key: 'save', shortcut: 'Ctrl+G' }]);
    const button = document.querySelector('[data-key="save"]');
    expect(button.title).toBe('Guardar (Ctrl+G)');
    expect(button.getAttribute('aria-keyshortcuts')).toBe('Control+G');
    expect(button.querySelector('kbd').getAttribute('aria-hidden')).toBe('true');
  });
});

describe('UiPageTitle', () => {
  it('reads its module and its title as one line', () => {
    const { root } = mount('<ui-page-title module="Contabilidad" icon="book" title="Crear comprobante" />');
    expect(root.querySelector('h1').textContent.replace(/\u00a0/g, ' ')).toBe('Contabilidad - Crear comprobante');
  });
});
