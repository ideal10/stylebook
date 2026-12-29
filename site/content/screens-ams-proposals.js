import { modules, treasury, officeNav, yearTable, yearData, yearLogic, portal, screen } from './screens-shared.js';
import { x } from './text.js';

/*
 * Proposals: one screen of each type AMS has, arranged by the rules of
 * docs/DECISIONS.md. Each note says what changes. People, entities and numbers are made up.
 */
const office = (active, actions, body) => `<ui-app-layout plain>
  <template #navbar>${officeNav(active)}</template>
  <template #toolbar><ui-toolbar :actions="${actions}"></ui-toolbar></template>
  ${body}
</ui-app-layout>`;
const nav = (L) => ({ modules: modules(L), items: treasury(L) });
const adminItems = (L) => [{ label: 'Roles', href: '#roles' }, { label: L('Usuarios', 'Users'), href: '#users' }, { label: L('Auditoría', 'Audit log'), href: '#audit' }];
const owners = (L) => ['Ana María Rojas Peña', 'Carlos Julio Ávila', 'Luz Dary Ortega', 'Pedro Nel Suárez', L('Ferretería El Tornillo S.A.S.', 'El Tornillo Hardware')];

export default [
  {
    component: 'ScreenAmsProposals', ...screen,
    title: x('AMS: propuestas', 'AMS: proposals'),
    summary: x('Una pantalla de cada tipo de AMS, reorganizada con las reglas del estilo. Son propuestas: AMS todavía no es así.', 'One screen of each type in AMS, arranged by the rules of the style. They are proposals: AMS is not like this yet.'),
    examples: [
      {
        id: 'list', height: 760, title: x('Lista de registros: Buscar Predios', 'List of records: Find Properties'),
        note: x('Hoy son tarjetas de a tres por fila. En tabla se ven más predios y se pueden comparar; se agregan el avalúo y los estados con su cuenta. Doble clic abre el predio.', 'Today they are cards, three to a row. A table shows more properties and lets one compare them; it adds the assessment and the statuses with their count. A double click opens one.'),
        template: office('#properties', "[{ key: 'search', shortcut: 'Alt+B' }, 'excel', 'window', 'duplicate']", `<ui-search-page title="«Buscar Predios|Find Properties»" :statuses="statuses" :status="status" :columns="columns" :rows="shown" :total="shown.length" :page="1" :pages="1" :per-page="25" :current="seen" @status="status = $event" @open="seen = $event.id" @clear="term = ''">
    <template #filters>
      <ui-input v-model="term" class="ui-span-3" type="search" icon="search" label="«Buscar predio|Find a property»" placeholder="«Matrícula, cédula catastral, propietario o dirección|Registration, property number, owner or address»"></ui-input>
      <ui-select v-model="use" label="«Destino económico|Economic use»" placeholder="«Todos|All»" :options="uses"></ui-select>
    </template>
    <template #cell-status="{ row }"><ui-status :tone="row.status === 'A' ? 'success' : 'neutral'" :label="row.status === 'A' ? '«Activo|Active»' : '«Inactivo|Inactive»'"></ui-status></template>
  </ui-search-page>`),
        data: (L) => ({
          ...nav(L), term: '', use: '', status: '', seen: null,
          uses: [{ value: 'A', label: L('Habitacional (A)', 'Housing (A)') }, { value: 'C', label: L('Comercial (C)', 'Commercial (C)') }],
          statuses: [{ value: '', label: L('Todos', 'All'), count: 16 }, { value: 'A', label: L('Activos', 'Active'), count: 14 }, { value: 'I', label: L('Inactivos', 'Inactive'), count: 2 }],
          columns: [{ key: 'code', label: L('Cédula catastral', 'Property number'), nowrap: true }, { key: 'registration', label: L('Matrícula', 'Registration') }, { key: 'owner', label: L('Propietario', 'Owner') }, { key: 'address', label: L('Dirección', 'Address') }, { key: 'use', label: L('Destino', 'Use') }, { key: 'value', label: L('Avalúo', 'Assessment'), format: 'money', decimals: 0 }, { key: 'status', label: L('Estado', 'Status'), fit: true, align: 'center' }],
          rows: Array.from({ length: 16 }, (_, index) => ({ id: index + 1, code: `0100002100${40 + index}000`, registration: index % 5 === 2 ? `001-${10234 + index}` : L('Sin matrícula', 'No registration'), owner: owners(L)[index % 5], address: L(`Calle 0 # ${index + 1}-23`, `${index + 1} Example Street`), use: index % 5 === 4 ? L('Comercial (C)', 'Commercial (C)') : L('Habitacional (A)', 'Housing (A)'), value: 200000000 - index * 7500000, status: index % 7 === 6 ? 'I' : 'A' })),
        }),
        computed: { shown() { return this.rows.filter((row) => this.status === '' || row.status === this.status); } },
      },
      {
        id: 'record', height: 680, title: x('Ver un registro: Ver Predio', 'View a record: View Property'),
        note: x('Los datos que identifican el predio quedan a la vista en su tarjeta, sea cual sea la pestaña; hoy el título muestra un ID interno. Las flechas recorren la última búsqueda. Se agregan los acuerdos, que hoy no se ven desde el predio.', 'What identifies the property stays in sight in its card, whatever the tab; today the title shows an internal ID. The arrows go through the last search. It adds the agreements, which today cannot be reached from the property.'),
        template: office('#properties', "['new', { key: 'search', shortcut: 'Alt+B' }, 'pdf', 'window', 'duplicate']", `<ui-form-page title="«Ver Predio|View Property»" label="«Predio|Property»" :number="number" :last-number="16" :status="{ label: '«Activo|Active»', tone: 'success' }" :data="identity" @go="number = $event">
    <ui-tabs v-model="tab" :tabs="tabs">
      <template #panel-general><ui-panels>
        <ui-panel title="«Información vigente|Current data»"><ui-details :items="current"></ui-details></ui-panel>
        <ui-panel title="«Propietarios vigentes|Current owners»" :count="1"><ui-table bare :columns="ownerColumns" :rows="ownerRows"></ui-table></ui-panel>
      </ui-panels></template>
      <template #panel-history><ui-table :columns="historyColumns" :rows="history" row-key="year"></ui-table></template>
      <template #panel-invoices><ui-table openable :columns="invoiceColumns" :rows="invoices"><template #cell-status="{ row }"><ui-status :tone="row.tone" :label="row.status"></ui-status></template></ui-table></template>
      <template #panel-agreements><ui-empty title="«Sin acuerdos de pago|No payment agreements»"></ui-empty></template>
    </ui-tabs>
  </ui-form-page>`),
        data: (L) => ({
          ...nav(L), number: 1, tab: 'general',
          identity: [{ label: L('Cédula catastral', 'Property number'), value: '010000210040000' }, { label: L('Matrícula', 'Registration'), value: L('Sin matrícula', 'No registration') }, { label: L('Dirección', 'Address'), value: L('Calle 0 # 1-23', '1 Example Street') }, { label: L('Avalúo', 'Assessment'), value: 200000000, format: 'money', decimals: 0, accent: true }],
          tabs: [{ key: 'general', label: 'General' }, { key: 'history', label: L('Histórico', 'History') }, { key: 'invoices', label: L('Facturas', 'Invoices'), count: 2 }, { key: 'agreements', label: L('Acuerdos de pago', 'Payment agreements') }],
          current: [{ label: L('Tipo de predio', 'Property type'), value: '01' }, { label: L('Destino económico', 'Economic use'), value: L('Habitacional (A)', 'Housing (A)') }, { label: L('Área del terreno', 'Land area'), value: '709 m²' }, { label: L('Área construida', 'Built area'), value: '612 m²' }],
          ownerColumns: [{ key: 'order', label: L('Orden', 'Order'), fit: true }, { key: 'name', label: L('Nombre completo', 'Full name') }, { key: 'document', label: L('Documento', 'Document') }], ownerRows: [{ id: 1, order: 1, name: 'Ana María Rojas Peña', document: 'CC 1000000001' }],
          historyColumns: [{ key: 'year', label: L('Vigencia', 'Year') }, { key: 'value', label: L('Avalúo', 'Assessment'), format: 'money', decimals: 0 }, { key: 'area', label: L('Área construida', 'Built area') }], history: [{ year: 2026, value: 200000000, area: '612 m²' }, { year: 2025, value: 100000000, area: '612 m²' }],
          invoiceColumns: [{ key: 'id', label: L('Número', 'Number'), fit: true }, { key: 'years', label: L('Vigencias', 'Years') }, { key: 'due', label: L('Vencimiento', 'Due'), format: 'date' }, { key: 'value', label: L('Valor', 'Amount'), format: 'money', decimals: 0 }, { key: 'status', label: L('Estado', 'Status'), fit: true, align: 'center' }],
          invoices: [{ id: 1204, years: '2025, 2026', due: '2026-12-31', value: 860548, status: L('Activa', 'Active'), tone: 'info' }, { id: 1102, years: '2024', due: '2025-12-31', value: 540000, status: L('Pagada', 'Paid'), tone: 'success' }],
        }),
      },
      {
        id: 'invoice', height: 700, title: x('Formulario con tabla: Generar Factura Predial', 'Form with a table: New Property Tax Invoice'),
        note: x('El predio va en su tarjeta y no en otra pestaña. Los totales y el botón van juntos al pie, siempre a la vista: hoy los totales están arriba de la tabla y Guardar solo en la barra.', 'The property goes in its card, not in another tab. The totals and the button go together at the foot, always in sight: today the totals are above the table and Save is only in the bar.'),
        template: office('#invoices', "[{ key: 'save', shortcut: 'Alt+G' }, { key: 'search', shortcut: 'Alt+B' }, 'window', 'duplicate']", `<ui-form-page title="«Generar Factura Predial|New Property Tax Invoice»" dirty :data="[{ label: '«Cédula catastral|Property number»', value: '010000210040000' }, { label: '«Propietario|Owner»', value: 'Ana María Rojas Peña' }, { label: '«Dirección|Address»', value: '«Calle 0 # 1-23|1 Example Street»' }, { label: '«Fecha|Date»', value: '2026-12-24', format: 'date' }]">
    <ui-panel title="«Vigencias por facturar|Years to invoice»" description="«Marque las que incluye la factura.|Check the ones the invoice includes.»">
      ${yearTable}
      <template #footer><ui-summary :items="summary"></ui-summary><ui-button variant="primary" icon="save" :disabled="!selected.length" @click="save">«Generar factura|Create invoice»</ui-button></template>
    </ui-panel>
  </ui-form-page>`),
        data: (L) => ({ ...nav(L), ...yearData(L) }),
        computed: yearLogic.computed,
        methods: { ...yearLogic.methods, save() { this.$ui.toast.success(L('Factura 1205 generada.', 'Invoice 1205 created.')); } },
      },
      {
        id: 'agreement-new', height: 700, title: x('Formulario por pasos: Crear Acuerdo de Pago', 'Form in steps: New Payment Agreement'),
        note: x('La pantalla ya se comporta como pasos, pero no lo dice y muestra Guardar desde el principio. Aquí el pie dice cuánto falta para que las cuotas sumen el valor del acuerdo.', 'The screen already behaves as steps, but does not say so and shows Save from the start. Here the foot tells how much the installments lack to add up to the agreement.'),
        template: office('#agreements', "[{ key: 'save', shortcut: 'Alt+G' }, { key: 'search', shortcut: 'Alt+B' }, 'window', 'duplicate']", `<ui-form-page title="«Crear Acuerdo de Pago|New Payment Agreement»" :dirty="statement !== null" :data="[{ label: '«Cédula catastral|Property number»', value: '010000210040000' }, { label: '«Contribuyente|Taxpayer»', value: 'Ana María Rojas Peña' }, { label: '«Dirección|Address»', value: '«Calle 0 # 1-23|1 Example Street»' }]">
    <ui-step-form :steps="steps" :current="current" :missing="missing" save-text="«Crear acuerdo|Create agreement»" @go="go" @save="save">
      <ui-table v-if="current === 0" clickable :columns="statementColumns" :rows="statements" :current="statement" @row-click="statement = $event.id; goal = $event.value; missing = ''"></ui-table>
      <template v-else-if="current === 1">
        <ui-form-row><ui-input v-model="count" label="«Número de cuotas|Installments»" type="number"></ui-input><ui-button @click="split">«Repartir en partes iguales|Split evenly»</ui-button><ui-button icon="add" @click="parts = [...parts, { id: parts.length + 1, due: '', value: null }]">«Agregar cuota|Add installment»</ui-button></ui-form-row>
        <ui-table removable remove-text="«Quitar la cuota|Remove the installment»" :columns="partColumns" :rows="parts" :totals="{ value: total }" @remove="parts = parts.filter((part) => part !== $event)">
          <template #cell-due="{ row }"><ui-date-input v-model="row.due" :aria-label="'«Vencimiento de la cuota|Due date of installment» ' + row.id"></ui-date-input></template>
          <template #cell-value="{ row }"><ui-money-input v-model="row.value" :decimals="0" :aria-label="'«Valor de la cuota|Amount of installment» ' + row.id"></ui-money-input></template>
        </ui-table>
      </template>
      <ui-details v-else :items="[{ label: '«Estado de cuenta|Account statement»', value: statement }, { label: '«Vigencias|Years»', value: '2025, 2026' }, { label: '«Cuotas|Installments»', value: parts.length }, { label: '«Primera cuota|First installment»', value: parts.length ? parts[0].due : '', format: 'date' }]"></ui-details>
      <template #footer><ui-details :items="foot"></ui-details></template>
    </ui-step-form>
  </ui-form-page>`),
        data: (L) => ({
          ...nav(L), current: 0, missing: '', statement: null, goal: 860000, count: '3',
          steps: [{ label: L('Estado de cuenta', 'Account statement'), note: L('De dónde sale la deuda', 'Where the debt comes from') }, { label: L('Cuotas', 'Installments'), note: L('Fechas y valores', 'Dates and amounts') }, { label: L('Revisar y crear', 'Review and create') }],
          statementColumns: [{ key: 'id', label: L('Número', 'Number'), fit: true }, { key: 'years', label: L('Vigencias', 'Years') }, { key: 'until', label: L('Válido hasta', 'Valid until'), format: 'date' }, { key: 'value', label: L('Valor total', 'Total'), format: 'money', decimals: 0 }], statements: [{ id: 88, years: '2025, 2026', until: '2026-12-31', value: 860000 }, { id: 87, years: '2025', until: '2026-12-31', value: 550000 }],
          partColumns: [{ key: 'id', label: L('Cuota', 'Installment'), fit: true }, { key: 'due', label: L('Fecha de vencimiento', 'Due date') }, { key: 'value', label: L('Valor', 'Amount'), format: 'money', decimals: 0, width: '14rem' }],
          parts: [{ id: 1, due: '2027-01-31', value: 300000 }, { id: 2, due: '2027-02-28', value: 300000 }, { id: 3, due: '2027-03-31', value: 200000 }],
        }),
        computed: {
          total() { return this.parts.reduce((sum, part) => sum + (part.value || 0), 0); },
          foot() {
            const value = { label: L('Valor del acuerdo', 'Agreement'), value: this.statement === null ? '' : this.goal, format: 'money', decimals: 0 };
            return this.current === 0 ? [value] : [value, { label: L('Suma de las cuotas', 'Installments'), value: this.total, format: 'money', decimals: 0 }, { label: L('Diferencia', 'Difference'), value: this.goal - this.total, format: 'money', decimals: 0, tone: this.goal === this.total ? 'success' : 'danger' }];
          },
        },
        methods: {
          split() {
            const parts = Math.min(12, Math.max(1, Number(this.count) || 1));
            const each = Math.floor(this.goal / parts);
            this.parts = Array.from({ length: parts }, (_, index) => ({ id: index + 1, due: `2027-${String(index + 1).padStart(2, '0')}-28`, value: index === parts - 1 ? this.goal - each * (parts - 1) : each }));
            this.missing = '';
          },
          go(step) {
            const lacks = step > 0 && this.statement === null ? L('Falta: escoger el estado de cuenta', 'Missing: the account statement') : step > 1 && this.total !== this.goal ? L('Falta: que las cuotas sumen el valor del acuerdo', 'Missing: installments that add up to the agreement') : '';
            this.missing = lacks;
            if (!lacks) { this.current = step; } else if (this.statement !== null) { this.current = 1; }
          },
          save() { this.$ui.toast.success(L('Acuerdo de pago creado.', 'Payment agreement created.')); },
        },
      },
      {
        id: 'agreement', height: 640, title: x('Ver un documento: Ver Acuerdo de Pago', 'View a document: View Payment Agreement'),
        note: x('La tarjeta dice de quién es, cuánto se abonó y cuánto se debe; hoy no están en la pantalla. Cuotas, abonos y progreso pasan de tres bloques seguidos a pestañas.', 'The card tells whose it is, how much was paid and how much is owed; today they are not on the screen. Installments, payments and progress go from three blocks in a row to tabs.'),
        template: office('#agreements', "['new', { key: 'search', shortcut: 'Alt+B' }, { key: 'pay', label: '«Registrar abono|Record payment»', icon: 'money' }, 'pdf', 'void', 'window', 'duplicate']", `<ui-form-page title="«Ver Acuerdo de Pago|View Payment Agreement»" label="«Acuerdo|Agreement»" :number="number" :last-number="42" :status="{ label: '«Vigente|In force»', tone: 'info' }" :data="identity" @go="number = $event">
    <ui-tabs v-model="tab" :tabs="tabs">
      <template #panel-parts><ui-table :columns="partColumns" :rows="parts" :totals="{ value: 860000 }"><template #cell-status="{ row }"><ui-status :tone="row.paid ? 'success' : 'warning'" :label="row.paid ? '«Pagada|Paid»' : '«Pendiente|Pending»'"></ui-status></template><template #cell-file="{ row }"><a class="ui-link" href="#file" target="_blank">PDF</a></template></ui-table></template>
      <template #panel-payments><ui-table :columns="paymentColumns" :rows="payments"></ui-table></template>
      <template #panel-progress><ui-table row-key="concept" :columns="progressColumns" :rows="progress"></ui-table></template>
    </ui-tabs>
  </ui-form-page>`),
        data: (L) => ({
          ...nav(L), number: 41, tab: 'parts',
          identity: [{ label: L('Contribuyente', 'Taxpayer'), value: 'Ana María Rojas Peña' }, { label: L('Cédula catastral', 'Property number'), value: '010000210040000' }, { label: L('Fecha', 'Date'), value: '2026-12-01', format: 'date' }, { label: L('Valor total', 'Total'), value: 860000, format: 'money', decimals: 0 }, { label: L('Abonado', 'Paid'), value: 300000, format: 'money', decimals: 0 }, { label: L('Saldo', 'Balance'), value: 560000, format: 'money', decimals: 0, accent: true }],
          tabs: [{ key: 'parts', label: L('Cuotas', 'Installments'), count: 3 }, { key: 'payments', label: L('Abonos', 'Payments'), count: 1 }, { key: 'progress', label: L('Progreso por vigencia', 'Progress by year') }],
          partColumns: [{ key: 'id', label: L('Cuota', 'Installment'), fit: true }, { key: 'due', label: L('Vencimiento', 'Due'), format: 'date' }, { key: 'value', label: L('Valor', 'Amount'), format: 'money', decimals: 0 }, { key: 'status', label: L('Estado', 'Status'), fit: true, align: 'center' }, { key: 'file', label: L('Recibo', 'Slip'), fit: true }],
          parts: [{ id: 1, due: '2026-12-31', value: 300000, paid: true }, { id: 2, due: '2027-01-31', value: 300000, paid: false }, { id: 3, due: '2027-02-28', value: 260000, paid: false }],
          paymentColumns: [{ key: 'id', label: L('Abono', 'Payment'), fit: true }, { key: 'date', label: L('Fecha', 'Date'), format: 'date' }, { key: 'covers', label: L('Cuotas cubiertas', 'Covers') }, { key: 'posting', label: L('Contabilidad', 'Accounting') }, { key: 'value', label: L('Valor', 'Amount'), format: 'money', decimals: 0 }], payments: [{ id: 1, date: '2026-12-20', covers: '1', posting: L('Contabilizado', 'Posted'), value: 300000 }],
          progressColumns: [{ key: 'year', label: L('Vigencia', 'Year'), fit: true }, { key: 'concept', label: L('Concepto', 'Concept') }, { key: 'agreed', label: L('Valor acordado', 'Agreed'), format: 'money', decimals: 0 }, { key: 'paid', label: L('Abonado', 'Paid'), format: 'money', decimals: 0 }, { key: 'left', label: L('Saldo', 'Balance'), format: 'money', decimals: 0 }], progress: [{ year: 2025, concept: L('Predial', 'Property'), agreed: 550000, paid: 300000, left: 250000 }, { year: 2026, concept: L('Predial', 'Property'), agreed: 310000, paid: 0, left: 310000 }],
        }),
      },
      {
        id: 'declaration', height: 760, title: x('Formulario largo: Crear Declaración de ICA', 'Long form: New Business Tax Return'),
        note: x('Es la pantalla más larga de AMS: 33 renglones seguidos, con el total a pagar lejos de Guardar. Por pasos, cada uno muestra sus renglones y el total sigue al pie. Los renglones que siguen a una fórmula se ajustan con doble clic y un motivo. Las tarifas son de ejemplo.', 'It is the longest screen of AMS: 33 lines in a row, with the total far from Save. In steps, each shows its own lines and the total stays at the foot. Calculated lines are adjusted with a double click and a reason. The rates are examples.'),
        template: office('#ica', "[{ key: 'save', shortcut: 'Alt+G' }, { key: 'search', shortcut: 'Alt+B' }, 'window', 'duplicate']", `<ui-form-page title="«Crear Declaración de Industria y Comercio|New Business Tax Return»" dirty>
    <ui-step-form :steps="steps" :current="current" save-text="«Guardar borrador|Save draft»" @go="current = $event" @save="save">
      <ui-form-grid v-if="current === 0" :columns="3">
        <ui-lookup v-model="taxpayer" class="ui-span-2" label="«Contribuyente|Taxpayer»" required :columns="taxpayerColumns" :items="taxpayers"></ui-lookup>
        <ui-select v-model="form" label="«Formulario|Form»" required :options="forms"></ui-select>
        <ui-input v-model="year" label="«Año gravable|Tax year»" required></ui-input>
        <ui-select v-model="kind" label="«Tipo de actividad|Activity»" required :options="kinds"></ui-select>
        <ui-segmented v-model="mode" label="«Cálculo|Calculation»" :options="modes"></ui-segmented>
      </ui-form-grid>
      <template v-else-if="current === 1"><div class="ui-btn-group"><ui-button icon="add" @click="activities = [...activities, { id: activities.length + 1, code: '5611', name: '«Expendio de comidas|Meals»', rate: 10, income: null }]">«Agregar actividad|Add activity»</ui-button></div>
      <ui-table removable remove-text="«Quitar la actividad|Remove the activity»" :columns="activityColumns" :rows="activities" :totals="{ income: income }" @remove="activities = activities.filter((item) => item !== $event)">
        <template #cell-income="{ row }"><ui-money-input v-model="row.income" :decimals="0" :aria-label="'«Ingresos de|Income of» ' + row.name"></ui-money-input></template>
      </ui-table></template>
      <ui-table v-else openable open-text="«Doble clic para ajustar el valor|Double click to adjust the amount»" :columns="lineColumns" :rows="lines" @open="adjust"></ui-table>
      <template #footer><ui-details :items="[{ label: '«Ingresos gravables|Taxable income»', value: income, format: 'money', decimals: 0 }, { label: '«Impuesto a cargo|Tax charged»', value: charged, format: 'money', decimals: 0 }, { label: '«Total a pagar|Total to pay»', value: charged - discount, format: 'money', decimals: 0, accent: true }]"></ui-details></template>
    </ui-step-form>
  </ui-form-page>`),
        data: (L) => ({
          modules: modules(L), items: [...treasury(L).slice(0, 3), { label: L('Industria y comercio', 'Business tax'), href: '#ica' }],
          current: 1, form: 'A', year: '2026', kind: 'C', mode: 'A', taxpayer: { code: '900000001', name: L('Ferretería El Tornillo S.A.S.', 'El Tornillo Hardware') },
          taxpayerColumns: [{ key: 'code', label: L('Identificación', 'Document') }, { key: 'name', label: L('Nombre', 'Name') }], taxpayers: [{ code: '900000001', name: L('Ferretería El Tornillo S.A.S.', 'El Tornillo Hardware') }],
          forms: [{ value: 'A', label: L('Declaración anual', 'Yearly return') }, { value: 'R', label: L('Retención (ReteICA)', 'Withholding') }], kinds: [{ value: 'C', label: L('Comercial', 'Trade') }, { value: 'I', label: L('Industrial', 'Industry') }, { value: 'S', label: L('Servicios', 'Services') }], modes: [{ value: 'A', label: L('Automático', 'Automatic') }, { value: 'M', label: 'Manual' }],
          steps: [{ label: L('Datos generales', 'General data'), note: L('Contribuyente y año', 'Taxpayer and year') }, { label: L('Ingresos', 'Income'), note: L('Renglones 8 a 16', 'Lines 8 to 16') }, { label: L('Impuesto', 'Tax'), note: L('Renglones 17 a 25', 'Lines 17 to 25') }, { label: L('Créditos y pago', 'Credits and payment'), note: L('Renglones 26 a 40', 'Lines 26 to 40') }],
          activityColumns: [{ key: 'name', label: L('Actividad gravada', 'Taxed activity'), secondary: 'code' }, { key: 'rate', label: L('Tarifa (‰)', 'Rate (‰)'), align: 'center', fit: true }, { key: 'income', label: L('Ingresos gravados', 'Taxed income'), format: 'money', decimals: 0, width: '16rem' }],
          activities: [{ id: 1, code: '4752', name: L('Venta de artículos de ferretería', 'Hardware sales'), rate: 7, income: 180000000 }, { id: 2, code: '4330', name: L('Instalaciones y acabados', 'Fittings and finishing'), rate: 10, income: 24000000 }],
          lineColumns: [{ key: 'id', label: L('Renglón', 'Line'), fit: true, align: 'center' }, { key: 'name', label: L('Concepto', 'Concept') }, { key: 'note', label: L('Cómo sale', 'Where it comes from') }, { key: 'value', label: L('Valor', 'Amount'), format: 'money', decimals: 0 }],
        }),
        computed: {
          income() { return this.activities.reduce((sum, item) => sum + (item.income || 0), 0); },
          tax() { return Math.round(this.activities.reduce((sum, item) => sum + (item.income || 0) * item.rate / 1000, 0)); },
          signs() { return Math.round(this.tax * 0.15); },
          charged() { return this.tax + this.signs; },
          discount() { return Math.round(this.charged * 0.1); },
          lines() {
            return this.current === 2
              ? [{ id: 20, name: L('Total impuesto de industria y comercio', 'Business tax'), note: L('Ingresos por su tarifa', 'Income by its rate'), value: this.tax }, { id: 21, name: L('Impuesto de avisos y tableros', 'Signs tax'), note: L('15 % del renglón 20', '15% of line 20'), value: this.signs }, { id: 25, name: L('Total impuesto a cargo', 'Total tax charged'), note: L('Suma', 'Sum'), value: this.charged }]
              : [{ id: 33, name: L('Total saldo a cargo', 'Balance owed'), note: L('Renglón 25 menos créditos', 'Line 25 minus credits'), value: this.charged }, { id: 36, name: L('Descuento por pronto pago', 'Early payment discount'), note: '10 %', value: this.discount }, { id: 37, name: L('Intereses de mora', 'Late interest'), note: L('Al día', 'Up to date'), value: 0 }, { id: 38, name: L('Total a pagar', 'Total to pay'), note: L('Renglones 33 − 36 + 37', 'Lines 33 − 36 + 37'), value: this.charged - this.discount }];
          },
        },
        methods: {
          adjust(line) { this.$ui.toast.info(L('Aquí se abre la ventana con el valor y el motivo.', 'Here opens the window with the amount and the reason.'), { title: line.name }); },
          save() { this.$ui.toast.success(L('Borrador guardado.', 'Draft saved.')); },
        },
      },
      {
        id: 'role', height: 720, live: ['rows'], title: x('Matriz de permisos: Editar Rol', 'Permission matrix: Edit Role'),
        note: x('Cada acción tiene su columna, así que se lee de arriba abajo; hoy las casillas quedan sueltas en cada fila. Se agregan la búsqueda, los módulos con su cuenta y cuántos permisos hay marcados.', 'Each action has its own column, so one reads down it; today the boxes sit loose in each row. It adds the search, the modules with their count and how many permissions are checked.'),
        template: `<ui-app-layout plain>
  <template #navbar><ui-module-nav product="AMS" :modules="modules" module="admin" :items="items" active="#roles" :user="{ name: 'Ana Rojas' }" searchable></ui-module-nav></template>
  <template #toolbar><ui-toolbar :actions="['new', { key: 'save', shortcut: 'Alt+G' }, { key: 'search', shortcut: 'Alt+B' }, 'window', 'duplicate']"></ui-toolbar></template>
  <div class="ui-page">
    <ui-page-title title="«Editar Rol|Edit Role»" :dirty="changed"></ui-page-title>
    <ui-filters v-model="folded" :buttons="false">
      <ui-input v-model="name" class="ui-span-2" label="«Nombre del rol|Name of the role»" required></ui-input><ui-input v-model="term" class="ui-span-2" type="search" icon="search" label="«Buscar un permiso|Find a permission»" placeholder="«Facturas, acuerdos, usuarios…|Invoices, agreements, users…»"></ui-input>
      <template #more><ui-segmented v-model="group" :options="groups" aria-label="«Módulo|Module»"></ui-segmented></template>
    </ui-filters>
    <ui-table fill :columns="columns" :rows="shown">
      <template #cell-all="{ row }"><ui-checkbox :model-value="row.marked.length === row.can.length" :indeterminate="row.marked.length > 0 && row.marked.length < row.can.length" :aria-label="'«Todo en|All in» ' + row.name" @update:model-value="mark(row, $event ? row.can : [])"></ui-checkbox></template>
      <template v-for="key in actions" :key="key" #[\`cell-\${key}\`]="{ row }"><ui-checkbox v-if="row.can.includes(key)" :model-value="row.marked.includes(key)" :aria-label="row.name + ': ' + key" @update:model-value="mark(row, $event ? [...row.marked, key] : row.marked.filter((item) => item !== key))"></ui-checkbox><span v-else class="ui-secondary">—</span></template>
    </ui-table>
    <div class="ui-page__footer"><strong>{{ count }} «permisos marcados|permissions checked»</strong><ui-button variant="primary" icon="save" :disabled="!changed" @click="changed = false">«Guardar cambios|Save changes»</ui-button></div>
  </div>
</ui-app-layout>`,
        data: (L) => ({
          modules: modules(L), items: adminItems(L), folded: false, name: L('Auxiliar de tesorería', 'Treasury assistant'), term: '', group: '', changed: false,
          groups: [{ value: '', label: L('Todos', 'All'), count: 9 }, { value: 'T', label: L('Tesorería', 'Treasury'), count: 6 }, { value: 'H', label: L('Recursos humanos', 'Human resources'), count: 1 }, { value: 'A', label: L('Administración', 'Administration'), count: 2 }],
          actions: ['view', 'create', 'edit', 'void', 'download'],
          columns: [{ key: 'name', label: L('Recurso', 'Resource') }, { key: 'all', label: L('Todo', 'All'), align: 'center', fit: true }, { key: 'view', label: L('Ver', 'View'), align: 'center' }, { key: 'create', label: L('Crear', 'Create'), align: 'center' }, { key: 'edit', label: L('Editar', 'Edit'), align: 'center' }, { key: 'void', label: L('Anular', 'Void'), align: 'center' }, { key: 'download', label: L('Descargar', 'Download'), align: 'center' }],
          rows: [
            { id: 1, group: 'T', name: L('Predios', 'Properties'), can: ['view', 'download'], marked: ['view', 'download'] },
            { id: 2, group: 'T', name: L('Facturas prediales', 'Property tax invoices'), can: ['view', 'create', 'void', 'download'], marked: ['view', 'create', 'download'] },
            { id: 3, group: 'T', name: L('Estados de cuenta', 'Account statements'), can: ['view', 'create', 'download'], marked: ['view', 'create', 'download'] },
            { id: 4, group: 'T', name: L('Acuerdos de pago', 'Payment agreements'), can: ['view', 'create', 'void', 'download'], marked: ['view'] },
            { id: 5, group: 'T', name: L('Mutaciones prediales', 'Property mutations'), can: ['view', 'create', 'edit', 'void'], marked: [] },
            { id: 6, group: 'T', name: L('Estatutos', 'Statutes'), can: ['view', 'create', 'edit'], marked: ['view'] },
            { id: 7, group: 'H', name: L('Planillas de nómina', 'Payroll sheets'), can: ['view', 'create', 'download'], marked: [] },
            { id: 8, group: 'A', name: 'Roles', can: ['view', 'create', 'edit'], marked: [] },
            { id: 9, group: 'A', name: L('Usuarios', 'Users'), can: ['view', 'edit'], marked: [] },
          ],
        }),
        computed: {
          shown() { return this.rows.filter((row) => (this.group === '' || row.group === this.group) && row.name.toLowerCase().includes(this.term.toLowerCase())); },
          count() { return this.rows.reduce((sum, row) => sum + row.marked.length, 0); },
        },
        methods: { mark(row, marked) { row.marked = [...marked]; this.changed = true; } },
      },
      {
        id: 'log', height: 660, title: x('Registro: Buscar en la Auditoría', 'Log: Search the Audit Log'),
        note: x('Hoy cada fila muestra todos los cambios y crece sin medida. Aquí dice cuántos son, y un doble clic los abre al lado, antes y después.', 'Today each row shows every change and grows without limit. Here it says how many there are, and a double click opens them on the side, before and after.'),
        template: `<ui-app-layout plain>
  <template #navbar><ui-module-nav product="AMS" :modules="modules" module="admin" :items="items" active="#audit" :user="{ name: 'Ana Rojas' }" searchable></ui-module-nav></template>
  <template #toolbar><ui-toolbar :actions="[{ key: 'search', shortcut: 'Alt+B' }, 'excel', 'window', 'duplicate']"></ui-toolbar></template>
  <ui-search-page title="«Buscar en la Auditoría|Search the Audit Log»" :columns="columns" :rows="rows" :total="rows.length" :page="1" :pages="1" :per-page="25" :current="open ? open.id : null" @open="open = $event; isOpen = true">
    <template #filters><ui-select v-model="record" label="«Registro|Record»" placeholder="«Todos|All»" :options="records"></ui-select><ui-select v-model="event" label="«Evento|Event»" placeholder="«Todos|All»" :options="events"></ui-select><ui-input v-model="who" label="«Usuario|User»"></ui-input><ui-date-range v-model="range" class="ui-span-2" label="«Fechas|Dates»"></ui-date-range></template>
    <template #cell-event="{ row }"><ui-badge :tone="row.tone" :label="row.event"></ui-badge></template>
  </ui-search-page>
  <ui-drawer v-model="isOpen" :title="open ? open.record : ''"><template v-if="open"><ui-details :items="[{ label: '«Fecha|Date»', value: open.date }, { label: '«Usuario|User»', value: open.user }]"></ui-details><ui-table row-key="field" :columns="changeColumns" :rows="open.changes"></ui-table></template></ui-drawer>
</ui-app-layout>`,
        data: (L) => ({
          modules: modules(L), items: adminItems(L), record: '', event: '', who: '', range: { from: '2026-12-01', to: '2026-12-24' }, open: null, isOpen: false,
          records: [{ value: 'E', label: L('Estatuto', 'Statute') }, { value: 'F', label: L('Factura predial', 'Property tax invoice') }], events: [{ value: 'C', label: L('Creación', 'Created') }, { value: 'U', label: L('Edición', 'Edited') }, { value: 'D', label: L('Eliminación', 'Deleted') }],
          columns: [{ key: 'date', label: L('Fecha', 'Date'), nowrap: true }, { key: 'user', label: L('Usuario', 'User') }, { key: 'event', label: L('Evento', 'Event'), fit: true }, { key: 'record', label: L('Registro', 'Record') }, { key: 'summary', label: L('Cambios', 'Changes') }],
          changeColumns: [{ key: 'field', label: L('Campo', 'Field') }, { key: 'before', label: L('Antes', 'Before') }, { key: 'after', label: L('Después', 'After') }],
          rows: [
            { id: 4, date: '24/12/2026 10:42', user: 'Ana Rojas', event: L('Creación', 'Created'), tone: 'success', record: L('Factura predial 1204', 'Property tax invoice 1204'), summary: L('2 campos', '2 fields'), changes: [{ field: 'Total', before: '—', after: '$ 860,548' }, { field: L('Vence', 'Due'), before: '—', after: '31/12/2026' }] },
            { id: 3, date: '24/12/2026 09:15', user: 'Ana Rojas', event: L('Edición', 'Edited'), tone: 'info', record: L('Estatuto 2026', '2026 statute'), summary: L('3 campos', '3 fields'), changes: [{ field: L('Nombre', 'Name'), before: L('Estatuto', 'Statute'), after: L('Estatuto 2026', '2026 statute') }, { field: L('Mes inicial', 'First month'), before: '2', after: '1' }, { field: L('Aplica rezago', 'Carries arrears'), before: 'No', after: L('Sí', 'Yes') }] },
            { id: 2, date: '23/12/2026 16:30', user: L('Sistema', 'System'), event: L('Edición', 'Edited'), tone: 'info', record: L('Acuerdo de pago 41', 'Payment agreement 41'), summary: L('1 campo', '1 field'), changes: [{ field: L('Estado', 'Status'), before: L('Borrador', 'Draft'), after: L('Vigente', 'In force') }] },
            { id: 1, date: '23/12/2026 11:02', user: 'Carlos Ávila', event: L('Eliminación', 'Deleted'), tone: 'danger', record: L('Concepto 12', 'Concept 12'), summary: L('1 campo', '1 field'), changes: [{ field: L('Tipo', 'Kind'), before: L('Ambiental', 'Environmental'), after: '—' }] },
          ],
        }),
      },
      {
        id: 'bulk', height: 700, title: x('Proceso masivo: Ver Generación Masiva', 'Bulk process: View Bulk Run'),
        note: x('Hoy es una barra y un registro sin salida, con las deudas sin formato. Aquí lo que se pidió va en la tarjeta, el avance queda a la vista y el registro se filtra por resultado con un clic.', 'Today it is a bar and a log with no way out, with the debts unformatted. Here what was asked goes in the card, the progress stays in sight and the log is filtered by result with one click.'),
        template: office('#statements', "['new', { key: 'search', shortcut: 'Alt+B' }, 'excel', 'window', 'duplicate']", `<ui-form-page title="«Ver Generación Masiva de Estados de Cuenta|View Bulk Account Statements»" label="«Generación|Run»" :number="number" :last-number="8" :status="{ label: '«Procesando|Running»', tone: 'info' }" :data="identity" @go="number = $event">
    <ui-panel><ui-progress show-value label="«930 de 1,240 predios|930 of 1,240 properties»" :value="930" :max="1240"></ui-progress></ui-panel>
    <ui-panel title="«Registro de eventos|Event log»"><ui-segmented v-model="result" :options="results" aria-label="«Resultado|Result»"></ui-segmented>
      <ui-table :columns="columns" :rows="shown"><template #cell-result="{ row }"><ui-status :tone="tones[row.result]" :label="names[row.result]"></ui-status></template></ui-table>
    </ui-panel>
  </ui-form-page>`),
        data: (L) => ({
          ...nav(L), number: 8, result: '',
          identity: [{ label: L('Nombre', 'Name'), value: L('Cobro de diciembre', 'December run') }, { label: L('Vigencias', 'Years'), value: L('2024 a 2026', '2024 to 2026') }, { label: L('Deuda mínima', 'Lowest debt'), value: 100000, format: 'money', decimals: 0 }, { label: L('Deuda máxima', 'Highest debt'), value: L('Sin tope', 'No limit') }, { label: L('Creado', 'Created'), value: '24/12/2026 08:00' }],
          results: [{ value: '', label: L('Todos', 'All'), count: 930 }, { value: 'S', label: L('Generados', 'Done'), count: 902 }, { value: 'O', label: L('Omitidos', 'Skipped'), count: 25 }, { value: 'E', label: L('Con error', 'Failed'), count: 3 }],
          tones: { S: 'success', O: 'neutral', E: 'danger' }, names: { S: L('Generado', 'Done'), O: L('Omitido', 'Skipped'), E: 'Error' },
          columns: [{ key: 'result', label: L('Resultado', 'Result'), fit: true, align: 'center' }, { key: 'code', label: L('Cédula catastral', 'Property number'), nowrap: true }, { key: 'message', label: L('Mensaje', 'Message') }, { key: 'date', label: L('Fecha', 'Date'), nowrap: true }],
          rows: Array.from({ length: 12 }, (_, index) => ({ id: index, result: index === 3 ? 'E' : index % 4 === 1 ? 'O' : 'S', code: `0100002100${40 + index}000`, message: index === 3 ? L('El predio no tiene avalúo de 2026.', 'The property has no 2026 assessment.') : index % 4 === 1 ? L('Sin deuda en esas vigencias.', 'No debt in those years.') : L(`Estado de cuenta ${120 + index}`, `Account statement ${120 + index}`), date: `24/12/2026 08:${String(10 + index)}` })),
        }),
        computed: { shown() { return this.rows.filter((row) => this.result === '' || row.result === this.result); } },
      },
      {
        id: 'payment', height: 860, title: x('Portal: Pagar el Impuesto Predial', 'Portal: Pay Property Tax'),
        note: x('El ciudadano viene a pagar: las vigencias van primero, y el total y el botón van debajo, en ese orden. Hoy el botón de pagar sale antes de escoger qué pagar, y la página tiene dos juegos de pestañas.', 'The citizen comes to pay: the years go first, and the total and the button go below, in that order. Today the pay button comes before choosing what to pay, and the page has two sets of tabs.'),
        template: portal('tax', `  <div class="ui-heading"><ui-page-title title="«Pagar el Impuesto Predial|Pay Property Tax»"></ui-page-title>
  <ui-document-card :data="[{ label: '«Cédula catastral|Property number»', value: '010000210040000' }, { label: '«Dirección|Address»', value: '«Calle 0 # 1-23|1 Example Street»' }, { label: '«Propietario|Owner»', value: 'Ana***' }, { label: '«Avalúo|Assessment»', value: 200000000, format: 'money', decimals: 0 }]"></ui-document-card></div>
  <ui-tabs v-model="part" :tabs="[{ key: 'years', label: '«Por pagar|To pay»' }, { key: 'bills', label: '«Documentos generados|Documents»' }, { key: 'data', label: '«Datos del predio|Property data»' }]">
    <template #panel-years><ui-panel title="«Vigencias por pagar|Years to pay»" description="«Marque las que quiere pagar.|Check the ones you want to pay.»">
      ${yearTable}
      <template #footer><ui-summary :items="summary"></ui-summary><div class="ui-btn-group"><ui-button size="lg" icon="download" :disabled="!selected.length">«Descargar factura|Download invoice»</ui-button><ui-button size="lg" variant="primary" icon="lock" :disabled="!selected.length">«Pagar en línea|Pay online»</ui-button></div></template>
    </ui-panel></template>
    <template #panel-bills><ui-empty title="«Todavía no hay documentos|No documents yet»"></ui-empty></template>
    <template #panel-data><ui-panel><ui-details :items="[{ label: '«Destino económico|Economic use»', value: '«Habitacional (A)|Housing (A)»' }, { label: '«Área del terreno|Land area»', value: '709 m²' }, { label: '«Área construida|Built area»', value: '612 m²' }]"></ui-details></ui-panel></template>
  </ui-tabs>`),
        data: (L) => ({ part: 'years', ...yearData(L) }),
        ...yearLogic,
      },
    ],
  },
];
