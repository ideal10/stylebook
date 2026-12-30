/*
 * The texts the components write by themselves. Spanish is the default: it
 * is the language of Ideal 10's interfaces.
 */
import { reactive, shallowRef } from 'vue';

export const es = {
  required: 'obligatorio',
  close: 'Cerrar',
  cancel: 'Cancelar',
  accept: 'Aceptar',
  confirm: 'Confirmar',
  understood: 'Entendido',
  loading: 'Cargando…',
  brand: 'IDEAL 10',
  search: 'Buscar',
  clear: 'Limpiar',
  remove: 'Quitar',
  active: 'Activo',
  inactive: 'Inactivo',
  done: 'Listo',
  notDone: 'Falta',
  changeTo: (state) => `Cambiar a ${state}`,
  askChange: (state) => `¿Cambiar a ${state}?`,
  select: 'Seleccione',
  all: 'Todos',
  selected: (count) => `${count} seleccionados`,
  noResults: 'No se encontraron resultados',
  narrowSearch: (shown, total) => `Se muestran ${shown} de ${total}. Precise la búsqueda.`,
  selectAll: 'Seleccionar todo',
  selectRow: 'Seleccionar fila',
  previous: 'Anterior',
  next: 'Siguiente',
  first: 'Primera página',
  last: 'Última página',
  page: (page, pages) => `Página ${page} de ${pages}`,
  goToPage: (page) => `Ir a la página ${page}`,
  results: (total) => (total === 1 ? '1 resultado' : `${total} resultados`),
  perPage: 'Por página',
  pagination: 'Paginación',
  status: 'Estado',
  from: 'Fecha inicial',
  to: 'Fecha final',
  dateFormat: 'dd/mm/aaaa',
  openCalendar: 'Abrir calendario',
  calendar: 'Calendario',
  yesterday: 'Ayer',
  today: 'Hoy',
  previousMonth: 'Mes anterior',
  nextMonth: 'Mes siguiente',
  previousYear: 'Año anterior',
  nextYear: 'Año siguiente',
  previousYears: 'Años anteriores',
  nextYears: 'Años siguientes',
  pickMonth: 'Elegir el mes',
  pickYear: 'Elegir el año',
  dateIncomplete: 'La fecha está incompleta.',
  dateUnknown: 'Esa fecha no existe.',
  dateMax: (date) => `Debe ser hasta el ${date}.`,
  dateMin: (date) => `Debe ser desde el ${date}.`,
  months: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
  weekdays: ['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sa', 'Do'],
  number: 'Número',
  goToNumber: 'Escriba otro número y pulse Enter para abrirlo',
  lookupEmpty: 'Clic para buscar',
  lookupLocked: 'Sin registrar',
  lookupHint: 'Clic en una fila para escogerla',
  lookupPlaceholder: 'Código o nombre, en cualquier orden',
  chosen: 'Elegido',
  file: 'Escoja un archivo o suéltelo aquí',
  files: 'Escoja los archivos o suéltelos aquí',
  fileTooLarge: (name, max) => `${name} pesa más de ${max}.`,
  fileType: (name) => `${name} no es de un tipo permitido.`,
  showPassword: 'Mostrar la contraseña',
  hidePassword: 'Ocultar la contraseña',
  menu: 'Menú',
  more: 'Más',
  modules: 'Módulos',
  homeAll: 'Inicio general',
  goTo: 'Ir a…',
  signOut: 'Cerrar sesión',
  toggleMenu: 'Mostrar u ocultar el menú',
  toggleFilters: 'Mostrar u ocultar los filtros',
  toggleDocument: 'Mostrar u ocultar los datos del documento',
  myAccount: 'Mi cuenta',
  help: 'Ayuda',
  home: 'Inicio',
  menuSearch: 'Buscar en el menú',
  favorite: 'Agregar o quitar de favoritos',
  unsaved: 'Cambios sin guardar',
  document: 'Documento',
  openRow: 'Doble clic para abrir',
  back: 'Volver',
  signIn: 'Ingresar',
  user: 'Usuario',
  password: 'Contraseña',
  actions: {
    new: 'Nuevo',
    save: 'Guardar',
    search: 'Buscar',
    upload: 'Cargar',
    edit: 'Editar',
    void: 'Anular',
    delete: 'Eliminar',
    toggle: 'Activar/Desactivar',
    mirror: 'Reflejar',
    window: 'Nueva ventana',
    duplicate: 'Duplicar ventana',
    print: 'Imprimir',
    export: 'Exportar',
    pdf: 'Exportar PDF',
    excel: 'Exportar Excel',
    csv: 'Exportar a CSV',
    refresh: 'Actualizar',
    back: 'Atrás',
  },
};

