import { ACTIVE, ACTIVE_F, DATE, FIT, FORM, LIST, MONEY, NOWRAP, STATE, base, catalog, col, finder, months, office, page, record, saveFoot } from './ams-frame.js';
import { x } from './text.js';

/* Parametrización of the property tax: every page of the menu, and the forms behind them. */
const at = { module: 'treasury' };
const kinds = (L) => [{ value: 'P', label: L('Predial', 'Property') }, { value: 'B', label: L('Bomberil', 'Fire service') }, { value: 'E', label: L('Ambiental', 'Environmental') }, { value: 'L', label: L('Alumbrado público', 'Street lighting') }];
const uses = (L) => [L('Habitacional', 'Housing'), L('Comercial', 'Commercial'), L('Industrial', 'Industrial'), L('Agropecuario', 'Farming')];
const types = (L) => [L('Urbano', 'Urban'), L('Rural', 'Rural')];
const filterRows = (L) => [
  { id: 1, kind: 'S', name: L('Estrato', 'Stratum'), values: '1, 2', used: 1 }, { id: 2, kind: 'S', name: L('Estrato', 'Stratum'), values: '3, 4', used: 1 }, { id: 3, kind: 'S', name: L('Estrato', 'Stratum'), values: '5, 6', used: 1 },
  { id: 4, kind: 'T', name: L('Tipo de predio', 'Property type'), values: L('Rural', 'Rural'), used: 1 }, { id: 5, kind: 'U', name: L('Destino económico', 'Economic use'), values: L('Comercial, Industrial', 'Commercial, Industrial'), used: 1 },
  { id: 6, kind: 'C', name: L('Código de destino', 'Use code'), values: 'R', used: 0 }, { id: 7, kind: 'F', name: L('Avalúo en unidades fiscales', 'Assessment in fiscal units'), values: L('0 a 135 SMMLV', '0 to 135 minimum wages'), used: 2 },
];
const filterKinds = (L) => [{ value: 'S', label: L('Estrato', 'Stratum') }, { value: 'T', label: L('Tipo de predio', 'Property type') }, { value: 'U', label: L('Destino económico', 'Economic use') }, { value: 'C', label: L('Código de destino', 'Use code') }, { value: 'F', label: L('Avalúo en unidades fiscales', 'Assessment in fiscal units') }];
const capKinds = (L) => [{ value: 'P', label: L('% del monto anterior', '% of the previous amount') }, { value: 'I', label: L('% de incremento', '% of increase') }, { value: '44', label: L('Ley 44 de 1990', 'Law 44 of 1990') }, { value: '1995', label: L('Ley 1995 de 2019', 'Law 1995 of 2019') }];
const monthYear = (name, label, required) => `<ui-form-row><ui-select v-model="form.${name}month" label="${label}"${required ? ' required' : ''} :options="months"></ui-select><ui-input v-model="form.${name}year" label="«Año|Year»"${required ? ' required' : ''} type="number"></ui-input></ui-form-row>`;

/* ---- Statute ---- */
const statuteForm = record({
  ...at, id: 'statute-form', active: 'statutes', actions: FORM, height: 640, title: x('Estatutos: Editar Estatuto', 'Statutes: Edit Statute'),
  about: x('Mismos campos, en tres grupos. Cada casilla dice qué pasa al marcarla; hoy "Aplica rezago" no lo explica. El aviso de cambios sin guardar solo sale cuando hay alguno: cambie un campo para verlo.', 'Same fields, in three groups. Each box says what happens when it is checked; today "Carries arrears" does not explain it. The notice of unsaved changes only shows when there are some: change a field to see it.'),
  heading: '«Editar Estatuto|Edit Statute»', dirty: 'changed',
  body: `<ui-panel title="«Datos generales|General data»"><ui-form-grid :columns="3">
      <ui-input v-model="form.name" class="ui-span-2" label="«Nombre|Name»" required></ui-input>
      <ui-money-input v-model="form.charge" :decimals="0" label="«Cargo administrativo|Administrative charge»" hint="«Se suma a cada factura.|Added to each invoice.»"></ui-money-input>
      <ui-checkbox v-model="form.arrears" class="ui-span-full" label="«Aplica rezago|Carries arrears»" description="«Lo que un tope deja de cobrar un año se cobra en los siguientes.|What a cap leaves out one year is charged in the next ones.»"></ui-checkbox>
    </ui-form-grid></ui-panel>
    <ui-panel title="«Vigencia|Period»" description="«Años en que se liquida con este estatuto.|Years that are assessed with this statute.»"><ui-form-grid :columns="2">${monthYear('from', '«Desde|From»', true)}${monthYear('to', '«Hasta|To»')}</ui-form-grid></ui-panel>
    <ui-panel title="«Intereses|Interest»"><ui-form-grid :columns="2">${monthYear('interest', '«Corren desde|They run from»', true)}
      <ui-checkbox v-model="form.incentive" label="«Descuento por incentivo también en la deuda|Early payment discount on debt too»" description="«Si no, solo en la vigencia actual.|Otherwise, only in the current year.»"></ui-checkbox>
    </ui-form-grid></ui-panel>
    ${saveFoot()}`,
  data: (L) => {
    const form = { name: L('Estatuto Tributario 2026', '2026 Tax Statute'), charge: 5000, arrears: true, frommonth: 1, fromyear: '2026', tomonth: 12, toyear: '2029', interestmonth: 4, interestyear: '2026', incentive: false };
    return { months: months(L), form, saved: { ...form } };
  },
  computed: { changed() { return JSON.stringify(this.form) !== JSON.stringify(this.saved); } },
  methods: { save() { this.saved = { ...this.form }; this.$ui.toast.success(L('Estatuto guardado.', 'Statute saved.')); } },
});

