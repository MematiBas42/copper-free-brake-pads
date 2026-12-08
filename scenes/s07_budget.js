/* S7 — The wear budget. A paper machine runs the chain from pad wear to the Euro 7 number:
   disc + pad shave grains → air classifier (≈40 % of the mass floats up as PM10) → one front brake → ×3 → ×c → car.
   b2 runs the chain backwards: the limit on the car becomes a tiny wear budget at the pad. */
Deck.scene({
  id: 'budget', title: 'The wear budget', speaker: 'Furkan', music: 'act3', hud: 'dark',
  holds: [4, 12, 11],
  notes: [
    'Euro 7 counts particles, so we have to connect particles back to wear. Think of one brake as a machine: the pad and the disc wear away, and part of that lost mass ends up in the air.',
    'On average, the PM10 from a disc brake was 35 to 49 percent of the pad and disc mass loss (Grigoratos et al., 2023); a review of WLTP-Brake tests puts it at 40 to 42 percent (Giechaskiel et al., 2024). Front and rear axles share braking about two to one, so one front brake is multiplied by about three to get the car. UN Regulation 179 then multiplies by a friction-braking share c: 1.0 for a conventional car, 0.34 for a plug-in hybrid, 0.17 for a pure electric, because regenerative braking takes over part of the braking.',
    'Now run the machine backwards. For a conventional car at 7 milligrams per kilometre, one front brake may lose only 4.8 to 6.7 milligrams of pad and disc per kilometre. From 2035, at 3 milligrams, only 2.0 to 2.9. Fewer particles means less wear.',
  ],
  build(root, k) {
    const { gsap } = k;
    const tl = gsap.timeline({ paused: true });
    const INK = '#1E1B18';
    const hsh = (n, s) => { let x = Math.imul((n + 1) ^ 0x9E3779B9, 0x85EBCA6B) ^ Math.imul(s + 7, 0xC2B2AE35);
      x ^= x >>> 13; x = Math.imul(x, 0x27D4EB2F); x ^= x >>> 15; x = Math.imul(x, 0x165667B1); x ^= x >>> 16; return (x >>> 0) / 4294967296; };

    const css = k.el('style', '', root);
    css.textContent = `
      .s-budget { background: #F1EBDF; }
      .s-budget .paper { inset: 0; background: radial-gradient(ellipse 85% 75% at 42% 45%, #F9F5EE 0%, #F1EADD 62%, #E3D8C4 100%); }
      .s-budget .grid { inset: 0; background-image: linear-gradient(rgba(30,27,24,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(30,27,24,.05) 1px, transparent 1px); background-size: 40px 40px; }
      .s-budget .discw { left: 120px; top: 430px; width: 420px; height: 420px; }
      .s-budget .disc { width: 100%; height: 100%; display: block; filter: drop-shadow(0 16px 18px rgba(50,35,20,.33)); }
      .s-budget .mk { position: absolute; overflow: hidden; padding: 0 .12em .18em 0; }
      .s-budget .lbl { font: 600 19px/1.15 var(--mono); letter-spacing: .14em; text-transform: uppercase; color: var(--ink2); white-space: nowrap; }
      .s-budget .kick { color: var(--ink2); }
      .s-budget .n { font: 700 150px/.92 var(--display); font-variation-settings: 'SOFT' 30, 'opsz' 144; letter-spacing: -.04em; color: var(--ink); white-space: nowrap; }
      .s-budget .n small { font: 600 46px/1 var(--text); letter-spacing: 0; margin-left: 16px; color: var(--ink2); }
      .s-budget .n.red { color: var(--limit); }
      .s-budget .sub { font: 600 36px/1.15 var(--text); color: var(--ink2); white-space: nowrap; }
      .s-budget .mult { font: 700 120px/.92 var(--display); font-variation-settings: 'SOFT' 30, 'opsz' 144; color: var(--ink); white-space: nowrap; }
      .s-budget .bar { height: 24px; background: var(--ink2); border-radius: 3px; }
      .s-budget .val { font: 700 30px/1 var(--mono); color: var(--ink); }
      .s-budget .eq { font: 500 46px/1.2 var(--mono); color: var(--ink); white-space: nowrap; }
      .s-budget .eq sub { font-size: .52em; vertical-align: -.32em; margin-left: 1px; }
      .s-budget .stamp { font: 800 54px/1 var(--display); color: var(--limit); border: 6px solid var(--limit); border-radius: 14px;
        padding: 10px 22px 14px; white-space: nowrap; background: rgba(255,246,236,.9); box-shadow: 0 6px 0 rgba(215,53,43,.15); }
      .s-budget .stamp small { font: 700 26px/1 var(--mono); letter-spacing: .06em; margin-left: 10px; }
      .s-budget .headline { color: var(--ink); }
    `;

    k.el('div', 'paper', root);
    k.el('div', 'grid', root);
    const discW = k.el('div', 'discw', root);
    const disc = k.el('img', 'disc', discW); disc.src = k.img('disc.png');

    // ---------------- the machine (static art, own ids)
    const mach = k.svg(`
<svg viewBox="0 0 1920 1080">
  <defs>
    <linearGradient id="s7-glassg" x1="0" x2="1"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".75"/><stop offset=".45" stop-color="#DCE7E6" stop-opacity=".45"/><stop offset="1" stop-color="#FFFFFF" stop-opacity=".7"/></linearGradient>
    <linearGradient id="s7-calg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5A524B"/><stop offset="1" stop-color="#2B2622"/></linearGradient>
    <linearGradient id="s7-carg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#55647A"/><stop offset="1" stop-color="#323C4A"/></linearGradient>
    <filter id="s7-sh" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="10" stdDeviation="9" flood-color="#3a2a1a" flood-opacity=".22"/></filter>
    <filter id="s7-glow" x="-200%" y="-200%" width="500%" height="500%"><feGaussianBlur stdDeviation="7"/></filter>
  </defs>
  <g id="s7-fun" filter="url(#s7-sh)">
    <path d="M575 700 L735 700 L673 768 L637 768 Z" fill="#E4DAC8" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M592 714 L718 714" stroke="rgba(30,27,24,.14)" stroke-width="4" stroke-linecap="round"/>
  </g>
  <g id="s7-chute">
    <path class="tube" d="M655 764 L655 790 Q655 806 672 807 L826 812" fill="none" stroke="${INK}" stroke-width="30" stroke-linecap="round" stroke-linejoin="round"/>
    <path class="tube" d="M655 764 L655 790 Q655 806 672 807 L826 812" fill="none" stroke="#EDE5D6" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
  <g id="s7-col" filter="url(#s7-sh)">
    <rect x="866" y="912" width="88" height="74" rx="9" fill="#D3C8B4" stroke="${INK}" stroke-width="4"/>
    <path d="M824 838 L996 838 L946 906 L874 906 Z" fill="#DCD2C0" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <rect x="822" y="236" width="176" height="606" rx="20" fill="url(#s7-glassg)" stroke="${INK}" stroke-width="4"/>
    <rect x="806" y="796" width="20" height="32" rx="5" fill="#CFC5B2" stroke="${INK}" stroke-width="3"/>
    <rect x="810" y="224" width="200" height="26" rx="10" fill="#CFC5B2" stroke="${INK}" stroke-width="4"/>
    <g stroke="rgba(30,27,24,.28)" stroke-width="3">
      <path d="M998 340 h14 M998 440 h14 M998 540 h14 M998 640 h14 M998 740 h14"/>
    </g>
  </g>
  <g id="s7-fan" filter="url(#s7-sh)">
    <rect x="994" y="782" width="34" height="38" rx="4" fill="#CFC5B2" stroke="${INK}" stroke-width="4"/>
    <circle cx="1068" cy="800" r="44" fill="#E9E2D4" stroke="${INK}" stroke-width="4"/>
    <g transform="translate(1068 800)"><g id="s7-blades">
      <path d="M0 -5 Q24 -36 6 -38 Q-8 -22 0 -5Z" fill="#8D847A" stroke="${INK}" stroke-width="2.5"/>
      <path d="M0 -5 Q24 -36 6 -38 Q-8 -22 0 -5Z" fill="#8D847A" stroke="${INK}" stroke-width="2.5" transform="rotate(90)"/>
      <path d="M0 -5 Q24 -36 6 -38 Q-8 -22 0 -5Z" fill="#8D847A" stroke="${INK}" stroke-width="2.5" transform="rotate(180)"/>
      <path d="M0 -5 Q24 -36 6 -38 Q-8 -22 0 -5Z" fill="#8D847A" stroke="${INK}" stroke-width="2.5" transform="rotate(270)"/>
      <circle r="8" fill="${INK}"/></g></g>
  </g>
  <g id="s7-pipe">
    <path class="tube" d="M910 226 L910 186 Q910 170 926 170 L1199 170 Q1215 170 1215 186 L1215 256" fill="none" stroke="${INK}" stroke-width="30" stroke-linejoin="round"/>
    <path class="tube" d="M910 226 L910 186 Q910 170 926 170 L1199 170 Q1215 170 1215 186 L1215 256" fill="none" stroke="#F2ECE1" stroke-width="22" stroke-linejoin="round"/>
  </g>
  <g id="s7-jar" filter="url(#s7-sh)">
    <rect x="1150" y="258" width="130" height="186" rx="24" fill="url(#s7-glassg)" stroke="${INK}" stroke-width="4"/>
    <rect x="1172" y="248" width="86" height="16" rx="5" fill="#CFC5B2" stroke="${INK}" stroke-width="3"/>
  </g>
  <path id="s7-arrow" d="M1262 452 Q1480 452 1690 548" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
  <path id="s7-arrowhead" d="M1672 528 L1694 550 L1664 556" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <g id="s7-car" filter="url(#s7-sh)"><g transform="translate(1500 478)">
    <ellipse cx="170" cy="150" rx="170" ry="9" fill="rgba(30,27,24,.16)"/>
    <path d="M8 104 L8 78 Q10 62 30 58 L84 50 Q122 8 176 6 L226 6 Q260 8 288 48 L316 58 Q332 64 332 82 L332 104 Q332 116 320 116 L20 116 Q8 116 8 104 Z" fill="url(#s7-carg)" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M100 50 Q130 20 172 18 L200 18 L200 50 Z" fill="#B8CFD8" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M212 18 L228 18 Q256 22 276 50 L212 50 Z" fill="#B8CFD8" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M206 54 L206 104 M130 54 L130 104" stroke="rgba(0,0,0,.35)" stroke-width="3"/>
    <rect x="318" y="66" width="12" height="12" rx="3" fill="#F4E3A8" stroke="${INK}" stroke-width="2"/>
    <g><circle cx="78" cy="112" r="36" fill="${INK}"/><circle cx="78" cy="112" r="19" fill="#CFC8BC"/><circle cx="78" cy="112" r="5" fill="${INK}"/></g>
    <g><circle cx="262" cy="112" r="36" fill="${INK}"/><circle cx="262" cy="112" r="19" fill="#CFC8BC"/><circle cx="262" cy="112" r="5" fill="${INK}"/></g>
    <circle id="s7-fb" cx="262" cy="112" r="44" fill="none" stroke="#E8B04B" stroke-width="7"/>
  </g></g>
  <g id="s7-cal" filter="url(#s7-sh)"><g transform="translate(330 640) rotate(-35)">
    <rect x="122" y="80" width="82" height="16" rx="3" fill="#6B5444" stroke="${INK}" stroke-width="3"/>
    <g fill="#9A826C"><circle cx="134" cy="88" r="2"/><circle cx="152" cy="91" r="2"/><circle cx="171" cy="86" r="2"/><circle cx="190" cy="90" r="2"/></g>
    <rect x="112" y="-82" width="126" height="166" rx="26" fill="url(#s7-calg)" stroke="${INK}" stroke-width="4"/>
    <rect x="236" y="-44" width="18" height="88" rx="8" fill="#3a3531" stroke="${INK}" stroke-width="3"/>
    <circle cx="150" cy="-52" r="7" fill="${INK}"/><circle cx="150" cy="52" r="7" fill="${INK}"/>
    <path d="M126 -66 Q175 -78 224 -66" stroke="rgba(255,255,255,.22)" stroke-width="6" fill="none" stroke-linecap="round"/>
  </g></g>
  <path id="s7-red" d="M1640 530 L1300 530 Q1215 530 1215 444 L1215 186 Q1215 170 1199 170 L926 170 Q910 170 910 186 L910 812 L672 807 Q655 806 655 790 L655 700 L548 640"
    fill="none" stroke="#D7352B" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" opacity=".9"/>
  <g id="s7-head"><circle r="22" fill="#D7352B" opacity=".45" filter="url(#s7-glow)"/><circle r="10" fill="#D7352B"/></g>
</svg>`, root, 'mach');
    const $m = (s) => mach.querySelector(s);

    const cv = k.canvas(root); const ctx = cv.getContext('2d');
    // glass highlights above the grains
    const glass = k.svg(`<svg viewBox="0 0 1920 1080">
      <path d="M840 270 L840 820" stroke="rgba(255,255,255,.7)" stroke-width="7" stroke-linecap="round"/>
      <path d="M978 280 L978 500" stroke="rgba(255,255,255,.45)" stroke-width="4" stroke-linecap="round"/>
      <path d="M1166 290 L1166 420" stroke="rgba(255,255,255,.7)" stroke-width="6" stroke-linecap="round"/></svg>`, root, 'glass');

    // ---------------- text helpers
    const mask = (cls, html, x, y) => {
      const box = k.el('div', 'mk', root); box.style.left = x + 'px'; box.style.top = y + 'px';
      return k.el('div', cls, box, html);
    };
    const at = (cls, html, x, y, parent = root) => { const e = k.el('div', cls, parent, html); e.style.left = x + 'px'; e.style.top = y + 'px'; return e; };

    const kick = mask('kicker kick', 'The wear budget', 122, 62);
    const L = [
      mask('lbl', 'pad + disc wear', 236, 872),
      mask('lbl', 'PM10 · floats up', 934, 116),
      mask('lbl', 'coarse · settles', 968, 952),
      mask('lbl', 'air', 1124, 786),
      mask('lbl', 'one front brake', 1128, 462),
    ];
    // b1 annotations
    const n40 = mask('n', '~40<small>%</small>', 118, 128);
    const n40s = mask('sub', 'becomes PM10', 126, 288);
    const x3 = mask('mult', '× 3', 1318, 222);
    const x3s = mask('lbl', 'brakes-worth per car', 1326, 360);
    const xc = mask('mult', '× c', 1318, 650);
    const xcs = mask('lbl', 'friction-braking<br>share', 1326, 778);
    const rows = [['conventional', 1.0, '1.0'], ['plug-in hybrid', 0.34, '0.34'], ['pure electric', 0.17, '0.17']].map(([name, c, v], i) => {
      const y = 664 + i * 70;
      const lab = at('lbl', name, 1580, y);
      const bar = at('bar', '', 1580, y + 26); bar.style.width = (c * 240) + 'px';
      const val = at('val', v, 1580 + c * 240 + 14, y + 23);
      return { lab, bar, val };
    });
    const eq = mask('eq', 'EF<sub>car</sub> = c · 3 · EF<sub>front</sub>', 1150, 898);
    // b2
    const n7 = mask('n', '4.8–6.7<small>mg/km</small>', 118, 150);
    const n7s = mask('sub', 'per front brake · at 7 mg/km', 126, 300);
    const n3 = mask('n red', '2.0–2.9<small>mg/km</small>', 118, 150);
    const n3s = mask('sub', 'per front brake from 2035', 126, 300);
    const st7 = at('stamp', '≤ 7<small>mg/km</small>', 1520, 488);
    const st3 = at('stamp', '3<small>mg/km · 2035</small>', 1500, 476);
    const H = Kit.headline(k, root, 'Fewer particles means *less wear.*', { x: 120, y: 58, size: 70, width: 1200 });
    const rise = (arr, t, o = {}) => Kit.rise(tl, arr, t, { rot: 0, ...o });
    const edge = k.svg('<svg viewBox="0 0 1920 1080"><polyline fill="none" stroke="#FFFDF7" stroke-width="10" stroke-linejoin="round"/></svg>', root, 'edge');
    const edgeL = edge.querySelector('polyline');

    // ---------------- state read by ambient (all set by tl → deterministic)
    const st = { fan: 0, jar: 0, heap: 0, cloud: 0 };

    // ---------------- b0: torn paper rises over the night, the machine assembles
    const ent = { p: 0 };
    const NJ = 48;
    const clip = () => {
      if (ent.p >= 1) { root.style.clipPath = 'none'; edge.style.display = 'none'; return; }
      edge.style.display = '';
      const Y = 1130 - 1230 * ent.p, pts = [], ln = [];
      for (let i = 0; i <= NJ; i++) {
        const x = i / NJ * 1920, y = Y + (hsh(i, 9) - 0.5) * 34 + Math.sin(i * 0.9) * 9;
        pts.push(`${x.toFixed(1)}px ${y.toFixed(1)}px`); ln.push(`${x.toFixed(1)},${(y + 2).toFixed(1)}`);
      }
      pts.push('1920px 1080px', '0px 1080px');
      root.style.clipPath = `polygon(${pts.join(',')})`;
      edgeL.setAttribute('points', ln.join(' '));
    };
    clip();
    tl.to(ent, { p: 1, duration: 1.15, ease: 'power3.inOut', onUpdate: clip }, 0);
    tl.call(k.sfx('whoosh', { gain: 0.7, rate: 0.9 }), null, 0.05);
    tl.call(k.source(''), null, 0.1);

    gsap.set([n40, n40s, x3, x3s, xc, xcs, eq, n7, n7s, n3, n3s, kick, ...L], { yPercent: 115 });
    gsap.set([st7, st3], { autoAlpha: 0 });
    gsap.set(H.words, { yPercent: 115 });
    const red = $m('#s7-red'), head = $m('#s7-head');
    const RL = red.getTotalLength();
    gsap.set(red, { strokeDasharray: RL, strokeDashoffset: RL });
    gsap.set(head, { autoAlpha: 0 });
    gsap.set([$m('#s7-arrow'), $m('#s7-arrowhead')], { autoAlpha: 0 });
    gsap.set($m('#s7-fb'), { autoAlpha: 0 });
    rows.forEach((r) => { gsap.set(r.bar, { scaleX: 0, transformOrigin: 'left center' }); gsap.set([r.lab, r.val], { autoAlpha: 0 }); });

    tl.fromTo(discW, { y: 140, rotation: -70, scale: 0.7, autoAlpha: 0 }, { y: 0, rotation: 0, scale: 1, autoAlpha: 1, duration: 1.1, ease: 'expo.out' }, 0.55);
    tl.fromTo($m('#s7-col'), { scaleY: 0, transformOrigin: '50% 100%', autoAlpha: 0 }, { scaleY: 1, autoAlpha: 1, duration: 1.0, ease: 'expo.out' }, 0.85);
    tl.fromTo($m('#s7-cal'), { x: 140, y: -110, autoAlpha: 0 }, { x: 0, y: 0, autoAlpha: 1, duration: 0.7, ease: 'back.out(1.6)' }, 1.0);
    tl.fromTo($m('#s7-fun'), { y: -160, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7, ease: 'back.out(1.5)' }, 1.08);
    Kit.draw(tl, [...mach.querySelectorAll('#s7-chute .tube')], 1.3, 0.45, 'power2.out');
    tl.fromTo($m('#s7-fan'), { scale: 0, transformOrigin: '50% 50%' }, { scale: 1, duration: 0.6, ease: 'back.out(2)' }, 1.35);
    Kit.draw(tl, [...mach.querySelectorAll('#s7-pipe .tube')], 1.45, 0.75, 'power2.inOut');
    tl.fromTo($m('#s7-jar'), { y: -140, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7, ease: 'back.out(1.5)' }, 1.75);
    tl.fromTo($m('#s7-car'), { x: 640 }, { x: 0, duration: 1.15, ease: 'power3.out' }, 1.35);
    tl.fromTo(glass, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5 }, 1.7);
    tl.to(st, { fan: 1, duration: 0.8, ease: 'power1.out' }, 1.7);
    tl.call(k.sfx('thud', { gain: 0.45, rate: 1.2 }), null, 1.2);
    tl.call(k.sfx('click', { gain: 0.6 }), null, 1.55);
    tl.call(k.sfx('whoosh', { gain: 0.4, rate: 1.3 }), null, 1.4);
    tl.call(k.sfx('click', { gain: 0.5, rate: 0.8 }), null, 1.95);
    rise([kick], 0.8, { dur: 0.8 });
    rise(L, 2.0, { dur: 0.7, stagger: 0.07 });
    const B0 = 2.8;
    tl.addLabel('b0', B0);

    // ---------------- b1: the caliper clamps, grains fly, the classifier lifts ~40 %
    const FLOW0 = B0 + 0.4;
    tl.to($m('#s7-cal'), { x: -7, y: 5, duration: 0.18, ease: 'power2.in' }, FLOW0 - 0.2);
    tl.call(k.sfx('screech', { gain: 0.25, rate: 1.4 }), null, FLOW0 - 0.05);
    tl.call(k.sfx('sparks', { gain: 0.35, rate: 1.2 }), null, FLOW0 + 0.1);
    tl.call(k.sfx('hum', { gain: 0.35 }), null, FLOW0 + 0.4);
    tl.to(st, { heap: 1, duration: 7.5, ease: 'power1.out' }, FLOW0 + 1.2);
    tl.to(st, { jar: 1, duration: 6.5, ease: 'power1.out' }, FLOW0 + 3.4);
    // ~40 %
    const T40 = FLOW0 + 2.2;
    rise([n40], T40, { dur: 1.0 });
    rise([n40s], T40 + 0.25, { dur: 0.9 });
    tl.call(k.sfx('shimmer', { gain: 0.5 }), null, T40);
    tl.call(k.source('Grigoratos et al., 2023; Giechaskiel et al., 2024'), null, T40);
    // × 3
    const TX3 = FLOW0 + 3.9;
    tl.to([$m('#s7-arrow'), $m('#s7-arrowhead')], { autoAlpha: 1, duration: 0.01 }, TX3);
    Kit.draw(tl, $m('#s7-arrow'), TX3, 0.7, 'power2.inOut');
    tl.fromTo($m('#s7-arrowhead'), { scale: 0, transformOrigin: '80% 80%' }, { scale: 1, duration: 0.35, ease: 'back.out(2)' }, TX3 + 0.6);
    tl.fromTo($m('#s7-fb'), { autoAlpha: 0, scale: 0.4, transformOrigin: '50% 50%' }, { autoAlpha: 1, scale: 1, duration: 0.6, ease: 'back.out(2.2)' }, TX3 + 0.55);
    rise([x3], TX3 + 0.2, { dur: 0.9 });
    rise([x3s], TX3 + 0.45, { dur: 0.8 });
    tl.to(st, { cloud: 1, duration: 1.4, ease: 'power2.out' }, TX3 + 0.7);
    tl.call(k.sfx('pop', { gain: 0.6 }), null, TX3 + 0.25);
    tl.call(k.source('Grigoratos et al., 2023'), null, TX3);
    // × c
    const TXC = FLOW0 + 5.7;
    rise([xc], TXC, { dur: 0.9 });
    rise([xcs], TXC + 0.25, { dur: 0.8 });
    rows.forEach((r, i) => {
      const t = TXC + 0.35 + i * 0.28;
      tl.to(r.lab, { autoAlpha: 1, duration: 0.3 }, t);
      tl.to(r.bar, { scaleX: 1, duration: 0.8, ease: 'expo.out' }, t + 0.05);
      tl.to(r.val, { autoAlpha: 1, duration: 0.3 }, t + 0.35);
      tl.call(k.sfx('tick', { gain: 0.5, rate: 1 + i * 0.12 }), null, t + 0.05);
    });
    tl.call(k.source('UN Regulation No 179'), null, TXC);
    // equation
    const TEQ = FLOW0 + 7.2;
    rise([eq], TEQ, { dur: 1.0 });
    tl.call(k.sfx('scribble', { gain: 0.4 }), null, TEQ);
    tl.call(k.source('Grigoratos et al., 2023; Giechaskiel et al., 2024; UN Regulation No 179'), null, TEQ);
    const B1 = FLOW0 + 8.4;
    tl.addLabel('b1', B1);

    // ---------------- b2: run the chain backwards — the limit becomes a wear budget
    const T2 = B1;
    Kit.sink(tl, [n40, n40s], T2 + 0.1);
    Kit.sink(tl, [kick], T2 + 0.1);
    tl.to([x3s, xcs, eq.parentNode, ...rows.flatMap((r) => [r.lab, r.bar, r.val])], { opacity: 0.28, duration: 0.6 }, T2 + 0.2);
    tl.to([x3.parentNode, xc.parentNode], { opacity: 0.35, duration: 0.6 }, T2 + 0.2);
    // stamp 7 mg/km on the car
    tl.fromTo(st7, { autoAlpha: 0, scale: 2.2, rotation: -16 }, { autoAlpha: 1, scale: 1, rotation: -7, duration: 0.32, ease: 'power4.in' }, T2 + 0.45);
    tl.call(k.sfx('stamp', { gain: 0.9 }), null, T2 + 0.76);
    Kit.shake(tl, $m('#s7-car'), T2 + 0.77, 7, 0.35, 6);
    tl.call(k.source('Grigoratos et al., 2023; UN Regulation No 179'), null, T2 + 0.5);
    // red pulse back to the pad
    const redP = { p: 0 };
    const headAt = () => { const pt = red.getPointAtLength(RL * redP.p); head.setAttribute('transform', `translate(${pt.x} ${pt.y})`); };
    headAt();
    tl.set(head, { autoAlpha: 1 }, T2 + 1.0);
    tl.to(redP, { p: 1, duration: 1.6, ease: 'power2.inOut', onUpdate: headAt }, T2 + 1.0);
    tl.to(red, { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut' }, T2 + 1.0);
    tl.call(k.sfx('rise', { gain: 0.45, rate: 0.8 }), null, T2 + 1.0);
    rise([n7], T2 + 2.5, { dur: 1.0 });
    rise([n7s], T2 + 2.75, { dur: 0.9 });
    tl.call(k.sfx('pop', { gain: 0.5 }), null, T2 + 2.55);
    // 2035 overstamp
    const T35 = T2 + 4.1;
    tl.to(st7, { opacity: 0.18, duration: 0.3 }, T35 + 0.25);
    tl.fromTo(st3, { autoAlpha: 0, scale: 2.2, rotation: 10 }, { autoAlpha: 1, scale: 1, rotation: -3, duration: 0.32, ease: 'power4.in' }, T35);
    tl.call(k.sfx('stamp', { gain: 1 }), null, T35 + 0.31);
    Kit.shake(tl, $m('#s7-car'), T35 + 0.32, 8, 0.35, 6);
    tl.to(red, { opacity: 0.35, duration: 0.2, yoyo: true, repeat: 3, ease: 'none' }, T35 + 0.4);
    tl.to($m('#s7-cal'), { x: 0, y: 0, duration: 0.5, ease: 'power2.out' }, T35 + 0.3);
    Kit.sink(tl, [n7, n7s], T35 + 0.45, { dur: 0.45 });
    rise([n3], T35 + 0.75, { dur: 1.0 });
    rise([n3s], T35 + 1.0, { dur: 0.9 });
    tl.call(k.sfx('drop', { gain: 0.45 }), null, T35 + 0.8);
    Kit.sink(tl, [L[1]], T35 + 1.4, { dur: 0.4 });
    Kit.rise(tl, H.words, T35 + 1.7, { dur: 1.0, stagger: 0.07 });
    tl.call(k.source('Grigoratos et al., 2023; Giechaskiel et al., 2024; UN Regulation No 179'), null, T35 + 1.0);
    const TRICK = T35 + 0.3;
    const B2 = T35 + 3.2;
    tl.addLabel('b2', B2);

    // ---------------- canvas: grains (ambient: the machine keeps running during holds)
    const E = { x: 519, y: 627 }, DIR = { x: 0.5736, y: 0.8192 };
    const da = 0.36, db = 0.22, dc = 0.32, dp = 0.8;
    const lerp = Kit.lerp, sm = Kit.smooth;
    const pipePts = [[910, 202], [910, 170], [1215, 170], [1215, 272]];
    const along = (pts, q) => {
      let tot = 0; const seg = [];
      for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); tot += d; }
      let d = q * tot;
      for (let i = 0; i < seg.length; i++) { if (d <= seg[i] || i === seg.length - 1) { const f = Math.min(1, d / seg[i]); return [lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f)]; } d -= seg[i]; }
      return pts[pts.length - 1];
    };
    const grain = (n, u, fine) => {
      const fx = 596 + 118 * hsh(n, 3);
      if (u < da) {
        let q = u / da; q = 0.55 * q + 0.45 * q * q;
        const cx = E.x + DIR.x * 62, cy = E.y + DIR.y * 62 - 10;
        const a = (1 - q) * (1 - q), b = 2 * (1 - q) * q, c = q * q;
        return [a * E.x + b * cx + c * fx, a * E.y + b * cy + c * 702];
      }
      if (u < da + db) { const q = ((u - da) / db) ** 2; return [lerp(fx, 655, q), lerp(702, 768, q)]; }
      if (u < da + db + dc) {
        const q = (u - da - db) / dc;
        return q < 0.3 ? [655, lerp(768, 792, q / 0.3)] : [lerp(655, 830, (q - 0.3) / 0.7), lerp(796, 812, (q - 0.3) / 0.7)];
      }
      const u2 = u - da - db - dc;
      if (fine) {
        const dr = 1.5 + 0.55 * hsh(n, 4), cx = 848 + 124 * hsh(n, 5);
        if (u2 < dr) {
          const q = u2 / dr, e = q < 0.5 ? 2 * q * q : 1 - 2 * (1 - q) * (1 - q);
          return [lerp(830, cx, sm(0, 0.22, q)) + Math.sin(hsh(n, 6) * 6.28 + q * 9) * 11 * Math.sin(q * 3.14), lerp(812, 252, e)];
        }
        const u3 = u2 - dr; if (u3 > dp) return null;
        const q = u3 / dp;
        if (q < 0.15) return [lerp(cx, 910, q / 0.15), lerp(252, 202, q / 0.15)];
        return along(pipePts, (q - 0.15) / 0.85);
      }
      const df = 0.55; if (u2 > df) return null;
      const q = u2 / df, bx = 878 + 64 * hsh(n, 7), by = 940 + 30 * hsh(n, 8);
      return [lerp(830, bx, 1 - (1 - q) * (1 - q)), 812 + (by - 812) * q * q];
    };
    const RATE = 48, LIFE = 3.9;
    const COARSE = ['#7B6A57', '#5C4F42', '#8E7A63', '#6A5A4A'];
    const dot = (x, y, r, c) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); };
    const blades = $m('#s7-blades');
    const draw = (t) => {
      const T = tl.time();
      disc.style.transform = `rotate(${((t * 2.1 * 57.29578) % 360).toFixed(2)}deg)`;
      blades.setAttribute('transform', `rotate(${((t * 540) % 360).toFixed(1)})`);
      ctx.clearRect(0, 0, k.W, k.H);
      // air streaks in the column
      if (st.fan > 0) {
        ctx.lineCap = 'round'; ctx.lineWidth = 3;
        for (let i = 0; i < 16; i++) {
          const x = 846 + ((i * 47) % 130), y = 830 - ((t * 260 + i * 71) % 560), a = st.fan * 0.32 * Math.sin(Math.PI * (830 - y) / 560);
          ctx.strokeStyle = `rgba(70,120,150,${a.toFixed(3)})`; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - 34); ctx.stroke();
        }
      }
      // coarse heap in the bin
      const nh = Math.floor(st.heap * 130);
      for (let i = 0; i < nh; i++) {
        const x = 874 + 72 * hsh(i, 21), w = 1 - ((x - 910) / 38) ** 2;
        const y = 981 - Math.max(0, w) * 30 * hsh(i, 22) - 2;
        ctx.fillStyle = COARSE[i % 4]; const s = 3.5 + 3 * hsh(i, 23); ctx.fillRect(x - s / 2, y - s / 2, s, s);
      }
      // PM10 cloud in the jar (one front brake)
      const nj = Math.floor(st.jar * 110);
      for (let i = 0; i < nj; i++) {
        const a = hsh(i, 31) * 6.2832, r = Math.sqrt(hsh(i, 32));
        const x = 1215 + Math.cos(a) * r * 48 + Math.sin(t * 0.7 + i) * 4, y = 368 + Math.sin(a) * r * 64 + Math.cos(t * 0.55 + i * 1.3) * 5;
        dot(x, y, 2.1 + hsh(i, 33) * 1.3, 'rgba(47,59,78,.85)');
      }
      // car cloud: three brakes-worth
      const nc = Math.floor(st.cloud * 330);
      for (let i = 0; i < nc; i++) {
        const a = hsh(i, 41) * 6.2832, r = Math.sqrt(hsh(i, 42));
        const x = 1668 + Math.cos(a) * r * 165 + Math.sin(t * 0.5 + i) * 5, y = 438 + Math.sin(a) * r * 34 + Math.cos(t * 0.45 + i * 1.7) * 4;
        dot(x, y, 1.9 + hsh(i, 43) * 1.3, `rgba(47,59,78,${(0.6 * Math.min(1, st.cloud * 1.5)).toFixed(3)})`);
      }
      // the stream
      const n1 = Math.floor(t * RATE), n0 = Math.max(0, Math.floor((t - LIFE) * RATE) - 1);
      for (let n = n0; n <= n1; n++) {
        const ts = (n + 0.85 * hsh(n, 1)) / RATE, u = t - ts;
        if (u < 0 || u > LIFE) continue;
        const spawn = T - u;
        if (spawn < FLOW0) continue;
        if (hsh(n, 2) >= (spawn < TRICK ? 1 : 0.13)) continue;
        const fine = n % 5 < 2;
        const p = grain(n, u, fine); if (!p) continue;
        if (fine) { dot(p[0], p[1], 5.5, 'rgba(47,59,78,.12)'); dot(p[0], p[1], 2.2 + hsh(n, 11) * 1.2, '#2F3B4E'); }
        else { const s = 4 + 3.2 * hsh(n, 12); ctx.fillStyle = COARSE[n % 4]; ctx.fillRect(p[0] - s / 2, p[1] - s / 2, s, s); }
      }
    };
    return { tl, ambient: (t) => draw(t) };
  },
});