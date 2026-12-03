// Sample order for the static design draft. Every figure on screen is computed here.
// Sample content to confirm with the client: store, product, address, dates, platform name.
const DATA = (() => {
  const merchant = {
    name: 'Northwind Supply',
    descriptor: 'NORTHWIND*SUPPLY',
    platform: 'Stellars',            // placeholder platform name, confirm
    returnsDays: 30,
  };
  const items = [
    { name: 'Ergonomic task chair', variant: 'Graphite · Mesh back', qty: 2, unitCents: 61700 },
  ];
  const shippingOptions = [
    { id: 'ground', name: 'UPS Ground', eta: 'Arrives Wed, Dec 9', cents: 1200 },
    { id: 'express', name: 'FedEx Express', eta: 'Arrives Mon, Dec 7', cents: 3500 },
  ];
  const selectedShipping = shippingOptions[0];          // cheapest preselected
  const taxRateBp = 825;                                // Austin, TX: 8.25% on goods
  const buyer = {
    first: 'Jane', last: 'Cooper', email: 'jane.cooper@fastmail.com',
    phone: '(512) 555-0142', country: 'US', dial: '+1',
    street: '512 Congress Ave', city: 'Austin', state: 'TX', zip: '78701',
  };
  const card = { number: '4111 1111 1111 1111', brand: 'Visa', expiry: '08 / 28', cvc: '•••' };

  const subtotal = items.reduce((s, i) => s + i.qty * i.unitCents, 0);
  const tax = Math.round(subtotal * taxRateBp / 10000);
  const shipping = selectedShipping.cents;
  const total = subtotal + shipping + tax;

  // Klarna Pay in 4: the first payment carries the rounding remainder.
  const base = Math.floor(total / 4);
  const klarna = { first: total - base * 3, rest: base };

  console.assert(subtotal === 123400, 'subtotal');
  console.assert(tax === 10181, 'tax 8.25% of 1,234.00');
  console.assert(subtotal + shipping + tax === total, 'total adds up');
  console.assert(klarna.first + klarna.rest * 3 === total, 'Klarna split adds up');

  const money = c => '$' + (c / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return { merchant, items, shippingOptions, selectedShipping, taxRateBp, buyer, card,
           subtotal, tax, shipping, total, klarna, money };
})();
