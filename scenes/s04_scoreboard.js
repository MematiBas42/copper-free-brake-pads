/* S4 — The scoreboard. Six copper-free pads race against their own copper reference pad:
   left of the copper line = less wear (teal), right = more wear (red). A "BEATS COPPER" stamp lands, then loses its nerve. */
Deck.scene({
  id: 'scoreboard', title: 'The scoreboard', speaker: 'Furkan', music: 'act2', hud: 'dark',
  holds: [5, 12, 10],
  notes: [
    'Let\'s put the substitutes on a scoreboard. The orange line in the middle is each study\'s own copper reference pad. A bar to the left means the copper-free pad wore less than that copper pad; a bar to the right means it wore more.',
    'Wheat straw with carbon fibre wore 29 % less than its copper pad, a 10 % zinc–iron powder 27 % less, and 3 % stainless-steel particles 17 % less. A 10 % Fe–Al alloy came in 9 % lower. On the other side, stainless-steel swarf wore 11 % more, and 10 % lignocellulosic fibre 27 % more.',
    'So — does copper-free beat copper? Sometimes. Copper-free can match copper in wear, but not reliably. The conclusion of the review is that the whole formulation matters more than the substitute alone. This is Figure 4 of the report.',
  ],
  build(root, k) {
    const { gsap } = k;
    const tl = gsap.timeline({ paused: true });
    const css = k.el('style', '', root);
    css.textContent = `
      .s-scoreboard .abs > * { position: absolute; }
      .s-scoreboard .wl { position: absolute; inset: 0; }
      .s-scoreboard .cam, .s-scoreboard .world { left: 0; top: 0; width: 1920px; height: 1080px; transform-origin: 560px 560px; }
      .s-scoreboard .paper { background: var(--paper); }
      .s-scoreboard .wteal { background: var(--free); } .s-scoreboard .wcu { background: var(--cu); } .s-scoreboard .wink { background: var(--ink); }
      .s-scoreboard .lane { left: 60px; width: 1800px; height: 100px; border-top: 2px dashed rgba(30,27,24,.16); }
      .s-scoreboard .lane.alt { background: rgba(219,207,186,.38); }
      .s-scoreboard .lane.last { border-bottom: 2px dashed rgba(30,27,24,.16); }
      .s-scoreboard .wash { top: 300px; height: 600px; opacity: 0; }
      .s-scoreboard .wash.l { left: 60px; width: 900px; background: linear-gradient(90deg, rgba(31,138,132,.20), rgba(31,138,132,.06)); }
      .s-scoreboard .wash.r { left: 960px; width: 900px; background: linear-gradient(270deg, rgba(215,53,43,.18), rgba(215,53,43,.05)); }
      .s-scoreboard .lno { left: 76px; width: 40px; height: 40px; border-radius: 50%; border: 2px solid rgba(30,27,24,.45);
        font: 700 19px/36px var(--mono); text-align: center; color: var(--ink2); }
      .s-scoreboard .zero { left: 956px; top: 282px; width: 8px; height: 636px; border-radius: 4px;
        background: linear-gradient(var(--cu-hi), var(--cu) 30%, var(--cu-lo)); box-shadow: 0 0 0 3px rgba(243,238,228,1), 0 6px 18px rgba(122,58,22,.35); transform-origin: 50% 0; }
      .s-scoreboard .ztag { left: 960px; top: 236px; padding: 9px 18px 8px; border-radius: 30px; background: var(--cu); color: #FFF6EC;
        font: 700 18px/1 var(--mono); letter-spacing: .16em; white-space: nowrap; transform: translateX(-50%); box-shadow: 0 6px 16px rgba(122,58,22,.3); }
      .s-scoreboard .zbot { left: 960px; top: 926px; transform: translateX(-50%); font: 700 18px/1 var(--mono); color: var(--cu); letter-spacing: .1em; }
      .s-scoreboard .tick { top: 900px; width: 2px; height: 14px; background: rgba(30,27,24,.35); }
      .s-scoreboard .tlab { top: 926px; font: 500 16px/1 var(--mono); color: #7A7369; transform: translateX(-50%); }
      .s-scoreboard .dir { top: 966px; font: 700 19px/1 var(--mono); letter-spacing: .14em; }
      .s-scoreboard .kick { left: 120px; top: 58px; font: 600 18px/1 var(--mono); letter-spacing: .16em; color: var(--ink2); }
      .s-scoreboard .kick sub { font-size: .7em; letter-spacing: .04em; }
      .s-scoreboard .bar { top: 0; height: 54px; overflow: hidden; }
      .s-scoreboard .bar.better { border-radius: 27px 6px 6px 27px; background: linear-gradient(270deg, #1F8A84 0%, #23968F 60%, #34B3AA 100%);
        box-shadow: 0 8px 18px rgba(31,138,132,.28), inset 0 3px 0 rgba(255,255,255,.18); }
      .s-scoreboard .bar.worse { border-radius: 6px 27px 27px 6px; background: linear-gradient(90deg, #C9372D 0%, #D7352B 55%, #EC5A3A 100%);
        box-shadow: 0 8px 18px rgba(215,53,43,.25), inset 0 3px 0 rgba(255,255,255,.18); }
      .s-scoreboard .shine { top: 0; left: 0; width: 140px; height: 100%; background: linear-gradient(100deg, transparent, rgba(255,255,255,.2), transparent); }
      .s-scoreboard .pct { top: 0; height: 54px; font: 700 66px/54px var(--display); font-variation-settings: 'SOFT' 30, 'opsz' 144; letter-spacing: -.03em;
        font-variant-numeric: tabular-nums; white-space: nowrap; }
      .s-scoreboard .pct.better { color: var(--free); } .s-scoreboard .pct.worse { color: var(--limit); }
      .s-scoreboard .lbl { top: -6px; width: 820px; white-space: nowrap; }
      .s-scoreboard .lbl b { display: block; font: 600 29px/1.1 var(--text); color: var(--ink); letter-spacing: -.005em; }
      .s-scoreboard .lbl i { display: block; margin-top: 6px; font: italic 400 19px/1 var(--text); color: #6B645B; }
      .s-scoreboard .hl { color: var(--ink); }
      .s-scoreboard .free { color: var(--free); } .s-scoreboard .limit { color: var(--limit); }
      .s-scoreboard .flashw { inset: 0; background: #fff; opacity: 0; }
      .s-scoreboard .stamp { left: 190px; top: 322px; width: 640px; height: 330px; transform-origin: 82% 88%; }
      .s-scoreboard .qm { left: 742px; top: 236px; font: 800 300px/1 var(--display); font-variation-settings: 'SOFT' 100, 'WONK' 1, 'opsz' 144; color: var(--limit);
        transform-origin: 50% 80%; text-shadow: 0 10px 0 rgba(243,238,228,1); }
    `;

    // ---------------- layers
    const wipeL = k.el('div', 'wl', root);
    const stripes = ['wteal', 'wcu', 'paper'].map((c) => k.el('div', 'wl ' + c, wipeL));
    const cam = k.el('div', 'cam abs', root);
    const world = k.el('div', 'world abs', cam);
    const speedC = k.canvas(world); const sx = speedC.getContext('2d');

    // ---------------- entrance: racing-stripe wipe (teal, copper, then paper) over the previous scene
    const wipe = { p: 0 };
    const drawWipe = () => {
      const e = -300 + wipe.p * 2800;  // leading edge x at the top
      [[150], [75], [0]].forEach(([lead], i) => {
        const x = e + lead;
        stripes[i].style.clipPath = `polygon(-600px 0, ${x}px 0, ${x - 380}px 1080px, -600px 1080px)`;
      });
    };
    drawWipe();
    tl.to(wipe, { p: 1, duration: 1.15, ease: 'expo.inOut', onUpdate: drawWipe }, 0);
    tl.call(k.sfx('whoosh', { gain: 0.8, rate: 1.05 }), null, 0.1);
    tl.call(k.source(''), null, 0.2);

    // ---------------- the track
    const SC = 19.3, ZX = 960, LANE0 = 300;
    const laneY = (i) => LANE0 + i * 100;
    const washL = k.el('div', 'wash l', world), washR = k.el('div', 'wash r', world);
    const lanes = [], lnos = [];
    for (let i = 0; i < 6; i++) {
      const ln = k.el('div', 'lane' + (i % 2 ? '' : ' alt') + (i === 5 ? ' last' : ''), world); ln.style.top = laneY(i) + 'px'; lanes.push(ln);
      const no = k.el('div', 'lno', world, String(i + 1)); no.style.top = (laneY(i) + 30) + 'px'; lnos.push(no);
    }
    const ticks = [];
    [-30, -20, -10, 10, 20, 30].forEach((v) => {
      const t = k.el('div', 'tick', world); t.style.left = (ZX + v * SC - 1) + 'px';
      const l = k.el('div', 'tlab', world, (v > 0 ? '+' : '−') + Math.abs(v) + ' %'); l.style.left = (ZX + v * SC) + 'px';
      ticks.push(t, l);
    });
    const zero = k.el('div', 'zero', world);
    const ztag = k.el('div', 'ztag', world, 'OWN COPPER PAD');
    const zbot = k.el('div', 'zbot', world, '0 %');
    const dirL = k.el('div', 'dir', world, '← LESS WEAR · BETTER'); Object.assign(dirL.style, { right: (1920 - 930) + 'px', color: 'var(--free)' });
    const dirR = k.el('div', 'dir', world, 'MORE WEAR · WORSE →'); Object.assign(dirR.style, { left: '990px', color: 'var(--limit)' });
    const kick = k.el('div', 'kick', world, 'WEAR CHANGE VS. EACH STUDY\'S OWN COPPER PAD &nbsp;·&nbsp; ΔW = (W<sub>sub</sub> − W<sub>ref</sub>) / W<sub>ref</sub>');

    tl.fromTo(zero, { scaleY: 0 }, { scaleY: 1, duration: 0.9, ease: 'expo.out' }, 0.85);
    tl.fromTo(lanes, { scaleX: 0, transformOrigin: '900px 50%' }, { scaleX: 1, duration: 0.9, ease: 'expo.out', stagger: 0.06 }, 0.95);
    tl.fromTo(ztag, { autoAlpha: 0, y: 18, scale: 0.7 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.6, ease: 'back.out(2.2)' }, 1.25);
    tl.fromTo(lnos, { autoAlpha: 0, scale: 0.4 }, { autoAlpha: 1, scale: 1, duration: 0.45, ease: 'back.out(2.5)', stagger: 0.05 }, 1.35);
    tl.fromTo([...ticks, zbot], { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5, stagger: 0.02 }, 1.5);
    tl.fromTo([dirL, dirR], { autoAlpha: 0, x: (i) => (i ? 30 : -30) }, { autoAlpha: 1, x: 0, duration: 0.7, ease: 'power3.out' }, 1.7);
    tl.fromTo(kick, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.7, ease: 'power3.out' }, 1.8);
    tl.call(k.sfx('tick', { gain: 0.5 }), null, 1.3);
    const B0 = 2.7;
    tl.addLabel('b0', B0);

    // ---------------- bars
    const DATA = [
      { name: 'Wheat straw + carbon fibre', cite: 'Tian et al., 2026', v: -29, d: 0.12, dur: 2.6, ease: 'back.out(1.15)' },
      { name: 'Zn–Fe powder, 10 wt.%', cite: 'Öztürk et al., 2026', v: -27, d: 0.0, dur: 1.75, ease: 'back.out(1.5)' },
      { name: 'Stainless-steel particles, 3 vol.%', cite: 'Kalel et al., 2021', v: -17, d: 0.2, dur: 1.5, ease: 'back.out(1.7)' },
      { name: 'Fe–Al alloy, 10 wt.%', cite: 'Bhatt et al., 2021', v: -9, d: 0.32, dur: 1.2, ease: 'back.out(2)' },
      { name: 'Stainless-steel swarf, 10 wt.%', cite: 'Mahale et al., 2019', v: 11, d: 0.08, dur: 1.45, ease: 'back.out(1.7)' },
      { name: 'Lignocellulosic fibre, 10 wt.%', cite: 'Karasulu et al., 2026', v: 27, d: 0.22, dur: 2.15, ease: 'back.out(1.3)' },
    ];
    const fmt = (v) => (v < 0 ? '−' : '+') + Math.abs(v) + ' %';
    const G = B0 + 0.45;   // starting gun
    const bars = DATA.map((D, i) => {
      const better = D.v < 0, cy = laneY(i) + 50;
      const bar = k.el('div', 'bar abs ' + (better ? 'better' : 'worse'), world);
      bar.style.top = (cy - 27) + 'px';
      const shine = k.el('div', 'shine', bar);
      const pct = k.el('div', 'pct ' + (better ? 'better' : 'worse'), world, fmt(0));
      pct.style.top = (cy - 27) + 'px';
      const lbl = k.el('div', 'lbl', world, `<b>${D.name}</b><i>${D.cite}</i>`);
      lbl.style.top = (cy - 30) + 'px';
      if (better) lbl.style.left = (ZX + 34) + 'px';
      else { lbl.style.left = (ZX - 34 - 820) + 'px'; lbl.style.textAlign = 'right'; }
      const L = Math.abs(D.v) * SC, p = { p: 0 };
      const ease = gsap.parseEase(D.ease);
      const set = () => {
        const w = Math.max(0, p.p * L);
        if (better) { bar.style.left = (ZX - 4 - w) + 'px'; } else { bar.style.left = (ZX + 4) + 'px'; }
        bar.style.width = w + 'px';
        bar.style.visibility = w < 1 ? 'hidden' : 'visible';
        const shown = Math.round(Math.min(1, p.p) * Math.abs(D.v)) * Math.sign(D.v);
        pct.textContent = shown === 0 ? '0 %' : fmt(shown);
        const tip = better ? ZX - 4 - w : ZX + 4 + w;
        if (better) { pct.style.left = (tip - 18) + 'px'; pct.style.transform = 'translateX(-100%)'; }
        else { pct.style.left = (tip + 18) + 'px'; pct.style.transform = 'none'; }
      };
      set();
      const t0 = G + D.d;
      tl.fromTo(p, { p: 0 }, { p: 1, duration: D.dur, ease: D.ease, onUpdate: set }, t0);
      tl.fromTo(pct, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2 }, t0);
      tl.fromTo(lbl, { autoAlpha: 0, x: better ? 40 : -40 }, { autoAlpha: 1, x: 0, duration: 0.7, ease: 'power3.out' }, t0 + 0.05);
      // velocity for speed streaks (derivative of the ease, px/s)
      const vel = (t) => { const u = (t - t0) / D.dur; if (u <= 0 || u >= 1) return 0; const e = 1e-3; return (ease(Math.min(1, u + e)) - ease(u)) / e * L / D.dur; };
      return { D, bar, shine, pct, lbl, better, cy, L, p, t0, vel };
    });
    tl.call(k.sfx('whistle', { gain: 0.55, rate: 1.1 }), null, G - 0.15);
    tl.call(k.sfx('rise', { gain: 0.35, rate: 1.2 }), null, G);
    // speed streaks behind the moving tips (pure function of time)
    const streak = { t: 0 };
    const SR = k.rng(42), seeds = Array.from({ length: 6 * 5 }, () => ({ o: (SR() - 0.5) * 40, l: 0.5 + SR(), ph: SR() }));
    const drawStreaks = () => {
      sx.clearRect(0, 0, k.W, k.H);
      const t = streak.t;
      bars.forEach((b, i) => {
        const v = b.vel(t); if (v < 40) return;
        const w = Math.max(0, b.p.p * b.L), tip = b.better ? ZX - 4 - w : ZX + 4 + w, dir = b.better ? 1 : -1;
        for (let q = 0; q < 5; q++) {
          const s = seeds[i * 5 + q], len = Math.min(w * 0.7, v * 0.09 * s.l), x0 = tip + dir * (40 + 90 * ((s.ph + t * 3) % 1));
          sx.strokeStyle = b.better ? `rgba(31,138,132,${Math.min(0.5, v / 1400)})` : `rgba(215,53,43,${Math.min(0.5, v / 1400)})`;
          sx.lineWidth = 3; sx.lineCap = 'round';
          sx.beginPath(); sx.moveTo(x0, b.cy + s.o); sx.lineTo(x0 + dir * len, b.cy + s.o); sx.stroke();
        }
      });
    };
    tl.fromTo(streak, { t: G - 0.1 }, { t: G + 3.0, duration: 3.1, ease: 'none', onUpdate: drawStreaks }, G - 0.1);

    // photo finish: the two leaders cross almost together — camera flash when the slower one settles
    const flashW = k.el('div', 'flashw', root);
    const PF = G + 0.12 + 1.6;
    tl.fromTo(flashW, { opacity: 0 }, { opacity: 0.55, duration: 0.05, ease: 'none', immediateRender: false }, PF);
    tl.to(flashW, { opacity: 0, duration: 0.45, ease: 'power2.out' }, PF + 0.05);
    tl.call(k.sfx('click', { gain: 0.8 }), null, PF);
    tl.call(k.sfx('pop', { gain: 0.45, rate: 0.9 }), null, G + 1.4);

    // ---------------- b1: the better side lights up, then the worse side
    const HA = Kit.headline(k, world, 'Some substitutes wear {free}*less*{/} than copper.', { x: 120, y: 96, size: 58, width: 800, cls: 'hl' });
    const HB = Kit.headline(k, world, 'Some wear {limit}*more.*{/}', { x: 1010, y: 96, size: 58, width: 800, cls: 'hl' });
    const HC = Kit.headline(k, world, 'Copper-free can match copper in wear — {limit}*not reliably.*{/}', { x: 120, y: 112, size: 60, width: 1720, cls: 'hl' });
    gsap.set([...HA.words, ...HB.words, ...HC.words], { yPercent: 115 });
    const LA = G + 2.95;
    tl.to(washL, { opacity: 1, duration: 0.8, ease: 'power2.out' }, LA);
    bars.filter((b) => b.better).forEach((b, j) => {
      tl.fromTo(b.bar, { filter: 'brightness(1)' }, { filter: 'brightness(1.25)', duration: 0.25, yoyo: true, repeat: 1, ease: 'sine.inOut' }, LA + j * 0.07);
    });
    Kit.rise(tl, HA.words, LA + 0.1, { dur: 1.0, stagger: 0.05 });
    tl.call(k.sfx('shimmer', { gain: 0.55 }), null, LA);
    tl.call(k.source('Tian et al., 2026; Öztürk et al., 2026; Kalel et al., 2021; Bhatt et al., 2021'), null, LA);
    const LB = LA + 1.7;
    tl.to(washR, { opacity: 1, duration: 0.8, ease: 'power2.out' }, LB);
    bars.filter((b) => !b.better).forEach((b, j) => {
      tl.fromTo(b.bar, { scaleY: 1 }, { scaleY: 1.22, duration: 0.14, yoyo: true, repeat: 1, ease: 'power2.out', transformOrigin: '0% 50%' }, LB + j * 0.1);
    });
    Kit.rise(tl, HB.words, LB + 0.1, { dur: 1.0, stagger: 0.06 });
    tl.call(k.sfx('thud', { gain: 0.5, rate: 1.2 }), null, LB);
    tl.call(k.source('Mahale et al., 2019; Karasulu et al., 2026'), null, LB);
    const B1 = LB + 1.5;
    tl.addLabel('b1', B1);

    // ---------------- b2: "BEATS COPPER" stamp lands, wobbles, grows a question mark
    const stamp = k.svg(`<svg viewBox="0 0 640 330">
      <defs>
        <filter id="s4ink" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" result="n"/>
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -3 2.3" result="holes"/>
          <feComposite in="SourceGraphic" in2="holes" operator="in" result="speck"/>
          <feTurbulence type="turbulence" baseFrequency="0.035" numOctaves="2" seed="3" result="w"/>
          <feDisplacementMap in="speck" in2="w" scale="5"/>
        </filter>
      </defs>
      <g filter="url(#s4ink)">
        <rect x="14" y="14" width="612" height="302" rx="22" fill="rgba(243,238,228,.9)" stroke="#16716C" stroke-width="12"/>
        <rect x="36" y="36" width="568" height="258" rx="12" fill="none" stroke="#16716C" stroke-width="4"/>
        <text x="320" y="150" text-anchor="middle" font-family="Inter Tight" font-weight="900" font-size="112" letter-spacing="6" fill="#16716C">BEATS</text>
        <text x="320" y="262" text-anchor="middle" font-family="Inter Tight" font-weight="900" font-size="104" letter-spacing="4" fill="#16716C">COPPER</text>
      </g></svg>`, world);
    const stampW = stamp.parentNode; stampW.className = 'stamp';
    stamp.style.cssText = 'width:100%;height:100%;display:block;overflow:visible';
    const qm = k.el('div', 'qm', world, '?');
    gsap.set(stampW, { autoAlpha: 0 }); gsap.set(qm, { autoAlpha: 0 });

    const T1 = B1;
    Kit.sink(tl, HA.words, T1, { dur: 0.45 });
    Kit.sink(tl, HB.words, T1 + 0.05, { dur: 0.45 });
    tl.to(bars.map((b) => [b.bar, b.pct, b.lbl]).flat(), { opacity: 0.55, duration: 0.5 }, T1 + 0.2);
    // anticipation: stamp hovers big and high, then slams
    const TS = T1 + 0.75;
    tl.fromTo(stampW, { autoAlpha: 0, scale: 2.3, rotation: -16, y: -120 }, { autoAlpha: 1, scale: 2.1, rotation: -14, y: -140, duration: 0.3, ease: 'power2.out' }, T1 + 0.25);
    tl.to(stampW, { scale: 1, rotation: -7, y: 0, duration: 0.2, ease: 'power4.in' }, TS - 0.2);
    tl.to(cam, { scale: 1.035, duration: 0.12, ease: 'power2.out' }, TS);
    tl.to(cam, { scale: 1, duration: 0.9, ease: 'power2.inOut' }, TS + 0.12);
    Kit.shake(tl, world, TS, 14, 0.45, 9);
    tl.call(k.sfx('stamp', { gain: 1 }), null, TS - 0.02);
    tl.call(k.sfx('slam', { gain: 0.5 }), null, TS);
    // doubt: wobble on its corner, settle askew
    const TW = TS + 0.9;
    tl.to(stampW, { rotation: 2, duration: 0.22, ease: 'sine.inOut' }, TW);
    tl.to(stampW, { rotation: -4, duration: 0.24, ease: 'sine.inOut' }, TW + 0.22);
    tl.to(stampW, { rotation: 1, duration: 0.24, ease: 'sine.inOut' }, TW + 0.46);
    tl.to(stampW, { rotation: 6, y: 0, scale: 0.96, duration: 0.6, ease: 'back.out(2.2)' }, TW + 0.7);
    tl.call(k.sfx('boing', { gain: 0.55 }), null, TW);
    tl.fromTo(qm, { autoAlpha: 0, scale: 0.2, rotation: -30, y: 40 }, { autoAlpha: 1, scale: 1, rotation: 12, y: 0, duration: 0.7, ease: 'back.out(2.4)' }, TW + 0.85);
    tl.call(k.sfx('pop', { gain: 0.7 }), null, TW + 0.85);
    Kit.rise(tl, HC.words, TW + 1.2, { dur: 1.0, stagger: 0.05 });
    tl.call(k.source('Figure 4 of the report'), null, TW + 1.2);
    const B2 = TW + 2.9;
    tl.addLabel('b2', B2);

    return {
      tl,
      ambient(t) {
        bars.forEach((b, i) => {
          const ph = ((t * 0.32 + i * 0.17) % 1.5) / 1.5;          // 0..1 sweep, then rest
          b.shine.style.transform = `translateX(${(b.better ? 1 - ph : ph) * (b.L + 200) - 170}px)`;
          b.shine.style.opacity = ph < 0.66 ? 1 : 0;
        });
        qm.style.textShadow = `0 ${10 + 2 * Math.sin(t * 2)}px 0 rgba(243,238,228,1)`;
      },
    };
  },
});
