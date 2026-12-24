/* Twistor — Explore scenes: waves, light and the electromagnetic spectrum (kinds wave, ray, spectrum).
   Drawn by the engine Twistor shares with Elements (../../fresh-explore.js). Every number in a readout comes from the
   same formula that draws the picture. */
(function () {
  'use strict';
  const FX = window.FreshExplore, { add, sub, scl, dot, len, norm } = FX.v, { clamp, lerp, PI, TAU } = FX.m, N = FX.n, SF = FX.sf, I = (s) => `<i>${s}</i>`;
  const rad = (d) => (d * PI) / 180, deg = (r) => (r * 180) / PI;
  const C = 3e8, H = 6.63e-34, EV = 1.6e-19;
  /* the colours of the visible spectrum, red to violet, and their wavelengths in nm */
  const SPEC = [['#ff4b4b', 700, 'red'], ['#ff9640', 620, 'orange'], ['#ffd84a', 580, 'yellow'], ['#5fdc6a', 530, 'green'], ['#4aa8ff', 470, 'blue'], ['#6c6cff', 440, 'indigo'], ['#b46cff', 400, 'violet']];

  /* ================= waves ================= */
  FX.def('wave', {
    p(sc) {
      const o = sc.o || {};
      return {
        trans: [['f', 'frequency <i>f</i>', 0.2, 3, 0.1, 0.8, 'Hz'], ['lam', 'wavelength λ', 0.6, 4, 0.1, 2, 'm'], ['A', 'amplitude', 0.1, 1, 0.05, 0.5, 'm']],
        long: o.sound ? [['f', 'frequency (pitch)', 100, 1000, 10, 340, 'Hz'], ['A', 'amplitude (loudness)', 0.04, 0.24, 0.01, 0.12]] : [['f', 'frequency <i>f</i>', 0.2, 2, 0.1, 0.6, 'Hz'], ['lam', 'wavelength λ', 0.8, 4, 0.1, 2, 'm'], ['A', 'amplitude', 0.04, 0.3, 0.01, 0.16, 'm']],
        gap: [['lam', 'wavelength λ', 0.3, 1.2, 0.05, 0.6, 'cm'], ['a', 'gap width', 0.3, 3.5, 0.05, 1.2, 'cm']],
        stand: [['n', 'harmonic', 1, 6, 1, 2], ['L', 'length', 0.3, 2, 0.05, 1.2, 'm'], ['v', 'wave speed', 20, 400, 5, 240, 'm/s']],
        interf: [['lam', 'wavelength λ', 0.4, 1.4, 0.05, 0.8, 'cm'], ['d', 'source separation <i>a</i>', 0.8, 3.4, 0.1, 2, 'cm'], ['P', 'point P on the screen', -3.4, 3.4, 0.05, 1.2, 'cm']],
        doppler: [['vs', 'speed of the source', 0, 320, 5, 120, 'm/s'], ['f', 'frequency it gives out', 200, 1000, 10, 500, 'Hz']],
        polar: [['th', 'angle of the second filter', 0, 180, 1, 40, '°'], ['I0', 'intensity after the first filter', 10, 100, 1, 60, 'W/m²']]
      }[o.m] || [];
    },
    ch(sc) {
      const m = (sc.o || {}).m;
      if (m === 'stand') return [['md', 'Vibrating', [['string', 'string, both ends fixed'], ['closed', 'pipe closed at one end'], ['open', 'pipe open at both ends']], 'string'], ['parts', 'Show', [['no', 'the stationary wave'], ['yes', 'the two waves that make it']], 'no']];
      return [];
    },
    anim: true,
    view: (sc) => ({ trans: { yaw: 0.5, pitch: 0.28, r: 4 }, long: { yaw: 0.35, pitch: 0.3, r: 4 }, gap: { yaw: 0.3, pitch: 0.95, r: 4.2, at: [0, 0, 0.4] }, stand: { yaw: 0.3, pitch: 0.22, r: 3.8 }, interf: { yaw: 0.25, pitch: 0.75, r: 4.4, at: [0, 0, 0.6] }, doppler: { yaw: 0.2, pitch: 0.9, r: 4.4 }, polar: { yaw: 0.95, pitch: 0.3, r: 4.2 } }[(sc.o || {}).m] || {}),
    build(g, S) { WV[S.o.m](g, S); },
    read(S) { return WR[S.o.m](S); }
  });
  const WV = {
    trans(g, S) {
      const P = S.P, k = TAU / P.lam, w = TAU * P.f, t = S.t, y = (x) => P.A * Math.sin(k * x - w * t), X0 = -3.4, X1 = 3.4;
      /* a ribbon of the wave, so that it reads as a sheet moving through space */
      for (let z = -0.6; z <= 0.61; z += 0.3) g.cv((x) => [x, y(x), z], X0, X1, 140, z === 0 ? 'a' : 'a', { a: Math.abs(z) < 0.01 ? 1 : 0.22, w: Math.abs(z) < 0.01 ? 1.8 : 1 });
      for (let x = X0; x <= X1 + 1e-6; x += 0.34) g.l([x, y(x), -0.6], [x, y(x), 0.6], 'a', { a: 0.12 });
      g.l([X0, 0, 0], [X1, 0, 0], 'g', { a: 0.45, d: 1 });
      /* one marked particle: it moves only up and down */
      const xp = -1.1; g.l([xp, -P.A, 0], [xp, P.A, 0], 'c', { a: 0.35 }); g.pt([xp, y(xp), 0], 'c', 6); g.tx([xp, -P.A - 0.3, 0], 'this particle', 'c', { size: 11 });
      /* the wavelength, crest to crest, and the amplitude */
      const ph = ((w * t + PI / 2) / k) % P.lam, c1 = ph + Math.floor((X0 + 0.4 - ph) / P.lam + 1) * P.lam;
      if (c1 + P.lam < X1) { const yy = P.A + 0.28; g.l([c1, yy, 0], [c1 + P.lam, yy, 0], 'b', {}); g.l([c1, yy - 0.08, 0], [c1, yy + 0.08, 0], 'b'); g.l([c1 + P.lam, yy - 0.08, 0], [c1 + P.lam, yy + 0.08, 0], 'b'); g.tx([c1 + P.lam / 2, yy + 0.22, 0], 'λ', 'b', { it: 1 }); }
      g.l([X1 - 0.15, 0, 0], [X1 - 0.15, y(X1 - 0.15), 0], 'd', { w: 1.3 }); g.tx([X1 + 0.1, y(X1 - 0.15) / 2, 0], 'A', 'd', { it: 1, al: 'l' });
      g.ar([0.6, -P.A - 0.6, 0], [2.2, -P.A - 0.6, 0], 'g', { a: 0.8 }); g.tx([1.4, -P.A - 0.85, 0], 'the wave moves this way', 'g', { size: 11 });
    },
    long(g, S) {
      const P = S.P, o = S.o, t = S.t, snd = !!o.sound, lam = snd ? 340 / P.f : P.lam, scale = snd ? 6.4 / Math.max(1.4, 2.2 * lam) : 1, k = TAU / (lam * scale), w = TAU * (snd ? 0.7 : P.f), A = snd ? P.A * 1.6 : P.A;
      const s = (x) => A * Math.sin(k * x - w * t), X0 = -3.2, X1 = 3.2, R = 0.55;
      /* the tube of air: rings at its ends and four lines */
      [X0 - 0.2, X1 + 0.2].forEach((x) => g.ring([x, 0, 0], [1, 0, 0], R, 'g', { a: 0.5 }, 40)); [0, 1, 2, 3].forEach((q) => { const a = (q * PI) / 2 + PI / 4; g.l([X0 - 0.2, R * Math.cos(a), R * Math.sin(a)], [X1 + 0.2, R * Math.cos(a), R * Math.sin(a)], 'g', { a: 0.18 }); });
      /* slices of air, each moved along the tube by s(x): close together at a compression, spread out at a rarefaction */
      for (let x = X0; x <= X1 + 1e-6; x += 0.16) { const xx = x + s(x); g.ring([xx, 0, 0], [1, 0, 0], R * 0.82, 'a', { a: 0.55 }, 24); }
      /* the pressure along the tube, drawn above it */
      g.cv((x) => [x, 1.25 - 0.42 * Math.cos(k * x - w * t), 0], X0, X1, 120, 'e', { w: 1.3 }); g.l([X0, 1.25, 0], [X1, 1.25, 0], 'g', { d: 1, a: 0.4 }); g.tx([X0 - 0.1, 1.25, 0], 'pressure', 'e', { size: 11, al: 'r' });
      /* label one compression and one rarefaction */
      const base = (w * t + PI) / k; for (let j = -6; j <= 6; j++) { const xc = base + j * lam * scale; if (xc > X0 + 0.3 && xc < X1 - 0.3) { g.tx([xc, -0.95, 0], 'C', 'e', { size: 12, bold: 1 }); const xr = xc + (lam * scale) / 2; if (xr < X1 - 0.3) g.tx([xr, -0.95, 0], 'R', 'a', { size: 12, bold: 1 }); } }
      const xp = -1.3; g.pt([xp + s(xp), 0, 0], 'c', 6); g.l([xp - A, -0.68, 0], [xp + A, -0.68, 0], 'c', { a: 0.6 });
      if (snd) g.tx([0, 1.85, 0], 'slowed right down', 'g', { size: 11 });
    },
    gap(g, S) {
      const P = S.P, lam = P.lam, a = P.a, t = S.t, sp = 1.2, ph = (t * sp) % lam, Z0 = -2.2, Zb = 0, Z1 = 3.4;
      /* the barrier, with its gap */
      const bw = 3.6; [[-bw, -a / 2], [a / 2, bw]].forEach(([x0, x1]) => { g.box([x0, -0.05, Zb - 0.08], [x1, 0.18, Zb + 0.08], 'g', { a: 0.8 }); g.face([[x0, 0.18, Zb - 0.08], [x1, 0.18, Zb - 0.08], [x1, 0.18, Zb + 0.08], [x0, 0.18, Zb + 0.08]], 'g', 0.25); });
      /* straight wavefronts arriving */
      for (let z = Zb - ph; z > Z0; z -= lam) g.l([-bw, 0, z], [bw, 0, z], 'a', { a: 0.7 });
      /* after the gap: every point of a wavefront is the same distance r from the gap (Huygens), and its strength
         falls off with angle as the single-slit pattern does: (sin β / β)² with β = πa sin θ / λ */
      const strength = (th) => { const b = (PI * a * Math.sin(th)) / lam; return Math.abs(b) < 1e-6 ? 1 : (Math.sin(b) / b) ** 2; };
      for (let r = lam - ph; r < Z1; r += lam) {
        if (r < 0.02) continue;
        const pts = []; pts.push([[-a / 2, 0, Zb + r], [a / 2, 0, Zb + r], 0]);
        const n = 26; for (let i = 0; i < n; i++) { const t0 = (i / n) * (PI / 2), t1 = ((i + 1) / n) * (PI / 2); pts.push([[a / 2 + r * Math.sin(t0), 0, Zb + r * Math.cos(t0)], [a / 2 + r * Math.sin(t1), 0, Zb + r * Math.cos(t1)], (t0 + t1) / 2]); pts.push([[-a / 2 - r * Math.sin(t0), 0, Zb + r * Math.cos(t0)], [-a / 2 - r * Math.sin(t1), 0, Zb + r * Math.cos(t1)], -(t0 + t1) / 2]); }
        pts.forEach(([p, q, th]) => { const s = strength(th), al = Math.round(clamp(s, 0, 1) * 5) / 5; if (al > 0.05 && Math.abs(p[0]) < bw && Math.abs(q[0]) < bw) g.l(p, q, 'a', { a: Math.max(0.12, al) }); });
      }
      const th1 = lam < a ? Math.asin(lam / a) : PI / 2;
      [1, -1].forEach((sg) => g.l([0, 0.01, Zb], [sg * 3.2 * Math.sin(th1), 0.01, Zb + 3.2 * Math.cos(th1)], 'e', { d: 1, a: 0.5 }));
      g.tx([0, 0.5, Zb + 0.05], `gap ${N(a, 2)} cm`, 'g', { size: 11 }); g.tx([-bw + 0.2, 0.3, Z0 + 0.3], `λ = ${N(lam, 2)} cm`, 'a', { size: 11, al: 'l' });
    },
    stand(g, S) {
      const P = S.P, n = P.n, md = P.md, X0 = -3, X1 = 3, Lw = X1 - X0, t = S.t, w = TAU * 0.55, A = 0.38;
      /* the shape of mode n: zero at a fixed end (a node), largest at an open end (an antinode) */
      const shape = md === 'string' ? (x) => Math.sin((n * PI * (x - X0)) / Lw) : md === 'closed' ? (x) => Math.sin(((2 * n - 1) * PI * (x - X0)) / (2 * Lw)) : (x) => Math.cos((n * PI * (x - X0)) / Lw);
      const y = (x) => 2 * A * shape(x) * Math.cos(w * t);
      g.cv((x) => [x, 2 * A * shape(x), 0], X0, X1, 160, 'g', { a: 0.35, d: 1 }); g.cv((x) => [x, -2 * A * shape(x), 0], X0, X1, 160, 'g', { a: 0.35, d: 1 });
      if (P.parts === 'yes') {
        const k = md === 'string' ? (n * PI) / Lw : md === 'closed' ? ((2 * n - 1) * PI) / (2 * Lw) : (n * PI) / Lw, ph0 = md === 'open' ? PI / 2 : 0;
        g.cv((x) => [x, A * Math.sin(k * (x - X0) + ph0 - w * t), -0.35], X0, X1, 160, 'b', { a: 0.8 }); g.cv((x) => [x, A * Math.sin(k * (x - X0) + ph0 + w * t), 0.35], X0, X1, 160, 'd', { a: 0.8 });
      }
      g.cv((x) => [x, y(x), 0], X0, X1, 200, 'a', { w: 2 });
      /* the ends: a fixed clamp, or a pipe */
      if (md === 'string') { [X0, X1].forEach((x) => g.box([x - 0.08, -0.9, -0.25], [x + 0.08, 0.9, 0.25], 'g', { a: 0.6 })); }
      else { [0.9, -0.9].forEach((yy) => g.l([X0, yy, 0], [X1, yy, 0], 'g', { a: 0.5 })); g.ring([X1, 0, 0], [1, 0, 0], 0.9, 'g', { a: 0.4 }, 40); g.ring([X0, 0, 0], [1, 0, 0], 0.9, 'g', { a: 0.4 }, 40); if (md === 'closed') g.face([[X0, -0.9, -0.9], [X0, 0.9, -0.9], [X0, 0.9, 0.9], [X0, -0.9, 0.9]], 'g', 0.15); }
      for (let i = 0; i <= 400; i++) { const x = X0 + (Lw * i) / 400, v = shape(x), v1 = shape(Math.min(X1, x + Lw / 400)); if (i < 400 && v === 0) continue; if (i < 400 && Math.sign(v) !== Math.sign(v1) && Math.abs(v) + Math.abs(v1) > 0) { const xn = x + (Lw / 400) * (Math.abs(v) / (Math.abs(v) + Math.abs(v1))); g.pt([xn, 0, 0], 'e', 4.5); } }
      if (md === 'string') { g.pt([X0, 0, 0], 'e', 4.5); g.pt([X1, 0, 0], 'e', 4.5); } else if (md === 'closed') g.pt([X0, 0, 0], 'e', 4.5);
      g.tx([X0 + 0.25, -1.15, 0], 'N  node: never moves', 'e', { size: 11, al: 'l' }); g.tx([X0 + 0.25, -1.45, 0], 'A  antinode: moves most', 'a', { size: 11, al: 'l' });
      const L = P.L; g.l([X0, 1.15, 0], [X1, 1.15, 0], 'g', { a: 0.5 }); g.tx([0, 1.4, 0], `L = ${N(L, 2)} m`, 'g', { size: 11 });
    },
    interf(g, S) {
      const P = S.P, lam = P.lam, d = P.d, k = TAU / lam, w = TAU * 1.1, t = S.t, Z0 = -1.4, D = 4.4, Zs = Z0 + D, X = 3.5;
      const s1 = [-d / 2, 0, Z0], s2 = [d / 2, 0, Z0];
      const amp = (r) => 0.16 / Math.sqrt(0.25 + r);
      const h = (x, z) => { const r1 = Math.hypot(x - s1[0], z - Z0), r2 = Math.hypot(x - s2[0], z - Z0); return amp(r1) * Math.sin(k * r1 - w * t) + amp(r2) * Math.sin(k * r2 - w * t); };
      /* the water surface, as two families of lines */
      g.surf((u, v) => [u, h(u, v), v], -X, X, 30, Z0 + 0.05, Zs, 26, 'a', { a: 0.4, m: 70 });
      /* where the two waves always cancel: path difference (m + ½)λ, half a hyperbola each */
      const c = d / 2;
      for (let m = -6; m <= 6; m++) { const De = (m + 0.5) * lam; if (Math.abs(De) >= d) continue; const a = Math.abs(De) / 2, b = Math.sqrt(c * c - a * a), sg = Math.sign(De) || 1; g.cv((u) => { const x = sg * a * Math.cosh(u), z = Z0 + b * Math.sinh(u); return z > Zs || Math.abs(x) > X ? null : [x, 0.012, z]; }, 0, 4, 80, 'e', { a: 0.55, d: 1 }); }
      g.pt(s1, 'c', 5); g.pt(s2, 'c', 5); g.tx([s1[0], 0.3, Z0 - 0.15], 'S₁', 'c'); g.tx([s2[0], 0.3, Z0 - 0.15], 'S₂', 'c');
      /* the screen, and the pattern on it: I ∝ cos²(πΔ/λ) */
      g.l([-X, 0, Zs], [X, 0, Zs], 'g', { a: 0.7 }); g.cv((x) => { const De = Math.hypot(x + c, D) - Math.hypot(x - c, D); return [x, 0.9 * Math.cos((PI * De) / lam) ** 2, Zs]; }, -X, X, 240, 'b', { w: 1.4 });
      const p = [P.P, 0, Zs]; g.l(s1, p, 'd', { a: 0.75 }); g.l(s2, p, 'd', { a: 0.75 }); g.pt(p, 'd', 5); g.tx([P.P, -0.25, Zs + 0.25], 'P', 'd');
      S.mem.De = Math.hypot(P.P + c, D) - Math.hypot(P.P - c, D); S.mem.D = D;
    },
    doppler(g, S) {
      const P = S.P, beta = P.vs / 340, cw = 1.1, T = 0.55, t = S.t, span = 6, cyc = span / Math.max(0.25, beta * cw), x0 = -3;
      const tt = beta > 0.001 ? t % Math.min(cyc, 14) : t, xs = (tau) => x0 + beta * cw * tau;
      /* each crest leaves the source where the source was, then spreads at the speed of the wave */
      for (let j = 0; j < 40; j++) { const te = Math.floor(tt / T) * T - j * T; if (te < 0) break; const r = cw * (tt - te); if (r > 4.2) continue; g.ring([xs(te), 0, 0], [0, 1, 0], r, 'a', { a: Math.max(0.15, 0.85 - r * 0.15) }, 96); }
      const sx = xs(tt); g.pt([sx, 0, 0], 'c', 6); g.ar([sx, 0, 0], [sx + 0.2 + beta * 1.2, 0, 0], 'c', {}); g.tx([sx, 0.35, 0], 'source', 'c', { size: 11 });
      g.pt([4.2, 0, 0], 'b', 5); g.tx([4.2, 0.35, 0], 'ahead: higher', 'b', { size: 11 }); g.pt([-4.4, 0, 0], 'd', 5); g.tx([-4.4, 0.35, 0], 'behind: lower', 'd', { size: 11 });
    },
    polar(g, S) {
      const P = S.P, th = rad(P.th), t = S.t, k = TAU / 1.1, w = TAU * 0.6, A = 0.6, Z0 = -3.4, Z1 = -1.1, Z2 = 1.1, Z3 = 3.4;
      /* a filter: a ring with lines along the direction it lets the field through */
      const frame = (z, ang, col) => { const R = 0.95, ax = [Math.sin(ang), Math.cos(ang), 0], pp = [Math.cos(ang), -Math.sin(ang), 0]; g.ring([0, 0, z], [0, 0, 1], R, 'g', { a: 0.6 }, 60); for (let q = -0.76; q <= 0.77; q += 0.19) { const h = Math.sqrt(Math.max(0, R * R - q * q)), c0 = add([0, 0, z], scl(pp, q)); g.l(sub(c0, scl(ax, h)), add(c0, scl(ax, h)), col, { a: 0.35 }); } };
      /* unpolarised light: the field points every which way */
      const rng = FX.rng(7);
      for (let z = Z0; z < Z1; z += 0.28) { const a0 = rng() * PI + t * 1.7 * (rng() - 0.5); const e = A * Math.sin(k * z - w * t); g.l([0, 0, z], [e * Math.sin(a0), e * Math.cos(a0), z], 'g', { a: 0.6 }); }
      frame(Z1, 0, 'a'); g.tx([0, 1.25, Z1], 'polarising filter', 'a', { size: 11 });
      /* polarised: one plane */
      g.cv((z) => [0, A * Math.sin(k * z - w * t), z], Z1, Z2, 90, 'a', { w: 1.6 });
      for (let z = Z1; z <= Z2; z += 0.2) g.l([0, 0, z], [0, A * Math.sin(k * z - w * t), z], 'a', { a: 0.35 });
      frame(Z2, th, 'c'); g.tx([0, 1.25, Z2], 'second filter', 'c', { size: 11 });
      /* through the second filter: the part of the field along its axis, A cos θ */
      const A2 = A * Math.cos(th), dir = [Math.sin(th), Math.cos(th), 0];
      g.cv((z) => add([0, 0, z], scl(dir, A2 * Math.sin(k * z - w * t))), Z2, Z3, 90, 'c', { w: 1.6 });
      for (let z = Z2; z <= Z3; z += 0.2) g.l([0, 0, z], add([0, 0, z], scl(dir, A2 * Math.sin(k * z - w * t))), 'c', { a: 0.35 });
      g.l([0, 0, Z0 - 0.2], [0, 0, Z3 + 0.3], 'g', { a: 0.3, d: 1 });
    }
  };
  const WR = {
    trans(S) { const P = S.P, v = P.f * P.lam; return `${I('v')} = ${I('f')}λ = ${N(P.f, 2)} × ${N(P.lam, 2)} = ${N(v, 2)} m/s · period ${I('T')} = 1/${I('f')} = ${N(1 / P.f, 2)} s · the marked particle only moves up and down: the wave carries energy, not the string${S.o.al ? ` · intensity ∝ amplitude²: at ${N(P.A, 2)} m it is ${N((P.A / 0.5) ** 2, 2)} × what it is at 0.5 m` : ''}`; },
    long(S) { const P = S.P; if (S.o.sound) { const lam = 340 / P.f; return `Sound in air: ${I('v')} ≈ 340 m/s, so λ = ${I('v')}/${I('f')} = 340 ÷ ${N(P.f, 0)} = ${N(lam, 2)} m · higher frequency, higher pitch; bigger amplitude, louder · the air only moves back and forth: compressions (C) and rarefactions (R) travel`; } return `Longitudinal: the slices move back and forth along the direction the wave travels · ${I('v')} = ${I('f')}λ = ${N(P.f * P.lam, 2)} m/s · C: compression (high pressure), R: rarefaction (low pressure)`; },
    gap(S) { const P = S.P, r = P.lam / P.a; return `λ = ${N(P.lam, 2)} cm, gap ${N(P.a, 2)} cm, λ ÷ gap = ${N(r, 2)} · ${r >= 1 ? 'the gap is no wider than a wavelength: the waves spread out in semicircles' : r > 0.4 ? `the gap is near the wavelength: the waves spread a lot (first dark direction at ${N(deg(Math.asin(r)), 0)}° from straight on, where gap × sin θ = λ)` : `the gap is many wavelengths wide: the waves go through almost straight, spreading only ${N(deg(Math.asin(r)), 0)}° to the first dark direction`} · the wavelength does not change`; },
    stand(S) {
      const P = S.P, n = P.n, L = P.L, v = P.v;
      if (P.md === 'string') return `Fixed at both ends: λ = 2${I('L')}/${I('n')} = ${N((2 * L) / n, 3)} m, ${I('f')} = ${I('v')}/λ = ${N((n * v) / (2 * L), 1)} Hz · ${n + 1} nodes, ${n} antinodes · nodes are λ/2 = ${N(L / n, 3)} m apart`;
      if (P.md === 'closed') { const m = 2 * n - 1; return `Closed at one end: a node at the closed end, an antinode at the open end, so only odd harmonics: λ = 4${I('L')}/${m} = ${N((4 * L) / m, 3)} m, ${I('f')} = ${N((m * v) / (4 * L), 1)} Hz (harmonic ${m})`; }
      return `Open at both ends: antinodes at both ends, λ = 2${I('L')}/${I('n')} = ${N((2 * L) / n, 3)} m, ${I('f')} = ${N((n * v) / (2 * L), 1)} Hz`;
    },
    interf(S) { const P = S.P, De = Math.abs(S.mem.De || 0), q = De / P.lam, near = Math.round(q * 2) / 2, bright = Math.abs(q - Math.round(q)) < 0.12, dark = Math.abs(q - Math.round(q) - 0.5) < 0.12 || Math.abs(q - Math.round(q) + 0.5) < 0.12; return `At P: path difference S₁P − S₂P = ${N(De, 2)} cm = ${N(q, 2)}λ · ${bright ? `a whole number of wavelengths: the waves arrive in step, a maximum` : dark ? 'an odd number of half wavelengths: they arrive half a cycle apart and cancel, a minimum' : `between a maximum (${N(Math.round(q), 0)}λ) and a minimum`} · dashed red lines: always cancel · with light and D ≫ ${I('a')}, the fringes are ${I('x')} = λ${I('D')}/${I('a')} apart`; },
    doppler(S) { const P = S.P, v = 340; if (P.vs >= v) return 'The source is as fast as the sound: the crests pile up into a shock wave.'; return `Ahead: ${I('f')}₀ = ${I('f')}${I('v')}/(${I('v')} − ${I('v')}ₛ) = ${N(P.f, 0)} × 340/(340 − ${N(P.vs, 0)}) = ${N((P.f * v) / (v - P.vs), 0)} Hz · behind: ${I('f')}${I('v')}/(${I('v')} + ${I('v')}ₛ) = ${N((P.f * v) / (v + P.vs), 0)} Hz · the crests are squeezed ahead and stretched behind; the source itself never changes`; },
    polar(S) { const P = S.P, c = Math.cos(rad(P.th)); return `Malus’s law: ${I('I')} = ${I('I')}₀ cos²θ = ${N(P.I0, 0)} × cos²${N(P.th, 0)}° = ${N(P.I0 * c * c, 1)} W/m² · amplitude × cos θ, so intensity × cos²θ · crossed at 90°: nothing gets through · only transverse waves can be polarised`; }
  };

  /* ================= rays ================= */
  FX.def('ray', {
    p(sc) {
      return {
        mirror: [['d', 'object in front of the mirror', 0.5, 3, 0.05, 1.8, 'm'], ['ey', 'your eye: height', -1.6, 1.6, 0.05, -0.9, 'm']],
        refract: [['i', 'angle of incidence', 0, 89, 1, 40, '°'], ['n', 'refractive index of the glass', 1.1, 2.5, 0.01, 1.5]],
        lens: [['u', 'object distance', 2, 40, 0.5, 18, 'cm'], ['f', 'focal length', 4, 15, 0.5, 8, 'cm']],
        prism: [['i', 'angle of incidence', 25, 75, 1, 50, '°']]
      }[(sc.o || {}).m] || [];
    },
    ch(sc) {
      const m = (sc.o || {}).m;
      if (m === 'refract') return [['dir', 'Light going', [['in', 'from air into glass'], ['out', 'from glass out into air']], 'out']];
      if (m === 'lens') return [['ty', 'Lens', [['conv', 'converging'], ['div', 'diverging']], 'conv']];
      if (m === 'prism') return [['fl', 'Filter after the prism', [['none', 'none'], ['red', 'red'], ['green', 'green'], ['blue', 'blue']], 'none']];
      return [];
    },
    view: (sc) => ({ mirror: { yaw: 0.35, pitch: 0.2, r: 3.8 }, refract: { yaw: 0.35, pitch: 0.18, r: 3.6 }, lens: { yaw: 0.25, pitch: 0.18, r: 4.4 }, prism: { yaw: 0.3, pitch: 0.2, r: 4 } }[(sc.o || {}).m] || {}),
    build(g, S) { RY[S.o.m](g, S); },
    read(S) { return RR[S.o.m](S); }
  });
  const arc = (g, c, r, a0, a1, col, o) => g.cv((t) => [c[0] + r * Math.cos(t), c[1] + r * Math.sin(t), c[2] || 0], a0, a1, 24, col, o);
  /* refraction of unit direction d at a surface with unit normal nrm (pointing back towards the incoming light); eta = n1/n2 */
  const refr = (d, nrm, eta) => { const ci = -dot(nrm, d), s2 = eta * eta * (1 - ci * ci); if (s2 > 1) return null; return norm(add(scl(d, eta), scl(nrm, eta * ci - Math.sqrt(1 - s2)))); };
  const refl = (d, nrm) => sub(d, scl(nrm, 2 * dot(d, nrm)));
  const RY = {
    mirror(g, S) {
      const P = S.P, O = [-P.d, 0.7, 0], Im = [P.d, 0.7, 0], E = [-2.8, P.ey, 0];
      g.box([0, -1.8, -0.7], [0.07, 1.8, 0.7], 'g', { a: 0.8 }); g.face([[0, -1.8, -0.7], [0, 1.8, -0.7], [0, 1.8, 0.7], [0, -1.8, 0.7]], 'a', 0.1);
      for (let y = -1.7; y <= 1.7; y += 0.2) g.l([0.07, y, -0.7], [0.2, y - 0.12, -0.7], 'g', { a: 0.4 });
      /* the object and its image, as far behind as it is in front */
      g.ar([O[0], -0.3, 0], O, 'c', { w: 1.6 }); g.ar([Im[0], -0.3, 0], Im, 'c', { d: 1, a: 0.7 }); g.tx([O[0], 1.0, 0], 'object', 'c', { size: 11 }); g.tx([Im[0], 1.0, 0], 'image', 'c', { size: 11 });
      g.l([O[0], -0.75, 0], [0, -0.75, 0], 'g', { a: 0.5 }); g.l([0, -0.75, 0], [Im[0], -0.75, 0], 'g', { a: 0.5, d: 1 });
      /* two rays to the eye: each seems to come from the image */
      [-0.12, 0.12].forEach((dy, j) => {
        const e = [E[0], E[1] + dy, 0], tt = (0 - Im[0]) / (e[0] - Im[0]), M = [0, Im[1] + (e[1] - Im[1]) * tt, 0];
        g.l(O, M, 'a', { w: 1.4 }); g.l(M, e, 'a', { w: 1.4 }); g.l(M, Im, 'a', { d: 1, a: 0.5 });
        if (!j) {
          g.l([-0.9, M[1], 0], [0.6, M[1], 0], 'g', { d: 1, a: 0.6 });
          const ai = (Math.atan2(O[1] - M[1], O[0] - M[0]) + TAU) % TAU, ar = (Math.atan2(e[1] - M[1], e[0] - M[0]) + TAU) % TAU;
          arc(g, M, 0.42, Math.min(ai, PI), Math.max(ai, PI), 'b', {}); arc(g, M, 0.52, Math.min(ar, PI), Math.max(ar, PI), 'd', {});
          S.mem.i = deg(Math.abs(PI - ai)); S.mem.r = deg(Math.abs(PI - ar));
        }
      });
      g.pt(E, 'ink', 4); g.tx([E[0] - 0.25, E[1], 0], 'eye', 'ink', { size: 11, al: 'r' });
    },
    refract(g, S) {
      const P = S.P, i = rad(P.i), n = P.n, out = P.dir === 'out', O = [0, 0, 0];
      /* the glass below the surface */
      g.box([-3.2, -2.2, -0.8], [3.2, 0, 0.8], 'g', { a: 0.35 }); g.face([[-3.2, 0, -0.8], [3.2, 0, -0.8], [3.2, 0, 0.8], [-3.2, 0, 0.8]], 'a', 0.06); g.face([[-3.2, -2.2, 0.8], [3.2, -2.2, 0.8], [3.2, 0, 0.8], [-3.2, 0, 0.8]], 'a', 0.05);
      g.tx([2.6, 0.35, 0.8], 'air', 'g', { size: 11 }); g.tx([2.6, -0.35, 0.8], `glass, n = ${N(n, 2)}`, 'g', { size: 11 });
      g.l([0, -2.2, 0], [0, 2.2, 0], 'g', { d: 1, a: 0.6 }); g.tx([0.12, 2.3, 0], 'normal', 'g', { size: 10, al: 'l' });
      const R = 2.3, inc = out ? [-R * Math.sin(i), -R * Math.cos(i), 0] : [-R * Math.sin(i), R * Math.cos(i), 0];
      const d = norm(scl(inc, -1)), nrm = out ? [0, -1, 0] : [0, 1, 0], eta = out ? n : 1 / n;
      g.l(inc, O, 'c', { w: 2 }); g.ar(scl(inc, 0.55), scl(inc, 0.45), 'c', { h: 0.2 });
      const t = refr(d, nrm, eta), r = refl(d, nrm);
      if (t) { g.l(O, scl(t, R), 'c', { w: 2 }); g.l(O, scl(r, R * 0.8), 'c', { a: 0.25 }); S.mem.r = deg(Math.asin(Math.min(1, Math.abs(t[0])))); S.mem.tir = false; }
      else { g.l(O, scl(r, R), 'c', { w: 2 }); S.mem.tir = true; }
      /* the angles, measured from the normal */
      const ia = out ? -PI / 2 - i : PI / 2 + i, n0 = out ? -PI / 2 : PI / 2;
      arc(g, O, 0.55, Math.min(ia, n0), Math.max(ia, n0), 'b', {}); g.tx([0.8 * Math.cos((ia + n0) / 2), 0.8 * Math.sin((ia + n0) / 2), 0], 'i', 'b', { it: 1 });
      if (t) { const rr = Math.asin(Math.min(1, Math.abs(t[0]))), ra = out ? PI / 2 - rr : -PI / 2 + rr, m0 = -n0; arc(g, O, 0.62, Math.min(ra, m0), Math.max(ra, m0), 'd', {}); g.tx([0.88 * Math.cos((ra + m0) / 2), 0.88 * Math.sin((ra + m0) / 2), 0], 'r', 'd', { it: 1 }); }
      if (out && n > 1) { const c = Math.asin(1 / n); g.l(O, [-2 * Math.sin(c), -2 * Math.cos(c), 0], 'e', { d: 1, a: 0.5 }); g.tx([-2.15 * Math.sin(c), -2.15 * Math.cos(c), 0], `critical ${N(deg(c), 1)}°`, 'e', { size: 10, al: 'r' }); }
    },
    lens(g, S) {
      const P = S.P, conv = P.ty === 'conv', f = conv ? P.f : -P.f, u = P.u, s = 1.25 / P.f, x0 = 0.5, h0 = 0.8, X = (cm) => x0 + cm * s;
      const v = 1 / (1 / f - 1 / u), hi = (-h0 * v) / u, real = v > 0;
      S.mem.v = v; S.mem.m = -v / u;
      g.l([X(-u) - 0.6, 0, 0], [x0 + 4.4, 0, 0], 'g', { a: 0.5 });
      /* the lens, as a solid of revolution */
      const H = 1.5, bulge = conv ? 0.22 : -0.16;
      for (let k = 0; k < 6; k++) { const ph = (k * PI) / 6, cz = Math.cos(ph), sz = Math.sin(ph); g.cv((y) => { const w = conv ? bulge * (1 - (y / H) ** 2) + 0.03 : 0.05 - bulge * (y / H) ** 2; return [x0 + w, y * cz, y * sz]; }, -H, H, 30, 'a', { a: 0.35 }); g.cv((y) => { const w = conv ? bulge * (1 - (y / H) ** 2) + 0.03 : 0.05 - bulge * (y / H) ** 2; return [x0 - w, y * cz, y * sz]; }, -H, H, 30, 'a', { a: 0.35 }); }
      g.ring([x0, 0, 0], [1, 0, 0], H, 'a', { a: 0.5 }, 48);
      [1, -1].forEach((sg) => { g.pt([X(sg * Math.abs(f)), 0, 0], 'e', 3.5); g.tx([X(sg * Math.abs(f)), -0.25, 0], 'F', 'e', { size: 11 }); g.pt([X(sg * 2 * Math.abs(f)), 0, 0], 'g', 2.5); g.tx([X(sg * 2 * Math.abs(f)), -0.25, 0], '2F', 'g', { size: 10 }); });
      const ob = [X(-u), h0, 0]; g.ar([X(-u), 0, 0], ob, 'c', { w: 1.7 }); g.tx([X(-u), -0.3, 0], 'object', 'c', { size: 11 });
      const ix = X(v), im = [ix, hi, 0], far = x0 + 4.4, lim = (p) => Math.abs(p[0]) < 6 && Math.abs(p[1]) < 3;
      /* ray 1: parallel to the axis, then through (or away from) the far focus; ray 2: straight through the centre */
      const L1 = [x0, h0, 0], L2 = [x0, 0, 0];
      g.l(ob, L1, 'b', { w: 1.3 }); g.l(ob, L2, 'd', { w: 1.3 });
      const ext = (a, b, to) => { const d = sub(b, a); const k = (to - a[0]) / (d[0] || 1e-9); return add(a, scl(d, k)); };
      const F2 = [X(f), 0, 0];
      const r1 = conv ? ext(L1, F2, far) : ext([X(f), 0, 0], L1, far); g.l(L1, r1, 'b', { w: 1.3 });
      const r2 = ext(ob, L2, far); g.l(L2, r2, 'd', { w: 1.3 });
      if (Math.abs(v) < 60) {
        if (real && lim(im)) { g.ar([ix, 0, 0], im, 'c', { w: 1.7 }); g.tx([ix, hi < 0 ? hi - 0.25 : hi + 0.25, 0], 'image (real)', 'c', { size: 11 }); }
        else if (!real && lim(im)) { g.ar([ix, 0, 0], im, 'c', { d: 1, a: 0.8 }); g.tx([ix, hi + 0.25, 0], 'image (virtual)', 'c', { size: 11 }); g.l(L1, im, 'b', { d: 1, a: 0.45 }); g.l(L2, im, 'd', { d: 1, a: 0.45 }); }
      }
      g.pt([X(-u) - 0.0, 0, 0], 'c', 2.5);
    },
    prism(g, S) {
      const P = S.P, A = [0, 1.5, 0], B = [-1.3, -0.75, 0], Cc = [1.3, -0.75, 0], dz = 0.7;
      [[A, B], [B, Cc], [Cc, A]].forEach(([p, q]) => { g.l(add(p, [0, 0, -dz]), add(q, [0, 0, -dz]), 'g', { a: 0.7 }); g.l(add(p, [0, 0, dz]), add(q, [0, 0, dz]), 'g', { a: 0.7 }); });
      [A, B, Cc].forEach((p) => g.l(add(p, [0, 0, -dz]), add(p, [0, 0, dz]), 'g', { a: 0.7 })); g.face([add(A, [0, 0, dz]), add(B, [0, 0, dz]), add(Cc, [0, 0, dz])], 'a', 0.07);
      /* where the white ray meets the left face, and its direction: angle i to that face's normal */
      const H = [lerp(B[0], A[0], 0.45), lerp(B[1], A[1], 0.45), 0], fd = norm(sub(A, B)), nOut = [-fd[1], fd[0], 0];   // outward normal of face AB (points left and up)
      const i = rad(P.i), nIn = scl(nOut, -1), d0 = norm(add(scl(nIn, Math.cos(i)), scl(fd, Math.sin(i))));
      const start = sub(H, scl(d0, 2.6)); g.l(start, H, 'ink', { w: 2.2 }); g.tx(add(start, [0, 0.22, 0]), 'white light', 'ink', { size: 11 });
      const faces = [[A, Cc], [B, Cc]], hit = (p, d) => { let best = null; faces.forEach(([a, b]) => { const e = sub(b, a), den = d[0] * -e[1] + d[1] * e[0]; if (Math.abs(den) < 1e-9) return; const w = sub(a, p), tt = (w[0] * -e[1] + w[1] * e[0]) / den, ss = (w[0] * -d[1] + w[1] * d[0]) / den; if (tt > 1e-6 && ss >= 0 && ss <= 1 && (!best || tt < best.t)) best = { t: tt, a, b }; }); return best; };
      const fl = P.fl, pass = (name) => fl === 'none' || (fl === 'red' && name === 'red') || (fl === 'green' && name === 'green') || (fl === 'blue' && (name === 'blue' || name === 'indigo'));
      const devs = [];
      SPEC.forEach(([col, nm, name]) => {
        const lm = nm / 1000, n = 1.5046 + 0.0042 / (lm * lm), nv = 1.517 + 4 * (n - 1.517);   // crown glass (Cauchy), with the spread drawn four times larger
        const d1 = refr(d0, nOut, 1 / nv); if (!d1) return;
        const hh = hit(H, d1); if (!hh) return; const Q = add(H, scl(d1, hh.t)); g.l(H, Q, col, { a: 0.85 });
        const e = norm(sub(hh.b, hh.a)), no = [e[1], -e[0], 0], nO = dot(no, d1) > 0 ? scl(no, -1) : no;
        const d2 = refr(d1, nO, nv); if (!d2) return;
        const end = add(Q, scl(d2, 3)); const fx = 2.6, tF = (fx - Q[0]) / (d2[0] || 1e-9), atF = tF > 0 && tF < 3 ? add(Q, scl(d2, tF)) : end;
        if (fl !== 'none') { g.l(Q, atF, col, { w: 1.4 }); if (pass(name)) g.l(atF, end, col, { w: 1.6 }); }
        else g.l(Q, end, col, { w: 1.6 });
        devs.push(deg(Math.acos(clamp(dot(d0, d2), -1, 1))));
      });
      if (fl !== 'none') { const fc = { red: '#ff4b4b', green: '#5fdc6a', blue: '#4aa8ff' }[fl]; g.face([[2.6, -2.2, -0.6], [2.6, 1.2, -0.6], [2.6, 1.2, 0.6], [2.6, -2.2, 0.6]], fc, 0.18); g.tx([2.6, 1.45, 0], `${fl} filter`, fc, { size: 11 }); }
      S.mem.devs = devs;
    }
  };
  const RR = {
    mirror(S) { const P = S.P; return `Angle of incidence = angle of reflection, both measured from the normal · the image is ${N(P.d, 2)} m behind the mirror, as far as the object is in front · upright, the same size and virtual: the rays only seem to come from it (dashed)`; },
    refract(S) {
      const P = S.P, n = P.n, c = deg(Math.asin(1 / n));
      if (P.dir === 'in') return `${I('n')} = sin ${I('i')} / sin ${I('r')}: sin ${I('r')} = sin ${N(P.i, 0)}° ÷ ${N(n, 2)}, so ${I('r')} = ${N(S.mem.r, 1)}° · slower in glass, so the ray bends towards the normal · a little light is always reflected (faint)`;
      if (S.mem.tir) return `${I('i')} = ${N(P.i, 0)}° is more than the critical angle ${N(c, 1)}° (sin ${I('c')} = 1/${I('n')}): total internal reflection, no light leaves the glass · this is how an optical fibre keeps light inside`;
      return `Leaving the glass: sin ${I('r')} = ${I('n')} sin ${I('i')} = ${N(n * Math.sin(rad(P.i)), 3)}, ${I('r')} = ${N(S.mem.r, 1)}°, bent away from the normal · critical angle ${I('c')} = sin⁻¹(1/${N(n, 2)}) = ${N(c, 1)}°: past it, all the light reflects`;
    },
    lens(S) {
      const P = S.P, v = S.mem.v, m = S.mem.m, conv = P.ty === 'conv';
      if (!conv) return `Diverging lens: the rays spread out as if from a point on the same side as the object · image ${N(Math.abs(v), 1)} cm from the lens, on the object’s side: virtual, upright and smaller (× ${N(Math.abs(m), 2)})`;
      if (Math.abs(P.u - P.f) < 0.26) return 'The object is at the focal point: the rays leave parallel and no image forms (it is “at infinity”).';
      if (v < 0) return `Closer than the focal point: the rays leave spreading out, so there is no real image · they seem to come from a virtual image ${N(-v, 1)} cm behind the lens, upright and magnified × ${N(Math.abs(m), 2)}: a magnifying glass`;
      return `Image ${N(v, 1)} cm from the lens (1/${I('f')} = 1/${I('u')} + 1/${I('v')}): real, inverted, ${Math.abs(m) > 1.02 ? `magnified × ${N(Math.abs(m), 2)}` : Math.abs(m) < 0.98 ? `diminished × ${N(Math.abs(m), 2)}` : 'the same size'} · ${P.u > 2 * P.f + 0.2 ? 'object beyond 2F: like a camera or the eye' : P.u > 2 * P.f - 0.2 ? 'object at 2F: image at 2F, same size' : 'object between F and 2F: like a projector'}`;
    },
    prism(S) { const P = S.P, d = S.mem.devs || []; return `Each colour has its own speed in glass, so its own refractive index: violet bends most, red least (dispersion; the spread is drawn four times larger than real glass) · ${P.fl === 'none' ? 'white light is a mixture of all these colours' : `a ${P.fl} filter lets ${P.fl === 'blue' ? 'blue (and some indigo)' : P.fl} through and absorbs the rest: filters take colours away, they never add them`}`; }
  };

  /* ================= the electromagnetic spectrum ================= */
  const BANDS = [[-13, -11, 'γ rays', 'killing cancer cells, sterilising food and equipment', 'cell damage, cancer'], [-11, -8, 'X-rays', 'seeing bones, security scanners', 'cancer, from ionisation'], [-8, -6.4, 'ultraviolet', 'detecting forged notes, sterilising water', 'sunburn, skin cancer, eye damage'], [-6.4, -6.15, 'visible light', 'seeing, photography, optical fibres', 'blinding by very bright light'], [-6.15, -3, 'infrared', 'remote controls, thermal imaging, cooking', 'skin burns'], [-3, -1, 'microwaves', 'satellite and mobile phones, cooking', 'heating of the body’s tissue'], [-1, 4, 'radio waves', 'radio and television, Bluetooth', 'little known at normal power']];
  FX.def('spectrum', {
    p: [['L', 'wavelength (log₁₀ of metres)', -12.5, 3.5, 0.05, -6.3]],
    anim: true,
    view: { yaw: 0.2, pitch: 0.25, r: 4.4 },
    build(g, S) {
      const P = S.P, X0 = -4.2, X1 = 4.2, Xof = (L) => lerp(X1, X0, (L + 13) / 17), t = S.t;
      /* the bands, long waves on the left */
      BANDS.forEach(([a, b, name], j) => { const xa = Xof(b), xb = Xof(a), col = j % 2 ? 'a' : 'b'; g.face([[xa, -0.9, 0], [xb, -0.9, 0], [xb, -0.5, 0], [xa, -0.5, 0]], col, 0.12); g.l([xa, -0.9, 0], [xa, -0.5, 0], 'g', { a: 0.6 }); g.l([(xa + xb) / 2, -0.92, 0], [(xa + xb) / 2, j % 2 ? -1.32 : -1.08, 0], 'g', { a: 0.35 }); g.tx([(xa + xb) / 2, j % 2 ? -1.47 : -1.22, 0], name === 'visible light' ? 'visible' : name, 'ink', { size: 10 }); });
      /* the rainbow inside the visible band */
      const v0 = Xof(-6.15), v1 = Xof(-6.4); SPEC.forEach(([col], k) => { const xa = lerp(v0, v1, k / 7), xb = lerp(v0, v1, (k + 1) / 7); g.face([[xa, -0.9, 0.01], [xb, -0.9, 0.01], [xb, -0.5, 0.01], [xa, -0.5, 0.01]], col, 0.7); });
      /* a wave whose wavelength shrinks towards the γ end (the shape is a picture: real wavelengths span 17 powers of ten) */
      const ph = (x) => 0.9 * Math.exp(0.42 * (x - X0)) / 0.42;
      g.cv((x) => [x, 0.35 + 0.32 * Math.sin(ph(x) - t * 2.4), 0], X0, X1, 900, 'a', { w: 1.3 });
      const x = Xof(P.L); g.l([x, -1.35, 0], [x, 1.05, 0], 'c', { w: 1.5 }); g.pt([x, 1.05, 0], 'c', 5);
      g.tx([X0, 1.4, 0], '← longer wavelength', 'g', { size: 10, al: 'l' }); g.tx([X1, 1.4, 0], 'higher frequency →', 'g', { size: 10, al: 'r' });
    },
    read(S) {
      const lam = Math.pow(10, S.P.L), f = C / lam, E = (H * f) / EV, b = BANDS.find(([a, bb]) => S.P.L >= a && S.P.L < bb) || BANDS[BANDS.length - 1];
      const vis = b[2] === 'visible light' ? ` (${N(lam * 1e9, 0)} nm, ${(SPEC.find((s) => lam * 1e9 >= s[1] - 30) || SPEC[6])[2]})` : '';
      return `<b>${b[2]}</b>${vis} · λ = ${SF(lam, 3)} m, ${I('f')} = ${I('c')}/λ = ${SF(f, 3)} Hz · photon energy ${I('hf')} = ${SF(E, 3)} eV · used for ${b[3]} · danger: ${b[4]} · all travel at 3.0 × 10⁸ m/s in a vacuum`;
    }
  });
})();