const statuteView = (id, tab, title, about) => record({
  ...at, id, active: 'statutes', actions: "[{ key: 'new', shortcut: 'Alt+N' }, 'edit', { key: 'search', shortcut: 'Alt+B' }, 'duplicate', 'window']", height: 780, title, about, live: ['probe'],
  heading: '«Ver Estatuto|View Statute»', label: '«Estatuto|Statute»', last: 4, number: 4, state: ['Activo', 'Active', 'success'],
  identity: (L) => [[L('Nombre', 'Name'), L('Estatuto Tributario 2026', '2026 Tax Statute')], [L('Vigencia', 'Period'), L('Enero 2026 a diciembre 2029', 'January 2026 to December 2029')], [L('Intereses desde', 'Interest from'), L('Abril 2026', 'April 2026')], [L('Cargo administrativo', 'Administrative charge'), 5000, MONEY], [L('Aplica rezago', 'Carries arrears'), L('Sí', 'Yes')]],
  body: `<ui-tabs v-model="tab" :tabs="tabs">
      <template #panel-rates>
        <div class="ui-btn-group"><ui-button icon="add">«Agregar concepto|Add concept»</ui-button></div>
        <ui-table openable open-text="«Doble clic para editar el concepto|Double click to edit the concept»" :columns="columns" :rows="concepts" :details="ratesOf">
          <template #cell-name="{ row }"><strong>{{ row.name }}</strong><span class="ui-secondary">{{ row.note }}</span></template>
          <template #detail-name><ui-icon name="corner"></ui-icon></template>
          <template #cell-active="{ row }"><ui-status-toggle v-model="row.active" ask-off="«Deja de cobrarse en las facturas nuevas de este estatuto.|It is no longer charged in the new invoices of this statute.»"></ui-status-toggle></template>
        </ui-table>
      </template>
      <template #panel-test>
        <ui-panel title="«Un predio de prueba|A sample property»" description="«El resultado cambia al escribir. No guarda nada.|The result changes as you type. Nothing is saved.»"><ui-form-grid :columns="3">
          <ui-money-input v-model="probe.value" :decimals="0" label="«Avalúo|Assessment»"></ui-money-input>
          <ui-select v-model="probe.type" label="«Tipo de predio|Property type»" :options="types"></ui-select>
          <ui-select v-model="probe.use" label="«Destino económico|Economic use»" :options="uses"></ui-select>
          <ui-segmented v-model="probe.stratum" label="«Estrato|Stratum»" :options="['1', '2', '3', '4', '5', '6']"></ui-segmented>
          <ui-segmented v-model="probe.code" label="«Código de destino|Use code»" :options="codes"></ui-segmented>
          <ui-input v-model="probe.year" label="«Año|Year»" type="number"></ui-input>
        </ui-form-grid></ui-panel>
        <ui-table :columns="testColumns" :rows="results" :totals="{ tax: total }" :row-tone="toneOf">
          <template #cell-applies="{ row }"><ui-status :tone="row.applies ? 'success' : 'neutral'" :label="row.applies ? '«Aplica|Applies»' : '«No aplica|Does not apply»'"></ui-status></template>
          <template #cell-why="{ row }"><span v-if="!row.rules.length">«Sin filtros: aplica a todos los predios|No filters: it applies to every property»</span><span v-else class="ui-btn-group"><ui-badge v-for="rule in row.rules" :key="rule.name" :tone="rule.ok ? 'success' : 'neutral'" :icon="rule.ok ? 'check' : 'close'" :label="rule.name + ': ' + rule.values.join(', ')"></ui-badge></span></template>
        </ui-table>
      </template>
    </ui-tabs>`,
  data: (L) => ({
    tab, tabs: [{ key: 'rates', label: L('Conceptos y tarifas', 'Concepts and rates'), count: 3 }, { key: 'test', label: L('Probar tarifas', 'Try the rates') }],
    columns: [col('name', L('Concepto', 'Concept')), col('rate', L('Tarifa', 'Rate'), NOWRAP), col('filters', L('Se aplica a', 'Applies to')), col('period', L('Vigencia', 'Period')), col('caps', L('Topes', 'Caps')), col('options', L('Intereses y descuentos', 'Interest and discounts')), col('active', L('Estado', 'Status'), STATE)],
    concepts: [
      { id: 1, name: L('Predial', 'Property'), note: L('Sobre el avalúo', 'On the assessment'), caps: L('1. Ley 1995 · 2. Ley 44', '1. Law 1995 · 2. Law 44'), options: L('Interés, desc. de interés, desc. por incentivo', 'Interest, interest discount, early payment discount'), active: true, lines: [{ rate: L('5 por mil', '5 per thousand'), filters: L('Estratos 1, 2', 'Strata 1, 2'), period: L('Siempre', 'Always') }, { rate: L('7 por mil', '7 per thousand'), filters: L('Estratos 3, 4', 'Strata 3, 4'), period: L('Siempre', 'Always') }, { rate: L('9 por mil', '9 per thousand'), filters: L('Estratos 5, 6', 'Strata 5, 6'), period: L('Siempre', 'Always') }] },
      { id: 2, name: L('Ambiental', 'Environmental'), note: L('Sobre el predial', 'On the property tax'), caps: L('Sin topes', 'No caps'), options: L('Interés', 'Interest'), active: true, lines: [{ rate: '15 %', filters: L('Todos los predios', 'Every property'), period: L('Siempre', 'Always') }] },
      { id: 3, name: L('Bomberil', 'Fire service'), note: L('Sobre el predial', 'On the property tax'), caps: L('Sin topes', 'No caps'), options: L('Sin intereses', 'No interest'), active: true, lines: [{ rate: '3 %', filters: L('Comercial, Industrial', 'Commercial, Industrial'), period: L('Desde 2026', 'From 2026') }] },
    ],
    types: types(L), uses: uses(L), codes: [{ value: 'R', label: 'R' }, { value: 'S', label: 'S' }, { value: '', label: L('Otro', 'Other') }],
    probe: { year: '2026', value: 100000000, type: L('Urbano', 'Urban'), use: L('Habitacional', 'Housing'), stratum: '2', code: 'R' },
    testColumns: [col('applies', L('Resultado', 'Result'), STATE), col('name', L('Concepto', 'Concept')), col('rate', L('Tarifa', 'Rate'), NOWRAP), col('why', L('Por qué', 'Why')), col('tax', L('Impuesto', 'Tax'), MONEY)],
    rates: [
      { id: 1, name: L('Predial', 'Property'), rate: L('5 por mil', '5 per thousand'), factor: 0.005, rules: [{ name: L('Estrato', 'Stratum'), key: 'stratum', values: ['1', '2'] }] },
      { id: 2, name: L('Predial', 'Property'), rate: L('7 por mil', '7 per thousand'), factor: 0.007, rules: [{ name: L('Estrato', 'Stratum'), key: 'stratum', values: ['3', '4'] }] },
      { id: 3, name: L('Predial', 'Property'), rate: L('9 por mil', '9 per thousand'), factor: 0.009, rules: [{ name: L('Estrato', 'Stratum'), key: 'stratum', values: ['5', '6'] }] },
      { id: 4, name: L('Ambiental', 'Environmental'), rate: '15 %', factor: 0.15, isOnTax: true, rules: [] },
      { id: 5, name: L('Bomberil', 'Fire service'), rate: '3 %', factor: 0.03, isOnTax: true, rules: [{ name: L('Destino', 'Use'), key: 'use', values: [L('Comercial', 'Commercial'), L('Industrial', 'Industrial')] }] },
    ],
  }),
  computed: {
    results() {
      const checked = this.rates.map((rate) => {
        const rules = rate.rules.map((rule) => ({ ...rule, ok: rule.values.includes(this.probe[rule.key]) }));
        return { ...rate, rules, applies: rules.every((rule) => rule.ok) };
      });
      const property = checked.filter((rate) => rate.applies && !rate.isOnTax).reduce((sum, rate) => sum + (this.probe.value || 0) * rate.factor, 0);
      return checked.map((rate) => ({ ...rate, tax: rate.applies ? Math.round((rate.isOnTax ? property : this.probe.value || 0) * rate.factor) : null }));
    },
    total() { return this.results.reduce((sum, rate) => sum + (rate.tax || 0), 0); },
  },
  methods: { ratesOf(row) { return row.lines; }, toneOf(row) { return row.applies ? 'success' : ''; } },
});

