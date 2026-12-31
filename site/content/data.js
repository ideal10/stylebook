import { x } from './text.js';

const receipts = (L) => [
  { id: 1204, date: '2026-12-22', party: 'Ana María Rojas Peña', document: '1000000001', concept: L('Impuesto predial 2026', 'Property tax 2026'), value: 1254300, status: 'S', statusName: L('Activo', 'Active') },
  { id: 1203, date: '2026-12-22', party: L('Ferretería El Tornillo S.A.S.', 'El Tornillo Hardware'), document: '900000001', concept: L('Industria y comercio', 'Business tax'), value: 8420000, status: 'P', statusName: L('Pendiente', 'Pending') },
  { id: 1202, date: '2026-12-21', party: 'Carlos Julio Ávila', document: '1000000002', concept: L('Certificado de estratificación', 'Zoning certificate'), value: 18500, status: 'N', statusName: L('Anulado', 'Voided') },
  { id: 1201, date: '2026-12-20', party: L('Acueducto Rural de Ejemplo', 'Example Rural Water'), document: '900000002', concept: L('Arrendamiento de local', 'Shop rental'), value: 640000, status: 'S', statusName: L('Activo', 'Active') },
];
const columns = (L) => [
  { key: 'id', label: L('Recibo', 'Receipt'), sortable: true, nowrap: true },
  { key: 'date', label: L('Fecha', 'Date'), format: 'date', sortable: true },
  { key: 'party', label: L('Tercero', 'Party'), secondary: 'document' },
  { key: 'concept', label: L('Concepto', 'Concept') },
  { key: 'value', label: L('Valor', 'Amount'), format: 'money', sortable: true },
  { key: 'statusName', label: L('Estado', 'Status'), align: 'center' },
];

const picture = (color) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 8"><rect width="8" height="8" fill="${color}"/><path d="M0 8l3-4 2 2 1-1 2 3z" fill="#fff" opacity=".7"/></svg>`)}`;
const publications = (L) => [
  { id: 1, date: '2026-12-28', image: picture('#00bc7d'), label: L('Cierre de la vigencia 2026', 'Closing of the year 2026') },
  { id: 2, date: '2026-12-22', image: picture('#0ea5e9'), label: L('Nuevo calendario tributario', 'New tax calendar'), badge: L('Importante', 'Important'), tone: 'warning' },
  { id: 3, date: '2026-12-18', image: picture('#8b5cf6'), label: L('Capacitación en contratación', 'Training on contracting') },
  { id: 4, date: '2026-12-10', image: picture('#f59e0b'), label: L('Cambios en las solicitudes de CDP', 'Changes in the certificate requests') },
  { id: 5, date: '2026-12-01', image: picture('#64748b'), label: L('Horario de fin de año', 'Year-end hours') },
];

