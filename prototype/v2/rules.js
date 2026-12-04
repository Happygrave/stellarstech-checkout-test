// Pure rules: no DOM, no state. Loaded before checkout.js as a plain script; tested in tests/rules.test.mjs.

const BRAND = {
  visa: { name: 'Visa', len: 16, cvc: 3, groups: [4, 4, 4, 4] },
  mc:   { name: 'Mastercard', len: 16, cvc: 3, groups: [4, 4, 4, 4] },
  amex: { name: 'American Express', len: 15, cvc: 4, groups: [4, 6, 5] },
  disc: { name: 'Discover', len: 16, cvc: 3, groups: [4, 4, 4, 4] },
};

const digits = v => (v || '').replace(/\D/g, '');

// Brand from the leading digits (IIN ranges).
const brandOf = d => /^3[47]/.test(d) ? 'amex'
  : /^(5[1-5]|2[2-7])/.test(d) ? 'mc'
  : /^(6011|65|64[4-9])/.test(d) ? 'disc'
  : /^4/.test(d) ? 'visa' : '';

// "4242424242424242" with [4, 4, 4, 4] -> "4242 4242 4242 4242"
const groupDigits = (d, g) => {
  const out = []; let i = 0;
  for (const n of g) { if (i >= d.length) break; out.push(d.slice(i, i + n)); i += n; }
  return out.join(' ');
};

// Luhn checksum on a digit string.
const luhn = d => {
  let sum = 0, alt = false;
  for (let i = d.length - 1; i >= 0; i--) {
    let n = +d[i];
    if (alt) { n *= 2; if (n > 9) n -= 9; }
    sum += n; alt = !alt;
  }
  return sum % 10 === 0;
};

// ABA routing number checksum: 3·(d1+d4+d7) + 7·(d2+d5+d8) + (d3+d6+d9) is a multiple of 10.
const abaOk = v => {
  const d = digits(v);
  if (d.length !== 9) return false;
  const n = [...d].map(Number);
  return (3 * (n[0] + n[3] + n[6]) + 7 * (n[1] + n[4] + n[7]) + (n[2] + n[5] + n[8])) % 10 === 0;
};

// Returns the message to show, or '' when the card number is fine.
const cardProblem = v => {
  const d = digits(v), b = BRAND[brandOf(d)];
  if (!b && d.length >= 4) return 'We accept Visa, Mastercard, American Express and Discover';
  if (!b || d.length < b.len) return 'Enter the full card number';
  if (!luhn(d)) return 'This card number isn’t valid. Check the digits';
  return '';
};

// "MM / YY"; a card is valid through the last day of its expiry month.
const expProblem = (v, now = new Date()) => {
  const m = v.match(/^(\d{2}) \/ (\d{2})$/);
  if (!m) return 'Enter the expiry date as MM / YY';
  const mo = +m[1], yr = 2000 + +m[2];
  if (mo < 1 || mo > 12) return 'Enter a month from 01 to 12';
  const y0 = now.getFullYear(), m0 = now.getMonth() + 1;
  if (yr < y0 || (yr === y0 && mo < m0)) return 'This card has expired. Use another card';
  return '';
};
