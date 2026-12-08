/* S10 — The recipe. The minimum test plan (Table 2) as an index card on a warm oak table;
   a pencil ticks each line by itself, circles the Euro-7 lines, and a sticky note slaps down. */
Deck.scene({
  id: 'recipe', title: 'The recipe', speaker: 'Furkan', music: 'end', hud: 'dark',
  holds: [2.5, 7, 7, 4.5],
  notes: [
    'So what would a fair test look like? Here is the proposed minimum test plan — Table 2 of the report — written as a recipe.',
    'First, a matched copper reference: the same base with and without copper, plus a commercial pad. Change one thing at a time. Test at least three pads per formulation and report the mean and the standard deviation. And when you report fade, state the equation you used.',
    'Give every organic ingredient a thermal screen. Report pad and disc mass loss, in milligrams per kilometre. Measure PM10 in the same test, with the WLTP-Brake cycle of UN Regulation 179. And confirm the result at full scale.',
    'In one line: test it the way Euro 7 will — wear and particles together, in the same test.',
  ],
  build(root, k) {
    const { gsap } = k;
    const tl = gsap.timeline({ paused: true });
    const css = k.el('style', '', root);
    css.textContent = `
      .s-recipe { background: #DDBE90; }
      .s-recipe .table { inset: -60px; }
      .s-recipe .table > * { position: absolute; }
      .s-recipe .lamp { inset: 0; pointer-events: none;
        background: radial-gradient(ellipse 70% 80% at 62% 38%, rgba(255,244,222,.42) 0%, rgba(255,244,222,0) 60%),
                    radial-gradient(ellipse at 50% 50%, transparent 58%, rgba(70,38,14,.34) 100%); }
      .s-recipe .card { left: 700px; top: 54px; width: 1120px; height: 930px; background: #FBF7EC; border-radius: 6px;
        box-shadow: 0 2px 3px rgba(70,40,15,.25), 0 28px 60px -10px rgba(70,40,15,.45); transform-origin: 50% 50%; }
      .s-recipe .card > * { position: absolute; }
      .s-recipe .card .ink { left: 0; top: 0; width: 1120px; height: 930px; overflow: visible; }
      .s-recipe .kick { left: 72px; top: 50px; font: 600 18px/1 var(--mono); letter-spacing: .18em; color: #A8561E; }
      .s-recipe .ttl { left: 70px; top: 78px; font-size: 62px; color: #231F1B; }
      .s-recipe .it { left: 136px; height: 60px; font: 500 42px/60px var(--display); font-variation-settings: 'SOFT' 100, 'opsz' 48;
        color: #231F1B; white-space: nowrap; letter-spacing: -.005em; }
      .s-recipe .it .cu { color: #A8561E; font-weight: 650; }
      .s-recipe .it small { font: 500 30px var(--text); color: #6B6257; letter-spacing: 0; }
      .s-recipe .pen { left: 0; top: 0; width: 1px; height: 1px; }
      .s-recipe .pen svg { position: absolute; left: -10px; top: -40px; width: 620px; height: 80px; overflow: visible;
        transform-origin: 10px 40px; transform: rotate(-34deg); filter: drop-shadow(16px 22px 9px rgba(70,38,14,.32)); }
      .s-recipe .note { left: 96px; top: 372px; width: 560px; height: 410px; background: linear-gradient(170deg, #FFF6BF, #FBE99A);
        box-shadow: 0 2px 3px rgba(70,40,15,.2), 0 26px 40px -14px rgba(70,40,15,.5); border-radius: 2px 2px 18px 2px; }
      .s-recipe .note > * { position: absolute; }
      .s-recipe .note .headline { color: #1E1B18; }
      .s-recipe .note .headline .limit { color: #C42B22; }
      .s-recipe .tape { left: 200px; top: -22px; width: 160px; height: 46px; background: rgba(255,255,255,.55); transform: rotate(-4deg);
        box-shadow: 0 1px 2px rgba(0,0,0,.08); }
    `;

    // ---------------- table (oak top, grain from turbulence), props
    const table = k.el('div', 'table', root);
    let seams = ''; for (let y = 230; y < 1200; y += 300) seams += `<rect x="0" y="${y}" width="2040" height="3" fill="rgba(96,58,26,.28)"/><rect x="0" y="${y + 3}" width="2040" height="2" fill="rgba(255,236,200,.25)"/>`;
    k.svg(`<svg viewBox="0 0 2040 1200" preserveAspectRatio="none">
      <defs>
        <linearGradient id="r10base" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E6CA9C"/><stop offset="1" stop-color="#D1AE7C"/></linearGradient>
        <filter id="r10grain" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.0018 0.05" numOctaves="4" seed="11"/>
          <feColorMatrix type="matrix" values="0 0 0 0 0.42  0 0 0 0 0.25  0 0 0 0 0.11  1.7 0 0 0 -0.62"/>
        </filter>
        <radialGradient id="r10mugIn" cx=".42" cy=".4" r=".6"><stop offset="0" stop-color="#6b4024"/><stop offset=".7" stop-color="#3f2413"/><stop offset="1" stop-color="#2a170b"/></radialGradient>
        <radialGradient id="r10mugRim" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#E4DDD2"/></radialGradient>
        <linearGradient id="r10steel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#AEB5BD"/><stop offset="1" stop-color="#6E757D"/></linearGradient>
        <pattern id="r10speck" width="22" height="22" patternUnits="userSpaceOnUse"><rect width="22" height="22" fill="#3A3531"/>
          <circle cx="4" cy="5" r="1.6" fill="#1F8A84"/><circle cx="15" cy="12" r="1.2" fill="#8d857c"/><circle cx="9" cy="18" r="1" fill="#5d5650"/><circle cx="19" cy="3" r="1.1" fill="#1F8A84" opacity=".7"/></pattern>
        <filter id="r10soft"><feGaussianBlur stdDeviation="10"/></filter>
      </defs>
      <rect width="2040" height="1200" fill="url(#r10base)"/>
      <rect width="2040" height="1200" filter="url(#r10grain)" opacity=".5"/>
      ${seams}
      <!-- coffee mug, top view -->
      <ellipse cx="318" cy="240" rx="132" ry="128" fill="rgba(70,38,14,.35)" filter="url(#r10soft)" transform="translate(16 20)"/>
      <rect x="400" y="212" width="92" height="52" rx="26" fill="url(#r10mugRim)" stroke="rgba(120,100,80,.35)" stroke-width="2"/>
      <circle cx="318" cy="238" r="124" fill="url(#r10mugRim)" stroke="rgba(120,100,80,.35)" stroke-width="2"/>
      <circle cx="318" cy="238" r="100" fill="url(#r10mugIn)"/>
      <circle cx="318" cy="238" r="100" fill="none" stroke="rgba(30,15,5,.5)" stroke-width="6"/>
      <g class="crema"><ellipse cx="296" cy="214" rx="46" ry="16" fill="rgba(255,230,200,.16)" transform="rotate(-28 296 214)"/></g>
      <!-- coffee ring stain -->
      <circle cx="560" cy="430" r="92" fill="none" stroke="rgba(120,70,30,.16)" stroke-width="7" stroke-dasharray="220 30 140 18 400"/>
      <!-- brake pad (copper-free: teal flecks) -->
      <g transform="translate(150 900) rotate(-8)">
        <ellipse cx="230" cy="96" rx="250" ry="70" fill="rgba(70,38,14,.35)" filter="url(#r10soft)"/>
        <path d="M0 40 Q230 -30 460 40 L470 92 Q450 140 410 130 L60 130 Q10 140 -10 92Z" fill="url(#r10steel)" stroke="#5a6068" stroke-width="2"/>
        <circle cx="30" cy="80" r="11" fill="#C9AB82"/><circle cx="430" cy="80" r="11" fill="#C9AB82"/>
        <path d="M60 46 Q230 -6 400 46 L392 112 L68 112Z" fill="url(#r10speck)" stroke="#221f1c" stroke-width="2"/>
        <path d="M230 18 L230 112" stroke="#C9AB82" stroke-width="7"/>
      </g>
    </svg>`, table);
    const crema = table.querySelector('.crema');
    k.el('div', 'lamp', root);

    // ---------------- the index card
    const card = k.el('div', 'card', root);
    const Y0 = 172, RH = 88, N = 8;
    const ry = (i) => Y0 + RH * i;      // top of row i
    let lines = `<rect x="0" y="${Y0 - 3}" width="1120" height="3" fill="rgba(215,53,43,.5)"/>`;
    for (let i = 1; i <= N; i++) lines += `<rect x="0" y="${ry(i) - 2}" width="1120" height="2" fill="rgba(70,120,190,.26)"/>`;
    let boxes = '', ticks = '';
    for (let i = 0; i < N; i++) {
      const y = ry(i) + 26;
      boxes += `<path d="M66 ${y + 1} L105 ${y - 1} L106 ${y + 39} L65 ${y + 40}Z" fill="none" stroke="rgba(35,31,27,.55)" stroke-width="2.5" stroke-linejoin="round"/>`;
      ticks += `<path class="tk" d="M72 ${y + 19} Q78 ${y + 26} 85 ${y + 35} Q97 ${y + 8} 122 ${y - 18}" fill="none" stroke="#2F2B28" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" opacity=".92"/>`;
    }
    // hand-drawn red loop around the "same test" lines (rows 5 + 6)
    const LP = []; { const cxl = 548, cyl = ry(6) + 4, rx = 500, ryl = 104, a0 = -2.95;
      for (let i = 0; i <= 90; i++) { const u = i / 90, a = a0 + u * Math.PI * 2 * 1.09, w = 1 + 0.035 * Math.sin(3 * a + 1) + 0.04 * u;
        LP.push([cxl + Math.cos(a) * rx * w, cyl + Math.sin(a) * ryl * w + 6 * u]); } }
    const loopD = 'M' + LP.map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L');
    const ink = k.svg(`<svg class="ink" viewBox="0 0 1120 930">
      <defs><filter id="r10paper" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3"/>
        <feColorMatrix type="matrix" values="0 0 0 0 0.45  0 0 0 0 0.38  0 0 0 0 0.28  0 0 0 0 0.07"/></filter></defs>
      <rect width="1120" height="930" rx="6" filter="url(#r10paper)"/>
      ${lines}${boxes}
      <circle cx="975" cy="842" r="56" fill="none" stroke="rgba(130,80,35,.13)" stroke-width="6" stroke-dasharray="150 20 90 12 300"/>
      ${ticks}
      <path class="loop" d="${loopD}" fill="none" stroke="#C42B22" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity=".88"/>
    </svg>`, card);
    ink.parentElement.style.cssText = 'position:absolute;left:0;top:0;width:1120px;height:930px';
    const tickPaths = [...ink.querySelectorAll('.tk')], loop = ink.querySelector('.loop');

    k.el('div', 'kick', card, 'RECIPE · MINIMUM TEST PLAN');
    const TTL = Kit.headline(k, card, '*A fair brake-pad test*', { x: 70, y: 76, width: 900, size: 62, cls: 'ttl' });
    const ITEMS = [
      'Matched <span class="cu">copper</span> reference <small>+ a commercial pad</small>',
      'One change at a time',
      'At least 3 pads each — mean ± SD',
      'Fade stated with its equation',
      'Thermal screen of every organic ingredient',
      'Pad + disc mass loss, in mg/km',
      'PM10 in the same test <small>· WLTP-Brake</small>',
      'Confirm at full scale',
    ];
    const its = ITEMS.map((h, i) => { const e = k.el('div', 'it', card, h); e.style.top = (ry(i) + 16) + 'px'; return e; });

    // pencil (tip at the wrapper origin, in card coordinates)
    const pen = k.el('div', 'pen', card);
    pen.innerHTML = /* static authored markup, no user input */ `<svg viewBox="-10 -40 620 80">
      <defs><linearGradient id="r10body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F4C766"/><stop offset=".34" stop-color="#E8B04B"/><stop offset=".36" stop-color="#D99B33"/><stop offset=".68" stop-color="#D2922C"/><stop offset=".7" stop-color="#B9791E"/><stop offset="1" stop-color="#A86C18"/></linearGradient>
        <linearGradient id="r10fer" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E3DED5"/><stop offset=".5" stop-color="#A9A398"/><stop offset="1" stop-color="#7d776d"/></linearGradient></defs>
      <polygon points="0,0 24,-6 24,6" fill="#2b2622"/>
      <polygon points="24,-6 74,-17 74,17 24,6" fill="#E9C9A0"/><polygon points="24,0 74,-4 74,17 24,6" fill="#D9B286"/>
      <rect x="74" y="-17" width="440" height="34" fill="url(#r10body)"/>
      <rect x="514" y="-18" width="44" height="36" fill="url(#r10fer)"/>
      <path d="M524 -18 V18 M536 -18 V18 M548 -18 V18" stroke="rgba(80,70,60,.45)" stroke-width="2"/>
      <rect x="556" y="-17" width="42" height="34" rx="8" fill="#E07A6A"/><rect x="556" y="-17" width="42" height="12" rx="6" fill="rgba(255,255,255,.25)"/>
    </svg>`;

    // sticky note with the headline (slaps down in b3)
    const note = k.el('div', 'note', root);
    k.el('div', 'tape', note);
    const HL = Kit.headline(k, note, 'Test it the way {limit}Euro 7{/} will.', { x: 44, y: 64, width: 480, size: 82 });

    // ---------------- helpers: pencil follows a path, synced with its stroke reveal
    const samplePath = (p, n) => { const L = p.getTotalLength(); return Array.from({ length: n + 1 }, (_, i) => { const q = p.getPointAtLength(L * i / n); return [q.x, q.y]; }); };
    const follow = (pts, t0, dur) => { const dt = dur / (pts.length - 1); pts.slice(1).forEach((q, i) => tl.to(pen, { x: q[0], y: q[1], duration: dt, ease: 'none' }, t0 + i * dt)); };
    const tickRow = (i, ti) => {
      const pts = samplePath(tickPaths[i], 10);
      tl.fromTo(its[i], { clipPath: 'inset(-20% 100% -20% 0%)', autoAlpha: 0 }, { clipPath: 'inset(-20% 0% -20% 0%)', autoAlpha: 1, duration: 0.6, ease: 'power2.out' }, ti);
      tl.to(pen, { x: pts[0][0], y: pts[0][1], duration: i % 4 === 0 ? 0.55 : 0.3, ease: 'power2.inOut' }, ti + (i % 4 === 0 ? 0.05 : 0.3));
      tl.set(tickPaths[i], { autoAlpha: 0.92 }, ti + 0.6);
      Kit.draw(tl, tickPaths[i], ti + 0.6, 0.3, 'none');
      follow(pts, ti + 0.6, 0.3);
      tl.call(k.sfx('scribble', { gain: 0.55, rate: 1 + (i % 3) * 0.08 }), null, ti + 0.6);
    };

    // ================= b0: the table slides up, the card drops onto it
    tl.call(k.source(''), null, 0.01);
    tl.fromTo(root, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.85, ease: 'expo.inOut' }, 0);
    tl.fromTo(table, { y: 220 }, { y: 0, duration: 1.1, ease: 'power3.out' }, 0);
    tl.call(k.sfx('whoosh', { gain: 0.55 }), null, 0.05);
    tl.fromTo(card, { y: -1150, rotation: -9, x: 60 }, { y: 0, rotation: -1.2, x: 0, duration: 0.85, ease: 'power3.in' }, 0.35);
    tl.to(card, { keyframes: [{ y: -14, rotation: -1.6, duration: 0.12, ease: 'power2.out' }, { y: 0, rotation: -1.2, duration: 0.2, ease: 'power2.in' }] }, 1.2);
    tl.call(k.sfx('thud', { gain: 0.5, rate: 1.2 }), null, 1.2);
    tl.call(k.sfx('flap', { gain: 0.35 }), null, 1.22);
    gsap.set(TTL.words, { yPercent: 115 });
    Kit.rise(tl, TTL.words, 1.35, { stagger: 0.06 });
    gsap.set(pen, { x: 1300, y: 1150 });
    gsap.set(its, { autoAlpha: 0 });
    gsap.set(note, { autoAlpha: 0 });
    gsap.set(loop, { strokeDasharray: loop.getTotalLength(), strokeDashoffset: loop.getTotalLength(), autoAlpha: 0 });
    gsap.set(tickPaths, { autoAlpha: 0 });   // round caps would show a dot before the stroke is drawn
    tl.addLabel('b0', 2.0);

    // ================= b1: design of the test (rows 1–4)
    tl.call(k.source('Table 2 of the report'), null, 2.05);
    for (let i = 0; i < 4; i++) tickRow(i, 2.0 + i * 1.15);
    tl.to(pen, { x: '+=60', y: '+=40', duration: 0.4, ease: 'power2.out' }, 6.3);
    tl.addLabel('b1', 6.6);

    // ================= b2: what to measure (rows 5–8)
    tl.call(k.source('Table 2 of the report; UN Regulation No 179'), null, 6.7);
    for (let i = 4; i < 8; i++) tickRow(i, 6.8 + (i - 4) * 1.15);
    tl.to(pen, { x: '+=60', y: '+=40', duration: 0.4, ease: 'power2.out' }, 11.1);
    tl.addLabel('b2', 11.4);

    // ================= b3: red loop around "same test" + the sticky note slaps down
    const lp = samplePath(loop, 72);
    tl.to(pen, { x: lp[0][0], y: lp[0][1], duration: 0.4, ease: 'power2.inOut' }, 11.45);
    tl.set(loop, { autoAlpha: 0.88 }, 11.85);
    tl.to(loop, { strokeDashoffset: 0, duration: 1.1, ease: 'none' }, 11.85);
    follow(lp, 11.85, 1.1);
    tl.call(k.sfx('scribble', { gain: 0.6, rate: 0.85 }), null, 11.85);
    tl.call(k.sfx('scribble', { gain: 0.5, rate: 0.95 }), null, 12.35);
    tl.to(pen, { x: 1180, y: 1010, duration: 0.7, ease: 'power3.inOut' }, 13.0);
    tl.fromTo(note, { autoAlpha: 0, scale: 1.7, rotation: -10, y: -40 }, { autoAlpha: 1, scale: 1, rotation: 2.5, y: 0, duration: 0.42, ease: 'power4.in' }, 12.75);
    tl.call(k.sfx('slam', { gain: 0.6 }), null, 13.17);
    Kit.shake(tl, card, 13.17, 5, 0.3, 6);
    tl.to(note, { keyframes: [{ scale: 0.985, duration: 0.08, ease: 'power2.out' }, { scale: 1, duration: 0.3, ease: 'back.out(3)' }] }, 13.17);
    tl.addLabel('b3', 14.0);

    return {
      tl,
      ambient(at) { gsap.set(crema, { rotation: (at * 9) % 360, svgOrigin: '318 238' }); },
    };
  },
});
