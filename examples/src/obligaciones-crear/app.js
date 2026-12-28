/*
 * Tesorería > Pago > Obligaciones > Crear, drawn with the stylebook
 * and with its data in data.js. It follows assets/js/Tesoreria/Pagos/obligaciones.js; what the server
 * calculates is in calculo.js, and nothing is ever sent or saved.
 */
const { settle, round2, sum } = window.Calculo;
const { formatMoney, formatNumber, toast, confirm } = window.Stylebook;
const DATA = window.DATOS;
const HELP = [
  ['Compromiso', 'Elija el RP: trae el tercero, el concepto, los rubros y las retenciones.'],
  ['Valor', 'Escriba cuánto se obliga de cada rubro y el IVA, o 0 si no lleva.'],
  ['Retenciones', 'Revise las que sugiere el destino de compra; si hace falta, ajuste, quite o agregue.'],
  ['Revisar y guardar', 'Revise los datos y el comprobante antes de guardar. Para corregir, haga clic en el paso.'],
];
const REVIEW = HELP.length;
const plural = (count, one, many) => (count ? `${count} ${count === 1 ? one : many}` : '');

const blank = () => ({
  step: 1, farthest: 1, isMissingShown: false, areOthersOpen: false,
  date: DATA.today, rp: null, party: null, concept: '', isAdvance: false, isCommission: false,
  vat: null, isVatDeductible: false, vatAccount: null, paidBefore: null,
  lines: [], withholdings: [], positions: {}, payments: [],
});

