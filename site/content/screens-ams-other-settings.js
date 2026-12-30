import { ACTIVE, ACTIVE_F, DATE, FIT, LIST, NOWRAP, STATE, catalog, col, finder, page, people, record, saveFoot } from './ams-frame.js';
import { x } from './text.js';

/* Settings outside the property tax: business tax, MIPG and administration. */
const offices = (L) => [L('Secretaría de Hacienda', 'Finance Office'), L('Secretaría de Gobierno', 'Government Office'), L('Secretaría de Planeación', 'Planning Office'), L('Oficina de Control Interno', 'Internal Control Office')];

/* ---- Business tax ---- */
const ica = (id, tab, title, about) => record({
  module: 'treasury', id, active: 'ica-settings', actions: "[{ key: 'new', shortcut: 'Alt+N' }, 'excel', 'window', 'duplicate']", onAction: "$event === 'new' && edit(null)", height: 700, title, about,
  heading: '«Editar Parámetros de Industria y Comercio|Edit Business Tax Settings»',
  body: `<ui-form-row><ui-segmented v-model="year" label="«Año gravable|Tax year»" :options="years"></ui-segmented><ui-button icon="copy" @click="copy">«Copiar al año siguiente|Copy to next year»</ui-button></ui-form-row>
    <ui-alert v-if="pending" tone="warning">«Conceptos por confirmar|Concepts to confirm»: {{ pending }}. «Mientras tanto no se liquida con ellos.|Until then they are not used.»</ui-alert>
    <ui-tabs v-model="tab" :tabs="tabs"></ui-tabs>
    <ui-panel :title="current.label" :description="current.text">
      <template #actions><ui-button size="sm" icon="add" @click="edit(null)">«Agregar|Add»</ui-button></template>
      <ui-table bare openable :columns="current.columns" :rows="rows[tab]" @open="edit"><template #cell-status="{ row }"><ui-status :tone="row.status ? 'success' : 'warning'" :label="row.status ? '«Confirmado|Confirmed»' : '«Por confirmar|To confirm»'"></ui-status></template></ui-table>
    </ui-panel>`,
  after: `
  <ui-modal v-model="isOpen" :title="(form.id ? '«Editar|Edit»' : '«Agregar|Add»') + ': ' + current.label">
    <ui-form-grid :columns="2"><template v-for="column in current.columns" :key="column.key"><ui-switch v-if="column.key === 'status'" v-model="form.status" label="«Confirmado|Confirmed»"></ui-switch><ui-date-input v-else-if="column.format === 'date'" v-model="form[column.key]" :label="column.label"></ui-date-input><ui-input v-else v-model="form[column.key]" :label="column.label" :class="column.wide ? 'ui-span-full' : ''"></ui-input></template></ui-form-grid>
    <template #footer><ui-button @click="isOpen = false">«Cancelar|Cancel»</ui-button><ui-button variant="primary" icon="save" @click="save">«Guardar|Save»</ui-button></template>
  </ui-modal>`,
  data: (L) => {
    const wide = { wide: true };
    const tabs = [
      { key: 'year', label: L('Año', 'Year'), text: L('Cómo se liquida el año.', 'How the year is worked out.'), columns: [col('rounding', L('Redondea por actividad', 'Rounds each activity')), col('interest', L('Intereses', 'Interest')), col('parts', L('Cuotas máximas', 'Most installments')), col('note', L('Notas', 'Notes'), wide)] },
      { key: 'concepts', label: L('Conceptos', 'Concepts'), text: L('Los renglones de la declaración y sus códigos en Financiero.', 'The lines of the return and their codes in Financiero.'), columns: [col('line', L('Renglón', 'Line'), FIT), col('name', L('Concepto', 'Concept'), wide), col('on', L('Base', 'Base')), col('rate', L('Tarifa', 'Rate')), col('code', L('Código Financiero', 'Financiero code')), col('status', L('Estado', 'Status'), STATE)] },
      { key: 'activities', label: L('Actividades', 'Activities'), text: L('Las actividades económicas y su tarifa por mil.', 'The economic activities and their rate per thousand.'), columns: [col('code', 'CIIU', FIT), col('name', L('Actividad', 'Activity'), wide), col('kind', L('Tipo', 'Kind')), col('rate', L('Tarifa ‰', 'Rate ‰'), { align: 'right' })] },
      { key: 'penalties', label: L('Sanciones', 'Penalties'), text: L('Cuánto se cobra por presentar tarde o corregir.', 'What is charged for a late or amended return.'), columns: [col('name', L('Sanción', 'Penalty'), wide), col('on', L('Base', 'Base')), col('rate', L('Tarifa', 'Rate')), col('most', L('Tope', 'Most')), col('least', L('Mínimo', 'Least')), col('code', L('Código Financiero', 'Financiero code')), col('rule', L('Norma', 'Rule'))] },
      { key: 'dates', label: L('Vencimientos', 'Due dates'), text: L('La fecha límite según el último dígito del documento.', 'The last date by the final digit of the document.'), columns: [col('form', L('Formulario', 'Form')), col('period', L('Periodo', 'Period')), col('digits', L('Último dígito', 'Last digit')), col('due', L('Vence', 'Due'), DATE)] },
      { key: 'discounts', label: L('Pronto pago', 'Early payment'), text: L('El descuento por pagar antes.', 'The discount for paying early.'), columns: [col('form', L('Formulario', 'Form')), col('until', L('Pagando hasta', 'Paying up to'), DATE), col('rate', L('Descuento', 'Discount')), col('rule', L('Norma', 'Rule'))] },
    ];
    const yearly = L('Declaración anual', 'Yearly return');
    const rows = {
      year: [{ rounding: L('Sí', 'Yes'), interest: L('Por días de mora', 'By days late'), parts: 3, note: '' }],
      concepts: [{ line: 20, name: L('Impuesto de industria y comercio', 'Business tax'), on: L('Ingresos', 'Income'), rate: L('Por actividad', 'By activity'), code: '0101', status: true }, { line: 21, name: L('Avisos y tableros', 'Signs'), on: L('Renglón 20', 'Line 20'), rate: '15 %', code: '0102', status: true }, { line: 23, name: L('Sobretasa bomberil', 'Fire service charge'), on: L('Renglón 20', 'Line 20'), rate: '3 %', code: '0103', status: false }],
      activities: [{ code: '4752', name: L('Venta de artículos de ferretería', 'Hardware sales'), kind: L('Comercial', 'Trade'), rate: 7 }, { code: '4330', name: L('Instalaciones y acabados', 'Fittings and finishing'), kind: L('Servicios', 'Services'), rate: 10 }, { code: '5611', name: L('Expendio de comidas', 'Meals'), kind: L('Servicios', 'Services'), rate: 10 }, { code: '1081', name: L('Elaboración de panadería', 'Baking'), kind: L('Industrial', 'Industry'), rate: 5 }],
      penalties: [{ name: L('Extemporaneidad', 'Late filing'), on: L('Impuesto a cargo', 'Tax charged'), rate: L('5 % por mes', '5% a month'), most: '100 %', least: '5 UVT', code: '0201', rule: L('Acuerdo 000 de 2025', 'Agreement 000 of 2025') }, { name: L('Corrección', 'Amendment'), on: L('Mayor valor', 'Difference'), rate: '10 %', most: '—', least: '5 UVT', code: '0202', rule: L('Acuerdo 000 de 2025', 'Agreement 000 of 2025') }],
      dates: [{ form: yearly, period: '—', digits: L('0 a 4', '0 to 4'), due: '2027-03-15' }, { form: yearly, period: '—', digits: L('5 a 9', '5 to 9'), due: '2027-03-16' }, { form: L('Retención (ReteICA)', 'Withholding'), period: '6', digits: L('Todos', 'All'), due: '2027-01-20' }],
      discounts: [{ form: yearly, until: '2027-02-28', rate: '10 %', rule: L('Acuerdo 000 de 2025', 'Agreement 000 of 2025') }],
    };
    Object.values(rows).forEach((list) => list.forEach((row, index) => { row.id = index + 1; }));
    return { year: 2026, years: [2027, 2026, 2025], tab, tabs, rows, isOpen: false, form: {} };
  },
  computed: { current() { return this.tabs.find((item) => item.key === this.tab); }, pending() { return this.rows.concepts.filter((row) => !row.status).length; } },
  methods: {
    edit(row) { this.form = { ...row }; this.isOpen = true; },
    save() {
      const list = this.rows[this.tab];
      this.rows = { ...this.rows, [this.tab]: this.form.id ? list.map((row) => (row.id === this.form.id ? { ...this.form } : row)) : [...list, { ...this.form, id: list.length + 1 }] };
      this.isOpen = false;
      this.$ui.toast.success(L('Cambios guardados.', 'Changes saved.'));
    },
    copy() { this.$ui.toast.info(L('Se copian conceptos, tarifas y sanciones; las fechas quedan por llenar.', 'Concepts, rates and penalties are copied; the dates are left to fill in.')); },
  },
});

