// Sample orders for the static draft. Every figure on screen is computed here from the rows.
// Sample content to confirm with the client: stores, products, prices, address, dates, platform name.
const CATALOG = {
  chair:  { name: 'Ergonomic task chair',  variant: 'Graphite · Mesh back',     unitCents: 61700 },
  desk:   { name: 'Standing desk frame',   variant: 'Black · 55 × 28 in',       unitCents: 48900 },
  arm:    { name: 'Dual monitor arm',      variant: 'Matte black',              unitCents: 15900 },
  lamp:   { name: 'LED desk lamp',         variant: 'Warm white',               unitCents: 8900 },
  board:  { name: 'Glass whiteboard',      variant: 'Frosted · 36 × 24 in',     unitCents: 21900 },
  drawer: { name: 'Under-desk drawer',     variant: 'Black · 2 compartments',   unitCents: 7900 },
  stand:  { name: 'Aluminum laptop stand', variant: 'Silver',                   unitCents: 6900 },
  foot:   { name: 'Adjustable footrest',   variant: 'Graphite',                 unitCents: 5900 },
  tray:   { name: 'Under-desk cable tray', variant: 'Black steel',              unitCents: 4500 },
  mat:    { name: 'Felt desk mat',         variant: 'Charcoal · 36 × 17 in',    unitCents: 3900 },
  // Bold: personal merch store (sample items, drawn in code)
  tee:     { name: 'Heavyweight tee “Still holds”', variant: 'Off-black · L',             unitCents: 4200 },
  print:   { name: 'Risograph print “Fields”',      variant: 'A2 · 4 colours · signed',   unitCents: 6500 },
  sticker: { name: 'Sticker pack',                  variant: '8 die-cut · matte',         unitCents: 1200 },
  note:    { name: 'Dot-grid notebook',             variant: 'A5 · 160 pages · orange',   unitCents: 2400 },
  hoodie:  { name: 'Hoodie “Kovtun”',               variant: 'Cobalt · M',                unitCents: 8800 },
  pin:     { name: 'Enamel pin set',                variant: '3 pins · hot orange',       unitCents: 1800 },
  cap:     { name: 'Six-panel cap',                 variant: 'Black · embroidered',       unitCents: 3400 },
  tote:    { name: 'Canvas tote',                   variant: 'Natural · 15 L',            unitCents: 2800 },
  poster:  { name: 'Type specimen poster',          variant: '50 × 70 cm · Anybody',      unitCents: 3900 },
  mug:     { name: 'Enamel mug',                    variant: 'White · 350 ml',            unitCents: 2200 },
};
const ORDERS = {
  '2':  [['chair', 2]],
  '4':  [['chair', 2], ['arm', 1], ['lamp', 1]],
  '11': [['chair', 2], ['desk', 1], ['arm', 1], ['board', 1], ['lamp', 1], ['drawer', 1], ['stand', 1], ['foot', 1], ['tray', 1], ['mat', 1]],
};
const BOLD_ORDERS = {
  '2':  [['tee', 2]],
  '4':  [['tee', 2], ['print', 1], ['sticker', 1]],
  '11': [['tee', 2], ['hoodie', 1], ['print', 1], ['poster', 1], ['note', 1], ['sticker', 1], ['pin', 1], ['cap', 1], ['tote', 1], ['mug', 1]],
};
// Countries the merchant ships to (sample). The phone code and the delivery fields follow the country.
// Sample combined state + local rates for the sample cities; confirm with a tax provider.
const US_TAX = { Texas: { bp: 825, ship: true }, California: { bp: 725, ship: false }, 'New York': { bp: 888, ship: true }, Washington: { bp: 1035, ship: true } };
const COUNTRIES = {
  US: { name: 'United States', dial: '+1', city: 'City', region: { label: 'State', opts: ['California', 'New York', 'Texas', 'Washington'], def: 'Texas', abbr: { California: 'CA', 'New York': 'NY', Texas: 'TX', Washington: 'WA' } },
        postal: { label: 'ZIP code', re: /^\d{5}$/, msg: 'Enter a 5-digit ZIP code', mode: 'numeric', max: 5 }, phoneLen: 10,
        sample: { street: '512 Congress Ave', city: 'Austin', zip: '78701', phone: '(512) 555-0142' } },
  CA: { name: 'Canada', dial: '+1', city: 'City', importVat: { bp: 1300, name: 'GST/HST' }, region: { label: 'Province', opts: ['Alberta', 'British Columbia', 'Ontario', 'Quebec'], def: 'Ontario', abbr: { Alberta: 'AB', 'British Columbia': 'BC', Ontario: 'ON', Quebec: 'QC' } },
        postal: { label: 'Postal code', re: /^[A-Za-z]\d[A-Za-z] ?\d[A-Za-z]\d$/, msg: 'Enter a postal code like M5X 1A9', mode: 'text', max: 7 }, phoneLen: 10,
        sample: { street: '100 King St W', city: 'Toronto', zip: 'M5X 1A9', phone: '(416) 555-0187' } },
  GB: { name: 'United Kingdom', dial: '+44', city: 'Town or city', region: null, importVat: { bp: 2000, name: 'UK import VAT' },
        postal: { label: 'Postcode', re: /^[A-Za-z]{1,2}\d[A-Za-z\d]? ?\d[A-Za-z]{2}$/, msg: 'Enter a postcode like NW1 6XE', mode: 'text', max: 8 }, phoneLen: 0,
        sample: { street: '221B Baker Street', city: 'London', zip: 'NW1 6XE', phone: '020 7946 0018' } },
  DE: { name: 'Germany', dial: '+49', city: 'City', region: null, postalFirst: true, importVat: { bp: 1900, name: 'German import VAT' },
        postal: { label: 'Postal code', re: /^\d{5}$/, msg: 'Enter a 5-digit postal code', mode: 'numeric', max: 5 }, phoneLen: 0,
        sample: { street: 'Unter den Linden 10', city: 'Berlin', zip: '10117', phone: '030 901820' } },
};

