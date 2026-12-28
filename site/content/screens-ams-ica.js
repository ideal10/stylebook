import { DATE, FIT, FORM, LIST, MONEY, NOWRAP, STATE, col, finder, page, people, record, saveFoot, saving, viewWith } from './ams-frame.js';
import { x } from './text.js';

/* Business tax: everything but its settings and the form of a return, which are on other pages. */
const at = { module: 'treasury' };
const firms = (L) => [L('Ferretería El Tornillo S.A.S.', 'El Tornillo Hardware'), L('Panadería La Espiga', 'La Espiga Bakery'), L('Servicios Eléctricos del Valle', 'Valle Electrical Services'), L('Restaurante El Fogón', 'El Fogón Restaurant'), L('Comercializadora Andina S.A.S.', 'Andina Trading')];
const nit = (index) => `900.000.00${index}-0`;
const RETURN = [['B', 'Borrador', 'Draft', 'warning'], ['F', 'Presentada', 'Filed', 'info'], ['P', 'Pagada', 'Paid', 'success'], ['R', 'Reemplazada', 'Replaced', 'neutral'], ['N', 'Anulada', 'Voided', 'neutral']];
const REGIMES = (L) => [L('Ordinario', 'Ordinary'), L('SIMPLE', 'SIMPLE'), L('Preferencial', 'Preferential')];
const flags = `<ui-switch v-model="form.agent" label="«Agente retenedor|Withholding agent»"></ui-switch><ui-switch v-model="form.self" label="«Autorretenedor|Self-withholder»"></ui-switch><ui-switch v-model="form.large" label="«Gran contribuyente|Large taxpayer»"></ui-switch>`;

