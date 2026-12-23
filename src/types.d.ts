/* The start of dist/index.d.ts, written by hand. The components follow, written by scripts/build-types.mjs. */
import type { AllowedComponentProps, App, Component, Plugin, VNodeProps } from 'vue';

export type UiTone = 'neutral' | 'primary' | 'success' | 'warning' | 'danger' | 'info';
export interface UiOption { value?: any; label?: string; description?: string; disabled?: boolean; icon?: string; count?: number; [key: string]: any }
export interface UiLink { label: string; href?: string; target?: string; active?: boolean }
export interface UiMenuItem { label?: string; icon?: string; href?: string; target?: string; danger?: boolean; disabled?: boolean; divider?: boolean; [key: string]: any }
export interface UiSidebarItem { label: string; href?: string; icon?: string; badge?: string | number; target?: string; active?: boolean; key?: string; children?: UiSidebarItem[] }
export interface UiTreeNode { label?: string; code?: string; lazy?: boolean; children?: UiTreeNode[]; [key: string]: any }
export interface UiTab { key: string; label: string; icon?: string; count?: number; error?: boolean; disabled?: boolean }
export interface UiStep { label: string; note?: string; state?: 'done' | 'current' | 'pending' | 'error' }
export interface UiSort { key: string; direction: 'asc' | 'desc' }
export interface UiAction { key: string; label?: string; icon?: string; variant?: string; href?: string; target?: string; title?: string; loading?: boolean; disabled?: boolean }
export interface UiColumn {
  key: string;
  label?: string;
  format?: 'money' | 'number' | 'date' | ((value: any, row: any) => string);
  align?: 'right' | 'center' | 'left';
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
  /** How amounts are written: 'en-US' gives 1,234.50. */
  numberLocale?: string;
  /** What draws the links inside the app, such as Inertia's Link. */
  linkComponent?: Component | null;
}
export declare function configure(options?: StylebookOptions): void;
export declare function t(key: string, ...args: any[]): any;

export declare function formatMoney(value: number | string | null | undefined, decimals?: number): string;
export declare function formatNumber(value: number | string | null | undefined, decimals?: number): string;
export declare function parseNumber(text: string | number | null | undefined): number;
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

type UiComponent<Props, Slots> = new () => { $props: Props & VNodeProps & AllowedComponentProps; $slots: Slots };
