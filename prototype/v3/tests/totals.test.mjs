// Order maths: run with `node --test prototype/v2/tests/*.test.mjs`. Loads data.js as the browser does (a plain script).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const ctx = vm.createContext({ console });
vm.runInContext(readFileSync(new URL('../data.js', import.meta.url), 'utf8') + '\nthis.makeData = makeData;', ctx);
const make = (key, o = {}) => ctx.makeData(key, { known: true, country: 'US', state: 'Texas', ...o });

test('2-item order in Texas: $1,348.80 with 8.25% on goods and shipping', () => {
  const d = make('2');
  assert.equal(d.total, 134880);
  assert.equal(d.subtotal - d.discount + d.shipping + d.tax, d.total);
});

test('every order and promo adds up to the cent, and Pay in 4 splits exactly', () => {
  for (const key of ['2', '4', '11']) for (const promo of [undefined, 'NORTHWIND10']) {
    const d = make(key, { promo });
    assert.equal(d.subtotal - d.discount + d.shipping + d.tax, d.total, `${key} ${promo}`);
    assert.equal(d.klarna.first + d.klarna.rest * 3, d.total, `split ${key} ${promo}`);
    assert.ok(d.klarna.first >= d.klarna.rest, 'any extra cent goes on the first payment');
  }
});

test('Pay in 4 is offered only between its limits and only in the US', () => {
  assert.equal(make('11').klarnaOk, false);           // over $1,500
  assert.equal(make('2', { country: 'GB' }).klarnaOk, false);
});

test('promo codes: case-insensitive, unknown codes ignored', () => {
  assert.ok(make('2', { promo: 'northwind10' }).promo);
  assert.equal(make('2', { promo: 'BOGUS' }).promo, null);
});

test('outside the US: no US sales tax, an import estimate instead', () => {
  const d = make('2', { country: 'GB', state: '' });
  assert.equal(d.tax, 0);
  assert.ok(d.importEst > 0);
});
