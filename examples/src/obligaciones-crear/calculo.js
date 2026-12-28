/*
 * What the server answers in `previsualizar`, calculated here so the copy works alone: base,
 * withholdings, net, the net in words and the voucher. Same rules as ObligacionRecorder::settle().
 */
(function (root) {
  const round2 = (number) => Math.round((Number(number) + Number.EPSILON) * 100) / 100;
  const sum = (list, key) => round2(list.reduce((total, item) => total + Number(item[key] || 0), 0));

  const UNITS = ['', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce', 'trece', 'catorce', 'quince', 'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve', 'veinte', 'veintiuno', 'veintidós', 'veintitrés', 'veinticuatro', 'veinticinco', 'veintiséis', 'veintisiete', 'veintiocho', 'veintinueve'];
  const TENS = ['', '', '', 'treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa'];
  const HUNDREDS = ['', 'ciento', 'doscientos', 'trescientos', 'cuatrocientos', 'quinientos', 'seiscientos', 'setecientos', 'ochocientos', 'novecientos'];
  const group = (number) => {
    if (number === 100) return 'cien';
    const rest = number % 100;
    const tens = rest < 30 ? UNITS[rest] : TENS[Math.floor(rest / 10)] + (rest % 10 ? ` y ${UNITS[rest % 10]}` : '');
    return [HUNDREDS[Math.floor(number / 100)], tens].filter(Boolean).join(' ');
  };
  const short = (text) => text.replace(/veintiuno$/, 'veintiún').replace(/uno$/, 'un');
  function whole(number) {
    if (number === 0) return 'cero';
    const thousands = (value) => {
      const high = Math.floor(value / 1000);
      return [high === 1 ? 'mil' : high ? `${short(group(high))} mil` : '', group(value % 1000)].filter(Boolean).join(' ');
    };
    const millions = Math.floor(number / 1e6);
    return [millions === 1 ? 'un millón' : millions ? `${short(thousands(millions))} millones` : '', thousands(number % 1e6)].filter(Boolean).join(' ');
  }
  function inWords(value) {
    const cents = Math.round((value - Math.floor(value)) * 100);
    return `${whole(Math.floor(value))}${cents ? ` con ${whole(cents)} centavos` : ''} PESOS M/CTE`;
  }

  /** order: {rp, date, party, vat, vatAccount, paidBefore, lines: [{line, value, debit, credit}], withholdings: [{id, base, value}], payments: [{order, value}]}; null is what is calculated. */
  function settle(data, order) {
    const catalog = (id) => data.withholdings.find((item) => item.id === id);
    const lines = order.lines.map((item) => ({ ...order.rp.lines.find((line) => line.line === item.line), ...item }));
    const total = sum(lines, 'value');
    const base = round2(total - order.vat + sum(order.payments, 'value') + order.paidBefore);
    const withholdings = order.withholdings.map((item) => {
      const own = catalog(item.id);
      const used = item.base ?? round2(own.on_vat ? order.vat : base);
      return { ...own, base: used, value: item.value ?? Math.round((used * own.percentage) / 100 + 1e-9) };
    });
    const withheld = sum(withholdings, 'value');
    const answer = { error: '', total, base, withheld, net: round2(total - withheld), withholdings, voucher: [] };
    answer.words = inWords(Math.max(answer.net, 0));

    const money = (number) => Number(number).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const broken = withholdings.find((item) => item.refusal);
    const over = lines.find((line) => line.value > line.balance);
    if (order.date < order.rp.date) answer.error = `La fecha no puede ser anterior a la del RP (${order.rp.date.split('-').reverse().join('/')}).`;
    else if (over) answer.error = `El rubro ${over.account} solo tiene $${money(over.balance)} por obligar.`;
    else if (lines.length && order.vat > total) answer.error = 'El IVA no puede ser mayor que el valor de la obligación.';
    else if (lines.length && withheld > total) answer.error = 'Las retenciones no pueden ser mayores que el valor de la obligación.';
    else if (broken && lines.length) answer.error = broken.refusal;
    if (answer.error || !lines.length) return answer;

    const names = Object.fromEntries([...data.accounts.map((item) => [item.account, item.name]), ...Object.entries(data.accountNames)]);
    const write = (account, center, detail, debit, credit) => answer.voucher.push({ account, name: names[account] || '', cost_center: center, detail, debit: round2(debit), credit: round2(credit) });
    const posted = lines.filter((line) => line.posted);
    const postedTotal = sum(posted, 'value');
    /* The VAT is shared by weight; the last line takes the cents left. */
    const share = (value, position) => {
      const part = (index) => round2((value * posted[index].value) / postedTotal);
      return position < posted.length - 1 ? part(position) : round2(value - posted.slice(0, -1).reduce((all, _, index) => all + part(index), 0));
    };
    const pair = (debit, credit, center, detail, value) => {
      if (value > 0) {
        write(debit, center, detail, value, 0);
        write(credit, center, detail, 0, value);
      }
    };
    posted.forEach((line, position) => {
      const vat = order.vatAccount ? share(order.vat, position) : 0;
      pair(line.debit, line.credit, line.cost_center, `Causacion ${line.account_name}`, round2(line.value - vat));
      pair(order.vatAccount, line.credit, line.cost_center, `Iva descontable ${line.account_name}`, vat);
    });
    const [first] = posted;
    if (first) {
      withholdings.filter((item) => item.value > 0).forEach((item) => item.lines.forEach((entry, index) => {
        const value = item.value * entry.share;
        write(entry.account, first.cost_center, `Descuento ${item.code} - ${item.name}`, entry.side === 'debit' ? value : 0, entry.side === 'credit' ? value : 0);
        if (index === 0) write(first.credit, first.cost_center, `Causacion ${first.account_name}`, item.value, 0);
      }));
      /* The server credits the account of the earlier payment, which the page does not show: here, the one of the line. */
      order.payments.forEach((item) => pair(first.debit, first.credit, first.cost_center, `Amortizacion ${first.account_name}`, item.value));
    }
    return answer;
  }

  root.Calculo = { settle, inWords, round2, sum };
})(typeof window === 'undefined' ? globalThis : window);
