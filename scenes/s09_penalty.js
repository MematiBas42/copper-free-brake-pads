/* S9 — One penalty kick. One wear test = one shot at goal. Re-tests scatter like shots around the spot;
   with four kicks per pad the confidence bands shrink and the 10 % difference finally shows. */
Deck.scene({
  id: 'penalty', title: 'One penalty kick', speaker: 'Furkan', music: 'act3', hud: 'light',
  holds: [5.5, 8.5, 9.5],
  notes: [
    'Now, how good is the evidence? Think of one wear test as one penalty kick. It lands somewhere — but one kick tells you very little about the player.',
    'Test the same pad again and the result moves: wear tests scatter by about 4 to 10 percent. So if two pads differ by 10 percent, one test each cannot separate them — the two clouds overlap. None of the six Chase-test studies reported a standard deviation, and the dynamometer studies averaged two runs.',
    'With four tests per pad, the band around each mean shrinks and the difference shows. That is Equation 8: below about 10 percent, you need four or more tests per pad (Guthrie, 2020; Carlevaris et al., 2024). And six of the 16 studies had no copper pad to compare with; only one, Wei et al. 2021, measured friction, wear and emissions together.',
  ],
  build(root, k) {
    const { gsap } = k;
    const tl = gsap.timeline({ paused: true });
    const css = k.el('style', '', root);
    css.textContent = `
      .s-penalty { background: #05080d; }
      .s-penalty .world { inset: 0; transform-origin: 960px 620px; }
      .s-penalty .world > * { position: absolute; }
      .s-penalty .off { inset: 0; background: rgb(2,4,8); }
      .s-penalty .beams { mix-blend-mode: screen; }
      .s-penalty .lg { left: 1604px; font: 600 30px/1 var(--text); display: flex; align-items: center; gap: 14px; white-space: nowrap;
        text-shadow: 0 2px 8px rgba(0,0,0,.8); margin-top: -15px; }
      .s-penalty .lg i { width: 18px; height: 18px; border-radius: 50%; display: inline-block; box-shadow: 0 0 12px currentColor; background: currentColor; }
      .s-penalty .q { left: 840px; top: 405px; width: 240px; text-align: center; font: italic 600 240px/1 var(--display);
        font-variation-settings: 'SOFT' 100, 'WONK' 1; color: rgba(255,255,255,.62); }
      .s-penalty .cnt { left: 84px; top: 300px; width: 260px; color: #FFF8EE; text-shadow: 0 4px 18px rgba(0,0,0,.7); }
      .s-penalty .cnt .n { font: 700 176px/0.9 var(--display); font-variation-settings: 'SOFT' 30, 'opsz' 144; letter-spacing: -.04em; }
      .s-penalty .cnt .u { font: 500 32px/1.2 var(--text); color: rgba(255,248,238,.85); margin-top: 12px; }
      .s-penalty .sub { left: 0; right: 0; top: 176px; text-align: center; font: 500 34px/1.2 var(--text); color: rgba(255,248,238,.9); }
      .s-penalty .sub b { color: var(--cu-hi); font-weight: 600; }
    `;

    // ---------------- geometry: real perspective from 5 m behind the penalty spot (eye 1.7 m)
    const F = 2108, VP = 514, EYE = 1.7, D_SPOT = 7.37, D_BACK = 20.37, FLY = 0.42;
    const proj = (X, Y, d) => ({ x: 960 + F * X / d, y: VP + F * (EYE - Y) / d, s: F / d });
    const lerp = Kit.lerp, clamp = Kit.clamp, sm = Kit.smooth;

    // ---------------- world (camera)
    const world = k.el('div', 'world', root);
    let bands = '';
    [[668, 710, .05], [710, 792, 0], [792, 1000, .05], [1000, 1080, 0]].forEach(([a, b, o]) => { if (o) bands += `<rect x="0" y="${a}" width="1920" height="${b - a}" fill="rgba(255,255,255,${o})"/>`; });
    k.svg(`<svg viewBox="0 0 1920 1080">
      <defs>
        <linearGradient id="p9sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#04070c"/><stop offset="1" stop-color="#0d1624"/></linearGradient>
        <linearGradient id="p9grass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#173a23"/><stop offset=".4" stop-color="#21512f"/><stop offset="1" stop-color="#2b6638"/></linearGradient>
        <radialGradient id="p9pool" cx=".5" cy=".55" r=".5"><stop offset="0" stop-color="rgba(255,250,225,.16)"/><stop offset="1" stop-color="rgba(255,250,225,0)"/></radialGradient>
        <linearGradient id="p9board" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c2a2a"/><stop offset="1" stop-color="#061414"/></linearGradient>
      </defs>
      <rect width="1920" height="1080" fill="url(#p9sky)"/>
      <path d="M0 168 Q960 118 1920 168 L1920 204 Q960 156 0 204Z" fill="#0a0e15"/>
      <path d="M0 204 Q960 156 1920 204" fill="none" stroke="rgba(160,180,210,.25)" stroke-width="2"/>
      <path d="M0 214 Q960 170 1920 214 L1920 430 Q960 404 0 430Z" fill="#0b1019"/>
      <path d="M0 430 Q960 404 1920 430 L1920 442 Q960 416 0 442Z" fill="#2a2418"/>
      <path d="M0 436 Q960 410 1920 436" fill="none" stroke="rgba(255,196,130,.35)" stroke-width="3"/>
      <path d="M0 442 Q960 416 1920 442 L1920 606 L0 606Z" fill="#0e1520"/>
      <rect x="0" y="604" width="1920" height="62" fill="url(#p9board)"/>
      <rect x="0" y="604" width="1920" height="2" fill="rgba(70,194,184,.45)"/>
      <rect x="0" y="662" width="1920" height="2" fill="rgba(70,194,184,.2)"/>
      <rect x="0" y="664" width="1920" height="416" fill="url(#p9grass)"/>
      ${bands}
      <ellipse cx="960" cy="860" rx="1150" ry="330" fill="url(#p9pool)"/>
      <rect x="0" y="707" width="1920" height="5" fill="rgba(238,244,236,.82)"/>
      <rect x="0" y="789" width="1920" height="7" fill="rgba(238,244,236,.78)"/>
      <ellipse cx="960" cy="1001" rx="17" ry="6" fill="rgba(238,244,236,.9)"/>
    </svg>`, world);

    // crowd (static, deterministic)
    const crowd = k.canvas(world); const cx = crowd.getContext('2d');
    { const R = k.rng(909), pal = ['91,107,130', '122,106,92', '63,77,99', '138,127,114', '70,194,184', '240,144,63'];
      for (let y = 222; y < 600; y += 9) {
        if (y > 424 && y < 450) continue;
        for (let x = 4; x < 1920; x += 8) {
          const top = y < 430 ? 214 - 44 * (1 - Math.pow((x - 960) / 960, 2)) : 0;
          if (y < top + 8) continue;
          const c = R() < .06 ? pal[4 + (R() < .5 ? 0 : 1)] : pal[Math.floor(R() * 4)];
          cx.fillStyle = `rgba(${c},${.12 + .24 * R()})`;
          cx.beginPath(); cx.arc(x + (R() - .5) * 4, y + (R() - .5) * 3, 2 + R() * 1.4, 0, 6.283); cx.fill();
        }
      } }

    const cv = k.canvas(world); const ctx = cv.getContext('2d');

    // goal frame (front plane, above the net/balls)
    k.svg(`<svg viewBox="0 0 1920 1080">
      <defs><linearGradient id="p9post" x1="0" x2="1"><stop offset="0" stop-color="#c9cfd6"/><stop offset=".45" stop-color="#ffffff"/><stop offset="1" stop-color="#b7bec6"/></linearGradient>
      <linearGradient id="p9bar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#b9c0c8"/></linearGradient></defs>
      <ellipse cx="538" cy="712" rx="22" ry="5" fill="rgba(0,0,0,.35)"/><ellipse cx="1382" cy="712" rx="22" ry="5" fill="rgba(0,0,0,.35)"/>
      <rect x="532" y="423" width="13" height="289" rx="5" fill="url(#p9post)"/>
      <rect x="1375" y="423" width="13" height="289" rx="5" fill="url(#p9post)"/>
      <rect x="532" y="423" width="856" height="13" rx="6" fill="url(#p9bar)"/>
    </svg>`, world);

    const ROW = [528, 618];
    const CAM = 1.45, scr = (y) => 620 + (y - 620) * CAM;   // world y -> screen y at the close-up
    const q = k.el('div', 'q', world, '?');

    const off = k.el('div', 'off', world);

    // floodlight towers (above the darkness so they can switch on)
    const lampSet = (x0) => { let on = '', offc = ''; for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
      const x = x0 + 30 + c * 44, y = 102 + r * 38; offc += `<circle cx="${x}" cy="${y}" r="14" fill="#2a303a"/>`;
      on += `<circle cx="${x}" cy="${y}" r="20" fill="rgba(255,240,200,.45)" filter="url(#p9b)"/><circle cx="${x}" cy="${y}" r="12" fill="#FFFCEB"/>`; }
      return { on, offc }; };
    const LA = lampSet(64), LB = lampSet(1684);
    const towers = k.svg(`<svg viewBox="0 0 1920 1080">
      <defs><filter id="p9b" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="6"/></filter>
        <radialGradient id="p9halo"><stop offset="0" stop-color="rgba(255,244,214,.55)"/><stop offset=".35" stop-color="rgba(255,244,214,.14)"/><stop offset="1" stop-color="rgba(255,244,214,0)"/></radialGradient></defs>
      <g stroke="#1a2029" stroke-width="5" fill="none"><path d="M140 210 L120 620 M190 210 L210 620 M130 300 L200 380 M200 300 L126 470 M124 470 L206 560"/>
        <path d="M1760 210 L1740 620 M1810 210 L1830 620 M1750 300 L1820 380 M1820 300 L1746 470 M1744 470 L1826 560"/></g>
      <rect x="70" y="78" width="190" height="124" rx="6" fill="#12171f" stroke="#262d38" stroke-width="3"/>
      <rect x="1690" y="78" width="190" height="124" rx="6" fill="#12171f" stroke="#262d38" stroke-width="3"/>
      ${LA.offc}${LB.offc}
      <g class="onA"><circle cx="165" cy="140" r="330" fill="url(#p9halo)"/>${LA.on}</g>
      <g class="onB"><circle cx="1785" cy="140" r="330" fill="url(#p9halo)"/>${LB.on}</g>
    </svg>`, world);
    const onA = towers.querySelector('.onA'), onB = towers.querySelector('.onB');
    const beams = k.svg(`<svg viewBox="0 0 1920 1080">
      <defs><linearGradient id="p9beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="rgba(255,246,220,.20)"/><stop offset="1" stop-color="rgba(255,246,220,0)"/></linearGradient></defs>
      <polygon points="120,200 240,200 1380,1080 330,1080" fill="url(#p9beam)"/>
      <polygon points="1680,200 1800,200 1590,1080 540,1080" fill="url(#p9beam)"/>
    </svg>`, world, 'beams');

    // ---------------- text (outside the camera)
    const BIG = Kit.headline(k, root, '1 test', { x: 0, y: 26, width: 1920, align: 'center', size: 196, cls: 'light' });
    const H1 = Kit.headline(k, root, 'Same pad, tested again: results scatter *4–10 %.*', { x: 260, y: 62, width: 1400, align: 'center', size: 64, cls: 'light' });
    const H2 = Kit.headline(k, root, 'Below 10 %, one test can’t tell.', { x: 160, y: 58, width: 1600, align: 'center', size: 76, cls: 'light' });
    const lgFree = k.el('div', 'lg', root, '<i></i>copper-free pad'); lgFree.style.top = scr(ROW[0]) + 'px'; lgFree.style.color = '#46C2B8';
    const lgCu = k.el('div', 'lg', root, '<i></i>copper pad'); lgCu.style.top = scr(ROW[1]) + 'px'; lgCu.style.color = '#F0903F';
    const sub = k.el('div', 'sub', root, '6 of 16 studies had no <b>copper pad</b> to compare with.');
    const cnt = k.el('div', 'cnt', root, '<div class="n">1</div><div class="u">test per pad</div>');
    const cntN = cnt.querySelector('.n'), cntU = cnt.querySelector('.u');
    [BIG, H1, H2].forEach((h) => gsap.set(h.words, { yPercent: 115 }));
    gsap.set([lgFree, lgCu, q, cnt, sub], { autoAlpha: 0 });

    // ---------------- shots (x = measured wear on the back-net axis; 1 % = 16 px)
    const PAD = [{ rgb: '70,194,184', hex: '#46C2B8', mu: 880 }, { rgb: '240,144,63', hex: '#F0903F', mu: 1040 }];
    const shots = [
      { p: 0, x: 1008, y: 560, K: 2.6, A: 1.5 },
      { p: 0, x: 768, y: 640, K: 5.0 }, { p: 1, x: 944, y: 520, K: 5.4 }, { p: 0, x: 960, y: 485, K: 5.8 },
      { p: 1, x: 1136, y: 470, K: 6.2 }, { p: 0, x: 784, y: 600, K: 6.6 }, { p: 1, x: 976, y: 650, K: 7.0 }, { p: 1, x: 1104, y: 560, K: 7.4 },
    ];
    const cntIdx = [0, 0];
    shots.forEach((s) => {
      if (s.A === undefined) s.A = s.K - 0.36;
      s.I = s.K + FLY; s.X = (s.x - 960) * D_BACK / F; s.Y = EYE - (s.y - VP) * D_BACK / F; s.j = cntIdx[s.p]++;
      const R = k.rng(31 + Math.round(s.K * 10));
      s.fl = Array.from({ length: 9 }, () => ({ x: (R() - .5) * 34, vx: (R() - .5) * 420, vy: -180 - 360 * R(), s: 2.5 + 2.5 * R(), l: .35 + .3 * R() }));
    });
    const padShots = [shots.filter((s) => s.p === 0), shots.filter((s) => s.p === 1)];
    const meanN = (p, n) => { let a = 0; for (let i = 0; i < n; i++) a += padShots[p][i].x; return a / n; };

    // beat-2 timing (used by the pure draw function)
    const SLIDE = 10.0, BAND0 = 10.9, NSTEP = [11.8, 12.5, 13.2], BR = 13.9;
    const e2 = gsap.parseEase('power2.inOut'), e3 = gsap.parseEase('power3.out'), eb = gsap.parseEase('back.out(1.6)');
    const nAt = (T) => 1 + NSTEP.reduce((a, t) => a + e2(clamp((T - t) / 0.45)), 0);

    // twinkling phone flashes in the stands (ambient)
    const TW = (() => { const R = k.rng(4242); return Array.from({ length: 46 }, () => ({ x: 20 + R() * 1880, y: 230 + R() * 360, p: R() * 6.28, w: .6 + R() * 1.4 })); })();

    const pent = (x, y, rr, a0) => { ctx.beginPath(); for (let i = 0; i < 5; i++) { const a = a0 + i * 1.2566; ctx[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * rr, y + Math.sin(a) * rr); } ctx.closePath(); ctx.fill(); };
    function ball(x, y, r, rot, hex, al) {
      ctx.save(); ctx.globalAlpha = al; ctx.translate(x, y);
      ctx.beginPath(); ctx.arc(0, 0, r, 0, 6.2832); ctx.fillStyle = '#F2F4EE'; ctx.fill();
      ctx.save(); ctx.clip(); ctx.rotate(rot); ctx.fillStyle = hex;
      pent(0, 0, r * .36, -1.5708);
      for (let i = 0; i < 5; i++) { const a = -0.9425 + i * 1.2566; pent(Math.cos(a) * r * .95, Math.sin(a) * r * .95, r * .34, a); }
      ctx.restore();
      const g = ctx.createRadialGradient(-r * .35, -r * .4, r * .05, 0, 0, r);
      g.addColorStop(0, 'rgba(255,255,255,.6)'); g.addColorStop(.5, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(8,14,22,.6)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r, 0, 6.2832); ctx.fill();
      ctx.restore();
    }
    const disp = (px, py, T) => {
      let dx = 0, dy = 0;
      for (const s of shots) {
        const tau = T - s.I; if (tau < 0 || tau > 1.6) continue;
        const amp = (1 - Math.exp(-30 * tau)) * Math.exp(-3.6 * tau) * Math.cos(9 * tau);
        const ddx = s.x - px, ddy = s.y - py, g = Math.exp(-(ddx * ddx + ddy * ddy) / (2 * 78 * 78));
        dx += ddx * 0.34 * amp * g; dy += ddy * 0.34 * amp * g + 9 * amp * g;
      }
      return [dx, dy];
    };
    const NX = 38, NY = 13, BX0 = 581, BX1 = 1339, BY0 = 437, BY1 = 690;
    function net(T) {
      ctx.lineWidth = 1.1; ctx.strokeStyle = 'rgba(228,236,242,.30)';
      const P = [];
      for (let j = 0; j <= NY; j++) { P[j] = []; for (let i = 0; i <= NX; i++) {
        const x = lerp(BX0, BX1, i / NX), y = lerp(BY0, BY1, j / NY), d = disp(x, y, T); P[j][i] = [x + d[0], y + d[1]]; } }
      ctx.beginPath();
      for (let j = 0; j <= NY; j++) for (let i = 0; i <= NX; i++) ctx[i ? 'lineTo' : 'moveTo'](P[j][i][0], P[j][i][1]);
      for (let i = 0; i <= NX; i++) for (let j = 0; j <= NY; j++) ctx[j ? 'lineTo' : 'moveTo'](P[j][i][0], P[j][i][1]);
      // side nets + roof
      for (let j = 0; j <= NY; j++) { const a = j / NY; ctx.moveTo(540, lerp(429, 709, a)); ctx.lineTo(581, lerp(437, 690, a)); ctx.moveTo(1380, lerp(429, 709, a)); ctx.lineTo(1339, lerp(437, 690, a)); }
      for (let i = 0; i <= NX; i++) { const a = i / NX; ctx.moveTo(lerp(540, 1380, a), 429); ctx.lineTo(lerp(581, 1339, a), 437); }
      ctx.stroke();
      ctx.strokeStyle = 'rgba(214,222,230,.55)'; ctx.lineWidth = 2.5; ctx.beginPath();
      ctx.moveTo(581, 690); ctx.lineTo(581, 437); ctx.lineTo(1339, 437); ctx.lineTo(1339, 690); ctx.lineTo(581, 690);
      ctx.moveTo(545, 711); ctx.lineTo(581, 690); ctx.moveTo(1375, 711); ctx.lineTo(1339, 690); ctx.stroke();
    }
    const rrect = (x, y, w, h, r) => { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); };

    let lastAt = 0;
    function render(T, at) {
      ctx.clearRect(0, 0, k.W, k.H);
      // phone flashes in the stands
      const lit = sm(1.4, 2.0, T);
      if (lit > 0) for (const t of TW) { const f = Math.pow(Math.max(0, Math.sin(at * t.w + t.p)), 14); if (f < .02) continue;
        const g = ctx.createRadialGradient(t.x, t.y, 0, t.x, t.y, 10); g.addColorStop(0, `rgba(255,255,240,${.75 * f * lit})`); g.addColorStop(1, 'rgba(255,255,240,0)');
        ctx.fillStyle = g; ctx.fillRect(t.x - 10, t.y - 10, 20, 20); }
      net(T);

      // confidence bands (beat 2)
      const bandA = e3(sm(BAND0, BAND0 + 0.55, T));
      const nV = nAt(T), n0 = Math.min(3, Math.floor(nV)), fr = nV - n0;
      if (bandA > 0) for (let p = 0; p < 2; p++) {
        const m = lerp(meanN(p, n0), meanN(p, Math.min(4, n0 + 1)), fr), h = 120 / Math.sqrt(nV) * bandA, y = ROW[p];
        rrect(m - h, y - 17, 2 * h, 34, 17); ctx.fillStyle = `rgba(${PAD[p].rgb},.26)`; ctx.fill();
        ctx.lineWidth = 2.5; ctx.strokeStyle = `rgba(${PAD[p].rgb},.95)`; ctx.stroke();
        ctx.strokeStyle = 'rgba(255,252,240,.95)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(m, y - 32); ctx.lineTo(m, y + 32); ctx.stroke();
      }
      // gap glow + 10 % bracket once n = 4
      const ba = sm(BR, BR + 0.5, T);
      if (ba > 0) {
        const gg = ctx.createLinearGradient(0, 500, 0, 650); gg.addColorStop(0, 'rgba(255,255,255,0)'); gg.addColorStop(.5, `rgba(255,255,255,${.22 * ba})`); gg.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = gg; ctx.fillRect(940, 500, 40, 150);
        const xe = lerp(880, 1040, e3(ba));
        ctx.strokeStyle = `rgba(255,252,240,${ba})`; ctx.lineWidth = 3; ctx.beginPath();
        ctx.moveTo(880, 496); ctx.lineTo(880, 484); ctx.lineTo(xe, 484); if (ba > .9) { ctx.moveTo(1040, 484); ctx.lineTo(1040, 496); } ctx.stroke();
        ctx.font = '600 30px "Inter Tight"'; ctx.textAlign = 'center'; ctx.fillStyle = `rgba(255,252,240,${ba})`; ctx.fillText('10 %', 960, 474);
      }

      // landed shots = result dots
      const dimA = sm(BAND0, BAND0 + 0.3, T);
      for (const s of shots) {
        const tau = T - s.I; if (tau < 0) continue;
        const pop = eb(clamp(tau / 0.3));
        const sl = e3(clamp((T - SLIDE - s.j * 0.06 - s.p * 0.1) / 0.8));
        const y = lerp(s.y, ROW[s.p], sl);
        const incT = s.j === 0 ? -1 : NSTEP[s.j - 1];
        const inc = s.j === 0 ? 1 : sm(incT, incT + 0.25, T);
        const al = lerp(lerp(1, .3, dimA), 1, inc);
        const bump = 1 + 0.5 * Math.sin(Math.PI * clamp((T - incT) / 0.35)) * (s.j ? 1 : 0);
        const r = 11 * pop * bump;
        const g = ctx.createRadialGradient(s.x, y, 0, s.x, y, 34 * pop + 0.01);
        g.addColorStop(0, `rgba(${PAD[s.p].rgb},${.5 * al})`); g.addColorStop(1, `rgba(${PAD[s.p].rgb},0)`);
        ctx.fillStyle = g; ctx.fillRect(s.x - 34, y - 34, 68, 68);
        ctx.globalAlpha = al; ctx.beginPath(); ctx.arc(s.x, y, Math.max(0.1, r), 0, 6.2832); ctx.fillStyle = PAD[s.p].hex; ctx.fill();
        ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.stroke(); ctx.globalAlpha = 1;
      }

      // balls: drop onto the spot, kick (true perspective), settle in the net
      for (const s of shots) {
        if (T < s.A) continue;
        const tau = T - s.K; let X, Y, d, rot = 0, al = 1;
        if (tau < 0) { const p = clamp((T - s.A) / 0.36); X = 0; d = D_SPOT; Y = 0.11 + 0.8 * (1 - p) * Math.abs(Math.cos(p * 1.5 * Math.PI)); al = clamp(p * 4); }
        else if (tau < FLY) { const u = tau / FLY; d = lerp(D_SPOT, D_BACK, u); X = s.X * u; Y = lerp(0.11, s.Y, u) + 0.35 * Math.sin(Math.PI * u); rot = u * 9; }
        else { const v = tau - FLY; d = D_BACK; X = s.X; Y = Math.max(0.11, s.Y - 4.9 * Math.pow(Math.max(0, v - 0.12), 2)); rot = 9 + v * 2; al = 1 - sm(0.45, 0.85, v); if (al <= 0) continue; }
        const P = proj(X, Y, d), G = proj(X, 0, d), r = 0.11 * P.s;
        ctx.fillStyle = `rgba(0,0,0,${0.4 * al})`; ctx.beginPath(); ctx.ellipse(G.x, G.y, r * 1.15, r * 0.32, 0, 0, 6.2832); ctx.fill();
        ball(P.x, P.y, r, rot, PAD[s.p].hex, al);
        // grass flecks at the kick
        if (tau > 0 && tau < 0.7) for (const f of s.fl) { const u = tau; if (u > f.l) continue;
          ctx.fillStyle = `rgba(118,176,104,${1 - u / f.l})`; ctx.fillRect(960 + f.x + f.vx * u, 1000 + f.vy * u + 700 * u * u, f.s, f.s); }
      }

      // fog of overlap (beat 1)
      const fa = sm(7.3, 8.8, T) * (1 - sm(9.8, 10.7, T));
      if (fa > 0) {
        const wind = 460 * Math.pow(sm(9.8, 10.7, T), 1.5);
        ctx.globalCompositeOperation = 'lighter';
        for (let p = 0; p < 2; p++) for (let i = -2; i <= 2; i++) {
          const w = Math.exp(-i * i / 2.2), x = PAD[p].mu + i * 88 + Math.sin(at * .3 + i + p) * 16 + wind, y = 560 + Math.sin(at * .23 + i * 1.7 + p) * 22;
          const g = ctx.createRadialGradient(x, y, 0, x, y, 190); g.addColorStop(0, `rgba(${PAD[p].rgb},${.3 * w * fa})`); g.addColorStop(1, `rgba(${PAD[p].rgb},0)`);
          ctx.fillStyle = g; ctx.fillRect(x - 190, y - 190, 380, 380);
        }
        ctx.globalCompositeOperation = 'source-over';
        for (let i = 0; i < 8; i++) {
          const x = 560 + ((i * 117 + at * 14 + wind * 1.3) % 900), y = 470 + (i % 3) * 80 + Math.sin(at * .4 + i) * 14;
          const g = ctx.createRadialGradient(x, y, 0, x, y, 170); g.addColorStop(0, `rgba(205,215,228,${.16 * fa})`); g.addColorStop(1, 'rgba(205,215,228,0)');
          ctx.fillStyle = g; ctx.fillRect(x - 170, y - 170, 340, 340);
        }
      }

      // counter text (pure function of time)
      const nI = Math.min(4, Math.max(1, Math.round(nV)));
      if (cntN.textContent !== String(nI)) { cntN.textContent = String(nI); cntU.textContent = nI > 1 ? 'tests per pad' : 'test per pad'; }
    }
    const draw = () => render(tl.time(), lastAt);

    // ================= b0: night falls (iris from the spot), floodlights clunk on, one kick
    tl.call(k.source(''), null, 0.01);
    tl.fromTo(root, { clipPath: 'circle(0px at 960px 1000px)' }, { clipPath: 'circle(2300px at 960px 1000px)', duration: 0.95, ease: 'expo.inOut' }, 0);
    tl.call(k.sfx('whoosh', { gain: 0.5, rate: 0.8 }), null, 0.05);
    gsap.set([onA, onB], { opacity: 0 }); gsap.set(beams, { opacity: 0 }); gsap.set(crowd, { opacity: 0.35 });
    tl.to(onA, { opacity: 1, duration: 0.12, ease: 'power2.out' }, 1.0);
    tl.to(off, { opacity: 0.62, duration: 0.25, ease: 'power2.out' }, 1.0);
    tl.call(k.sfx('thud', { gain: 0.7, rate: 0.8 }), null, 1.0);
    tl.to(onB, { opacity: 1, duration: 0.12, ease: 'power2.out' }, 1.3);
    tl.to(off, { opacity: 0.3, duration: 0.25, ease: 'power2.out' }, 1.3);
    tl.call(k.sfx('thud', { gain: 0.7, rate: 0.9 }), null, 1.3);
    tl.to(off, { opacity: 0, duration: 0.5, ease: 'power2.out' }, 1.6);
    tl.to(beams, { opacity: 1, duration: 0.6, ease: 'power2.out' }, 1.6);
    tl.to(crowd, { opacity: 1, duration: 0.6, ease: 'power2.out' }, 1.6);
    tl.call(k.sfx('hum', { gain: 0.35 }), null, 1.6);
    tl.call(k.sfx('whistle', { gain: 0.6 }), null, 2.0);
    tl.to(world, { scale: 1.2, duration: 1.3, ease: 'power2.inOut' }, 2.45);
    tl.call(k.sfx('thud', { gain: 0.55, rate: 1.3 }), null, 2.6);
    tl.call(k.sfx('pop', { gain: 0.35 }), null, 2.6 + FLY);
    Kit.shake(tl, world, 2.6 + FLY, 4, 0.35, 6);
    Kit.rise(tl, BIG.words, 3.15, { dur: 0.9, stagger: 0.08 });
    tl.addLabel('b0', 4.2);

    // ================= b1: the same pad again — and a second pad — scatter into fog
    Kit.sink(tl, BIG.words, 4.3);
    tl.to(world, { scale: CAM, duration: 0.9, ease: 'power2.inOut' }, 4.3);
    Kit.rise(tl, H1.words, 4.5);
    tl.call(k.source('Guthrie, 2020; Carlevaris et al., 2024'), null, 4.6);
    shots.slice(1).forEach((s) => {
      tl.call(k.sfx('thud', { gain: 0.45, rate: 1.25 + (s.K % 1) * 0.2 }), null, s.K);
      tl.call(k.sfx('pop', { gain: 0.25, rate: s.p ? 0.9 : 1.1 }), null, s.I);
    });
    tl.fromTo(lgFree, { autoAlpha: 0, x: 24 }, { autoAlpha: 1, x: 0, duration: 0.6, ease: 'power3.out' }, 5.3);
    tl.fromTo(lgCu, { autoAlpha: 0, x: 24 }, { autoAlpha: 1, x: 0, duration: 0.6, ease: 'power3.out' }, 5.8);
    tl.call(k.sfx('swell', { gain: 0.35 }), null, 7.5);
    tl.fromTo(q, { autoAlpha: 0, scale: 0.85, y: 20 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.9, ease: 'back.out(1.4)' }, 8.5);
    tl.addLabel('b1', 9.6);

    // ================= b2: four kicks per pad — the bands shrink, the gap appears
    Kit.sink(tl, H1.words, 9.7);
    tl.to(q, { autoAlpha: 0, x: 120, duration: 0.6, ease: 'power2.in' }, 9.75);
    tl.call(k.sfx('whoosh', { gain: 0.4, rate: 0.7 }), null, 9.8);
    tl.fromTo(cnt, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.7, ease: 'power3.out' }, 10.6);
    tl.call(k.sfx('click', { gain: 0.4 }), null, BAND0);
    NSTEP.forEach((t, i) => tl.call(k.sfx('tick', { gain: 0.55, rate: 1 + i * 0.12 }), null, t));
    tl.call(k.sfx('shimmer', { gain: 0.5 }), null, BR);
    Kit.rise(tl, H2.words, 14.2);
    tl.call(k.source('Eq. 8 of the report; Guthrie, 2020; Carlevaris et al., 2024 · review of 16 studies'), null, 14.3);
    tl.fromTo(sub, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.7, ease: 'power3.out' }, 15.0);
    tl.addLabel('b2', 16.4);

    // canvas driver (seekable): redraw on every timeline update
    const proxy = { v: 0 };
    tl.to(proxy, { v: 1, duration: 16.4, ease: 'none', onUpdate: draw }, 0);

    return {
      tl,
      ambient(at) { lastAt = at; render(tl.time(), at); },
    };
  },
});
