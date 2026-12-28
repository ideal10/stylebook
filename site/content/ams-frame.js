/*
 * What the proposals for AMS share: its real menu, the frame, and the three
 * screens that repeat: a search, a catalog edited in a window and a record.
 * People, entities and numbers are made up.
 */
import { screen } from './screens-shared.js';

/* ---- Menus --------------------------------------------------------------------------------- */
const link = (label, href) => ({ label, href: `#${href}` });
const modules = (L) => [
  { key: 'treasury', label: L('Tesorería', 'Treasury'), icon: 'building', href: '#treasury' },
  { key: 'people', label: L('Recursos humanos', 'Human resources'), icon: 'users', href: '#people' },
  { key: 'mipg', label: L('Herramientas MIPG', 'MIPG tools'), icon: 'tasks', href: '#mipg' },
  { key: 'admin', label: L('Administración', 'Administration'), icon: 'shield', href: '#admin' },
];
const menus = {
  '': () => [],
  treasury: (L) => [
    link(L('Inicio', 'Home'), 'treasury'), link(L('Predios', 'Properties'), 'properties'),
    { label: L('Documentos', 'Documents'), children: [link(L('Facturas', 'Invoices'), 'invoices'), link(L('Estados de cuenta', 'Account statements'), 'statements'), link(L('Paz y salvos', 'Clearance certificates'), 'clearance'), link(L('Facturas autorizadas', 'Authorized invoices'), 'authorized'), link(L('Facturas persuasivas', 'Reminder invoices'), 'persuasive'), link(L('Acuerdos de pago', 'Payment agreements'), 'agreements'), link(L('Cuotas pagadas en línea', 'Installments paid online'), 'installments')] },
    { label: L('Actos administrativos', 'Administrative acts'), children: [link(L('Prescripciones', 'Forgiveness'), 'forgiveness'), link(L('Exoneraciones y exentos', 'Exemptions'), 'exemptions'), link(L('Mutaciones prediales', 'Property mutations'), 'mutations')] },
    { label: L('Industria y comercio', 'Business tax'), children: [link(L('Declaraciones', 'Returns'), 'ica'), link(L('Contribuyentes (RIT)', 'Taxpayers'), 'ica-taxpayers'), link(L('Transferencias SIMPLE', 'SIMPLE transfers'), 'ica-simple'), link(L('Solicitudes del portal', 'Portal requests'), 'ica-portal'), link(L('Reportes', 'Reports'), 'ica-reports'), link(L('Parámetros', 'Settings'), 'ica-settings')] },
    { label: L('Procesos', 'Processes'), children: [link(L('Facturación masiva', 'Bulk invoicing'), 'bulk-invoices'), link(L('Cartera', 'Bulk statements'), 'bulk-statements'), link(L('Importación de predios', 'Property imports'), 'imports'), link(L('Notificaciones', 'Notices'), 'notices'), link(L('Contabilización en Financiero', 'Posting to Financiero'), 'postings'), link(L('Cuentas de contribuyentes', 'Taxpayer accounts'), 'accounts')] },
    { label: L('Parametrización', 'Settings'), children: [link(L('Estatutos', 'Statutes'), 'statutes'), link(L('Conceptos y tarifas', 'Concepts and rates'), 'concepts'), link(L('Filtros de tarifa', 'Rate filters'), 'filters'), link(L('Topes de tarifa', 'Rate caps'), 'caps'), link(L('Destinos económicos', 'Economic uses'), 'uses'), link(L('Tipos de predio', 'Property types'), 'types'), link(L('Descuentos por incentivo', 'Early payment discounts'), 'incentives'), link(L('Descuentos de interés', 'Interest discounts'), 'interest-discounts'), link(L('Tasas de interés', 'Interest rates'), 'rates'), link(L('Unidades fiscales', 'Fiscal units'), 'units'), link(L('Documentos prediales', 'Property tax documents'), 'documents'), link(L('Cálculo del impuesto', 'Tax calculation'), 'debug')] },
  ],
  people: (L) => [link(L('Inicio', 'Home'), 'people'), link(L('Planillas de nómina', 'Payroll sheets'), 'payroll')],
  mipg: (L) => [
    link(L('Inicio', 'Home'), 'mipg'),
    { label: L('Gestión documental', 'Records'), children: [link(L('Expedientes', 'Files'), 'files'), link(L('Archivo central', 'Central archive'), 'central'), link(L('Inventario documental', 'Inventory'), 'inventory'), link(L('Préstamos', 'Loans'), 'loans'), link(L('Transferencias', 'Transfers'), 'transfers'), link(L('Disposición final', 'Final disposal'), 'disposal')] },
    { label: L('Calidad', 'Quality'), children: [link(L('Mapa de procesos', 'Process map'), 'map'), link(L('Documentos de calidad', 'Quality documents'), 'quality'), link(L('Historial de cambios', 'Change history'), 'changes')] },
    { label: 'MECI', children: [link(L('Universo de auditoría', 'Audit universe'), 'universe'), link(L('Plan anual de auditoría', 'Yearly audit plan'), 'plans'), link(L('Auditorías', 'Audits'), 'audits'), link(L('Planes de mejoramiento', 'Improvement plans'), 'improvement'), link(L('Informes de ley', 'Legal reports'), 'legal'), link(L('Mis auditorías', 'My audits'), 'mine')] },
    { label: L('Parametrización', 'Settings'), children: [link(L('Tabla de retención documental', 'Retention schedule'), 'retention'), link(L('Ubicaciones de archivo', 'Archive places'), 'places'), link(L('Procesos', 'Processes'), 'processes'), link(L('Tipos de documento de calidad', 'Quality document types'), 'quality-types')] },
  ],
  admin: (L) => [link('Roles', 'roles'), link(L('Usuarios', 'Users'), 'users'), link(L('Datos de la entidad', 'Entity data'), 'entity'), link(L('Auditoría', 'Audit log'), 'audit')],
};
/** What the frame needs in the data of the example. Only the group of the page keeps all its entries: the code of the example stays short. */
export const base = (L, module, active) => ({ modules: modules(L), items: menus[module](L).map((item) => (!item.children || item.children.some((child) => child.href === `#${active}`) ? item : { ...item, children: item.children.slice(0, 2) })) });