/* ---- Concept and its rates ---- */
const concept = (id, isOpen, title, about) => record({
  ...at, id, active: 'concepts', actions: FORM, height: 900, title, about, live: ['caps', 'options'],
  heading: '«Editar Concepto|Edit Concept»', dirty: 'changed', label: '«Concepto|Concept»', last: 6, number: 6, state: ['Activo', 'Active', 'success'],
  identity: (L) => [[L('Concepto', 'Concept'), L('Predial', 'Property')], [L('Estatuto', 'Statute'), L('Estatuto Tributario 2026', '2026 Tax Statute')], [L('Tarifas', 'Rates'), 3], [L('Topes', 'Caps'), 2]],
  body: `<ui-panel title="«Configuración|Setup»"><ui-form-grid :columns="3" @change="changed = true">
      <ui-select v-model="statute" label="«Estatuto|Statute»" required :options="statutes"></ui-select><ui-select v-model="kind" label="«Tipo|Kind»" required :options="kinds"></ui-select><ui-money-input v-model="least" :decimals="0" label="«Valor mínimo|Lowest amount»" hint="«Si el cálculo da menos, se cobra este.|If the result is less, this is charged.»"></ui-money-input>
      <ui-segmented v-model="basis" class="ui-span-2" label="«Se calcula sobre|Calculated on»" :options="bases"></ui-segmented>
      <ui-select v-if="basis !== 'V'" v-model="parent" :label="basis === 'C' ? '«Concepto|Concept»' : '«Tipo de concepto|Kind of concept»'" required :options="kinds"></ui-select>
      <div class="ui-span-full ui-btn-group"><ui-checkbox v-for="option in options" :key="option.id" v-model="option.on" :label="option.label"></ui-checkbox></div>
    </ui-form-grid></ui-panel>
    <ui-panel title="«Tarifas|Rates»" :count="rates.length" description="«Doble clic edita una tarifa.|A double click edits a rate.»">
      <template #actions><ui-button size="sm" icon="add" @click="edit(null)">«Agregar tarifa|Add rate»</ui-button></template>
      <ui-table bare openable removable remove-text="«Eliminar la tarifa|Delete the rate»" :columns="rateColumns" :rows="rates" @open="edit" @remove="remove"><template #cell-value="{ row }">{{ write(row) }}</template><template #cell-filters="{ row }">{{ row.filters.length ? row.filters.map((item) => filters.find((filter) => filter.value === item).label).join(' · ') : '«Todos los predios|Every property»' }}</template><template #cell-period="{ row }">{{ row.from ? row.from + ' – ' + (row.to || '…') : '«Siempre|Always»' }}</template></ui-table>
    </ui-panel>
    <ui-panel title="«Topes|Caps»" description="«Se aplican en este orden y solo los marcados.|Applied in this order, and only the checked ones.»">
      <ui-table bare :columns="capColumns" :rows="caps"><template #cell-on="{ row }"><ui-checkbox v-model="row.on" :aria-label="row.name" @update:model-value="changed = true"></ui-checkbox></template></ui-table>
    </ui-panel>
    ${saveFoot()}`,
  after: `
  <ui-modal v-model="isOpen" size="lg" :title="form.id ? '«Editar Tarifa|Edit Rate»' : '«Crear Tarifa|New Rate»'">
    <ui-form-grid :columns="2">
      <ui-input v-model="form.value" label="«Valor|Value»" required type="number"></ui-input><ui-segmented v-model="form.divisor" label="«Por|Per»" :options="divisors"></ui-segmented>
      <ui-alert class="ui-span-full" tone="info">«Un avalúo de $ 100,000,000 pagaría|An assessment of $ 100,000,000 would pay» <strong>{{ sample }}</strong></ui-alert>
      <ui-field class="ui-span-full" group label="«Se aplica a|Applies to»" hint="«Deben cumplirse todos los marcados. Sin marcar, aplica a todos los predios.|All the checked ones must be met. With none, it applies to every property.»"><ui-checkbox v-for="filter in filters" :key="filter.value" v-model="form.filters" :value="filter.value" :label="filter.label"></ui-checkbox></ui-field>
      <ui-checkbox v-model="form.limited" class="ui-span-full" label="«Solo en unos años|Only in some years»" description="«La mayoría de las tarifas rigen siempre.|Most rates are always in force.»"></ui-checkbox>
      <template v-if="form.limited"><ui-input v-model="form.from" label="«Desde el año|From year»" required type="number"></ui-input><ui-input v-model="form.to" label="«Hasta el año|To year»" type="number"></ui-input></template>
    </ui-form-grid>
    <template #footer><ui-button @click="isOpen = false">«Cancelar|Cancel»</ui-button><ui-button variant="primary" icon="check" @click="apply">«Aplicar|Apply»</ui-button></template>
  </ui-modal>`,
  data: (L) => ({
    changed: false, statute: 4, statutes: [{ value: 4, label: L('Estatuto Tributario 2026', '2026 Tax Statute') }, { value: 3, label: L('Estatuto 2022', '2022 Statute') }], kind: 'P', kinds: kinds(L), least: 20000, basis: 'V', parent: 'P',
    bases: [{ value: 'V', label: L('El avalúo del predio', 'The assessment') }, { value: 'C', label: L('Otro concepto', 'Another concept') }, { value: 'K', label: L('Un tipo de concepto', 'A kind of concept') }],
    options: [{ id: 'interest', label: L('Aplica interés', 'Carries interest'), on: true }, { id: 'less', label: L('Descuento de interés', 'Interest discount'), on: true }, { id: 'early', label: L('Descuento por incentivo', 'Early payment discount'), on: true }],
    rateColumns: [col('value', L('Tarifa', 'Rate'), NOWRAP), col('filters', L('Se aplica a', 'Applies to')), col('period', L('Vigencia', 'Period'))],
    rates: [{ id: 1, value: 5, divisor: 1000, filters: [1], limited: false, from: '', to: '' }, { id: 2, value: 7, divisor: 1000, filters: [2], limited: false, from: '', to: '' }, { id: 3, value: 9, divisor: 1000, filters: [3], limited: true, from: '2026', to: '' }],
    filters: filterRows(L).map((row) => ({ value: row.id, label: `${row.name}: ${row.values}` })), divisors: [{ value: 1000, label: L('Por mil', 'Per thousand') }, { value: 100, label: L('Por ciento', 'Per cent') }],
    capColumns: [col('on', '', FIT), col('id', L('Orden', 'Order'), FIT), col('name', L('Tope', 'Cap')), col('note', L('Qué limita', 'What it limits'))],
    caps: [{ id: 1, name: L('Ley 1995 de 2019', 'Law 1995 of 2019'), note: L('IPC más 8 puntos sobre el año anterior', 'Inflation plus 8 points over the year before'), on: true }, { id: 2, name: L('Ley 44 de 1990', 'Law 44 of 1990'), note: L('El doble del año anterior', 'Twice the year before'), on: true }, { id: 3, name: L('25 % de incremento', '25% of increase'), note: L('El año anterior más 25 %', 'The year before plus 25%'), on: false }],
    isOpen, form: isOpen ? { id: 3, value: 9, divisor: 1000, filters: [3], limited: true, from: '2026', to: '' } : { filters: [], divisor: 1000 },
  }),
  computed: { sample() { return this.$ui.formatMoney(100000000 * (Number(this.form.value) || 0) / this.form.divisor, 0); } },
  methods: {
    write(row) { return `${row.value} ${row.divisor === 1000 ? L('por mil', 'per thousand') : '%'}`; },
    edit(row) { this.form = row ? { ...row, filters: [...row.filters] } : { value: '', divisor: 1000, filters: [], limited: false, from: '', to: '' }; this.isOpen = true; },
    apply() {
      this.rates = this.form.id ? this.rates.map((row) => (row.id === this.form.id ? { ...this.form } : row)) : [...this.rates, { ...this.form, id: this.rates.length + 1 }];
      this.changed = true;
      this.isOpen = false;
    },
    async remove(row) {
      if (await this.$ui.confirm({ title: L('¿Eliminar la tarifa?', 'Delete the rate?'), message: this.write(row), tone: 'danger' })) {
        this.rates = this.rates.filter((item) => item !== row);
        this.changed = true;
      }
    },
    save() { this.changed = false; this.$ui.toast.success(L('Concepto guardado.', 'Concept saved.')); },
  },
});

/* ---- Interest rates ---- */
const interest = {
  id: 'interest-rates', height: 700, live: ['rows'], title: x('Tasas de Interés: Editar Tasas de Interés', 'Interest Rates: Edit Interest Rates'),
  note: x('Es la misma matriz de año por mes, pero se escribe directo en la celda: hoy cada mes abre un editor con su propio Guardar, y las dos tasas van pegadas en letra pequeña. Aquí cada tasa tiene su fila, Tab pasa al mes siguiente, todo se guarda junto y el aviso dice qué mes falta. Vaciar una celda quita la tasa.', 'It is the same matrix of year by month, but one types right in the cell: today each month opens an editor with its own Save, and both rates sit together in small print. Here each rate has its row, Tab goes to the next month, everything is saved together and the notice says which month is missing. Emptying a cell removes the rate.'),
  template: office('treasury', 'rates', "[{ key: 'save', shortcut: 'Alt+G' }, 'excel', 'window', 'duplicate']", `<div class="ui-page">
    <ui-page-title title="«Editar Tasas de Interés|Edit Interest Rates»" :dirty="changed > 0"></ui-page-title>
    <ui-alert v-if="missing.length" tone="warning">«Falta la tasa de|Missing rate for»: {{ missing.join(', ') }}. «Sin ella no se pueden liquidar los intereses de ese mes.|Without it, interest for that month cannot be worked out.»</ui-alert>
    <div class="ui-btn-group"><ui-segmented v-model="show" aria-label="«Años|Years»" :options="ranges"></ui-segmented><ui-button icon="add" @click="addYear">«Agregar año|Add year»</ui-button></div>
    <ui-table fill dense :striped="false" :columns="columns" :rows="shown" :row-tone="toneOf">
      <template #cell-year="{ row }"><strong v-if="row.kind === 'late'">{{ row.year }}</strong><span v-else class="ui-sr-only">{{ row.year }}</span></template>
      <template #cell-kind="{ row }">{{ names[row.kind] }}</template>
      <template v-for="key in keys" :key="key" #[\`cell-\${key}\`]="{ row }"><ui-checkbox v-if="row.kind === 'on'" v-model="row[key]" :disabled="!hasRate(row.year, key)" :aria-label="names.on + ' ' + key + ' ' + row.year" @update:model-value="changed++"></ui-checkbox><ui-input v-else v-model="row[key]" size="sm" inputmode="decimal" :aria-label="names[row.kind] + ' ' + key + ' ' + row.year" @update:model-value="changed++"></ui-input></template>
    </ui-table>
    <div class="ui-page__footer"><span>{{ changed ? '«Cambios por guardar|Changes to save»' : '«Todo guardado|All saved»' }}</span><ui-button variant="primary" icon="save" :disabled="!changed" @click="save">«Guardar cambios|Save changes»</ui-button></div>
  </div>`),
  data: (L) => {
    const keys = Array.from({ length: 12 }, (_, index) => `m${index + 1}`);
    const list = (write) => Object.fromEntries(keys.map((key, index) => [key, write(index)]));
    return {
      ...base(L, 'treasury', 'rates'), changed: 0, show: 3, ranges: [{ value: 1, label: L('Último año', 'Last year') }, { value: 3, label: L('Últimos 3', 'Last 3') }, { value: 0, label: L('Todos', 'All') }], keys,
      names: { late: L('Moratoria %', 'Late %'), current: L('Corriente %', 'Current %'), on: L('Activa', 'Active') },
      columns: [col('year', L('Año', 'Year'), FIT), col('kind', L('Tasa', 'Rate'), NOWRAP), ...months(L).map((month) => col(`m${month.value}`, month.label.slice(0, 3), { title: month.label, align: 'center' }))],
      rows: [2026, 2025, 2024, 2023].flatMap((year, order) => {
        const last = year === 2026 ? 11 : 12;
        return [
          { id: `${year}-late`, year, kind: 'late', ...list((index) => (index < last ? (24.5 + order * 1.2 - index * 0.15).toFixed(2) : '')) },
          { id: `${year}-current`, year, kind: 'current', ...list((index) => (index < last ? (16.3 + order * 0.8 - index * 0.1).toFixed(2) : '')) },
          { id: `${year}-on`, year, kind: 'on', ...list((index) => index < last) },
        ];
      }),
      monthnames: months(L).map((month) => month.label.toLowerCase()),
    };
  },
  computed: {
    shown() { return this.show === 0 ? this.rows : this.rows.slice(0, this.show * 3); },
    missing() {
      const row = this.rows.find((item) => item.year === 2026 && item.kind === 'late');
      return this.keys.filter((key) => row[key] === '').map((key) => `${this.monthnames[this.keys.indexOf(key)]} ${row.year}`);
    },
  },
  methods: {
    toneOf(row) { return row.kind === 'late' ? 'neutral' : ''; },
    hasRate(year, key) { return this.rows.find((row) => row.year === year && row.kind === 'late')[key] !== ''; },
    addYear() {
      const year = this.rows[0].year + 1;
      const empty = (kind, value) => ({ id: `${year}-${kind}`, year, kind, ...Object.fromEntries(this.keys.map((key) => [key, value])) });
      this.rows = [empty('late', ''), empty('current', ''), empty('on', false), ...this.rows];
      this.changed++;
    },
    save() { this.changed = 0; this.$ui.toast.success(L('Tasas guardadas.', 'Rates saved.')); },
  },
};

