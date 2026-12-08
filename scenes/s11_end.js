/* S11 — Two futures. A VHS rewind scrubs back through the talk to S0's Outline slide. "Conclusions" takes the
   title, the white page turns into a sunrise valley (river, road, forest, birds), then a line drops through the
   middle and the right half of the SAME valley dies: smog, ash, copper-brown river, bare trees, dusty traffic.
   The five conclusions are written across both worlds; the line drifts ±20 % around the centre — the future is
   not decided yet. Finally the conclusions crumble (fireflies on the green side, ash on the dark side) and one
   line remains. Everything drawn is a pure function of timeline time T and ambient time A.
   innerHTML below only ever receives static markup authored in this file (no user input). */
(() => {
  const W = 1920, H = 1080;
  const lerp = (a, b, t) => a + (b - a) * t;
  const seg = (t, a, b) => Math.min(1, Math.max(0, (t - a) / (b - a)));
  const sm = (a, b, x) => { const t = seg(x, a, b); return t * t * (3 - 2 * t); };
  const wrap = (v, a, b) => a + ((((v - a) % (b - a)) + (b - a)) % (b - a));

  // ---- timeline constants (scene-local seconds)
  const RW0 = 0.3, RW1 = 1.55;                 // VHS rewind
  const B0 = 2.6;
  const PAGE0 = 4.0, PAGE1 = 5.2;              // white page fades into the sky
  const RISE = [[4.05, 1.7, 240], [4.2, 1.7, 360], [4.35, 1.6, 480]]; // far / mid / near: start, dur, from-y
  const SETTLED = 6.0;                         // rise done -> merged static canvas
  const LIVE0 = 5.5, LIVE1 = 6.6;              // ambient life fades in
  const LINE0 = 5.7, LINE1 = 6.35;             // divider drops
  const DIE0 = 6.4, DIE1 = 7.8;                // right half dies
  const L0 = 7.3, LSTEP = 0.5;                 // conclusion lines
  const B1 = 10.6;
  const SWAY0 = 7.8, SWAY1 = B1;               // sway amplitude ramps in
  const D0 = 10.9;                             // conclusions crumble
  const B2 = 15.2;
  const AMP = 0.2 * W;                         // ±20 % of the screen around the centre

  // divider position: slow, elegant, never a full wipe (|offset| <= AMP)
  const sway = (A) => 0.72 * Math.sin(A * 0.37 + 0.4) + 0.28 * Math.sin(A * 0.83 + 2.1);
  const divX = (T, A) => W / 2 + AMP * sm(SWAY0, SWAY1, T) * sway(A);

  // ---- shared landscape geometry (both worlds use the same valley)
  const FAR = [[0, 722], [200, 708], [380, 690], [520, 655], [640, 628], [760, 646], [880, 606], [960, 652], [1060, 612],
    [1200, 560], [1340, 522], [1480, 470], [1600, 522], [1720, 482], [1820, 532], [1920, 506]];
  const MID = [[0, 778], [260, 750], [560, 774], [820, 748], [960, 780], [1100, 750], [1400, 730], [1700, 754], [1920, 740]];
  const RY0 = 652;                                                         // river source (valley)
  const rcx = (y) => 960 + 95 * Math.sin((y - RY0) / 85) * Math.min(1, (y - RY0) / 220);
  // half-width: upstream it narrows with distance (perspective), below the bridge the original linear widening
  const rhw = (y) => {
    const u = Math.max(0, y - RY0) / 218, up = 3 + 135 * u * u, down = 4 + (y - RY0) * 0.62;
    return lerp(up, down, sm(850, 900, y));
  };
  const ROAD = 800, ROADH = 20;
  const SUN = { x: 250, y: 668 };

  const interp = (P, x) => {
    for (let i = 1; i < P.length; i++) if (x <= P[i][0]) {
      const t = (x - P[i - 1][0]) / (P[i][0] - P[i - 1][0]), e = t * t * (3 - 2 * t);
      return lerp(P[i - 1][1], P[i][1], e);
    }
    return P[P.length - 1][1];
  };
  const ridge = (P, rough, R) => {
    const out = []; let n1 = 0, n2 = 0;
    for (let x = -10; x <= W + 10; x += 6) {
      n1 = n1 * 0.82 + (R() - 0.5) * rough; n2 = n2 * 0.5 + (R() - 0.5) * rough * 0.5;
      out.push([x, interp(P, Math.max(0, Math.min(W, x))) + n1 + n2]);
    }
    return out;
  };

  Deck.scene({
    id: 'end', title: 'Two futures', speaker: 'Furkan', music: 'end', hud: 'none',
    holds: [1.5, 10, 5.3],
    notes: [
      '(Let the tape rewind.) Remember the boring outline we started with? Let us fill it in properly this time.',
      'Same valley, same river, same road, same cars — two futures. The line between them is not fixed; it moves with every pad we design. Five conclusions. Copper-free pads can match copper in wear — but not reliably. Copper still wins when it gets hot. Every substitute family has a weak spot. The evidence is hard to compare. And zero copper is not enough for Euro 7.',
      'So zero copper is not the finish line — low wear is. Thank you; I am happy to take your questions.',
    ],
    build(root, k) {
      const { gsap } = k;
      const tl = gsap.timeline({ paused: true });
      const clamp = Kit.clamp;
      const css = k.el('style', '', root);
      css.textContent = `
        .s-end .ppt { inset: 0; font-family: Calibri, Carlito, 'Segoe UI', Arial, sans-serif; color: #1F3864; }
        .s-end .ppt > * { position: absolute; }
        .s-end .ppt-bg { inset: 0; background: #fff; }
        .s-end .ppt-bar { left: 0; right: 0; top: 0; height: 26px; background: linear-gradient(90deg,#2F5597,#5B9BD5); }
        .s-end .ppt-title { left: 150px; top: 110px; font-size: 64px; line-height: 1.1; font-weight: 400; }
        .s-end .ppt-title span { display: inline-block; }
        .s-end .ppt-list { left: 150px; top: 250px; margin: 0; padding-left: 44px; font-size: 46px; line-height: 1.62; color: #262626; list-style: none; }
        .s-end .ppt-list li { position: relative; white-space: nowrap; }
        .s-end .bul { color: #2F5597; display: inline-block; width: 44px; margin-left: -44px; }
        .s-end .old { display: inline-block; }
        .s-end .ppt-foot { left: 60px; right: 60px; bottom: 30px; display: flex; justify-content: space-between; font-size: 22px; color: #8c8c8c; border-top: 2px solid #d9d9d9; padding-top: 10px; }
        .s-end .layer { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; }
        .s-end .clipw { left: 0; top: 0; width: 1920px; height: 1080px; overflow: hidden; will-change: transform; }
        .s-end .clipw > .inner { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; will-change: transform; }
        .s-end .inner > * { position: absolute; }
        .s-end .sun { left: ${SUN.x - 700}px; top: ${SUN.y - 700}px; width: 1400px; height: 1400px; }
        .s-end .sun > * { position: absolute; inset: 0; border-radius: 50%; }
        .s-end .sun .glo { background: radial-gradient(circle, rgba(255,246,214,1) 0 4.6%, rgba(255,214,120,.95) 5.4%, rgba(255,205,120,.38) 9%, rgba(255,226,170,.16) 24%, rgba(255,236,200,0) 50%); }
        .s-end .sun .rays { background: repeating-conic-gradient(from 0deg, rgba(255,232,160,.20) 0deg 5deg, rgba(255,232,160,0) 5deg 15deg);
          -webkit-mask-image: radial-gradient(circle, #000 0 6%, rgba(0,0,0,.6) 20%, transparent 48%); mask-image: radial-gradient(circle, #000 0 6%, rgba(0,0,0,.6) 20%, transparent 48%); will-change: transform; }
        .s-end .scrim { left: 0; top: 0; width: 1920px; height: 1080px; pointer-events: none; }
        .s-end .scrimG1 { background: radial-gradient(ellipse 980px 420px at 720px 400px, rgba(252,250,240,.62), rgba(252,250,240,0)); }
        .s-end .scrimD1 { background: radial-gradient(ellipse 980px 420px at 720px 400px, rgba(16,12,10,.5), rgba(16,12,10,0)); }
        .s-end .scrimG2 { background: radial-gradient(ellipse 1060px 500px at 960px 500px, rgba(252,250,240,.80), rgba(252,250,240,0)); }
        .s-end .scrimD2 { background: radial-gradient(ellipse 1060px 500px at 960px 500px, rgba(14,11,9,.62), rgba(14,11,9,0)); }
        .s-end .ctitle { left: 150px; top: 104px; font: 600 66px/1.1 var(--display); font-variation-settings: 'SOFT' 50, 'opsz' 96; letter-spacing: -.015em; color: #1B2E22; }
        .s-end .clist { left: 150px; top: 250px; margin: 0; padding-left: 60px; list-style: none; font: 500 44px/74.5px var(--text); letter-spacing: -.005em; }
        .s-end .clist li { position: relative; white-space: nowrap; }
        .s-end .wg .clist { color: #1B2A20; text-shadow: 0 1px 16px rgba(255,252,238,.75); }
        .s-end .wd .clist { color: #F4EDE2; text-shadow: 0 2px 18px rgba(0,0,0,.6); }
        .s-end .wg .free { color: #13695F; font-weight: 700; } .s-end .wg .cu { color: #A2501A; font-weight: 700; } .s-end .wg .limit { color: #B8261D; font-weight: 700; }
        .s-end .wd .free { color: #6FD8CB; font-weight: 700; } .s-end .wd .cu { color: #F39A4C; font-weight: 700; } .s-end .wd .limit { color: #FF6E60; font-weight: 700; }
        .s-end .ico { position: absolute; left: -60px; top: 17px; width: 40px; height: 40px; }
        .s-end .ico svg { width: 100%; height: 100%; display: block; overflow: visible; }
        .s-end .hg { color: #17261C; text-shadow: 0 1px 22px rgba(255,252,238,.8); }
        .s-end .hd { color: #FFF6EA; text-shadow: 0 2px 22px rgba(0,0,0,.65); }
        .s-end .hg .cuh { color: #A2501A; } .s-end .hd .cuh { color: var(--cu-hi); }
        .s-end .thx { font: 500 54px/1 var(--text); }
        .s-end .names { left: 0; width: 1920px; top: 724px; text-align: center; font: 400 28px/1 var(--text); letter-spacing: .04em; }
        .s-end .wg .names { color: rgba(23,38,28,.72); } .s-end .wd .names { color: rgba(255,236,214,.7); }
        .s-end .divider { left: 0; top: 0; width: 0; height: 1080px; will-change: transform; }
        .s-end .divider .ln { position: absolute; left: -1.5px; top: 0; width: 3px; height: 1080px; transform-origin: 50% 0;
          background: linear-gradient(180deg, rgba(255,250,235,0) 0%, rgba(255,250,235,.95) 12%, rgba(255,250,235,.95) 88%, rgba(255,250,235,0) 100%);
          box-shadow: 0 0 14px rgba(255,240,200,.65), 0 0 2px rgba(0,0,0,.35); }
        .s-end .divider .knob { position: absolute; left: -38px; top: ${884 - 38}px; width: 76px; height: 76px; }
        .s-end .divider .knob svg { width: 100%; height: 100%; display: block; overflow: visible; }
        .s-end .divider .arr { position: absolute; top: ${884 - 13}px; font: 600 22px/26px var(--mono); color: rgba(255,250,235,.9); text-shadow: 0 0 8px rgba(0,0,0,.5); }
        .s-end .scan { inset: 0; pointer-events: none; background: repeating-linear-gradient(0deg, rgba(0,0,0,.22) 0 2px, transparent 2px 5px); }
        .s-end .osd { top: 64px; font: 600 50px/1 var(--mono); color: #F2F2EE; letter-spacing: .04em;
          text-shadow: 3px 0 rgba(255,30,80,.65), -3px 0 rgba(0,220,255,.6), 0 0 14px rgba(255,255,255,.35); }
      `;

      // ====================================================================== the two worlds (static paintings)
      const mkC = (w = W, h = H) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
      const GR = k.rng(4631);
      const farPts = ridge(FAR, 9, GR), midPts = ridge(MID, 4, GR);
      const farY = (x) => farPts[Math.max(0, Math.min(farPts.length - 1, Math.round((x + 10) / 6)))][1];
      const midY = (x) => midPts[Math.max(0, Math.min(midPts.length - 1, Math.round((x + 10) / 6)))][1];
      // trees: shared positions, sorted back to front
      const trees = [];
      for (let i = 0; i < 230; i++) {
        const x = GR() * W, y = midY(x) + 4 + GR() * (ROAD - 14 - midY(x));
        if (y > ROAD - 10) continue;
        if (Math.abs(x - rcx(y)) < rhw(y) + 26) continue;
        trees.push({ x, y, kind: GR() < 0.55 ? 0 : 1, s: 0.75 + (y - 730) / 70 * 0.45 + GR() * 0.2, r: GR(), dead: GR() });
      }
      trees.sort((a, b) => a.y - b.y);
      const farTrees = [];   // tiny tree line on the far slopes
      for (let i = 0; i < 160; i++) { const x = GR() * W, y = farY(x) + 18 + GR() * 60; if (Math.abs(x - 960) < 60) continue; farTrees.push({ x, y, s: 0.5 + GR() * 0.5 }); }
      const grass = []; for (let i = 0; i < 520; i++) grass.push({ x: GR() * W, y: 905 + GR() * 175, h: 8 + GR() * 22, l: (GR() - 0.5) * 8, c: GR() });
      const flowers = []; for (let i = 0; i < 90; i++) flowers.push({ x: GR() * W, y: 930 + GR() * 150, c: Math.floor(GR() * 4), r: 2 + GR() * 2.5 });
      const cracks = []; for (let i = 0; i < 60; i++) { const pts = [[GR() * W, 920 + GR() * 160]]; for (let j = 0; j < 4; j++) pts.push([pts[j][0] + (GR() - 0.5) * 70, pts[j][1] + (GR() - 0.3) * 26]); cracks.push(pts); }
      const bankL = (y) => rcx(y) - rhw(y), bankR = (y) => rcx(y) + rhw(y);

      const vgrad = (g, y0, y1, stops) => { const gr = g.createLinearGradient(0, y0, 0, y1); stops.forEach(([o, c]) => gr.addColorStop(o, c)); return gr; };
      const polyFill = (g, pts, close = H) => { g.beginPath(); g.moveTo(pts[0][0], close); pts.forEach(([x, y]) => g.lineTo(x, y)); g.lineTo(pts[pts.length - 1][0], close); g.closePath(); g.fill(); };
      const riverPath = (g, y0 = RY0, y1 = H + 4) => {
        g.beginPath();
        for (let y = y0; y <= y1; y += 4) g.lineTo(bankL(y), y);
        for (let y = y1; y >= y0; y -= 4) g.lineTo(bankR(y), y);
        g.closePath();
      };

      function paintSky(g, dead) {
        if (!dead) {
          g.fillStyle = vgrad(g, 0, 800, [[0, '#86BFE2'], [0.45, '#BFE0EC'], [0.78, '#F6EBCB'], [1, '#FBE3B4']]); g.fillRect(0, 0, W, H);
        } else {
          g.fillStyle = vgrad(g, 0, 760, [[0, '#2A231F'], [0.35, '#4A392E'], [0.62, '#86573A'], [0.85, '#A8683F'], [1, '#B4743F']]); g.fillRect(0, 0, W, H);
          const s = g.createRadialGradient(1600, 520, 10, 1600, 520, 330);
          s.addColorStop(0, 'rgba(240,130,66,.9)'); s.addColorStop(0.18, 'rgba(214,100,52,.6)'); s.addColorStop(1, 'rgba(140,70,34,0)');
          g.fillStyle = s; g.fillRect(1260, 180, 660, 680);
          g.fillStyle = 'rgba(232,112,58,.95)'; g.beginPath(); g.arc(1600, 520, 54, 0, 6.283); g.fill();
          g.filter = 'blur(14px)'; for (let i = 0; i < 7; i++) { g.fillStyle = `rgba(60,44,36,${0.16 + i * 0.03})`; g.fillRect(-40, 360 + i * 50, W + 80, 18 + i * 5); } g.filter = 'none';
        }
      }
      function paintFar(g, dead) {
        // back range (lighter, atmospheric)
        const back = farPts.map(([x, y]) => [x, y - 40 - 30 * Math.sin(x / 210)]);
        g.fillStyle = dead ? 'rgba(98,66,50,.9)' : 'rgba(150,180,196,.8)'; polyFill(g, back);
        g.fillStyle = dead ? vgrad(g, 470, 800, [[0, '#3A2D26'], [1, '#231C18']]) : vgrad(g, 470, 800, [[0, '#7F9CA8'], [0.5, '#6F8C7A'], [1, '#4F7457']]);
        polyFill(g, farPts);
        // ridge shading strokes
        const R = k.rng(91);
        g.strokeStyle = dead ? 'rgba(20,16,14,.35)' : 'rgba(40,66,70,.22)'; g.lineWidth = 2;
        for (let i = 0; i < 90; i++) { const x = R() * W, y = farY(x) + 6 + R() * 40; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 18 + R() * 30, y + 20 + R() * 30); g.stroke(); }
        if (!dead) {   // snow caps
          g.fillStyle = 'rgba(250,252,255,.92)';
          for (let i = 1; i < farPts.length - 1; i++) {
            const [x, y] = farPts[i];
            if (y < 548 && y <= farPts[i - 1][1] && y <= farPts[i + 1][1]) {
              g.beginPath(); g.moveTo(x, y); g.lineTo(x - 26, y + 22); g.lineTo(x - 12, y + 18); g.lineTo(x - 4, y + 26); g.lineTo(x + 8, y + 17); g.lineTo(x + 24, y + 22); g.closePath(); g.fill();
            }
          }
          farTrees.forEach((t) => { g.fillStyle = 'rgba(46,92,60,.55)'; g.beginPath(); g.moveTo(t.x, t.y - 12 * t.s); g.lineTo(t.x - 4 * t.s, t.y); g.lineTo(t.x + 4 * t.s, t.y); g.fill(); });
        } else {
          farTrees.forEach((t) => { g.strokeStyle = 'rgba(30,24,20,.5)'; g.lineWidth = 1; g.beginPath(); g.moveTo(t.x, t.y - 10 * t.s); g.lineTo(t.x, t.y); g.stroke(); });
        }
        // haze at the foot of the range
        g.fillStyle = vgrad(g, 640, 790, dead ? [[0, 'rgba(110,80,60,0)'], [1, 'rgba(110,80,60,.55)']] : [[0, 'rgba(240,236,214,0)'], [1, 'rgba(240,236,214,.45)']]);
        g.fillRect(0, 640, W, 150);
      }
      function tree(g, t, dead) {
        const s = t.s * 1.15;
        if (!dead) {
          g.fillStyle = 'rgba(30,50,30,.35)'; g.beginPath(); g.ellipse(t.x + 4, t.y + 1, 10 * s, 3 * s, 0, 0, 6.283); g.fill();
          g.fillStyle = '#5A4330'; g.fillRect(t.x - 1.5 * s, t.y - 8 * s, 3 * s, 8 * s);
          if (t.kind === 0) {
            const c = ['#2E6B3E', '#3B7D46', '#2A5E39'][Math.floor(t.r * 3)];
            for (let j = 0; j < 3; j++) { g.fillStyle = j === 2 ? '#4C9455' : c; g.beginPath(); g.moveTo(t.x, t.y - (38 - j * 8) * s); g.lineTo(t.x - (13 - j * 2) * s, t.y - (8 + j * 7) * s); g.lineTo(t.x + (13 - j * 2) * s, t.y - (8 + j * 7) * s); g.fill(); }
          } else {
            const c = ['#4E9A4E', '#5FA857', '#6BB35E'][Math.floor(t.r * 3)];
            g.fillStyle = c; g.beginPath(); g.arc(t.x, t.y - 20 * s, 12 * s, 0, 6.283); g.arc(t.x - 8 * s, t.y - 14 * s, 9 * s, 0, 6.283); g.arc(t.x + 8 * s, t.y - 15 * s, 9 * s, 0, 6.283); g.fill();
            g.fillStyle = 'rgba(255,255,210,.18)'; g.beginPath(); g.arc(t.x - 3 * s, t.y - 24 * s, 6 * s, 0, 6.283); g.fill();
          }
        } else {
          g.strokeStyle = t.dead < 0.5 ? '#2B231E' : '#3A302A'; g.lineCap = 'round';
          if (t.dead < 0.18) { g.lineWidth = 3 * s; g.beginPath(); g.moveTo(t.x, t.y); g.lineTo(t.x, t.y - 6 * s); g.stroke(); return; } // stump
          g.lineWidth = 2.4 * s; g.beginPath(); g.moveTo(t.x, t.y); g.lineTo(t.x + 1 * s, t.y - 34 * s); g.stroke();
          g.lineWidth = 1.3 * s; g.beginPath();
          g.moveTo(t.x, t.y - 16 * s); g.lineTo(t.x - 9 * s, t.y - 26 * s);
          g.moveTo(t.x + 0.6 * s, t.y - 22 * s); g.lineTo(t.x + 9 * s, t.y - 31 * s);
          g.moveTo(t.x + 1 * s, t.y - 28 * s); g.lineTo(t.x - 5 * s, t.y - 36 * s); g.stroke();
        }
      }
      function paintMid(g, dead) {
        g.fillStyle = dead ? vgrad(g, 720, 1080, [[0, '#5A4A3A'], [0.4, '#45382C'], [1, '#2E251E']]) : vgrad(g, 720, 1080, [[0, '#8DBB67'], [0.35, '#6FA352'], [1, '#4C7F3C']]);
        polyFill(g, midPts);
        // river
        riverPath(g);
        if (!dead) g.fillStyle = vgrad(g, RY0, H, [[0, '#CFE7EE'], [0.25, '#8EC7DA'], [0.7, '#4D9CBF'], [1, '#2F7EA6']]);
        else g.fillStyle = vgrad(g, RY0, H, [[0, '#56473A'], [0.3, '#4A3B2D'], [0.75, '#3A2E21'], [1, '#2A2219']]);
        g.fill();
        g.save(); riverPath(g); g.clip();
        if (!dead) { g.strokeStyle = 'rgba(255,255,255,.25)'; g.lineWidth = 2; for (let y = 700; y < H; y += 26) { g.beginPath(); g.moveTo(bankL(y) + 6, y); g.lineTo(bankR(y) - 6, y + 3); g.stroke(); } }
        else {
          // oily sheen + scum
          const R = k.rng(33);
          for (let i = 0; i < 26; i++) { const y = 760 + R() * 320, x = rcx(y) + (R() - 0.5) * rhw(y) * 1.4; const gr = g.createRadialGradient(x, y, 2, x, y, 30 + R() * 40);
            gr.addColorStop(0, 'rgba(140,150,120,.16)'); gr.addColorStop(0.5, 'rgba(130,90,120,.07)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.beginPath(); g.ellipse(x, y, 60, 6 + (y - 760) / 40, 0, 0, 6.283); g.fill(); }
          g.fillStyle = 'rgba(150,130,96,.2)'; for (let i = 0; i < 40; i++) { const y = 700 + R() * 380; g.beginPath(); g.ellipse(bankL(y) + 4 + R() * 12, y, 10 + R() * 18, 3, 0, 0, 6.283); g.fill(); g.beginPath(); g.ellipse(bankR(y) - 4 - R() * 12, y, 10 + R() * 18, 3, 0, 0, 6.283); g.fill(); }
        }
        g.restore();
        trees.forEach((t) => tree(g, t, dead));
        // road + bridge
        g.fillStyle = dead ? '#2A2622' : '#4B4F55'; g.fillRect(0, ROAD, W, ROADH);
        g.fillStyle = dead ? 'rgba(160,140,110,.5)' : 'rgba(255,255,255,.75)';
        for (let x = 8; x < W; x += 46) g.fillRect(x, ROAD + ROADH / 2 - 1, 22, 2);
        g.fillStyle = dead ? '#3D352E' : '#B9B4A8'; g.fillRect(0, ROAD - 4, W, 4); g.fillRect(0, ROAD + ROADH, W, 5);
        const b0 = bankL(ROAD + 70) - 24, b1 = bankR(ROAD + 70) + 24;   // the span covers the river where it leaves the arches
        g.fillStyle = dead ? '#3A322B' : '#C9C2B2';
        for (let i = 0; i < 4; i++) {   // arches
          const x0 = lerp(b0, b1, i / 4), x1 = lerp(b0, b1, (i + 1) / 4);
          g.beginPath(); g.moveTo(x0, ROAD + ROADH + 5); g.lineTo(x1, ROAD + ROADH + 5); g.lineTo(x1, ROAD + 70);
          g.quadraticCurveTo((x0 + x1) / 2, ROAD + 22, x0, ROAD + 70); g.closePath(); g.fill();
        }
        g.fillStyle = dead ? 'rgba(0,0,0,.25)' : 'rgba(30,60,80,.18)'; g.fillRect(b0, ROAD + 70, b1 - b0, 6);
      }
      function paintNear(g, dead) {
        const top = (x) => 912 + 10 * Math.sin(x / 140) + 6 * Math.sin(x / 47);
        const bank = (side) => {
          const pts = [];
          if (side < 0) { for (let x = -10; x <= bankL(930) + 8; x += 8) pts.push([x, top(x)]); for (let y = 930; y <= H; y += 6) pts.push([bankL(y) + 10, y]); pts.push([-10, H]); }
          else { for (let y = H; y >= 930; y -= 6) pts.push([bankR(y) - 10, y]); for (let x = bankR(930) - 8; x <= W + 10; x += 8) pts.push([x, top(x)]); pts.push([W + 10, H]); }
          g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath();
        };
        [-1, 1].forEach((s) => {
          bank(s);
          g.fillStyle = dead ? vgrad(g, 900, H, [[0, '#4A3C2E'], [1, '#2A2119']]) : vgrad(g, 900, H, [[0, '#7DB35A'], [1, '#3E7434']]);
          g.fill();
          g.save(); bank(s); g.clip();
          if (!dead) {
            grass.forEach((b) => { g.strokeStyle = b.c < 0.5 ? 'rgba(46,96,40,.75)' : 'rgba(150,200,100,.7)'; g.lineWidth = 2; g.beginPath(); g.moveTo(b.x, b.y); g.quadraticCurveTo(b.x + b.l * 0.3, b.y - b.h * 0.6, b.x + b.l, b.y - b.h); g.stroke(); });
            flowers.forEach((f) => { g.fillStyle = ['#FFFFFF', '#FFD84A', '#F28DB2', '#B79BFF'][f.c]; g.beginPath(); g.arc(f.x, f.y, f.r, 0, 6.283); g.fill(); g.fillStyle = 'rgba(255,200,60,.9)'; g.beginPath(); g.arc(f.x, f.y, f.r * 0.35, 0, 6.283); g.fill(); });
          } else {
            g.strokeStyle = 'rgba(16,12,9,.65)'; g.lineWidth = 2;
            cracks.forEach((c) => { g.beginPath(); c.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); });
            grass.forEach((b, i) => { if (i % 3) return; g.strokeStyle = 'rgba(120,104,84,.55)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(b.x, b.y); g.lineTo(b.x + b.l * 1.6, b.y - b.h * 0.55); g.stroke(); });
          }
          g.restore();
          // reeds along the water edge
          const R = k.rng(s < 0 ? 7 : 8);
          for (let i = 0; i < 34; i++) {
            const y = 930 + R() * 150, x = (s < 0 ? bankL(y) + 6 : bankR(y) - 6) - s * R() * 18, h = 24 + R() * 40;
            g.strokeStyle = dead ? 'rgba(96,84,70,.9)' : 'rgba(58,110,52,.95)'; g.lineWidth = 2.2; g.beginPath(); g.moveTo(x, y);
            if (dead && R() < 0.5) g.lineTo(x + s * h * 0.6, y - h * 0.4); else g.quadraticCurveTo(x - s * 4, y - h * 0.6, x - s * 6, y - h);
            g.stroke();
            if (!dead && R() < 0.4) { g.fillStyle = '#6B4A2A'; g.beginPath(); g.ellipse(x - s * 6, y - h - 4, 2.6, 7, 0, 0, 6.283); g.fill(); }
          }
        });
        if (dead) {   // a fish skeleton on the right bank
          const x = 1520, y = 1010; g.strokeStyle = 'rgba(214,204,186,.8)'; g.lineWidth = 2.5; g.lineCap = 'round';
          g.beginPath(); g.moveTo(x - 50, y); g.lineTo(x + 40, y); g.stroke();
          for (let i = 0; i < 7; i++) { const xx = x - 34 + i * 10; g.beginPath(); g.moveTo(xx, y - 12 + Math.abs(i - 3)); g.lineTo(xx + 3, y + 12 - Math.abs(i - 3)); g.stroke(); }
          g.beginPath(); g.arc(x + 52, y, 13, 0, 6.283); g.stroke(); g.beginPath(); g.moveTo(x - 50, y); g.lineTo(x - 66, y - 12); g.moveTo(x - 50, y); g.lineTo(x - 66, y + 12); g.stroke();
          g.fillStyle = 'rgba(214,204,186,.8)'; g.beginPath(); g.arc(x + 56, y - 3, 2.5, 0, 6.283); g.fill();
        }
      }
      const painters = [paintSky, paintFar, paintMid, paintNear];
      const worldCanvases = (dead) => painters.map((p) => { const c = mkC(); p(c.getContext('2d'), dead); return c; });
      const merge = (layers) => { const c = mkC(); const g = c.getContext('2d'); layers.forEach((l) => g.drawImage(l, 0, 0)); return c; };

      // ---- DOM: green world (layers for the rise, merged canvas afterwards)
      const world = k.el('div', 'layer', root);
      const gLayers = worldCanvases(false);
      const gWrap = [], sunEl = { };
      gLayers.forEach((c, i) => {
        const d = k.el('div', 'layer', world); d.appendChild(c); c.className = 'fx'; gWrap.push(d);
        if (i === 0) {   // the sun sits between the sky and the far range
          sunEl.box = k.el('div', 'layer', world);
          const s = k.el('div', 'sun', sunEl.box); s.style.position = 'absolute'; sunEl.s = s; sunEl.rays = k.el('div', 'rays', s); k.el('div', 'glo', s);
        }
      });
      const gMerged = merge(gLayers); gMerged.className = 'fx'; world.appendChild(gMerged);
      // ---- dead world, clipped right of the divider
      const dClip = k.el('div', 'clipw', root), dIn = k.el('div', 'inner', dClip);
      const dMerged = merge(worldCanvases(true)); dMerged.className = 'fx'; dIn.appendChild(dMerged);
      // ---- living layer (both worlds, clipped in canvas)
      const fxc = k.canvas(root); const fx = fxc.getContext('2d');
      // ---- text: green copy clipped left, dead copy clipped right
      const tgClip = k.el('div', 'clipw', root), tgIn = k.el('div', 'inner wg', tgClip);
      const tdClip = k.el('div', 'clipw', root), tdIn = k.el('div', 'inner wd', tdClip);
      const scG1 = k.el('div', 'scrim scrimG1', tgIn), scG2 = k.el('div', 'scrim scrimG2', tgIn);
      const scD1 = k.el('div', 'scrim scrimD1', tdIn), scD2 = k.el('div', 'scrim scrimD2', tdIn);
      const ctitle = k.el('div', 'ctitle', tgIn, 'Conclusions');

      const NEW = ['{free}Copper-free{/} can match {cu}copper{/} in wear — not reliably.', '{cu}Copper{/} still wins when it gets hot.',
        'Every substitute family has a weak spot.', 'The evidence is hard to compare.', 'Zero {cu}copper{/} is not enough for {limit}Euro 7{/}.'];
      const iconSet = (ink, free, cu, lim) => {
        const S = `fill="none" stroke="${ink}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"`;
        return [
          `<path d="M3 21H37" ${S}/><rect x="8" y="8" width="9" height="13" fill="${free}"/><rect x="23" y="21" width="9" height="11" fill="${cu}"/>`,
          `<path d="M20 5v19" ${S}/><path d="M15 9a5 5 0 0 1 10 0v17a8 8 0 1 1-10 0z" ${S}/><circle cx="20" cy="30" r="5" fill="${lim}"/><path d="M20 30V14" stroke="${lim}" stroke-width="4" stroke-linecap="round"/>`,
          `<rect x="6" y="5" width="28" height="31" rx="3" ${S}/><path d="M22 5l-5 9 6 5-7 8 3 9" fill="none" stroke="${lim}" stroke-width="3" stroke-linejoin="round"/>`,
          `<circle cx="10" cy="24" r="3.5" fill="${free}"/><circle cx="19" cy="13" r="3.5" fill="${cu}"/><circle cx="25" cy="27" r="3.5" fill="${free}"/><circle cx="31" cy="16" r="3.5" fill="${cu}"/><circle cx="16" cy="31" r="3.5" fill="${cu}"/><path d="M4 36H36" ${S}/>`,
          `<path d="M6 36V8M34 36V8" ${S}/><path d="M6 12H34" stroke="${lim}" stroke-width="4" stroke-linecap="round"/><path d="M20 32V20m-5 4l5-5 5 5" ${S}/>`,
        ];
      };
      const wordify = (el) => {
        const words = [];
        const wrapN = (node) => [...node.childNodes].forEach((n) => {
          if (n.nodeType !== 3) return wrapN(n);
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((w) => {
            if (!w) return;
            if (/^\s+$/.test(w)) { frag.appendChild(document.createTextNode(' ')); return; }
            const m = document.createElement('span'); m.style.cssText = 'display:inline-block;overflow:hidden;vertical-align:top;padding:0 .04em .14em;margin:0 -.04em -.14em';
            const i = document.createElement('span'); i.style.display = 'inline-block'; i.textContent = w; m.appendChild(i); frag.appendChild(m); words.push(i);
          });
          n.replaceWith(frag);
        });
        wrapN(el); return words;
      };
      const buildList = (parent, icons) => {
        const ul = k.el('ul', 'clist', parent);
        return NEW.map((txt, i) => {
          const li = k.el('li', '', ul);
          li.innerHTML = /* static authored text from NEW[] */ txt.replace(/\{(\w+)\}(.+?)\{\/\}/g, '<span class="$1">$2</span>');
          const words = wordify(li);
          const ico = k.svg(`<svg viewBox="0 0 40 40">${icons[i]}</svg>`, li); ico.parentElement.className = 'ico';
          return { li, words, ico };
        });
      };
      const listG = buildList(tgIn, iconSet('#1B2E22', '#13695F', '#A2501A', '#B8261D'));
      const listD = buildList(tdIn, iconSet('#F4EDE2', '#6FD8CB', '#F39A4C', '#FF6E60'));
      const HL = 'Zero {cuh}copper{/} is not the finish line.<br>*Low wear is.*';
      const mkFinal = (parent, cls) => {
        const hl = Kit.headline(k, parent, HL, { x: 160, y: 300, width: 1600, align: 'center', size: 94, cls });
        const thx = Kit.headline(k, parent, 'Thank you — questions?', { x: 0, y: 640, width: 1920, align: 'center', cls: cls + ' thx' });
        thx.el.style.maxWidth = 'none';
        const names = k.el('div', 'names', parent, 'Furkan Şahin');
        return { hl, thx, names };
      };
      const finG = mkFinal(tgIn, 'hg'), finD = mkFinal(tdIn, 'hd');

      // ---- divider with a brake-disc handle
      const divider = k.el('div', 'divider', root);
      const dLine = k.el('div', 'ln', divider);
      let holes = ''; for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; holes += `<circle cx="${(50 + 33 * Math.cos(a)).toFixed(1)}" cy="${(50 + 33 * Math.sin(a)).toFixed(1)}" r="2.6" fill="#5b5650"/>`; }
      const knobWrap = k.el('div', 'knob', divider);
      knobWrap.innerHTML = /* static markup */ `<svg viewBox="0 0 100 100"><defs><radialGradient id="e11dk" cx="40%" cy="35%"><stop offset="0" stop-color="#F4F1EA"/><stop offset="1" stop-color="#A9A39A"/></radialGradient></defs>
        <circle cx="50" cy="50" r="46" fill="url(#e11dk)" stroke="rgba(0,0,0,.45)" stroke-width="2.5"/>
        <g class="rot">${holes}<path d="M50 9 A41 41 0 0 1 86 32" stroke="rgba(255,255,255,.65)" stroke-width="2" fill="none"/></g>
        <circle cx="50" cy="50" r="20" fill="#6E6860" stroke="rgba(0,0,0,.4)" stroke-width="2"/><g class="rot2"><circle cx="50" cy="38" r="3" fill="#2a2724"/><circle cx="61.4" cy="46.3" r="3" fill="#2a2724"/><circle cx="57" cy="59.7" r="3" fill="#2a2724"/><circle cx="43" cy="59.7" r="3" fill="#2a2724"/><circle cx="38.6" cy="46.3" r="3" fill="#2a2724"/></g>
        <circle cx="50" cy="50" r="6" fill="#C46A2E"/></svg>`;
      const knobSvg = knobWrap.firstElementChild, rotG = knobSvg.querySelectorAll('.rot, .rot2');
      const arrL = k.el('div', 'arr', divider, '‹'); arrL.style.left = '-62px';
      const arrR = k.el('div', 'arr', divider, '›'); arrR.style.left = '48px';

      // ====================================================================== the S0 slide, rebuilt identically (on top)
      const ppt = k.el('div', 'ppt', root);
      const pptBg = k.el('div', 'ppt-bg', ppt);
      const bar = k.el('div', 'ppt-bar', ppt);
      const title = k.el('div', 'ppt-title', ppt, '<span>Outline</span>');
      const tSpan = title.firstElementChild;
      const OLD = ['Introduction', 'Background and Fundamental Concepts', 'Recent Developments by Substitute Family',
        'Selected Studies from the Literature', 'Engineering Applications', 'Challenges and Research Gaps', 'Conclusions'];
      const list = k.el('ul', 'ppt-list', ppt);
      const rows = OLD.map((txt) => {
        const li = k.el('li', '', list);
        const bul = k.el('span', 'bul', li, '•');
        const old = k.el('span', 'old', li); old.textContent = txt;
        return { li, bul, old, oldW: wordify(old) };
      });
      const clip = k.svg(`<svg class="ppt-clip" viewBox="0 0 200 200"><defs><linearGradient id="e11gq" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#8fb3e8"/><stop offset="1" stop-color="#2f5ea8"/></linearGradient></defs>
        <path fill="url(#e11gq)" stroke="#1d3f73" stroke-width="3" d="M100 20l12 2 4 18 14 6 15-10 17 17-10 15 6 14 18 4v24l-18 4-6 14 10 15-17 17-15-10-14 6-4 18h-24l-4-18-14-6-15 10-17-17 10-15-6-14-18-4V88l18-4 6-14-10-15 17-17 15 10 14-6 4-18z"/><circle cx="100" cy="100" r="30" fill="#fff" stroke="#1d3f73" stroke-width="3"/></svg>`, ppt);
      clip.parentElement.style.cssText = 'position:absolute;inset:auto;left:0;top:0;width:0;height:0';
      clip.style.cssText = 'position:absolute;left:1430px;top:380px;width:300px;height:300px';
      const foot = k.el('div', 'ppt-foot', ppt, '<span>ME463 – Introduction to Tribology</span><span class="ppt-num">2</span>');

      // ---- VHS layers (topmost)
      const cv = k.canvas(root); const ctx = cv.getContext('2d');
      const scan = k.el('div', 'scan', root);
      const osdL = k.el('div', 'osd', root, '◀◀ REWIND'); osdL.style.left = '84px';
      const osdR = k.el('div', 'osd', root, '0:08:30'); osdR.style.right = '84px';

      // ====================================================================== measure (divider at centre, net shift 0)
      const placeDivider = (X) => {
        const a = `translate3d(${X}px,0,0)`, b = `translate3d(${-X}px,0,0)`;
        dClip.style.transform = a; dIn.style.transform = b; tdClip.style.transform = a; tdIn.style.transform = b;
        tgClip.style.transform = `translate3d(${X - W}px,0,0)`; tgIn.style.transform = `translate3d(${W - X}px,0,0)`;
        divider.style.transform = a;
        const ang = (X / 38) * 57.2958;   // the disc rolls along with the line
        rotG.forEach((g) => g.setAttribute('transform', `rotate(${ang.toFixed(2)} 50 50)`));
      };
      placeDivider(W / 2);
      const tR = k.rect(tSpan), o7 = rows[6].old, o7R = k.rect(o7), ctR = k.rect(ctitle);
      const SC = 64 / 46, FLY = { x: tR.x - o7R.x, y: tR.y - o7R.y };
      const items = [];   // things that crumble: { el:[green,dead], x, y, w, h }
      listG.forEach((r, li) => {
        r.words.forEach((w, wi) => { const q = k.rect(w); items.push({ el: [w, listD[li].words[wi]], ...q, line: li }); });
        const q = k.rect(r.ico); items.push({ el: [r.ico, listD[li].ico], ...q, line: li });
      });
      items.push({ el: [ctitle], ...ctR, line: -1 });
      const PR = k.rng(1117), parts = [];
      items.forEach((it, ii) => {
        it.td = D0 + (it.x + it.w * 0.5) / W * 1.1 + Math.max(0, it.line) * 0.04;
        const n = Math.round(clamp(it.w * it.h / 70, 12, 320));
        for (let q = 0; q < n; q++) parts.push({ i: ii, x: it.x + PR() * it.w, y: it.y + (0.15 + 0.7 * PR()) * it.h, vx: 30 + 120 * PR(), vy: 50 + 140 * PR(),
          s: 1.3 + 2.6 * PR() * PR(), w: PR() * 6.28, f: 0.25 + 0.4 * PR(), cu: PR() < 0.22 });
      });

      // ====================================================================== living things (sprites + seeded params)
      const sprite = (w, h, fn) => { const c = mkC(w, h); fn(c.getContext('2d')); return c; };
      const cloudS = sprite(420, 160, (g) => { g.filter = 'blur(7px)'; const R = k.rng(3); g.fillStyle = 'rgba(255,255,255,.85)';
        for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(70 + R() * 280, 80 + (R() - 0.3) * 40, 26 + R() * 34, 0, 6.283); g.fill(); } g.fillRect(80, 92, 260, 30); });
      const smogS = sprite(760, 280, (g) => { g.filter = 'blur(16px)'; const R = k.rng(4);
        for (let i = 0; i < 12; i++) { g.fillStyle = `rgba(${70 + R() * 30},${54 + R() * 20},${42 + R() * 14},.55)`; g.beginPath(); g.ellipse(120 + R() * 520, 140 + (R() - 0.5) * 70, 70 + R() * 90, 34 + R() * 30, 0, 0, 6.283); g.fill(); } });
      const LR = k.rng(808);
      const clouds = Array.from({ length: 5 }, (_, i) => ({ x0: i * 470 + LR() * 200, y: 120 + LR() * 230, s: 0.6 + LR() * 0.6, v: 6 + LR() * 8, a: 0.45 + LR() * 0.35 }));
      const smogs = Array.from({ length: 6 }, (_, i) => ({ x0: i * 420 + LR() * 200, y: 240 + LR() * 520, s: 0.8 + LR() * 0.8, v: 10 + LR() * 12, a: 0.35 + LR() * 0.35 }));
      const birds = Array.from({ length: 8 }, (_, i) => ({ dx: (i % 4) * 34 - (i > 3 ? 18 : 0), dy: Math.abs(i - 3.5) * 11 + LR() * 6, p: LR() * 6.28, f: 5 + LR() * 2 }));
      const flow = Array.from({ length: 70 }, () => ({ s0: LR(), o: (LR() - 0.5) * 1.6, v: 0.045 + LR() * 0.04, l: 0.6 + LR() * 0.8 }));
      const specks = Array.from({ length: 90 }, () => ({ s0: LR(), o: (LR() - 0.5) * 1.7, v: 0.018 + LR() * 0.02, r: 1 + LR() * 2.2, cu: LR() < 0.6 }));
      const ash = Array.from({ length: 170 }, () => ({ x: LR() * W, y: LR() * H, v: 14 + LR() * 30, r: 0.8 + LR() * 2, p: LR() * 6.28, cu: LR() < 0.25 }));
      const CARS = [['#D94F3D', 1], ['#F2C14E', 1], ['#3E7CB1', -1], ['#ECECEC', 1], ['#5C946E', -1], ['#8E5A9B', -1], ['#E58A3A', 1], ['#2F4858', -1]];
      const cars = CARS.map(([c, d], i) => ({ c, d, x0: i * 260 + LR() * 120, v: 95 + LR() * 70 }));
      const riverAt = (s) => RY0 + 40 + (H - RY0 - 40) * Math.pow(s, 1.5);   // perspective: slow far, fast near
      const bridgeGap = (y) => y > ROAD - 6 && y < ROAD + 74;

      function drawCars(A, a, dead) {
        cars.forEach((c) => {
          const x = c.d > 0 ? wrap(c.x0 + c.v * A, -120, W + 120) : wrap(c.x0 - c.v * A, -120, W + 120), y = ROAD + (c.d > 0 ? 11 : 1);
          if (dead) {   // brake dust: a plume behind every car, copper flecks sinking toward the river
            for (let j = 1; j <= 14; j++) {
              const px = x - c.d * (14 + j * 10), py = y + 3 - j * 1.6 + Math.sin(A * 2 + j + c.x0) * 2;
              fx.globalAlpha = a * 0.32 * (1 - j / 15); fx.fillStyle = '#8C7A66'; fx.beginPath(); fx.arc(px, py, 3 + j * 0.9, 0, 6.283); fx.fill();
              if (j % 3 === 0) { fx.globalAlpha = a * 0.8 * (1 - j / 15); fx.fillStyle = '#E88A3C'; fx.fillRect(px + 3, py + j * 1.4, 2, 2); }
            }
          }
          fx.globalAlpha = a; fx.fillStyle = dead ? 'rgba(0,0,0,.35)' : 'rgba(0,0,0,.2)'; fx.fillRect(x - 15, y + 6, 32, 2);
          fx.fillStyle = dead ? '#3a332d' : c.c; fx.beginPath(); fx.roundRect(x - 16, y - 2, 32, 8, 3); fx.fill();
          fx.beginPath(); fx.roundRect(x - 8 - c.d * 2, y - 7, 16, 6, 3); fx.fill();
          fx.fillStyle = dead ? 'rgba(255,150,90,.55)' : 'rgba(210,235,255,.9)'; fx.fillRect(x - 6 - c.d * 2, y - 6, 12, 3);
          if (dead) { fx.fillStyle = 'rgba(255,90,60,.9)'; fx.fillRect(c.d > 0 ? x - 17 : x + 15, y, 2, 3); }   // brake lights
        });
      }
      function drawGreen(A, a) {
        clouds.forEach((c) => { const x = wrap(c.x0 + c.v * A, -500, W + 100); fx.globalAlpha = a * c.a; fx.drawImage(cloudS, x, c.y, 420 * c.s, 160 * c.s); });
        // flock: crosses the sky every 34 s
        const fu = wrap(A + 9, 0, 34) / 34, fxp = lerp(-220, W + 220, fu), fyp = 210 + 40 * Math.sin(fu * 6.283);
        fx.globalAlpha = a * 0.85; fx.strokeStyle = '#2A3A40'; fx.lineWidth = 2.4; fx.lineCap = 'round'; fx.lineJoin = 'round';
        birds.forEach((b) => {
          const x = fxp - b.dx * 1.4, y = fyp + b.dy + 3 * Math.sin(A * 1.3 + b.p), fl = Math.sin(A * b.f + b.p) * 7;
          fx.beginPath(); fx.moveTo(x - 11, y - fl); fx.quadraticCurveTo(x - 5, y - 4 - fl * 0.2, x, y); fx.quadraticCurveTo(x + 5, y - 4 - fl * 0.2, x + 11, y - fl); fx.stroke();
        });
        // river sparkle flowing downstream
        fx.strokeStyle = 'rgba(255,255,255,.75)';
        flow.forEach((f) => { const s = wrap(f.s0 + f.v * A, 0, 1), y = riverAt(s); if (bridgeGap(y)) return;
          const x = rcx(y) + f.o * rhw(y) * 0.55, L = 6 + 30 * s * f.l; fx.globalAlpha = a * Math.sin(s * Math.PI) * 0.8; fx.lineWidth = 1 + 2 * s;
          fx.beginPath(); fx.moveTo(x - L / 2, y); fx.lineTo(x + L / 2, y + 1); fx.stroke(); });
        // a trout leaps every 7 s (S1's fish, alive here)
        const ju = wrap(A + 3, 0, 7), jy0 = 960, jx0 = rcx(jy0) - 70;
        if (ju < 1.0) {
          const u = ju, x = jx0 + 150 * u, y = jy0 - 150 * 4 * u * (1 - u), ang = Math.atan2(-150 * 4 * (1 - 2 * u), 150);
          fx.globalAlpha = a; fx.save(); fx.translate(x, y); fx.rotate(ang);
          fx.fillStyle = '#9FAF96'; fx.beginPath(); fx.ellipse(0, 0, 26, 8, 0, 0, 6.283); fx.fill();
          fx.fillStyle = 'rgba(232,120,140,.85)'; fx.fillRect(-18, -1.5, 34, 3);
          fx.fillStyle = '#8A9A82'; fx.beginPath(); fx.moveTo(-24, 0); fx.lineTo(-36, -9); fx.lineTo(-36, 9); fx.closePath(); fx.fill();
          fx.fillStyle = '#222'; fx.beginPath(); fx.arc(18, -2, 1.6, 0, 6.283); fx.fill(); fx.restore();
        }
        [[0, jx0 - 4], [1.0, jx0 + 150]].forEach(([t0, x]) => { const u = (ju - t0) / 0.9; if (u < 0 || u > 1) return;
          fx.globalAlpha = a * (1 - u); fx.strokeStyle = 'rgba(255,255,255,.9)'; fx.lineWidth = 2; fx.beginPath(); fx.ellipse(x, jy0, 8 + 40 * u, 3 + 10 * u, 0, 0, 6.283); fx.stroke(); });
        drawCars(A, a, false);
        fx.globalAlpha = 1;
      }
      function drawDead(A, a) {
        // copper-brown river carrying specks
        specks.forEach((p) => { const s = wrap(p.s0 + p.v * A, 0, 1), y = riverAt(s); if (bridgeGap(y)) return;
          fx.globalAlpha = a * Math.sin(s * Math.PI) * 0.9; fx.fillStyle = p.cu ? '#E8873A' : '#B9A88C';
          fx.fillRect(rcx(y) + p.o * rhw(y) * 0.55, y, p.r * (0.6 + s), p.r * (0.6 + s)); });
        // a fish drifting belly-up
        const fs = wrap(A / 46 + 0.3, 0, 1), fy = riverAt(fs);
        if (!bridgeGap(fy)) {
          const fxp = rcx(fy) + 0.25 * rhw(fy), sc = 0.4 + fs * 0.9; fx.globalAlpha = a * 0.85 * Math.sin(fs * Math.PI);
          fx.save(); fx.translate(fxp, fy); fx.scale(sc, sc); fx.rotate(Math.sin(A * 0.7) * 0.08);
          fx.fillStyle = '#B4AE9E'; fx.beginPath(); fx.ellipse(0, 0, 24, 7, 0, 0, 6.283); fx.fill();
          fx.beginPath(); fx.moveTo(-22, 0); fx.lineTo(-33, -8); fx.lineTo(-33, 8); fx.closePath(); fx.fill();
          fx.strokeStyle = '#3a332b'; fx.lineWidth = 1.6; fx.beginPath(); fx.moveTo(14, -4); fx.lineTo(19, 1); fx.moveTo(19, -4); fx.lineTo(14, 1); fx.stroke(); fx.restore();
        }
        drawCars(A, a, true);
        // smog drifting left
        smogs.forEach((m) => { const x = wrap(m.x0 - m.v * A, -800, W + 200); fx.globalAlpha = a * m.a; fx.drawImage(smogS, x, m.y - 140 * m.s, 760 * m.s, 280 * m.s); });
        // falling ash
        ash.forEach((p) => { const y = wrap(p.y + p.v * A, -10, H + 10), x = p.x + Math.sin(A * 0.6 + p.p) * 18;
          fx.globalAlpha = a * 0.7; fx.fillStyle = p.cu ? '#D9823F' : '#A39888'; fx.fillRect(x, y, p.r, p.r); });
        fx.globalAlpha = 1;
      }

      // ====================================================================== VHS rewind (as before)
      const frames = [];
      const mk = (fn) => { const c = mkC(480, 270); const g = c.getContext('2d'); fn(g); frames.push(c); };
      const vg = (g, a, b) => { const gr = g.createLinearGradient(0, 0, 0, 270); gr.addColorStop(0, a); gr.addColorStop(1, b); g.fillStyle = gr; g.fillRect(0, 0, 480, 270); };
      const circ = (g, c, x, y, r) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 6.283); g.fill(); };
      const FR = k.rng(2026);
      mk((g) => { g.fillStyle = '#DDBE90'; g.fillRect(0, 0, 480, 270); g.fillStyle = '#FBF7EC'; g.fillRect(176, 14, 280, 232); g.fillStyle = '#FFF3B0'; g.fillRect(24, 94, 140, 104); circ(g, '#fff', 80, 58, 32); circ(g, '#4a2a16', 80, 58, 25); });
      mk((g) => { vg(g, '#05080d', '#101a28'); g.fillStyle = '#21512f'; g.fillRect(0, 166, 480, 104); g.strokeStyle = '#fff'; g.lineWidth = 3; g.strokeRect(135, 106, 210, 72); circ(g, '#46C2B8', 222, 132, 5); circ(g, '#F0903F', 262, 150, 5); });
      mk((g) => { vg(g, '#2b1f3d', '#e8925a'); g.fillStyle = '#3a5a2a'; g.fillRect(0, 200, 480, 70); g.fillStyle = '#fff'; g.fillRect(110, 112, 260, 5); circ(g, '#1F8A84', 230, 92, 12); });
      mk((g) => { g.fillStyle = '#1a1410'; g.fillRect(0, 0, 480, 270); g.strokeStyle = '#8c8478'; g.lineWidth = 6; g.beginPath(); g.arc(240, 135, 90, 0, 6.283); g.stroke(); for (let i = 0; i < 60; i++) circ(g, '#F0903F', 150 + FR() * 180, 50 + FR() * 170, 1.5 + FR() * 2); });
      mk((g) => { g.fillStyle = '#12161C'; g.fillRect(0, 0, 480, 270); g.fillStyle = '#D7352B'; g.font = '700 86px "Inter Tight"'; g.textAlign = 'center'; g.fillText('EURO 7', 240, 166); });
      mk((g) => { g.fillStyle = '#F3EEE4'; g.fillRect(0, 0, 480, 270); g.lineWidth = 7; g.strokeStyle = '#C46A2E'; g.beginPath(); g.moveTo(60, 100); g.lineTo(420, 104); g.stroke(); g.strokeStyle = '#1F8A84'; g.beginPath(); g.moveTo(60, 112); g.quadraticCurveTo(300, 118, 420, 210); g.stroke(); });
      mk((g) => { g.fillStyle = '#F3EEE4'; g.fillRect(0, 0, 480, 270); g.fillStyle = '#1E1B18'; g.fillRect(40, 134, 400, 3); [[-70, '#1F8A84'], [-80, '#1F8A84'], [-50, '#1F8A84'], [30, '#C46A2E'], [74, '#C46A2E'], [10, '#1F8A84']].forEach(([h, c], i) => { g.fillStyle = c; g.fillRect(70 + i * 60, h < 0 ? 134 + h : 137, 36, Math.abs(h)); }); });
      mk((g) => { g.fillStyle = '#121212'; g.fillRect(0, 0, 480, 270); for (let i = 0; i < 4; i++) { g.fillStyle = '#EDE6D8'; g.fillRect(38 + i * 106, 70, 88, 124); g.fillStyle = '#121212'; g.fillRect(38 + i * 106, 130, 88, 3); } });
      mk((g) => { g.fillStyle = '#F3EEE4'; g.fillRect(0, 0, 480, 270); circ(g, '#D7352B', 150, 120, 62); g.fillStyle = '#2F5597'; g.fillRect(250, 70, 110, 110); g.fillStyle = '#E8B04B'; g.beginPath(); g.moveTo(300, 230); g.lineTo(420, 230); g.lineTo(360, 150); g.fill(); });
      mk((g) => { vg(g, '#1d4e6b', '#0a2230'); g.fillStyle = '#c9d3d8'; g.beginPath(); g.ellipse(250, 140, 80, 26, 0, 0, 6.283); g.fill(); g.beginPath(); g.moveTo(170, 140); g.lineTo(130, 112); g.lineTo(130, 168); g.fill(); for (let i = 0; i < 50; i++) circ(g, '#F0903F', FR() * 480, FR() * 270, 1.2 + FR() * 1.8); });
      mk((g) => { g.fillStyle = '#15110d'; g.fillRect(0, 0, 480, 270); g.strokeStyle = '#6f675e'; g.lineWidth = 14; g.beginPath(); g.arc(170, 140, 92, 0, 6.283); g.stroke(); for (let i = 0; i < 90; i++) { g.fillStyle = FR() < .2 ? '#E88034' : '#8a7e70'; g.fillRect(FR() * 480, 200 + FR() * 70, 2, 2); } });
      const BR = k.rng(77); const BANDS = []; for (let y = 0; y < H;) { const h = 24 + Math.round(BR() * 60); BANDS.push({ y, h, ta: BR() * 0.27 }); y += h; }
      const FD = (RW1 - RW0) / frames.length;
      const eio = gsap.parseEase('power2.inOut');
      const tc = (s) => { s = Math.max(0, Math.round(s)); return `0:${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; };
      const noiseBar = (R, y, h, a) => {
        ctx.fillStyle = `rgba(235,235,230,${0.16 * a})`; ctx.fillRect(0, y, W, h);
        for (let i = 0; i < 260; i++) { ctx.fillStyle = `rgba(255,255,255,${a * (0.3 + 0.7 * R())})`; ctx.fillRect(R() * W, y + R() * h, 6 + R() * 60, 1 + R() * 2.5); }
      };
      let vhsClean = false;
      function vhs(T) {
        if (T >= 2.5) { if (!vhsClean) { ctx.clearRect(0, 0, W, H); vhsClean = true; } return; }
        vhsClean = false; ctx.clearRect(0, 0, W, H);
        const R = k.rng(500 + Math.floor(T * 30));
        if (T < RW1) {
          const fi = T < RW0 ? 0 : Math.min(frames.length - 1, Math.floor((T - RW0) / FD));
          const fr = frames[fi], amp = T < RW0 ? 70 : 26;
          ctx.imageSmoothingEnabled = true;
          for (const b of BANDS) {
            if (T < RW0 && T < b.ta) { R(); continue; }
            const off = (R() - 0.5) * amp;
            ctx.drawImage(fr, 0, b.y / 4, 480, b.h / 4, off, b.y, W, b.h);
            ctx.fillStyle = '#000'; if (off > 0) ctx.fillRect(0, b.y, off, b.h); else ctx.fillRect(W + off, b.y, -off, b.h);
          }
          ctx.fillStyle = 'rgba(255,40,90,.06)'; ctx.fillRect(0, 0, W, H);
          for (let j = 0; j < 2; j++) noiseBar(R, ((T * 1100 + j * 610) % 1300) - 110, 46 + j * 30, 1);
          noiseBar(R, 1036, 44, 0.8);
        } else {
          const a = 1 - sm(1.9, 2.45, T);
          if (a > 0) noiseBar(R, H - ((T - RW1) * 1500) % 1300, 60, a);
        }
        const play = T >= RW1;
        const label = play ? '▶ PLAY' : '◀◀ REWIND';
        if (osdL.textContent !== label) osdL.textContent = label;
        const s = play ? 20 + (T - RW1) : lerp(510, 20, eio(clamp((T - RW0) / (RW1 - RW0))));
        const t = tc(s); if (osdR.textContent !== t) osdR.textContent = t;
      }

      // ====================================================================== per-frame render: pure f(T, A)
      let lastA = 0, lastSettled = null;
      function render(T, A) {
        vhs(T);
        const settled = T >= SETTLED;
        if (settled !== lastSettled) {
          gWrap.forEach((d) => { d.style.display = settled ? 'none' : ''; });
          gMerged.style.display = settled ? '' : 'none'; lastSettled = settled;
        }
        const X = divX(T, A);
        placeDivider(X);
        sunEl.rays.style.transform = `rotate(${((A * 2.2) % 360).toFixed(2)}deg)`;
        fx.clearRect(0, 0, W, H);
        const wA = sm(LIVE0, LIVE1, T), dA = sm(DIE0, DIE1, T);
        if (wA > 0) {
          fx.save(); fx.beginPath(); fx.rect(0, 0, X, H); fx.clip(); drawGreen(A, wA); fx.restore();
          fx.save(); fx.beginPath(); fx.rect(X, 0, W - X, H); fx.clip();
          if (dA < 1) drawGreen(A, wA * (1 - dA));
          if (dA > 0) drawDead(A, wA * dA);
          fx.restore();
        }
        if (T >= D0 - 0.05) {   // crumbling conclusions: fireflies on the green side, ash on the dark side
          for (const p of parts) {
            const it = items[p.i], u = T - it.td; if (u < 0) continue;
            const ue = Math.min(u, 6);
            const x = p.x + p.vx * (1 - Math.exp(-ue * 0.9)) / 0.9 + Math.sin(p.w + ue * 1.3) * 9 * Math.min(1, ue) + Math.sin(A * 0.5 + p.w) * 5;
            const y = p.y - p.vy * (1 - Math.exp(-ue * 0.55)) / 0.55 + Math.cos(A * 0.4 + p.w) * 4;
            const c = sm(0, 1.3, u), al = Math.min(1, u * 8) * lerp(1, p.f, sm(0.4, 3, u));
            const green = x < X;
            const from = green ? [27, 46, 34] : [244, 237, 226];
            const to = green ? (p.cu ? [255, 214, 92] : [214, 246, 140]) : (p.cu ? [214, 120, 56] : [120, 110, 100]);
            const r = Math.round(lerp(from[0], to[0], c)), g = Math.round(lerp(from[1], to[1], c)), b = Math.round(lerp(from[2], to[2], c));
            fx.fillStyle = `rgba(${r},${g},${b},${al})`;
            if (green && c > 0.6) { fx.beginPath(); fx.arc(x, y, p.s * 0.9, 0, 6.283); fx.fill(); fx.fillStyle = `rgba(${r},${g},${b},${al * 0.25})`; fx.beginPath(); fx.arc(x, y, p.s * 2.6, 0, 6.283); fx.fill(); }
            else fx.fillRect(x, y, p.s, p.s);
          }
        }
      }
      const draw = () => render(tl.time(), lastA);

      // ====================================================================== initial states
      [world, dClip, tgClip, tdClip, divider].forEach((e) => gsap.set(e, { autoAlpha: 0 }));
      gWrap.slice(1).forEach((d, i) => gsap.set(d, { y: RISE[i][2] }));
      gsap.set(sunEl.s, { y: 150, opacity: 0 });
      gsap.set(dLine, { scaleY: 0 }); gsap.set(knobWrap, { scale: 0, transformOrigin: '50% 50%' }); gsap.set([arrL, arrR], { autoAlpha: 0 });
      gsap.set(ctitle, { autoAlpha: 0 });
      [...listG, ...listD].forEach((r) => { gsap.set(r.words, { yPercent: 115 }); gsap.set(r.ico, { scale: 0, transformOrigin: '50% 50%' }); });
      [finG, finD].forEach((f) => { gsap.set([...f.hl.words, ...f.thx.words], { yPercent: 115 }); gsap.set(f.names, { autoAlpha: 0 }); });
      gsap.set([scG1, scD1, scG2, scD2], { autoAlpha: 0 });
      gsap.set(ppt, { autoAlpha: 0 });

      // ================= b0: VHS rewind through the whole talk, lands on the Outline slide
      tl.call(k.source(''), null, 0.01);
      tl.call(k.sfx('rewind', { gain: 0.8 }), null, 0.02);
      tl.fromTo([osdL, osdR, scan], { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01 }, 0.12);
      tl.set(ppt, { autoAlpha: 1 }, RW1);
      tl.call(k.sfx('click', { gain: 0.7, rate: 0.8 }), null, RW1);
      [[1.6, 22, -3], [1.68, -8, 1.5], [1.76, 0, 0], [1.94, 12, -1], [2.0, 0, 0]].forEach(([t, x, s]) => tl.set(ppt, { x, skewX: s }, t));
      tl.to([osdR, scan], { autoAlpha: 0, duration: 0.35, ease: 'power1.in' }, 2.05);
      tl.to(osdL, { autoAlpha: 0, duration: 0.35, ease: 'power1.in' }, 2.2);
      tl.addLabel('b0', B0);

      // ================= b1: the outline clears, the page becomes a valley, the valley splits in two
      tl.to(clip, { keyframes: [{ rotation: -10, duration: 0.14, ease: 'power2.out' }, { y: 820, rotation: 70, duration: 0.75, ease: 'power2.in' }], transformOrigin: '50% 50%' }, 2.75);
      tl.call(k.sfx('drop', { gain: 0.6 }), null, 2.8);
      tl.to(tSpan, { rotation: 24, duration: 0.32, ease: 'power2.in', transformOrigin: '0% 60%' }, 3.05);
      tl.to(tSpan, { y: 1000, rotation: 75, duration: 0.65, ease: 'power2.in' }, 3.37);
      tl.call(k.sfx('boing', { gain: 0.45 }), null, 3.06);
      tl.to(rows[6].bul, { autoAlpha: 0, duration: 0.25 }, 3.3);
      tl.to(o7, { x: FLY.x, y: FLY.y, scale: SC, transformOrigin: '0% 0%', duration: 0.9, ease: 'power3.inOut' }, 3.4);
      tl.call(k.sfx('whoosh', { gain: 0.45, rate: 1.2 }), null, 3.45);
      rows.slice(0, 6).forEach((r, i) => { Kit.sink(tl, r.oldW, 3.45 + i * 0.07, { stagger: 0.025 }); tl.to(r.bul, { autoAlpha: 0, duration: 0.25 }, 3.5 + i * 0.07); });
      // white page -> sunrise valley
      tl.set(world, { autoAlpha: 1 }, PAGE0 - 0.01);
      tl.to([bar, foot], { autoAlpha: 0, duration: 0.5, ease: 'power1.in' }, PAGE0);
      tl.to(pptBg, { opacity: 0, duration: PAGE1 - PAGE0, ease: 'power1.inOut' }, PAGE0);
      gWrap.slice(1).forEach((d, i) => tl.to(d, { y: 0, duration: RISE[i][1], ease: 'power3.out' }, RISE[i][0]));
      tl.to(sunEl.s, { y: 0, opacity: 1, duration: 2.4, ease: 'power2.out' }, 4.3);
      tl.call(k.sfx('shimmer', { gain: 0.5 }), null, PAGE0 + 0.05);
      tl.call(k.sfx('rise', { gain: 0.4 }), null, 4.1);
      // "Conclusions" (Calibri) becomes the deck's display face
      tl.set(tgClip, { autoAlpha: 1 }, 4.3);
      tl.to(o7, { autoAlpha: 0, duration: 0.6, ease: 'power1.inOut' }, 4.45);
      tl.fromTo(ctitle, { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0, duration: 0.7, ease: 'power2.out' }, 4.45);
      // the line drops through the middle; the right half of the same valley dies
      tl.set(divider, { autoAlpha: 1 }, LINE0);
      tl.to(dLine, { scaleY: 1, duration: LINE1 - LINE0, ease: 'power3.inOut' }, LINE0);
      tl.to(knobWrap, { scale: 1, duration: 0.5, ease: 'back.out(2.2)' }, LINE1 - 0.15);
      tl.to([arrL, arrR], { autoAlpha: 1, duration: 0.4 }, LINE1 + 0.1);
      tl.call(k.sfx('whoosh', { gain: 0.5, rate: 0.75 }), null, LINE0);
      tl.call(k.sfx('thud', { gain: 0.45 }), null, LINE1 - 0.05);
      tl.fromTo(dClip, { autoAlpha: 0 }, { autoAlpha: 1, duration: DIE1 - DIE0, ease: 'power1.inOut' }, DIE0);
      tl.call(k.sfx('swell', { gain: 0.4, rate: 0.7 }), null, DIE0);
      tl.set(tdClip, { autoAlpha: 1 }, DIE0);
      tl.to([scG1, scD1], { autoAlpha: 1, duration: 1.2, ease: 'power1.out' }, DIE0 + 0.4);
      listG.forEach((r, i) => {
        const L = L0 + i * LSTEP, d = listD[i];
        tl.to([r.ico, d.ico], { scale: 1, duration: 0.5, ease: 'back.out(2.5)' }, L + 0.1);
        Kit.rise(tl, r.words, L + 0.2, { dur: 0.75, stagger: 0.045 });
        Kit.rise(tl, d.words, L + 0.2, { dur: 0.75, stagger: 0.045 });
        tl.call(k.sfx('tick', { gain: 0.5, rate: 0.9 + i * 0.08 }), null, L + 0.1);
      });
      tl.addLabel('b1', B1);

      // ================= b2: the conclusions crumble; one line remains across both worlds
      items.forEach((it) => tl.to(it.el, { opacity: 0, duration: 0.22, ease: 'power1.in' }, it.td));
      tl.call(k.sfx('shimmer', { gain: 0.55 }), null, D0 + 0.05);
      tl.to([scG1, scD1], { autoAlpha: 0, duration: 1.0 }, D0 + 0.6);
      tl.to([scG2, scD2], { autoAlpha: 1, duration: 1.4, ease: 'power2.out' }, D0 + 0.6);
      tl.call(k.sfx('swell', { gain: 0.45 }), null, 11.9);
      Kit.rise(tl, finG.hl.words, 12.2, { dur: 1.1, stagger: 0.07 }); Kit.rise(tl, finD.hl.words, 12.2, { dur: 1.1, stagger: 0.07 });
      Kit.rise(tl, finG.thx.words, 13.6, { dur: 0.9, stagger: 0.06 }); Kit.rise(tl, finD.thx.words, 13.6, { dur: 0.9, stagger: 0.06 });
      tl.fromTo([finG.names, finD.names], { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power3.out' }, 14.1);
      tl.addLabel('b2', B2);

      const proxy = { v: 0 };
      tl.to(proxy, { v: 1, duration: B2, ease: 'none', onUpdate: draw }, 0);

      return {
        tl,
        ambient(A) { lastA = A; render(tl.time(), A); },
      };
    },
  });
})();
