/* Twistor visual lecture — Cambridge 9702 25.1–25.2: luminosity, the inverse square law, standard candles, Wien's law, the Stefan–Boltzmann law and stellar radii. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const TAU = Math.PI * 2;
  const rng = (seed) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const tag = (r, s, x, y, col, a, align = 'center', size = 13, bg = false) => { if (bg && a > 0) { const w = s.length * size * 0.52 + 8, x0 = align === 'center' ? x - w / 2 : align === 'right' ? x - w + 4 : x - 4; r.rr(x0, y - size * 0.7, w, size * 1.4, 4, { fill: '#0b0f14', fa: 0.8, stroke: false, a }); } r.txt(s, x, y, { size, sans: true, align, c: col, a }); };
  /* colour of a black body at temperature T (K), as seen by eye (standard approximation) */
  const bb = (T) => { const t = T / 100; let R, G, B; if (t <= 66) { R = 255; G = 99.4708 * Math.log(t) - 161.1196; B = t <= 19 ? 0 : 138.5177 * Math.log(t - 10) - 305.0448; } else { R = 329.6987 * Math.pow(t - 60, -0.1332); G = 288.1222 * Math.pow(t - 60, -0.0755); B = 255; } const k = (v) => Math.max(0, Math.min(255, Math.round(v))); return `rgb(${k(R)},${k(G)},${k(B)})`; };
  /* Planck spectrum as a function of wavelength (nm), scaled so that its own peak is 1 */
  const PL = (lam, T) => { const x = 1.4388e7 / (lam * T); return x > 700 ? 0 : Math.pow(x, 5) / (Math.exp(x) - 1) / 21.201; };
  const star = (r, x, y, rad, T, a = 1) => { r.glow(x, y, rad * 2.2, bb(T), 0.45 * a); r.circle(x, y, rad, { fill: bb(T), fa: a, stroke: false }); };

  const SKY = (() => { const R = rng(31), o = []; for (let i = 0; i < 240; i++) { const u = R(); o.push([40 + 880 * R(), 115 + 345 * R(), 0.6 + 2.2 * R() * R(), 3000 + 9000 * u * u * u + 1500 * R(), R() * TAU]); } return o; })();
  const hook = {
    say: ['We will never visit the stars, and most are so far away that even the largest telescopes see them only as points of light. Yet we know how powerful they are, how hot they are, and how big they are.', ['All of it comes from the light that reaches us: how much of it arrives, and what colour it is. This lecture shows how.', 1]],
    draw(r, S) {
      const c = C(), t = S.w, a1 = S.at(1, 0.6);
      V.head(r, S, 'Stars · 9702 25', 'Measuring a star you cannot visit');
      SKY.forEach(([x, y, s, T, ph]) => r.dot(x, y, { r: s, c: bb(T), a: 0.55 + 0.45 * Math.sin(t * 1.3 + ph) ** 2 }));
      star(r, 480, 290, 10, 5200); r.circle(480, 290, 26, { c: c.yellow, w: 2, a: 0.8 });
      if (a1 > 0) { r.rr(560, 186, 330, 112, 10, { fill: '#0b0f14', fa: 0.85, stroke: false, a: a1 }); [['flux + distance → luminosity L', c.yellow], ['colour → temperature T (Wien)', c.orange], ['L and T → radius r (Stefan)', c.green]].forEach(([s, col], i) => tag(r, s, 578, 214 + 30 * i, col, a1, 'left', 15)); r.line(506, 282, 560, 242, { c: c.greyB, w: 1, a: a1 }); }
    }
  };

  /* ----------------------------------------------------- 25.1 luminosity */
  const P3 = (x, y, z) => [110 + x + 0.42 * z, 280 + y - 0.28 * z];
  const invsq = {
    say: ['A star’s luminosity L is the total power it radiates, in watts. The Sun’s is about four times ten to the twenty-six watts.', 'That power streams out equally in every direction. At distance d it is spread over a sphere of area four pi d squared. At twice the distance, the same light covers four times the area; at three times, nine times.', ['So the radiant flux intensity F that we receive, the power per unit area, is L over four pi d squared: an inverse square law.', 1]],
    draw(r, S) {
      const c = C(), a1 = S.at(1, 0.6), a2 = S.at(2, 0.6), G = V.graph(r, { x: 650, y: 430, w: 250, h: 225, xr: [0, 3.4], yr: [0, 1.1], xt: 1, yt: 0.5, xl: 'd', yl: 'F', grid: true, xfmt: (v) => (v ? `${v}d` : '0'), yfmt: (v) => (v === 1 ? 'F₁' : v ? v.toFixed(1) : '0') });
      V.head(r, S, 'Luminosity · 25.1', 'Spreading out');
      tag(r, 'Sun: L ≈ 3.8 × 10²⁶ W', 320, 135, c.greyB, 1, 'center', 14);
      [1, 2, 3].forEach((n) => {
        const a = n === 1 ? 1 : a1; if (a <= 0) return;
        const X = 140 * n, h = 22 * n, cor = [P3(X, -h, -h), P3(X, h, -h), P3(X, h, h), P3(X, -h, h)];
        r.poly(cor, { fill: c.yellow, fa: 0.5 / (n * n), c: c.yellow, w: 1.5, close: true, a });
        for (let i = 1; i < n; i++) { const s = -h + (2 * h * i) / n; r.line(...P3(X, s, -h), ...P3(X, s, h), { c: c.yellow, w: 1, a: a * 0.7 }); r.line(...P3(X, -h, s), ...P3(X, h, s), { c: c.yellow, w: 1, a: a * 0.7 }); }
        const [lx] = P3(X, 0, 0); tag(r, `${n === 1 ? '' : n}d`, lx, 375, c.ink, a, 'center', 15); tag(r, `area × ${n * n}`, lx, 396, c.greyB, a, 'center', 13); tag(r, n === 1 ? 'F₁' : `F₁ / ${n * n}`, lx, 417, c.yellow, a, 'center', 14);
      });
      const ext = 3.25; [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([u, v]) => r.line(110, 280, ...P3(140 * ext, 22 * ext * u, 22 * ext * v), { c: c.yellow, w: 1, a: 0.35 }));
      star(r, 110, 280, 13, 5800);
      G.draw(1); G.curve((d) => 1 / (d * d), 0.96, 3.4, { upto: a1 > 0 ? 3.4 : 1.2, c: c.yellow, w: 2.5 });
      [1, 2, 3].forEach((n) => { const a = n === 1 ? 1 : a1; if (a > 0) G.dot(n, 1 / (n * n), { r: 5, c: c.ink, a }); });
      V.eq(r, S, 2, 'F = \\frac{L}{4\\pi d^{2}}', 775, 150, { size: 28, c: WL.C.yellow });
    }
  };

  const GAL = (() => { const R = rng(12), o = []; for (let i = 0; i < 320; i++) { const arm = i % 2, s = R(), th = s * 4.2 + arm * Math.PI + 0.35 * (R() - 0.5), rr = 8 + 92 * s + 6 * (R() - 0.5); o.push([rr * Math.cos(th), rr * Math.sin(th) * 0.55, 0.6 + 1.4 * R(), R()]); } return o; })();
  const ceph = (t, P) => { const ph = ((t / P) % 1 + 1) % 1; return ph < 0.18 ? 0.5 - 0.5 * Math.cos((Math.PI * ph) / 0.18) : 0.5 + 0.5 * Math.cos((Math.PI * (ph - 0.18)) / 0.82); };
  const candles = {
    say: ['If we know an object’s luminosity, then measuring the flux that reaches us gives its distance: d equals the square root of L over four pi F. An object of known luminosity is called a standard candle.', 'Cepheid variable stars pulsate, and the longer the period of the pulsing, the more luminous the star: time the pulses, and you know L. Type one-A supernovae all blaze to nearly the same peak luminosity, billions of times the Sun’s, so they can be seen across billions of light-years.', ['Measure F, know L, and the inverse square law gives d. This is how astronomers measure the distances to other galaxies.', 1]],
    draw(r, S) {
      const c = C(), t = S.w, P = 5.4, a1 = S.at(1, 0.6), a2 = S.at(2, 0.6), b = ceph(t * 3, P), G = V.graph(r, { x: 70, y: 445, w: 400, h: 95, xr: [0, 16], yr: [0, 1.5], xt: 4, yt: 1, xl: 't / days', yl: 'brightness of the Cepheid', yfmt: () => '' });
      V.head(r, S, 'Standard candles', 'Known power, measured flux');
      GAL.forEach(([x, y, s, k]) => r.dot(240 + x, 225 + y, { r: s, c: k > 0.8 ? c.blueA : c.ink, a: 0.5 }));
      r.glow(240, 225, 40, c.gold, 0.35);
      star(r, 282, 208, 3 + 4 * b, 6000, 0.6 + 0.4 * b); tag(r, 'Cepheid', 296, 196, c.yellow, 1, 'left', 12);
      if (a1 > 0) { const u = clamp((S.since(1) - 3) / 4), fl = u <= 0 ? 0 : u < 0.15 ? u / 0.15 : Math.exp(-(u - 0.15) * 3); if (fl > 0.01) { r.glow(186, 248, 40 * fl, c.ink, 0.8 * fl); r.dot(186, 248, { r: 2 + 5 * fl, c: c.ink }); } if (u > 0) tag(r, 'type Ia supernova', 176, 278, c.ink, a1, 'right', 12); }
      G.draw(1); G.curve((x) => 0.15 + ceph(x, P), 0, 16, { c: c.yellow, w: 2.5, n: 500 });
      const now = (t * 3) % 16; G.dot(now, 0.15 + ceph(now, P), { r: 5, c: c.yellow });
      r.arrow(G.X(P * 0.18), G.Y(1.3), G.X(P * 1.18), G.Y(1.3), { c: c.greyB, w: 1.5, head: 8, both: true }); tag(r, `period P = ${P} days`, G.X(P * 1.18) + 10, G.Y(1.3), c.greyB, 1, 'left', 12);
      V.eq(r, S, 0, 'd = \\sqrt{\\frac{L}{4\\pi F}}', 720, 175, { size: 28, c: WL.C.yellow });
      if (a1 > 0) { tag(r, 'Cepheid: longer period → more luminous', 720, 255, c.ink, a1, 'center', 14); tag(r, 'type Ia supernova: same peak L every time', 720, 282, c.ink, a1, 'center', 14); }
      if (a2 > 0) [['measure F', 600, c.ink], ['know L', 720, c.yellow], ['find d', 840, c.green]].forEach(([s, x, col], i) => { r.rr(x - 50, 352, 100, 40, 8, { fill: '#0b0f14', fa: 0.8, c: col, w: 1.5, a: a2 }); tag(r, s, x, 372, col, a2, 'center', 14); if (i < 2) r.arrow(x + 52, 372, x + 68, 372, { c: c.greyB, w: 2, head: 8, a: a2 }); });
    }
  };

  /* ---------------------------------------------------- 25.2 temperature */
  const wien = {
    say: ['Stars glow roughly like black bodies: hot objects that emit a continuous spectrum, whose shape depends only on temperature. The hotter the star, the shorter the wavelength at which its spectrum peaks, and the bluer it looks.', 'Wien’s displacement law: the peak wavelength is inversely proportional to the thermodynamic temperature. Lambda max times T is a constant, about two point nine times ten to the minus three metre kelvin.', ['The Sun’s spectrum peaks near five hundred nanometres, so its surface is about fifty-eight hundred kelvin. A red star, peaking in the infrared, is cooler; a blue-white star, peaking in the ultraviolet, is hotter.', 1]],
    draw(r, S) {
      const c = C(), a2 = S.at(2, 0.6), T = S.b >= 2 ? lerp(7500 + 4500 * Math.sin(S.since(0) * 0.45), 5800, ease(clamp(S.since(2) / 1.2))) : 7500 + 4500 * Math.sin(S.since(0) * 0.45), lm = 2.898e6 / T;
      const G = V.graph(r, { x: 100, y: 390, w: 520, h: 250, xr: [0, 2000], yr: [0, 1.1], xt: 500, yt: 0.5, xl: 'λ / nm', yl: 'intensity (each curve scaled to its peak)', yfmt: () => '' });
      V.head(r, S, 'Stellar temperature · 25.2', 'Colour tells temperature');
      const vis = [[380, '#7a3cff'], [450, '#2f6bff'], [495, '#1fc9c9'], [560, '#4fd84f'], [585, '#f2e21b'], [620, '#ff8c1a'], [700, '#e8322a']];
      for (let i = 0; i < vis.length - 1; i++) r.rect(G.X(vis[i][0]), 424, G.X(vis[i + 1][0]) - G.X(vis[i][0]) + 0.5, 8, { fill: vis[i][1], fa: 0.9, stroke: false }); r.rect(G.X(700), 424, G.X(750) - G.X(700), 8, { fill: '#a01818', fa: 0.9, stroke: false }); tag(r, 'visible', G.X(565), 446, c.greyB, 1, 'center', 12); tag(r, 'ultraviolet', G.X(190), 446, c.greyB, 1, 'center', 12); tag(r, 'infrared', G.X(1200), 446, c.greyB, 1, 'center', 12);
      G.draw(1);
      if (a2 > 0) [[3500, 'red star, 3500 K'], [10000, 'blue-white, 10 000 K']].forEach(([T2, s]) => { G.curve((l) => PL(l, T2), 30, 2000, { c: bb(T2), w: 2, a: a2 * 0.9, n: 500 }); tag(r, s, G.X(2.898e6 / T2) + (T2 > 6000 ? 8 : 10), G.Y(1.0) - (T2 > 6000 ? 22 : 10), bb(T2), a2, 'left', 12); });
      G.curve((l) => PL(l, T), 30, 2000, { c: c.yellow, w: 3, n: 600 });
      r.line(G.X(lm), G.Y(0), G.X(lm), G.Y(1), { c: c.green, w: 1.5, dash: [4, 4] }); tag(r, 'λmax', G.X(lm) + 6, G.Y(0.06), c.green, 1, 'left', 13);
      star(r, 790, 205, 48, T);
      V.readout(r, 715, 285, [['T', `${Math.round(T / 10) * 10}`, 'K', c.ink], ['λmax', `${Math.round(lm)}`, 'nm', c.green]], { w: 150 });
      V.eq(r, S, 1, '\\lambda_{\\max}T = 2.9\\times10^{-3}\\ \\text{m K}', 805, 425, { size: 20, c: WL.C.green });
    }
  };

  const stefan = {
    say: ['The total power radiated per unit area of a black body’s surface is sigma T to the fourth. Sigma, the Stefan–Boltzmann constant, is five point six seven times ten to the minus eight watts per square metre per kelvin to the fourth.', 'Raise the temperature by just twenty per cent, from five thousand to six thousand kelvin, and every square metre radiates about twice as much power: one point two to the fourth is two point oh seven. It is the area under the spectrum that grows as T to the fourth.', ['A spherical star of radius r has surface area four pi r squared, so its luminosity is L equals four pi sigma r squared T to the fourth.', 1]],
    draw(r, S) {
      const c = C(), a1 = S.at(1, 0.6), a2 = S.at(2, 0.6), M = (l, T) => Math.pow(T / 6000, 5) * PL(l, T);
      const G = V.graph(r, { x: 100, y: 430, w: 500, h: 270, xr: [0, 2500], yr: [0, 1.1], xt: 500, yt: 0.5, xl: 'λ / nm', yl: 'power per unit area, per unit λ', yfmt: () => '' });
      V.head(r, S, 'Stefan–Boltzmann law', 'Power grows as T⁴');
      G.draw(1);
      G.fill((l) => M(l, 6000), 20, 2500, { c: c.yellow, fa: 0.18 }); G.curve((l) => M(l, 6000), 20, 2500, { c: c.yellow, w: 2.5, n: 500 });
      if (a1 > 0) { G.fill((l) => M(l, 5000), 20, 2500, { c: c.orange, fa: 0.3 * a1 }); G.curve((l) => M(l, 5000), 20, 2500, { c: c.orange, w: 2.5, a: a1, n: 500 }); tag(r, '5000 K', G.X(700), G.Y(0.43), c.orange, a1, 'left', 14); tag(r, 'area ratio: (6000/5000)⁴ = 2.07', G.X(1150), G.Y(0.62), c.ink, a1, 'left', 14); }
      tag(r, '6000 K', G.X(560), G.Y(1.04), c.yellow, 1, 'left', 14);
      const R0 = 62, sx = 790, sy = 230; star(r, sx, sy, R0, 6000, 0.95); r.ctx.save(); r.ctx.globalAlpha = 0.5; r.ctx.strokeStyle = '#0b0f14'; r.ctx.lineWidth = 1.2; r.ctx.beginPath(); r.ctx.ellipse(sx, sy, R0, R0 * 0.3, 0, 0, Math.PI); r.ctx.stroke(); r.ctx.restore();
      r.arrow(sx, sy, sx + R0 * 0.71, sy - R0 * 0.71, { c: '#0b0f14', w: 2.5, head: 9 }); tag(r, 'r', sx + 20, sy - 30, '#0b0f14', 1, 'left', 16);
      V.eq(r, S, 0, '\\frac{P}{A} = \\sigma T^{4}', 790, 340, { size: 24 });
      V.eq(r, S, 2, 'L = 4\\pi\\sigma r^{2}T^{4}', 790, 410, { size: 26, box: [240, 56], c: WL.C.yellow });
    }
  };

  const ORB = [[1.0, 'Earth'], [1.524, 'Mars'], [5.203, 'Jupiter']], AU = 34;
  const radius = {
    say: ['Put the two laws together to measure the size of a star. Suppose a star’s spectrum peaks at eight hundred and six nanometres. By Wien’s law, its surface temperature is about three thousand six hundred kelvin.', 'Its distance and the flux we receive give its luminosity: four point five times ten to the thirty-one watts, over a hundred thousand times the Sun’s.', 'Rearrange L equals four pi sigma r squared T to the fourth: r is the square root of L over four pi sigma T to the fourth, about six times ten to the eleven metres.', ['That is roughly nine hundred times the Sun’s radius. Put this red supergiant where the Sun is, and its surface would reach beyond the orbit of Mars.', 1]],
    draw(r, S) {
      const c = C(), cx = 300, cy = 290, g = S.b >= 2 ? ease(clamp(S.since(2) / 2.5)) : 0, Rg = lerp(2, 4.1 * AU, g);
      V.head(r, S, 'Stellar radius', 'How big is a star?');
      if (g > 0) star(r, cx, cy, Rg, 3600, 0.9); else { r.dot(cx, cy, { r: 3, c: c.yellow }); tag(r, 'Sun (dot enlarged)', cx + 8, cy - 12, c.yellow, 1, 'left', 11); }
      r.ctx.save(); r.ctx.beginPath(); r.ctx.rect(40, 108, 560, 357); r.ctx.clip();
      ORB.forEach(([a]) => r.circle(cx, cy, a * AU, { c: g > 0.5 && a < 4 ? '#0b0f14' : c.greyB, w: 1.5, dash: [4, 4], a: 0.8 }));
      [0.387, 0.723].forEach((a) => r.circle(cx, cy, a * AU, { c: g > 0.5 ? '#0b0f14' : c.greyD, w: 1, dash: [2, 4], a: 0.7 }));
      r.ctx.restore();
      ORB.forEach(([a, n], i) => tag(r, n, cx + a * AU * Math.cos(-0.6 - 0.25 * i) + 4, cy + a * AU * Math.sin(-0.6 - 0.25 * i) - 8, c.ink, 1, 'left', 12, true));
      tag(r, '1 AU = 1.5 × 10¹¹ m (Sun to Earth)', 300, 452, c.greyB, 1, 'center', 12, true);
      V.eq(r, S, 0, 'T = \\frac{2.9\\times10^{-3}}{806\\times10^{-9}} = 3.6\\times10^{3}\\ \\text{K}', 760, 165, { size: 19 });
      V.eq(r, S, 1, 'L = 4.5\\times10^{31}\\ \\text{W}', 760, 235, { size: 20 });
      V.eq(r, S, 2, 'r = \\sqrt{\\frac{L}{4\\pi\\sigma T^{4}}} = 6.1\\times10^{11}\\ \\text{m}', 760, 315, { size: 20, c: WL.C.yellow });
      V.eq(r, S, 3, '\\approx 880\\ \\text{solar radii} \\approx 4\\ \\text{AU}', 760, 395, { size: 20, c: WL.C.green });
    }
  };

  const exam = {
    say: ['An exam-style question. A Cepheid variable star in a distant galaxy has a luminosity of one point two times ten to the thirty watts. The radiant flux intensity received at the Earth is four point oh times ten to the minus fifteen watts per square metre, and its spectrum peaks at four hundred and eighty nanometres.', ['Find its distance, its surface temperature, and its radius. Pause and try.', 7], 'Distance: the square root of L over four pi F: four point nine times ten to the twenty-one metres.', ['Temperature: two point nine times ten to the minus three, over four hundred and eighty times ten to the minus nine: six thousand kelvin. Radius: the square root of L over four pi sigma T to the fourth: three point six times ten to the ten metres.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Exam practice', 'A Cepheid');
      r.txt('L = 1.2 × 10³⁰ W,  F = 4.0 × 10⁻¹⁵ W m⁻²,  λmax = 480 nm,  σ = 5.67 × 10⁻⁸ W m⁻² K⁻⁴', 480, 160, { size: 15, sans: true, align: 'center', c: c.greyB });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 7)); r.circle(460, 210, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 486, 211, { size: 16, sans: true, c: c.yellow, a }); }
      V.eq(r, S, 2, 'd = \\sqrt{\\frac{L}{4\\pi F}} = \\sqrt{\\frac{1.2\\times10^{30}}{4\\pi \\times 4.0\\times10^{-15}}} = 4.9\\times10^{21}\\ \\text{m}', 480, 275, { size: 20 });
      V.eq(r, S, 3, 'T = \\frac{2.9\\times10^{-3}}{480\\times10^{-9}} = 6.0\\times10^{3}\\ \\text{K}, \\quad r = \\sqrt{\\frac{L}{4\\pi\\sigma T^{4}}} = 3.6\\times10^{10}\\ \\text{m}', 480, 370, { size: 19, c: WL.C.green });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'Luminosity is a star’s total radiated power. The flux we receive falls as the inverse square of distance: F equals L over four pi d squared. Standard candles, of known L, give distances.', 'Wien’s law gives the surface temperature from the peak wavelength: lambda max is proportional to one over T.', ['And the Stefan–Boltzmann law, L equals four pi sigma r squared T to the fourth, then gives the star’s radius.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Summary', 'Stars');
      V.eq(r, S, 1, 'F = \\frac{L}{4\\pi d^{2}}', 480, 180, { size: 30 });
      V.eq(r, S, 2, '\\lambda_{\\max} \\propto \\frac{1}{T}', 480, 280, { size: 30 });
      V.eq(r, S, 3, 'L = 4\\pi\\sigma r^{2}T^{4}', 480, 380, { size: 30, box: [320, 70], c: WL.C.yellow });
      [['distance', 180, 1], ['temperature', 280, 2], ['radius', 380, 3]].forEach(([s, y, k]) => { const a = S.at(k, 0.6); if (a > 0) tag(r, s, 120, y, c.greyB, a, 'left', 16); });
    }
  };

  WL.vizDef('al-astro', {
    hook: [hook], demo: false,
    plan: ['Luminosity and the inverse square law', 'Standard candles', 'Temperature from colour (Wien)', 'Radius from Stefan–Boltzmann'],
    chapters: [['Luminosity and distance', [invsq, candles]], ['Temperature and size', [wien, stefan, radius]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