/* ---- The frame ------------------------------------------------------------------------------- */
export const LIST = "[{ key: 'search', shortcut: 'Alt+B' }, 'excel', 'window', 'duplicate']";
export const LIST_NEW = "[{ key: 'new', shortcut: 'Alt+N' }, { key: 'search', shortcut: 'Alt+B' }, 'excel', 'window', 'duplicate']";
export const FORM = "[{ key: 'new', shortcut: 'Alt+N' }, { key: 'save', shortcut: 'Alt+G' }, { key: 'search', shortcut: 'Alt+B' }, 'window', 'duplicate']";
export const VIEW = "[{ key: 'new', shortcut: 'Alt+N' }, { key: 'search', shortcut: 'Alt+B' }, 'pdf', 'window', 'duplicate']";
/** VIEW with more buttons before the PDF; `more` is their text. */
export const viewWith = (more) => `[{ key: 'new', shortcut: 'Alt+N' }, { key: 'search', shortcut: 'Alt+B' }, ${more}, 'window', 'duplicate']`;

export const office = (module, active, actions, body, onAction = '') => `<ui-app-layout plain>
  <template #navbar><ui-module-nav product="AMS" :modules="modules" module="${module}" :items="items" active="#${active}" :user="{ name: 'Ana Rojas' }" searchable></ui-module-nav></template>
  ${actions ? `<template #toolbar><ui-toolbar :actions="${actions}"${onAction ? ` @action="${onAction}"` : ''}></ui-toolbar></template>` : ''}
  ${body}
