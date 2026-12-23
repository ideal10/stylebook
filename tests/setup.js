import { afterEach, beforeEach, expect, vi } from 'vitest';

/* What jsdom lacks and the browsers have. */
window.HTMLElement.prototype.scrollIntoView = () => {};
window.matchMedia ??= () => ({ matches: false, addEventListener() {}, removeEventListener() {} });

/* A Vue warning is a failure. */
beforeEach(() => {
  document.body.innerHTML = '';
  vi.spyOn(console, 'warn').mockImplementation(() => {});
  vi.spyOn(console, 'error').mockImplementation(() => {});
});
afterEach(() => {
  const said = [...console.warn.mock.calls, ...console.error.mock.calls].map((args) => args.map(String).join(' '));
  vi.restoreAllMocks();
  expect(said).toEqual([]);
});
