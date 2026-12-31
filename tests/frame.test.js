import fs from 'node:fs';
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import { mount, nextTick, press, settle, unmountAll } from './helpers.js';

const makeFrame = (more = {}) => ({
  logo: '/logo.jpeg', home: '/inicio', module: { id: 3, name: 'Presupuesto' }, trail: ['Gastos', 'CDP'],
  menu: [
    { label: 'Inicio', href: '/inicio' },
    { label: 'Gastos', badge: '', children: [{ label: 'CDP', href: '/cdp', active: true, badge: '' }, { label: 'Modificaciones', children: [{ label: 'Tareas', href: '/tareas', badge: '' }] }] },
    { label: 'Informes', badge: '4', badgeTitle: '4 pendientes', children: [{ label: 'CUIPO', href: '/cuipo', badge: '4', badgeTitle: '4 pendientes' }] },
  ],
  entity: { name: 'AE', detail: 'NIT 900000000', logo: '', title: 'Alcaldía de Ejemplo · NIT 900000000' },
  user: { name: 'Ana Rojas', detail: 'Tesorera', photo: '', note: 'Sesión iniciada: 8:00' }, login: null,
  links: { profile: '/perfil', logout: '/salir', help: '/ayuda' }, version: 'v1.0.0', ...more,
});
const closed = { menu: null, trail: [], user: null, login: { href: '/login' } };
const labels = (root, selector) => [...root.querySelectorAll(selector)].map((element) => element.textContent.trim());
const readHelp = () => Promise.resolve({ status: true, title: 'Ayuda de Presupuesto', url: '/ayuda/3', articles: [{ title: 'Crear un CDP', url: '/ayuda/9' }] });

const WIDTH = window.innerWidth;
async function resize(width) {
  window.innerWidth = width;
  window.dispatchEvent(new Event('resize'));
  await nextTick();
}

afterEach(() => {
  unmountAll();
  window.innerWidth = WIDTH;
  Object.keys(document.documentElement.dataset).forEach((key) => { delete document.documentElement.dataset[key]; });
  localStorage.clear();
});

