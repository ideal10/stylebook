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

/* The entries of the property tax module of AMS. */
const modules = (L) => [
  { key: 'treasury', label: L('Tesorería', 'Treasury'), icon: 'building', href: '#treasury' },
  { key: 'people', label: L('Recursos humanos', 'Human resources'), icon: 'users', href: '#people' },
  { key: 'admin', label: L('Administración', 'Administration'), icon: 'shield', href: '#admin' },
];
const treasury = (L) => [
  { label: L('Inicio', 'Home'), href: '#treasury' },
  { label: L('Predios', 'Properties'), href: '#properties' },
  { label: L('Documentos', 'Documents'), children: [{ label: L('Facturas', 'Invoices'), href: '#invoices' }, { label: L('Estados de cuenta', 'Account statements'), href: '#statements' }, { label: L('Paz y salvos', 'Clearance certificates'), href: '#clearance' }] },
  { label: L('Actos administrativos', 'Administrative acts'), children: [{ label: L('Acuerdos de pago', 'Payment agreements'), href: '#agreements' }, { label: L('Exoneraciones', 'Exemptions'), href: '#exemptions' }] },
  { label: L('Procesos', 'Processes'), children: [{ label: L('Mutaciones', 'Mutations'), href: '#mutations' }, { label: L('Importaciones', 'Imports'), href: '#imports' }] },
  { label: L('Parametrización', 'Settings'), children: [{ label: L('Estatutos', 'Statutes'), href: '#statutes' }, { label: L('Conceptos', 'Concepts'), href: '#concepts' }] },
];

