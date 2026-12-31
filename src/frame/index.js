/*
 * dist/stylebook.frame.js: the bar and the menu of UiAppFrame for a page of
 * another style, whatever it has loaded. It leaves window.StylebookFrame.
 * Vue, the components and their styles are inside, and everything is drawn in
 * a shadow root, so neither side reaches the other.
 */
import { createApp } from 'vue';
import { INITIAL } from '../components/UiAppearance.vue';
import UiAppFrame from '../templates/UiAppFrame.vue';

export { configure } from '../lib/locale.js';

/* scripts/build-frame.mjs puts here the text of src/css/frame.css. */
const CSS = __FRAME_CSS__;
const FONTS = new URL('fonts/', document.currentScript.src).href;
/** What <html> says of the look: the choices of the user and the dark mode. */
const LOOK = [...Object.keys(INITIAL), 'uiMode'];

let sheet = null;
/** Once per page. The fonts go on the document, where a shadow root finds them; the page does not name them. */
function readStyles() {
  if (sheet === null) {
    sheet = new CSSStyleSheet();
    sheet.replaceSync(CSS);
    [['Noto Sans Condensed', 'noto-sans-condensed', { stretch: '75%' }], ['Inter', 'inter', {}]].forEach(([family, file, more]) => {
      document.fonts.add(new FontFace(family, `url("${FONTS}${file}.woff2") format("woff2")`, { weight: '100 900', display: 'swap', ...more }));
    });
  }
  return sheet;
}

/** The styles of a shadow root do not see <html>: `element`, which holds everything, repeats what it says. */
function followLook(element) {
  const page = document.documentElement;
  const copy = () => LOOK.forEach((key) => {
    if (key in page.dataset) {
      element.dataset[key] = page.dataset[key];
    } else {
      delete element.dataset[key];
    }
  });
  copy();
  new MutationObserver(copy).observe(page, { attributes: true, attributeFilter: LOOK.map((key) => `data-${key.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}`) });
}

/**
 * Draws the frame in `host`, at once: called from a script right after it, the
 * first paint already has it.
 *
 * @param {HTMLElement} host an element of the page, beside its content; what is inside shows only if this fails
 * @param {{frame: object, folded?: boolean, onFold?: (isFolded: boolean) => void, onCloseNotice?: () => void, readHelp?: () => Promise<object>}} options the props and the events of UiAppFrame
 * @returns {{menu: HTMLElement | null, setBadge: (href: string, value: string | number, title?: string) => void}}
 */
export function mount(host, options) {
  /* First: where it fails, in an old browser, the page keeps what it put in `host`, which a shadow root hides. */
  const styles = readStyles();
  const [root, app, layer] = ['ui-frame', 'ui-frame__app', 'ui-frame__layer'].map((name) => {
    const element = document.createElement('div');
    element.className = name;
    return element;
  });
  root.lang = document.documentElement.lang;
  root.append(app, layer);
  followLook(root);
  const shadow = host.attachShadow({ mode: 'open' });
  shadow.adoptedStyleSheets = [styles];
  shadow.append(root);
  const { menu, setBadge } = createApp(UiAppFrame, { ...options, detached: true }).provide('ui-portal-target', layer).mount(app);
  return { menu, setBadge };
}