/* ---- Retention schedule ---- */
const retention = (id, isOpen, title, about) => record({
  module: 'mipg', id, active: 'retention', actions: "[{ key: 'save', shortcut: 'Alt+G' }, { key: 'search', shortcut: 'Alt+B' }, { key: 'copy', label: '«Duplicar versión|Copy version»', icon: 'copy' }, { key: 'export', items: ['pdf', 'excel'] }, 'window']", height: 780, title, about,
  heading: '«Editar Tabla de Retención Documental|Edit Retention Schedule»', dirty: 'changed', label: '«Versión|Version»', last: 3, number: 3, state: ['Borrador', 'Draft', 'warning'],
  identity: (L) => [[L('Nombre', 'Name'), L('TRD 2027', '2027 schedule')], [L('Series', 'Series'), 4], [L('Dependencias', 'Offices'), 3], [L('Acto de aprobación', 'Approval'), L('Acta 000 de 2026', 'Record 000 of 2026')], [L('Registro RUSD', 'RUSD record'), L('Pendiente', 'Pending'), { tone: 'warning' }]],
  body: `<ui-tabs v-model="tab" :tabs="tabs">
      <template #panel-series>
        <ui-form-row><ui-input v-model="term" type="search" icon="search" label="«Buscar serie|Find a series»" placeholder="«Código, serie o tipo documental|Code, series or document type»"></ui-input><ui-select v-model="office" label="«Dependencia|Office»" placeholder="«Todas|All»" :options="offices"></ui-select><ui-button icon="download">«Plantilla de Excel|Excel template»</ui-button><ui-button icon="upload">«Cargar Excel|Load Excel»</ui-button><ui-button icon="add" @click="edit(null)">«Agregar serie|Add series»</ui-button></ui-form-row>
        <ui-table openable removable remove-text="«Quitar la serie|Remove the series»" :columns="columns" :rows="shown" @open="edit" @remove="remove"><template #cell-disposal="{ row }"><ui-badge :tone="tones[row.disposal]" :label="names[row.disposal]"></ui-badge></template></ui-table>
      </template>
      <template #panel-approval><ui-panel title="«Para ponerla en vigencia|To bring it into force»" description="«Se piden el acto y la convalidación. El registro en el RUSD se puede escribir después; sin él no se elimina ningún documento.|The act and the validation are required. The RUSD record can come later; without it no document is destroyed.»"><ui-form-grid :columns="3">
        <ui-input v-model="act" class="ui-span-2" label="«Acto de aprobación|Approval»" required></ui-input><ui-date-input v-model="acton" label="«Fecha|Date»" required></ui-date-input>
        <ui-input v-model="validation" class="ui-span-2" label="«Acta de convalidación|Validation»" required></ui-input><ui-date-input v-model="validationon" label="«Fecha|Date»" required></ui-date-input>
        <ui-input v-model="registry" class="ui-span-2" label="«Registro en el RUSD|RUSD record»"></ui-input><ui-date-input v-model="registryon" label="«Fecha|Date»"></ui-date-input>
        <ui-textarea v-model="notes" class="ui-span-full" label="«Observaciones|Notes»"></ui-textarea>
      </ui-form-grid></ui-panel></template>
    </ui-tabs>
    <template #footer><ui-button icon="check" :disabled="!act || !acton || !validation || !validationon" @click="start">«Poner en vigencia|Bring into force»</ui-button><ui-button variant="primary" icon="save" @click="save">«Guardar cambios|Save changes»</ui-button></template>`,
  after: `
  <ui-modal v-model="isOpen" size="lg" :title="form.id ? '«Editar Serie|Edit Series»' : '«Agregar Serie|Add Series»'">
    <ui-form-grid :columns="4">
      <ui-select v-model="form.office" class="ui-span-3" label="«Dependencia|Office»" required :options="offices"></ui-select><ui-input v-model="form.code" label="«Código|Code»" required></ui-input>
      <ui-input v-model="form.name" class="ui-span-2" label="«Serie|Series»" required></ui-input><ui-input v-model="form.sub" class="ui-span-2" label="«Subserie|Subseries»"></ui-input>
      <ui-textarea v-model="form.kinds" class="ui-span-full" label="«Tipos documentales|Document types»" hint="«Uno por línea|One on each line»" :rows="3"></ui-textarea>
      <ui-select v-model="form.support" class="ui-span-2" label="«Soporte|Medium»" required :options="supports"></ui-select><ui-input v-model="form.near" label="«Años en gestión|Years in the office»" required type="number"></ui-input><ui-input v-model="form.far" label="«Años en central|Years in the archive»" required type="number"></ui-input>
      <ui-segmented v-model="form.disposal" class="ui-span-full" label="«Disposición final|Final disposal»" required :options="disposals"></ui-segmented>
      <ui-textarea v-model="form.steps" class="ui-span-full" label="«Procedimiento|Procedure»" placeholder="«Qué se hace al terminar la retención|What is done when the retention ends»" :rows="2"></ui-textarea>
    </ui-form-grid>
    <template #footer><ui-button @click="isOpen = false">«Cancelar|Cancel»</ui-button><ui-button variant="primary" icon="check" @click="apply">«Aplicar|Apply»</ui-button></template>
  </ui-modal>`,
  data: (L) => {
    const names = { CT: L('Conservación total', 'Kept forever'), E: L('Eliminación', 'Destroyed'), S: L('Selección', 'Sampled'), D: L('Digitalización', 'Digitized') };
    const both = L('Papel y electrónico', 'Paper and electronic');
    const rows = [
      { id: 1, code: '110-02.01', office: offices(L)[0], name: L('Actas', 'Minutes'), sub: L('Actas de comité', 'Committee minutes'), kinds: L('Convocatoria\nActa\nLista de asistencia', 'Call\nMinutes\nAttendance'), support: both, near: 2, far: 8, disposal: 'CT', steps: L('Se transfiere al archivo histórico.', 'Moved to the historical archive.') },
      { id: 2, code: '110-14.03', office: offices(L)[0], name: L('Procesos de cobro', 'Collection cases'), sub: L('Cobro persuasivo', 'Reminder stage'), kinds: L('Factura persuasiva\nAcuerdo de pago', 'Reminder invoice\nPayment agreement'), support: both, near: 3, far: 7, disposal: 'S', steps: L('Se conserva el 5 % de cada año.', '5% of each year is kept.') },
      { id: 3, code: '120-20.01', office: offices(L)[1], name: L('Peticiones', 'Requests'), sub: '', kinds: L('Petición\nRespuesta', 'Request\nAnswer'), support: L('Electrónico', 'Electronic'), near: 2, far: 3, disposal: 'E', steps: L('Se elimina con acta del comité.', 'Destroyed with a committee record.') },
      { id: 4, code: '130-16.02', office: offices(L)[2], name: L('Licencias', 'Permits'), sub: L('Licencias de construcción', 'Building permits'), kinds: L('Solicitud\nPlanos\nResolución', 'Application\nPlans\nDecision'), support: L('Papel', 'Paper'), near: 5, far: 15, disposal: 'D', steps: '' },
    ];
    return {
      tab: 'series', tabs: [{ key: 'series', label: L('Series', 'Series'), count: 4 }, { key: 'approval', label: L('Aprobación y registro', 'Approval and record') }], changed: false, term: '', office: '', offices: offices(L).slice(0, 3), supports: [L('Papel', 'Paper'), L('Electrónico', 'Electronic'), both],
      columns: [col('code', L('Código', 'Code'), NOWRAP), col('office', L('Dependencia', 'Office')), col('name', L('Serie y subserie', 'Series'), { secondary: 'sub' }), col('support', L('Soporte', 'Medium')), col('near', L('Gestión (años)', 'Office (years)'), { align: 'center' }), col('far', L('Central (años)', 'Archive (years)'), { align: 'center' }), col('disposal', L('Disposición final', 'Final disposal'), FIT)],
      names, tones: { CT: 'success', E: 'danger', S: 'warning', D: 'info' }, disposals: Object.entries(names).map(([value, label]) => ({ value, label })), rows,
      act: L('Acta 000 de 2026', 'Record 000 of 2026'), acton: '2026-11-20', validation: '', validationon: '', registry: '', registryon: '', notes: '', isOpen, form: isOpen ? { ...rows[1] } : {},
    };
  },
  computed: { shown() { const wanted = this.term.toLowerCase(); return this.rows.filter((row) => (!this.office || row.office === this.office) && `${row.code} ${row.name} ${row.sub} ${row.kinds}`.toLowerCase().includes(wanted)); } },
  methods: {
    edit(row) { this.form = { disposal: 'E', ...row }; this.isOpen = true; },
    apply() {
      this.rows = this.form.id ? this.rows.map((row) => (row.id === this.form.id ? { ...this.form } : row)) : [...this.rows, { ...this.form, id: this.rows.length + 1 }];
      this.changed = true;
      this.isOpen = false;
    },
    async remove(row) {
      if (await this.$ui.confirm({ title: L('¿Quitar la serie?', 'Remove the series?'), message: `${row.code} ${row.name}`, tone: 'danger' })) {
        this.rows = this.rows.filter((item) => item !== row);
        this.changed = true;
      }
    },
    start() { this.$ui.toast.info(L('Aquí se confirma la fecha desde la que rige.', 'Here one confirms the date from which it applies.')); },
    save() { this.changed = false; this.$ui.toast.success(L('Versión guardada.', 'Version saved.')); },
  },
});