const register = record({
  ...at, id: 'taxpayer-new', active: 'ica-taxpayers', actions: FORM, height: 900, title: x('Contribuyentes: Inscribir', 'Taxpayers: Register'),
  about: x('Primero la identificación: si AMS o Financiero ya tienen el tercero, sus datos se llenan solos. Hoy el formulario se abre encima de la lista, el departamento y el municipio se escriben con su código DANE, y las actividades se escogen en una lista con Ctrl. Escoja persona natural para ver los otros campos.', 'First the document: if AMS or Financiero already have the person, their data fills in. Today the form opens above the list, the department and the town are typed by their DANE code, and the activities are picked from a list with Ctrl. Choose a person to see the other fields.'),
  heading: '«Inscribir Contribuyente|Register Taxpayer»', dirty: "document !== ''", live: ['form'],
  body: `<ui-panel title="«1. Identificación|1. Document»"><ui-form-row><ui-input v-model="document" label="«NIT o cédula|Tax or ID number»" required></ui-input><ui-button icon="search" @click="look">«Consultar|Look up»</ui-button></ui-form-row>
      <ui-alert v-if="isFound" tone="success" message="«Está en Financiero: se trajeron sus datos. Lo que cambie aquí se guarda en Terceros.|It is in Financiero: its data was brought. What you change here is saved in Third Parties.»"></ui-alert></ui-panel>
    <ui-panel title="«2. Datos del contribuyente|2. Data of the taxpayer»"><ui-form-grid :columns="4">
      <ui-segmented v-model="form.kind" class="ui-span-2" label="«Tipo de persona|Kind of person»" :options="kinds"></ui-segmented>
      <ui-input v-if="form.kind === 'J'" v-model="form.name" class="ui-span-2" label="«Razón social|Company name»" required></ui-input>
      <template v-else><ui-input v-model="form.first" label="«Nombres|First names»" required></ui-input><ui-input v-model="form.last" label="«Apellidos|Last names»" required></ui-input></template>
      <ui-input v-model="form.address" class="ui-span-2" label="«Dirección de notificación|Address for notices»" required></ui-input><ui-select v-model="form.department" label="«Departamento|Department»" required :options="departments"></ui-select><ui-select v-model="form.town" label="«Municipio|Town»" required :options="towns"></ui-select>
      <ui-input v-model="form.mail" class="ui-span-2" type="email" label="«Correo electrónico|Email»" required></ui-input><ui-input v-model="form.phone" label="«Teléfono o celular|Phone»"></ui-input><ui-input v-model="form.tax" label="«Régimen en Financiero|Regime in Financiero»" required></ui-input>
    </ui-form-grid></ui-panel>
    <ui-panel title="«3. Registro (RIT)|3. Registration»"><ui-form-grid :columns="4">
      <ui-input v-model="form.number" label="«Matrícula|Registration»" placeholder="«Opcional|Optional»"></ui-input><ui-input v-model="form.trade" label="«Nombre comercial|Trade name»"></ui-input><ui-select v-model="form.regime" label="«Régimen|Regime»" :options="regimes"></ui-select><ui-date-input v-model="form.date" label="«Fecha de inscripción|Registered on»"></ui-date-input>
      ${flags}
    </ui-form-grid></ui-panel>
    <ui-panel title="«4. Establecimiento principal|4. Main shop»"><ui-form-grid :columns="4">
      <ui-input v-model="form.shop" label="«Nombre|Name»" required></ui-input><ui-input v-model="form.where" class="ui-span-2" label="«Dirección|Address»"></ui-input><ui-switch v-model="form.signs" label="«Tiene avisos y tableros|It has signs»"></ui-switch>
      <ui-combobox v-model="form.activities" class="ui-span-full" multiple label="«Actividades económicas|Economic activities»" hint="«La primera es la principal.|The first is the main one.»" :options="activities"></ui-combobox>
    </ui-form-grid></ui-panel>${saveFoot('«Inscribir contribuyente|Register taxpayer»')}`,
  data: (L) => ({
    document: '', isFound: false, kinds: [{ value: 'J', label: L('Jurídica', 'Company') }, { value: 'N', label: L('Natural', 'Person') }], regimes: REGIMES(L), departments: [L('Departamento de Ejemplo', 'Example Department')], towns: [L('Municipio de Ejemplo', 'Example Town')],
    activities: [{ value: '4752', label: L('4752 · Venta de artículos de ferretería', '4752 · Hardware sales') }, { value: '4330', label: L('4330 · Instalaciones y acabados', '4330 · Fittings and finishing') }, { value: '5611', label: L('5611 · Expendio de comidas', '5611 · Meals') }],
    form: { kind: 'J', name: '', first: '', last: '', address: '', department: '', town: '', mail: '', phone: '', tax: '', number: '', trade: '', regime: REGIMES(L)[0], date: '2026-12-27', agent: false, self: false, large: false, shop: '', where: '', signs: false, activities: [] },
    known: { name: firms(L)[0], address: L('Carrera 0 # 4-10', '4 Example Avenue'), department: L('Departamento de Ejemplo', 'Example Department'), town: L('Municipio de Ejemplo', 'Example Town'), mail: 'ferreteria@example.com', phone: '600 000 0000', tax: '48' },
  }),
  methods: { ...saving, look() { this.document = this.document || '900.000.000-0'; this.form = { ...this.form, ...this.known }; this.isFound = true; } },
});

