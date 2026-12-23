import { reactive } from 'vue';
import { paths } from './paths.js';

export const icons = reactive({ ...paths });

/** Adds icons, or replaces them: registerIcons({ predial: 'M…' }). */
export function registerIcons(more) {
  Object.assign(icons, more);
}

export const iconNames = Object.keys(paths);