/* ---- Archive places ---- */
const places = record({
  module: 'mipg', id: 'places', active: 'places', actions: "[{ key: 'print', label: '«Imprimir rótulo|Print label»' }, 'window', 'duplicate']", height: 700, title: x('Ubicaciones de Archivo', 'Archive Places'),
  about: x('Reúne la lista en árbol y la ficha de cada lugar: a la izquierda se escoge y a la derecha se ve qué tiene dentro, se edita y se agrega lo que sigue (depósito, estante, entrepaño, caja). Hoy cada paso es otra página y se pierde de vista el árbol.', 'It brings together the tree and the record of each place: one chooses on the left and on the right sees what is inside, edits it and adds the next level (store, rack, shelf, box). Today each step is another page and the tree is lost from sight.'),
  heading: '«Editar Ubicaciones de Archivo|Edit Archive Places»',
  body: `<ui-panels>
      <ui-panel title="«Lugares|Places»"><ui-input v-model="term" type="search" icon="search" aria-label="«Buscar|Find»" placeholder="«Por ejemplo: caja 12|For example: box 12»"></ui-input>
        <ui-tree :nodes="tree" :expanded="open" :selected="chosen" @toggle="toggle($event.id)" @select="choose($event.id)"></ui-tree>
        <p v-if="!tree.length">«Nada coincide con la búsqueda.|Nothing matches.»</p>
      </ui-panel>
      <ui-panel :title="place.label" :description="path">
        <template #actions><ui-status-toggle v-model="place.active"></ui-status-toggle></template>
        <ui-form-grid :columns="2"><ui-input v-model="place.code" label="«Número o letra|Number or letter»" hint="«Como está marcado|As it is marked»" required></ui-input><ui-input v-model="place.name" label="«Nombre|Name»"></ui-input></ui-form-grid>
        <ui-summary :items="[{ label: '«Expedientes|Files»', value: count(place.id), strong: true }, { label: '«Lugares dentro|Places inside»', value: inside.length }]"></ui-summary>
        <ui-table v-if="inside.length" bare openable :columns="columns" :rows="inside" @open="choose($event.id)"></ui-table>
        <template #footer><ui-button v-if="next[place.kind]" icon="add" @click="add">{{ next[place.kind].text }}</ui-button><ui-button variant="primary" icon="save" @click="save">«Guardar|Save»</ui-button></template>
      </ui-panel>
    </ui-panels>`,
  live: ['next'],
  data: (L) => {
    const kinds = { archive: L('Archivo', 'Archive'), store: L('Depósito', 'Store'), rack: L('Estante', 'Rack'), shelf: L('Entrepaño', 'Shelf'), box: L('Caja', 'Box') };
    const all = [
      [1, null, 'archive', L('central', '(central)'), ''], [2, 1, 'store', '1', L('Sótano', 'Basement')], [3, 2, 'rack', 'A', L('Hacienda', 'Finance')], [4, 3, 'shelf', '1', ''], [5, 4, 'box', '11', L('Predial 2022', 'Property tax 2022')], [6, 4, 'box', '12', L('Contratos 2023', 'Contracts 2023')], [7, 3, 'shelf', '2', ''], [8, 2, 'rack', 'B', L('Planeación', 'Planning')], [9, null, 'archive', L('de gestión', '(office)'), ''], [10, 9, 'store', '2', L('Secretaría de Gobierno', 'Government Office')],
    ];
    return {
      term: '', open: [1, 2, 3, 4], chosen: 4, kinds, files: { 5: 38, 6: 24, 7: 0, 8: 61, 10: 17 },
      places: all.map(([id, parent, kind, code, name]) => ({ id, parent, kind, code, name, active: true, label: `${kinds[kind]} ${code}` })),
      next: { archive: { kind: 'store', text: L('Agregar depósito', 'Add store') }, store: { kind: 'rack', text: L('Agregar estante', 'Add rack') }, rack: { kind: 'shelf', text: L('Agregar entrepaño', 'Add shelf') }, shelf: { kind: 'box', text: L('Agregar caja', 'Add box') } },
      columns: [col('label', L('Lugar', 'Place')), col('name', L('Nombre', 'Name')), col('files', L('Expedientes', 'Files'), { format: 'number' })],
    };
  },
  computed: {
    place() { return this.places.find((item) => item.id === this.chosen); },
    inside() { return this.places.filter((item) => item.parent === this.chosen).map((item) => ({ ...item, files: this.count(item.id) })); },
    path() { const steps = []; let item = this.place; while (item) { steps.unshift(item.label); item = this.places.find((other) => other.id === item.parent); } return steps.join(' › '); },
    tree() {
      const wanted = this.term.toLowerCase();
      const branch = (parent) => this.places.filter((item) => item.parent === parent).map((item) => ({ id: item.id, label: [item.label, item.name].filter(Boolean).join(' · '), children: branch(item.id) })).filter((node) => node.children.length || node.label.toLowerCase().includes(wanted));
      return branch(null);
    },
  },
  methods: {
    count(id) { return (this.files[id] || 0) + this.places.filter((item) => item.parent === id).reduce((sum, item) => sum + this.count(item.id), 0); },
    toggle(id) { this.open = this.open.includes(id) ? this.open.filter((item) => item !== id) : [...this.open, id]; },
    choose(id) { this.chosen = id; this.open = [...new Set([...this.open, id])]; },
    add() {
      const id = this.places.length + 1;
      const kind = this.next[this.place.kind].kind;
      const code = String(this.inside.length + 1);
      this.places = [...this.places, { id, parent: this.chosen, kind, code, name: '', active: true, label: `${this.kinds[kind]} ${code}` }];
      this.choose(id);
    },
    save() { this.$ui.toast.success(L('Lugar guardado.', 'Place saved.')); },
  },
});