const taxpayer = record({
  ...at, id: 'taxpayer', active: 'ica-taxpayers', actions: viewWith("{ key: 'file', label: '«Nueva declaración|New return»', icon: 'document' }, 'save'"), height: 700, title: x('Contribuyentes: Ver y Editar', 'Taxpayers: View and Edit'), live: ['form'],
  about: x('Una página larga pasa a cuatro pestañas. "Cancelado el" solo sale si el estado es Cancelado, como hoy. El código de acceso avisa que el anterior deja de servir antes de generarlo.', 'A long page becomes four tabs. "Cancelled on" only shows if the status is Cancelled, as today. The access code warns that the previous one stops working before it is issued.'),
  heading: '«Editar Contribuyente de Industria y Comercio|Edit Business Taxpayer»', dirty: 'changed', label: '«Contribuyente|Taxpayer»', last: 214, state: ['Activo', 'Active', 'success'],
  identity: (L) => [[L('Nombre', 'Name'), firms(L)[0]], [L('Identificación', 'Document'), nit(0)], [L('Matrícula', 'Registration'), 'RIT-0213'], [L('Régimen', 'Regime'), REGIMES(L)[0]], [L('Declaraciones', 'Returns'), 3]],
  body: `<ui-tabs v-model="tab" :tabs="tabs">
      <template #panel-data><ui-panel><ui-form-grid :columns="4" @input="changed = true" @change="changed = true"><ui-input v-model="form.number" label="«Matrícula (RIT)|Registration»"></ui-input><ui-input v-model="form.trade" label="«Nombre comercial|Trade name»"></ui-input><ui-select v-model="form.regime" label="«Régimen|Regime»" :options="regimes"></ui-select><ui-select v-model="form.status" label="«Estado|Status»" :options="statuses"></ui-select><ui-date-input v-if="form.status === 'C'" v-model="form.cancelled" label="«Cancelado el|Cancelled on»" required></ui-date-input>${flags}</ui-form-grid>
        <template #footer><span></span><ui-button variant="primary" icon="save" :disabled="!changed" @click="save">«Guardar cambios|Save changes»</ui-button></template></ui-panel></template>
      <template #panel-shops><ui-table :columns="shopColumns" :rows="shops"></ui-table></template>
      <template #panel-returns><ui-table openable :columns="returnColumns" :rows="returns"></ui-table></template>
      <template #panel-portal><ui-panel title="«Quién declara en el portal|Who files in the portal»" description="«Con el código de acceso, quien declara por el contribuyente lo vincula en el portal en línea.|With the access code, whoever files for the taxpayer links it in the online portal.»"><template #actions><ui-button size="sm" icon="lock" @click="code">«Generar código de acceso|Issue access code»</ui-button></template><ui-table bare :columns="userColumns" :rows="users"></ui-table></ui-panel></template>
    </ui-tabs>`,
  data: (L) => ({
    changed: false, tab: 'data', tabs: [{ key: 'data', label: L('Datos', 'Data') }, { key: 'shops', label: L('Establecimientos', 'Shops'), count: 2 }, { key: 'returns', label: L('Declaraciones', 'Returns'), count: 3 }, { key: 'portal', label: L('Portal', 'Portal'), count: 1 }], regimes: REGIMES(L), statuses: [{ value: 'A', label: L('Activo', 'Active') }, { value: 'C', label: L('Cancelado', 'Cancelled') }],
    form: { number: 'RIT-0213', trade: 'El Tornillo', regime: REGIMES(L)[0], status: 'A', cancelled: '', agent: true, self: false, large: false },
    shopColumns: [col('name', L('Nombre', 'Name'), { secondary: 'main' }), col('address', L('Dirección', 'Address')), col('activity', L('Actividades', 'Activities')), col('signs', L('Avisos', 'Signs')), col('opened', L('Abierto', 'Opened'), DATE)], shops: [{ id: 1, name: L('Sede centro', 'Downtown'), main: L('Principal', 'Main'), address: L('Carrera 0 # 4-10', '4 Example Avenue'), activity: L('4752 Venta de ferretería', '4752 Hardware sales'), signs: L('Sí', 'Yes'), opened: '2018-03-01' }, { id: 2, name: L('Bodega', 'Warehouse'), address: L('Calle 0 # 9-02', '9 Example Street'), activity: L('4752 Venta de ferretería', '4752 Hardware sales'), signs: L('No', 'No'), opened: '2022-07-15' }],
    returnColumns: [col('id', L('Número', 'Number'), FIT), col('form', L('Formulario', 'Form')), col('year', L('Año', 'Year')), col('status', L('Estado', 'Status')), col('total', 'Total', MONEY)], returns: [{ id: 320, form: L('Anual', 'Yearly'), year: 2025, status: L('Presentada', 'Filed'), total: 1850000 }, { id: 211, form: L('Anual', 'Yearly'), year: 2024, status: L('Pagada', 'Paid'), total: 1640000 }, { id: 118, form: L('Anual', 'Yearly'), year: 2023, status: L('Pagada', 'Paid'), total: 1520000 }],
    userColumns: [col('name', L('Usuario', 'User'), { secondary: 'mail' }), col('role', L('Calidad', 'Role')), col('by', L('Verificado por', 'Checked by')), col('since', L('Desde', 'Since'), DATE)], users: [{ id: 1, name: people[2], mail: 'contador@example.com', role: L('Contador', 'Accountant'), by: L('Código de acceso', 'Access code'), since: '2026-02-10' }],
  }),
  methods: {
    save() { this.changed = false; this.$ui.toast.success(L('Cambios guardados.', 'Changes saved.')); },
    async code() {
      if (await this.$ui.confirm({ title: L('¿Generar un código nuevo?', 'Issue a new code?'), message: L('El código anterior deja de servir.', 'The previous code stops working.') })) {
        this.$ui.toast.success(L('Código generado: EJEMPLO-000', 'Code issued: EXAMPLE-000'));
      }
    },
  },
});

