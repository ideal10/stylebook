/* What the reader chose, in the address and in this browser: language, font, colors, density, text size, mode and thousands separator. */
import { computed, reactive, watch } from 'vue';
import { configure } from '@ideal10/stylebook';

/* Another name than when there were several styles, so what was kept then does not change the density. */
const KEY = 'ideal10-stylebook-2';
const choices = { lang: ['es', 'en'], font: ['inter', 'noto'], colors: ['current', 'proposed'], density: ['normal', 'dense'], text: ['normal', 'smaller', 'small', 'large', 'larger'], mode: ['light', 'dark'], thousands: ['comma', 'dot'] };

function read() {
  const kept = Object.fromEntries(Object.entries(choices).map(([key, [first]]) => [key, first]));
  try {
    Object.assign(kept, JSON.parse(localStorage.getItem(KEY) || '{}'));
  } catch {
    // A browser with storage off keeps nothing; the page works the same.
  }
  const asked = new URLSearchParams(window.location.hash.split('?')[1] || '');
  Object.keys(choices).forEach((key) => {
    const value = asked.get(key) || kept[key];
    kept[key] = choices[key].includes(value) ? value : choices[key][0];
  });
  return Object.fromEntries(Object.keys(choices).map((key) => [key, kept[key]]));
}

export const settings = reactive(read());
export const route = reactive({ path: [] });

const readPath = () => { route.path = (window.location.hash.slice(1).split('?')[0] || '/').split('/').filter(Boolean).map(decodeURIComponent); };
readPath();
/* The links inside the examples (#cdp, #home) are not pages of the site. */
window.addEventListener('hashchange', (event) => {
  if (window.location.hash === '' || window.location.hash.startsWith('#/')) {
    readPath();
    /* A shared link can carry the language and the density: #/c/UiTable?lang=en. */
    if (window.location.hash.includes('?')) {
      Object.assign(settings, read());
    }
  } else {
    window.history.replaceState(null, '', new URL(event.oldURL).hash || '#/');
  }
});

export const isFrame = computed(() => route.path[0] === 'frame');
export const query = computed(() => new URLSearchParams(settings).toString());

watch(settings, () => {
  const root = document.documentElement;
  root.lang = settings.lang;
  root.dataset.uiFont = settings.font;
  root.dataset.uiColors = settings.colors;
  root.dataset.uiDensity = settings.density;
  root.dataset.uiText = settings.text;
  root.dataset.uiMode = settings.mode;
  configure({ locale: settings.lang, thousands: settings.thousands === 'dot' ? '.' : ',' });
  if (!isFrame.value) {
    try {
      localStorage.setItem(KEY, JSON.stringify(settings));
    } catch {
      // As above.
    }
  }
}, { immediate: true, deep: true });

/** The text of a page in the language chosen: L('Hola', 'Hello'), or L({es, en}). */
export const L = (es, en) => {
  const both = typeof es === 'object' && es !== null ? es : { es, en };
  return both[settings.lang];
};

/** A sentence with `code` in it, in parts. */
export const parts = (text) => String(text).split('`').map((part, index) => ({ text: part, isCode: index % 2 === 1 }));

/** The five sizes a user can choose, from the smallest. */
export const textSizes = computed(() => [
  { value: 'smaller', label: L('Letra más pequeña', 'Smaller text') },
  { value: 'small', label: L('Letra pequeña', 'Small text') },
  { value: 'normal', label: L('Letra normal', 'Normal text') },
  { value: 'large', label: L('Letra grande', 'Large text') },
  { value: 'larger', label: L('Letra más grande', 'Larger text') },
]);
