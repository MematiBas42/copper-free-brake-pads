/* S5 — Zoom out. A dramatic macro lab number turns out to be a tiny polaroid inside ever-bigger test rigs
   (Droste pull-back: pin-on-disc → small sample → Chase → full-scale dyno → a real car). Then heat: at full scale,
   copper keeps its friction when the copper-free pad fades.
   Camera: one continuous zoom variable z. Plate i is shown with scale R^(i−z) and rotation α(z−i) about the
   Droste fixed point P*, so every level sits exactly in the previous level's polaroid. Pure function of z. */
Deck.scene({
  id: 'zoomout', title: 'Zoom out', speaker: 'Furkan', music: 'act2', hud: 'light',
  holds: [8, 14, 15],
  notes: [
    'Up close, a lab result looks dramatic: minus 27 percent wear against its own copper pad. But before we celebrate, let’s zoom out and ask how big the test was.',
    'The sixteen studies in the review used four test types. Three used pin-on-disc or ball-on-disc: a small pin or ball on a disc, at about 2 newtons and 21 °C, up to 400 °C. Three used small-sample testers, at 0.98 MPa and 100 to 350 °C. Six used the Chase test, SAE J661: a 25 by 25 millimetre sample on a heated drum, peaking at about 343 °C. And only four tested a complete brake on a full-scale dynamometer, JASO C 406, with fade sections up to 550 °C.',
    'Scale matters most when it gets hot. When the interface heats up, the friction coefficient drops — that is fade — and after cooling it comes back, which is recovery. In all three full-scale comparisons the copper pad was better in fade, and it had the highest thermal conductivity in four of the five studies that measured it. Only one small-sample study found the opposite for fade.',
  ],
  build(root, k) {
    const { gsap } = k;
    const tl = gsap.timeline({ paused: true });
    const css = k.el('style', '', root);
    css.textContent = `
      .s-zoomout .world { inset: 0; overflow: hidden; background: #07090c; }
      .s-zoomout .plate { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; transform-origin: 0 0; overflow: hidden; }
      .s-zoomout .plate.outer { overflow: visible; }
      .s-zoomout .plate > * { position: absolute; }
      .s-zoomout .lens { left: 960px; top: 540px; width: 2400px; height: 2400px; margin: -1200px 0 0 -1200px; border-radius: 50%;
        border: 70px solid #05070a; box-shadow: inset 0 0 50px 18px rgba(0,0,0,.85); pointer-events: none; }
      .s-zoomout .p0num { left: 1090px; top: 196px; width: 800px; }
      .s-zoomout .p0num .kick { font: 500 26px/1 var(--mono); letter-spacing: .08em; color: #A9B8C6; }
      .s-zoomout .p0num .kick b { color: #46C2B8; font-weight: 600; }
      .s-zoomout .p0num .big { color: #46C2B8; font-size: 290px; margin-top: 22px; white-space: nowrap;
        text-shadow: 0 0 60px rgba(70,194,184,.28), 0 6px 30px rgba(0,0,0,.6); }
      .s-zoomout .p0load { left: 832px; top: 70px; font: 600 30px/1 var(--mono); color: #E7EDF2; }
      .s-zoomout .p0load span { display: block; font-size: 17px; letter-spacing: .12em; color: #8E9BA8; margin-top: 8px; }
      .s-zoomout .pt { font: 600 37px var(--display); fill: #1E1B18; font-variation-settings: 'opsz' 96; }
      .s-zoomout .pd { font: 400 24.5px var(--text); fill: #4A443D; }
      .s-zoomout .pp { font: 600 21px var(--mono); fill: #FFF8EE; letter-spacing: .03em; }
      .s-zoomout .lbl { font: 500 19px var(--mono); fill: #D9D1C4; letter-spacing: .06em; }
      .s-zoomout .ctr { left: 110px; top: 52px; color: #FFF8EE; font: 500 30px/1 var(--text); white-space: nowrap;
        text-shadow: 0 2px 18px rgba(0,0,0,.75), 0 0 2px rgba(0,0,0,.6); }
      .s-zoomout .ctr b { display: inline-block; font: 700 76px/1 var(--display); font-variation-settings: 'opsz' 144; letter-spacing: -.02em;
        margin-right: 12px; vertical-align: -6px; min-width: 40px; text-align: right; }
      .s-zoomout .ctr i { font-style: normal; color: #8E9BA8; margin: 0 22px; }
      .s-zoomout .ui { inset: 0; pointer-events: none; }
      .s-zoomout .ui > * { position: absolute; }
      .s-zoomout .headline .cu { color: var(--cu-hi); font-size: 1.62em; line-height: 1; letter-spacing: -.03em; }
      .s-zoomout .badges { left: 112px; top: 296px; display: flex; gap: 34px; }
      .s-zoomout .badge { display: flex; align-items: center; gap: 14px; font: 500 25px/1 var(--text); color: #EDE6DA; }
      .s-zoomout .badge i { width: 54px; height: 54px; border-radius: 50%; display: grid; place-items: center; font: 700 23px/1 var(--display);
        font-style: normal; color: #FFF8EE; background: radial-gradient(circle at 35% 30%, #F6A55C, #C46A2E 60%, #7A3A16);
        box-shadow: 0 0 0 3px rgba(240,144,63,.35), 0 6px 18px rgba(0,0,0,.5); }
      .s-zoomout .foot { left: 1200px; top: 902px; font: italic 400 25px/1.2 var(--text); color: #BAC3CE; }
      .s-zoomout .foot b { font-style: normal; color: #46C2B8; font-weight: 600; }
      .s-zoomout .heat3 { border-radius: 50%; mix-blend-mode: screen; opacity: 0;
        background: radial-gradient(circle closest-side, transparent 50%, rgba(255,80,20,.35) 60%, rgba(255,130,40,.95) 75%, rgba(255,196,96,.85) 86%, rgba(255,80,20,.3) 97%, transparent 100%);
        -webkit-mask: url(assets/img/disc.png) center/100% 100%; mask: url(assets/img/disc.png) center/100% 100%; }
    `;

    // ---------------------------------------------------------------- Droste geometry
    const R = 2.6, AL = -3.5 * Math.PI / 180, AX = 960, AY = 200;
    const IW = 1920 / R, IH = 1080 / R;                       // inset size inside the next plate
    const m00 = Math.cos(AL) / R, m01 = -Math.sin(AL) / R, m10 = Math.sin(AL) / R, m11 = Math.cos(AL) / R;
    const q00 = 1 - m00, q01 = -m01, q10 = -m10, q11 = 1 - m11, det = q00 * q11 - q01 * q10;
    const PX = (q11 * AX - q01 * AY) / det, PY = (-q10 * AX + q00 * AY) / det;   // fixed point P* = (I−M)^-1 A
    const ADEG = AL * 180 / Math.PI;

    const world = k.el('div', 'world', root);
    // inner plates must paint on top: create outermost first (DOM order, no z-index so nothing leaks over the next scene)
    const plates = [];
    for (let i = 4; i >= 0; i--) plates[i] = k.el('div', 'plate' + (i === 4 ? ' outer' : ''), world);

    // polaroid frame (drawn in the OUTER plate, around the hole where the inner plate sits)
    const polaroid = (title, desc, n, id = '') => `
      <g transform="translate(${AX} ${AY}) rotate(${ADEG})"><g ${id}>
        <rect x="-10" y="4" width="786" height="604" rx="6" fill="#000" opacity=".55" filter="url(#zo-sh)"/>
        <rect x="-24" y="-24" width="786" height="604" rx="5" fill="#F6F1E7"/>
        <rect x="-24" y="-24" width="786" height="604" rx="5" fill="url(#zo-paper)" opacity=".6"/>
        <rect x="0" y="0" width="${IW}" height="${IH}" fill="#0b0d10"/>
        <text class="pt" x="0" y="472">${title}</text>
        <rect x="${IW - 152}" y="441" width="152" height="40" rx="20" fill="#1E1B18"/>
        <text class="pp" x="${IW - 76}" y="468" text-anchor="middle">${n} studies</text>
        <text class="pd" x="0" y="523">${desc}</text>
        <rect x="300" y="-46" width="150" height="46" fill="#E9DDC4" opacity=".78" transform="rotate(4 375 -23)"/>
      </g></g>`;
    const DEFS = (p) => `
      <filter id="zo-sh${p}" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="14"/></filter>
      <filter id="zo-glow${p}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10"/></filter>
      <linearGradient id="zo-steelH${p}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#5d6772"/><stop offset=".35" stop-color="#dfe5ea"/><stop offset=".55" stop-color="#8e99a4"/><stop offset="1" stop-color="#2a3138"/></linearGradient>
      <linearGradient id="zo-steelV${p}" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#2a3138"/><stop offset=".3" stop-color="#c9d1d8"/><stop offset=".45" stop-color="#eef2f5"/><stop offset=".65" stop-color="#7d8791"/><stop offset="1" stop-color="#1d2227"/></linearGradient>
      <linearGradient id="zo-body${p}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#4a5664"/><stop offset=".08" stop-color="#3a4552"/><stop offset="1" stop-color="#1f262e"/></linearGradient>
      <radialGradient id="zo-disc${p}" cx=".38" cy=".32" r=".8"><stop offset="0" stop-color="#e6ebef"/><stop offset=".45" stop-color="#9aa5b0"/><stop offset=".8" stop-color="#5b6570"/><stop offset="1" stop-color="#3a424b"/></radialGradient>
      <pattern id="zo-paper${p}" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#F3EEE4"/><circle cx="2" cy="3" r=".7" fill="#d8cfbf"/></pattern>`;
    const fix = (s, p) => s.replace(/url\(#zo-(sh|glow|steelH|steelV|body|disc|paper)\)/g, `url(#zo-$1${p})`);

    // ---------------------------------------------------------------- plate 0: macro pin-on-disc (canvas + HTML)
    // Plate-0 layers: static back/front are rasterised once; only two small cropped canvases (wear-track flecks,
    // ejected debris) are redrawn per frame -> ~10x fewer pixels uploaded per frame (big win when 2D canvas is CPU-backed).
    const wrap0 = k.el('div', 'c0wrap', plates[0]);
    Object.assign(wrap0.style, { position: 'absolute', left: '0px', top: '0px', width: '1920px', height: '1080px', pointerEvents: 'none' });
    const subCanvas = (x, y, w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h;
      Object.assign(c.style, { position: 'absolute', left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px' }); return c; };
    const DCX = 700, DCY = 820, DRX = 1180, DRY = 300, TRK = 0.62;   // disc top face (ellipse) and wear-track radius
    const CX = DCX, CY = DCY - DRY * TRK;                              // contact point (back of the track)
    const off = (draw) => { const c = document.createElement('canvas'); c.width = 1920; c.height = 1080; draw(c.getContext('2d')); return c; };
    const back0 = off((g) => {
      let gr = g.createRadialGradient(1300, 330, 40, 1100, 520, 1500);
      gr.addColorStop(0, '#2b3644'); gr.addColorStop(0.45, '#131a22'); gr.addColorStop(1, '#06080b');
      g.fillStyle = gr; g.fillRect(0, 0, 1920, 1080);
      const B = k.rng(55);
      for (let i = 0; i < 16; i++) {
        const x = B() * 1920, y = 60 + B() * 420, r = 30 + B() * 110, warm = B() < 0.55, a = 0.05 + B() * 0.11;
        const rg = g.createRadialGradient(x, y, 0, x, y, r);
        rg.addColorStop(0, warm ? `rgba(255,176,112,${a})` : `rgba(127,182,216,${a})`); rg.addColorStop(0.7, warm ? `rgba(255,176,112,${a * 0.6})` : `rgba(127,182,216,${a * 0.6})`); rg.addColorStop(1, 'rgba(0,0,0,0)');
        g.fillStyle = rg; g.beginPath(); g.arc(x, y, r, 0, 6.283); g.fill();
      }
      // disc face
      g.save(); g.beginPath(); g.ellipse(DCX, DCY, DRX, DRY, 0, 0, 6.283); g.clip();
      gr = g.createLinearGradient(-480, 0, 1880, 0);
      gr.addColorStop(0, '#2d343b'); gr.addColorStop(0.3, '#7f8a96'); gr.addColorStop(0.47, '#4b545e'); gr.addColorStop(0.7, '#aab5bf'); gr.addColorStop(0.85, '#5d6771'); gr.addColorStop(1, '#2a3036');
      g.fillStyle = gr; g.fillRect(0, 0, 1920, 1080);
      gr = g.createLinearGradient(0, DCY - DRY, 0, 1080); gr.addColorStop(0, 'rgba(0,0,0,.35)'); gr.addColorStop(0.35, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,.5)');
      g.fillStyle = gr; g.fillRect(0, 0, 1920, 1080);
      // lathe texture
      const L = k.rng(9);
      for (let i = 0; i < 420; i++) { const f = 0.05 + L() * 0.95; g.strokeStyle = L() < 0.5 ? `rgba(255,255,255,${0.03 + L() * 0.05})` : `rgba(0,0,0,${0.04 + L() * 0.06})`;
        g.lineWidth = 0.6 + L() * 1.4; g.beginPath(); g.ellipse(DCX, DCY, DRX * f, DRY * f, 0, 0, 6.283); g.stroke(); }
      // polished specular streak
      g.filter = 'blur(22px)'; g.fillStyle = 'rgba(235,242,248,.30)';
      g.beginPath(); g.ellipse(1240, 640, 520, 34, -0.07, 0, 6.283); g.fill();
      g.fillStyle = 'rgba(235,242,248,.16)'; g.beginPath(); g.ellipse(170, 700, 380, 26, 0.09, 0, 6.283); g.fill(); g.filter = 'none';
      // wear track (transfer film, scratches)
      g.beginPath(); g.ellipse(DCX, DCY, DRX * (TRK + 0.038), DRY * (TRK + 0.038), 0, 0, 6.283);
      g.ellipse(DCX, DCY, DRX * (TRK - 0.038), DRY * (TRK - 0.038), 0, 0, 6.283);
      g.fillStyle = 'rgba(64,50,40,.62)'; g.fill('evenodd');
      for (let i = 0; i < 140; i++) { const f = TRK - 0.036 + L() * 0.072; g.strokeStyle = L() < 0.45 ? `rgba(225,215,200,${0.05 + L() * 0.13})` : `rgba(10,8,6,${0.08 + L() * 0.16})`;
        g.lineWidth = 0.5 + L() * 1.6; g.beginPath(); g.ellipse(DCX, DCY, DRX * f, DRY * f, 0, 0, 6.283); g.stroke(); }
      // pin shadow on the disc (light from upper left)
      g.filter = 'blur(12px)'; g.fillStyle = 'rgba(0,0,0,.55)'; g.beginPath(); g.ellipse(CX + 120, CY + 10, 150, 20, 0.05, 0, 6.283); g.fill(); g.filter = 'none';
      g.restore();
      // far rim edge highlight
      g.strokeStyle = 'rgba(230,238,245,.45)'; g.lineWidth = 2.2; g.beginPath(); g.ellipse(DCX, DCY, DRX, DRY, 0, Math.PI * 1.04, Math.PI * 1.96); g.stroke();
      g.strokeStyle = 'rgba(0,0,0,.6)'; g.lineWidth = 6; g.beginPath(); g.ellipse(DCX, DCY + 5, DRX, DRY, 0, Math.PI * 1.04, Math.PI * 1.96); g.stroke();
    });
    const front0 = off((g) => {
      const cyl = (x0, x1, stops) => { const gr = g.createLinearGradient(x0, 0, x1, 0); stops.forEach(([o, c]) => gr.addColorStop(o, c)); return gr; };
      const steel = [[0, '#20262c'], [0.28, '#b9c2ca'], [0.42, '#f1f4f6'], [0.62, '#76808a'], [1, '#161a1e']];
      // deadweight stack
      for (let j = 0; j < 3; j++) {
        const y = 52 + j * 34; g.fillStyle = cyl(612, 788, steel); g.fillRect(612, y, 176, 28);
        g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(612, y, 176, 2); g.fillStyle = 'rgba(0,0,0,.5)'; g.fillRect(612, y + 26, 176, 2);
      }
      // rod + collet
      g.fillStyle = cyl(676, 724, steel); g.fillRect(676, 150, 48, 70);
      g.fillStyle = cyl(626, 774, steel); g.beginPath(); g.moveTo(626, 220); g.lineTo(774, 220); g.lineTo(774, 330); g.lineTo(752, 356); g.lineTo(648, 356); g.lineTo(626, 330); g.closePath(); g.fill();
      g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(626, 268, 148, 5);
      g.fillStyle = '#1b2026'; g.beginPath(); g.arc(744, 296, 9, 0, 6.283); g.fill();
      // pin (friction material) with fibre speckle
      g.fillStyle = cyl(648, 752, [[0, '#0d1918'], [0.25, '#2c504d'], [0.42, '#5b8d88'], [0.62, '#284846'], [1, '#081110']]);
      g.fillRect(648, 356, 104, CY - 356);
      const S = k.rng(31);
      for (let i = 0; i < 260; i++) { const x = 650 + S() * 100, y = 360 + S() * (CY - 364), a = 0.15 + S() * 0.4;
        g.fillStyle = S() < 0.7 ? `rgba(200,215,214,${a * 0.5})` : `rgba(10,14,14,${a})`; g.fillRect(x, y, 1 + S() * 3, 1 + S() * 2); }
      g.fillStyle = '#132423'; g.beginPath(); g.ellipse(CX, CY, 52, 11, 0, 0, 6.283); g.fill();
      // contact line: specular
      const rg = g.createRadialGradient(CX, CY + 2, 0, CX, CY + 2, 90); rg.addColorStop(0, 'rgba(255,222,180,.55)'); rg.addColorStop(1, 'rgba(255,200,150,0)');
      g.fillStyle = rg; g.fillRect(CX - 100, CY - 60, 200, 120);
      g.strokeStyle = 'rgba(255,240,220,.9)'; g.lineWidth = 2; g.beginPath(); g.ellipse(CX, CY, 52, 11, 0, 0.1, Math.PI - 0.1); g.stroke();
      // load arrow
      g.strokeStyle = '#E7EDF2'; g.fillStyle = '#E7EDF2'; g.lineWidth = 4; g.beginPath(); g.moveTo(805, 40); g.lineTo(805, 128); g.stroke();
      g.beginPath(); g.moveTo(793, 120); g.lineTo(817, 120); g.lineTo(805, 142); g.closePath(); g.fill();
    });
    // flecks riding the wear track, debris leaving the contact
    const FR = k.rng(21), FL = Array.from({ length: 230 }, () => ({ th: FR() * 6.283, f: TRK - 0.034 + FR() * 0.068, len: 0.006 + FR() * 0.02, lt: FR() < 0.5, a: 0.25 + FR() * 0.5, w: 0.8 + FR() * 1.8 }));
    const DR = k.rng(64), DB = Array.from({ length: 80 }, () => ({ P: 1.1 + DR() * 1.5, ph: DR() * 3, vx: 120 + DR() * 520, vy: 60 + DR() * 280, land: CY + 6 + DR() * 70,
      s: 1.6 + DR() * DR() * 5, lt: DR() < 0.25, jx: (DR() - 0.5) * 70 }));
    const OM = 0.55;
    const fit = (c) => { Object.assign(c.style, { position: 'absolute', left: '0px', top: '0px', width: '1920px', height: '1080px' }); return c; };
    const TB = { x: 0, y: Math.floor(DCY - DRY * (TRK + 0.06)), x1: Math.min(1920, Math.ceil(DCX + DRX * (TRK + 0.06))), y1: Math.ceil(DCY + DRY * (TRK + 0.06)) };
    const DBB = { x: CX - 80, y: CY - 110, x1: 1920, y1: Math.min(1080, CY + 110) };
    const cvF = subCanvas(TB.x, TB.y, TB.x1 - TB.x, TB.y1 - TB.y), cF = cvF.getContext('2d');
    const cvD = subCanvas(DBB.x, DBB.y, DBB.x1 - DBB.x, DBB.y1 - DBB.y), cD = cvD.getContext('2d');
    wrap0.append(fit(back0), cvF, fit(front0), cvD);
    function draw0(t) {
      let c0 = cF;
      c0.setTransform(1, 0, 0, 1, 0, 0); c0.clearRect(0, 0, cvF.width, cvF.height); c0.setTransform(1, 0, 0, 1, -TB.x, -TB.y);
      c0.save(); c0.beginPath(); c0.ellipse(DCX, DCY, DRX, DRY, 0, 0, 6.283); c0.clip();
      for (const f of FL) {
        const th = f.th + OM * t, rx = DRX * f.f, ry = DRY * f.f;
        const x0 = DCX + rx * Math.cos(th), y0 = DCY + ry * Math.sin(th), x1 = DCX + rx * Math.cos(th - f.len), y1 = DCY + ry * Math.sin(th - f.len);
        c0.strokeStyle = f.lt ? `rgba(235,238,240,${f.a * 0.6})` : `rgba(16,12,10,${f.a})`; c0.lineWidth = f.w * (0.6 + 0.4 * (y0 - (DCY - DRY)) / (2 * DRY) + 0.4);
        c0.beginPath(); c0.moveTo(x0, y0); c0.lineTo(x1, y1); c0.stroke();
      }
      c0.restore();
      c0 = cD;
      c0.setTransform(1, 0, 0, 1, 0, 0); c0.clearRect(0, 0, cvD.width, cvD.height); c0.setTransform(1, 0, 0, 1, -DBB.x, -DBB.y);
      for (const d of DB) {
        const u = ((t + d.ph) % d.P + d.P) % d.P;
        const tl_ = (d.vy + Math.sqrt(d.vy * d.vy + 2 * 900 * (d.land - CY))) / 900;   // time to land
        let x, y;
        if (u < tl_) { x = CX + d.jx * 0.4 + d.vx * u; y = CY - d.vy * u + 450 * u * u; }
        else { x = CX + d.jx * 0.4 + d.vx * tl_ + 330 * (u - tl_); y = d.land; }
        const a = Math.min(1, u * 8) * (1 - Kit.smooth(d.P * 0.6, d.P, u));
        c0.fillStyle = d.lt ? `rgba(240,225,205,${a * 0.85})` : `rgba(28,24,22,${a})`;
        c0.fillRect(x, y, d.s, d.s * 0.8);
      }
    }
    const p0num = k.el('div', 'p0num', plates[0], `<div class="kick"><b>Zn–Fe pad</b> · wear vs. its copper pad</div><div class="big">0</div>`);
    const bigNum = p0num.querySelector('.big'), kick0 = p0num.querySelector('.kick');
    k.el('div', 'p0load', plates[0], '2 N<span>LOAD</span>');

    // ---------------------------------------------------------------- plate 1: small-sample tester
    k.svg(fix(`<svg viewBox="0 0 1920 1080"><defs>${DEFS(1)}
        <linearGradient id="zo1-wall" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#2a3440"/><stop offset="1" stop-color="#141a21"/></linearGradient>
        <radialGradient id="zo1-heat" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ff8a3a" stop-opacity=".55"/><stop offset="1" stop-color="#ff8a3a" stop-opacity="0"/></radialGradient></defs>
      <rect width="1920" height="1080" fill="url(#zo1-wall)"/>
      <g stroke="#fff" stroke-opacity=".045" stroke-width="2"><path d="M0 300H1920M480 0V860M1440 0V860"/></g>
      <rect y="860" width="1920" height="220" fill="#0d1115"/><rect y="852" width="1920" height="14" fill="#3b4654"/>
      <rect x="200" y="365" width="200" height="225" rx="16" fill="url(#zo-body)" stroke="#0b0e12" stroke-width="3"/>
      <g stroke="#0b0e12" stroke-opacity=".6" stroke-width="4"><path d="M230 392V560M262 392V560M294 392V560M326 392V560M358 392V560"/></g>
      <rect x="250" y="590" width="100" height="56" fill="#1a2027"/>
      <circle cx="670" cy="500" r="200" fill="url(#zo1-heat)"/>
      <path d="M520 655 A190 190 0 0 0 655 500" fill="none" stroke="#ff7a2a" stroke-width="30" stroke-opacity=".5" filter="url(#zo-glow)"/>
      <path d="M520 655 A190 190 0 0 0 655 500" fill="none" stroke="#ffb36b" stroke-width="10" stroke-dasharray="14 9"/>
      <g id="zo1-rot">
        <circle cx="470" cy="480" r="152" fill="url(#zo-disc)" stroke="#0b0e12" stroke-width="3"/>
        <circle cx="470" cy="480" r="118" fill="none" stroke="#4a3d33" stroke-opacity=".65" stroke-width="26"/>
        <circle cx="470" cy="480" r="131" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="1.5"/>
        <circle cx="470" cy="480" r="52" fill="#2a3038" stroke="#0b0e12" stroke-width="3"/>
        <g fill="#0f1317"><circle cx="500" cy="480" r="7"/><circle cx="440" cy="480" r="7"/><circle cx="470" cy="450" r="7"/><circle cx="470" cy="510" r="7"/><circle cx="470" cy="345" r="6"/><circle cx="470" cy="615" r="6"/></g>
      </g>
      <rect x="622" y="446" width="28" height="68" rx="3" fill="#1F8A84" stroke="#0b0e12" stroke-width="3"/>
      <rect x="650" y="469" width="100" height="22" fill="url(#zo-steelH)"/>
      <rect x="748" y="432" width="128" height="96" rx="12" fill="url(#zo-body)" stroke="#0b0e12" stroke-width="3"/>
      <path d="M862 528 C 870 600 830 610 820 660" fill="none" stroke="#0e1216" stroke-width="12"/>
      <rect x="150" y="640" width="740" height="214" rx="16" fill="url(#zo-body)" stroke="#0b0e12" stroke-width="3"/>
      <rect x="178" y="668" width="684" height="158" rx="10" fill="#1a2129"/>
      <circle cx="300" cy="747" r="58" fill="#EDE7DA" stroke="#8b96a2" stroke-width="8"/>
      <g stroke="#1E1B18" stroke-width="3">${Array.from({ length: 9 }, (_, i) => { const a = (-220 + i * 32.5) * Math.PI / 180; return `<path d="M${300 + 44 * Math.cos(a)} ${747 + 44 * Math.sin(a)}L${300 + 52 * Math.cos(a)} ${747 + 52 * Math.sin(a)}"/>`; }).join('')}</g>
      <path d="M300 747 L338 712" stroke="#C46A2E" stroke-width="5" stroke-linecap="round"/><circle cx="300" cy="747" r="7" fill="#1E1B18"/>
      <text x="300" y="790" text-anchor="middle" style="font:600 15px var(--mono);fill:#4A443D">MPa</text>
      <rect x="400" y="702" width="250" height="92" rx="8" fill="#0a1412" stroke="#2b3a37" stroke-width="3"/>
      <text x="525" y="766" text-anchor="middle" style="font:600 46px var(--mono);fill:#FF9A4D">350°C</text>
      <circle cx="730" cy="748" r="20" fill="#E8B04B" stroke="#0b0e12" stroke-width="3"/><circle cx="800" cy="748" r="20" fill="#5b6672" stroke="#0b0e12" stroke-width="3"/>
      ${polaroid('Pin-on-disc / ball-on-disc', 'small pin or ball on a disc · 2 N at about 21 °C; up to 400 °C', 3)}
    </svg>`, 1), plates[1]);

    // ---------------------------------------------------------------- plate 2: Chase test (SAE J661)
    k.svg(fix(`<svg viewBox="0 0 1920 1080"><defs>${DEFS(2)}
        <linearGradient id="zo2-wall" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#33291f"/><stop offset="1" stop-color="#17120e"/></linearGradient>
        <radialGradient id="zo2-heat" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ff7a2a" stop-opacity=".5"/><stop offset=".6" stop-color="#ff7a2a" stop-opacity=".12"/><stop offset="1" stop-color="#ff7a2a" stop-opacity="0"/></radialGradient></defs>
      <rect width="1920" height="1080" fill="url(#zo2-wall)"/>
      <g stroke="#fff" stroke-opacity=".04" stroke-width="2"><path d="M0 250H1920M640 0V860"/></g>
      <rect y="860" width="1920" height="220" fill="#100c09"/><rect y="852" width="1920" height="14" fill="#4b3f33"/>
      <rect x="292" y="176" width="32" height="588" fill="url(#zo-steelV)"/><rect x="636" y="176" width="32" height="588" fill="url(#zo-steelV)"/>
      <rect x="270" y="160" width="420" height="32" rx="6" fill="url(#zo-steelH)" stroke="#0b0e12" stroke-width="2"/>
      <circle cx="480" cy="530" r="330" fill="url(#zo2-heat)"/>
      <circle cx="480" cy="530" r="222" fill="url(#zo-disc)" stroke="#0b0e12" stroke-width="3"/>
      <circle cx="480" cy="530" r="178" fill="#140e0a" stroke="#0b0e12" stroke-width="3"/>
      <circle cx="480" cy="530" r="142" fill="none" stroke="#ff6a1f" stroke-width="44" stroke-opacity=".5" filter="url(#zo-glow)"/>
      <circle cx="480" cy="530" r="142" fill="none" stroke="#ffb36b" stroke-width="9" stroke-dasharray="20 11"/>
      <g id="zo2-rot"><circle cx="480" cy="530" r="56" fill="#2a3038" stroke="#0b0e12" stroke-width="3"/>
        <g fill="#0f1317"><circle cx="512" cy="530" r="8"/><circle cx="448" cy="530" r="8"/><circle cx="480" cy="498" r="8"/><circle cx="480" cy="562" r="8"/></g>
        <path d="M480 352V372M480 688V708M302 530H322M638 530H658" stroke="#2a3038" stroke-width="6"/></g>
      <path d="M380 752 L580 752 L640 856 L320 856 Z" fill="url(#zo-body)" stroke="#0b0e12" stroke-width="3"/>
      <rect x="448" y="192" width="64" height="44" rx="8" fill="url(#zo-body)" stroke="#0b0e12" stroke-width="3"/>
      <rect x="470" y="234" width="20" height="26" fill="url(#zo-steelV)"/>
      <rect x="446" y="258" width="68" height="16" rx="3" fill="url(#zo-steelH)"/>
      <rect x="462" y="274" width="36" height="34" rx="2" fill="#1F8A84" stroke="#0b0e12" stroke-width="3"/>
      <g stroke="#E9DDC4" stroke-width="2"><path d="M462 318V332M498 318V332M462 325H498"/></g>
      <text class="lbl" x="512" y="300">25 mm</text>
      <rect x="150" y="840" width="740" height="16" rx="4" fill="#2c241d"/>
      ${polaroid('Small-sample tester', '0.98 MPa · 100–350 °C', 3)}
    </svg>`, 2), plates[2]);

    // ---------------------------------------------------------------- plate 3: full-scale dynamometer (complete brake)
    k.svg(fix(`<svg viewBox="0 0 1920 1080"><defs>${DEFS(3)}
        <linearGradient id="zo3-wall" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#1c2635"/><stop offset="1" stop-color="#0d121a"/></linearGradient></defs>
      <rect width="1920" height="1080" fill="url(#zo3-wall)"/>
      <g stroke="#fff" stroke-opacity=".035" stroke-width="2"><path d="M0 360H1920M0 380H1920M900 0V880M1500 0V880"/></g>
      <rect y="880" width="1920" height="200" fill="#0a0e14"/><rect y="874" width="1920" height="10" fill="#2d3a4c"/>
      <g stroke="#fff" stroke-opacity=".05" stroke-width="2"><path d="M0 940H1920M0 1010H1920M300 884L120 1080M700 884L640 1080M1100 884L1160 1080"/></g>
      <rect x="-80" y="430" width="300" height="400" rx="40" fill="url(#zo-body)" stroke="#0b0e12" stroke-width="3"/>
      <g stroke="#0b0e12" stroke-opacity=".55" stroke-width="5"><path d="M-20 460V800M20 460V800M60 460V800M100 460V800M140 460V800M180 460V800"/></g>
      <rect x="-30" y="830" width="230" height="46" fill="#151b23"/>
      <rect x="220" y="625" width="130" height="30" fill="url(#zo-steelH)"/>
      <rect x="250" y="480" width="34" height="320" rx="8" fill="url(#zo-steelV)" stroke="#0b0e12" stroke-width="2"/>
      <rect x="292" y="500" width="26" height="280" rx="7" fill="url(#zo-steelV)" stroke="#0b0e12" stroke-width="2"/>
      <rect x="845" y="430" width="44" height="450" fill="url(#zo-steelV)"/>
      <rect x="826" y="520" width="82" height="70" rx="8" fill="url(#zo-body)" stroke="#0b0e12" stroke-width="3"/>
    </svg>`, 3), plates[3]);
    const disc3 = k.el('img', '', plates[3]); disc3.src = k.img('disc.png');
    Object.assign(disc3.style, { left: '330px', top: '400px', width: '480px', height: '480px' });
    disc3.style.willChange = 'transform'; // spins every frame: own layer, no plate repaint
    const heat3 = k.el('div', 'heat3', plates[3]);
    Object.assign(heat3.style, { left: '330px', top: '400px', width: '480px', height: '480px' });
    const calA = (a, r) => [570 + r * Math.cos(a * Math.PI / 180), 640 + r * Math.sin(a * Math.PI / 180)];
    const [c1x, c1y] = calA(-78, 214), [c2x, c2y] = calA(-18, 214);
    const p3front = k.svg(fix(`<svg viewBox="0 0 1920 1080"><defs>${DEFS('3f')}</defs>
      <path d="M${c1x} ${c1y} A214 214 0 0 1 ${c2x} ${c2y}" fill="none" stroke="#0b0e12" stroke-width="92" stroke-linecap="round"/>
      <path d="M${c1x} ${c1y} A214 214 0 0 1 ${c2x} ${c2y}" fill="none" stroke="#323b46" stroke-width="84" stroke-linecap="round"/>
      <path d="M${calA(-74, 238)[0]} ${calA(-74, 238)[1]} A238 238 0 0 1 ${calA(-22, 238)[0]} ${calA(-22, 238)[1]}" fill="none" stroke="#6b7785" stroke-width="7" stroke-linecap="round"/>
      <g fill="#11161c"><circle cx="${calA(-66, 200)[0]}" cy="${calA(-66, 200)[1]}" r="10"/><circle cx="${calA(-30, 200)[0]}" cy="${calA(-30, 200)[1]}" r="10"/></g>
      <path d="M${calA(-18, 250)[0]} ${calA(-18, 250)[1]} L840 556" stroke="url(#zo-steelH)" stroke-width="18"/>
      <g id="zo3-pol">${polaroid('Chase test · SAE J661', '25 × 25 mm sample, heated drum · peak about 343 °C', 6)}</g>
    </svg>`, '3f'), plates[3]);
    const pol3 = p3front.querySelector('#zo3-pol');

    // ---------------------------------------------------------------- plate 4: the real car at night (outermost, bleeds)
    const win = []; { const W_ = k.rng(808); for (let i = 0; i < 70; i++) win.push(`<rect x="${Math.round(W_() * 1900)}" y="${Math.round(650 + W_() * 110)}" width="6" height="9" fill="#F0C27A" opacity="${(0.25 + W_() * 0.5).toFixed(2)}"/>`); }
    k.svg(fix(`<svg viewBox="0 0 1920 1080"><defs>${DEFS(4)}
        <linearGradient id="zo4-sky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#090d14"/><stop offset=".7" stop-color="#18202d"/><stop offset="1" stop-color="#262c36"/></linearGradient>
        <linearGradient id="zo4-body" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#5b6b7e"/><stop offset=".12" stop-color="#2f3b4a"/><stop offset=".6" stop-color="#1c242f"/><stop offset="1" stop-color="#0f141a"/></linearGradient>
        <linearGradient id="zo4-glass" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#6d8196"/><stop offset=".5" stop-color="#1d2733"/><stop offset="1" stop-color="#0c1117"/></linearGradient>
        <linearGradient id="zo4-beam" x1="0" x2="1"><stop offset="0" stop-color="#FFE6B8" stop-opacity=".35"/><stop offset="1" stop-color="#FFE6B8" stop-opacity="0"/></linearGradient>
        <clipPath id="zo4-rimclip"><circle r="64"/></clipPath></defs>
      <rect x="-1600" y="-1200" width="5200" height="3400" fill="url(#zo4-sky)"/>
      <rect x="-1600" y="760" width="5200" height="1500" fill="#0b0e13"/>
      <path d="M-1600 760 H0 V700 H60 V660 H140 V710 H220 V640 H300 V690 H380 V610 H470 V700 H560 V655 H650 V720 H760 V670 H840 V630 H930 V705 H1030 V660 H1120 V690 H1210 V620 H1300 V700 H1400 V650 H1490 V690 H1580 V640 H1680 V700 H1770 V665 H1860 V710 H1920 V690 H3600 V760 Z" fill="#0e131b"/>
      ${win.join('')}
      <rect x="-1600" y="760" width="5200" height="4" fill="#2a3240"/>
      <g stroke="#3a414b" stroke-width="8" stroke-dasharray="90 70"><path d="M-1600 960 H3600"/></g>
      <path class="beam" d="M890 700 L1920 640 L1920 900 L890 760 Z" fill="url(#zo4-beam)"/>
      <ellipse cx="510" cy="868" rx="430" ry="18" fill="#000" opacity=".6" filter="url(#zo-sh)"/>
      <path d="M130 788 L132 700 Q136 662 176 652 L300 640 Q362 562 430 550 L606 546 Q668 550 726 600 L766 640 Q866 652 894 694 L902 762 Q900 792 872 796 L832 796 A92 92 0 0 0 648 796 L382 796 A92 92 0 0 0 198 796 L152 796 Q130 796 130 788 Z" fill="url(#zo4-body)" stroke="#06080b" stroke-width="3"/>
      <path d="M318 640 Q372 572 436 562 L588 559 Q648 562 700 606 L726 634 Z" fill="url(#zo4-glass)" stroke="#06080b" stroke-width="3"/>
      <path d="M520 560 L516 636" stroke="#0f141a" stroke-width="10"/>
      <path d="M176 654 L300 642 L736 636 L766 641" fill="none" stroke="#9fb0c2" stroke-opacity=".55" stroke-width="2.5"/>
      <path d="M520 646 L520 780 M300 700 Q520 708 760 700" fill="none" stroke="#06080b" stroke-opacity=".7" stroke-width="2.5"/>
      <rect x="590" y="672" width="44" height="8" rx="4" fill="#8797a8" opacity=".7"/>
      <path d="M868 676 Q894 684 898 708 L872 704 Z" fill="#FFE6B8"/>
      <rect x="132" y="676" width="16" height="30" rx="4" fill="#B5302A"/>
      ${[290, 740].map((x) => `<g transform="translate(${x} 776)"><circle r="92" fill="#0a0c0f"/><circle r="88" fill="none" stroke="#1d2228" stroke-width="5"/>
        <image href="assets/img/disc.png" x="-62" y="-62" width="124" height="124" clip-path="url(#zo4-rimclip)" opacity=".9"/>
        <g fill="none" stroke="#b9c3cc" stroke-width="9">${[0, 72, 144, 216, 288].map((a) => `<path d="M0 0 L${(62 * Math.sin(a * Math.PI / 180)).toFixed(1)} ${(-62 * Math.cos(a * Math.PI / 180)).toFixed(1)}"/>`).join('')}</g>
        <circle r="64" fill="none" stroke="#c9d1d8" stroke-width="5"/><circle r="15" fill="#7d8791"/></g>`).join('')}
      ${polaroid('Full-scale dynamometer', 'complete brake, JASO C 406 · fade sections up to 550 °C', 4)}
    </svg>`, 4), plates[4]);
    const rot1 = plates[1].querySelector('#zo1-rot'), rot2 = plates[2].querySelector('#zo2-rot');

    // ---------------------------------------------------------------- screen-space UI
    const lens = k.el('div', 'lens', root);
    const ctr = k.el('div', 'ctr', root, '<b class="n1">0</b>studies<i>·</i><b class="n2">0</b><span class="tt">test types</span>');
    const n1 = ctr.querySelector('.n1'), n2 = ctr.querySelector('.n2'), tt = ctr.querySelector('.tt');
    const ui = k.el('div', 'ui', root);
    const mu = (m) => 800 - (m - 0.2) / 0.3 * 470;
    const X0 = 1200, XW = 620;
    const Tof = (u) => (u < 0.55 ? 40 + 310 * Kit.smooth(0, 0.55, u) : 350 - 230 * Kit.smooth(0.55, 1, u));
    const fadeOf = (u) => Math.pow(Kit.clamp((Tof(Math.max(0, u - 0.04)) - 150) / 200), 1.3);
    const muCu = (u) => 0.445 - 0.018 * fadeOf(u), muFree = (u) => 0.43 - 0.15 * fadeOf(u);
    const pathOf = (f) => Array.from({ length: 121 }, (_, i) => { const u = i / 120; return `${i ? 'L' : 'M'}${(X0 + u * XW).toFixed(1)} ${mu(f(u)).toFixed(1)}`; }).join('');
    const TY = (T) => 790 - T / 400 * 440;
    const gui = k.svg(`<svg viewBox="0 0 1920 1080"><defs>
        <linearGradient id="zo-tfill" x1="0" x2="0" y1="1" y2="0"><stop offset="0" stop-color="#C9441F"/><stop offset=".6" stop-color="#F0903F"/><stop offset="1" stop-color="#FFD089"/></linearGradient>
        <linearGradient id="zo-hband" x1="0" x2="1"><stop offset="0" stop-color="#F0903F" stop-opacity="0"/><stop offset=".55" stop-color="#F0903F" stop-opacity=".2"/><stop offset="1" stop-color="#46C2B8" stop-opacity=".05"/></linearGradient>
        <clipPath id="zo-lclip"><rect class="lclip" x="${X0 - 10}" y="300" width="0" height="560"/></clipPath>
        <filter id="zo-lglow" x="-10%" y="-30%" width="120%" height="160%"><feGaussianBlur stdDeviation="6"/></filter></defs>
      <g class="therm">
        <rect x="1036" y="326" width="48" height="490" rx="24" fill="#0b0f15" stroke="#D7DEE6" stroke-width="3"/>
        <circle cx="1060" cy="836" r="40" fill="#0b0f15" stroke="#D7DEE6" stroke-width="3"/>
        <circle cx="1060" cy="836" r="31" fill="url(#zo-tfill)"/>
        <rect class="tfill" x="1048" y="${TY(40)}" width="24" height="${840 - TY(40)}" rx="12" fill="url(#zo-tfill)"/>
        <g stroke="#D7DEE6" stroke-width="2">${[0, 100, 200, 300, 400].map((T) => `<path d="M1090 ${TY(T)}H1106"/>`).join('')}</g>
        <g class="lbl" style="font-size:16px">${[0, 100, 200, 300, 400].map((T) => `<text x="1112" y="${TY(T) + 6}">${T}</text>`).join('')}</g>
        <text class="tread" x="1060" y="300" text-anchor="middle" style="font:600 34px var(--mono);fill:#FFD089">40 °C</text>
      </g>
      <g class="chart">
        <rect x="${X0}" y="330" width="${XW}" height="470" fill="url(#zo-hband)"/>
        <path class="axis" d="M${X0} 330 V800 H${X0 + XW}" fill="none" stroke="#D7DEE6" stroke-width="2.5"/>
        <text x="${X0 + 14}" y="358" style="font:italic 600 40px var(--display);fill:#EDE6DA">μ</text>
        <text class="lbl" x="${X0 + 20}" y="838">heating →</text>
        <text class="lbl" x="${X0 + XW}" y="838" text-anchor="end">cooling →</text>
        <text x="${X0 + XW}" y="318" text-anchor="end" style="font:italic 400 21px var(--text);fill:#9AA5B2">schematic</text>
        <g clip-path="url(#zo-lclip)">
          <path d="${pathOf(muFree)}" fill="none" stroke="#46C2B8" stroke-width="16" stroke-opacity=".3" filter="url(#zo-lglow)"/>
          <path d="${pathOf(muFree)}" fill="none" stroke="#46C2B8" stroke-width="6" stroke-linecap="round"/>
          <path d="${pathOf(muCu)}" fill="none" stroke="#F0903F" stroke-width="16" stroke-opacity=".3" filter="url(#zo-lglow)"/>
          <path d="${pathOf(muCu)}" fill="none" stroke="#F0903F" stroke-width="6" stroke-linecap="round"/>
        </g>
        <circle class="dcu" r="9" fill="#F0903F" stroke="#0b0f15" stroke-width="3"/>
        <circle class="dfr" r="9" fill="#46C2B8" stroke="#0b0f15" stroke-width="3"/>
        <text class="lcu" x="${X0 + 16}" y="${mu(0.445) - 18}" style="font:600 24px var(--text);fill:#F0903F">copper</text>
        <text class="lfr" x="${X0 + 16}" y="${mu(0.43) + 40}" style="font:600 24px var(--text);fill:#46C2B8">copper-free</text>
        <g class="afade"><path d="M${X0 + 0.58 * XW} ${mu(0.28) + 22} v58" stroke="#46C2B8" stroke-width="3"/><path d="M${X0 + 0.58 * XW - 9} ${mu(0.28) + 34} l9 -14 l9 14" fill="none" stroke="#46C2B8" stroke-width="3"/>
          <text x="${X0 + 0.58 * XW}" y="${mu(0.28) + 112}" text-anchor="middle" style="font:italic 600 34px var(--display);fill:#46C2B8">fade</text></g>
        <g class="arec"><text x="${X0 + 0.9 * XW}" y="${mu(0.37) + 58}" text-anchor="middle" style="font:italic 600 34px var(--display);fill:#46C2B8">recovery</text></g>
      </g>
    </svg>`, ui);
    const therm = gui.querySelector('.therm'), chart = gui.querySelector('.chart'), tfill = gui.querySelector('.tfill'), tread = gui.querySelector('.tread');
    const lclip = gui.querySelector('.lclip'), dcu = gui.querySelector('.dcu'), dfr = gui.querySelector('.dfr');
    const afade = gui.querySelector('.afade'), arec = gui.querySelector('.arec'), lcu = gui.querySelector('.lcu'), lfr = gui.querySelector('.lfr');
    const HL = Kit.headline(k, ui, 'At full scale, copper won fade<br>{cu}*3 out of 3.*{/}', { x: 110, y: 52, size: 66, width: 1100, cls: 'light' });
    const badges = k.el('div', 'badges', ui, ['Mahale 2019', 'Bhatt 2021', 'Kalel 2021'].map((s) => `<div class="badge"><i>Cu</i>${s}</div>`).join(''));
    const foot = k.el('div', 'foot', ui, 'One small-sample study found <b>the opposite</b>.');

    // ---------------------------------------------------------------- state + paint (pure function of tl state + ambient time)
    const cam = { z: -0.16, inner: 1 }, heat = { u: 0 };
    let AT = 0, lastZ = null, moving = false, still = 0;
    // Performance: while the camera moves, plates are promoted to GPU layers (will-change) so the browser only
    // re-composites them instead of re-rasterising their SVG (blur filters) at every new scale; when the camera
    // rests, the hint is dropped so they re-raster once, crisp. Small (far-away) plates skip per-frame redraws.
    const scaleOf = (i) => Math.pow(R, i - cam.z);
    function paint() {
      const z = cam.z;
      const mv = lastZ !== null && Math.abs(z - lastZ) > 1e-4;
      still = mv ? 0 : still + 1;
      const want = mv || (moving && still < 3);
      if (want !== moving && !Deck.RENDER) { moving = want; plates.forEach((p) => { p.style.willChange = moving ? 'transform' : 'auto'; }); }
      lastZ = z;
      for (let i = 0; i < 5; i++) {
        const p = plates[i], s = scaleOf(i);
        const vis = s > 0.0035 && i <= z + 1.0001;
        p.style.display = vis ? '' : 'none';
        if (!vis) continue;
        const th = AL * (z - i), a = s * Math.cos(th), b = s * Math.sin(th);
        p.style.transform = `matrix(${a},${b},${-b},${a},${PX - (a * PX - b * PY)},${PY - (b * PX + a * PY)})`;
        if (i < 3) p.style.opacity = cam.inner;
      }
      pol3.style.opacity = cam.inner;
      const big = (i) => plates[i].style.display !== 'none' && (Deck.RENDER || scaleOf(i) > 0.22);
      if (big(0) && cam.inner > 0) draw0(AT);
      if (big(1) || Deck.RENDER) rot1.setAttribute('transform', `rotate(${(AT * 70) % 360} 470 480)`);
      if (big(2) || Deck.RENDER) rot2.setAttribute('transform', `rotate(${(AT * 40) % 360} 480 530)`);
      disc3.style.transform = `rotate(${(AT * 55) % 360}deg)`;
      // counter follows the level the camera has reached
      const lv = Kit.clamp(Math.floor(z + 0.12), 0, 4);
      n1.textContent = [0, 3, 6, 12, 16][lv]; n2.textContent = lv; tt.textContent = lv === 1 ? 'test type' : 'test types';
      // heat chart
      const u = heat.u, T = Tof(u);
      tfill.setAttribute('y', TY(T)); tfill.setAttribute('height', 840 - TY(T));
      tread.textContent = (T > 345 ? '≈ 350' : Math.round(T / 5) * 5) + ' °C';
      lclip.setAttribute('width', u * XW + 10);
      dcu.setAttribute('cx', X0 + u * XW); dcu.setAttribute('cy', mu(muCu(u)));
      dfr.setAttribute('cx', X0 + u * XW); dfr.setAttribute('cy', mu(muFree(u)));
      const dv = u > 0.002 && u < 0.998 ? 1 : 0; dcu.style.opacity = dv; dfr.style.opacity = dv;
      heat3.style.opacity = Kit.clamp((T - 60) / 290) * 0.95;
    }
    tl.eventCallback('onUpdate', paint);

    // ---------------------------------------------------------------- b0: iris opens on a macro shot, the number slams in
    gsap.set(world, { clipPath: 'circle(0px at 960px 540px)', filter: 'blur(16px)' });
    gsap.set(lens, { scale: 0 });
    gsap.set([ctr, therm, chart, badges.children, foot], { autoAlpha: 0 });
    gsap.set(HL.words, { yPercent: 115 });
    gsap.set([afade, arec], { autoAlpha: 0 });
    tl.to(world, { clipPath: 'circle(1200px at 960px 540px)', duration: 1.35, ease: 'expo.inOut' }, 0);
    tl.to(lens, { scale: 1, duration: 1.35, ease: 'expo.inOut' }, 0);
    tl.set(lens, { autoAlpha: 0 }, 1.36);
    tl.set(world, { clipPath: 'none' }, 1.4);
    tl.to(world, { filter: 'blur(0px)', duration: 1.3, ease: 'power2.out' }, 0.35);
    tl.set(world, { filter: 'none' }, 1.7);
    tl.to(cam, { z: 0, duration: 3.0, ease: 'power2.out' }, 0);
    tl.call(k.sfx('whoosh', { gain: 0.6, rate: 0.8 }), null, 0.05);
    tl.call(k.sfx('hum', { gain: 0.35 }), null, 0.6);
    tl.from(kick0, { autoAlpha: 0, x: -30, duration: 0.7, ease: 'power3.out' }, 1.0);
    Kit.count(tl, bigNum, 0, 27, 1.25, 1.1, (v) => (v < 0.5 ? '0' : '−' + Math.round(v)) + '\u202F%', 'power3.in');
    tl.fromTo(bigNum, { scale: 0.86, transformOrigin: '0% 80%' }, { scale: 1, duration: 0.6, ease: 'back.out(2.2)' }, 2.35);
    tl.call(k.sfx('slam', { gain: 0.8 }), null, 2.35);
    Kit.shake(tl, plates[0].querySelector('.p0num'), 2.35, 10, 0.4, 7);
    tl.call(k.source('Öztürk et al., 2026'), null, 2.35);
    tl.addLabel('b0', 3.0);

    // ---------------------------------------------------------------- b1: Droste pull-back through four test scales
    let t = 3.0;
    tl.call(k.source(''), null, t);
    tl.to(cam, { z: -0.07, duration: 0.45, ease: 'power2.out' }, t);                      // anticipation: lean in
    tl.to(bigNum, { autoAlpha: 0, y: -20, duration: 0.6, ease: 'power2.in' }, t + 0.35);  // the lab number fades as we leave
    tl.to(kick0, { autoAlpha: 0, duration: 0.5, ease: 'power2.in' }, t + 0.35);
    const legs = [[t + 0.45, 1, 1.8], [t + 3.7, 2, 1.45], [t + 6.65, 3, 1.45], [t + 9.6, 4, 1.9]];
    legs.forEach(([at, z, d], j) => {
      tl.to(cam, { z, duration: d, ease: j === 3 ? 'power3.inOut' : 'power2.inOut' }, at);
      tl.call(k.sfx('whoosh', { gain: 0.55, rate: 0.85 + j * 0.08 }), null, at + 0.1);
      tl.fromTo(ctr.querySelectorAll('b'), { scale: 1.35 }, { scale: 1, duration: 0.6, ease: 'back.out(2)', immediateRender: false }, at + d * 0.72);
      tl.call(k.sfx(j === 3 ? 'pop' : 'tick', { gain: 0.6 }), null, at + d * 0.72);
    });
    tl.to(ctr, { autoAlpha: 1, duration: 0.6, ease: 'power2.out' }, t + 1.6);
    // the real thing: headlights come on as the camera arrives at the car
    const beam = plates[4].querySelector('.beam');
    tl.fromTo(beam, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: 'steps(3)' }, t + 9.6 + 1.6);
    tl.call(k.sfx('click', { gain: 0.6 }), null, t + 9.6 + 1.6);
    tl.call(k.source('Figure 3 · 16 studies of Table 1'), null, t + 1.8);
    tl.addLabel('b1', t + 9.6 + 1.9 + 0.7);

    // ---------------------------------------------------------------- b2: heat — fade and recovery; copper wins 3/3 at full scale
    t = tl.labels.b1;
    tl.call(k.source(''), null, t);
    tl.to(ctr, { autoAlpha: 0, duration: 0.4, ease: 'power2.in' }, t);
    tl.to(cam, { z: 3, duration: 1.4, ease: 'power2.inOut' }, t);
    tl.call(k.sfx('whoosh', { gain: 0.6, rate: 1.15 }), null, t + 0.05);
    tl.to(cam, { inner: 0, duration: 0.7, ease: 'power2.in' }, t + 0.55);
    tl.fromTo(therm, { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power3.out' }, t + 1.2);
    tl.fromTo(chart, { autoAlpha: 0, x: 40 }, { autoAlpha: 1, x: 0, duration: 0.8, ease: 'power3.out' }, t + 1.35);
    tl.fromTo([lcu, lfr], { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5, stagger: 0.1 }, t + 1.9);
    const H0 = t + 2.1, HD = 4.2;
    tl.fromTo(heat, { u: 0 }, { u: 1, duration: HD, ease: 'none' }, H0);
    tl.call(k.sfx('rise', { gain: 0.5 }), null, H0);
    tl.fromTo(afade, { autoAlpha: 0, y: -16 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: 'back.out(2)' }, H0 + HD * 0.5);
    tl.call(k.sfx('drop', { gain: 0.5 }), null, H0 + HD * 0.5);
    tl.fromTo(arec, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: 'back.out(2)' }, H0 + HD * 0.9);
    tl.call(k.sfx('shimmer', { gain: 0.4 }), null, H0 + HD * 0.9);
    const HT = H0 + HD + 0.2;
    Kit.rise(tl, HL.words, HT, { dur: 1.0, stagger: 0.05 });
    tl.call(k.source('Mahale et al., 2019; Bhatt et al., 2021; Kalel et al., 2021'), null, HT);
    [...badges.children].forEach((b, i) => {
      tl.fromTo(b, { autoAlpha: 0, scale: 1.6 }, { autoAlpha: 1, scale: 1, duration: 0.45, ease: 'back.out(2.4)' }, HT + 0.8 + i * 0.28);
      tl.call(k.sfx('stamp', { gain: 0.55, rate: 1 + i * 0.06 }), null, HT + 0.8 + i * 0.28);
    });
    tl.fromTo(foot, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power3.out' }, HT + 1.9);
    tl.call(k.source('Mahale et al., 2019; Bhatt et al., 2021; Kalel et al., 2021 · opposite: Tian et al., 2026'), null, HT + 1.9);
    tl.addLabel('b2', HT + 2.7);

    paint();
    return { tl, ambient(at) { AT = at; paint(); } };
  },
});
