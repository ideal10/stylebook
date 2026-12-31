import { x } from './text.js';

/** What the server of Financiero gives. */
const frame = (L) => ({
  logo: '', home: '#home', module: { id: 3, name: L('Presupuesto', 'Budget') }, trail: [L('Gastos', 'Spending'), 'CDP'],
  menu: [
    { label: L('Inicio', 'Home'), href: '#home' },
    { label: L('Gastos', 'Spending'), badge: '3', badgeTitle: L('3 pendientes', '3 pending'), children: [{ label: 'CDP', href: '#cdp', active: true }, { label: L('Solicitudes', 'Requests'), href: '#requests', badge: '3', badgeTitle: L('3 pendientes', '3 pending') }] },
    { label: L('Informes', 'Reports'), children: [{ label: L('Ejecución de gastos', 'Spending to date'), href: '#spending' }] },
  ],
  entity: { name: L('Alcaldía de Ejemplo', 'Example Town Hall'), detail: 'NIT 900.000.000-0' }, user: { name: 'Ana Rojas', detail: L('Secretaria de Hacienda', 'Finance secretary') }, login: null,
  links: { profile: '#profile', logout: '#logout', help: '#help' }, version: 'v1.0.0',
});

/* Full pages: the site shows them in a frame of the width you choose. */
export default [
  {
    component: 'UiAppLayout', frame: true,
    title: x('Aplicación de oficina', 'Office app'),
    summary: x('El marco de las aplicaciones internas: barra, menú, acciones y página. La página se queda quieta; se desplaza su contenido.', 'The frame of the internal apps: bar, menu, actions and page. The page stays still; its content scrolls.'),
    examples: [
      {
        id: 'app', height: 560, title: x('Marco completo con una búsqueda', 'The whole frame with a search'),
        note: x('Con `storage-key`, el menú recuerda si estaba plegado. En una ventana angosta va sobre la página: empieza plegado y se cierra con Escape.', 'With `storage-key`, the menu remembers if it was folded. On a narrow window it goes over the page: it starts folded and Escape closes it.'),
        template: `<ui-app-layout>
  <template #navbar="{ toggle }"><ui-navbar menu-toggle module="«Tesorería|Treasury»" :trail="['«Recibos de caja|Cash receipts»']" :entity="{ name: '«Alcaldía de Ejemplo|Example Town Hall»', detail: 'NIT 900.000.000-0' }" :user="{ name: 'Ana Rojas', detail: '«Tesorera|Treasurer»' }" @toggle-menu="toggle"></ui-navbar></template>
  <template #sidebar><ui-sidebar :items="menu" :active="active" @navigate="go"></ui-sidebar></template>
  <template #toolbar><ui-toolbar :actions="['new', 'search', { key: 'export', items: ['pdf', 'excel'] }]"></ui-toolbar></template>
  <ui-search-page title="«Buscar Recibo de Caja|Find Cash Receipt»" :columns="columns" :rows="rows" :total="1284" :page="page" :pages="26" @page="page = $event">
    <template #filters><ui-input v-model="number" label="«Número|Number»"></ui-input><ui-input v-model="party" class="ui-span-2" label="«Tercero|Party»"></ui-input></template>
  </ui-search-page>
</ui-app-layout>`,
        data: (L) => ({
          active: '#receipts', page: 1, number: '', party: '',
          menu: [{ label: L('Inicio', 'Home'), icon: 'home', href: '#home' }, { label: L('Recaudos', 'Receipts'), icon: 'receipt', children: [{ label: L('Recibos de caja', 'Cash receipts'), href: '#receipts' }, { label: L('Consignaciones', 'Deposits'), href: '#deposits' }] }, { label: L('Pagos', 'Payments'), icon: 'money', href: '#payments' }],
          columns: [{ key: 'id', label: L('Recibo', 'Receipt') }, { key: 'date', label: L('Fecha', 'Date'), format: 'date' }, { key: 'party', label: L('Tercero', 'Party') }, { key: 'value', label: L('Valor', 'Amount'), format: 'money' }],
          rows: Array.from({ length: 14 }, (_, index) => ({ id: 1204 - index, date: '2026-12-22', party: ['Ana María Rojas Peña', 'Carlos Julio Ávila', L('Ferretería El Tornillo S.A.S.', 'El Tornillo Hardware')][index % 3], value: 18500 * (index + 3) })),
        }),
        methods: { go(item, event) { event.preventDefault(); this.active = item.href; } },
      },
    ],
  },
  {
    component: 'UiAppFrame', frame: true,
    title: x('Barra y menú con los datos del servidor', 'Bar and menu from the data of the server'),
    summary: x('El marco de Financiero ya armado: la barra, el menú, el menú de la persona, la ayuda y la apariencia. El servidor da los datos y la aplicación, la página.', 'The frame of Financiero ready made: the bar, the menu, the menu of the person, the help and the appearance. The server gives the data and the app, the page.'),
    use: [
      x('En las pantallas nuevas, como componente. En las páginas de otro estilo, con `stylebook.frame.js`: vea Usarlo en Financiero.', 'On the new screens, as a component. On pages of another style, with `stylebook.frame.js`: see Use it in Financiero.'),
      x('Un `ref` al marco da `menu`, el elemento que se desplaza, y `setBadge(href, value, title)`, para una cuenta que cambia con la página abierta. El menú que contiene la opción la sigue.', 'A `ref` to the frame gives `menu`, the element that scrolls, and `setBadge(href, value, title)`, for a count that changes with the page open. The menu that holds the option follows it.'),
    ],
    avoid: [x('Usarlo si la barra o el menú llevan otras cosas: para eso está `UiAppLayout` con `UiNavbar` y `UiSidebar`.', 'Using it when the bar or the menu hold other things: for that there is `UiAppLayout` with `UiNavbar` and `UiSidebar`.')],
    examples: [
      {
        id: 'frame', height: 560, title: x('Una pantalla nueva', 'A new screen'),
        note: x('Apariencia, en el menú de la persona, cambia la página al instante y se guarda en este navegador.', 'Appearance, in the menu of the person, changes the page at once and is kept in this browser.'),
        template: `<ui-app-frame :frame="frame" :read-help="readHelp">
  <template #toolbar><ui-toolbar :actions="['new', 'search']"></ui-toolbar></template>
  <ui-panel title="«Contenido|Content»">«La página va aquí.|The page goes here.»</ui-panel>
</ui-app-frame>`,
        data: (L) => ({ frame: frame(L) }),
        methods: { readHelp() { return Promise.resolve({ status: true, title: L('Ayuda de Presupuesto', 'Help of Budget'), url: '#help', articles: [{ title: L('Cómo pedir un CDP', 'How to ask for a certificate'), url: '#ask' }] }); } },
      },
      {
        id: 'notice', height: 220, title: x('Con un aviso en la barra', 'With a notice in the bar'),
        note: x('Para lo que toca a toda la aplicación. Al cerrarlo se oculta y sale `@close-notice`: la aplicación recuerda que se cerró. Si no cabe, se recorta, y con muy poco espacio queda el ícono. Un clic abre una ventana con `details`; `title` es lo que sale al pasar el ratón.', 'For what concerns the whole app. Closing it hides it and gives `@close-notice`: the app remembers that it was closed. When it does not fit it is cut, and with very little room only the icon is left. A click opens a window with `details`; `title` is what shows under the mouse.'),
        template: `<ui-app-frame :frame="frame" @close-notice="closed = true"><p>{{ closed ? '«Aviso cerrado.|Notice closed.»' : '«La página va aquí.|The page goes here.»' }}</p></ui-app-frame>`,
        data: (L) => ({ closed: false, frame: { ...frame(L), menu: null, notice: { tone: 'info', message: L('El contrato vence el 15/01/2027 (faltan 15 días)', 'The contract ends on 15/01/2027 (15 days left)'), title: L('Ver los detalles del contrato', 'See the details of the contract'), details: L('Después de esa fecha no se podrán crear documentos.\nComuníquese con su asesor para renovarlo.', 'After that date no documents can be created.\nContact your adviser to renew it.'), dismissible: true } } }),
      },
      {
        id: 'closed', height: 220, title: x('Solo la barra, con la sesión cerrada', 'Only the bar, with the session closed'),
        template: `<ui-app-frame :frame="frame"><p>«Una página sin menú.|A page without a menu.»</p></ui-app-frame>`,
        data: (L) => ({ frame: { ...frame(L), menu: null, trail: [], user: null, login: { href: '#login' } } }),
      },
    ],
  },
  {
    component: 'UiHomePage', frame: true,
    title: x('Página de inicio', 'Home page'),
    summary: x('Los módulos y, debajo, las tareas, la agenda y los avisos.', 'The modules and, below, tasks, agenda and notices.'),
    examples: [
      {
        id: 'home', height: 560, title: x('Módulos y pendientes', 'Modules and pending work'),
        template: `<ui-app-layout plain>
  <template #navbar><ui-navbar product="IDEAL 10" :user="{ name: 'Ana Rojas', detail: '«Tesorera|Treasurer»' }"></ui-navbar></template>
  <ui-home-page :modules="modules" :panels="panels"></ui-home-page>
</ui-app-layout>`,
        data: (L) => ({
          modules: [{ name: L('Presupuesto', 'Budget'), text: L('CDP, RP y obligaciones', 'Certificates and commitments'), icon: 'chart' }, { name: L('Tesorería', 'Treasury'), text: L('Recaudos y pagos', 'Receipts and payments'), icon: 'money', badge: 3 }, { name: L('Contratación', 'Contracting'), text: L('Procesos y contratos', 'Processes and contracts'), icon: 'contract' }, { name: L('Servicios públicos', 'Utilities'), text: L('Acueducto y aseo', 'Water and waste'), icon: 'water' }, { name: L('Nómina', 'Payroll'), text: L('Sin permiso', 'No permission'), icon: 'users', disabled: true }],
          panels: [{ title: L('Mis tareas', 'My tasks'), icon: 'tasks', items: [{ label: L('Aprobar CDP 1204', 'Approve certificate 1204'), href: '#task', badge: L('Hoy', 'Today'), tone: 'warning' }, { label: L('Revisar cuenta de cobro 88', 'Review invoice 88'), href: '#task', meta: '24/12' }], href: '#tasks', more: L('Ver todas', 'See all') }, { title: L('Agenda', 'Agenda'), icon: 'calendar', items: [{ label: L('Cierre de tesorería', 'Treasury close'), meta: '31/12' }] }, { title: L('Avisos', 'Notices'), icon: 'bell', items: [], empty: L('Sin avisos nuevos.', 'No new notices.') }],
        }),
      },
    ],
  },
  {
    component: 'UiSearchPage', frame: true,
    title: x('Pantalla de búsqueda', 'Search screen'),
    summary: x('Título, filtros, estados con su cuenta, resultados y páginas. Doble clic en una fila la abre. Los datos los pone la pantalla.', 'Title, filters, statuses with their count, results and pages. A double click opens a row. The screen brings the data.'),
    examples: [
      {
        id: 'search', height: 540, title: x('Buscar certificados', 'Find certificates'),
        template: `<div class="ui-app"><div class="ui-app__main"><div class="ui-app__content">
  <ui-search-page title="«Buscar CDP|Find Certificate»" :statuses="statuses" :status="status" :columns="columns" :rows="shown" :total="shown.length" :loading="loading" :current="seen" :row-tone="rowTone" :legend="[{ label: '«Anulado|Voided»', tone: 'danger' }]" @status="status = $event" @search="search" @clear="number = ''" @open="seen = $event.id">
    <template #filters><ui-input v-model="number" label="«Número|Number»"></ui-input><ui-date-range v-model="range" class="ui-span-2" label="«Fechas|Dates»"></ui-date-range></template>
    <template #cell-status-name="{ row }"><ui-status :tone="row.status === 'N' ? 'danger' : 'success'" :label="row.statusName"></ui-status></template>
  </ui-search-page>
</div></div></div>`,
        data: (L) => ({
          status: '', number: '', loading: false, seen: null, range: { from: '2026-12-01', to: '2026-12-23' },
          statuses: [{ value: '', label: L('Todos', 'All'), count: 3 }, { value: 'S', label: L('Activos', 'Active'), count: 2 }, { value: 'N', label: L('Anulados', 'Voided'), count: 1 }],
          columns: [{ key: 'id', label: 'CDP' }, { key: 'date', label: L('Fecha', 'Date'), format: 'date' }, { key: 'purpose', label: L('Objeto', 'Purpose') }, { key: 'value', label: L('Valor', 'Amount'), format: 'money' }, { key: 'statusName', label: L('Estado', 'Status') }],
          rows: [{ id: 1204, date: '2026-12-22', purpose: L('Suministro de papelería', 'Office supplies'), value: 12500000, status: 'S', statusName: L('Activo', 'Active') }, { id: 1203, date: '2026-12-21', purpose: L('Mantenimiento de vías', 'Road maintenance'), value: 98000000, status: 'S', statusName: L('Activo', 'Active') }, { id: 1202, date: '2026-12-20', purpose: L('Compra de equipos', 'Equipment purchase'), value: 7400000, status: 'N', statusName: L('Anulado', 'Voided') }],
        }),
        computed: { shown() { return this.rows.filter((row) => this.status === '' || row.status === this.status); } },
        methods: {
          rowTone(row) { return row.status === 'N' ? 'danger' : ''; },
          search() { this.loading = true; setTimeout(() => { this.loading = false; }, 800); },
        },
      },
    ],
  },
  {
    component: 'UiFormPage', frame: true,
    title: x('Pantalla de formulario', 'Form screen'),
    summary: x('Crear, editar o ver un documento: título, tarjeta del documento, nota de lo que se puede hacer, paneles y botones al pie.', 'Create, edit or view a document: title, the card of the document, a note on what can be done, panels and the buttons at the foot.'),
    examples: [
      {
        id: 'create', height: 620, title: x('Crear un certificado', 'New certificate'),
        template: `<div class="ui-app"><div class="ui-app__main"><div class="ui-app__content">
  <ui-form-page title="«Crear CDP|New Certificate»" :dirty="purpose !== ''" note="«Al guardar se aparta el saldo de los rubros.|Saving sets aside the balance of the lines.»" @submit="save">
    <ui-panel title="«Datos|Data»">
      <ui-form-grid :columns="2">
        <ui-date-input v-model="date" label="«Fecha|Date»" required></ui-date-input>
        <ui-input v-model="who" label="«Solicita|Requested by»" required></ui-input>
        <ui-textarea v-model="purpose" class="ui-span-full" label="«Objeto|Purpose»" required :max="250" :error="error"></ui-textarea>
      </ui-form-grid>
    </ui-panel>
    <ui-panel title="«Rubros|Lines»" :count="1">
      <ui-form-grid :columns="2">
        <ui-select v-model="line" label="«Rubro|Line»" :options="lines"></ui-select>
        <ui-money-input v-model="value" label="«Valor|Amount»" required></ui-money-input>
      </ui-form-grid>
    </ui-panel>
    <template #aside><ui-panel title="«Resumen|Summary»"><ui-details :items="[{ label: '«Saldo del rubro|Line balance»', value: 20000000, format: 'money' }, { label: '«Queda|Left»', value: 7500000, format: 'money' }]"></ui-details></ui-panel></template>
    <template #footer><ui-button>«Cancelar|Cancel»</ui-button><ui-button type="submit" variant="primary" icon="save" :loading="saving">«Guardar|Save»</ui-button></template>
  </ui-form-page>
</div></div></div>`,
        data: (L) => ({ date: '2026-12-23', who: L('Secretaría de Gobierno', 'Government office'), purpose: '', error: '', line: '2.1.2.02.01.002', value: 12500000, saving: false, lines: [{ value: '2.1.2.02.01.002', label: L('2.1.2.02.01.002 Productos alimenticios', '2.1.2.02.01.002 Food products') }] }),
        methods: {
          save() {
            this.error = this.purpose === '' ? L('Escriba para qué se pide.', 'Write what it is for.') : '';
            if (this.error === '') { this.saving = true; setTimeout(() => { this.saving = false; this.$ui.toast.success(L('CDP 1205 guardado.', 'Certificate 1205 saved.')); }, 1000); }
          },
        },
      },
      {
        id: 'view', height: 420, title: x('Ver un documento cerrado', 'View a closed document'),
        template: `<div class="ui-app"><div class="ui-app__main"><div class="ui-app__content">
  <ui-form-page title="«Ver CDP|View Certificate»" label="CDP" :number="number" :last-number="1204" :status="{ label: '«Anulado|Voided»', tone: 'danger' }" :data="[{ label: '«Fecha|Date»', value: '20/12/2026' }, { label: '«Valor|Amount»', value: 7400000, format: 'money' }]" note-tone="danger" note="«Anulado el 21/12/2026. Solo se puede consultar.|Voided on 21/12/2026. It can only be viewed.»" @go="number = $event">
    <ui-panel title="«Datos|Data»"><ui-details :items="[{ label: '«Objeto|Purpose»', value: '«Compra de equipos|Equipment purchase»', wide: true }]"></ui-details></ui-panel>
  </ui-form-page>
</div></div></div>`,
        data: () => ({ number: 1202 }),
      },
    ],
  },
  {
    component: 'UiAuthPage', frame: true,
    title: x('Ingreso', 'Sign-in'),
    summary: x('La página de ingreso, con su formulario o con el de la aplicación.', 'The sign-in page, with its own form or the one of the app.'),
    examples: [
      {
        id: 'login', height: 560, title: x('Usuario y contraseña', 'User and password'),
        template: `<ui-auth-page title="«Alcaldía de Ejemplo|Example Town Hall»" lead="«Ingrese con el usuario que le dio su entidad.|Sign in with the user your entity gave you.»" :error="error" :loading="loading" foot="«¿Problemas para ingresar? Escriba a soporte.|Trouble signing in? Write to support.»" @submit="enter"></ui-auth-page>`,
        data: () => ({ error: '', loading: false }),
        methods: { enter() { this.loading = true; this.error = ''; setTimeout(() => { this.loading = false; this.error = L('El usuario o la contraseña no son correctos.', 'The user or the password is not right.'); }, 900); } },
      },
      {
        id: 'shared', height: 380, title: x('Con el ingreso único', 'With the shared sign-in'),
        template: `<ui-auth-page title="AMS" lead="«Use la misma cuenta de Financiero.|Use the same account as Financiero.»"><ui-button variant="primary" size="lg" block icon="login">«Ingresar con Ideal 10|Sign in with Ideal 10»</ui-button></ui-auth-page>`,
      },
    ],
  },
  {
    component: 'UiPortalPage', frame: true,
    title: x('Página para ciudadanos', 'Citizen page'),
    summary: x('Barra pública, título y contenido, con letra y controles más grandes.', 'Public bar, heading and content, with larger type and controls.'),
    examples: [
      {
        id: 'portal', height: 680, title: x('Consultar y pagar el predial', 'Look up and pay property tax'),
        template: `<ui-portal-page kicker="«Impuesto predial|Property tax»" title="«Consulte y pague su predial|Look up and pay your property tax»" lead="«Con la cédula catastral o el documento del propietario.|With the property number or the owner’s document.»">
  <template #navbar><ui-public-navbar name="«Alcaldía de Ejemplo|Example Town Hall»" detail="«Trámites en línea|Online services»" :links="[{ label: '«Predial|Property tax»', href: '#tax', active: true }, { label: '«Certificados|Certificates»', href: '#cert' }]"><ui-button variant="primary">«Ingresar|Sign in»</ui-button></ui-public-navbar></template>
  <ui-panel>
    <ui-form-grid :columns="2">
      <ui-input v-model="code" label="«Cédula catastral|Property number»" placeholder="01-00-0021-0004-000"></ui-input>
      <ui-input v-model="document" label="«Documento del propietario|Owner’s document»"></ui-input>
    </ui-form-grid>
    <template #footer><ui-button variant="primary" size="lg" icon="search" @click="found = true">«Consultar|Look up»</ui-button></template>
  </ui-panel>
  <ui-alert v-if="found" tone="success" :title="«'Debe ' + money(1254300) + ' de 2026'|'You owe ' + money(1254300) + ' for 2026'»" message="«Si paga antes del 31/12/2026 no tiene intereses.|Pay before 31/12/2026 and there is no interest.»"><template #actions><ui-button variant="primary">«Pagar en línea|Pay online»</ui-button></template></ui-alert>
  <template #footer><ui-footer text="«Alcaldía de Ejemplo · Carrera 0 # 0-00|Example Town Hall · Carrera 0 # 0-00»" :links="[{ label: '«Contacto|Contact»', href: '#contact' }]"></ui-footer></template>
</ui-portal-page>`,
        data: () => ({ code: '', document: '', found: false }),
        methods: { money(value) { return this.$ui.formatMoney(value, 0); } },
      },
    ],
  },
  {
    component: 'UiMessagePage', frame: true,
    title: x('Página de mensaje', 'Message page'),
    summary: x('Una página que solo dice algo: no existe, sin permiso, sesión cerrada, en mantenimiento.', 'A page that only says something: not found, no permission, session closed, maintenance.'),
    examples: [
      {
        id: 'missing', height: 360, title: x('No existe', 'Not found'),
        template: `<ui-message-page code="404" title="«Esta página no existe|This page does not exist»" text="«Puede que el enlace esté viejo o le falte una parte.|The link may be old or missing a part.»" home-href="#home"></ui-message-page>`,
      },
      {
        id: 'expired', height: 320, title: x('Sesión cerrada', 'Session closed'),
        template: `<ui-message-page title="«Su sesión se cerró|Your session was closed»" text="«Pasaron 30 minutos sin actividad. Lo que guardó sigue ahí.|30 minutes went by with no activity. What you saved is still there.»"><template #actions><ui-button variant="primary" icon="login">«Volver a ingresar|Sign in again»</ui-button></template></ui-message-page>`,
      },
    ],
  },
];
