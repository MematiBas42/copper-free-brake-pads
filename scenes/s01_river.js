/* S1 — Where the dust goes.
   Rain floods S0's dust pile, the camera dives through a street drain into a river, copper grains glow in the
   current, a trout swims through the copper cloud, then two US limit stamps slam onto the glass.
   Everything on the canvases is a pure function of (timeline time T, ambient time A). */
(() => {
  const hex = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  const mixc = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
  const rgba = (c, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
  const seg = (t, a, b) => Math.min(1, Math.max(0, (t - a) / (b - a)));
  const sm = (a, b, x) => { const t = seg(x, a, b); return t * t * (3 - 2 * t); };
  const io2 = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
  const o2 = (t) => 1 - (1 - t) * (1 - t);
  const wrap = (v, a, b) => a + ((((v - a) % (b - a)) + (b - a)) % (b - a));

  // ---- timeline constants (seconds, scene-local)
  const WASH0 = 0.3, WASH1 = 1.75;          // water rises over the S0 dust pile
  const DIVE0 = 1.5, DIVE1 = 3.8, CAM = 1750; // camera tilts down through the drain into the river
  const B0 = 4.2;
  const F0 = B0 + 0.1, F1 = B0 + 3.9;       // trout swims through the copper cloud
  const B1 = B0 + 4.3;
  const I1 = B1 + 0.6, I2 = B1 + 1.45;      // stamp impacts
  const B2 = B1 + 3.3;
  const SLAB = 1012;                        // street surface (world y) = where S0's dust lies
  const CX = 900, CY = 600;                 // copper cloud centre (river view)

  const WL = (T) => 1120 - 1270 * io2(seg(T, WASH0, WASH1));
  const CAMY = (T) => CAM * io2(seg(T, DIVE0, DIVE1));

  // water colour stops: storm-water (murky) → drain (dark) → river
  const MURKY = ['#34504b', '#22332f', '#161e1c'].map(hex);
  const DARK = ['#0f1b1e', '#0b1416', '#070d0f'].map(hex);
  const RIVER = ['#2b6a73', '#174650', '#0a2027'].map(hex);
  const stopsAt = (p) => {
    if (p < 0.45) { const t = sm(0.08, 0.45, p); return MURKY.map((c, i) => mixc(c, DARK[i], t)); }
    const t = sm(0.45, 0.95, p); return DARK.map((c, i) => mixc(c, RIVER[i], t));
  };

  Deck.scene({
    id: 'river', title: 'Where the dust goes', speaker: 'Furkan', music: 'act1', hud: 'light',
    holds: [7, 14, 13],
    notes: [
      'So where does all this dust go? Not only into the air — a lot of it ends up in the water. Watch the orange grains: that is the copper from the pad.',
      'Friction materials have been identified as the largest source of copper released to the environment. Brake debris that carries copper reaches rivers and other water bodies, and there it harms aquatic invertebrates and fish.',
      'So the rules changed. In the US, the EPA, the states and the automotive industry made a voluntary agreement: less than 5 percent copper in brake pads from 2021, and less than 0.5 percent from 2025. Copper is on its way out.',
    ],
    build(root, k) {
      const { gsap, W, H } = k;
      const tl = gsap.timeline({ paused: true });

      const css = k.el('style', '', root);
      css.textContent = `
        .s-river .cam { left: 0; top: 0; width: 1920px; height: 1080px; transform-origin: 50% 50%; will-change: transform; }
        .s-river .cam > * { position: absolute; }
        .s-river .fishwrap { left: 0; top: 0; width: 0; height: 0; transform-origin: 0 0; will-change: transform; }
        .s-river .kick { left: 122px; top: 100px; color: var(--cu-hi); letter-spacing: .22em; font-size: 22px; }
        .s-river .hi { color: var(--cu-hi); }
        .s-river .hl { text-shadow: 0 2px 24px rgba(0,12,16,.45); }
        .s-river .dim { left: 0; top: 0; width: 1920px; height: 1080px; opacity: 0;
          background: radial-gradient(ellipse at 50% 55%, rgba(3,14,18,.30) 0%, rgba(2,9,12,.72) 100%); }
        .s-river .stamp { left: 0; top: 0; will-change: transform; }
        .s-river .stamp svg { display: block; overflow: visible; }
        .s-river .label { left: 0; top: 896px; width: 1920px; text-align: center; color: #FFF4E6;
          font: 600 25px/1 var(--mono); letter-spacing: .24em; text-transform: uppercase; }
      `;

      const cam = k.el('div', 'cam', root);
      const back = k.canvas(cam), front = k.canvas(cam);
      const ctx = back.getContext('2d'), fx = front.getContext('2d');

      // ------------------------------------------------------------------ the trout (hand-built SVG)
      const SR = k.rng(77);
      let spots = '';
      for (let i = 0; i < 70; i++) {
        const x = 130 + SR() * 400, top = -66 * Math.pow(Math.sin(Math.PI * Math.min(1, Math.max(0, (x - 112) / 456))), 0.75);
        const y = top + 8 + SR() * (Math.abs(top) * 0.85);
        spots += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(1.6 + SR() * 2.8).toFixed(1)}"/>`;
      }
      let tspots = '';
      for (let i = 0; i < 16; i++) tspots += `<circle cx="${(40 + SR() * 70).toFixed(1)}" cy="${((SR() - 0.5) * 100).toFixed(1)}" r="${(1.4 + SR() * 2).toFixed(1)}"/>`;
      let dspots = '';
      for (let i = 0; i < 9; i++) dspots += `<circle cx="${(312 + SR() * 60).toFixed(1)}" cy="${(-74 - SR() * 36).toFixed(1)}" r="${(1.3 + SR() * 1.6).toFixed(1)}"/>`;
      const BODY = 'M566 4C560-16 536-38 498-50C452-64 382-70 320-68C262-66 214-54 172-38C150-30 132-24 116-21C112-8 112 8 116 21C134 25 154 32 178 42C232 60 318 70 392 64C452 58 506 46 540 30C556 22 566 14 566 4Z';
      // Fish = its own small SVG on a GPU layer, moved with a CSS transform (no full-screen SVG re-raster per frame).
      // Same coordinates as before: wrapper origin = fish origin; viewBox covers fins, tail and soft shadow.
      const FISH_DEFS = `<defs>
            <linearGradient id="rv-body" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stop-color="#2c4538"/><stop offset=".26" stop-color="#5d785c"/>
              <stop offset=".47" stop-color="#a9b398"/><stop offset=".63" stop-color="#dad7c6"/><stop offset="1" stop-color="#f3ede0"/>
            </linearGradient>
            <linearGradient id="rv-band" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stop-color="#d27a7c" stop-opacity="0"/><stop offset=".25" stop-color="#d27a7c" stop-opacity=".55"/>
              <stop offset=".8" stop-color="#dc8584" stop-opacity=".62"/><stop offset="1" stop-color="#dc8584" stop-opacity=".1"/>
            </linearGradient>
            <linearGradient id="rv-fin" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stop-color="#5f7158" stop-opacity=".92"/><stop offset="1" stop-color="#b9b49c" stop-opacity=".55"/>
            </linearGradient>
            <linearGradient id="rv-tint" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stop-color="#1d5560" stop-opacity=".30"/><stop offset=".6" stop-color="#1d5560" stop-opacity=".06"/><stop offset="1" stop-color="#1d5560" stop-opacity="0"/>
            </linearGradient>
            <radialGradient id="rv-eye" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#3a2f22"/><stop offset="1" stop-color="#0d0b09"/></radialGradient>
            <clipPath id="rv-clip"><path d="${BODY}"/></clipPath>
            <filter id="rv-soft" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="4"/></filter>
            <filter id="rv-soft2" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="1.6"/></filter>
            <filter id="rv-shadow" x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur stdDeviation="14"/></filter>
          </defs>`;
      const FISH_BODY = (lite) => {
        let m = `
            <ellipse cx="330" cy="40" rx="250" ry="52" fill="#020a0c" opacity=".28" filter="url(#rv-shadow)"/>
            <g class="tail">
              <path d="M122-20C100-30 70-54 22-84C17-82 15-78 18-74C34-44 42-20 44 0C42 20 34 44 18 74C15 78 17 82 22 84C70 54 100 30 122 20Z" fill="url(#rv-fin)" stroke="#2b3a2e" stroke-opacity=".45" stroke-width="1.6"/>
              <g stroke="#2b3a2e" stroke-opacity=".28" stroke-width="1.1" fill="none">
                <path d="M116-10L30-72M116-6L38-50M116-2L44-22M116 2L44 22M116 6L38 50M116 10L30 72"/>
              </g>
              <g fill="#26281f" opacity=".55">${tspots}</g>
            </g>
            <path d="M296-66C304-96 326-118 356-122C372-124 384-118 388-110C380-96 374-82 372-68Z" fill="url(#rv-fin)" stroke="#2b3a2e" stroke-opacity=".4" stroke-width="1.4"/>
            <g fill="#26281f" opacity=".5">${dspots}</g>
            <path d="M168-38C170-50 182-58 196-56C192-48 190-44 192-42Z" fill="#5f7158" opacity=".9"/>
            <path d="M206 46C200 64 186 82 170 90C190 92 214 82 236 58Z" fill="url(#rv-fin)" opacity=".85"/>
            <path d="M300 66C290 82 274 96 258 102C280 102 304 92 322 70Z" fill="url(#rv-fin)" opacity=".85"/>
            <path d="${BODY}" fill="url(#rv-body)"/>
            <g clip-path="url(#rv-clip)">
              <path d="M548 6C470 0 380-2 290 0C220 2 160 4 110 6" stroke="url(#rv-band)" stroke-width="30" fill="none" filter="url(#rv-soft)"/>
              <ellipse cx="490" cy="10" rx="34" ry="22" fill="#d9817c" opacity=".38" filter="url(#rv-soft)"/>
              <path d="M520-46C430-66 300-68 190-42" stroke="#f6f0dc" stroke-opacity=".28" stroke-width="5" fill="none" filter="url(#rv-soft2)"/>
              <path d="M200 46C300 70 420 66 520 40" stroke="#ffffff" stroke-opacity=".22" stroke-width="7" fill="none" filter="url(#rv-soft2)"/>
              <g fill="#25261d" opacity=".62">${spots}</g>
              <rect x="100" y="-90" width="480" height="180" fill="url(#rv-tint)"/>
            </g>
            <path d="M470-6C380-6 260-4 122 0" stroke="#3a3a30" stroke-opacity=".30" stroke-width="1.6" stroke-dasharray="2 5" fill="none"/>
            <path d="M472-38C452-14 452 18 478 40" stroke="#33402f" stroke-opacity=".42" stroke-width="2.6" fill="none" stroke-linecap="round"/>
            <path d="${BODY}" fill="none" stroke="#1e2a23" stroke-opacity=".45" stroke-width="2"/>
            <path d="M566 6C552 8 540 9 528 8" stroke="#2a2a22" stroke-width="2.2" fill="none" stroke-linecap="round"/>
            <circle cx="548" cy="-12" r="1.8" fill="#2a2a22"/>
            <circle cx="520" cy="-14" r="11" fill="#c8ad6e"/>
            <circle cx="520" cy="-14" r="7.6" fill="url(#rv-eye)"/>
            <circle cx="523.5" cy="-17.5" r="2.6" fill="#fff" opacity=".9"/>
            <path class="pect" d="M466 22C448 36 426 56 398 66C420 66 446 56 470 34Z" fill="url(#rv-fin)" stroke="#2b3a2e" stroke-opacity=".35" stroke-width="1.2"/>
          `;
        if (lite) m = m.replace(/ filter="url\(#rv-(soft|soft2|shadow)\)"/g, '');   // school fish: no blur filters (cheap)
        return m;
      };
      const mkFish = (lite) => {
        const wrap = k.el('div', 'fishwrap', cam);
        wrap.innerHTML = `<svg viewBox="-60 -140 700 280" width="700" height="280" style="position:absolute;left:-60px;top:-140px;overflow:visible">${lite ? '' : FISH_DEFS}<g class="fish">${FISH_BODY(lite)}</g></svg>`; // authored markup only
        return { wrap, tail: wrap.querySelector('.tail'), pect: wrap.querySelector('.pect') };
      };
      const school = [];
      const SCH = k.rng(909);
      for (let i = 0; i < 6; i++) school.push({ ...mkFish(true), d: 0.05 + i * 0.17 + SCH() * 0.12, y: CY - 250 + SCH() * 520, sc: 0.42 + SCH() * 0.26,
        dur: 1.7 + SCH() * 0.8, amp: 18 + SCH() * 30, ph: SCH() * 6.28, hue: SCH() });
      school.forEach((f) => { f.wrap.style.filter = `brightness(${(0.72 + 0.3 * f.hue).toFixed(2)}) saturate(${(0.75 + 0.4 * f.hue).toFixed(2)})`; f.wrap.style.display = 'none'; });
      const hero = mkFish(false);
      const fishSvg = hero.wrap;
      const fishG = hero.wrap, tailG = hero.tail, pect = hero.pect;
      cam.appendChild(front); // front canvas sits above the fish

      // ------------------------------------------------------------------ text + stamps
      const dim = k.el('div', 'dim', cam);
      const kick = k.el('div', 'kicker kick', cam, 'Where the dust goes');
      const kickW = k.split(kick, 'words');
      const H1 = Kit.headline(k, cam, 'Brake dust carries {hi}copper{/} into rivers.', { x: 118, y: 150, size: 88, width: 1000, cls: 'light hl' });
      gsap.set(H1.words, { yPercent: 115 });
      gsap.set(kickW, { autoAlpha: 0, y: 14 });

      const stampSVG = (id, seed, big, small, w, h) => `
        <svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">
          <defs><filter id="${id}" x="-4%" y="-6%" width="108%" height="112%" color-interpolation-filters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="${seed}" result="n"/>
            <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -13 0 0 0 9.15" result="m"/>
            <feComposite in="SourceGraphic" in2="m" operator="in" result="c"/>
            <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="${seed + 4}" result="w"/>
            <feDisplacementMap in="c" in2="w" scale="7" xChannelSelector="R" yChannelSelector="G"/>
          </filter></defs>
          <g filter="url(#${id})">
            <rect x="6" y="6" width="${w - 12}" height="${h - 12}" rx="22" fill="#CB2F25"/>
            <rect x="22" y="22" width="${w - 44}" height="${h - 44}" rx="12" fill="none" stroke="#FFF4E6" stroke-width="4.5"/>
            <text x="${w / 2}" y="${h * 0.555}" text-anchor="middle" fill="#FFF4E6" style="font: 800 136px 'Inter Tight'; letter-spacing: -0.025em">${big}</text>
            <line x1="${w * 0.22}" x2="${w * 0.78}" y1="${h * 0.66}" y2="${h * 0.66}" stroke="#FFF4E6" stroke-width="3"/>
            <text x="${w / 2}" y="${h - 50}" text-anchor="middle" fill="#FFF4E6" style="font: 700 40px 'JetBrains Mono'; letter-spacing: .32em">${small}</text>
          </g>
        </svg>`;
      const mkStamp = (id, seed, big, small, w, h, cx, cy, rot) => {
        const d = k.el('div', 'stamp', cam);
        d.innerHTML = stampSVG(id, seed, big, small, w, h); // authored markup from this file only (no user input)
        gsap.set(d, { xPercent: -50, yPercent: -50, x: cx, y: cy, rotation: rot, autoAlpha: 0, scale: 2.6 });
        return d;
      };
      const stA = mkStamp('rv-g1', 11, 'Cu &lt; 5 %', 'FROM 2021', 600, 300, 640, 420, -6);
      const stB = mkStamp('rv-g2', 23, 'Cu &lt; 0.5 %', 'FROM 2025', 780, 300, 1240, 650, 4);
      // ink splats around each impact
      const SP = k.rng(31);
      const splat = (cx, cy, w, h) => {
        let s = '';
        for (let i = 0; i < 16; i++) {
          const a = SP() * 6.283, d = 0.56 + SP() * 0.3;
          s += `<circle cx="${(cx + Math.cos(a) * w * d).toFixed(1)}" cy="${(cy + Math.sin(a) * h * d).toFixed(1)}" r="${(2 + SP() * SP() * 9).toFixed(1)}"/>`;
        }
        return s;
      };
      const splA = k.svg(`<svg viewBox="0 0 1920 1080"><g fill="#CB2F25">${splat(640, 420, 600, 300)}</g></svg>`, cam);
      const splB = k.svg(`<svg viewBox="0 0 1920 1080"><g fill="#CB2F25">${splat(1240, 650, 780, 300)}</g></svg>`, cam);
      const splAc = [...splA.querySelectorAll('circle')], splBc = [...splB.querySelectorAll('circle')];
      gsap.set([...splAc, ...splBc], { scale: 0, transformOrigin: '50% 50%' });
      const label = k.el('div', 'label', cam, 'US EPA Copper-Free Brake Initiative');
      gsap.set(label, { autoAlpha: 0, y: 18 });

      // ------------------------------------------------------------------ particles (seeded)
      const R = k.rng(4631);
      const gauss = () => (R() + R() + R() + R() - 2) * 0.87;
      const invIo2 = (p) => (p < 0.5 ? Math.sqrt(p / 2) : 1 - Math.sqrt((1 - p) / 2));
      const grains = [];
      for (let i = 0; i < 860; i++) {
        const r2 = R(), cu = R() < 0.16;
        const g = {
          x0: 10 + 1890 * Math.pow(R(), 1.35), y0: 1009 - 68 * r2 * r2, s: 1.5 + 3.4 * R() * R(), cu,
          lift: 140 + 720 * Math.pow(R(), 0.8), dx: (R() - 0.5) * 280, ph: R() * 6.283,
          x1: R() * 1950, y1: R() * 1110, vs: cu ? 3 + 6 * R() : 10 + 22 * R(), dr: 6 + 16 * R(),
          gx: gauss(), gy: gauss(), w: cu ? 1 : (R() < 0.45 ? 0.8 : 0), front: R() < 0.22, born: 0,
        };
        g.tl = WASH0 + (WASH1 - WASH0) * invIo2(Math.min(1, Math.max(0, (1120 - (g.y0 - 6)) / 1270)));
        grains.push(g);
      }
      // extra copper grains that join the plume during the dive (the cloud must read as a cloud)
      for (let i = 0; i < 300; i++) {
        grains.push({ x0: 0, y0: 0, s: 1.6 + 3.2 * R() * R(), cu: true, ph: R() * 6.283, x1: R() * 1950, y1: R() * 1110,
          vs: 3 + 6 * R(), dr: 6 + 14 * R(), gx: gauss(), gy: gauss(), w: 1, front: R() < 0.25, born: DIVE0 + 0.6 + R() * 1.6 });
      }
      const fbub = Array.from({ length: 70 }, () => ({ x: R() * 1920, t: WASH0 + 0.15 + R() * 0.9, v: 260 + 300 * R(), r: 2 + 6 * R(), ph: R() * 6.28 }));
      const rain = Array.from({ length: 170 }, () => ({ x: R() * 2100 - 120, y: R() * 1400, v: 2100 + 900 * R(), l: 34 + 50 * R(), a: 0.25 + 0.4 * R() }));
      const splashes = Array.from({ length: 40 }, () => ({ x: R() * 1920, ph: R(), f: 1.6 + 1.2 * R() }));
      const motes = Array.from({ length: 140 }, () => ({ x: R() * 1920, y: R() * 1080, vx: 4 + 10 * R(), vy: -3 + 6 * R(), r: 0.6 + 1.6 * R(), ph: R() * 6.28, a: 0.12 + 0.25 * R() }));
      const bubbles = Array.from({ length: 16 }, (_, i) => ({ x: i < 8 ? 90 + R() * 260 : 1600 + R() * 260, v: 50 + 60 * R(), ph: R() * 1200, r: 2 + 5 * R(), wob: R() * 6.28 }));
      const rays = Array.from({ length: 7 }, (_, i) => ({ x: 720 + i * 175 + R() * 60, w: 26 + 70 * R(), a: 0.05 + 0.06 * R(), ph: R() * 6.28 }));
      const blades = [];
      const addClump = (x0, x1, n, hmin, hmax, seed) => {
        const r = k.rng(seed);
        for (let i = 0; i < n; i++) blades.push({ x: x0 + (x1 - x0) * r(), y: 905 + 55 * r(), h: hmin + (hmax - hmin) * r(), w: 12 + 14 * r(),
          ph: r() * 6.28, lean: 20 + 40 * r(), c: ['#2c4f34', '#3a6441', '#4a7849', '#24402c', '#557f4e'][Math.floor(r() * 5)] });
      };
      addClump(20, 380, 19, 260, 640, 5);
      addClump(1560, 1900, 17, 220, 560, 6);
      blades.sort((a, b) => a.y - b.y);
      const fblades = [
        { x: -30, y: 1110, h: 520, w: 46, ph: 0.3, lean: 60, c: '#0a1814' }, { x: 40, y: 1120, h: 380, w: 40, ph: 1.7, lean: 40, c: '#0d1d18' },
        { x: 1890, y: 1110, h: 460, w: 44, ph: 2.4, lean: -50, c: '#0a1814' }, { x: 1830, y: 1125, h: 300, w: 36, ph: 4.1, lean: -30, c: '#0d1d18' },
      ];

      // ------------------------------------------------------------------ pre-rendered layers (lazy, once)
      let P = null;
      const prep = () => {
        if (P) return P;
        P = {};
        const r = k.rng(9001);
        const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
        // street slab: asphalt + base course in cross-section; storm-drain grate in the middle
        const [sl, s] = mk(1920, 140);
        s.fillStyle = '#1b1815'; s.fillRect(0, 0, 1920, 64);
        s.fillStyle = '#28231e'; s.fillRect(0, 64, 1920, 76);
        const spk = ['#2b2723', '#35302b', '#121110', '#3e3832'];
        for (let i = 0; i < 7000; i++) { s.fillStyle = spk[Math.floor(r() * 4)]; s.fillRect(r() * 1920, r() * 62, 1 + r() * 2.2, 1 + r() * 2.2); }
        const stn = ['#3a342e', '#2f2a25', '#463f37', '#221e1a'];
        for (let i = 0; i < 700; i++) { s.fillStyle = stn[Math.floor(r() * 4)]; s.beginPath(); const rx = 3 + r() * 10; s.ellipse(r() * 1920, 68 + r() * 70, rx, rx * (0.5 + 0.3 * r()), r() * 3, 0, 6.283); s.fill(); }
        s.fillStyle = 'rgba(0,0,0,.4)'; s.fillRect(0, 62, 1920, 3);
        const gS = s.createLinearGradient(0, 0, 0, 14); gS.addColorStop(0, 'rgba(235,215,185,.34)'); gS.addColorStop(1, 'rgba(235,215,185,0)');
        s.fillStyle = gS; s.fillRect(0, 0, 1920, 14);
        s.clearRect(700, 0, 520, 140);
        const gw = s.createLinearGradient(0, 0, 0, 140); gw.addColorStop(0, '#4a443d'); gw.addColorStop(1, '#25211d');
        s.fillStyle = gw; s.fillRect(676, 0, 24, 140); s.fillRect(1220, 0, 24, 140);
        for (let x = 704; x < 1214; x += 42) {
          const gb = s.createLinearGradient(0, 0, 0, 56); gb.addColorStop(0, '#7a7064'); gb.addColorStop(0.3, '#554d44'); gb.addColorStop(1, '#2a2622');
          s.fillStyle = gb; s.fillRect(x, 2, 22, 54);
          s.fillStyle = 'rgba(255,232,200,.3)'; s.fillRect(x, 2, 22, 2);
        }
        s.fillStyle = '#3b352f'; s.fillRect(700, 0, 520, 4);
        P.slab = sl;
        // river bed
        const [bd, b] = mk(1920, 280);
        b.beginPath(); b.moveTo(0, 280);
        for (let x = 0; x <= 1920; x += 30) b.lineTo(x, 56 + 14 * Math.sin(x * 0.004 + 1) + 9 * Math.sin(x * 0.013 + 2));
        b.lineTo(1920, 280); b.closePath();
        const gb = b.createLinearGradient(0, 40, 0, 280); gb.addColorStop(0, '#3d5652'); gb.addColorStop(0.35, '#394039'); gb.addColorStop(1, '#25261f');
        b.fillStyle = gb; b.fill();
        b.save(); b.clip();
        const sand = ['#5b635c', '#4b4f47', '#6d6c5e', '#3b3f39'];
        b.globalAlpha = 0.5;
        for (let i = 0; i < 9000; i++) { b.fillStyle = sand[Math.floor(r() * 4)]; b.fillRect(r() * 1920, 40 + r() * 240, 1 + r() * 1.6, 1 + r() * 1.6); }
        b.globalAlpha = 1; b.restore();
        const pal = ['#8a8270', '#6e6a5c', '#9b8f76', '#5d5f57', '#7a705e', '#a39882', '#66604f'].map(hex);
        const water = hex('#2f6068');
        const peb = [];
        for (let i = 0; i < 300; i++) { const d = r(); peb.push({ d, x: r() * 1980 - 30, y: 70 + d * 200 + (r() - 0.5) * 18, c: pal[Math.floor(r() * pal.length)], q: r() }); }
        peb.sort((a, c) => a.d - c.d);
        for (const p of peb) {
          const rx = 7 + 50 * p.d * p.d + p.q * 10, ry = rx * (0.48 + 0.18 * p.q);
          const base = mixc(p.c, water, (1 - p.d) * 0.6);
          b.fillStyle = 'rgba(0,0,0,.33)'; b.beginPath(); b.ellipse(p.x + rx * 0.12, p.y + ry * 0.55, rx * 1.05, ry * 0.5, 0, 0, 6.283); b.fill();
          const gr = b.createRadialGradient(p.x - rx * 0.35, p.y - ry * 0.5, 0, p.x, p.y, rx * 1.25);
          gr.addColorStop(0, rgba(mixc(base, [235, 240, 225], 0.32))); gr.addColorStop(0.55, rgba(base)); gr.addColorStop(1, rgba(mixc(base, [10, 14, 12], 0.45)));
          b.fillStyle = gr; b.beginPath(); b.ellipse(p.x, p.y, rx, ry, (p.q - 0.5) * 0.4, 0, 6.283); b.fill();
          b.strokeStyle = 'rgba(200,236,226,.16)'; b.lineWidth = 1.5; b.beginPath(); b.ellipse(p.x, p.y, rx * 0.92, ry * 0.86, (p.q - 0.5) * 0.4, 3.6, 5.9); b.stroke();
        }
        const fade = b.createLinearGradient(0, 30, 0, 110); fade.addColorStop(0, 'rgba(23,70,80,.55)'); fade.addColorStop(1, 'rgba(23,70,80,0)');
        b.globalCompositeOperation = 'source-atop'; b.fillStyle = fade; b.fillRect(0, 0, 1920, 120); b.globalCompositeOperation = 'source-over';
        P.bed = bd;
        // far rocks (hazy, mid-distance)
        const [fr, f] = mk(1920, 340);
        f.filter = 'blur(5px)';
        const rocks = [[180, 250, 300, 150], [560, 280, 170, 70], [1010, 270, 380, 120], [1390, 285, 150, 60], [1700, 255, 280, 135]];
        for (const [x, y, rx, ry] of rocks) {
          const ph = [r() * 6.28, r() * 6.28, r() * 6.28];
          const g = f.createLinearGradient(0, y - ry, 0, y + 40); g.addColorStop(0, 'rgba(50,104,110,.55)'); g.addColorStop(1, 'rgba(24,66,74,.75)');
          f.fillStyle = g; f.beginPath(); f.moveTo(x - rx * 1.1, 340);
          for (let i = 0; i <= 28; i++) {
            const a = Math.PI + Math.PI * i / 28;
            const n = 1 + 0.09 * Math.sin(a * 3 + ph[0]) + 0.06 * Math.sin(a * 7 + ph[1]) + 0.04 * Math.sin(a * 13 + ph[2]);
            f.lineTo(x + Math.cos(a) * rx * n, y + 30 + Math.sin(a) * ry * n * (0.8 + 0.2 * Math.cos(a * 2)));
          }
          f.lineTo(x + rx * 1.1, 340); f.fill();
        }
        f.filter = 'none';
        P.far = fr;
        // caustic texture (Voronoi cell edges, horizontally tileable)
        const CW = 400, CH = 110, [cs, c] = mk(CW, CH), img = c.createImageData(CW, CH);
        const pts = Array.from({ length: 46 }, () => [r() * CW, r() * CH]);
        for (let y = 0; y < CH; y++) for (let x = 0; x < CW; x++) {
          let d1 = 1e9, d2 = 1e9;
          for (const [px, py] of pts) for (const ox of [-CW, 0, CW]) { const dx = x - px - ox, dy = y - py, d = dx * dx + dy * dy; if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) d2 = d; }
          const e = Math.sqrt(d2) - Math.sqrt(d1), v = Math.max(0, 1 - e / 5);
          const o = (y * CW + x) * 4; img.data[o] = 215; img.data[o + 1] = 250; img.data[o + 2] = 240; img.data[o + 3] = Math.round(255 * v * v);
        }
        c.putImageData(img, 0, 0);
        P.caus = cs;
        // copper glow sprite
        const [gl, q] = mk(64, 64), rg = q.createRadialGradient(32, 32, 0, 32, 32, 32);
        rg.addColorStop(0, 'rgba(255,178,96,1)'); rg.addColorStop(0.28, 'rgba(244,128,48,.45)'); rg.addColorStop(1, 'rgba(240,110,30,0)');
        q.fillStyle = rg; q.fillRect(0, 0, 64, 64);
        P.glow = gl;
        return P;
      };

      // ------------------------------------------------------------------ fish path (pure function of T, A)
      const fishAt = (T, A) => {
        const s = seg(T, F0, F1), e = o2(s);
        let x = -720 + (1340 + 720) * e;
        let y = CY + 30 + 46 * Math.sin(s * Math.PI * 1.5) * (1 - 0.7 * s) + 9 * Math.sin(A * 1.05) * sm(F1 - 1, F1 + 0.5, T);
        let rot = -Math.cos(s * Math.PI * 1.5) * 7 * (1 - 0.7 * s) * (1 - s);
        const u = T - I1;
        if (u > 0) { const q = seg(u, 0.02, 0.9); x += 1500 * q * q * (0.35 + 0.65 * q); y -= 150 * q * q; rot -= 14 * sm(0, 0.25, u); }
        const v = s > 0 && s < 1 ? 2 * (1 - s) * 2060 / (F1 - F0) : (u > 0 && u < 0.9 ? 3000 : 0);
        return { x, y, rot, v: Math.min(1, v / 1400) };
      };

      function drawBlade(c, bl, A, off, k2) {
        const N = 14, pts = [];
        for (let i = 0; i <= N; i++) {
          const s = i / N;
          const sway = (bl.lean * s * s) + 34 * s * s * Math.sin(A * 0.8 + bl.ph - s * 1.4) * k2;
          pts.push([bl.x + sway, bl.y + off - bl.h * s, bl.w * Math.pow(1 - s, 0.7) * 0.5 + 0.6]);
        }
        c.beginPath();
        for (let i = 0; i <= N; i++) { const [x, y, w] = pts[i]; i ? c.lineTo(x - w, y) : c.moveTo(x - w, y); }
        for (let i = N; i >= 0; i--) { const [x, y, w] = pts[i]; c.lineTo(x + w, y); }
        c.closePath(); c.fillStyle = bl.c; c.fill();
        c.strokeStyle = 'rgba(190,230,170,.13)'; c.lineWidth = 1.2; c.beginPath();
        for (let i = 0; i <= N; i++) { const [x, y] = pts[i]; i ? c.lineTo(x, y) : c.moveTo(x, y); }
        c.stroke();
      }

      // ------------------------------------------------------------------ the frame
      const render = (T, A) => {
        ctx.clearRect(0, 0, W, H); fx.clearRect(0, 0, W, H);
        const F = fishAt(T, A);
        const fishOn = T > F0 && F.x < 2500 && F.x > -700;
        fishG.style.display = fishOn ? '' : 'none';
        if (fishOn) {
          fishG.style.transform = `translate(${F.x.toFixed(1)}px,${F.y.toFixed(1)}px) rotate(${F.rot.toFixed(2)}deg) scale(1.06) translate(-300px,0)`;
          const amp = 7 + 15 * F.v;
          tailG.setAttribute('transform', `rotate(${(amp * Math.sin(A * 8.5)).toFixed(2)} 118 0)`);
          pect.setAttribute('transform', `rotate(${(10 * Math.sin(A * 3.1 + 1)).toFixed(2)} 466 24)`);
        }
        // b2: a small school follows the trout and darts across while the stamps fall
        for (const f of school) {
          const u = (T - (B1 + f.d)) / f.dur;
          const on = u > 0 && u < 1;
          f.wrap.style.display = on ? '' : 'none';
          if (!on) continue;
          const e = u * (0.75 + 0.25 * u);                       // quick dash, slightly accelerating
          const x = -380 + 2650 * e, y = f.y - 120 * e + f.amp * Math.sin(u * 7 + f.ph);
          const rot = -6 - 10 * e + 8 * Math.cos(u * 7 + f.ph) * 0.4;
          f.wrap.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${rot.toFixed(2)}deg) scale(${f.sc.toFixed(3)}) translate(-300px,0)`;
          f.tail.setAttribute('transform', `rotate(${(22 * Math.sin(A * 11 + f.ph)).toFixed(2)} 118 0)`);
        }
        if (T < 0.02) return;
        const p = prep();
        const wl = WL(T), cy = CAMY(T), pc = cy / CAM, off = CAM - cy;
        const tilt = 1 - seg(T, WASH0, WASH1);
        const surf = (x) => wl + 15 * Math.sin(x * 0.0062 + T * 4.1) + 8 * Math.sin(x * 0.017 - T * 6.3) + (x - 960) * 0.05 * tilt;
        const covered = wl < -70;
        const st = stopsAt(pc);
        const sy = SLAB - cy;

        // --- water body
        if (T > WASH0) {
          ctx.save();
          if (!covered) {
            ctx.beginPath(); ctx.moveTo(0, H + 10);
            for (let x = 0; x <= W; x += 24) ctx.lineTo(x, surf(x));
            ctx.lineTo(W, H + 10); ctx.closePath(); ctx.clip();
          }
          const g = ctx.createLinearGradient(0, 0, 0, H);
          g.addColorStop(0, rgba(st[0])); g.addColorStop(0.5, rgba(st[1])); g.addColorStop(1, rgba(st[2]));
          ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

          // --- river world (fades in as the camera arrives)
          const ra = sm(0.42, 0.97, pc);
          if (ra > 0) {
            ctx.globalAlpha = ra;
            ctx.globalCompositeOperation = 'lighter';
            const sun = ctx.createRadialGradient(1500, -200, 0, 1500, -200, 1300);
            sun.addColorStop(0, 'rgba(120,200,200,.22)'); sun.addColorStop(1, 'rgba(120,200,200,0)');
            ctx.fillStyle = sun; ctx.fillRect(0, 0, W, H);
            for (const r of rays) {
              const sway = 34 * Math.sin(A * 0.21 + r.ph), a = r.a * (0.7 + 0.3 * Math.sin(A * 0.53 + r.ph * 2));
              const x0 = r.x + sway, x1 = x0 - 300;
              const gr = ctx.createLinearGradient(0, 0, 0, H);
              gr.addColorStop(0, `rgba(200,240,232,${a})`); gr.addColorStop(0.75, `rgba(200,240,232,${a * 0.25})`); gr.addColorStop(1, 'rgba(200,240,232,0)');
              ctx.fillStyle = gr; ctx.beginPath();
              ctx.moveTo(x0 - r.w / 2, off * 0.4); ctx.lineTo(x0 + r.w / 2, off * 0.4); ctx.lineTo(x1 + r.w * 1.8, H); ctx.lineTo(x1 - r.w * 1.8, H); ctx.fill();
            }
            ctx.globalCompositeOperation = 'source-over';
            const sh = ctx.createRadialGradient(520, 210, 0, 520, 210, 820); // shade behind the headline
            sh.addColorStop(0, 'rgba(3,14,18,.5)'); sh.addColorStop(1, 'rgba(3,14,18,0)');
            ctx.fillStyle = sh; ctx.fillRect(0, 0, W, H);
            ctx.drawImage(p.far, 0, 640 + off * 0.85);
            for (const bl of blades) drawBlade(ctx, bl, A, off, 1);
            ctx.drawImage(p.bed, 0, 820 + off);
            ctx.globalCompositeOperation = 'lighter';
            ctx.globalAlpha = ra * 0.16;
            const cx1 = wrap(A * 22, 0, 960), cx2 = wrap(-A * 15, 0, 1200);
            for (let i = -1; i < 3; i++) ctx.drawImage(p.caus, i * 960 + cx1, 870 + off, 960, 230);
            ctx.globalAlpha = ra * 0.10;
            for (let i = -1; i < 3; i++) ctx.drawImage(p.caus, i * 1200 + cx2, 880 + off, 1200, 260);
            ctx.globalCompositeOperation = 'source-over';
            ctx.fillStyle = 'rgb(215,240,232)';
            for (const m of motes) {
              const x = wrap(m.x + A * m.vx + 20 * Math.sin(A * 0.3 + m.ph), -10, 1930), y = wrap(m.y + A * m.vy + off * 0.6, -10, 1090);
              ctx.globalAlpha = ra * m.a; ctx.beginPath(); ctx.arc(x, y, m.r, 0, 6.283); ctx.fill();
            }
            ctx.globalAlpha = 1;
          }

          // water pouring through the grate gaps
          const flow = sm(0.45, 0.95, T);
          if (flow > 0 && sy < H && sy > -520) {
            const cg = ctx.createLinearGradient(0, sy, 0, sy + 420);
            cg.addColorStop(0, `rgba(185,225,218,${0.34 * flow})`); cg.addColorStop(1, 'rgba(185,225,218,0)');
            ctx.fillStyle = cg;
            for (let x = 726; x < 1214; x += 42) ctx.fillRect(x + 1, sy + 50, 16, 370);
            ctx.strokeStyle = `rgba(225,245,240,${0.5 * flow})`; ctx.lineWidth = 2; ctx.beginPath();
            for (let x = 726, j = 0; x < 1214; x += 42, j++) for (let i = 0; i < 4; i++) {
              const yy = wrap(T * 820 + i * 105 + j * 37, 0, 420);
              ctx.moveTo(x + 5 + (i % 3) * 4, sy + 50 + yy); ctx.lineTo(x + 5 + (i % 3) * 4, sy + 50 + Math.min(420, yy + 46));
            }
            ctx.stroke();
          }
          ctx.restore();
        }
        // --- the street slab with its storm-drain grate (world y SLAB); fades in under S0's dust first
        if (sy + 140 < H && sy > -720 && T > WASH0) {
          const ug = ctx.createLinearGradient(0, sy + 140, 0, sy + 720);
          ug.addColorStop(0, 'rgba(26,22,19,1)'); ug.addColorStop(0.6, 'rgba(16,14,12,.92)'); ug.addColorStop(1, 'rgba(10,14,15,0)');
          ctx.fillStyle = ug; ctx.fillRect(0, sy + 140, 676, 580); ctx.fillRect(1244, sy + 140, 676, 580);
          const wg = ctx.createLinearGradient(0, sy + 140, 0, sy + 720);
          wg.addColorStop(0, 'rgba(70,64,56,1)'); wg.addColorStop(1, 'rgba(40,40,38,0)');
          ctx.fillStyle = wg; ctx.fillRect(668, sy + 140, 18, 580); ctx.fillRect(1234, sy + 140, 18, 580);
        }
        if (sy < H && sy > -160) {
          ctx.globalAlpha = sm(0.05, 0.3, T); ctx.drawImage(p.slab, 0, sy); ctx.globalAlpha = 1;
          const tint = sm(0.35, 0.7, T) * 0.3;
          if (tint > 0) { ctx.fillStyle = `rgba(40,72,70,${tint})`; ctx.fillRect(0, sy, 676, 140); ctx.fillRect(1244, sy, 676, 140); ctx.fillRect(676, sy, 568, 58); }
        }

        // --- grains
        const glowK = Kit.lerp(0.45, 0.7, sm(DIVE1 - 0.6, B0, T)) + 0.45 * sm(B0 + 0.3, B0 + 1.8, T) - 0.25 * sm(I1, I1 + 0.6, T);
        const cloudK = io2(seg(T, DIVE0 + 0.9, B0 + 0.2));
        const blend = io2(seg(T, DIVE0 + 0.25, DIVE1 + 0.1));
        const fishActive = T > F0 - 0.1 && T < I1 + 1;
        const cosr = Math.cos(F.rot * Math.PI / 180), sinr = Math.sin(F.rot * Math.PI / 180);
        const cs = [], frontQ = [];
        const gr = Math.round(Kit.lerp(168, 150, blend)), gg = Math.round(Kit.lerp(160, 146, blend)), gb = Math.round(Kit.lerp(146, 136, blend));
        for (const g of grains) {
          let x, y, al = 1, sz = g.s;
          if (g.born === 0) {
            const u = T - g.tl;
            if (u < 0 && blend === 0) continue;
            const uu = Math.max(0, u);
            const ax = g.x0 + g.dx * (1 - Math.exp(-1.2 * uu)) + 14 * Math.sin(uu * 2.2 + g.ph) * Math.min(1, uu);
            const ay = g.y0 - g.lift * (1 - Math.exp(-1.6 * uu)) + 10 * Math.cos(uu * 1.7 + g.ph) * Math.min(1, uu) - cy * 0.22;
            x = ax; y = ay;
            if (blend > 0) {
              const rx = wrap(g.x1 + g.dr * A + 18 * Math.sin(A * 0.35 + g.ph), -30, 1950), ry = wrap(g.y1 + g.vs * A, -30, 1110);
              x = Kit.lerp(ax, rx, blend); y = Kit.lerp(ay, ry, blend);
              if (u < 0) al = blend;
            }
          } else {
            al = sm(g.born, g.born + 0.8, T);
            if (al <= 0) continue;
            x = wrap(g.x1 + g.dr * A + 18 * Math.sin(A * 0.35 + g.ph), -30, 1950); y = wrap(g.y1 + g.vs * A, -30, 1110);
          }
          if (blend > 0) {
            if (g.w > 0 && cloudK > 0) {
              const rr = Math.hypot(g.gx, g.gy), th = A * 0.07 / (0.45 + rr);
              const qx = g.gx * Math.cos(th) - g.gy * Math.sin(th), qy = g.gx * Math.sin(th) + g.gy * Math.cos(th);
              const tx = CX + qx * 380 + 30 * Math.sin(A * 0.23 + g.ph), ty = CY + qy * 165 + 22 * Math.sin(A * 0.31 + g.ph * 1.3);
              const k2 = cloudK * g.w * (1 - 0.65 * sm(I1, I1 + 1.4, T));
              x = Kit.lerp(x, tx, k2); y = Kit.lerp(y, ty, k2);
            }
            sz *= 1 + 0.55 * blend;
            al *= sm(-30, 20, y) * (1 - sm(1060, 1110, y));
            if (fishActive) { // the trout parts the cloud
              const dx = x - F.x, dy = y - F.y, lx = dx * cosr + dy * sinr, ly = -dx * sinr + dy * cosr;
              const e = (lx / 350) ** 2 + (ly / 100) ** 2;
              if (e < 1.7) { const push = (1.7 - e) / 1.7; y += Math.sign(ly || 1) * push * 58; x -= push * 26; }
              const wx = lx + 420, e2 = (wx / 260) ** 2 + (ly / 70) ** 2; // wake behind the tail
              if (e2 < 1) { const q = 1 - e2; x += Math.sin(ly * 0.08 + A * 3) * 18 * q; y += Math.cos(wx * 0.05 + A * 2.4) * 14 * q; }
            }
          }
          if (al <= 0.01) continue;
          if (g.front && blend > 0.5) { frontQ.push([x, y, sz, al, g.cu]); continue; }
          if (g.cu) cs.push([x, y, sz, al]);
          else { ctx.fillStyle = `rgba(${gr},${gg},${gb},${al * 0.9})`; ctx.fillRect(x, y, sz, sz); }
        }
        const drawCu = (c, list, gk) => {
          c.fillStyle = 'rgb(240,150,72)';
          for (const [x, y, s, a] of list) { c.globalAlpha = a; c.fillRect(x, y, s, s); }
          c.globalCompositeOperation = 'lighter';
          for (const [x, y, s, a] of list) { const r = s * (2.5 + 1.7 * gk); c.globalAlpha = a * Math.min(1, 0.26 + 0.36 * gk); c.drawImage(p.glow, x + s / 2 - r, y + s / 2 - r, r * 2, r * 2); }
          c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1;
        };
        const hz = cloudK * (0.07 + 0.08 * sm(B0 + 0.3, B0 + 1.8, T)) * (1 - 0.6 * sm(I1, I1 + 1.2, T));
        if (hz > 0.002) { // copper haze over the cloud
          ctx.globalCompositeOperation = 'lighter';
          const hg = ctx.createRadialGradient(CX, CY, 0, CX, CY, 520);
          hg.addColorStop(0, `rgba(240,130,50,${hz})`); hg.addColorStop(1, 'rgba(240,130,50,0)');
          ctx.save(); ctx.translate(CX, CY); ctx.scale(1, 0.55); ctx.translate(-CX, -CY); ctx.fillStyle = hg; ctx.fillRect(0, -H, W, H * 3); ctx.restore();
          ctx.globalCompositeOperation = 'source-over';
        }
        drawCu(ctx, cs, glowK);

        // --- water surface line during the flood
        if (T > WASH0 && !covered) {
          ctx.beginPath();
          for (let x = 0; x <= W; x += 24) x ? ctx.lineTo(x, surf(x)) : ctx.moveTo(x, surf(x));
          ctx.strokeStyle = 'rgba(160,215,210,.22)'; ctx.lineWidth = 10; ctx.stroke();
          ctx.strokeStyle = 'rgba(225,245,238,.75)'; ctx.lineWidth = 2.4; ctx.stroke();
          ctx.strokeStyle = 'rgba(220,240,236,.5)'; ctx.lineWidth = 1.5;
          for (const s of splashes) {
            const ph = wrap(T * s.f + s.ph, 0, 1), y = surf(s.x);
            if (y < -10 || y > H + 10) continue;
            ctx.globalAlpha = (1 - ph) * 0.8 * (1 - sm(1.4, 1.8, T)); ctx.beginPath(); ctx.ellipse(s.x, y, 4 + 26 * ph, 2 + 6 * ph, 0, 0, 6.283); ctx.stroke();
          }
          ctx.globalAlpha = 1;
        }

        // --- front layer: near grains, foreground weeds, bubbles, rain
        drawCu(fx, frontQ.filter((q) => q[4]), glowK);
        fx.fillStyle = 'rgba(160,156,146,.9)';
        for (const q of frontQ) if (!q[4]) { fx.globalAlpha = q[3]; fx.fillRect(q[0], q[1], q[2] * 1.3, q[2] * 1.3); }
        fx.globalAlpha = 1;
        const fa = sm(0.6, 0.98, pc);
        if (fa > 0) {
          fx.globalAlpha = fa;
          for (const bl of fblades) drawBlade(fx, bl, A, off * 1.15, 1.2);
          fx.strokeStyle = 'rgba(220,245,240,.55)'; fx.lineWidth = 1.4;
          for (const b of bubbles) {
            const y = 960 + off - wrap(A * b.v + b.ph, 0, 1100), x = b.x + 10 * Math.sin(A * 2 + b.wob + y * 0.01);
            fx.beginPath(); fx.arc(x, y, b.r, 0, 6.283); fx.stroke();
          }
          fx.globalAlpha = 1;
        }
        if (T > WASH0 && T < DIVE1) { // air escaping from the street as the flood passes
          fx.strokeStyle = 'rgba(220,240,236,.6)'; fx.lineWidth = 1.5;
          for (const b of fbub) {
            const u = T - b.t; if (u < 0 || u > 1.6) continue;
            const y = 1005 - u * b.v - cy * 0.5, x = b.x + 8 * Math.sin(u * 9 + b.ph);
            fx.globalAlpha = (1 - u / 1.6) * 0.8; fx.beginPath(); fx.arc(x, y, b.r, 0, 6.283); fx.stroke();
          }
          fx.globalAlpha = 1;
        }
        const rainA = sm(0, 0.35, T) * (1 - sm(1.35, 1.8, T));
        if (rainA > 0) {
          fx.strokeStyle = 'rgb(205,222,230)'; fx.lineWidth = 1.6; fx.lineCap = 'round';
          for (const d of rain) {
            const y = wrap(d.y + T * d.v, -200, 1250), x = d.x + y * 0.12;
            const ys = T > WASH0 ? surf(x) : 1010;
            if (y - d.l > ys) continue;
            const yb = Math.min(y, ys);
            fx.globalAlpha = rainA * d.a; fx.beginPath(); fx.moveTo(x - d.l * 0.12, yb - d.l); fx.lineTo(x, yb); fx.stroke();
          }
          fx.globalAlpha = 1;
        }
      };

      // ------------------------------------------------------------------ timeline
      tl.call(k.sfx('splash', { gain: 0.45, rate: 0.9 }), null, 0.05);
      tl.call(k.sfx('splash', { gain: 0.7 }), null, WASH0 + 0.25);
      tl.call(k.sfx('bubbles', { gain: 0.6 }), null, WASH0 + 0.9);
      tl.call(k.sfx('whoosh', { gain: 0.7, rate: 0.8 }), null, DIVE0 + 0.2);
      tl.call(k.sfx('drop', { gain: 0.4 }), null, DIVE0 + 1.0);
      tl.call(k.sfx('shimmer', { gain: 0.55 }), null, DIVE1 - 0.5);
      tl.to(kickW, { autoAlpha: 1, y: 0, duration: 0.8, ease: 'expo.out', stagger: 0.08 }, DIVE1 - 0.2);
      tl.addLabel('b0', B0);

      // b1 — the trout swims through the copper cloud
      tl.call(k.sfx('bubbles', { gain: 0.45, rate: 1.1 }), null, F0 + 0.3);
      tl.call(k.sfx('swell', { gain: 0.45 }), null, F0 + 0.9);
      Kit.rise(tl, H1.words, F0 + 1.4, { dur: 1.1, stagger: 0.07 });
      tl.call(k.source('Gautier di Confiengo & Faga, 2022; Raghunathan et al., 2024'), null, F0 + 1.5);
      tl.addLabel('b1', B1);

      // b2 — the law slams down
      tl.to(cam, { scale: 1.045, duration: 0.7, ease: 'power2.inOut' }, B1);
      Kit.sink(tl, H1.words, B1, { dur: 0.45 });
      tl.to(kickW, { autoAlpha: 0, y: -10, duration: 0.35, ease: 'power2.in' }, B1);
      tl.to(dim, { opacity: 1, duration: 0.6, ease: 'power2.out' }, B1 + 0.1);
      tl.call(k.source('U.S. EPA, n.d.'), null, I1);
      const slam = (st, spl, at) => {
        tl.fromTo(st, { autoAlpha: 0, scale: 2.6 }, { autoAlpha: 1, scale: 1, duration: 0.26, ease: 'power4.in', immediateRender: false }, at - 0.26);
        tl.to(st, { scale: 0.965, duration: 0.05, ease: 'power1.out' }, at);
        tl.to(st, { scale: 1, duration: 0.5, ease: 'back.out(3)' }, at + 0.05);
        tl.to(spl, { scale: 1, duration: 0.18, ease: 'expo.out', stagger: 0.008 }, at);
        tl.call(k.sfx('stamp', { gain: 0.9 }), null, at - 0.02);
        tl.call(k.sfx('slam', { gain: 0.85 }), null, at);
        Kit.shake(tl, cam, at, 22, 0.45, 8);
      };
      slam(stA, splAc, I1);
      slam(stB, splBc, I2);
      tl.to(label, { autoAlpha: 1, y: 0, duration: 0.8, ease: 'expo.out' }, I2 + 0.55);
      tl.call(k.sfx('pop', { gain: 0.4 }), null, I2 + 0.55);
      tl.addLabel('b2', B2);

      render(0, 0);
      return {
        tl,
        ambient(at) { render(tl.time(), at); },
      };
    },
  });
})();
