import { x } from './text.js';

/*
 * Whole screens of the apps, to judge a style where it is used. Structure,
 * order, labels and icons are the ones of AMS (Office, Admin and Portal) and
 * Financiero; people, entities and numbers are made up.
 */

/* ---- Data the screens share ------------------------------------------------------------- */
const modules = (L) => [
  { key: 'treasury', label: L('Tesorería', 'Treasury'), icon: 'building', href: '#treasury' },
  { key: 'people', label: L('Recursos humanos', 'Human resources'), icon: 'users', href: '#people' },
  { key: 'admin', label: L('Administración', 'Administration'), icon: 'shield', href: '#admin' },
];
const treasury = (L) => [
  { label: L('Inicio', 'Home'), href: '#treasury' },
  { label: L('Predios', 'Properties'), href: '#properties' },
  { label: L('Documentos', 'Documents'), children: [{ label: L('Facturas', 'Invoices'), href: '#invoices' }, { label: L('Estados de cuenta', 'Account statements'), href: '#statements' }, { label: L('Paz y salvos', 'Clearance certificates'), href: '#clearance' }] },
  { label: L('Actos administrativos', 'Administrative acts'), children: [{ label: L('Acuerdos de pago', 'Payment agreements'), href: '#agreements' }, { label: L('Prescripciones', 'Forgiveness'), href: '#forgiveness' }, { label: L('Exoneraciones', 'Exemptions'), href: '#exemptions' }] },
  { label: L('Procesos', 'Processes'), children: [{ label: L('Mutaciones prediales', 'Property mutations'), href: '#mutations' }, { label: L('Importación de predios', 'Property imports'), href: '#imports' }] },
  { label: L('Parametrización', 'Settings'), children: [{ label: L('Estatutos', 'Statutes'), href: '#statutes' }, { label: L('Conceptos', 'Concepts'), href: '#concepts' }, { label: L('Tasas de interés', 'Interest rates'), href: '#rates' }] },
];
const officeNav = (active) => `<ui-module-nav product="AMS" :modules="modules" module="${active ? 'treasury' : ''}" :items="items" active="${active}" :user="{ name: 'Ana Rojas' }" searchable></ui-module-nav>`;

const years = (L) => [
  { year: 2026, note: L('2 tasas · 166 días de mora', '2 rates · 166 days late'), rate: L('Resumen anual', 'Year summary'), base: 200000000, interest: 35548, less: 0, incentive: 0, total: 310548, lines: [
    { rate: L('Ambiental', 'Environmental'), rateNote: '10 %', gross: 25000, net: 25000, interest: 3232, less: null, incentive: null, total: 28232 },
    { rate: L('Predial', 'Property'), rateNote: L('5 x mil', '5 per thousand'), gross: 1000000, net: 250000, interest: 32316, less: null, incentive: null, total: 282316 },
  ] },
  { year: 2025, note: L('2 tasas', '2 rates'), rate: L('Resumen anual', 'Year summary'), base: 100000000, interest: 0, less: 0, incentive: 0, total: 550000, lines: [
    { rate: L('Ambiental', 'Environmental'), rateNote: '10 %', gross: 50000, net: 50000, interest: null, less: null, incentive: null, total: 50000 },
    { rate: L('Predial', 'Property'), rateNote: L('5 x mil', '5 per thousand'), gross: 500000, net: 500000, interest: null, less: null, incentive: null, total: 500000 },
  ] },
];
const yearColumns = (L) => [
  { key: 'year', label: L('Vigencia', 'Year'), secondary: 'note' },
  { key: 'rate', label: L('Tipo de tasa', 'Rate'), secondary: 'rateNote' },
  { key: 'base', label: L('Avalúo / Valor', 'Assessment / Amount'), format: 'money', decimals: 0 },
  { key: 'interest', label: L('Interés mora', 'Late interest'), format: 'money', decimals: 0 },
  { key: 'less', label: L('Desc. interés', 'Interest discount'), format: 'money', decimals: 0 },
  { key: 'incentive', label: L('Desc. incentivo', 'Early discount'), format: 'money', decimals: 0 },
  { key: 'total', label: 'Total', format: 'money', decimals: 0 },
];
const yearTable = `<ui-table :columns="columns" :rows="rows" row-key="year" :details="linesOf" selectable :selected="selected" @select="selected = $event">
        <template #cell-total="{ row }"><strong class="ui-link">{{ money(row.total) }}</strong></template>
        <template #detail-year><ui-icon name="corner"></ui-icon></template>
        <template #detail-base="{ row }">«Bruto|Gross»: {{ money(row.gross) }}<span class="ui-secondary">«Neto|Net»: {{ money(row.net) }}</span></template>
      </ui-table>`;
