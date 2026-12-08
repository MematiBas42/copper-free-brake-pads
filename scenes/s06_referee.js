/* S6 — A new referee. We fly through the glow of a red-hot disc into the night; a whistle, and a red-bordered
   referee card reads EURO 7. The limit rolls on an odometer (7 → 3 mg/km) beside a lit cloud of brake particles.
   Surprise: a shiny COPPER-FREE trophy cracks — the new rule counts particles, not copper. */
Deck.scene({
  id: 'referee', title: 'A new referee', speaker: 'Furkan', music: 'act3', hud: 'light',
  holds: [8, 15, 12],
  notes: [
    'Now there is a new referee on the pitch: Euro 7, Regulation (EU) 2024/1257. It is the first regulation that limits particles from brakes.',
    'For passenger cars and light vans, the brake PM10 limit is 7 milligrams per kilometre per vehicle — or 3 for pure electric cars — up to the end of 2029. From January 2035 it is 3 milligrams per kilometre for all powertrains. For scale, an interlaboratory study with 16 test facilities measured 2.2 to 9.5 milligrams per kilometre for a single disc brake, and brake particles peak at about 2 to 5 micrometres.',
    'And here is the twist: copper-free does not mean low-emitting. Commercial copper-free pads were not lower-emitting than copper-containing ones; in one pin-on-disc study, two copper-free pads sold in Europe released more particles, by number and by PM10 mass, than a copper-containing pad. The new rule counts particles, not copper.',
  ],
  build(root, k) {
    const { gsap } = k;
    const tl = gsap.timeline({ paused: true });
    const css = k.el('style', '', root);
    css.textContent = `
      .s-referee .bg { inset: 0; background: radial-gradient(ellipse 80% 70% at 72% 30%, #1d2740 0%, #0d1320 48%, #05070b 100%); }
      .s-referee .lay { inset: 0; pointer-events: none; }
      .s-referee .lay > * { position: absolute; }
      .s-referee .glow { inset: 0; background: radial-gradient(circle at 50% 50%, #FFF6E2 0%, #FFD08A 18%, #FF8A3A 38%, #D7352B 62%, #5A0E0C 84%, #1a0606 100%); }
      .s-referee .pdisc, .s-referee .pheat { left: 680px; top: 260px; width: 560px; height: 560px; }
      .s-referee .pheat { border-radius: 50%; mix-blend-mode: screen;
        background: radial-gradient(circle closest-side, rgba(255,120,40,.25) 40%, rgba(255,90,20,.45) 58%, rgba(255,150,50,1) 74%, rgba(255,220,140,.95) 86%, rgba(255,90,20,.4) 97%, transparent 100%);
        -webkit-mask: url(assets/img/disc.png) center/100% 100%; mask: url(assets/img/disc.png) center/100% 100%; }
      .s-referee .float { left: 0; top: 0; width: 1920px; height: 1080px; }
      .s-referee .card { left: 740px; top: 140px; width: 440px; height: 610px; border-radius: 28px; background: #FBF6EC;
        border: 18px solid #D7352B; box-shadow: 0 40px 90px rgba(0,0,0,.65), 0 0 140px rgba(215,53,43,.38); text-align: center; color: #1E1B18;
        backface-visibility: hidden; }
      .s-referee .card::before { content: ''; position: absolute; inset: 10px; border: 2px solid rgba(215,53,43,.5); border-radius: 12px; }
      .s-referee .card::after { content: ''; position: absolute; inset: 0; border-radius: 10px;
        background: linear-gradient(115deg, rgba(255,255,255,0) 30%, rgba(255,255,255,.55) 45%, rgba(255,255,255,0) 60%); background-size: 300% 100%; background-position: var(--gl, 120%) 0; mix-blend-mode: soft-light; }
      .s-referee .card .ck { margin-top: 46px; font: 600 20px/1 var(--mono); letter-spacing: .34em; color: #B42A21; }
      .s-referee .card .ce { margin-top: 34px; font: 700 112px/1 var(--display); font-variation-settings: 'opsz' 144; letter-spacing: -.02em; }
      .s-referee .card .c7 { margin-top: -6px; font: 800 270px/.86 var(--display); font-variation-settings: 'opsz' 144, 'SOFT' 0; color: #D7352B; letter-spacing: -.04em; }
      .s-referee .card .cr { margin-top: 18px; font: 500 18px/1 var(--mono); color: #4A443D; letter-spacing: .04em; }
      .s-referee .kick { left: 140px; top: 330px; font: 600 22px/1 var(--mono); letter-spacing: .2em; color: #FF7A6E; text-transform: uppercase; }
      .s-referee .odo { left: 140px; top: 380px; width: 236px; height: 290px; border-radius: 20px; overflow: hidden; background: #06080c;
        box-shadow: 0 0 0 6px #273041, 0 0 0 8px #0b0e14, 0 24px 60px rgba(0,0,0,.6), inset 0 0 30px rgba(0,0,0,.9); }
      .s-referee .drum { position: absolute; left: 0; top: 0; width: 100%; }
      .s-referee .drum div { height: 290px; display: grid; place-items: center; font: 700 270px/1 var(--display); font-variation-settings: 'opsz' 144;
        color: #F25446; text-shadow: 0 0 40px rgba(242,84,70,.45); font-variant-numeric: tabular-nums; }
      .s-referee .odo .shade { position: absolute; inset: 0; background: linear-gradient(#000 0%, rgba(0,0,0,0) 26%, rgba(0,0,0,0) 74%, #000 100%); }
      .s-referee .odo .glass { position: absolute; inset: 0; background: linear-gradient(170deg, rgba(255,255,255,.12) 0%, rgba(255,255,255,0) 40%); }
      .s-referee .unit { left: 412px; top: 486px; font: 600 92px/1 var(--display); color: #FFF8EE; letter-spacing: -.01em; }
      .s-referee .unitsub { left: 416px; top: 594px; font: 500 26px/1 var(--text); color: #AEB8C5; }
      .s-referee .pills { left: 140px; top: 716px; display: flex; gap: 16px; }
      .s-referee .pill { position: relative; padding: 13px 24px; border-radius: 99px; border: 2px solid #4a5568; font: 600 25px/1 var(--text); color: #C9D1DB; overflow: hidden; }
      .s-referee .pill .on { position: absolute; inset: 0; background: #D7352B; opacity: 0; }
      .s-referee .pill span { position: relative; }
      .s-referee .ev { left: 142px; top: 790px; font: 400 27px/1 var(--text); color: #C9D1DB; }
      .s-referee .ev b { color: #FFF8EE; font-weight: 600; }
      .s-referee .meas { left: 140px; top: 862px; padding: 12px 18px; border-left: 4px solid #8E9BA8; background: rgba(255,255,255,.05);
        font: 500 24px/1 var(--mono); color: #DDE3EA; }
      .s-referee .meas b { color: #FFF8EE; }
      .s-referee .sub { left: 140px; top: 600px; width: 900px; font: 400 34px/1.3 var(--text); color: #C9D1DB; }
      .s-referee .sub b { color: var(--free-hi); font-weight: 600; }
      .s-referee .headline .limit { color: #FF5A4E; }
      .s-referee canvas.fx { pointer-events: none; }
    `;

    // ---------------------------------------------------------------- night set
    const bg = k.el('div', 'bg', root);
    const set = k.svg(`<svg viewBox="0 0 1920 1080"><defs>
        <linearGradient id="rf-hor" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#D7352B" stop-opacity="0"/><stop offset=".7" stop-color="#D7352B" stop-opacity=".16"/><stop offset="1" stop-color="#D7352B" stop-opacity="0"/></linearGradient>
        <linearGradient id="rf-cone" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#FFF3DC" stop-opacity=".22"/><stop offset=".75" stop-color="#FFF3DC" stop-opacity=".05"/><stop offset="1" stop-color="#FFF3DC" stop-opacity="0"/></linearGradient>
        <filter id="rf-bok" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9"/></filter>
        <filter id="rf-soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="22"/></filter></defs>
      <rect x="0" y="780" width="1920" height="140" fill="url(#rf-hor)"/>
      <g class="cone"><path d="M1370 -20 L1480 -20 L1790 980 L1060 980 Z" fill="url(#rf-cone)" filter="url(#rf-soft)"/>
        <ellipse cx="1425" cy="985" rx="380" ry="26" fill="#FFF3DC" opacity=".08" filter="url(#rf-soft)"/></g>
      <g filter="url(#rf-bok)">${(() => { const B = k.rng(606); let s = ''; for (let i = 0; i < 18; i++) { const x = B() * 1920, y = 880 + B() * 60, r = 6 + B() * 16, red = B() < 0.7;
        s += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(1)}" fill="${red ? '#E0392E' : '#F3C27A'}" opacity="${(0.25 + B() * 0.45).toFixed(2)}"/>`; } return s; })()}</g>
      <path d="M0 1080 V930 H70 V880 H150 V905 H210 V850 H300 V915 H380 V870 H430 V820 H470 V870 H560 V900 H640 V860 H730 V920 H820 V880 H880 V835 H930 V890 H1030 V910 H1110 V860 H1190 V900 H1290 V870 H1350 V925 H1500 V890 H1590 V845 H1640 V895 H1740 V875 H1830 V910 H1920 V1080 Z" fill="#05070b"/>
      <g class="air">${[[455, 816], [905, 831], [1615, 841], [235, 846]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#FF4A3D"/>`).join('')}</g>
    </svg>`, root);
    const cone = set.querySelector('.cone'), airs = [...set.querySelectorAll('.air circle')];
    const cloud = k.canvas(root); const cx = cloud.getContext('2d');

    // ---------------------------------------------------------------- b1 elements: the limit
    const b1 = k.el('div', 'lay', root);
    const kick = k.el('div', 'kick', b1, 'Brake PM10 limit · per vehicle');
    const odo = k.el('div', 'odo', b1, `<div class="drum">${Array.from({ length: 10 }, (_, i) => `<div>${i}</div>`).join('')}</div><div class="shade"></div><div class="glass"></div>`);
    const drum = odo.querySelector('.drum');
    const unit = k.el('div', 'unit', b1, 'mg/km');
    const unitsub = k.el('div', 'unitsub', b1, 'PM10 from brakes');
    const pills = k.el('div', 'pills', b1, '<div class="pill"><i class="on"></i><span>until 2029</span></div><div class="pill"><i class="on"></i><span>from 2035 · all cars</span></div>');
    const [p1, p2] = [...pills.children], on1 = p1.querySelector('.on'), on2 = p2.querySelector('.on');
    const ev = k.el('div', 'ev', b1, 'Pure electric: <b>3 mg/km</b> already');
    const meas = k.el('div', 'meas', b1, 'Measured: <b>2.2–9.5 mg/km</b> per disc brake');
    const lab = k.svg(`<svg viewBox="0 0 1920 1080">
      <path d="M1560 300 L1500 330 L1470 410" fill="none" stroke="#C9D1DB" stroke-width="2"/><circle cx="1470" cy="410" r="5" fill="#C9D1DB"/>
      <text x="1572" y="282" style="font:600 30px var(--text);fill:#FFF8EE">brake PM10</text>
      <text x="1572" y="320" style="font:400 24px var(--text);fill:#AEB8C5">size peak ≈ 2–5 µm</text></svg>`, root);

    // ---------------------------------------------------------------- b2: the trophy
    const crack = [[1440, 236], [1426, 296], [1452, 348], [1418, 410], [1447, 468], [1421, 528], [1439, 598], [1414, 676], [1433, 742], [1418, 806]];
    const cpts = crack.map((p) => p.join(' ')).join(' L');
    const trophy = k.svg(`<svg viewBox="0 0 1920 1080"><defs>
        <linearGradient id="rf-gold" x1="0" x2="1"><stop offset="0" stop-color="#6b4a14"/><stop offset=".22" stop-color="#d29a32"/><stop offset=".4" stop-color="#fff2c4"/><stop offset=".55" stop-color="#f0c766"/><stop offset=".8" stop-color="#9b6d22"/><stop offset="1" stop-color="#4f350d"/></linearGradient>
        <linearGradient id="rf-goldV" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fff0c0"/><stop offset="1" stop-color="#8a6020"/></linearGradient>
        <linearGradient id="rf-sweep" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
        <filter id="rf-cglow" x="-50%" y="-10%" width="200%" height="120%"><feGaussianBlur stdDeviation="5"/></filter>
        <g id="rf-trophy">
          <path d="M1272 300 C1170 296 1172 452 1316 478" fill="none" stroke="#5a3d10" stroke-width="26" stroke-linecap="round"/>
          <path d="M1272 300 C1170 296 1172 452 1316 478" fill="none" stroke="url(#rf-goldV)" stroke-width="18" stroke-linecap="round"/>
          <path d="M1578 300 C1680 296 1678 452 1534 478" fill="none" stroke="#5a3d10" stroke-width="26" stroke-linecap="round"/>
          <path d="M1578 300 C1680 296 1678 452 1534 478" fill="none" stroke="url(#rf-goldV)" stroke-width="18" stroke-linecap="round"/>
          <path d="M1262 258 H1588 C1588 420 1532 530 1456 562 L1394 562 C1318 530 1262 420 1262 258 Z" fill="url(#rf-gold)" stroke="#4a320c" stroke-width="3"/>
          <ellipse cx="1425" cy="258" rx="163" ry="26" fill="#3d2a0b" stroke="#f6dc94" stroke-width="5"/>
          <path d="M1310 300 C1312 400 1340 480 1380 530" fill="none" stroke="#fff8e0" stroke-width="10" stroke-linecap="round" opacity=".55"/>
          <path d="M1404 562 L1446 562 L1440 636 L1410 636 Z" fill="url(#rf-gold)"/>
          <ellipse cx="1425" cy="598" rx="32" ry="12" fill="url(#rf-gold)" stroke="#4a320c" stroke-width="2"/>
          <path d="M1350 636 H1500 L1516 690 H1334 Z" fill="url(#rf-gold)" stroke="#4a320c" stroke-width="3"/>
          <rect x="1296" y="690" width="258" height="116" rx="6" fill="#161c26" stroke="#2c3646" stroke-width="3"/>
          <rect x="1314" y="716" width="222" height="64" rx="4" fill="#1F8A84"/>
          <rect x="1314" y="716" width="222" height="6" rx="3" fill="#46C2B8" opacity=".7"/>
          <text x="1425" y="759" text-anchor="middle" style="font:700 27px var(--text);letter-spacing:.1em;fill:#F2FFFD">COPPER-FREE</text>
        </g>
        <clipPath id="rf-cl"><path d="M1100 150 L1440 150 L${cpts} L1418 840 L1100 840 Z"/></clipPath>
        <clipPath id="rf-cr"><path d="M1440 150 L1800 150 L1800 840 L1418 840 L${[...crack].reverse().map((p) => p.join(' ')).join(' L')} Z"/></clipPath>
        <clipPath id="rf-all"><use href="#rf-trophy"/></clipPath></defs>
      <ellipse class="tshadow" cx="1425" cy="812" rx="190" ry="16" fill="#000" opacity=".7" filter="url(#rf-cglow)"/>
      <g class="trise">
        <g class="whole"><use href="#rf-trophy"/></g>
        <g class="hl"><use href="#rf-trophy" clip-path="url(#rf-cl)"/></g>
        <g class="hr"><use href="#rf-trophy" clip-path="url(#rf-cr)"/></g>
        <g clip-path="url(#rf-all)"><rect class="sweep" x="1100" y="200" width="160" height="640" fill="url(#rf-sweep)" transform="skewX(-18)"/></g>
        <path class="cglow" d="M${cpts}" fill="none" stroke="#FFE3A8" stroke-width="12" opacity="0" filter="url(#rf-cglow)"/>
        <path class="crack" d="M${cpts}" fill="none" stroke="#120c04" stroke-width="5" stroke-linejoin="round"/>
      </g></svg>`, root);
    const whole = trophy.querySelector('.whole');
    const trise = trophy.querySelector('.trise'), hl = trophy.querySelector('.hl'), hr = trophy.querySelector('.hr');
    const sweep = trophy.querySelector('.sweep'), crackP = trophy.querySelector('.crack'), cglow = trophy.querySelector('.cglow'), tshadow = trophy.querySelector('.tshadow');
    const shards = k.canvas(root); const sx = shards.getContext('2d');
    const H2 = Kit.headline(k, root, 'The new rule counts {limit}particles{/}, not copper.', { x: 140, y: 330, size: 82, width: 1000, cls: 'light' });
    const sub = k.el('div', 'sub', root, 'Commercial <b>copper-free</b> pads were not lower-emitting.');

    // ---------------------------------------------------------------- card + portal (top)
    const flt = k.el('div', 'float lay', root);
    const card = k.el('div', 'card', flt, '<div class="ck">REFEREE</div><div class="ce">EURO</div><div class="c7">7</div><div class="cr">Regulation (EU) 2024/1257</div>');
    const H0 = Kit.headline(k, root, 'The first law that limits brake particles.', { x: 210, y: 800, size: 62, width: 1500, align: 'center', cls: 'light' });
    const glow = k.el('div', 'glow', root);
    const pdisc = k.el('img', 'pdisc', root); pdisc.src = k.img('disc.png');
    const pheat = k.el('div', 'pheat', root);

    // ---------------------------------------------------------------- particles (pure functions of time)
    const PR = k.rng(2024), P = Array.from({ length: 1500 }, () => {
      const g1 = (PR() + PR() + PR() - 1.5) / 1.5, g2 = (PR() + PR() + PR() - 1.5) / 1.5;
      const ln = Math.exp((PR() + PR() - 1) * 1.1);                 // log-normal-ish size
      return { hx: 1425 + g1 * 330, hy: 520 + g2 * 230, bx: PR() * 1920, by: PR() * 1080, r: 0.5 + 1.3 * ln, p: PR() * 6.283,
        w: 0.15 + PR() * 0.35, a: 0.25 + PR() * 0.6, red: PR() < 0.08, mix: PR() };
    });
    const st = { cloud: 0, haze: 0, shard: -1 };
    let AT = 0;
    const coneLit = (x, y) => { const c = 1425 + (y - 0) * 0.0, half = 55 + y * 0.36; return Kit.clamp(1 - (Math.abs(x - c) - half * 0.6) / (half * 0.7)); };
    const SR = k.rng(77), SH = Array.from({ length: 46 }, () => { const j = 1 + Math.floor(SR() * (crack.length - 2)); return { x: crack[j][0], y: crack[j][1],
      vx: (SR() - 0.4) * 320, vy: -120 - SR() * 260, s: 7 + SR() * 14, rot: SR() * 6, vr: (SR() - 0.5) * 14, gold: SR() < 0.8 }; });
    function paint() {
      const t = AT;
      cx.clearRect(0, 0, 1920, 1080);
      if (st.cloud > 0.001 || st.haze > 0.001) {
        if (st.cloud > 0.001) {     // soft scattered-light halo behind the cloud
          const hg = cx.createRadialGradient(1425, 520, 20, 1425, 520, 440);
          hg.addColorStop(0, `rgba(255,232,210,${0.13 * st.cloud})`); hg.addColorStop(0.6, `rgba(255,140,120,${0.04 * st.cloud})`); hg.addColorStop(1, 'rgba(0,0,0,0)');
          cx.fillStyle = hg; cx.fillRect(900, 60, 1060, 920);
        }
        cx.globalCompositeOperation = 'lighter';
        for (const q of P) {
          const m = Kit.clamp(st.cloud * 1.0) * (q.mix < 0.85 ? 1 : 0);
          const fx = 30 * Math.sin(t * q.w + q.p) + 14 * Math.sin(t * 0.37 + q.hy * 0.01), fy = 18 * Math.cos(t * q.w * 0.8 + q.p * 1.3);
          const bx = ((q.bx + t * 12 * q.w * 4) % 1980 + 1980) % 1980 - 30, by = q.by + 20 * Math.sin(t * 0.2 + q.p);
          const x = Kit.lerp(bx, q.hx + fx, m), y = Kit.lerp(by, q.hy + fy, m);
          const lit = 0.3 + 0.7 * coneLit(x, y);
          const a = q.a * lit * (st.haze * 0.45 + st.cloud * 0.75);
          if (a < 0.01) continue;
          cx.fillStyle = q.red ? `rgba(255,96,80,${a})` : `rgba(255,238,222,${a * 0.8})`;
          cx.beginPath(); cx.arc(x, y, q.r, 0, 6.283); cx.fill();
        }
        cx.globalCompositeOperation = 'source-over';
      }
      airs.forEach((c, i) => c.setAttribute('opacity', Math.sin(t * 2.2 + i * 1.7) > 0.55 ? 1 : 0.18));
      // shards
      sx.clearRect(0, 0, 1920, 1080);
      const s = st.shard;
      if (s > 0) for (const d of SH) {
        const x = d.x + d.vx * s, y = Math.min(806, d.y + d.vy * s + 0.5 * 1600 * s * s);
        const a = 1 - Kit.smooth(1.1, 1.6, s);
        if (a <= 0) continue;
        sx.save(); sx.translate(x, y); sx.rotate(d.rot + d.vr * s); sx.globalAlpha = a;
        sx.fillStyle = d.gold ? '#E9B85A' : '#1F8A84';
        sx.beginPath(); sx.moveTo(-d.s * 0.5, -d.s * 0.3); sx.lineTo(d.s * 0.6, -d.s * 0.1); sx.lineTo(-d.s * 0.1, d.s * 0.5); sx.closePath(); sx.fill();
        sx.restore();
      }
    }
    tl.eventCallback('onUpdate', paint);

    // ---------------------------------------------------------------- initial state
    gsap.set([bg, set, b1, lab, trophy, flt, H0.el], { autoAlpha: 0 });
    gsap.set([glow], { autoAlpha: 0, scale: 0.4 });
    gsap.set([pdisc, pheat], { scale: 0.35, autoAlpha: 0 });
    gsap.set(card, { autoAlpha: 0, transformPerspective: 1600, rotationY: -110 });
    gsap.set(H0.words, { yPercent: 115 }); gsap.set(H2.words, { yPercent: 115 });
    gsap.set([sub, kick, odo, unit, unitsub, pills, ev, meas], { autoAlpha: 0 });
    gsap.set(trise, { y: 520 });
    gsap.set([hl, hr], { autoAlpha: 0 });
    gsap.set(crackP, { strokeDasharray: 1200, strokeDashoffset: 1200 });

    // ---------------------------------------------------------------- b0: portal through the hot disc, whistle, card
    tl.to([pdisc, pheat], { autoAlpha: 1, duration: 0.25, ease: 'power1.out' }, 0);
    tl.fromTo(pheat, { opacity: 0.3 }, { opacity: 1, duration: 1.0, ease: 'power2.in', immediateRender: false }, 0.15);
    tl.to([pdisc, pheat], { scale: 6, duration: 1.75, ease: 'power3.in' }, 0);
    tl.to([pdisc, pheat], { rotation: 540, duration: 1.75, ease: 'power2.in' }, 0);
    tl.to(glow, { autoAlpha: 1, scale: 1.5, duration: 0.8, ease: 'power2.in' }, 0.75);
    tl.set([bg, set, flt], { autoAlpha: 1 }, 1.55);
    tl.set([pdisc, pheat], { autoAlpha: 0 }, 1.56);
    tl.to(glow, { autoAlpha: 0, scale: 3.2, duration: 1.0, ease: 'power2.out' }, 1.56);
    tl.to(st, { haze: 1, duration: 1.4, ease: 'power2.out' }, 1.6);
    tl.call(k.sfx('swell', { gain: 0.6 }), null, 0.05);
    tl.call(k.sfx('whoosh', { gain: 0.8, rate: 0.8 }), null, 1.3);
    tl.call(k.sfx('whistle', { gain: 0.9 }), null, 2.2);
    tl.to(card, { autoAlpha: 1, duration: 0.15 }, 2.3);
    tl.fromTo(card, { rotationY: -110, rotation: 9, scale: 0.72, y: 70 }, { rotationY: 0, rotation: -3, scale: 1, y: 0, duration: 1.15, ease: 'back.out(1.3)' }, 2.3);
    tl.fromTo(card, { '--gl': '120%' }, { '--gl': '-20%', duration: 0.9, ease: 'power2.inOut' }, 3.1);
    tl.call(k.sfx('flap', { gain: 0.6 }), null, 2.45);
    tl.set(H0.el, { autoAlpha: 1 }, 3.05);
    Kit.rise(tl, H0.words, 3.1, { dur: 1.0, stagger: 0.05 });
    tl.call(k.source('Regulation (EU) 2024/1257; Christou et al., 2025'), null, 3.1);
    tl.addLabel('b0', 4.2);

    // ---------------------------------------------------------------- b1: 7 mg/km → 3 mg/km, a lit particle cloud
    let t = 4.2;
    Kit.sink(tl, H0.words, t, { dur: 0.45 });
    tl.to(card, { x: 180 - 960, y: 196 - 445, scale: 0.34, rotation: -6, duration: 1.0, ease: 'power3.inOut' }, t);
    tl.call(k.sfx('whoosh', { gain: 0.5, rate: 1.2 }), null, t + 0.05);
    tl.set(b1, { autoAlpha: 1 }, t + 0.6);
    tl.fromTo(kick, { autoAlpha: 0, x: -24 }, { autoAlpha: 1, x: 0, duration: 0.6, ease: 'power3.out' }, t + 0.7);
    tl.fromTo([odo, unit], { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.12 }, t + 0.8);
    tl.fromTo(unitsub, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5 }, t + 1.2);
    tl.to(st, { cloud: 1, duration: 2.6, ease: 'power2.inOut' }, t + 0.5);
    const dr = { v: 0 };
    const setDrum = () => { drum.style.transform = `translateY(${-dr.v * 290}px)`; };
    setDrum();
    tl.to(dr, { v: 7, duration: 1.4, ease: 'power3.out', onUpdate: setDrum }, t + 1.0);
    [0, 0.15, 0.32, 0.52, 0.76, 1.05].forEach((d) => tl.call(k.sfx('tick', { gain: 0.45 }), null, t + 1.0 + d));
    tl.fromTo(pills, { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power3.out' }, t + 2.0);
    tl.to(on1, { opacity: 1, duration: 0.3 }, t + 2.3);
    tl.fromTo(ev, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power3.out' }, t + 2.6);
    const T2 = t + 3.6;
    tl.to(dr, { v: 3, duration: 1.1, ease: 'back.out(1.6)', onUpdate: setDrum }, T2);
    [0, 0.12, 0.26, 0.42].forEach((d) => tl.call(k.sfx('tick', { gain: 0.5, rate: 0.9 }), null, T2 + d));
    tl.to(on1, { opacity: 0, duration: 0.3 }, T2 + 0.3);
    tl.to(on2, { opacity: 1, duration: 0.3 }, T2 + 0.3);
    tl.to([p1], { color: '#8E9BA8', duration: 0.3 }, T2 + 0.3);
    tl.to(p2, { color: '#FFF8EE', duration: 0.3 }, T2 + 0.3);
    tl.to(p1, { color: '#FFF8EE', duration: 0.3 }, t + 2.3);
    tl.fromTo(meas, { autoAlpha: 0, x: -20 }, { autoAlpha: 1, x: 0, duration: 0.6, ease: 'power3.out' }, T2 + 1.2);
    tl.call(k.source('Regulation (EU) 2024/1257 · Grigoratos et al., 2023'), null, T2 + 1.2);
    tl.fromTo(lab, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 }, T2 + 1.6);
    tl.call(k.source('Regulation (EU) 2024/1257 · Grigoratos et al., 2023 · Christou et al., 2025'), null, T2 + 1.6);
    tl.addLabel('b1', T2 + 2.4);

    // ---------------------------------------------------------------- b2: the COPPER-FREE trophy cracks
    t = tl.labels.b1;
    tl.call(k.source(''), null, t);
    tl.to(b1, { autoAlpha: 0, x: -60, duration: 0.6, ease: 'power2.in' }, t);
    tl.to(lab, { autoAlpha: 0, duration: 0.4 }, t);
    tl.to(st, { cloud: 0.25, duration: 1.4, ease: 'power2.inOut' }, t);
    tl.set(trophy, { autoAlpha: 1 }, t + 0.3);
    tl.to(trise, { y: 0, duration: 1.2, ease: 'back.out(1.15)' }, t + 0.35);
    tl.fromTo(tshadow, { opacity: 0 }, { opacity: 0.7, duration: 0.8 }, t + 0.8);
    tl.call(k.sfx('rise', { gain: 0.45 }), null, t + 0.35);
    tl.call(k.sfx('shimmer', { gain: 0.6 }), null, t + 1.3);
    tl.fromTo(sweep, { x: 0 }, { x: 640, duration: 0.8, ease: 'power2.inOut' }, t + 1.3);
    const TC = t + 2.4;
    tl.call(k.sfx('crack', { gain: 0.95 }), null, TC);
    tl.set(whole, { autoAlpha: 0 }, TC);
    tl.set([hl, hr], { autoAlpha: 1 }, TC);
    tl.to(crackP, { strokeDashoffset: 0, duration: 0.18, ease: 'power2.in' }, TC);
    tl.to(cglow, { opacity: 0.9, duration: 0.12 }, TC + 0.12);
    tl.to(cglow, { opacity: 0.35, duration: 0.8, ease: 'power2.out' }, TC + 0.3);
    Kit.shake(tl, trophy, TC, 14, 0.45, 9);
    tl.to(hr, { rotation: 7, x: 22, y: 12, svgOrigin: '1554 806', duration: 0.55, ease: 'power2.in' }, TC + 0.2);
    tl.to(hr, { rotation: 6, duration: 0.25, ease: 'back.out(3)', svgOrigin: '1554 806' }, TC + 0.75);
    tl.to(hl, { rotation: -2.5, x: -10, svgOrigin: '1296 806', duration: 0.5, ease: 'power2.out' }, TC + 0.22);
    tl.fromTo(st, { shard: -1 }, { shard: 1.6, duration: 2.6, ease: 'none', immediateRender: false }, TC - 1);
    tl.call(k.sfx('thud', { gain: 0.5 }), null, TC + 0.75);
    Kit.rise(tl, H2.words, TC + 0.7, { dur: 1.0, stagger: 0.05 });
    tl.fromTo(sub, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.7, ease: 'power3.out' }, TC + 1.5);
    tl.call(k.source('Lyu et al., 2020; Kim et al., 2020; Mamakos et al., 2021'), null, TC + 1.5);
    tl.addLabel('b2', TC + 2.6);

    paint();
    return {
      tl,
      ambient(at) {
        AT = at;
        flt.style.transform = `translateY(${(Math.sin(at * 0.9) * 6).toFixed(2)}px) rotate(${(Math.sin(at * 0.6) * 0.5).toFixed(3)}deg)`;
        paint();
      },
    };
  },
});
