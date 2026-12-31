/*
 * src/icons/paths.js: the icons of the library, taken from Material Symbols
 * (Apache 2.0), the set most of Financiero's screens already draw.
 */
import { readFile, writeFile } from 'node:fs/promises';

const names = {
  // toolbar actions, by the name UiToolbar uses
  add: 'add', save: 'save', search: 'search', upload: 'upload', edit: 'edit', ban: 'block', trash: 'delete',
  power: 'power_settings_new', mirror: 'sync_alt', window: 'desktop_windows', copy: 'content_copy', print: 'print',
  pdf: 'picture_as_pdf', excel: 'table_view', csv: 'csv', refresh: 'refresh', undo: 'undo', download: 'download',
  // interface
  close: 'close', check: 'check', menu: 'menu', more: 'more_vert', filter: 'filter_alt', settings: 'settings',
  'chevron-down': 'keyboard_arrow_down', 'chevron-up': 'keyboard_arrow_up', 'chevron-left': 'chevron_left', 'chevron-right': 'chevron_right', 'caret-down': 'arrow_drop_down',
  first: 'first_page', last: 'last_page', sort: 'unfold_more', external: 'open_in_new', link: 'link', drag: 'drag_indicator',
  minus: 'remove', eye: 'visibility', 'eye-off': 'visibility_off', lock: 'lock', logout: 'logout', login: 'login',
  star: 'star', 'star-filled': 'star-fill', attach: 'attach_file', cloud: 'cloud_upload', send: 'send',
  // state
  info: 'info', success: 'check_circle', warning: 'warning', error: 'error', help: 'help', bell: 'notifications', clock: 'schedule', inbox: 'inbox',
  // things
  home: 'home', user: 'person', users: 'group', building: 'account_balance', document: 'description', receipt: 'receipt_long', folder: 'folder',
  calendar: 'calendar_month', mail: 'mail', phone: 'call', money: 'payments', chart: 'bar_chart', calculator: 'calculate', box: 'inventory_2',
  briefcase: 'work', contract: 'contract', truck: 'local_shipping', water: 'water_drop', map: 'map', badge: 'badge', book: 'menu_book', list: 'list', tasks: 'checklist', news: 'campaign', pin: 'location_on', shield: 'admin_panel_settings', grid: 'grid_view', globe: 'language', hash: 'tag',
  chat: 'chat', car: 'directions_car', store: 'storefront', hourglass: 'hourglass_top', history: 'history', 'arrow-right': 'arrow_forward', corner: 'subdirectory_arrow_right',
};

const base = new URL('../node_modules/@material-symbols/svg-400/rounded/', import.meta.url);
const lines = [];
for (const [name, file] of Object.entries(names)) {
  const svg = await readFile(new URL(`${file}.svg`, base), 'utf8');
  lines.push(`  '${name}': '${svg.match(/<path d="([^"]+)"/)[1]}',`);
}
await writeFile(
  new URL('../src/icons/paths.js', import.meta.url),
  `/* Made by scripts/build-icons.mjs from Material Symbols (Apache 2.0). viewBox: 0 -960 960 960. */\nexport const paths = {\n${lines.join('\n')}\n};\n`,
);
console.log(`${lines.length} icons`);
