/* What the reader chose, in the address and in this browser: language, look, title and font of style 6, density, mode and thousands separator. */
import { computed, reactive, watch } from 'vue';
import { configure } from '@ideal10/stylebook';
import { candidates, fonts, looks, titles } from './looks.js';

const KEY = 'ideal10-stylebook';
const choices = { lang: ['es', 'en'], look: ['6', ...looks.map((look) => look.value)], title: titles.map((item) => item.value), font: fonts.map((item) => item.value), density: ['compact', 'dense', 'comfortable'], mode: ['light', 'dark'], thousands: ['comma', 'dot'] };

function read() {
  const kept = { lang: 'es', look: '6', title: 'band', font: 'both', density: 'compact', mode: 'light', thousands: 'comma' };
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
    /* A shared link can carry the language and the look: #/c/UiTable?lang=en. */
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
  const isCandidate = candidates.some((look) => look.value === settings.look);
  root.dataset.uiTheme = isCandidate || settings.look === 'financiero' ? '' : settings.look;
  if (isCandidate) {
    root.dataset.uiStyle = settings.look;
  } else {
    delete root.dataset.uiStyle;
  }
  ['Title', 'Font'].forEach((name) => {
    if (settings.look === '6') {
      root.dataset[`ui${name}`] = settings[name.toLowerCase()];
    } else {
      delete root.dataset[`ui${name}`];
    }
  });
  root.dataset.uiDensity = settings.density;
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