export const en = {
  required: 'required',
  close: 'Close',
  cancel: 'Cancel',
  accept: 'OK',
  confirm: 'Confirm',
  understood: 'Got it',
  loading: 'Loading…',
  brand: 'IDEAL 10',
  search: 'Search',
  clear: 'Clear',
  remove: 'Remove',
  active: 'Active',
  inactive: 'Inactive',
  done: 'Done',
  notDone: 'Missing',
  changeTo: (state) => `Change to ${state}`,
  askChange: (state) => `Change to ${state}?`,
  select: 'Select',
  all: 'All',
  selected: (count) => `${count} selected`,
  noResults: 'No results found',
  narrowSearch: (shown, total) => `Showing ${shown} of ${total}. Narrow the search.`,
  selectAll: 'Select all',
  selectRow: 'Select row',
  previous: 'Previous',
  next: 'Next',
  first: 'First page',
  last: 'Last page',
  page: (page, pages) => `Page ${page} of ${pages}`,
  goToPage: (page) => `Go to page ${page}`,
  results: (total) => (total === 1 ? '1 result' : `${total} results`),
  perPage: 'Per page',
  pagination: 'Pagination',
  status: 'Status',
  from: 'From',
  to: 'To',
  dateFormat: 'dd/mm/yyyy',
  openCalendar: 'Open calendar',
  calendar: 'Calendar',
  yesterday: 'Yesterday',
  today: 'Today',
  previousMonth: 'Previous month',
  nextMonth: 'Next month',
  previousYear: 'Previous year',
  nextYear: 'Next year',
  previousYears: 'Earlier years',
  nextYears: 'Later years',
  pickMonth: 'Choose the month',
  pickYear: 'Choose the year',
  dateIncomplete: 'The date is incomplete.',
  dateUnknown: 'That date does not exist.',
  dateMax: (date) => `It must be ${date} or earlier.`,
  dateMin: (date) => `It must be ${date} or later.`,
  months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  weekdays: ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'],
  number: 'Number',
  goToNumber: 'Type another number and press Enter to open it',
  lookupEmpty: 'Click to search',
  lookupLocked: 'Not set',
  lookupHint: 'Click a row to choose it',
  lookupPlaceholder: 'Code or name, in any order',
  chosen: 'Chosen',
  file: 'Choose a file or drop it here',
  files: 'Choose files or drop them here',
  fileTooLarge: (name, max) => `${name} is larger than ${max}.`,
  fileType: (name) => `${name} is not an allowed type.`,
  showPassword: 'Show password',
  hidePassword: 'Hide password',
  menu: 'Menu',
  more: 'More',
  modules: 'Modules',
  homeAll: 'General home',
  goTo: 'Go to…',
  signOut: 'Sign out',
  toggleMenu: 'Show or hide the menu',
  toggleFilters: 'Show or hide the filters',
  toggleDocument: 'Show or hide the data of the document',
  myAccount: 'My account',
  help: 'Help',
  home: 'Home',
  menuSearch: 'Search the menu',
  favorite: 'Add to or remove from favorites',
  unsaved: 'Unsaved changes',
  document: 'Document',
  openRow: 'Double click to open',
  back: 'Back',
  signIn: 'Sign in',
  user: 'User',
  password: 'Password',
  actions: {
    new: 'New',
    save: 'Save',
    search: 'Search',
    upload: 'Upload',
    edit: 'Edit',
    void: 'Void',
    delete: 'Delete',
    toggle: 'Enable/Disable',
    mirror: 'Mirror',
    window: 'New window',
    duplicate: 'Duplicate window',
    print: 'Print',
    export: 'Export',
    pdf: 'Export PDF',
    excel: 'Export Excel',
    csv: 'Export CSV',
    refresh: 'Refresh',
    back: 'Back',
  },
};

const settings = reactive({ texts: es, thousands: ',' });
const link = shallowRef(null);

/**
 * @param {{locale?: 'es' | 'en' | object, thousands?: ',' | '.', numberLocale?: string, linkComponent?: object}} options
 *   locale: a built-in language, or an object with the texts to replace.
 *   thousands: what the user chose to separate thousands, ',' (1,234.50) or
 *   '.' (1.234,50), where amounts are shown and where they are typed. It can
 *   change with the page open.
 *   numberLocale: the setting before `thousands`: 'es-CO' is '.', 'en-US' is ','.
 *   linkComponent: what draws the links inside the app, such as Inertia's
 *   Link. It gets `href`, like an <a>.
 */
export function configure({ locale, thousands, numberLocale, linkComponent } = {}) {
  if (locale === 'es' || locale === 'en') {
    settings.texts = locale === 'es' ? es : en;
  } else if (locale) {
    settings.texts = { ...settings.texts, ...locale, actions: { ...settings.texts.actions, ...(locale.actions || {}) } };
  }
  if (thousands === ',' || thousands === '.') {
    settings.thousands = thousands;
  } else if (numberLocale) {
    settings.thousands = (1234567).toLocaleString(numberLocale).includes('.') ? '.' : ',';
  }
  if (linkComponent !== undefined) {
    link.value = linkComponent;
  }
}

/** The element for a link: the app's own component, or <a> (always <a> for another tab). */
export const linkTag = (target) => (link.value && !target ? link.value : 'a');

/** The text for a key ('search', 'actions.save'), with its arguments if it takes any. */
export function t(key, ...args) {
  const text = key.split('.').reduce((node, part) => (node ? node[part] : undefined), settings.texts);
  return typeof text === 'function' ? text(...args) : text;
}

/** What the user reads and types amounts with. */
export const separators = () => (settings.thousands === '.' ? { thousands: '.', decimal: ',' } : { thousands: ',', decimal: '.' });
