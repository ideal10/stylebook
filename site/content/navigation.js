import { x } from './text.js';

const menu = (L) => [
  { label: L('Inicio', 'Home'), icon: 'home', href: '#home' },
  { label: L('Presupuesto', 'Budget'), icon: 'chart', children: [
    { label: L('Gastos', 'Spending'), children: [{ label: L('Crear CDP', 'New certificate'), href: '#cdp-new' }, { label: L('Buscar CDP', 'Find certificates'), href: '#cdp' }] },
    { label: L('Informes', 'Reports'), href: '#reports' },
  ] },
  { label: L('Tesorería', 'Treasury'), icon: 'money', badge: '3', children: [{ label: L('Recibos de caja', 'Cash receipts'), href: '#receipts' }, { label: L('Predial', 'Property tax'), href: '#property' }] },
  { label: L('Contratos', 'Contracts'), icon: 'contract', href: '#contracts' },
];

export default [
  {
    component: 'UiNavbar',
    title: x('Barra superior', 'Navbar'),
    summary: x('La barra de las aplicaciones de oficina: a la izquierda, dónde está; a la derecha, en qué entidad y quién es.', 'The bar of the office apps: on the left, where you are; on the right, for which entity and who you are.'),
    use: [x('Una por aplicación, siempre en el mismo lugar y con el mismo contenido.', 'One per app, always in the same place with the same content.')],
    examples: [
      {
        id: 'office', title: x('Completa', 'Complete'),
        template: `<ui-navbar menu-toggle help product="IDEAL 10" module="«Presupuesto|Budget»" :trail="trail" :entity="entity" :user="user" :user-menu="menu">
  <template #actions><ui-badge tone="info" label="«Vigencia 2026|Year 2026»"></ui-badge></template>
</ui-navbar>`,
        data: (L) => ({ trail: [L('Gastos', 'Spending'), L('Crear CDP', 'New certificate')], entity: { name: L('Alcaldía de La Unión', 'La Unión Town Hall'), detail: 'NIT 800.100.200-3' }, user: { name: 'Ana Rojas', detail: L('Secretaria de Hacienda', 'Finance secretary'), note: L('Último ingreso: hoy 7:58 a. m.', 'Last sign-in: today 7:58 AM') }, menu: [{ label: L('Mi cuenta', 'My account'), icon: 'user' }, { label: L('Cambiar contraseña', 'Change password'), icon: 'lock' }, { divider: true }, { label: L('Salir', 'Sign out'), icon: 'logout' }] }),
      },
      {
        id: 'simple', title: x('Solo el producto y la persona', 'Only the product and the person'),
        template: `<ui-navbar product="AMS" :user="{ name: 'Carlos Ávila', detail: '«Catastro|Land registry»' }"></ui-navbar>`,
      },
    ],
  },
  {
    component: 'UiPublicNavbar',
    title: x('Barra pública', 'Public navbar'),
    summary: x('La barra de las páginas que ven los ciudadanos. En el teléfono se pliega en un botón.', 'The bar of the pages citizens see. On a phone it folds into a button.'),
    examples: [
      {
        id: 'public', title: x('Portal de trámites', 'Citizen portal'),
        template: `<div data-ui-theme="portal" data-ui-density="comfortable">
  <ui-public-navbar name="«Alcaldía de La Unión|La Unión Town Hall»" detail="«Trámites en línea|Online services»" :links="links">
    <ui-button variant="primary" icon="login">«Ingresar|Sign in»</ui-button>
  </ui-public-navbar>
</div>`,
        data: (L) => ({ links: [{ label: L('Predial', 'Property tax'), href: '#/c/UiPublicNavbar', active: true }, { label: L('Industria y comercio', 'Business tax'), href: '#/c/UiPublicNavbar' }, { label: L('Certificados', 'Certificates'), href: '#/c/UiPublicNavbar' }] }),
      },
    ],
  },
  {
    component: 'UiSidebar',
    title: x('Menú lateral', 'Sidebar'),
    summary: x('El menú de un módulo, en los niveles que tenga. Se abre solo donde está la página actual.', 'The menu of a module, in as many levels as it has. It opens by itself where the current page is.'),
    examples: [
      {
        id: 'levels', title: x('Con niveles', 'With levels'),
        template: `<div style="width: 16rem"><ui-sidebar :items="items" :active="active" @navigate="go"></ui-sidebar></div>`,
        data: (L) => ({ active: '#cdp', items: menu(L) }),
        methods: { go(item, event) { event.preventDefault(); this.active = item.href; } },
      },
    ],
  },
  {
    component: 'UiMenuSearch',
    title: x('Buscador del menú', 'Menu search'),
    summary: x('Encuentra una opción por su nombre, sin recorrer el menú. Con estrellas, guarda las favoritas.', 'Finds an option by name, without walking the menu. With stars, it keeps the favorites.'),
    examples: [
      {
        id: 'search', title: x('Con favoritos', 'With favorites'),
        note: x('Escriba "predial": las palabras van en cualquier orden y sin tildes.', 'Type "property": words go in any order and without accents.'),
        template: `<div style="max-width: 24rem"><ui-menu-search :items="items" starred :favorites="favorites" @favorite="toggle"></ui-menu-search></div>`,
        data: (L) => ({ favorites: ['#cdp'], items: [{ label: L('Certificado de disponibilidad', 'Availability certificate'), module: L('Presupuesto', 'Budget'), href: '#cdp' }, { label: L('Recibo de caja', 'Cash receipt'), module: L('Tesorería', 'Treasury'), href: '#receipt' }, { label: L('Impuesto predial', 'Property tax'), module: L('Tesorería', 'Treasury'), href: '#property' }] }),
        methods: { toggle(item) { this.favorites = this.favorites.includes(item.href) ? this.favorites.filter((href) => href !== item.href) : [...this.favorites, item.href]; } },
      },
    ],
  },
  {
    component: 'UiTabs',
    title: x('Pestañas', 'Tabs'),
    summary: x('Partes de una misma cosa que no hace falta ver juntas.', 'Parts of the same thing that need not be seen together.'),
    use: [x('Marque con `error` la pestaña donde hay algo por corregir.', 'Mark with `error` the tab where something needs fixing.')],
    avoid: [x('Pasos que van en orden: para eso están los pasos.', 'Steps that go in order: that is what the steps are for.')],
    examples: [
      {
        id: 'tabs', title: x('Con cuenta, error y bloqueada', 'With a count, an error and a locked one'),
        note: x('Lo escrito en una pestaña no se pierde al pasar a otra.', 'What was typed in one tab is not lost when moving to another.'),
        template: `<ui-tabs v-model="tab" label="«Contrato|Contract»" :tabs="tabs">
  <template #panel-data><ui-input v-model="name" label="«Contratista|Contractor»"></ui-input></template>
  <template #panel-lines>«Tres rubros.|Three budget lines.»</template>
  <template #panel-policies>«Falta la póliza de cumplimiento.|The performance bond is missing.»</template>
</ui-tabs>`,
        data: (L) => ({ tab: 'data', name: 'Carlos Julio Ávila', tabs: [{ key: 'data', label: L('Datos', 'Data'), icon: 'document' }, { key: 'lines', label: L('Rubros', 'Lines'), count: 3 }, { key: 'policies', label: L('Pólizas', 'Bonds'), error: true }, { key: 'closing', label: L('Liquidación', 'Settlement'), disabled: true }] }),
      },
    ],
  },
  {
    component: 'UiSteps',
    title: x('Pasos', 'Steps'),
    summary: x('Dónde va un proceso que tiene orden.', 'Where a process with an order stands.'),
    examples: [
      {
        id: 'steps', title: x('Avanzar por los pasos', 'Moving through the steps'),
        template: `<ui-steps :steps="steps" :current="current"></ui-steps>
<div class="ui-btn-group" style="margin-top: .75rem">
  <ui-button :disabled="current === 0" @click="current = current - 1">«Anterior|Back»</ui-button>
  <ui-button variant="primary" :disabled="current === 3" @click="current = current + 1">«Siguiente|Next»</ui-button>
</div>`,
        data: (L) => ({ current: 1, steps: [{ label: L('Solicitud', 'Request'), note: '18/12/2026' }, { label: 'CDP', note: L('En revisión', 'Under review') }, { label: L('Contrato', 'Contract') }, { label: L('Pago', 'Payment') }] }),
      },
      {
        id: 'error', title: x('Con un paso devuelto', 'With a step sent back'),
        template: `<ui-steps :steps="steps"></ui-steps>`,
        data: (L) => ({ steps: [{ label: L('Recibido', 'Received'), state: 'done' }, { label: L('Devuelto', 'Sent back'), note: L('Falta la firma', 'The signature is missing'), state: 'error' }, { label: L('Aprobado', 'Approved'), state: 'pending' }] }),
      },
    ],
  },
  {
    component: 'UiStepTitle',
    title: x('Título de paso', 'Step title'),
    summary: x('El título numerado de una parte de un formulario.', 'The numbered heading of a part of a form.'),
    examples: [
      { id: 'step', title: x('En un panel', 'In a panel'), template: `<ui-panel>\n  <ui-step-title :number="1">«Escoja el tercero|Choose the party»</ui-step-title>\n  <ui-step-title :number="2">«Agregue los rubros|Add the budget lines»</ui-step-title>\n</ui-panel>` },
    ],
  },
  {
    component: 'UiBreadcrumb',
    title: x('Ruta', 'Breadcrumb'),
    summary: x('Dónde está la página, con enlaces para volver.', 'Where the page is, with links to go back.'),
    examples: [
      {
        id: 'trail', title: x('Tres niveles', 'Three levels'),
        template: `<ui-breadcrumb :items="[{ label: '«Tesorería|Treasury»', href: '#/c/UiBreadcrumb' }, { label: '«Recibos|Receipts»', href: '#/c/UiBreadcrumb' }, '«Recibo 1204|Receipt 1204»']"></ui-breadcrumb>`,
      },
    ],
  },
  {
    component: 'UiDocumentHeader',
    title: x('Encabezado de pantalla', 'Document header'),
    summary: x('Con lo que abre cada pantalla: qué es, qué se hace aquí, en qué estado está y sus datos clave.', 'What every screen opens with: what it is, what is done here, its status and its key data.'),
    examples: [
      {
        id: 'document', title: x('Un documento', 'A document'),
        note: x('El estado le da el color a la línea de arriba.', 'The status colors the line on top.'),
        template: `<ui-document-header section="«Presupuesto · Gastos|Budget · Spending»" title="«Certificado de disponibilidad|Availability certificate»" icon="document" action="«Ver|View»" :number="number" :last-number="1210" :status="status" :data="data" @go="number = $event"></ui-document-header>`,
        data: (L) => ({ number: 1204, status: { label: L('Activo', 'Active'), tone: 'success' }, data: [{ label: L('Fecha', 'Date'), value: '22/12/2026' }, { label: L('Valor', 'Amount'), value: '$12,500,000.00' }, { label: L('Saldo', 'Balance'), value: '$4,100,000.00' }] }),
      },
      {
        id: 'search', title: x('Una pantalla de búsqueda', 'A search screen'),
        template: `<ui-document-header section="«Tesorería|Treasury»" title="«Recibos de caja|Cash receipts»" icon="receipt" action="«Buscar|Search»"></ui-document-header>`,
      },
    ],
  },
  {
    component: 'UiFormStatus',
    title: x('Estado del formulario', 'Form status'),
    summary: x('Si se crea o se edita, y si hay cambios sin guardar.', 'Whether it creates or edits, and whether there are unsaved changes.'),
    examples: [
      {
        id: 'modes', title: x('Los cuatro modos', 'The four modes'),
        template: `<div style="display: grid; gap: .5rem; justify-items: start">
  <ui-form-status mode="creating"></ui-form-status>
  <ui-form-status mode="editing" dirty></ui-form-status>
  <ui-form-status mode="open"></ui-form-status>
  <ui-form-status mode="closed"></ui-form-status>
</div>`,
      },
    ],
  },
  {
    component: 'UiFilters',
    title: x('Filtros', 'Filters'),
    summary: x('Los filtros de una búsqueda, con Buscar y Limpiar. Enter en cualquier campo busca.', 'The filters of a search, with Search and Clear. Enter in any field searches.'),
    examples: [
      {
        id: 'filters', title: x('Que se pliegan', 'That fold'),
        note: x('La pestaña de abajo los guarda para que la tabla tenga más alto.', 'The tab below puts them away so the table gets more height.'),
        template: `<ui-filters v-model="folded" foldable @search="asked = number || '*'" @clear="number = ''">
  <ui-input v-model="number" label="«Número|Number»"></ui-input>
  <ui-date-range v-model="range" class="ui-span-2" label="«Fechas|Dates»"></ui-date-range>
</ui-filters>
<p class="ui-field__hint">search: {{ asked || '—' }}</p>`,
        data: () => ({ folded: false, asked: '', number: '', range: { from: '2026-12-01', to: '2026-12-23' } }),
      },
    ],
  },
  {
    component: 'UiModuleCard',
    title: x('Tarjeta de módulo', 'Module card'),
    summary: x('Un módulo en la página de inicio. Van dentro de `ui-modules`.', 'A module on the home page. They go inside `ui-modules`.'),
    examples: [
      {
        id: 'modules', title: x('Con pendientes y sin permiso', 'With pending work, and with no permission'),
        template: `<div class="ui-modules">
  <ui-module-card name="«Presupuesto|Budget»" text="«CDP, RP y obligaciones|Certificates and commitments»" icon="chart" href="#/c/UiModuleCard"></ui-module-card>
  <ui-module-card name="«Tesorería|Treasury»" text="«Recaudos y pagos|Receipts and payments»" icon="money" :badge="3" href="#/c/UiModuleCard"></ui-module-card>
  <ui-module-card name="«Nómina|Payroll»" text="«Sin permiso|No permission»" icon="users" disabled></ui-module-card>
</div>`,
      },
    ],
  },
  {
    component: 'UiFooter',
    title: x('Pie de página', 'Footer'),
    summary: x('El cierre de una página pública: la entidad y sus enlaces.', 'The end of a public page: the entity and its links.'),
    examples: [
      {
        id: 'footer', title: x('Con enlaces', 'With links'),
        template: `<ui-footer text="«Alcaldía de La Unión · Carrera 5 # 10-20|La Unión Town Hall · Carrera 5 # 10-20»" :links="[{ label: '«Contacto|Contact»', href: '#/c/UiFooter' }, { label: '«Tratamiento de datos|Data policy»', href: '#/c/UiFooter' }]"></ui-footer>`,
      },
    ],
  },
];
