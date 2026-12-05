/* Twistor visual lecture — Cambridge 9702 24: medical physics. 24.1 ultrasound, 24.2 X-rays and CT, 24.3 PET. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const TAU = Math.PI * 2;
  const rng = (seed) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  /* end points of the chord of a circle (centre cx, cy, radius R) along the line through (px, py) in direction (ux, uy) */
  const chord = (px, py, ux, uy, cx, cy, R) => { const dx = px - cx, dy = py - cy, b = dx * ux + dy * uy, q = b * b - (dx * dx + dy * dy - R * R); if (q <= 0) return null; const s = Math.sqrt(q); return [[px + (-b - s) * ux, py + (-b - s) * uy], [px + (-b + s) * ux, py + (-b + s) * uy], -b]; };
  const wavy = (r, x1, y1, x2, y2, o) => { const L = Math.hypot(x2 - x1, y2 - y1); if (L < 2) return; const ux = (x2 - x1) / L, uy = (y2 - y1) / L, pts = []; for (let s = 0; s <= L; s += 2) { const k = Math.sin(s * 0.55) * 5 * Math.min(1, s / 8, (L - s) / 8); pts.push([x1 + ux * s - uy * k, y1 + uy * s + ux * k]); } r.poly(pts, { c: o.c, w: 2.2, a: o.a }); r.arrow(x2 - ux * 2, y2 - uy * 2, x2 + ux * 6, y2 + uy * 6, { c: o.c, w: 2, head: 9, a: o.a }); };
  const tag = (r, s, x, y, col, a, align = 'center', size = 13, bg = false) => { if (bg && a > 0) { const w = s.length * size * 0.52 + 8, x0 = align === 'center' ? x - w / 2 : align === 'right' ? x - w + 4 : x - 4; r.rr(x0, y - size * 0.7, w, size * 1.4, 4, { fill: '#0b0f14', fa: 0.85, stroke: false, a }); } r.txt(s, x, y, { size, sans: true, align, c: col, a }); };

  /* ---------------------------------------------------------------- hook */
  const SPK = (() => { const R = rng(5), o = []; for (let i = 0; i < 170; i++) o.push([(62 + 56 * R()) * Math.PI / 180, 40 + 215 * R(), 0.25 + 0.75 * R()]); return o; })();
  const HOT = [0.3, 0.9, 1.5, 2.2, 2.8].map((a) => a);
  const hook = {
    say: ['Three ways to look inside a living body without a single cut: bounce sound off its inner boundaries, cast X-ray shadows through it, or inject a tracer that emits antimatter, and catch the gamma rays it makes.', ['Each one is physics you already know: reflection at a boundary, exponential attenuation, and E equals m c squared. This lecture builds all three.', 1]],
    draw(r, S) {
      const c = C(), t = S.w, A = [S.at(0, 0.6), S.at(0, 0.6, 2.5), S.at(0, 0.6, 5)], a1 = S.at(1, 0.6);
      V.head(r, S, 'Medical physics · 9702 24', 'Seeing inside the body');
      if (A[0] > 0) {
        const ax = 170, ay = 140, pts = [[ax, ay]];
        for (let k = 0; k <= 20; k++) { const a = (60 + 3 * k) * Math.PI / 180; pts.push([ax + 255 * Math.cos(a), ay + 255 * Math.sin(a)]); }
        r.poly(pts, { fill: c.greyD, fa: 0.55, c: c.greyB, w: 1.5, close: true, a: A[0] });
        SPK.forEach(([a, d, b]) => r.dot(ax + d * Math.cos(a), ay + d * Math.sin(a), { r: 1.5, c: c.ink, a: A[0] * b * 0.55 }));
        [150, 210].forEach((d, i) => { const p2 = []; for (let k = 0; k <= 16; k++) { const a = (66 + 3 * k) * Math.PI / 180, dd = d + 7 * Math.sin(k * 0.7 + i * 2); p2.push([ax + dd * Math.cos(a), ay + dd * Math.sin(a)]); } r.poly(p2, { c: c.ink, w: 3, a: A[0] * 0.85 }); });
        const sw = (62 + 56 * (0.5 + 0.5 * Math.sin(t * 1.1))) * Math.PI / 180; r.line(ax, ay, ax + 255 * Math.cos(sw), ay + 255 * Math.sin(sw), { c: c.blueA, w: 1.5, a: A[0] * 0.7 });
        tag(r, 'sound echoes', 170, 422, c.ink, A[0], 'center', 16);
      }
      if (A[1] > 0) {
        r.rect(400, 150, 160, 250, { fill: '#05070a', fa: 1, c: c.greyD, w: 1.5, a: A[1] });
        r.rr(432, 152, 96, 246, 40, { fill: c.greyB, fa: 0.28, stroke: false, a: A[1] });
        r.rr(468, 186, 24, 178, 10, { fill: c.ink, fa: 0.85, stroke: false, a: A[1] });
        [[470, 186], [490, 186], [470, 364], [490, 364]].forEach(([x, y]) => r.circle(x, y, 15, { fill: c.ink, fa: 0.85, stroke: false, a: A[1] }));
        tag(r, 'X-ray shadows', 480, 422, c.ink, A[1], 'center', 16);
      }
      if (A[2] > 0) {
        const cx = 790, cy = 280, R0 = 100, hx = cx + 22, hy = cy - 20;
        for (let i = 0; i < 40; i++) { const a = (i / 40) * TAU; r.line(cx + R0 * Math.cos(a), cy + R0 * Math.sin(a), cx + (R0 + 12) * Math.cos(a), cy + (R0 + 12) * Math.sin(a), { c: c.greyB, w: 5, a: A[2] * 0.8 }); }
        r.circle(cx, cy, 68, { fill: c.greyD, fa: 0.4, stroke: false, a: A[2] });
        HOT.forEach((a) => { const q = chord(hx, hy, Math.cos(a), Math.sin(a), cx, cy, R0); if (q) r.line(q[0][0], q[0][1], q[1][0], q[1][1], { c: c.yellow, w: 1.2, a: A[2] * 0.6 }); });
        r.glow(hx, hy, 26, c.yellow, 0.6 * A[2]);
        tag(r, 'antimatter (PET)', 790, 422, c.ink, A[2], 'center', 16);
      }
      if (a1 > 0) [['reflection: Z = ρc', 170], ['attenuation: I = I₀e^(−μx)', 480], ['annihilation: E = mc²', 790]].forEach(([s, x]) => tag(r, s, x, 450, c.yellow, a1, 'center', 14));
    }
  };

  /* ------------------------------------------------------- 24.1 ultrasound */
  const transducer = {
    say: ['Ultrasound is sound above twenty kilohertz; medical scanners use a few megahertz. It is made with a piezo-electric crystal: put a p.d. across the crystal, and it changes shape very slightly.', 'Apply an alternating p.d. at the crystal’s resonant frequency, and it vibrates strongly, sending a pulse of ultrasound into the body. The effect also works in reverse: when a returning echo squeezes the crystal, it produces a small alternating p.d., which is measured.', ['So one transducer both sends and receives. It sends a short pulse, then listens for the echoes.', 1]],
    draw(r, S) {
      const c = C(), tt = S.w % 6, v = 280, x0 = 262, xb = 820, L = 0.8, f = 5, Rf = 0.45, tE = (2 * (xb - x0)) / v, a1 = S.at(1, 0.6), a2 = S.at(2, 0.6);
      const env = (u) => (u > 0 && u < L ? Math.sin((Math.PI * u) / L) ** 2 : 0), wav = (u) => env(u) * Math.sin(TAU * f * u);
      const drive = wav(tt), echo = Rf * wav(tt - tE), wC = 44 + 10 * (drive + echo), G = V.graph(r, { x: 130, y: 455, w: 700, h: 100, xr: [0, 6], yr: [-1.2, 1.2], xt: 1, yt: 1, xl: 't', yl: 'p.d. across the crystal', yfmt: () => '' });
      V.head(r, S, 'Ultrasound · 24.1', 'A crystal that sends and listens');
      tag(r, 'ultrasound: f > 20 kHz   (medical: about 1–10 MHz)', 560, 135, c.greyB, 1, 'center', 14);
      r.rect(x0, 165, xb - x0, 130, { fill: c.blueE, fa: 0.22, stroke: false }); r.rect(xb, 165, 80, 130, { fill: c.greyB, fa: 0.22, stroke: false });
      tag(r, 'soft tissue', x0 + 10, 180, c.greyB, 1, 'left'); tag(r, 'boundary', xb + 40, 180, c.greyB, 1);
      r.line(xb, 165, xb, 295, { c: c.greyB, w: 1.5, a: 0.7 });
      const pts = []; for (let x = x0; x <= 900; x += 2) { let y; if (x <= xb) y = wav(tt - (x - x0) / v) + Rf * wav(tt - (xb - x0) / v - (xb - x) / v); else y = 0.75 * wav(tt - (xb - x0) / v - (x - xb) / (2.6 * v)); pts.push([x, 230 - 42 * y]); }
      r.poly(pts, { c: c.blueA, w: 2.5 });
      const xl = 230 - wC / 2, xr = 230 + wC / 2;
      r.rect(xl, 165, wC, 130, { fill: c.purpleA, fa: 0.55, c: c.purpleA, w: 1.5 }); r.line(xl, 165, xl, 295, { c: c.gold, w: 4 }); r.line(xr, 165, xr, 295, { c: c.gold, w: 4 });
      r.poly([[xl, 165], [xl, 130], [218, 130]], { c: c.greyB, w: 1.5 }); r.poly([[xr, 165], [xr, 130], [242, 130]], { c: c.greyB, w: 1.5 });
      r.circle(230, 130, 12, { c: c.greyB, w: 1.5 }); r.poly([[222, 130], [226, 125], [230, 130], [234, 135], [238, 130]], { c: c.greyB, w: 1.5 });
      tag(r, 'piezo-electric', 198, 218, c.ink, 1, 'right'); tag(r, 'crystal', 198, 236, c.ink, 1, 'right');
      G.draw(1); G.curve((u) => wav(u) + Rf * wav(u - tE), 0, 6, { upto: tt, c: c.yellow, w: 2, n: 900 });
      if (a1 > 0) { tag(r, 'pulse sent', G.X(0.4), G.Y(1.2) - 2, c.yellow, a1); tag(r, 'echo received', G.X(tE + 0.4), G.Y(0.75) - 8, c.orange, a1 * (tt > tE ? 1 : 0.35)); }
      if (a2 > 0) tag(r, 'one transducer: send a pulse, then listen', 560, 315, c.green, a2, 'center', 14);
    }
  };

  const LAY = [[0, 1.0, 'fat', '#d9b45a'], [1.0, 3.5, 'muscle', '#c0584d'], [3.5, 6.0, 'organ', '#8d6bc0'], [6.0, 8.0, 'bone', '#d8d8d8']];
  const BND = [[1.0, 0.35], [3.5, 0.22], [6.0, 0.8]];
  const DX = (d) => 130 + 90 * d;
  const pkt = (r, x, y, amp, col, a) => { const pts = []; for (let k = -26; k <= 26; k += 2) pts.push([x + k, y - amp * Math.exp(-((k / 12) ** 2)) * Math.sin(k * 0.6)]); r.poly(pts, { c: col, w: 2.5, a }); };
  const ascan = {
    say: ['Send a short pulse into the body. At every boundary between two tissues, part of the pulse reflects, and the rest carries on deeper.', 'The echoes come back at different times. Each echo has travelled to its boundary and back, so the depth of the boundary is d equals c t over two, with c about fifteen hundred metres per second in soft tissue.', ['A graph of echo strength against time is an A-scan. Sweep the beam across the body and show each echo as a bright dot at its depth, and you build the familiar B-scan image.', 1]],
    draw(r, S) {
      const c = C(), tau = S.w % 9.5, a1 = S.at(1, 0.6), G = V.graph(r, { x: 130, y: 440, w: 720, h: 115, xr: [0, 104], yr: [0, 1.1], xt: 20, yt: 0.5, xl: 't / μs', yl: 'echo strength', yfmt: () => '' });
      V.head(r, S, 'Pulse–echo', 'Timing the echoes');
      LAY.forEach(([d0, d1, n, col]) => { r.rect(DX(d0), 150, DX(d1) - DX(d0), 100, { fill: col, fa: 0.16, stroke: false }); tag(r, n, (DX(d0) + DX(d1)) / 2, 163, c.greyB, 1); });
      BND.forEach(([d]) => r.line(DX(d), 150, DX(d), 250, { c: c.greyB, w: 1.5, a: 0.7 }));
      r.rect(112, 170, 16, 60, { fill: c.gold, fa: 0.9, stroke: false }); tag(r, 'transducer', 120, 135, c.ink, 1);
      tag(r, 'pulse →', 858, 185, c.yellow, 1, 'left'); tag(r, '← echoes', 858, 220, c.orange, 1, 'left');
      const dOut = 2 * tau; if (dOut < 8) { let amp = 14; BND.forEach(([d]) => { if (dOut > d) amp *= 0.82; }); pkt(r, DX(dOut), 190, amp, c.yellow, 1); }
      BND.forEach(([d, h]) => { if (tau > d / 2 && tau < d) pkt(r, DX(2 * d - 2 * tau), 222, 4 + 12 * h, c.orange, 1); });
      const tr = (t) => { let v = 0.95 * Math.exp(-((t / 1.3) ** 2)); BND.forEach(([d, h]) => (v += h * Math.exp(-(((t - 13 * d) / 1.3) ** 2)))); return v; };
      G.draw(1); G.curve(tr, 0, 104, { upto: S.b >= 1 ? 104 : Math.min(104, 13 * tau), c: c.yellow, w: 2, n: 700 });
      if (a1 > 0) { r.line(DX(3.5), 250, DX(3.5), G.Y(0.22) - 4, { c: c.green, w: 1.5, dash: [4, 4], a: a1 }); V.eq(r, S, 1, 'd = \\frac{ct}{2} = \\frac{1540 \\times 45.5\\times10^{-6}}{2} = 3.5\\ \\text{cm}', 650, 285, { size: 18, c: WL.C.green }); }
    }
  };

  const ZT = [['air', '1.3', '330', '4.3 × 10²'], ['fat', '925', '1450', '1.34 × 10⁶'], ['soft tissue', '1060', '1540', '1.63 × 10⁶'], ['muscle', '1075', '1590', '1.71 × 10⁶'], ['bone', '1900', '4080', '7.75 × 10⁶']];
  const RF = (xp) => { const q = Math.pow(10, xp - 4); return ((q - 1) / (q + 1)) ** 2; };
  const impedance = {
    say: ['How much of the pulse reflects depends on the specific acoustic impedance of each material: Z equals density times the speed of sound, rho c.', 'The fraction of the intensity reflected at a boundary is Z two minus Z one, squared, over Z two plus Z one, squared. Plotted against the ratio of the two impedances, it is zero when they match, and climbs towards one as they differ.', 'Soft tissues differ in Z by only a few per cent, so only one or two per cent of the intensity reflects: enough for an echo, while most of the pulse carries on. Soft tissue to bone reflects over forty per cent.', ['Skin to air reflects ninety-nine point nine per cent: almost nothing would get in. That is why a coupling gel, with Z close to that of skin, is spread between the transducer and the body.', 1]],
    draw(r, S) {
      const c = C(), a2 = S.at(2, 0.6), a3 = S.at(3, 0.6), q = S.b >= 1 ? 5 : 5 * ease(clamp(S.since(0) / 3)), G = V.graph(r, { x: 530, y: 430, w: 320, h: 240, xr: [0, 5], yr: [0, 1], xt: 1, yt: 0.25, xl: 'Z₂ / Z₁', yl: 'reflected fraction', grid: true, xfmt: (v) => ['10⁻⁴', '10⁻³', '10⁻²', '10⁻¹', '1', '10'][Math.round(v)], yfmt: (v) => v.toFixed(2) });
      V.head(r, S, 'Acoustic impedance', 'What makes an echo');
      V.eq(r, S, 0, 'Z = \\rho c', 240, 135, { size: 24, c: WL.C.yellow });
      [['material', 50, 'left'], ['ρ / kg m⁻³', 190, 'center'], ['c / m s⁻¹', 278, 'center'], ['Z / kg m⁻² s⁻¹', 385, 'center']].forEach(([s, x, al]) => tag(r, s, x, 172, c.greyB, 1, al, 12));
      r.line(40, 184, 450, 184, { c: c.greyD, w: 1 });
      ZT.forEach((row, i) => { const y = 204 + 30 * i, hi = (a2 > 0 && (i === 1 || i === 3 || i === 2 || i === 4)) || (a3 > 0 && i === 0); [[row[0], 50, 'left'], [row[1], 190, 'center'], [row[2], 278, 'center'], [row[3], 385, 'center']].forEach(([s, x, al]) => tag(r, s, x, y, hi ? c.ink : c.greyB, 1, al, 14)); });
      V.eq(r, S, 1, '\\frac{I_{R}}{I_{0}} = \\frac{(Z_{2} - Z_{1})^{2}}{(Z_{2} + Z_{1})^{2}}', 240, 395, { size: 22 });
      G.draw(1); G.curve(RF, 0, 5, { upto: q, c: c.yellow, w: 3, n: 500 });
      [[1.71 / 1.34, c.green, 'fat → muscle: 1.5%', a2], [7.75 / 1.63, c.orange, 'tissue → bone: 43%', a2], [429 / 1.632e6, c.red, 'skin → air: 99.9%', a3]].forEach(([q, col, s, a], i) => { if (a <= 0) return; const xp = 4 + Math.log10(q); G.dot(xp, RF(xp), { r: 6, c: col, a }); r.dot(552, 318 + 24 * i, { r: 5, c: col, a }); tag(r, s, 564, 318 + 24 * i, c.ink, a, 'left', 13); });
      if (a3 > 0) tag(r, '→ a coupling gel is needed', 564, 392, c.greyB, a3, 'left', 12);
    }
  };

  const atten = {
    say: ['As a parallel beam travels through tissue, its intensity falls: energy is absorbed and scattered. Each centimetre removes the same fraction, so the intensity falls exponentially: I equals I nought e to the minus mu x.', 'Mu is the linear attenuation coefficient, in per metre or per centimetre. A larger mu means a steeper fall. The thickness that halves the intensity is l n two over mu.', ['For ultrasound, mu rises with frequency. Higher frequencies give sharper images but cannot reach as deep: every scan trades detail for depth. The same law, with different values of mu, describes X-rays.', 1]],
    draw(r, S) {
      const c = C(), G = V.graph(r, { x: 200, y: 440, w: 640, h: 200, xr: [0, 10], yr: [0, 1.05], xt: 2, yt: 0.25, xl: 'x / cm', yl: 'I / I₀', grid: true, yfmt: (v) => v.toFixed(2) }), a1 = S.at(1, 0.6), q = S.b >= 1 ? 10 : 10 * ease(clamp(S.since(0) / 4));
      const M = [[0.3, c.yellow, 'μ = 0.3 cm⁻¹ (lower frequency)'], [0.9, c.orange, 'μ = 0.9 cm⁻¹ (higher frequency)']];
      V.head(r, S, 'Attenuation', 'I = I₀e^(−μx)');
      r.rect(200, 130, 640, 74, { fill: c.pink, fa: 0.07, stroke: false }); tag(r, 'tissue', 850, 167, c.greyB, 1, 'left');
      M.forEach(([mu, col, lab], i) => { const y = 140 + i * 32; r.rect(120, y, 80, 18, { fill: col, fa: 0.9, stroke: false }); for (let k = 0; k < 64; k++) { const x = (k * 10) / 64; if (x <= q) r.rect(G.X(x), y, 10.4, 18, { fill: col, fa: 0.9 * Math.exp(-mu * x), stroke: false }); } tag(r, lab, G.X(5.2), y + 9, c.ink, 1, 'left'); G.curve((x) => Math.exp(-mu * x), 0, 10, { upto: q, c: col, w: 3 }); });
      G.draw(1);
      V.eq(r, S, 0, 'I = I_{0}e^{-\\mu x}', 690, 290, { size: 26 });
      V.eq(r, S, 1, 'x_{1/2} = \\frac{\\ln 2}{\\mu}', 690, 352, { size: 22, c: WL.C.green });
      if (a1 > 0) M.forEach(([mu, col]) => { const xh = Math.LN2 / mu; r.line(G.X(0), G.Y(0.5), G.X(xh), G.Y(0.5), { c: c.green, w: 1.2, dash: [3, 4], a: a1 }); r.line(G.X(xh), G.Y(0), G.X(xh), G.Y(0.5), { c: col, w: 1.2, dash: [3, 4], a: a1 }); tag(r, `${xh.toFixed(xh < 1 ? 2 : 1)} cm`, G.X(xh) + 4, G.Y(0) - 10, col, a1, 'left', 12); });
    }
  };

  /* --------------------------------------------------------- 24.2 X-rays */
  const lamMin = (kV) => 1240 / kV;   /* pm */
  const gau = (x, m, s) => Math.exp(-(((x - m) / s) ** 2) / 2);
  const spec = (lam, kV) => { const lm = lamMin(kV); let I = lam > lm ? (394 * (lam / lm - 1)) / (lam * lam) * Math.exp(-Math.pow(lam / 45, 3)) : 0; if (kV > 69.5) { const s = 0.3 * Math.pow((kV - 69.5) / 30.5, 1.2); I += s * (gau(lam, 21.1, 0.32) + 0.45 * gau(lam, 18.4, 0.3)); } return I; };
  const xtube = {
    say: ['X-rays are made in a vacuum tube. Electrons leave a heated cathode, are accelerated through a p.d. of tens of kilovolts, and smash into a metal target, often tungsten.', 'As each electron is slowed down in the target, it emits X-ray photons with a continuous spread of energies. Only about one per cent of the electrons’ energy becomes X-rays; the rest heats the target.', 'The most energetic photon possible takes all of one electron’s kinetic energy, e V. So there is a minimum wavelength: lambda min equals h c over e V. Raise the voltage, and the spectrum stretches to shorter wavelengths and grows more intense.', ['Sharp peaks also appear: they come from electrons in the target atoms dropping into inner-shell vacancies, so they are characteristic of the target metal. Their wavelengths do not change with V, and for tungsten they appear only above about seventy kilovolts.', 1]],
    draw(r, S) {
      const c = C(), w = S.w, a1 = S.at(1, 0.6), a3 = S.at(3, 0.6);
      const Vb2 = (u) => 90 + 30 * Math.cos((TAU * u) / 8 + 1.231), kV = S.b < 2 ? 100 : S.b === 2 ? Vb2(S.since(2)) : lerp(Vb2(S.D[2] || 8), 100, ease(clamp(S.since(3) / 1.5)));
      const G = V.graph(r, { x: 490, y: 430, w: 380, h: 250, xr: [0, 80], yr: [0, 1.3], xt: 10, yt: 0.5, xl: 'λ / pm', yl: 'intensity', yfmt: () => '' });
      V.head(r, S, 'X-rays · 24.2', 'Braking radiation');
      r.rr(60, 165, 360, 140, 60, { c: c.greyB, w: 1.5, a: 0.6 });
      r.spring(96, 212, 96, 248, { coils: 4, amp: 5, c: c.orange, w: 2.5 }); r.glow(96, 230, 22, c.orange, 0.35);
      r.poly([[332, 262], [350, 200], [398, 200], [398, 262]], { fill: c.greyB, fa: 0.8, c: c.ink, w: 1.5, close: true });
      for (let i = 0; i < 12; i++) { const ph = (w * 0.7 + i / 12) % 1, x = 110 + 228 * ph * ph; if (x < 336) r.dot(x, 230 + 6 * Math.sin(i * 2.1), { r: 3, c: c.blueA }); }
      [[-0.25, 0], [0, 0.33], [0.25, 0.66]].forEach(([dx, ph]) => { const k = (w * 0.9 + ph) % 1; if (k < 0.8) { const L = 30 + 90 * k; wavy(r, 342, 246, 342 + dx * L * 1.4, 246 + L, { c: c.yellow, a: 1 - k }); } });
      r.line(322, 305, 372, 305, { c: c.blueA, w: 4, a: 0.7 });
      tag(r, 'heated cathode', 96, 322, c.greyB, 1); tag(r, 'tungsten target', 370, 150, c.greyB, 1); tag(r, 'e⁻', 215, 210, c.blueA, 1, 'center', 15); tag(r, 'X-rays', 405, 372, c.yellow, 1, 'left', 14); tag(r, 'window', 347, 320, c.greyB, 1, 'center', 11);
      tag(r, 'accelerating p.d. V ≈ 30–150 kV', 240, 405, c.ink, 1, 'center', 14);
      G.draw(1); G.curve((l) => spec(l, kV), 0, 80, { c: c.yellow, w: 2.5, n: 900 });
      const lm = lamMin(kV); r.line(G.X(lm), G.Y(0), G.X(lm), G.Y(1.2), { c: c.green, w: 1.5, dash: [4, 4] }); tag(r, 'λmin', G.X(lm), G.Y(1.24), c.green, 1);
      V.readout(r, 724, 196, [['V', kV.toFixed(0), 'kV', c.ink], ['λmin', lm.toFixed(1), 'pm', c.green]], { w: 150 });
      if (a1 > 0) tag(r, 'continuous spectrum', G.X(42), G.Y(0.62), c.yellow, a1 * (1 - a3), 'left');
      V.eq(r, S, 2, '\\lambda_{\\min} = \\frac{hc}{eV}', 680, 142, { size: 22, c: WL.C.green });
      if (a3 > 0 && kV > 69.5) { tag(r, 'Kα', G.X(21.1) + 8, G.Y(spec(21.1, kV)) - 6, c.orange, a3, 'left'); tag(r, 'Kβ', G.X(18.4) - 6, G.Y(spec(18.4, kV)) - 6, c.orange, a3, 'right'); }
      if (a3 > 0) tag(r, 'characteristic lines: fixed λ', G.X(42), G.Y(0.62), c.orange, a3, 'left');
    }
  };

  const ARM = { cx: 300, cy: 285, R: 70, pxcm: 20, mt: 0.2, bones: [[285, 262, 18, 0.6], [320, 308, 16, 0.6]], ves: [290, 338, 7] };
  const chH = (y, cy, R) => (Math.abs(y - cy) < R ? 2 * Math.sqrt(R * R - (y - cy) ** 2) : 0);
  const transA = (y, mv) => { const A = ARM; let att = (A.mt * chH(y, A.cy, A.R)) / A.pxcm; A.bones.forEach(([, by, br, mu]) => (att += ((mu - A.mt) * chH(y, by, br)) / A.pxcm)); att += ((mv - A.mt) * chH(y, A.ves[1], A.ves[2])) / A.pxcm; return Math.exp(-att); };
  const contrast = {
    say: ['An X-ray image is a shadow. A parallel beam passes through the body, and each ray is attenuated along its whole path, following I equals I nought e to the minus mu x.', 'Bone has a larger attenuation coefficient than soft tissue, so less radiation gets through it. Where little X-radiation arrives, the detector stays unexposed, so bone appears white.', 'Contrast is the difference in the degree of exposure between neighbouring regions. It is good when their attenuation coefficients are very different. Soft tissues have similar mu, so a contrast medium, a compound of iodine or barium that absorbs strongly, is put into the organ or blood vessel first.', ['Sharpness is a separate matter: a small target spot, a narrow, well-collimated beam and a grid that absorbs scattered X-rays all keep the edges crisp.', 1]],
    draw(r, S) {
      const c = C(), A = ARM, a1 = S.at(1, 0.6), a2 = S.at(2, 1.5), mv = lerp(0.21, 3.0, a2);
      V.head(r, S, 'X-ray imaging', 'Shadows and contrast');
      tag(r, 'X-rays', 110, 135, c.yellow, 1, 'left');
      for (let k = 0; k < 16; k++) { const y = 152 + 18 * k, h = chH(y, A.cy, A.R), I = transA(y, mv); if (h > 0) { r.line(110, y, A.cx - h / 2, y, { c: c.yellow, w: 1.5, a: 0.6 }); r.line(A.cx + h / 2, y, 466, y, { c: c.yellow, w: 1.5, a: 0.6 * I }); } else r.line(110, y, 466, y, { c: c.yellow, w: 1.5, a: 0.6 }); }
      r.circle(A.cx, A.cy, A.R, { fill: '#c98a7a', fa: 0.3, c: '#c98a7a', w: 1.5 });
      A.bones.forEach(([bx, by, br]) => r.circle(bx, by, br, { fill: c.ink, fa: 0.75, stroke: false }));
      r.circle(A.ves[0], A.ves[1], A.ves[2], { fill: a2 > 0.5 ? c.ink : c.red, fa: 0.55 + 0.4 * a2, stroke: false });
      r.line(292, 208, 286, 242, { c: c.greyB, w: 1 }); tag(r, 'bone: μ ≈ 0.6 cm⁻¹', 300, 200, c.ink, 1, 'center', 13, true);
      tag(r, 'soft tissue: μ ≈ 0.2 cm⁻¹', 300, 372, c.ink, 1, 'center', 13, true); tag(r, '(values at about 60 keV)', 300, 393, c.greyB, 1, 'center', 11, true);
      for (let y = 150; y < 420; y += 2) { const I = transA(y, mv); r.rect(470, y, 20, 2.2, { fill: `rgba(236,236,236,${(1 - I).toFixed(3)})`, fa: 1, stroke: false }); }
      r.rect(470, 150, 20, 270, { c: c.greyD, w: 1 }); tag(r, 'detector', 480, 138, c.greyB, 1);
      r.line(520, 150, 520, 420, { c: c.greyB, w: 1.5 }); r.line(520, 420, 750, 420, { c: c.greyB, w: 1.5 }); r.line(740, 150, 740, 420, { c: c.greyD, w: 1, dash: [3, 4] });
      [[0, '0'], [0.5, '0.5'], [1, '1']].forEach(([v, s]) => { r.line(520 + 220 * v, 420, 520 + 220 * v, 426, { c: c.greyB, w: 1.5 }); tag(r, s, 520 + 220 * v, 436, c.greyB, 1, 'center', 12); }); tag(r, 'I / I₀ reaching the detector', 630, 454, c.greyB, 1, 'center', 12);
      const pr = []; for (let y = 150; y <= 420; y += 2) pr.push([520 + 220 * transA(y, mv), y]); r.poly(pr, { c: c.yellow, w: 2.5 });
      V.eq(r, S, 0, 'I = I_{0}e^{-\\mu x}', 850, 170, { size: 22 });
      if (a1 > 0) { tag(r, 'white = little', 850, 232, c.ink, a1, 'center', 14); tag(r, 'X-radiation arrived', 850, 252, c.ink, a1, 'center', 14); }
      if (a2 > 0) { tag(r, 'contrast medium:', 850, 302, c.red, a2, 'center', 14); tag(r, 'iodine or barium,', 850, 322, c.ink, a2, 'center', 14); tag(r, 'very large μ', 850, 342, c.ink, a2, 'center', 14); }
    }
  };

  /* computed tomography: real parallel-beam projections of a torso slice, then (filtered) back-projection */
  const CT = (() => {
    const PH = [[0, 0, 0.85, 1.0], [-0.38, -0.08, 0.27, -0.75], [0.38, -0.08, 0.27, -0.75], [0, 0.56, 0.13, 1.2], [0.06, 0.18, 0.2, 0.15], [-0.42, -0.2, 0.06, 0.75]];
    const NA = 90, NS = 101, DS = 2 / (NS - 1), N = 72;
    let P = null, Q = null, PM = 1, accU = null, accF = null, k = 0, cv = null, img = null, key = '';
    const proj = (th) => { const p = new Float32Array(NS), sn = Math.sin(th), cs = Math.cos(th); for (let j = 0; j < NS; j++) { const s = -1 + j * DS; let v = 0; PH.forEach(([cx, cy, rr, m]) => { const d = s - (-cx * sn + cy * cs); if (Math.abs(d) < rr) v += m * 2 * Math.sqrt(rr * rr - d * d); }); p[j] = v; } return p; };
    const h = (n) => (n === 0 ? 1 / (4 * DS * DS) : n % 2 ? -1 / (n * n * Math.PI * Math.PI * DS * DS) : 0);
    const build = () => { P = []; Q = []; for (let a = 0; a < NA; a++) { const p = proj((a / NA) * Math.PI), q = new Float32Array(NS); for (let j = 0; j < NS; j++) { let v = 0; for (let i = 0; i < NS; i++) v += p[i] * h(j - i); q[j] = v * DS; } P.push(p); Q.push(q); p.forEach((v) => (PM = Math.max(PM, v))); } };
    const add = (a) => { const th = (a / NA) * Math.PI, sn = Math.sin(th), cs = Math.cos(th), p = P[a], q = Q[a]; for (let iy = 0; iy < N; iy++) { const y = -1 + ((iy + 0.5) * 2) / N; for (let ix = 0; ix < N; ix++) { const x = -1 + ((ix + 0.5) * 2) / N, u = (-x * sn + y * cs + 1) / DS, i0 = Math.floor(u), f = u - i0; if (i0 < 0 || i0 >= NS - 1) continue; const idx = iy * N + ix; accU[idx] += p[i0] * (1 - f) + p[i0 + 1] * f; accF[idx] += q[i0] * (1 - f) + q[i0 + 1] * f; } } };
    return {
      PH, NA, NS, proj, pmax: () => { if (!P) build(); return PM; },
      image(r, X0, Y0, W, kk, mix, a) {
        if (typeof document === 'undefined' || a <= 0) return;
        if (!P) build(); if (!accU) { accU = new Float32Array(N * N); accF = new Float32Array(N * N); }
        if (kk < k) { accU.fill(0); accF.fill(0); k = 0; }
        while (k < kk) add(k++);
        if (!cv) { cv = document.createElement('canvas'); cv.width = N; cv.height = N; img = cv.getContext('2d').createImageData(N, N); }
        const nk = k + ':' + mix.toFixed(3);
        if (nk !== key) {
          key = nk; let mU = 1e-9; for (let i = 0; i < N * N; i++) mU = Math.max(mU, accU[i]); const sF = k ? Math.PI / k : 0;
          for (let iy = 0; iy < N; iy++) for (let ix = 0; ix < N; ix++) { const idx = iy * N + ix, x = -1 + ((ix + 0.5) * 2) / N, y = -1 + ((iy + 0.5) * 2) / N, inside = x * x + y * y < 1; let v = 0; if (inside && k) v = (1 - mix) * (accU[idx] / mU) + mix * clamp((accF[idx] * sF) / 1.6); const g = Math.round(255 * v), o = idx * 4; img.data[o] = g; img.data[o + 1] = g; img.data[o + 2] = g; img.data[o + 3] = inside ? 255 : 0; }
          cv.getContext('2d').putImageData(img, 0, 0);
        }
        const cx = r.ctx; cx.save(); cx.globalAlpha = a; cx.imageSmoothingEnabled = true; cx.drawImage(cv, X0, Y0, W, W); cx.restore();
      }
    };
  })();
  const ct = {
    say: ['A single X-ray image flattens the body: everything along each ray adds up into one shadow, so structures in front and behind overlap. Computed tomography gets round this.', 'The X-ray tube and a row of detectors rotate around the patient, recording the shadow of one thin slice from many directions. Each view is a graph of how much each ray was attenuated.', 'A computer combines the views. Smearing each one back across the slice, along the direction it was taken, starts to reveal the structures inside, though blurred.', 'Filtering each view before smearing it back removes the blur, giving a sharp two-dimensional image of the slice: a map of the attenuation at every point. Here, two lungs, the heart, the spine, and a small dense spot in one lung.', ['Then the patient moves along the axis, and the process repeats, slice after slice. Combining the slices gives a three-dimensional image that can be viewed from any angle.', 1]],
    draw(r, S) {
      const c = C(), CX = 240, CY = 288, U = 100, prog = clamp(S.since(1) / ((S.D[1] || 8) + 0.8 * (S.D[2] || 8))), kk = Math.round(CT.NA * prog), mix = S.at(3, 1.5), a4 = S.at(4, 0.6);
      const th = Math.PI * prog + (S.b >= 3 ? 0.25 * S.since(3) : 0) + 0.35, dx = Math.cos(th), dy = Math.sin(th), nx = -dy, ny = dx;
      V.head(r, S, 'Computed tomography', 'Many shadows make a slice');
      const col = { 0: [c.greyB, 0.3], 1: ['#0b0f14', 0.9], 2: ['#0b0f14', 0.9], 3: [c.ink, 0.85], 4: [c.red, 0.3], 5: [c.orange, 0.9] };
      CT.PH.forEach(([x, y, rr], i) => r.circle(CX + U * x, CY + U * y, U * rr, { fill: col[i][0], fa: col[i][1], c: c.greyD, w: i === 0 ? 1.5 : 0.8 }));
      for (let s = -0.8; s <= 0.81; s += 0.2) r.line(CX - 128 * dx + U * s * nx, CY - 128 * dy + U * s * ny, CX + 128 * dx + U * s * nx, CY + 128 * dy + U * s * ny, { c: c.yellow, w: 1, a: 0.28 });
      r.line(CX - 128 * dx - 105 * nx, CY - 128 * dy - 105 * ny, CX - 128 * dx + 105 * nx, CY - 128 * dy + 105 * ny, { c: c.gold, w: 7 });
      r.line(CX + 128 * dx - 105 * nx, CY + 128 * dy - 105 * ny, CX + 128 * dx + 105 * nx, CY + 128 * dy + 105 * ny, { c: c.blueA, w: 7 });
      const p = CT.proj(th), PM = CT.pmax(), pr = []; for (let j = 0; j < CT.NS; j++) { const s = -1 + (j * 2) / (CT.NS - 1), o = 134 + (30 * p[j]) / PM; pr.push([CX + o * dx + U * s * nx, CY + o * dy + U * s * ny]); } r.poly(pr, { c: c.yellow, w: 2 });
      [[c.gold, 'X-ray source'], [c.blueA, 'detectors'], [c.yellow, 'one view']].forEach(([cc, s], i) => { r.line(70 + 120 * i, 460, 88 + 120 * i, 460, { c: cc, w: 5 }); tag(r, s, 94 + 120 * i, 460, c.greyB, 1, 'left', 12); });
      if (a4 > 0) for (let i = 4; i >= 1; i--) r.rect(520 + 9 * i, 160 - 9 * i, 250, 250, { fill: '#0b0f14', fa: 1, c: c.greyB, w: 1, a: a4 * (0.75 - 0.12 * i) });
      r.rect(520, 160, 250, 250, { fill: '#05070a', fa: 1, c: c.greyD, w: 1 });
      CT.image(r, 520, 160, 250, kk, mix, kk > 0 ? 1 : 0);
      if (kk > 0) { tag(r, 'back-projection', 645, 146, c.greyB, 1 - mix, 'center', 14); tag(r, 'filtered back-projection', 645, 146, c.green, mix * (1 - a4), 'center', 14); tag(r, `views: ${kk}`, 645, 428, c.greyB, 1, 'center', 13); }
      if (a4 > 0) tag(r, 'slice after slice → 3D image', 645, 452, c.ink, a4, 'center', 14);
    }
  };

  /* ------------------------------------------------------------ 24.3 PET */
  const ZZ = (() => { const R = rng(23), o = [[152, 318]]; for (let i = 1; i < 9; i++) o.push([152 + i * 19 + 10 * (R() - 0.5), 318 - i * 7 + 16 * (R() - 0.5)]); o.push([322, 262]); return o; })();
  const nuc = (r, x, y, a) => { const c = C(); for (let i = 0; i < 18; i++) { const ph = i * 2.39996, rr = 16 * Math.sqrt((i + 0.5) / 18); r.circle(x + rr * Math.cos(ph), y + rr * Math.sin(ph), 5, { fill: i % 2 ? c.red : c.greyD, fa: 0.85, c: i % 2 ? c.red : c.greyB, w: 1, a }); } };
  const annihil = {
    say: ['Positron emission tomography starts with a tracer: a substance the body uses, labelled with a radioactive isotope that decays by beta-plus emission. A common one is fluorine-eighteen attached to glucose. Very active tissue, such as a tumour, takes up glucose fastest, so the tracer collects there.', 'A fluorine-eighteen nucleus emits a positron, the antiparticle of the electron. Within about a millimetre, the positron meets an electron, and the two annihilate: all their mass becomes energy, as two gamma-ray photons.', 'Momentum is conserved. The pair had almost no momentum, so the two photons fly off in opposite directions, along one straight line. Energy is conserved too: each photon carries the rest energy of one electron.', ['E equals m c squared: nine point one one times ten to the minus thirty-one kilograms, times c squared, is eight point two times ten to the minus fourteen joules: about zero point five one mega-electronvolts per photon.', 1]],
    draw(r, S) {
      const c = C(), u = S.w % 6, M = ZZ[ZZ.length - 1], emitted = u > 0.4, pathP = clamp((u - 0.4) / 1.8), ann = u > 2.2, ph = clamp((u - 2.2) / 1.4), fadeP = 1 - clamp((u - 4.6) / 0.8), d1 = [Math.cos((70 * Math.PI) / 180), -Math.sin((70 * Math.PI) / 180)];
      V.head(r, S, 'PET · 24.3', 'Antimatter inside the body');
      r.rr(60, 120, 420, 335, 18, { fill: '#c98a7a', fa: 0.06, c: c.greyD, w: 1 }); tag(r, 'inside the tissue (zoomed in)', 270, 440, c.greyB, 1, 'center', 12);
      nuc(r, 130, 330, 1); r.glow(130, 330, 34, c.yellow, emitted ? 0 : 0.5); tag(r, emitted ? '¹⁸O' : '¹⁸F', 130, 365, emitted ? c.greyB : c.yellow, 1, 'center', 16);
      if (!ann) { r.dot(M[0], M[1], { r: 6, c: c.blueA }); tag(r, 'e⁻', M[0] + 12, M[1] - 12, c.blueA, 1, 'left', 15); }
      if (emitted && !ann) { const n = ZZ.length - 1, f = pathP * n, i0 = Math.min(n - 1, Math.floor(f)), g = f - i0, px = lerp(ZZ[i0][0], ZZ[i0 + 1][0], g), py = lerp(ZZ[i0][1], ZZ[i0 + 1][1], g), tr = ZZ.slice(0, i0 + 1).concat([[px, py]]); r.poly(tr, { c: c.orange, w: 1.5, a: 0.5, dash: [3, 3] }); r.dot(px, py, { r: 6, c: c.orange }); tag(r, 'e⁺', px - 6, py - 14, c.orange, 1, 'center', 15); }
      if (ann) { r.glow(M[0], M[1], 40 * (1 - ph) + 8, c.yellow, 0.8 * (1 - ph)); const L = 20 + 120 * ph; wavy(r, M[0], M[1], M[0] + d1[0] * L, M[1] + d1[1] * L, { c: c.yellow, a: fadeP }); wavy(r, M[0], M[1], M[0] - d1[0] * L, M[1] - d1[1] * L, { c: c.yellow, a: fadeP }); if (ph > 0.5) { tag(r, 'γ', M[0] + d1[0] * L + 14, M[1] + d1[1] * L, c.yellow, fadeP, 'left', 16); tag(r, 'γ', M[0] - d1[0] * L - 14, M[1] - d1[1] * L, c.yellow, fadeP, 'right', 16); } }
      V.eq(r, S, 0, '^{18}_{\\;9}\\text{F} \\rightarrow\\, ^{18}_{\\;8}\\text{O} + \\,^{\\;\\;0}_{+1}\\text{e} + \\nu', 710, 160, { size: 22 });
      V.eq(r, S, 1, '\\text{e}^{+} + \\text{e}^{-} \\rightarrow \\gamma + \\gamma', 710, 228, { size: 24, c: WL.C.yellow });
      V.eq(r, S, 2, '\\vec p_{\\text{before}} \\approx 0 \\;\\Rightarrow\\; \\vec p_{1} = -\\vec p_{2}', 710, 296, { size: 22 });
      V.eq(r, S, 3, 'E_{\\gamma} = m_{e}c^{2} = 9.11\\times10^{-31} \\times (3.00\\times10^{8})^{2}', 710, 366, { size: 19 });
      V.eq(r, S, 3, '= 8.20\\times10^{-14}\\ \\text{J} \\approx 0.51\\ \\text{MeV}', 710, 412, { size: 20, c: WL.C.green, dl: 0.8 });
    }
  };

  const RING = { cx: 250, cy: 290, R: 150, n: 48 };
  const PETE = (() => { const R = rng(17), g = () => { let s = 0; for (let i = 0; i < 6; i++) s += R(); return (s - 3) / Math.sqrt(0.5); }, o = [[0.25, -0.2, 0.4085]]; for (let i = 1; i < 520; i++) { const k = R(); let x, y; if (k < 0.5) { x = 0.25 + 0.05 * g(); y = -0.2 + 0.05 * g(); } else if (k < 0.65) { x = -0.08 + 0.09 * g(); y = 0.2 + 0.07 * g(); } else { const a = R() * TAU, rr = 0.6 * Math.sqrt(R()); x = rr * Math.cos(a); y = 0.8 * rr * Math.sin(a); } o.push([x, y, R() * Math.PI]); } return o.map(([x, y, f]) => { const q = chord(x, y, Math.cos(f), Math.sin(f), 0, 0, 1); return { x, y, f, P1: q[0], P2: q[1], m: q[2] }; }); })();
  const det = (P) => (((Math.round((Math.atan2(P[1], P[0]) / TAU) * RING.n) % RING.n) + RING.n) % RING.n);
  const SX = (x) => RING.cx + RING.R * x, SY = (y) => RING.cy + RING.R * y;
  const ring = {
    say: ['The patient lies inside a ring of gamma-ray detectors. The two photons from one annihilation reach two detectors on opposite sides of the ring at almost the same moment.', 'Only pairs of hits that arrive within a few nanoseconds of each other are accepted. The annihilation must have happened somewhere on the straight line joining those two detectors: a line of response.', 'Over millions of events, the lines cross most often where the tracer is concentrated. A computer turns them into an image of the tracer concentration: the hot spot shows where glucose is being used fastest.', ['The arrival times even show where along the line the event happened: the photon from the nearer side arrives first. A time difference of delta t puts the event c delta t over two from the midpoint of the line.', 1]],
    draw(r, S) {
      const c = C(), e0 = PETE[0], a1 = S.at(1, 0.6), a2 = S.at(2, 0.6), a3 = S.at(3, 0.6), nk = S.b >= 2 ? 6 + Math.floor(514 * clamp(S.since(2) / (0.85 * (S.D[2] || 10)))) : S.b === 1 ? 1 + Math.min(5, Math.floor(S.since(1) / 1.1)) : 0;
      V.head(r, S, 'PET scanning', 'Lines of response');
      r.circle(RING.cx, RING.cy, RING.R * 0.68, { fill: '#c98a7a', fa: 0.1, c: c.greyD, w: 1 });
      const lit = {};
      const u0 = S.b === 0 ? S.since(0) % 2.8 : 9, L1 = Math.hypot(e0.P1[0] - e0.x, e0.P1[1] - e0.y), L2 = Math.hypot(e0.P2[0] - e0.x, e0.P2[1] - e0.y), sp = 0.85;
      if (S.b === 0) { [[e0.P1, L1], [e0.P2, L2]].forEach(([P, L]) => { const f = Math.min(1, (u0 * sp) / L), x = lerp(e0.x, P[0], f), y = lerp(e0.y, P[1], f); if (f < 1) r.dot(SX(x), SY(y), { r: 5, c: c.yellow }); else lit[det(P)] = 1; r.line(SX(e0.x), SY(e0.y), SX(x), SY(y), { c: c.yellow, w: 1.5, a: 0.5 }); }); r.glow(SX(e0.x), SY(e0.y), 16, c.orange, u0 < 0.4 ? 0.8 : 0.3); }
      const dim = 1 - 0.55 * a3;
      for (let i = 1; i < nk; i++) { const e = PETE[i], recent = S.b === 1 || i > nk - 4; r.line(SX(e.P1[0]), SY(e.P1[1]), SX(e.P2[0]), SY(e.P2[1]), { c: c.yellow, w: recent && S.b === 1 ? 1.5 : 1, a: (S.b === 1 ? 0.55 : 0.1) * dim }); if (recent) { lit[det(e.P1)] = 1; lit[det(e.P2)] = 1; } }
      if (S.b >= 1) { r.line(SX(e0.P1[0]), SY(e0.P1[1]), SX(e0.P2[0]), SY(e0.P2[1]), { c: a3 > 0 ? c.green : c.yellow, w: 2, a: S.b === 1 ? 1 : 0.15 + 0.85 * a3 }); if (S.b === 1) { lit[det(e0.P1)] = 1; lit[det(e0.P2)] = 1; tag(r, 'line of response', SX(e0.P2[0]) - 8, SY(e0.P2[1]) - 22, c.yellow, a1, 'right'); } }
      for (let i = 0; i < RING.n; i++) { const a = (i / RING.n) * TAU; r.line(RING.cx + (RING.R + 2) * Math.cos(a - 0.05), RING.cy + (RING.R + 2) * Math.sin(a - 0.05), RING.cx + (RING.R + 2) * Math.cos(a + 0.05), RING.cy + (RING.R + 2) * Math.sin(a + 0.05), { c: lit[i] ? c.yellow : c.greyB, w: 10, cap: 'butt', a: lit[i] ? 1 : 0.7 }); }
      if (a2 > 0) r.glow(SX(0.25), SY(-0.2), 26, c.yellow, 0.75 * a2 * clamp(nk / 300) * dim);
      if (a3 > 0) { const Mx = e0.x + e0.m * Math.cos(e0.f), My = e0.y + e0.m * Math.sin(e0.f); r.dot(SX(Mx), SY(My), { r: 5, c: c.green, a: a3 }); tag(r, 'midpoint', SX(Mx) - 6, SY(My) + 18, c.green, a3, 'right', 12); r.dot(SX(e0.x), SY(e0.y), { r: 6, c: c.orange, a: a3 }); tag(r, 'event', SX(e0.x) + 4, SY(e0.y) - 16, c.orange, a3, 'left', 12); }
      /* right panel */
      tag(r, 'two photons, opposite directions', 720, 140, c.greyB, 1, 'center', 14);
      if (a1 > 0) {
        [['detector A', 200], ['detector B', 250]].forEach(([s, y]) => { tag(r, s, 540, y, c.greyB, a1, 'left', 13); r.line(620, y, 900, y, { c: c.greyD, w: 1.5, a: a1 }); });
        r.rect(650, 188, 22, 74, { fill: c.green, fa: 0.15, stroke: false, a: a1 }); r.rect(752, 188, 22, 74, { fill: c.green, fa: 0.15, stroke: false, a: a1 });
        [[658, 200], [664, 250], [760, 250], [766, 200]].forEach(([x, y]) => r.line(x, y, x, y - 18, { c: c.yellow, w: 3, a: a1 })); r.line(850, 250, 850, 232, { c: c.greyB, w: 3, a: a1 });
        tag(r, 'pairs within a few ns: kept', 760, 284, c.green, a1, 'center', 12); tag(r, 'single hit: rejected', 850, 216, c.greyB, a1, 'center', 11);
      }
      if (a2 > 0) tag(r, 'lines cross where the tracer collects', 720, 324, c.yellow, a2, 'center', 14);
      V.eq(r, S, 3, 'x = \\frac{c\\,\\Delta t}{2}', 720, 372, { size: 24, c: WL.C.green });
      V.eq(r, S, 3, '\\Delta t = 0.40\\ \\text{ns} \\Rightarrow x = \\frac{3.0\\times10^{8}\\times0.40\\times10^{-9}}{2} = 6.0\\ \\text{cm}', 720, 428, { size: 16, dl: 0.8 });
    }
  };

  /* ---------------------------------------------------------------- exam */
  const exam = {
    say: ['An exam-style question in two parts. First: ultrasound meets a boundary between soft tissue, with Z equal to one point six three times ten to the six, and bone, with Z equal to seven point seven five times ten to the six. What fraction of the intensity is reflected? Second: an X-ray tube runs at eighty kilovolts. What is the minimum X-ray wavelength?', ['Pause and try both.', 7], 'Reflected fraction: seven point seven five minus one point six three, over their sum, all squared. That is six point one two over nine point three eight, squared: zero point four three. Forty-three per cent of the intensity reflects.', ['Minimum wavelength: h c over e V. Six point six three times ten to the minus thirty-four, times three times ten to the eight, over one point six times ten to the minus nineteen times eighty thousand: one point six times ten to the minus eleven metres.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Exam practice', 'An echo and an X-ray');
      r.txt('(a) Z(tissue) = 1.63 × 10⁶,  Z(bone) = 7.75 × 10⁶ kg m⁻² s⁻¹: fraction of intensity reflected?', 480, 150, { size: 15, sans: true, align: 'center', c: c.greyB });
      r.txt('(b) X-ray tube p.d. = 80 kV: minimum wavelength?', 480, 176, { size: 15, sans: true, align: 'center', c: c.greyB });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 7)); r.circle(460, 220, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 486, 221, { size: 16, sans: true, c: c.yellow, a }); }
      V.eq(r, S, 2, '\\frac{I_{R}}{I_{0}} = \\left(\\frac{7.75 - 1.63}{7.75 + 1.63}\\right)^{2} = \\left(\\frac{6.12}{9.38}\\right)^{2} = 0.43', 480, 290, { size: 21 });
      V.eq(r, S, 3, '\\lambda_{\\min} = \\frac{hc}{eV} = \\frac{6.63\\times10^{-34} \\times 3.00\\times10^{8}}{1.60\\times10^{-19} \\times 80\\times10^{3}} = 1.6\\times10^{-11}\\ \\text{m}', 480, 385, { size: 20, c: WL.C.green });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'Ultrasound: a piezo-electric transducer sends pulses and detects their echoes. The fraction reflected is Z two minus Z one, squared, over Z two plus Z one, squared, with Z equal to rho c. A gel removes the air gap.', 'X-rays: electrons decelerated in a target give a continuous spectrum, cut off at lambda min equals h c over e V. Images rely on different attenuation, I equals I nought e to the minus mu x, and CT combines many views into slices, and slices into a 3D image.', ['PET: a beta-plus tracer; each annihilation gives two gamma photons of zero point five one mega-electronvolts, in opposite directions, and their arrival times locate the event.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Summary', 'Medical imaging');
      [['ultrasound', 1, 190], ['X-rays', 2, 290], ['PET', 3, 390]].forEach(([s, k, y]) => { const a = S.at(k, 0.6); if (a > 0) r.txt(s, 70, y, { size: 16, sans: true, c: c.greyB, a }); });
      V.eq(r, S, 1, '\\frac{I_{R}}{I_{0}} = \\frac{(Z_{2} - Z_{1})^{2}}{(Z_{2} + Z_{1})^{2}}, \\quad Z = \\rho c', 520, 190, { size: 24 });
      V.eq(r, S, 2, '\\lambda_{\\min} = \\frac{hc}{eV}, \\quad I = I_{0}e^{-\\mu x}, \\quad \\text{CT: views} \\rightarrow \\text{slices} \\rightarrow \\text{3D}', 520, 290, { size: 22 });
      V.eq(r, S, 3, '\\text{e}^{+} + \\text{e}^{-} \\rightarrow 2\\gamma, \\quad E_{\\gamma} = m_{e}c^{2} \\approx 0.51\\ \\text{MeV}', 520, 390, { size: 24, box: [600, 70], c: WL.C.yellow });
    }
  };

  WL.vizDef('al-medical', {
    hook: [hook], demo: false,
    plan: ['Ultrasound: echoes and impedance', 'X-rays: production, contrast and CT', 'PET: tracers and annihilation'],
    chapters: [['Ultrasound', [transducer, ascan, impedance, atten]], ['X-rays', [xtube, contrast, ct]], ['PET', [annihil, ring]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