const declaration = record({
  ...at, id: 'return', active: 'ica', actions: viewWith("'pdf', { key: 'fix', label: '«Corregir|Amend»', icon: 'edit' }, 'void'"), height: 800, title: x('Declaraciones: Ver Declaración', 'Returns: View Return'),
  about: x('Lo que debe está en la tarjeta y los recibos en su pestaña. "Registrar pago" abre una ventana, y Anular pide el motivo en la barra: hoy ambos son formularios al final de la página. Lo que el contribuyente cambió se marca en su renglón.', 'What it owes is in the card and the slips in their tab. "Record payment" opens a window, and Void asks for the reason from the bar: today both are forms at the end of the page. What the taxpayer changed is marked on its line.'),
  heading: '«Ver Declaración de Industria y Comercio|View Business Tax Return»', label: '«Declaración|Return»', last: 320, number: 320, state: ['Presentada', 'Filed', 'info'],
  identity: (L) => [[L('Contribuyente', 'Taxpayer'), firms(L)[0]], [L('Identificación', 'Document'), nit(0)], [L('Formulario', 'Form'), L('Anual 2025, versión 1', 'Yearly 2025, version 1')], [L('Vencimiento', 'Due'), '2026-03-16', { format: 'date' }], [L('Presentada', 'Filed'), '2026-03-10', { format: 'date' }], [L('Total a pagar', 'Total'), 1850000, MONEY], [L('Saldo', 'Balance'), 925000, { ...MONEY, accent: true }]],
  body: `<ui-tabs v-model="tab" :tabs="tabs">
      <template #panel-lines><ui-alert tone="warning">«Un renglón tiene un valor distinto al que AMS encontró.|One line has a value other than the one AMS found.»</ui-alert><ui-table row-key="line" :columns="lineColumns" :rows="lines" :row-tone="toneOf"></ui-table></template>
      <template #panel-slips><ui-panel title="«Recibos de pago|Payment slips»"><ui-form-row><ui-date-input v-model="until" label="«Fecha límite de pago|Pay by»"></ui-date-input><ui-button icon="receipt">«Generar recibo|Issue slip»</ui-button></ui-form-row>
        <ui-table bare :columns="slipColumns" :rows="slips"><template #cell-act="{ row }"><ui-button v-if="row.open" size="sm" icon="money" @click="isOpen = true">«Registrar pago|Record payment»</ui-button><span v-else>{{ day(row.paid) }}</span></template></ui-table></ui-panel></template>
    </ui-tabs>`,
  after: `
  <ui-modal v-model="isOpen" title="«Registrar pago del recibo 642|Record payment of slip 642»"><ui-form-grid :columns="2"><ui-money-input v-model="pay.value" :decimals="0" label="«Valor pagado|Amount paid»" required></ui-money-input><ui-date-input v-model="pay.date" label="«Fecha de pago|Paid on»" required></ui-date-input><ui-input v-model="pay.reference" class="ui-span-full" label="«Referencia bancaria|Bank reference»" required></ui-input></ui-form-grid><template #footer><ui-button @click="isOpen = false">«Cancelar|Cancel»</ui-button><ui-button variant="primary" icon="save" @click="isOpen = false">«Guardar pago|Save payment»</ui-button></template></ui-modal>`,
  live: ['pay'],
  data: (L) => ({
    tab: 'lines', tabs: [{ key: 'lines', label: L('Renglones', 'Lines') }, { key: 'slips', label: L('Recibos de pago', 'Payment slips'), count: 2 }], isOpen: false, pay: { value: 925000, date: '2026-12-27', reference: '' }, until: '2026-12-31',
    lineColumns: [col('line', L('Renglón', 'Line'), FIT), col('name', L('Concepto', 'Concept'), { secondary: 'note' }), col('value', L('Valor', 'Amount'), MONEY)],
    lines: [[8, L('Ingresos en todo el país', 'Income in the whole country'), 250000000], [9, L('Ingresos fuera del municipio', 'Income outside the town'), 12000000, L('AMS encontró $ 0', 'AMS found $ 0')], [16, L('Ingresos gravables', 'Taxable income'), 238000000], [20, L('Impuesto de industria y comercio', 'Business tax'), 1666000], [21, L('Avisos y tableros', 'Signs'), 249900], [23, L('Sobretasa bomberil', 'Fire service charge'), 49980], [28, L('Retenciones que le practicaron', 'Withholdings'), 115880], [34, L('Total a pagar', 'Total to pay'), 1850000]].map(([line, name, value, note]) => ({ line, name, value, note })),
    slipColumns: [col('id', L('Número', 'Number'), FIT), col('part', L('Cuota', 'Installment')), col('capital', L('Capital', 'Capital'), MONEY), col('interest', L('Intereses', 'Interest'), MONEY), col('total', 'Total', MONEY), col('due', L('Vence', 'Due'), DATE), col('act', L('Pago', 'Payment'), FIT)], slips: [{ id: 641, part: L('1 de 2', '1 of 2'), capital: 925000, interest: 0, total: 925000, due: '2026-03-16', paid: '2026-03-12' }, { id: 642, part: L('2 de 2', '2 of 2'), capital: 925000, interest: 0, total: 925000, due: '2026-12-31', open: true }],
  }),
  methods: { toneOf(row) { return row.note ? 'warning' : ''; }, day(value) { return value ? this.$ui.formatDate(value) : ''; } },
});

