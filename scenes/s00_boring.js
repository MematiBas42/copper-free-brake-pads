/* S0 — The boring slide. A generic Office-theme slide gets ground into brake dust by a real rolling disc. */
Deck.scene({
  id: 'boring', title: 'The boring slide', speaker: 'Furkan', music: null, hud: 'none',
  holds: [3, 6, 5],
  notes: [
    'Good morning. The topic is eco-friendly and copper-free brake friction materials. (Read it flat, like a normal boring talk.)',
    '"Here is the outline. First, an introduction. Then, background and fundamental concepts. Then…" — keep it dull for two seconds, then click.',
    '(Let the disc do its thing — wait for the dust.) Every time you press the brake pedal, a little of the pad turns into dust. This talk is about that dust — and about one metal in it: copper.',
  ],
  build(root, k) {
    const { gsap } = k;
    const tl = gsap.timeline({ paused: true });
    root.style.background = '#fff';

    // ---------------- fake Office slide
    const slide = k.el('div', 'ppt', root);
    slide.innerHTML = `
      <div class="ppt-bar"></div>
      <div class="ppt-title">Eco-Friendly and Copper-Free Brake Friction Materials</div>
      <div class="ppt-sub">Furkan Şahin<br><span>İzmir Kâtip Çelebi University · ME463 Tribology · December 2026</span></div>
      <ul class="ppt-list">
        <li>• Introduction</li><li>• Background and Fundamental Concepts</li><li>• Recent Developments by Substitute Family</li>
        <li>• Selected Studies from the Literature</li><li>• Engineering Applications</li><li>• Challenges and Research Gaps</li><li>• Conclusions</li>
      </ul>
      <svg class="ppt-clip" viewBox="0 0 200 200"><defs><linearGradient id="gq" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#8fb3e8"/><stop offset="1" stop-color="#2f5ea8"/></linearGradient></defs>
        <path fill="url(#gq)" stroke="#1d3f73" stroke-width="3" d="M100 20l12 2 4 18 14 6 15-10 17 17-10 15 6 14 18 4v24l-18 4-6 14 10 15-17 17-15-10-14 6-4 18h-24l-4-18-14-6-15 10-17-17 10-15-6-14-18-4V88l18-4 6-14-10-15 17-17 15 10 14-6 4-18z"/><circle cx="100" cy="100" r="30" fill="#fff" stroke="#1d3f73" stroke-width="3"/></svg>
      <div class="ppt-foot"><span>ME463 – Introduction to Tribology</span><span class="ppt-num">1</span></div>`;
    const css = k.el('style', '', root);
    css.textContent = `
      .s-boring .ppt { inset: 0; font-family: Calibri, Carlito, 'Segoe UI', Arial, sans-serif; color: #1F3864; }
      .s-boring .ppt > * { position: absolute; }
      .s-boring .ppt-bar { left: 0; right: 0; top: 0; height: 26px; background: linear-gradient(90deg,#2F5597,#5B9BD5); }
      .s-boring .ppt-title { left: 160px; right: 160px; top: 330px; text-align: center; font-size: 76px; line-height: 1.1; font-weight: 400; }
      .s-boring .ppt-sub { left: 160px; right: 160px; top: 600px; text-align: center; font-size: 36px; line-height: 1.5; color: #595959; }
      .s-boring .ppt-sub span { font-size: 28px; color: #7f7f7f; }
      .s-boring .ppt-list { left: 150px; top: 250px; margin: 0; padding-left: 44px; font-size: 46px; line-height: 1.62; color: #262626; list-style: none; }
      .s-boring .ppt-list li { text-indent: -44px; }
      .s-boring .ppt-list li .w, .s-boring .ppt-list li .c { text-indent: 0; } /* inline-blocks inherit text-indent */
      .s-boring .ppt-clip { left: 1430px; top: 380px; width: 300px; height: 300px; opacity: 0; }
      .s-boring .ppt-foot { left: 60px; right: 60px; bottom: 30px; display: flex; justify-content: space-between; font-size: 22px; color: #8c8c8c; border-top: 2px solid #d9d9d9; padding-top: 10px; }
      .s-boring .disc { left: 0; top: 0; width: 900px; height: 900px; margin: -450px 0 0 -450px; will-change: transform; }
      .s-boring .heat { left: 0; top: 0; width: 900px; height: 900px; margin: -450px 0 0 -450px; border-radius: 50%; opacity: 0; mix-blend-mode: screen;
        background: radial-gradient(circle closest-side, transparent 52%, rgba(255,90,20,.35) 62%, rgba(255,140,40,.95) 76%, rgba(255,190,90,.8) 86%, rgba(255,80,20,.25) 97%, transparent 100%);
        -webkit-mask: url(assets/img/disc.png) center/100% 100%; mask: url(assets/img/disc.png) center/100% 100%; }
      .s-boring .dark { inset: 0; background: radial-gradient(ellipse at 50% 70%, #2a2118 0%, #15110d 60%, #0d0b09 100%); opacity: 0; }
      .s-boring .final { color: #FFF4E6; }
    `;
    const title = slide.querySelector('.ppt-title'), sub = slide.querySelector('.ppt-sub');
    const list = slide.querySelector('.ppt-list'), items = [...list.children], clip = slide.querySelector('.ppt-clip');
    const foot = slide.querySelector('.ppt-foot'), num = slide.querySelector('.ppt-num');
    gsap.set(list, { autoAlpha: 0 });
    gsap.set(items, { autoAlpha: 0 });

    const dark = k.el('div', 'dark', root);
    const dust = k.canvas(root); const ctx = dust.getContext('2d');
    const disc = k.el('img', 'disc', root); disc.src = k.img('disc.png');
    const heat = k.el('div', 'heat', root);
    const H1 = Kit.headline(k, root, 'Every stop turns a little of the pad *into dust.*', { x: 1170, y: 330, cls: 'final light', size: 92, width: 640 });

    // ---------------- b0: plain entrance (first scene)
    tl.from(slide, { autoAlpha: 0, duration: 0.8, ease: 'power1.out' }, 0.1);
    gsap.set([disc, heat], { x: 2500, y: 560 });
    gsap.set(H1.words, { yPercent: 115 });
    tl.addLabel('b0', 1.0);

    // ---------------- b1: the outline, PowerPoint style ("Appear" animation, no easing)
    let t = 1.0;
    tl.to([title, sub], { autoAlpha: 0, duration: 0.25 }, t);
    tl.set(num, { textContent: '2' }, t + 0.25);
    const outlineTitle = k.el('div', 'ppt-title', slide, 'Outline');
    Object.assign(outlineTitle.style, { top: '110px', left: '150px', right: 'auto', textAlign: 'left', fontSize: '64px' });
    tl.from(outlineTitle, { autoAlpha: 0, duration: 0.01 }, t + 0.3);
    tl.set(list, { autoAlpha: 1 }, t + 0.3);
    items.forEach((li, i) => { tl.set(li, { autoAlpha: 1 }, t + 0.55 + i * 0.32); tl.call(k.sfx('click', { gain: 0.5 }), null, t + 0.55 + i * 0.32); });
    tl.set(clip, { opacity: 1 }, t + 0.55 + 7 * 0.32);
    tl.addLabel('b1', t + 0.55 + 7 * 0.32 + 0.2);

    // ---------------- b2: the disc grinds the slide into dust
    const T0 = tl.labels.b1 + 0.25;       // disc start
    const ROLL = 3.4;                     // seconds of rolling (braking)
    const X0 = 2500, X1 = 650, CY = 560, R = 450;
    const ease = gsap.parseEase('power2.out');
    const xAt = (s) => X0 + (X1 - X0) * ease(Kit.clamp(s / ROLL));

    // glyph targets (measured after layout, in stage coords)
    let glyphs = null, parts = null;
    const prep = () => {
      if (glyphs) return;
      const targets = [outlineTitle, ...items, foot.firstElementChild];
      glyphs = [];
      targets.forEach((el) => k.split(el).forEach((c) => {
        if (!c.textContent.trim()) return;
        const r = k.rect(c); glyphs.push({ c, x: r.x + r.w / 2, y: r.y + r.h / 2, w: r.w, h: r.h, el });
      }));
      // clip-art as a big "glyph"
      glyphs.push({ c: clip, x: 1580, y: 530, w: 300, h: 300, big: true });
      // destruction time: when the disc's leading edge reaches the glyph
      const T = new Float32Array(200);
      for (let i = 0; i < 200; i++) T[i] = xAt((i / 199) * ROLL) - R;
      const R_ = k.rng(463);
      parts = [];
      glyphs.forEach((g, gi) => {
        let j = 0; while (j < 199 && T[j] > g.x + g.w * 0.3) j++;
        g.td = j >= 199 ? 99 : (j / 199) * ROLL;
        if (Math.abs(g.y - CY) > R * 0.98) g.td = 99; // outside disc height: falls later
        const n = g.big ? 320 : 18 + Math.round(g.w * g.h / 160);
        for (let q = 0; q < n; q++) {
          parts.push({ g: gi, x: g.x + (R_() - .5) * g.w, y: g.y + (R_() - .5) * g.h,
            vx: -120 - 620 * R_(), vy: -420 * R_() - 60, s: 1.6 + 3.6 * R_() * R_(), cu: R_() < 0.14,
            floor: 1010 - 70 * Math.pow(R_(), 2), drag: 0.9 + 0.6 * R_(), wob: R_() * 6.28 });
        }
      });
      // spark seeds
      sparks = []; const RS = k.rng(77);
      for (let i = 0; i < 480; i++) sparks.push({ t: Math.pow(RS(), 1.4) * ROLL * 0.85, a: Math.PI * (0.62 + 0.55 * RS()), v: 700 + 1100 * RS(), life: 0.25 + 0.4 * RS(), yo: (RS() - .5) * 2 * R * 0.85 });
    };
    let sparks = null;
    const G = 1500;
    const draw = (s) => {           // s = seconds since T0 (may be <0)
      prep();
      ctx.clearRect(0, 0, k.W, k.H);
      const lit = Kit.smooth(ROLL * 0.75, ROLL + 1.4, s);  // darkness 0..1
      // glyph visibility
      for (const g of glyphs) g.c.style.opacity = s < g.td ? 1 : 0;
      // title/foot fall when not ground: drop after the stop
      for (const g of glyphs) if (g.td === 99) {
        const u = s - ROLL - 0.15 - (g.x / 1920) * 0.25;
        g.c.style.transform = u > 0 ? `translateY(${Math.min(1000 - g.y, 0.5 * G * u * u)}px) rotate(${Math.min(40, u * 90) * (g.x % 2 ? 1 : -1)}deg)` : '';
        g.c.style.opacity = u > 0.55 ? 0 : 1;
      }
      // dust
      for (const p of parts) {
        const g = glyphs[p.g];
        let u = g.td === 99 ? s - ROLL - 0.15 - (g.x / 1920) * 0.25 - 0.5 : s - g.td;
        if (u < 0) continue;
        // horizontal: drag-limited drift; vertical: real time under gravity until the grain lands (never frozen mid-air)
        const dx = u / p.drag;
        let x = p.x + p.vx * (1 - Math.exp(-dx * 1.6)) / 1.6;
        let y = p.y + p.vy * u + 0.5 * 820 * u * u;
        if (y >= p.floor) { y = p.floor; }
        x += Math.sin(p.wob + u * 1.3) * 3 * Math.min(1, u);
        const a = Math.min(1, u * 6);
        if (p.cu) { ctx.fillStyle = `rgba(232,128,52,${a * (0.65 + 0.35 * lit)})`; }
        else ctx.fillStyle = `rgba(${Math.round(Kit.lerp(38, 128, lit))},${Math.round(Kit.lerp(35, 118, lit))},${Math.round(Kit.lerp(32, 104, lit))},${a * 0.92})`;
        ctx.fillRect(x, y, p.s, p.s);
      }
      // sparks from the leading edge while rolling
      for (const sp of sparks) {
        const u = s - sp.t; if (u < 0 || u > sp.life) continue;
        const ex = xAt(sp.t) - R * Math.cos(Math.asin(Kit.clamp(sp.yo / R, -1, 1))), ey = CY + sp.yo;
        const speed = 1 - Kit.clamp(sp.t / ROLL); if (speed < 0.08) continue;
        const d1 = sp.v * u * speed, d0 = Math.max(0, d1 - 110 * speed);
        const ca = Math.cos(sp.a), sa = -Math.sin(sp.a) * 0.6;
        const yy = (q) => ey + sa * q + 900 * (q / sp.v) * (q / sp.v);
        const al = 1 - u / sp.life;
        ctx.beginPath(); ctx.moveTo(ex + ca * d0, yy(d0)); ctx.lineTo(ex + ca * d1, yy(d1));
        ctx.strokeStyle = `rgba(255,120,20,${0.35 * al})`; ctx.lineWidth = 7; ctx.stroke();
        ctx.strokeStyle = `rgba(255,${Math.round(225 - 90 * u / sp.life)},${Math.round(150 - 100 * u / sp.life)},${al})`; ctx.lineWidth = 2.4; ctx.stroke();
      }
    };
    const proxy = { s: -0.25 };
    tl.to(proxy, { s: ROLL + 3.2, duration: ROLL + 3.45, ease: 'none', onUpdate: () => draw(proxy.s) }, T0 - 0.25);
    // the disc itself: x from the same ease, rotation = distance / radius (rolling without slip)
    tl.fromTo(disc, { x: X0, rotation: 0 }, { x: X1, rotation: -((X0 - X1) / R) * 180 / Math.PI, duration: ROLL, ease: 'power2.out' }, T0);
    tl.fromTo(heat, { x: X0 }, { x: X1, duration: ROLL, ease: 'power2.out' }, T0);
    tl.call(k.sfx('screech', { gain: 0.8 }), null, T0 + 0.25);
    tl.call(k.sfx('sparks', { gain: 0.7 }), null, T0 + 0.4);
    tl.call(k.sfx('sparks', { gain: 0.5, rate: 0.9 }), null, T0 + 1.4);
    tl.call(k.sfx('thud', { gain: 0.8 }), null, T0 + ROLL + 0.45);
    tl.call(k.sfx('drop', { gain: 0.5 }), null, T0 + ROLL + 0.2);
    Kit.shake(tl, root, T0 + 0.1, 6, ROLL * 0.8, 24);
    // lights out, disc glows with heat, then cools
    tl.to(dark, { opacity: 1, duration: 1.6, ease: 'power2.inOut' }, T0 + ROLL * 0.75);
    tl.to(slide, { opacity: 0, duration: 1.2, ease: 'power1.in' }, T0 + ROLL * 0.8);
    tl.to(heat, { opacity: 0.62, duration: 0.9, ease: 'power2.out' }, T0 + ROLL * 0.72);
    tl.to(heat, { opacity: 0.22, duration: 2.6, ease: 'sine.inOut' }, T0 + ROLL + 0.6);
    tl.call(k.hud('light'), null, T0 + ROLL + 0.5);
    Kit.rise(tl, H1.words, T0 + ROLL + 1.0, { dur: 1.1, stagger: 0.06 });
    tl.addLabel('b2', T0 + ROLL + 3.2);

    // floating motes after the dust settles (ambient)
    const motes = k.canvas(root); const mx = motes.getContext('2d');
    const MR = k.rng(5); const M = Array.from({ length: 70 }, () => ({ x: MR() * 1920, y: 600 + MR() * 480, r: 0.6 + 1.8 * MR(), s: 6 + 18 * MR(), p: MR() * 6.28 }));
    return {
      tl,
      ambient(at) {
        mx.clearRect(0, 0, k.W, k.H);
        const a = tl.time() > tl.labels.b2 - 2.5 ? Kit.smooth(tl.labels.b2 - 2.5, tl.labels.b2, tl.time()) : 0;
        if (!a) return;
        for (const m of M) {
          const y = ((m.y - at * m.s) % 1080 + 1080) % 1080, x = m.x + Math.sin(at * 0.4 + m.p) * 30;
          mx.fillStyle = `rgba(255,214,170,${0.25 * a})`; mx.beginPath(); mx.arc(x, y, m.r, 0, 6.28); mx.fill();
        }
      },
    };
  },
});