const yearData = (L) => ({ selected: [2026, 2025], columns: yearColumns(L), rows: years(L) });
const yearLogic = {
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

const invoiceBody = `<ui-page-title icon="receipt" title="«Generar Factura Predial|New Property Tax Invoice»"></ui-page-title>
  <div class="ui-page__body">
    <ui-panel><ui-details :items="[{ label: '«Cédula Catastral|Property number»', value: '010000210004000' }, { label: '«Matrícula Inmobiliaria|Registration»', value: 'N/A' }]"></ui-details></ui-panel>
    <ui-tabs v-model="tab" :tabs="[{ key: 'bill', label: '«Liquidación|Assessment»' }, { key: 'property', label: '«Información Predio|Property data»' }]">
      <template #panel-bill>
        <ui-panel><ui-input label="«Fecha|Date»" model-value="«24 de diciembre de 2026|24 December 2026»" disabled></ui-input></ui-panel>
        <ui-summary :items="summary"></ui-summary>
      ${yearTable}
      </template>
      <template #panel-property><ui-panel><ui-details :items="[{ label: '«Dirección|Address»', value: '«Calle 0 # 1-23|1 Example Street»' }, { label: '«Avalúo|Assessment»', value: 200000000, format: 'money', decimals: 0, accent: true }]"></ui-details></ui-panel></template>
    </ui-tabs>
  </div>`;

/* ---- Financiero ----------------------------------------------------------------------------- */
const financieroMenu = (L) => [
  { label: L('Parametrización', 'Settings'), icon: 'settings', children: [{ label: L('Catálogo de cuentas', 'Chart of accounts'), href: '#accounts' }, { label: L('Centros de costo', 'Cost centers'), href: '#centers' }] },
  { label: L('Procesos', 'Processes'), icon: 'tasks', children: [{ label: L('Comprobante contable', 'Accounting voucher'), href: '#voucher' }, { label: L('Radicar destino de compra', 'Purchase destination'), href: '#destination' }, { label: L('Cierre mensual', 'Monthly close'), href: '#close' }] },
  { label: L('Informes', 'Reports'), icon: 'chart', children: [{ label: L('Libro auxiliar', 'Ledger'), href: '#ledger' }, { label: L('Balance de prueba', 'Trial balance'), href: '#balance' }] },
  { label: L('Herramientas', 'Tools'), icon: 'calculator', href: '#tools' },
];
const financiero = ({ module, trail, active, actions, plain = false, body }) => `<ui-app-layout${plain ? ' plain' : ''}>
  <template #navbar="{ toggle }"><ui-navbar menu-toggle help logo="/assets/img/logo_ideal.jpeg" home-href="#home" product="IDEAL 10" module="${module}" :trail="${trail}" :entity="{ name: '«Alcaldía de Ejemplo|Example Town Hall»', detail: 'NIT 900.000.000-0' }" :user="{ name: 'Ana Rojas', detail: '«Contadora|Accountant»' }" @toggle-menu="toggle"></ui-navbar></template>
  <template #sidebar><ui-sidebar :items="menu" active="${active}"></ui-sidebar></template>
  ${actions ? `<template #toolbar><ui-toolbar :actions="${actions}"><template #end><ui-menu-search :items="[]" placeholder="«Buscar en el menú|Search the menu»"></ui-menu-search><ui-button variant="ghost" icon="star" icon-only label="«Favoritos|Favorites»"></ui-button></template></ui-toolbar></template>` : ''}
  ${body}
</ui-app-layout>`;

/* ---- Admin -------------------------------------------------------------------------------------- */
const adminMenu = (L) => [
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
const admin = (title, active, body) => `<ui-app-layout plain tall>
  <template #sidebar><ui-sidebar :items="menu" active="${active}"><template #header><strong class="ui-page__title" style="padding: .75rem .5rem">IDEAL.10</strong></template></ui-sidebar></template>
  <template #navbar="{ toggle }"><ui-navbar :menu-toggle="false" product="" module="${title}"><template #end><ui-dropdown variant="ghost" label="«Administrador|Administrator»" align="end" :items="[{ label: '«Mi perfil|My profile»', icon: 'user' }, { label: '«Cerrar sesión|Sign out»', icon: 'logout' }]"></ui-dropdown></template></ui-navbar></template>
  <div class="ui-page__body">
${body}
  </div>
</ui-app-layout>`;

/* ---- Portal ------------------------------------------------------------------------------------- */
const portal = (active, body) => `<ui-portal-page>
  <template #navbar><ui-public-navbar name="«Municipio de Ejemplo|Example Municipality»" detail="«Portal de servicios|Service portal»" :links="[{ label: '«Inicio|Home»', icon: 'home', href: '#home', active: ${active === 'home'} }, { label: '«Impuesto Predial|Property Tax»', icon: 'document', active: ${active === 'tax'}, children: [{ label: '«Consultar y pagar predios|Look up and pay»', href: '#tax' }, { label: '«Notificaciones jurídicas|Legal notices»', href: '#legal' }] }, { label: '«Ayuda|Help»', icon: 'help', href: '#help' }]"><ui-dropdown label="Ana Rojas" icon="user" align="end" :items="[{ label: '«Cerrar sesión|Sign out»', icon: 'logout' }]"></ui-dropdown></ui-public-navbar></template>
${body}
  <template #footer><ui-footer text="© 2026 IDEAL 10 S.A.S. «Todos los derechos reservados.|All rights reserved.»" :links="[{ label: 'contacto@example.com', href: '#mail' }, { label: '«Carrera 0 # 0-00|0 Example Avenue»', href: '#map' }]"></ui-footer></template>
</ui-portal-page>`;

const screen = { screen: true, frame: true };

export default [
  {
    component: 'ScreenAms', ...screen,
    title: x('AMS: oficina', 'AMS: office'),
    summary: x('El menú va arriba, los botones en una franja y el contenido en tarjetas.', 'The menu is on top, the buttons in a strip and the content in cards.'),
    examples: [
      {
        id: 'home', height: 720, title: x('Inicio', 'Home'),
        template: `<ui-app-layout plain>
  <template #navbar>${officeNav('')}</template>
  <ui-page-title icon="home" title="«Inicio|Home»"></ui-page-title>
  <div class="ui-page__body">
    <div style="max-width: 36rem"><ui-input icon="search" type="search" aria-label="«Ir a|Go to»" placeholder="«Ir a… (ej. facturas, mutaciones, roles)|Go to… (e.g. invoices, mutations, roles)»"></ui-input></div>
    <div class="ui-modules">
      <ui-module-card row icon="building" name="«Tesorería|Treasury»" text="«Impuesto predial: predios, documentos de cobro, actos administrativos, procesos masivos y parametrización.|Property tax: properties, bills, administrative acts, bulk processes and settings.»" href="#treasury"></ui-module-card>
      <ui-module-card row icon="users" name="«Recursos humanos|Human resources»" text="«Planillas de nómina y sus formatos.|Payroll sheets and their formats.»" href="#people"></ui-module-card>
      <ui-module-card row icon="shield" name="«Administración|Administration»" text="«Roles, usuarios y registro de auditoría.|Roles, users and audit log.»" href="#admin"></ui-module-card>
    </div>
    <ui-form-grid :columns="5">
      <ui-panel class="ui-span-2" icon="hourglass" title="«Pendientes|Pending»"><ui-list :items="pending"></ui-list></ui-panel>
      <ui-panel class="ui-span-3" icon="history" title="«Mi actividad reciente|My recent activity»"><template #actions><ui-button size="sm">«Ver todo|See all»</ui-button></template><ui-list :items="activity"></ui-list></ui-panel>
    </ui-form-grid>
  </div>
</ui-app-layout>`,
        data: (L) => ({
          modules: modules(L), items: [],
          pending: [{ label: L('Mutaciones prediales en borrador', 'Draft property mutations'), href: '#a', badge: '4' }, { label: L('Importaciones de predios fallidas (últimos 30 días)', 'Failed property imports (last 30 days)'), href: '#b', badge: '1', tone: 'danger' }, { label: L('Prescripciones sin comprobante en Financiero', 'Forgiveness with no voucher in Financiero'), href: '#c', badge: '0' }, { label: L('Exoneraciones y exentos sin comprobante en Financiero', 'Exemptions with no voucher in Financiero'), href: '#d', badge: '2', tone: 'warning' }],
          activity: [{ label: L('Generó la factura predial 1204', 'Created property tax invoice 1204'), meta: '10:42' }, { label: L('Editó el estatuto 2026', 'Edited the 2026 statute'), meta: '09:15' }],
        }),
      },
      {
        id: 'properties', height: 760, title: x('Lista de predios', 'Property list'),
        template: `<ui-app-layout plain>
  <template #navbar>${officeNav('#properties')}</template>
  <template #toolbar><ui-toolbar :actions="[{ key: 'search', shortcut: 'Alt+B' }, 'window', 'duplicate']"></ui-toolbar></template>
  <ui-page-title icon="home" title="«Lista de Predios|Property List»"></ui-page-title>
  <div class="ui-page__body">
    <ui-panel><ui-input v-model="term" icon="search" type="search" label="«Buscar predio|Find a property»" placeholder="«Matrícula, cédula catastral, propietario o dirección|Registration, property number, owner or address»" hint="«Busca por matrícula inmobiliaria, cédula catastral, nombre del propietario o dirección.|Searches by registration, property number, name of the owner or address.»"></ui-input></ui-panel>
    <div class="ui-records"><ui-record-card v-for="item in properties" :key="item.code" icon="home" :code="item.code" :title="item.title" :lines="[{ icon: 'pin', text: item.address }]" :foot="{ icon: 'user', text: item.owner }" :status="{ label: '«Activo|Active»', tone: 'success' }" href="#property"></ui-record-card></div>
  </div>
</ui-app-layout>`,
        data: (L) => ({
          term: '', modules: modules(L), items: treasury(L),
          properties: Array.from({ length: 10 }, (_, index) => ({ code: `0100002100${String(40 + index)}000`, title: index === 2 ? '001-10234' : L('Sin matrícula', 'No registration'), address: L(`Calle 0 # ${index + 1}-23`, `${index + 1} Example Street`), owner: ['Ana María Rojas Peña', 'Carlos Julio Ávila', 'Luz Dary Ortega', 'Pedro Nel Suárez', L('Ferretería El Tornillo S.A.S.', 'El Tornillo Hardware')][index % 5] })),
        }),
      },
      {
        id: 'property', height: 640, title: x('Ver un predio', 'View a property'),
        template: `<ui-app-layout plain>
  <template #navbar>${officeNav('#properties')}</template>
  <template #toolbar><ui-toolbar :actions="[{ key: 'search', shortcut: 'Alt+B' }, 'window', 'duplicate', { key: 'pdf', label: '«Descargar PDF|Download PDF»', variant: 'soft' }, { key: 'back', shortcut: 'Alt+R' }]"></ui-toolbar></template>
  <ui-page-title icon="home" title="«Ver Predio|View Property» (ID: 010000210040000)"></ui-page-title>
  <div class="ui-page__body">
    <ui-tabs v-model="tab" :tabs="tabs">
      <template #panel-general>
        <ui-panels>
          <ui-panel icon="home" title="«Información vigente|Current data»"><ui-details :items="current"></ui-details></ui-panel>
          <ui-panel icon="user" title="«Propietario principal vigente|Current main owner»"><ui-details :items="owner"></ui-details></ui-panel>
        </ui-panels>
      </template>
      <template #panel-history><ui-table :columns="columns" :rows="history" row-key="year"></ui-table></template>
      <template #panel-owners><ui-empty title="«Sin propietarios anteriores|No earlier owners»"></ui-empty></template>
      <template #panel-invoices><ui-empty title="«Sin facturas|No invoices»"></ui-empty></template>
    </ui-tabs>
  </div>
</ui-app-layout>`,
        data: (L) => ({
          tab: 'general', modules: modules(L), items: treasury(L),
          tabs: [{ key: 'general', label: 'General' }, { key: 'history', label: L('Histórico Predial', 'Property history') }, { key: 'owners', label: L('Histórico de Propietarios', 'Owner history') }, { key: 'invoices', label: L('Facturas', 'Invoices') }],
          current: [{ label: L('Cédula Catastral', 'Property number'), value: '010000210040000' }, { label: L('Avalúo', 'Assessment'), value: 200000000, format: 'money', decimals: 0, accent: true }, { label: L('Dirección', 'Address'), value: L('Calle 0 # 1-23', '1 Example Street'), wide: true }, { label: L('Tipo de predio', 'Property type'), value: '' }, { label: L('Destino económico', 'Economic use'), value: L('Habitacional (A)', 'Housing (A)') }, { label: L('Área del terreno', 'Land area'), value: '709 m²' }, { label: L('Área construida', 'Built area'), value: '612 m²' }],
          owner: [{ label: L('Nombre completo', 'Full name'), value: 'Ana María Rojas Peña', wide: true }, { label: L('Documento', 'Document'), value: 'CC 1000000001' }, { label: L('Orden', 'Order'), value: 1 }],
          columns: [{ key: 'year', label: L('Vigencia', 'Year') }, { key: 'value', label: L('Avalúo', 'Assessment'), format: 'money', decimals: 0 }],
          history: [{ year: 2026, value: 200000000 }, { year: 2025, value: 100000000 }],
        }),
      },
      {
        id: 'invoice', height: 760, title: x('Generar factura predial', 'New property tax invoice'),
        note: x('Pesos enteros, sin decimales. Los totales siguen a las vigencias marcadas.', 'Whole pesos, no decimals. The totals follow the years that are checked.'),
        template: `<ui-app-layout plain>
  <template #navbar>${officeNav('#properties')}</template>
  <template #toolbar><ui-toolbar :actions="[{ key: 'save', shortcut: 'Alt+G' }, 'window', 'duplicate', { key: 'back', shortcut: 'Alt+R' }]"></ui-toolbar></template>
  ${invoiceBody}
</ui-app-layout>`,
        data: (L) => ({ tab: 'bill', modules: modules(L), items: treasury(L), ...yearData(L) }),
        ...yearLogic,
      },
    ],
  },
  {
    component: 'ScreenAmsInside', ...screen,
    title: x('AMS dentro de Financiero', 'AMS inside Financiero'),
    summary: x('La misma pantalla de AMS abierta desde Financiero: la barra y el menú son de Financiero, y el menú de AMS queda en su forma corta.', 'The same AMS screen opened from Financiero: the bar and the menu are Financiero’s, and the menu of AMS takes its short form.'),
    examples: [
      {
        id: 'invoice', height: 760, title: x('Generar factura predial', 'New property tax invoice'),
        template: financiero({ module: '«Tesorería|Treasury»', trail: "['«Impuesto predial|Property tax»']", active: '#tax', actions: '', plain: true, body: `<template #toolbar><ui-module-nav compact :items="items" active="#properties" searchable></ui-module-nav><ui-toolbar :actions="[{ key: 'save', shortcut: 'Alt+G' }, 'window', 'duplicate', { key: 'back', shortcut: 'Alt+R' }]"></ui-toolbar></template>
  ${invoiceBody}` }),
        data: (L) => ({ tab: 'bill', items: treasury(L), menu: [{ label: L('Recaudos', 'Receipts'), icon: 'receipt', children: [{ label: L('Recibos de caja', 'Cash receipts'), href: '#receipts' }] }, { label: L('Impuesto predial', 'Property tax'), icon: 'home', href: '#tax' }, { label: L('Pagos', 'Payments'), icon: 'money', href: '#payments' }, { label: L('Bancos', 'Banks'), icon: 'building', href: '#banks' }], ...yearData(L) }),
        ...yearLogic,
      },
    ],
  },
  {
    component: 'ScreenAdmin', ...screen,
    title: x('AMS: panel de administración', 'AMS: admin panel'),
    summary: x('Menú al lado con grupos, barra con el título de la página y contenido en tarjetas.', 'Menu on the side with groups, a bar with the title of the page and content in cards.'),
    examples: [
      {
        id: 'home', height: 860, title: x('Inicio', 'Home'),
        template: admin('«Panel de administración|Admin panel»', '#home', `    <ui-page-title icon="grid" title="«Hola, Administrador|Hello, Administrator»" text="24/12/2026 · «40 elementos de contenido en total|40 content items in all»"></ui-page-title>
    <ui-panel title="«Entrar a una entidad|Enter an entity»"><template #actions><a class="ui-link" href="#entities">«Ver directorio|See directory» <ui-icon name="arrow-right"></ui-icon></a></template>
      <ui-input icon="search" type="search" aria-label="«Buscar entidad|Find entity»" placeholder="«Buscar municipio o subentidad…|Find a municipality or office…»"></ui-input>
      <div class="ui-btn-group"><ui-button v-for="name in entities" :key="name" size="sm" icon="building">{{ name }}</ui-button></div>
    </ui-panel>
    <ui-panel title="«Visitas del sitio|Site visits»" description="«Últimos 30 días · sin cookies, no cuenta bots ni usuarios del panel|Last 30 days · no cookies, bots and panel users not counted»">
      <div class="ui-stats"><ui-stat label="«Páginas vistas|Page views»" :value="1284" format="number"></ui-stat><ui-stat label="«Visitantes|Visitors»" :value="412" format="number"></ui-stat><ui-stat label="«Clics en WhatsApp|WhatsApp clicks»" :value="18" format="number"></ui-stat></div>
      <div role="img" aria-label="«Páginas vistas por día|Page views per day»" style="display: flex; align-items: flex-end; gap: 4px; height: 7rem; border-bottom: 1px solid var(--ui-line)"><span v-for="(size, index) in days" :key="index" :style="{ flex: 1, height: size + '%', background: 'var(--ui-primary-solid)', borderRadius: '3px 3px 0 0' }"></span></div>
      <ui-form-grid :columns="3">
        <div v-for="group in ranks" :key="group.title" class="ui-page__column"><strong class="ui-field__label">{{ group.title }}</strong><ui-progress v-for="item in group.items" :key="item.label" :label="item.label" :value="item.value" show-value></ui-progress></div>
      </ui-form-grid>
    </ui-panel>
    <ui-panels>
      <ui-panel title="«Actividad reciente|Recent activity»" description="«Últimos elementos creados o editados en el sitio.|Last items created or edited on the site.»"><ui-list :items="activity"></ui-list></ui-panel>
      <ui-panel title="«Estado del sitio público|Public site status»" description="«Cómo se ve la web con el contenido actual.|How the site looks with the current content.»"><ui-list :items="health"></ui-list></ui-panel>
    </ui-panels>`),
        data: (L) => ({
          menu: adminMenu(L), entities: [L('Alcaldía de Ejemplo', 'Example Town Hall'), L('Empresa de Servicios Públicos', 'Utilities Company'), L('Gobernación de Ejemplo', 'Example Province')],
          days: Array.from({ length: 28 }, (_, index) => [40, 100, 80, 60][index % 4]),
          ranks: [{ title: L('Páginas más vistas', 'Top pages'), items: [{ label: L('¿Quiénes somos?', 'About us'), value: 34 }, { label: L('Impuesto predial', 'Property tax'), value: 28 }, { label: L('Contacto', 'Contact'), value: 19 }] }, { title: L('De dónde llegan', 'Where they come from'), items: [{ label: L('Directo o apps de mensajería', 'Direct or messaging apps'), value: 57 }, { label: 'Google', value: 43 }] }, { title: L('Dispositivos', 'Devices'), items: [{ label: L('Celular', 'Phone'), value: 61 }, { label: L('Computador', 'Computer'), value: 33 }, { label: 'Tablet', value: 6 }] }],
          activity: [L('Alcaldía de Ejemplo', 'Example Town Hall'), L('Gobernación de Ejemplo', 'Example Province'), L('Empresa de Servicios Públicos', 'Utilities Company')].map((label) => ({ label, icon: 'grid', meta: '24/12/2026 10:00' })),
          health: [{ label: L('WhatsApp activo', 'WhatsApp on'), icon: 'success' }, { label: L('4 componentes', '4 components'), icon: 'success' }, { label: L('6 servicios', '6 services'), icon: 'success' }, { label: L('Logos de clientes completos', 'All client logos in place'), icon: 'success' }],
        }),
      },
      {
        id: 'clients', height: 680, title: x('Clientes', 'Clients'),
        template: admin('«Clientes|Clients»', '#clients', `    <div class="ui-page__results"><ui-button icon-end="external">«Ver en el sitio|View on the site»</ui-button><ui-button variant="primary">«Nuevo cliente|New client»</ui-button></div>
    <ui-table :columns="columns" :rows="rows" :striped="false">
      <template #cell-id="{ row, index }">{{ row.id }} <ui-button size="sm" variant="ghost" icon="chevron-up" icon-only label="«Subir|Move up»" :disabled="index === 0"></ui-button><ui-button size="sm" variant="ghost" icon="chevron-down" icon-only label="«Bajar|Move down»" :disabled="index === rows.length - 1"></ui-button></template>
      <template #cell-image="{ row }"><ui-avatar size="sm" :name="row.initials"></ui-avatar></template>
      <template #cell-actions><ui-button size="sm" variant="ghost" icon="edit" icon-only label="«Editar|Edit»"></ui-button><ui-button size="sm" variant="ghost" icon="trash" icon-only label="«Eliminar|Delete»"></ui-button></template>
    </ui-table>`),
        data: (L) => ({
          menu: adminMenu(L),
          columns: [{ key: 'id', label: L('Orden', 'Order'), nowrap: true }, { key: 'name', label: L('Nombre', 'Name') }, { key: 'image', label: L('Imagen', 'Image') }, { key: 'ticker', label: L('Solo ticker', 'Ticker only') }, { key: 'actions', label: '', align: 'right', nowrap: true }],
          rows: ['Uno', 'Dos', 'Tres', 'Cuatro', 'Cinco', 'Seis', 'Siete', 'Ocho'].map((name, index) => ({ id: index + 1, name: L(`Municipio de Ejemplo ${name}`, `Example Municipality ${index + 1}`), initials: `M ${name}`, ticker: index > 5 ? L('Sí', 'Yes') : 'No' })),
        }),
      },
    ],
  },
  {
    component: 'ScreenPortal', ...screen,
    title: x('Portal del ciudadano', 'Citizen portal'),
    summary: x('Letra y controles más grandes, con el mismo estilo.', 'Larger type and controls, in the same style.'),
    examples: [
      {
        id: 'home', height: 900, title: x('Inicio', 'Home'),
        template: portal('home', `  <ui-page-title icon="building" kicker="«Portal de trámites|Service portal»" title="«Secretaría de Hacienda Municipio de Ejemplo|Treasury Office, Example Municipality»" text="«Departamento de Ejemplo · NIT 900.000.000-0|Example Province · NIT 900.000.000-0»"></ui-page-title>
  <div class="ui-page__results"><div><h2 class="ui-page__title">«Módulos|Modules»</h2><p class="ui-field__hint">«Selecciona un módulo para iniciar una consulta o pago.|Choose a module to look something up or pay.»</p></div><ui-badge label="«1 de 3 disponibles|1 of 3 available»"></ui-badge></div>
  <ui-form-grid :columns="3">
    <ui-panel v-for="item in modules" :key="item.title" :icon="item.icon" :title="item.title"><template #actions><ui-badge :tone="item.on ? 'success' : 'neutral'" :label="item.on ? '«Disponible|Available»' : '«Próximamente|Coming soon»'"></ui-badge></template><p class="ui-field__hint">{{ item.text }}</p><ui-list :items="item.links"></ui-list></ui-panel>
  </ui-form-grid>
  <div><h2 class="ui-page__title">«Atención al ciudadano|Citizen service»</h2><p class="ui-field__hint">«Canales oficiales de la entidad para soporte y contacto directo.|Official channels of the entity for support and direct contact.»</p></div>
  <ui-panel><ui-details :items="contact"></ui-details></ui-panel>`),
        data: (L) => ({
          modules: [{ icon: 'document', on: true, title: L('Impuesto Predial', 'Property Tax'), text: L('Consulta de predios, estado de cuenta, vigencias y pago electrónico.', 'Properties, account statement, years and online payment.'), links: [{ label: L('Consultar y pagar predios', 'Look up and pay'), icon: 'search', href: '#tax' }, { label: L('Notificaciones jurídicas', 'Legal notices'), icon: 'mail', href: '#legal' }] }, { icon: 'store', on: false, title: L('Industria y Comercio', 'Business Tax'), text: L('Declaraciones, obligaciones vigentes y pago del impuesto ICA.', 'Returns, current obligations and payment of the business tax.'), links: [{ label: L('Consulta de declaraciones', 'Look up returns') }, { label: L('Pago electrónico', 'Online payment') }] }, { icon: 'car', on: false, title: L('Impuesto Vehicular', 'Vehicle Tax'), text: L('Vehículos matriculados, liquidaciones vigentes y pago en línea.', 'Registered vehicles, current bills and online payment.'), links: [{ label: L('Consulta de vehículos', 'Look up vehicles') }, { label: L('Pago electrónico', 'Online payment') }] }],
          contact: [{ label: L('Dirección', 'Address'), value: L('Carrera 0 # 0-00', '0 Example Avenue') }, { label: L('Teléfono', 'Phone'), value: '000 000 0000' }, { label: L('Correo', 'Email'), value: 'contacto@example.com' }, { label: L('Sitio web', 'Website'), value: 'www.example.com' }],
        }),
      },
      {
        id: 'property', height: 1100, title: x('Detalle del predio y pago', 'Property detail and payment'),
        template: portal('tax', `  <ui-breadcrumb :items="[{ label: '«Inicio|Home»', href: '#home' }, { label: '«Impuesto Predial|Property Tax»', href: '#tax' }, '«Detalle|Detail»']"></ui-breadcrumb>
  <ui-page-title icon="home" kicker="«Detalle del predio|Property detail»" title="«Sin matrícula|No registration»" text="«Cédula catastral|Property number»: 010000210040000 · «Calle 0 # 1-23|1 Example Street»"></ui-page-title>
  <ui-tabs v-model="tab" :tabs="[{ key: 'general', label: '«Información general|General data»' }, { key: 'values', label: '«Avalúos|Assessments»' }]">
    <template #panel-general>
      <ui-panels>
        <ui-panel icon="home" title="«Información vigente|Current data»"><ui-details :items="current"></ui-details></ui-panel>
        <ui-panel icon="user" title="«Propietario principal|Main owner»"><ui-details :items="[{ label: '«Nombre|Name»', value: 'Ana***', wide: true }, { label: '«Documento|Document»', value: 'CC ***-0001' }, { label: '«Orden|Order»', value: 1 }]"></ui-details></ui-panel>
      </ui-panels>
    </template>
    <template #panel-values><ui-details :items="[{ label: '2026', value: 200000000, format: 'money', decimals: 0 }, { label: '2025', value: 100000000, format: 'money', decimals: 0 }]"></ui-details></template>
  </ui-tabs>
  <div><h2 class="ui-page__title">«Liquidación|Payment»</h2><p class="ui-field__hint">«Selecciona las vigencias que deseas pagar.|Choose the years you want to pay.»</p></div>
  <ui-tabs v-model="part" :tabs="[{ key: 'years', label: '«Periodos a liquidar|Years to pay»' }, { key: 'bills', label: '«Liquidaciones generadas|Bills created»' }]">
    <template #panel-years>
      <ui-summary :items="summary"></ui-summary>
      ${yearTable}
      <div class="ui-page__footer"><ui-button size="lg" icon="download">«Descargar factura|Download invoice»</ui-button><ui-button size="lg" variant="primary" icon="lock" :disabled="!selected.length">«Pagar en línea|Pay online»</ui-button></div>
    </template>
    <template #panel-bills><ui-empty title="«Todavía no hay liquidaciones|No bills yet»"></ui-empty></template>
  </ui-tabs>`),
        data: (L) => ({ tab: 'general', part: 'years', current: [{ label: L('Cédula catastral', 'Property number'), value: '010000210040000' }, { label: L('Avalúo catastral', 'Assessment'), value: 200000000, format: 'money', decimals: 0 }, { label: L('Dirección', 'Address'), value: L('Calle 0 # 1-23', '1 Example Street'), wide: true }, { label: L('Destino económico', 'Economic use'), value: L('Habitacional (A)', 'Housing (A)') }, { label: L('Área terreno', 'Land area'), value: '709 m²' }, { label: L('Área construida', 'Built area'), value: '612 m²' }], ...yearData(L) }),
        ...yearLogic,
      },
    ],
  },
  {
    component: 'ScreenFinanciero', ...screen,
    title: x('Financiero', 'Financiero'),
    summary: x('El menú va al lado; arriba, dónde se está, para qué entidad y quién.', 'The menu is on the side; on top, where you are, for which entity and who.'),
    examples: [
      {
        id: 'home', height: 760, title: x('Inicio', 'Home'),
        template: financiero({ module: '«Inicio|Home»', trail: '[]', active: '#home', actions: '', plain: true, body: '<ui-home-page :modules="modules" :panels="panels"></ui-home-page>' }),
        data: (L) => ({
          menu: [{ label: L('Inicio', 'Home'), icon: 'home', href: '#home' }, { label: L('Mis tareas', 'My tasks'), icon: 'tasks', href: '#tasks', badge: 2 }, { label: L('Agenda', 'Agenda'), icon: 'calendar', href: '#agenda' }, { label: L('Publicaciones', 'Notices'), icon: 'news', href: '#news' }],
          modules: [{ name: L('Contabilidad', 'Accounting'), icon: 'book' }, { name: L('Presupuesto', 'Budget'), icon: 'chart' }, { name: L('Tesorería', 'Treasury'), icon: 'money', badge: 3 }, { name: L('Almacén', 'Warehouse'), icon: 'box' }, { name: L('Contratación', 'Contracting'), icon: 'contract' }, { name: L('Gestión humana', 'Human resources'), icon: 'users' }, { name: L('Servicios públicos', 'Utilities'), icon: 'water' }],
          panels: [{ title: L('Mis tareas', 'My tasks'), icon: 'tasks', items: [{ label: L('Aprobar comprobante 1204', 'Approve voucher 1204'), href: '#task', badge: L('Hoy', 'Today'), tone: 'warning' }, { label: L('Revisar la cuenta de cobro 88', 'Review bill 88'), href: '#task', meta: '26/12/2026' }], href: '#tasks', more: L('Ver todas', 'See all') }, { title: L('Agenda', 'Agenda'), icon: 'calendar', items: [{ label: L('Cierre contable del año', 'Year close'), meta: '31/12/2026' }] }, { title: L('Publicaciones', 'Notices'), icon: 'news', items: [{ label: L('Nuevo plan de cuentas 2027', 'New 2027 chart of accounts'), href: '#news', meta: '22/12/2026' }] }],
        }),
      },
      {
        id: 'search', height: 720, title: x('Buscar con filtros', 'Search with filters'),
        template: financiero({ module: '«Contabilidad|Accounting»', trail: "['«Procesos|Processes»', '«Radicar destino de compra|Purchase destination»']", active: '#destination', actions: "[{ key: 'new', shortcut: 'Alt+N' }, { key: 'search', shortcut: 'Alt+B' }, 'window', 'duplicate', 'pdf', 'excel']", body: `<div class="ui-page">
    <ui-page-title module="«Contabilidad|Accounting»" icon="book" title="«Buscar destino de compra|Find purchase destination»"></ui-page-title>
    <ui-filters v-model="folded" foldable>
      <ui-input label="«Código|Code»"></ui-input><ui-input label="RP"></ui-input><ui-input class="ui-span-2" label="«Objeto|Purpose»"></ui-input><ui-input class="ui-span-2" label="«Tercero|Party»" placeholder="«Documento o nombre|Document or name»"></ui-input>
      <ui-date-input v-model="from" label="«Fecha inicial|From»"></ui-date-input><ui-date-input v-model="to" label="«Fecha final|To»"></ui-date-input>
      <ui-select v-model="status" label="«Estado|Status»" :options="statuses"></ui-select>
    </ui-filters>
    <ui-table fill clickable :columns="columns" :rows="rows" :current="seen" @row-click="seen = $event.id">
      <template #cell-status="{ row }"><ui-badge :tone="row.status === 'S' ? 'success' : 'danger'" :label="row.status === 'S' ? '«Activo|Active»' : '«Anulado|Voided»'"></ui-badge></template>
      <template #cell-actions><ui-button size="sm" icon="edit" icon-only label="«Editar|Edit»"></ui-button></template>
    </ui-table>
    <ui-pagination :page="page" :pages="12" :total="284" :per-page="25" @change="page = $event"></ui-pagination>
  </div>` }),
        data: (L) => ({
          menu: financieroMenu(L), folded: false, from: '2026-01-01', to: '2026-12-24', status: '', page: 1, seen: null,
          statuses: [{ value: '', label: L('Todos', 'All') }, { value: 'S', label: L('Activo', 'Active') }, { value: 'N', label: L('Anulado', 'Voided') }],
          columns: [{ key: 'id', label: L('Código radicado', 'Code'), align: 'center' }, { key: 'date', label: L('Fecha', 'Date'), format: 'date' }, { key: 'commitment', label: 'RP', align: 'center' }, { key: 'contract', label: L('Número contrato', 'Contract'), align: 'center' }, { key: 'party', label: L('Tercero', 'Party') }, { key: 'purpose', label: L('Objeto', 'Purpose') }, { key: 'value', label: L('Valor', 'Amount'), format: 'money' }, { key: 'status', label: L('Estado', 'Status'), align: 'center' }, { key: 'actions', label: L('Opciones', 'Options'), align: 'center' }],
          rows: Array.from({ length: 18 }, (_, index) => ({ id: 284 - index, date: `2026-12-${String(23 - index).padStart(2, '0')}`, commitment: 1500 - index * 3, contract: `${120 - index}-2026`, party: ['1000000001 - Ana María Rojas Peña', L('900000001 - Ferretería El Tornillo S.A.S.', '900000001 - El Tornillo Hardware'), '1000000002 - Carlos Julio Ávila'][index % 3], purpose: [L('Suministro de papelería', 'Office supplies'), L('Mantenimiento de vías terciarias', 'Rural road maintenance'), L('Apoyo a la gestión', 'Management support')][index % 3], value: 1250000.5 * (index + 1), status: index % 6 === 4 ? 'N' : 'S' })),
        }),
      },
      {
        id: 'form', height: 820, title: x('Formulario en paneles', 'Form in panels'),
        template: financiero({ module: 'MIPG', trail: "['«Procesos|Processes»', '«Atención al ciudadano|Citizen service»']", active: '#citizens', actions: "[{ key: 'new', shortcut: 'Alt+N' }, { key: 'save', shortcut: 'Alt+G' }, { key: 'search', shortcut: 'Alt+B' }, 'window', 'duplicate', { key: 'back', shortcut: 'Alt+R' }]", body: `<div class="ui-page">
    <ui-page-title module="MIPG" icon="inbox" title="«Crear radicación|New filing»"></ui-page-title>
    <div class="ui-page__bar"><ui-alert tone="warning" message="«El número se asigna al guardar. Los campos con * son obligatorios.|The number is given on saving. Fields with * are required.»"></ui-alert><ui-form-status mode="creating" :dirty="text !== ''"></ui-form-status></div>
    <div class="ui-page__body"><ui-panels>
      <div class="ui-page__column">
        <ui-panel><template #title><span class="ui-step__number">1</span>«Documento que se radica|Document to file»</template><template #actions><ui-badge label="«Plazo: 15 días|Due: 15 days»"></ui-badge></template>
          <ui-form-grid :columns="3">
            <ui-select v-model="kind" class="ui-span-2" label="«Tipo de radicación|Kind of filing»" required :options="kinds"></ui-select><ui-input v-model="sheets" label="«N° de folios|Sheets»" required></ui-input>
            <ui-segmented v-model="way" class="ui-span-full" label="«Medio de recepción|Received by»" required :options="ways"></ui-segmented>
            <ui-textarea v-model="text" class="ui-span-full" label="«Descripción|Description»" required :rows="2" placeholder="«Qué pide o entrega el ciudadano|What the citizen asks for or hands in»"></ui-textarea>
          </ui-form-grid>
        </ui-panel>
        <ui-panel><template #title><span class="ui-step__number">2</span>«Tercero que radica|Who files it»</template>
          <ui-lookup v-model="party" label="«Tercero|Party»" required :columns="partyColumns" :items="parties"></ui-lookup>
          <ui-form-grid :columns="2"><ui-input label="«Dirección|Address»"></ui-input><ui-input label="«Correo electrónico|Email»"></ui-input><ui-input label="«Teléfono|Phone»"></ui-input><ui-input label="«Celular|Mobile»"></ui-input></ui-form-grid>
        </ui-panel>
        <ui-panel><template #title><span class="ui-step__number">3</span>«Respuesta y responsables|Answer and people in charge»</template><template #actions><span class="ui-count">1</span></template>
          <ui-segmented v-model="answer" label="«¿Cómo pide la respuesta?|How do they want the answer?»" :options="answers"></ui-segmented>
          <ui-list :items="[{ label: '«Carlos Julio Ávila · Secretaría de Planeación|Carlos Julio Ávila · Planning office»', icon: 'user', badge: '«Responde|Answers»', tone: 'primary' }]"></ui-list>
        </ui-panel>
      </div>
      <ui-panel title="«Guía|Guide»" :count="2"><ui-steps :steps="steps"></ui-steps><template #footer><span class="ui-field__hint">«Complete lo que falta para guardar.|Fill in what is missing to save.»</span><ui-button variant="primary" :disabled="text === ''">«Radicar|File»</ui-button></template></ui-panel>
    </ui-panels></div>
  </div>` }),
        data: (L) => ({
          menu: [{ label: L('Procesos', 'Processes'), icon: 'tasks', children: [{ label: L('Atención al ciudadano', 'Citizen service'), href: '#citizens' }, { label: L('Bandeja de respuestas', 'Answers inbox'), href: '#inbox' }] }, { label: L('Informes', 'Reports'), icon: 'chart', href: '#reports' }],
          kind: 'P', sheets: '3', way: 'V', text: '', answer: 'E', party: { code: '1000000001', name: 'Ana María Rojas Peña' },
          kinds: [{ value: 'P', label: L('Derecho de petición (15 días)', 'Formal request (15 days)') }, { value: 'Q', label: L('Queja (15 días)', 'Complaint (15 days)') }], ways: [{ value: 'V', label: L('Ventanilla', 'Counter') }, { value: 'C', label: L('Correo', 'Email') }, { value: 'T', label: L('Teléfono', 'Phone') }], answers: [{ value: 'N', label: L('No pide', 'None') }, { value: 'E', label: L('Escrita', 'Written') }, { value: 'C', label: L('Correo', 'Email') }],
          partyColumns: [{ key: 'code', label: L('Documento', 'Document') }, { key: 'name', label: L('Nombre', 'Name') }], parties: [{ code: '1000000001', name: 'Ana María Rojas Peña' }, { code: '1000000002', name: 'Carlos Julio Ávila' }],
          steps: [{ label: L('Documento que se radica', 'Document to file'), note: L('Falta la descripción', 'The description is missing'), state: 'current' }, { label: L('Tercero que radica', 'Who files it'), note: 'Ana María Rojas Peña', state: 'done' }, { label: L('Respuesta y responsables', 'Answer and people in charge'), note: L('1 responsable', '1 person'), state: 'done' }, { label: L('Archivos adjuntos', 'Attached files'), note: L('Opcional', 'Optional'), state: 'pending' }],
        }),
      },
      {
        id: 'voucher', height: 760, title: x('Comprobante con su detalle', 'Voucher with its lines'),
        note: x('Dos decimales, como todo lo contable.', 'Two decimals, like everything in accounting.'),
        template: financiero({ module: '«Contabilidad|Accounting»', trail: "['«Procesos|Processes»', '«Comprobante contable|Accounting voucher»']", active: '#voucher', actions: "[{ key: 'new', shortcut: 'Alt+N' }, { key: 'save', shortcut: 'Alt+G' }, { key: 'search', shortcut: 'Alt+B' }, 'window', 'duplicate', { key: 'back', shortcut: 'Alt+R' }]", body: `<div class="ui-page">
    <ui-page-title module="«Contabilidad|Accounting»" icon="book" title="«Crear comprobante contable|New accounting voucher»"><template #actions><ui-form-status mode="creating" dirty></ui-form-status></template></ui-page-title>
    <ui-filters v-model="folded" foldable :buttons="false">
      <ui-select v-model="kind" class="ui-span-2" label="«Tipo comprobante|Voucher type»" required :options="kinds"></ui-select><ui-input label="«Número|Number»" model-value="1205" disabled></ui-input><ui-date-input v-model="date" label="«Fecha|Date»" required></ui-date-input>
      <ui-input v-model="concept" class="ui-span-3" label="«Concepto|Description»" required></ui-input>
    </ui-filters>
    <ui-panel title="«Agregar línea|Add a line»"><ui-form-row>
      <ui-lookup v-model="account" class="ui-span-2" label="«Cuenta contable|Account»" required :columns="accountColumns" :items="accounts"></ui-lookup>
      <ui-select v-model="center" label="«Centro de costo|Cost center»" required :options="centers"></ui-select>
      <ui-money-input v-model="debit" label="«Débito|Debit»"></ui-money-input><ui-money-input v-model="credit" label="«Crédito|Credit»"></ui-money-input>
      <ui-button variant="primary" icon="add" @click="add">«Agregar línea|Add line»</ui-button>
    </ui-form-row></ui-panel>
    <div class="ui-page__results"><h2 class="ui-page__title">«Detalle|Lines»: {{ rows.length }}</h2></div>
    <ui-table fill :columns="columns" :rows="rows" :totals="totals"><template #cell-actions="{ row }"><ui-button size="sm" variant="ghost" icon="trash" icon-only label="«Quitar|Remove»" @click="remove(row)"></ui-button></template></ui-table>
  </div>` }),
        data: (L) => ({
          menu: financieroMenu(L), folded: false, kind: 'C', date: '2026-12-24', concept: L('Causación de servicios de diciembre', 'December services'), center: '01', debit: null, credit: null, account: { code: '110505', name: L('Caja principal', 'Main cash') },
          kinds: [{ value: 'C', label: L('Causación', 'Accrual') }, { value: 'A', label: L('Ajuste', 'Adjustment') }], centers: [{ value: '01', label: L('01 - Administración', '01 - Administration') }, { value: '02', label: L('02 - Planeación', '02 - Planning') }],
          accountColumns: [{ key: 'code', label: L('Cuenta', 'Account') }, { key: 'name', label: L('Nombre', 'Name') }], accounts: [{ code: '110505', name: L('Caja principal', 'Main cash') }, { code: '511117', name: L('Servicios públicos', 'Utilities') }],
          columns: [{ key: 'account', label: L('Cuenta', 'Account'), secondary: 'accountName' }, { key: 'party', label: L('Tercero', 'Party') }, { key: 'center', label: L('Centro de costo', 'Cost center') }, { key: 'detail', label: L('Detalle', 'Detail') }, { key: 'debit', label: L('Débito', 'Debit'), format: 'money' }, { key: 'credit', label: L('Crédito', 'Credit'), format: 'money' }, { key: 'actions', label: '', fit: true }],
          rows: [{ id: 1, account: '511117', accountName: L('Servicios públicos', 'Utilities'), party: L('Empresa de Servicios Públicos', 'Utilities Company'), center: '01', detail: L('Energía de diciembre', 'December power'), debit: 4218350.75, credit: 0 }, { id: 2, account: '511117', accountName: L('Servicios públicos', 'Utilities'), party: L('Empresa de Servicios Públicos', 'Utilities Company'), center: '02', detail: L('Acueducto de diciembre', 'December water'), debit: 1036900, credit: 0 }, { id: 3, account: '240101', accountName: L('Bienes y servicios por pagar', 'Goods and services payable'), party: L('Empresa de Servicios Públicos', 'Utilities Company'), center: '01', detail: L('Por pagar', 'Payable'), debit: 0, credit: 5255250.75 }],
        }),
        computed: { totals() { return { detail: L('Sumas iguales', 'Totals'), debit: this.rows.reduce((sum, row) => sum + row.debit, 0), credit: this.rows.reduce((sum, row) => sum + row.credit, 0) }; } },
        methods: {
          add() { this.rows = [...this.rows, { id: Date.now(), account: this.account.code, accountName: this.account.name, party: 'Ana María Rojas Peña', center: this.center, detail: this.concept, debit: this.debit || 0, credit: this.credit || 0 }]; this.debit = null; this.credit = null; },
          remove(row) { this.rows = this.rows.filter((item) => item !== row); },
        },
      },
    ],
  },
];