const requests = record({
  ...at, id: 'requests', active: 'ica-portal', actions: LIST, height: 720, title: x('Solicitudes del Portal: Revisar', 'Portal Requests: Review'), live: ['form'],
  about: x('A la izquierda la cola y a la derecha la solicitud completa, con aprobar y rechazar. Hoy cada fila de la tabla trae sus casillas, el motivo y los botones, y es fácil aprobar la que no es. Rechazar se activa al escribir el motivo.', 'The queue on the left and the whole request on the right, with approve and reject. Today each row of the table has its own boxes, reason and buttons, and it is easy to approve the wrong one. Reject turns on when the reason is written.'),
  heading: '«Revisar Solicitudes de Inscripción|Review Registration Requests»',
  body: `<ui-segmented v-model="status" aria-label="«Estado|Status»" :options="statuses"></ui-segmented>
    <ui-panels><ui-panel title="«Solicitudes|Requests»" :count="shown.length"><ui-table bare clickable :columns="columns" :rows="shown" :current="chosen" @row-click="choose"></ui-table></ui-panel>
      <ui-panel v-if="request" :title="request.name" :description="request.document"><ui-details :items="details"></ui-details>
        <ui-alert v-if="request.reason" tone="danger" title="«Rechazada|Rejected»" :message="request.reason"></ui-alert>
        <template v-if="request.status === 'P'">${flags}<ui-textarea v-model="form.reason" label="«Motivo del rechazo|Reason to reject»" :rows="2"></ui-textarea></template>
        <template v-if="request.status === 'P'" #footer><ui-button variant="danger-outline" icon="close" :disabled="!form.reason" @click="answer('R')">«Rechazar|Reject»</ui-button><ui-button variant="primary" icon="check" @click="answer('A')">«Aprobar e inscribir|Approve and register»</ui-button></template>
      </ui-panel></ui-panels>`,
  data: (L) => ({
    status: 'P', statuses: [{ value: 'P', label: L('Pendientes', 'Pending') }, { value: 'A', label: L('Aprobadas', 'Approved') }, { value: 'R', label: L('Rechazadas', 'Rejected') }], chosen: 1, form: { agent: false, self: false, large: false, reason: '' }, columns: [col('name', L('Contribuyente', 'Taxpayer'), { secondary: 'document' }), col('by', L('Solicitante', 'Requested by'), { secondary: 'role' }), col('date', L('Fecha', 'Date'), DATE)],
    labels: [L('Nombre comercial', 'Trade name'), L('Establecimiento', 'Shop'), L('Dirección', 'Address'), L('Actividad', 'Activity'), L('Solicitante', 'Requested by')],
    requests: [1, 2, 3, 4].map((id) => ({ id, status: id === 4 ? 'R' : id === 3 ? 'A' : 'P', reason: id === 4 ? L('El NIT no corresponde al nombre.', 'The tax number does not match the name.') : '', document: nit(id), name: firms(L)[id], trade: firms(L)[id].split(' ').slice(1, 3).join(' '), shop: L('Sede principal', 'Main shop'), address: L(`Carrera 0 # ${id}-10`, `${id} Example Avenue`), activity: L('5611 Expendio de comidas', '5611 Meals'), by: people[id - 1], role: L('Representante legal', 'Legal representative'), date: `2026-12-${20 + id}` })),
  }),
  computed: { shown() { return this.requests.filter((row) => row.status === this.status); }, request() { return this.shown.find((row) => row.id === this.chosen) || this.shown[0]; }, details() { return ['trade', 'shop', 'address', 'activity', 'by'].map((key, index) => ({ label: this.labels[index], value: this.request[key] })); } },
  methods: {
    choose(row) { this.chosen = row.id; this.form = { agent: false, self: false, large: false, reason: '' }; },
    answer(status) {
      const id = this.request.id;
      this.requests = this.requests.map((row) => (row.id === id ? { ...row, status, reason: status === 'R' ? this.form.reason : '' } : row));
      this.form = { agent: false, self: false, large: false, reason: '' };
      this.$ui.toast.success(status === 'A' ? L('Contribuyente inscrito.', 'Taxpayer registered.') : L('Solicitud rechazada.', 'Request rejected.'));
    },
  },
});