/* ---- Documents ---- */
const documents = (id, tab, title, about) => record({
  ...at, id, active: 'documents', actions: "[{ key: 'save', shortcut: 'Alt+G' }, { key: 'preview', label: '«Vista previa del PDF|PDF preview»', icon: 'eye' }, 'window', 'duplicate']", onAction: "$event === 'preview' && (isOpen = true)", height: 820, title, about, live: ['texts'],
  heading: '«Editar Parámetros de Documentos Prediales|Edit Property Tax Document Settings»', dirty: 'changed',
  body: `<ui-tabs v-model="tab" :tabs="tabs" @change="changed = true">
      <template #panel-signatures><ui-panels>
        <ui-panel title="«Tesorero|Treasurer»" description="«Firma las facturas persuasivas y las notificaciones.|Signs the reminder invoices and the notices.»">
          <ui-form-grid :columns="2"><ui-input v-model="treasurer" class="ui-span-full" label="«Nombre|Name»"></ui-input><ui-segmented v-model="article" label="«Artículo del cargo|Article of the position»" :options="['El', 'La']"></ui-segmented><ui-input v-model="position" label="«Cargo|Position»"></ui-input>
          <ui-segmented v-model="opening" class="ui-span-full" label="«La factura persuasiva empieza con|The reminder invoice opens with»" :options="openings"></ui-segmented></ui-form-grid>
          <ui-alert tone="neutral" title="«Así queda|This is how it reads»"><strong>{{ start }}</strong>, «en uso de sus facultades legales y reglamentarias…|by the powers granted by law…»</ui-alert>
        </ui-panel>
        <ui-panel title="«Paz y salvo|Clearance certificate»" description="«Quien firma el certificado.|Who signs the certificate.»">
          <ui-form-grid :columns="1"><ui-input v-model="signer" label="«Nombre|Name»"></ui-input><ui-input v-model="signerposition" label="«Cargo|Position»"></ui-input></ui-form-grid>
          <ui-alert tone="neutral" title="«Así queda|This is how it reads»"><strong>{{ signer || '—' }}</strong><br>{{ signerposition || '—' }}</ui-alert>
        </ui-panel>
      </ui-panels></template>
      <template #panel-persuasive>
        <ui-panel title="«Plantilla y generación|Template and issue»"><ui-form-grid :columns="2">
          <ui-option-cards v-model="template" label="«Plantilla del PDF|PDF template»" :options="templates"></ui-option-cards>
          <ui-radio-group v-model="mode" label="«Cómo se generan|How they are issued»" hint="«Las que se generen así se publican en Notificaciones jurídicas.|The ones issued this way are published in Legal notices.»" :options="modes"></ui-radio-group>
        </ui-form-grid></ui-panel>
        <ui-panel title="«Textos legales|Legal texts»" description="«A la derecha, cada texto dentro de la frase en que sale.|On the right, each text inside the sentence where it goes.»">
          <ui-panels v-for="text in texts" :key="text.id"><ui-textarea v-model="text.value" :rows="3" :label="text.label"></ui-textarea><ui-alert tone="neutral">…{{ text.before }} <strong>{{ text.value || text.label.toUpperCase() }}</strong>{{ text.after }}…</ui-alert></ui-panels>
        </ui-panel>
      </template>
      <template #panel-barcode><ui-panel title="«Código de barras de las facturas|Barcode of the invoices»" description="«Con él lee el banco la factura.|The bank reads the invoice with it.»">
        <ui-form-grid :columns="2"><ui-input v-model="prefix" label="«Prefijo (identificador de aplicación)|Prefix (application identifier)»"></ui-input><ui-input v-model="code" label="«Código de la entidad|Code of the entity»"></ui-input></ui-form-grid>
        <ui-details :items="[{ label: '«Así empieza el código|The code starts like this»', value: '(' + prefix + ')' + code }]"></ui-details>
      </ui-panel></template>
    </ui-tabs>
    ${saveFoot('«Guardar cambios|Save changes»', '<ui-button icon="eye" @click="isOpen = true">«Vista previa del PDF|PDF preview»</ui-button>')}`,
  after: `
  <ui-modal v-model="isOpen" size="lg" title="«Vista previa de la factura persuasiva|Preview of the reminder invoice»" description="«Con lo que está escrito, aunque no se haya guardado, y un predio de ejemplo.|With what is typed, even if not saved, and a sample property.»">
    <ui-panel><p><strong>«FACTURA PERSUASIVA No. 000|REMINDER INVOICE No. 000»</strong></p><p>{{ start }}, «en uso de sus facultades legales y reglamentarias…|by the powers granted by law…»</p><p v-for="text in texts" :key="text.id">…{{ text.before }} {{ text.value }}{{ text.after }}…</p><p><strong>{{ treasurer }}</strong><br>{{ position }}</p></ui-panel>
  </ui-modal>`,
  data: (L) => ({
    tab, changed: false, isOpen: false, tabs: [{ key: 'signatures', label: L('Firmas', 'Signatures') }, { key: 'persuasive', label: L('Factura persuasiva', 'Reminder invoice') }, { key: 'barcode', label: L('Código de barras', 'Barcode') }],
    treasurer: 'Ana María Rojas Peña', article: 'La', position: L('Tesorera Municipal', 'Municipal Treasurer'), opening: 'P', openings: [{ value: 'P', label: L('El cargo del tesorero', 'The position') }, { value: 'E', label: L('El nombre de la entidad', 'The name of the entity') }],
    signer: 'Carlos Julio Ávila', signerposition: L('Secretario de Hacienda', 'Finance Secretary'),
    template: 'C', templates: [{ value: 'C', label: L('Clásica', 'Classic'), description: L('La plantilla por defecto', 'The default template'), icon: 'document' }, { value: 'E', label: L('De la entidad', 'Of the entity'), description: L('Otra que tenga instalada', 'Another one it has installed'), icon: 'building' }],
    mode: 'A', modes: [{ value: 'M', label: L('Masiva', 'In bulk') }, { value: 'I', label: L('Una a una, por predio', 'One by one, by property') }, { value: 'A', label: L('De ambas formas', 'Both ways') }],
    texts: [
      { id: 'statute', label: L('Norma del impuesto', 'Rule of the tax'), before: L('de conformidad con', 'in accordance with'), value: L('el Acuerdo 000 de 2025', 'Agreement 000 of 2025'), after: L(', el propietario debe el impuesto predial', ', the owner owes the property tax') },
      { id: 'powers', label: L('Facultad para cobrar', 'Power to collect'), before: L('la Tesorería, facultada por', 'the Treasury, empowered by'), value: L('el Decreto 000 de 2024', 'Decree 000 of 2024'), after: L(', requiere el pago', ', requests payment') },
      { id: 'appeal', label: L('Recursos', 'Appeals'), before: L('contra este documento', 'against this document'), value: '', after: L(', según el Estatuto Tributario', ', under the Tax Statute') },
    ],
    prefix: '415', code: '7700000000000',
  }),
  computed: { start() { return this.opening === 'P' ? `${this.article.toUpperCase()} ${this.position.toUpperCase()} ${L('DEL MUNICIPIO DE EJEMPLO', 'OF EXAMPLE MUNICIPALITY')}` : L('EL MUNICIPIO DE EJEMPLO', 'EXAMPLE MUNICIPALITY'); } },
  methods: { save() { this.changed = false; this.$ui.toast.success(L('Parámetros guardados.', 'Settings saved.')); } },
});

