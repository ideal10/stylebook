import { x } from './text.js';

const thirdParties = (L) => [
  { code: '900000001', name: L('Ferretería El Tornillo S.A.S.', 'El Tornillo Hardware'), type: L('Jurídica', 'Company') },
  { code: '1000000001', name: 'Ana María Rojas Peña', type: L('Natural', 'Person') },
  { code: '1000000002', name: 'Carlos Julio Ávila', type: L('Natural', 'Person') },
  { code: '900000002', name: L('Acueducto Rural de Ejemplo', 'Example Rural Water'), type: L('Jurídica', 'Company') },
];

export default [
  {
    component: 'UiInput',
    title: x('Campo de texto', 'Text field'),
    summary: x('Una línea para escribir. La etiqueta, la ayuda y el error vienen incluidos.', 'One line to type in. The label, hint and error are included.'),
    use: [
      x('La etiqueta siempre a la vista. El texto de ejemplo no la reemplaza: desaparece al escribir.', 'The label is always in sight. The placeholder does not replace it: it goes away when typing.'),
      x('El error dice cómo arreglarlo: "Escriba los 10 dígitos", no "Dato inválido".', 'The error says how to fix it: "Type the 10 digits", not "Invalid value".'),
    ],
    examples: [
      {
        id: 'states', title: x('Estados', 'States'),
        template: `<ui-form-grid>
  <ui-input v-model="name" label="«Nombre|Name»" required></ui-input>
  <ui-input v-model="email" type="email" label="«Correo|Email»" hint="«Ahí llega la factura.|The invoice goes there.»"></ui-input>
  <ui-input v-model="phone" label="«Celular|Phone»" error="«Escriba los 10 dígitos.|Type the 10 digits.»"></ui-input>
  <ui-input model-value="2026" label="«Vigencia|Fiscal year»" disabled></ui-input>
  <ui-input model-value="CDP-1204" label="«Consecutivo|Number»" readonly></ui-input>
  <ui-input v-model="code" label="«Código|Code»" maxlength="8" counter></ui-input>
</ui-form-grid>`,
        data: () => ({ name: 'Ana María Rojas', email: '', phone: '31245', code: 'A-12' }),
      },
      {
        id: 'sides', title: x('Con ícono, prefijo o botón', 'With an icon, prefix or button'),
        template: `<ui-form-grid>
  <ui-input v-model="term" type="search" icon="search" label="«Buscar|Search»" placeholder="«Documento o nombre|Document or name»"></ui-input>
  <ui-input v-model="rate" type="number" suffix="%" label="«Tarifa|Rate»"></ui-input>
  <ui-input v-model="secret" type="password" label="«Contraseña|Password»" autocomplete="off"></ui-input>
  <ui-input v-model="site" prefix="https://" class="ui-span-2" label="«Sitio web|Website»"></ui-input>
  <ui-input v-model="term" label="«Con botón|With a button»"><template #after><ui-button variant="primary">«Validar|Check»</ui-button></template></ui-input>
</ui-form-grid>`,
        data: () => ({ term: '', rate: 9.66, secret: 'ideal10', site: 'ideal-10.com' }),
      },
      {
        id: 'sizes', title: x('Tamaños', 'Sizes'),
        template: `<ui-form-grid>
  <ui-input size="sm" label="sm" model-value="«Pequeño|Small»"></ui-input>
  <ui-input label="md" model-value="«Normal|Regular»"></ui-input>
  <ui-input size="lg" label="lg" model-value="«Grande|Large»"></ui-input>
</ui-form-grid>`,
      },
    ],
  },
  {
    component: 'UiTextarea',
    title: x('Texto largo', 'Text area'),
    summary: x('Varias líneas, con contador opcional que avisa sin cortar lo escrito.', 'Several lines, with an optional counter that warns without cutting the text.'),
    examples: [
      {
        id: 'counter', title: x('Con contador', 'With a counter'),
        template: `<ui-textarea v-model="purpose" label="«Objeto|Purpose»" required :max="60" hint="«Como saldrá en el certificado.|As it will read on the certificate.»"></ui-textarea>`,
        data: (L) => ({ purpose: L('Suministro de papelería para las dependencias de la alcaldía durante 2026.', 'Office supplies for every department of the town hall during 2026.') }),
      },
    ],
  },
  {
    component: 'UiSelect',
    title: x('Lista', 'Select'),
    summary: x('Una opción de una lista corta, con el control del navegador.', 'One option from a short list, with the browser’s own control.'),
    use: [x('De cuatro a unas quince opciones conocidas.', 'Four to about fifteen known options.')],
    avoid: [x('Dos o tres opciones: se leen mejor como botones. Listas largas: use el buscador en lista.', 'Two or three options: they read better as buttons. Long lists: use the combobox.')],
    examples: [
      {
        id: 'options', title: x('Opciones y estados', 'Options and states'),
        template: `<ui-form-grid>
  <ui-select v-model="source" label="«Fuente|Source»" placeholder="«Seleccione|Select»" :options="sources" required></ui-select>
  <ui-select v-model="month" label="«Mes|Month»" :options="['01', '02', '03']"></ui-select>
  <ui-select v-model="empty" label="«Banco|Bank»" placeholder="«Seleccione|Select»" :options="sources" error="«Escoja el banco.|Choose the bank.»"></ui-select>
</ui-form-grid>`,
        data: (L) => ({ source: '1.2.1.0.00', month: '02', empty: '', sources: [{ value: '1.2.1.0.00', label: L('Ingresos corrientes', 'Current revenue') }, { value: '1.2.4.3.03', label: L('Propósito general', 'General purpose') }, { value: '1.3.3.1.00', label: L('Superávit (cerrada)', 'Surplus (closed)'), disabled: true }] }),
      },
    ],
  },
  {
    component: 'UiCombobox',
    title: x('Buscador en lista', 'Combobox'),
    summary: x('Una lista en la que se busca, para uno o varios valores. Reemplaza a vue-multiselect.', 'A list to search in, for one or several values. It replaces vue-multiselect.'),
    use: [x('Las palabras van en cualquier orden y sin tildes: "agua potable" encuentra "Potable, Agua".', 'Words go in any order and without accents: "agua potable" finds "Potable, Agua".')],
    examples: [
      {
        id: 'single', title: x('Uno o varios', 'One or several'),
        template: `<ui-form-grid :columns="2">
  <ui-combobox v-model="one" label="«Sector|Sector»" :options="sectors" clearable></ui-combobox>
  <ui-combobox v-model="many" multiple label="«Dependencias|Departments»" :options="departments" clearable></ui-combobox>
</ui-form-grid>
<p class="ui-field__hint" style="margin-top: .5rem">{{ one }} · {{ many }}</p>`,
        data: (L) => ({
          one: 33,
          many: ['hac', 'pla'],
          sectors: [{ value: 22, label: L('Educación', 'Education') }, { value: 19, label: L('Salud y protección social', 'Health and social protection') }, { value: 33, label: L('Cultura', 'Culture') }, { value: 40, label: L('Vivienda, ciudad y territorio', 'Housing and territory'), description: L('Agua potable y saneamiento básico', 'Drinking water and sanitation') }],
          departments: [{ value: 'hac', label: L('Hacienda', 'Finance') }, { value: 'pla', label: L('Planeación', 'Planning') }, { value: 'gob', label: L('Gobierno', 'Government') }, { value: 'obr', label: L('Obras públicas', 'Public works') }, { value: 'des', label: L('Desarrollo social (inactiva)', 'Social development (inactive)'), disabled: true }],
        }),
      },
      {
        id: 'remote', title: x('Buscando en el servidor', 'Searching on the server'),
        note: x('Con `remote`, la página escucha `search` y cambia las opciones.', 'With `remote`, the page listens to `search` and changes the options.'),
        template: `<ui-combobox v-model="value" remote :loading="loading" label="«Rubro|Budget line»" :options="found" @search="search" style="max-width: 26rem"></ui-combobox>`,
        data: (L) => ({ value: null, loading: false, found: [], all: ['2.1.1.01.01.001.01', '2.1.1.01.01.001.02', '2.1.2.02.01.002', '2.3.2.02.02.009'].map((value, index) => ({ value, label: value, description: [L('Sueldo básico', 'Basic salary'), L('Horas extras', 'Overtime'), L('Productos alimenticios', 'Food products'), L('Servicios para la comunidad', 'Community services')][index] })) }),
        methods: {
          search(term) {
            this.loading = true;
            clearTimeout(this.timer);
            this.timer = setTimeout(() => { this.found = this.all.filter((item) => `${item.label} ${item.description}`.toLowerCase().includes(term.toLowerCase())); this.loading = false; }, 500);
          },
        },
      },
    ],
  },
  {
    component: 'UiMoneyInput',
    title: x('Valor en pesos', 'Money field'),
    summary: x('Pone los miles mientras se escribe. El modelo es el número, y vacío es `null`, no cero.', 'Puts the thousands commas in while typing. The model is the number, and empty is `null`, not zero.'),
    examples: [
      {
        id: 'typing', title: x('Mientras se escribe', 'While typing'),
        note: x('El separador lo escoge cada persona: cámbielo arriba. La tecla decimal del teclado numérico siempre pone los decimales.', 'Each person chooses the separator: change it above. The decimal key of the number pad always starts the decimals.'),
        template: `<ui-form-grid>
  <ui-money-input v-model="value" label="«Valor|Amount»" required></ui-money-input>
  <ui-money-input v-model="over" label="«Valor a pagar|Amount to pay»" :error="«'Supera el saldo de ' + money(1200000) + '.'|'It is over the ' + money(1200000) + ' balance.'»"></ui-money-input>
  <ui-money-input :model-value="350000" label="«Saldo|Balance»" disabled></ui-money-input>
</ui-form-grid>
<p class="ui-field__hint" style="margin-top: .5rem">v-model: {{ value === null ? 'null' : value }}</p>`,
        data: () => ({ value: 1500000, over: 1450000 }),
        methods: { money(value) { return this.$ui.formatMoney(value); } },
      },
    ],
  },
  {
    component: 'UiDateInput',
    title: x('Fecha', 'Date field'),
    summary: x('dd/mm/aaaa en cualquier navegador, escrita o escogida en el calendario.', 'dd/mm/yyyy in any browser, typed or picked in the calendar.'),
    use: [
      x('El modelo es siempre `AAAA-MM-DD`, como lo espera el servidor.', 'The model is always `YYYY-MM-DD`, as the server expects.'),
      x('Con `min` y `max` los días que no se permiten no se pueden escoger.', 'With `min` and `max` the days that are not allowed cannot be picked.'),
    ],
    examples: [
      {
        id: 'date', title: x('Fecha y límites', 'Date and limits'),
        template: `<ui-form-grid>
  <ui-date-input v-model="date" label="«Fecha|Date»" required></ui-date-input>
  <ui-date-input v-model="due" min="2026-12-01" max="2026-12-31" label="«Vence|Due»" hint="«Solo diciembre de 2026.|Only December 2026.»"></ui-date-input>
  <ui-date-input v-model="date" label="«Bloqueada|Locked»" disabled></ui-date-input>
</ui-form-grid>
<p class="ui-field__hint" style="margin-top: .5rem">v-model: {{ date || "''" }}</p>`,
        data: () => ({ date: '2026-12-23', due: '2026-12-15' }),
      },
      {
        id: 'quick', title: x('Con Ayer y Hoy', 'With Yesterday and Today'),
        note: x('`quick` los pone al pie del calendario. Sin él no salen. También sirve en `ui-date-range` y `ui-calendar`.', '`quick` puts them at the foot of the calendar. Without it they do not show. It also works in `ui-date-range` and `ui-calendar`.'),
        template: `<ui-form-grid>
  <ui-date-input v-model="date" quick label="«Fecha del recibo|Receipt date»"></ui-date-input>
</ui-form-grid>`,
        data: () => ({ date: '' }),
      },
    ],
  },
  {
    component: 'UiCalendar',
    title: x('Calendario', 'Calendar'),
    summary: x('El mes del campo de fecha, suelto, para una agenda o un filtro siempre visible.', 'The month of the date field on its own, for an agenda or a filter that is always in sight.'),
    examples: [
      {
        id: 'calendar', title: x('Escoger un día', 'Pick a day'),
        note: x('Flechas: día y semana. Re Pág y Av Pág: mes, y con Mayús, año.', 'Arrows: day and week. Page Up and Page Down: month, and with Shift, year.'),
        template: `<ui-calendar :value="date" @choose="date = $event"></ui-calendar>`,
        data: () => ({ date: '2026-12-23' }),
      },
      {
        id: 'quick', title: x('Con Ayer y Hoy', 'With Yesterday and Today'),
        template: `<ui-calendar quick :value="date" @choose="date = $event"></ui-calendar>`,
        data: () => ({ date: '2026-12-23' }),
      },
    ],
  },
  {
    component: 'UiDateRange',
    title: x('Rango de fechas', 'Date range'),
    summary: x('Desde y hasta. Cada fecha limita a la otra.', 'From and to. Each date limits the other.'),
    examples: [
      {
        id: 'range', title: x('Desde y hasta', 'From and to'),
        template: `<ui-date-range v-model="range" label="«Fechas|Dates»" style="max-width: 24rem"></ui-date-range>`,
        data: () => ({ range: { from: '2026-12-01', to: '2026-12-23' } }),
      },
    ],
  },
  {
    component: 'UiCheckbox',
    title: x('Casilla', 'Checkbox'),
    summary: x('Sí o no, o varias opciones de un grupo. Vale al guardar el formulario.', 'Yes or no, or several of a group. It counts when the form is saved.'),
    examples: [
      {
        id: 'checkbox', title: x('Suelta y en grupo', 'Single and in a group'),
        template: `<div style="display: grid; gap: 1rem">
  <ui-checkbox v-model="agrees" label="«Notificar por correo|Notify by email»" description="«Se envía al guardar.|Sent when saving.»"></ui-checkbox>
  <ui-field group for="docs" label="«Documentos|Documents»"><div class="ui-check-group ui-check-group--inline">
    <ui-checkbox v-model="docs" value="rut" label="RUT"></ui-checkbox>
    <ui-checkbox v-model="docs" value="cc" label="«Cédula|ID card»"></ui-checkbox>
    <ui-checkbox v-model="docs" value="old" label="«Certificado antiguo|Old certificate»" disabled></ui-checkbox>
  </div></ui-field>
  <span class="ui-field__hint">{{ agrees }} · {{ docs }}</span>
</div>`,
        data: () => ({ agrees: true, docs: ['rut'] }),
      },
    ],
  },
  {
    component: 'UiSwitch',
    title: x('Interruptor', 'Switch'),
    summary: x('Prende o apaga algo de inmediato, sin guardar.', 'Turns something on or off right away, with no save.'),
    avoid: [x('Un dato de un formulario que se guarda después: use una casilla.', 'A value of a form that is saved later: use a checkbox.'), x('Activo e Inactivo: use `UiStatusToggle`.', 'Active and Inactive: use `UiStatusToggle`.')],
    examples: [
      {
        id: 'switch', title: x('Prendido, apagado y bloqueado', 'On, off and locked'),
        template: `<div style="display: flex; gap: 1.5rem; flex-wrap: wrap">
  <ui-switch v-model="on" label="«Avisar por correo|Notify by email»"></ui-switch>
  <ui-switch v-model="off" label="«Recibe pagos en línea|Takes online payments»"></ui-switch>
  <ui-switch :model-value="true" disabled label="«Obligatorio|Required»"></ui-switch>
</div>`,
        data: () => ({ on: true, off: false }),
      },
    ],
  },
  {
    component: 'UiRadioGroup',
    title: x('Opciones', 'Radio group'),
    summary: x('Una de pocas opciones, todas a la vista y con su explicación.', 'One of a few options, all in sight and explained.'),
    examples: [
      {
        id: 'radio', title: x('En lista y en línea', 'As a list and in a line'),
        template: `<ui-form-grid :columns="2">
  <ui-radio-group v-model="person" label="«Tipo de persona|Kind of person»" inline :options="people"></ui-radio-group>
  <ui-radio-group v-model="payment" label="«Forma de pago|Payment»" required :options="payments"></ui-radio-group>
</ui-form-grid>`,
        data: (L) => ({ person: 'n', payment: 'bank', people: [{ value: 'n', label: L('Natural', 'Person') }, { value: 'j', label: L('Jurídica', 'Company') }], payments: [{ value: 'bank', label: L('Transferencia', 'Bank transfer'), description: L('Llega el mismo día.', 'Arrives the same day.') }, { value: 'check', label: L('Cheque', 'Check'), description: L('Se reclama en tesorería.', 'Picked up at the treasury.') }] }),
      },
    ],
  },
  {
    component: 'UiSegmented',
    title: x('Botones de opción', 'Segmented control'),
    summary: x('De dos a cinco opciones cortas pegadas. Con `count` dicen cuántos hay de cada una.', 'Two to five short options side by side. With `count` they say how many there are of each.'),
    examples: [
      {
        id: 'segmented', title: x('Opciones y estados de una búsqueda', 'Options and the statuses of a search'),
        template: `<div style="display: grid; gap: .75rem">
  <ui-segmented v-model="funds" label="«Situación de fondos|Funds»" :options="[{ value: 'csf', label: 'CSF' }, { value: 'ssf', label: 'SSF' }]" style="max-width: 14rem"></ui-segmented>
  <ui-segmented v-model="status" aria-label="«Estado|Status»" :options="statuses"></ui-segmented>
</div>`,
        data: (L) => ({ funds: 'csf', status: '', statuses: [{ value: '', label: L('Todos', 'All'), count: 128 }, { value: 'S', label: L('Activos', 'Active'), count: 97 }, { value: 'P', label: L('Pendientes', 'Pending'), count: 24 }, { value: 'N', label: L('Anulados', 'Voided'), count: 7 }] }),
      },
    ],
  },
  {
    component: 'UiOptionCards',
    title: x('Tarjetas de opción', 'Option cards'),
    summary: x('La elección que cambia el resto del formulario, con espacio para explicarla.', 'The choice that changes the rest of the form, with room to explain it.'),
    examples: [
      {
        id: 'cards', title: x('Tipo de documento', 'Kind of document'),
        template: `<ui-option-cards v-model="kind" label="«Tipo de RP|Kind of commitment»" :options="kinds"></ui-option-cards>`,
        data: (L) => ({ kind: 'basic', kinds: [{ value: 'basic', label: L('Básico', 'Basic'), description: L('Un tercero y un CDP', 'One party and one certificate'), icon: 'document' }, { value: 'contract', label: L('Contrato', 'Contract'), description: L('Toma los datos del contrato', 'Takes the data of the contract'), icon: 'contract' }, { value: 'payroll', label: L('Nómina', 'Payroll'), description: L('Cerrado este mes', 'Closed this month'), icon: 'users', disabled: true }] }),
      },
    ],
  },
  {
    component: 'UiLookup',
    title: x('Buscador de catálogo', 'Lookup'),
    summary: x('Un valor que se busca en una ventana: un tercero, una cuenta, un predio.', 'A value picked in a search window: a third party, an account, a property.'),
    use: [
      x('Con `items` busca en la página; con `search`, una función que consulta el servidor.', 'With `items` it searches in the page; with `search`, a function that asks the server.'),
      x('Enter escoge el código exacto o la única fila que queda.', 'Enter picks the exact code or the only row left.'),
    ],
    examples: [
      {
        id: 'party', title: x('Tercero', 'Third party'),
        template: `<ui-form-grid :columns="3">
  <ui-lookup v-model="party" label="«Tercero|Third party»" required clearable :columns="columns" :items="parties"></ui-lookup>
  <ui-lookup v-model="none" label="«Supervisor|Supervisor»" :columns="columns" :search="search" error="«Escoja el supervisor.|Choose the supervisor.»"></ui-lookup>
  <ui-lookup :model-value="null" label="«Ordenador|Authorizer»" :columns="columns" disabled></ui-lookup>
</ui-form-grid>`,
        data: (L) => ({
          party: thirdParties(L)[0], none: null, parties: thirdParties(L),
          columns: [{ key: 'code', label: L('Documento', 'Document'), nowrap: true }, { key: 'name', label: L('Nombre', 'Name') }, { key: 'type', label: L('Persona', 'Kind') }],
          search: (term) => new Promise((resolve) => { setTimeout(() => resolve({ rows: thirdParties(L).filter((row) => row.name.toLowerCase().includes(term.toLowerCase()) || row.code.startsWith(term)), total: 4 }), 400); }),
        }),
      },
    ],
  },
  {
    component: 'UiFileInput',
    title: x('Archivos', 'File field'),
    summary: x('Se escogen o se sueltan. Revisa el tipo y el tamaño antes de enviar.', 'Picked or dropped. It checks the type and size before sending.'),
    examples: [
      {
        id: 'files', title: x('Uno y varios', 'One and several'),
        template: `<ui-form-grid :columns="2">
  <ui-file-input v-model="one" label="«Soporte|Attachment»" accept=".pdf" :max-size="5242880"></ui-file-input>
  <ui-file-input v-model="many" multiple label="«Anexos|Annexes»"></ui-file-input>
</ui-form-grid>`,
        data: () => ({ one: { name: 'contrato-1204.pdf', size: 482133, type: 'application/pdf' }, many: [] }),
      },
    ],
  },
  {
    component: 'UiStepper',
    title: x('Número con flechas', 'Stepper'),
    summary: x('El consecutivo de un documento entre el anterior y el siguiente.', 'The number of a document between the previous and the next.'),
    examples: [
      {
        id: 'stepper', title: x('Moverse entre documentos', 'Moving between documents'),
        template: `<ui-stepper v-model="number" :max="1210" label="CDP"></ui-stepper> <span class="ui-field__hint">{{ number }}</span>`,
        data: () => ({ number: 1204 }),
      },
    ],
  },
  {
    component: 'UiField',
    title: x('Marco de un campo', 'Field'),
    summary: x('La etiqueta, la ayuda y el error alrededor de un control que no es de la librería.', 'The label, hint and error around a control that is not from the library.'),
    examples: [
      {
        id: 'own', title: x('Con un control propio', 'With your own control'),
        template: `<ui-field for="color" label="«Color del módulo|Module color»" hint="«Se usa en los gráficos.|Used in the charts.»" style="max-width: 16rem">
  <input id="color" v-model="color" type="color" class="ui-control">
</ui-field>`,
        data: () => ({ color: '#00bc7d' }),
      },
    ],
  },
  {
    component: 'UiFormGrid',
    title: x('Rejilla de campos', 'Form grid'),
    summary: x('Campos en columnas parejas. En el teléfono, uno por fila.', 'Fields in even columns. On a phone, one per row.'),
    examples: [
      {
        id: 'grid', title: x('Columnas y anchos', 'Columns and widths'),
        template: `<ui-form-grid :columns="3">
  <ui-date-input v-model="date" label="«Fecha|Date»" required></ui-date-input>
  <ui-input v-model="who" class="ui-span-2" label="«Solicita|Requested by»" required></ui-input>
  <ui-textarea v-model="what" class="ui-span-full" label="«Objeto|Purpose»"></ui-textarea>
</ui-form-grid>`,
        data: () => ({ date: '2026-12-23', who: '', what: '' }),
      },
    ],
  },
  {
    component: 'UiFormRow',
    title: x('Fila de campos', 'Form row'),
    summary: x('Filtros en una línea que se parte cuando no cabe.', 'Filters in a line that wraps when it does not fit.'),
    examples: [
      {
        id: 'row', title: x('Filtros en línea', 'Filters in a line'),
        template: `<ui-form-row>
  <ui-input v-model="number" label="«Número|Number»"></ui-input>
  <ui-input v-model="text" class="ui-span-2" label="«Tercero u objeto|Party or purpose»"></ui-input>
  <ui-select v-model="year" label="«Vigencia|Year»" :options="[2025, 2026]"></ui-select>
  <ui-button variant="primary">«Buscar|Search»</ui-button>
</ui-form-row>`,
        data: () => ({ number: '', text: '', year: 2026 }),
      },
    ],
  },
];