Vue.createApp({
  template: '#page',
  data: () => ({
    ...blank(),
    shield: DATA.shield, entity: DATA.entity, menu: DATA.menu, parties: DATA.parties, accounts: DATA.accounts,
    yesNo: [{ value: false, label: 'No' }, { value: true, label: 'Sí' }],
    actions: [{ key: 'new', shortcut: 'Alt+N' }, { key: 'save', shortcut: 'Alt+G' }, { key: 'search', shortcut: 'Alt+B' }, 'window', 'duplicate'],
    rpColumns: [{ key: 'number', label: 'RP', align: 'center' }, { key: 'date', label: 'Fecha', format: 'date' }, { key: 'cdp', label: 'CDP', align: 'center' }, { key: 'third_party_name', label: 'Tercero', secondary: 'third_party' }, { key: 'description', label: 'Objeto', secondary: 'contractText' }, { key: 'value', label: 'Valor', format: 'money' }, { key: 'balance', label: 'Saldo', format: 'money' }],
    lineColumns: [{ key: 'rubro', label: 'Rubro' }, { key: 'balance', label: 'Saldo por obligar', format: 'money' }, { key: 'value', label: 'Valor a obligar', align: 'right', width: '12rem' }],
    paymentColumns: [{ key: 'mark', label: 'Amortizar', align: 'center' }, { key: 'order', label: 'Obligación', align: 'center' }, { key: 'date', label: 'Fecha', format: 'date' }, { key: 'party', label: 'Tercero' }, { key: 'value', label: 'Valor', format: 'money' }, { key: 'available', label: 'Por amortizar', format: 'money' }, { key: 'amortized', label: 'Valor que amortiza', width: '12rem', align: 'right' }],
    withholdingColumns: [{ key: 'name', label: 'Retención' }, { key: 'origin', label: 'Origen', align: 'center' }, { key: 'percentage', label: '%', align: 'center' }, { key: 'base', label: 'Base', align: 'right', width: '12rem' }, { key: 'value', label: 'Valor', align: 'right', width: '12rem' }, { key: 'actions', label: 'Acciones', align: 'center', nowrap: true }],
    voucherColumns: [{ key: 'account', label: 'Cuenta', secondary: 'name' }, { key: 'cost_center', label: 'Centro de costo', align: 'center' }, { key: 'detail', label: 'Detalle' }, { key: 'debit', label: 'Débito', format: 'money' }, { key: 'credit', label: 'Crédito', format: 'money' }],
  }),
  computed: {
    menuItems: () => DATA.menu.flatMap((item) => (item.children ? item.children.map((child) => ({ ...child, module: item.label })) : [{ ...item, module: 'Tesorería' }])),
    longDate() { return this.date ? new Date(`${this.date}T12:00:00`).toLocaleDateString('es-CO', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) : ''; },
    rpsOfYear() { return DATA.rps.filter((rp) => rp.date.slice(0, 4) === this.date.slice(0, 4)).map((rp) => ({ ...rp, code: `RP ${rp.number}`, contractText: rp.contract ? `Contrato ${rp.contract}` : '' })); },
    rpDetails() { return [{ label: 'Fecha del RP', value: this.rp.date, format: 'date' }, { label: 'CDP', value: this.rp.cdp }, ...(this.rp.contract ? [{ label: 'Contrato', value: this.rp.contract }] : []), { label: 'Valor del RP', value: this.rp.value, format: 'money' }, { label: 'Saldo por obligar', value: this.rp.balance, format: 'money' }]; },
    total() { return sum(this.lines, 'value'); },
    left() { return round2((this.rp ? this.rp.balance : 0) - this.total); },
    result() {
      const empty = { error: '', base: 0, withheld: 0, net: 0, words: '', withholdings: [], voucher: [] };
      return this.rp === null ? empty : settle(DATA, {
        rp: this.rp, date: this.date, vat: this.vat || 0, vatAccount: this.vat > 0 && this.isVatDeductible && this.vatAccount ? this.vatAccount.account : '', paidBefore: this.paidBefore || 0,
        lines: this.lines.filter((line) => line.value > 0).map((line) => ({ line: line.line, value: line.value, debit: line.accounts[0].debit, credit: line.accounts[0].credit })),
        withholdings: this.withholdings.map(({ id, base, value }) => ({ id, base, value })),
        payments: this.payments.filter((item) => item.isMarked).map((item) => ({ order: item.order, value: item.amortized || 0 })),
      });
    },
    hasChanges() { return this.rp !== null; },
    hasOthers() { return this.paidBefore > 0 || this.payments.some((item) => item.isMarked); },
    areOthersVisible() { return this.areOthersOpen || this.hasOthers; },
    suggested() { return DATA.withholdings.filter((item) => this.rp && this.rp.withholdings.includes(item.id)); },
    /** The suggested first, also the ones taken out, and then the added; each says where it comes from. */
    withholdingRows() {
      const ids = this.rp ? this.rp.withholdings : [];
      const applied = this.withholdings.map((item) => {
        const isSuggested = ids.includes(item.id);
        const isManual = item.base !== null || item.value !== null;
        const [origin, tone] = isSuggested ? (isManual ? ['Sugerida, ajustada', 'warning'] : ['Sugerida', 'success']) : ['Agregada', 'info'];
        return { id: item.id, item, origin, tone, isSuggested, isManual, isApplied: true };
      });
      const out = this.suggested.filter((item) => !this.withholdings.some((other) => other.id === item.id)).map((item) => ({ id: item.id, item, origin: 'No se aplica', tone: 'danger', isSuggested: true, isManual: false, isApplied: false }));
      const place = (row) => (row.isSuggested ? ids.indexOf(row.id) : ids.length);
      return [...applied, ...out].sort((a, b) => place(a) - place(b));
    },
    changes() {
      const count = (test) => this.withholdingRows.filter(test).length;
      return [plural(count((row) => !row.isSuggested), 'agregada', 'agregadas'), plural(count((row) => row.isSuggested && row.isManual), 'ajustada', 'ajustadas'), plural(count((row) => !row.isApplied), 'que no se aplica', 'que no se aplican')].filter(Boolean);
    },
    available() { return DATA.withholdings.filter((item) => !this.withholdingRows.some((row) => row.id === item.id)).map((item) => ({ value: item.id, label: `${item.code} - ${item.name}${item.percentage ? ` (${item.percentage} %)` : ' (valor fijo)'}` })); },
    withoutValue() {
      const list = this.withholdings.filter((item) => item.percentage <= 0 && !(item.value > 0));
      return list.length ? `Sin valor, porque no tienen porcentaje: ${list.map((item) => `${item.code} - ${item.name}`).join(', ')}. Escríbalo o quítelas.` : '';
    },
    steps() {
      const notes = [
        this.rp ? `RP ${this.rp.number} · ${this.party ? this.party.name : ''}` : 'RP, tercero y concepto',
        this.total > 0 ? this.money(this.total) : 'Rubros e IVA',
        this.rp ? (this.withholdings.length ? `${this.withholdings.length} · ${this.money(this.result.withheld)}` : 'Ninguna') : 'Lo que se descuenta',
        'Comprobante contable',
      ];
      return HELP.map(([label, text], index) => {
        const number = index + 1;
        const isDone = number < REVIEW && number < this.farthest && this.missing(number).length === 0;
        return { label, text, note: notes[index], state: number === this.step ? 'current' : isDone ? 'done' : 'pending' };
      });
    },
    requirements() {
      const valued = this.lines.filter((line) => line.value > 0);
      const list = [[1, 'RP', this.rp === null], [1, 'fecha', this.date === '']];
      if (this.rp !== null) {
        list.push(
          [1, 'tercero', this.party === null], [1, 'concepto', this.concept.trim() === ''],
          [2, 'valor de al menos un rubro', !(this.total > 0)], [2, 'IVA (0 si no lleva)', this.vat === null],
          [2, 'no pasar del saldo de cada rubro', valued.some(this.exceeds)],
          [2, 'separar los rubros CSF y SSF en dos obligaciones', new Set(valued.map((line) => line.medium)).size > 1],
          [2, 'un IVA que no pase del valor de la obligación', this.total > 0 && this.vat > this.total],
          [2, 'cuenta del IVA descontable', this.vat > 0 && this.isVatDeductible && this.vatAccount === null],
          [2, 'valor de cada obligación que se amortiza', this.payments.some((item) => item.isMarked && !(item.amortized > 0))],
          [REVIEW, 'corregir lo que dice el aviso', this.result.error !== ''],
        );
      }
      return list.filter(([, , isMissing]) => isMissing).map(([step, name]) => ({ step, name }));
    },
    missingText() {
      const list = this.isMissingShown ? this.missing(this.step) : [];
      return list.length ? `Falta: ${list.map((item) => item.name).join(', ')}` : '';
    },
    visibleError() { return this.rp === null || this.requirements.some((item) => item.step > this.step && item.step < REVIEW) ? '' : this.result.error; },
    reviewDetails() { return [{ label: 'Fecha', value: this.date, format: 'date' }, { label: 'RP', value: this.rp.number }, { label: 'CDP', value: this.rp.cdp }, ...(this.rp.contract ? [{ label: 'Contrato', value: this.rp.contract }] : []), { label: 'Se le paga a', value: this.party ? `${this.party.name} · ${this.party.code}` : '', wide: true }, { label: 'Concepto', value: this.concept, wide: true }]; },
    footDetails() { return [{ label: 'Obligación', value: this.total, format: 'money' }, { label: 'Retenciones', value: this.result.withheld, format: 'money' }, { label: 'Neto a pagar', value: this.result.net, format: 'money', accent: true }, { label: 'Le queda al RP', key: 'left' }]; },
  },
  watch: {
    /** The number of an RP belongs to a year: with another one it would be another RP. */
    date(now, before) {
      if (this.rp !== null && now !== '' && now.slice(0, 4) !== this.rp.date.slice(0, 4)) {
        Object.assign(this, { rp: null, party: null, concept: '', lines: [], payments: [], withholdings: [] });
        toast.warning(`El RP era de la vigencia ${before.slice(0, 4) || 'anterior'}: elija uno de ${now.slice(0, 4)}.`);
      }
    },
    isAdvance() { this.payments.filter((item) => !this.canAmortize(item)).forEach((item) => Object.assign(item, { isMarked: false, amortized: null })); },
  },
  methods: {
    sum,
    money: (value) => formatMoney(value),
    number: formatNumber,
    missing(step) { return this.requirements.filter((item) => item.step === step); },
    /** Back is always possible; forward, up to the first step that is not complete. */
    goTo(step) {
      let target = Math.min(step, this.step);
      while (target < step && this.missing(target).length === 0) target++;
      if (step > this.step) {
        const open = HELP.findIndex((_, index) => index + 1 < target && this.missing(index + 1).length > 0) + 1;
        if (open > 0) target = open;
      }
      this.isMissingShown = target < step;
      if (target !== this.step) {
        this.step = target;
        this.farthest = Math.max(this.farthest, target);
      }
    },
    chooseRp(row) {
      const rp = DATA.rp[row.number];
      this.rp = { ...rp, code: `RP ${rp.number}` };
      this.farthest = 1;
      this.isMissingShown = false;
      this.party = { code: rp.third_party, name: rp.third_party_name };
      this.concept = rp.description.slice(0, 300);
      this.lines = rp.lines.map((line) => ({ ...line, value: null }));
      this.payments = rp.previous.filter((item) => item.available > 0).map((item) => ({ ...item, party: `${item.third_party} - ${item.third_party_name}`, isMarked: false, amortized: null }));
      this.positions = {};
      this.withholdings = this.suggested.map(this.fresh);
      this.fillBalance();
    },
    /** With and without "situación de fondos" go in different obligations: only the first kind with balance is filled. */
    fillBalance() {
      const medium = this.lines.find((line) => line.balance > 0)?.medium;
      this.lines.forEach((line) => { line.value = line.balance > 0 && line.medium === medium ? line.balance : null; });
    },
    clearLines() { this.lines.forEach((line) => { line.value = null; }); },
    exceeds: (line) => round2((line.value || 0) - line.balance) > 0,
    fresh: (item) => ({ ...item, base: null, value: null, isOpen: false }),
    apply(id) {
      const item = DATA.withholdings.find((other) => other.id === id);
      if (item) this.withholdings.splice(this.positions[id] ?? this.withholdings.length, 0, this.fresh(item));
    },
    removeWithholding(item) {
      const position = this.withholdings.findIndex((other) => other.id === item.id);
      this.positions[item.id] = position;
      this.withholdings.splice(position, 1);
    },
    async backToSuggested() {
      if (await confirm({ title: '¿Volver a las retenciones sugeridas?', message: `Se deshace lo que cambió (${this.changes.join(', ')}) y quedan las del destino de compra, con lo calculado.`, confirmText: 'Sí, volver' })) this.withholdings = this.suggested.map(this.fresh);
    },
    recalculate(item) { Object.assign(item, { base: null, value: null, isOpen: false }); },
    /** What the field shows on its own is not something written by hand. */
    write(item, key, value) { if (value !== this.calculated(item, key) || item[key] !== null) item[key] = value; },
    isAdjusted: (item) => item.isOpen || item.base !== null || item.value !== null || item.percentage <= 0,
    calculated(item, key) { return this.result.withholdings.find((other) => other.id === item.id)?.[key] ?? 0; },
    describe(item) {
      if (item.value !== null) return 'Valor escrito a mano';
      if (item.base !== null) return 'Base escrita a mano';
      return item.percentage <= 0 ? 'Sin porcentaje: escriba el valor' : item.on_vat ? 'Se calcula sobre el IVA' : 'Se calcula sobre la base';
    },
    canAmortize(item) { return !this.isAdvance || item.is_advance; },
    mark(item) { item.isMarked = !item.isMarked; item.amortized = item.isMarked ? item.available : null; },
    async save() {
      if (this.step !== REVIEW) { this.goTo(REVIEW); return; }
      if (this.requirements.length) { toast.warning(`Falta: ${this.requirements.map((item) => item.name).join(', ')}.`); return; }
      if (await confirm({ title: '¿Está seguro de guardar la obligación?', message: this.withoutValue || `Neto a pagar: ${this.money(this.result.net)}.`, confirmText: 'Sí, guardar' })) toast.info('Esta página es de muestra: no se guardó nada.');
    },
    async act(key) {
      if (key === 'save') this.save();
      else if (key === 'window' || key === 'duplicate') window.open(window.location.href);
      else if (key === 'search') this.notHere('Buscar obligaciones');
      else if (!this.hasChanges || await confirm({ title: '¿Empezar una obligación nueva?', message: 'Los cambios sin guardar se pierden.', confirmText: 'Sí, empezar' })) Object.assign(this, blank());
    },
    navigate(item, event) {
      event.preventDefault();
      if (!item.href.endsWith('/obligaciones/crear')) this.notHere(item.label);
    },
    notHere: (name) => { toast.info(`${name}: no está en esta página de muestra.`); },
  },
}).use(window.Stylebook.Stylebook || window.Stylebook.default, { locale: 'es' }).mount('#app');