// Two merchants on the same platform: the theme proves per-merchant branding (sample stores).
const MERCHANTS = {
  northwind: { name: 'Northwind Supply', descriptor: 'NORTHWIND*SUPPLY', orderPrefix: 'NW', support: { email: 'help@northwindsupply.com', phone: '(512) 555-0199', tel: '+15125550199' } },
  larkspur:  { name: 'Larkspur Office',  descriptor: 'LARKSPUR*OFFICE',  orderPrefix: 'LO', support: { email: 'care@larkspuroffice.com', phone: '(206) 555-0173', tel: '+12065550173' } },
  bold:      { name: 'Kovtun Design Store', descriptor: 'KOVTUNDESIGN*STORE', orderPrefix: 'KD', support: { email: 'store@kovtun.design', phone: '(512) 555-0126', tel: '+15125550126' } },
};

function makeData(orderKey, opts = {}) {
  const known = opts.known !== false;                  // is the delivery address in yet?
  const merchant = { ...MERCHANTS[opts.theme || 'northwind'], platform: 'Stellars', returnsDays: 30, chargeDate: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) };   // the order date
  const worst = !!opts.worst;
  const items = (opts.theme === 'bold' ? BOLD_ORDERS : ORDERS)[orderKey].map(([id, qty]) => {
    const c = CATALOG[id];
    return { id, qty, ...c,
      name: worst ? `${c.name}, commercial grade with extended 12-year warranty and tool-free assembly kit` : c.name,
      variant: worst ? `${c.variant} · Ships in manufacturer packaging · Final sale on custom finishes` : c.variant };
  });
  const country = opts.country || 'US', domestic = country === 'US';
  const shippingOptions = domestic ? [
    { id: 'ground', name: 'UPS Ground', eta: 'Arrives Wed, Dec 9', cents: 1200 },
    { id: 'express', name: 'FedEx Express', eta: 'Arrives Mon, Dec 7', cents: 3500 },
  ] : [
    { id: 'ground', name: 'UPS Worldwide Saver', eta: 'Arrives Tue, Dec 15', cents: 4500 },
    { id: 'express', name: 'DHL Express Worldwide', eta: 'Arrives Wed, Dec 9', cents: 7800 },
  ];
  const selectedShipping = shippingOptions.find(o => o.id === opts.ship) || shippingOptions[0];   // cheapest preselected
  const PROMOS = { NORTHWIND10: { label: 'NORTHWIND10', pct: 10 }, LARKSPUR10: { label: 'LARKSPUR10', pct: 10 }, KOVTUN10: { label: 'KOVTUN10', pct: 10 } };   // sample codes, one per merchant
  const promo = opts.promo ? PROMOS[opts.promo.trim().toUpperCase()] || null : null;
  const st = US_TAX[opts.state] || US_TAX.Texas;        // Austin, TX by default: 8.25%, and Texas taxes delivery too
  const taxRateBp = st.bp, taxShip = st.ship;
  const buyer = worst
    ? { first: 'Maximiliana-Josefina', last: 'Konstantinopoulou-Whitfield', email: 'maximiliana.konstantinopoulou-whitfield@northeastern-regional-hospital.org',
        phone: '(512) 555-0142', country: 'US', dial: '+1', street: '12500 Research Boulevard, Building 4, Suite 1750', city: 'Austin', state: 'TX', zip: '78759' }
    : { first: 'Jane', last: 'Cooper', email: 'jane.cooper@fastmail.com',
        phone: '(512) 555-0142', country: 'US', dial: '+1', street: '512 Congress Ave', city: 'Austin', state: 'TX', zip: '78701' };
  const card = { number: '4111 1111 1111 1111', brand: 'Visa', expiry: '08 / 28', cvc: '123' };

  const units = items.reduce((s, i) => s + i.qty, 0);
  const subtotal = items.reduce((s, i) => s + i.qty * i.unitCents, 0);
  const discount = promo ? Math.round(subtotal * promo.pct / 100) : 0;
  const shipping = known ? selectedShipping.cents : 0;
  const tax = known && domestic ? Math.round((subtotal - discount + (taxShip ? shipping : 0)) * taxRateBp / 10000) : 0;
  const total = subtotal - discount + shipping + tax;
  // Outside the US the carrier collects import VAT or HST on delivery: an estimate, not part of the charge.
  const iv = !domestic && COUNTRIES[country].importVat;
  const importEst = iv && known ? Math.round((subtotal - discount + shipping) * iv.bp / 10000) : 0;
  const importName = iv ? iv.name : '';

  // Klarna Pay in 4: the first payment carries the rounding remainder.
  const base = Math.floor(total / 4);
  const klarna = { first: total - base * 3, rest: base };

  // Pay in 4 range: Klarna allows $35 to $1,500 (sample values, confirm with Klarna); the merchant can narrow it inside that.
  const KLARNA_FLOOR = 3500, KLARNA_CEIL = 150000;
  const cents = (v, d) => { const n = Math.round(parseFloat(v) * 100); return Number.isFinite(n) ? Math.min(KLARNA_CEIL, Math.max(KLARNA_FLOOR, n)) : d; };
  const klarnaMin = cents(opts.klarnaMin, KLARNA_FLOOR), klarnaMax = Math.max(klarnaMin, cents(opts.klarnaMax, KLARNA_CEIL));
  const klarnaOk = domestic && total >= klarnaMin && total <= klarnaMax;   // Pay in 4 here is for US addresses

  console.assert(subtotal - discount + shipping + tax === total, 'total adds up');
  console.assert(klarna.first + klarna.rest * 3 === total, 'Klarna split adds up');
  if (opts.theme !== 'bold' && orderKey === '2' && known && domestic && !promo && selectedShipping.id === 'ground' && st === US_TAX.Texas) console.assert(total === 134880 && tax === 10280, 'sample: $1,348.80, tax $102.80 on $1,246.00');

  const money = c => '$' + (c / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return { country, domestic, merchant, items, units, shippingOptions, selectedShipping, taxRateBp, taxShip, buyer, card, known,
           promo, discount, subtotal, tax, shipping, total, importEst, importName, klarna, klarnaMin, klarnaMax, klarnaFloor: KLARNA_FLOOR, klarnaCeil: KLARNA_CEIL, klarnaOk, money };
}
