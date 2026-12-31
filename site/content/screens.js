import { clients, publicSitePage, services } from './public-site.js';
import { modules, treasury, officeNav, years, yearColumns, yearData, yearLogic, payYears, payTable, invoiceBody, financieroMenu, financiero, adminMenu, admin, portal, screen } from './screens-shared.js';
import { x } from './text.js';

/*
 * Whole screens of the apps, to judge a style where it is used. Structure,
 * order, labels and icons are the ones of AMS (Office, Admin and Portal) and
 * Financiero; people, entities and numbers are made up.
 */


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
  <ui-page-title title="«Buscar Predios|Find Properties»"></ui-page-title>
  <div class="ui-page__body">
    <ui-filters v-model="folded"><ui-input v-model="term" class="ui-span-3" icon="search" type="search" label="«Buscar predio|Find a property»" placeholder="«Matrícula, cédula catastral, propietario o dirección|Registration, property number, owner or address»"></ui-input></ui-filters>
    <div class="ui-records"><ui-record-card v-for="item in properties" :key="item.code" icon="home" :code="item.code" :title="item.title" :lines="[{ icon: 'pin', text: item.address }]" :foot="{ icon: 'user', text: item.owner }" :status="{ label: '«Activo|Active»', tone: 'success' }" href="#property"></ui-record-card></div>
  </div>