describe('the frame around a screen', () => {
  const draw = (frame, more = '') => mount(`<ui-app-frame ref="shell" :frame="frame" ${more}><template #toolbar><i id="tools"></i></template><p id="page"></p></ui-app-frame>`, { data: { frame, readHelp, folds: [] } });

  it('holds the toolbar and the page, and folds, telling it', async () => {
    const { root, vm } = draw(makeFrame(), '@fold="folds.push($event)"');
    expect(root.querySelector('.ui-app__main #tools')).not.toBeNull();
    expect(root.querySelector('.ui-app__content #page')).not.toBeNull();
    root.querySelector('.ui-navbar__toggle').click();
    await nextTick();
    expect(root.querySelector('.ui-app--folded')).not.toBeNull();
    root.querySelector('.ui-app__handle').click();
    await nextTick();
    expect(root.querySelector('.ui-app--folded')).toBeNull();
    expect(vm.folds).toEqual([true, false]);
  });

  it('folds when the window gets narrow and comes back as it was, without telling it', async () => {
    const { root, vm } = draw(makeFrame(), '@fold="folds.push($event)"');
    const isFolded = () => root.querySelector('.ui-app--folded') !== null;
    await resize(800);
    expect(isFolded()).toBe(true);
    root.querySelector('.ui-navbar__toggle').click();
    await resize(700);
    expect(isFolded()).toBe(false);
    root.querySelector('.ui-navbar__toggle').click();
    await resize(1200);
    expect(isFolded()).toBe(false);
    root.querySelector('.ui-navbar__toggle').click();
    await resize(800);
    await resize(1200);
    expect(isFolded()).toBe(true);
    expect(vm.folds).toEqual([false, true, true]);
  });

  it('closes with Escape the menu that is over the page, after what is open over it', async () => {
    window.innerWidth = 800;
    const { root } = draw(makeFrame(), 'folded :read-help="readHelp"');
    const isFolded = () => root.querySelector('.ui-app--folded') !== null;
    const toggle = root.querySelector('.ui-navbar__toggle');
    toggle.focus();
    toggle.click();
    await nextTick();
    root.querySelector('[aria-label="Ayuda"]').click();
    await settle();
    press(document.querySelector('.ui-drawer .ui-close'), 'Escape');
    await settle(20);
    expect(isFolded()).toBe(false);
    root.querySelector('.ui-sidebar a').focus();
    press(document.activeElement, 'Escape');
    await nextTick();
    expect(isFolded()).toBe(true);
    expect(document.activeElement).toBe(toggle);
    window.innerWidth = 1200;
    toggle.click();
    await nextTick();
    press(toggle, 'Escape');
    await nextTick();
    expect(isFolded()).toBe(false);
  });

  it('changes a badge, and the one of the menus that count it', async () => {
    const { root, vm } = draw(makeFrame());
    const { menu, setBadge } = vm.$refs.shell;
    expect(menu).toBe(root.querySelector('.ui-sidebar'));
    const ofMenus = () => [...menu.querySelectorAll('.ui-sidebar > .ui-sidebar__list > li > button')].map((button) => button.querySelector('.ui-sidebar__badge')).map((badge) => badge && [badge.textContent, badge.title]);
    setBadge('/tareas', '2', '2 pendientes');
    await nextTick();
    expect(ofMenus()).toEqual([['2', '2 pendientes'], ['4', '4 pendientes']]);
    setBadge('/cdp', '99+', '120 pendientes');
    await nextTick();
    expect(ofMenus()[0]).toEqual(['99+', '']);
    setBadge('/cdp', 'Nuevo');
    await nextTick();
    expect(ofMenus()[0]).toEqual(['2', '2 pendientes']);
    setBadge('/tareas', 60);
    setBadge('/cdp', 60);
    await nextTick();
    expect(ofMenus()[0][0]).toBe('99+');
    setBadge('/tareas', '');
    setBadge('/cdp', '');
    await nextTick();
    expect(ofMenus()).toEqual([null, ['4', '4 pendientes']]);
  });

  it('without a menu has only the bar, and with the session closed says where to sign in', () => {
    const { root, vm } = draw(makeFrame(closed), ':read-help="readHelp"');
    expect(root.querySelector('.ui-sidebar, .ui-navbar__toggle, .ui-navbar__user')).toBeNull();
    expect(vm.$refs.shell.menu).toBeNull();
    expect(root.querySelector('.ui-navbar').textContent).toContain('Sesión cerrada');
    expect(root.querySelector('.ui-navbar a[href="/login"]').textContent).toContain('Iniciar sesión');
    expect(root.querySelector('[aria-label="Ayuda"]')).toBeNull();
  });

  it('shows the notice before the help, and hides it when it is closed', async () => {
    const notice = { tone: 'info', message: 'El contrato vence pronto', title: 'Faltan 15 días', dismissible: true };
    const { root, vm } = mount('<ui-app-frame :frame="frame" :read-help="readHelp" @close-notice="closed += 1"></ui-app-frame>', { data: { frame: makeFrame({ notice }), readHelp, closed: 0 } });
    const box = () => root.querySelector('.ui-navbar__notice');
    expect(box().nextElementSibling.getAttribute('aria-label')).toBe('Ayuda');
    expect(box().title).toBe('Faltan 15 días');
    expect(box().textContent).toContain('El contrato vence pronto');
    box().querySelector('.ui-close').click();
    await nextTick();
    expect(box()).toBeNull();
    expect(vm.closed).toBe(1);
    vm.frame = makeFrame({ notice: { ...notice } });
    await nextTick();
    expect(box()).toBeNull();
    vm.frame = makeFrame({ notice: { tone: 'danger', message: 'Sin contrato activo' } });
    await nextTick();
    expect(box().title).toBe('Sin contrato activo');
    expect(box().querySelector('.ui-close')).toBeNull();
    expect(box().querySelector('[role=alert] .ui-icon')).not.toBeNull();
  });

  it('opens the details of the notice, and gives the focus back', async () => {
    const { root, vm } = draw(makeFrame({ notice: { tone: 'info', message: 'El contrato vence pronto', title: 'Faltan 15 días', details: 'Llame a su asesor.' } }));
    const open = root.querySelector('.ui-navbar__notice-open');
    const read = async () => {
      open.focus();
      open.click();
      await settle();
      const modal = document.querySelector('.ui-modal');
      const text = modal.querySelector('.ui-modal__body').textContent;
      press(modal, 'Escape');
      await settle(20);
      expect(document.activeElement).toBe(open);
      return text;
    };
    const first = await read();
    expect(first).toContain('El contrato vence pronto');
    expect(first).toContain('Llame a su asesor.');
    vm.frame = makeFrame({ notice: { tone: 'info', message: 'El contrato vence pronto', title: 'Faltan 15 días' } });
    await nextTick();
    expect(await read()).toContain('Faltan 15 días');
  });

  it('without a notice has nothing in its place', () => {
    [undefined, null].forEach((notice) => expect(draw(makeFrame({ notice })).root.querySelector('.ui-navbar .ui-alert, .ui-navbar__notice')).toBeNull());
  });

  it('reads the help once, and again only if it failed', async () => {
    const answers = [Promise.reject(new Error('off')), Promise.resolve({ status: true, title: 'Ayuda', articles: [] })];
    const read = vi.fn(() => answers.shift());
    const { root } = mount('<ui-app-frame :frame="frame" :read-help="read"></ui-app-frame>', { data: { frame: makeFrame() }, methods: { read } });
    const open = async () => {
      root.querySelector('[aria-label="Ayuda"]').click();
      await settle(20);
      const text = document.querySelector('.ui-drawer').textContent;
      document.querySelector('.ui-drawer .ui-close').click();
      await settle(20);
      return text;
    };
    expect(await open()).toContain('no está disponible');
    expect(await open()).toContain('Todavía no hay artículos');
    await open();
    expect(read).toHaveBeenCalledTimes(2);
  });

  it('asks for the help once while it waits for the answer', async () => {
    let answer;
    const read = vi.fn(() => new Promise((resolve) => { answer = resolve; }));
    const { root } = mount('<ui-app-frame :frame="frame" :read-help="read"></ui-app-frame>', { data: { frame: makeFrame() }, methods: { read } });
    const button = root.querySelector('[aria-label="Ayuda"]');
    button.click();
    await settle();
    document.querySelector('.ui-drawer .ui-close').click();
    await settle(20);
    button.click();
    await settle();
    expect(read).toHaveBeenCalledTimes(1);
    expect(document.querySelector('.ui-drawer [role=status]').textContent).toBe('Cargando…');
    answer({ status: true, articles: [{ title: 'Crear un CDP', url: '/ayuda/9' }] });
    await settle();
    expect(labels(document, '.ui-drawer .ui-list__text')).toEqual(['Crear un CDP']);
  });

  it('keeps each choice of the appearance under the name it always had, and gives the focus back', async () => {
    document.documentElement.dataset.uiText = 'large';
    const { root } = draw(makeFrame());
    root.querySelector('.ui-navbar__user').click();
    await settle();
    [...document.querySelectorAll('.ui-menu__item')].find((item) => item.textContent.includes('Apariencia')).click();
    await settle();
    const drawer = document.querySelector('.ui-drawer');
    expect(drawer.querySelector('select').selectedOptions[0].textContent).toBe('Grande');
    [...drawer.querySelectorAll('[role=radio]')].filter((button) => ['Noto Sans', 'Propuestos', 'Densa'].includes(button.textContent.trim())).forEach((button) => button.click());
    expect({ ...document.documentElement.dataset }).toEqual({ uiFont: 'noto', uiColors: 'proposed', uiText: 'large', uiDensity: 'dense' });
    expect({ ...localStorage }).toEqual({ uiFont: 'noto', uiColors: 'proposed', uiDensity: 'dense' });
    drawer.querySelector('.ui-modal__footer button').click();
    expect({ ...localStorage }).toEqual({ uiFont: 'inter', uiColors: 'current', uiText: 'normal', uiDensity: 'normal' });
    press(drawer, 'Escape');
    await settle();
    expect(document.activeElement).toBe(root.querySelector('.ui-navbar__user'));
  });
});

