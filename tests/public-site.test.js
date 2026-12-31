import { afterEach, describe, expect, it, vi } from 'vitest';
import { mount, settle, unmountAll } from './helpers.js';

afterEach(() => {
  unmountAll();
  document.body.innerHTML = '';
  vi.unstubAllGlobals();
});

/** jsdom draws nothing: the part starts at `top`, and `enter` says that it was reached. */
function withScroll(top, reduced = false) {
  let enter;
  vi.stubGlobal('IntersectionObserver', class { constructor(run) { enter = () => run([{ isIntersecting: true }]); } observe() {} disconnect() {} });
  vi.stubGlobal('matchMedia', () => ({ matches: reduced, addEventListener() {}, removeEventListener() {} }));
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({ top, bottom: top + 100 });
  return () => enter();
}
const section = '<ui-site-section title="Servicios" :columns="3"><p>Uno</p></ui-site-section>';
const inner = (root) => root.querySelector('.ui-site__inner').className;

describe('what appears on scroll', () => {
  it('is hidden until one gets to it', async () => {
    const enter = withScroll(5000);
    const { root } = mount(section);
    await settle();
    expect(inner(root)).toContain('ui-reveal');
    expect(inner(root)).not.toContain('ui-reveal--shown');
    enter();
    await settle();
    expect(inner(root)).toContain('ui-reveal--shown');
  });

  it.each([['already in sight', 10, false, section], ['with less motion', 5000, true, section], ['with still', 5000, false, section.replace(' :columns', ' still :columns')]])('is not hidden %s', async (_name, top, reduced, template) => {
    withScroll(top, reduced);
    const { root } = mount(template);
    await settle();
    expect(inner(root)).not.toContain('ui-reveal');
  });
});

describe('UiSiteLogos', () => {
  const items = ['Uno', 'Dos'].map((name) => ({ name, href: 'https://example.com' }));
  const withWidth = (list, frame) => {
    vi.spyOn(HTMLElement.prototype, 'scrollWidth', 'get').mockReturnValue(list);
    vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(frame);
  };
  it.each([['moves when it does not fit', 800, true, 2], ['stays still when it fits', 300, true, 1], ['stays still unless asked', 800, false, 1]])('%s', async (_name, width, moving, lists) => {
    withWidth(width, 400);
    const { root } = mount('<ui-site-logos :moving="moving" :items="items" />', { data: { items, moving } });
    await settle();
    const found = [...root.querySelectorAll('ul')];
    expect(found).toHaveLength(lists);
    if (lists === 2) {
      expect(found[1].getAttribute('aria-hidden')).toBe('true');
      expect([...found[1].querySelectorAll('a')].every((link) => link.tabIndex === -1)).toBe(true);
      expect(root.querySelector('.ui-site-logos__track').style.animationDuration).toBe('20s');
    }
  });
});

describe('UiSiteFooter', () => {
  it('leaves to the router only the pages of the app', () => {
    const { root } = mount('<ui-site-footer name="IDEAL 10" :columns="[{ title: \'A\', items: [{ label: \'Tel\', href: \'tel:1\' }, { label: \'Lugar\' }] }]" :links="[{ label: \'Datos\', href: \'/datos\' }]" />');
    expect([...root.querySelectorAll('.ui-site-footer__link')].map((link) => link.getAttribute('href'))).toEqual(['tel:1', '/datos']);
    expect(root.querySelector('.ui-site-footer__list').textContent).toContain('Lugar');
  });
});
