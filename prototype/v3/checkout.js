// Checkout v2.4: framed sheet on a merchant-tinted ground, numbered sections, the payment methods
// with their checks, and a sticky order summary whose total sits on one dark card with the
// statement line. Filled state, card selected. A prototype bar switches the sample order size.
(() => {
  const icon = {
    back: '<path d="M15 6l-6 6 6 6"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 7.6v.1"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
    chevron: '<path d="M7 10l5 5 5-5"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    plus: '<path d="M12 6v12M6 12h12"/>',
    truck: '<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
    bank: '<path d="M4 10h16M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3.5 20.5h17M12 3.5l8 4.5H4l8-4.5z"/>',
    shield: '<path d="M12 3l7 3v5.5c0 4.4-3 8-7 9.5-4-1.5-7-5.1-7-9.5V6l7-3z"/>',
    phone: '<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>',
    tag: '<path d="M3.5 12.5V4.5a1 1 0 0 1 1-1h8l8 8-9 9z"/><circle cx="8.5" cy="8.5" r="1.5"/>',
    card: '<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h3"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    sliders: '<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>',
    up: '<path d="M7 14l5-5 5 5"/>',
    grip: '<path d="M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01" stroke-width="2.6" stroke-linecap="round"/>',
    next: '<path d="M9 6l6 6-6 6"/>',
    return: '<path d="M9 14l-4-4 4-4"/><path d="M5 10h9.5a4.5 4.5 0 0 1 0 9H11"/>',
  };
  const svg = (n, cls = 'ic') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${icon[n]}</svg>`;

  // Northwind's mark: a compass needle pointing north.
  const nwMark = (cls) => `<svg class="${cls}" viewBox="0 0 32 32" aria-hidden="true">
    <circle cx="16" cy="16" r="16" fill="currentColor"/>
    <path d="M16 5.5l5.2 13.2L16 16.4l-5.2 2.3z" style="fill:var(--on-brand)"/>
    <path d="M16 16.4l5.2 2.3L16 26.5l-5.2-7.8z" style="fill:var(--on-brand)" fill-opacity=".38"/>
  </svg>`;

  const img = (s, alt) => `<img class="mark" alt="${alt}" src="data:image/svg+xml,${encodeURIComponent(s)}">`;
  const marks = {
    visa: img('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 34 22"><rect width="34" height="22" rx="3" fill="#1a1f71"/><text x="17" y="15" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-style="italic" font-size="9.5" fill="#fff">VISA</text></svg>', 'Visa'),
    mc: img('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 34 22"><rect width="34" height="22" rx="3" fill="#111"/><circle cx="14" cy="11" r="6" fill="#eb001b"/><circle cx="20" cy="11" r="6" fill="#f79e1b" fill-opacity=".9"/></svg>', 'Mastercard'),
    amex: img('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 34 22"><rect width="34" height="22" rx="3" fill="#2e77bc"/><text x="17" y="14.5" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="7.5" fill="#fff">AMEX</text></svg>', 'American Express'),
    disc: img('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 34 22"><rect x=".5" y=".5" width="33" height="21" rx="2.5" fill="#fff" stroke="#d4d4d4"/><circle cx="25" cy="11" r="4" fill="#f58220"/><text x="4" y="13.5" font-family="Arial,sans-serif" font-weight="700" font-size="6.2" fill="#111">DISC</text></svg>', 'Discover'),
  };
  // PayPal wordmark as a logo image (brand colours, so it is not body text).
  const paypal = '<img class="pp" alt="" src="data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 74 22"><text x="0" y="17" font-family="Verdana,Arial,sans-serif" font-style="italic" font-weight="700" font-size="19" letter-spacing="-0.6"><tspan fill="#003087">Pay</tspan><tspan fill="#009cde">Pal</tspan></text></svg>') + '">';
  const klarnaMark = '<span class="klarna-badge" role="img" aria-label="Klarna">Klarna.</span>';
  const apple = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.830-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"/></svg>';
  const gLogo = '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"/><path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"/><path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"/><path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"/></svg>';

  // Product drawings, flat and in one palette (the sample store has no photographs).
  const K = '#2b2f33', K2 = '#3a3f45', K3 = '#5a6067', SL = '#b3bbc1';
  const art = {
    chair: `<svg viewBox="0 0 200 200"><rect x="72" y="14" width="56" height="18" rx="9" fill="${K}"/><rect x="97" y="32" width="6" height="9" fill="#4a4f55"/><rect x="62" y="40" width="76" height="70" rx="18" fill="${K2}"/><g stroke="#4d535a" stroke-width="2"><path d="M70 52h60M66 64h68M66 76h68M70 100h60"/></g><rect x="70" y="86" width="60" height="9" rx="4.5" fill="#24282c"/><rect x="96" y="110" width="8" height="15" fill="#4a4f55"/><rect x="52" y="113" width="5" height="22" fill="${K3}"/><rect x="143" y="113" width="5" height="22" fill="${K3}"/><rect x="42" y="106" width="28" height="8" rx="4" fill="#24282c"/><rect x="130" y="106" width="28" height="8" rx="4" fill="#24282c"/><rect x="48" y="124" width="104" height="19" rx="9.5" fill="${K}"/><rect x="86" y="143" width="28" height="6" rx="2" fill="${K3}"/><rect x="96.5" y="149" width="7" height="13" fill="#9aa1a8"/><rect x="95" y="160" width="10" height="13" rx="1.5" fill="${K}"/><g stroke="${K2}" stroke-width="7" stroke-linecap="round"><path d="M100 174L46 182M100 174L154 182M100 174L70 188M100 174L130 188"/></g></svg>`,
    desk: `<svg viewBox="0 0 64 64"><rect x="6" y="20" width="52" height="5" rx="1.5" fill="${K}"/><rect x="14" y="25" width="5" height="25" fill="${K2}"/><rect x="45" y="25" width="5" height="25" fill="${K2}"/><rect x="15" y="36" width="3" height="14" fill="${K3}"/><rect x="46" y="36" width="3" height="14" fill="${K3}"/><rect x="8" y="50" width="17" height="4" rx="2" fill="${K}"/><rect x="39" y="50" width="17" height="4" rx="2" fill="${K}"/><rect x="19" y="27" width="26" height="3" fill="${K2}"/></svg>`,
    arm: `<svg viewBox="0 0 64 64"><rect x="4" y="10" width="22" height="14" rx="2" fill="${K}"/><rect x="38" y="10" width="22" height="14" rx="2" fill="${K}"/><path d="M32 30L16 25M32 30L48 25" stroke="${K2}" stroke-width="3" stroke-linecap="round"/><rect x="30.5" y="28" width="3" height="24" fill="${K2}"/><rect x="27" y="52" width="10" height="5" rx="1.5" fill="${K}"/></svg>`,
    lamp: `<svg viewBox="0 0 64 64"><rect x="16" y="52" width="22" height="4" rx="2" fill="${K}"/><path d="M27 52L21 33L39 20" stroke="${K2}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M36 15l14 6-3 6-14-6z" fill="${K}"/><circle cx="21" cy="33" r="2.5" fill="${K3}"/></svg>`,
    board: `<svg viewBox="0 0 64 64"><rect x="6" y="14" width="52" height="34" rx="2" fill="#eef2f1" stroke="${SL}" stroke-width="1.5"/><path d="M14 26c6-4 10 3 16-1s8-2 12 1" stroke="${K3}" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M14 34h18" stroke="${K3}" stroke-width="1.6" stroke-linecap="round"/><g fill="${K3}"><circle cx="10" cy="18" r="1.8"/><circle cx="54" cy="18" r="1.8"/><circle cx="10" cy="44" r="1.8"/><circle cx="54" cy="44" r="1.8"/></g></svg>`,
    drawer: `<svg viewBox="0 0 64 64"><rect x="10" y="20" width="44" height="26" rx="2" fill="${K}"/><path d="M10 33h44" stroke="#4a5057" stroke-width="1.5"/><rect x="27" y="25" width="10" height="2.5" rx="1.25" fill="${K3}"/><rect x="27" y="38" width="10" height="2.5" rx="1.25" fill="${K3}"/></svg>`,
    stand: `<svg viewBox="0 0 64 64"><rect x="14" y="10" width="36" height="24" rx="2" fill="${K}"/><rect x="16.5" y="12.5" width="31" height="19" rx="1" fill="#3d444b"/><rect x="10" y="34" width="44" height="3" rx="1.5" fill="#8f979e"/><path d="M22 37l3 14M42 37l-3 14" stroke="${SL}" stroke-width="3" stroke-linecap="round"/><rect x="18" y="51" width="28" height="3" rx="1.5" fill="${SL}"/></svg>`,
    foot: `<svg viewBox="0 0 64 64"><path d="M8 36L54 26l2 4L10 40z" fill="${K}"/><rect x="18" y="38" width="3" height="14" fill="${K3}"/><rect x="43" y="31" width="3" height="21" fill="${K3}"/><rect x="12" y="52" width="40" height="3" rx="1.5" fill="${K2}"/></svg>`,
    tray: `<svg viewBox="0 0 64 64"><path d="M8 22v10a4 4 0 0 0 4 4h40a4 4 0 0 0 4-4V22" stroke="${K}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M18 34c3 7 4 13 2 20M27 34c1 7-1 13-4 20M44 34c-1 6 2 12 6 18" stroke="${K3}" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`,
    mat: `<svg viewBox="0 0 64 64"><path d="M6 42L18 22h40L46 42z" fill="${K2}"/><path d="M11 39l9.5-14h32.5l-9.5 14z" fill="none" stroke="#4d535a" stroke-width="1"/></svg>`,
    // Bold: the portfolio's colour fields as merch (cobalt, sun, berry, teal, hot orange on off-black)
    tee: `<svg viewBox="0 0 64 64"><path d="M22 10l-14 7 5 11 6-3v29h26V25l6 3 5-11-14-7c-1 4-5 7-10 7s-9-3-10-7z" fill="#1c1c1c" stroke="#3a3a3a"/><rect x="25" y="27" width="14" height="10" fill="#FF6A3D"/><path d="M28 33h8" stroke="#0A0A0A" stroke-width="2"/></svg>`,
    print: `<svg viewBox="0 0 64 64"><rect x="12" y="6" width="40" height="52" fill="#F3F1EA"/><rect x="16" y="10" width="32" height="15" fill="#2743E0"/><rect x="16" y="25" width="16" height="15" fill="#FFC42E"/><rect x="32" y="25" width="16" height="15" fill="#B5134B"/><rect x="16" y="40" width="32" height="10" fill="#0D7868"/></svg>`,
    sticker: `<svg viewBox="0 0 64 64"><circle cx="24" cy="26" r="13" fill="#FFC42E"/><rect x="32" y="16" width="20" height="20" rx="4" fill="#2743E0" transform="rotate(12 42 26)"/><path d="M14 44l12-4 4 12-12 4z" fill="#B5134B"/><circle cx="44" cy="46" r="9" fill="#FF6A3D"/></svg>`,
    note: `<svg viewBox="0 0 64 64"><rect x="15" y="8" width="34" height="48" rx="3" fill="#FF6A3D"/><rect x="15" y="8" width="6" height="48" fill="#C43D0A"/><g fill="#0A0A0A" opacity=".35"><circle cx="28" cy="20" r="1.2"/><circle cx="34" cy="20" r="1.2"/><circle cx="40" cy="20" r="1.2"/><circle cx="28" cy="26" r="1.2"/><circle cx="34" cy="26" r="1.2"/><circle cx="40" cy="26" r="1.2"/></g></svg>`,
    hoodie: `<svg viewBox="0 0 64 64"><path d="M24 9c2-3 14-3 16 0l12 8 4 25-7 2-3-16v26H18V28l-3 16-7-2 4-25z" fill="#2743E0"/><path d="M26 10c2 7 10 7 12 0" stroke="#FFFFFF" stroke-width="2" fill="none"/><rect x="24" y="40" width="16" height="8" rx="2" fill="#1d33b0"/></svg>`,
    pin: `<svg viewBox="0 0 64 64"><circle cx="20" cy="24" r="10" fill="#FF6A3D" stroke="#C43D0A" stroke-width="2"/><rect x="34" y="14" width="18" height="18" rx="3" fill="#0D7868" stroke="#095a4e" stroke-width="2"/><path d="M26 42l8 14 8-14z" fill="#FFC42E" stroke="#c99410" stroke-width="2"/></svg>`,
    cap: `<svg viewBox="0 0 64 64"><path d="M12 38c0-14 9-22 20-22s20 8 20 22z" fill="#1c1c1c" stroke="#3a3a3a"/><path d="M8 38h48c0 4-4 6-10 6H18c-6 0-10-2-10-6z" fill="#2a2a2a"/><rect x="26" y="26" width="12" height="6" fill="#FF6A3D"/></svg>`,
    tote: `<svg viewBox="0 0 64 64"><path d="M24 20c0-8 16-8 16 0" stroke="#d8d2c2" stroke-width="3" fill="none"/><rect x="14" y="20" width="36" height="36" fill="#EAE4D4"/><rect x="20" y="30" width="24" height="8" fill="#B5134B"/><rect x="20" y="40" width="16" height="4" fill="#0A0A0A"/></svg>`,
    poster: `<svg viewBox="0 0 64 64"><rect x="14" y="6" width="36" height="52" fill="#0A0A0A" stroke="#3a3a3a"/><text x="32" y="38" text-anchor="middle" font-family="Anybody,Arial Black,sans-serif" font-weight="900" font-size="22" fill="#FF6A3D">Aa</text><rect x="19" y="46" width="26" height="2" fill="#F3F1EA"/></svg>`,
    mug: `<svg viewBox="0 0 64 64"><path d="M44 26h4a7 7 0 0 1 0 14h-4" stroke="#F3F1EA" stroke-width="4" fill="none"/><path d="M14 18h30v28a6 6 0 0 1-6 6H20a6 6 0 0 1-6-6z" fill="#F3F1EA"/><path d="M14 18h30" stroke="#0A0A0A" stroke-width="2"/><rect x="20" y="28" width="18" height="10" fill="#2743E0"/></svg>`,
  };
  const thumb = (id, cls = 'thumb') => `<span class="${cls}" aria-hidden="true">${art[id].replace('<svg ', '<svg class="thumb-art" width="40" height="40" ')}</span>`;

  // Typed values go back into the markup on every render: escape them so a quote or < can't break the page.
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

  /** Field: label above, one control, optional lead icon and trailing slot; error text is added by showError().
   *  @param {string} id  input id and name  @param {string} label  visible label (may hold a .help span)
   *  @param {string} value  current value (escaped here)  @param {{lead?:string, trail?:string, help?:string, attrs?:string}} o */
  const field = (id, label, value, o = {}) => `
    <div class="field">
      <label for="${id}">${label}${o.help ? ` <span class="help">${o.help}</span>` : ''}</label>
      <div class="control ${o.lead ? 'has-lead' : ''}">
        ${o.lead ? svg(o.lead, 'ic lead') : ''}
        <input id="${id}" name="${id}" value="${esc(value)}" ${o.attrs || ''}>
        ${o.trail || ''}${o.trail ? '' : `<span class="ok" aria-hidden="true">${svg('check')}</span>`}
      </div>
    </div>`;

  const secHead = (no, id, title, done) => `
    <header class="sec-head">
      <span class="sec-no num ${done ? 'is-done' : ''}">${done ? svg('check') : no}</span>
      <h2 id="${id}">${title}</h2>
      ${done ? '<span class="sec-state">Complete</span>' : ''}
    </header>`;

  const line = (label, value, sub) => `
    <div class="sum-line" data-k="l-${label}">
      <dt>${label}${sub ? `<span class="sub">${sub}</span>` : ''}</dt>
      <span class="leader" aria-hidden="true"></span>
      <dd class="num">${value}</dd>
    </div>`;

  const VISIBLE = 3;   // rows shown before "Show all"; keeps the sticky summary inside one screen
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;

  // ---------- motion ----------
  // Motion only explains a change. It never decorates.
  //   continuity  every render runs as a View Transition: blocks that stay glide and resize to their
  //               new place, blocks that arrive fade in where they land, blocks that leave fade where
  //               they were, and containers clip their content while they grow or shrink. Nothing jumps.
  //               One critically damped curve (Apple's default spring: damping 1, response .4 s) moves
  //               everything, so the page settles without bounce.
  //   money       changed figures roll digit by digit, up when they grow and down when they shrink.
  //   status      the Pay button closes into a spinner, opens into a check, and that check travels
  //               to the confirmation.
  // Keyboard repeats (arrowing through radios) stay instant. Reduced motion keeps short cross-fades only.
  const RM = window.matchMedia('(prefers-reduced-motion: reduce)');
  const EASE = 'cubic-bezier(0.23, 1, 0.32, 1)';          // strong ease-out: answering
  const SMOOTH = 'linear(0, 0.06 5%, 0.186 10%, 0.329 15%, 0.465 20%, 0.584 25%, 0.682 30%, 0.76 35%, 0.821 40%, 0.903 50%, 0.949 60%, 0.973 70%, 0.986 80%, 0.993 90%, 1)';
  const SPRING = 'linear(0, 0.013, 0.05 2.2%, 0.2 4.6%, 0.55 9.6%, 0.8 14.2%, 0.95 19%, 1.02 24%, 1.035 28.5%, 1.03 33%, 1.012 41%, 1 52%, 0.998 64%, 1)';
  const T = { quick: 180, base: 240, layout: 420, roll: 340, spring: 520, success: 760 };
  const fxQueue = [];
  const fx = fn => fxQueue.push(fn);
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  let lastPointer = 0, lastXY = null;
  document.addEventListener('pointerdown', e => { lastPointer = performance.now(); lastXY = [e.clientX, e.clientY]; }, true);
  // Where the setup button floats over the form (narrow screens), it steps aside while you read down and returns when you scroll back up.
  let lastY = 0;
  addEventListener('scroll', () => { const y = scrollY, t = document.querySelector('.dev-tab'); if (t) t.classList.toggle('is-tucked', innerWidth >= 600 && innerWidth < 1200 && y > lastY + 2 && y > 120); if (Math.abs(y - lastY) > 2) lastY = y; }, { passive: true });
  const byPointer = () => performance.now() - lastPointer < 800;

  const anim = (el, frames, o = {}) => {
    if (!el || !el.animate) return null;
    if (RM.matches) {
      if (o.motionOnly) return null;
      frames = frames.map(({ transform, filter, clipPath, ...rest }) => rest);
      if (frames.every(f => !('opacity' in f) && !('backgroundColor' in f))) return null;
      o = { ...o, duration: Math.min(o.duration || 200, 200), easing: 'ease' };
    }
    return el.animate(frames, { duration: 200, easing: EASE, ...o });
  };
  // A completion mark lands (step done, card number valid): the one place a small overshoot is earned.
  const pop = (el, o) => anim(el, [{ opacity: 0, transform: 'scale(.6)' }, { opacity: 1, transform: 'none' }], { duration: T.spring, easing: SPRING, ...o });
  const shake = (el, o) => anim(el, [{ transform: 'none' }, { transform: 'translateX(-6px)' }, { transform: 'translateX(5px)' }, { transform: 'translateX(-3px)' }, { transform: 'translateX(2px)' }, { transform: 'none' }], { duration: 360, easing: 'ease-in-out', motionOnly: true, ...o });
  // Money that appears (a saving) counts up once, so the buyer sees it arrive. Reduced motion: it's just there.
  const countUp = (el, a, b, fmt, ms = 720) => {
    if (!el || RM.matches) return;
    const t0 = performance.now();
    const step = now => { const k = Math.min(1, (now - t0) / ms), e = 1 - Math.pow(1 - k, 3); el.textContent = fmt(Math.round(a + (b - a) * e)); if (k < 1 && el.isConnected) requestAnimationFrame(step); };
    el.textContent = fmt(a); requestAnimationFrame(step);
  };
  // A field the buyer filled in and left, and that checks out, gets a small mark. Pre-filled fields stay quiet.
  const dirty = new Set(), valid = new Set();
  const setValid = (id, on, quiet) => {
    const el = document.getElementById(id), fl = el && el.closest('.field'), ok = fl && fl.querySelector('.ok');
    if (!ok) { if (!on) valid.delete(id); return; }
    if (on) valid.add(id); else valid.delete(id);
    if (on === fl.classList.contains('is-valid')) return;
    fl.classList.toggle('is-valid', on);
    if (on && !quiet) { anim(ok, [{ opacity: 0, transform: 'scale(.6)' }, { opacity: 1, transform: 'none' }], { duration: T.spring, easing: SPRING }); drawCheck(ok.querySelector('svg'), { delay: 80 }); }
  };
  const drawCheck = (svgEl, o) => { const p = svgEl && svgEl.querySelector('path'); if (!p || RM.matches) return; p.setAttribute('pathLength', '1'); p.style.strokeDasharray = '1'; p.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 360, easing: 'ease-in-out', fill: 'backwards', ...o }); };

  // Selection controls answer the press they were given. CSS shrinks the control while the pointer
  // is down; after render the fresh control springs back from that size, a tick draws itself, a radio
  // dot grows from its ring and the one it replaced shrinks back to a ring.
  const PRESSED = 'scale(.94)';
  const tick = (sel, prev) => {
    const input = $(sel), ind = input && input.nextElementSibling; if (!ind) return;
    if (ind.matches('.box')) {
      anim(ind, [{ transform: PRESSED }, { transform: 'none' }], { duration: T.spring, easing: SPRING, motionOnly: true });
      if (input.checked) { anim(ind, [{ backgroundColor: 'var(--sheet)', borderColor: 'var(--control)' }, {}], { duration: T.quick, easing: 'ease' }); drawCheck(ind.querySelector('svg'), { duration: 260 }); }
    } else if (ind.matches('.radio')) {
      anim(ind, [{ transform: PRESSED, borderWidth: '2px' }, { transform: 'none', borderWidth: '6px' }], { duration: T.spring, easing: SPRING });
      const was = prev && $(`input[name="${input.name}"][value="${prev}"] + .radio`);
      if (was && was !== ind) anim(was, [{ borderWidth: '6px', borderColor: 'var(--brand)' }, {}], { duration: T.base, easing: SMOOTH });
    }
  };

  // Content added or removed between renders (an inline error) opens and closes its own height,
  // so the fields below slide instead of jumping.
  const grow = el => {
    if (!el || RM.matches) return;
    el.getAnimations().forEach(a => a.cancel());
    const cs = getComputedStyle(el), h = el.offsetHeight;
    el.animate([{ height: '0px', marginTop: '0px', opacity: 0 }, { height: h + 'px', marginTop: cs.marginTop, opacity: 1 }], { duration: T.layout, easing: SMOOTH }).onfinish = () => { el.style.overflow = ''; };
  };
  const shrink = (el, done) => {
    if (!el || RM.matches) return done();
    el.getAnimations().forEach(a => { a.onfinish = a.oncancel = null; a.cancel(); });
    const cs = getComputedStyle(el);
    el.style.overflow = 'visible clip';
    const a = el.animate([{ height: el.offsetHeight + 'px', marginTop: cs.marginTop, opacity: 1 }, { height: '0px', marginTop: '0px', opacity: 0 }], { duration: T.base + 60, easing: SMOOTH, fill: 'forwards' });
    a.onfinish = a.oncancel = done;
  };

  // Layout motion. Every state change re-renders the page; render() notes where each block was, and
  // after the new page is in place:
  //   stays    blocks that stayed glide from where they were (FLIP, transform only), fields and wallets
  //            that changed width resize, and selection surfaces tween their colour
  //   arrives  a block that arrives in a column opens its own space, then fades in once the space is there;
  //            in a row (a wallet) it fades and settles into the slot the others leave for it
  //   leaves   the old block is kept for the move: its space closes while it fades; in a row it fades out
  //   copy     wording that changed fades in; money rolls (see roll)
  // All of it runs on the live page: no snapshots, so text stays sharp, nothing is cropped, and every click
  // lands on the real control. One critically damped curve moves everything, so nothing bounces.
  const D_MOVE = 440;
  const span = h => Math.round(Math.min(D_MOVE, 240 + h * .5));   // short opens are quick, tall ones take the full move
  const TRACK = ['.co', '.co-head-in > *', '.dev', '.dev-scrim', '.dev-tab', '.ds-group', '.ds-group > *', '.ds-methods > li', '.ds-track', '.ds-knob',
    '.ds-pill', '.ds-radio', '.ds-seg span', '.ds-chips button',
    '.sumbar', '.sum-panel', '.sum-panel > *', '.co-grid', '.sheet', '.side-in', '.side-in > *', '.items > li', '.sum-line', '.due > *', '.stmt-row > *',
    '#checkout > *', '.express > *', '.wallet', '.sec-head > *', '.sec-body > *', '.group > *', '.row-2 > *', '.row-3 > *', '.opts > *',
    '.methods > .method', '.method-head', '.method-body', '.method-body > *', '.checks li', '.billing > *', '.pay-group > *', '.placed > *',
    '.co-foot', '.dialog-back', '.dialog', '.dialog > *', '.dialog-actions > *'].join(',');
  const RESIZE = '.wallet, .ds-pill, .field';   // leaves only: a container that resized would move its children twice
  const COLOR = '.ds-track, .ds-radio, .ds-chips button, .ds-seg span, .opt, .method, .pay';
  const SWAPT = '.stmt-title, .stmt-text, .due-break, .pay-note, .total-label, .sumbar-label, .sec-state, .ds-where, .method-hint, .side-count, .pay > span:not(.spin), .dialog-title, .dialog-text, .more span';
  const ownKey = el => el.dataset.k || el.dataset.vt || el.id || el.dataset.sec
    || (el.matches('.method') && 'm-' + ((el.querySelector('input[name=pay]') || {}).value || el.querySelector('.method-name').textContent))
    || (el.matches('.wallet') && 'w-' + el.dataset.id)
    || (el.matches('.ds-methods > li') && 'ds-' + el.querySelector('[data-cfg-on]').dataset.cfgOn)
    || (el.matches('.field') && el.querySelector('input[id], select[id]') && 'f-' + el.querySelector('input[id], select[id]').id)
    || (el.matches('.opt, .ds-radio') && 'o-' + el.querySelector('input').name + '-' + el.querySelector('input').value)
    || (el.matches('.ds-chips button') && 'p-' + el.dataset.preset)
    || '';
  const tag = el => el.classList[0] || el.tagName.toLowerCase();

  // Where every tracked block is now, under a key that survives re-rendering.
  function measure() {
    const map = new Map(), keys = new Map(), texts = new Map();
    $$(TRACK).forEach(el => {
      if (el.closest('.is-ghost')) return;
      const r = el.getBoundingClientRect(); if (!r.width && !r.height) return;
      let p = el.parentElement; while (p && !keys.has(p)) p = p.parentElement;
      const pk = p ? keys.get(p) : '';
      let k = ownKey(el);
      if (!k) { const c = tag(el), sibs = [...el.parentElement.children].filter(n => tag(n) === c); k = pk + '/' + c + (sibs.length > 1 ? sibs.indexOf(el) : ''); }
      while (map.has(k)) k += '+';
      keys.set(el, k);
      const cs = getComputedStyle(el);
      map.set(k, { k, el, r, pk, fixed: cs.position === 'fixed' || cs.position === 'absolute', mt: cs.marginTop, mb: cs.marginBottom,
        busy: el.getAnimations().some(a => a.playState === 'running'),
        c: el.matches(COLOR) ? [cs.backgroundColor, cs.borderTopColor, cs.color] : null });
    });
    $$(SWAPT).forEach(el => {
      if (el.closest('.is-ghost')) return;
      let p = el.parentElement; while (p && !keys.has(p)) p = p.parentElement;
      let k = (p ? keys.get(p) : '') + '|' + tag(el); while (texts.has(k)) k += '+';
      texts.set(k, [el, el.textContent]);
    });
    return { map, keys, texts, sy: window.scrollY };
  }

  const flowOf = p => {
    const cs = getComputedStyle(p), d = cs.display;
    if (d.endsWith('flex')) return cs.flexDirection.startsWith('column') ? 'col' : 'row';
    if (d.endsWith('grid')) return cs.gridTemplateColumns.trim().split(/\s+/).length > 1 ? 'row' : 'col';
    return d.startsWith('inline') ? 'row' : 'col';
  };
  const gapOf = p => { const g = parseFloat(getComputedStyle(p).rowGap); return isNaN(g) ? 0 : g; };
  const inFlow = el => el && !el.classList.contains('is-ghost') && el.offsetParent !== null && !/fixed|absolute/.test(getComputedStyle(el).position);
  // A ghost is the old node, disarmed: no ids or names to collide with the live form, no focus, no clicks.
  const disarm = el => {
    [el, ...el.querySelectorAll('[id], [name], [for], [required], [data-act], [data-k]')].forEach(n => ['id', 'name', 'for', 'required', 'data-act', 'data-k', 'aria-controls'].forEach(a => n.removeAttribute(a)));
    el.inert = true; el.setAttribute('aria-hidden', 'true');
    el.getAnimations({ subtree: true }).forEach(a => a.cancel());
  };

  // Panel and windows have their own way in and out.
  const isPhone = () => window.innerWidth < 600;
  const DARK = matchMedia('(prefers-color-scheme: dark)');   // followed when the merchant picks System
  DARK.addEventListener('change', () => { if (S.cfg.mode === 'system') render(); });
  const buzz = p => { try { if (!RM.matches && navigator.vibrate && navigator.userActivation?.hasBeenActive) navigator.vibrate(p); } catch (err) {} };
  const ENTER = {
    dev: el => anim(el, [{ transform: 'translateX(-100%)' }, { transform: 'none' }], { duration: D_MOVE, easing: SMOOTH, motionOnly: true }),
    'dev-scrim': el => anim(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 300, easing: 'ease' }),
    'dev-tab': el => anim(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 200, delay: 200, easing: 'ease', fill: 'backwards' }),
    'dlg-back': el => {
      anim(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 240, easing: 'ease' });
      const d = el.querySelector('.dialog');
      if (isPhone()) anim(d, [{ transform: 'translateY(100%)' }, { transform: 'none' }], { duration: 460, easing: SMOOTH, motionOnly: true });
      else { anim(d, [{ opacity: 0, transform: 'translateY(10px) scale(.96)' }, { opacity: 1, transform: 'none' }], { duration: 380, easing: SMOOTH }); }
    },
  };
  const EXIT = {
    dev: el => anim(el, [{ transform: 'none' }, { transform: 'translateX(-100%)' }], { duration: 360, easing: SMOOTH, fill: 'forwards' }),
    'dev-scrim': el => anim(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 240, easing: 'ease', fill: 'forwards' }),
    'dev-tab': () => null,
    'dlg-back': el => {
      const d = el.querySelector('.dialog');
      if (isPhone()) anim(d, [{ transform: d.style.transform || 'none' }, { transform: 'translateY(100%)' }], { duration: d.style.transform ? 240 : 320, easing: d.style.transform ? EASE : SMOOTH, fill: 'forwards' });
      else anim(d, [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(6px) scale(.97)' }], { duration: 220, easing: EASE, fill: 'forwards' });
      return anim(el, [{ opacity: 1 }, { opacity: 0 }], { duration: isPhone() ? 320 : 220, easing: 'ease', fill: 'forwards' });
    },
  };

  // Move from the old layout `O` to the page as it is now. `skip` leaves a subtree to its own animation.
  let lift = new Set();
  function motion(old, skip, pin) {
    const now = measure(), O = old.map, N = now.map, rm = RM.matches;
    const out = el => skip && skip(el);
    const enter = [], leave = [];
    N.forEach((n, k) => { if (!O.has(k) && (!n.pk || O.has(n.pk) || !N.has(n.pk)) && !out(n.el)) enter.push(n); });
    O.forEach((x, k) => { if (!N.has(k) && (!x.pk || N.has(x.pk)) && !out(x.el)) leave.push(x); });

    // 1. Leaving: note each old block's neighbours before any of them moves, then place the ghosts in
    //    reading order, so a ghost can sit next to the ghost of its neighbour.
    const plans = leave.map(x => {
      if (EXIT[x.k]) return { x, special: true };
      if (x.fixed) return { x };
      const prevs = [], nexts = [];
      for (let a = x.el.previousElementSibling; a; a = a.previousElementSibling) prevs.push(a);
      for (let a = x.el.nextElementSibling; a; a = a.nextElementSibling) nexts.push(a);
      return { x, prevs, nexts };
    });
    const ghostOf = new Map(), paired = new Set();
    const overlay = (x, ms, scale) => {   // the old block fades where it was, above the page
      const el = x.el; el.classList.add('is-ghost');
      el.style.cssText += `;position:fixed; left:${x.r.left}px; top:${x.r.top}px; width:${x.r.width}px; height:${x.r.height}px; margin:0; z-index:3; pointer-events:none`;
      app.appendChild(el);
      const a = el.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: scale && !rm ? 'scale(.96)' : 'none' }], { duration: ms, easing: EASE, fill: 'forwards' });
      a.onfinish = a.oncancel = () => el.remove();
    };
    plans.forEach(({ x, special, prevs, nexts }) => {
      const el = x.el; disarm(el);
      if (rm && !special) { overlay(x, 160, false); return; }
      if (special) {
        el.classList.add('is-ghost'); app.appendChild(el);
        const a = rm ? anim(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 160, fill: 'forwards' }) : EXIT[x.k](el);
        if (a) a.onfinish = a.oncancel = () => el.remove(); else el.remove();
        return;
      }
      if (!prevs) { overlay(x, 200, true); return; }
      const live = a => ghostOf.get(a) || (old.keys.get(a) && N.has(old.keys.get(a)) && N.get(old.keys.get(a)).el);
      let after = null, before = null;
      for (const a of prevs) if ((after = live(a))) break;
      if (!after) for (const a of nexts) if ((before = live(a))) break;
      const host = (after || before) ? (after || before).parentElement : null;
      if (!host || rm || flowOf(host) !== 'col') { overlay(x, 200, true); return; }
      // replaced in place (another block arrives where this one was): cross-fade, the height follows
      const twin = enter.find(n => !paired.has(n) && n.el.parentElement === host && (after ? n.el.previousElementSibling === after : n.el.nextElementSibling === before));
      if (twin) {
        paired.add(twin);
        overlay(x, 160, false);
        if (Math.abs(x.r.height - twin.r.height) > 1) {
          // the room opens first; the new block shows only once there is space for all of it, so nothing is ever cut
          const grows = twin.r.height > x.r.height, dur = span(Math.abs(twin.r.height - x.r.height)) + 60;
          twin.el.animate([{ height: x.r.height + 'px' }, { height: twin.r.height + 'px' }], { duration: dur, easing: SMOOTH });
          twin.el.animate(grows
            ? [{ opacity: 0, transform: 'translateY(-4px)' }, { opacity: 0, transform: 'translateY(-4px)', offset: .42, easing: EASE }, { opacity: 1, transform: 'none' }]
            : [{ opacity: 0 }, { opacity: 1 }], { duration: grows ? dur + 80 : 240, easing: grows ? 'linear' : EASE });
        } else twin.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 240, delay: 60, easing: 'ease', fill: 'backwards' });
        return;
      }
      // in a column: the old block keeps its height, then closes it while fading
      const w = document.createElement('div'); w.className = 'is-ghost'; w.setAttribute('aria-hidden', 'true');
      w.style.cssText = `display:flow-root; overflow:visible; pointer-events:none; height:${x.r.height}px; margin-top:${x.mt}; margin-bottom:${x.mb}`;
      el.style.margin = '0'; el.style.width = x.r.width + 'px';
      w.appendChild(el);
      if (after) after.after(w); else before.before(w);
      ghostOf.set(el, w);
      const g = gapOf(host), hasPrev = inFlow(w.previousElementSibling), hasNext = inFlow(w.nextElementSibling);
      const a = w.animate([{ height: x.r.height + 'px', marginTop: x.mt, marginBottom: x.mb },
        { height: '0px', marginTop: hasPrev ? -g + 'px' : '0px', marginBottom: !hasPrev && hasNext ? -g + 'px' : '0px' }], { duration: span(x.r.height), easing: SMOOTH, fill: 'forwards' });
      el.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-4px) scale(.985)', offset: .35 }, { opacity: 0, transform: 'translateY(-4px) scale(.985)' }], { duration: span(x.r.height), easing: EASE, fill: 'forwards' });
      a.onfinish = a.oncancel = () => w.remove();
    });

    // 2. Arriving: open the space in a column, fade into the slot in a row.
    enter.forEach(n => {
      const el = n.el; if (paired.has(n)) return;
      if (ENTER[n.k]) { ENTER[n.k](el); return; }
      if (rm) { anim(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 160 }); return; }
      if (!n.fixed && flowOf(el.parentElement) === 'col') {
        const cs = getComputedStyle(el), g = gapOf(el.parentElement);
        const hasPrev = inFlow(el.previousElementSibling), hasNext = inFlow(el.nextElementSibling);
        const edge = parseFloat(cs.borderTopWidth) + parseFloat(cs.borderBottomWidth);
        // nothing is cut: the room opens, and the block arrives whole once there is space for it
        const a = el.animate([
          { height: '0px', paddingTop: '0px', paddingBottom: '0px', marginTop: (hasPrev ? -g - edge : 0) + 'px', marginBottom: (!hasPrev && hasNext ? -g - edge : 0) + 'px' },
          { height: n.r.height + 'px', paddingTop: cs.paddingTop, paddingBottom: cs.paddingBottom, marginTop: cs.marginTop, marginBottom: cs.marginBottom }],
          { duration: span(n.r.height), easing: SMOOTH });
        const dur = span(n.r.height);
        el.animate([{ opacity: 0, transform: 'translateY(-6px) scale(.985)' }, { opacity: 0, transform: 'translateY(-6px) scale(.985)', offset: .42, easing: EASE }, { opacity: 1, transform: 'none' }], { duration: dur + 80, easing: 'linear' });
      } else {
        // the neighbours make room first, then it settles into the slot they left
        el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, delay: 180, easing: EASE, fill: 'backwards' });
        el.animate([{ transform: 'scale(.96)' }, { transform: 'scale(1)' }], { duration: 360, delay: 180, easing: SMOOTH, fill: 'backwards', composite: 'add' });
      }
    });

    // 3. Staying: glide from the old place (relative to a parent that is gliding too), resize, recolour.
    if (!rm) {
      const moved = new Map(), at = new Map();
      N.forEach((n, k) => { if (O.has(k) && !out(n.el)) at.set(k, n.el.getBoundingClientRect()); });   // read every place before moving any
      N.forEach((n, k) => {
        const x = O.get(k), s = at.get(k); if (!s) return;
        // the page scrolling is not movement; only what stays pinned to the screen keeps its screen place
        const dx = x.r.left - s.left, dy = x.r.top - s.top + (n.el.closest('.side-in, .dev, .dialog-back, .dev-tab, .sumbar') ? 0 : old.sy - now.sy);
        let a = n.pk, base = [0, 0]; while (a) { if (moved.has(a)) { base = moved.get(a); break; } a = N.get(a) && N.get(a).pk; }
        moved.set(k, [dx, dy]);
        if (pin && n.el.matches(pin)) return;
        if (n.el.matches('.dialog') && Math.abs(x.r.height - s.height) > 1) {
          // a dialog that changes size grows or shrinks as one box; what is inside stays where it lands
          n.el.style.overflow = 'clip';
          const h = n.el.animate([{ height: x.r.height + 'px' }, { height: s.height + 'px' }], { duration: T.layout, easing: SMOOTH });
          h.onfinish = h.oncancel = () => { n.el.style.overflow = ''; };
        }
        if (n.el.parentElement && n.el.parentElement.closest('.dialog')) { if (x.c && n.c && x.c.join() !== n.c.join()) n.el.animate([{ backgroundColor: x.c[0], borderColor: x.c[1], color: x.c[2] }, { backgroundColor: n.c[0], borderColor: n.c[1], color: n.c[2] }], { duration: 220, easing: 'ease' }); return; }
        const rx = dx - base[0], ry = dy - base[1];
        if (lift.has(k) && (Math.abs(rx) > .5 || Math.abs(ry) > .5)) {
          n.el.style.zIndex = '2';
          const l = n.el.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.03)', offset: .4 }, { transform: 'scale(1)' }], { duration: D_MOVE, easing: 'ease-in-out', composite: 'add' });
          l.onfinish = l.oncancel = () => { n.el.style.zIndex = ''; };
        }
        if (Math.abs(rx) > .5 || Math.abs(ry) > .5) n.el.animate([{ transform: `translate(${rx}px, ${ry}px)` }, { transform: 'translate(0, 0)' }], { duration: D_MOVE, easing: SMOOTH, composite: 'add' });
        if (n.el.matches(RESIZE) && Math.abs(x.r.width - s.width) > 1) n.el.animate([{ width: x.r.width + 'px' }, { width: s.width + 'px' }], { duration: D_MOVE, easing: SMOOTH });
        if (x.busy && !n.fixed && Math.abs(x.r.height - s.height) > 1 && flowOf(n.el.parentElement) === 'col') {
          const keep = n.el.style.overflow; n.el.style.overflow = 'visible clip';
          const h = n.el.animate([{ height: x.r.height + 'px' }, { height: s.height + 'px' }], { duration: D_MOVE, easing: SMOOTH });
          h.onfinish = h.oncancel = () => { n.el.style.overflow = keep; };
        }
        if (x.c && n.c && x.c.join() !== n.c.join()) n.el.animate([{ backgroundColor: x.c[0], borderColor: x.c[1], color: x.c[2] }, { backgroundColor: n.c[0], borderColor: n.c[1], color: n.c[2] }], { duration: 220, easing: 'ease' });
      });
    }
    // 4. Copy that changed wording fades in where it is.
    now.texts.forEach(([el, txt], k) => { const was = old.texts.get(k); if (was && was[1] !== txt && !out(el)) anim(el, [{ opacity: .3, filter: 'blur(2px)' }, { opacity: 1, filter: 'blur(0px)' }], { duration: 200, easing: 'ease' }); });
  }

  // A whole-page change (theme, loading, expired) cross-fades once; the browser draws it, nothing else moves.
  const VT = typeof document.startViewTransition === 'function';
  const crossfade = (update, reveal) => {
    if (!VT || document.hidden || RM.matches) return update();
    const root = document.documentElement;
    if (reveal) {
      const [x, y] = byPointer() && lastXY ? lastXY : [innerWidth / 2, innerHeight / 2];
      root.style.setProperty('--vx', x + 'px'); root.style.setProperty('--vy', y + 'px');
      root.style.setProperty('--vr', Math.ceil(Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))) + 'px');
      root.classList.add('vt-reveal');
    }
    const t = document.startViewTransition(update);
    t.finished.then(() => root.classList.remove('vt-reveal'), () => root.classList.remove('vt-reveal'));
    const guard = setTimeout(() => t.skipTransition(), 1000);   // no frame came: apply the change without motion
    t.updateCallbackDone.then(() => clearTimeout(guard), err => { clearTimeout(guard); console.error(err); });
    t.ready.catch(() => {}); t.finished.catch(() => {});
  };

  // Rolling figures: each changed digit slides out and the new one slides in, right to left.
  const roll = (el, from, to, o = {}) => {
    if (!el || from === to) return;
    if (RM.matches) { anim(el, [{ opacity: .35 }, { opacity: 1 }], { duration: 200 }); return; }
    const A = [...from], B = [...to], n = Math.max(A.length, B.length);
    const pa = Array(n - A.length).fill('').concat(A), pb = Array(n - B.length).fill('').concat(B);
    const dir = o.dir ?? 1, gap = o.gap ?? 10;
    el.textContent = from;   // the page already shows the new amount: measure the old one
    const r0 = el.getBoundingClientRect(), w0 = r0.width, pr = el.parentElement.getBoundingClientRect(), keep = el.style.cssText;
    // the digits overflow toward the side the amount is anchored to, so its anchored edge never moves
    const side = Math.abs(pr.right - r0.right) < 2 ? 'flex-end' : Math.abs(pr.left - r0.left) < 2 ? 'flex-start' : 'center';
    el.textContent = '';
    let k = 0; const cells = [];
    pb.forEach((ch, i) => {
      const cell = document.createElement('span'); cell.className = 'roll';
      const now = document.createElement('span'); now.textContent = ch; cell.appendChild(now); el.appendChild(cell);
      if (pa[i] !== ch && (o.all || /\d/.test(ch + pa[i]))) { cell.classList.add('is-rolling'); cells.push([cell, now, pa[i]]); }
    });
    cells.reverse().forEach(([cell, now, old]) => {
      const delay = (o.delay || 0) + (k++) * gap;
      now.animate([{ transform: `translateY(${100 * dir}%)` }, { transform: 'none' }], { duration: T.roll, easing: SMOOTH, delay, fill: 'backwards' });
      if (old) { const os = document.createElement('span'); os.className = 'roll-old'; os.setAttribute('aria-hidden', 'true'); os.textContent = old; cell.appendChild(os); os.animate([{ transform: 'none' }, { transform: `translateY(${-100 * dir}%)` }], { duration: T.roll, easing: SMOOTH, delay, fill: 'forwards' }); }
    });
    // the new amount may be wider or narrower: the width eases across the roll instead of jumping
    el.style.display = 'inline-flex'; el.style.justifyContent = side; el.style.whiteSpace = 'pre';
    const w1 = el.getBoundingClientRect().width;
    if (Math.abs(w1 - w0) > .5) el.animate([{ width: w0 + 'px' }, { width: w1 + 'px' }], { duration: T.roll + k * gap, delay: o.delay || 0, easing: SMOOTH, fill: 'backwards' });
    setTimeout(() => { if (el.isConnected) { el.textContent = to; el.style.cssText = keep; } }, (o.delay || 0) + T.roll + k * gap + 60);
  };

  // ---------- module registry ----------
  // Every method follows one contract: name, where it renders (express row or payment list), which
  // devices can show it, a "what happens next" hint, a body, a footer note and its own pay action.
  // kind "native" = the provider's own button starts its sheet; kind "platform" = our Pay button.
  const META = {
    apple:  { name: 'Apple Pay',    kind: 'native',   devices: ['apple', 'other'] },   // on Windows: scan a code with an iPhone
    google: { name: 'Google Pay',   kind: 'native',   devices: ['android', 'other'] },               // iPhone buyers get Apple Pay
    paypal: { name: 'PayPal',       kind: 'native',   devices: ['apple', 'android', 'other'] },
    card:   { name: 'Card',         kind: 'platform', devices: ['apple', 'android', 'other'] },
    bank:   { name: 'Bank account', kind: 'platform', devices: ['apple', 'android', 'other'] },
    klarna: { name: 'Pay in 4',     kind: 'platform', devices: ['apple', 'android', 'other'] },
  };
  const DEVICE_NAME = { apple: 'iPhone', android: 'Android', other: 'Windows' };
  const DEVICES = { apple: 'iPhone · Safari', android: 'Android · Chrome', other: 'Windows · Chrome' };
  const THEMES = { northwind: 'Northwind Supply', larkspur: 'Larkspur Office', bold: 'Bold' };
  const TDS = { bank: 'Bank decides', over: 'Over $1,000', always: 'Always' };
  const AVS = { decline: 'Decline', review: 'Hold to review', allow: 'Allow' };
  const ACH_HOLD = { all: 'Every order', over: 'Over $1,000' };
  const CVV = { decline: 'Decline', review: 'Hold to review' };
  const REVIEW = { off: 'Off', k1: 'Over $1,000', k2: 'Over $2,500' };
  const REVIEW_CENTS = { k1: 100000, k2: 250000 };
  const tdsRequired = D => S.cfg.tds === 'always' || (S.cfg.tds === 'over' && D.total > 100000);
  const OUTCOMES = { approve: 'Approved', decline: 'Declined', '3ds': 'Bank asks to verify (3-D Secure)', timeout: 'No answer from the bank', blocked: 'PayPal window blocked' };

  const WALLETS = {
    apple:  { label: 'Apple Pay',  content: () => `${apple}<span>Pay</span>` },
    google: { label: 'Google Pay', content: () => `${gLogo}<span>Pay</span>` },
    paypal: { label: 'PayPal',     content: () => paypal },
  };
  const wallet = id => `<button class="wallet w-${id}" type="button" data-act="wallet" data-id="${id}" aria-label="Pay with ${WALLETS[id].label}">${WALLETS[id].content()}</button>`;

  // Larkspur's mark: a plain L in a rounded square.
  const lkMark = cls => `<svg class="${cls}" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="8" fill="currentColor"/><path d="M12 8.5v15h9" style="stroke:var(--on-brand)" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  // Bold's mark: a heavy K on hot orange, square like the portfolio's fields.
  const kdMark = cls => `<svg class="${cls}" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="6" fill="currentColor"/><path d="M10 7.5h4.4v6.6L19.6 7.5h5.2l-6.2 7.6 6.6 9.4h-5.3l-4.2-6.3-1.3 1.6v4.7H10z" style="fill:var(--on-brand)"/></svg>`;
  const mMark = cls => S.cfg.theme === 'larkspur' ? lkMark(cls) : S.cfg.theme === 'bold' ? kdMark(cls) : nwMark(cls);

  // Card and bank rules (BRAND, brandOf, luhn, cardProblem, expProblem, abaOk) live in rules.js.
  const cardNow = () => { const d = digits(val('cc-number')); const b = brandOf(d); return { d, b, brand: BRAND[b], last4: d.slice(-4) }; };

  // ---------- payment method bodies ----------
  /** Payment method module: the one contract every method fills.
   *  { name, hint: cost and timing in one line, marks: brand marks (official artwork in production),
   *    body?: () => html shown when selected, disabled?: true with the reason in hint }
   *  States (structure.md §4): collapsed · selected · validating · processing · requires_action · succeeded ·
   *  failed_recoverable · ineligible (shown greyed with the reason) · hidden. Footer: legal text (ACH mandate, Klarna). Placement (express row or list)
   *  comes from placement(); the 0 / 1 / 2–3 / 4+ layout rules live in paySection. */
  const METHODS = D => {
    const m = D.money, b = D.buyer, M = D.merchant, c = cardNow();
    const linked = S.bank.linked;
    return {
      card: { name: 'Card', marks: `${marks.visa}${marks.mc}${marks.amex}${marks.disc}`,
        body: () => `
          ${field('cc-number', 'Card number', val('cc-number'), { attrs: 'inputmode="numeric" autocomplete="cc-number" required', trail: `<span class="trail-mark" id="cc-brand" data-b="${c.b}">${c.b ? marks[c.b] : svg('card', 'ic')}</span>` })}
          <div class="row-2">
            ${field('cc-exp', 'Expiry date', val('cc-exp'), { attrs: 'inputmode="numeric" autocomplete="cc-exp" placeholder="MM / YY" required' })}
            ${field('cc-csc', 'Security code', val('cc-csc'), { attrs: `inputmode="numeric" autocomplete="cc-csc" maxlength="${c.brand ? c.brand.cvc : 4}" required`, trail: `<button class="ic-btn" type="button" data-act="csc" aria-expanded="${S.cscHelp}" aria-controls="csc-help" aria-label="Where to find the security code">${svg('info')}</button>` })}
          </div>
          ${S.cscHelp ? `<p class="note-box" id="csc-help">${c.b === 'amex' ? 'The 4 digits printed on the front of your card, above the number.' : 'The 3 digits on the back of your card, next to the signature strip.'}</p>` : ''}
          <div class="checks">
            <p class="checks-title">When you pay</p>
            <ul>
              <li id="chk-number">${numberCheck()}</li>
              <li><span class="dot">${svg('shield')}</span><span>Your bank matches the security code and billing ${CO().postal.label} ${esc(S.billingSame ? (val('zip') || 'once you enter it') : (val('b-zip') || 'once you enter it'))}${S.cfg.avs === 'decline' ? '' : S.cfg.avs === 'review' ? '. A mismatch holds the order for a quick review' : ''}</span></li>
              <li><span class="dot">${svg('phone')}</span><span>${tdsRequired(D) ? 'Your bank will ask you to confirm it’s you' : 'Your bank may ask you to confirm in its app'}</span></li>
            </ul>
          </div>` },
      bank: { name: 'Bank account', hint: S.cfg.achHold === 'all' || D.total > 100000 ? 'Log in to your bank · no card limit, no fees · ships once it clears (3–5 business days)' : 'Log in to your bank · no card limit, no fees · ships now', marks: svg('bank', 'ic mark-ic'),
        body: () => `
          ${linked ? `
            <div class="linked">
              <span class="linked-ic">${svg('bank')}</span>
              <span class="linked-text"><b>${linked.label}</b><span>${linked.manual ? 'We’ll send 2 small deposits to verify it' : 'Linked and verified'}</span></span>
              <button class="link-btn" type="button" data-act="bank-unlink">Change</button>
            </div>`
          : S.bank.manual ? `
            <div class="row-2">
              ${field('ach-routing', 'Routing number', val('ach-routing'), { attrs: 'inputmode="numeric" maxlength="9" autocomplete="off" required' })}
              ${field('ach-account', 'Account number', val('ach-account'), { attrs: 'inputmode="numeric" maxlength="17" autocomplete="off" required' })}
            </div>
            <p class="method-note">Manual entry takes 1–2 days longer: we send 2 small deposits, and you confirm them within 10 days.</p>
            <button class="link-btn" type="button" data-act="bank-instant">Log in to your bank instead</button>`
          : `
            ${S.bankErr ? `<p class="err bank-err" id="bank-err">Link your bank or enter account details to pay</p>` : ''}
            <button class="btn-2 btn-icon" type="button" data-act="bank-link" ${S.bankErr ? 'aria-describedby="bank-err"' : ''}>${svg('bank')}Link your bank</button>
            <button class="link-btn" type="button" data-act="bank-manual">Enter account details instead</button>`}
          <p class="method-note">By paying, you authorize ${M.name} to debit ${m(D.total)} once from this account on or after ${M.chargeDate}. If the bank returns the debit, we email you before anything ships. To cancel, contact ${M.support.email} before it’s processed. We’ll email you a copy of this authorization.</p>` },
      klarna: D.klarnaOk
        ? { name: 'Pay in 4', hint: `${m(D.klarna.first)} today, then 3 × ${m(D.klarna.rest)} every 2 weeks, interest-free`, marks: klarnaMark,
            body: () => `<p class="method-note">You’ll finish on Klarna. Klarna may run a soft credit check, which doesn’t affect your credit score, and may decline. The first payment is taken today; late fees may apply. <a class="link" href="#klarna-terms">Klarna’s terms</a></p>` }
        : { name: 'Pay in 4', hint: !D.domestic ? 'Not available for delivery outside the US' : `Not available for this total. Pay in 4 covers ${m(D.klarnaMin).replace('.00', '')} to ${m(D.klarnaMax).replace('.00', '')}`, marks: klarnaMark, disabled: true },
      paypal: { name: 'PayPal', hint: 'Opens PayPal in a secure window', marks: `<span class="pp-mark">${paypal}</span>`,
        body: () => `<p class="method-note">You’ll log in to PayPal in a secure window and come back here to finish.</p>` },
    };
  };
  function numberCheck() {
    const c = cardNow(), p = cardProblem(val('cc-number'));
    if (!p) return `<span class="dot dot-ok">${svg('check')}</span><span><b>Card number is valid</b> · ${c.brand.name}</span>`;
    if (c.brand && c.d.length >= c.brand.len) return `<span class="dot dot-bad">${svg('info')}</span><span><b>Card number doesn’t check out</b> · see the field above</span>`;
    return `<span class="dot">${svg('card')}</span><span>We check the card number as you type</span>`;
  }
  const method = (id, x, single) => single ? `
    <div class="method is-single">
      <div class="method-head is-static">
        <span class="method-text"><span class="method-name">${x.name}</span>${x.hint ? `<span class="method-hint">${x.hint}</span>` : ''}</span>
        <span class="marks">${x.marks}</span>
      </div>
      ${x.body && !x.disabled ? `<div class="method-body">${x.body()}</div>` : ''}
    </div>` : `
    <div class="method ${x.disabled ? 'is-disabled' : ''}">
      <label class="method-head">
        <input type="radio" name="pay" value="${id}" ${S.pay === id ? 'checked' : ''} ${x.disabled ? 'disabled' : ''}>
        <span class="radio" aria-hidden="true"></span>
        <span class="method-text"><span class="method-name">${x.name}</span>${x.hint ? `<span class="method-hint">${x.hint}</span>` : ''}</span>
        <span class="marks" ${id === 'card' ? `data-only="${cardNow().b || ''}"` : ''}>${x.marks}</span>
      </label>
      ${x.body && S.pay === id ? `<div class="method-body">${x.body()}</div>` : ''}
    </div>`;

  // What the bank app will show, by method.
  const statement = (D, via) => {
    const m = D.money, M = D.merchant, c = cardNow(), how = via || S.pay, pend = S.placed ? 'Pending · ' : '';
    if (how === 'bank') return { title: 'Debited once', name: M.descriptor, meta: S.bank.linked && S.bank.linked.manual ? 'After 2 small deposits verify the account' : `${pend}clears in 3–5 business days`, amt: m(D.total) };
    if (how === 'klarna') return { title: 'Paid to Klarna today', name: 'Klarna', meta: `Klarna’s own wording · then 3 × ${m(D.klarna.rest)} every 2 weeks`, amt: m(D.klarna.first) };
    if (how === 'paypal') return { title: 'Held now, charged when it ships', name: 'PAYPAL*' + M.descriptor.split('*')[0], meta: `${pend}PayPal`, amt: m(D.total) };
    if (how === 'apple' || how === 'google') return { title: 'Held now, charged when it ships', name: M.descriptor, meta: `${pend}${META[how].name}`, amt: m(D.total) };
    return { title: 'Held now, charged when it ships', name: M.descriptor, meta: c.brand && c.last4.length === 4 ? `${pend}${c.brand.name === 'American Express' ? 'Amex' : c.brand.name} •• ${c.last4}` : 'Your card', amt: m(D.total) };
  };

  // The money card: total, how it is built (shown where the summary is folded), and the bank-app line.
  const dueCard = (D, folded, via) => {
    const m = D.money, st = statement(D, via);
    const parts = D.known
      ? [`${m(D.subtotal)} items`, D.discount ? `− ${m(D.discount)} promo` : '', `+ ${m(D.shipping)} shipping`, `+ ${m(D.tax)} tax`].filter(Boolean).join(' ')
      : 'Shipping and tax are added once we have your address';
    return `
      <div class="due ${folded ? 'due-m' : ''} ${S.status !== 'idle' && !S.placed ? 'is-busy' : ''}" data-f="${S.field || 0}">
        ${S.cfg.theme === 'bold' ? '<span class="fields" aria-hidden="true"><i></i><i></i><i></i></span>' : ''}
        <div class="sum-total">
          <span class="total-label">${S.placed ? 'Order total' : D.known ? 'Total due' : 'Total so far'}<span class="cur">USD</span></span>
          <span class="total-value num" data-total>${m(D.total)}</span>
        </div>
        ${folded || !D.known ? `<p class="due-break num">${parts}</p>` : ''}
        <div class="stmt">
          <p class="stmt-title"><span class="stmt-label">${S.placed ? 'On your statement' : 'Will appear as'}</span><span class="stmt-when">${st.title}</span></p>
          <div class="stmt-row">
            ${mMark('stmt-logo')}
            <span class="stmt-text"><span class="descriptor">${st.name}</span><span class="stmt-meta" data-stmt-meta>${st.meta}</span></span>
            <span class="stmt-amt num">${st.amt}</span>
          </div>
        </div>
      </div>`;
  };

  // The order summary. Rendered once for the side column and, when opened, once under the phone bar.
  const summary = (D, sfx) => {
    const m = D.money, M = D.merchant, extra = D.items.length - VISIBLE;
    const row = (i, hidden) => `
      <li class="item" data-k="i-${i.id}" ${hidden ? 'hidden' : ''}>
        ${thumb(i.id).replace('class="thumb"', `class="thumb" data-peek="${i.id}" data-name="${esc(i.name)}" data-variant="${esc(i.variant)}"`)}
        <div class="item-text"><span class="item-name">${i.name}</span><span class="item-meta">${i.variant}</span>${i.qty > 1 ? `<span class="item-meta num">${i.qty} × ${m(i.unitCents)}</span>` : ''}</div>
        <span class="item-price num">${m(i.qty * i.unitCents)}</span>
      </li>`;
    const promo = D.promo
      ? `<div class="promo-on"><span class="promo-tag">${svg('tag')}${D.promo.label}<span class="save">You save <span class="num" data-save>${m(D.discount)}</span></span></span><button class="link-btn" type="button" data-act="promo-remove">Remove</button></div>`
      : S.promoOpen
        ? `<div class="promo-form">
             <div class="field ${S.promoError ? 'is-error' : ''}">
               <label for="promo${sfx}">Promo code</label>
               <div class="promo-row">
                 <div class="control"><input id="promo${sfx}" data-promo autocomplete="off" value="${esc(S.promoDraft)}" ${S.promoError ? `aria-invalid="true" aria-describedby="promo-err${sfx}"` : ''}></div>
                 <button class="btn-2" type="button" data-act="promo-apply">Apply</button>
               </div>
               ${S.promoError ? `<p class="err" id="promo-err${sfx}">${S.promoError}</p>` : ''}
             </div>
           </div>`
        : `<button class="link-btn promo" type="button" data-act="promo-open">${svg('plus')}Add promo code</button>`;
    return `
      <h2 class="side-title">Your order <span class="side-count">${plural(D.units, 'item')}</span></h2>
      <ul class="items ${S.itemsOpen ? 'is-open' : ''}" id="items${sfx}">${D.items.map((i, n) => row(i, !S.itemsOpen && n >= VISIBLE)).join('')}</ul>
      ${extra > 0 ? `<button class="more" type="button" data-act="items" aria-controls="items${sfx}" aria-expanded="${S.itemsOpen}">${svg('chevron')}<span>${S.itemsOpen ? 'Show less' : `Show ${extra} more`}</span></button>` : ''}
      <dl class="sum-lines">
        ${line('Subtotal', m(D.subtotal))}
        ${D.discount ? line('Discount', `− ${m(D.discount)}`, `${D.promo.pct}% off items`) : ''}
        ${D.known ? line('Shipping', m(D.shipping), D.selectedShipping.name) : line('Shipping', '<span class="tbd">After address</span>')}
        ${!D.domestic ? line(D.importName, D.known ? `<span class="tbd">≈ ${m(D.importEst)} on delivery</span>` : '<span class="tbd">Paid on delivery</span>', D.known ? 'estimate, not in this total' : '') : D.known ? line('Tax', m(D.tax), `${regionShort().trim()} ${(D.taxRateBp / 100).toFixed(2)}%${D.taxShip ? ', incl. shipping' : ''}`) : line('Tax', '<span class="tbd">Based on your address</span>')}
      </dl>
      ${S.placed ? (D.promo ? `<div class="promo-on"><span class="promo-tag">${svg('tag')}${D.promo.label}</span></div>` : '') : promo}
      ${dueCard(D, false, S.placed ? S.placed.via : S.dialog && S.dialog.type === 'wallet' ? S.dialog.id : S.dialog && S.dialog.type === 'klarna' ? 'klarna' : undefined)}
      <p class="returns">${svg('return')}<span>Free returns within ${M.returnsDays} days, unused and in original packaging · <a class="link" href="#refunds">Refund policy</a></span></p>`;
  };

  const payButton = D => {
    const busy = !S.dialog && (S.status === 'processing' || S.status === 'waiting' || S.status === 'success');
    if (S.pay === 'paypal' && !busy) return `<button class="pay pay-paypal" type="submit" aria-label="Pay with PayPal">${paypal}</button>`;
    if (busy && S.status === 'success') return `<button class="pay is-success" type="button" aria-disabled="true">${svg('check')}<span>${S.successLabel}</span></button>`;
    const label = !busy ? null : S.status === 'processing' ? '<span class="spin" aria-hidden="true"></span><span class="sr-only">Processing…</span>'
      : S.status === 'waiting' ? `<span class="spin" aria-hidden="true"></span><span class="sr-only">Waiting for ${S.waitWho || 'your bank'}…</span>`
      : null;
    const idle = !D.known && S.pay !== 'klarna' ? `${svg(S.pay === 'bank' ? 'bank' : 'lock')}<span>Pay <span class="num" data-total>${D.money(D.total)}</span> + shipping & tax</span>`
      : S.pay === 'bank' ? `${svg('bank')}<span>Pay <span class="num" data-total>${D.money(D.total)}</span> by bank</span>`
      : S.pay === 'klarna' ? '<span>Continue to Klarna</span>'
      : `${svg('lock')}<span>Pay <span class="num" data-total>${D.money(D.total)}</span></span>`;
    return `<button class="pay ${label ? 'is-busy' : ''}" type="submit" ${busy || S.dialog ? 'aria-disabled="true"' : ''} ${label ? 'aria-busy="true"' : ''}>${label || idle}</button>`;
  };

  const alertBox = where => {
    const a = S.alert; if (!a || a.where !== where) return '';
    return `<div class="alert alert-${a.kind}" role="${a.kind === 'error' ? 'alert' : 'status'}" tabindex="-1" id="alert-${where}">
      <span class="alert-ic">${svg(a.kind === 'error' ? 'info' : a.kind === 'wait' ? 'clock' : 'info')}</span>
      <div class="alert-text"><p><b>${a.title}</b> ${a.text}</p>
      ${a.actions ? `<div class="alert-actions">${a.actions.map(([act, label]) => `<button class="link-btn" type="button" data-act="${act}">${label}</button>`).join('')}</div>` : ''}</div>
    </div>`;
  };

  // ---------- state ----------
  const fromHash = (location.hash.match(/order=(\w+)/) || [])[1];
  const DEFAULT_ORDER = ['apple', 'google', 'paypal', 'card', 'bank', 'klarna'];
  const S = {
    key: ORDERS[fromHash] ? fromHash : '2',
    cfg: { order: [...DEFAULT_ORDER], on: { apple: true, google: true, paypal: true, card: true, bank: true, klarna: true },
           paypalIn: 'express', ineligible: 'hide', accent: '', cvv: 'decline', review: 'off', klarnaMin: '35', klarnaMax: '1500', b2b: 'on', avs: 'review', achHold: 'all', gpayIos: 'hide', phone: 'required', tds: 'bank', device: 'other', theme: 'northwind', mode: 'light', fill: 'empty', data: 'sample', page: 'ready', outcome: 'approve' },
    panel: false,
    ship: 'ground', pay: 'card', billingSame: true, apt: false, biz: false, taxExempt: false,
    promoOpen: false, promoDraft: '', promoCode: '', promoError: '',
    cscHelp: false, itemsOpen: false, sumOpen: false,
    bank: { manual: false, linked: null },
    country: 'US',
    status: 'idle', alert: null, dialog: null, placed: null,
    values: {}, errors: {}, list: [], lastTotal: null,
  };
  const resetFlow = () => { clearTimeout(S.timer); S.showSum = false; S.status = 'idle'; S.alert = null; S.dialog = null; S.placed = null; S.waitVia = null; };

  const baseVals = () => {
    if (S.cfg.fill === 'empty') return {};
    const b = makeData(S.key, { worst: S.cfg.data === 'worst' }).buyer, c = makeData(S.key).card, cs = COUNTRIES[S.country].sample;
    const us = S.country === 'US';
    return { first: b.first, last: b.last, email: b.email, tel: us ? b.phone : cs.phone, addr: us ? b.street : cs.street, city: us ? b.city : cs.city, zip: us ? b.zip : cs.zip, 'cc-number': c.number, 'cc-exp': c.expiry, 'cc-csc': c.cvc };
  };
  const val = id => id in S.values ? S.values[id] : (baseVals()[id] || '');
  const CO = () => COUNTRIES[S.country];
  const postalWord = () => CO().postal.label === 'ZIP code' ? 'ZIP code' : CO().postal.label.toLowerCase();
  const addressKnown = () => !!val('addr').trim() && !!val('city').trim() && CO().postal.re.test(val('zip').trim());

  // Which methods show where, by the merchant's one ordered list and the buyer's device.
  const placement = () => {
    const onDevice = id => META[id].devices.includes(S.cfg.device) || (id === 'google' && S.cfg.device === 'apple' && S.cfg.gpayIos === 'show');
    const ids = S.cfg.order.filter(id => S.cfg.on[id] && onDevice(id));
    if (S.cfg.order.some(id => S.cfg.on[id]) && !ids.length) ids.push('card');   // never leave the buyer with nothing to pay with
    const express = ids.filter(id => id === 'apple' || id === 'google' || (id === 'paypal' && S.cfg.paypalIn === 'express'));
    return { express, list: ids.filter(id => !express.includes(id)) };
  };

  // Which required fields belong to which step.
  const SECTIONS = { 's-info': ['first', 'last', 'email', 'tel', 'company'], 's-delivery': ['addr', 'city', 'zip', 'b-addr', 'b-city', 'b-zip'] };
  const LABELS = { first: 'first name', last: 'last name', email: 'email', tel: 'phone number', addr: 'delivery address', city: 'city', zip: 'ZIP code',
    'b-addr': 'billing address', 'b-city': 'billing city', 'cc-number': 'card number', 'cc-exp': 'expiry date', 'cc-csc': 'security code',
    company: 'company name', 'ach-routing': 'routing number', 'ach-account': 'account number', 'tds-code': 'code' };
  const problem = el => {
    const v = el.value.trim(), id = el.id;
    if (!v && !el.required) return '';
    if (!v && id === 'zip') return `Enter ${postalWord()}`;   // the narrowest field: keep it on one line
    if (!v) return `Enter your ${id === 'zip' ? postalWord() : id === 'b-zip' ? 'billing ' + postalWord() : id === 'city' ? CO().city.toLowerCase() : LABELS[id] || 'details'}`;
    if (el.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return 'Check the email: it needs an @ and a domain';
    if ((id === 'zip' || id === 'b-zip') && !CO().postal.re.test(v)) return CO().postal.msg;
    if (id === 'tel' && (CO().phoneLen ? digits(v).length !== CO().phoneLen : digits(v).length < 7)) return CO().phoneLen ? `Enter a ${CO().phoneLen}-digit phone number` : 'Enter the full phone number';
    if (id === 'cc-number') return cardProblem(v);
    if (id === 'cc-exp') return expProblem(v);
    if (id === 'cc-csc') { const n = (cardNow().brand || { cvc: 3 }).cvc; return digits(v).length === n ? '' : `Enter the ${n}-digit security code`; }
    if (id === 'ach-routing' && !/^\d{9}$/.test(v)) return 'Enter the 9-digit routing number';
    if (id === 'ach-routing' && !abaOk(v)) return 'This routing number isn’t valid. Check the 9 digits';
    if (id === 'ach-account' && !/^\d{4,17}$/.test(v)) return 'Enter an account number of 4 to 17 digits';
    if (id === 'tds-code' && !/^\d{6}$/.test(v)) return 'Enter the 6-digit code';
    return '';
  };

  // ---------- announcements (outside the re-rendered tree) ----------
  const mkLive = mode => { const el = document.createElement('div'); el.className = 'sr-only'; el.setAttribute('aria-live', mode); el.setAttribute('aria-atomic', 'true'); document.body.appendChild(el); return el; };
  const livePolite = mkLive('polite'), liveUrgent = mkLive('assertive');
  const announce = (msg, urgent) => { const el = urgent ? liveUrgent : livePolite; clearTimeout(el._t); clearTimeout(el._c); el.textContent = ''; el._t = setTimeout(() => { el.textContent = msg; el._c = setTimeout(() => { el.textContent = ''; }, 7000); }, 60); };

  const D0 = () => makeData(S.key, { klarnaMin: S.cfg.klarnaMin, klarnaMax: S.cfg.klarnaMax, ship: S.ship, promo: S.promoCode, theme: S.cfg.theme, worst: S.cfg.data === 'worst', known: addressKnown(), country: S.country, state: S.country === 'US' ? (val('state') || 'Texas') : '' });

  // ---------- checkout setup (not part of the checkout) ----------
  // Two tabs: what a merchant sets up in the admin, and scenarios to try as a buyer.
  // Rows read like a settings page: label on the left, control on the right. Long options stack under the label.
  // 2–4 short options → segmented control; 5 options or long labels → radio list; on/off → switch; nothing hides in a dropdown.
  const PRODUCTS = { '2': '2 items', '4': '4 items', '11': '11 items' };
  const seg = (name, legend, opts, current, o = {}) => `
    <div class="ds-field ${o.stack ? 'is-stack' : 'ds-row'}" role="radiogroup" aria-labelledby="dl-${name}" data-k="field-${name}">
      <span class="ds-row-l"><span class="ds-label" id="dl-${name}">${legend}</span>${o.hint ? `<span class="ds-hint">${o.hint}</span>` : ''}</span>
      <div class="ds-seg" style="--cols:${Object.keys(opts).length}">
        ${Object.entries(opts).map(([v, l]) => `<label>${current === v ? `<i class="ds-pill" data-vt="pill-${name}" aria-hidden="true"></i>` : ''}<input type="radio" name="cfg-${name}" value="${v}" ${o.attr || 'data-cfg'}="${name}" ${current === v ? 'checked' : ''}><span data-vt="seg-${name}-${v}">${l}</span></label>`).join('')}
      </div>
    </div>`;
  const radios = (name, legend, opts, current) => `
    <fieldset class="ds-field is-stack" data-k="field-${name}">
      <legend class="ds-label">${legend}</legend>
      <div class="ds-radios">
        ${Object.entries(opts).map(([v, l]) => `<label class="ds-radio"><input type="radio" name="cfg-${name}" value="${v}" data-cfg="${name}" ${current === v ? 'checked' : ''}><span class="radio" aria-hidden="true"></span><span>${l}</span></label>`).join('')}
      </div>
    </fieldset>`;
  const devGroup = (title, body, note) => `
    <section class="ds-group">
      <h3 class="ds-title">${title}</h3>
      ${note ? `<p class="ds-note">${note}</p>` : ''}
      ${body}
    </section>`;

  // Brand accent: the merchant picks a colour; the checkout keeps it readable.
  // Light mode: white text on the button and the accent as text on the sheet both need 4.5:1, so a light colour is darkened.
  // Dark mode: the accent turns light and carries dark text. Only lightness moves; the hue stays the merchant's.
  const ACCENTS_ALL = { '': 'Brand colour', '#005bd3': 'Blue', '#7c3aed': 'Violet', '#e85d04': 'Orange', '#16a34a': 'Green' };
  // Bold keeps orange out of the quick swatches: there it would read as a warning. Teal from the portfolio's fields instead.
  const ACCENTS_BOLD = { '': 'Brand colour', '#005bd3': 'Blue', '#7c3aed': 'Violet', '#0d7868': 'Teal', '#16a34a': 'Green' };
  const accents = () => S.cfg.theme === 'bold' ? ACCENTS_BOLD : ACCENTS_ALL;
  const hexRgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
  const rgbHex = c => '#' + c.map(v => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0')).join('');
  const toLin = c => c <= .04045 ? c / 12.92 : Math.pow((c + .055) / 1.055, 2.4), toGam = c => c <= .0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - .055;
  const lum = c => { const [r, g, b] = c.map(toLin); return .2126 * r + .7152 * g + .0722 * b; };
  const contrast = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
  const toLch = c => { const [r, g, b] = c.map(toLin);
    const l = Math.cbrt(.4122214708 * r + .5363325363 * g + .0514459929 * b), m = Math.cbrt(.2119034982 * r + .6806995451 * g + .1073969566 * b), q = Math.cbrt(.0883024619 * r + .2817188376 * g + .6299787005 * b);
    const L = .2104542553 * l + .793617785 * m - .0040720468 * q, A = 1.9779984951 * l - 2.428592205 * m + .4505937099 * q, B = .0259040371 * l + .7827717662 * m - .808675766 * q;
    return [L, Math.hypot(A, B), Math.atan2(B, A)]; };
  const fromLch = ([L, C, H]) => {
    for (let c = C; ; c *= .92) {   // shrink chroma until the colour fits in sRGB
      const A = c * Math.cos(H), B = c * Math.sin(H);
      const l = Math.pow(L + .3963377774 * A + .2158037573 * B, 3), m = Math.pow(L - .1055613458 * A - .0638541728 * B, 3), q = Math.pow(L - .0894841775 * A - 1.291485548 * B, 3);
      const lin = [4.0767416621 * l - 3.3077115913 * m + .2309699292 * q, -1.2684380046 * l + 2.6097574011 * m - .3413193965 * q, -.0041960863 * l - .7034186147 * m + 1.707614701 * q];
      if (lin.every(v => v >= -.0005 && v <= 1.0005) || c < .002) return lin.map(v => toGam(Math.min(1, Math.max(0, v))));
    } };
  const brandTokens = (hex, dark, sheet) => {
    const [L0, C, H] = toLch(hexRgb(hex)), bg = hexRgb(sheet);
    let L = L0, c = hexRgb(hex);
    if (!dark) { while ((contrast(c, [1, 1, 1]) < 4.6 || contrast(c, bg) < 4.6) && L > .05) { L -= .01; c = fromLch([L, C, H]); } }
    else { if (L < .7) L = .7; c = fromLch([L, C, H]); while (contrast(c, bg) < 4.6 && L < .97) { L += .01; c = fromLch([L, C, H]); } }
    const t = {
      '--brand': rgbHex(c),
      '--brand-hover': rgbHex(fromLch([dark ? L + .05 : L - .05, C, H])),
      '--brand-tint': rgbHex(fromLch(dark ? [.27, Math.min(C, .05), H] : [.95, Math.min(C, .03), H])),
      '--brand-soft': rgbHex(fromLch(dark ? [L, C, H] : [Math.max(L, .62), C, H])),
      '--on-brand': dark ? rgbHex(fromLch([.2, Math.min(C, .06), H])) : '#ffffff' };
    return { t, adjusted: Math.abs(L - L0) > .015 };
  };
  const ACCENT_PROPS = ['--ink', '--ink-line', '--brand', '--brand-hover', '--brand-tint', '--brand-soft', '--on-brand'];
  let accentNote = '';
  function applyAccent() {
    const st = document.body.style, a = S.cfg.accent;
    ACCENT_PROPS.forEach(k => st.removeProperty(k)); accentNote = '';
    if (!/^#[0-9a-f]{6}$/i.test(a)) return;
    const dark = document.body.dataset.mode === 'dark', sheet = getComputedStyle(document.body).getPropertyValue('--sheet').trim();
    const { t, adjusted } = brandTokens(a.toLowerCase(), dark, /^#[0-9a-f]{6}$/i.test(sheet) ? sheet : (dark ? '#151e1d' : '#ffffff'));
    Object.entries(t).forEach(([k, v]) => st.setProperty(k, v));
    // the dark money card takes the merchant's colour too: a deep shade of it, so its light text keeps its contrast
    st.setProperty('--ink', `color-mix(in oklab, ${t['--brand']} ${dark ? 22 : 30}%, ${dark ? '#071012' : '#0a1214'})`);
    st.setProperty('--ink-line', `color-mix(in oklab, ${t['--brand']} 40%, ${dark ? '#071012' : '#0a1214'})`);
    if (adjusted) accentNote = dark ? `Lightened to <b>${t['--brand']}</b> to stay readable on dark.` : `Darkened to <b>${t['--brand']}</b> so button text and links reach 4.5:1.`;
  }

  const bigOrder = D => S.cfg.review !== 'off' && D.total > REVIEW_CENTS[S.cfg.review];
  const PRESETS = { all: ['apple', 'google', 'paypal', 'card', 'bank', 'klarna'], card: ['card'], wallets: ['apple', 'google', 'paypal', 'card'], none: [] };
  const presetNow = () => (Object.entries(PRESETS).find(([, ids]) => Object.keys(S.cfg.on).every(k => S.cfg.on[k] === ids.includes(k))) || [''])[0];
  const devPanel = () => {
    if (!S.panel) return `<button class="dev-tab" type="button" data-act="panel" data-vt="dev-tab" aria-expanded="false" aria-controls="dev" >${svg('sliders')}<span class="dt-long">Checkout setup</span><span class="dt-short">Setup</span></button>`;
    const pl = placement();
    const D = D0();
    const reason = id => !S.cfg.on[id] ? '' : !(META[id].devices.includes(S.cfg.device) || (id === 'google' && S.cfg.device === 'apple' && S.cfg.gpayIos === 'show')) ? (id === 'google' && S.cfg.device === 'apple' ? 'Hidden on iPhone' : `Not available on ${DEVICE_NAME[S.cfg.device]}`)
      : id === 'klarna' && !D.klarnaOk ? (!D.domestic ? 'Not available: US addresses only' : `Not available: orders ${D.money(D.klarnaMin).replace('.00', '')} to ${D.money(D.klarnaMax).replace('.00', '')}`) : '';
    const where = id => reason(id) || (!S.cfg.on[id] ? 'Off' : pl.express.includes(id) ? (id === 'apple' && S.cfg.device === 'other' ? 'Express row · pays with iPhone' : 'Express row') : 'Payment list');
    const methods = `
      <ol class="ds-methods">
        ${S.cfg.order.map((id, i) => `
          <li class="${S.cfg.on[id] ? '' : 'is-off'} ${reason(id) ? 'is-unavail' : ''}" data-id="${id}">
            <span class="ds-grip" title="Drag to reorder" aria-hidden="true">${svg('grip')}</span>
            <label class="ds-switch">
              <input type="checkbox" role="switch" data-cfg-on="${id}" ${S.cfg.on[id] ? 'checked' : ''}>
              <span class="ds-track" aria-hidden="true"><span class="ds-knob"></span></span>
              <span class="ds-method"><span>${META[id].name}${id === 'klarna' ? ' · Klarna' : ''}</span><span class="ds-where">${where(id)}</span></span>
            </label>
            <span class="ds-move">
              <button type="button" data-move="${i}" data-dir="-1" aria-label="Move ${META[id].name} up" ${i === 0 ? 'disabled' : ''}>${svg('up')}</button>
              <button type="button" data-move="${i}" data-dir="1" aria-label="Move ${META[id].name} down" ${i === S.cfg.order.length - 1 ? 'disabled' : ''}>${svg('chevron')}</button>
            </span>
          </li>`).join('')}
      </ol>
      <div class="ds-chips" role="group" aria-label="Quick setups">
        ${Object.entries({ all: 'All six', card: 'Card only', wallets: 'Wallets + card', none: 'All off' }).map(([p, l]) => `<button type="button" data-preset="${p}" aria-pressed="${presetNow() === p}">${l}</button>`).join('')}
      </div>
      ${S.cfg.on.klarna ? `
      <div class="ds-field is-stack" role="group" aria-labelledby="dl-klarna">
        <span class="ds-row-l"><span class="ds-label" id="dl-klarna">Pay in 4 on orders</span><span class="ds-hint">Klarna allows ${D.money(D.klarnaFloor).replace('.00', '')} to ${D.money(D.klarnaCeil).replace('.00', '')}. Bigger orders need a financing partner.</span></span>
        <div class="ds-range">
          <label><span>From</span><span class="ds-money"><span aria-hidden="true">$</span><input id="k-min" type="number" inputmode="numeric" data-cfg="klarnaMin" min="${D.klarnaFloor / 100}" max="${D.klarnaCeil / 100}" step="5" value="${D.klarnaMin / 100}" aria-label="Pay in 4 from, in dollars"></span></label>
          <label><span>To</span><span class="ds-money"><span aria-hidden="true">$</span><input id="k-max" type="number" inputmode="numeric" data-cfg="klarnaMax" min="${D.klarnaFloor / 100}" max="${D.klarnaCeil / 100}" step="5" value="${D.klarnaMax / 100}" aria-label="Pay in 4 up to, in dollars"></span></label>
        </div>
      </div>` : ''}
      ${S.cfg.on.paypal ? seg('paypalIn', 'PayPal shows in', { express: 'Express', list: 'List' }, S.cfg.paypalIn) : ''}
      ${seg('ineligible', 'Methods an order can’t use', { show: 'Greyed', hide: 'Hidden' }, S.cfg.ineligible, { hint: 'Say, Klarna over its limit' })}
      ${S.cfg.on.google ? seg('gpayIos', 'Google Pay on iPhone', { hide: 'Hide', show: 'Show' }, S.cfg.gpayIos) : ''}`;
    const accentOn = k => (S.cfg.accent || '') === k;
    const custom = !!S.cfg.accent && !(S.cfg.accent in accents());
    const brand = `
      ${seg('theme', 'Merchant', THEMES, S.cfg.theme, { stack: true, hint: 'Logo, fonts, corners and default colour' })}
      <div class="ds-field is-stack" role="radiogroup" aria-labelledby="dl-accent">
        <span class="ds-row-l"><span class="ds-label" id="dl-accent">Accent colour</span><span class="ds-hint">Buttons, links and selected options</span></span>
        <div class="ds-swatches">
          ${Object.entries(accents()).map(([k, l]) => `<label class="ds-swatch" title="${l}"><input type="radio" name="cfg-accent" value="${k}" data-cfg="accent" aria-label="${l}" ${accentOn(k) ? 'checked' : ''}><span class="${k ? '' : 'is-default'}" style="${k ? `--sw:${k}` : ''}"></span></label>`).join('')}
          <label class="ds-swatch ds-custom" title="Your own colour"><input type="color" data-accent value="${custom ? S.cfg.accent : '#005bd3'}" aria-label="Your own colour"><span class="${custom ? 'is-on' : ''}" style="${custom ? `--sw:${S.cfg.accent}` : ''}"></span></label>
          <code class="ds-hex">${S.cfg.accent ? S.cfg.accent.toUpperCase() : 'Default'}</code>
        </div>
        ${accentNote ? `<p class="ds-guard" role="status">${svg('info')}<span>${accentNote}</span></p>` : ''}
      </div>`;
    const tab = S.panelTab || 'merchant';
    const merchant = `
        ${devGroup('Payment methods', methods, 'One ordered list. Wallets go to the express row, the rest to the payment list.')}
        ${devGroup('Checkout fields', `${seg('phone', 'Phone number', { required: 'Required', optional: 'Optional' }, S.cfg.phone)}${seg('b2b', 'Business buyers', { on: 'Offer', off: 'Off' }, S.cfg.b2b, { hint: 'Company, PO, tax-exempt' })}`)}
        ${devGroup('Risk rules', `${seg('tds', 'Ask for 3-D Secure', TDS, S.cfg.tds, { stack: true, hint: 'Moves fraud liability to the bank' })}${seg('cvv', 'Security code doesn’t match', CVV, S.cfg.cvv, { stack: true, hint: 'The card may not be in the buyer’s hands' })}${seg('avs', 'ZIP doesn’t match the card', AVS, S.cfg.avs, { stack: true, hint: 'A strong stolen-card signal' })}${seg('review', 'Review big orders before they ship', REVIEW, S.cfg.review, { stack: true, hint: 'Someone on your team checks them first' })}${seg('achHold', 'Ship bank payments after they clear', ACH_HOLD, S.cfg.achHold, { stack: true, hint: 'Avoids shipping goods that bounce' })}`)}
        ${devGroup('Brand', brand)}`;
    const scenario = `
        ${devGroup('Order', seg('order', 'Products', PRODUCTS, S.key, { attr: 'data-order' }), `Promo code to try: <b>${{ larkspur: 'LARKSPUR10', bold: 'KOVTUN10' }[S.cfg.theme] || 'NORTHWIND10'}</b>`)}
        ${devGroup('Next payment', radios('outcome', 'Result', OUTCOMES, S.cfg.outcome))}
        ${devGroup('Buyer', `${seg('device', 'Device', { apple: 'iPhone', android: 'Android', other: 'Windows' }, S.cfg.device)}${seg('mode', 'Appearance', { light: 'Light', dark: 'Dark', system: 'System' }, S.cfg.mode)}`)}
        ${devGroup('Page', `${seg('fill', 'Form', { filled: 'Filled', empty: 'Empty' }, S.cfg.fill)}${seg('data', 'Data', { sample: 'Sample', worst: 'Long text' }, S.cfg.data)}${seg('page', 'State', { ready: 'Ready', loading: 'Loading', expired: 'Expired' }, S.cfg.page)}`)}`;
    return `
    <aside class="dev" id="dev" aria-label="Checkout setup">
      <div class="dev-head">
        <div>
          <h2 class="dev-title">Checkout setup</h2>
          <p class="ds-note">Not part of the checkout</p>
        </div>
        <button class="dev-close" type="button" data-act="panel" aria-expanded="true" aria-controls="dev" aria-label="Collapse setup">${svg('back')}</button>
      </div>
      <div class="ds-tabs" role="tablist" aria-label="Setup sections">
        ${[['merchant', 'Merchant settings'], ['scenario', 'Try a scenario']].map(([k, l]) => `<button type="button" role="tab" id="pt-${k}" data-act="ptab" data-tab="${k}" aria-selected="${tab === k}" aria-controls="pp-${k}" tabindex="${tab === k ? 0 : -1}">${tab === k ? '<i class="ds-pill" data-vt="pill-ptab" aria-hidden="true"></i>' : ''}<span>${l}</span></button>`).join('')}
      </div>
      <div class="dev-body" role="tabpanel" id="pp-${tab}" aria-labelledby="pt-${tab}">
        ${tab === 'merchant' ? merchant : scenario}
      </div>
      <div class="dev-foot">
        ${tab === 'scenario' ? '<button class="btn-2" type="button" data-act="clear">Clear the form</button><p class="ds-note">Empties every field. Products and setup stay.</p>' : '<p class="ds-note">In the product these live in the merchant admin. Here they apply at once.</p>'}
        <a class="link dev-case" href="/case/" target="_blank" rel="noopener">Case study: how this was made →</a>
      </div>
    </aside>
    <div class="dev-scrim" data-act="panel" data-vt="dev-scrim" aria-hidden="true"></div>`;
  };

  // Delivery fields follow the country: label names, the region list, the postal format and the field order.
  const regionShort = () => { const r = CO().region; if (!r) return ''; const v = val('state') || r.def; return (r.abbr[v] || v) + ' '; };
  const addressRow = () => {
    const c = CO(), p = c.postal;
    const city = field('city', c.city, val('city'), { attrs: 'autocomplete="address-level2" required' });
    const zip = field('zip', p.label, val('zip'), { attrs: `inputmode="${p.mode}" maxlength="${p.max}" autocomplete="postal-code" required` });
    const region = c.region ? `<div class="field"><label for="state">${c.region.label}</label><div class="control select"><select id="state" name="state" autocomplete="address-level1">${c.region.opts.map(o => `<option ${o === (val('state') || c.region.def) ? 'selected' : ''}>${o}</option>`).join('')}</select>${svg('chevron', 'ic trail')}</div></div>` : '';
    return c.region ? `<div class="row-3">${city}${region}${zip}</div>` : `<div class="row-2">${c.postalFirst ? zip + city : city + zip}</div>`;
  };

  const skeleton = () => `
    <div class="skel-wrap" role="status" aria-busy="true"><span class="sr-only">Loading checkout</span>
      <span class="skel skel-title"></span>
      <span class="skel skel-field"></span>
      ${[1, 2, 3].map(() => `<span class="skel skel-head"></span><span class="skel skel-field"></span><span class="skel skel-field"></span>`).join('')}
    </div>`;

  const captureValues = () => document.querySelectorAll('#checkout input[id], #checkout select[id]').forEach(el => { if (el.type !== 'radio' && el.type !== 'checkbox' && el.id !== 'country') S.values[el.id] = el.value; });

  // ---------- render ----------
  // the button that opened it, even where a tap doesn't focus buttons (Safari)
  const opener = el => { const a = el && el.isConnected ? el : document.activeElement; if (!a || a === document.body) return null; return a.id ? '#' + a.id : a.dataset.act ? `[data-act="${a.dataset.act}"]${a.dataset.id ? `[data-id="${a.dataset.id}"]` : ''}` : a.classList.contains('pay') ? '.pay' : null; };
  const openDialog = (d, focus, from) => { S.opener = opener(from) || S.opener; S.dialog = d; render(focus); };
  let firstRender = true;
  // Every state change goes through render(). The panel and provider windows have their own path.
  function render(focusSel) {
    const look = S.cfg.page + '|' + S.cfg.theme + '|' + S.cfg.mode;
    if (!firstRender && S.lastLook && look !== S.lastLook) return crossfade(() => paint(focusSel, true), S.lastLook.split('|')[0] === S.cfg.page);
    paint(focusSel);
  }
  function paint(focusSel, still) {
    const lineMap = () => Object.fromEntries($$('.side .sum-line, .sum-panel .sum-line').map(l => [(l.closest('.sum-panel') ? 'm|' : '') + l.querySelector('dt').firstChild.textContent, l.querySelector('dd').textContent]));
    const prevLines = lineMap();
    const prevTotal = S.lastTotal, prevStatus = S.lastStatus;
    const instant = S.instant; S.instant = false;
    tiltFlat();   // a tilted card would be measured tilted, and its rows would glide down onto the flat one
    const before = !firstRender && !instant && !still ? measure() : null;
    const wasPlaced = !!S.lastPlaced; S.lastPlaced = !!S.placed; S.lastLook = S.cfg.page + '|' + S.cfg.theme + '|' + S.cfg.mode;
    const devScroll = $('.dev-body') ? $('.dev-body').scrollTop : 0;
    const itemsScroll = $('.side .items') ? $('.side .items').scrollTop : 0;
    const prevAmts = $$('.stmt-amt').map(el => el.textContent);
    // keep what the buyer typed across re-renders
    if (S.noCapture) S.noCapture = false;
    else captureValues();
    const ae = document.activeElement;
    const keep = ae && ae !== document.body && app.contains(ae)
      ? (ae.id ? '#' + ae.id : ae.name && ae.value ? `[name="${ae.name}"][value="${ae.value}"]` : ae.dataset.cfgOn ? `[data-cfg-on="${ae.dataset.cfgOn}"]` : ae.dataset.move ? `[data-move="${ae.dataset.move}"][data-dir="${ae.dataset.dir}"]`: ae.dataset.cfg ? `[data-cfg="${ae.dataset.cfg}"]` : ae.dataset.act ? `[data-act="${ae.dataset.act}"]` : null)
      : null;

    document.title = { northwind: 'Northwind', larkspur: 'Larkspur', bold: 'Kovtun Design Store' }[S.cfg.theme] + ' Checkout';
    document.body.classList.toggle('is-paying', S.status !== 'idle' && !S.placed);
    document.body.dataset.theme = S.cfg.theme; document.body.dataset.mode = S.cfg.mode === 'system' ? (DARK.matches ? 'dark' : 'light') : S.cfg.mode;
    applyAccent();
    document.body.classList.toggle('dev-open', S.panel);
    const D = D0(), m = D.money, M = D.merchant;
    const pl = placement(), defs = METHODS(D);
    if (S.cfg.ineligible === 'hide') pl.list = pl.list.filter(id => !defs[id].disabled);
    S.list = pl.list;
    const eligible = pl.list.filter(id => !defs[id].disabled);
    if (!eligible.includes(S.pay)) {
      const was = S.pay; S.pay = eligible[0] || null;
      if (was && defs[was] && S.pay && S.status === 'idle') { const msg = `${defs[was].name} isn’t available for this order now, so we switched to ${defs[S.pay].name}.`; S.alert = { where: 'pay', kind: 'info', title: 'Payment method changed.', text: msg.replace(/^/, '') }; announce(msg); }
    }
    const single = pl.list.length === 1;

    const billing = S.billingSame ? '' : `
      <div class="billing" role="group" aria-labelledby="billing-title">
        <p class="sub-title" id="billing-title">Billing address</p>
        ${field('b-addr', 'Street address', val('b-addr'), { attrs: 'autocomplete="billing address-line1" required' })}
        <div class="row-2">
          ${field('b-city', 'City', val('b-city'), { attrs: 'autocomplete="billing address-level2" required' })}
          ${field('b-zip', CO().postal.label, val('b-zip'), { attrs: `inputmode="${CO().postal.mode}" maxlength="${CO().postal.max}" autocomplete="billing postal-code" required` })}
        </div>
      </div>`;

    const paySection = pl.list.length === 0 ? `
      <div class="empty-box">${pl.express.length ? 'Choose a way to pay above.' : `No payment methods are available for this order. Contact ${M.name} at ${M.support.email}.`}</div>
      <div class="group pay-group">${dueCard(D, true)}</div>` : `
      ${pl.list.includes('card') ? `<p class="enc">${svg('lock')}Encrypted. ${M.name} never sees your card number.</p>` : ''}
      <fieldset class="methods">
        <legend class="sr-only">Payment method</legend>
        ${pl.list.map(id => method(id, defs[id], single)).join('')}
      </fieldset>
      <div class="group pay-group">
        ${dueCard(D, true)}
        ${alertBox('pay')}
        ${S.pay ? payButton(D) : ''}
        ${S.pay ? `<p class="pay-note">By ${S.pay === 'card' ? 'paying' : 'continuing'} you agree to ${M.name}’s <a class="link" href="#terms">Terms</a> and <a class="link" href="#refunds">Refund policy</a>.${D.domestic ? '' : ' Charged in US dollars; your bank may add a foreign transaction fee.'}</p>` : ''}
      </div>`;

    const placedCopy = () => {
      const p = S.placed;
      if (p.via === 'bank') return p.manual
        ? `<b>Payment pending verification.</b> If the deposits to ${S.bank.linked ? S.bank.linked.label : 'your account'} aren’t confirmed within 10 days, the order is cancelled.`
        : '<b>Payment pending.</b> If your bank returns the payment, we email you before anything ships.';
      if (p.via === 'klarna') return `<b>First payment of ${m(D.klarna.first)} paid with Klarna.</b> Klarna emails you the schedule for the other 3.`;
      return `<b>${m(D.total)} is held on ${S.placed.label}.</b> It’s charged when your order ships.`;
    };

    // What happens next, in the order the buyer will see it. The first step has already happened.
    const nextSteps = () => {
      const p = S.placed, st = statement(D, p.via), eta = D.selectedShipping.eta;
      const steps = p.via === 'bank' ? (p.manual
          ? [['Today', 'Two small deposits sent to your account'], ['Within 10 days', 'Confirm them from our email'], ['Then', 'Your order ships once it clears']]
          : [['Today', `${m(D.total)} debit submitted`], ['In 3–5 business days', 'Your bank clears the payment'], ['Then', 'Your order ships']])
        : p.via === 'klarna' ? [['Today', `${m(D.klarna.first)} paid with Klarna`], ['Ships', eta], ['Every 2 weeks', `3 × ${m(D.klarna.rest)} to Klarna`]]
        : [['Today', `${m(D.total)} held on ${p.label}`], ...(bigOrder(D) ? [['Within 2 hours', 'Our team checks orders this size']] : []), ['Ships', eta], ['When it ships', `Charged as ${st.name}`]];
      return `<div class="next-steps"><p class="sub-title" id="ns-title">What happens next</p><div class="ns-track" style="--n:${steps.length}"><span class="ns-line" aria-hidden="true"></span><ol aria-labelledby="ns-title">${steps.map(([w, t], i) => `<li class="${i ? '' : 'is-done'}"><span class="ns-dot" aria-hidden="true">${i ? '' : svg('check')}</span><span class="ns-text"><b>${w}</b><span>${t}</span></span></li>`).join('')}</ol></div></div>`;
    };

    const sheet = S.cfg.page === 'loading' ? skeleton()
      : S.cfg.page === 'expired' ? `
      <div class="placed">
        <span class="placed-mark is-muted">${svg('clock')}</span>
        <h1 class="title">This checkout has expired</h1>
        <p class="placed-lead">For your security, checkout sessions end after 30 minutes without activity. Nothing was charged, and your cart is saved.</p>
        <a class="pay pay-link" href="#cart">Return to cart</a>
      </div>`
      : S.placed ? `
      <div class="placed" tabindex="-1" id="placed">
        <span class="placed-mark">${svg('check').replace('<path', '<path pathLength="1"')}</span>
        <h1 class="title">Thanks, ${val('first') || D.buyer.first}. Your order is placed.</h1>
        <p class="placed-lead">Order <b class="num">${S.placed.id}</b>. A receipt is on its way to <b>${val('email') || D.buyer.email}</b>.</p>
        ${S.placed.via === 'bank' ? `<p class="note-box">${placedCopy()}</p>` : ''}
        ${nextSteps()}
        ${dueCard(D, true, S.placed.via).replace('due-m', 'due-placed')}
        <dl class="placed-facts">
          <div><dt>Payment</dt><dd>${S.placed.label}</dd></div>
          <div><dt>Delivery</dt><dd>${D.selectedShipping.name} · ${D.selectedShipping.eta}</dd></div>
          <div><dt>Ship to</dt><dd>${val('addr') || D.buyer.street}, ${val('city') || D.buyer.city}, ${regionShort()}${val('zip') || D.buyer.zip}, ${CO().name}</dd></div>
        </dl>
        <button class="btn-2" type="button" data-act="restart">Back to checkout (prototype)</button>
      </div>` : `
      <form id="checkout" novalidate>
      <div class="sheet-top">
        <h1 class="title" tabindex="-1">Checkout</h1>
        <a class="back" href="#store">${svg('back')}Back to store</a>
      </div>

      ${pl.express.length ? `
      <section class="express" aria-label="Express checkout">
        <div class="wallets n-${pl.express.length}">${pl.express.map(wallet).join('')}</div>
        <p class="express-note"><span>Pay with the address and card saved in ${(names => names.length > 1 ? names.slice(0, -1).join(', ') + ' or ' + names[names.length - 1] : names[0])(pl.express.map(id => META[id].name))}.</span></p>
        ${alertBox('express')}
      </section>
      ${pl.list.length ? '<div class="or"><span>or fill in your details</span></div>' : ''}` : ''}

      <div class="err-sum" id="err-sum" tabindex="-1" ${S.showSum && Object.keys(S.errors).length ? '' : 'hidden'}></div>

      <section class="sec" aria-labelledby="s-info" data-sec="s-info">
        ${secHead('1', 's-info', 'Contact', false)}
        <div class="sec-body">
          <div class="row-2">
            ${field('first', 'First name', val('first'), { attrs: 'autocomplete="given-name" required' })}
            ${field('last', 'Last name', val('last'), { attrs: 'autocomplete="family-name" required' })}
          </div>
          ${field('email', 'Email', val('email'), { help: 'for your receipt', attrs: 'type="email" autocomplete="email" required' })}
          <div class="field" role="group" aria-labelledby="tel-label">
            <label for="tel" id="tel-label">Phone <span class="help">${S.cfg.phone === 'optional' ? 'optional, ' : ''}for delivery updates</span></label>
            <div class="control tel">
              <span class="dial"><select id="country" aria-label="Country, sets the phone code and the delivery address" autocomplete="country">${Object.entries(COUNTRIES).map(([k, c]) => `<option value="${k}" ${k === S.country ? 'selected' : ''}>${k} ${c.dial}</option>`).join('')}</select>${svg('chevron')}</span>
              <input id="tel" name="tel" type="tel" value="${esc(val('tel'))}" autocomplete="tel-national" ${S.cfg.phone === 'optional' ? '' : 'required'}>
            </div>
          </div>
          ${S.cfg.b2b === 'on' ? `<div class="group biz">
            <label class="check"><input type="checkbox" name="biz" ${S.biz ? 'checked' : ''}><span class="box" aria-hidden="true">${svg('check')}</span>Buying for a business</label>
            ${S.biz ? `<div class="biz-fields" role="group" aria-label="Business details">
              <div class="row-2">
                ${field('company', 'Company', val('company'), { attrs: 'autocomplete="organization" required' })}
                ${field('po', 'PO number', val('po'), { help: 'optional', attrs: 'autocomplete="off"' })}
              </div>
              <label class="check"><input type="checkbox" name="tax-exempt" ${S.taxExempt ? 'checked' : ''}><span class="box" aria-hidden="true">${svg('check')}</span>Tax-exempt purchase</label>
              ${S.taxExempt ? '<p class="method-note">Tax is charged now and refunded once your exemption certificate is approved. We’ll email you a secure link to upload it.</p>' : ''}
            </div>` : ''}
          </div>` : ''}
        </div>
      </section>

      <section class="sec" aria-labelledby="s-delivery" data-sec="s-delivery">
        ${secHead('2', 's-delivery', 'Delivery', false)}
        <div class="sec-body">
          <div class="group">
            ${field('addr', 'Delivery address', val('addr'), { lead: 'search', attrs: 'autocomplete="address-line1" required' })}
            ${S.apt ? field('apt', 'Apartment, suite, etc.', val('apt'), { help: 'optional', attrs: 'autocomplete="address-line2"' })
                    : `<button class="link-btn add" type="button" data-act="apt">${svg('plus')}Add apartment, suite, etc.</button>`}
            ${addressRow()}
          </div>
          <fieldset class="group ship">
            <legend class="sub-title">Shipping</legend>
            ${D.known ? `<div class="opts">
            ${D.shippingOptions.map(o => `<label class="opt">
              <input type="radio" name="ship" value="${o.id}" ${o.id === D.selectedShipping.id ? 'checked' : ''}>
              <span class="radio" aria-hidden="true"></span>
              <span class="opt-text"><span class="opt-name">${o.name}</span><span class="opt-meta">${o.eta}${S.cfg.theme === 'bold' ? `<span class="truck" aria-hidden="true">${svg('truck')}</span>` : ''}</span></span>
              <span class="opt-price num">${m(o.cents)}</span>
            </label>`).join('')}
            </div>` : '<p class="empty-box">Enter your delivery address to see shipping options.</p>'}
          </fieldset>
          <div class="group">
            <label class="check"><input type="checkbox" name="billing-same" ${S.billingSame ? 'checked' : ''}><span class="box" aria-hidden="true">${svg('check')}</span>Billing address same as delivery</label>
            ${billing}
          </div>
        </div>
      </section>

      <section class="sec pay-sec" aria-labelledby="s-pay">
        ${secHead('3', 's-pay', 'Payment', false)}
        <div class="sec-body">${paySection}</div>
      </section>
      </form>`;

    const dialog = S.dialog ? dialogHtml(D) : '';
    // Phone: the total and Pay stay under the thumb while the form scrolls; the bar steps aside when the real Pay button is on screen.
    const paybar = S.cfg.page === 'ready' && !S.placed && S.pay !== 'paypal' ? `
      <div class="paybar" aria-hidden="true">
        <span class="paybar-sum"><span class="paybar-label">${D.known ? 'Total due' : 'Total so far'}</span><span class="paybar-total num" data-total>${m(D.total)}</span></span>
        <button class="pay paybar-pay" type="button" data-act="paybar" tabindex="-1">${svg('lock')}<span>${S.pay === 'klarna' ? 'Continue' : 'Pay'}</span></button>
      </div>` : '';

    app.innerHTML = `
    ${devPanel()}
    <div class="co" ${S.dialog || (S.panel && window.innerWidth < 1200) ? 'inert' : ''}>
      <header class="co-head">
        <div class="co-head-in">
          <a class="brand" href="#store">${mMark('brand-mark')}<span>${M.name}</span></a>
          <span class="secure">${svg('lock')}<span class="secure-text">Secure checkout</span></span>
        </div>
      </header>

      ${S.cfg.page === 'ready' ? `
      <button class="sumbar" type="button" data-act="sumbar" aria-expanded="${S.sumOpen}" aria-controls="sum-panel">
        ${thumb(D.items[0].id, 'sumbar-thumb')}
        <span class="sumbar-label">${S.sumOpen ? 'Hide order' : `Your order · ${plural(D.units, 'item')}`} ${svg('chevron')}</span>
        <span class="sumbar-sum"><span class="sumbar-total num" data-total>${m(D.total)}</span>${D.known ? '' : '<span class="sumbar-more">+ shipping &amp; tax</span>'}</span>
      </button>
      ${S.sumOpen ? `<div class="sum-panel" id="sum-panel">${summary(D, '-m')}</div>` : ''}` : ''}

      <div class="co-grid">
        <main class="sheet">${sheet}</main>
        <aside class="side" aria-label="Order summary">
          <div class="side-in">${S.cfg.page === 'loading' ? skeleton() : S.cfg.page === 'expired' ? '' : summary(D, '')}</div>
        </aside>
      </div>

      <footer class="co-foot">
        <div class="foot-store">
          <p class="foot-help">Questions about your order? <a href="mailto:${M.support.email}">${M.support.email}</a> · <a href="tel:${M.support.tel}">${M.support.phone}</a></p>
          <nav class="policies" aria-label="Store policies"><a href="#refunds">Refunds</a><a href="#shipping">Shipping</a><a href="#privacy">Privacy</a><a href="#terms">Terms</a></nav>
        </div>
        <p class="powered">Payments by ${M.platform}</p>
      </footer>
    </div>
    ${paybar}
    ${dialog}`;

    // While a payment is in flight the order can't change under it: the steps and the promo field rest until it settles.
    const paying = S.status === 'processing' || S.status === 'waiting' || S.status === 'success';
    $$('#checkout .sec:not(.pay-sec), #checkout .pay-sec .methods, #checkout .pay-sec .enc, .express .wallets, .dev-body, .side .promo-form, .sum-panel .promo-form, .side .promo-on, .sum-panel .promo-on, .side [data-act=promo-open], .sum-panel [data-act=promo-open]').forEach(el => { el.inert = paying; });
    document.body.classList.toggle('is-paying', paying);
    const devBody = $('.dev-body'); if (devBody) devBody.scrollTop = devScroll;   // the panel keeps its place
    const itemsBox = $('.side .items'); if (itemsBox) itemsBox.scrollTop = itemsScroll;
    // restore errors
    Object.entries(S.errors).forEach(([id, msg]) => showError(id, msg, true));
    [...valid].forEach(id => { const el = document.getElementById(id); if (el && !S.errors[id] && !problem(el)) setValid(id, true, true); });
    { const otp = document.getElementById('tds-code'); if (otp) syncOtp(otp, false); }
    { const b = $('#err-sum'); if (b) { const h = errSumHtml(); b.innerHTML = h; b.hidden = !h; } }
    syncSections(); requestAnimationFrame(() => syncPaybar());
    // Bold: the money card's colour field moves on to the next colour when the total changes
    if (S.cfg.theme === 'bold' && S.lastTotal !== null && S.lastTotal !== D.total && !S.placed) { S.field = ((S.field || 0) + 1) % 3; requestAnimationFrame(() => $$('.due').forEach(el => { el.dataset.f = S.field; })); }
    if (S.lastTotal !== null && S.lastTotal !== D.total && !S.placed) announce(`Total updated to ${m(D.total)}`);
    S.lastTotal = D.total;
    S.known = D.known;
    const f = (focusSel && document.querySelector(focusSel)) || (keep && document.querySelector(keep));
    if (f) f.focus({ preventScroll: true });   // motion first, then bring it into view if it isn't
    S.lastStatus = S.status;
    if (instant) fxQueue.length = 0;

    if (firstRender) { firstRender = false; if (S.cfg.page === 'ready' && !S.placed) entrance(); }
    // money that changed rolls to its new value
    else if (prevTotal !== null && !S.placed && S.cfg.page === 'ready') {
      const now = lineMap();
      $$('.side .sum-line, .sum-panel .sum-line').forEach(l => { const k = (l.closest('.sum-panel') ? 'm|' : '') + l.querySelector('dt').firstChild.textContent; if (k in prevLines && prevLines[k] !== now[k]) anim(l.querySelector('dd'), [{ opacity: .3, filter: 'blur(2px)' }, { opacity: 1, filter: 'blur(0px)' }], { duration: 220, easing: 'ease' }); });
      $$('.stmt-amt').forEach((el, i) => { if (prevAmts[i] && prevAmts[i] !== el.textContent) roll(el, prevAmts[i], el.textContent, { dir: 1, delay: 60 }); });
      if (prevTotal !== D.total) $$('[data-total]').forEach(el => roll(el, m(prevTotal), m(D.total), { dir: D.total > prevTotal ? 1 : -1, delay: 60 }));
    }
    if (before) {
      const swapped = wasPlaced !== !!S.placed;
      if (swapped && window.scrollY > 0) window.scrollTo(0, 0);   // a new page starts at its top
      const own = S.skipSide; S.skipSide = null;   // the item list animates itself (see 'items')
      motion(before, swapped ? el => !!el.closest('.sheet') && !el.matches('.sheet') : own ? el => !!el.closest(own) : null, swapped ? '.side-in' : null);
      lift = new Set();
      if (swapped) sheetSwap(before);
    }
    if (f && f !== document.body) { const r = f.getBoundingClientRect(); if (r.bottom > innerHeight || r.top < 0) f.scrollIntoView({ block: 'center', behavior: RM.matches || !before ? 'auto' : 'smooth' }); }
    fxQueue.splice(0).forEach(fn => { try { fn(D, { prevStatus }); } catch (err) { /* an effect never blocks the next */ } });
  }

  // The sheet changes page (the order is placed, or back to checkout): the new content rises in, in
  // reading order, and the sheet's edge follows it instead of jumping.
  function sheetSwap(old) {
    const sh = $('.sheet'); if (!sh) return;
    const kids = $$('.sheet .placed > *, .sheet #checkout > *');
    kids.forEach((el, i) => {
      const delay = RM.matches ? 0 : Math.min(i, 4) * 30;
      anim(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 200, delay: delay + 60, easing: EASE, fill: 'backwards' });
      anim(el, [{ transform: 'translateY(10px)' }, { transform: 'none' }], { duration: 440, delay, easing: SMOOTH, fill: 'backwards', motionOnly: true });
    });
    const x = [...old.map.values()].find(v => v.el.classList.contains('sheet'));
    if (!x || RM.matches) return;
    // the page that was there fades where it stood (only the part that was on screen)
    const g = x.el; disarm(g); g.classList.add('is-ghost');
    const top = Math.max(x.r.top, 0), h = Math.min(x.r.bottom, innerHeight) - top;
    if (h > 0) {
      g.style.cssText += `;position:fixed; left:${x.r.left}px; top:${top}px; width:${x.r.width}px; height:${h}px; margin:0; z-index:3; pointer-events:none; overflow:clip; box-shadow:none`;
      const inner = document.createElement('div'); inner.style.marginTop = (x.r.top - top) + 'px';
      while (g.firstChild) inner.appendChild(g.firstChild);
      g.appendChild(inner); app.appendChild(g);
      const ga = g.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, easing: 'ease', fill: 'forwards' });
      ga.onfinish = ga.oncancel = () => g.remove();
    }
    const s = sh.getBoundingClientRect(), from = Math.min(x.r.height, Math.max(s.height, innerHeight - s.top + 24));
    if (Math.abs(from - s.height) < 2) return;
    sh.style.overflow = 'visible clip';
    const a = sh.animate([{ height: from + 'px' }, { height: s.height + 'px' }], { duration: 520, easing: SMOOTH });
    a.onfinish = a.oncancel = () => { sh.style.overflow = ''; };
  }

  // First view: the page settles in once. Nothing else plays on load.
  function entrance() {
    const parts = [...$$('.sheet #checkout > *:not([hidden])').slice(0, 5), $('.side-in')].filter(Boolean);
    parts.forEach((el, i) => {
      const delay = (el.matches('.side-in') ? 1 : i) * 40;
      anim(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 320, delay, easing: 'ease', fill: 'backwards' });
      anim(el, [{ transform: 'translateY(14px)' }, { transform: 'none' }], { duration: 560, delay, easing: SMOOTH, fill: 'backwards', motionOnly: true });
    });
  }

  // The order is placed: the statement line in the receipt is the one the buyer saw before paying.
  // It doesn't fly there (a part of the card leaping across a page that is being replaced reads as a glitch);
  // only its status, now "Pending", fades in.
  function flyStatement(from) {
    if (!from || RM.matches) return;
    const tgt = $$(innerWidth >= 1000 ? '.side .stmt-row' : '.placed .due .stmt-row').find(el => el.getBoundingClientRect().width > 0);
    const meta = tgt && tgt.querySelector('.stmt-meta');
    if (meta) anim(meta, [{ opacity: 0, filter: 'blur(2px)' }, { opacity: 1, filter: 'blur(0px)' }], { duration: 320, delay: 200, easing: 'ease', fill: 'backwards' });
  }
  // Bold: the statement line prints like a receipt, then the colour fields wipe across the card once.
  function printReceipt() {
    if (RM.matches) return;
    const card = $$('.side .due, .placed .due').find(el => el.getBoundingClientRect().width > 0); if (!card) return;
    // on a phone the card sits below the fold: play the moment when it scrolls into view, not unseen
    const r = card.getBoundingClientRect();
    if (r.top > innerHeight || r.bottom < 0) {
      card.querySelector('.stmt-row').style.opacity = 0;
      const io = new IntersectionObserver(es => { if (es[0].isIntersecting) { io.disconnect(); card.querySelector('.stmt-row').style.opacity = ''; playReceipt(card, -350); } }, { threshold: .6 });
      io.observe(card); return;
    }
    playReceipt(card);
  }
  function playReceipt(card, d = 0) {
    const row = card.querySelector('.stmt-row'), desc = card.querySelector('.descriptor');
    if (row) anim(row, [{ clipPath: 'inset(0 0 100% 0)', transform: 'translateY(-8px)' }, { clipPath: 'inset(0)', transform: 'none' }], { duration: 520, delay: 900 + d, easing: 'cubic-bezier(0.23, 1, 0.32, 1)', fill: 'backwards' });
    if (desc) { const n = desc.textContent.length; anim(desc, [{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0)' }], { duration: n * 34, delay: 1150 + d, easing: `steps(${n}, end)`, fill: 'backwards' }); }
    const w = document.createElement('span'); w.className = 'wipe'; w.setAttribute('aria-hidden', 'true'); w.innerHTML = '<i></i><i></i><i></i><i></i>'; card.appendChild(w);
    [...w.children].forEach((b, i) => anim(b, [{ transform: 'translateX(-101%)' }, { transform: 'translateX(0)', offset: .45 }, { transform: 'translateX(0)', offset: .55 }, { transform: 'translateX(101%)' }], { duration: 1000, delay: 80 + i * 60, easing: 'cubic-bezier(0.77, 0, 0.175, 1)', fill: 'both' }));
    setTimeout(() => w.parentNode && w.parentNode.removeChild(w), 1500);
  }
  // Bold: choosing a method gets a small, specific reply from its own mark. Once per choice, off with reduced motion.
  function methodHello(id) {
    if (RM.matches) return;
    const head = $(`input[name=pay][value="${id}"]`); const marks = head && head.closest('.method-head').querySelector('.marks'); if (!marks) return;
    const E = 'cubic-bezier(0.23, 1, 0.32, 1)';
    if (id === 'card') [...marks.children].forEach((m, i) => anim(m, [{ transform: 'none' }, { transform: 'translateY(-6px)', offset: .4 }, { transform: 'translateY(1px)', offset: .75 }, { transform: 'none' }], { duration: 420, delay: i * 55, easing: 'ease-out' }));
    else if (id === 'bank') {
      const ic = marks.querySelector('svg'); if (!ic) return;
      const coin = document.createElement('span'); coin.className = 'coin'; coin.setAttribute('aria-hidden', 'true'); marks.appendChild(coin);
      anim(coin, [{ opacity: 0, transform: 'translate(-50%, -18px)' }, { opacity: 1, transform: 'translate(-50%, -6px)', offset: .5 }, { opacity: 0, transform: 'translate(-50%, 2px) scale(.6)' }], { duration: 520, easing: 'cubic-bezier(0.55, 0, 0.9, 0.4)' }).onfinish = () => coin.parentNode && coin.parentNode.removeChild(coin);
      anim(ic, [{ transform: 'none' }, { transform: 'none', offset: .45 }, { transform: 'translateY(2px) scaleY(.92)', offset: .6 }, { transform: 'translateY(-1px)', offset: .8 }, { transform: 'none' }], { duration: 560, easing: E });
    }
    else if (id === 'klarna') { const b = marks.querySelector('.klarna-badge') || marks.firstElementChild; anim(b, [{ transform: 'none' }, { transform: 'scale(1.18, .84)', offset: .25 }, { transform: 'scale(.92, 1.1)', offset: .55 }, { transform: 'scale(1.03, .98)', offset: .8 }, { transform: 'none' }], { duration: 560, easing: 'ease-out' }); }
    else [...marks.children].forEach(m => anim(m, [{ transform: 'none' }, { transform: 'scale(1.12)', offset: .4 }, { transform: 'none' }], { duration: 360, easing: E }));
  }
  // The timeline draws itself once: today is done, the rest follow.
  function playSteps() {
    const box = $('.next-steps'); if (!box) return;
    const line = box.querySelector('.ns-line'), lis = $$('.next-steps li');
    const across = matchMedia('(min-width: 600px)').matches;
    anim(line, [{ clipPath: across ? 'inset(0 100% 0 0)' : 'inset(0 0 100% 0)' }, { clipPath: 'inset(0)' }], { duration: 900, delay: 420, easing: SMOOTH, fill: 'backwards' });
    lis.forEach((li, i) => {
      const d = 420 + i * 240;
      pop(li.querySelector('.ns-dot'), { delay: d, fill: 'backwards' });
      anim(li.querySelector('.ns-text'), [{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 360, delay: d + 40, easing: EASE, fill: 'backwards' });
    });
    if (lis[0]) drawCheck(lis[0].querySelector('svg'), { delay: 560 });
  }

  // 3-D Secure code: one real input (so paste, autofill and screen readers work) drawn as six cells.
  function syncOtp(input, typed) {
    const cells = $$('.otp-cell'); if (!cells.length) return;
    const v = input.value;
    // the cells only append and delete from the end, so the caret always sits at the end
    if (document.activeElement === input) input.setSelectionRange(v.length, v.length);
    // typing again clears the last error: the buyer is fixing it
    const fl = input.closest('.field');
    if (typed && fl && fl.classList.contains('is-error')) {
      fl.classList.remove('is-error'); input.removeAttribute('aria-invalid'); input.removeAttribute('aria-describedby');
      const er = document.getElementById('tds-err'); if (er) shrink(er, () => er.remove());
      if (S.dialog) S.dialog = { ...S.dialog, error: '' };
    }
    cells.forEach((c, i) => {
      const ch = v[i] || '';
      if (c.textContent !== ch) { c.textContent = ch; if (ch && typed) anim(c, [{ opacity: .3, transform: 'scale(.86)' }, { opacity: 1, transform: 'none' }], { duration: T.quick, easing: EASE }); }
      c.classList.toggle('is-filled', !!ch);
      c.classList.toggle('is-active', i === Math.min(v.length, 5));
    });
    if (typed && v.length === 6 && S.dialog && !S.dialog.verifying) {
      clearTimeout(S.otpTimer);
      S.otpTimer = setTimeout(() => { const el = document.getElementById('tds-code'), b = app.querySelector('[data-act=dlg-3ds]'); if (el && el.value.length === 6 && b) b.click(); }, 280);
    }
  }

  // ---------- provider windows and the bank's 3-D Secure step (stand-ins for UI the platform doesn't own) ----------
  function dialogHtml(D) {
    const d = S.dialog, m = D.money;
    const act = (label, a) => d.state === 'busy' ? '<button class="pay is-busy" type="button" aria-disabled="true" aria-busy="true"><span class="spin" aria-hidden="true"></span><span class="sr-only">Processing…</span></button>'
      : d.state === 'done' ? `<button class="pay is-success" type="button" aria-disabled="true">${svg('check')}<span>Approved</span></button>`
      : `<button class="pay" type="button" data-act="${a || 'dlg-approve'}">${label}</button>`;
    const shell = (title, body, actions, note) => `
      <div class="dialog-back" data-vt="dlg-back">
        <div class="dialog" data-vt="dlg" role="dialog" aria-modal="true" aria-labelledby="dlg-title">
          <span class="dialog-grab" aria-hidden="true"></span>
          <p class="dialog-kicker">${note}</p>
          <h2 class="dialog-title" id="dlg-title">${title}</h2>
          ${body}
          <div class="dialog-actions">${d.state ? actions.replace(/<button class="pay"[^]*?<\/button>/, act()).replace(/data-act="dlg-cancel"/, 'data-act="dlg-cancel" disabled') : actions}</div>
        </div>
      </div>`;
    if (d.type === 'wallet') {
      const name = META[d.id].name;
      if (d.id === 'paypal' && S.cfg.outcome === 'blocked' && !d.redirect) return shell('Your browser blocked the PayPal window',
        `<p class="dialog-text">We can take you to PayPal in this tab instead. You’ll come back here after you approve the payment, with your cart as it is.</p>`,
        `<button class="pay" type="button" data-act="dlg-redirect">Continue to PayPal</button><button class="btn-2" type="button" data-act="dlg-cancel">Cancel</button>`, 'Pop-up blocked');
      if (d.id === 'apple' && S.cfg.device === 'other') return shell('Pay with your iPhone',
        `<div class="qr" aria-hidden="true"></div><p class="dialog-text">Scan the code with your iPhone camera, then confirm <b class="num">${m(D.total)}</b> with Face ID. Your card and address come from your iPhone.</p>`,
        `<button class="pay" type="button" data-act="dlg-approve">Confirmed on iPhone</button><button class="btn-2" type="button" data-act="dlg-cancel">Cancel</button>`,
        'Prototype stand-in for the Apple Pay code');
      if (d.id === 'paypal' && d.redirect) return shell('Finish on PayPal',
        `<p class="dialog-text">You’re on PayPal in this tab. Log in and approve <b class="num">${m(D.total)}</b>, then you come back here to your order.</p>`,
        `<button class="pay" type="button" data-act="dlg-approve">Approve on PayPal</button><button class="btn-2" type="button" data-act="dlg-cancel">Back to checkout</button>`,
        'Prototype stand-in for the PayPal page');
      return shell(`Finish in ${name}`,
        `<p class="dialog-text">${name} opens its own window with your saved card and address. Shipping and tax update there; you pay <b class="num">${m(D.total)}</b>.</p>`,
        `<button class="pay" type="button" data-act="dlg-approve">Approve in ${name}</button><button class="btn-2" type="button" data-act="dlg-cancel">Cancel</button>`,
        `Prototype stand-in for the ${name} window`);
    }
    if (d.type === 'klarna') return shell('Finish on Klarna',
      `<p class="dialog-text">Klarna checks eligibility and shows your schedule: <b class="num">${m(D.klarna.first)}</b> today, then 3 × ${m(D.klarna.rest)} every 2 weeks.</p>`,
      `<button class="pay" type="button" data-act="dlg-approve">Approve in Klarna</button><button class="btn-2" type="button" data-act="dlg-cancel">Close Klarna</button>`,
      'Prototype stand-in for the Klarna window');
    if (d.type === 'bank') return shell('Link your bank',
      `<p class="dialog-text">Log in to your bank in a secure window. ${D.merchant.name} never sees your login.</p>
       <ul class="bank-list">${['Chase', 'Bank of America', 'Wells Fargo', 'Capital One'].map(b => `<li><button type="button" data-act="dlg-bank" data-bank="${b}">${svg('bank')}<span>${b}</span>${svg('next')}</button></li>`).join('')}</ul>`,
      `<button class="link-btn" type="button" data-act="dlg-manual">Enter account details instead</button><button class="btn-2" type="button" data-act="dlg-cancel">Cancel</button>`,
      'Prototype stand-in for the bank-linking window');
    if (d.type === '3ds') {
      const c = cardNow();
      const program = c.brand && c.brand.name === 'Mastercard' ? 'Mastercard ID Check' : c.brand && c.brand.name === 'American Express' ? 'American Express SafeKey' : c.brand && c.brand.name === 'Discover' ? 'Discover ProtectBuy' : 'Visa Secure';
      return shell('Confirm it’s you',
        `<div class="issuer-bar"><span>${program}</span><span>Your card issuer’s page</span></div><p class="dialog-text">Your bank sent a 6-digit code to the phone it has on file for this ${m(D.total)} payment with ${c.brand ? c.brand.name : 'your card'} •• ${c.last4}.</p>
         <div class="field otp-field ${d.error ? 'is-error' : ''}"><label for="tds-code">Code from your bank</label><div class="otp"><input id="tds-code" class="otp-input" inputmode="numeric" maxlength="6" autocomplete="one-time-code" spellcheck="false" value="${esc(d.code)}" ${d.error ? 'aria-invalid="true" aria-describedby="tds-err"' : ''}><span class="otp-cells" aria-hidden="true">${'<span class="otp-cell"></span>'.repeat(6)}</span></div>${d.error ? `<p class="err" id="tds-err">${d.error}</p>` : ''}</div>`,
        `<button class="pay" type="button" data-act="dlg-3ds">Confirm</button><button class="btn-2" type="button" data-act="dlg-cancel">Cancel</button>`,
        'From your bank, not the store');
    }
    return '';
  }

  // After a submit, one line above the form says how many things are left to fix and links to each;
  // it counts down as they're fixed and goes once none are left. Each field keeps its own message.
  const labelOf = id => { const l = document.querySelector(`label[for="${id}"]`); return l ? l.firstChild.textContent.trim() : id; };
  const errSumHtml = () => {
    const ids = Object.keys(S.errors).filter(id => S.errors[id] && document.getElementById(id) && document.getElementById(id).closest('#checkout'));
    if (!S.showSum || !ids.length) return '';
    // an untouched section counts once, named by its title; started sections list their fields
    const items = [], seen = new Set();
    ids.forEach(id => {
      const sec = document.getElementById(id).closest('.sec.is-blank');
      if (!sec) { items.push([id, labelOf(id)]); return; }
      if (seen.has(sec)) return; seen.add(sec);
      items.push([id, sec.querySelector('.sec-head h2').textContent.trim()]);
    });
    const list = items.length > 3
      ? `Start with <a class="link" href="#${items[0][0]}" data-fix="${items[0][0]}">${items[0][1]}</a>. Each one says what it needs.`
      : items.map(([id, l]) => `<a class="link" href="#${id}" data-fix="${id}">${l}</a>`).join('<span aria-hidden="true"> · </span>');
    const n = items.length;
    return `<p class="err-sum-title"><span class="err-sum-ic">${svg('info')}</span><b>${n === 1 ? '1 thing' : n + ' things'} to fix before you pay</b></p>
      <p class="err-sum-links">${list}</p>`;
  };
  // A section the buyer hasn't started yet gets one calm line under its title instead of a red message under every field.
  // Its fields keep aria-invalid and their messages for screen readers; per-field messages come back once the buyer types in it.
  const SEC_BLANK = { 's-info': 'Add your name, email and phone', 's-delivery': 'Add the delivery address', 's-pay': 'Add your card details' };
  const markBlank = () => {
    document.querySelectorAll('#checkout .sec').forEach(sec => {
      const key = sec.getAttribute('aria-labelledby');
      const req = [...sec.querySelectorAll('input[required]')];
      const blank = !!S.showSum && req.length > 1 && req.every(el => S.errors[el.id] && !el.value.trim());
      sec.classList.toggle('is-blank', blank);
      let n = sec.querySelector('.sec-blank');
      if (!blank) { if (n) n.remove(); return; }
      if (!n) { n = document.createElement('p'); n.className = 'sec-blank'; sec.querySelector('.sec-head').after(n); }
      n.innerHTML = `${svg('info')}<span>${SEC_BLANK[key] || 'Fill in this section'}</span>`;
    });
  };
  const syncErrSum = () => {
    markBlank();
    const box = document.getElementById('err-sum'); if (!box) return;
    const html = errSumHtml();
    if (!html) { if (!box.hidden) { box.hidden = true; box.innerHTML = ''; } if (S.showSum && !Object.keys(S.errors).length) S.showSum = false; return; }
    const was = box.hidden; box.innerHTML = html; box.hidden = false;
    if (was) grow(box);
  };

  function showError(id, msg, quiet) {
    const el = document.getElementById(id); if (!el) return;
    const f = el.closest('.field'); if (!f) return;
    const old = f.querySelector('.err:not(.is-leaving)');
    f.classList.toggle('is-error', !!msg);
    if (msg) {
      setValid(id, false);
      el.setAttribute('aria-invalid', 'true'); el.setAttribute('aria-describedby', id + '-err');
      if (old) { if (old.textContent !== msg) old.textContent = msg; return; }
      f.insertAdjacentHTML('beforeend', `<p class="err" id="${id}-err">${msg}</p>`);
      if (!quiet) grow(f.lastElementChild);
    } else {
      el.removeAttribute('aria-invalid'); el.removeAttribute('aria-describedby');
      if (!old) return;
      if (quiet) old.remove();
      else { old.classList.add('is-leaving'); old.removeAttribute('id'); shrink(old, () => old.remove()); }
    }
    if (!msg) delete S.errors[id];
    syncErrSum();
  }

  // A step reads "Complete" only while all its required fields hold valid values.
  const stepDone = {};
  let allDone = null;
  function syncSections() {
    Object.entries(SECTIONS).forEach(([sec, ids]) => {
      const box = document.querySelector(`[data-sec="${sec}"]`); if (!box) return;
      const done = ids.map(id => document.getElementById(id)).filter(Boolean).every(el => !problem(el));
      const no = box.querySelector('.sec-no'), state = box.querySelector('.sec-state');
      const turned = done && stepDone[sec] === false;
      stepDone[sec] = done;
      no.classList.toggle('is-done', done);
      no.innerHTML = done ? svg('check') : (sec === 's-info' ? '1' : '2');
      if (done && !state) box.querySelector('.sec-head').insertAdjacentHTML('beforeend', '<span class="sec-state">Complete</span>');
      if (!done && state) state.remove();
      if (turned && S.cfg.theme === 'bold' && !RM.matches) { const h = box.querySelector('.sec-head'); const u = document.createElement('span'); u.className = 'sec-sweep'; u.setAttribute('aria-hidden', 'true'); h.appendChild(u); anim(u, [{ transform: 'scaleX(0)', opacity: 1 }, { transform: 'scaleX(1)', opacity: 1, offset: .6 }, { transform: 'scaleX(1)', opacity: 0 }], { duration: 900, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' }).onfinish = () => u.parentNode && u.parentNode.removeChild(u); }
      if (turned) { pop(no); drawCheck(no.querySelector('.ic'), { delay: 100 }); anim(box.querySelector('.sec-state'), [{ opacity: 0 }, { opacity: 1 }], { duration: T.base, delay: 120, fill: 'backwards' }); }
    });
    // payment is ready when the chosen method has what it needs
    const payDone = [...document.querySelectorAll('.pay-sec input[required]')].every(el => !problem(el)) && !(S.pay === 'bank' && !S.bank.linked && !S.bank.manual);
    stepDone['s-pay'] = payDone;
    // the moment the last step completes, the pay button catches the light once: ready
    const now = Object.values(stepDone).every(Boolean);
    if (now && allDone === false) { const p = $('.pay:not(.is-success)'); if (p && !RM.matches) p.animate([{ transform: 'translateX(-100%)' }, { transform: 'translateX(100%)' }], { duration: 900, delay: 200, easing: 'cubic-bezier(0.4, 0, 0.2, 1)', pseudoElement: '::after' }); }
    allDone = now;
  }

  function applyPromo(sfx) {
    const code = (S.promoDraft || '').trim();
    if (!code) { S.promoError = 'Enter a code'; render(`#promo${sfx}`); return; }
    if (!makeData(S.key, { promo: code }).promo) { S.promoError = `“${code}” isn’t a valid code`; render(`#promo${sfx}`); announce(S.promoError, true); return; }
    S.promoCode = code; S.promoOpen = false; S.promoError = ''; S.promoDraft = '';
    fx(D => { $$('.promo-tag').forEach(t => anim(t, [{ opacity: 0, transform: 'scale(.92)' }, { opacity: 1, transform: 'none' }], { duration: T.spring, easing: SPRING })); $$('[data-save]').forEach(el => countUp(el, 0, D.discount, D.money)); announce(`Code applied. You save ${D.money(D.discount)}.`); });
    render(`${sfx ? '.sum-panel' : '.side'} [data-act="promo-remove"]`);
  }

  // ---------- payment flow ----------
  const methodLabel = via => {
    const c = cardNow();
    if (via === 'card') return `${c.brand ? c.brand.name : 'Card'} •• ${c.last4}`;
    if (via === 'bank') return S.bank.linked ? S.bank.linked.label : 'Bank account';
    if (via === 'klarna') return 'Klarna · Pay in 4';
    return META[via].name;
  };
  // A short success beat on the button, then the confirmation.
  function succeed(via) {
    buzz(14); S.status = 'success'; S.successLabel = via === 'bank' ? 'Submitted' : 'Approved';
    if (S.dialog) S.dialog = { ...S.dialog, state: 'done' };
    fx(() => {
      const b = $(S.dialog ? '.dialog .pay' : '.pay'); if (!b) return;
      anim(b, [{ clipPath: busyClip(b) }, { clipPath: restClip(b) }], { duration: T.layout + 80, easing: SMOOTH });
      anim(b, [{ backgroundColor: 'var(--brand)' }, { backgroundColor: 'var(--positive)' }], { duration: 320, easing: 'ease' });
      drawCheck(b.querySelector('.ic'), { delay: 160 });
      anim(b.querySelector('span'), [{ opacity: 0 }, { opacity: 1 }], { duration: T.base, delay: 200, fill: 'backwards' });
    });
    render(); announce(S.successLabel);
    clearTimeout(S.timer); S.timer = setTimeout(() => place(via), RM.matches ? 300 : T.success);
  }
  function place(via) {
    const src = $$('.pay-group .stmt-row, .side .stmt-row').find(el => { const r = el.getBoundingClientRect(); return r.width > 0 && r.top >= 0 && r.bottom <= innerHeight; });
    const from = src && { r: src.getBoundingClientRect(), html: src.outerHTML };
    S.status = 'idle'; S.alert = null; S.dialog = null;
    S.placed = { id: D0().merchant.orderPrefix + '-' + (10480 + parseInt(S.key, 10)), via, label: methodLabel(via), manual: via === 'bank' && S.bank.linked && S.bank.linked.manual };
    fx(() => { const mk = $('.placed-mark'); if (mk) { pop(mk, { delay: 140, fill: 'backwards' }); drawCheck(mk.querySelector('svg'), { delay: 280 }); } flyStatement(from); playSteps(); if (S.cfg.theme === 'bold') printReceipt(); });
    render('#placed');
    announce('Order placed. ' + (via === 'bank' ? 'Payment pending until your bank clears it.' : ''));
  }
  // The pay button narrows to a circle of its own height while busy, then opens back to its own radius.
  const busyClip = b => `inset(0 calc(50% - ${b.offsetHeight / 2}px) round ${b.offsetHeight / 2}px)`;
  const restClip = b => `inset(0 0 round ${getComputedStyle(b).borderRadius})`;

  function fail(where, title, text, actions) {
    S.status = 'idle'; S.dialog = null;
    S.alert = { where, kind: 'error', title, text, actions }; buzz([12, 70, 12]);
    fx((D, { prevStatus }) => {
      const b = $('.pay');
      if (where !== 'pay' || !b) return;
      if (prevStatus === 'processing' || prevStatus === 'waiting') anim(b, [{ clipPath: busyClip(b) }, { clipPath: restClip(b) }], { duration: T.layout, easing: SMOOTH });
      anim(b.querySelector('span:not(.sr-only)') || b.firstElementChild, [{ opacity: 0 }, { opacity: 1 }], { duration: T.base, delay: 200, fill: 'backwards' });   // the alert carries the error; the button just opens again
    });
    render(`#alert-${where}`);
    announce(`${title} ${text}`, true);
  }
  function processWith(via) {
    S.status = 'processing'; S.alert = null;
    S.dialog = S.dialog && (S.dialog.type === 'wallet' || S.dialog.type === 'klarna') ? { ...S.dialog, state: 'busy' } : null;
    fx(() => { const b = $('.pay.is-busy'); anim(b, [{ clipPath: restClip(b) }, { clipPath: busyClip(b) }], { duration: T.layout, easing: SMOOTH }); anim(b && b.querySelector('.spin'), [{ opacity: 0 }, { opacity: 1 }], { duration: T.base, delay: 40, fill: 'backwards' }); });
    render(); announce('Processing payment');
    const where = via === 'apple' || via === 'google' || (via === 'paypal' && S.cfg.paypalIn === 'express') ? 'express' : 'pay';
    const outcome = S.cfg.outcome, D = D0(), m = D.money;
    const submitted = D.total; S.submitted = submitted; S.waitWhere = where; S.lastVia = via;
    clearTimeout(S.timer);
    S.timer = setTimeout(() => {
      if (D0().total !== submitted) return fail(where, 'The total changed while we were confirming.', `You weren’t charged. Check the new total, ${D0().money(D0().total)}, and pay again.`, [['dismiss', 'OK']]);
      if (outcome === 'decline') {
        if (via === 'card') return fail('pay', 'Your bank declined this card.', 'You weren’t charged. Try another card, or pay another way.', [['retry-card', 'Use another card'], ['other-way', 'Pay another way']]);
        if (via === 'bank' && S.bank.linked && S.bank.linked.manual) return succeed('bank');   // typed details can't be checked live: a wrong account returns in 1–2 days and we email before shipping
        if (via === 'bank') return fail('pay', 'This account can’t cover the payment.', `The balance check when you linked it shows less than ${m(D.total)} available, so we didn’t send the debit. You weren’t charged. Use another account, or pay another way.`, [['bank-unlink', 'Use another account'], ['other-way', 'Pay another way']]);
        if (via === 'klarna') return fail('pay', 'Klarna couldn’t approve this order.', 'You weren’t charged. Try another way to pay.', [['other-way', 'Pay another way']]);
        if (where === 'pay') return fail('pay', `${META[via].name} couldn’t complete the payment.`, 'You weren’t charged. Try another way to pay.', [['other-way', 'Pay another way']]);
        return fail(where, `${META[via].name} couldn’t complete the payment.`, 'You weren’t charged. Try again or fill in your details below.', [['dismiss', 'Dismiss']]);
      }
      if (via === 'card' && (outcome === '3ds' || tdsRequired(D))) { S.status = 'idle'; S.dialog = { type: '3ds' }; render('#tds-code'); announce('Your bank asks you to confirm this payment'); return; }
      if (outcome === 'timeout') {
        S.status = 'waiting'; S.waitVia = via; S.dialog = null;
        const who = via === 'card' || via === 'bank' ? 'your bank' : via === 'klarna' ? 'Klarna' : META[via].name;
        S.waitWho = who;
        S.alert = { where, kind: 'wait', title: `Still confirming with ${who}.`, text: `You won’t be charged twice. Keep this page open, or we’ll email ${val('email') || 'you'} once it’s confirmed.`, actions: [['check-again', 'Check again']] };
        render(`#alert-${where}`); announce(`Still confirming with ${who}. You won’t be charged twice.`); return;
      }
      succeed(via);
    }, 1200);
  }

  // ---------- events, delegated once ----------
  const app = document.getElementById('app');
  app.addEventListener('change', e => {
    const t = e.target;
    // a choice on a touch screen closes the phone's picker (iOS keeps its wheel open, and the re-render would refocus it)
    const touchPick = t.tagName === 'SELECT' && matchMedia('(pointer: coarse)').matches; if (touchPick) t.blur();
    if (document.body.classList.contains('is-paying') && t.closest('#checkout')) { if (t.type === 'radio' || t.type === 'checkbox') document.getElementsByName(t.name).forEach(r => { r.checked = r.defaultChecked; }); return; }   // the order can't change under a charge
    if (byPointer() && (t.type === 'checkbox' || t.type === 'radio') && t.nextElementSibling && t.nextElementSibling.matches('.box, .radio')) {
      const prev = t.type === 'radio' ? (app.querySelector(`input[name="${t.name}"][checked]`) || {}).value : null;
      const sel = t.id ? '#' + t.id : t.type === 'checkbox' ? `input[name="${t.name}"]` : `input[name="${t.name}"][value="${t.value}"]`;
      fx(() => tick(sel, prev));
    }
    if (t.dataset.accent !== undefined) return;   // the colour input applies on 'input'
    if (t.dataset.cfg) { S.cfg[t.dataset.cfg] = t.value; if (t.dataset.cfg === 'theme') S.cfg.mode = t.value === 'bold' ? 'dark' : 'light'; if (t.dataset.cfg === 'theme' && S.cfg.accent && !(S.cfg.accent in accents()) && S.cfg.accent in ACCENTS_ALL) S.cfg.accent = ''; if (t.dataset.cfg === 'fill' || t.dataset.cfg === 'data') { S.values = {}; S.errors = {}; S.noCapture = true; } resetFlow(); render(t.type === 'number' ? '#' + t.id : undefined); return; }
    if (t.id === 'country') {
      captureValues(); S.country = t.value; S.noCapture = true;
      const s = CO().sample, filled = S.cfg.fill === 'filled';
      Object.assign(S.values, { tel: filled ? s.phone : '', addr: filled ? s.street : '', city: filled ? s.city : '', zip: filled ? s.zip : '', state: CO().region ? CO().region.def : '' });
      ['tel', 'addr', 'city', 'zip'].forEach(id => delete S.errors[id]);
      S.ship = 'ground'; resetFlow(); render(touchPick ? undefined : '#country'); announce(`Delivery set to ${CO().name}`); return;
    }
    if (t.dataset.order) { S.key = t.value; S.itemsOpen = false; resetFlow(); try { history.replaceState(null, '', '#order=' + S.key); } catch (err) {} render(); return; }
    if (t.dataset.cfgOn) { S.cfg.on[t.dataset.cfgOn] = t.checked; resetFlow(); render(); return; }
    if ((t.name === 'ship' || t.name === 'pay') && !byPointer()) S.instant = true;
    if (t.name === 'ship') { S.ship = t.value; if (S.cfg.theme === 'bold' && !S.instant) fx(() => { const i = document.querySelector(`input[name=ship][value=${t.value}]`); const tr = i && i.closest('.opt').querySelector('.truck'); if (tr) { const out = anim(tr, [{ transform: 'none', opacity: 1 }, { transform: 'translateX(-4px)', opacity: 1, offset: .22 }, { transform: 'translateX(20px)', opacity: 0 }], { duration: 360, easing: 'cubic-bezier(0.45, 0, 0.55, 1)', fill: 'forwards' });
        if (out) out.onfinish = () => { out.cancel(); anim(tr, [{ transform: 'translateX(-10px)', opacity: 0 }, { transform: 'translateX(-4px)', opacity: 1, offset: .35 }, { transform: 'none', opacity: 1 }], { duration: 540, easing: SPRING }); }; } }); render(`input[name=ship][value=${t.value}]`); }
    else if (t.name === 'pay') { S.pay = t.value; S.alert = null; S.bankErr = false; if (S.cfg.theme === 'bold') fx(() => methodHello(t.value)); render(`input[name=pay][value=${t.value}]`); }
    else if (t.name === 'billing-same') { S.billingSame = t.checked; render('input[name=billing-same]'); }
    else if (t.name === 'biz') { S.biz = t.checked; if (!t.checked) { delete S.errors.company; S.taxExempt = false; } render('input[name=biz]'); }
    else if (t.name === 'tax-exempt') { S.taxExempt = t.checked; render('input[name=tax-exempt]'); }
    else if (t.id === 'state') { S.values.state = t.value; render(touchPick ? undefined : '#state'); }
    else if (['addr', 'city', 'zip'].includes(t.id)) { S.values[t.id] = t.value; if (addressKnown() !== S.known) setTimeout(() => render(), 0); }
  });
  app.addEventListener('input', e => {
    if (e.target.dataset.accent !== undefined) { const v = e.target.value; cancelAnimationFrame(S.accentRaf); S.accentRaf = requestAnimationFrame(() => { S.cfg.accent = v; render('[data-accent]'); }); return; }
    const t = e.target;
    if (t.matches('[data-promo]')) { S.promoDraft = t.value; return; }
    if (t.id === 'cc-number') {
      const before = digits(t.value.slice(0, t.selectionStart)).length;
      const d0 = digits(t.value), b = BRAND[brandOf(d0)], d = d0.slice(0, b ? b.len : 16);
      t.value = groupDigits(d, b ? b.groups : [4, 4, 4, 4]);
      let pos = 0, seen = 0; while (pos < t.value.length && seen < before) { if (/\d/.test(t.value[pos])) seen++; pos++; }
      t.setSelectionRange(pos, pos);
      S.values['cc-number'] = t.value;
      const c = cardNow();
      const brandBox = document.getElementById('cc-brand');
      if (brandBox.dataset.b !== (c.b || '')) { brandBox.dataset.b = c.b || ''; brandBox.innerHTML = c.b ? marks[c.b] : svg('card', 'ic'); if (c.brand) announce(`${c.brand.name} card`); anim(brandBox.firstElementChild, S.cfg.theme === 'bold' ? [{ opacity: 0, transform: 'perspective(200px) rotateY(-90deg)' }, { opacity: 1, transform: 'none' }] : [{ opacity: 0, transform: 'scale(.85)' }, { opacity: 1, transform: 'none' }], { duration: T.base, easing: SMOOTH }); }
      { const row = document.querySelector('input[name=pay][value=card]'); const mk = row && row.closest('.method-head').querySelector('.marks'); if (mk) mk.dataset.only = c.b || ''; }
      document.getElementById('cc-csc').maxLength = c.brand ? c.brand.cvc : 4;
      const chk = document.getElementById('chk-number'), prevDot = chk.querySelector('.dot').className;
      chk.innerHTML = numberCheck();
      if (chk.querySelector('.dot').className !== prevDot) { pop(chk.querySelector('.dot')); drawCheck(chk.querySelector('.dot-ok svg'), { delay: 120 }); }
      document.querySelectorAll('[data-stmt-meta]').forEach(el => { el.textContent = statement(D0()).meta; });
      if (b && d.length === b.len) { const p = cardProblem(t.value); S.errors[t.id] = p; showError(t.id, p); if (!p) delete S.errors[t.id]; }
      else if (S.errors[t.id]) { delete S.errors[t.id]; showError(t.id, ''); }
      syncSections(); return;
    }
    if (t.id === 'cc-exp') {
      let d = digits(t.value).slice(0, 4);
      if (d.length === 1 && +d > 1) d = '0' + d;
      const deleting = e.inputType && e.inputType.startsWith('delete');
      t.value = d.length > 2 ? `${d.slice(0, 2)} / ${d.slice(2)}` : (d.length === 2 && !deleting ? `${d} / ` : d);
    }
    if (t.id === 'zip' || t.id === 'b-zip') { if (CO().postal.mode === 'numeric') t.value = digits(t.value); else t.value = t.value.toUpperCase(); }
    if (t.id === 'cc-csc' || t.id === 'ach-routing' || t.id === 'ach-account' || t.id === 'tds-code') t.value = digits(t.value);
    if (t.id === 'tds-code') { syncOtp(t, true); return; }
    if (t.id) { dirty.add(t.id); if (valid.has(t.id) && problem(t)) setValid(t.id, false); }
    if (S.errors[t.id]) { const p = problem(t); if (!p) { delete S.errors[t.id]; showError(t.id, ''); } }
    syncSections();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Enter' && e.target.matches('[data-promo]')) { e.preventDefault(); applyPromo(e.target.id.endsWith('-m') ? '-m' : ''); }
    if (e.key === 'Enter' && e.target.id === 'tds-code') { e.preventDefault(); app.querySelector('[data-act=dlg-3ds]').click(); }
    if (S.dialog && e.key === 'Escape') { e.preventDefault(); app.querySelector('[data-act=dlg-cancel]')?.click(); }
    else if (!S.dialog && S.panel && window.innerWidth < 1200 && e.key === 'Escape') { S.panel = false; render('.dev-tab'); }
    if (S.dialog && e.key === 'Tab') {            // keep focus inside the window
      const f = [...app.querySelectorAll('.dialog button, .dialog input')]; if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });
  // Phone sheet: it follows the finger 1:1, resists upward, and a flick or a long pull dismisses it.
  const rubber = (x, d) => (x * d * .55) / (d + .55 * Math.abs(x));
  // Setup list: drag a row by its grip to reorder. The row follows the pointer 1:1, neighbours slide aside, the order commits on release.
  // The up/down arrows stay for keyboard and screen-reader users.
  document.addEventListener('pointerdown', e => {
    const g = e.target.closest('.ds-grip'); if (!g || e.button) return;
    const li = g.closest('li'), list = li.parentElement, items = [...list.children], from = items.indexOf(li);
    const rects = items.map(x => x.getBoundingClientRect()), y0 = e.clientY, h = rects[from].height;
    const lo = rects[0].top - rects[from].top, hi = rects[items.length - 1].bottom - rects[from].bottom;
    let to = from;
    e.preventDefault(); g.setPointerCapture(e.pointerId); list.classList.add('is-sorting'); li.classList.add('is-dragging');
    const move = ev => {
      const dy = Math.min(hi, Math.max(lo, ev.clientY - y0)); li.style.transform = `translateY(${dy}px)`;
      const mid = rects[from].top + h / 2 + dy;
      to = items.filter((x, i) => i !== from && rects[i].top + rects[i].height / 2 < mid).length;
      items.forEach((x, i) => { if (x !== li) x.style.transform = i > from && i <= to ? `translateY(${-h}px)` : i < from && i >= to ? `translateY(${h}px)` : ''; });
    };
    const up = () => {
      g.removeEventListener('pointermove', move); g.removeEventListener('pointerup', up); g.removeEventListener('pointercancel', up);
      items.forEach(x => { x.style.transform = ''; }); list.classList.remove('is-sorting'); li.classList.remove('is-dragging');
      if (to === from) return;
      const o = S.cfg.order, [id] = o.splice(from, 1); o.splice(to, 0, id);
      resetFlow(); render(); announce(`${META[id].name} moved to position ${to + 1} of ${o.length}`);
    };
    g.addEventListener('pointermove', move); g.addEventListener('pointerup', up); g.addEventListener('pointercancel', up);
  });
  // the phone pay bar hides while the real Pay button is in view, so there is never two
  let payRaf = 0;
  const syncPaybar = () => { payRaf = 0; const p = $('#checkout .pay'); const r = p && p.getBoundingClientRect(); document.body.classList.toggle('pay-in-view', !r || (r.top < innerHeight && r.bottom > 0)); };
  addEventListener('scroll', () => { if (!payRaf) payRaf = requestAnimationFrame(syncPaybar); }, { passive: true });
  addEventListener('resize', () => { if (!payRaf) payRaf = requestAnimationFrame(syncPaybar); });
  let drag = null;
  app.addEventListener('pointerdown', e => {
    const d = e.target.closest('.dialog');
    if (!d || !isPhone() || e.button || !e.target.closest('.dialog-grab, .dialog-kicker, .dialog-title')) return;
    const cancel = app.querySelector('[data-act=dlg-cancel]');
    drag = { d, id: e.pointerId, y0: e.clientY, dy: 0, on: false, hist: [[e.timeStamp, e.clientY]], can: !!cancel && !cancel.disabled };
  });
  addEventListener('pointermove', e => {
    if (!drag || e.pointerId !== drag.id) return;
    const dy = e.clientY - drag.y0;
    if (!drag.on) { if (Math.abs(dy) < 8) return; drag.on = true; try { drag.d.setPointerCapture(e.pointerId); } catch (err) {} drag.d.getAnimations().forEach(a => { try { a.commitStyles(); } catch (err) {} a.cancel(); }); drag.y0 -= (new DOMMatrix(getComputedStyle(drag.d).transform).m42 || 0); }
    drag.hist.push([e.timeStamp, e.clientY]); if (drag.hist.length > 5) drag.hist.shift();
    drag.dy = dy;
    drag.d.style.transform = `translateY(${dy < 0 || !drag.can ? rubber(dy, drag.d.offsetHeight) : dy}px)`;
  });
  const endDrag = e => {
    if (!drag || e.pointerId !== drag.id) return; const g = drag; drag = null; if (!g.on) return;
    const [t0, y0] = g.hist[0], [t1, y1] = g.hist[g.hist.length - 1], v = (y1 - y0) / Math.max(1, t1 - t0);
    if (g.can && g.dy > 0 && ((v > .5 && g.dy > 60) || g.dy > g.d.offsetHeight * .35)) { app.querySelector('[data-act=dlg-cancel]').click(); return; }
    const from = g.d.style.transform; g.d.style.transform = '';
    if (!RM.matches) g.d.animate([{ transform: from }, { transform: 'none' }], { duration: 460, easing: SPRING });
  };
  addEventListener('pointerup', endDrag); addEventListener('pointercancel', endDrag);
  app.addEventListener('click', e => {
    const a = e.target.closest('[data-fix]'); if (!a) return;
    e.preventDefault(); const el = document.getElementById(a.dataset.fix); if (!el) return;
    el.focus({ preventScroll: true }); el.closest('.field').scrollIntoView({ behavior: RM.matches ? 'auto' : 'smooth', block: 'center' });
  });
  // The code cells read left to right and fill from the end: a click or an arrow key can't move the caret into the middle.
  const otpEnd = e => { const t = e.target; if (t.id !== 'tds-code') return; requestAnimationFrame(() => { const n = t.value.length; t.setSelectionRange(n, n); }); };
  app.addEventListener('focusin', otpEnd); app.addEventListener('pointerup', otpEnd);
  app.addEventListener('keydown', e => { if (e.target.matches('[role=tab]') && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) { e.preventDefault(); const o = $(`[role=tab]:not([data-tab="${e.target.dataset.tab}"])`); if (o) o.click(); } });
  app.addEventListener('keydown', e => { if (e.target.id === 'tds-code' && ['ArrowLeft', 'ArrowRight', 'Home', 'End', 'ArrowUp', 'ArrowDown'].includes(e.key)) e.preventDefault(); });
  // The money card is a physical card: under the mouse it tips a few degrees toward the pointer and a faint
  // sheen slides across its surface the other way. A spring carries it, so it never jitters, and it settles flat
  // when the mouse leaves. Off for touch, reduced motion, and while a payment or dialog is in progress.
  const TILT = 3.5, tilt = { el: null, tx: 0, ty: 0, x: 0, y: 0, vx: 0, vy: 0, raf: 0, t: 0 };
  const tiltOk = () => !RM.matches && S.status === 'idle' && !S.dialog;
  function tiltFlat() {
    const c = tilt.el; if (!c) return;
    cancelAnimationFrame(tilt.raf); tilt.raf = 0; tilt.t = 0; tilt.el = null; tilt.x = tilt.y = tilt.vx = tilt.vy = tilt.tx = tilt.ty = 0;
    c.style.transform = ''; c.style.boxShadow = ''; c.style.setProperty('--sh', 0);
  }
  const tiltPaint = () => {
    const c = tilt.el; if (!c || !c.isConnected) { tilt.el = null; tilt.raf = 0; return; }
    const { x, y } = tilt, mag = Math.min(1, Math.hypot(x, y));
    c.style.transform = mag < .002 ? '' : `perspective(900px) rotateX(${(-y * TILT).toFixed(3)}deg) rotateY(${(x * TILT).toFixed(3)}deg)`;
    c.style.setProperty('--sx', (50 - x * 60).toFixed(1) + '%'); c.style.setProperty('--sy', (50 - y * 60).toFixed(1) + '%');
    c.style.setProperty('--sh', (mag * .08).toFixed(3));
    c.style.boxShadow = mag < .002 ? '' : `${(-x * 6).toFixed(1)}px ${(8 - y * 4).toFixed(1)}px 24px -12px rgba(0,0,0,${(.35 * mag).toFixed(3)})`;
  };
  const tiltStep = now => {
    const dt = Math.min(.032, (now - (tilt.t || now)) / 1000 || .016); tilt.t = now;
    const k = 170, d = 26;   // critically damped spring, ~0.4 s to settle
    tilt.vx += (k * (tilt.tx - tilt.x) - d * tilt.vx) * dt; tilt.x += tilt.vx * dt;
    tilt.vy += (k * (tilt.ty - tilt.y) - d * tilt.vy) * dt; tilt.y += tilt.vy * dt;
    tiltPaint();
    const rest = Math.abs(tilt.tx - tilt.x) + Math.abs(tilt.ty - tilt.y) + Math.abs(tilt.vx) + Math.abs(tilt.vy) < .001;
    if (rest) { tilt.x = tilt.tx; tilt.y = tilt.ty; tiltPaint(); tilt.raf = 0; tilt.t = 0; if (!tilt.tx && !tilt.ty) tilt.el = null; return; }
    tilt.raf = requestAnimationFrame(tiltStep);
  };
  const tiltTo = (c, tx, ty) => {
    if (c !== tilt.el) { if (tilt.el && tilt.el.isConnected) { tilt.el.style.transform = ''; tilt.el.style.boxShadow = ''; tilt.el.style.setProperty('--sh', 0); } tilt.el = c; tilt.x = tilt.y = tilt.vx = tilt.vy = 0; }
    tilt.tx = tx; tilt.ty = ty; if (!tilt.raf) tilt.raf = requestAnimationFrame(tiltStep);
  };
  app.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    const c = e.target.closest('.due');
    if (!c || !tiltOk()) { if (tilt.el) tiltTo(tilt.el, 0, 0); return; }
    const r = c.getBoundingClientRect();
    tiltTo(c, Math.max(-1, Math.min(1, (e.clientX - r.left) / r.width * 2 - 1)), Math.max(-1, Math.min(1, (e.clientY - r.top) / r.height * 2 - 1)));
  });
  app.addEventListener('pointerout', e => { const c = e.target.closest('.due'); if (c && c === tilt.el && !c.contains(e.relatedTarget)) tiltTo(c, 0, 0); });
  app.addEventListener('focusout', e => {
    const t = e.target;
    if (t.required && t.closest('#checkout')) { const p = problem(t); if (p && t.value.trim()) { S.errors[t.id] = p; showError(t.id, p); } else if (!p && t.value.trim() && dirty.has(t.id)) setValid(t.id, true); }
  });
  app.addEventListener('click', e => {
    const btn = e.target.closest('[data-act], button[data-order], [data-preset], [data-move]'); if (!btn) return;
    if (btn.dataset.order) {
      S.key = btn.dataset.order; S.itemsOpen = false; resetFlow();
      try { history.replaceState(null, '', '#order=' + S.key); } catch (err) {}
      render(`[data-order="${S.key}"]`); return;
    }
    if (btn.dataset.move) {
      const i = +btn.dataset.move, j = i + +btn.dataset.dir, o = S.cfg.order;
      [o[i], o[j]] = [o[j], o[i]]; resetFlow(); lift = new Set(['w-' + o[j], 'ds-' + o[j], 'm-' + o[j]]); render(`[data-move="${j}"][data-dir="${btn.dataset.dir}"]`); return;
    }
    if (btn.dataset.preset) {
      const p = btn.dataset.preset, on = S.cfg.on;
      Object.keys(on).forEach(k => { on[k] = p !== 'none' && (p === 'all' || (p === 'card' && k === 'card') || (p === 'wallets' && ['apple', 'google', 'paypal'].includes(k))); });
      if (p === 'none' || p === 'wallets') S.cfg.paypalIn = 'express';
      if (p === 'all') S.cfg.order = [...DEFAULT_ORDER];
      S.pay = 'card'; resetFlow(); render(`[data-preset="${p}"]`); return;
    }
    const sfx = btn.closest('.sum-panel') ? '-m' : '';
    const D = D0();
    switch (btn.dataset.act) {
      case 'panel': S.panel = !S.panel; try { localStorage.setItem('nw-panel', S.panel ? '1' : '0'); } catch (err) {} render(S.panel ? '.dev-close' : '.dev-tab'); break;
      case 'ptab': S.panelTab = btn.dataset.tab; render(`#pt-${btn.dataset.tab}`); $('.dev-body') && ($('.dev-body').scrollTop = 0); break;
      case 'clear': dirty.clear(); valid.clear(); S.cfg.fill = 'empty'; S.values = {}; S.errors = {}; S.noCapture = true; S.bank = { manual: false, linked: null }; S.apt = false; S.billingSame = true; S.biz = false; S.taxExempt = false; resetFlow(); render('[data-act=clear]'); announce('Form cleared'); break;
      case 'items': {
        // One motion for the whole summary: the list's own height opens or closes and everything below rides
        // on it, so nothing glides twice. Opening: the rows arrive, then fade in. Closing: the extra rows fade
        // while the list closes to the first rows, and only then does the page re-render.
        const box = sfx ? '.sum-panel' : '.side', focus = `${box} [data-act=items]`, list = $(`${box} .items`);
        if (!list || RM.matches) { S.itemsOpen = !S.itemsOpen; render(focus); break; }
        list.getAnimations().forEach(a => a.cancel());
        const h0 = list.offsetHeight, chev = btn.querySelector('.ic');
        const turn = open => chev && chev.animate([{ transform: `rotate(${open ? 0 : 180}deg)` }, { transform: `rotate(${open ? 180 : 0}deg)` }], { duration: 300, easing: SMOOTH });
        if (S.itemsOpen) {
          list.scrollTop = 0;
          const rows = [...list.children], last = rows[VISIBLE - 1];
          const h1 = last.getBoundingClientRect().bottom - list.getBoundingClientRect().top;
          list.style.overflow = 'hidden';
          rows.slice(VISIBLE).forEach(r => r.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, easing: EASE, fill: 'forwards' }));
          turn(false);
          const a = list.animate([{ height: h0 + 'px' }, { height: h1 + 'px' }], { duration: span(h0 - h1), easing: SMOOTH, fill: 'forwards' });
          a.onfinish = () => { S.itemsOpen = false; S.skipSide = box; S.instant = false; render(focus); };
        } else {
          S.itemsOpen = true; S.skipSide = box; render(focus);
          const l2 = $(`${box} .items`), h1 = l2.offsetHeight;
          l2.style.overflow = 'hidden';
          turn(true);
          const a = l2.animate([{ height: h0 + 'px' }, { height: h1 + 'px' }], { duration: span(h1 - h0), easing: SMOOTH });
          a.onfinish = a.oncancel = () => { l2.style.overflow = ''; };
          [...l2.children].slice(VISIBLE).forEach((r, i) => r.animate([{ opacity: 0, transform: 'translateY(-6px)' }, { opacity: 0, transform: 'translateY(-6px)', offset: .3, easing: EASE }, { opacity: 1, transform: 'none' }], { duration: span(h1 - h0) + 60, delay: i * 24, easing: 'linear', fill: 'backwards' }));
        }
        break;
      }
      case 'sumbar': S.sumOpen = !S.sumOpen; render('[data-act=sumbar]'); break;
      case 'apt': S.apt = true; render('#apt'); break;
      case 'csc': S.cscHelp = !S.cscHelp; render('[data-act=csc]'); break;
      case 'promo-open': S.promoOpen = true; render(`#promo${sfx}`); break;
      case 'promo-apply': applyPromo(sfx); break;
      case 'promo-remove': S.promoCode = ''; render(`${sfx ? '.sum-panel' : '.side'} [data-act=promo-open]`); break;
      case 'restart': resetFlow(); S.bank = { manual: false, linked: null }; S.pay = 'card'; render('.title'); break;
      case 'wallet': S.alert = null; openDialog({ type: 'wallet', id: btn.dataset.id }, '.dialog .pay', btn); break;
      case 'bank-link': openDialog({ type: 'bank' }, '.bank-list button', btn); break;
      case 'bank-manual': S.bankErr = false; S.bank.manual = true; S.bank.linked = null; render('#ach-routing'); break;
      case 'bank-instant': S.bank.manual = false; render('[data-act=bank-link]'); break;
      case 'bank-unlink': { const manual = !!(S.bank.linked && S.bank.linked.manual); captureValues(); S.noCapture = true; if (manual) ['ach-routing', 'ach-account'].forEach(id => { S.values[id] = ''; delete S.errors[id]; }); S.bank.linked = null; S.bank.manual = manual; S.alert = null; render(manual ? '#ach-routing' : '[data-act=bank-link]'); break; }
      case 'dlg-bank': S.bankErr = false; S.bank.linked = { label: `${btn.dataset.bank} Checking •••• 6789`, manual: false }; S.dialog = null; render('.pay'); announce(`${btn.dataset.bank} checking account linked`); break;
      case 'dlg-manual': S.dialog = null; S.bank.manual = true; render('#ach-routing'); break;
      case 'dlg-redirect': S.dialog = { ...S.dialog, redirect: true }; render('.dialog .pay'); break;
      case 'dlg-cancel': {
        const was = S.dialog; S.dialog = null;
        if (was && was.type === '3ds') { S.alert = { where: 'pay', kind: 'info', title: 'Verification cancelled.', text: 'You weren’t charged. Press Pay to try again.' }; render('#alert-pay'); }
        else render(S.opener || '.pay');
        break;
      }
      case 'paybar': { const f = $('#checkout'); if (f) f.requestSubmit(); break; }
      case 'dlg-approve': { const d = S.dialog; processWith(d.type === 'klarna' ? 'klarna' : d.id); break; }
      case 'dlg-3ds': {
        const el = document.getElementById('tds-code'), p = problem(el);
        if (S.dialog && S.dialog.verifying) break;
        if (p) { S.dialog = { type: '3ds', code: el.value, error: p }; buzz([12, 70, 12]); fx(() => shake($('.dialog .otp'))); render('#tds-code'); announce(p, true); break; }
        S.dialog.verifying = true;
        const go = () => { if (!S.dialog || S.dialog.type !== '3ds') return; S.dialog = null; S.status = 'processing'; render(); clearTimeout(S.timer); S.timer = setTimeout(() => succeed('card'), 900); };
        const cells = $$('.otp-cell');
        if (RM.matches || !cells.length) { go(); break; }
        cells.forEach((c, i) => { setTimeout(() => c.classList.add('is-ok'), i * 45); anim(c, [{ transform: 'none' }, { transform: 'translateY(-3px)' }, { transform: 'none' }], { duration: 300, delay: i * 45, easing: 'ease-in-out', motionOnly: true }); });
        buzz(10); announce('Code accepted'); setTimeout(go, 560); break;
      }
      case 'retry-card': captureValues(); S.noCapture = true; ['cc-number', 'cc-exp', 'cc-csc'].forEach(id => { S.values[id] = ''; delete S.errors[id]; }); S.alert = null; render('#cc-number'); break;
      case 'other-way': S.alert = null; render('input[name=pay]:not(:checked):not(:disabled)'); break;
      case 'check-again': if (D0().total !== S.submitted) { fail(S.waitWhere || 'pay', 'The total changed while we were confirming.', `You weren’t charged. Check the new total, ${D.money(D.total)}, and pay again.`, [['dismiss', 'OK']]); break; } place(S.waitVia || S.pay); break;
      case 'dismiss': { const a = S.alert; S.alert = null; const w = `[data-act=wallet][data-id="${S.lastVia}"]`; render(a && a.where === 'express' ? ($(w) ? w : '.wallet') : '.pay'); break; }
    }
  });
  app.addEventListener('submit', e => {
    e.preventDefault();
    if (S.status !== 'idle') return;              // one click, one payment
    const bad = [...e.target.querySelectorAll('[required]')].map(el => [el, problem(el)]).filter(([, p]) => p);
    const form = e.target;
    const clear = () => { S.errors = {}; S.showSum = false; form.querySelectorAll('.field.is-error').forEach(f => { const i = f.querySelector('input,select'); if (i) showError(i.id, '', true); }); };
    if (bad.length) {
      clear(); S.showSum = true; bad.forEach(([el, p]) => { S.errors[el.id] = p; showError(el.id, p); }); buzz([8, 50, 8]); const first = bad[0][0]; first.focus({ preventScroll: true });
      // the summary and the first problem are seen together when they fit on one screen; otherwise the problem wins
      const sum = $('#err-sum'), fr = first.closest('.field').getBoundingClientRect(), sr = sum && sum.getBoundingClientRect();
      const fits = sr && fr.bottom - sr.top < innerHeight - 120;
      (fits ? sum : first.closest('.field')).scrollIntoView({ behavior: RM.matches ? 'auto' : 'smooth', block: fits ? 'start' : 'center' }); shake(first.closest('.control'), { delay: 220 });
      announce(`${bad.length === 1 ? '1 field needs' : bad.length + ' fields need'} attention. ${bad[0][1]}.`, true);
      return;
    }
    clear();
    document.querySelectorAll('#checkout input[id]').forEach(el => { S.values[el.id] = el.value; });
    if (S.pay === 'bank' && !S.bank.linked) {
      if (S.bank.manual) { S.bank.linked = { label: `Account •••• ${val('ach-account').slice(-4)}`, manual: true }; processWith('bank'); }
      else {
        // the bank is set up inside its option; Pay only points there
        S.bankErr = true; buzz([8, 50, 8]);
        fx(() => { const b = $('[data-act=bank-link]'); if (!b) return; b.closest('.method').scrollIntoView({ behavior: RM.matches ? 'auto' : 'smooth', block: 'center' }); shake(b, { delay: 220 }); });
        render('[data-act=bank-link]'); announce('Link your bank or enter account details to pay', true);
      }
      return;
    }
    if (S.pay === 'klarna') { openDialog({ type: 'klarna' }, '.dialog .pay'); return; }
    if (S.pay === 'paypal') { openDialog({ type: 'wallet', id: 'paypal' }, '.dialog .pay'); return; }
    processWith(S.pay);
  });

  // a changed #order=N in the address picks that sample order, as on load
  addEventListener('hashchange', () => { const k = (location.hash.match(/order=(\w+)/) || [])[1]; if (k && PRODUCTS[k] && k !== S.key && S.status === 'idle') { S.key = k; S.itemsOpen = false; resetFlow(); render(); } });

  // Product preview: hovering a thumbnail shows it larger beside the summary. One floating card, placed
  // against the viewport so a scrolling item list can't clip it; it waits a beat the first time, then
  // follows the pointer from item to item instantly, and it never covers the thumbnail itself.
  const peek = document.createElement('div'); peek.className = 'peek'; peek.setAttribute('aria-hidden', 'true'); document.body.appendChild(peek);
  let peekOn = null, peekT = 0, peekWarm = false, coolT = 0;
  const FINE = matchMedia('(hover: hover) and (pointer: fine)');
  const showPeek = th => {
    const id = th.dataset.peek, r = th.getBoundingClientRect(), W = 248, H = 296, g = 12;
    peek.innerHTML = '<span class="peek-art">' + art[id].replace('<svg ', '<svg class="thumb-art" ') + '</span><span class="peek-name">' + th.dataset.name + '</span><span class="peek-meta">' + th.dataset.variant + '</span>';
    peek.style.setProperty('--thumb-bg', getComputedStyle(th).backgroundColor);
    const left = r.left - W - g >= 8 ? r.left - W - g : Math.min(r.right + g, innerWidth - W - 8);
    const top = Math.max(8, Math.min(r.top + r.height / 2 - H / 2, innerHeight - H - 8));
    peek.style.left = left + 'px'; peek.style.top = top + 'px';
    peek.style.transformOrigin = (left < r.left ? '100%' : '0%') + ' ' + (r.top + r.height / 2 - top) + 'px';
    peek.classList.toggle('is-instant', peekWarm); peek.classList.add('is-on'); peekWarm = true; clearTimeout(coolT);
  };
  const hidePeek = () => { clearTimeout(peekT); peekOn = null; peek.classList.remove('is-on', 'is-instant'); coolT = setTimeout(() => { peekWarm = false; }, 300); };
  app.addEventListener('pointerover', e => {
    if (!FINE.matches) return;
    const th = e.target.closest('[data-peek]'); if (!th || th === peekOn) return;
    peekOn = th; clearTimeout(peekT);
    if (peekWarm) showPeek(th); else peekT = setTimeout(() => { if (peekOn === th) showPeek(th); }, 220);
  });
  app.addEventListener('pointerout', e => { const th = e.target.closest('[data-peek]'); if (th && !th.contains(e.relatedTarget)) hidePeek(); });
  addEventListener('scroll', hidePeek, { passive: true, capture: true });

  // ---------- deep links (used by the case study) ----------
  // #order=4&fill=filled&pay=bank&outcome=decline&theme=larkspur&mode=dark&device=apple opens the checkout in that state;
  // auto=pay presses Pay once it's drawn; chrome=0 hides the prototype setup button; demo=<name> loops one interaction.
  const P = new URLSearchParams(location.hash.slice(1));
  P.forEach((v, k) => { if (k in S.cfg && typeof S.cfg[k] === 'string') S.cfg[k] = v; });
  if (S.cfg.theme === 'bold' && !P.get('mode')) S.cfg.mode = 'dark';
  if (P.get('pay')) S.pay = P.get('pay');
  if (P.get('panel') === '1') S.panel = true;
  // On a wide desktop the setup opens beside the checkout: the merchant sees what they can change without hunting for a button.
  // It stays closed inside frames (the case study), with chrome=0, on smaller screens, and once someone has closed it.
  else if (P.get('panel') !== '0' && self === top && P.get('chrome') !== '0' && innerWidth >= 1440) { let saved = null; try { saved = localStorage.getItem('nw-panel'); } catch (err) {} if (saved !== '0') S.panel = true; }
  if (P.get('chrome') === '0') document.body.classList.add('no-chrome');
  const DEMO = P.get('demo');
  if (DEMO && DEMO !== 'errors') S.cfg.fill = 'filled';
  // Inside a frame (the case study), scrolling and focus move this page only, never the page around it.
  if (self !== top) {
    const focus = HTMLElement.prototype.focus;
    HTMLElement.prototype.focus = function (o) { focus.call(this, Object.assign({}, o, { preventScroll: true })); };
    // same maths as the browser's own: scroll-margin on the element and scroll-padding on the page count
    const px = v => parseFloat(v) || 0;
    Element.prototype.scrollIntoView = function (o) {
      for (let e = this; e; e = e.parentElement) if (getComputedStyle(e).position === 'fixed') return;   // a sheet or dialog: the page behind stays put
      const opt = typeof o === 'object' && o ? o : {}, cs = getComputedStyle(this), ps = getComputedStyle(document.documentElement);
      const r = this.getBoundingClientRect(), pt = px(ps.scrollPaddingTop), pb = px(ps.scrollPaddingBottom);
      const top = r.top - px(cs.scrollMarginTop), bottom = r.bottom + px(cs.scrollMarginBottom), view = innerHeight - pt - pb;
      let b = opt.block || 'start';
      if (b === 'nearest') b = top < pt ? 'start' : bottom > innerHeight - pb ? 'end' : null;
      if (!b) return;
      const d = b === 'center' ? top - pt - (view - (bottom - top)) / 2 : b === 'end' ? bottom - (innerHeight - pb) : top - pt;
      const max = document.documentElement.scrollHeight - innerHeight;
      scrollTo({ top: Math.min(max, Math.max(0, scrollY + d)), behavior: opt.behavior || 'auto' });
    };
  }

  render();

  if (P.get('auto') === 'pay') setTimeout(() => { const b = $('#checkout .pay'); if (b) b.click(); }, 700);

  // Demo loops: one interaction, repeated, paused while the frame is off screen.
  if (DEMO) {
    const wait = ms => new Promise(r => setTimeout(r, ms));
    const idle = async () => { while (document.hidden) await wait(400); };
    // 'start' lands just under the phone's sticky order bar, where a buyer scrolling by hand would put it
    const at = (sel, block = 'center') => { const el = $(sel); if (!el) return el; el.scrollIntoView({ block, behavior: 'auto' });
      const bar = $('.sumbar'), h = bar && bar.getBoundingClientRect().height;
      if (block === 'start' && h) scrollBy(0, -(h + 12)); return el; };
    const loops = {
      async total() { at('.ship-opts, [name=ship]'); await wait(1200);
        for (;;) { await idle(); for (const v of ['express', 'ground']) { const r = $(`input[name=ship][value=${v}]`); if (r) r.click(); await wait(2600); } } },
      async method() { at('.methods', 'start'); await wait(1200);
        for (;;) { await idle(); const on = $$('input[name=pay]').filter(r => !r.disabled).map(r => r.value);
          for (const v of [...on.slice(1), on[0]]) { const r = $(`input[name=pay][value=${v}]`); if (r) r.click(); await wait(2400); } } },
      async card() { at('#cc-number'); await wait(900);
        for (;;) { await idle(); const el = $('#cc-number'); if (!el) return;
          el.value = ''; el.dispatchEvent(new Event('input', { bubbles: true }));
          for (const ch of '4242424242424242') { el.value += ch; el.dispatchEvent(new Event('input', { bubbles: true })); await wait(70); }
          await wait(1600);
          for (const ch of '378282246310005'.split('').map((c, i, a) => a.slice(0, i + 1).join(''))) { el.value = ch; el.dispatchEvent(new Event('input', { bubbles: true })); await wait(60); }
          await wait(1800); } },
      // the view settles on the Pay button before it's pressed; after a restart the form opens at its top, then scrolls down to Pay
      async pay() { at('#checkout .pay'); await wait(1400);
        for (;;) { await idle(); const b = $('#checkout .pay'); if (b) b.click(); await wait(4200);
          const r = $('[data-act=restart]'); if (r) r.click(); await wait(1100);
          const p = $('#checkout .pay'); if (p) p.scrollIntoView({ block: 'center', behavior: 'smooth' }); await wait(1500); } },
      async reveal() { await wait(900);
        for (;;) { await idle(); const c = $('input[name=billing-same]'); if (!c) return; at('input[name=billing-same]'); c.click(); await wait(2400); } },
      async errors() { await wait(900);
        for (;;) { await idle(); scrollTo(0, 0); const b = $('#checkout .pay'); if (b) b.click(); await wait(3600);
          S.errors = {}; S.showSum = false; S.noCapture = true; render(); scrollTo(0, 0); await wait(1400); } },
      // a finger on the handle: a slow pull that springs back, then a flick that dismisses
      async sheet() { await wait(900);
        const drag = async (dist, ms) => { const h = $('.dialog-grab'); if (!h) return false; const r = h.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
          const ev = (type, dy, el = h) => el.dispatchEvent(new PointerEvent(type, { pointerId: 9, pointerType: 'touch', isPrimary: true, clientX: x, clientY: y + dy, bubbles: true }));
          ev('pointerdown', 0); const n = Math.max(2, Math.round(ms / 16));
          for (let i = 1; i <= n; i++) { const p = i / n; ev('pointermove', dist * (1 - Math.pow(1 - p, 2))); await new Promise(requestAnimationFrame); }
          ev('pointerup', dist); return true; };
        for (;;) { await idle(); scrollTo(0, 0); const w = $('.wallet'); if (w) w.click(); await wait(1500);
          if (await drag(80, 520)) await wait(1100);
          await drag(150, 110); await wait(250);
          if (S.dialog) { const x = $('[data-act=dlg-cancel]'); if (x) x.click(); }   // a slow device may read the flick as a pull
          await wait(1500); } },
    };
    if (loops[DEMO]) loops[DEMO]();
  }
})();