/* The file itself, as a page of another style loads it. Run `npm run build:frame` after a change. */
describe('dist/stylebook.frame.js', () => {
  const script = fs.readFileSync('dist/stylebook.frame.js', 'utf8');
  const page = fs.readFileSync('dist/stylebook.css', 'utf8');
  let css = '';
  let library;
  const fonts = [];
  const NativeSheet = globalThis.CSSStyleSheet;

  beforeAll(() => {
    const replace = CSSStyleSheet.prototype.replaceSync;
    CSSStyleSheet.prototype.replaceSync = function keep(text) { css = text; replace.call(this, text); };
    /* What jsdom lacks. */
    vi.stubGlobal('FontFace', class { constructor(family, source) { Object.assign(this, { family, source }); } });
    Object.defineProperty(document, 'fonts', { configurable: true, value: { add: (font) => fonts.push(font) } });
    Object.defineProperty(document, 'currentScript', { configurable: true, value: { src: 'http://localhost/lib/dist/stylebook.frame.js?v=1' } });
    library = new Function(`${script}; return StylebookFrame;`)();
  });

  function draw(frame, options = {}) {
    document.body.innerHTML = '<ui-frame><a href="/inicio">Inicio</a></ui-frame><main></main>';
    const host = document.querySelector('ui-frame');
    const handle = library.mount(host, { frame, ...options });
    return { host, shadow: host.shadowRoot, ...handle };
  }
  const classes = (root) => [...root.querySelectorAll('[class]')].flatMap((element) => [...element.classList]);

  it('draws at once, only the bar and the menu, and leaves the page as it was', () => {
    const before = document.head.innerHTML;
    const { host, shadow, menu } = draw(makeFrame());
    expect(labels(shadow, '.ui-navbar__module')).toEqual(['Presupuesto']);
    expect(menu).toBe(shadow.querySelector('.ui-sidebar'));
    expect(shadow.querySelector('.ui-app--detached')).not.toBeNull();
    expect(shadow.querySelector('.ui-app__main')).toBeNull();
    expect(host.attributes).toHaveLength(0);
    expect(document.head.innerHTML).toBe(before);
    expect(document.body.children).toHaveLength(2);
  });

  it('leaves what the page put in the element where the browser cannot draw it', () => {
    vi.stubGlobal('CSSStyleSheet', class { constructor() { throw new TypeError('Illegal constructor'); } });
    const old = new Function(`${script}; return StylebookFrame;`)();
    document.body.innerHTML = '<ui-frame><a href="/inicio">Inicio</a></ui-frame>';
    const host = document.querySelector('ui-frame');
    expect(() => old.mount(host, { frame: makeFrame() })).toThrow('Illegal constructor');
    expect(host.shadowRoot).toBeNull();
    vi.stubGlobal('CSSStyleSheet', NativeSheet);
  });

  it('asks for the fonts beside it, once', () => {
    draw(makeFrame());
    draw(makeFrame());
    expect(fonts.map(({ family }) => family)).toEqual(['Noto Sans Condensed', 'Inter']);
    fonts.forEach(({ source }) => expect(fs.existsSync(`dist/fonts/${source.match(/^url\("http:\/\/localhost\/lib\/dist\/fonts\/([^"]+)"\)/)[1]}`)).toBe(true));
  });

  it('has only what counts inside a shadow root', () => {
    draw(makeFrame());
    expect(css).not.toMatch(/:root|@property|@layer|@font-face|@import/);
    expect(script).not.toMatch(/__FRAME_/);
    expect(css).toContain('.ui-frame{--ui-primary:');
  });

  it('has the rules and the icons of everything it draws', async () => {
    const seen = new Set();
    const empty = [];
    const look = (shadow) => {
      classes(shadow).forEach((name) => seen.add(name));
      empty.push(...[...shadow.querySelectorAll('.ui-icon path')].filter((path) => !path.getAttribute('d')));
    };
    const { shadow } = draw(makeFrame(), { readHelp });
    shadow.querySelector('.ui-navbar__user').click();
    await settle();
    look(shadow);
    [...shadow.querySelectorAll('.ui-menu__item')].find((item) => item.textContent.includes('Apariencia')).click();
    await settle();
    look(shadow);
    shadow.querySelector('.ui-close').click();
    await settle(20);
    shadow.querySelector('[aria-label="Ayuda"]').click();
    await settle(20);
    look(shadow);
    expect(labels(shadow, '.ui-list__text')).toEqual(['Crear un CDP']);
    look(draw(makeFrame(closed)).shadow);
    ['neutral', 'primary', 'success', 'warning', 'danger', 'info'].forEach((tone) => look(draw(makeFrame({ notice: { tone, message: 'Aviso', dismissible: true } })).shadow));
    const noticed = draw(makeFrame({ notice: { tone: 'info', message: 'Aviso', details: 'Más' } })).shadow;
    noticed.querySelector('.ui-navbar__notice-open').click();
    await settle();
    expect(noticed.querySelector('.ui-modal__body').textContent).toContain('Más');
    look(noticed);
    const has = (sheet, name) => new RegExp(`\\.${name}(?![\\w-])`).test(sheet);
    expect([...seen].filter((name) => has(page, name) && !has(css, name))).toEqual([]);
    expect(seen.size).toBeGreaterThan(60);
    expect(empty).toEqual([]);
  });

  it('lays the menu over the page only on a narrow screen, not on paper', () => {
    draw(makeFrame());
    [css, page].forEach((sheet) => {
      const over = [...sheet.matchAll(/@media ([^{]+)\{\s*(?:\.ui-app__sidebar)+\s*\{/g)].map(([, query]) => query);
      expect(over).toHaveLength(1);
      expect(over[0]).toContain('screen and');
    });
  });

  it('follows what the user chose on the page, also in a window that is open', async () => {
    document.documentElement.dataset.uiDensity = 'dense';
    const { shadow } = draw(makeFrame(), { readHelp });
    const root = shadow.querySelector('.ui-frame');
    expect({ ...root.dataset }).toEqual({ uiDensity: 'dense' });
    shadow.querySelector('[aria-label="Ayuda"]').click();
    await settle();
    document.documentElement.dataset.uiDensity = 'normal';
    document.documentElement.dataset.uiText = 'large';
    await settle();
    expect({ ...root.dataset }).toEqual({ uiDensity: 'normal', uiText: 'large' });
    const portal = shadow.querySelector('.ui-portal');
    expect(root.contains(portal)).toBe(true);
    expect({ ...portal.dataset }).toEqual({});
    shadow.querySelector('.ui-close').click();
    await settle();
  });

  it('moves with the keyboard inside, and gives the focus back', async () => {
    const { shadow } = draw(makeFrame());
    const user = shadow.querySelector('.ui-navbar__user');
    user.focus();
    press(user, 'ArrowDown');
    await settle();
    expect(shadow.activeElement.textContent.trim()).toBe('Mi perfil');
    press(shadow.activeElement, 'ArrowDown');
    expect(shadow.activeElement.textContent.trim()).toBe('Apariencia');
    shadow.activeElement.click();
    await settle();
    const drawer = shadow.querySelector('.ui-drawer');
    expect(drawer.contains(shadow.activeElement)).toBe(true);
    const [first, second] = drawer.querySelectorAll('[role=radio]');
    first.focus();
    press(first, 'ArrowRight');
    expect(shadow.activeElement).toBe(second);
    const last = drawer.querySelector('.ui-modal__footer button');
    last.focus();
    press(last, 'Tab', { composed: true });
    expect(shadow.activeElement).toBe(drawer.querySelector('.ui-close'));
    press(shadow.activeElement, 'Escape', { composed: true });
    await settle(250); // The fade.
    expect(shadow.querySelector('.ui-drawer')).toBeNull();
    expect(shadow.activeElement).toBe(user);
  });

  it('closes a menu with a press outside, and not with one inside', async () => {
    const { shadow } = draw(makeFrame());
    shadow.querySelector('.ui-navbar__user').click();
    await settle();
    const down = (element) => element.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, composed: true }));
    down(shadow.querySelector('.ui-menu'));
    await settle();
    expect(shadow.querySelector('.ui-menu')).not.toBeNull();
    down(document.querySelector('main'));
    await settle(250); // The fade.
    expect(shadow.querySelector('.ui-menu')).toBeNull();
  });

  it('tells that the notice was closed', async () => {
    const onCloseNotice = vi.fn();
    const { shadow } = draw(makeFrame({ notice: { tone: 'info', message: 'Aviso', dismissible: true } }), { onCloseNotice });
    shadow.querySelector('.ui-navbar__notice .ui-close').click();
    await nextTick();
    expect(shadow.querySelector('.ui-navbar__notice')).toBeNull();
    expect(onCloseNotice).toHaveBeenCalledTimes(1);
  });

  it('draws only the bar, tells the fold and changes a badge', async () => {
    const bar = draw(makeFrame(closed));
    expect(bar.menu).toBeNull();
    expect(bar.shadow.querySelector('.ui-app__row')).toBeNull();
    const onFold = vi.fn();
    const { shadow, setBadge } = draw(makeFrame(), { folded: true, onFold });
    expect(shadow.querySelector('.ui-app--folded')).not.toBeNull();
    shadow.querySelector('.ui-navbar__toggle').click();
    setBadge('/cdp', '7', '7 pendientes');
    await nextTick();
    expect(onFold).toHaveBeenCalledWith(false);
    expect(shadow.querySelector('[aria-current] .ui-sidebar__badge').title).toBe('7 pendientes');
  });
});