/* ---- The entity ---- */
const entity = record({
  module: 'admin', id: 'entity', active: 'entity', actions: "[{ key: 'save', shortcut: 'Alt+G' }, 'window', 'duplicate']", height: 860, title: x('Datos de la Entidad', 'Entity Data'), live: ['form'],
  about: x('Los datos y la vista del membrete van lado a lado: al cambiar el nombre, el NIT o la dirección se ve cómo sale en los documentos. En AMS el membrete lleva el logo actual, y el nuevo apenas se escoge; aquí van las iniciales. El operador de nómina se escoge de una lista: hoy se escribe a mano y un error de letra daña la carga de planillas.', 'The data and the letterhead go side by side: changing the name, the tax number or the address shows how it comes out in the documents. In AMS the letterhead has the current logo, and the new one as soon as it is chosen; here it shows the initials. The payroll operator is chosen from a list: today it is typed by hand and a typo breaks the loading of the sheets.'),
  heading: '«Editar Datos de la Entidad|Edit Entity Data»', dirty: 'changed',
  body: `<ui-panels>
      <div class="ui-page__column" @input="changed = true">
        <ui-panel title="«Identidad|Identity»"><ui-form-grid :columns="2"><ui-input v-model="form.name" class="ui-span-full" label="«Nombre legal|Legal name»" hint="«Se imprime en los documentos.|Printed on the documents.»" required></ui-input><ui-select v-model="form.kind" label="«Tipo de identificación|Document type»" :options="['NIT', 'CC']"></ui-select><ui-input v-model="form.number" label="«Número|Number»" required></ui-input><ui-input v-model="form.department" label="«Departamento|Department»"></ui-input><ui-input v-model="form.slogan" label="«Lema|Slogan»"></ui-input></ui-form-grid></ui-panel>
        <ui-panel title="«Contacto|Contact»"><ui-form-grid :columns="2"><ui-input v-model="form.address" label="«Dirección|Address»"></ui-input><ui-input v-model="form.phone" label="«Teléfono|Phone»"></ui-input><ui-input v-model="form.mail" label="«Correo electrónico|Email»" type="email"></ui-input><ui-input v-model="form.site" label="«Sitio web|Website»"></ui-input></ui-form-grid></ui-panel>
        <ui-panel title="«Pagos y nómina|Payments and payroll»"><ui-form-grid :columns="2"><ui-input v-model="form.account" label="«Cuenta bancaria de débito|Bank account to debit»"></ui-input><ui-select v-model="form.operator" label="«Operador de nómina|Payroll operator»" hint="«El formato de las planillas. Financiero también puede cambiarlo.|The format of the sheets. Financiero can change it too.»" :options="['SOI', 'Asopagos', 'Aportes En Linea']"></ui-select></ui-form-grid></ui-panel>
      </div>
      <div class="ui-page__column">
        <ui-panel title="«Así sale el membrete|This is the letterhead»"><ui-avatar size="lg" :name="form.name"></ui-avatar><strong>{{ form.name }}</strong><span>{{ form.kind }} {{ form.number }}</span><span class="ui-secondary">{{ form.address }} · {{ form.phone }}</span><span class="ui-secondary">{{ form.mail }} · {{ form.site }}</span><em>{{ form.slogan }}</em></ui-panel>
        <ui-panel title="«Imágenes de los PDF|Images of the PDFs»"><ui-file-input v-model="logo" label="«Logo del membrete|Logo»" hint="«PNG o JPG. Sin escoger, sigue el actual.|PNG or JPG. With none chosen, the current one stays.»" accept="image/png,image/jpeg"></ui-file-input><ui-file-input v-model="signature" label="«Firma|Signature»" hint="«PNG o JPG. Sin escoger, sigue la actual.|PNG or JPG. With none chosen, the current one stays.»" accept="image/png,image/jpeg"></ui-file-input></ui-panel>
      </div>
    </ui-panels>${saveFoot()}`,
  data: (L) => ({ changed: false, logo: null, signature: null, form: { name: L('Alcaldía Municipal de Ejemplo', 'Example Town Hall'), kind: 'NIT', number: '900.000.000-0', department: L('Departamento de Ejemplo', 'Example Department'), slogan: L('Trabajamos por todos', 'Working for everyone'), address: L('Carrera 0 # 0-00', '0 Example Avenue'), phone: '600 000 0000', mail: 'contacto@example.com', site: 'www.example.com', account: '000000000', operator: 'SOI' } }),
  methods: { save() { this.changed = false; this.$ui.toast.success(L('Datos guardados.', 'Data saved.')); } },
});

