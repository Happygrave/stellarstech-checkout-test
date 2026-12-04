// Case study: stage scrubber, decision replays, motion reel, review chart.
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const LIVE = '../prototype/v3/';

  // ---------- frames: a real page at its real width, scaled to fit ----------
  const SIZE = { desktop: [1440, 900], phone: [390, 780] };
  const fit = frame => {
    const ifr = $('iframe', frame), [w, h] = SIZE[frame.dataset.device];
    const k = frame.clientWidth / w;
    ifr.style.width = w + 'px'; ifr.style.height = h + 'px'; ifr.style.transform = `scale(${k})`;
  };
  const ro = new ResizeObserver(es => es.forEach(e => fit(e.target)));
  $$('.frame').forEach(f => ro.observe(f));

  // ---------- 1. stage scrubber ----------
  const STAGES = [
    { url: '../prototype/wireframes/', when: '3 Dec, morning', title: 'Wireframe',
      text: 'Grey boxes, but with the real rules underneath. The merchant configurator was there from the first hour, so the module idea could be tested before anything had a look.',
      points: ['Express row, then contact, delivery, payment', 'Toggle, reorder and preset the six methods', 'Placement rules for 0, 1, 2 to 3, and 4 or more methods'] },
    { url: '../prototype/directions/a.html', when: '3 Dec, afternoon', title: 'Three directions',
      text: 'The same wireframe and data in three visual directions, so only type, surfaces and the summary differ. Pick one to see it full size. I went with B, plus the sense of security from A.',
      subs: [['A', 'A secure, ledger-like layer', 'a.html'], ['B', 'Calm surfaces and a quiet hierarchy', 'b.html'], ['C', 'A bolder, branded take', 'c.html']] },
    { url: '../prototype/directions/ab.html', when: '3 Dec, evening', title: 'Static design',
      text: 'The merged direction as a static draft, before any motion. This is where the dark money card first appears.',
      points: ['Dark money card with the statement line', 'Hints that say what happens next', 'Desktop 1512 and phone 390'] },
    { url: LIVE + '#order=4&fill=filled', when: '4 Dec, final', title: 'Live checkout',
      text: 'The finished prototype, with every state, method and risk rule, and motion. Open the setup panel to change methods, outcomes, theme or device.',
      points: ['Approve, decline, 3-D Secure and timeout', 'Merchant risk rules and a second brand', 'Dark mode, reduced motion, forced colours'] },
  ];
  const stageFrame = $('#stage .frame'), stageIfr = $('iframe', stageFrame), note = $('.stage-note');
  let stage = 0, device = 'desktop', sub = 0;
  const curUrl = () => STAGES[stage].subs ? '../prototype/directions/' + STAGES[stage].subs[sub][2] : STAGES[stage].url;
  $('#stage-points').addEventListener('click', e => {
    const b = e.target.closest('[data-sub]'); if (!b) return;
    sub = +b.dataset.sub;
    $$('[data-sub]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    stageIfr.src = curUrl(); $('#stage-open').href = curUrl();
  });
  const showStage = (i, first) => {
    stage = i;
    $$('.scrub-track [data-stage]').forEach(b => b.setAttribute('aria-checked', String(+b.dataset.stage === i)));
    $('.scrub-thumb').style.transform = `translateX(${i * 100}%)`;
    const s = STAGES[i];
    const fill = () => {
      $('#stage-when').textContent = s.when; $('#stage-title').textContent = s.title; $('#stage-text').textContent = s.text;
      $('#stage-points').innerHTML = s.subs
        ? s.subs.map(([k, t], n) => `<li class="sub-pick"><button type="button" data-sub="${n}" aria-pressed="${n === 0}"><b>${k}</b> ${t}</button></li>`).join('')
        : s.points.map(p => `<li>${p}</li>`).join('');
      $('#stage-open').href = s.url;
      sub = 0;
      note.classList.remove('is-swapping');
    };
    if (first) fill(); else { note.classList.add('is-swapping'); setTimeout(fill, 180); }
    stageFrame.classList.remove('is-loading'); void stageFrame.offsetWidth; stageFrame.classList.add('is-loading');
    stageIfr.src = s.url;
  };
  $$('.scrub-track [data-stage]').forEach(b => b.addEventListener('click', () => showStage(+b.dataset.stage)));
  $('.scrub-track').addEventListener('keydown', e => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return;
    e.preventDefault(); const i = (stage + d + 4) % 4; showStage(i); $(`.scrub-track [data-stage="${i}"]`).focus();
  });
  $$('.seg [data-device]').forEach(b => b.addEventListener('click', () => {
    device = b.dataset.device;
    $$('.seg [data-device]').forEach(x => x.setAttribute('aria-checked', String(x === b)));
    stageFrame.dataset.device = device; fit(stageFrame); stageIfr.src = curUrl();
  }));
  // load the first stage only when the section comes near
  new IntersectionObserver((es, o) => { if (es.some(e => e.isIntersecting)) { showStage(0, true); o.disconnect(); } }, { rootMargin: '400px' }).observe($('#stages'));

  // ---------- 2. decision replays ----------
  const replay = $('#replay'), rFrame = $('.replay-stage .frame'), rIfr = $('iframe', rFrame);
  let opener = null;
  const openReplay = (params, title) => {
    opener = document.activeElement;
    const url = LIVE + '#' + params + (params.includes('panel=1') ? '' : '&chrome=0');
    rFrame.dataset.device = innerWidth < 760 ? 'phone' : 'desktop';
    replay.hidden = false; document.body.style.overflow = 'hidden';
    $('#replay-title').textContent = title; $('#replay-open').href = url;
    rIfr.src = 'about:blank'; requestAnimationFrame(() => { fit(rFrame); rIfr.src = url; });
    $('.replay .x').focus();
  };
  const closeReplay = () => { replay.hidden = true; document.body.style.overflow = ''; rIfr.src = 'about:blank'; if (opener) opener.focus(); };
  $$('[data-see]').forEach(b => b.addEventListener('click', () => openReplay(b.dataset.see, b.closest('.card').querySelector('h3').textContent)));
  replay.addEventListener('click', e => { if (e.target.closest('[data-close]')) closeReplay(); });
  addEventListener('keydown', e => {
    if (replay.hidden) return;
    if (e.key === 'Escape') closeReplay();
    if (e.key === 'Tab') { const f = $$('a[href], button', $('.replay-box')); const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); } }
  });

  // ---------- 3. motion reel: each loop runs only while it's on screen ----------
  const reelIO = new IntersectionObserver(es => es.forEach(e => {
    const f = e.target, want = LIVE + '#order=4&chrome=0&device=apple&demo=' + f.dataset.demo;
    if (e.isIntersecting) { if (f.dataset.on !== '1') { f.src = want; f.dataset.on = '1'; } }
    else if (f.dataset.on === '1') { f.src = 'about:blank'; f.dataset.on = '0'; }
  }), { rootMargin: '150px' });
  $$('.phone iframe').forEach(f => reelIO.observe(f));

  // ---------- 4. review chart ----------
  const DATA = [
    { who: 'Mobile buyer', max: 32, s: [26, 27, 26], target: 28 },
    { who: 'Merchant', max: 32, s: [27, 28, 26], target: 28 },
    { who: 'Head of Design', max: 36, s: [27, 29, 30], target: 32 },
    { who: 'Payments PM', max: 32, s: [27, 26, 29], target: 28 },
    { who: 'Front-end engineer', max: 36, s: [24, 29, 26], target: 32 },
    { who: 'Browser QA', max: 10, s: [8, 8, null], target: 8, note: 'round 3 stopped early' },
  ];
  $('#chart-table').innerHTML = DATA.map(d => `<tr><th scope="row">${d.who}</th>${d.s.map(v => `<td>${v == null ? '—' : `${v}/${d.max}`}</td>`).join('')}<td>${d.target}/${d.max}</td></tr>`).join('');
  const chart = $('#chart'), tip = $('#tip');
  const draw = () => {
    const W = chart.clientWidth, narrow = W < 560, L = narrow ? 0 : 170, R = 64, rowH = narrow ? 64 : 44, top = 8;
    const H = top + DATA.length * rowH + 28, x0 = 60, x1 = 100;
    const X = p => L + (p - x0) / (x1 - x0) * (W - L - R);
    let g = '';
    for (let p = 60; p <= 100; p += 10) g += `<line class="grid" x1="${X(p)}" x2="${X(p)}" y1="${top}" y2="${H - 24}"/><text class="axis" x="${X(p)}" y="${H - 6}" text-anchor="middle">${p}%</text>`;
    DATA.forEach((d, i) => {
      const cy = top + i * rowH + (narrow ? 40 : rowH / 2), pts = d.s.map(v => v == null ? null : v / d.max * 100);
      const real = pts.filter(v => v != null), lo = Math.min(...real), hi = Math.max(...real);
      const last = d.s.filter(v => v != null).slice(-1)[0];
      g += `<g data-row="${i}">`;
      g += narrow ? `<text class="row-label" x="0" y="${cy - 16}">${d.who}</text>` : `<text class="row-label" x="0" y="${cy + 5}">${d.who}</text>`;
      g += `<line class="track" x1="${X(lo)}" x2="${X(hi)}" y1="${cy}" y2="${cy}"/>`;
      g += `<line class="tgt" x1="${X(d.target / d.max * 100)}" x2="${X(d.target / d.max * 100)}" y1="${cy - 9}" y2="${cy + 9}"/>`;
      pts.forEach((p, r) => { if (p == null) return;
        g += `<circle class="dot r${r + 1}" cx="${X(p)}" cy="${cy}" r="6"/><circle class="hit" cx="${X(p)}" cy="${cy}" r="14" data-tip="${d.who} · round ${r + 1}: <b>${d.s[r]}/${d.max}</b> (${Math.round(p)}%)"/>`; });
      g += `<text class="val val-final" x="${W - R + 12}" y="${cy + 4}">${last}/${d.max}</text>`;
      g += `</g>`;
    });
    chart.innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true">${g}</svg>`;
  };
  draw(); new ResizeObserver(draw).observe(chart);
  chart.addEventListener('pointerover', e => {
    const h = e.target.closest('[data-tip]'); if (!h) return;
    const box = $('.chart-wrap').getBoundingClientRect(), r = h.getBoundingClientRect();
    tip.innerHTML = h.dataset.tip; tip.hidden = false;
    tip.style.left = (r.left + r.width / 2 - box.left) + 'px'; tip.style.top = (r.top - box.top) + 'px';
    const row = h.closest('[data-row]'); $$('[data-row]', chart).forEach(g => g.classList.toggle('is-dim', g !== row));
  });
  chart.addEventListener('pointerout', e => { if (!e.relatedTarget || !e.relatedTarget.closest || !e.relatedTarget.closest('[data-tip]')) { tip.hidden = true; $$('[data-row]', chart).forEach(g => g.classList.remove('is-dim')); } });
})();
