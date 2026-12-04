// Card and bank rules: run with `node --test prototype/v2/tests/*.test.mjs`. Loads rules.js as the browser does (a plain script).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const ctx = vm.createContext({});
vm.runInContext(readFileSync(new URL('../rules.js', import.meta.url), 'utf8') +
  '\nObject.assign(this, { BRAND, digits, brandOf, groupDigits, luhn, abaOk, cardProblem, expProblem });', ctx);
const { brandOf, groupDigits, luhn, abaOk, cardProblem, expProblem } = ctx;

test('brand from the leading digits', () => {
  assert.equal(brandOf('4242'), 'visa');
  assert.equal(brandOf('5555'), 'mc');
  assert.equal(brandOf('2221'), 'mc');
  assert.equal(brandOf('3782'), 'amex');
  assert.equal(brandOf('6011'), 'disc');
  assert.equal(brandOf('9999'), '');
});

test('digits group by brand: Amex is 4-6-5', () => {
  assert.equal(groupDigits('378282246310005', [4, 6, 5]), '3782 822463 10005');
  assert.equal(groupDigits('42424242', [4, 4, 4, 4]), '4242 4242');
});

test('card numbers: Luhn, length and accepted brands', () => {
  assert.ok(luhn('4242424242424242'));
  assert.ok(!luhn('4242424242424241'));
  assert.equal(cardProblem('4242 4242 4242 4242'), '');
  assert.equal(cardProblem('3782 822463 10005'), '');
  assert.match(cardProblem('4242 4242'), /full card number/);
  assert.match(cardProblem('4242 4242 4242 4241'), /isn’t valid/);
  assert.match(cardProblem('9999 9999'), /We accept/);
});

test('expiry: format, month range, and valid through the end of its month', () => {
  const now = new Date(2026, 11, 4);   // 4 Dec 2026
  assert.match(expProblem('1226', now), /MM \/ YY/);
  assert.match(expProblem('13 / 27', now), /month/);
  assert.equal(expProblem('12 / 26', now), '');
  assert.match(expProblem('11 / 26', now), /expired/);
  assert.equal(expProblem('01 / 27', now), '');
});

test('ABA routing numbers pass the checksum', () => {
  assert.ok(abaOk('021000021'));    // a well-known valid routing number
  assert.ok(abaOk('011000015'));
  assert.ok(!abaOk('021000022'));
  assert.ok(!abaOk('12345'));
});
