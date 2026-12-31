/*
 * What the whole screens of the apps share: menus, frames and made-up data.
 */

/* ---- Data the screens share ------------------------------------------------------------- */
export const modules = (L) => [
  { key: 'treasury', label: L('Tesorería', 'Treasury'), icon: 'building', href: '#treasury' },
  { key: 'people', label: L('Recursos humanos', 'Human resources'), icon: 'users', href: '#people' },
  { key: 'admin', label: L('Administración', 'Administration'), icon: 'shield', href: '#admin' },
];
export const treasury = (L) => [
  { label: L('Inicio', 'Home'), href: '#treasury' },
  { label: L('Predios', 'Properties'), href: '#properties' },
  { label: L('Documentos', 'Documents'), children: [{ label: L('Facturas', 'Invoices'), href: '#invoices' }, { label: L('Estados de cuenta', 'Account statements'), href: '#statements' }, { label: L('Paz y salvos', 'Clearance certificates'), href: '#clearance' }] },
  { label: L('Actos administrativos', 'Administrative acts'), children: [{ label: L('Acuerdos de pago', 'Payment agreements'), href: '#agreements' }, { label: L('Prescripciones', 'Forgiveness'), href: '#forgiveness' }, { label: L('Exoneraciones', 'Exemptions'), href: '#exemptions' }] },
  { label: L('Procesos', 'Processes'), children: [{ label: L('Mutaciones prediales', 'Property mutations'), href: '#mutations' }, { label: L('Importación de predios', 'Property imports'), href: '#imports' }] },
  { label: L('Parametrización', 'Settings'), children: [{ label: L('Estatutos', 'Statutes'), href: '#statutes' }, { label: L('Conceptos', 'Concepts'), href: '#concepts' }, { label: L('Tasas de interés', 'Interest rates'), href: '#rates' }] },
];
export const officeNav = (active) => `<ui-module-nav product="AMS" :modules="modules" module="${active ? 'treasury' : ''}" :items="items" active="${active}" :user="{ name: 'Ana Rojas' }" searchable></ui-module-nav>`;

export const years = (L) => [
  { year: 2026, note: L('2 tasas · 166 días de mora', '2 rates · 166 days late'), rate: L('Resumen anual', 'Year summary'), base: 200000000, interest: 35548, less: 0, incentive: 0, total: 310548, lines: [
    { rate: L('Ambiental', 'Environmental'), rateNote: '10 %', gross: 25000, net: 25000, interest: 3232, less: null, incentive: null, total: 28232 },
    { rate: L('Predial', 'Property'), rateNote: L('5 x mil', '5 per thousand'), gross: 1000000, net: 250000, interest: 32316, less: null, incentive: null, total: 282316 },
  ] },
  { year: 2025, note: L('2 tasas', '2 rates'), rate: L('Resumen anual', 'Year summary'), base: 100000000, interest: 0, less: 0, incentive: 0, total: 550000, lines: [
    { rate: L('Ambiental', 'Environmental'), rateNote: '10 %', gross: 50000, net: 50000, interest: null, less: null, incentive: null, total: 50000 },
    { rate: L('Predial', 'Property'), rateNote: L('5 x mil', '5 per thousand'), gross: 500000, net: 500000, interest: null, less: null, incentive: null, total: 500000 },
  ] },
];
export const yearColumns = (L) => [
  { key: 'year', label: L('Vigencia', 'Year'), secondary: 'note' },
  { key: 'rate', label: L('Tipo de tasa', 'Rate'), secondary: 'rateNote' },
  { key: 'base', label: L('Avalúo / Valor', 'Assessment / Amount'), format: 'money', decimals: 0 },
  { key: 'interest', label: L('Interés mora', 'Late interest'), format: 'money', decimals: 0 },
  { key: 'less', label: L('Desc. interés', 'Interest discount'), format: 'money', decimals: 0 },
  { key: 'incentive', label: L('Desc. incentivo', 'Early discount'), format: 'money', decimals: 0 },
  { key: 'total', label: 'Total', format: 'money', decimals: 0 },
];
export const yearTable = `<ui-table :columns="columns" :rows="rows" row-key="year" :details="linesOf" selectable :selected="selected" @select="selected = $event">
        <template #cell-total="{ row }"><strong>{{ money(row.total) }}</strong></template>
        <template #detail-year><ui-icon name="corner"></ui-icon></template>
        <template #detail-base="{ row }">«Bruto|Gross»: {{ money(row.gross) }}<span class="ui-secondary">«Neto|Net»: {{ money(row.net) }}</span></template>
      </ui-table>`;