export default page('ScreenAmsOtherSettings', x('Parametrización: ICA, MIPG y administración', 'Settings: business tax, MIPG and administration'), x('Las demás páginas de parametrización de AMS: industria y comercio, gestión documental, calidad, control interno, roles, usuarios y datos de la entidad.', 'The other settings pages of AMS: business tax, records, quality, internal control, roles, users and entity data.'), [
  ica('ica', 'concepts', x('Industria y Comercio: Conceptos', 'Business Tax: Concepts'), x('Son seis tablas con seis formularios en una sola página muy larga. Aquí el año se escoge una vez arriba y cada tabla es una pestaña; agregar y editar abren una ventana. Un aviso dice cuántos conceptos faltan por confirmar.', 'It is six tables with six forms on one very long page. Here the year is chosen once at the top and each table is a tab; adding and editing open a window. A notice says how many concepts are still to be confirmed.')),
  ica('ica-dates', 'dates', x('Industria y Comercio: Vencimientos', 'Business Tax: Due Dates'), x('La misma página en otra pestaña. "Copiar al año siguiente" es nuevo: hoy cada año se llena desde cero.', 'The same page on another tab. "Copy to next year" is new: today each year is filled in from scratch.')),
  finder({
    module: 'mipg', id: 'retention-list', active: 'retention', title: x('Tabla de Retención: Buscar Versiones', 'Retention Schedule: Find Versions'), heading: '«Buscar Tablas de Retención Documental|Find Retention Schedules»',
    about: x('Cada acto y su fecha van en una sola columna. La versión vigente se marca, y una sin registro RUSD se ve en ámbar porque con ella no se puede eliminar.', 'Each act and its date go in one column. The one in force is marked, and one with no RUSD record shows in amber because nothing can be destroyed under it.'),
    states: [['V', 'Vigente', 'In force', 'success'], ['B', 'Borrador', 'Draft', 'warning'], ['R', 'Reemplazada', 'Replaced', 'neutral']],
    columns: (L) => [col('id', L('Versión', 'Version'), FIT), col('name', L('Nombre', 'Name')), col('act', L('Aprobación', 'Approval'), { secondary: 'acton' }), col('validation', L('Convalidación', 'Validation'), { secondary: 'validationon' }), col('registry', L('Registro RUSD', 'RUSD record')), col('series', L('Series', 'Series'), { align: 'center' }), col('from', L('Rige desde', 'From'), DATE), col('to', L('Hasta', 'To'), DATE), col('status', L('Estado', 'Status'), STATE)],
    cells: '<template #cell-registry="{ row }"><span v-if="row.registry">{{ row.registry }}</span><ui-badge v-else tone="warning" label="«Pendiente|Pending»"></ui-badge></template>',
    rows: (L) => [{ id: 3, name: L('TRD 2027', '2027 schedule'), act: L('Acta 000 de 2026', 'Record 000 of 2026'), acton: '20/11/2026', validation: L('Pendiente', 'Pending'), registry: '', series: 4, status: 'B' }, { id: 2, name: L('TRD 2022', '2022 schedule'), act: L('Acta 000 de 2021', 'Record 000 of 2021'), acton: '15/10/2021', validation: L('Acta 00-2021', 'Record 00-2021'), validationon: '30/11/2021', registry: 'RUSD-000', series: 86, from: '2022-01-01', status: 'V' }, { id: 1, name: L('TRD 2015', '2015 schedule'), act: L('Acta 000 de 2014', 'Record 000 of 2014'), acton: '10/12/2014', validation: L('Acta 00-2014', 'Record 00-2014'), registry: 'RUSD-000', series: 71, from: '2015-01-01', to: '2021-12-31', status: 'R' }],
  }),
  retention('retention', false, x('Tabla de Retención: Editar Versión', 'Retention Schedule: Edit Version'), x('El estado, el acto y lo que falta quedan en la tarjeta. La disposición final se lee completa y con color, no con una letra. "Poner en vigencia" está al pie y se activa cuando están el acto y la convalidación.', 'The status, the act and what is missing stay in the card. The final disposal is written in full and in color, not as a letter. "Bring into force" is at the foot and turns on when the act and the validation are there.')),
  retention('retention-series', true, x('Tabla de Retención: Editar Serie', 'Retention Schedule: Edit Series'), x('Los mismos campos, en el orden en que los trae la tabla impresa. El código es uno solo; hoy son tres campos.', 'The same fields, in the order of the printed schedule. The code is a single one; today it is three fields.')),
  places,
  catalog({
    module: 'mipg', id: 'processes', askOff: '«Ya no se podrá escoger en documentos ni auditorías nuevas.|It can no longer be chosen in new documents or audits.»', height: 680, active: 'processes', title: x('Procesos', 'Processes'), heading: '«Buscar Procesos|Find Processes»', create: '«Crear Proceso|New Process»', edit: '«Editar Proceso|Edit Process»', size: 'lg',
    about: x('Ya se editaba en una ventana y sigue igual. Se agrega el aviso de los procesos sin responsable, que luego no se pueden auditar.', 'It was already edited in a window and stays the same. It adds the notice of the processes with nobody in charge, which later cannot be audited.'),
    note: { tone: 'warning', text: '«Hay 1 proceso activo sin responsable.|1 active process has nobody in charge.»' },
    states: ACTIVE, filters: '<ui-select v-model="filter.kind" label="«Clase|Class»" placeholder="«Todas|All»" :options="kinds"></ui-select>',
    data: (L) => ({ kinds: [L('Estratégico', 'Strategic'), L('Misional', 'Core'), L('De apoyo', 'Support'), L('De evaluación', 'Evaluation')], offices: offices(L), people }),
    columns: (L) => [col('id', L('Código', 'Code'), FIT), col('prefix', L('Prefijo', 'Prefix'), FIT), col('name', L('Proceso', 'Process')), col('kind', L('Clase', 'Class')), col('owner', L('Responsable', 'In charge'), { secondary: 'office' }), col('status', L('Estado', 'Status'), STATE)],
    rows: (L) => [['PE', 'Planeación estratégica', 'Strategic planning', 0, 3, 2], ['GH', 'Gestión de hacienda', 'Finance', 1, 0, 0], ['GG', 'Gobierno y convivencia', 'Government', 1, 1, 1], ['GD', 'Gestión documental', 'Records', 2, 2, 1], ['TI', 'Tecnología', 'Technology', 2, null, 2], ['CI', 'Control interno', 'Internal control', 3, 1, 3]].map(([prefix, es, en, kind, owner, office]) => ({ prefix, name: L(es, en), kind: [L('Estratégico', 'Strategic'), L('Misional', 'Core'), L('De apoyo', 'Support'), L('De evaluación', 'Evaluation')][kind], owner: owner === null ? '' : people[owner], office: offices(L)[office], status: 'A' })),
    cells: '<template #cell-owner="{ row }"><span v-if="row.owner">{{ row.owner }}</span><ui-badge v-else tone="warning" label="«Sin responsable|Nobody»"></ui-badge><span class="ui-secondary">{{ row.office }}</span></template>',
    fields: '<ui-input v-model="form.name" class="ui-span-full" label="«Nombre|Name»" required></ui-input><ui-input v-model="form.prefix" label="«Prefijo|Prefix»" hint="«Hasta 3 letras|Up to 3 letters»" required></ui-input><ui-select v-model="form.kind" label="«Clase|Class»" required :options="kinds"></ui-select><ui-select v-model="form.office" label="«Dependencia|Office»" :options="offices"></ui-select><ui-select v-model="form.owner" label="«Responsable|In charge»" hint="«Quien responde las auditorías del proceso.|Who answers the audits of the process.»" placeholder="«Sin responsable|Nobody»" :options="people"></ui-select>',
  }),
  catalog({
    module: 'mipg', id: 'quality-types', active: 'quality-types', title: x('Tipos de Documento de Calidad', 'Quality Document Types'), heading: '«Buscar Tipos de Documento de Calidad|Find Quality Document Types»', create: '«Crear Tipo de Documento|New Document Type»', edit: '«Editar Tipo de Documento|Edit Document Type»',
    about: x('Tipos y políticas dejan de ser dos pestañas y pasan a una sola lista que se filtra. La columna "Ejemplo" muestra dónde queda el prefijo en el código.', 'Types and policies stop being two tabs and become a single list that is filtered. The "Example" column shows where the prefix goes in the code.'),
    states: ACTIVE, filters: '<ui-select v-model="filter.kind" label="«Qué es|What it is»" placeholder="«Tipos y políticas|Types and policies»" :options="kinds"></ui-select>', data: (L) => ({ kinds: [L('Tipo', 'Type'), L('Política', 'Policy')] }),
    columns: (L) => [col('id', L('Código', 'Code'), FIT), col('kind', L('Qué es', 'What it is'), FIT), col('name', L('Nombre', 'Name')), col('prefix', L('Prefijo', 'Prefix'), FIT), col('sample', L('Ejemplo', 'Example')), col('status', L('Estado', 'Status'), STATE)],
    cells: '<template #cell-sample="{ row }">{{ row.prefix ? \'AE-GH-\' + row.prefix + \'-001\' : \'—\' }}</template>',
    rows: (L) => [['T', 'Procedimiento', 'Procedure', 'PR'], ['T', 'Formato', 'Form', 'FO'], ['T', 'Manual', 'Manual', 'MA'], ['T', 'Política', 'Policy', 'PO'], ['P', 'Gestión documental', 'Records'], ['P', 'Seguridad digital', 'Digital security']].map(([kind, es, en, prefix = '']) => ({ kind: kind === 'T' ? L('Tipo', 'Type') : L('Política', 'Policy'), name: L(es, en), prefix, status: 'A' })), blank: (L) => ({ kind: L('Tipo', 'Type') }),
    fields: '<ui-segmented v-model="form.kind" class="ui-span-full" label="«Qué es|What it is»" :options="kinds"></ui-segmented><ui-input v-model="form.name" label="«Nombre|Name»" required></ui-input><ui-input v-if="form.kind === kinds[0]" v-model="form.prefix" label="«Prefijo|Prefix»" required></ui-input>',
  }),
  catalog({
    module: 'mipg', id: 'universe', height: 620, active: 'universe', title: x('Universo de Auditoría', 'Audit Universe'), heading: '«Buscar Unidades Auditables|Find Auditable Units»', create: '«Crear Unidad Auditable|New Auditable Unit»', edit: '«Editar Unidad Auditable|Edit Auditable Unit»', size: 'lg',
    about: x('Lo que nunca se ha auditado se marca, porque es lo primero que mira el plan anual. La norma que obliga se lee en la fila y no al pasar el ratón.', 'What has never been audited is marked, because it is the first thing the yearly plan looks at. The rule that requires it is read in the row, not on hover.'),
    states: ACTIVE_F, note: { tone: 'info', text: '«Hay 2 procesos activos que no están en el universo.|2 active processes are not in the universe.» <a class="ui-link" href="#add">«Agregarlos|Add them»</a>' }, data: () => ({ people }), methods: { day(value) { return value ? this.$ui.formatDate(value) : ''; } },
    columns: (L) => [col('id', L('Código', 'Code'), FIT), col('name', L('Unidad auditable', 'Auditable unit')), col('kind', L('Tipo', 'Kind')), col('owner', L('Responsable', 'In charge')), col('last', L('Última auditoría', 'Last audit')), col('rule', L('Obligatoria por', 'Required by')), col('status', L('Estado', 'Status'), STATE)],
    cells: '<template #cell-last="{ row }"><span v-if="row.last">{{ day(row.last) }}</span><ui-badge v-else tone="warning" label="«Nunca|Never»"></ui-badge></template>',
    rows: (L) => [{ name: L('Gestión de hacienda', 'Finance'), kind: L('Proceso', 'Process'), owner: people[0], last: '2025-05-30', rule: '', status: 'A' }, { name: L('Gestión documental', 'Records'), kind: L('Proceso', 'Process'), owner: people[2], last: '', rule: '', status: 'A' }, { name: L('Caja menor', 'Petty cash'), kind: L('Tema', 'Topic'), owner: people[1], last: '2026-02-12', rule: L('Resolución 000 de 2020', 'Resolution 000 of 2020'), status: 'A' }, { name: L('Convenio de vías', 'Roads agreement'), kind: L('Proyecto', 'Project'), owner: people[3], last: '2024-08-01', rule: '', status: 'I' }],
    fields: '<ui-input v-model="form.name" class="ui-span-full" label="«Nombre|Name»" required></ui-input><ui-select v-model="form.owner" label="«Responsable|In charge»" :options="people"></ui-select><ui-date-input v-model="form.last" label="«Última auditoría|Last audit»"></ui-date-input><ui-input v-model="form.rule" class="ui-span-full" label="«Norma que obliga a auditarla|Rule that requires the audit»" hint="«Si la hay, entra al plan sin priorizarla.|If there is one, it goes into the plan without being ranked.»"></ui-input><ui-textarea v-model="form.notes" class="ui-span-full" label="«Observaciones|Notes»" :rows="2"></ui-textarea>',
  }),
  finder({
    module: 'admin', id: 'roles', active: 'roles', title: x('Roles: Buscar Roles', 'Roles: Find Roles'), heading: '«Buscar Roles|Find Roles»',
    about: x('Doble clic abre la matriz de permisos, que está en "AMS: propuestas". Los roles predeterminados dicen que lo son; no se pueden eliminar.', 'A double click opens the permission matrix, which is in "AMS: proposals". The built-in roles say so; they cannot be deleted.'),
    columns: (L) => [col('name', L('Rol', 'Role')), col('kind', L('Clase', 'Class')), col('users', L('Usuarios', 'Users'), { align: 'center' }), col('rights', L('Permisos', 'Permissions'), { align: 'center' })],
    cells: '<template #cell-kind="{ row }"><ui-badge :tone="row.kind ? \'info\' : \'neutral\'" :label="row.kind || \'«Propio|Own»\'"></ui-badge></template>',
    rows: (L) => [{ name: L('Superadministrador', 'Super administrator'), kind: L('Acceso total', 'Full access'), users: 1, rights: L('Todos', 'All') }, { name: L('Tesorero', 'Treasurer'), kind: L('Predeterminado', 'Built in'), users: 2, rights: 84 }, { name: L('Auxiliar de facturación', 'Billing clerk'), kind: L('Predeterminado', 'Built in'), users: 5, rights: 23 }, { name: L('Encargado del archivo', 'Archive keeper'), kind: L('Predeterminado', 'Built in'), users: 1, rights: 18 }, { name: L('Ventanilla', 'Front desk'), kind: '', users: 3, rights: 7 }],
  }),
  catalog({
    module: 'admin', id: 'users', active: 'users', actions: LIST, title: x('Usuarios: Asignar Roles', 'Users: Assign Roles'), heading: '«Buscar Usuarios|Find Users»', create: '«Asignar Roles|Assign Roles»', edit: '«Asignar Roles|Assign Roles»', size: 'sm', width: 1,
    about: x('Hoy cada fila muestra todas las casillas de roles y su propio botón Guardar. Aquí la fila muestra solo los que tiene, y doble clic abre las casillas. Quien no tiene ningún rol se marca: no puede entrar a nada.', 'Today each row shows every role box and its own Save button. Here the row shows only the ones they have, and a double click opens the boxes. Whoever has no role is marked: they cannot open anything.'),
    filters: '', data: (L) => ({ roles: [L('Superadministrador', 'Super administrator'), L('Tesorero', 'Treasurer'), L('Auxiliar de facturación', 'Billing clerk'), L('Encargado del archivo', 'Archive keeper'), L('Auditor interno', 'Internal auditor'), L('Ventanilla', 'Front desk')] }),
    columns: (L) => [col('user', L('Usuario', 'User'), FIT), col('name', L('Nombre', 'Name')), col('mail', L('Correo', 'Email')), col('roles', 'Roles')],
    cells: '<template #cell-roles="{ row }"><span class="ui-btn-group"><ui-badge v-for="role in row.roles" :key="role" tone="neutral" :label="role"></ui-badge><ui-badge v-if="!row.roles.length" tone="warning" label="«Sin roles|No roles»"></ui-badge></span></template>',
    rows: (L) => [['arojas', people[0], [L('Superadministrador', 'Super administrator'), L('Tesorero', 'Treasurer')]], ['cavila', people[1], [L('Auxiliar de facturación', 'Billing clerk')]], ['lortega', people[2], [L('Encargado del archivo', 'Archive keeper'), L('Ventanilla', 'Front desk')]], ['psuarez', people[3], []]].map(([user, name, roles]) => ({ user, name, mail: `${user}@example.com`, roles })), blank: () => ({ roles: [] }),
    fields: '<ui-details :items="[{ label: \'«Usuario|User»\', value: form.name }]"></ui-details><ui-field group label="Roles"><ui-checkbox v-for="role in roles" :key="role" v-model="form.roles" :value="role" :label="role"></ui-checkbox></ui-field>',
  }),
  entity,
]);
