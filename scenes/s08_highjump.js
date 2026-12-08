/* S8 — The high jump (hero scene). A miniature stadium at dusk; the crossbar height is a wear reduction in %.
   Brake-pad athletes try to clear the bar the median brake needs (56 % → 81 % from 2035); pad class and disc changes clear it.
   Data: Giechaskiel et al., 2024 (41 front cast-iron disc brakes, WLTP-Brake); Tian et al., 2026 (best Cu-free gain 28.7 %). */
Deck.scene({
  id: 'highjump', title: 'The high jump', speaker: 'Furkan', music: 'act3', hud: 'light',
  holds: [6, 9, 10, 9],
  notes: [
    'Here is a high jump where the bar is a wear reduction. Giechaskiel and colleagues compiled WLTP-Brake data for 41 passenger-car front cast-iron disc brakes: 27 with ECE-type metallic pads and 14 with NAO pads. For a conventional car to meet 7 milligrams per kilometre, the median metallic-pad brake would need 56 percent less wear.',
    'The best copper-free athlete: the largest wear reduction a copper-free pad achieved against a copper pad was 28.7 percent, about 29 (Tian et al., 2026). Today only 3 of the 27 metallic-pad brakes meet 7 milligrams per kilometre. Even if that 29 percent carried over fully, it would be 5 of 27.',
    'And while it is still in the air, the bar moves. From 2035 the limit is 3 milligrams per kilometre, and the median metallic-pad brake would need 81 percent less wear: none of the 27 meets that now, and with the 29 percent gain, one would. Even the median NAO brake would need 23 percent.',
    'So where did the big cuts come from? NAO pads emitted on average 62 percent less PM10 than ECE pads; coated discs 57 percent and carbon-ceramic discs 81 percent less than grey cast-iron discs (Giechaskiel et al., 2024). The biggest cuts came from the pad class and the disc.',
  ],
  build(root, k) {
    const { gsap } = k;
    const tl = gsap.timeline({ paused: true });
    const INK = '#1E1B18';
    const lerp = Kit.lerp, sm = Kit.smooth, clamp = Kit.clamp;
    const hsh = (n, s) => { let x = Math.imul((n + 1) ^ 0x9E3779B9, 0x85EBCA6B) ^ Math.imul(s + 7, 0xC2B2AE35);
      x ^= x >>> 13; x = Math.imul(x, 0x27D4EB2F); x ^= x >>> 15; x = Math.imul(x, 0x165667B1); x ^= x >>> 16; return (x >>> 0) / 4294967296; };
    // ---- world geometry (world px; camera maps world → screen)
    const GY = 905, S = 9, hY = (p) => GY - S * p;   // bar plane ground, px per % of wear reduction
    const LX = 730, RX = 1390, MATY = 815, G = 2600;
    const scAt = (yb) => 1 + (yb - GY) * 0.0022;      // depth scale from ground y

    const css = k.el('style', '', root);
    css.textContent = `
      .s-highjump { background: transparent; }
      .s-highjump .rig, .s-highjump .world, .s-highjump .gworld { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; }
      .s-highjump .rig { overflow: hidden; background: #15122B; }
      .s-highjump .world, .s-highjump .gworld { transform-origin: 0 0; will-change: transform; }
      .s-highjump .gworld { mix-blend-mode: screen; pointer-events: none; }
      .s-highjump .world > * { position: absolute; }
      .s-highjump .sky { position: absolute; left: 0; top: -900px; width: 1920px; height: 2100px;
        background: linear-gradient(180deg, #04061A 0px, #0A0F2E 520px, #1B1A48 820px, #3A2A5E 1000px, #7C4468 1120px, #D2705A 1200px, #F2A468 1250px, #F6C489 1320px, #F6C489 2100px); }
      .s-highjump .sky svg { position: absolute; inset: 0; width: 100%; height: 100%; }
      .s-highjump .lay { inset: auto; left: 0; top: -900px; width: 1920px; height: 2300px; }
      .s-highjump .dim { position: absolute; inset: 0; background: #2A2150; mix-blend-mode: multiply; pointer-events: none; }
      .s-highjump .crowd, .s-highjump .conf { left: 0; top: 0; width: 1920px; height: 1080px; }
      .s-highjump .bar { left: 736px; top: -7px; width: 648px; height: 14px; border-radius: 7px; z-index: 5;
        background: repeating-linear-gradient(90deg, #F6F0E6 0 54px, #D7352B 54px 108px); box-shadow: 0 4px 8px rgba(0,0,0,.45), inset 0 -3px 0 rgba(0,0,0,.18); }
      .s-highjump .peg { top: -3px; width: 26px; height: 10px; border-radius: 3px; background: #C9CDD2; border: 2px solid #1E1B18; z-index: 5; }
      .s-highjump .tag { left: 1410px; top: -52px; z-index: 5; color: #FFF7EE; padding: 10px 24px 14px; border-radius: 16px; white-space: nowrap;
        background: linear-gradient(180deg, #E3473C, #B8281F); box-shadow: 0 12px 26px rgba(0,0,0,.45); transform-origin: 0 52px; }
      .s-highjump .tag::before { content: ''; position: absolute; left: -22px; top: 46px; width: 24px; height: 10px; background: #C9CDD2; border: 2px solid #1E1B18; border-radius: 3px; }
      .s-highjump .tn { font: 700 104px/.95 var(--display); font-variation-settings: 'SOFT' 30, 'opsz' 144; letter-spacing: -.03em; font-variant-numeric: tabular-nums; }
      .s-highjump .tn small { font-size: 54px; margin-left: 6px; }
      .s-highjump .tc { font: 700 18px/1.35 var(--mono); letter-spacing: .1em; text-transform: uppercase; opacity: .95; }
      .s-highjump .ghostl { left: 1410px; top: -19px; z-index: 5; font: 700 24px/1 var(--mono); letter-spacing: .06em; color: #FFF7EE; white-space: nowrap;
        background: rgba(215,53,43,.92); padding: 7px 12px; border-radius: 8px; box-shadow: 0 6px 16px rgba(0,0,0,.4); }
      .s-highjump .rib { right: 1206px; top: -21px; z-index: 7; height: 42px; display: flex; align-items: center; gap: 12px; white-space: nowrap;
        padding: 0 26px 0 16px; background: rgba(12,12,24,.86); color: #FFF8EE; font: 600 24px/1 var(--text);
        clip-path: polygon(0 0, calc(100% - 16px) 0, 100% 50%, calc(100% - 16px) 100%, 0 100%); border-left: 7px solid var(--c); transform-origin: 100% 50%; }
      .s-highjump .rib b { font: 800 30px/1 var(--text); color: var(--c); letter-spacing: -.01em; }
      .s-highjump .ribl { left: 736px; top: -2px; width: 648px; height: 0; border-top: 4px dashed var(--c); z-index: 7; opacity: .9; transform-origin: 0 50%; }
      .s-highjump .ch { left: 0; top: 0; width: 0; height: 0; will-change: transform; }
      .s-highjump .ch .rot, .s-highjump .ch .sq, .s-highjump .ch .br { position: absolute; left: 0; top: 0; width: 0; height: 0; transform-origin: 0 0; }
      .s-highjump .ch .art { position: absolute; left: -100px; top: -120px; width: 200px; height: 240px; }
      .s-highjump .ch .art svg { width: 100%; height: 100%; overflow: visible; display: block; }
      .s-highjump .ch .dimg { position: absolute; left: -62px; top: -62px; width: 124px; height: 124px; }
      .s-highjump .ch .sheen { position: absolute; left: -62px; top: -62px; width: 124px; height: 124px; border-radius: 50%;
        background: conic-gradient(from 20deg, rgba(255,255,255,0) 0deg, rgba(255,240,210,.45) 40deg, rgba(255,255,255,0) 90deg, rgba(255,255,255,0) 200deg, rgba(220,235,255,.4) 240deg, rgba(255,255,255,0) 290deg);
        -webkit-mask: radial-gradient(circle, transparent 52%, #000 54%, #000 98%, transparent 100%); mask: radial-gradient(circle, transparent 52%, #000 54%, #000 98%, transparent 100%); }
      .s-highjump .pill { position: absolute; left: 0; top: -168px; transform: translateX(-50%); white-space: nowrap; font: 600 25px/1 var(--text);
        color: #FFF8EE; background: rgba(12,12,24,.82); padding: 9px 16px 10px 14px; border-radius: 99px; display: flex; gap: 10px; align-items: center; }
      .s-highjump .pill i { width: 14px; height: 14px; border-radius: 50%; display: inline-block; }
      .s-highjump .shadow { left: -60px; top: -10px; width: 120px; height: 20px; border-radius: 50%; background: radial-gradient(closest-side, rgba(0,0,0,.45), rgba(0,0,0,0)); z-index: 3; }
      .s-highjump .ui { position: absolute; inset: 0; pointer-events: none; }
      .s-highjump .ui > * { position: absolute; }
      .s-highjump .band { left: 0; right: 0; bottom: 0; height: 300px; background: linear-gradient(180deg, rgba(8,6,18,0), rgba(8,6,18,.78) 55%, rgba(8,6,18,.88)); }
      .s-highjump .ui .kick { left: 52px; top: 46px; background: rgba(10,10,22,.82); border-radius: 12px; padding: 14px 20px 12px; }
      .s-highjump .mk { position: absolute; overflow: hidden; padding: 0 .1em .16em 0; }
      .s-highjump .sb { left: 52px; top: 46px; width: 520px; padding: 16px 20px 18px; border-radius: 18px; color: #FFF8EE;
        background: linear-gradient(180deg, rgba(16,18,32,.9), rgba(10,10,20,.92)); border: 2px solid rgba(255,255,255,.12); box-shadow: 0 20px 40px rgba(0,0,0,.45); }
      .s-highjump .sb-h { font: 700 15px/1 var(--mono); letter-spacing: .12em; text-transform: uppercase; color: rgba(255,248,238,.72); display: flex; align-items: center; gap: 10px; }
      .s-highjump .sb-h i { width: 10px; height: 10px; border-radius: 50%; background: #FF4A3D; box-shadow: 0 0 10px #FF4A3D; }
      .s-highjump .sb-b { display: flex; align-items: center; gap: 22px; margin-top: 16px; }
      .s-highjump .sb-d { display: grid; grid-template-columns: repeat(9, 22px); gap: 7px; }
      .s-highjump .sb-d i { width: 22px; height: 22px; border-radius: 50%; background: rgba(255,255,255,.16); border: 2px solid rgba(255,255,255,.22); display: block; }
      .s-highjump .sb-n { font: 700 78px/.9 var(--display); font-variation-settings: 'opsz' 144; letter-spacing: -.03em; font-variant-numeric: tabular-nums; }
      .s-highjump .sb-n small { font-size: 34px; color: rgba(255,248,238,.6); margin-left: 4px; }
      .s-highjump .sb-c { font: 700 15px/1.25 var(--mono); letter-spacing: .04em; text-transform: uppercase; color: #9BE7B4; margin-top: 6px; white-space: nowrap; }
      .s-highjump .headline { color: #FFF8EE; }
      .s-highjump .headline em { color: #F6D9A8; }
    `;

    // ================= layers
    const rig = k.el('div', 'rig', root);
    const sky = k.el('div', 'sky', rig);
    const world = k.el('div', 'world', rig);
    const dim = k.el('div', 'dim', rig);
    const gworld = k.el('div', 'gworld', rig);
    const ui = k.el('div', 'ui', root);

    // ---- sky: stars + moon
    {
      let stars = '';
      for (let i = 0; i < 140; i++) {
        const x = hsh(i, 1) * 1920, y = 200 + hsh(i, 2) * 950, r = 0.6 + 1.6 * hsh(i, 3) ** 2, a = (0.25 + 0.75 * hsh(i, 4)) * (1 - y / 1250);
        stars += `<circle class="star" cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(2)}" fill="#FFF6E0" opacity="${a.toFixed(2)}"/>`;
      }
      k.svg(`<svg viewBox="0 0 1920 2100">${stars}
        <circle cx="1480" cy="760" r="34" fill="#FFF3D6"/><circle cx="1494" cy="752" r="30" fill="#1C1A47"/>
        <circle cx="1480" cy="760" r="80" fill="#FFF3D6" opacity=".06"/></svg>`, sky);
    }

    // ---- stadium (static art)
    const curve = (x0, y0, yc, x1, y1) => `M${x0} ${y0} Q${(x0 + x1) / 2} ${yc} ${x1} ${y1}`;
    const qy = (yEnd, sag, t) => yEnd + 2 * sag * t * (1 - t);   // y on symmetric quadratic
    let roofLamps = '', roofGlow = '';
    for (let i = 0; i <= 26; i++) {
      const t = i / 26, x = -80 + 2080 * t, y = qy(244, 96, t) + 2;
      roofLamps += `<rect x="${(x - 9).toFixed(0)}" y="${(y - 4).toFixed(0)}" width="18" height="7" rx="2" fill="#5A586A"/>`;
      roofGlow += `<circle cx="${x.toFixed(0)}" cy="${(y + 1).toFixed(0)}" r="16" fill="url(#s8-dotg)"/><rect x="${(x - 8).toFixed(0)}" y="${(y - 3).toFixed(0)}" width="16" height="5" rx="2" fill="#FFF6DC"/>`;
    }
    let stripes = '';
    for (let i = -9; i <= 9; i++) {
      if (i % 2) continue;
      const a0 = 960 + i * 120, a1 = 960 + (i + 1) * 120, b0 = 960 + i * 460, b1 = 960 + (i + 1) * 460;
      stripes += `<path d="M${a0} 700 L${a1} 700 L${b1} 1400 L${b0} 1400 Z" fill="rgba(255,255,255,.035)"/>`;
    }
    let lanes = '';
    for (let j = 1; j <= 5; j++) lanes += `<path d="${curve(-80, 640 + j * 13, 590 + j * 13 - 2, 2000, 640 + j * 13)}" fill="none" stroke="rgba(255,240,225,.42)" stroke-width="2"/>`;
    const ticks = (() => { let s = ''; for (let p = 0; p <= 100; p += 5) { const y = hY(p), L = p % 10 ? 8 : 15; s += `<line x1="${724 - L}" x2="724" y1="${y}" y2="${y}" stroke="rgba(255,248,238,.6)" stroke-width="${p % 10 ? 2 : 3}"/>`; } return s; })();
    const mast = (x, flip) => `
      <g stroke="#14141E" stroke-width="5" fill="none">
        <path d="M${x - 16} 640 L${x - 6} 172 M${x + 16} 640 L${x + 6} 172"/>
        <path d="${Array.from({ length: 12 }, (_, i) => { const y0 = 640 - i * 39, y1 = y0 - 39, w0 = 16 - i * 0.85, w1 = 16 - (i + 1) * 0.85; return `M${x - w0} ${y0} L${x + w1} ${y1} M${x + w0} ${y0} L${x - w1} ${y1}`; }).join(' ')}" stroke-width="2.5"/>
      </g>
      <g transform="translate(${x} 112) rotate(${flip ? -7 : 7})">
        <rect x="-100" y="-58" width="200" height="112" rx="10" fill="#1A1A26" stroke="#0C0C14" stroke-width="4"/>
        ${Array.from({ length: 12 }, (_, i) => `<circle cx="${-69 + (i % 4) * 46}" cy="${-30 + Math.floor(i / 4) * 30}" r="12" fill="#4B4A5C" stroke="#0C0C14" stroke-width="2"/>`).join('')}
      </g>`;
    k.svg(`
<svg viewBox="0 -900 1920 2300">
  <defs>
    <linearGradient id="s8-standg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2B2944"/><stop offset="1" stop-color="#181727"/></linearGradient>
    <linearGradient id="s8-grass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2E6438"/><stop offset=".5" stop-color="#3B7E44"/><stop offset="1" stop-color="#2F6A39"/></linearGradient>
    <linearGradient id="s8-mattop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3556A6"/><stop offset="1" stop-color="#4A6FC4"/></linearGradient>
    <radialGradient id="s8-apron" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#C0603F"/><stop offset=".85" stop-color="#AE5339"/><stop offset="1" stop-color="#9C4934"/></radialGradient>
  </defs>
  <path d="${curve(-80, 196, 292, 2000, 196)} L2000 248 Q960 344 -80 248 Z" fill="#0E0E18"/>
  ${roofLamps}
  <path d="${curve(-80, 248, 344, 2000, 248)} L2000 600 Q960 550 -80 600 Z" fill="url(#s8-standg)"/>
  <g fill="none" stroke="rgba(255,255,255,.07)" stroke-width="3">
    <path d="${curve(-80, 340, 428, 2000, 340)}"/><path d="${curve(-80, 430, 506, 2000, 430)}"/><path d="${curve(-80, 515, 580, 2000, 515)}"/>
  </g>
  ${mast(170, false)}${mast(1750, true)}
  <path d="${curve(-80, 598, 548, 2000, 598)} L2000 642 Q960 592 -80 642 Z" fill="#0F1A24"/>
  <path id="s8-adp" d="${curve(-80, 627, 577, 2000, 627)}" fill="none"/>
  <text font-family="JetBrains Mono, monospace" font-weight="700" font-size="21" letter-spacing="5"><textPath href="#s8-adp">${'<tspan fill="#46C2B8">ME463 TRIBOLOGY CUP</tspan><tspan fill="#55606C">  ·  </tspan><tspan fill="#F0903F">COPPER-FREE OPEN</tspan><tspan fill="#55606C">  ·  </tspan>'.repeat(5)}</textPath></text>
  <path d="${curve(-80, 642, 592, 2000, 642)} L2000 712 Q960 662 -80 712 Z" fill="#A24B36"/>
  ${lanes}
  <path d="${curve(-80, 712, 662, 2000, 712)} L2000 1400 L-80 1400 Z" fill="url(#s8-grass)"/>
  ${stripes}
  <ellipse cx="900" cy="1010" rx="840" ry="150" fill="url(#s8-apron)"/>
  <ellipse cx="900" cy="1010" rx="760" ry="118" fill="none" stroke="rgba(255,240,225,.18)" stroke-width="3"/>
  <path d="M940 954 L986 954" stroke="#FFF8EE" stroke-width="5" stroke-linecap="round" opacity=".8"/>
  <g>
    <ellipse cx="1060" cy="908" rx="430" ry="22" fill="rgba(0,0,0,.35)"/>
    <path d="M668 852 L1452 852 L1452 896 Q1452 904 1444 904 L676 904 Q668 904 668 896 Z" fill="#22376E" stroke="#0E1530" stroke-width="4"/>
    <path d="M696 770 L1424 770 L1452 852 L668 852 Z" fill="url(#s8-mattop)" stroke="#0E1530" stroke-width="4" stroke-linejoin="round"/>
    <path d="M682 811 L1438 811" stroke="rgba(255,255,255,.14)" stroke-width="3"/>
    <path d="M1060 772 L1060 852" stroke="rgba(0,0,0,.18)" stroke-width="3"/>
    <path d="M700 878 L1420 878" stroke="rgba(255,255,255,.12)" stroke-width="3" stroke-dasharray="10 12"/>
  </g>
</svg>`, world, 'lay');
    const crowdC = k.canvas(world, 'crowd'); const cx2 = crowdC.getContext('2d');
    crowdC.style.zIndex = 2;

    // ---- uprights (in front of athletes that are behind the bar plane)
    const ups = k.svg(`
<svg viewBox="0 -900 1920 2300">
  <defs><linearGradient id="s8-alu" x1="0" x2="1"><stop offset="0" stop-color="#8E959D"/><stop offset=".45" stop-color="#F1F3F5"/><stop offset="1" stop-color="#7B828A"/></linearGradient></defs>
  <g id="s8-ghost" opacity="0"><line x1="736" x2="1384" y1="${hY(56)}" y2="${hY(56)}" stroke="rgba(10,8,20,.7)" stroke-width="13" stroke-linecap="round"/>
    <line x1="736" x2="1384" y1="${hY(56)}" y2="${hY(56)}" stroke="#FF7A6E" stroke-width="7" stroke-dasharray="20 11"/></g>
  <g id="s8-upL">
    <path d="M700 912 L760 912 L748 898 L712 898 Z" fill="#3A3F48" stroke="${INK}" stroke-width="3"/>
    <rect x="723" y="-6" width="14" height="906" rx="4" fill="url(#s8-alu)" stroke="${INK}" stroke-width="2.5"/>
    <circle cx="730" cy="-8" r="9" fill="#D7352B" stroke="${INK}" stroke-width="2.5"/>
    ${ticks}
  </g>
  <g id="s8-upR">
    <path d="M1360 912 L1420 912 L1408 898 L1372 898 Z" fill="#3A3F48" stroke="${INK}" stroke-width="3"/>
    <rect x="1383" y="-6" width="14" height="906" rx="4" fill="url(#s8-alu)" stroke="${INK}" stroke-width="2.5"/>
    <circle cx="1390" cy="-8" r="9" fill="#D7352B" stroke="${INK}" stroke-width="2.5"/>
  </g>
</svg>`, world, 'lay');
    ups.parentNode.style.zIndex = 5;
    const upL = ups.querySelector('#s8-upL'), upR = ups.querySelector('#s8-upR'), ghost = ups.querySelector('#s8-ghost');

    const bar = k.el('div', 'bar', world);
    const pegL = k.el('div', 'peg', world); pegL.style.left = '712px';
    const pegR = k.el('div', 'peg', world); pegR.style.left = '1382px';
    const tag = k.el('div', 'tag', world, `<div class="tn"><span class="tv">56</span><small>%</small></div><div class="tc">less wear needed</div><div class="tc"><span class="ty">2029</span> · median brake</div>`);
    const tagVal = tag.querySelector('.tv'), yrLabel = tag.querySelector('.ty');
    const ghostL = k.el('div', 'ghostl', world, '2029 · 56 %');
    const confC = k.canvas(world, 'conf'); const cc = confC.getContext('2d'); confC.style.zIndex = 8;

    // ---- glow layer (screen blend): floodlights, cones, roof lamps
    const lampGlow = (x, flip, id) => `
      <g id="${id}">
        <path d="M${x - 90} ${flip ? 150 : 135} L${flip ? 560 : 520} 1000 L${flip ? 1400 : 1360} 1000 L${x + 90} ${flip ? 135 : 150} Z" fill="url(#s8-cone${flip ? 'R' : 'L'})"/>
        <circle cx="${x}" cy="112" r="440" fill="url(#s8-halo)"/>
        <g transform="translate(${x} 112) rotate(${flip ? -7 : 7})">
          <rect x="-104" y="-62" width="208" height="120" rx="14" fill="#FFE2A8" opacity=".35"/>
          ${Array.from({ length: 12 }, (_, i) => `<circle cx="${-69 + (i % 4) * 46}" cy="${-30 + Math.floor(i / 4) * 30}" r="13" fill="#FFF9EA"/><circle cx="${-69 + (i % 4) * 46}" cy="${-30 + Math.floor(i / 4) * 30}" r="26" fill="url(#s8-dotg)"/>`).join('')}
        </g>
      </g>`;
    const glow = k.svg(`
<svg viewBox="0 -900 1920 2300">
  <defs>
    <radialGradient id="s8-halo"><stop offset="0" stop-color="#FFE9C0" stop-opacity=".75"/><stop offset=".25" stop-color="#FFC98A" stop-opacity=".28"/><stop offset="1" stop-color="#FF9A5A" stop-opacity="0"/></radialGradient>
    <radialGradient id="s8-dotg"><stop offset="0" stop-color="#FFF4D8" stop-opacity=".9"/><stop offset="1" stop-color="#FFC27A" stop-opacity="0"/></radialGradient>
    <linearGradient id="s8-coneL" x1="0" y1="0" x2=".4" y2="1"><stop offset="0" stop-color="#FFF1D2" stop-opacity=".32"/><stop offset="1" stop-color="#FFF1D2" stop-opacity="0"/></linearGradient>
    <linearGradient id="s8-coneR" x1="1" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="#FFF1D2" stop-opacity=".32"/><stop offset="1" stop-color="#FFF1D2" stop-opacity="0"/></linearGradient>
  </defs>
  ${lampGlow(170, false, 's8-gl')}${lampGlow(1750, true, 's8-gr')}
  <g id="s8-roofg">${roofGlow}</g>
</svg>`, gworld, 'lay');
    const gL = glow.querySelector('#s8-gl'), gR = glow.querySelector('#s8-gr'), gRoof = glow.querySelector('#s8-roofg');

    // ================= camera
    const cam = { cx: 960, cy: 540, s: 1 };
    const camApply = () => {
      const ox = 960 - cam.cx * cam.s, oy = 540 - cam.cy * cam.s;
      const tr = `translate(${ox.toFixed(2)}px,${oy.toFixed(2)}px) scale(${cam.s.toFixed(4)})`;
      world.style.transform = tr; gworld.style.transform = tr;
      sky.style.transform = `translateY(${(((300 - cam.cy) * cam.s + 240) * 0.8).toFixed(1)}px)`;
    };
    camApply();
    const camTo = (t, cx, cy, s, dur, ease = 'power2.inOut') => tl.to(cam, { cx, cy, s, duration: dur, ease, onUpdate: camApply }, t);

    // ================= characters
    const POSES = {
      tuck: { aF: 1.25, kF: 1.9, aB: 1.0, kB: 1.8, rF: 2.75, eF: 0.2, rB: 2.5, eB: 0.3 },
      stand: { aF: 0.08, kF: 0.05, aB: -0.08, kB: 0.05, rF: 0.25, eF: 0.35, rB: -0.25, eB: 0.35 },
      cheer: { aF: 0.12, kF: 0.05, aB: -0.12, kB: 0.05, rF: 2.6, eF: 0.25, rB: -2.6, eB: -0.25 },
    };
    const runPose = (ph, amp) => ({ aF: 0.75 * Math.sin(ph) * amp, kF: (0.25 + 0.9 * (0.5 - 0.5 * Math.cos(ph))) * amp, aB: -0.75 * Math.sin(ph) * amp, kB: (0.25 + 0.9 * (0.5 + 0.5 * Math.cos(ph))) * amp,
      rF: -0.65 * Math.sin(ph) * amp, eF: 1.3 * amp + 0.35 * (1 - amp), rB: 0.65 * Math.sin(ph) * amp, eB: 1.3 * amp + 0.35 * (1 - amp) });
    const mixPose = (a, b, w) => { const o = {}; for (const key in a) o[key] = lerp(a[key], b[key], w); return o; };

    const makePad = (o) => {
      const el = k.el('div', 'ch', world);
      const shadow = k.el('div', 'shadow', world);
      const pill = k.el('div', 'pill', el, `<i style="background:${o.dot}"></i>${o.label}`);
      const rot = k.el('div', 'rot', el), sq = k.el('div', 'sq', rot), br = k.el('div', 'br', sq);
      sq.style.transformOrigin = '0 92px';
      const art = k.el('div', 'art', br);
      let spk = '';
      for (let i = 0; i < 16; i++) spk += `<circle cx="${(-48 + 96 * hsh(i, o.seed)).toFixed(1)}" cy="${(-30 + 62 * hsh(i, o.seed + 1)).toFixed(1)}" r="${(1.6 + 2 * hsh(i, o.seed + 2)).toFixed(1)}" fill="${o.spk}" opacity=".8"/>`;
      art.innerHTML = `<svg viewBox="-100 -120 200 240">
        <g fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">
          <path class="armB"/><path class="legB"/>
        </g>
        <circle class="handB" r="6" fill="${INK}"/><ellipse class="shoeB" rx="11" ry="6" fill="${o.shoe}" stroke="${INK}" stroke-width="3"/>
        <g fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><path class="legF"/></g>
        <ellipse class="shoeF" rx="11" ry="6" fill="${o.shoe}" stroke="${INK}" stroke-width="3"/>
        <path d="M-60 -32 L-70 -44 Q-78 -54 -68 -60 L-58 -62 Q-50 -62 -48 -54 L-44 -42 L44 -42 L48 -54 Q50 -62 58 -62 L68 -60 Q78 -54 70 -44 L60 -32 Z" fill="#A3AAB1" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
        <circle cx="-62" cy="-52" r="4" fill="${INK}"/><circle cx="62" cy="-52" r="4" fill="${INK}"/>
        <path d="M-56 -40 L56 -40 Q64 -40 63 -31 L56 30 Q54 40 44 40 L-44 40 Q-54 40 -56 30 L-63 -31 Q-64 -40 -56 -40 Z" fill="${o.body}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
        ${spk}
        <path d="M-61 -27 L61 -27" stroke="${o.band}" stroke-width="9"/>
        <path d="M2 -40 L2 -23" stroke="rgba(0,0,0,.3)" stroke-width="5" stroke-linecap="round"/>
        <ellipse cx="-10" cy="-4" rx="10.5" ry="12.5" fill="#FFFDF8" stroke="${INK}" stroke-width="2.5"/>
        <ellipse cx="22" cy="-4" rx="10.5" ry="12.5" fill="#FFFDF8" stroke="${INK}" stroke-width="2.5"/>
        <g class="pup"><circle cx="-6" cy="-3" r="5.2" fill="${INK}"/><circle cx="26" cy="-3" r="5.2" fill="${INK}"/>
          <circle cx="-4.5" cy="-5" r="1.6" fill="#fff"/><circle cx="27.5" cy="-5" r="1.6" fill="#fff"/></g>
        <circle cx="-24" cy="13" r="6" fill="#FF8C78" opacity=".35"/><circle cx="38" cy="13" r="6" fill="#FF8C78" opacity=".35"/>
        <path class="mouth" d="M2 14 Q10 22 18 14" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
        <ellipse class="mo" cx="10" cy="18" rx="5" ry="6.5" fill="${INK}" opacity="0"/>
        <g fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><path class="armF"/></g>
        <circle class="handF" r="6" fill="${INK}"/>
      </svg>`;
      const q = (c) => art.querySelector(c);
      const P = { legF: q('.legF'), legB: q('.legB'), armF: q('.armF'), armB: q('.armB'), shoeF: q('.shoeF'), shoeB: q('.shoeB'), handF: q('.handF'), handB: q('.handB') };
      const leg = (p, shoe, hx, hy, a, kb) => {
        const kx = hx + 28 * Math.sin(a), ky = hy + 28 * Math.cos(a), fx = kx + 27 * Math.sin(a - kb), fy = ky + 27 * Math.cos(a - kb);
        p.setAttribute('d', `M${hx} ${hy} L${kx.toFixed(1)} ${ky.toFixed(1)} L${fx.toFixed(1)} ${fy.toFixed(1)}`);
        shoe.setAttribute('transform', `translate(${(fx + 5).toFixed(1)} ${(fy + 1).toFixed(1)}) rotate(${(-(a - kb) * 25).toFixed(1)})`);
      };
      const arm = (p, hand, sx, sy, a, e) => {
        const ex = sx + 22 * Math.sin(a), ey = sy + 22 * Math.cos(a), hx = ex + 21 * Math.sin(a + e), hy = ey + 21 * Math.cos(a + e);
        p.setAttribute('d', `M${sx} ${sy} L${ex.toFixed(1)} ${ey.toFixed(1)} L${hx.toFixed(1)} ${hy.toFixed(1)}`);
        hand.setAttribute('transform', `translate(${hx.toFixed(1)} ${hy.toFixed(1)})`);
      };
      const ch = {
        kind: 'pad', el, rot, sq, br, pill, shadow, foot: 93, half: 42, pup: q('.pup'), mouth: q('.mouth'), mo: q('.mo'),
        pose(p) { leg(P.legB, P.shoeB, -16, 36, p.aB, p.kB); leg(P.legF, P.shoeF, 16, 36, p.aF, p.kF); arm(P.armB, P.handB, -52, 2, p.rB, p.eB); arm(P.armF, P.handF, 52, 2, p.rF, p.eF); },
        place(x, y, s, r, z, yb) {
          el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${s.toFixed(3)})`; rot.style.transform = `rotate(${r.toFixed(1)}deg)`; el.style.zIndex = z;
          const lift = clamp((yb - this.foot * s - y) / 500, 0, 0.8);
          shadow.style.transform = `translate(${x.toFixed(1)}px,${(yb + 2).toFixed(1)}px) scale(${(s * (1 - lift)).toFixed(3)})`; shadow.style.opacity = (1 - lift).toFixed(2);
        },
      };
      ch.pose(POSES.stand);
      return ch;
    };
    const makeDisc = (o) => {
      const el = k.el('div', 'ch', world);
      const shadow = k.el('div', 'shadow', world);
      const pill = k.el('div', 'pill', el, `<i style="background:${o.dot}"></i>${o.label}`);
      pill.style.top = '-128px';
      const sq = k.el('div', 'sq', el); sq.style.transformOrigin = '0 62px';
      const br = k.el('div', 'br', sq);
      const rot = k.el('div', 'rot', br);
      const img = k.el('img', 'dimg', rot); img.src = k.img('disc.png'); img.style.filter = o.filter;
      if (o.sheen) k.el('div', 'sheen', br);
      const face = k.el('div', 'art', br);
      face.innerHTML = `<svg viewBox="-100 -120 200 240">
        ${o.caliper ? `<path d="M30 -58 Q58 -50 66 -18 L52 -12 Q46 -36 24 -44 Z" fill="${o.caliper}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` : ''}
        <ellipse cx="-13" cy="-6" rx="10" ry="12" fill="#FFFDF8" stroke="${INK}" stroke-width="2.5"/><ellipse cx="15" cy="-6" rx="10" ry="12" fill="#FFFDF8" stroke="${INK}" stroke-width="2.5"/>
        <g class="pup"><circle cx="-9" cy="-5" r="5" fill="${INK}"/><circle cx="19" cy="-5" r="5" fill="${INK}"/><circle cx="-7.5" cy="-7" r="1.5" fill="#fff"/><circle cx="20.5" cy="-7" r="1.5" fill="#fff"/></g>
        <path class="mouth" d="M-6 12 Q2 19 10 12" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
      </svg>`;
      const ch = {
        kind: 'disc', el, rot, sq, br, pill, shadow, foot: 62, half: 62, R: 62, pup: face.querySelector('.pup'),
        pose() {},
        place(x, y, s, r, z, yb) {
          el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${s.toFixed(3)})`; rot.style.transform = `rotate(${r.toFixed(1)}deg)`; el.style.zIndex = z;
          const lift = clamp((yb - this.foot * s - y) / 500, 0, 0.8);
          shadow.style.transform = `translate(${x.toFixed(1)}px,${(yb + 2).toFixed(1)}px) scale(${(s * (1 - lift)).toFixed(3)})`; shadow.style.opacity = (1 - lift).toFixed(2);
        },
      };
      return ch;
    };

    // ---- motion segments (each a proxy tween → pure function of timeline time)
    const cubic = (P, t) => { const u = 1 - t; return [u * u * u * P[0][0] + 3 * u * u * t * P[1][0] + 3 * u * t * t * P[2][0] + t * t * t * P[3][0], u * u * u * P[0][1] + 3 * u * u * t * P[1][1] + 3 * u * t * t * P[2][1] + t * t * t * P[3][1]]; };
    const mkPath = (P) => {
      const N = 160, pts = [], acc = [0];
      for (let i = 0; i <= N; i++) pts.push(cubic(P, i / N));
      for (let i = 1; i <= N; i++) acc.push(acc[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
      const L = acc[N];
      return { L, at(d) { d = clamp(d, 0, L); let i = 1; while (i < N && acc[i] < d) i++; const f = (d - acc[i - 1]) / (acc[i] - acc[i - 1] || 1); return [lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f)]; } };
    };
    const runUp = (end) => [[30, 1092], [470, 1104], [end[0] - 170, end[1] + 104], end];
    const runSeg = (ch, t0, dur, P, spin0 = 0) => {
      const path = mkPath(P), st = { q: 0 };
      const upd = () => {
        const d = st.q * st.q * path.L, [x, yb] = path.at(d), s = scAt(yb);
        if (ch.kind === 'pad') { const ph = d / 165 * 6.2832; ch.pose(runPose(ph, 1)); ch.place(x, yb - ch.foot * s - Math.abs(Math.sin(ph)) * 7 * s, s, 3 + 5 * st.q, 6, yb); }
        else ch.place(x, yb - ch.foot * s, s, spin0 + d / ch.R * 57.2958, 6, yb);
        ch.pill.style.opacity = sm(0, 0.12, st.q).toFixed(2);
      };
      tl.set(ch.el, { autoAlpha: 1 }, t0); tl.set(ch.shadow, { autoAlpha: 1 }, t0);
      tl.to(st, { q: 1, duration: dur, ease: 'none', onUpdate: upd }, t0);
      return { end: t0 + dur, v: 2 * path.L / dur, spin: spin0 + path.L / (ch.R || 1) * 57.2958, x: P[3][0], y: P[3][1] };
    };
    const jumpSeg = (ch, t0, g0, g1, p, o = {}) => {
      const bm = (g0[1] + g1[1]) / 2, sM = scAt(bm);
      const target = hY(p) + (o.centerAt ? 0 : -ch.half * sM);
      const Hpk = bm - ch.foot * sM - target, T = Math.sqrt(8 * Hpk / G), vy = G * T / 2;
      const [a, b, Ds] = o.slow || [1, 1, 0];
      const R1 = a * T, R2 = Ds, Rt = o.slow ? R1 + R2 + (1 - b) * T : T;
      const warp = (r) => (!o.slow || r < R1) ? r : r < R1 + R2 ? a * T + (r - R1) / R2 * (b - a) * T : b * T + (r - R1 - R2);
      const inv = (tau) => (!o.slow || tau < a * T) ? tau : tau < b * T ? R1 + (tau - a * T) / ((b - a) * T) * R2 : R1 + R2 + (tau - b * T);
      const st = { r: 0 }, omega = o.omega || 0;
      const rotF = o.rot || ((f) => -92 * sm(0.04, 0.9, f));
      const upd = () => {
        const tau = warp(st.r), f = tau / T, x = lerp(g0[0], g1[0], f), yb = lerp(g0[1], g1[1], f), s = scAt(yb);
        const y = yb - ch.foot * s - (vy * tau - G * tau * tau / 2);
        if (ch.kind === 'pad') { ch.pose(mixPose(runPose(o.ph || 0, 1), POSES.tuck, sm(0, 0.2, f))); ch.place(x, y, s, rotF(f), f < 0.5 ? 6 : 4, yb); }
        else ch.place(x, y, s, (o.spin || 0) + omega * tau * 57.2958, f < 0.5 ? 6 : 4, yb);
        ch.pill.style.opacity = (1 - sm(0, 0.25, f)).toFixed(2);
      };
      tl.to(st, { r: Rt, duration: Rt, ease: 'none', onUpdate: upd }, t0);
      return { T, apex: t0 + inv(T / 2), end: t0 + Rt, rotEnd: ch.kind === 'pad' ? rotF(1) : (o.spin || 0) + omega * T * 57.2958 };
    };
    const landSeg = (ch, t0, g1, rotFrom, dur = 0.75) => {
      const st = { q: 0 }, s = scAt(g1[1]), roll = 46;
      const bo = gsap.parseEase('back.out(1.7)'), po = gsap.parseEase('power2.out');
      const upd = () => {
        const q = st.q;
        if (ch.kind === 'pad') { ch.pose(mixPose(POSES.tuck, POSES.stand, sm(0.15, 0.7, q))); ch.place(g1[0], g1[1] - ch.foot * s, s, lerp(rotFrom, 0, bo(q)), 4, g1[1]); }
        else ch.place(g1[0] + roll * po(q), g1[1] - ch.foot * s, s, rotFrom + roll * po(q) / ch.R * 57.2958, 4, g1[1]);
        ch.pill.style.opacity = 0;
      };
      tl.to(st, { q: 1, duration: dur, ease: 'none', onUpdate: upd }, t0);
      tl.fromTo(ch.sq, { scaleX: 1.28, scaleY: 0.68 }, { scaleX: 1, scaleY: 1, duration: 0.8, ease: 'elastic.out(1,0.42)', immediateRender: false }, t0);
      return { end: t0 + dur, x: ch.kind === 'pad' ? g1[0] : g1[0] + roll, spin: ch.kind === 'pad' ? 0 : rotFrom + roll / ch.R * 57.2958 };
    };
    const exitSeg = (ch, t0, from, spin0 = 0) => {
      const st = { q: 0 }, H = 0.45, Rn = 1.25, tot = H + Rn;
      const A = [from[0], MATY], B = [1505, 942], C = [2280, 990];
      const upd = () => {
        const tt = st.q * tot;
        if (tt < H) {
          const f = tt / H, x = lerp(A[0], B[0], f), yb = lerp(A[1], B[1], f), s = scAt(yb), y = yb - ch.foot * s - 260 * f * (1 - f);
          if (ch.kind === 'pad') { ch.pose(mixPose(POSES.stand, POSES.tuck, Math.sin(f * Math.PI) * 0.6)); ch.place(x, y, s, 8 * Math.sin(f * Math.PI), yb > GY ? 6 : 4, yb); }
          else ch.place(x, y, s, spin0 + (x - A[0]) / ch.R * 57.2958, yb > GY ? 6 : 4, yb);
        } else {
          const f = (tt - H) / Rn, d = f * f * Math.hypot(C[0] - B[0], C[1] - B[1]), L = Math.hypot(C[0] - B[0], C[1] - B[1]);
          const x = lerp(B[0], C[0], d / L), yb = lerp(B[1], C[1], d / L), s = scAt(yb);
          if (ch.kind === 'pad') { const ph = d / 150 * 6.2832; ch.pose(runPose(ph, 0.85)); ch.place(x, yb - ch.foot * s - Math.abs(Math.sin(ph)) * 5 * s, s, 5, 6, yb); }
          else ch.place(x, yb - ch.foot * s, s, spin0 + (B[0] - A[0] + d) / ch.R * 57.2958, 6, yb);
        }
        ch.pill.style.opacity = 0;
      };
      tl.to(st, { q: 1, duration: tot, ease: 'none', onUpdate: upd }, t0);
      tl.set([ch.el, ch.shadow], { autoAlpha: 0 }, t0 + tot);
      return t0 + tot;
    };
    const look = (ch, t, up = true) => {
      tl.to(ch.pup, { y: up ? -5 : 0, x: up ? 2 : 0, duration: 0.3, ease: 'power2.out' }, t);
      if (ch.mo) { tl.to(ch.mo, { opacity: up ? 1 : 0, duration: 0.15 }, t); tl.to(ch.mouth, { opacity: up ? 0 : 1, duration: 0.15 }, t); }
    };

    // ---- ribbons (heights reached) and characters
    const ribbon = (p, label, num, color) => {
      const r = k.el('div', 'rib', world, `<span>${label}</span><b>${num}</b>`); r.style.setProperty('--c', color);
      const l = k.el('div', 'ribl', world); l.style.setProperty('--c', color);
      gsap.set([r, l], { y: hY(p), autoAlpha: 0 });
      return { r, l };
    };
    const popRibbon = (rb, t) => {
      tl.fromTo(rb.r, { autoAlpha: 0, scaleX: 0 }, { autoAlpha: 1, scaleX: 1, duration: 0.55, ease: 'back.out(1.4)' }, t);
      tl.fromTo(rb.l, { autoAlpha: 0, scaleX: 0 }, { autoAlpha: 0.9, scaleX: 1, duration: 0.6, ease: 'expo.out' }, t + 0.05);
      tl.call(k.sfx('pop', { gain: 0.65 }), null, t);
    };
    const TEAL = '#46C2B8';
    const A1 = makePad({ body: '#1F8A84', spk: '#46C2B8', band: '#F3EEE4', shoe: '#F3EEE4', dot: TEAL, label: 'Best copper-free pad', seed: 3 });
    const A2 = makePad({ body: '#1F8A84', spk: '#46C2B8', band: '#F3EEE4', shoe: '#F3EEE4', dot: TEAL, label: 'Best copper-free pad', seed: 3 });
    const NAO = makePad({ body: '#D9C49C', spk: '#9C8257', band: '#46C2B8', shoe: '#46C2B8', dot: '#E9D7AE', label: 'NAO pad', seed: 11 });
    const COAT = makeDisc({ filter: 'grayscale(1) brightness(1.28) contrast(1.05)', sheen: true, dot: '#D5DEE6', label: 'Coated disc' });
    const CC = makeDisc({ filter: 'grayscale(1) brightness(.42) contrast(1.5)', caliper: '#F2C230', dot: '#F2C230', label: 'Carbon-ceramic disc' });
    const chars = [A1, A2, NAO, COAT, CC];
    chars.forEach((c) => gsap.set([c.el, c.shadow], { autoAlpha: 0 }));
    const rib29 = ribbon(29, 'Best copper-free pad', '−29 %', TEAL);
    const rib62 = ribbon(62, 'NAO pad', '−62 %', '#E9D7AE');
    const rib57 = ribbon(57, 'Coated disc', '−57 %', '#D5DEE6');
    const rib81 = ribbon(81, 'Carbon-ceramic disc', '−81 %', '#F2C230');

    // ---- UI: kicker, scoreboard, headline
    const kickBox = k.el('div', 'mk kick', ui); const kick = k.el('div', 'kicker', kickBox, 'The high jump · bar = less wear needed');
    kick.style.color = '#F6D9A8';
    const sb = k.el('div', 'sb', ui, `<div class="sb-h"><i></i>WLTP-Brake · 27 metallic-pad brakes</div>
      <div class="sb-b"><div class="sb-d">${'<i></i>'.repeat(27)}</div>
      <div><div class="sb-n"><span class="sv">0</span><small>/27</small></div><div class="sb-c"><span class="sc">meet 7 mg/km</span></div></div></div>`);
    const dots = [...sb.querySelectorAll('.sb-d i')], sv = sb.querySelector('.sv'), sc = sb.querySelector('.sc'), scBox = sb.querySelector('.sb-c');
    const band = k.el('div', 'band', ui);
    const H = Kit.headline(k, ui, 'The biggest cuts came from the *pad class* and the *disc.*', { x: 96, y: 936, size: 60, width: 1760 });
    gsap.set(H.words, { yPercent: 115 }); gsap.set(band, { autoAlpha: 0 });
    gsap.set(sb, { x: -620 });
    gsap.set(kick, { yPercent: 115 });
    const GREEN = '#5BD08A';
    const lightDots = (from, to, t, gap = 0.14) => { for (let i = from; i < to; i++) { tl.to(dots[i], { backgroundColor: GREEN, borderColor: '#B9F5CF', boxShadow: '0 0 14px rgba(91,208,138,.85)', scale: 1.15, duration: 0.25, ease: 'back.out(3)' }, t + (i - from) * gap); tl.call(k.sfx('tick', { gain: 0.55, rate: 1 + i * 0.05 }), null, t + (i - from) * gap); } };
    const setCount = (v, cap, t) => {
      tl.fromTo(sv, { yPercent: 0 }, { yPercent: -30, autoAlpha: 0, duration: 0.15, ease: 'power2.in', immediateRender: false }, t);
      tl.set(sv, { textContent: String(v) }, t + 0.15);
      tl.to(sv, { yPercent: 0, autoAlpha: 1, duration: 0.35, ease: 'back.out(2)' }, t + 0.15);
      if (cap) { tl.to(scBox, { autoAlpha: 0, duration: 0.12 }, t); tl.set(sc, { textContent: cap }, t + 0.13); tl.to(scBox, { autoAlpha: 1, duration: 0.3 }, t + 0.15); }
    };

    // ---- state for ambient (crowd, lights, confetti)
    const st = { lit: 0, cheer: 0.1, flash: 0, conf: -1 };

    // ================= b0: the stadium drops in, floodlights clunk on, the bar rises to 56 %
    gsap.set(dim, { opacity: 0.8 });
    gsap.set([gL, gR, gRoof], { opacity: 0 });
    gsap.set([bar, pegL, pegR], { y: GY - 8 });
    gsap.set(tag, { y: GY - 8, scale: 0, autoAlpha: 0 });
    gsap.set([ghost, ghostL], { autoAlpha: 0 }); gsap.set(ghostL, { y: hY(56) });
    tl.fromTo(rig, { y: -1080 }, { y: 0, duration: 0.85, ease: 'power3.in' }, 0);
    tl.call(k.sfx('whoosh', { gain: 0.7, rate: 0.8 }), null, 0.05);
    tl.call(k.sfx('thud', { gain: 0.8 }), null, 0.85);
    tl.call(k.source(''), null, 0.1);
    Kit.shake(tl, rig, 0.85, 10, 0.35, 6);
    const lampOn = (g, t) => {
      tl.to(g, { opacity: 1, duration: 0.06 }, t); tl.to(g, { opacity: 0.35, duration: 0.07 }, t + 0.08); tl.to(g, { opacity: 1, duration: 0.12 }, t + 0.17);
      tl.call(k.sfx('thud', { gain: 0.5, rate: 1.5 }), null, t);
    };
    lampOn(gL, 1.15); lampOn(gR, 1.5);
    tl.to(dim, { opacity: 0.4, duration: 0.3 }, 1.17); tl.to(dim, { opacity: 0.06, duration: 0.6 }, 1.52);
    tl.to(gRoof, { opacity: 1, duration: 0.6 }, 1.6);
    tl.to(st, { lit: 1, duration: 0.8 }, 1.15);
    tl.call(k.sfx('hum', { gain: 0.45 }), null, 1.2);
    tl.to(st, { cheer: 0.45, duration: 0.4, yoyo: true, repeat: 1 }, 1.6);
    gsap.set(kickBox, { autoAlpha: 0 });
    tl.to(kickBox, { autoAlpha: 1, duration: 0.4 }, 1.4);
    tl.to(kick, { yPercent: 0, duration: 0.9, ease: 'expo.out' }, 1.4);
    const VJ = [1030, 650, 1.32];
    camTo(1.65, ...VJ, 1.9);
    const barUp = (t, p, dur, ease = 'power3.out') => {
      tl.to([bar, pegL, pegR], { y: hY(p), duration: dur, ease }, t);
      tl.to(tag, { y: hY(p), duration: dur, ease }, t);
    };
    const tagN = { v: 0 };
    const tagUpd = () => { tagVal.textContent = Math.round(tagN.v); };
    tl.to(tag, { scale: 1, autoAlpha: 1, duration: 0.6, ease: 'back.out(1.7)' }, 2.25);
    barUp(2.2, 56, 1.5);
    tl.to(tagN, { v: 56, duration: 1.5, ease: 'power3.out', onUpdate: tagUpd }, 2.2);
    tl.call(k.sfx('rise', { gain: 0.55 }), null, 2.2);
    tl.call(k.sfx('stamp', { gain: 0.45, rate: 1.4 }), null, 3.65);
    tl.call(k.source('Giechaskiel et al., 2024'), null, 2.4);
    const B0 = 4.3;
    tl.addLabel('b0', B0);

    // ================= b1: best copper-free pad — run-up, jump to 29 %, the bar falls
    const T1 = B0;
    tl.call(k.sfx('whistle', { gain: 0.6 }), null, T1 + 0.1);
    const g0a = [960, 952], g1a = [1060, MATY];
    const r1 = runSeg(A1, T1 + 0.3, 1.75, runUp(g0a));
    tl.call(k.sfx('whoosh', { gain: 0.6, rate: 1.2 }), null, r1.end - 0.05);
    const j1 = jumpSeg(A1, r1.end, g0a, g1a, 29, { ph: 0 });
    popRibbon(rib29, j1.apex);
    tl.call(k.source('Tian et al., 2026'), null, j1.apex);
    tl.to(st, { cheer: 0.8, duration: 0.3 }, r1.end - 0.2);
    const l1 = landSeg(A1, j1.end, g1a, j1.rotEnd);
    tl.call(k.sfx('boing', { gain: 0.4, rate: 0.9 }), null, j1.end);
    // the landing shakes the uprights; the bar slips and falls (gravity + two bounces)
    const TW = j1.end + 0.05;
    [1.8, -1.4, 1.0, -0.6, 0.3, 0].forEach((a, i) => {
      tl.to(upL, { rotation: a, svgOrigin: '730 905', duration: 0.11, ease: 'sine.inOut' }, TW + i * 0.11);
      tl.to(upR, { rotation: -a * 0.8, svgOrigin: '1390 905', duration: 0.11, ease: 'sine.inOut' }, TW + i * 0.11);
    });
    const TF = TW + 0.3;
    const y0 = hY(56), yRest = 838, tip = 0.22, fallH = yRest - (y0 + 10), tFall = Math.sqrt(2 * fallH / G), vImp = G * tFall;
    const e1 = 0.3, v1 = vImp * e1, t1b = 2 * v1 / G, v2 = v1 * e1, t2b = 2 * v2 / G;
    const fall = { t: 0 }, FD = tip + tFall + t1b + t2b + 0.05;
    const fallUpd = () => {
      const t = fall.t; let y, r;
      if (t < tip) { const f = t / tip; y = y0 + 10 * f * f; r = 7 * f * f; }
      else if (t < tip + tFall) { const u = t - tip; y = y0 + 10 + 0.5 * G * u * u; r = lerp(7, 3, u / tFall); }
      else if (t < tip + tFall + t1b) { const u = t - tip - tFall; y = yRest - (v1 * u - 0.5 * G * u * u); r = lerp(3, -1.2, u / t1b); }
      else { const u = Math.min(t - tip - tFall - t1b, t2b); y = yRest - (v2 * u - 0.5 * G * u * u); r = lerp(-1.2, 0.6, u / t2b); }
      gsap.set(bar, { y, rotation: r });
    };
    tl.to(fall, { t: FD, duration: FD, ease: 'none', onUpdate: fallUpd }, TF);
    tl.call(k.sfx('drop', { gain: 0.6 }), null, TF);
    tl.call(k.sfx('thud', { gain: 0.7, rate: 1.1 }), null, TF + tip + tFall);
    tl.call(k.sfx('drop', { gain: 0.45, rate: 0.55 }), null, TF + tip + tFall + 0.1);
    tl.call(k.sfx('pop', { gain: 0.35, rate: 0.7 }), null, TF + tip + tFall + 0.25);
    tl.to(st, { cheer: 0.25, duration: 0.5 }, TF + 0.3);
    look(A1, TF, true);
    // scoreboard
    const TS = TF + FD + 0.35;
    tl.to(kick, { yPercent: -115, duration: 0.45, ease: 'power3.in' }, TS - 0.3);
    tl.to(kickBox, { autoAlpha: 0, duration: 0.3 }, TS - 0.05);
    tl.to(sb, { x: 0, duration: 0.85, ease: 'expo.out' }, TS);
    tl.call(k.sfx('whoosh', { gain: 0.45, rate: 1.4 }), null, TS);
    tl.fromTo(dots, { scale: 0 }, { scale: 1, duration: 0.35, ease: 'back.out(2.5)', stagger: 0.018 }, TS + 0.25);
    lightDots(0, 3, TS + 1.1, 0.16);
    setCount(3, 'meet 7 mg/km', TS + 1.1);
    tl.call(k.source('Giechaskiel et al., 2024; Tian et al., 2026'), null, TS + 1.1);
    lightDots(3, 5, TS + 2.4, 0.2);
    tl.to(dots.slice(3, 5), { borderColor: TEAL, duration: 0.2 }, TS + 2.7);
    setCount(5, 'with the −29 % gain', TS + 2.4);
    const B1 = TS + 3.4;
    tl.addLabel('b1', B1);

    // ================= b2: second attempt — mid-air, the bar rises to 81 % (2035); camera tilts up
    const T2 = B1;
    exitSeg(A1, T2 + 0.1, [l1.x, MATY]);
    look(A1, T2 + 0.1, false);
    tl.to(bar, { y: hY(56), rotation: 0, duration: 0.8, ease: 'power3.inOut' }, T2 + 0.3);
    tl.call(k.sfx('pop', { gain: 0.4 }), null, T2 + 1.05);
    tl.to(st, { cheer: 0.15, duration: 0.4 }, T2 + 0.3);
    tl.call(k.sfx('whistle', { gain: 0.55, rate: 1.05 }), null, T2 + 0.9);
    const g0b = [965, 953], g1b = [1110, MATY];
    const r2 = runSeg(A2, T2 + 1.05, 1.7, runUp(g0b));
    tl.call(k.sfx('whoosh', { gain: 0.6, rate: 1.15 }), null, r2.end - 0.05);
    tl.to(st, { cheer: 0.75, duration: 0.3 }, r2.end - 0.2);
    const SLOW = 3.4;
    const j2 = jumpSeg(A2, r2.end, g0b, g1b, 29, { ph: 0, slow: [0.38, 0.64, SLOW] });
    const TU = r2.end + 0.32;                       // slow motion begins ≈ here
    tl.call(k.sfx('swell', { gain: 0.5, rate: 0.8 }), null, TU);
    barUp(TU + 0.25, 81, 1.6, 'power2.inOut');
    tl.to(tagN, { v: 81, duration: 1.6, ease: 'power2.inOut', onUpdate: tagUpd }, TU + 0.25);
    tl.call(k.sfx('rise', { gain: 0.7, rate: 0.85 }), null, TU + 0.25);
    tl.to(yrLabel, { autoAlpha: 0, duration: 0.15 }, TU + 0.75);
    tl.set(yrLabel, { textContent: '2035' }, TU + 0.9);
    tl.to(yrLabel, { autoAlpha: 1, duration: 0.25 }, TU + 0.92);
    tl.to([ghost, ghostL], { autoAlpha: 1, duration: 0.5 }, TU + 0.6);
    camTo(TU + 0.3, 1040, 470, 1.12, 1.7);
    look(A2, TU + 0.45, true);
    tl.to(st, { cheer: 0.35, duration: 0.6 }, TU + 0.9);
    tl.call(k.source('Giechaskiel et al., 2024; Tian et al., 2026'), null, TU + 0.3);
    // scoreboard resets for 2035
    const TR = TU + 2.0;
    tl.to(dots, { backgroundColor: 'rgba(255,255,255,0.16)', borderColor: 'rgba(255,255,255,0.22)', boxShadow: '0 0 0px rgba(91,208,138,0)', scale: 1, duration: 0.3, stagger: 0.01 }, TR);
    setCount(0, 'meet 3 mg/km · 2035', TR);
    tl.call(k.sfx('drop', { gain: 0.4, rate: 1.2 }), null, TR);
    lightDots(0, 1, TR + 0.9);
    tl.to(dots[0], { borderColor: TEAL, duration: 0.2 }, TR + 1.2);
    setCount(1, 'with the −29 % gain', TR + 0.9);
    const l2 = landSeg(A2, j2.end, g1b, j2.rotEnd);
    tl.call(k.sfx('boing', { gain: 0.35, rate: 0.85 }), null, j2.end);
    tl.call(k.sfx('pop', { gain: 0.3, rate: 0.6 }), null, j2.end + 0.2);
    const B2 = Math.max(j2.end + 0.9, TR + 1.6);
    tl.addLabel('b2', B2);

    // ================= b3: the solution — pad class and disc clear their heights
    const T3 = B2;
    tl.to(sb, { x: -620, duration: 0.55, ease: 'power3.in' }, T3);
    exitSeg(A2, T3 + 0.1, [l2.x, MATY]);
    look(A2, T3 + 0.1, false);
    camTo(T3 + 0.2, 1000, 528, 1.1, 1.5);
    // NAO pad → 62 %
    tl.call(k.sfx('whistle', { gain: 0.5, rate: 1.1 }), null, T3 + 0.7);
    const g0n = [950, 952], g1n = [1010, MATY + 2];
    const rn = runSeg(NAO, T3 + 0.85, 1.55, runUp(g0n));
    tl.call(k.sfx('whoosh', { gain: 0.6 }), null, rn.end - 0.05);
    const jn = jumpSeg(NAO, rn.end, g0n, g1n, 62, { ph: 0 });
    popRibbon(rib62, jn.apex);
    tl.to(st, { cheer: 0.9, flash: 0.6, duration: 0.3 }, jn.apex);
    tl.call(k.source('Giechaskiel et al., 2024'), null, jn.apex);
    const ln = landSeg(NAO, jn.end, g1n, jn.rotEnd);
    tl.call(k.sfx('boing', { gain: 0.35 }), null, jn.end);
    tl.to(st, { cheer: 0.45, flash: 0.15, duration: 0.6 }, jn.end + 0.3);
    exitSeg(NAO, ln.end + 0.15, [ln.x, MATY]);
    // coated disc → 57 %
    const g0c = [985, 955], g1c = [1150, MATY];
    const rc = runSeg(COAT, jn.apex + 0.25, 1.5, runUp(g0c), 0);
    tl.call(k.sfx('whoosh', { gain: 0.55, rate: 1.1 }), null, rc.end - 0.05);
    const jc = jumpSeg(COAT, rc.end, g0c, g1c, 57, { spin: rc.spin, omega: rc.v / COAT.R * 0.6 });
    popRibbon(rib57, jc.apex);
    tl.to(st, { cheer: 0.9, flash: 0.6, duration: 0.3 }, jc.apex);
    const lc = landSeg(COAT, jc.end, g1c, jc.rotEnd);
    tl.call(k.sfx('thud', { gain: 0.45, rate: 1.3 }), null, jc.end);
    tl.to(st, { cheer: 0.45, flash: 0.15, duration: 0.6 }, jc.end + 0.3);
    exitSeg(COAT, lc.end + 0.1, [lc.x, MATY], lc.spin);
    // carbon-ceramic disc → 81 %, clears the 2035 bar
    const g0k = [962, 950], g1k = [1080, MATY];
    const rk = runSeg(CC, jc.apex + 0.35, 1.55, runUp(g0k), 0);
    tl.call(k.sfx('whoosh', { gain: 0.7, rate: 0.95 }), null, rk.end - 0.05);
    const jk = jumpSeg(CC, rk.end, g0k, g1k, 82.5, { spin: rk.spin, omega: rk.v / CC.R * 0.6 });
    popRibbon(rib81, jk.apex);
    tl.call(k.sfx('swell', { gain: 0.7 }), null, jk.apex - 0.1);
    tl.call(k.sfx('shimmer', { gain: 0.7 }), null, jk.apex + 0.05);
    tl.to(st, { cheer: 1, flash: 1, duration: 0.3 }, jk.apex - 0.1);
    tl.to(st, { conf: 2.6, duration: 2.6, ease: 'none' }, jk.apex);
    const lk = landSeg(CC, jk.end, g1k, jk.rotEnd);
    tl.call(k.sfx('thud', { gain: 0.55, rate: 1.2 }), null, jk.end);
    tl.to(st, { cheer: 0.7, flash: 0.4, duration: 1.2 }, jk.end + 0.6);
    // headline
    const TH = lk.end + 0.2;
    tl.to(band, { autoAlpha: 1, duration: 0.6 }, TH - 0.2);
    Kit.rise(tl, H.words, TH, { dur: 1.0, stagger: 0.06 });
    tl.call(k.source('Giechaskiel et al., 2024; Tian et al., 2026'), null, TH);
    const B3 = TH + 1.9;
    tl.addLabel('b3', B3);

    // ================= ambient: crowd (reacts to tl state), star twinkle, confetti, breathing
    const PAL = ['#C9B8A0', '#8E9AAF', '#B5838D', '#6D597A', '#E5989B', '#FFCDB2', '#9CAFB7', '#46C2B8', '#F0903F', '#EDE6DB', '#5E7CA8', '#D9D3C7'];
    const SKIN = ['#E9C4A0', '#C99A74', '#8D5E3C', '#F1D3B5', '#B07B55'];
    const crowd = [];
    const ROWS = 15;
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < 205; c++) {
        const n = r * 1000 + c, x = -70 + c * 10.1 + (r % 2) * 5 + (hsh(n, 1) - 0.5) * 3;
        const t = (x + 80) / 2080, yt = qy(248, 48, t) + 16, yw = qy(598, -25, t) - 12;
        if (hsh(n, 7) < 0.05) continue;                       // a few empty seats
        crowd.push({ x, y: lerp(yt, yw, (r + 0.5) / ROWS) + (hsh(n, 2) - 0.5) * 2, c: PAL[Math.floor(hsh(n, 3) * PAL.length)], k: SKIN[Math.floor(hsh(n, 4) * SKIN.length)],
          ph: hsh(n, 5) * 40, a: hsh(n, 6), sz: 0.85 + 0.3 * (r / ROWS) });
      }
    }
    const conf = Array.from({ length: 170 }, (_, i) => ({ side: i % 2, a: hsh(i, 51), v: 900 + 700 * hsh(i, 52), w: hsh(i, 53) * 6.28, c: ['#46C2B8', '#F2C230', '#FFF8EE', '#F0903F', '#5BD08A', '#E5989B'][i % 6], s: 6 + 6 * hsh(i, 54), floor: 880 + 130 * hsh(i, 55) }));
    const stars = [...sky.querySelectorAll('.star')].filter((_, i) => i % 3 === 0);
    const drawCrowd = (t) => {
      cx2.clearRect(0, 0, 1920, 1080);
      const lit = 0.55 + 0.45 * st.lit;
      cx2.globalAlpha = lit;
      for (let i = 0; i < crowd.length; i++) {
        const d = crowd[i];
        const bob = st.cheer * (2 + 7 * d.a) * Math.abs(Math.sin(t * 9 + d.ph));
        const y = d.y - bob, s = d.sz;
        cx2.fillStyle = d.c; cx2.beginPath(); cx2.ellipse(d.x, y + 5 * s, 4.6 * s, 4.2 * s, 0, 0, 6.2832); cx2.fill();
        cx2.fillStyle = d.k; cx2.beginPath(); cx2.arc(d.x, y - 1.2 * s, 2.9 * s, 0, 6.2832); cx2.fill();
        if (st.cheer > 0.55 && d.a > 0.72) { cx2.strokeStyle = d.k; cx2.lineWidth = 1.6; cx2.beginPath(); cx2.moveTo(d.x - 3, y + 2); cx2.lineTo(d.x - 5, y - 7); cx2.moveTo(d.x + 3, y + 2); cx2.lineTo(d.x + 5, y - 7); cx2.stroke(); }
      }
      cx2.globalAlpha = 1;
      if (st.flash > 0) {
        const fr = Math.floor(t * 9);
        for (let i = 0; i < crowd.length; i += 3) {
          if (hsh(i, fr) < st.flash * 0.018) { const d = crowd[i]; cx2.fillStyle = 'rgba(255,255,250,.95)'; cx2.beginPath(); cx2.arc(d.x, d.y - 2, 2.6, 0, 6.2832); cx2.fill();
            cx2.fillStyle = 'rgba(255,255,240,.25)'; cx2.beginPath(); cx2.arc(d.x, d.y - 2, 9, 0, 6.2832); cx2.fill(); }
        }
      }
    };
    const drawConf = (t) => {
      cc.clearRect(0, 0, 1920, 1080);
      const age = st.conf; if (age <= 0) return;
      for (let i = 0; i < conf.length; i++) {
        const p = conf[i], u = Math.max(0, age - (i % 10) * 0.03);
        const ang = (p.side ? -1 : 1) * (0.25 + 0.5 * p.a);
        const x0 = p.side ? 1520 : 600, y0 = 905;
        let x = x0 + Math.sin(ang) * p.v * u * 0.45, y = y0 - Math.cos(ang) * p.v * u + 0.5 * 1500 * u * u;
        const vyAt = -Math.cos(ang) * p.v + 1500 * u;
        if (vyAt > 160) { // flutter at terminal speed
          const tTerm = (160 + Math.cos(ang) * p.v) / 1500, yT = y0 - Math.cos(ang) * p.v * tTerm + 0.5 * 1500 * tTerm * tTerm;
          y = yT + 160 * (u - tTerm); x += Math.sin(u * 5 + p.w) * 22;
        }
        if (y > p.floor) y = p.floor;
        const fl = Math.sin(t * 10 + p.w);
        cc.save(); cc.translate(x, y); cc.rotate(p.w + u * 6); cc.fillStyle = p.c; cc.fillRect(-p.s / 2, -p.s * 0.3 * Math.abs(fl) - 1, p.s, p.s * 0.6 * Math.abs(fl) + 2); cc.restore();
      }
    };
    return {
      tl,
      ambient(t) {
        drawCrowd(t);
        drawConf(t);
        stars.forEach((s, i) => s.setAttribute('opacity', (0.35 + 0.35 * Math.sin(t * (1 + (i % 5) * 0.3) + i)).toFixed(2)));
        chars.forEach((c, i) => { c.br.style.transform = `scaleY(${(1 + 0.018 * Math.sin(t * 2.6 + i)).toFixed(4)})`; });
      },
    };
  },
});
