// EU parcel duty engine. No page code here, so it can be tested on its own.
// Rules: Regulation (EU) 2026/382 (EUR 3 duty) and 2026/2152 (EUR 2 handling fee). Checked 31 December 2026.
(function (root) {
  const RULES = {
    duty: 3, dutyFrom: '2026-07-01', dutyTo: '2028-06-30', limit: 150,
    fee: 2, feeFrom: '2026-11-01',
    digits: { H7: 6, H6: 8, H1: 10 },
  };
  const EU = 'AT BE BG HR CY CZ DE DK EE ES FI FR GR HU IE IT LT LU LV MC MT NL PL PT RO SE SI SK'.split(' ');

  function parseCSV(text) {
    text = text.replace(/^\uFEFF/, '');
    const first = text.slice(0, text.search(/\r?\n|$/));
    const count = c => first.split(c).length;
    const sep = [',', ';', '\t'].sort((a, b) => count(b) - count(a))[0];
    const rows = []; let row = [], cell = '', quoted = false;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (quoted) {
        if (c === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else quoted = false; } else cell += c;
      } else if (c === '"') quoted = true;
      else if (c === sep) { row.push(cell); cell = ''; }
      else if (c === '\n' || c === '\r') {
        if (c === '\r' && text[i + 1] === '\n') i++;
        row.push(cell); cell = ''; if (row.some(x => x.trim())) rows.push(row); row = [];
      } else cell += c;
    }
    row.push(cell); if (row.some(x => x.trim())) rows.push(row);
    const head = (rows.shift() || []).map(h => h.trim().toLowerCase());
    return { head, rows: rows.map(r => Object.fromEntries(head.map((h, i) => [h, (r[i] || '').trim()]))) };
  }

  const pick = (r, names) => { for (const n of names) if (r[n]) return r[n]; return ''; };
  const num = s => {
    s = String(s || '').replace(/[^\d.,-]/g, '');
    if (/,\d{1,2}$/.test(s)) s = s.replace(/\./g, '').replace(',', '.'); else s = s.replace(/,/g, '');
    return parseFloat(s) || 0;
  };
  // Spreadsheets drop the leading zero of chapters 01 to 09, which leaves an odd number of digits.
  const cleanCode = s => { const d = String(s || '').replace(/\.0$/, '').replace(/\D/g, ''); return d.length < 5 ? '' : d.length % 2 ? '0' + d : d; };

  function readOrders(text) {
    const { head, rows } = parseCSV(text);
    if (!head.includes('name') || !head.includes('lineitem quantity') || !head.includes('shipping country'))
      throw new Error('This is not a Shopify orders export. It needs the columns Name, Lineitem quantity and Shipping Country.');
    const map = new Map();
    for (const r of rows) {
      if (!r.name) continue;
      let o = map.get(r.name);
      if (!o) map.set(r.name, o = { id: r.name, country: '', province: '', currency: '', date: '', subtotal: null, tax: 0, shipping: 0, cancelled: false, lines: [] });
      if (r['shipping country']) { o.country = r['shipping country'].toUpperCase(); o.province = (r['shipping province'] || '').toUpperCase(); }
      if (r.currency) o.currency = r.currency.toUpperCase();
      if (r['created at']) o.date = r['created at'].slice(0, 10);
      if (r.subtotal) { o.subtotal = num(r.subtotal); o.tax = num(r.taxes); o.shipping = num(r.shipping); }
      if (r['cancelled at'] || /voided/i.test(r['financial status'] || '')) o.cancelled = true;
      if (num(r['lineitem quantity']) > 0 && !/^false$/i.test(r['lineitem requires shipping'] || ''))
        o.lines.push({ sku: r['lineitem sku'] || '', name: r['lineitem name'] || 'Unnamed product', qty: num(r['lineitem quantity']), price: num(r['lineitem price']) });
    }
    return [...map.values()];
  }

  function readCodes(text) {
    const { head, rows } = parseCSV(text);
    const HS = ['hs code', 'hs_code', 'hscode', 'harmonized system code', 'tariff code', 'commodity code'];
    const CO = ['coo', 'country of origin', 'origin'], SKU = ['sku', 'variant sku'];
    if (!head.some(h => HS.includes(h))) throw new Error('No HS Code column found. Use the Shopify inventory export, which has SKU, HS Code and COO columns.');
    const out = {};
    let title = '';
    for (const r of rows) {
      title = r.title || title;
      const code = cleanCode(pick(r, HS)); if (!code) continue;
      const v = { code, origin: pick(r, CO).toUpperCase() };
      const sku = pick(r, SKU); if (sku) out['s:' + sku.toLowerCase()] = v;
      const opts = [1, 2, 3].map(i => r[`option${i} value`]).filter(x => x && !/^default title$/i.test(x));
      if (title) out['n:' + (title + (opts.length ? ' - ' + opts.join(' / ') : '')).toLowerCase()] = v;
    }
    return out;
  }

  function check(orders, codes, opt) {
    const form = opt.form || 'H7', depth = RULES.digits[form], rates = { EUR: 1, ...(opt.rates || {}) };
    const res = { orders: [], skipped: { notEU: 0, cancelled: 0, before: 0, noRate: 0, empty: 0 }, currencies: [], missing: {}, short: {}, duty: 0, fee: 0, items: 0, units: 0, perUnit: 0, sales: 0, over: 0 };
    const cur = new Set();
    for (const o of orders) {
      if (!EU.includes(o.country) || (o.country === 'ES' && /^(CE|ML)$/.test(o.province))) { res.skipped.notEU++; continue; }
      if (o.cancelled) { res.skipped.cancelled++; continue; }
      if (!o.lines.length) { res.skipped.empty++; continue; }
      if (o.date && o.date < RULES.dutyFrom) { res.skipped.before++; continue; }
      const c = o.currency || 'EUR'; cur.add(c);
      if (!(rates[c] > 0)) { res.skipped.noRate++; continue; }
      const gross = o.subtotal ?? o.lines.reduce((s, l) => s + l.qty * l.price, 0);
      const vat = opt.vatIncluded && gross + o.shipping > 0 ? o.tax * gross / (gross + o.shipping) : 0;
      const value = Math.round((gross - vat) * rates[c] * 100) / 100;
      const groups = new Map(); let units = 0, unknown = 0;
      for (const l of o.lines) {
        units += l.qty;
        const hit = codes['s:' + l.sku.toLowerCase()] || codes['n:' + l.name.toLowerCase()];
        const id = l.sku || l.name; let key;
        if (hit) {
          key = hit.code.slice(0, depth) + (form === 'H1' ? '|' + hit.origin : '');
          if (hit.code.length < depth) (res.short[id] ||= { name: l.name, code: hit.code, orders: 0 }).orders++;
        } else { key = '?' + id; unknown++; (res.missing[id] ||= { sku: l.sku, name: l.name, orders: 0 }).orders++; }
        groups.set(key, (groups.get(key) || []).concat(l.name));
      }
      const items = groups.size;
      const dutyOn = value <= RULES.limit && (!o.date || o.date <= RULES.dutyTo);
      const feeOn = !o.date || o.date >= RULES.feeFrom;
      const duty = dutyOn ? items * RULES.duty : 0, fee = feeOn ? items * RULES.fee : 0;
      res.orders.push({ id: o.id, country: o.country, date: o.date, value, items, units, unknown, duty, fee, total: duty + fee, share: value ? (duty + fee) / value : 0, over: !dutyOn, groups: [...groups].map(([k, n]) => ({ code: k[0] === '?' ? '' : k.split('|')[0], names: [...new Set(n)] })) });
      res.duty += duty; res.fee += fee; res.items += items; res.units += units; res.sales += value;
      res.perUnit += (dutyOn ? units * RULES.duty : 0) + (feeOn ? units * RULES.fee : 0);
      if (!dutyOn) res.over++;
    }
    res.total = res.duty + res.fee; res.currencies = [...cur].sort();
    res.average = res.orders.length ? res.total / res.orders.length : 0;
    res.orders.sort((a, b) => b.total - a.total || b.share - a.share);
    return res;
  }

  function toCSV(res) {
    // A leading = + - @ would run as a formula when the file is opened in a spreadsheet.
    const q = v => { v = String(v); if (/^[=+\-@\t]/.test(v)) v = "'" + v; return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
    return [['Order', 'Date', 'Country', 'Goods value EUR', 'Customs items', 'Units', 'Duty EUR', 'Handling fee EUR', 'Total EUR', 'Lines without HS code'],
      ...res.orders.map(o => [o.id, o.date, o.country, o.value.toFixed(2), o.items, o.units, o.duty.toFixed(2), o.fee.toFixed(2), o.total.toFixed(2), o.unknown])].map(r => r.map(q).join(',')).join('\n');
  }

  const api = { RULES, parseCSV, cleanCode, readOrders, readCodes, check, toCSV };
  if (typeof module !== 'undefined') module.exports = api; else root.Duty = api;
})(this);