export default page('ScreenAmsSettings', x('Parametrización predial', 'Property tax settings'), x('Cada página del menú Parametrización de Tesorería, y los formularios que abre. Los probadores de tarifas, filtros y topes calculan de verdad, con datos inventados.', 'Every page of the Settings menu of Treasury, and the forms it opens. The testers of rates, filters and caps really work, with made-up data.'), [
  finder({
    ...at, id: 'statutes', active: 'statutes', title: x('Estatutos: Buscar Estatutos', 'Statutes: Find Statutes'), heading: '«Buscar Estatutos|Find Statutes»',
    about: x('La vigencia va en una columna y no en dos. Los estados llevan su cuenta. Doble clic abre el estatuto; hoy hay un botón por acción en cada fila.', 'The period goes in one column, not two. The statuses carry their count. A double click opens the statute; today each row has a button for each action.'),
    filters: '<ui-select v-model="filter.from" label="«Desde el año|From year»" placeholder="«Todos|All»" :options="years"></ui-select>', states: ACTIVE, data: () => ({ years: [2026, 2022, 2018, 2014] }),
    columns: (L) => [col('id', L('Código', 'Code'), FIT), col('name', L('Nombre', 'Name')), col('from', L('Desde', 'From'), FIT), col('to', L('Hasta', 'To'), FIT), col('interest', L('Intereses desde', 'Interest from')), col('rates', L('Tarifas', 'Rates'), { align: 'center' }), col('incentive', L('Desc. incentivo en deuda', 'Early discount on debt'), { align: 'center' }), col('status', L('Estado', 'Status'), STATE)],
    rows: (L) => [2026, 2022, 2018, 2014].map((year, index) => ({ id: 4 - index, name: index ? L(`Estatuto ${year}`, `${year} Statute`) : L('Estatuto Tributario 2026', '2026 Tax Statute'), from: year, to: year + 3, interest: L(`Abril ${year}`, `April ${year}`), rates: 5 - index, incentive: index % 2 ? L('Sí', 'Yes') : 'No', status: index < 2 ? 'A' : 'I' })),
  }),
  statuteForm,
  statuteView('statute', 'rates', x('Estatutos: Ver Estatuto', 'Statutes: View Statute'), x('Cada concepto muestra debajo sus tarifas con los predios a los que se aplican: hoy se ve solo cuántas tiene, y hay que abrirlas una por una. Los topes están escritos, no en un globo al pasar el ratón.', 'Each concept shows its rates under it, with the properties they apply to: today one only sees how many there are, and has to open them one by one. The caps are written out, not in a bubble on hover.')),
  statuteView('statute-test', 'test', x('Estatutos: Probar tarifas', 'Statutes: Try the rates'), x('El probador pasa de estar plegado al final a tener su pestaña. Responde al escribir, sin botón, dice por qué aplica o no cada tarifa y suma el impuesto. Cambie el estrato o el destino para verlo.', 'The tester goes from being folded at the end to having its own tab. It answers as one types, with no button, says why each rate applies or not and adds up the tax. Change the stratum or the use to see it.')),
  finder({
    ...at, id: 'concepts', active: 'concepts', title: x('Conceptos y Tarifas: Buscar Conceptos', 'Concepts and Rates: Find Concepts'), heading: '«Buscar Conceptos y Tarifas|Find Concepts and Rates»',
    about: x('La tarifa se lee como se dice, "5 por mil", y no como un valor y un divisor en dos columnas.', 'The rate reads as it is said, "5 per thousand", not as a value and a divisor in two columns.'),
    filters: '<ui-select v-model="filter.name" label="«Tipo|Kind»" placeholder="«Todos|All»" :options="kinds"></ui-select><ui-select v-model="filter.statute" label="«Estatuto|Statute»" placeholder="«Todos|All»" :options="statutes"></ui-select>', states: ACTIVE,
    data: (L) => ({ kinds: kinds(L).map((kind) => kind.label), statutes: [L('Estatuto Tributario 2026', '2026 Tax Statute'), L('Estatuto 2022', '2022 Statute')] }),
    columns: (L) => [col('id', L('Código', 'Code'), FIT), col('name', L('Concepto', 'Concept')), col('on', L('Se calcula sobre', 'Calculated on')), col('rates', L('Tarifas', 'Rates')), col('statute', L('Estatuto', 'Statute')), col('period', L('Vigencia', 'Period'), NOWRAP), col('status', L('Estado', 'Status'), STATE)],
    rows: (L) => [
      { id: 6, name: L('Predial', 'Property'), on: L('Avalúo', 'Assessment'), rates: L('5, 7 y 9 por mil', '5, 7 and 9 per thousand') }, { id: 5, name: L('Ambiental', 'Environmental'), on: L('Predial', 'Property'), rates: '15 %' }, { id: 4, name: L('Bomberil', 'Fire service'), on: L('Predial', 'Property'), rates: '3 %' },
      { id: 3, name: L('Predial', 'Property'), on: L('Avalúo', 'Assessment'), rates: L('4 y 6 por mil', '4 and 6 per thousand'), old: true }, { id: 2, name: L('Ambiental', 'Environmental'), on: L('Predial', 'Property'), rates: '15 %', old: true }, { id: 1, name: L('Alumbrado público', 'Street lighting'), on: L('Avalúo', 'Assessment'), rates: L('1 por mil', '1 per thousand'), old: true },
    ].map(({ old, ...row }) => ({ ...row, statute: old ? L('Estatuto 2022', '2022 Statute') : L('Estatuto Tributario 2026', '2026 Tax Statute'), period: old ? '2022 – 2025' : '2026 – 2029', status: old ? 'I' : 'A' })),
  }),
  concept('concept', false, x('Conceptos y Tarifas: Editar Concepto', 'Concepts and Rates: Edit Concept'), x('"Concepto padre" era difícil de entender: ahora se escoge sobre qué se calcula, y solo entonces se pide cuál. Los topes van en el orden en que se aplican. Las tarifas se editan en una ventana, sin salir del concepto.', '"Parent concept" was hard to understand: now one chooses what it is calculated on, and only then is asked which one. The caps go in the order in which they are applied. The rates are edited in a window, without leaving the concept.')),
  concept('rate', true, x('Conceptos y Tarifas: Editar Tarifa', 'Concepts and Rates: Edit Rate'), x('Hoy es otra página. Aquí la ventana dice cuánto pagaría un avalúo de ejemplo, así un "por mil" puesto como "por ciento" se nota al momento. Los años solo se piden si se marcan.', 'Today it is another page. Here the window says what a sample assessment would pay, so a "per thousand" typed as "per cent" is seen at once. The years are only asked for if checked.')),
  finder({
    ...at, id: 'filters', active: 'filters', title: x('Filtros de Tarifa: Buscar Filtros', 'Rate Filters: Find Filters'), heading: '«Buscar Filtros de Tarifa|Find Rate Filters»',
    about: x('Los valores salen con su nombre: hoy la lista muestra los números internos, como "4, 7". Dice en cuántas tarifas se usa cada filtro, y cuáles no se usan.', 'The values show their names: today the list shows internal numbers, such as "4, 7". It says how many rates use each filter, and which ones are not used.'),
    filters: '<ui-select v-model="filter.name" label="«Tipo|Kind»" placeholder="«Todos|All»" :options="kinds"></ui-select>', data: (L) => ({ kinds: filterKinds(L).map((kind) => kind.label) }),
    columns: (L) => [col('id', L('Código', 'Code'), FIT), col('name', L('Tipo', 'Kind')), col('values', L('Se aplica a', 'Applies to')), col('used', L('Tarifas que lo usan', 'Rates using it'), { align: 'center' })], rows: filterRows,
    cells: '<template #cell-used="{ row }"><ui-badge :tone="row.used ? \'neutral\' : \'warning\'" :label="row.used || \'«Sin uso|Not used»\'"></ui-badge></template>',
  }),
  record({
    ...at, id: 'filter', active: 'filters', actions: FORM, height: 640, title: x('Filtros de Tarifa: Editar Filtro', 'Rate Filters: Edit Filter'),
    about: x('El campo cambia con el tipo: los estratos se marcan en vez de escribirse separados por comas. La prueba está al lado y responde al momento, también antes de guardar; hoy solo prueba lo ya guardado. Cambie el tipo para ver los cinco.', 'The field changes with the kind: the strata are checked instead of typed with commas. The test is beside it and answers at once, also before saving; today it only tests what is already saved. Change the kind to see all five.'),
    heading: '«Editar Filtro de Tarifa|Edit Rate Filter»', dirty: 'changed',
    body: `<ui-panels>
      <ui-panel title="«Filtro|Filter»"><ui-form-grid :columns="1">
        <ui-select v-model="kind" label="«Tipo|Kind»" required :options="kinds" @update:model-value="chosen = []; probe = ''; changed = true"></ui-select>
        <ui-field group required label="«Se aplica a|Applies to»" hint="«Basta con que coincida uno.|One match is enough.»"><ui-checkbox v-for="value in choices" :key="value" v-model="chosen" :value="value" :label="value" @update:model-value="changed = true"></ui-checkbox></ui-field>
      </ui-form-grid></ui-panel>
      <ui-panel title="«Probar filtro|Try the filter»" description="«Escoja el dato de un predio.|Choose the data of a property.»">
        <ui-select v-model="probe" :label="kinds.find((item) => item.value === kind).label" placeholder="«Seleccione|Choose»" :options="choices"></ui-select>
        <ui-alert v-if="probe" :tone="chosen.includes(probe) ? 'success' : 'neutral'" :title="chosen.includes(probe) ? '«Coincide|It matches»' : '«No coincide|It does not match»'" :message="chosen.includes(probe) ? '«La tarifa se aplica a este predio.|The rate applies to this property.»' : '«La tarifa no se aplica a este predio.|The rate does not apply to this property.»'"></ui-alert>
      </ui-panel>
    </ui-panels>
    ${saveFoot()}`,
    data: (L) => ({ changed: false, kind: 'S', kinds: filterKinds(L), chosen: ['1', '2'], probe: '2', values: { S: ['1', '2', '3', '4', '5', '6'], T: types(L), U: uses(L), C: ['R', 'S'], F: [L('0 a 135 SMMLV', '0 to 135 minimum wages'), L('136 a 300 SMMLV', '136 to 300 minimum wages'), L('Más de 300 SMMLV', 'Over 300 minimum wages')] } }),
    computed: { choices() { return this.values[this.kind]; } },
    methods: { save() { this.changed = false; this.$ui.toast.success(L('Filtro guardado.', 'Filter saved.')); } },
  }),
  finder({
    ...at, id: 'caps', active: 'caps', title: x('Topes de Tarifa: Buscar Topes', 'Rate Caps: Find Caps'), heading: '«Buscar Topes de Tarifa|Find Rate Caps»',
    about: x('Vienen en el orden en que se aplican y dicen qué limitan; hoy se ve un porcentaje, también en las leyes, que no lo usan.', 'They come in the order in which they are applied and say what they limit; today one sees a percentage, also for the laws, which do not use it.'),
    columns: (L) => [col('order', L('Prioridad', 'Priority'), FIT), col('name', L('Tipo', 'Kind')), col('percent', L('Porcentaje', 'Percentage'), { align: 'right' }), col('limit', L('Qué limita', 'What it limits')), col('used', L('Conceptos que lo usan', 'Concepts using it'), { align: 'center' })],
    rows: (L) => [{ order: 1, name: L('Ley 1995 de 2019', 'Law 1995 of 2019'), percent: '—', limit: L('IPC más 8 puntos sobre el año anterior', 'Inflation plus 8 points over the year before'), used: 1 }, { order: 2, name: L('Ley 44 de 1990', 'Law 44 of 1990'), percent: '—', limit: L('El doble del año anterior', 'Twice the year before'), used: 2 }, { order: 3, name: L('% de incremento', '% of increase'), percent: '25 %', limit: L('El año anterior más 25 %', 'The year before plus 25%'), used: 0 }],
  }),
  record({
    ...at, id: 'cap', active: 'caps', actions: FORM, height: 720, title: x('Topes de Tarifa: Editar Tope', 'Rate Caps: Edit Cap'),
    about: x('El porcentaje solo se pide a los tipos que lo usan. La prueba muestra el antes y el después en grande y dice por qué el tope actuó o no. En AMS lo calcula el servidor; aquí va un ejemplo reducido: el código de destino, la Ley 44 del año anterior y el rezago se piden, pero no cambian el resultado.', 'The percentage is only asked for the kinds that use it. The test shows before and after in large type and says why the cap acted or not. In AMS the server works it out; here is a reduced example: the use code, last year\'s Law 44 and the arrears are asked for, but do not change the result.'),
    heading: '«Editar Tope de Tarifa|Edit Rate Cap»', dirty: 'changed',
    body: `<ui-panels>
      <ui-panel title="«Tope|Cap»"><ui-form-grid :columns="1" @change="changed = true">
        <ui-radio-group v-model="kind" label="«Tipo|Kind»" required :options="kinds"></ui-radio-group>
        <ui-input v-if="usesPercent" v-model="percent" label="«Porcentaje|Percentage»" suffix="%" required type="number"></ui-input>
        <ui-input v-model="order" label="«Prioridad|Priority»" required type="number" hint="«El 1 se aplica primero.|1 is applied first.»"></ui-input>
      </ui-form-grid></ui-panel>
      <ui-panel title="«Probar tope|Try the cap»" description="«No guarda nada.|Nothing is saved.»"><ui-form-grid :columns="2">
        <ui-money-input v-model="before" :decimals="0" label="«Impuesto del año anterior|Tax of the year before»"></ui-money-input><ui-money-input v-model="now" :decimals="0" label="«Impuesto antes del tope|Tax before the cap»"></ui-money-input>
        <ui-segmented v-model="code" class="ui-span-full" label="«Código de destino|Use code»" :options="codes"></ui-segmented>
        <ui-checkbox v-model="isnew" label="«Construcción nueva|New building»"></ui-checkbox><ui-checkbox v-model="islarge" label="«Rural de 100 hectáreas o más|Rural, 100 hectares or more»"></ui-checkbox>
        <ui-checkbox v-model="had44" label="«La Ley 44 aplicó el año anterior|Law 44 applied the year before»"></ui-checkbox><ui-checkbox v-model="arrears" label="«El estatuto aplica rezago|The statute carries arrears»"></ui-checkbox>
      </ui-form-grid>
      <ui-summary :items="outcome"></ui-summary>
      <ui-alert :tone="capped < now ? 'success' : 'neutral'" :title="capped < now ? '«El tope se aplica|The cap applies»' : '«El tope no se aplica|The cap does not apply»'"><div v-for="rule in rules" :key="rule.text"><ui-icon :name="rule.ok ? 'check' : 'close'"></ui-icon> {{ rule.text }}</div></ui-alert></ui-panel>
    </ui-panels>
    ${saveFoot()}`,
    data: (L) => ({ changed: false, kind: 'I', kinds: capKinds(L), percent: '25', order: '3', before: 400000, now: 650000, code: 'R', codes: [{ value: 'R', label: L('R: residencial', 'R: housing') }, { value: 'S', label: L('S: interés social', 'S: social housing') }, { value: '', label: L('Otro', 'Other') }], isnew: false, islarge: false, had44: false, arrears: false }),
    computed: {
      usesPercent() { return this.kind === 'P' || this.kind === 'I'; },
      rules() {
        const rules = [{ ok: this.before > 0, text: L('Hay impuesto del año anterior', 'There is a tax for the year before') }, { ok: !this.isnew, text: L('No es construcción nueva', 'It is not a new building') }];
        if (this.kind === '1995') {
          rules.push({ ok: !this.islarge, text: L('No es rural de 100 hectáreas o más', 'It is not rural with 100 hectares or more') });
        }
        return [...rules, { ok: this.now > this.limit, text: L('El impuesto pasa del límite', 'The tax is over the limit') }];
      },
      limit() { return Math.round((this.before || 0) * ({ P: (Number(this.percent) || 0) / 100, I: 1 + (Number(this.percent) || 0) / 100, 44: 2, 1995: 1.13 })[this.kind]); },
      capped() { return this.rules.every((rule) => rule.ok) ? this.limit : this.now; },
      outcome() { return [{ label: L('Antes', 'Before'), value: this.now || 0, format: 'money', decimals: 0 }, { label: L('Con el tope', 'With the cap'), value: this.capped || 0, format: 'money', decimals: 0, strong: true }, { label: L('Reducción', 'Reduction'), value: (this.now || 0) - (this.capped || 0), format: 'money', decimals: 0 }]; },
    },
    methods: { save() { this.changed = false; this.$ui.toast.success(L('Tope guardado.', 'Cap saved.')); } },
  }),
  catalog({
    ...at, id: 'uses', active: 'uses', title: x('Destinos Económicos', 'Economic Uses'), heading: '«Buscar Destinos Económicos|Find Economic Uses»', create: '«Crear Destino Económico|New Economic Use»', edit: '«Editar Destino Económico|Edit Economic Use»', size: 'sm', width: 1,
    about: x('Tiene un solo campo, así que se crea y se edita en una ventana sin salir de la lista: doble clic en una fila, o Nuevo. El estado se cambia con un clic, como hoy.', 'It has a single field, so it is created and edited in a window without leaving the list: double click a row, or New. The status changes with one click, as today.'),
    states: ACTIVE, columns: (L) => [col('id', L('Código', 'Code'), FIT), col('name', L('Nombre', 'Name')), col('status', L('Estado', 'Status'), STATE)], rows: (L) => uses(L).concat(L('Lote', 'Plot'), L('Institucional', 'Institutional')).map((name, index) => ({ name, status: index === 5 ? 'I' : 'A' })),
    fields: '<ui-input v-model="form.name" label="«Nombre|Name»" required></ui-input>',
  }),
  catalog({
    ...at, id: 'types', active: 'types', title: x('Tipos de Predio', 'Property Types'), heading: '«Buscar Tipos de Predio|Find Property Types»', create: '«Crear Tipo de Predio|New Property Type»', edit: '«Editar Tipo de Predio|Edit Property Type»',
    about: x('Igual que los destinos: dos campos, en una ventana.', 'Like the economic uses: two fields, in a window.'),
    states: ACTIVE, columns: (L) => [col('code', L('Código', 'Code'), FIT), col('name', L('Nombre', 'Name')), col('status', L('Estado', 'Status'), STATE)], rows: (L) => [{ code: '01', name: L('Urbano', 'Urban'), status: 'A' }, { code: '02', name: L('Rural', 'Rural'), status: 'A' }, { code: '03', name: L('Centro poblado', 'Village'), status: 'A' }],
    fields: '<ui-input v-model="form.code" label="«Código|Code»" required></ui-input><ui-input v-model="form.name" label="«Nombre|Name»" required></ui-input>',
  }),
  catalog({
    ...at, id: 'incentives', askOff: '«Las facturas nuevas salen sin este descuento.|New invoices come out without this discount.»', active: 'incentives', title: x('Descuentos por Incentivo', 'Early Payment Discounts'), heading: '«Buscar Descuentos por Incentivo|Find Early Payment Discounts»', create: '«Crear Descuento por Incentivo|New Early Payment Discount»', edit: '«Editar Descuento por Incentivo|Edit Early Payment Discount»', width: 3,
    about: x('Los meses van con su nombre y en orden, así se ve la escalera de descuentos del año: 20 % hasta marzo, 10 % hasta mayo.', 'The months go by name and in order, so one sees the steps of the year: 20% up to March, 10% up to May.'),
    states: ACTIVE, filters: '<ui-select v-model="filter.from" label="«Desde el año|From year»" placeholder="«Todos|All»" :options="years"></ui-select>', data: (L) => ({ years: [2026, 2025], months: months(L).map((month) => month.label) }),
    columns: (L) => [col('value', L('Descuento', 'Discount'), { format: 'number', decimals: 1 }), col('first', L('Desde el mes', 'From month')), col('last', L('Hasta el mes', 'To month')), col('from', L('Desde el año', 'From year'), { align: 'center' }), col('to', L('Hasta el año', 'To year'), { align: 'center' }), col('status', L('Estado', 'Status'), STATE)],
    cells: '<template #cell-value="{ row }"><strong>{{ row.value }} %</strong></template>',
    rows: (L) => [[20, 'Enero', 'January', 'Marzo', 'March', 2026, 'A'], [10, 'Abril', 'April', 'Mayo', 'May', 2026, 'A'], [15, 'Enero', 'January', 'Abril', 'April', 2025, 'I']].map(([value, es, en, lastEs, lastEn, from, status]) => ({ value, first: L(es, en), last: L(lastEs, lastEn), from, to: from, status })),
    fields: '<ui-input v-model="form.value" label="«Descuento|Discount»" suffix="%" required type="number"></ui-input><ui-select v-model="form.first" label="«Desde el mes|From month»" required :options="months"></ui-select><ui-select v-model="form.last" label="«Hasta el mes|To month»" required :options="months"></ui-select><ui-input v-model="form.from" label="«Desde el año|From year»" required type="number"></ui-input><ui-input v-model="form.to" label="«Hasta el año|To year»" type="number"></ui-input>',
  }),
  catalog({
    ...at, id: 'interest-discounts', askOff: '«Las facturas nuevas salen sin este descuento.|New invoices come out without this discount.»', active: 'interest-discounts', title: x('Descuentos de Interés', 'Interest Discounts'), heading: '«Buscar Descuentos de Interés|Find Interest Discounts»', create: '«Crear Descuento de Interés|New Interest Discount»', edit: '«Editar Descuento de Interés|Edit Interest Discount»',
    about: x('Las fechas se escogen en un solo rango y la fila marca el que está vigente hoy.', 'The dates are chosen in a single range and the row marks the one in force today.'),
    states: ACTIVE, columns: (L) => [col('value', L('Descuento', 'Discount'), { align: 'right', fit: true }), col('from', L('Desde', 'From'), DATE), col('to', L('Hasta', 'To'), DATE), col('now', L('Hoy', 'Today')), col('status', L('Estado', 'Status'), STATE)],
    cells: '<template #cell-value="{ row }"><strong>{{ row.value }} %</strong></template><template #cell-now="{ row }"><ui-badge v-if="row.from <= \'2026-12-27\' && row.to >= \'2026-12-27\'" tone="info" label="«Vigente|In force»"></ui-badge></template>',
    rows: () => [{ value: 50, from: '2026-10-01', to: '2026-12-31', status: 'A' }, { value: 70, from: '2026-07-01', to: '2026-09-30', status: 'A' }, { value: 80, from: '2025-06-01', to: '2025-10-31', status: 'I' }],
    fields: '<ui-input v-model="form.value" class="ui-span-full" label="«Descuento|Discount»" suffix="%" required type="number"></ui-input><ui-date-input v-model="form.from" label="«Desde|From»" required></ui-date-input><ui-date-input v-model="form.to" label="«Hasta|To»"></ui-date-input>',
  }),
  interest,
  catalog({
    ...at, id: 'units', askOff: '«Las tarifas y sanciones que la usan no se podrán calcular.|The rates and fines that use it cannot be worked out.»', active: 'units', title: x('Unidades Fiscales: Buscar Unidades', 'Fiscal Units: Find Units'), heading: '«Buscar Unidades Fiscales|Find Fiscal Units»', create: '«Crear Unidad Fiscal|New Fiscal Unit»', edit: '«Editar Unidad Fiscal|Edit Fiscal Unit»', actions: LIST,
    about: x('Es la página "Unidades monetarias": se llama como en el menú. Cada unidad dice de qué año es su último valor y avisa si falta el del año que viene. Los valores son de ejemplo.', 'It is the page "Monetary units": it takes the name it has in the menu. Each unit says which year its last value is from and warns if next year is missing. The values are examples.'),
    states: ACTIVE_F, columns: (L) => [col('code', L('Sigla', 'Short name'), FIT), col('name', L('Nombre', 'Name')), col('value', L('Valor vigente', 'Current value'), MONEY), col('year', L('Vigencia', 'Year'), { align: 'center' }), col('next', '2027', STATE), col('status', L('Estado', 'Status'), STATE)],
    cells: '<template #cell-next="{ row }"><ui-status :tone="row.next ? \'success\' : \'warning\'" :label="row.next ? \'«Cargado|Loaded»\' : \'«Falta|Missing»\'"></ui-status></template>',
    rows: (L) => [{ code: 'UVT', name: L('Unidad de valor tributario', 'Tax value unit'), value: 50000, year: 2026, next: true, status: 'A' }, { code: 'SMMLV', name: L('Salario mínimo mensual', 'Monthly minimum wage'), value: 1500000, year: 2026, next: false, status: 'A' }, { code: 'UVB', name: L('Unidad de valor básico', 'Basic value unit'), value: 12000, year: 2026, next: false, status: 'A' }],
    fields: '<ui-input v-model="form.code" label="«Sigla|Short name»" required></ui-input><ui-input v-model="form.name" label="«Nombre|Name»" required></ui-input><ui-money-input v-model="form.value" :decimals="0" label="«Valor|Value»" required></ui-money-input><ui-input v-model="form.year" label="«Vigencia|Year»" required type="number"></ui-input>',
  }),
  record({
    ...at, id: 'unit', active: 'units', actions: "[{ key: 'save', shortcut: 'Alt+G' }, { key: 'search', shortcut: 'Alt+B' }, 'window', 'duplicate']", title: x('Unidades Fiscales: Editar Valores', 'Fiscal Units: Edit Values'), live: ['values'],
    about: x('Los valores se escriben en la tabla, uno por año, y al lado se ve cuánto subió: un cero de más se nota.', 'The values are typed in the table, one for each year, and beside them one sees how much they rose: an extra zero is noticed.'),
    heading: '«Editar Unidad Fiscal|Edit Fiscal Unit»', dirty: 'changed', label: '«Unidad|Unit»', last: 3, state: ['Activa', 'Active', 'success'], identity: (L) => [[L('Sigla', 'Short name'), 'SMMLV'], [L('Nombre', 'Name'), L('Salario mínimo mensual', 'Monthly minimum wage')]],
    body: `<ui-panel title="«Valor de cada año|Value of each year»"><template #actions><ui-button size="sm" icon="add" @click="add">«Agregar año|Add year»</ui-button></template>
      <ui-table bare row-key="year" :columns="columns" :rows="values"><template #cell-value="{ row }"><ui-money-input v-model="row.value" :decimals="0" :aria-label="'«Valor de|Value of» ' + row.year" @update:model-value="changed = true"></ui-money-input></template><template #cell-rise="{ row, index }">{{ rise(index) }}</template><template #cell-on="{ row }"><ui-status-toggle v-model="row.on" @update:model-value="changed = true"></ui-status-toggle></template></ui-table></ui-panel>${saveFoot()}`,
    data: (L) => ({ changed: false, columns: [col('year', L('Vigencia', 'Year'), FIT), col('value', L('Valor', 'Value'), { ...MONEY, width: '16rem' }), col('rise', L('Frente al año anterior', 'Against the year before'), { align: 'right' }), col('on', L('Estado', 'Status'), STATE)], values: [{ year: 2026, value: 1500000, on: true }, { year: 2025, value: 1400000, on: true }, { year: 2024, value: 1300000, on: true }] }),
    methods: {
      rise(index) { const next = this.values[index + 1]; return next && next.value ? `${((this.values[index].value / next.value - 1) * 100).toFixed(1)} %` : '—'; },
      add() { this.values = [{ year: this.values[0].year + 1, value: null, on: true }, ...this.values]; this.changed = true; },
      save() { this.changed = false; this.$ui.toast.success(L('Valores guardados.', 'Values saved.')); },
    },
  }),
  documents('documents', 'signatures', x('Documentos Prediales: Firmas', 'Property Tax Documents: Signatures'), x('Es una sola página muy larga; aquí son tres pestañas, una por documento. "Así queda" muestra el texto con lo que se va escribiendo, como hoy, y la vista previa del PDF está siempre en la barra y al pie.', 'It is one very long page; here it is three tabs, one for each document. "This is how it reads" shows the text as one types, as today, and the PDF preview is always in the bar and at the foot.')),
  documents('persuasive', 'persuasive', x('Documentos Prediales: Factura Persuasiva', 'Property Tax Documents: Reminder Invoice'), x('Reúne dos páginas del menú: "Plantilla Factura Persuasiva", que hoy es un solo campo, pasa aquí junto a los textos que esa plantilla usa. Un texto vacío se ve en mayúsculas en su frase.', 'It brings two pages of the menu together: "Reminder Invoice Template", which today is a single field, comes here beside the texts that template uses. An empty text shows in capitals in its sentence.')),
  record({
    ...at, id: 'debug', active: 'debug', actions: "['window', 'duplicate']", height: 760, title: x('Cálculo del Impuesto Predial', 'Property Tax Calculation'),
    about: x('Hoy muestra todas las vigencias una debajo de otra, con bloques JSON. Aquí una fila por vigencia dice si lo guardado coincide con lo que da el cálculo, y al escogerla se ve paso a paso de dónde sale cada valor.', 'Today it shows every year one under the other, with blocks of JSON. Here one row for each year says whether what is saved matches the calculation, and choosing it shows step by step where each amount comes from.'),
    heading: '«Ver Cálculo del Impuesto Predial|View Property Tax Calculation»', identity: (L) => [[L('Cédula catastral', 'Property number'), '010000210040000'], [L('Propietario', 'Owner'), 'Ana María Rojas Peña'], [L('Vigencias calculadas', 'Years worked out'), 3], [L('Con diferencias', 'With differences'), 1, { tone: 'warning' }]],
    body: `<ui-panel title="«Condiciones|Conditions»"><ui-form-grid :columns="3"><ui-date-input v-model="now" label="«Fecha del cálculo|Date of the calculation»"></ui-date-input><ui-date-input v-model="until" label="«Intereses hasta|Interest up to»"></ui-date-input><ui-input v-model="only" label="«Vigencias|Years»" placeholder="«Todas|All»"></ui-input><ui-checkbox v-model="interest" label="«Intereses|Interest»"></ui-checkbox><ui-checkbox v-model="early" label="«Descuento por incentivo|Early payment discount»"></ui-checkbox><ui-checkbox v-model="less" label="«Descuento de interés|Interest discount»"></ui-checkbox></ui-form-grid></ui-panel>
    <ui-table clickable row-key="year" :columns="columns" :rows="years" :current="year" @row-click="year = $event.year"><template #cell-match="{ row }"><ui-status :tone="row.saved === row.total ? 'success' : 'warning'" :label="row.saved === row.total ? '«Coincide|Matches»' : '«Difiere|Differs»'"></ui-status></template></ui-table>
    <ui-panel :title="'«Cómo sale|How it is worked out»: ' + year"><ui-table bare :columns="stepColumns" :rows="steps"></ui-table></ui-panel>`,
    data: (L) => ({ now: '2026-12-27', until: '2026-12-31', only: '', interest: true, early: true, less: true, year: 2025, columns: [col('year', L('Vigencia', 'Year'), FIT), col('state', L('Estado', 'Status')), col('statute', L('Estatuto', 'Statute')), col('days', L('Días de mora', 'Days late'), { format: 'number' }), col('total', L('Calculado', 'Worked out'), MONEY), col('saved', L('Guardado', 'Saved'), MONEY), col('match', L('Resultado', 'Result'), STATE)], years: [{ year: 2026, state: L('Pendiente', 'Pending'), statute: '2026', days: 166, total: 310548, saved: 310548 }, { year: 2025, state: L('Pendiente', 'Pending'), statute: '2022', days: 531, total: 550000, saved: 542000 }, { year: 2024, state: L('Pagada', 'Paid'), statute: '2022', days: 0, total: 480000, saved: 480000 }], stepColumns: [col('id', L('Paso', 'Step'), FIT), col('name', L('Qué se hace', 'What is done')), col('how', L('Con qué', 'With what')), col('value', L('Resultado', 'Result'), MONEY)] }),
    computed: { steps() { const total = this.years.find((row) => row.year === this.year).total; const net = Math.round(total * 0.9); return [{ id: 1, name: L('Impuesto bruto', 'Gross tax'), how: L('Avalúo por 5 por mil', 'Assessment by 5 per thousand'), value: Math.round(net * 1.2) }, { id: 2, name: L('Tope', 'Cap'), how: L('Ley 44 de 1990', 'Law 44 of 1990'), value: net }, { id: 3, name: L('Descuento por incentivo', 'Early payment discount'), how: L('Fuera de plazo', 'Past the date'), value: 0 }, { id: 4, name: L('Intereses', 'Interest'), how: L('Días de mora por la tasa de cada mes', 'Days late by the rate of each month'), value: total - net }, { id: 5, name: 'Total', how: L('2 + 4 − 3', '2 + 4 − 3'), value: total }]; } },
  }),
]);