</ui-app-layout>`;

/* ---- Columns and made-up data -------------------------------------------------------------------- */
export const col = (key, label, more) => ({ key, label, ...more });
export const FIT = { fit: true };
/** A column of UiStatus or UiStatusToggle: they center the cell, and this centers its heading. */
export const STATE = { fit: true, align: 'center' };
export const DATE = { format: 'date' };
export const MONEY = { format: 'money', decimals: 0 };
export const NOWRAP = { nowrap: true };
export const people = ['Ana María Rojas Peña', 'Carlos Julio Ávila', 'Luz Dary Ortega', 'Pedro Nel Suárez'];
/** `count` properties, the same ones in every list. */
export const properties = (L, count = 8) => Array.from({ length: count }, (_, index) => ({ code: `0100002100${40 + index}000`, owner: [...people, L('Ferretería El Tornillo S.A.S.', 'El Tornillo Hardware')][index % 5], address: L(`Calle 0 # ${index + 1}-23`, `${index + 1} Example Street`) }));
export const months = (L) => [L('Enero', 'January'), L('Febrero', 'February'), L('Marzo', 'March'), L('Abril', 'April'), L('Mayo', 'May'), L('Junio', 'June'), L('Julio', 'July'), L('Agosto', 'August'), L('Septiembre', 'September'), L('Octubre', 'October'), L('Noviembre', 'November'), L('Diciembre', 'December')].map((label, index) => ({ value: index + 1, label }));