export default [
  {
    component: 'UiRecordCard',
    title: x('Tarjeta de resultado', 'Record card'),
    summary: x('Un resultado de una búsqueda cuando una fila no alcanza: un predio, un contribuyente.', 'One result of a search when a row falls short: a property, a taxpayer.'),
    use: [x('Varias van dentro de `<div class="ui-records">`.', 'Several go inside `<div class="ui-records">`.')],
    avoid: [x('Para comparar valores entre filas: use una tabla.', 'To compare values between rows: use a table.')],
    examples: [
      {
        id: 'properties', title: x('Predios', 'Properties'),
        template: `<div class="ui-records"><ui-record-card v-for="item in properties" :key="item.code" icon="home" :code="item.code" :title="item.title" :lines="[{ icon: 'pin', text: item.address }]" :foot="{ icon: 'user', text: item.owner }" :status="item.status" @open="opened = item.code"></ui-record-card></div>
<p class="ui-field__hint" style="margin-top: .5rem">«Abierto|Opened»: {{ opened || '—' }}</p>`,
        data: (L) => ({ opened: '', properties: [
          { code: '010000210004000', title: '001-10234', address: L('Calle 0 # 1-23', '1 Example Street'), owner: 'Ana María Rojas Peña', status: { label: L('Activo', 'Active'), tone: 'success' } },
          { code: '010000210005000', title: L('Sin matrícula', 'No registration'), address: L('Carrera 0 # 4-56', '4 Example Avenue'), owner: 'Carlos Julio Ávila', status: { label: L('Inactivo', 'Inactive'), tone: 'neutral' } },
        ] }),
      },
    ],
  },
  {
    component: 'UiSummary',
    title: x('Franja de totales', 'Totals strip'),
    summary: x('Los totales de lo que hay en la página, en una sola línea.', 'The totals of what is on the page, in one line.'),
    examples: [
      {
        id: 'invoice', title: x('Sobre una factura', 'Above an invoice'),
        template: `<ui-summary :items="[{ label: '«Vigencias|Years»', value: 2 }, { label: '«Intereses|Interest»', value: 35548, format: 'money', decimals: 0 }, { label: '«Total a pagar|Total to pay»', value: 860548, format: 'money', decimals: 0, strong: true }]"></ui-summary>`,
      },
    ],
  },
  {
    component: 'UiTotal',
    title: x('Valor del documento', 'Value of the document'),
    summary: x('Lo que vale un documento, en grande, y al lado de dónde sale. Va una vez, donde se lee completo.', 'What a document is worth, in large, and beside it where it comes from. It goes once, where it is read whole.'),
    examples: [
      {
        id: 'request', title: x('Una solicitud con dos certificados', 'A request with two certificates'),
        template: `<ui-total label="«Valor de la solicitud|Value of the request»" :value="12500000" :items="[{ label: '«Certificado 12|Certificate 12»', detail: '«Del 01/12/2026|Of 01/12/2026»', value: 8000000, href: '#' }, { label: '«Certificado 15|Certificate 15»', detail: '«Del 04/12/2026|Of 04/12/2026»', value: 4500000, href: '#' }]"></ui-total>`,
      },
    ],
  },
  {
    component: 'UiPaymentYears',
    title: x('Vigencias por pagar', 'Years to pay'),
    summary: x('Las vigencias que alguien escoge para pagar, de qué se compone cada una y el total siempre a la vista. En el teléfono, cada una es un renglón que se abre.', 'The years someone chooses to pay, what each one is made of and the total always in sight. On a phone, each one is a line that opens.'),
    use: [
      x('Para pagar un impuesto por vigencias, en el portal del ciudadano.', 'To pay a tax by years, in the citizen portal.'),
      x('Ponga `sum: false` en una columna que no se suma, como el avalúo.', 'Put `sum: false` in a column that is not added up, such as the assessment.'),
    ],
    avoid: [
      x('Para escoger filas de cualquier otra lista: use `UiTable` con `selectable`.', 'To choose rows of any other list: use `UiTable` with `selectable`.'),
      x('Si no hay nada por pagar: use `UiEmpty`.', 'When there is nothing to pay: use `UiEmpty`.'),
    ],
    examples: [
      {
        id: 'property-tax', title: x('Impuesto predial', 'Property tax'),
        template: `<ui-payment-years v-model="selected" :items="items" :columns="columns" :decimals="0">
  <template #actions><ui-button variant="primary" icon="lock" :disabled="!selected.length">«Pagar en línea|Pay online»</ui-button></template>
</ui-payment-years>`,
        data: (L) => ({
          selected: [2026],
          columns: [{ key: 'value', label: L('Impuesto', 'Tax') }, { key: 'interest', label: L('Intereses', 'Interest') }, { key: 'discount', label: L('Descuentos', 'Discounts') }],
          items: [
            { year: 2026, detail: L('2 impuestos', '2 taxes'), value: 275000, interest: 0, discount: 27500, total: 247500, lines: [{ label: L('Predial', 'Property'), detail: L('5 x mil', '5 per thousand'), value: 250000, interest: 0, discount: 25000, total: 225000 }, { label: L('Ambiental', 'Environmental'), detail: '10 %', value: 25000, interest: 0, discount: 2500, total: 22500 }] },
            { year: 2025, detail: L('2 impuestos', '2 taxes'), value: 253000, interest: 35548, discount: 0, total: 288548, lines: [{ label: L('Predial', 'Property'), detail: L('5 x mil', '5 per thousand'), value: 230000, interest: 32316, discount: null, total: 262316 }, { label: L('Ambiental', 'Environmental'), detail: '10 %', value: 23000, interest: 3232, discount: null, total: 26232 }] },
            { year: 2024, badge: { label: L('En acuerdo de pago', 'In a payment agreement'), tone: 'info' }, disabled: true, value: 210000, interest: 61200, discount: 0, total: 271200 },
          ],
        }),
      },
    ],
  },
  {
    component: 'UiChecklist',
    title: x('Lista de requisitos', 'Checklist'),
    summary: x('Lo que algo necesita y qué de eso ya está. Es para leer: para marcar, casillas.', 'What something needs and what of it is there. It is to read: to mark, use checkboxes.'),
    examples: [
      {
        id: 'contract', title: x('Requisitos para contratar', 'What a contract needs'),
        template: `<ui-checklist :items="[{ label: '«Está en el plan de adquisiciones|It is in the procurement plan»', detail: '«Certificado 12|Certificate 12»', done: true }, { label: '«Tiene disponibilidad presupuestal|It has budget»', detail: '«Falta que se expida el CDP|Its certificate is not issued yet»' }]"></ui-checklist>`,
      },
    ],
  },
  {
    component: 'UiTable',
    title: x('Tabla', 'Table'),
    summary: x('Filas con encabezado fijo, valores alineados, orden, selección, colores por estado y totales.', 'Rows with a fixed heading, aligned amounts, sorting, selection, a color per status and totals.'),
    use: [
      x('`format: "money"` escribe el valor y lo alinea a la derecha; `"date"`, como dd/mm/aaaa.', '`format: "money"` writes the amount and aligns it right; `"date"` writes dd/mm/yyyy.'),
      x('Con `fill`, la tabla toma el alto que queda y se desplaza ella, no la página.', 'With `fill`, the table takes the height that is left and scrolls itself, not the page.'),
      x('En una plantilla escrita en la página, el nombre de la ranura va con guiones: `#cell-status-name`.', 'In a template written in the page, the slot name goes with hyphens: `#cell-status-name`.'),
    ],
    avoid: [x('Usar el color como única señal del estado: escríbalo también.', 'Color as the only sign of a status: write it too.')],
    examples: [
      {
        id: 'basic', title: x('Con orden, totales y una celda propia', 'With sorting, totals and a cell of your own'),
        template: `<ui-table caption="«Recibos de caja|Cash receipts»" :columns="columns" :rows="rows" :sort="sort" client-sort :totals="{ concept: '«Total|Total»', value: total }" @sort="sort = $event">
  <template #cell-status-name="{ row }"><ui-status :tone="tones[row.status]" :label="row.statusName"></ui-status></template>
</ui-table>`,
        data: (L) => ({ sort: { key: 'id', direction: 'desc' }, tones: { S: 'success', P: 'warning', N: 'danger' }, total: 10332800, columns: columns(L), rows: receipts(L) }),
      },
      {
        id: 'select', title: x('Escoger filas', 'Selecting rows'),
        template: `<ui-table selectable :selected="selected" :columns="columns" :rows="rows" @select="selected = $event"></ui-table>
<div class="ui-btn-group" style="margin-top: .5rem">
  <ui-button variant="primary" :disabled="!selected.length">«Contabilizar|Post» ({{ selected.length }})</ui-button>
</div>`,
        data: (L) => ({ selected: [1204, 1201], columns: columns(L).slice(0, 5).map(({ sortable, ...column }) => column), rows: receipts(L) }),
      },
      {
        id: 'details', title: x('Filas con sus líneas', 'Rows with their lines'),
        note: x('`details` da las líneas de una fila. Lo que no aplica va en `null` y se escribe "—".', '`details` gives the lines of a row. What does not apply is `null` and shows as "—".'),
        template: `<ui-table :columns="columns" :rows="rows" row-key="year" :details="linesOf" selectable :selected="selected" @select="selected = $event"></ui-table>`,
        data: (L) => ({ selected: [2026], columns: [{ key: 'year', label: L('Vigencia', 'Year') }, { key: 'rate', label: L('Tipo de tasa', 'Rate'), secondary: 'note' }, { key: 'interest', label: L('Interés', 'Interest'), format: 'money', decimals: 0 }, { key: 'total', label: 'Total', format: 'money', decimals: 0 }], rows: [{ year: 2026, rate: L('Resumen anual', 'Year summary'), interest: 35548, total: 310548, lines: [{ rate: L('Ambiental', 'Environmental'), note: '10 %', interest: 3232, total: 28232 }, { rate: L('Predial', 'Property'), note: L('5 x mil', '5 per thousand'), interest: 32316, total: 282316 }] }, { year: 2025, rate: L('Resumen anual', 'Year summary'), interest: 0, total: 550000, lines: [{ rate: L('Predial', 'Property'), note: L('5 x mil', '5 per thousand'), interest: null, total: 550000 }] }] }),
        methods: { linesOf(row) { return row.lines; } },
      },
      {
        id: 'open', title: x('Filas que se abren y colores por estado', 'Rows that open and a color per status'),
        note: x('Doble clic o Enter en la fila la abre. La fila vista queda marcada con `current`.', 'A double click or Enter on the row opens it. The row just seen stays marked with `current`.'),
        template: `<ui-legend :items="legend" style="margin-bottom: .5rem"></ui-legend>
<ui-table openable :columns="columns" :rows="rows" :current="seen" :row-tone="rowTone" @open="seen = $event.id"></ui-table>`,
        data: (L) => ({ seen: 1201, legend: [{ label: L('Pendiente', 'Pending'), tone: 'warning' }, { label: L('Anulado', 'Voided'), tone: 'danger' }], columns: columns(L).map(({ sortable, ...column }) => column), rows: receipts(L) }),
        methods: { rowTone(row) { return { P: 'warning', N: 'danger' }[row.status]; } },
      },
      {
        id: 'empty', title: x('Sin filas y cargando', 'No rows, and loading'),
        template: `<div style="display: grid; gap: .75rem">
  <ui-table :columns="columns" :rows="[]" empty="«Ningún recibo en esas fechas.|No receipts on those dates.»"></ui-table>
  <ui-table :columns="columns" :rows="[]" loading></ui-table>
</div>`,
        data: (L) => ({ columns: columns(L).slice(0, 5).map(({ sortable, ...column }) => column) }),
      },
    ],
  },
  {
    component: 'UiPagination',
    title: x('Paginación', 'Pagination'),
    summary: x('Las páginas de un resultado. La página actual y el tamaño los guarda la pantalla.', 'The pages of a result. The screen keeps the current page and the size.'),
    examples: [
      {
        id: 'pages', title: x('Con total y tamaño', 'With the total and the size'),
        template: `<ui-pagination :page="page" :pages="26" :total="1284" :per-page="size" @change="page = $event" @per-page="size = $event"></ui-pagination>`,
        data: () => ({ page: 4, size: 50 }),
      },
    ],
  },
  {
    component: 'UiDetails',
    title: x('Datos para leer', 'Details'),
    summary: x('Los datos de un documento que ya no se escriben, con su nombre encima.', 'The data of a document that is only read, each under its name.'),
    examples: [
      {
        id: 'details', title: x('Datos de un tercero', 'The data of a third party'),
        note: x('Lo que falta sale como una raya. Una ranura con el nombre de `key` dibuja ese valor.', 'What is missing shows as a dash. A slot named after `key` draws that value.'),
        template: `<ui-details :items="items">
  <template #status><ui-status tone="success" label="«Activo|Active»"></ui-status></template>
</ui-details>`,
        data: (L) => ({ items: [{ label: L('Documento', 'Document'), value: '900.000.001-0' }, { label: L('Razón social', 'Company name'), value: L('Ferretería El Tornillo S.A.S.', 'El Tornillo Hardware') }, { label: L('Teléfono', 'Phone'), value: '' }, { label: L('Estado', 'Status'), key: 'status' }, { label: L('Dirección', 'Address'), value: L('Calle 0 # 0-00, barrio Centro', 'Calle 0 # 0-00, Centro'), wide: true }] }),
      },
    ],
  },
  {
    component: 'UiPanel',
    title: x('Panel', 'Panel'),
    summary: x('Una tarjeta blanca con título para una parte de la pantalla.', 'A white card with a title for one part of the screen.'),
    examples: [
      {
        id: 'panel', title: x('Con acciones, cuenta y pie', 'With actions, a count and a footer'),
        template: `<ui-panel title="«Rubros del CDP|Certificate lines»" icon="list" :count="2" description="«Lo que se aparta del presupuesto.|What is set aside from the budget.»">
  <template #actions><ui-button size="sm" icon="add">«Agregar|Add»</ui-button></template>
  <ui-table bare :columns="columns" :rows="rows"></ui-table>
  <template #footer><strong>«Total|Total» {{ money(12500000) }}</strong></template>
</ui-panel>`,
        data: (L) => ({ columns: [{ key: 'code', label: L('Rubro', 'Line'), nowrap: true }, { key: 'name', label: L('Nombre', 'Name') }, { key: 'value', label: L('Valor', 'Amount'), format: 'money' }], rows: [{ id: 1, code: '2.1.2.02.01.002', name: L('Productos alimenticios', 'Food products'), value: 4500000 }, { id: 2, code: '2.3.2.02.02.009', name: L('Servicios para la comunidad', 'Community services'), value: 8000000 }] }),
        methods: { money(value) { return this.$ui.formatMoney(value); } },
      },
      {
        id: 'flush', title: x('Al borde y sin caja', 'To the edge and with no box'),
        template: `<div style="display: grid; gap: .75rem">
  <ui-panel title="flush" flush><ui-list :items="items"></ui-list></ui-panel>
  <ui-panel title="plain" plain>«Un título y su contenido, sin caja.|A title and its content, with no box.»</ui-panel>
</div>`,
        data: (L) => ({ items: [{ label: L('Certificado de disponibilidad 1204', 'Availability certificate 1204'), meta: '22/12/2026' }, { label: L('Registro presupuestal 980', 'Commitment 980'), meta: '21/12/2026' }] }),
      },
    ],
  },
  {
    component: 'UiPanels',
    title: x('Dos paneles', 'Two panels'),
    summary: x('El formulario a la izquierda y su resumen a la derecha. Uno debajo del otro si no caben.', 'The form on the left and its summary on the right. One under the other when they do not fit.'),
    examples: [
      {
        id: 'two', title: x('Formulario y resumen', 'Form and summary'),
        template: `<ui-panels>
  <ui-panel title="«Datos|Data»"><ui-form-grid :columns="2"><ui-date-input v-model="date" label="«Fecha|Date»"></ui-date-input><ui-money-input v-model="value" label="«Valor|Amount»"></ui-money-input></ui-form-grid></ui-panel>
  <ui-panel title="«Resumen|Summary»"><ui-details :items="[{ label: '«Saldo después|Balance after»', value: 3500000, format: 'money' }]"></ui-details></ui-panel>
</ui-panels>`,
        data: () => ({ date: '2026-12-23', value: 1500000 }),
      },
    ],
  },
  {
    component: 'UiStat',
    title: x('Cifra', 'Stat'),
    summary: x('Un número que se mira de un vistazo. Varias van dentro de `ui-stats`.', 'One number to take in at a glance. Several go inside `ui-stats`.'),
    examples: [
      {
        id: 'stats', title: x('Ejecución del mes', 'This month'),
        template: `<div class="ui-stats">
  <ui-stat label="«Presupuesto|Budget»" :value="1250000000" format="money" :decimals="0"></ui-stat>
  <ui-stat label="«Comprometido|Committed»" :value="830400000" format="money" :decimals="0" note="66%" tone="info"></ui-stat>
  <ui-stat label="«Pagado|Paid»" :value="512000000" format="money" :decimals="0" note="41%" tone="success"></ui-stat>
  <ui-stat label="«Vencido|Overdue»" :value="18900000" format="money" :decimals="0" note="«7 cuentas|7 accounts»" tone="danger"></ui-stat>
</div>`,
      },
    ],
  },
  {
    component: 'UiBadge',
    title: x('Etiqueta', 'Badge'),
    summary: x('Una palabra con color: el estado, el tipo, una cuenta.', 'One word with color: a status, a kind, a count.'),
    examples: [
      {
        id: 'tones', title: x('Tonos y formas', 'Tones and shapes'),
        template: `<div style="display: grid; gap: .5rem">
  <div class="ui-btn-group"><ui-badge v-for="tone in tones" :key="tone" :tone="tone" :label="tone"></ui-badge></div>
  <div class="ui-btn-group"><ui-badge v-for="tone in tones" :key="tone" :tone="tone" solid :label="tone"></ui-badge></div>
  <div class="ui-btn-group">
    <ui-badge tone="success" pill icon="check" label="«Pagado|Paid»"></ui-badge>
    <ui-badge v-if="isShown" tone="info" removable label="«Vigencia 2026|Year 2026»" @remove="isShown = false"></ui-badge>
  </div>
</div>`,
        data: () => ({ isShown: true, tones: ['neutral', 'primary', 'success', 'warning', 'danger', 'info'] }),
      },
    ],
  },
  {
    component: 'UiStatus',
    title: x('Estado', 'Status'),
    summary: x('El nombre del estado, centrado sobre su color. El recuadro es del tamaño del texto, también en una tabla, donde va centrado en la celda.', 'The name of the status, centered on its color. The box is as large as its text, also in a table, where it is centered in the cell.'),
    examples: [
      {
        id: 'status', title: x('Estados de un documento', 'The statuses of a document'),
        template: `<div style="display: flex; gap: 1.25rem; flex-wrap: wrap">
  <ui-status tone="success" label="«Activo|Active»"></ui-status>
  <ui-status tone="warning" pulse label="«Enviando a la DIAN|Sending to the tax office»"></ui-status>
  <ui-status tone="danger" label="«Anulado|Voided»"></ui-status>
  <ui-status label="«Borrador|Draft»"></ui-status>
</div>`,
      },
    ],
  },
  {
    component: 'UiStatusToggle',
    title: x('Estado que se cambia', 'Status toggle'),
    summary: x('Un estado de dos valores que cambia con un clic. Se distingue del que solo se lee por el borde y las flechas.', 'A status with two values that changes with a click. Its border and arrows tell it from the one that is only read.'),
    use: [x('Con `ask-off` pregunta antes de apagarlo. Úselo solo cuando afecta el trabajo de otros.', 'With `ask-off` it asks before turning it off. Use it only when others feel it in their work.'), x('Centre el encabezado de la columna con `align: \'center\'`.', 'Center the heading of the column with `align: \'center\'`.')],
    avoid: [x('Un sí o no que no es un estado: use un interruptor o una casilla.', 'A yes or no that is not a status: use a switch or a checkbox.')],
    examples: [
      {
        id: 'status-toggle', title: x('Uno que se lee y uno que se cambia', 'One to read and one to change'), live: ['rows'],
        note: x('El de «Cobro» está bloqueado y se ve como un estado de solo lectura.', 'The one of “Billing” is locked and looks like a status that is only read.'),
        template: `<ui-table caption="«Conceptos|Concepts»" :columns="columns" :rows="rows">
  <template #cell-review="{ row }"><ui-status :tone="row.isReviewed ? 'success' : 'warning'" :label="row.isReviewed ? '«Revisado|Reviewed»' : '«Pendiente|Pending»'"></ui-status></template>
  <template #cell-active="{ row }"><ui-status-toggle v-model="row.active" ask-off="«Deja de cobrarse en las facturas nuevas.|It is no longer charged in new invoices.»" :disabled="row.isLocked"></ui-status-toggle></template>
</ui-table>`,
        data: (L) => ({ columns: [{ key: 'name', label: L('Concepto', 'Concept') }, { key: 'review', label: L('Revisión', 'Review'), align: 'center', fit: true }, { key: 'active', label: L('Estado', 'Status'), align: 'center', fit: true }], rows: [{ id: 1, name: L('Predial', 'Property tax'), isReviewed: true, active: true, isLocked: false }, { id: 2, name: L('Alumbrado', 'Street lighting'), isReviewed: false, active: false, isLocked: false }, { id: 3, name: L('Cobro', 'Billing'), isReviewed: true, active: true, isLocked: true }] }),
      },
    ],
  },
  {
    component: 'UiLegend',
    title: x('Leyenda', 'Legend'),
    summary: x('Qué quieren decir los colores de las filas de una tabla.', 'What the colors of the rows of a table mean.'),
    examples: [
      {
        id: 'legend', title: x('Colores de una tabla', 'The colors of a table'),
        template: `<ui-legend :items="items"></ui-legend>`,
        data: (L) => ({ items: [{ label: L('Al día', 'Up to date'), tone: 'success' }, { label: L('Por vencer', 'Due soon'), tone: 'warning' }, { label: L('Vencido', 'Overdue'), tone: 'danger' }] }),
      },
    ],
  },
  {
    component: 'UiAvatar',
    title: x('Foto o iniciales', 'Avatar'),
    summary: x('La foto de una persona, o sus iniciales si no hay.', 'A person’s photo, or their initials when there is none.'),
    examples: [
      {
        id: 'avatar', title: x('Tamaños', 'Sizes'),
        template: `<div class="ui-btn-group">
  <ui-avatar name="Ana Rojas" size="sm"></ui-avatar>
  <ui-avatar name="Carlos Ávila"></ui-avatar>
  <ui-avatar name="Luz Peña" size="lg"></ui-avatar>
</div>`,
      },
    ],
  },
  {
    component: 'UiList',
    title: x('Lista corta', 'Short list'),
    summary: x('Tareas, avisos o resultados en renglones.', 'Tasks, notices or results in lines.'),
    examples: [
      {
        id: 'tasks', title: x('Tareas pendientes', 'Pending tasks'),
        template: `<ui-list :items="items"></ui-list>`,
        data: (L) => ({ items: [{ label: L('Aprobar CDP 1204', 'Approve certificate 1204'), href: '#/c/UiList', icon: 'tasks', badge: L('Hoy', 'Today'), tone: 'warning' }, { label: L('Revisar cuenta de cobro 88', 'Review invoice 88'), href: '#/c/UiList', icon: 'tasks', meta: '24/12/2026' }, { label: L('Cierre de tesorería', 'Treasury close'), icon: 'calendar', meta: '31/12/2026' }] }),
      },
    ],
  },
  {
    component: 'UiRotatingList',
    title: x('Lista que rota', 'Rotating list'),
    summary: x('Una lista en un marco bajo que sube sola y vuelve a empezar, como las publicaciones del inicio. Si cabe, se queda quieta.', 'A list in a low frame that goes up by itself and starts again, such as the publications of the home page. When it fits, it stays still.'),
    use: [
      x('Avisos y publicaciones que conviene ver de paso, en la página de inicio.', 'Notices and publications worth seeing in passing, on the home page.'),
      x('Se detiene con el mouse encima. Con el teclado vuelve al comienzo y se recorre con Tab.', 'It stops under the mouse. With the keyboard it goes back to its start, and Tab goes through it.'),
    ],
    avoid: [
      x('Para lo que hay que leer o hacer sin falta: use una lista quieta o un aviso.', 'For what must be read or done: use a still list or an alert.'),
      x('Para escoger un valor de un formulario: use `UiSelect` o `UiCombobox`.', 'To choose a value in a form: use `UiSelect` or `UiCombobox`.'),
    ],
    examples: [
      {
        id: 'publications', title: x('Publicaciones', 'Publications'),
        template: `<ui-panel title="«Publicaciones|Publications»" icon="news" :count="items.length"><ui-rotating-list clickable aria-label="«Publicaciones|Publications»" :items="items" @select="opened = $event"></ui-rotating-list></ui-panel>
<ui-modal :model-value="opened !== null" :title="opened ? opened.label : ''" @update:model-value="opened = null"><p>«Aquí va el texto de la publicación.|The text of the publication goes here.»</p></ui-modal>`,
        data: (L) => ({ opened: null, items: publications(L) }),
      },
    ],
  },
  {
    component: 'UiTree',
    title: x('Árbol', 'Tree'),
    summary: x('Un catálogo por niveles: el plan de cuentas, la clasificación presupuestal.', 'A catalog in levels: the chart of accounts, the budget classification.'),
    examples: [
      {
        id: 'accounts', title: x('Plan de cuentas', 'Chart of accounts'),
        template: `<ui-tree :nodes="nodes" node-key="code" :expanded="expanded" :selected="selected" @toggle="toggle" @select="selected = $event.code"></ui-tree>`,
        data: (L) => ({ expanded: ['1', '11'], selected: '1110', nodes: [{ code: '1', label: L('Activos', 'Assets'), children: [{ code: '11', label: L('Efectivo y equivalentes', 'Cash and equivalents'), children: [{ code: '1105', label: L('Caja', 'Cash') }, { code: '1110', label: L('Depósitos en instituciones financieras', 'Bank deposits') }] }, { code: '13', label: L('Cuentas por cobrar', 'Receivables'), children: [{ code: '1305', label: L('Impuestos por cobrar', 'Taxes receivable') }] }] }, { code: '2', label: L('Pasivos', 'Liabilities'), children: [{ code: '24', label: L('Cuentas por pagar', 'Payables') }] }] }),
        methods: { toggle(node) { this.expanded = this.expanded.includes(node.code) ? this.expanded.filter((code) => code !== node.code) : [...this.expanded, node.code]; } },
      },
    ],
  },
];
