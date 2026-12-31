import type { AllowedComponentProps, App, Component, Plugin, VNodeProps } from 'vue';

export type UiTone = 'neutral' | 'primary' | 'success' | 'warning' | 'danger' | 'info';
export interface UiOption { value?: any; label?: string; description?: string; disabled?: boolean; icon?: string; count?: number; [key: string]: any }
export interface UiLink { label: string; href?: string; target?: string; active?: boolean; icon?: string; children?: UiMenuItem[] }
export interface UiMenuItem { label?: string; icon?: string; href?: string; target?: string; danger?: boolean; disabled?: boolean; active?: boolean; divider?: boolean; heading?: string; [key: string]: any }
export interface UiSidebarItem { label: string; href?: string; icon?: string; badge?: string | number; /** What the badge counts, in its tooltip. */ badgeTitle?: string; target?: string; active?: boolean; key?: string; group?: boolean; children?: UiSidebarItem[] }
/** A notice of one line in the top bar, on every page of the app. */
export interface UiFrameNotice {
  tone: UiTone;
  message: string;
  /** The tooltip; without it, the message. */
  title?: string;
  /** What the window says that opens on a click on the notice, under the message; line breaks are kept. Without it, `title`. */
  details?: string;
  /** Shows the cross that closes it. */
  dismissible?: boolean;
}
/** What the server gives <ui-app-frame> and stylebook.frame.js. */
export interface UiFrame {
  logo: string;
  home: string;
  module: { id?: number | string | null; name: string };
  /** Null on a page with only the bar. */
  menu: readonly UiSidebarItem[] | null;
  trail?: readonly (string | UiLink)[];
  entity: { name: string; detail?: string; logo?: string; title?: string } | null;
  /** Null when the session is closed; then `login` says where to sign in. */
  user: { name: string; detail?: string; photo?: string; note?: string } | null;
  login?: { href: string } | null;
  links: { profile: string; logout: string; help: string; [key: string]: string };
  version?: string;
  notice?: UiFrameNotice | null;
  [key: string]: any;
}
export interface UiFrameHelp { status: boolean; title?: string; url?: string; articles?: readonly { title: string; url: string }[]; message?: string }
/** What a `ref` to <ui-app-frame> has, and what mount() returns. */
export interface UiFrameHandle {
  /** The element of the menu that scrolls; null without a menu. */
  menu: HTMLElement | null;
  /** Changes the number of the option with that `href`, and of the menus that hold it; '' takes it away. */
  setBadge(href: string, value: string | number, title?: string): void;
}
/** window.StylebookFrame, of dist/stylebook.frame.js. */
export interface StylebookFrame {
  /** Draws the bar and the menu in `host`, at once, in a shadow root. */
  mount(host: HTMLElement, options: { frame: UiFrame; folded?: boolean; onFold?: (isFolded: boolean) => void; /** The notice was closed; the app remembers it. */ onCloseNotice?: () => void; readHelp?: () => Promise<UiFrameHelp> }): UiFrameHandle;
  configure(options?: StylebookOptions): void;
}
export interface UiTreeNode { label?: string; code?: string; lazy?: boolean; children?: UiTreeNode[]; [key: string]: any }
export interface UiTab { key: string; label: string; icon?: string; count?: number; error?: boolean; disabled?: boolean }
export interface UiStep { label: string; note?: string; /** A line under the title, in <ui-step-form>. */ text?: string; state?: 'done' | 'current' | 'pending' | 'error' }
export interface UiPaymentLine { label: string; detail?: string; total: number | string; /** The amounts, by the key of their column. */ [key: string]: any }
export interface UiPaymentYear { year: number | string; detail?: string; badge?: { label: string; tone?: UiTone }; disabled?: boolean; total: number | string; lines?: readonly UiPaymentLine[]; /** The amounts, by the key of their column. */ [key: string]: any }
export interface UiSort { key: string; direction: 'asc' | 'desc' }
export interface UiAction { key: string; label?: string; icon?: string; variant?: string; href?: string; target?: string; title?: string; shortcut?: string; loading?: boolean; disabled?: boolean; items?: readonly (string | false | null | UiAction)[] }
export interface UiColumn {
  key: string;
  label?: string;
  format?: 'money' | 'number' | 'date' | ((value: any, row: any) => string);
  align?: 'right' | 'center' | 'left';
  /** How many a 'money' (2) or 'number' (0) column shows. */
  decimals?: number;
  width?: string;
  nowrap?: boolean;
  fit?: boolean;
  sortable?: boolean;
  /** Another key of the row, written small under the value. */
  secondary?: string;
  title?: string;
}

export interface ToastOptions { message?: string; title?: string; tone?: UiTone; duration?: number; action?: { label: string; href: string } | null }
type Say = (message: string, more?: ToastOptions) => number;
/** A message that goes away by itself after 5 seconds, except the errors. Returns the id for toast.dismiss(). */
export declare const toast: ((options: string | (ToastOptions & { message: string }), more?: ToastOptions) => number) & { success: Say; error: Say; warning: Say; info: Say; dismiss: (id: number) => void };
export interface ConfirmOptions { title: string; message?: string; tone?: UiTone; icon?: string; confirmText?: string; cancelText?: string }
/** Asks, and resolves to true or false. */
export declare function confirm(options: string | ConfirmOptions): Promise<boolean>;
/** Says something and waits until it is read. */
export declare function alert(options: string | ConfirmOptions): Promise<boolean>;

export type UiTexts = Record<string, any>;
export declare const es: UiTexts;
export declare const en: UiTexts;
export interface StylebookOptions {
  /** 'es' (the default), 'en', or the texts to replace. */
  locale?: 'es' | 'en' | UiTexts;
  /** What separates thousands, where amounts are shown and typed: ',' gives 1,234.50 and '.' gives 1.234,50. */
  thousands?: ',' | '.';
  /** @deprecated Use `thousands`. */
  numberLocale?: string;
  /** What draws the links inside the app, such as Inertia's Link. */
  linkComponent?: Component | null;
}
export declare function configure(options?: StylebookOptions): void;
export declare function t(key: string, ...args: any[]): any;

export declare function formatMoney(value: number | string | null | undefined, decimals?: number): string;
export declare function formatNumber(value: number | string | null | undefined, decimals?: number): string;
/** Reads a value of the server, always with a decimal point. */
export declare function parseNumber(value: string | number | null | undefined): number;
/** Reads a text typed with the separators of the user. */
export declare function parseTyped(text: string | null | undefined): number;
/** Reads a pasted amount, whichever separators it uses; null when there is none. */
export declare function readPasted(text: string | null | undefined): number | null;
export declare function typeMoney(raw: string, caret?: number, options?: { decimals?: number; negative?: boolean }): { text: string; caret: number };
export declare function formatDate(value: string | null | undefined): string;
export declare function toDateInput(date: Date): string;
export declare function formatBytes(bytes: number): string;
export declare function normalize(text: unknown): string;
export declare function matchesWords(text: string, words: string): boolean;

export declare const icons: Record<string, string>;
export declare const iconNames: string[];
export declare function registerIcons(more: Record<string, string>): void;
export declare const tones: UiTone[];

export declare const components: Record<string, Component>;
export declare const Stylebook: Plugin<[StylebookOptions?]>;
export declare function install(app: App, options?: StylebookOptions): void;
export default Stylebook;

type UiComponent<Props, Slots, Exposed = {}> = new () => { $props: Props & VNodeProps & AllowedComponentProps; $slots: Slots } & Exposed;

