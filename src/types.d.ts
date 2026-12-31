/* The start of dist/index.d.ts, written by hand. The components follow, written by scripts/build-types.mjs. */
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
