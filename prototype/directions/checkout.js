// Static checkout screen, filled state, card selected. One markup for all directions;
// each direction changes tokens and a few signature blocks (body[data-dir]).
(() => {
  const D = DATA, m = D.money, b = D.buyer, dir = document.body.dataset.dir;

  const icon = {
    back: '<path d="M15 6l-6 6 6 6"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 7.6v.1"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
    chevron: '<path d="M7 10l5 5 5-5"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    plus: '<path d="M12 6v12M6 12h12"/>',
    shield: '<path d="M12 3l7 3v5.5c0 4.4-3 8-7 9.5-4-1.5-7-5.1-7-9.5V6l7-3z"/><path d="M9 12l2.2 2.2L15.5 10"/>',
    bank: '<path d="M4 10h16M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3.5 20.5h17M12 3.5l8 4.5H4l8-4.5z"/>',
    card: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10.5h18"/>',
    phone: '<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>',
  };
  const svg = (n, cls = 'ic') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${icon[n]}</svg>`;

  const img = (svgSrc, alt) => `<img class="mark" alt="${alt}" src="data:image/svg+xml,${encodeURIComponent(svgSrc)}">`;
  const marks = {
    visa: img('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 34 22"><rect width="34" height="22" rx="3" fill="#1a1f71"/><text x="17" y="15" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-style="italic" font-size="9.5" fill="#fff">VISA</text></svg>', 'Visa'),
    mc: img('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 34 22"><rect width="34" height="22" rx="3" fill="#111"/><circle cx="14" cy="11" r="6" fill="#eb001b"/><circle cx="20" cy="11" r="6" fill="#f79e1b" fill-opacity=".9"/></svg>', 'Mastercard'),
    amex: img('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 34 22"><rect width="34" height="22" rx="3" fill="#2e77bc"/><text x="17" y="14.5" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="7.5" fill="#fff">AMEX</text></svg>', 'American Express'),
    disc: img('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 34 22"><rect x=".5" y=".5" width="33" height="21" rx="2.5" fill="#fff" stroke="#d4d4d4"/><circle cx="25" cy="11" r="4" fill="#f58220"/><text x="4" y="13.5" font-family="Arial,sans-serif" font-weight="700" font-size="6.2" fill="#111">DISC</text></svg>', 'Discover'),
  };
  const klarnaMark = '<span class="klarna-badge" aria-label="Klarna">Klarna.</span>';

  const apple = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"/></svg>';
  const gLogo = '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"/><path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"/><path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"/><path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"/></svg>';

  const chair = `<svg class="thumb-art" viewBox="0 0 64 64" aria-hidden="true">
    <rect x="18" y="6" width="28" height="26" rx="6" fill="#3a3d42"/>
    <path d="M22 11h20M22 15h20M22 19h20M22 23h20M22 27h20" stroke="#5a5e65" stroke-width="1.2"/>
    <rect x="15" y="33" width="34" height="7" rx="3.5" fill="#2a2c30"/>
    <rect x="30.5" y="40" width="3" height="10" fill="#6b6f76"/>
    <path d="M32 50l-12 5M32 50l12 5M32 50l-6 7M32 50l6 7" stroke="#6b6f76" stroke-width="2.2" stroke-linecap="round"/>
    <circle cx="20" cy="56" r="2" fill="#2a2c30"/><circle cx="44" cy="56" r="2" fill="#2a2c30"/><circle cx="26" cy="58" r="2" fill="#2a2c30"/><circle cx="38" cy="58" r="2" fill="#2a2c30"/>
  </svg>`;

  const field = (id, label, value, o = {}) => `
    <div class="field ${o.cls || ''}">
      <label for="${id}">${label}${o.help ? ` <span class="help">${o.help}</span>` : ''}</label>
      <div class="control ${o.lead ? 'has-lead' : ''} ${o.trail ? 'has-trail' : ''}">
        ${o.lead ? svg(o.lead, 'ic lead') : ''}
        <input id="${id}" name="${id}" value="${value}" ${o.attrs || ''}>
        ${o.trail || ''}
      </div>
      ${o.note ? `<p class="field-note" id="${id}-note">${o.note}</p>` : ''}
    </div>`;

  const leaders = dir.includes('a');
  const line = (label, value, o = {}) => `
    <div class="sum-line ${o.cls || ''}">
      <dt>${label}${o.sub ? `<span class="sub">${o.sub}</span>` : ''}</dt>
      ${leaders ? '<span class="leader" aria-hidden="true"></span>' : ''}
      <dd class="num">${value}</dd>
    </div>`;

  const item = D.items[0];
  const summary = `
    <h2 class="side-title">Order summary</h2>
    <ul class="items">
      ${D.items.map(i => `<li class="item">
        <div class="thumb">${chair}<span class="qty num" aria-label="Quantity ${i.qty}">${i.qty}</span></div>
        <div class="item-text"><span class="item-name">${i.name}</span><span class="item-meta">${i.variant}</span><span class="item-meta num">${i.qty} × ${m(i.unitCents)}</span></div>
        <span class="item-price num">${m(i.qty * i.unitCents)}</span>
      </li>`).join('')}
    </ul>
    <a class="link promo" href="#promo">Add promo code</a>
    <dl class="sum-lines">
      ${line('Subtotal', m(D.subtotal))}
      ${line('Shipping', m(D.shipping), { sub: D.selectedShipping.name })}
      ${line('Tax', m(D.tax), { sub: `Austin, TX · ${(D.taxRateBp / 100).toFixed(2)}%` })}
    </dl>
    <div class="sum-total">
      <span class="total-label">Total</span>
      <span class="total-value num"><span class="cur">USD</span>${m(D.total)}</span>
    </div>
    <p class="klarna-line">or ${m(D.klarna.first)} today, then 3 × ${m(D.klarna.rest)} with ${klarnaMark}</p>
    <ul class="facts">
      <li>${svg('check')}<span>Free returns within ${D.merchant.returnsDays} days · <a class="link" href="#refunds">Refund policy</a></span></li>
      <li>${svg('card')}<span>Appears on your statement as <span class="descriptor">${D.merchant.descriptor}</span></span></li>
    </ul>`;

  const secureFacts = dir.includes('b') ? `
      <ul class="layer-facts">
        <li>${svg('lock')}<span>Card details go straight to the card network. ${D.merchant.name} never sees the full number.</span></li>
        <li>${svg('shield')}<span>Security code and billing ZIP ${b.zip} are checked with your bank.</span></li>
        <li>${svg('phone')}<span>Your bank may ask you to confirm it's you in their app.</span></li>
      </ul>` : '';

  const methods = `
    <div class="methods" role="radiogroup" aria-label="Payment method">
      <div class="method is-selected">
        <div class="method-head">
          <span class="radio" role="radio" aria-checked="true" tabindex="0" aria-label="Card"></span>
          <div class="method-text"><span class="method-name">Card</span><span class="method-hint">Your bank may ask you to confirm it's you</span></div>
          <span class="marks">${marks.visa}${marks.mc}${marks.amex}${marks.disc}</span>
        </div>
        <div class="method-body">
          ${field('cc-number', 'Card number', D.card.number, { attrs: 'inputmode="numeric" autocomplete="cc-number"', trail: `<span class="trail-mark">${marks.visa}</span>`, cls: 'is-valid' })}
          <div class="row-2">
            ${field('cc-exp', 'Expiry date', D.card.expiry, { attrs: 'inputmode="numeric" autocomplete="cc-exp" placeholder="MM / YY"' })}
            ${field('cc-csc', 'Security code', D.card.cvc, { attrs: 'inputmode="numeric" autocomplete="cc-csc"', trail: `<button class="ic-btn" type="button" aria-label="Where to find the security code">${svg('info')}</button>` })}
          </div>
          ${dir.includes('b') ? '' : `<p class="field-note">Billing ZIP ${b.zip} is used to verify the card.</p>`}
        </div>
      </div>
      <div class="method">
        <div class="method-head">
          <span class="radio" role="radio" aria-checked="false" tabindex="-1" aria-label="Bank account"></span>
          <div class="method-text"><span class="method-name">Bank account</span><span class="method-hint">Log in to your bank to link it. Clears in 3–5 business days.</span></div>
          <span class="marks">${svg('bank', 'ic mark-ic')}</span>
        </div>
      </div>
      <div class="method">
        <div class="method-head">
          <span class="radio" role="radio" aria-checked="false" tabindex="-1" aria-label="Klarna"></span>
          <div class="method-text"><span class="method-name">Klarna</span><span class="method-hint">${m(D.klarna.first)} today, then 3 × ${m(D.klarna.rest)}, interest-free. Finish on Klarna.</span></div>
          <span class="marks">${klarnaMark}</span>
        </div>
      </div>
    </div>`;

  document.getElementById('app').innerHTML = `
  <div class="co">
    <header class="co-head">
      <div class="co-head-in">
        <h1 class="brand"><span class="brand-mark" aria-hidden="true"></span>${D.merchant.name}</h1>
        <a class="back link-quiet" href="#store">${svg('back')}Back to store</a>
      </div>
    </header>

    <button class="sumbar" type="button" aria-expanded="false">
      <span>Order summary ${svg('chevron')}</span><span class="sumbar-total num">${m(D.total)}</span>
    </button>

    <div class="co-grid">
      <main class="co-main">
        <section class="express" aria-labelledby="express-title">
          <h2 id="express-title" class="express-title">Express checkout</h2>
          <div class="wallets">
            <button class="wallet w-apple" type="button" aria-label="Pay with Apple Pay">${apple}<span>Pay</span></button>
            <button class="wallet w-google" type="button" aria-label="Pay with Google Pay">${gLogo}<span>Pay</span></button>
            <button class="wallet w-paypal" type="button" aria-label="Pay with PayPal"><span class="pp"><b>Pay</b><i>Pal</i></span></button>
          </div>
          <p class="express-note">Uses the address and card saved in your wallet. No form needed.</p>
          <div class="or"><span>Or pay another way</span></div>
        </section>

        <section class="sec" aria-labelledby="s-info">
          <h2 id="s-info" class="sec-title">Your information</h2>
          <div class="row-2">
            ${field('first', 'First name', b.first, { attrs: 'autocomplete="given-name"' })}
            ${field('last', 'Last name', b.last, { attrs: 'autocomplete="family-name"' })}
          </div>
          ${field('email', 'Email', b.email, { help: 'for your receipt', attrs: 'type="email" autocomplete="email"' })}
          <div class="field">
            <label for="tel">Phone <span class="help">for delivery updates</span></label>
            <div class="control tel">
              <button class="dial" type="button" aria-label="Country code, United States +1">US ${b.dial}${svg('chevron')}</button>
              <input id="tel" type="tel" value="${b.phone}" autocomplete="tel-national">
            </div>
          </div>
        </section>

        <section class="sec" aria-labelledby="s-delivery">
          <h2 id="s-delivery" class="sec-title">Delivery</h2>
          ${field('addr', 'Delivery address', b.street, { lead: 'search', attrs: 'autocomplete="address-line1"' })}
          <a class="link add" href="#apt">${svg('plus')}Add apartment, suite, etc.</a>
          <div class="row-3">
            ${field('city', 'City', b.city, { attrs: 'autocomplete="address-level2"' })}
            <div class="field"><label for="state">State</label><div class="control has-trail select"><input id="state" value="Texas" autocomplete="address-level1">${svg('chevron', 'ic trail')}</div></div>
            ${field('zip', 'ZIP code', b.zip, { attrs: 'inputmode="numeric" autocomplete="postal-code"' })}
          </div>
          <fieldset class="ship">
            <legend class="sub-title">Shipping method</legend>
            ${D.shippingOptions.map(o => `<label class="opt ${o.id === D.selectedShipping.id ? 'is-selected' : ''}">
              <input type="radio" name="ship" ${o.id === D.selectedShipping.id ? 'checked' : ''}>
              <span class="radio" aria-hidden="true"></span>
              <span class="opt-text"><span class="opt-name">${o.name}</span><span class="opt-meta">${o.eta}</span></span>
              <span class="opt-price num">${m(o.cents)}</span>
            </label>`).join('')}
          </fieldset>
          <label class="check"><input type="checkbox" checked><span class="box" aria-hidden="true">${svg('check')}</span>Billing address same as delivery</label>
        </section>

        <section class="sec pay-sec" aria-labelledby="s-pay">
          <div class="layer">
            <div class="layer-head">
              <h2 id="s-pay" class="sec-title">Payment</h2>
              ${dir.includes('b') ? `<span class="layer-tag">${svg('lock')}Encrypted</span>` : ''}
            </div>
            ${methods}
            ${secureFacts}
          </div>
          <button class="pay" type="submit">Pay <span class="num">${m(D.total)}</span></button>
          <p class="pay-note">Appears on your statement as <span class="descriptor">${D.merchant.descriptor}</span>. By paying you agree to ${D.merchant.name}'s <a class="link" href="#terms">terms</a>.</p>
        </section>
      </main>

      <aside class="co-side" aria-label="Order summary">
        <div class="side-in">${summary}</div>
      </aside>
    </div>

    <footer class="co-foot">
      <div class="co-foot-in">
        <nav class="policies" aria-label="Store policies"><a href="#refunds">Refund policy</a><a href="#shipping">Shipping policy</a><a href="#privacy">Privacy policy</a><a href="#terms">Terms of service</a><a href="#contact">Contact ${D.merchant.name}</a></nav>
        <p class="powered">Powered by ${D.merchant.platform}</p>
      </div>
    </footer>
  </div>`;
})();