const reports = record({
  ...at, id: 'reports', active: 'ica-reports', actions: "['excel', 'window', 'duplicate']", height: 620, title: x('Reportes', 'Reports'),
  about: x('Los tres reportes son pestañas de una página: el año se escoge una vez y sirve para los tres. Se agrega exportar, que hoy no existe.', 'The three reports are tabs of one page: the year is chosen once and serves all three. It adds exporting, which does not exist today.'),
  heading: '«Ver Reportes de Industria y Comercio|View Business Tax Reports»',
  body: `<ui-form-row><ui-segmented v-model="year" label="«Año gravable|Tax year»" :options="[2026, 2025, 2024]"></ui-segmented></ui-form-row><ui-tabs v-model="tab" :tabs="tabs"></ui-tabs><ui-alert tone="info" :message="current.text"></ui-alert><ui-table :columns="current.columns" :rows="current.rows" :totals="current.totals"></ui-table>`,
  data: (L) => {
    const who = (index) => ({ id: index, document: nit(index), name: firms(L)[index] });
    const party = [col('document', L('Identificación', 'Document'), NOWRAP), col('name', L('Contribuyente', 'Taxpayer'))];
    return { year: 2025, tab: 'missing', tabs: [
      { key: 'missing', label: L('Omisos', 'Non-filers'), count: 2, text: L('Inscritos activos sin declaración anual vigente.', 'Active taxpayers with no yearly return in force.'), columns: [...party, col('number', L('Matrícula', 'Registration')), col('regime', L('Régimen', 'Regime')), col('since', L('Inscrito', 'Registered'), DATE)], rows: [{ ...who(1), number: 'RIT-0088', regime: REGIMES(L)[0], since: '2020-02-01' }, { ...who(3), number: 'RIT-0140', regime: REGIMES(L)[2], since: '2023-05-19' }] },
      { key: 'late', label: L('Saldo por pagar', 'Owing'), count: 2, text: L('Declaraciones presentadas que todavía deben.', 'Returns that were filed and still owe.'), columns: [...party, col('number', L('Declaración', 'Return'), FIT), col('due', L('Vence', 'Due'), DATE), col('total', 'Total', MONEY), col('owed', L('Saldo', 'Balance'), MONEY)], rows: [{ ...who(0), number: 320, due: '2026-03-16', total: 1850000, owed: 925000 }, { ...who(4), number: 318, due: '2026-03-15', total: 4210000, owed: 4210000 }], totals: { owed: 5135000 } },
      { key: 'activity', label: L('Por actividad', 'By activity'), count: 2, text: L('Ingresos gravables e impuesto declarado en cada actividad.', 'Taxable income and tax declared in each activity.'), columns: [col('id', 'CIIU', FIT), col('name', L('Actividad', 'Activity')), col('count', L('Contribuyentes', 'Taxpayers'), { align: 'center' }), col('income', L('Ingresos gravables', 'Taxable income'), MONEY), col('tax', L('Impuesto', 'Tax'), MONEY)], rows: [{ id: 4752, name: L('Venta de artículos de ferretería', 'Hardware sales'), count: 12, income: 2380000000, tax: 16660000 }, { id: 5611, name: L('Expendio de comidas', 'Meals'), count: 31, income: 910000000, tax: 9100000 }], totals: { income: 3290000000, tax: 25760000 } },
    ] };
  },
  computed: { current() { return this.tabs.find((item) => item.key === this.tab); } },
});