export const yearData = (L) => ({ selected: [2026, 2025], columns: yearColumns(L), rows: years(L) });
/* The same years, for the citizen who pays them. */
export const payYears = (L) => ({
  selected: [2026, 2025],
  payColumns: yearColumns(L).filter(({ key }) => !['year', 'rate', 'total'].includes(key)).map(({ key, label }) => ({ key, label, sum: key !== 'base' })),
  payItems: years(L).map(({ note, lines, ...year }) => ({ ...year, detail: note, lines: lines.map((line) => ({ ...line, label: line.rate, detail: line.rateNote, base: line.net })) })),
});
export const payTable = (actions) => `<ui-payment-years v-model="selected" :items="payItems" :columns="payColumns" :decimals="0">
        <template #actions>${actions}</template>
      </ui-payment-years>`;
export const yearLogic = {
  computed: {
    summary() {
      const chosen = this.rows.filter((row) => this.selected.includes(row.year));
      const sum = (key) => chosen.reduce((total, row) => total + row[key], 0);
      return [
        { label: L('Vigencias seleccionadas', 'Selected years'), value: chosen.length },
        { label: L('Intereses', 'Interest'), value: sum('interest'), format: 'money', decimals: 0 },
        { label: L('Desc. interés', 'Interest discount'), value: sum('less'), format: 'money', decimals: 0 },
        { label: L('Desc. incentivo', 'Early discount'), value: sum('incentive'), format: 'money', decimals: 0 },
        { label: L('Total a pagar', 'Total to pay'), value: sum('total'), format: 'money', decimals: 0, strong: true },
      ];
    },
  },
  methods: {
    money(value) { return this.$ui.formatMoney(value, 0); },
    linesOf(row) { return row.lines; },
  },
};

export const invoiceBody = `<ui-page-title title="«Generar Factura Predial|New Property Tax Invoice»" dirty></ui-page-title>
  <ui-document-card :data="[{ label: '«Cédula Catastral|Property number»', value: '010000210004000' }, { label: '«Matrícula Inmobiliaria|Registration»', value: 'N/A' }, { label: '«Fecha|Date»', value: '«24 de diciembre de 2026|24 December 2026»' }]"></ui-document-card>
  <div class="ui-page__body">
    <ui-tabs v-model="tab" :tabs="[{ key: 'bill', label: '«Liquidación|Assessment»' }, { key: 'property', label: '«Información Predio|Property data»' }]">
      <template #panel-bill>
        <ui-summary :items="summary"></ui-summary>
      ${yearTable}
      </template>
      <template #panel-property><ui-panel><ui-details :items="[{ label: '«Dirección|Address»', value: '«Calle 0 # 1-23|1 Example Street»' }, { label: '«Avalúo|Assessment»', value: 200000000, format: 'money', decimals: 0, accent: true }]"></ui-details></ui-panel></template>
    </ui-tabs>
  </div>`;

/* ---- Financiero ----------------------------------------------------------------------------- */
export const financieroMenu = (L) => [
  { label: L('Parametrización', 'Settings'), icon: 'settings', children: [{ label: L('Catálogo de cuentas', 'Chart of accounts'), href: '#accounts' }, { label: L('Centros de costo', 'Cost centers'), href: '#centers' }] },
  { label: L('Procesos', 'Processes'), icon: 'tasks', children: [{ label: L('Comprobante contable', 'Accounting voucher'), href: '#voucher' }, { label: L('Radicar destino de compra', 'Purchase destination'), href: '#destination' }, { label: L('Cierre mensual', 'Monthly close'), href: '#close' }] },
  { label: L('Informes', 'Reports'), icon: 'chart', children: [{ label: L('Libro auxiliar', 'Ledger'), href: '#ledger' }, { label: L('Balance de prueba', 'Trial balance'), href: '#balance' }] },
  { label: L('Herramientas', 'Tools'), icon: 'calculator', href: '#tools' },
];
export const financiero = ({ module, trail, active, actions, plain = false, body }) => `<ui-app-layout${plain ? ' plain' : ''}>
  <template #navbar="{ toggle }"><ui-navbar menu-toggle help logo="/assets/img/logo_ideal.jpeg" home-href="#home" product="IDEAL 10" module="${module}" :trail="${trail}" :entity="{ name: '«Alcaldía de Ejemplo|Example Town Hall»', detail: 'NIT 900.000.000-0' }" :user="{ name: 'Ana Rojas', detail: '«Contadora|Accountant»' }" @toggle-menu="toggle"></ui-navbar></template>
  <template #sidebar><ui-sidebar :items="menu" active="${active}"></ui-sidebar></template>
  ${actions ? `<template #toolbar><ui-toolbar :actions="${actions}"><template #end><ui-menu-search :items="[]" placeholder="«Buscar en el menú|Search the menu»"></ui-menu-search><ui-button variant="ghost" icon="star" icon-only label="«Favoritos|Favorites»"></ui-button></template></ui-toolbar></template>` : ''}
  ${body}