export default [
  {
    component: 'UiModuleNav',
    title: x('Barra con el menú arriba', 'Navbar with the menu on top'),
    summary: x('La barra de AMS: el módulo, sus entradas, el buscador y la persona. Lo que no cabe pasa a "Más"; en el teléfono, todo.', 'The bar of AMS: the module, its entries, the search and the person. What does not fit goes into "More"; on a phone, everything.'),
    use: [x('En AMS. Financiero lleva sus menús al lado, con `UiSidebar`, porque tienen más niveles.', 'In AMS. Financiero keeps its menus on the side, with `UiSidebar`, because they have more levels.')],
    examples: [
      {
        id: 'office', title: x('Completa', 'Complete'),
        template: `<ui-module-nav product="AMS" :modules="modules" module="treasury" :items="items" :active="active" :user="{ name: 'Ana Rojas' }" searchable @navigate="go"></ui-module-nav>`,
        data: (L) => ({ active: '#properties', modules: modules(L), items: treasury(L) }),
        methods: { go(item, event) { event.preventDefault(); this.active = item.href; } },
      },
      {
        id: 'compact', title: x('Dentro de Financiero', 'Inside Financiero'),
        template: `<ui-module-nav compact :items="items" active="#invoices" searchable></ui-module-nav>`,
        data: (L) => ({ items: treasury(L) }),
      },
    ],
  },
  {
    component: 'UiPageTitle',
    title: x('Título de la página', 'Page title'),
    summary: x('El título de una pantalla, con su icono y una línea verde gruesa arriba. Dice completo lo que hace la pantalla.', 'The title of a screen, with its icon and a thick green line on top. It says in full what the screen does.'),
    use: [x('Todas las pantallas llevan uno: «Crear Solicitud de CDP», «Editar Solicitud de CDP», «Buscar Solicitud de CDP».', 'Every screen has one: “New CDP Request”, “Edit CDP Request”, “Find CDP Request”.')],
    avoid: [x('El módulo o la ruta del menú: ya los dice la barra de arriba. Y «Crear» o «Editar» en una etiqueta aparte: son parte del título.', 'The module or the path of the menu: the bar above already says them. And “New” or “Edit” in a label of its own: they are part of the title.')],
    examples: [
      { id: 'plain', title: x('Solo el título', 'Only the title'), template: `<ui-page-title title="«Crear Solicitud de CDP|New CDP Request»"></ui-page-title>` },
      {
        id: 'dirty', title: x('Con cambios sin guardar', 'With unsaved changes'),
        note: x('El aviso aparece con el primer cambio y se va al guardar. Sirve igual al crear y al editar.', 'The notice shows with the first change and goes away on saving. It is the same for new and edit screens.'),
        template: `<ui-page-title title="«Editar Solicitud de CDP|Edit CDP Request»" :dirty="purpose !== saved"></ui-page-title>
<ui-input v-model="purpose" label="«Objeto|Purpose»" style="margin-top: .75rem"></ui-input>`,
        data: (L) => ({ purpose: L('Suministro de papelería y tóner', 'Paper and toner'), saved: L('Suministro de papelería', 'Paper') }),
      },
      { id: 'full', title: x('Con texto y botones', 'With text and buttons'), template: `<ui-page-title icon="users" title="«Clientes|Clients»" text="«Las entidades que se muestran en el sitio.|The entities shown on the site.»"><template #actions><ui-button variant="primary" icon="add">«Nuevo cliente|New client»</ui-button></template></ui-page-title>` },
    ],
  },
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
        data: (L) => ({ trail: [L('Gastos', 'Spending'), L('Crear CDP', 'New certificate')], entity: { name: L('Alcaldía de Ejemplo', 'Example Town Hall'), detail: 'NIT 900.000.000-0' }, user: { name: 'Ana Rojas', detail: L('Secretaria de Hacienda', 'Finance secretary'), note: L('Último ingreso: hoy 7:58 a. m.', 'Last sign-in: today 7:58 AM') }, menu: [{ label: L('Mi cuenta', 'My account'), icon: 'user' }, { label: L('Cambiar contraseña', 'Change password'), icon: 'lock' }, { divider: true }, { label: L('Salir', 'Sign out'), icon: 'logout' }] }),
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
        template: `<div data-ui-density="normal">
  <ui-public-navbar name="«Alcaldía de Ejemplo|Example Town Hall»" detail="«Trámites en línea|Online services»" :links="links">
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
      {
        id: 'groups', title: x('Con grupos', 'With groups'), note: x('Como en el panel de administración de AMS.', 'As in the admin panel of AMS.'),
        template: `<div style="width: 16rem"><ui-sidebar :items="items" active="#clients"></ui-sidebar></div>`,
        data: (L) => ({ items: [{ label: L('Inicio', 'Home'), icon: 'home', href: '#home' }, { group: true, label: L('Contenido', 'Content') }, { label: L('Servicios', 'Services'), icon: 'briefcase', href: '#services' }, { label: L('Clientes', 'Clients'), icon: 'users', href: '#clients' }, { group: true, label: L('Contacto', 'Contact') }, { label: L('Mensajes', 'Messages'), icon: 'mail', href: '#messages', badge: 2 }] }),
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
        template: `<ui-steps clickable :steps="steps" :current="current" @go="current = $event"></ui-steps>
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
    component: 'UiStepForm',
    title: x('Formulario por pasos', 'Form in steps'),
    summary: x('La tarjeta de los pasos y, debajo, la del paso actual con sus totales y botones al pie.', 'The card of the steps and, under it, the one of the current step with its totals and buttons at the bottom.'),
    use: [x('Las dos tarjetas miden lo mismo: 768px, 1152px, 1536px… lo mayor que quepa, de a medio 768. Por debajo de 768px toman todo el ancho.', 'Both cards measure the same: 768px, 1152px, 1536px… the largest that fits, in halves of 768. Under 768px they take the whole width.')],
    examples: [
      {
        id: 'form', title: x('Tres pasos', 'Three steps'),
        note: x('La página decide en `go` si se puede salir del paso.', 'The page decides on `go` whether the step can be left.'),
        template: `<ui-step-form :steps="steps" :current="current" :saving="saving" @go="current = $event" @save="save">
  <ui-form-grid v-if="current === 0" :columns="2"><ui-date-input v-model="date" quick label="«Fecha|Date»" required></ui-date-input><ui-input v-model="purpose" label="«Objeto|Purpose»" required></ui-input></ui-form-grid>
  <ui-money-input v-else-if="current === 1" v-model="value" label="«Valor|Amount»" required></ui-money-input>
  <ui-details v-else :items="[{ label: '«Objeto|Purpose»', value: purpose }, { label: '«Valor|Amount»', value: value, format: 'money' }]"></ui-details>
  <template #footer><ui-summary :items="[{ label: '«Total|Total»', value: value, format: 'money', strong: true }]"></ui-summary></template>
</ui-step-form>`,
        data: (L) => ({ current: 0, saving: false, date: '2026-12-22', purpose: L('Suministro de papelería', 'Office supplies'), value: 12500000, steps: [{ label: L('Datos', 'Data') }, { label: L('Rubros', 'Budget lines') }, { label: L('Revisar y guardar', 'Review and save') }] }),
        methods: { save() { this.saving = true; setTimeout(() => { this.saving = false; }, 800); } },
      },
      {
        id: 'cards', title: x('Con cada parte en su tarjeta', 'With each part in its card'),
        note: x('Para pasos con más de una pregunta. La línea del paso (`text`) sale bajo los pasos.', 'For steps with more than one question. The line of the step (`text`) shows under the steps.'),
        template: `<ui-step-form cards :steps="steps" :current="current" @go="current = $event">
  <ui-panel title="«¿Con qué se soporta?|What supports it?»"><ui-input v-model="act" label="«Número del acto|Number of the act»" required></ui-input></ui-panel>
  <ui-panel title="«¿De qué presupuesto sale?|Which budget does it come from?»"><ui-date-input v-model="date" label="«Fecha|Date»" required></ui-date-input></ui-panel>
  <template #footer><ui-details :items="[{ label: '«Valor|Amount»', value: 12500000, format: 'money', accent: true }]"></ui-details></template>
</ui-step-form>`,
        data: (L) => ({ current: 0, act: '145', date: '2026-12-22', steps: [{ label: L('Soporte', 'Support'), text: L('Diga con qué se soporta y de qué presupuesto sale.', 'Say what supports it and which budget it comes from.') }, { label: L('Revisar y guardar', 'Review and save') }] }),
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
    component: 'UiDocumentCard',
    title: x('Tarjeta del documento', 'Document card'),
    summary: x('Los datos del documento que está abierto, con las flechas para pasar al anterior y al siguiente. Va debajo del título.', 'The data of the document that is open, with the arrows to the previous and the next one. It goes under the title.'),
    examples: [
      {
        id: 'document', title: x('Un documento', 'A document'),
        note: x('El estado le da el color a la línea de arriba. Escriba otro número y pulse Enter para abrirlo. La pestaña de abajo pliega los datos.', 'The status colors the line on top. Type another number and press Enter to open it. The tab below folds the data.'),
        template: `<ui-document-card label="«Solicitud|Request»" :number="number" :last-number="1210" :status="status" :data="data" @go="number = $event"></ui-document-card>`,
        data: (L) => ({ number: 1204, status: { label: L('Activo', 'Active'), tone: 'success' }, data: [{ label: L('Fecha', 'Date'), value: '2026-12-22', format: 'date' }, { label: L('Valor', 'Amount'), value: 12500000, format: 'money' }, { label: L('Saldo', 'Balance'), value: 4100000, format: 'money' }] }),
      },
      {
        id: 'gaps', title: x('Cuando faltan números', 'When there are gaps'),
        note: x('`previous` y `next` dicen a cuál va cada flecha; con null se apaga.', '`previous` and `next` say where each arrow goes; null turns it off.'),
        template: `<ui-document-card label="«Solicitud|Request»" :number="1204" :previous="1198" :next="null" :last-number="1204" :status="{ label: '«Anulado|Voided»', tone: 'danger' }" :data="[{ label: '«Anulado el|Voided on»', value: '2026-12-23', format: 'date' }]"></ui-document-card>`,
      },
    ],
  },
  {
    component: 'UiFormStatus',
    title: x('Cambios sin guardar', 'Unsaved changes'),
    summary: x('Avisa que hay cambios sin guardar, y no muestra nada si no los hay. El título de la página ya lo trae.', 'Says that there are unsaved changes, and shows nothing when there are none. The page title already has it.'),
    examples: [
      {
        id: 'dirty', title: x('Con un cambio', 'With a change'),
        template: `<ui-form-status :dirty="dirty"></ui-form-status>
<ui-switch v-model="dirty" label="«Hay cambios|There are changes»" style="margin-top: .5rem"></ui-switch>`,
        data: () => ({ dirty: true }),
      },
    ],
  },
  {
    component: 'UiFilters',
    title: x('Filtros', 'Filters'),
    summary: x('Los filtros de una búsqueda, con Buscar y Limpiar. Enter en cualquier campo busca.', 'The filters of a search, with Search and Clear. Enter in any field searches.'),
    examples: [
      {
        id: 'filters', title: x('Siempre se pliegan', 'They always fold'),
        note: x('La pestaña de abajo los guarda para que la tabla tenga más alto.', 'The tab below puts them away so the table gets more height.'),
        template: `<ui-filters @search="asked = number || '*'" @clear="number = ''">
  <ui-input v-model="number" label="«Número|Number»"></ui-input>
  <ui-date-range v-model="range" class="ui-span-2" label="«Fechas|Dates»"></ui-date-range>
</ui-filters>
<p class="ui-field__hint">search: {{ asked || '—' }}</p>`,
        data: () => ({ asked: '', number: '', range: { from: '2026-12-01', to: '2026-12-23' } }),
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
      {
        id: 'rows', title: x('En fila, como en AMS', 'In a row, as in AMS'),
        template: `<div class="ui-modules">
  <ui-module-card row name="«Tesorería|Treasury»" text="«Predios, documentos de cobro y procesos|Properties, bills and processes»" icon="building" href="#treasury"></ui-module-card>
  <ui-module-card row name="«Administración|Administration»" text="«Roles, usuarios y auditoría|Roles, users and audit log»" icon="shield" href="#admin"></ui-module-card>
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
        template: `<ui-footer text="«Alcaldía de Ejemplo · Carrera 0 # 0-00|Example Town Hall · Carrera 0 # 0-00»" :links="[{ label: '«Contacto|Contact»', href: '#/c/UiFooter' }, { label: '«Tratamiento de datos|Data policy»', href: '#/c/UiFooter' }]"></ui-footer>`,
      },
    ],
  },
];