export declare const UiAlert: UiComponent<{
  /** The color, by what it means. */
  tone?: 'neutral' | 'primary' | 'success' | 'warning' | 'danger' | 'info';
  /** The title. */
  title?: string;
  /** The text. It can go in the slot too. */
  message?: string;
  /** Another icon instead of the one of the tone; `none` removes it. The amber alert has none. */
  icon?: string;
  /** The note says how the page works: it goes in italics. */
  hint?: boolean;
  /** With an X to close it. */
  dismissible?: boolean;
  /** It was closed. */
  onClose?: () => any;
}, {
  /** The text, when it holds more than text. */
  default?: (props: any) => any;
  /** Buttons. */
  actions?: (props: any) => any;
}>;
export declare const UiAvatar: UiComponent<{
  /** The name in sight. */
  name?: string;
  /** The address of the photo. */
  src?: string;
  /** The size. */
  size?: '' | 'sm' | 'lg';
}, {

}>;
export declare const UiBadge: UiComponent<{
  /** The color, by what it means. */
  tone?: 'neutral' | 'primary' | 'success' | 'warning' | 'danger' | 'info';
  /** The text that names it. */
  label?: string | number;
  /** The name of an icon. */
  icon?: string;
  /** With a colored dot before the text. */
  dot?: boolean;
  /** A solid fill, to stand out more. */
  solid?: boolean;
  /** With round ends. */
  pill?: boolean;
  /** With an X to remove it. */
  removable?: boolean;
  /** The X was pressed. */
  onRemove?: () => any;
}, {
  /** The text, when it holds more than text. */
  default?: (props: any) => any;
}>;
export declare const UiBreadcrumb: UiComponent<{
  /** Texts or `{label, href}`. The last one is the current page. */
  items?: readonly (string | UiLink)[];
  /** Puts the separator before the first one too, after a title. */
  leading?: boolean;
}, {

}>;
export declare const UiButton: UiComponent<{
  /** The weight and color of the button. */
  variant?: 'outline' | 'primary' | 'soft' | 'secondary' | 'danger' | 'danger-outline' | 'warning' | 'info' | 'ghost' | 'link';
  /** The size. */
  size?: 'sm' | 'md' | 'lg';
  /** The text that names it. */
  label?: string;
  /** The name of an icon. */
  icon?: string;
  /** An icon after the text. */
  iconEnd?: string;
  /** Only the icon. `label` names it. */
  iconOnly?: boolean;
  /** What shows on hover. */
  title?: string;
  /** The `type` of the button. Use `submit` in a form. */
  type?: 'button' | 'submit' | 'reset';
  /** Turns it into a link. */
  href?: string;
  /** Where the link opens. */
  target?: string;
  /** Another element or component, such as a router link. */
  as?: string | Record<string, any> | ((...args: any[]) => any);
  /** It waits for an answer and shows as busy. */
  loading?: boolean;
  /** It cannot be used. */
  disabled?: boolean;
  /** Takes the whole width. */
  block?: boolean;
}, {
  /** The text, when it holds more than text. */
  default?: (props: any) => any;
}>;
export declare const UiButtonGroup: UiComponent<{
  /** Joins the buttons into one. */
  attached?: boolean;
  /** The text that names it. */
  label?: string;
}, {
  /** The buttons. */
  default?: (props: any) => any;
}>;
export declare const UiCalendar: UiComponent<{
  /** The chosen day, `YYYY-MM-DD`. */
  value?: string;
  /** The earliest date allowed, `YYYY-MM-DD`. */
  min?: string;
  /** The latest date allowed, `YYYY-MM-DD`. */
  max?: string;
  /** Puts the buttons Yesterday and Today at the foot of the calendar. Without it they do not show. */
  quick?: boolean;
  /** Shows the cross that closes it, when it is in a panel that opens. */
  closable?: boolean;
  /** A day was picked. Gives `YYYY-MM-DD`. */
  onChoose?: (date: string) => any;
  /** The cross was pressed. */
  onClose?: () => any;
}, {

}>;
export declare const UiCheckbox: UiComponent<{
  /** Yes or no; or a list that takes the `value` of each checked box. */
  modelValue?: boolean | readonly any[] | null;
  /** What it adds to the list when it is checked. */
  value?: string | number | boolean | Record<string, any> | null;
  /** The text that names it. */
  label?: string;
  /** One line of explanation under the name. */
  description?: string;
  /** A dash: some are on and some are off. */
  indeterminate?: boolean;
  /** It cannot be used. */
  disabled?: boolean;
  /** The value changed. `v-model` uses it. */
  'onUpdate:modelValue'?: (value: any) => any;
}, {
  /** The text, when it holds more than text. */
  default?: (props: any) => any;
}>;
export declare const UiChecklist: UiComponent<{
  /** `{label, detail, done}`. */
  items: readonly { label: string; detail?: string; done?: boolean }[];
}, {

}>;
export declare const UiCombobox: UiComponent<{
  /** The `id` of the control. One is made up if it is missing. */
  id?: string;
  /** The text that names it. */
  label?: string;
  /** A hint under the field. An error replaces it. */
  hint?: string;
  /** A message or a list. With one, the field turns red. */
  error?: string | readonly any[];
  /** It has to be filled in. */
  required?: boolean;
  /** It cannot be used. */
  disabled?: boolean;
  /** The size. */
  size?: 'sm' | 'md' | 'lg';
  /** Plain values or `{value, label, disabled}`. Cards, segments and the combobox also take `description`, `icon` or `count`. */
  options?: readonly (string | number | boolean | UiOption)[];
  /** The key of the value in each option. */
  valueKey?: string;
  /** The key of the text in each option. */
  labelKey?: string;
  /** The value, with `v-model`. */
  modelValue?: string | number | boolean | readonly any[] | null;
  /** An example while it is empty. It does not replace the label. */
  placeholder?: string;
  /** It takes several; the value is a list. */
  multiple?: boolean;
  /** It can be typed in to search. */
  searchable?: boolean;
  /** With a button to empty it. */
  clearable?: boolean;
  /** The page looks up the options, on the `search` event. */
  remote?: boolean;
  /** It waits for an answer and shows as busy. */
  loading?: boolean;
  /** With more chosen than this, it shows the count. */
  maxTags?: number;
  /** How many options it draws at once. */
  limit?: number;
  /** The value changed. `v-model` uses it. */
  'onUpdate:modelValue'?: (value: any) => any;
  /** Something was typed, with `remote`. Gives the text. */
  onSearch?: (term: string) => any;
}, {
  /** How each option looks. Gives `option`. */
  option?: (props: any) => any;
}>;
export declare const UiConfirm: UiComponent<{
  /** It is open, with `v-model`. */
  modelValue?: boolean;
  /** The title. */
  title: string;
  /** The text. It can go in the slot too. */
  message?: string;
  /** The color, by what it means. */
  tone?: 'neutral' | 'primary' | 'success' | 'warning' | 'danger' | 'info';
  /** The name of an icon. */
  icon?: string;
  /** The text of the button that does it. */
  confirmText?: string;
  /** The text of the button that does nothing. */
  cancelText?: string;
  /** Only one button, to tell instead of ask. */
  alert?: boolean;
  /** It waits for an answer and shows as busy. */
  loading?: boolean;
  /** The value changed. `v-model` uses it. */
  'onUpdate:modelValue'?: (value: any) => any;
  /** They said yes. */
  onConfirm?: () => any;
  /** They said no, or pressed Escape. */
  onCancel?: () => any;
}, {
  /** A field or a note under the question. */
  default?: (props: any) => any;
}>;
export declare const UiConfirmButton: UiComponent<{
  /** The text that names it. */
  label: string;
  /** The title. */
  title?: string;
  /** The text. It can go in the slot too. */
  message?: string;
  /** The text of the button that does it. */
  confirmText?: string;
  /** The weight and color of the button. */
  variant?: 'outline' | 'primary' | 'soft' | 'secondary' | 'danger' | 'danger-outline' | 'warning' | 'info' | 'ghost' | 'link';
  /** The color, by what it means. */
  tone?: 'neutral' | 'primary' | 'success' | 'warning' | 'danger' | 'info';
  /** The size. */
  size?: 'sm' | 'md' | 'lg';
  /** The name of an icon. */
  icon?: string;
  /** Only the icon. `label` names it. */
  iconOnly?: boolean;
  /** It cannot be used. */
  disabled?: boolean;
  /** It waits for an answer and shows as busy. */
  loading?: boolean;
  /** They said yes. */
  onConfirm?: () => any;
}, {

}>;
export declare const UiDateInput: UiComponent<{
  /** The `id` of the control. One is made up if it is missing. */
  id?: string;
  /** The text that names it. */
  label?: string;
  /** A hint under the field. An error replaces it. */
  hint?: string;
  /** A message or a list. With one, the field turns red. */
  error?: string | readonly any[];
  /** It has to be filled in. */
  required?: boolean;
  /** It cannot be used. */
  disabled?: boolean;
  /** The size. */
  size?: 'sm' | 'md' | 'lg';
  /** The date as `YYYY-MM-DD`, or empty. */
  modelValue?: string | null;
  /** The earliest date allowed, `YYYY-MM-DD`. */
  min?: string | null;
  /** The latest date allowed, `YYYY-MM-DD`. */
  max?: string | null;
  /** It can be read and copied, not changed. */
  readonly?: boolean;
  /** Puts the buttons Yesterday and Today at the foot of the calendar. Without it they do not show. */
  quick?: boolean;
  /** The value changed. `v-model` uses it. */
  'onUpdate:modelValue'?: (value: any) => any;
}, {

}>;
export declare const UiDateRange: UiComponent<{
  /** The `id` of the control. One is made up if it is missing. */
  id?: string;
  /** The text that names it. */
  label?: string;
  /** A hint under the field. An error replaces it. */
  hint?: string;
  /** A message or a list. With one, the field turns red. */
  error?: string | readonly any[];
  /** It has to be filled in. */
  required?: boolean;
  /** It cannot be used. */
  disabled?: boolean;
  /** The size. */
  size?: 'sm' | 'md' | 'lg';
  /** `{from, to}`, each as `YYYY-MM-DD`. */
  modelValue?: { from: string | null; to: string | null };
  /** Puts the buttons Yesterday and Today at the foot of the calendar. Without it they do not show. */
  quick?: boolean;
  /** The value changed. `v-model` uses it. */
  'onUpdate:modelValue'?: (value: any) => any;
}, {

}>;
export declare const UiDetails: UiComponent<{
  /** `{label, value, format, decimals, wide, accent, tone, key}`. `format: "money"` writes it as an amount. */
  items?: readonly { label: string; value?: unknown; format?: "money" | "number" | "date"; decimals?: number; wide?: boolean; accent?: boolean; tone?: UiTone; key?: string }[];
}, {
  /** More data. */
  default?: (props: any) => any;
  /** The value of the item with that `key`. Gives `item`. */
  [key: string]: ((props: any) => any) | undefined;
}>;
export declare const UiDocumentCard: UiComponent<{
  /** The data is folded. */
  modelValue?: boolean | null;
  /** Which document it is: Request, Certificate. */
  label?: string;
  /** The number of the document. Without it there are no arrows. */
  number?: number | null;
  /** The last number that exists. */
  lastNumber?: number;
  /** The number the left arrow goes to; null turns it off. Without it, one less. */
  previous?: number | null;
  /** The number the right arrow goes to; null turns it off. Without it, one more. */
  next?: number | null;
  /** The status: `{label, tone}`. It colors the line on top. */
  status?: { label: string; tone?: UiTone } | null;
  /** The data that identifies it: `[{label, value}]`. */
  data?: readonly { label: string; value?: unknown; format?: "money" | "number" | "date"; decimals?: number; wide?: boolean; tone?: UiTone; key?: string }[];
  /** The value changed. `v-model` uses it. */
  'onUpdate:modelValue'?: (value: any) => any;
  /** Another document was asked for. Gives its number. */
  onGo?: (number: number) => any;
}, {
  /** Draws the item with that `key`. */
  [key: string]: ((props: any) => any) | undefined;
}>;
export declare const UiDrawer: UiComponent<{
  /** It is open, with `v-model`. */
  modelValue?: boolean;
  /** The title. */
  title?: string;
  /** The side it comes from. */
  side?: 'left' | 'right';
  /** The size. */
  size?: 'sm' | 'md' | 'lg';
  /** The value changed. `v-model` uses it. */
  'onUpdate:modelValue'?: (value: any) => any;
  /** It was closed. */
  onClose?: () => any;
}, {
  /** The content. Gives `close`. */
  default?: (props: any) => any;
  /** The title, when it holds more than text. */
  title?: (props: any) => any;
  /** Buttons that act on the whole window, to the right of the title. Gives `close`. */
  actions?: (props: any) => any;
  /** The buttons at the foot. Gives `close`. */
  footer?: (props: any) => any;
}>;
export declare const UiDropdown: UiComponent<{
  /** The text that names it. */
  label?: string;
  /** The name of an icon. */
  icon?: string;
  /** Only the icon. `label` names it. */
  iconOnly?: boolean;
  /** The weight and color of the button. */
  variant?: 'outline' | 'primary' | 'soft' | 'secondary' | 'danger' | 'danger-outline' | 'warning' | 'info' | 'ghost' | 'link';
  /** The size. */
  size?: 'sm' | 'md' | 'lg';
  /** `{label, icon, href, target, danger, disabled}` or `{divider: true}`. */
  items?: readonly UiMenuItem[];
  /** The side of the button the menu lines up with. */
  align?: 'start' | 'end';
  /** An option was chosen. Gives the option. */
  onSelect?: (item: any) => any;
}, {
  /** Content after the options. Gives `close`. */
  default?: (props: any) => any;
  /** Another button to open it. Gives `open`. */
  trigger?: (props: any) => any;
  /** A line before the options. */
  header?: (props: any) => any;
}>;
export declare const UiEmpty: UiComponent<{
  /** The title. */
  title?: string;
  /** The text. */
  text?: string;
  /** The name of an icon. */
  icon?: string;
}, {
  /** The text, when it holds more than text. */
  default?: (props: any) => any;
  /** Buttons. */
  actions?: (props: any) => any;
}>;
export declare const UiField: UiComponent<{
  /** The `id` of the control the label belongs to. */
  for?: string;
  /** The text that names it. */
  label?: string;
  /** A hint under the field. An error replaces it. */
  hint?: string;
  /** A message or a list. With one, the field turns red. */
  error?: string | readonly any[];
  /** It has to be filled in. */
  required?: boolean;
  /** The content is a group of controls, not one. */
  group?: boolean;
}, {
  /** The control. */
  default?: (props: any) => any;
  /** Something to the right of the hint, such as a counter. */
  foot?: (props: any) => any;
}>;
export declare const UiFileInput: UiComponent<{
  /** The `id` of the control. One is made up if it is missing. */
  id?: string;
  /** The text that names it. */
  label?: string;
  /** A hint under the field. An error replaces it. */
  hint?: string;
  /** A message or a list. With one, the field turns red. */
  error?: string | readonly any[];
  /** It has to be filled in. */
  required?: boolean;
  /** It cannot be used. */
  disabled?: boolean;
  /** The size. */
  size?: 'sm' | 'md' | 'lg';
  /** The file, or the list with `multiple`. */
  modelValue?: File | { name: string; size: number } | null | readonly (File | { name: string; size: number })[];
  /** It takes several; the value is a list. */
  multiple?: boolean;
  /** Allowed types, as in the browser: `.pdf,.xlsx,image/*`. Dropped files are checked too. */
  accept?: string;
  /** The largest size of each file, in bytes. */
  maxSize?: number;
  /** An example while it is empty. It does not replace the label. */
  placeholder?: string;
  /** The value changed. `v-model` uses it. */
  'onUpdate:modelValue'?: (value: any) => any;
}, {

}>;
export declare const UiFilters: UiComponent<{
  /** The filters are folded. */
  modelValue?: boolean | null;
  /** Whether it has the Search and Clear buttons. */
  buttons?: boolean;
  /** It waits for an answer and shows as busy. */
  loading?: boolean;
  /** The value changed. `v-model` uses it. */
  'onUpdate:modelValue'?: (value: any) => any;
  /** A search was asked for. */
  onSearch?: () => any;
  /** Clear was pressed. */
  onClear?: () => any;
}, {
  /** The fields. */
  default?: (props: any) => any;
  /** A second line of filters. */
  more?: (props: any) => any;
}>;
export declare const UiFooter: UiComponent<{
  /** The text. */
  text?: string;
  /** `{label, href}`; in the public navbar also `icon`, `active` and `children`. */
  links?: readonly UiLink[];
}, {
  /** The text, when it holds more than text. */
  default?: (props: any) => any;
}>;
export declare const UiFormGrid: UiComponent<{
  /** How many columns. On a phone it is always one. */
  columns?: number | string;
}, {
  /** The fields. `ui-span-2` … `ui-span-full` give them more columns. */
  default?: (props: any) => any;
}>;
export declare const UiFormRow: UiComponent<{

}, {
  /** The fields. */
  default?: (props: any) => any;
}>;
export declare const UiFormStatus: UiComponent<{
  /** There are unsaved changes. */
  dirty?: boolean;
}, {

}>;
export declare const UiIcon: UiComponent<{
  /** The name of the icon. */
  name?: string;
  /** Your own 24×24 SVG path, instead of a name. */
  path?: string;
  /** The size. */
  size?: '' | 'sm' | 'lg';
  /** What it means, when the icon stands alone. Without it, screen readers skip it. */
  title?: string;
}, {

}>;
export declare const UiInput: UiComponent<{
  /** The `id` of the control. One is made up if it is missing. */
  id?: string;
  /** The text that names it. */
  label?: string;
  /** A hint under the field. An error replaces it. */
  hint?: string;
  /** A message or a list. With one, the field turns red. */
  error?: string | readonly any[];
  /** It has to be filled in. */
  required?: boolean;
  /** It cannot be used. */
  disabled?: boolean;
  /** The size. */
  size?: 'sm' | 'md' | 'lg';
  /** The value, with `v-model`. */
  modelValue?: string | number | null;
  /** The browser’s `type`. `password` brings the button to see it. */
  type?: string;
  /** The name of an icon. */
  icon?: string;
  /** A fixed text before what is typed. */
  prefix?: string;
  /** A fixed text after what is typed. */
  suffix?: string;
  /** How many letters it takes. */
  maxlength?: string | number | null;
  /** Shows how many letters of `maxlength` are used. */
  counter?: boolean;
  /** The value changed. `v-model` uses it. */
  'onUpdate:modelValue'?: (value: any) => any;
}, {
  /** Something attached before the field. */
  before?: (props: any) => any;
  /** Something attached after it, such as a button. */
  after?: (props: any) => any;
}>;
export declare const UiLegend: UiComponent<{
  /** `{label, tone}`. */
  items: readonly { label: string; tone: UiTone }[];
}, {

}>;
export declare const UiList: UiComponent<{
  /** `{label, date, image, meta, href, icon, badge, tone}`. */
  items?: readonly any[];
  /** Each line can be pressed and says so with `select`; with no `href`, it is a button. */
  clickable?: boolean;
  /** A line was pressed, with `clickable`. Gives the item and the event. */
  onSelect?: (item: any, event: MouseEvent) => any;
}, {

}>;
export declare const UiLoading: UiComponent<{
  /** Whether it shows. */
  active?: boolean;
  /** In a line, inside its box. */
  inline?: boolean;
  /** The text. */
  text?: string;
}, {

}>;
export declare const UiLookup: UiComponent<{
  /** The `id` of the control. One is made up if it is missing. */
  id?: string;
  /** The text that names it. */
  label?: string;
  /** A hint under the field. An error replaces it. */
  hint?: string;
  /** A message or a list. With one, the field turns red. */
  error?: string | readonly any[];
  /** It has to be filled in. */
  required?: boolean;
  /** It cannot be used. */
  disabled?: boolean;
  /** The size. */
  size?: 'sm' | 'md' | 'lg';
  /** The whole chosen row, or `null`. */
  modelValue?: Record<string, any> | null;
  /** The title. */
  title?: string;
  /** An example while it is empty. It does not replace the label. */
  placeholder?: string;
  /** The example in the search field. */
  searchPlaceholder?: string;
  /** The columns: `{key, label, format, decimals, align, width, nowrap, fit, sortable, secondary, title}`. */
  columns: UiColumn[];
  /** The rows of the catalog, to search in the page. */
  items?: readonly any[];
  /** `(text) => Promise<{rows, total}>`: searches on the server. */
  search?: ((term: string) => Promise<{ rows: any[]; total?: number }>) | null;
  /** The key of the row shown as the code. */
  codeKey?: string;
  /** The key of the row shown as the name. */
  nameKey?: string;
  /** The key that tells rows apart, or a function that gives it. */
  rowKey?: string | ((row: any) => string | number);
  /** With a button to empty it. */
  clearable?: boolean;
  /** `(row) => boolean`: whether it can be neither chosen nor opened. */
  rowDisabled?: ((row: any) => boolean) | null;
  /** `(row) => tone`, or nothing. */
  rowTone?: ((row: any) => UiTone | "" | undefined) | null;
  /** Milliseconds without typing before it searches. */
  delay?: number;
  /** The value changed. `v-model` uses it. */
  'onUpdate:modelValue'?: (value: any) => any;
}, {
  /** More filters in the window. Gives `search`, to search again. */
  filters?: (props: any) => any;
}>;
export declare const UiMenuSearch: UiComponent<{
  /** `{label, module, href}`. */
  items?: readonly any[];
  /** A star on each option to keep it. */
  starred?: boolean;
  /** The `href` of the favorite options. */
  favorites?: readonly any[];
  /** An example while it is empty. It does not replace the label. */
  placeholder?: string;
  /** How many options it draws at once. */
  limit?: number;
  /** An option was chosen. Gives the option. */
  onSelect?: (item: any) => any;
  /** The star of an option was pressed. Gives the option. */
  onFavorite?: (item: any) => any;
}, {

}>;
export declare const UiModal: UiComponent<{
  /** It is open, with `v-model`. */
  modelValue?: boolean;
  /** The title. */
  title?: string;
  /** One line of explanation under the name. */
  description?: string;
  /** The name for a screen reader when no title or label is in sight. */
  ariaLabel?: string;
  /** The size. */
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  /** Only its own buttons close it. */
  persistent?: boolean;
  /** The value changed. `v-model` uses it. */
  'onUpdate:modelValue'?: (value: any) => any;
  /** It was closed. */
  onClose?: () => any;
}, {
  /** The content. Gives `close`. */
  default?: (props: any) => any;
  /** The title, when it holds more than text. */
  title?: (props: any) => any;
  /** Buttons that act on the whole window, to the right of the title. Gives `close`. */
  actions?: (props: any) => any;
  /** The buttons at the foot. Gives `close`. */
  footer?: (props: any) => any;
}>;
export declare const UiModuleCard: UiComponent<{
  /** The name in sight. */
  name: string;
  /** The text. */
  text?: string;
  /** Where the card leads. */
  href?: string;
  /** The name of an icon. */
  icon?: string;
  /** A picture instead of the icon. */
  image?: string;
  /** A count or a word in the corner. */
  badge?: string | number;
  /** The icon beside the text instead of above it. */
  row?: boolean;
  /** It cannot be used. */
  disabled?: boolean;
}, {

}>;
export declare const UiModuleNav: UiComponent<{
  /** The name of the app. */
  product?: string;
  /** The letter in the brand square. Without it, the first of the product. */
  mark?: string;
  /** Where "Home" leads. */
  homeHref?: string;
  /** The modules to change between: `{key, label, icon, href}`. */
  modules?: readonly { key: string; label: string; icon: string; href: string }[];
  /** The `key` of the module it is in. */
  module?: string;
  /** The entries of the module: `{label, href, children}`. */
  items?: readonly UiSidebarItem[];
  /** The `href` of the current page. */
  active?: string;
  /** The person: `{name, detail, photo, note}`. */
  user?: { name: string; detail?: string; photo?: string; note?: string } | null;
  /** Shows the search, which also opens with Ctrl+K. */
  searchable?: boolean;
  /** The version for inside another app: no brand, modules or user. */
  compact?: boolean;
  /** An option was pressed. Gives the option and the event, which can be stopped. */
  onNavigate?: (item: any, event: MouseEvent) => any;
  /** A search was asked for. */
  onSearch?: () => any;
  /** Sign out was pressed. */
  onLogout?: () => any;
}, {
  /** Before the user. */
  end?: (props: any) => any;
}>;
export declare const UiMoneyInput: UiComponent<{
  /** The `id` of the control. One is made up if it is missing. */
  id?: string;
  /** The text that names it. */
  label?: string;
  /** A hint under the field. An error replaces it. */
  hint?: string;
  /** A message or a list. With one, the field turns red. */
  error?: string | readonly any[];
  /** It has to be filled in. */
  required?: boolean;
  /** It cannot be used. */
  disabled?: boolean;
  /** The size. */
  size?: 'sm' | 'md' | 'lg';
  /** The number, or `null` when it is empty. */
  modelValue?: number | string | null;
  /** The sign of the currency. */
  symbol?: string;
  /** How many decimals it takes and writes. */
  decimals?: number;
  /** It takes negative values. */
  negative?: boolean;
  /** An example while it is empty. It does not replace the label. */
  placeholder?: string;
  /** The value changed. `v-model` uses it. */
  'onUpdate:modelValue'?: (value: any) => any;
}, {
  /** Something attached after it, such as a button. */
  after?: (props: any) => any;
}>;
export declare const UiNavbar: UiComponent<{
  /** The name of the app. */
  product?: string;
  /** The address of the logo. */
  logo?: string;
  /** Where "Home" leads. */
  homeHref?: string;
  /** The module it is in. */
  module?: string;
  /** The way to the page: texts or `{label, href}`. */
  trail?: readonly (string | UiLink)[];
  /** Shows the button that opens and closes the menu. */
  menuToggle?: boolean;
  /** Shows the help button. */
  help?: boolean;
  /** The entity: `{name, detail, logo, title}`. `title` is the whole name, when `name` is a short one. */
  entity?: { name: string; detail?: string; logo?: string; title?: string } | null;
  /** The person: `{name, detail, photo, note}`. */
  user?: { name: string; detail?: string; photo?: string; note?: string } | null;
  /** `{href}`: where to sign in. It shows while there is no `user`. */
  login?: { href: string } | null;
  /** The options on pressing the photo, like those of `UiDropdown`. */
  userMenu?: readonly UiMenuItem[];
  /** The menu button was pressed. */
  onToggleMenu?: () => any;
  /** Help was pressed. */
  onHelp?: () => any;
  /** An option of the person’s menu was chosen. Gives the option. */
  onUserMenu?: (item: any) => any;
}, {
  /** After the title. */
  start?: (props: any) => any;
  /** Before the entity. */
  actions?: (props: any) => any;
  /** At the end. */
  end?: (props: any) => any;
}>;
export declare const UiOptionCards: UiComponent<{
  /** The `id` of the control. One is made up if it is missing. */
  id?: string;
  /** The text that names it. */
  label?: string;
  /** A hint under the field. An error replaces it. */
  hint?: string;
  /** A message or a list. With one, the field turns red. */
  error?: string | readonly any[];
  /** It has to be filled in. */
  required?: boolean;
  /** It cannot be used. */
  disabled?: boolean;
  /** The size. */
  size?: 'sm' | 'md' | 'lg';
  /** Plain values or `{value, label, disabled}`. Cards, segments and the combobox also take `description`, `icon` or `count`. */
  options?: readonly (string | number | boolean | UiOption)[];
  /** The key of the value in each option. */
  valueKey?: string;
  /** The key of the text in each option. */
  labelKey?: string;
  /** The value, with `v-model`. */
  modelValue?: string | number | boolean | null;
  /** The name for a screen reader when no title or label is in sight. */
  ariaLabel?: string;
  /** The value changed. `v-model` uses it. */
  'onUpdate:modelValue'?: (value: any) => any;
}, {

}>;
export declare const UiPageTitle: UiComponent<{
  /** The title. */
  title: string;
  /** The text. */
  text?: string;
  /** There are unsaved changes. */
  dirty?: boolean;
  /** The name of an icon. */
  icon?: string;
}, {
  /** Buttons. */
  actions?: (props: any) => any;
}>;
export declare const UiPagination: UiComponent<{
  /** The current page, from 1. */
  page: number;
  /** How many pages there are. */
  pages: number;
  /** How many results there are on every page. */
  total?: number | null;
  /** How many rows per page. Without it the list does not show. */
  perPage?: number | null;
  /** The sizes to choose from. 0 is “all”. */
  perPageOptions?: readonly any[];
  /** Another page was asked for. Gives its number. */
  onChange?: (page: number) => any;
  /** The rows per page changed. Gives the number. */
  onPerPage?: (size: number) => any;
}, {

}>;
export declare const UiPanel: UiComponent<{
  /** The title. */
  title?: string;
  /** One line of explanation under the name. */
  description?: string;
  /** The name of an icon. */
  icon?: string;
  /** How many there are, next to the title. */
  count?: number | null;
  /** No padding, so a table reaches the edge. */
  flush?: boolean;
  /** With no white box. */
  plain?: boolean;
}, {
  /** The content. */
  default?: (props: any) => any;
  /** The title, when it holds more than text. */
  title?: (props: any) => any;
  /** Buttons. */
  actions?: (props: any) => any;
  /** The footer. */
  footer?: (props: any) => any;
}>;
export declare const UiPanels: UiComponent<{
  /** Only one panel, at full width. */
  single?: boolean;
}, {
  /** The two panels. */
  default?: (props: any) => any;
}>;
export declare const UiPaymentYears: UiComponent<{
  /** The years chosen. */
  modelValue?: readonly (string | number)[];
  /** `{year, detail, badge, disabled, total, lines}` and an amount for each column, by its `key`. Each of `lines` is `{label, detail, total}` and its amounts. `null` is "does not apply". */
  items: readonly UiPaymentYear[];
  /** The amounts before the total: `{key, label, sum}`. `sum: false` leaves it out of the sums. */
  columns?: readonly { key: string; label: string; sum?: boolean }[];
  /** What the total is called, "Total to pay" by default. */
  totalLabel?: string;
  /** How many decimals the amounts are written with. */
  decimals?: number;
  /** What is chosen cannot change, for example while the payment starts. */
  disabled?: boolean;
  /** The value changed. `v-model` uses it. */
  'onUpdate:modelValue'?: (value: any) => any;
}, {
  /** The name of each line of the detail. Gives `line` and `item`. */
  line?: (props: any) => any;
  /** The buttons under the total. Gives `total` and `selected`. */
  actions?: (props: any) => any;
}>;
export declare const UiPortal: UiComponent<{

}, {
  /** The content. */
  default?: (props: any) => any;
}>;
export declare const UiProgress: UiComponent<{
  /** The value. */
  value?: number;
  /** The total. */
  max?: number;
  /** The text that names it. */
  label?: string;
  /** Writes the percentage. */
  showValue?: boolean;
  /** The color, by what it means. */
  tone?: 'neutral' | 'primary' | 'success' | 'warning' | 'danger' | 'info';
}, {

}>;
export declare const UiPublicNavbar: UiComponent<{
  /** The name in sight. */
  name: string;
  /** The second line, smaller. */
  detail?: string;
  /** The address of the logo. */
  logo?: string;
  /** Where "Home" leads. */
  homeHref?: string;
  /** `{label, href}`; in the public navbar also `icon`, `active` and `children`. */
  links?: readonly UiLink[];
}, {
  /** The sign-in buttons. */
  default?: (props: any) => any;
}>;
export declare const UiRadioGroup: UiComponent<{
  /** The `id` of the control. One is made up if it is missing. */
  id?: string;
  /** The text that names it. */
  label?: string;
  /** A hint under the field. An error replaces it. */
  hint?: string;
  /** A message or a list. With one, the field turns red. */
  error?: string | readonly any[];
  /** It has to be filled in. */
  required?: boolean;
  /** It cannot be used. */
  disabled?: boolean;
  /** The size. */
  size?: 'sm' | 'md' | 'lg';
  /** Plain values or `{value, label, disabled}`. Cards, segments and the combobox also take `description`, `icon` or `count`. */
  options?: readonly (string | number | boolean | UiOption)[];
  /** The key of the value in each option. */
  valueKey?: string;
  /** The key of the text in each option. */
  labelKey?: string;
  /** The value, with `v-model`. */
  modelValue?: string | number | boolean | null;
  /** The `name` of the group in a form sent without JavaScript. */
  name?: string;
  /** In a line, inside its box. */
  inline?: boolean;
  /** The value changed. `v-model` uses it. */
  'onUpdate:modelValue'?: (value: any) => any;
}, {

}>;
export declare const UiRecordCard: UiComponent<{
  /** The title. */
  title: string;
  /** The number that identifies it. */
  code?: string;
  /** The name of an icon. */
  icon?: string;
  /** The data under the title: `[{icon, text}]`. */
  lines?: readonly { icon?: string; text: string }[];
  /** The last line, set apart: `{icon, text}`. */
  foot?: { icon?: string; text: string } | null;
  /** `{label, tone}`. */
  status?: { label: string; tone?: UiTone } | null;
  /** Turns it into a link. */
  href?: string;
  /** The card was pressed. Gives the event. */
  onOpen?: (event: MouseEvent) => any;
}, {

}>;
export declare const UiRotatingList: UiComponent<{
  /** The same as `UiList`: `{label, date, image, meta, href, icon, badge, tone}`. */
  items?: readonly any[];
  /** The most the frame can measure. The list only moves when it does not fit in it. */
  height?: string;
  /** Each line can be pressed and says so with `select`; with no `href`, it is a button. */
  clickable?: boolean;
  /** No border or background, for inside a panel. */
  bare?: boolean;
  /** The name for a screen reader when no title or label is in sight. */
  ariaLabel?: string;
  /** A line was pressed, with `clickable`. Gives the item and the event. */
  onSelect?: (item: any, event: MouseEvent) => any;
}, {

}>;
export declare const UiSegmented: UiComponent<{
  /** The `id` of the control. One is made up if it is missing. */
  id?: string;
  /** The text that names it. */
  label?: string;
  /** A hint under the field. An error replaces it. */
  hint?: string;
  /** A message or a list. With one, the field turns red. */
  error?: string | readonly any[];
  /** It has to be filled in. */
  required?: boolean;
  /** It cannot be used. */
  disabled?: boolean;
  /** The size. */
  size?: 'sm' | 'md' | 'lg';
  /** Plain values or `{value, label, disabled}`. Cards, segments and the combobox also take `description`, `icon` or `count`. */
  options?: readonly (string | number | boolean | UiOption)[];
  /** The key of the value in each option. */
  valueKey?: string;
  /** The key of the text in each option. */
  labelKey?: string;
  /** The value, with `v-model`. */
  modelValue?: string | number | boolean | null;
  /** The name for a screen reader when no title or label is in sight. */
  ariaLabel?: string;
  /** The value changed. `v-model` uses it. */
  'onUpdate:modelValue'?: (value: any) => any;
}, {

}>;
export declare const UiSelect: UiComponent<{
  /** The `id` of the control. One is made up if it is missing. */
  id?: string;
  /** The text that names it. */
  label?: string;
  /** A hint under the field. An error replaces it. */
  hint?: string;
  /** A message or a list. With one, the field turns red. */
  error?: string | readonly any[];
  /** It has to be filled in. */
  required?: boolean;
  /** It cannot be used. */
  disabled?: boolean;
  /** The size. */
  size?: 'sm' | 'md' | 'lg';
  /** Plain values or `{value, label, disabled}`. Cards, segments and the combobox also take `description`, `icon` or `count`. */
  options?: readonly (string | number | boolean | UiOption)[];
  /** The key of the value in each option. */
  valueKey?: string;
  /** The key of the text in each option. */
  labelKey?: string;
  /** The value, with `v-model`. */
  modelValue?: string | number | boolean | null;
  /** An example while it is empty. It does not replace the label. */
  placeholder?: string;
  /** The value changed. `v-model` uses it. */
  'onUpdate:modelValue'?: (value: any) => any;
}, {
  /** Your own `<option>` tags, instead of `options`. */
  default?: (props: any) => any;
}>;
export declare const UiSidebar: UiComponent<{
  /** `{label, href, icon, badge, badgeTitle, children}`, in as many levels as needed. `badgeTitle` says what the number counts: 3 pending. */
  items?: readonly UiSidebarItem[];
  /** The `href` of the current page: its branch opens and it is marked. */
  active?: string;
  /** The text that names it. */
  label?: string;
  /** An option was pressed. Gives the option and the event, which can be stopped. */
  onNavigate?: (item: any, event: MouseEvent) => any;
}, {
  /** Above the menu. */
  header?: (props: any) => any;
  /** Below the menu. */
  footer?: (props: any) => any;
}>;
export declare const UiSiteCard: UiComponent<{
  /** An icon of the library; for another one, the slot `icon`. */
  icon?: string;
  /** The title. */
  title: string;
  /** One or two sentences. */
  text?: string;
  /** Turns it into a link. */
  href?: string;
  /** Where the link opens. */
  target?: string;
}, {
  /** Something else, under the text. */
  default?: (props: any) => any;
  /** Another icon, such as the SVG of a catalog. */
  icon?: (props: any) => any;
}>;
export declare const UiSiteContact: UiComponent<{
  /** The title. */
  title: string;
  /** One or two sentences under the title. */
  text?: string;
  /** `{label, value, icon, href, target}`. */
  items?: readonly { label: string; value: string; icon?: string; href?: string; target?: string }[];
  /** It does not move when it appears. */
  still?: boolean;
}, {
  /** Buttons. */
  actions?: (props: any) => any;
  /** Another icon in each line. Gives `item`. */
  icon?: (props: any) => any;
}>;
export declare const UiSiteFigures: UiComponent<{
  /** `{value, label, prefix}`. */
  items?: readonly { value: string | number; label: string; prefix?: string }[];
}, {

}>;
export declare const UiSiteFloat: UiComponent<{
  /** Turns it into a link. */
  href: string;
  /** What it does. It shows under the mouse, and screen readers read it. */
  label: string;
  /** The name of an icon. */
  icon?: string;
}, {
  /** The logo of the service, instead of the icon. */
  default?: (props: any) => any;
}>;
export declare const UiSiteFooter: UiComponent<{
  /** Who it is; it also describes the logo. */
  name: string;
  /** The logo for a dark background. Without it, the name goes there. */
  logo?: string;
  /** Where "Home" leads. */
  homeHref?: string;
  /** A sentence under the logo. */
  text?: string;
  /** `{title, icon, items}`, and each item is `{label, href, target}`. */
  columns?: readonly { title: string; icon?: string; items: readonly { label: string; href?: string; target?: string }[] }[];
  /** The line of the rights. */
  legal?: string;
  /** `{label, href}`; in the public navbar also `icon`, `active` and `children`. */
  links?: readonly UiLink[];
}, {

}>;
export declare const UiSiteHero: UiComponent<{
  /** Two or three words above the title. */
  kicker?: string;
  /** The title; with parts that stand out, use the slot `title`. */
  title?: string;
  /** One or two sentences under the title. */
  text?: string;
  /** Short texts with a check, under the buttons. */
  points?: readonly string[];
}, {
  /** The title, with `<em>` on what stands out. */
  title?: (props: any) => any;
  /** Buttons. */
  actions?: (props: any) => any;
  /** What goes beside it. */
  default?: (props: any) => any;
}>;
export declare const UiSiteLogos: UiComponent<{
  /** `{name, image, href}`. `href` opens in another tab. */
  items?: readonly { id?: string | number; name: string; image?: string | null; href?: string }[];
  /** They go in a row that passes by itself when it does not fit. It stops under the mouse or with the keyboard. */
  moving?: boolean;
  /** The name for a screen reader when no title or label is in sight. */
  ariaLabel?: string;
}, {

}>;
export declare const UiSiteSection: UiComponent<{
  /** Two or three words above the title. */
  kicker?: string;
  /** The title. */
  title?: string;
  /** One or two sentences under the title. */
  text?: string;
  /** On the light green, to tell it from the ones around it. */
  soft?: boolean;
  /** The content goes beside the heading. */
  split?: boolean;
  /** Centers the heading. */
  centered?: boolean;
  /** Puts the content in a grid, with this many columns at most. */
  columns?: number;
  /** It does not move when it appears. */
  still?: boolean;
}, {
  /** The content. */
  default?: (props: any) => any;
  /** Buttons. */
  actions?: (props: any) => any;
}>;
export declare const UiSkeleton: UiComponent<{
  /** The width, in any CSS unit. */
  width?: string;
  /** The height, in any CSS unit. */
  height?: string;
}, {

}>;
export declare const UiSpinner: UiComponent<{
  /** The size. */
  size?: '' | 'lg';
  /** The text that names it. */
  label?: string;
}, {

}>;
export declare const UiStat: UiComponent<{
  /** The text that names it. */
  label: string;
  /** The value. */
  value?: string | number;
  /** A small fact under the figure. */
  note?: string;
  /** The color, by what it means. */
  tone?: 'neutral' | 'primary' | 'success' | 'warning' | 'danger' | 'info';
  /** How the value is written. */
  format?: 'money' | 'number' | 'date';
  /** How many decimals the value has. */
  decimals?: number;
}, {
  /** The figure, drawn by the page. */
  default?: (props: any) => any;
}>;
export declare const UiStatus: UiComponent<{
  /** The color, by what it means. */
  tone?: 'neutral' | 'primary' | 'success' | 'warning' | 'danger' | 'info';
  /** The text that names it. */
  label?: string;
  /** The color pulses: something is still going on. */
  pulse?: boolean;
}, {
  /** The text, when it holds more than text. */
  default?: (props: any) => any;
}>;
export declare const UiStatusToggle: UiComponent<{
  /** The value, with `v-model`. */
  modelValue?: boolean;
  /** The text when it is on. “Active” without it. */
  onLabel?: string;
  /** The text when it is off. “Inactive” without it. */
  offLabel?: string;
  /** The color when it is on. */
  onTone?: string;
  /** The color when it is off. */
  offTone?: string;
  /** What turning it off means. With it, it asks first. */
  askOff?: string;
  /** It cannot be used. */
  disabled?: boolean;
  /** The value changed. `v-model` uses it. */
  'onUpdate:modelValue'?: (value: any) => any;
}, {

}>;
export declare const UiStepForm: UiComponent<{
  /** The ones of `ui-steps`, with `text`: a line under the title of the step. */
  steps: readonly UiStep[];
  /** The step on screen, from 0. */
  current?: number;
  /** Each part of the step goes in its own `ui-panel`, and the totals and buttons in a card apart. */
  cards?: boolean;
  /** Whether the last step has the Save button. */
  savable?: boolean;
  /** It is being saved: the buttons wait. */
  saving?: boolean;
  /** Another text for the Save button. */
  saveText?: string;
  /** What the step lacks to be left, in red at the foot. */
  missing?: string;
  /** Another step was asked for. Gives its position, from 0; the page decides whether the current one can be left. */
  onGo?: (index: number) => any;
  /** Save was pressed on the last step. */
  onSave?: () => any;
}, {
  /** The fields of the step. Gives `step` and `index`. */
  default?: (props: any) => any;
  /** Buttons. */
  actions?: (props: any) => any;
  /** The totals and notices, to the left of the buttons. */
  footer?: (props: any) => any;
}>;
export declare const UiStepTitle: UiComponent<{
  /** The number of the step. */
  number?: number | string;
  /** The title. */
  title?: string;
}, {
  /** The text, when it holds more than text. */
  default?: (props: any) => any;
}>;
export declare const UiStepper: UiComponent<{
  /** The value, with `v-model`. */
  modelValue?: number;
  /** The lowest number. */
  min?: number;
  /** The highest number. */
  max?: number;
  /** The number the left arrow goes to; null turns it off. Without it, one less. */
  previous?: number | null;
  /** The number the right arrow goes to; null turns it off. Without it, one more. */
  next?: number | null;
  /** The text that names it. */
  label?: string;
  /** It can be read and copied, not changed. */
  readonly?: boolean;
  /** It cannot be used. */
  disabled?: boolean;
  /** The value changed. `v-model` uses it. */
  'onUpdate:modelValue'?: (value: any) => any;
}, {

}>;
export declare const UiSteps: UiComponent<{
  /** `{label, note, state}`. `state` is `done`, `current`, `pending` or `error`; without it `current` decides. */
  steps: readonly UiStep[];
  /** The current step, from 0. */
  current?: number;
  /** Each step is a button: it says so with `go` and the page decides whether it opens. */
  clickable?: boolean;
  /** Another step was asked for. Gives its position, from 0. */
  onGo?: (index: number) => any;
}, {

}>;
export declare const UiSummary: UiComponent<{
  /** `{label, value, format, decimals, strong}`. `strong` is the total; `format: "money"` writes it as an amount. */
  items?: readonly { label: string; value: string | number; format?: "money" | "number" | "date"; decimals?: number; strong?: boolean }[];
}, {

}>;
export declare const UiSwitch: UiComponent<{
  /** The value, with `v-model`. */
  modelValue?: boolean | null;
  /** The text that names it. */
  label?: string;
  /** It cannot be used. */
  disabled?: boolean;
  /** The value changed. `v-model` uses it. */
  'onUpdate:modelValue'?: (value: any) => any;
}, {
  /** The text, when it holds more than text. */
  default?: (props: any) => any;
}>;
export declare const UiTable: UiComponent<{
  /** The columns: `{key, label, format, decimals, align, width, nowrap, fit, sortable, secondary, title}`. */
  columns: UiColumn[];
  /** The rows. */
  rows?: readonly any[];
  /** The key that tells rows apart, or a function that gives it. */
  rowKey?: string | ((row: any) => string | number);
  /** The name of the table for a screen reader. */
  caption?: string;
  /** What it says when there are no rows. */
  empty?: string;
  /** It waits for an answer and shows as busy. */
  loading?: boolean;
  /** `{column: value}` for a row of totals that stays at the foot. */
  totals?: Record<string, any> | null;
  /** `{key, direction}` of the column it is sorted by. */
  sort?: UiSort | null;
  /** Sorts here the rows it has. Without it, the page or the server sorts. */
  clientSort?: boolean;
  /** A checkbox on each row. */
  selectable?: boolean;
  /** The keys of the selected rows. */
  selected?: readonly (string | number)[];
  /** A click, or Enter, chooses the row. */
  clickable?: boolean;
  /** A double click, or Enter, opens or edits the row. Rows carry no pencil button. */
  openable?: boolean;
  /** What the double click does, on resting the mouse on the row. Without it, “Double click to open”. */
  openText?: string;
  /** `(row) => boolean`: whether it can be neither chosen nor opened. */
  rowDisabled?: ((row: any) => boolean) | null;
  /** Each row ends with a button that takes it out. */
  removable?: boolean;
  /** What that button says to who uses a screen reader or rests the mouse on it. Without it, “Remove”. */
  removeText?: string;
  /** The key of the row that is open or was just seen. */
  current?: string | number | null;
  /** `(row) => tone`, or nothing. */
  rowTone?: ((row: any) => UiTone | "" | undefined) | null;
  /** The lines of each row, with the same columns, small under it: `(row) => [...]`. `null` is written as —. */
  details?: ((row: any) => readonly any[] | undefined) | null;
  /** Alternate rows. */
  striped?: boolean;
  /** Shorter rows. */
  dense?: boolean;
  /** Takes the height left on the page and scrolls inside. */
  fill?: boolean;
  /** No border or background, for inside a panel. */
  bare?: boolean;
  /** The height from which it scrolls inside. */
  maxHeight?: string;
  /** A click or Enter on a row. Gives the row. */
  onRowClick?: (row: any) => any;
  /** A double click or Enter on a row. Gives the row. */
  onOpen?: (row: any) => any;
  /** The button that takes the row out was pressed. Gives the row; the page takes it out. */
  onRemove?: (row: any) => any;
  /** A heading was pressed. Gives `{key, direction}`. */
  onSort?: (sort: UiSort) => any;
  /** The selection changed. Gives the list of keys. */
  onSelect?: (keys: (string | number)[]) => any;
  /** Scrolling comes near the last rows: the page can add more. */
  onEnd?: () => any;
}, {
  /** A cell of that column. Gives `row`, `value` and `index`. */
  [key: `cell-${string}`]: ((props: any) => any) | undefined;
  /** A cell of a detail line. Gives `row` and `value`. */
  [key: `detail-${string}`]: ((props: any) => any) | undefined;
  /** The heading of that column. Gives `column`. */
  [key: `head-${string}`]: ((props: any) => any) | undefined;
  /** What shows with no rows. */
  empty?: (props: any) => any;
  /** Your own `<tr>` rows at the foot. */
  foot?: (props: any) => any;
}>;
export declare const UiTabs: UiComponent<{
  /** The `key` of the open tab. */
  modelValue?: string;
  /** `{key, label, icon, count, error, disabled}`. */
  tabs: readonly UiTab[];
  /** The text that names it. */
  label?: string;
  /** Draws only the open tab. */
  lazy?: boolean;
  /** The value changed. `v-model` uses it. */
  'onUpdate:modelValue'?: (value: any) => any;
}, {
  /** The content of that tab. Gives `tab`. */
  [key: `panel-${string}`]: ((props: any) => any) | undefined;
}>;
export declare const UiTextarea: UiComponent<{
  /** The `id` of the control. One is made up if it is missing. */
  id?: string;
  /** The text that names it. */
  label?: string;
  /** A hint under the field. An error replaces it. */
  hint?: string;
  /** A message or a list. With one, the field turns red. */
  error?: string | readonly any[];
  /** It has to be filled in. */
  required?: boolean;
  /** It cannot be used. */
  disabled?: boolean;
  /** The size. */
  size?: 'sm' | 'md' | 'lg';
  /** The value, with `v-model`. */
  modelValue?: string | null;
  /** How many lines are in sight. */
  rows?: string | number;
  /** How many letters fit. It warns when over, without cutting. */
  max?: number;
  /** The value changed. `v-model` uses it. */
  'onUpdate:modelValue'?: (value: any) => any;
}, {

}>;
export declare const UiToaster: UiComponent<{

}, {

}>;
export declare const UiTotal: UiComponent<{
  /** The text that names it. */
  label: string;
  /** The value. */
  value?: string | number;
  /** How the value is written. */
  format?: string;
  /** How many decimals it is written with. */
  decimals?: number;
  /** A line under the value, such as the amount in words. */
  note?: string;
  /** Where it comes from: `{label, detail, value, href}`. `href` opens in another tab. */
  items?: readonly { label: string; detail?: string; value: string | number; href?: string }[];
}, {

}>;
export declare const UiToolbar: UiComponent<{
  /** The actions, in order: a known name (`"save"`) or `{key, label, icon, variant, href, loading, disabled, shortcut, items}`. `shortcut: "Alt+G"` presses the button from the keyboard; `items`, more actions, makes it a menu. */
  actions?: readonly (string | false | null | UiAction)[];
  /** The text that names it. */
  label?: string;
  /** An action was pressed. Gives its `key` and the event. */
  onAction?: (key: string, event: MouseEvent) => any;
}, {
  /** More buttons, after the actions. */
  default?: (props: any) => any;
  /** On the right, such as the menu search. */
  end?: (props: any) => any;
}>;
export declare const UiTooltip: UiComponent<{
  /** The text. */
  text?: string;
  /** The side it comes from. */
  side?: 'top' | 'bottom';
}, {
  /** What it points at. */
  default?: (props: any) => any;
}>;
export declare const UiTree: UiComponent<{
  /** `{id, code, label, children}`. With `lazy: true` it shows the arrow before its children load. */
  nodes?: readonly UiTreeNode[];
  /** The key that tells nodes apart. */
  nodeKey?: string;
  /** The keys of the open nodes. */
  expanded?: readonly any[];
  /** The key of the selected node. */
  selected?: string | number | null;
  /** The level it starts at. The tree uses it inside. */
  level?: number;
  /** A node was opened or closed. Gives the node. */
  onToggle?: (node: any) => any;
  /** A node was chosen. Gives the node. */
  onSelect?: (item: any) => any;
}, {
  /** How each node looks. Gives `node`. */
  node?: (props: any) => any;
}>;
export declare const UiAppFrame: UiComponent<{
  /** What the server gives: `{logo, home, module, menu, trail, entity, user, login, links, version, notice}`. With `menu: null` only the bar shows; with `user: null` the session is closed and `login` says where to sign in. `notice`, `{tone, message, title, details, dismissible}`, is a notice of one line in the bar; a click opens a window with `details`. */
  frame: UiFrame;
  /** Whether the menu starts folded. After that the frame keeps it and tells with `@fold`. */
  folded?: boolean;
  /** A function that promises the help of the module: `{status, title, url, articles, message}`. Without it the help button does not show. */
  readHelp?: (() => Promise<UiFrameHelp>) | null;
  /** Only the bar and the menu, for a page that is not inside. `stylebook.frame.js` sets it. */
  detached?: boolean;
  /** The menu was folded or opened. Gives whether it is folded. */
  onFold?: (isFolded: boolean) => any;
  /** The notice of the bar was closed. The frame hides it; the app remembers that it was closed. */
  onCloseNotice?: () => any;
}, {
  /** The page. */
  default?: (props: any) => any;
  /** The actions of the screen. */
  toolbar?: (props: any) => any;
}, UiFrameHandle>;
export declare const UiAppLayout: UiComponent<{
  /** The menu is folded. Without it, the frame keeps it by itself. */
  modelValue?: boolean | null;
  /** With no white box. */
  plain?: boolean;
  /** The menu takes the whole height and the bar goes beside it, as in the admin panel. */
  tall?: boolean;
  /** Only the bar, fixed at the top, and the menu, as tall as its box. The page is beside them and not inside. */
  detached?: boolean;
  /** The name under which this browser remembers if the menu is folded. */
  storageKey?: string;
  /** The value changed. `v-model` uses it. */
  'onUpdate:modelValue'?: (value: any) => any;
}, {
  /** The page. */
  default?: (props: any) => any;
  /** The top bar. Gives `toggle`. */
  navbar?: (props: any) => any;
  /** The sidebar. */
  sidebar?: (props: any) => any;
  /** The actions of the screen. */
  toolbar?: (props: any) => any;
}>;
export declare const UiAuthPage: UiComponent<{
  /** The title. */
  title: string;
  /** A short line above the title. */
  kicker?: string;
  /** The address of the logo. */
  logo?: string;
  /** What the logo says, for those who cannot see it. */
  logoAlt?: string;
  /** A sentence under the title. */
  lead?: string;
  /** Why the sign-in failed. */
  error?: string;
  /** The name of the first field: User, Email, Document. */
  userLabel?: string;
  /** A small line at the foot. */
  foot?: string;
  /** It waits for an answer and shows as busy. */
  loading?: boolean;
  /** The form was sent. Gives `{user, password}`. */
  onSubmit?: (form: { user: string; password: string }) => any;
}, {
  /** Another form or sign-in button. */
  default?: (props: any) => any;
  /** Links under the form. */
  links?: (props: any) => any;
}>;
export declare const UiFormPage: UiComponent<{
  /** The title. */
  title: string;
  /** The text. */
  text?: string;
  /** The name of an icon. */
  icon?: string;
  /** There are unsaved changes. */
  dirty?: boolean;
  /** Which document it is: Request, Certificate. */
  label?: string;
  /** The number of the document. Without it there are no arrows. */
  number?: number | null;
  /** The last number that exists. */
  lastNumber?: number;
  /** The number the left arrow goes to; null turns it off. Without it, one less. */
  previous?: number | null;
  /** The number the right arrow goes to; null turns it off. Without it, one more. */
  next?: number | null;
  /** The status: `{label, tone}`. It colors the line on top. */
  status?: { label: string; tone?: UiTone } | null;
  /** The data that identifies it: `[{label, value}]`. */
  data?: readonly { label: string; value?: unknown; format?: "money" | "number" | "date"; decimals?: number; wide?: boolean; tone?: UiTone; key?: string }[];
  /** A line that explains what can be done. */
  note?: string;
  /** The tone of that note. */
  noteTone?: 'neutral' | 'primary' | 'success' | 'warning' | 'danger' | 'info';
  /** The form was sent. */
  onSubmit?: () => any;
  /** Another document was asked for. Gives its number. */
  onGo?: (number: number) => any;
}, {
  /** Buttons. */
  actions?: (props: any) => any;
  /** One item of the document card, by its `key`. */
  [key: `data-${string}`]: ((props: any) => any) | undefined;
  /** The panels of the form. */
  default?: (props: any) => any;
  /** The note, when it holds more than text. */
  note?: (props: any) => any;
  /** Above the panels. */
  top?: (props: any) => any;
  /** The summary, on the right. */
  aside?: (props: any) => any;
  /** At full width, below the panels. */
  bottom?: (props: any) => any;
  /** The buttons, always in sight. */
  footer?: (props: any) => any;
}>;
export declare const UiHomePage: UiComponent<{
  /** The cards: the props of `UiModuleCard`. */
  modules?: readonly any[];
  /** `{title, icon, items, empty, href, more, limit, rotate}`. With `rotate`, the list rotates: it shows every item, or the ones of `limit`. */
  panels?: readonly any[];
}, {
  /** More panels. */
  default?: (props: any) => any;
  /** Above the modules. */
  top?: (props: any) => any;
}>;
export declare const UiMessagePage: UiComponent<{
  /** The error code, in large type: 404, 403. */
  code?: string | number;
  /** The title. */
  title: string;
  /** The text. */
  text?: string;
  /** Where "Home" leads. */
  homeHref?: string;
  /** In a line, inside its box. */
  inline?: boolean;
}, {
  /** The text, when it holds more than text. */
  default?: (props: any) => any;
  /** Buttons. */
  actions?: (props: any) => any;
}>;
export declare const UiPortalPage: UiComponent<{
  /** A short line above the title. */
  kicker?: string;
  /** The title. */
  title?: string;
  /** A sentence under the title. */
  lead?: string;
}, {
  /** The content. */
  default?: (props: any) => any;
  /** The public navbar. */
  navbar?: (props: any) => any;
  /** Under the title, in the colored band. */
  hero?: (props: any) => any;
  /** The footer. */
  footer?: (props: any) => any;
}>;
export declare const UiSearchPage: UiComponent<{
  /** The title. */
  title?: string;
  /** The name of an icon. */
  icon?: string;
  /** It waits for an answer and shows as busy. */
  loading?: boolean;
  /** The statuses and how many there are: `{value, label, count}`. */
  statuses?: readonly UiOption[];
  /** The `value` of the chosen status. */
  status?: string | number;
  /** What the colors mean: `{label, tone}`. */
  legend?: readonly { label: string; tone: UiTone }[];
  /** The heading of the results. Without it, it says how many there are. */
  resultsTitle?: string;
  /** How many results there are on every page. */
  total?: number | null;
  /** The columns: `{key, label, format, decimals, align, width, nowrap, fit, sortable, secondary, title}`. */
  columns?: UiColumn[];
  /** The rows. */
  rows?: readonly any[];
  /** The key that tells rows apart, or a function that gives it. */
  rowKey?: string | ((row: any) => string | number);
  /** `(row) => tone`, or nothing. */
  rowTone?: ((row: any) => UiTone | "" | undefined) | null;
  /** The key of the row that is open or was just seen. */
  current?: string | number | null;
  /** A double click, or Enter, opens or edits the row. Rows carry no pencil button. */
  openable?: boolean;
  /** Shorter rows. */
  dense?: boolean;
  /** `{key, direction}` of the column it is sorted by. */
  sort?: UiSort | null;
  /** `{column: value}` for a row of totals that stays at the foot. */
  totals?: Record<string, any> | null;
  /** What it says when there are no rows. */
  empty?: string;
  /** The current page, from 1. */
  page?: number;
  /** How many pages there are. */
  pages?: number;
  /** How many rows per page. Without it the list does not show. */
  perPage?: number | null;
  /** The sizes to choose from. 0 is “all”. */
  perPageOptions?: readonly any[];
  /** A search was asked for. */
  onSearch?: () => any;
  /** Clear was pressed. */
  onClear?: () => any;
  /** Another status was chosen. Gives its `value`. */
  onStatus?: (value: any) => any;
  /** A heading was pressed. Gives `{key, direction}`. */
  onSort?: (sort: UiSort) => any;
  /** A double click or Enter on a row. Gives the row. */
  onOpen?: (row: any) => any;
  /** Scrolling comes near the last rows: the page can add more. */
  onEnd?: () => any;
  /** Another page was asked for. Gives its number. */
  onPage?: (page: number) => any;
  /** The rows per page changed. Gives the number. */
  onPerPage?: (size: number) => any;
}, {
  /** Buttons. */
  actions?: (props: any) => any;
  /** The fields of the filters. */
  filters?: (props: any) => any;
  /** A second line of filters. */
  'more-filters'?: (props: any) => any;
  /** An alert above the filters. */
  note?: (props: any) => any;
  /** To the right of the heading of the results. */
  summary?: (props: any) => any;
  /** The results, instead of the table. */
  results?: (props: any) => any;
  /** A cell, as in `UiTable`. */
  [key: `cell-${string}`]: ((props: any) => any) | undefined;
}>;
/* The names in every template, once the app uses the plugin: app.use(Stylebook). */
declare module 'vue' {
  interface GlobalComponents {
    UiAlert: typeof UiAlert;
    UiAvatar: typeof UiAvatar;
    UiBadge: typeof UiBadge;
    UiBreadcrumb: typeof UiBreadcrumb;
    UiButton: typeof UiButton;
    UiButtonGroup: typeof UiButtonGroup;
    UiCalendar: typeof UiCalendar;
    UiCheckbox: typeof UiCheckbox;
    UiChecklist: typeof UiChecklist;
    UiCombobox: typeof UiCombobox;
    UiConfirm: typeof UiConfirm;
    UiConfirmButton: typeof UiConfirmButton;
    UiDateInput: typeof UiDateInput;
    UiDateRange: typeof UiDateRange;
    UiDetails: typeof UiDetails;
    UiDocumentCard: typeof UiDocumentCard;
    UiDrawer: typeof UiDrawer;
    UiDropdown: typeof UiDropdown;
    UiEmpty: typeof UiEmpty;
    UiField: typeof UiField;
    UiFileInput: typeof UiFileInput;
    UiFilters: typeof UiFilters;
    UiFooter: typeof UiFooter;
    UiFormGrid: typeof UiFormGrid;
    UiFormRow: typeof UiFormRow;
    UiFormStatus: typeof UiFormStatus;
    UiIcon: typeof UiIcon;
    UiInput: typeof UiInput;
    UiLegend: typeof UiLegend;
    UiList: typeof UiList;
    UiLoading: typeof UiLoading;
    UiLookup: typeof UiLookup;
    UiMenuSearch: typeof UiMenuSearch;
    UiModal: typeof UiModal;
    UiModuleCard: typeof UiModuleCard;
    UiModuleNav: typeof UiModuleNav;
    UiMoneyInput: typeof UiMoneyInput;
    UiNavbar: typeof UiNavbar;
    UiOptionCards: typeof UiOptionCards;
    UiPageTitle: typeof UiPageTitle;
    UiPagination: typeof UiPagination;
    UiPanel: typeof UiPanel;
    UiPanels: typeof UiPanels;
    UiPaymentYears: typeof UiPaymentYears;
    UiPortal: typeof UiPortal;
    UiProgress: typeof UiProgress;
    UiPublicNavbar: typeof UiPublicNavbar;
    UiRadioGroup: typeof UiRadioGroup;
    UiRecordCard: typeof UiRecordCard;
    UiRotatingList: typeof UiRotatingList;
    UiSegmented: typeof UiSegmented;
    UiSelect: typeof UiSelect;
    UiSidebar: typeof UiSidebar;
    UiSiteCard: typeof UiSiteCard;
    UiSiteContact: typeof UiSiteContact;
    UiSiteFigures: typeof UiSiteFigures;
    UiSiteFloat: typeof UiSiteFloat;
    UiSiteFooter: typeof UiSiteFooter;
    UiSiteHero: typeof UiSiteHero;
    UiSiteLogos: typeof UiSiteLogos;
    UiSiteSection: typeof UiSiteSection;
    UiSkeleton: typeof UiSkeleton;
    UiSpinner: typeof UiSpinner;
    UiStat: typeof UiStat;
    UiStatus: typeof UiStatus;
    UiStatusToggle: typeof UiStatusToggle;
    UiStepForm: typeof UiStepForm;
    UiStepTitle: typeof UiStepTitle;
    UiStepper: typeof UiStepper;
    UiSteps: typeof UiSteps;
    UiSummary: typeof UiSummary;
    UiSwitch: typeof UiSwitch;
    UiTable: typeof UiTable;
    UiTabs: typeof UiTabs;
    UiTextarea: typeof UiTextarea;
    UiToaster: typeof UiToaster;
    UiTotal: typeof UiTotal;
    UiToolbar: typeof UiToolbar;
    UiTooltip: typeof UiTooltip;
    UiTree: typeof UiTree;
    UiAppFrame: typeof UiAppFrame;
    UiAppLayout: typeof UiAppLayout;
    UiAuthPage: typeof UiAuthPage;
    UiFormPage: typeof UiFormPage;
    UiHomePage: typeof UiHomePage;
    UiMessagePage: typeof UiMessagePage;
    UiPortalPage: typeof UiPortalPage;
    UiSearchPage: typeof UiSearchPage;
  }
  interface ComponentCustomProperties {
    $ui: { toast: typeof toast; confirm: typeof confirm; alert: typeof alert };
  }
}