</ui-app-layout>`,
        data: (L) => ({
          term: '', folded: false, modules: modules(L), items: treasury(L),
          properties: Array.from({ length: 10 }, (_, index) => ({ code: `0100002100${String(40 + index)}000`, title: index === 2 ? '001-10234' : L('Sin matrícula', 'No registration'), address: L(`Calle 0 # ${index + 1}-23`, `${index + 1} Example Street`), owner: ['Ana María Rojas Peña', 'Carlos Julio Ávila', 'Luz Dary Ortega', 'Pedro Nel Suárez', L('Ferretería El Tornillo S.A.S.', 'El Tornillo Hardware')][index % 5] })),
        }),
      },
      {
        id: 'property', height: 640, title: x('Ver un predio', 'View a property'),
        template: `<ui-app-layout plain>
  <template #navbar>${officeNav('#properties')}</template>
  <template #toolbar><ui-toolbar :actions="[{ key: 'search', shortcut: 'Alt+B' }, 'window', 'duplicate', { key: 'pdf', label: '«Descargar PDF|Download PDF»', variant: 'soft' }, { key: 'back', shortcut: 'Alt+R' }]"></ui-toolbar></template>
  <ui-page-title title="«Ver Predio|View Property»"></ui-page-title>
  <ui-document-card :status="{ label: '«Activo|Active»', tone: 'success' }" :data="identity"></ui-document-card>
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
          identity: [{ label: L('Cédula Catastral', 'Property number'), value: '010000210040000' }, { label: L('Matrícula', 'Registration'), value: L('Sin matrícula', 'No registration') }, { label: L('Dirección', 'Address'), value: L('Calle 0 # 1-23', '1 Example Street') }, { label: L('Avalúo', 'Assessment'), value: 200000000, format: 'money', decimals: 0, accent: true }],
          current: [{ label: L('Tipo de predio', 'Property type'), value: '' }, { label: L('Destino económico', 'Economic use'), value: L('Habitacional (A)', 'Housing (A)') }, { label: L('Área del terreno', 'Land area'), value: '709 m²' }, { label: L('Área construida', 'Built area'), value: '612 m²' }],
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
        template: admin('«Panel de administración|Admin panel»', '#home', `    <ui-page-title icon="home" title="«Hola, Administrador|Hello, Administrator»" text="24/12/2026 · «40 elementos de contenido en total|40 content items in all»"></ui-page-title>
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
        template: admin('«Clientes|Clients»', '#clients', `    <ui-page-title icon="users" title="«Clientes|Clients»" text="«Las entidades que se muestran en el sitio. Doble clic para editar.|The entities shown on the site. Double click to edit.»"><template #actions><ui-button icon-end="external" href="#site" target="_blank">«Ver en el sitio|View on the site»</ui-button><ui-button variant="primary" icon="add">«Crear cliente|New client»</ui-button></template></ui-page-title>
    <ui-table openable removable remove-text="«Eliminar el cliente|Delete the client»" open-text="«Doble clic para editar|Double click to edit»" :columns="columns" :rows="rows" :striped="false">
      <template #cell-id="{ row, index }">{{ row.id }} <ui-button size="sm" variant="ghost" icon="chevron-up" icon-only label="«Subir|Move up»" :disabled="index === 0"></ui-button><ui-button size="sm" variant="ghost" icon="chevron-down" icon-only label="«Bajar|Move down»" :disabled="index === rows.length - 1"></ui-button></template>
      <template #cell-image="{ row }"><ui-avatar size="sm" :name="row.initials"></ui-avatar></template>
    </ui-table>`),
        data: (L) => ({
          menu: adminMenu(L),
          columns: [{ key: 'id', label: L('Orden', 'Order'), nowrap: true }, { key: 'name', label: L('Nombre', 'Name') }, { key: 'image', label: L('Imagen', 'Image') }, { key: 'ticker', label: L('Solo ticker', 'Ticker only') }],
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
        template: portal('home', `  <ui-page-title icon="building" title="«Secretaría de Hacienda Municipio de Ejemplo|Treasury Office, Example Municipality»" text="«Departamento de Ejemplo · NIT 900.000.000-0|Example Province · NIT 900.000.000-0»"></ui-page-title>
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
        template: portal('tax', `  <ui-page-title title="«Ver y pagar un predio|View and pay for a property»"></ui-page-title>
  <ui-document-card :data="[{ label: '«Cédula catastral|Property number»', value: '010000210040000' }, { label: '«Matrícula|Registration»', value: '«Sin matrícula|No registration»' }, { label: '«Dirección|Address»', value: '«Calle 0 # 1-23|1 Example Street»' }]"></ui-document-card>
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
      ${payTable('<ui-button size="lg" icon="download">«Descargar factura|Download invoice»</ui-button><ui-button size="lg" variant="primary" icon="lock" :disabled="!selected.length">«Pagar en línea|Pay online»</ui-button>')}
    </template>
    <template #panel-bills><ui-empty title="«Todavía no hay liquidaciones|No bills yet»"></ui-empty></template>
  </ui-tabs>`),
        data: (L) => ({ tab: 'general', part: 'years', current: [{ label: L('Avalúo catastral', 'Assessment'), value: 200000000, format: 'money', decimals: 0 }, { label: L('Destino económico', 'Economic use'), value: L('Habitacional (A)', 'Housing (A)') }, { label: L('Área terreno', 'Land area'), value: '709 m²' }, { label: L('Área construida', 'Built area'), value: '612 m²' }], ...payYears(L) }),
      },
    ],
  },
  {
    component: 'ScreenSite', ...screen,
    title: x('Sitio público', 'Public site'),
    summary: x('La página de la empresa, para quien todavía no usa las aplicaciones.', 'The page of the company, for who does not use the apps yet.'),
    examples: [{ id: 'home', height: 900, title: x('Inicio', 'Home'), template: publicSitePage, data: (L) => ({ services: services(L), clients: clients(L) }) }],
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
          panels: [{ title: L('Mis tareas', 'My tasks'), icon: 'tasks', items: [{ label: L('Aprobar comprobante 1204', 'Approve voucher 1204'), href: '#task', badge: L('Hoy', 'Today'), tone: 'warning' }, { label: L('Revisar la cuenta de cobro 88', 'Review bill 88'), href: '#task', meta: '26/12/2026' }], href: '#tasks', more: L('Ver todas', 'See all') }, { title: L('Agenda', 'Agenda'), icon: 'calendar', items: [{ label: L('Cierre contable del año', 'Year close'), meta: '31/12/2026' }] }, { title: L('Publicaciones', 'Notices'), icon: 'news', rotate: true, items: [[L('Nuevo plan de cuentas 2027', 'New 2027 chart of accounts'), '2026-12-22'], [L('Cierre de la vigencia 2026', 'Closing of the year 2026'), '2026-12-18'], [L('Capacitación en contratación', 'Training on contracting'), '2026-12-15'], [L('Cambios en las solicitudes de CDP', 'Changes in the certificate requests'), '2026-12-10'], [L('Horario de fin de año', 'Year-end hours'), '2026-12-01']].map(([label, date]) => ({ label, date, href: '#news' })) }],
        }),
      },
      {
        id: 'search', height: 720, title: x('Buscar con filtros', 'Search with filters'),
        template: financiero({ module: '«Contabilidad|Accounting»', trail: "['«Procesos|Processes»', '«Radicar destino de compra|Purchase destination»']", active: '#destination', actions: "[{ key: 'new', shortcut: 'Alt+N' }, { key: 'search', shortcut: 'Alt+B' }, 'window', 'duplicate', { key: 'export', items: ['pdf', 'excel'] }]", body: `<ui-search-page title="«Buscar Destinos de Compra|Find Purchase Destinations»" :statuses="statuses" :status="status" :columns="columns" :rows="shown" :total="284" :page="page" :pages="12" :per-page="25" :per-page-options="[25, 50, 100, 250, 500, 1000, 0]" :current="seen" @status="status = $event" @open="seen = $event.id" @page="page = $event">
    <template #filters>
      <ui-input label="«Código|Code»"></ui-input><ui-input label="RP"></ui-input><ui-input class="ui-span-2" label="«Objeto|Purpose»"></ui-input><ui-input class="ui-span-2" label="«Tercero|Party»" placeholder="«Documento o nombre|Document or name»"></ui-input>
      <ui-date-input v-model="from" label="«Fecha inicial|From»"></ui-date-input><ui-date-input v-model="to" label="«Fecha final|To»"></ui-date-input>
    </template>
    <template #cell-status="{ row }"><ui-status :tone="row.status === 'S' ? 'success' : 'danger'" :label="row.status === 'S' ? '«Activo|Active»' : '«Anulado|Voided»'"></ui-status></template>
  </ui-search-page>` }),
        data: (L) => ({
          menu: financieroMenu(L), from: '2026-01-01', to: '2026-12-24', status: '', page: 1, seen: null,
          statuses: [{ value: '', label: L('Todos', 'All'), count: 284 }, { value: 'S', label: L('Activos', 'Active'), count: 237 }, { value: 'N', label: L('Anulados', 'Voided'), count: 47 }],
          columns: [{ key: 'id', label: L('Código radicado', 'Code'), align: 'center' }, { key: 'date', label: L('Fecha', 'Date'), format: 'date' }, { key: 'commitment', label: 'RP', align: 'center' }, { key: 'contract', label: L('Número contrato', 'Contract'), align: 'center' }, { key: 'party', label: L('Tercero', 'Party') }, { key: 'purpose', label: L('Objeto', 'Purpose') }, { key: 'value', label: L('Valor', 'Amount'), format: 'money' }, { key: 'status', label: L('Estado', 'Status'), align: 'center' }],
          rows: Array.from({ length: 18 }, (_, index) => ({ id: 284 - index, date: `2026-12-${String(23 - index).padStart(2, '0')}`, commitment: 1500 - index * 3, contract: `${120 - index}-2026`, party: ['1000000001 - Ana María Rojas Peña', L('900000001 - Ferretería El Tornillo S.A.S.', '900000001 - El Tornillo Hardware'), '1000000002 - Carlos Julio Ávila'][index % 3], purpose: [L('Suministro de papelería', 'Office supplies'), L('Mantenimiento de vías terciarias', 'Rural road maintenance'), L('Apoyo a la gestión', 'Management support')][index % 3], value: 1250000.5 * (index + 1), status: index % 6 === 4 ? 'N' : 'S' })),
        }),
        computed: { shown() { return this.rows.filter((row) => this.status === '' || row.status === this.status); } },
      },
      {
        id: 'form', height: 760, title: x('Crear, por pasos', 'New, in steps'),
        note: x('Cada paso dice qué le falta. El total y los botones van al pie de su tarjeta.', 'Each step says what it lacks. The total and the buttons go at the foot of its card.'),
        template: financiero({ module: 'MIPG', trail: "['«Procesos|Processes»', '«Atención al ciudadano|Citizen service»']", active: '#citizens', actions: "[{ key: 'new', shortcut: 'Alt+N' }, { key: 'save', shortcut: 'Alt+G' }, { key: 'search', shortcut: 'Alt+B' }, 'window', 'duplicate']", body: `<ui-form-page title="«Crear Radicación|New Filing»" :dirty="text !== ''">
    <ui-step-form :steps="steps" :current="current" :missing="missing" save-text="«Radicar|File»" @go="go" @save="save">
      <ui-form-grid v-if="current === 0" :columns="3">
        <ui-select v-model="kind" class="ui-span-2" label="«Tipo de radicación|Kind of filing»" required :options="kinds"></ui-select><ui-input v-model="sheets" label="«N.º de folios|Sheets»" required></ui-input>
        <ui-segmented v-model="way" class="ui-span-full" label="«Medio de recepción|Received by»" required :options="ways"></ui-segmented>
        <ui-textarea v-model="text" class="ui-span-full" label="«Descripción|Description»" required :rows="3" placeholder="«Qué pide o entrega el ciudadano|What the citizen asks for or hands in»"></ui-textarea>
      </ui-form-grid>
      <template v-else-if="current === 1">
        <ui-lookup v-model="party" label="«Tercero|Party»" required :columns="partyColumns" :items="parties"></ui-lookup>
        <ui-form-grid :columns="2"><ui-input label="«Dirección|Address»"></ui-input><ui-input label="«Correo electrónico|Email»"></ui-input><ui-input label="«Teléfono|Phone»"></ui-input><ui-input label="«Celular|Mobile»"></ui-input></ui-form-grid>
      </template>
      <template v-else-if="current === 2">
        <ui-segmented v-model="answer" label="«¿Cómo pide la respuesta?|How do they want the answer?»" :options="answers"></ui-segmented>
        <ui-table removable :columns="officerColumns" :rows="officers" @remove="officers = []"></ui-table>
      </template>
      <ui-details v-else :items="[{ label: '«Tercero|Party»', value: party ? party.name : '' }, { label: '«Folios|Sheets»', value: sheets }, { label: '«Descripción|Description»', value: text, wide: true }]"></ui-details>
      <template #footer><ui-details :items="[{ label: '«Plazo|Due»', value: '«15 días|15 days»' }, { label: '«Número|Number»', value: '«Se asigna al guardar|Given on saving»' }]"></ui-details></template>
    </ui-step-form>
  </ui-form-page>` }),
        data: (L) => ({
          menu: [{ label: L('Procesos', 'Processes'), icon: 'tasks', children: [{ label: L('Atención al ciudadano', 'Citizen service'), href: '#citizens' }, { label: L('Bandeja de respuestas', 'Answers inbox'), href: '#inbox' }] }, { label: L('Informes', 'Reports'), icon: 'chart', href: '#reports' }],
          current: 0, missing: '', kind: 'P', sheets: '3', way: 'V', text: '', answer: 'E', party: { code: '1000000001', name: 'Ana María Rojas Peña' },
          kinds: [{ value: 'P', label: L('Derecho de petición (15 días)', 'Formal request (15 days)') }, { value: 'Q', label: L('Queja (15 días)', 'Complaint (15 days)') }], ways: [{ value: 'V', label: L('Ventanilla', 'Counter') }, { value: 'C', label: L('Correo', 'Email') }, { value: 'T', label: L('Teléfono', 'Phone') }], answers: [{ value: 'N', label: L('No pide', 'None') }, { value: 'E', label: L('Escrita', 'Written') }, { value: 'C', label: L('Correo', 'Email') }],
          partyColumns: [{ key: 'code', label: L('Documento', 'Document') }, { key: 'name', label: L('Nombre', 'Name') }], parties: [{ code: '1000000001', name: 'Ana María Rojas Peña' }, { code: '1000000002', name: 'Carlos Julio Ávila' }],
          officerColumns: [{ key: 'name', label: L('Responsable', 'Person in charge') }, { key: 'office', label: L('Dependencia', 'Office') }, { key: 'task', label: L('Qué hace', 'Task') }], officers: [{ id: 1, name: 'Carlos Julio Ávila', office: L('Secretaría de Planeación', 'Planning office'), task: L('Responde', 'Answers') }],
          steps: [{ label: L('Documento', 'Document'), note: L('Qué se radica', 'What is filed') }, { label: L('Tercero', 'Party'), note: 'Ana María Rojas Peña' }, { label: L('Respuesta', 'Answer'), note: L('1 responsable', '1 person') }, { label: L('Revisar y radicar', 'Review and file') }],
        }),
        methods: {
          go(step) { this.missing = step > 0 && this.text === '' ? L('Falta: descripción', 'Missing: description') : ''; this.current = this.missing ? 0 : step; },
          save() { this.$ui.toast.success(L('Radicación guardada.', 'Filing saved.')); },
        },
      },
      {
        id: 'voucher', height: 760, title: x('Comprobante con su detalle', 'Voucher with its lines'),
        note: x('Dos decimales, como todo lo contable.', 'Two decimals, like everything in accounting.'),
        template: financiero({ module: '«Contabilidad|Accounting»', trail: "['«Procesos|Processes»', '«Comprobante contable|Accounting voucher»']", active: '#voucher', actions: "[{ key: 'new', shortcut: 'Alt+N' }, { key: 'save', shortcut: 'Alt+G' }, { key: 'search', shortcut: 'Alt+B' }, 'window', 'duplicate', { key: 'back', shortcut: 'Alt+R' }]", body: `<div class="ui-page">
    <ui-page-title title="«Crear Comprobante Contable|New Accounting Voucher»" dirty></ui-page-title>
    <ui-filters v-model="folded" :buttons="false">
      <ui-select v-model="kind" class="ui-span-2" label="«Tipo comprobante|Voucher type»" required :options="kinds"></ui-select><ui-input label="«Número|Number»" model-value="1205" disabled></ui-input><ui-date-input v-model="date" label="«Fecha|Date»" required></ui-date-input>
      <ui-input v-model="concept" class="ui-span-3" label="«Concepto|Description»" required></ui-input>
    </ui-filters>
    <ui-panel title="«Agregar línea|Add a line»"><ui-form-row>
      <ui-lookup v-model="account" class="ui-span-2" label="«Cuenta contable|Account»" required :columns="accountColumns" :items="accounts"></ui-lookup>
      <ui-select v-model="center" label="«Centro de costo|Cost center»" required :options="centers"></ui-select>
      <ui-money-input v-model="debit" label="«Débito|Debit»"></ui-money-input><ui-money-input v-model="credit" label="«Crédito|Credit»"></ui-money-input>
      <ui-button variant="primary" icon="add" @click="add">«Agregar línea|Add line»</ui-button>
    </ui-form-row></ui-panel>
    <ui-table fill removable remove-text="«Quitar la línea|Remove the line»" :columns="columns" :rows="rows" :totals="totals" @remove="remove"></ui-table>
  </div>` }),
        data: (L) => ({
          menu: financieroMenu(L), folded: false, kind: 'C', date: '2026-12-24', concept: L('Causación de servicios de diciembre', 'December services'), center: '01', debit: null, credit: null, account: { code: '110505', name: L('Caja principal', 'Main cash') },
          kinds: [{ value: 'C', label: L('Causación', 'Accrual') }, { value: 'A', label: L('Ajuste', 'Adjustment') }], centers: [{ value: '01', label: L('01 - Administración', '01 - Administration') }, { value: '02', label: L('02 - Planeación', '02 - Planning') }],
          accountColumns: [{ key: 'code', label: L('Cuenta', 'Account') }, { key: 'name', label: L('Nombre', 'Name') }], accounts: [{ code: '110505', name: L('Caja principal', 'Main cash') }, { code: '511117', name: L('Servicios públicos', 'Utilities') }],
          columns: [{ key: 'account', label: L('Cuenta', 'Account'), secondary: 'accountName' }, { key: 'party', label: L('Tercero', 'Party') }, { key: 'center', label: L('Centro de costo', 'Cost center') }, { key: 'detail', label: L('Detalle', 'Detail') }, { key: 'debit', label: L('Débito', 'Debit'), format: 'money' }, { key: 'credit', label: L('Crédito', 'Credit'), format: 'money' }],
          rows: [{ id: 1, account: '511117', accountName: L('Servicios públicos', 'Utilities'), party: L('Empresa de Servicios Públicos', 'Utilities Company'), center: '01', detail: L('Energía de diciembre', 'December power'), debit: 4218350.75, credit: 0 }, { id: 2, account: '511117', accountName: L('Servicios públicos', 'Utilities'), party: L('Empresa de Servicios Públicos', 'Utilities Company'), center: '02', detail: L('Acueducto de diciembre', 'December water'), debit: 1036900, credit: 0 }, { id: 3, account: '240101', accountName: L('Bienes y servicios por pagar', 'Goods and services payable'), party: L('Empresa de Servicios Públicos', 'Utilities Company'), center: '01', detail: L('Por pagar', 'Payable'), debit: 0, credit: 5255250.75 }],
        }),
        computed: { totals() { return { detail: L('Sumas iguales', 'Totals'), debit: this.rows.reduce((sum, row) => sum + row.debit, 0), credit: this.rows.reduce((sum, row) => sum + row.credit, 0) }; } },
        methods: {
          add() { this.rows = [...this.rows, { id: Date.now(), account: this.account.code, accountName: this.account.name, party: 'Ana María Rojas Peña', center: this.center, detail: this.concept, debit: this.debit || 0, credit: this.credit || 0 }]; this.debit = null; this.credit = null; },
          async remove(row) {
            const isSure = !(row.debit || row.credit) || await this.$ui.confirm({ title: L('¿Quitar la línea?', 'Remove the line?'), message: row.accountName, tone: 'danger', confirmText: L('Quitar', 'Remove') });
            if (isSure) { this.rows = this.rows.filter((item) => item !== row); }
          },
        },
      },
    ],
  },
];
