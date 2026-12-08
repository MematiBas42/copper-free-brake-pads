/* S2 — Copper had four jobs.
   Flat Bauhaus paper poster. A folded poster unfolds over the river; a copper-coin figure rolls in, stands up and
   spins four job icons into orbit. The 0.5 % stamp shoves the figure off stage, the icons drop and bounce, leaving
   four empty slots. Then a lens zooms into the pad surface: a steel fibre becomes a primary plateau and wear debris
   compacts against it into a secondary plateau, with copper joining in. */
(() => {
  const seg = (t, a, b) => Math.min(1, Math.max(0, (t - a) / (b - a)));
  const sm = (a, b, x) => { const t = seg(x, a, b); return t * t * (3 - 2 * t); };
  const io2 = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
  const o2 = (t) => 1 - (1 - t) * (1 - t);
  const o3 = (t) => 1 - Math.pow(1 - t, 3);
  const wrap = (v, a, b) => a + ((((v - a) % (b - a)) + (b - a)) % (b - a));

  const INK = '#1E1B18', PAPER = '#F3EEE4', CU = '#C46A2E', CUD = '#8E4518', CUH = '#F0A062', TEAL = '#1F8A84', GOLD = '#E8B04B';
  // ---- timing (scene-local seconds)
  const LAND = [0.62, 0.92, 1.22];          // poster flaps land
  const ROLL0 = 1.35, ROLL1 = 2.65;         // coin rolls in
  const ORB0 = 3.15, ORB1 = 4.6;            // icons spin out into orbit
  const B0 = 5.0;
  const I = B0 + 0.45;                      // stamp impact
  const SH0 = I + 0.5, SH1 = I + 1.4;       // the shove
  const REL = I + 0.8;                      // icons released
  const B1 = I + 2.85;
  const M = B1;                             // micro zoom starts
  const B2 = M + 5.8;
  // ---- geometry
  const CX = 1080, CY = 545, CR = 115, FLOOR = 900;
  const ORX = 400, ORY = 290;
  const JOBS = [
    { th: -145, label: 'stable friction', rest: 520 },
    { th: -35, label: 'low wear', rest: 1250 },
    { th: 35, label: 'heat conduction', rest: 1610 },
    { th: 145, label: 'quiet braking', rest: 880 },
  ].map((j, i) => { const a = j.th * Math.PI / 180; return { ...j, i, a, x: CX + ORX * Math.cos(a), y: CY + ORY * Math.sin(a) }; });
  const IR = 62;
  const SW = 700, SHh = 160;
  const STX0 = 1545, STX1 = 980, CONTACT = CX + CR + SW / 2;

  // bounce: downward offset at time u for a drop of height h
  const G = 2800, E = 0.36;
  const bounce = (u, h) => {
    if (u <= 0) return 0;
    const t1 = Math.sqrt(2 * h / G); if (u < t1) return 0.5 * G * u * u;
    let v = G * t1 * E, t = u - t1;
    for (let n = 0; n < 4; n++) { const d = 2 * v / G; if (t < d) return h - (v * t - 0.5 * G * t * t); t -= d; v *= E; }
    return h;
  };

  Deck.scene({
    id: 'jobs', title: 'Copper had four jobs', speaker: 'Furkan', music: 'act1', hud: 'dark',
    holds: [13, 8, 15],
    notes: [
      'Copper was not in the pad by accident. It did four jobs at once: it keeps friction stable, it reduces wear, it carries heat away from the surface, and it damps noise. It also helps to form a smooth tribofilm.',
      'Now the law takes copper out, and all four jobs are suddenly open. A substitute has to fill these slots — ideally all four at the same time.',
      'And copper has one more, hidden job. Under mild braking, the load is carried by contact plateaus 50 to 500 micrometres across, covering only about 10 to 20 percent of the pad. Primary plateaus are hard ingredients like steel fibres; wear debris, mainly iron oxide, is compacted against them into secondary plateaus about 5 to 10 micrometres thick — and copper and brass particles take part in building them.',
    ],
    build(root, k) {
      const { gsap } = k;
      const tl = gsap.timeline({ paused: true });
      const css = k.el('style', '', root);

      // ---------------------------------------------------------------- paper texture (seeded)
      const tex = (() => {
        const c = document.createElement('canvas'); c.width = c.height = 320; const g = c.getContext('2d'); const r = k.rng(808);
        for (let i = 0; i < 3400; i++) { g.fillStyle = `rgba(${90 + r() * 40 | 0},${70 + r() * 30 | 0},${50 + r() * 20 | 0},${0.04 + r() * 0.08})`; g.fillRect(r() * 320, r() * 320, 1 + r() * 1.5, 1 + r() * 1.5); }
        g.lineWidth = 0.8;
        for (let i = 0; i < 170; i++) {
          const x = r() * 320, y = r() * 320, a = r() * 6.28, l = 6 + r() * 16;
          g.strokeStyle = `rgba(110,90,60,${0.05 + r() * 0.07})`; g.beginPath(); g.moveTo(x, y);
          g.quadraticCurveTo(x + Math.cos(a + 0.5) * l * 0.6, y + Math.sin(a + 0.5) * l * 0.6, x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke();
        }
        for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(255,255,250,${0.15 + r() * 0.2})`; g.fillRect(r() * 320, r() * 320, 1, 1); }
        return c.toDataURL();
      })();
      const paperBG = `radial-gradient(ellipse 70% 60% at 30% 25%, rgba(255,255,255,.38), transparent 70%), radial-gradient(ellipse 60% 50% at 80% 90%, rgba(150,120,80,.09), transparent 70%), url(${tex})`;

      css.textContent = `
        .s-jobs { perspective: 2600px; perspective-origin: 50% 0%; }
        .s-jobs .strip { left: 0; width: 1920px; height: 361px; transform-origin: 50% 0; backface-visibility: hidden; overflow: hidden;
          background-color: ${PAPER}; background-image: ${paperBG}; background-size: 1920px 1080px, 1920px 1080px, 320px 320px; }
        .s-jobs .strip .shade { position: absolute; inset: 0; background: linear-gradient(rgba(30,20,10,.15), rgba(30,20,10,.55)); }
        .s-jobs .crease { left: 0; width: 1920px; height: 14px; margin-top: -7px; opacity: 0;
          background: linear-gradient(rgba(0,0,0,0), rgba(60,40,20,.12) 45%, rgba(255,255,255,.5) 55%, rgba(0,0,0,0)); }
        .s-jobs .cam, .s-jobs .board { left: 0; top: 0; width: 1920px; height: 1080px; }
        .s-jobs .cam > *, .s-jobs .board > * { position: absolute; }
        .s-jobs .lab { font: 600 34px/1 var(--text); color: ${INK}; letter-spacing: -.005em; white-space: nowrap; }
        .s-jobs .lab.L { text-align: right; width: 420px; }
        .s-jobs .stamp { left: 0; top: 0; }
        .s-jobs .stamp svg { display: block; overflow: visible; }
        .s-jobs .microclip { left: 0; top: 0; width: 1920px; height: 1080px; clip-path: circle(0px at 960px 446px); }
        .s-jobs .microscale { left: 0; top: 0; width: 1920px; height: 1080px; transform-origin: 960px 440px; }
        .s-jobs .microscale > * { position: absolute; }
        .s-jobs .tag { background: ${PAPER}; border: 2.5px solid ${INK}; padding: 12px 18px 13px; color: ${INK}; box-shadow: 6px 6px 0 rgba(30,27,24,.9); }
        .s-jobs .tag b { display: block; font: 700 18px/1 var(--mono); letter-spacing: .16em; text-transform: uppercase; margin-bottom: 8px; }
        .s-jobs .tag span { font: 600 28px/1.1 var(--text); }
        .s-jobs .tag i { display: inline-block; width: 18px; height: 18px; border-radius: 50%; background: ${CU}; border: 2px solid ${CUD}; margin-right: 10px; vertical-align: -1px; }
        .s-jobs .hl-light { color: ${PAPER}; }
        .s-jobs .dim { font: 600 26px/1 var(--mono); color: ${PAPER}; letter-spacing: .04em; }
      `;

      // ---------------------------------------------------------------- entrance: poster folds down over the river
      const strips = [0, 1, 2].map((i) => {
        const s = k.el('div', 'strip', root);
        s.style.top = i * 360 + 'px'; s.style.backgroundPosition = `0 ${-i * 360}px, 0 ${-i * 360}px, 0 ${-i * 360}px`;
        const sh = k.el('div', 'shade', s);
        gsap.set(s, { rotationX: -94, autoAlpha: 0 });
        return { s, sh };
      });
      const creases = [360, 720].map((y) => { const c = k.el('div', 'crease', root); c.style.top = y + 'px'; return c; });
      strips.forEach(({ s, sh }, i) => {
        const t0 = LAND[i] - 0.56;
        tl.set(s, { autoAlpha: 1 }, t0);
        tl.fromTo(s, { rotationX: -94 }, { rotationX: 0, duration: 0.56, ease: 'power3.in', immediateRender: false }, t0);
        tl.to(s, { rotationX: -6, duration: 0.11, ease: 'power1.out' }, LAND[i]);
        tl.to(s, { rotationX: 0, duration: 0.2, ease: 'power2.in' }, LAND[i] + 0.11);
        tl.fromTo(sh, { opacity: 1 }, { opacity: 0, duration: 0.62, ease: 'power2.in', immediateRender: false }, t0);
        tl.call(k.sfx('flap', { gain: 0.65, rate: 1 + i * 0.08 }), null, LAND[i] - 0.02);
      });
      tl.call(k.hud('light'), null, 0.01);
      tl.call(k.source(''), null, 0.02);
      tl.call(k.hud('dark'), null, LAND[2] - 0.2);
      creases.forEach((c, i) => {
        tl.to(c, { opacity: 1, duration: 0.15 }, LAND[i + 1] - 0.05);
        tl.to(c, { opacity: 0, duration: 1.4, ease: 'power1.inOut' }, LAND[2] + 0.6);
      });

      const cam = k.el('div', 'cam', root);
      const board = k.el('div', 'board', cam);

      // ---------------------------------------------------------------- the poster (one SVG)
      const icon = (i) => {
        const S = `stroke="${INK}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none"`;
        if (i === 0) return `<path d="M-30-30V28H34" ${S}/><path d="M-26 8C-20-12-14 0-8-4S0-4 30-4" stroke="${CU}" stroke-width="7" stroke-linecap="round" fill="none"/>
          <text x="-14" y="-14" style="font: italic 600 26px Fraunces" fill="${INK}">μ</text>`;
        if (i === 1) return `<rect x="-34" y="-12" width="68" height="30" rx="4" fill="${CU}" stroke="${INK}" stroke-width="5"/>
          <rect x="-38" y="18" width="76" height="11" rx="3" fill="${INK}"/><path d="M-34-22H34" stroke="${INK}" stroke-width="3" stroke-dasharray="6 6" stroke-linecap="round"/>
          <circle cx="28" cy="-32" r="3.2" fill="${INK}"/><circle cx="38" cy="-26" r="2.4" fill="${INK}"/>`;
        if (i === 2) return `<path d="M-34-22C-26-30-18-14-10-22S6-30 14-22" ${S} stroke="${CU}"/><path d="M-34 0C-26-8-18 8-10 0S6-8 14 0" ${S} stroke="${CU}"/>
          <path d="M-34 22C-26 14-18 30-10 22S6 14 14 22" ${S} stroke="${CU}"/><path d="M22 0H38M30-9L39 0 30 9" ${S}/>`;
        return `<path d="M-40 0C-34-34-26-34-20 0S-10 22-4 0 4-12 8 0 14 6 18 0H40" ${S}/>`;
      };
      const poster = k.svg(`
        <svg viewBox="0 0 1920 1080">
          <defs>
            <clipPath id="jb-coin"><circle cx="${CX}" cy="${CY}" r="${CR}"/></clipPath>
          </defs>
          <g class="shapes">
            <circle class="teal" cx="${CX}" cy="${CY}" r="270" fill="${TEAL}" opacity=".9"/>
            <path class="quarter" d="M1920 0V260A260 260 0 0 1 1660 0Z" fill="${INK}"/>
            <rect class="gold" x="1480" y="150" width="96" height="96" fill="${GOLD}"/>
            <circle class="dot" cx="1790" cy="860" r="26" fill="${INK}"/>
            <rect class="floor" x="110" y="${FLOOR}" width="1700" height="14" fill="${INK}"/>
          </g>
          <ellipse class="orbit" cx="${CX}" cy="${CY}" rx="${ORX}" ry="${ORY}" fill="none" stroke="${INK}" stroke-width="2.5" stroke-dasharray="3 13" stroke-linecap="round" opacity="0"/>
          <g class="slots">${JOBS.map((j) => `<circle cx="${j.x.toFixed(1)}" cy="${j.y.toFixed(1)}" r="${IR}" fill="rgba(30,27,24,.04)" stroke="${INK}" stroke-width="3" stroke-dasharray="9 9" opacity="0"/>`).join('')}</g>
          <g class="push"><g class="drop"><g class="main">
            <g class="legs">
              <path d="M1056 650L1046 780L1042 892" stroke="${INK}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
              <path d="M1104 650L1114 780L1118 892" stroke="${INK}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
              <rect x="1002" y="884" width="48" height="16" rx="8" fill="${INK}"/><rect x="1110" y="884" width="48" height="16" rx="8" fill="${INK}"/>
            </g>
            <g class="armL"><path class="armLp" stroke="${INK}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle class="handL" r="14" fill="${CU}" stroke="${INK}" stroke-width="4"/></g>
            <g class="armR"><path class="armRp" stroke="${INK}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle class="handR" r="14" fill="${CU}" stroke="${INK}" stroke-width="4"/></g>
            <g class="coin">
              <circle cx="${CX}" cy="${CY}" r="${CR}" fill="#B65E25" stroke="${INK}" stroke-width="5"/>
              <circle cx="${CX}" cy="${CY}" r="${CR - 16}" fill="${CU}"/>
              <circle cx="${CX}" cy="${CY}" r="${CR - 16}" fill="none" stroke="${CUD}" stroke-width="2.5" stroke-dasharray="2 7" opacity=".6"/>
              <path d="M${CX - 92} ${CY - 18}A94 94 0 0 1 ${CX - 18} ${CY - 92}" stroke="${CUH}" stroke-width="8" stroke-linecap="round" fill="none" opacity=".9"/>
              <g class="face">
                <ellipse class="eyeL" cx="${CX - 34}" cy="${CY - 20}" rx="9" ry="13" fill="${INK}"/>
                <ellipse class="eyeR" cx="${CX + 34}" cy="${CY - 20}" rx="9" ry="13" fill="${INK}"/>
                <path class="mouth" d="M${CX - 20} ${CY + 22}Q${CX} ${CY + 36} ${CX + 20} ${CY + 22}" stroke="${INK}" stroke-width="5" stroke-linecap="round" fill="none"/>
                <text x="${CX}" y="${CY + 80}" text-anchor="middle" style="font: italic 600 30px Fraunces" fill="${CUD}">Cu</text>
              </g>
            </g>
          </g></g></g>
          <g class="icons">${JOBS.map((j, i) => `<g class="ic" style="display:none"><g class="fall"><g class="bob">
              <circle r="${IR + 7}" fill="rgba(30,27,24,.12)" transform="translate(5,6)"/>
              <circle r="${IR}" fill="#FBF7EF" stroke="${INK}" stroke-width="5"/>${icon(i)}</g></g></g>`).join('')}</g>
        </svg>`, board);
      const P = (s) => poster.querySelector(s), PP = (s) => [...poster.querySelectorAll(s)];
      const teal = P('.teal'), quarter = P('.quarter'), gold = P('.gold'), dot = P('.dot'), floor = P('.floor'), orbit = P('.orbit');
      const slotEls = PP('.slots circle'), icEls = PP('.ic'), fallEls = PP('.ic .fall'), bobEls = PP('.ic .bob');
      const pushG = P('.push'), mainG = P('.main'), coinG = P('.coin'), legs = P('.legs'), armL = P('.armL'), armR = P('.armR');
      const armLp = P('.armLp'), armRp = P('.armRp'), handL = P('.handL'), handR = P('.handR');
      const eyeL = P('.eyeL'), eyeR = P('.eyeR'), mouth = P('.mouth');

      // labels + headlines
      const labs = JOBS.map((j) => {
        const L = j.x < CX;
        const d = k.el('div', 'lab' + (L ? ' L' : ''), board, j.label);
        d.style.left = (L ? j.x - IR - 30 - 420 : j.x + IR + 30) + 'px'; d.style.top = (j.y - 17) + 'px';
        gsap.set(d, { autoAlpha: 0, x: L ? 24 : -24 });
        return d;
      });
      const H0 = Kit.headline(k, board, 'Copper did {cu}four jobs{/} at once.', { x: 118, y: 88, size: 78, width: 1500 });
      const H1 = Kit.headline(k, board, 'Four jobs, *now empty.*', { x: 118, y: 88, size: 78, width: 1500 });
      gsap.set([...H0.words, ...H1.words], { yPercent: 115 });

      // the law: same stamp language as S1 (single row)
      const stamp = k.el('div', 'stamp', board);
      stamp.innerHTML = `
        <svg viewBox="0 0 ${SW} ${SHh}" width="${SW}" height="${SHh}">
          <defs><filter id="jb-grunge" x="-4%" y="-8%" width="108%" height="116%" color-interpolation-filters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="23" result="n"/>
            <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -13 0 0 0 9.15" result="m"/>
            <feComposite in="SourceGraphic" in2="m" operator="in" result="c"/>
            <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="27" result="w"/>
            <feDisplacementMap in="c" in2="w" scale="6" xChannelSelector="R" yChannelSelector="G"/>
          </filter></defs>
          <g filter="url(#jb-grunge)">
            <rect x="5" y="5" width="${SW - 10}" height="${SHh - 10}" rx="18" fill="#CB2F25"/>
            <rect x="19" y="19" width="${SW - 38}" height="${SHh - 38}" rx="9" fill="none" stroke="#FFF4E6" stroke-width="4"/>
            <text x="272" y="117" text-anchor="middle" fill="#FFF4E6" style="font: 800 104px 'Inter Tight'; letter-spacing: -0.025em">Cu &lt; 0.5 %</text>
            <line x1="548" x2="548" y1="42" y2="118" stroke="#FFF4E6" stroke-width="3"/>
            <text x="620" y="96" text-anchor="middle" fill="#FFF4E6" style="font: 700 38px 'JetBrains Mono'; letter-spacing: .04em">2025</text>
          </g>
        </svg>`; // authored markup from this file only
      gsap.set(stamp, { xPercent: -50, yPercent: -50, x: STX0, y: CY, rotation: -2, autoAlpha: 0, scale: 2.3 });

      // ---------------------------------------------------------------- b2: pad, lens, micro world
      const padArt = k.svg(`
        <svg viewBox="0 0 1920 1080">
          <defs><pattern id="jb-pdots" width="34" height="30" patternUnits="userSpaceOnUse">
            <circle cx="7" cy="8" r="3.2" fill="${CU}"/><circle cx="24" cy="20" r="2.2" fill="#3a3531"/><circle cx="20" cy="5" r="1.6" fill="#ece3cf"/></pattern></defs>
          <rect x="500" y="330" width="920" height="96" rx="10" fill="${INK}"/>
          <path d="M520 378H1400" stroke="#4a4541" stroke-width="3" stroke-dasharray="40 26"/>
          <rect x="640" y="446" width="640" height="150" rx="8" fill="#8C857C"/>
          <rect x="640" y="446" width="640" height="150" rx="8" fill="url(#jb-pdots)"/>
          <rect x="600" y="596" width="720" height="38" rx="6" fill="${INK}"/>
          <text x="1300" y="320" text-anchor="end" style="font: 700 20px 'JetBrains Mono'; letter-spacing: .16em" fill="${INK}">DISC</text>
          <text x="1300" y="664" text-anchor="end" style="font: 700 20px 'JetBrains Mono'; letter-spacing: .16em" fill="${INK}">PAD</text>
        </svg>`, cam);
      gsap.set(padArt.parentNode, { autoAlpha: 0, y: 60 });

      const microClip = k.el('div', 'microclip', cam);
      const microScale = k.el('div', 'microscale', microClip);
      // micro world content
      const MR = k.rng(2026);
      const resinTop = (x, L) => L + 3 * Math.sin(x * 0.05) + 2.2 * Math.sin(x * 0.13 + 1);
      let fillers = '';
      const inFibre = (x, y) => (x > 640 && x < 930 && y < 860) || (x > 180 && x < 330 && y < 640) || (x > 1540 && x < 1680 && y < 700);
      for (let i = 0; i < 120; i++) {
        const x = MR() * 1920, y = 440 + MR() * 660, t = MR();
        if (inFibre(x, y)) continue;
        if (t < 0.36) fillers += `<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${(18 + MR() * 34).toFixed(0)}" ry="${(5 + MR() * 6).toFixed(0)}" transform="rotate(${(MR() * 50 - 25).toFixed(0)} ${x.toFixed(0)} ${y.toFixed(0)})" fill="#4A4541"/>`;
        else if (t < 0.66) {
          const r = 9 + MR() * 18; let d = '';
          for (let q = 0; q < 6; q++) { const a = q / 6 * 6.283 + MR() * 0.5, rr = r * (0.7 + 0.3 * MR()); d += (q ? 'L' : 'M') + (x + Math.cos(a) * rr).toFixed(1) + ' ' + (y + Math.sin(a) * rr).toFixed(1); }
          fillers += `<path d="${d}Z" fill="#EEE5D0" stroke="#A39580" stroke-width="1.6"/>`;
        } else if (t < 0.84) fillers += `<rect x="${(x - 50).toFixed(0)}" y="${(y - 7).toFixed(0)}" width="${(60 + MR() * 70).toFixed(0)}" height="${(10 + MR() * 6).toFixed(0)}" rx="4" transform="rotate(${(MR() * 70 - 35).toFixed(0)} ${x.toFixed(0)} ${y.toFixed(0)})" fill="#7C8892" stroke="${INK}" stroke-width="1.6"/>`;
        else fillers += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(8 + MR() * 11).toFixed(1)}" fill="${CU}" stroke="${CUD}" stroke-width="1.8"/>`;
      }
      let discEdge = 'M0 0H1920V398';
      for (let x = 1920; x >= 0; x -= 40) discEdge += `L${x} ${(399 + 2 * Math.sin(x * 0.09) + (x % 120 === 0 ? 1.5 : 0)).toFixed(1)}`;
      discEdge += 'Z';
      // debris packing inside the secondary-plateau wedge (to the right of the fibre)
      const wedgeTop = (x) => (x < 1170 ? 406 + 2 * (x - 900) / 270 : 408 + 92 * Math.pow((x - 1170) / 200, 2));
      const debris = [];
      for (let x = 909; x < 1368; x += 15) for (let y = 494; y > 400; y -= 13) {
        const jx = x + (MR() - 0.5) * 6, jy = y + (MR() - 0.5) * 4;
        if (jy < wedgeTop(jx) + 6) continue;
        debris.push({ x: jx, y: jy, ord: (jx - 900) + (498 - jy) * 2.2 + MR() * 30, r: 6 + MR() * 3.5, rot: MR() * 360, sx: 500 + MR() * 500, sy: 414 + MR() * 70, ph: MR() * 6.28 });
      }
      debris.sort((a, b) => a.ord - b.ord);
      const ND = debris.length;
      debris.forEach((d, i) => {
        d.t = M + 3.0 + 1.7 * (i / ND);
        d.cu = (i > ND * 0.45 && MR() < 0.22);
        let p = '';
        for (let q = 0; q < 6; q++) { const a = q / 6 * 6.283 + MR() * 0.6, rr = d.r * (0.65 + 0.35 * MR()); p += (q ? 'L' : 'M') + (Math.cos(a) * rr).toFixed(1) + ' ' + (Math.sin(a) * rr).toFixed(1); }
        d.path = p + 'Z';
      });
      const microSvg = k.svg(`
        <svg viewBox="0 0 1920 1080">
          <defs>
            <pattern id="jb-hatch" width="46" height="46" patternUnits="userSpaceOnUse"><path d="M-12 58L58-12" stroke="#3E3936" stroke-width="3"/></pattern>
            <clipPath id="jb-resin"><path class="rclip" d="M0 1080V420H1920V1080Z"/></clipPath>
            <linearGradient id="jb-fibre" x1="0" x2="1"><stop offset="0" stop-color="#9AA8B2"/><stop offset=".45" stop-color="#7A8893"/><stop offset="1" stop-color="#58646E"/></linearGradient>
            <pattern id="jb-lam" width="20" height="9" patternUnits="userSpaceOnUse"><path d="M0 4.5H20" stroke="#6B6067" stroke-width="1.4"/></pattern>
          </defs>
          <rect width="1920" height="1080" fill="${PAPER}"/>
          <rect width="1920" height="1080" fill="url(#jb-paper)" opacity="0"/>
          <g clip-path="url(#jb-resin)">
            <rect y="380" width="1920" height="700" fill="#DCCBA4"/>
            ${fillers}
          </g>
          <path class="redge" fill="none" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
          <!-- side plateaus -->
          <path d="M200 404L318 404L306 612Q296 640 266 636L214 628Q190 620 194 596Z" fill="url(#jb-fibre)" stroke="${INK}" stroke-width="3"/>
          <path d="M1556 404L1660 404L1652 660Q1640 690 1610 684L1568 676Q1548 668 1550 640Z" fill="url(#jb-fibre)" stroke="${INK}" stroke-width="3"/>
          <path class="wedgeS" d="M318 407L372 409C404 412 432 450 452 500L318 502Z" fill="#463E43" stroke="${INK}" stroke-width="2.5" opacity="0"/>
          <!-- the primary plateau: a hard steel fibre -->
          <path d="M700 404L900 404L884 790Q870 836 830 832L700 818Q672 810 676 776Z" fill="url(#jb-fibre)" stroke="${INK}" stroke-width="3.5"/>
          <path d="M704 406H896" stroke="#E4ECF0" stroke-width="4"/>
          <!-- the secondary plateau (compacted debris) -->
          <g class="wedge" opacity="0">
            <path d="M900 406L1170 408C1250 410 1320 440 1370 502L900 502Z" fill="#463E43" stroke="${INK}" stroke-width="3"/>
            <path d="M900 406L1170 408C1250 410 1320 440 1370 502L900 502Z" fill="url(#jb-lam)" opacity=".8"/>
          </g>
          <g class="debris">${debris.map((d) => `<path d="${d.path}" fill="${d.cu ? CU : (d.ord % 3 < 1 ? '#3B3539' : '#544A4F')}" stroke="${d.cu ? CUD : INK}" stroke-width="1.4" style="display:none"/>`).join('')}</g>
          <!-- the disc -->
          <path d="${discEdge}" fill="#26221F"/>
          <path d="${discEdge}" fill="url(#jb-hatch)" class="hatchP"/>
          <path d="M0 398H1920" stroke="#0F0D0C" stroke-width="3"/>
          <!-- annotation -->
          <g class="anno" opacity="0" stroke="${PAPER}" stroke-width="3" fill="none" stroke-linecap="round">
            <path d="M700 372H1336M700 360V384M1336 360V384"/>
            <path class="arr" d="M560 250V350M542 330L560 352 578 330"/>
            <path class="arr" d="M1480 250V350M1462 330L1480 352 1498 330"/>
          </g>
          <g class="leads" stroke="${INK}" stroke-width="2.5" fill="none" stroke-linecap="round">
            <path class="ld1" d="M560 640L690 560"/>
            <path class="ld2" d="M1150 600L1080 470"/>
            <path class="ld3" d="M1560 760L1290 470"/>
          </g>
        </svg>`, microScale);
      const rclip = microSvg.querySelector('.rclip'), redge = microSvg.querySelector('.redge'), wedge = microSvg.querySelector('.wedge');
      const wedgeS = microSvg.querySelector('.wedgeS'), anno = microSvg.querySelector('.anno'), hatchPat = microSvg.querySelector('#jb-hatch');
      const debEls = [...microSvg.querySelectorAll('.debris path')];
      const lds = [...microSvg.querySelectorAll('.leads path')];
      gsap.set(lds, { opacity: 0 });
      const mkTag = (x, y, head, body) => { const t = k.el('div', 'tag', microScale); t.style.left = x + 'px'; t.style.top = y + 'px'; t.innerHTML = `<b>${head}</b><span>${body}</span>`; gsap.set(t, { autoAlpha: 0, y: 16 }); return t; };
      const tag1 = mkTag(150, 610, 'Primary plateau', 'hard steel fibre');
      const tag2 = mkTag(960, 600, 'Secondary plateau', 'compacted wear debris,<br>mainly iron oxide');
      const tag3 = mkTag(1440, 760, 'Copper', '<i></i>joins in');
      const dimL = k.el('div', 'dim', microScale, '50–500 µm');
      Object.assign(dimL.style, { left: '918px', top: '322px' });
      gsap.set(dimL, { autoAlpha: 0 });

      // lens ring
      const lens = k.svg(`<svg viewBox="0 0 1920 1080"><g class="lens" style="display:none">
          <path class="handle" stroke="${INK}" stroke-width="30" stroke-linecap="round"/>
          <circle class="ring" cx="960" cy="446" fill="none" stroke="${INK}" stroke-width="18"/>
          <circle class="ring2" cx="960" cy="446" fill="none" stroke="${CU}" stroke-width="5"/></g></svg>`, cam);
      const lensG = lens.querySelector('.lens'), ring = lens.querySelector('.ring'), ring2 = lens.querySelector('.ring2'), handle = lens.querySelector('.handle');
      const H2 = Kit.headline(k, cam, 'It also helps build the plateaus that *carry the load.*', { x: 118, y: 84, size: 66, width: 1640, cls: 'hl-light' });
      gsap.set(H2.words, { yPercent: 115 });

      // ---------------------------------------------------------------- deterministic setters
      const setIcons = (p) => { // orbit fly-out, p in [0,1]
        JOBS.forEach((j, i) => {
          const q = seg(p, i * 0.06, 0.82 + i * 0.06), e = o3(q);
          const th = j.a + 2 * Math.PI * (1 - e) * 0.9, rr = e;
          const x = CX + ORX * rr * Math.cos(th), y = CY + ORY * rr * Math.sin(th);
          icEls[i].style.display = q > 0 ? '' : 'none';
          icEls[i].setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)}) scale(${(0.25 + 0.75 * e).toFixed(3)})`);
        });
      };
      const fallAt = (i, t) => { // offsets for icon i at scene time t
        const j = JOBS[i], u = t - (REL + [0.0, 0.05, 0.1, 0.15][i]);
        if (u <= 0) return { dx: 0, dy: 0, rot: 0 };
        const h = FLOOR - IR - j.y, t1 = Math.sqrt(2 * h / G);
        const dx = (j.rest - j.x) * o2(seg(u, 0, t1 + 0.9));
        return { dx, dy: bounce(u, h), rot: dx / IR * 180 / Math.PI };
      };
      const setFall = (t) => JOBS.forEach((j, i) => { const f = fallAt(i, t); fallEls[i].setAttribute('transform', `translate(${f.dx.toFixed(1)},${f.dy.toFixed(1)}) rotate(${f.rot.toFixed(1)})`); });
      const charAt = (t) => {
        const u = seg(t, SH0, SH1), xs = STX0 - (STX0 - STX1) * io2(u);
        const push = Math.min(0, xs - CONTACT);
        const lean = -11 * sm(SH0 + 0.2, SH0 + 0.45, t);
        const v = seg(t, SH1 - 0.05, SH1 + 0.75);
        return { xs, x: push - 1500 * v * v, y: -110 * Math.sin(Math.min(1, v * 1.3) * Math.PI) * (v > 0 ? 1 : 0), rot: lean - 32 * v };
      };
      const setChar = (t) => {
        const c = charAt(t);
        pushG.setAttribute('transform', `translate(${c.x.toFixed(1)},${c.y.toFixed(1)}) rotate(${c.rot.toFixed(2)} ${CX} ${FLOOR})`);
        gsap.set(stamp, { x: c.xs });
      };
      const resinL = (t) => 418 + 82 * io2(seg(t, M + 2.6, M + 3.5));
      const setMicro = (t) => {
        const L = resinL(t);
        let d = 'M0 1080'; let e = '';
        for (let x = 0; x <= 1920; x += 16) { const y = resinTop(x, L); d += `L${x} ${y.toFixed(1)}`; e += (x ? 'L' : 'M') + x + ' ' + y.toFixed(1); }
        rclip.setAttribute('d', d + 'L1920 1080Z'); redge.setAttribute('d', e);
        wedgeS.setAttribute('opacity', sm(M + 3.0, M + 3.6, t).toFixed(3));
        const solid = sm(M + 4.75, M + 5.25, t);
        wedge.setAttribute('opacity', solid.toFixed(3));
        debris.forEach((dd, i) => {
          const el = debEls[i], u = seg(t, dd.t - 0.95, dd.t);
          if (u <= 0) { el.style.display = 'none'; return; }
          el.style.display = '';
          const e2 = o2(u);
          const x = dd.x + dd.sx * (1 - e2), y = Kit.lerp(dd.sy, dd.y, e2) + 5 * Math.sin(dd.ph + u * 9) * (1 - e2);
          const sq = 1 - 0.3 * sm(dd.t, dd.t + 0.35, t);
          el.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${(dd.rot + 240 * (1 - e2)).toFixed(0)}) scale(1,${sq.toFixed(3)})`);
          el.style.opacity = dd.cu ? 1 : (1 - 0.85 * solid);
        });
      };
      const lensSet = { r: 0, s: 0.3, o: 1 };
      const setLens = () => {
        const { r, s, o } = lensSet;
        microClip.style.clipPath = `circle(${r.toFixed(1)}px at 960px 446px)`;
        gsap.set(microScale, { scale: s });
        lensG.style.display = r > 0.5 && o > 0.01 ? '' : 'none';
        ring.setAttribute('r', r.toFixed(1)); ring2.setAttribute('r', Math.max(0, r - 14).toFixed(1));
        const c = Math.SQRT1_2;
        handle.setAttribute('d', `M${(960 + c * (r + 6)).toFixed(1)} ${(446 + c * (r + 6)).toFixed(1)}L${(960 + c * (r + 150)).toFixed(1)} ${(446 + c * (r + 150)).toFixed(1)}`);
        lensG.setAttribute('opacity', o.toFixed(3));
      };

      // SVG transforms are written as attributes by hand (GSAP svgOrigin on scale-0 elements drifts).
      const xf = (el, o) => el.setAttribute('transform', `translate(${(o.ox + (o.x || 0)).toFixed(2)} ${(o.oy + (o.y || 0)).toFixed(2)}) rotate(${(o.r || 0).toFixed(2)}) scale(${(o.sx ?? o.s ?? 1).toFixed(4)} ${(o.sy ?? o.s ?? 1).toFixed(4)}) translate(${-o.ox} ${-o.oy})`);
      const prox = (el, ox, oy, init) => { const o = { ox, oy, ...init }; xf(el, o); return o; };
      const twx = (el, o, to, at) => tl.to(o, { ...to, onUpdate: () => xf(el, o) }, at);
      // ---------------------------------------------------------------- entrance → b0
      twx(teal, prox(teal, CX, CY, { s: 0 }), { s: 1, duration: 0.9, ease: 'back.out(1.5)' }, LAND[2] - 0.05);
      twx(quarter, prox(quarter, 1920, 0, { s: 0 }), { s: 1, duration: 0.8, ease: 'expo.out' }, LAND[2] + 0.05);
      twx(gold, prox(gold, 1528, 198, { y: -420, r: 0 }), { y: 0, r: 12, duration: 0.8, ease: 'bounce.out' }, LAND[2] + 0.15);
      twx(dot, prox(dot, 1790, 860, { s: 0 }), { s: 1, duration: 0.6, ease: 'back.out(3)' }, LAND[2] + 0.35);
      twx(floor, prox(floor, 110, FLOOR, { sx: 0, sy: 1 }), { sx: 1, duration: 0.9, ease: 'expo.out' }, LAND[2] - 0.1);
      tl.call(k.sfx('pop', { gain: 0.5 }), null, LAND[2] + 0.05);
      // the coin rolls in (rotation = distance / radius), then stands up
      const DIST = CR * 4 * Math.PI;
      gsap.set(mainG, { x: -DIST, y: FLOOR - CR - CY });
      const legsO = prox(legs, CX, 650, { sx: 1, sy: 0 });
      const armLO = prox(armL, CX - CR + 8, CY + 18, { s: 0 }), armRO = prox(armR, CX + CR - 8, CY + 18, { s: 0 });
      const coinO = prox(coinG, CX, CY, { r: -720 });
      tl.fromTo(mainG, { x: -DIST }, { x: 0, duration: ROLL1 - ROLL0, ease: 'power2.out', immediateRender: false }, ROLL0);
      twx(coinG, coinO, { r: 0, duration: ROLL1 - ROLL0, ease: 'power2.out' }, ROLL0);
      tl.call(k.sfx('whoosh', { gain: 0.4, rate: 1.3 }), null, ROLL0 + 0.1);
      tl.fromTo(mainG, { y: FLOOR - CR - CY }, { y: 0, duration: 0.55, ease: 'back.out(1.6)', immediateRender: false }, ROLL1 + 0.05);
      twx(legs, legsO, { sy: 1, duration: 0.55, ease: 'back.out(1.6)' }, ROLL1 + 0.05);
      twx(armL, armLO, { s: 1, duration: 0.5, ease: 'back.out(2.2)' }, ROLL1 + 0.35);
      twx(armR, armRO, { s: 1, duration: 0.5, ease: 'back.out(2.2)' }, ROLL1 + 0.4);
      tl.call(k.sfx('boing', { gain: 0.45 }), null, ROLL1 + 0.05);
      // icons spin out into orbit
      const orb = { p: 0 };
      tl.to(orb, { p: 1, duration: ORB1 - ORB0, ease: 'none', onUpdate: () => setIcons(orb.p) }, ORB0);
      tl.to(orbit, { opacity: 0.55, duration: 0.8, ease: 'power2.out' }, ORB0 + 0.3);
      tl.set(slotEls, { opacity: 0.55 }, ORB1);
      tl.call(k.sfx('whoosh', { gain: 0.6 }), null, ORB0 + 0.05);
      JOBS.forEach((j, i) => tl.call(k.sfx('tick', { gain: 0.4, rate: 1 + i * 0.1 }), null, ORB0 + 0.95 + i * 0.09));
      tl.to(labs, { autoAlpha: 1, x: 0, duration: 0.7, ease: 'expo.out', stagger: 0.09 }, ORB0 + 1.0);
      Kit.rise(tl, H0.words, ORB0 + 0.5, { dur: 1.0, stagger: 0.06 });
      tl.call(k.source('Gautier di Confiengo & Faga, 2022; Raghunathan et al., 2024'), null, ORB0 + 0.6);
      tl.addLabel('b0', B0);

      // ---------------------------------------------------------------- b1: the law shoves copper off stage
      tl.fromTo(stamp, { autoAlpha: 0, scale: 2.3 }, { autoAlpha: 1, scale: 1, duration: 0.26, ease: 'power4.in', immediateRender: false }, I - 0.26);
      tl.to(stamp, { scale: 0.96, duration: 0.05 }, I);
      tl.to(stamp, { scale: 1, duration: 0.45, ease: 'back.out(3)' }, I + 0.05);
      tl.call(k.sfx('stamp', { gain: 0.9 }), null, I - 0.02);
      tl.call(k.sfx('slam', { gain: 0.8 }), null, I);
      tl.call(k.source('U.S. EPA, n.d.'), null, I);
      Kit.shake(tl, cam, I, 18, 0.4, 8);
      const sh = { t: SH0 - 0.2 };
      tl.to(sh, { t: SH1 + 0.9, duration: SH1 + 1.1 - SH0, ease: 'none', onUpdate: () => setChar(sh.t) }, SH0 - 0.2);
      tl.call(k.sfx('whoosh', { gain: 0.6, rate: 0.9 }), null, SH0 + 0.2);
      tl.call(k.sfx('thud', { gain: 0.5 }), null, SH0 + 0.28);
      tl.call(k.sfx('whistle', { gain: 0.35, rate: 1.2 }), null, SH1);
      twx(armL, armLO, { s: 0, duration: 0.3, ease: 'power2.in' }, SH1 + 0.35);
      twx(armR, armRO, { s: 0, duration: 0.3, ease: 'power2.in' }, SH1 + 0.35);
      const fl = { t: REL };
      tl.to(fl, { t: REL + 2.0, duration: 2.0, ease: 'none', onUpdate: () => setFall(fl.t) }, REL);
      JOBS.forEach((j, i) => {
        const t1 = Math.sqrt(2 * (FLOOR - IR - j.y) / G);
        tl.call(k.sfx('thud', { gain: 0.55, rate: 1.1 + i * 0.08 }), null, REL + [0, 0.05, 0.1, 0.15][i] + t1);
      });
      tl.to(orbit, { opacity: 0, duration: 0.4 }, REL);
      tl.to(slotEls, { opacity: 0.9, duration: 0.5 }, REL + 0.3);
      tl.to(labs, { color: '#8A847A', duration: 0.6 }, REL + 0.9);
      Kit.sink(tl, H0.words, REL + 0.8, { dur: 0.45 });
      Kit.rise(tl, H1.words, REL + 1.15, { dur: 1.0, stagger: 0.07 });
      tl.addLabel('b1', B1);

      // ---------------------------------------------------------------- b2: into the pad surface
      Kit.sink(tl, H1.words, M, { dur: 0.45 });
      tl.to(board, { opacity: 0, scale: 0.97, transformOrigin: '50% 50%', duration: 0.6, ease: 'power2.inOut' }, M);
      tl.call(k.source(''), null, M + 0.05);
      tl.to(padArt.parentNode, { autoAlpha: 1, y: 0, duration: 0.7, ease: 'expo.out' }, M + 0.2);
      tl.call(k.sfx('thud', { gain: 0.45 }), null, M + 0.3);
      tl.to(lensSet, { r: 175, s: 0.3, duration: 0.5, ease: 'back.out(1.7)', onUpdate: setLens }, M + 0.9);
      tl.call(k.sfx('pop', { gain: 0.6 }), null, M + 0.92);
      tl.to(lensSet, { r: 1250, s: 1, o: 0, duration: 0.95, ease: 'power3.inOut', onUpdate: setLens }, M + 1.6);
      tl.call(k.sfx('whoosh', { gain: 0.7, rate: 0.85 }), null, M + 1.6);
      tl.call(k.sfx('swell', { gain: 0.5 }), null, M + 1.7);
      const mic = { t: M };
      tl.to(mic, { t: B2, duration: B2 - M, ease: 'none', onUpdate: () => setMicro(mic.t) }, M);
      tl.call(k.sfx('rise', { gain: 0.4 }), null, M + 2.6);
      tl.to(tag1, { autoAlpha: 1, y: 0, duration: 0.6, ease: 'back.out(1.6)' }, M + 3.2);
      tl.to(lds[0], { opacity: 1, duration: 0.3 }, M + 3.25);
      Kit.rise(tl, H2.words, M + 3.3, { dur: 1.0, stagger: 0.05 });
      tl.call(k.source('Eriksson & Jacobson, 2000; Irawan et al., 2022'), null, M + 3.3);
      tl.call(k.sfx('scribble', { gain: 0.35 }), null, M + 3.1);
      tl.to(tag2, { autoAlpha: 1, y: 0, duration: 0.6, ease: 'back.out(1.6)' }, M + 4.4);
      tl.to(lds[1], { opacity: 1, duration: 0.3 }, M + 4.45);
      tl.to(tag3, { autoAlpha: 1, y: 0, duration: 0.6, ease: 'back.out(1.6)' }, M + 4.8);
      tl.to(lds[2], { opacity: 1, duration: 0.3 }, M + 4.85);
      tl.to(anno, { opacity: 1, duration: 0.5, ease: 'power2.out' }, M + 5.0);
      tl.to(dimL, { autoAlpha: 1, duration: 0.5 }, M + 5.05);
      tl.call(k.sfx('tick', { gain: 0.4 }), null, M + 4.4);
      tl.call(k.sfx('tick', { gain: 0.4, rate: 1.2 }), null, M + 4.8);
      tl.addLabel('b2', B2);

      // initial deterministic state
      setIcons(0); setFall(0); setChar(0); setMicro(0); setLens();

      // ---------------------------------------------------------------- ambient: juggling hands, blinking, bobbing, disc sliding
      const arm = (sx, sy, hx, hy, side) => `M${sx} ${sy}Q${(sx + hx) / 2 + side * 34} ${(sy + hy) / 2 + 40} ${hx} ${hy}`;
      return {
        tl,
        ambient(at) {
          const T = tl.time();
          const flail = sm(I - 0.05, I + 0.15, T);
          const j = Math.sin(at * 3.4);
          const lx = 890 + 10 * j * (1 - flail), ly = 470 - 16 * j * (1 - flail) - flail * (70 + 22 * Math.sin(at * 17));
          const rx = 1270 - 10 * j * (1 - flail), ry = 470 + 16 * j * (1 - flail) - flail * (85 + 22 * Math.cos(at * 15));
          armLp.setAttribute('d', arm(CX - CR + 10, CY + 18, lx, ly, -1)); handL.setAttribute('cx', lx); handL.setAttribute('cy', ly);
          armRp.setAttribute('d', arm(CX + CR - 10, CY + 18, rx, ry, 1)); handR.setAttribute('cx', rx); handR.setAttribute('cy', ry);
          const bl = wrap(at, 0, 3.7) < 0.14 ? 0.12 : 1;
          const look = 5 * sm(I - 0.4, I - 0.1, T), wide = 1 + 0.35 * flail;
          [eyeL, eyeR].forEach((e, i) => { e.setAttribute('ry', (13 * bl * wide).toFixed(2)); e.setAttribute('cx', CX + (i ? 34 : -34) + look); });
          mouth.setAttribute('d', flail > 0.5 ? `M${CX - 14} ${CY + 30}Q${CX} ${CY + 14} ${CX + 14} ${CY + 30}` : `M${CX - 20} ${CY + 22}Q${CX} ${CY + 36} ${CX + 20} ${CY + 22}`);
          const still = 1 - sm(REL - 0.05, REL + 0.05, T);
          bobEls.forEach((b, i) => b.setAttribute('transform', `translate(0,${(6 * Math.sin(at * 1.5 + i * 1.7) * still).toFixed(2)})`));
          orbit.setAttribute('stroke-dashoffset', (-at * 18).toFixed(1));
          hatchPat.setAttribute('patternTransform', `translate(${(-wrap(at * 70, 0, 46)).toFixed(2)},0)`);
        },
      };
    },
  });
})();