/* ---- A search -------------------------------------------------------------------------------------- */
const search = ({ heading, placeholder = '', filters = '', cells = '', note = '', summary = '', statuses, openable = true, states, open = 'seen = $event.id' }, statusCell) => `<ui-search-page title="${heading}"${states ? ' :statuses="counted" :status="status" @status="status = $event"' : ''} :columns="columns" :rows="shown" :total="shown.length" :page="1" :pages="1" :per-page="25" :per-page-options="[25, 50, 100, 250, 500, 1000, 0]"${openable ? ` :current="seen" @open="${open}"` : ' :openable="false"'} @clear="clear">
    ${note ? `<template #note><ui-alert tone="${note.tone || 'info'}">${note.text}</ui-alert></template>` : ''}
    <template #filters>
      <ui-input v-model="term" class="ui-span-2" type="search" icon="search" label="«Buscar|Find»"${placeholder ? ` placeholder="${placeholder}"` : ''}></ui-input>
      ${filters}
    </template>
    ${summary ? `<template #summary>${summary}</template>` : ''}
    ${states ? statusCell : ''}
    ${cells}
  </ui-search-page>`;
/* These run as the code of the example, so they use only its own data. */
const finding = {
  shown() {
    const wanted = this.term.toLowerCase();
    return this.rows.filter((row) => (this.status === '' || row.status === this.status) && Object.values(row).join(' ').toLowerCase().includes(wanted) && Object.entries(this.filter).every(([key, value]) => value === '' || value === null || String(row[key]) === String(value)));
  },
  counted() {
    return [{ value: '', label: L('Todos', 'All'), count: this.rows.length }, ...this.states.map((state) => ({ ...state, count: this.rows.filter((row) => row.status === state.value).length }))];
  },
};
const clearing = { clear() { this.term = ''; this.status = ''; this.filter = {}; } };
const statesOf = (L, states) => (states ? { states: states.map(([value, es, en, tone]) => ({ value, label: L(es, en), tone })), named: Object.fromEntries(states.map(([value, es, en, tone]) => [value, { label: L(es, en), tone }])) } : {});
const lookingData = (L, screenOf) => ({ term: '', status: '', filter: {}, seen: null, ...statesOf(L, screenOf.states), columns: screenOf.columns(L), rows: screenOf.rows(L).map((row, index) => ({ id: index + 1, ...row })) });
const STATUS = '<template #cell-status="{ row }"><ui-status :tone="named[row.status].tone" :label="named[row.status].label"></ui-status></template>';

/**
 * A Buscar screen. states: [[value, es, en, tone]]; filters go on `filter.<key of the row>`;
 * note: {tone, text}; after: what follows the search, such as a window.
 */
export const finder = (it) => ({
  id: it.id, height: it.height || 600, title: it.title, note: it.about, live: ['rows'],
  template: office(it.module, it.active, it.actions || LIST_NEW, search(it, STATUS) + (it.after || ''), it.onAction),
  data: (L) => ({ ...base(L, it.module, it.active), ...lookingData(L, it), ...(it.data ? it.data(L) : {}) }),
  computed: { shown: finding.shown, ...(it.states ? { counted: finding.counted } : {}), ...it.computed },
  methods: { ...clearing, ...it.methods },
});

/* ---- A catalog ----------------------------------------------------------------------------------------- */
export const ACTIVE = [['A', 'Activo', 'Active', 'success'], ['I', 'Inactivo', 'Inactive', 'neutral']];
export const ACTIVE_F = [['A', 'Activa', 'Active', 'success'], ['I', 'Inactiva', 'Inactive', 'neutral']];
const editing = {
  edit(row) { this.seen = row ? row.id : null; this.form = { ...this.blank, ...row }; this.isOpen = true; },
  save() {
    this.rows = this.form.id ? this.rows.map((row) => (row.id === this.form.id ? { ...this.form } : row)) : [...this.rows, { ...this.form, id: this.rows.length + 1 }];
    this.isOpen = false;
    this.$ui.toast.success(L('Cambios guardados.', 'Changes saved.'));
  },
};
/** A list with few fields: a double click or Nuevo opens them in a window. one: how the window is titled; fields: on `form`; askOff: what it means to make one inactive, when others feel it. */
export const catalog = (it) => ({
  id: it.id, height: it.height || 560, title: it.title, note: it.about, live: ['rows'],
  template: office(it.module, it.active, it.actions || LIST_NEW, `${search({ ...it, open: 'edit($event)' }, `<template #cell-status="{ row }"><ui-status-toggle :model-value="row.status === 'A'" :on-label="named.A.label" :off-label="named.I.label"${it.askOff ? ` ask-off="${it.askOff}"` : ''} @update:model-value="row.status = $event ? 'A' : 'I'"></ui-status-toggle></template>`)}
  <ui-modal v-model="isOpen" size="${it.size || 'md'}" :title="form.id ? '${it.edit}' : '${it.create}'">
    <ui-form-grid :columns="${it.width || 2}">
      ${it.fields}
    </ui-form-grid>
    <template #footer><ui-button @click="isOpen = false">«Cancelar|Cancel»</ui-button><ui-button variant="primary" icon="save" @click="save">«Guardar|Save»</ui-button></template>
  </ui-modal>`, "$event === 'new' && edit(null)"),
  data: (L) => ({ ...base(L, it.module, it.active), ...lookingData(L, it), isOpen: false, form: {}, blank: { ...(it.states ? { status: 'A' } : {}), ...(it.blank ? it.blank(L) : {}) }, ...(it.data ? it.data(L) : {}) }),
  computed: { shown: finding.shown, ...(it.states ? { counted: finding.counted } : {}), ...it.computed },
  methods: { ...clearing, ...editing, ...it.methods },
});

/* ---- A record or a form -------------------------------------------------------------------------------- */
/** state: [es, en, tone]; identity: what the card shows; body: the panels. */
export const record = (it) => ({
  id: it.id, height: it.height || 640, title: it.title, note: it.about, live: it.live,
  template: office(it.module, it.active, it.actions || VIEW, `<ui-form-page title="${it.heading}"${it.dirty ? ` :dirty="${it.dirty}"` : ''}${it.label ? ` label="${it.label}" :number="number" :last-number="${it.last}" @go="number = $event"` : ''}${it.state ? ` :status="{ label: '«${it.state[0]}|${it.state[1]}»', tone: '${it.state[2]}' }"` : ''}${it.identity ? ' :data="identity"' : ''}>
    ${it.body}
  </ui-form-page>${it.after || ''}`, it.onAction),
  data: (L) => ({ ...base(L, it.module, it.active), ...(it.label ? { number: it.number || it.last - 1 } : {}), ...(it.identity ? { identity: it.identity(L).map(([label, value, more]) => ({ label, value, ...more })) } : {}), ...(it.data ? it.data(L) : {}) }),
  computed: it.computed, methods: it.methods,
});
/** The button at the foot of a form. */
export const saveFoot = (text = '«Guardar cambios|Save changes»', more = '') => `<template #footer>${more}<ui-button variant="primary" icon="save" @click="save">${text}</ui-button></template>`;
export const saving = { save() { this.$ui.toast.success(L('Cambios guardados.', 'Changes saved.')); } };

export const page = (component, title, summary, examples) => ({ component, ...screen, title, summary, examples });