</ui-app-layout>`;

/* ---- Admin -------------------------------------------------------------------------------------- */
export const adminMenu = (L) => [
  { label: L('Inicio', 'Home'), icon: 'home', href: '#home' },
  { group: true, label: L('Entidades', 'Entities') },
  { label: L('Directorio de entidades', 'Entity directory'), icon: 'grid', href: '#entities' },
  { group: true, label: L('Contenido', 'Content') },
  { label: L('Servicios', 'Services'), icon: 'briefcase', href: '#services' },
  { label: L('Clientes', 'Clients'), icon: 'users', href: '#clients' },
  { label: L('Componentes', 'Components'), icon: 'box', href: '#components' },
  { label: L('Enlaces de interés', 'Links of interest'), icon: 'link', href: '#links' },
  { label: L('Teléfonos de contacto', 'Contact phones'), icon: 'phone', href: '#phones' },
  { group: true, label: L('Contacto', 'Contact') },
  { label: L('Mensajes de contacto', 'Contact messages'), icon: 'mail', href: '#messages', badge: 2 },
  { label: L('Política de datos', 'Data policy'), icon: 'document', href: '#policy' },
  { group: true, label: L('Sistema', 'System') },
  { label: L('Usuarios', 'Users'), icon: 'shield', href: '#users' },
  { label: 'Roles', icon: 'lock', href: '#roles' },
  { label: L('Auditoría', 'Audit log'), icon: 'history', href: '#audit' },
];
export const admin = (title, active, body) => `<ui-app-layout plain tall>
  <template #sidebar><ui-sidebar :items="menu" active="${active}"><template #header><strong class="ui-page__title" style="padding: .75rem .5rem">IDEAL.10</strong></template></ui-sidebar></template>
  <template #navbar="{ toggle }"><ui-navbar :menu-toggle="false" product="" module="${title}"><template #end><ui-dropdown variant="ghost" label="«Administrador|Administrator»" align="end" :items="[{ label: '«Mi perfil|My profile»', icon: 'user' }, { label: '«Cerrar sesión|Sign out»', icon: 'logout' }]"></ui-dropdown></template></ui-navbar></template>
  <div class="ui-page__body">
${body}
  </div>
</ui-app-layout>`;

/* ---- Portal ------------------------------------------------------------------------------------- */
export const portal = (active, body) => `<ui-portal-page>
  <template #navbar><ui-public-navbar name="«Municipio de Ejemplo|Example Municipality»" detail="«Portal de servicios|Service portal»" :links="[{ label: '«Inicio|Home»', icon: 'home', href: '#home', active: ${active === 'home'} }, { label: '«Impuesto Predial|Property Tax»', icon: 'document', active: ${active === 'tax'}, children: [{ label: '«Consultar y pagar predios|Look up and pay»', href: '#tax' }, { label: '«Notificaciones jurídicas|Legal notices»', href: '#legal' }] }, { label: '«Ayuda|Help»', icon: 'help', href: '#help' }]"><ui-dropdown label="Ana Rojas" icon="user" align="end" :items="[{ label: '«Cerrar sesión|Sign out»', icon: 'logout' }]"></ui-dropdown></ui-public-navbar></template>
${body}
  <template #footer><ui-footer text="© 2026 IDEAL 10 S.A.S. «Todos los derechos reservados.|All rights reserved.»" :links="[{ label: 'contacto@example.com', href: '#mail' }, { label: '«Carrera 0 # 0-00|0 Example Avenue»', href: '#map' }]"></ui-footer></template>
</ui-portal-page>`;

export const screen = { screen: true, frame: true };