export default page('ScreenAmsIca', x('Industria y comercio', 'Business tax'), x('Declaraciones, contribuyentes, SIMPLE, portal y reportes. Crear una declaración está en "AMS: propuestas" y los parámetros en "Parametrización: ICA, MIPG y administración".', 'Returns, taxpayers, SIMPLE, portal and reports. Creating a return is in "AMS: proposals" and the settings in "Settings: business tax, MIPG and administration".'), [
  finder({ ...at, id: 'returns', active: 'ica', title: x('Declaraciones: Buscar', 'Returns: Find'), about: x('Se agrega el saldo, para ver quién debe sin abrir cada una.', 'It adds the balance, to see who owes without opening each one.'), heading: '«Buscar Declaraciones de Industria y Comercio|Find Business Tax Returns»', states: RETURN, filters: '<ui-select v-model="filter.year" label="«Año gravable|Tax year»" placeholder="«Todos|All»" :options="[2026, 2025, 2024]"></ui-select>', columns: (L) => [col('id', L('Número', 'Number'), FIT), col('name', L('Contribuyente', 'Taxpayer'), { secondary: 'document' }), col('form', L('Formulario', 'Form')), col('year', L('Año', 'Year'), FIT), col('version', L('Versión', 'Version'), { align: 'center' }), col('total', L('Total a pagar', 'Total'), MONEY), col('owed', L('Saldo', 'Balance'), MONEY), col('status', L('Estado', 'Status'), STATE)], rows: (L) => ['F', 'P', 'B', 'R', 'N'].map((status, index) => ({ id: status === 'B' ? '—' : 320 - index, name: firms(L)[index], document: nit(index), form: index % 2 ? L('Retención, periodo 5', 'Withholding, period 5') : L('Anual', 'Yearly'), year: 2025, version: index === 3 ? 2 : 1, total: 1850000 - index * 210000, owed: status === 'F' ? 925000 : 0, status })) }),
  declaration,
  finder({ ...at, id: 'taxpayers', active: 'ica-taxpayers', title: x('Contribuyentes: Buscar', 'Taxpayers: Find'), about: x('Inscribir pasa a su propia página, con Nuevo.', 'Registering moves to its own page, with New.'), heading: '«Buscar Contribuyentes de Industria y Comercio|Find Business Taxpayers»', placeholder: '«Identificación, nombre o matrícula|Document, name or registration»', states: [['A', 'Activo', 'Active', 'success'], ['C', 'Cancelado', 'Cancelled', 'neutral']], filters: '<ui-select v-model="filter.regime" label="«Régimen|Regime»" placeholder="«Todos|All»" :options="regimes"></ui-select>', data: (L) => ({ regimes: REGIMES(L) }), columns: (L) => [col('document', L('Identificación', 'Document'), NOWRAP), col('name', L('Nombre', 'Name')), col('number', L('Matrícula', 'Registration')), col('regime', L('Régimen', 'Regime')), col('status', L('Estado', 'Status'), STATE)], rows: (L) => firms(L).map((name, index) => ({ document: nit(index), name, number: `RIT-0${213 - index * 25}`, regime: REGIMES(L)[index % 3], status: index === 4 ? 'C' : 'A' })) }),
  register,
  taxpayer,
  finder({
    ...at, id: 'simple', active: 'ica-simple', height: 620, title: x('Transferencias SIMPLE', 'SIMPLE Transfers'), about: x('Registrar abre una ventana con el total sumado; hoy el formulario ocupa la mitad de la página. Quien no está inscrito se marca.', 'Recording opens a window with the total added up; today the form takes half of the page. Whoever is not registered is marked.'), heading: '«Buscar Transferencias del Régimen SIMPLE|Find SIMPLE Regime Transfers»', onAction: "$event === 'new' && (isOpen = true)", openable: false, note: { text: '«La DIAN transfiere la parte de industria y comercio. Regístrela con la información que ella envía.|The DIAN transfers the business tax share. Record it with the information it sends.»' },
    cells: '<template #cell-name="{ row }">{{ row.name }} <ui-badge v-if="row.missing" tone="warning" label="«Sin inscripción|Not registered»"></ui-badge><span class="ui-secondary">{{ row.document }}</span></template>',
    columns: (L) => [col('name', L('Contribuyente', 'Taxpayer')), col('period', L('Año y periodo', 'Year and period')), col('date', L('Fecha', 'Date'), DATE), col('reference', L('Referencia', 'Reference')), col('tax', 'ICA', MONEY), col('signs', L('Avisos', 'Signs'), MONEY), col('fire', L('Bomberil', 'Fire service'), MONEY), col('total', 'Total', MONEY)], rows: (L) => [1, 2, 3].map((index) => ({ name: firms(L)[index], missing: index === 3, document: nit(index), period: `2026 / ${index}`, date: `2026-1${index - 1}-15`, reference: `DIAN-00${index}`, tax: 420000 * index, signs: 63000 * index, fire: 12600 * index, total: 495600 * index })),
    after: `
  <ui-modal v-model="isOpen" title="«Registrar Transferencia SIMPLE|Record SIMPLE Transfer»"><ui-form-grid :columns="3"><ui-input v-model="form.document" label="«Identificación|Document»" required></ui-input><ui-input v-model="form.name" class="ui-span-2" label="«Nombre|Name»"></ui-input><ui-input v-model="form.year" label="«Año|Year»" required></ui-input><ui-input v-model="form.period" label="«Periodo|Period»"></ui-input><ui-date-input v-model="form.date" label="«Fecha|Date»" required></ui-date-input><ui-input v-model="form.reference" class="ui-span-full" label="«Referencia DIAN|DIAN reference»" required></ui-input><ui-money-input v-model="form.tax" :decimals="0" label="«Industria y comercio|Business tax»"></ui-money-input><ui-money-input v-model="form.signs" :decimals="0" label="«Avisos y tableros|Signs»"></ui-money-input><ui-money-input v-model="form.fire" :decimals="0" label="«Sobretasa bomberil|Fire service»"></ui-money-input></ui-form-grid><ui-summary :items="[{ label: 'Total', value: sum, format: 'money', decimals: 0, strong: true }]"></ui-summary><template #footer><ui-button @click="isOpen = false">«Cancelar|Cancel»</ui-button><ui-button variant="primary" icon="save" @click="isOpen = false">«Registrar|Record»</ui-button></template></ui-modal>`,
    data: () => ({ isOpen: false, form: { document: '', name: '', year: '2026', period: '', date: '2026-12-27', reference: '', tax: null, signs: null, fire: null } }), computed: { sum() { return (this.form.tax || 0) + (this.form.signs || 0) + (this.form.fire || 0); } },
  }),
  requests,
  reports,
]);
