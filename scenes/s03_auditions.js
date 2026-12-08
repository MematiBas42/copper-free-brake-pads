/* S3 — The auditions. A split-flap departures board auditions four copper substitutes;
   each row flips to its weak spot, then two weak rows detach and merge into one strong card. */
Deck.scene({
  id: 'auditions', title: 'The auditions', speaker: 'Furkan', music: 'act2', hud: 'light',
  holds: [8, 12, 10],
  notes: [
    'So copper has to go — who gets the job? The literature auditions four families. Metallic substitutes, such as stainless steel, Fe–Al and Zn–Fe. Minerals and ceramics, such as andalusite, quartz waste and mica. Carbon and solid lubricants — carbon fibre, graphite, PTFE. And bio-based fibres: wood, straw, plant fibre.',
    'Every family has a typical weak spot. Metallic substitutes keep part of copper\'s job, but rarely all of it. Minerals and ceramics bring more friction — and more wear. Carbon and solid lubricants lower the friction, and bio-based fibres start to break down near 250 °C.',
    'Here is the surprise: two weak rows can cover for each other. Tian and colleagues mixed agricultural-waste powders with carbon fibre in copper-free pads. Friction stayed between 0.35 and 0.48, every copper-free pad wore less than its copper control, and fade dropped from 25 % for the copper pad to about 9 % for the best variants. Their explanation: the carbonised biomass bonds with the carbon fibres into secondary contact plateaus.',
  ],
  build(root, k) {
    const { gsap } = k;
    const tl = gsap.timeline({ paused: true });
    const css = k.el('style', '', root);
    css.textContent = `
      .s-auditions .abs > * { position: absolute; }
      .s-auditions .backing { inset: 0; background: radial-gradient(ellipse at 50% 40%, #1A222C 0%, #121820 70%, #0D1218 100%); opacity: 0; }
      .s-auditions .cover { inset: 0; }
      .s-auditions .bt { position: absolute; perspective: 900px; }
      .s-auditions .bt > div { position: absolute; left: 2px; right: 2px; height: calc(50% - 2px); overflow: hidden; }
      .s-auditions .bt .t { top: 2px; border-radius: 7px 7px 0 0; background: linear-gradient(#212A35, #1C242E); }
      .s-auditions .bt .b { top: 50%; border-radius: 0 0 7px 7px; background: linear-gradient(#1A212A, #161C24); transform-origin: 50% 0; backface-visibility: hidden; }
      .s-auditions .bt .t::after { content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: 2px; background: rgba(0,0,0,.55); }
      .s-auditions .bt i, .s-auditions .ft i { position: absolute; inset: 0; background: #000; opacity: 0; pointer-events: none; }
      .s-auditions .board { inset: 0; }
      /* split-flap character tile */
      .s-auditions .ft { position: absolute; perspective: 320px; border-radius: 6px; box-shadow: 0 4px 7px rgba(0,0,0,.5);
        --a: #2E3847; --b: #27303D; --c: #232B37; --d: #1C232D; color: #F3ECDD; }
      .s-auditions .ft.teal { --a: #2AABA2; --b: #22958E; --c: #1D8680; --d: #176E69; color: #FFFFFF; box-shadow: 0 4px 10px rgba(0,30,28,.5); }
      .s-auditions .ft .h { position: absolute; left: 0; width: 100%; height: 50%; overflow: hidden; }
      .s-auditions .ft .ht { top: 0; border-radius: 6px 6px 0 0; background: linear-gradient(var(--a), var(--b)); }
      .s-auditions .ft .hb { top: 50%; border-radius: 0 0 6px 6px; background: linear-gradient(var(--c), var(--d)); }
      .s-auditions .ft .h span { position: absolute; left: 0; top: 0; width: 100%; height: 200%; display: flex; align-items: center; justify-content: center;
        font-family: var(--mono); font-weight: 700; line-height: 1; }
      .s-auditions .ft .hb span { top: -100%; }
      .s-auditions .ft .fl { backface-visibility: hidden; visibility: hidden; }
      .s-auditions .ft .ht.fl { transform-origin: 50% 100%; }
      .s-auditions .ft .hb.fl { transform-origin: 50% 0; }
      .s-auditions .ft .seam { position: absolute; left: -2px; right: -2px; top: calc(50% - 1px); height: 2px; background: rgba(0,0,0,.6); z-index: 3; }
      .s-auditions .ft .seam::before, .s-auditions .ft .seam::after { content: ''; position: absolute; top: -2px; width: 4px; height: 6px; background: #0B0F14; border-radius: 1px; }
      .s-auditions .ft .seam::before { left: 0; } .s-auditions .ft .seam::after { right: 0; }
      /* board furniture */
      .s-auditions .hdr { font: 800 46px/1 var(--mono); letter-spacing: .16em; color: var(--gold); }
      .s-auditions .ico { left: 108px; top: 62px; width: 46px; height: 46px; }
      .s-auditions .ico svg { width: 100%; height: 100%; display: block; }
      .s-auditions .gate { left: 1560px; top: 38px; font: 600 16px/1 var(--mono); letter-spacing: .24em; color: #93A0B2; }
      .s-auditions .colh { top: 264px; font: 600 17px/1 var(--mono); letter-spacing: .22em; color: #93A0B2; }
      .s-auditions .rule { left: 84px; width: 1752px; height: 1px; background: rgba(255,255,255,.09); }
      .s-auditions .row { left: 0; width: 1920px; height: 120px; transform-origin: 960px 40px; }
      .s-auditions .rbg { left: 70px; top: -22px; width: 1780px; height: 138px; border-radius: 16px; background: linear-gradient(#2A3442, #222B37);
        border: 2px solid rgba(70,194,184,.55); box-shadow: 0 28px 60px rgba(0,0,0,.55), 0 0 40px rgba(70,194,184,.18); opacity: 0; }
      .s-auditions .stripe { left: 92px; top: 0; width: 7px; height: 60px; border-radius: 4px; background: var(--free-hi); }
      .s-auditions .ex { left: 122px; top: 78px; font: 500 23px/1 var(--mono); color: #AEB9C7; letter-spacing: .02em; }
      .s-auditions .ledw { left: 1268px; top: 23px; width: 14px; height: 14px; }
      .s-auditions .led { position: absolute; inset: 0; border-radius: 50%; }
      .s-auditions .ph { font: 500 30px/1.1 var(--text); color: #F3ECDD; letter-spacing: 0; }
      .s-auditions .gold { color: var(--gold); }
      .s-auditions .flash { left: 360px; top: -40px; width: 1200px; height: 1200px; border-radius: 50%; opacity: 0;
        background: radial-gradient(circle closest-side, rgba(230,255,250,.95) 0%, rgba(70,194,184,.65) 30%, rgba(31,138,132,.18) 62%, transparent 100%); }
      /* merged card */
      .s-auditions .card { left: 330px; top: 300px; width: 1260px; height: 520px; border-radius: 22px; transform-origin: 630px 260px;
        background: linear-gradient(160deg, #143D3F 0%, #0F2B2D 60%, #0C2224 100%); border: 3px solid var(--free-hi);
        box-shadow: 0 40px 90px rgba(0,0,0,.6); }
      .s-auditions .cglow { left: -3px; top: -3px; right: -3px; bottom: -3px; border-radius: 22px; box-shadow: 0 0 110px 16px rgba(70,194,184,.55), inset 0 0 60px rgba(70,194,184,.18); }
      .s-auditions .res { font: 600 40px/1.1 var(--text); color: #EFFFFC; letter-spacing: -.005em; }
      .s-auditions .ck { font: 700 17px/1 var(--mono); letter-spacing: .22em; color: #8FD8D0; }
      .s-auditions .num { font: 700 138px/0.9 var(--display); font-variation-settings: 'SOFT' 30, 'opsz' 144; letter-spacing: -.04em; font-variant-numeric: tabular-nums; white-space: nowrap; }
      .s-auditions .nl { font: 600 19px/1 var(--mono); letter-spacing: .08em; }
      .s-auditions .vs { font: italic 400 34px/1 var(--display); color: #A8D9D3; }
    `;

    const backing = k.el('div', 'backing', root);
    const cover = k.el('div', 'cover', root);
    const board = k.el('div', 'board abs', root);

    // ---------------- big blank flap modules: the board flips in over the previous scene
    const COLS = 12, RWS = 7, JR = k.rng(31);
    for (let r = 0; r < RWS; r++) for (let c = 0; c < COLS; c++) {
      const x = c * 160, y = Math.round(r * 1080 / RWS), h = Math.round((r + 1) * 1080 / RWS) - y;
      const bt = k.el('div', 'bt', cover);
      Object.assign(bt.style, { left: x + 'px', top: y + 'px', width: '160px', height: h + 'px' });
      const top = k.el('div', 't', bt), tsh = k.el('i', '', top);
      const bot = k.el('div', 'b', bt), bsh = k.el('i', '', bot);
      const d = 0.04 + c * 0.05 + r * 0.075 + JR() * 0.05;
      tl.fromTo(top, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.07, ease: 'none' }, d);
      tl.fromTo(tsh, { opacity: 0.75 }, { opacity: 0, duration: 0.32, ease: 'power2.out' }, d);
      tl.fromTo(bot, { autoAlpha: 0, rotationX: 90 }, { autoAlpha: 1, duration: 0.01 }, d + 0.03);
      tl.to(bot, { rotationX: 0, duration: 0.24, ease: 'power2.in' }, d + 0.04);
      tl.to(bot, { rotationX: 11, duration: 0.07, ease: 'power1.out' }, d + 0.28);
      tl.to(bot, { rotationX: 0, duration: 0.09, ease: 'power1.in' }, d + 0.35);
      tl.fromTo(bsh, { opacity: 0.7 }, { opacity: 0, duration: 0.3, ease: 'power1.in' }, d + 0.04);
    }
    tl.to(backing, { opacity: 1, duration: 0.6, ease: 'power1.in' }, 0.85);
    // once the previous scene is covered, the entrance modules dissolve so their seams never cross the board's rows
    tl.to(cover, { opacity: 0, duration: 0.9, ease: 'power2.inOut' }, 1.45);
    tl.call(k.sfx('whoosh', { gain: 0.35, rate: 1.2 }), null, 0.0);
    tl.call(k.sfx('flap', { gain: 0.9 }), null, 0.05);
    tl.call(k.sfx('flap', { gain: 0.7, rate: 1.12 }), null, 0.55);

    // ---------------- split-flap character tiles (state is a pure function of time)
    const FL = [];
    function tile(parent, x, y, w, h, fs, cls = '') {
      const el = k.el('div', 'ft ' + cls, parent);
      Object.assign(el.style, { left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px', fontSize: fs + 'px' });
      const mk = (c) => { const d = k.el('div', 'h ' + c, el); const s = k.el('span', '', d); const sh = k.el('i', '', d); return { d, s, sh, c: null, sv: -1, rv: null, vis: null }; };
      const T = { el, ht: mk('ht'), hb: mk('hb'), ft: mk('ht fl'), fb: mk('hb fl'), seq: [' '], t0: 0, dt: 0.065 };
      k.el('b', 'seam', el);
      FL.push(T); return T;
    }
    const put = (p, ch) => { if (p.c !== ch) { p.c = ch; p.s.textContent = ch; } };
    const shade = (p, v) => { v = Math.round(v * 100) / 100; if (p.sv !== v) { p.sv = v; p.sh.style.opacity = v; } };
    const flip = (p, vis, ang) => {
      if (p.vis !== vis) { p.vis = vis; p.d.style.visibility = vis ? 'visible' : 'hidden'; }
      if (vis && p.rv !== ang) { p.rv = ang; p.d.style.transform = `rotateX(${ang.toFixed(1)}deg)`; }
    };
    function setTile(T, t) {
      const n = T.seq.length - 1, u = (t - T.t0) / T.dt;
      let cur, nxt, f = -1;
      if (n <= 0 || u <= 0) cur = nxt = T.seq[0];
      else if (u >= n) cur = nxt = T.seq[n];
      else { const i = Math.floor(u); f = u - i; cur = T.seq[i]; nxt = T.seq[i + 1]; }
      put(T.ht, f < 0 ? cur : nxt); put(T.hb, cur);
      if (f < 0) { flip(T.ft, false); flip(T.fb, false); shade(T.ht, 0); shade(T.hb, 0); return; }
      if (f < 0.5) {            // upper flap falls toward the viewer, revealing the next top half
        put(T.ft, cur); flip(T.ft, true, -180 * f); flip(T.fb, false);
        shade(T.ft, f * 1.1); shade(T.ht, 0.5 * (1 - 2 * f)); shade(T.hb, 0);
      } else {                  // its back (next bottom half) lands over the old bottom half
        put(T.fb, nxt); flip(T.fb, true, 180 * (1 - f)); flip(T.ft, false);
        shade(T.fb, (1 - f) * 1.0); shade(T.hb, 0.5 * (f - 0.5) * 2); shade(T.ht, 0);
      }
    }
    const renderFlaps = (t) => { for (const T of FL) setTile(T, t); };

    const R = k.rng(303), GLYPH = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    const rnd = () => GLYPH[Math.floor(R() * GLYPH.length)];
    // schedule tiles to flip from blank through random glyphs to `text`; returns end time
    function schedule(tiles, text, t0, o = {}) {
      const chars = [...text]; let end = t0;
      tiles.forEach((T, j) => {
        const ch = chars[j] ?? ' ';
        T.t0 = t0 + j * (o.step ?? 0.022); T.dt = o.dt ?? 0.065;
        if (ch === ' ') { T.seq = [' ']; return; }
        const n = 2 + Math.floor(R() * 4) + Math.floor(j * (o.lr ?? 0.12));
        T.seq = [' ']; for (let q = 0; q < n; q++) T.seq.push(rnd()); T.seq.push(ch);
        end = Math.max(end, T.t0 + (n + 1) * T.dt);
      });
      return end;
    }

    // ---------------- board furniture
    const icon = k.svg(`<svg viewBox="0 0 46 46"><path d="M6 14 Q23 4 40 14 L37 34 Q23 28 9 34 Z" fill="none" stroke="#E8B04B" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M11 18 Q23 11 35 18 L33 29 Q23 25 13 29 Z" fill="#E8B04B"/></svg>`, board);
    const iconW = icon.parentNode; iconW.className = 'ico';
    const hdr = Kit.headline(k, board, 'AUDITIONS', { x: 170, y: 64, cls: 'hdr', width: 600 });
    const gateL = k.el('div', 'gate', board, 'GATE');
    const GATE = 'TRIBOLOGY', GX = 1840 - GATE.length * 52;
    gateL.style.left = GX + 'px';
    const gateTiles = [...GATE].map((_, j) => tile(board, GX + j * 52, 62, 46, 64, 42));
    const colA = k.el('div', 'colh', board, 'CANDIDATE'); colA.style.left = '122px';
    const colB = k.el('div', 'colh', board, 'STATUS'); colB.style.left = '1300px';
    const ruleTop = k.el('div', 'rule', board); ruleTop.style.top = '292px';
    const H1 = Kit.headline(k, board, 'Every substitute has a {gold}*weak spot.*{/}', { x: 120, y: 146, cls: 'light', size: 66, width: 1500 });
    const H2 = Kit.headline(k, board, 'Unless two of them {free}*team up.*{/}', { x: 120, y: 146, cls: 'light', size: 66, width: 1500 });
    H2.el.querySelectorAll('.free').forEach((e) => { e.style.color = 'var(--free-hi)'; });
    gsap.set([...H1.words, ...H2.words], { yPercent: 115 });

    const ROWS = [
      { fam: 'METALLIC', ex: 'stainless steel · Fe–Al · Zn–Fe', st: 'PARTIAL', col: '#E8B04B', ph: 'keeps part of the job, rarely all', src: 'Mahale et al., 2019; Bhatt et al., 2021' },
      { fam: 'MINERAL & CERAMIC', ex: 'andalusite · quartz waste · mica', st: 'WEAR ↑', col: '#FF7A62', ph: 'more friction — and more wear', src: 'Zheng et al., 2025; Sütçü et al., 2026' },
      { fam: 'CARBON & SOLID LUBRICANTS', ex: 'carbon fibre · graphite · PTFE', st: 'FRICTION ↓', col: '#E8B04B', ph: 'less friction', src: 'Wei et al., 2021; Leonardi et al., 2020' },
      { fam: 'BIO-BASED', ex: 'wood · straw · plant fibre', st: '250 °C', col: '#FF7A62', ph: 'breaks down near 250 °C', src: 'Öncül et al., 2025; Karasulu et al., 2026' },
    ];
    const ROWY = [318, 478, 638, 798];
    const rows = ROWS.map((d, i) => {
      const row = k.el('div', 'row abs', board); row.style.top = ROWY[i] + 'px';
      const rbg = k.el('div', 'rbg', row);
      if (i) { const ru = k.el('div', 'rule', row); ru.style.top = '-22px'; }
      const stripe = k.el('div', 'stripe', row);
      const modF = k.el('div', 'abs', row), modS = k.el('div', 'abs', row);
      const fam = Array.from({ length: 25 }, (_, j) => tile(modF, 122 + j * 44, 0, 40, 60, 38));
      const st = Array.from({ length: 10 }, (_, j) => tile(modS, 1300 + j * 44, 0, 40, 60, 38));
      st.forEach((T) => { T.el.style.color = d.col; });
      const ex = k.el('div', 'ex', row, d.ex);
      const ledw = k.el('div', 'ledw', row);
      const led = k.el('div', 'led', ledw); led.style.background = d.col; led.style.boxShadow = `0 0 14px ${d.col}`;
      const ph = Kit.headline(k, row, d.ph, { x: 1300, y: 76, cls: 'ph', width: 540 });
      gsap.set(ph.words, { yPercent: 115 });
      return { row, rbg, stripe, modF, modS, fam, st, ex, ledw, led, ph, d };
    });

    // ---------------- b0: board flips in, candidates flip onto it
    tl.fromTo(rows.map((r) => [r.modF, r.modS, r.stripe]).flat(), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35, ease: 'power1.out', stagger: 0.03 }, 1.0);
    tl.fromTo([gateL, ...gateTiles.map((T) => T.el)], { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, 1.0);
    tl.fromTo(iconW, { autoAlpha: 0, rotation: -25, scale: 0.6 }, { autoAlpha: 1, rotation: 0, scale: 1, duration: 0.7, ease: 'back.out(2)' }, 1.25);
    Kit.rise(tl, hdr.words, 1.3, { dur: 0.8 });
    tl.fromTo([colA, colB, ruleTop], { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power3.out', stagger: 0.08 }, 1.5);
    schedule(gateTiles, GATE, 1.6, { step: 0.05, lr: 0.3 });
    let endRows = 0;
    rows.forEach((r, i) => {
      const t0 = 1.55 + i * 0.32;
      endRows = Math.max(endRows, schedule(r.fam, r.d.fam, t0));
      tl.fromTo(r.ex, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.7, ease: 'power3.out' }, t0 + 0.75);
    });
    tl.set(rows.map((r) => r.ledw), { autoAlpha: 0 }, 0);
    tl.call(k.sfx('flap', { gain: 0.8, rate: 0.95 }), null, 1.55);
    tl.call(k.sfx('flap', { gain: 0.7, rate: 1.05 }), null, 2.15);
    tl.call(k.sfx('flap', { gain: 0.55, rate: 1.15 }), null, 2.75);
    tl.call(k.source(''), null, 0.5);
    const B0 = Math.max(4.2, endRows + 0.35);
    tl.addLabel('b0', B0);

    // ---------------- b1: statuses flip — every family has a weak spot
    Kit.rise(tl, H1.words, B0 + 0.15, { dur: 1.0, stagger: 0.06 });
    rows.forEach((r, i) => {
      const s = B0 + 0.75 + i * 0.8;
      const e = schedule(r.st, r.d.st, s, { step: 0.03, lr: 0.1, dt: 0.06 });
      tl.call(k.sfx('flap', { gain: 0.55, rate: 1.1 - i * 0.04 }), null, s);
      tl.call(k.source(r.d.src), null, s + 0.1);
      tl.fromTo(r.ledw, { autoAlpha: 0, scale: 0.2 }, { autoAlpha: 1, scale: 1, duration: 0.4, ease: 'back.out(3)', immediateRender: false }, e - 0.05);
      tl.call(k.sfx('tick', { gain: 0.5 }), null, e);
      Kit.rise(tl, r.ph.words, s + 0.4, { dur: 0.8, stagger: 0.035 });
    });
    tl.call(k.source('Mahale et al., 2019; Zheng et al., 2025; Wei et al., 2021; Karasulu et al., 2026'), null, B0 + 4.2);
    const B1 = B0 + 4.7;
    tl.addLabel('b1', B1);

    // ---------------- b2: BIO-BASED + CARBON detach and merge into one strong card
    const fxc = k.canvas(board); const ctx = fxc.getContext('2d');
    const flash = k.el('div', 'flash', board);
    const card = k.el('div', 'card abs', board);
    const cglow = k.el('div', 'cglow', card);
    const title = 'BIOMASS + CARBON FIBRE';
    const cTiles = [...title].map((_, j) => tile(card, 102 + j * 48, 46, 44, 66, 42, 'teal'));
    const res = Kit.headline(k, card, 'wore less than its copper pad', { x: 0, y: 150, cls: 'res', width: 1254, align: 'center' });
    gsap.set(res.words, { yPercent: 115 });
    const chart = k.svg(`<svg viewBox="0 0 470 230">
        <line x1="30" y1="10" x2="30" y2="196" stroke="#5E8F8B" stroke-width="2"/>
        <line x1="30" y1="196" x2="460" y2="196" stroke="#5E8F8B" stroke-width="2"/>
        <text x="4" y="30" fill="#8FD8D0" font-family="Fraunces" font-style="italic" font-size="28">μ</text>
        <text x="460" y="224" text-anchor="end" fill="#8FD8D0" font-family="JetBrains Mono" font-size="16" letter-spacing="2">HOT STOPS →</text>
        <path class="lc" d="M34 46 C 150 46, 250 52, 300 90 S 400 140, 452 148" fill="none" stroke="#F0903F" stroke-width="7" stroke-linecap="round"/>
        <path class="lf" d="M34 46 C 150 46, 260 48, 320 58 S 410 64, 452 66" fill="none" stroke="#46C2B8" stroke-width="7" stroke-linecap="round"/>
        <circle cx="452" cy="148" r="9" fill="#F0903F"/><circle cx="452" cy="66" r="9" fill="#46C2B8"/>
      </svg>`, card);
    const chartW = chart.parentNode;
    Object.assign(chartW.style, { left: '70px', top: '226px', width: '470px', height: '230px', right: 'auto', bottom: 'auto' });
    const ck = k.el('div', 'ck', card, 'FADE'); Object.assign(ck.style, { left: '600px', top: '244px' });
    const n9 = k.el('div', 'num', card, '0 %'); Object.assign(n9.style, { left: '596px', top: '278px', color: 'var(--free-hi)' });
    const l9 = k.el('div', 'nl', card, 'BEST CU-FREE'); Object.assign(l9.style, { left: '602px', top: '418px', color: '#9FE3DC' });
    const vs = k.el('div', 'vs', card, 'vs'); Object.assign(vs.style, { left: '842px', top: '336px' });
    const n25 = k.el('div', 'num', card, '0 %'); Object.assign(n25.style, { left: '912px', top: '278px', color: 'var(--cu-hi)' });
    const l25 = k.el('div', 'nl', card, 'COPPER PAD'); Object.assign(l25.style, { left: '918px', top: '418px', color: '#F7B27A' });
    gsap.set(card, { autoAlpha: 0, scaleX: 0.98, scaleY: 0.3 });

    const T1 = B1;
    const [rM, rN, rC, rB] = rows;
    Kit.sink(tl, H1.words, T1, { dur: 0.45 });
    tl.to([rM.row, rN.row], { opacity: 0.16, duration: 0.6, ease: 'power2.out' }, T1);
    tl.to([colA, colB], { opacity: 0.2, duration: 0.6 }, T1);
    // lift off the board
    tl.to([rC.rbg, rB.rbg], { opacity: 1, duration: 0.5, ease: 'power2.out' }, T1 + 0.1);
    tl.to([rC.row, rB.row], { scale: 1.03, y: -10, duration: 0.5, ease: 'power3.out' }, T1 + 0.1);
    tl.call(k.sfx('whoosh', { gain: 0.45, rate: 0.9 }), null, T1 + 0.1);
    // anticipation: pull apart
    tl.to(rC.row, { y: -34, rotation: -1.2, duration: 0.3, ease: 'power2.out' }, T1 + 0.6);
    tl.to(rB.row, { y: 22, rotation: 1.2, duration: 0.3, ease: 'power2.out' }, T1 + 0.6);
    // slam together
    const TM = T1 + 1.32;
    tl.to(rC.row, { y: 520 - 638, rotation: 0, scaleX: 0.72, scaleY: 0.86, duration: 0.42, ease: 'power3.in' }, TM - 0.42);
    tl.to(rB.row, { y: 540 - 798, rotation: 0, scaleX: 0.72, scaleY: 0.86, duration: 0.42, ease: 'power3.in' }, TM - 0.42);
    tl.to([rC.row, rB.row], { autoAlpha: 0, duration: 0.12, ease: 'none' }, TM);
    tl.fromTo(flash, { opacity: 0, scale: 0.15 }, { opacity: 1, scale: 0.7, duration: 0.12, ease: 'power2.out' }, TM - 0.04);
    tl.to(flash, { opacity: 0, scale: 1.5, duration: 0.9, ease: 'power2.out' }, TM + 0.08);
    tl.to([rM.row, rN.row], { opacity: 0.06, duration: 0.5 }, TM);
    tl.to(card, { autoAlpha: 1, duration: 0.15, ease: 'none' }, TM);
    tl.to(card, { scaleX: 1, scaleY: 1, duration: 0.8, ease: 'back.out(1.8)' }, TM);
    Kit.shake(tl, board, TM, 12, 0.4, 7);
    tl.call(k.sfx('thud', { gain: 0.9 }), null, TM);
    tl.call(k.sfx('shimmer', { gain: 0.6 }), null, TM + 0.05);
    const tEnd = schedule(cTiles, title, TM + 0.25, { step: 0.028, lr: 0.08, dt: 0.06 });
    tl.call(k.sfx('flap', { gain: 0.7, rate: 1.05 }), null, TM + 0.25);
    Kit.rise(tl, H2.words, TM + 0.6, { dur: 1.0, stagger: 0.06 });
    Kit.rise(tl, res.words, tEnd + 0.05, { dur: 0.9, stagger: 0.05 });
    tl.call(k.source('Tian et al., 2026'), null, tEnd);
    const TC = tEnd + 0.5;
    tl.fromTo([chartW, ck], { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 }, TC - 0.1);
    Kit.draw(tl, [...chart.querySelectorAll('.lc, .lf')], TC, 1.3, 'power2.inOut', 0.12);
    tl.fromTo(chart.querySelectorAll('circle'), { scale: 0, transformOrigin: '50% 50%' }, { scale: 1, duration: 0.4, ease: 'back.out(3)', stagger: 0.1 }, TC + 1.25);
    tl.fromTo([n25, l25], { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power3.out' }, TC + 0.2);
    Kit.count(tl, n25, 0, 25, TC + 0.2, 1.2, (v) => Math.round(v) + ' %');
    tl.fromTo([n9, l9, vs], { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power3.out', stagger: 0.05 }, TC + 0.7);
    Kit.count(tl, n9, 0, 9, TC + 0.7, 1.0, (v) => Math.round(v) + ' %');
    tl.call(k.sfx('pop', { gain: 0.6 }), null, TC + 1.4);
    tl.fromTo(n9, { scale: 1 }, { scale: 1.12, duration: 0.18, ease: 'power2.out', yoyo: true, repeat: 1, transformOrigin: '30% 60%' }, TC + 1.55);
    const B2 = TC + 2.5;
    tl.addLabel('b2', B2);

    // merge burst: carbon-fibre rods + biomass flakes, pure function of time since the merge
    const PR = k.rng(91);
    const parts = Array.from({ length: 170 }, () => ({ a: PR() * Math.PI * 2, v: 380 + 1100 * PR(), s: 3 + 4 * PR(), kind: PR() < 0.5 ? 0 : 1,
      rot: PR() * 6.28, spin: (PR() - 0.5) * 9, life: 0.6 + 0.9 * PR(), oy: (PR() - 0.5) * 60 }));
    const drawBurst = (u) => {
      ctx.clearRect(0, 0, k.W, k.H);
      if (u <= 0) return;
      for (const p of parts) {
        if (u > p.life) continue;
        const d = p.v * (1 - Math.exp(-u * 3.2)) / 3.2;
        const x = 960 + Math.cos(p.a) * d * 1.35, y = 570 + p.oy + Math.sin(p.a) * d * 0.62 + 160 * u * u;
        const al = Math.pow(1 - u / p.life, 1.4);
        ctx.save(); ctx.translate(x, y); ctx.rotate(p.rot + p.spin * u);
        if (p.kind === 0) { ctx.fillStyle = `rgba(150,170,190,${al})`; ctx.fillRect(-p.s * 2.6, -1.3, p.s * 5.2, 2.6); }
        else { ctx.fillStyle = `rgba(222,178,98,${al})`; ctx.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * 0.8); }
        ctx.restore();
      }
    };
    const burst = { u: 0 };
    tl.fromTo(burst, { u: 0 }, { u: 1.6, duration: 1.6, ease: 'none', onUpdate: () => drawBurst(burst.u) }, TM);

    // master flap clock (drives every split-flap tile)
    const clock = { t: 0 };
    tl.fromTo(clock, { t: 0 }, { t: B2, duration: B2, ease: 'none', onUpdate: () => renderFlaps(clock.t) }, 0);
    renderFlaps(0);

    return {
      tl,
      ambient(t) {
        rows.forEach((r, i) => { r.led.style.opacity = (Math.sin(t * 4.2 + i * 1.7) > -0.35 ? 1 : 0.25); });
        cglow.style.opacity = 0.62 + 0.38 * Math.sin(t * 2.1);
      },
    };
  },
});
