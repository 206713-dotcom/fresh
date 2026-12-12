/* Twistor — Explore scenes: circuits, fields and electromagnetism (kinds circ, field, emi, iv, mains, cap).
   A circuit is drawn as a landscape: the height of a wire is its electric potential. The cell lifts the charge,
   components let it down, and the moving dots are the (conventional) current, faster where the current is larger. */
(function () {
  'use strict';
  const FX = window.FreshExplore, { add, sub, scl, dot, cross, len, norm } = FX.v, { clamp, lerp, PI, TAU } = FX.m, N = FX.n, SF = FX.sf, I = (s) => `<i>${s}</i>`;
  const rad = (d) => (d * PI) / 180;
  const MU0 = 4 * PI * 1e-7, KE = 8.99e9, QE = 1.6e-19, ME = 9.11e-31, MP = 1.67e-27;
  /* a path through points: its length, and the point at distance s along it */
  const path = (pts) => { const seg = []; let L = 0; for (let i = 1; i < pts.length; i++) { const l = len(sub(pts[i], pts[i - 1])); seg.push([pts[i - 1], pts[i], L, l]); L += l; } return { L, at(s) { s = ((s % L) + L) % L; for (const [a, b, s0, l] of seg) if (s <= s0 + l + 1e-9) return add(a, scl(sub(b, a), l ? (s - s0) / l : 0)); return pts[pts.length - 1]; } }; };
  /* dots along a path, gap apart, moving at speed (world units a second) */
  const flow = (g, P, speed, t, gap, col = 'c', r = 2.6) => { const off = ((((t * speed) % gap) + gap) % gap); for (let s = off; s < P.L - 1e-6; s += gap) g.pt(P.at(s), col, r); };
  /* the parts of a landscape circuit */
  const zig = (g, a, b, col, o = {}) => { const d = sub(b, a), L = len(d), u = scl(d, 1 / L), side = norm(cross(u, [0, 1, 0])), n = 7, w = 0.11; const pts = [a, add(a, scl(d, 0.12))]; for (let k = 0; k < n; k++) pts.push(add(add(a, scl(d, 0.12 + (0.76 * (k + 0.5)) / n)), scl(side, (k % 2 ? -1 : 1) * w))); pts.push(add(a, scl(d, 0.88)), b); g.pl(pts, col, Object.assign({ w: 1.6 }, o)); };
  const lamp = (g, a, b, col, glow) => { const m = scl(add(a, b), 0.5), d = norm(sub(b, a)), side = norm(cross(d, [0, 1, 0])); g.l(a, sub(m, scl(d, 0.18)), col, { w: 1.5 }); g.l(add(m, scl(d, 0.18)), b, col, { w: 1.5 }); g.ring(m, side, 0.18, col, { w: 1.4 }, 28); const x1 = norm(add(d, [0, 1, 0])), x2 = norm(sub(d, [0, 1, 0])); g.l(sub(m, scl(x1, 0.13)), add(m, scl(x1, 0.13)), col); g.l(sub(m, scl(x2, 0.13)), add(m, scl(x2, 0.13)), col); if (glow > 0.02) g.pt(m, 'c', 3 + 9 * clamp(glow, 0, 1), { a: 0.25 + 0.5 * clamp(glow, 0, 1) }); };
  const cell = (g, a, b) => { g.l(a, b, 'c', { w: 2.2 }); const m = scl(add(a, b), 0.5), d = norm(sub(b, a)), side = norm(cross(d, [0, 1, 0])); g.l(add(sub(m, scl(d, 0.05)), scl(side, 0.22)), sub(sub(m, scl(d, 0.05)), scl(side, 0.22)), 'c', { w: 1.2 }); g.l(add(add(m, scl(d, 0.05)), scl(side, 0.12)), sub(add(m, scl(d, 0.05)), scl(side, 0.12)), 'c', { w: 2.6 }); g.tx(add(b, [0, 0.22, 0]), '+', 'c', { size: 14, bold: 1 }); };
  const posts = (g, pts) => pts.forEach((p) => { if (Math.abs(p[1]) > 0.02) g.l([p[0], 0, p[2]], p, 'g', { d: 1, a: 0.35 }); });
  const shadow = (g, pts) => g.pl(pts.map((p) => [p[0], 0, p[2]]), 'h', { a: 0.7 });
  const vlab = (g, p, v, al = 'c') => g.tx(add(p, [0, 0.2, 0]), `${N(v, 2)} V`, 'ink', { size: 11, al });

  /* ================= circuits ================= */
  FX.def('circ', {
    p(sc) {
      const o = sc.o || {};
      return {
        series: o.ks3 ? [['V', 'battery', 1.5, 12, 0.5, 6, 'V']] : [['V', 'e.m.f. of the cell', 1, 12, 0.5, 6, 'V'], ['R1', '<i>R</i>₁', 1, 20, 0.5, 4, 'Ω'], ['R2', '<i>R</i>₂', 1, 20, 0.5, 6, 'Ω']],
        parallel: [['V', 'e.m.f.', 1, 12, 0.5, 6, 'V'], ['R1', '<i>R</i>₁', 1, 20, 0.5, 4, 'Ω'], ['R2', '<i>R</i>₂', 1, 20, 0.5, 12, 'Ω']],
        divider: [['V', 'supply', 1, 12, 0.5, 9, 'V'], ['R1', '<i>R</i>₁', 0.5, 50, 0.5, 10, 'kΩ'], ['R2', '<i>R</i>₂ (fixed)', 0.5, 50, 0.5, 5, 'kΩ'], ['lux', 'light on the LDR', 0, 1, 0.01, 0.5], ['T', 'temperature of the thermistor', 0, 100, 1, 25, '°C']],
        internal: [['E', 'e.m.f. <i>E</i>', 1, 12, 0.1, 9, 'V'], ['r', 'internal resistance <i>r</i>', 0, 5, 0.1, 1.5, 'Ω'], ['R', 'external <i>R</i>', 0.2, 20, 0.1, 4.5, 'Ω']],
        drift: [['I', 'current', 0.1, 10, 0.1, 2, 'A'], ['A', 'cross-section', 0.2, 4, 0.1, 1, 'mm²'], ['n', 'charge carriers per m³ (× 10²⁸)', 0.5, 12, 0.1, 8.5]],
        wire: [['L', 'length', 0.1, 2, 0.05, 1, 'm'], ['d', 'diameter', 0.1, 1.2, 0.02, 0.5, 'mm']],
        power: [['P', 'power of the appliance', 10, 3000, 10, 2000, 'W'], ['h', 'hours a day', 0.1, 24, 0.1, 1.5, 'h'], ['c', 'price per kWh', 5, 60, 1, 30, '¢']]
      }[o.m] || [];
    },
    ch(sc) {
      const o = sc.o || {};
      if (o.m === 'series' && o.ks3) return [['nb', 'Bulbs in the loop', [[1, 'one'], [2, 'two'], [3, 'three']], 2]];
      if (o.m === 'parallel' && o.both) return [['ty', 'Connected', [['par', 'in parallel'], ['ser', 'in series']], 'par']];
      if (o.m === 'divider') return [['ty', '<i>R</i>₂ is', [['fix', 'a fixed resistor'], ['ldr', 'an LDR'], ['th', 'a thermistor']], 'fix']];
      if (o.m === 'wire') return [['mat', 'Material', [['cu', 'copper'], ['al', 'aluminium'], ['con', 'constantan'], ['ni', 'nichrome']], 'con']];
      return [];
    },
    vis(S) { const m = S.o.m; if (m === 'divider') return ['V', 'R1'].concat(S.P.ty === 'fix' ? ['R2'] : S.P.ty === 'ldr' ? ['lux'] : ['T']); if (m === 'parallel') return ['V', 'R1', 'R2']; return Object.keys(S.P); },
    anim: true,
    view: (sc) => ({ drift: { yaw: 0.45, pitch: 0.3, r: 3.6 }, wire: { yaw: 0.4, pitch: 0.35, r: 3.6 } }[(sc.o || {}).m] || { yaw: 0.62, pitch: 0.55, r: 4, at: [0, 0.7, 0] }),
    build(g, S) { CI[S.o.m](g, S); },
    read(S) { return CR[S.o.m](S); }
  });
  const hs = (V) => 0.22 * V;   // height of a potential in the picture
  const spd = (I) => clamp(0.35 + 0.55 * I, 0.25, 2.6);
  const RHO = { cu: [1.7e-8, 'copper'], al: [2.8e-8, 'aluminium'], con: [4.9e-7, 'constantan'], ni: [1.1e-6, 'nichrome'] };
  const divR2 = (P) => (P.ty === 'ldr' ? 100 * Math.pow(10, -2 * P.lux) : P.ty === 'th' ? 10 * Math.exp(3950 * (1 / (P.T + 273) - 1 / 298)) : P.R2);
  const CI = {
    series(g, S) {
      const P = S.P, o = S.o, Rs = o.ks3 ? Array(+P.nb).fill(4) : [P.R1, P.R2], Rt = Rs.reduce((a, b) => a + b, 0), I0 = P.V / Rt, H = hs(P.V);
      S.mem.I = I0; S.mem.Rs = Rs;
      /* the loop: up the cell at the back left, then down through each component */
      const xL = -2.6, xR = 2.6, zB = -1.1, zF = 1.1;
      const pts = [[xL, 0, zF], [xL, H, zB]]; let v = P.V;
      const n = Rs.length, segs = [];
      const xs = n === 1 ? [[-0.6, 0.8]] : n === 2 ? [[-1.4, -0.1], [0.9, 2.1]] : [[-1.8, -0.9], [-0.4, 0.6], [1.2, 2.2]];
      pts.push([xs[0][0], H, zB]);
      Rs.forEach((R, k) => { const a = [xs[k][0], hs(v), zB]; v -= I0 * R; const b = [xs[k][1], hs(v), zB]; segs.push([a, b, R, I0 * R]); pts.push(b); if (k < n - 1) pts.push([xs[k + 1][0], hs(v), zB]); });
      pts.push([xR, 0, zB], [xR, 0, zF], [xL, 0, zF]);
      shadow(g, pts); posts(g, pts);
      cell(g, pts[0], pts[1]); g.tx([xL - 0.25, H / 2, 0], `${N(P.V, 1)} V`, 'c', { size: 12, al: 'r' });
      g.l(pts[1], pts[2], 'a', { w: 1.6 });
      segs.forEach(([a, b, R, dv], k) => { if (o.ks3) lamp(g, a, b, 'e', dv / 3); else zig(g, a, b, 'e'); g.tx(add(scl(add(a, b), 0.5), [0, 0.42, 0]), o.ks3 ? `${N(dv, 2)} V` : `${N(R, 1)} Ω: ${N(dv, 2)} V`, 'e', { size: 11 }); if (k < n - 1) g.l(b, [xs[k + 1][0], b[1], zB], 'a', { w: 1.6 }); });
      const last = segs[n - 1][1]; g.l(last, [xR, 0, zB], 'a', { w: 1.6 }); g.l([xR, 0, zB], [xR, 0, zF], 'a', { w: 1.6 }); g.l([xR, 0, zF], [xL, 0, zF], 'a', { w: 1.6 });
      vlab(g, pts[1], P.V, 'r'); g.tx([xL + 0.3, -0.25, zF], '0 V', 'g', { size: 11 });
      flow(g, path(pts), spd(I0), S.t, 0.32);
    },
    parallel(g, S) {
      const P = S.P, ser = P.ty === 'ser', H = hs(P.V), xL = -1.9, xR = 2.2, zc = 0, z1 = -1.3, z2 = 1.3;
      if (ser) { S.mem.I1 = S.mem.I2 = P.V / (P.R1 + P.R2); }
      else { S.mem.I1 = P.V / P.R1; S.mem.I2 = P.V / P.R2; }
      const I1 = S.mem.I1, I2 = S.mem.I2;
      if (ser) {
        /* the same two resistors one after the other, for comparison */
        const Vm = P.V - I1 * P.R1, a = [xL, H, z1], b = [0.2, hs(Vm), z1], c = [xR, hs(Vm), z1];
        const pts = [[xR, 0, zc], [xL, H, zc], [xL, H, z1], [-0.6, H, z1], b, [xR, hs(Vm), z1], [xR, hs(Vm), z2], [1, hs(Vm), z2], [-0.4, 0, z2], [xR, 0, z2], [xR, 0, zc]];
        shadow(g, pts); posts(g, pts); cell(g, pts[0], pts[1]);
        g.pl([pts[1], pts[2], pts[3]], 'a', { w: 1.6 }); zig(g, pts[3], b, 'e'); g.pl([b, pts[5], pts[6], pts[7]], 'a', { w: 1.6 }); zig(g, pts[7], pts[8], 'e'); g.pl([pts[8], pts[9], pts[10]], 'a', { w: 1.6 });
        g.tx(add(scl(add(pts[3], b), 0.5), [0, 0.4, 0]), `${N(P.R1, 1)} Ω: ${N(I1 * P.R1, 2)} V`, 'e', { size: 11 }); g.tx(add(scl(add(pts[7], pts[8]), 0.5), [0, 0.4, 0]), `${N(P.R2, 1)} Ω: ${N(I1 * P.R2, 2)} V`, 'e', { size: 11 });
        vlab(g, pts[1], P.V, 'r'); flow(g, path(pts), spd(I1), S.t, 0.32); return;
      }
      /* two loops share the cell and the rails: each branch gets the whole e.m.f. */
      const mk = (z) => [[xR, 0, zc], [xL, H, zc], [xL, H, z], [-0.7, H, z], [1.1, 0, z], [xR, 0, z], [xR, 0, zc]];
      const p1 = mk(z1), p2 = mk(z2);
      [p1, p2].forEach((p) => { shadow(g, p); posts(g, p); });
      cell(g, p1[0], p1[1]); g.tx([xL - 0.25, H / 2, zc], `${N(P.V, 1)} V`, 'c', { size: 12, al: 'r' });
      g.l([xL, H, z1], [xL, H, z2], 'a', { w: 1.6 }); g.l([xR, 0, z1], [xR, 0, z2], 'a', { w: 1.6 });
      [[p1, P.R1, I1], [p2, P.R2, I2]].forEach(([p, R, Ib]) => { g.l(p[2], p[3], 'a', { w: 1.6 }); zig(g, p[3], p[4], 'e'); g.l(p[4], p[5], 'a', { w: 1.6 }); g.tx(add(scl(add(p[3], p[4]), 0.5), [0, 0.42, 0]), `${N(R, 1)} Ω: ${N(Ib, 2)} A`, 'e', { size: 11 }); });
      vlab(g, [xL, H, z1], P.V, 'r');
      flow(g, path(p1), spd(I1), S.t, 0.34); flow(g, path(p2), spd(I2), S.t + 0.17, 0.34);
    },
    divider(g, S) {
      const P = S.P, R2 = divR2(P), R1 = P.R1, Iq = P.V / (R1 + R2), Vout = P.V * R2 / (R1 + R2), H = hs(P.V), xL = -2.6, xR = 2.4, zB = -1.1, zF = 1.1;
      S.mem.R2 = R2; S.mem.Vout = Vout;
      /* R1 lets the charge down from the supply to V_out, R2 the rest of the way to 0 V */
      const a = [-1.2, H, zB], b = [0.6, hs(Vout), zB], c = [xR, hs(Vout), zB], e = [xR, 0, zF], m2 = scl(add(c, e), 0.5);
      const pts = [[xL, 0, zF], [xL, H, zB], a, b, c, e, [xL, 0, zF]];
      shadow(g, pts); posts(g, pts); cell(g, pts[0], pts[1]); g.l(pts[1], a, 'a', { w: 1.6 }); zig(g, a, b, 'e'); g.pl([b, c], 'a', { w: 1.6 });
      zig(g, c, e, 'f');
      if (P.ty === 'ldr') { g.ring(m2, [1, 0, 0], 0.3, 'f', {}, 30); [0, 1].forEach((k) => g.ar(add(m2, [0.95, 0.75 - k * 0.25, -0.2]), add(m2, [0.38, 0.28 - k * 0.25, -0.05]), 'c', { a: 0.3 + P.lux * 0.7 })); }
      else if (P.ty === 'th') g.l(add(m2, [0, -0.35, -0.3]), add(m2, [0, 0.35, 0.3]), 'f', {});
      g.l(e, pts[0], 'a', { w: 1.6 });
      /* the voltmeter across R2 reads the height of its top above the bottom rail */
      g.l(c, add(c, [0.9, 0, 0]), 'd', { d: 1 }); g.l([xR + 0.9, 0, zB], [xR + 0.9, hs(Vout), zB], 'd', { w: 1.6 }); g.tx([xR + 1.05, hs(Vout) / 2, zB], `V_out = ${N(Vout, 2)} V`, 'd', { size: 12, al: 'l' });
      g.tx(add(scl(add(a, b), 0.5), [0, 0.4, 0]), `R₁ ${N(R1, 1)} kΩ`, 'e', { size: 11 }); g.tx(add(m2, [0.3, 0.5, 0]), `R₂ ${N(R2, R2 < 10 ? 2 : 1)} kΩ`, 'f', { size: 11, al: 'l' });
      vlab(g, pts[1], P.V, 'r'); flow(g, path(pts), spd(Iq * 6), S.t, 0.32);
    },
    internal(g, S) {
      const P = S.P, Ic = P.E / (P.R + P.r), Vt = P.E - Ic * P.r, xL = -2.6, xR = 2.5, zB = -1.1, zF = 1.1;
      S.mem.I = Ic; S.mem.Vt = Vt;
      /* inside the dashed box: the chemistry lifts by E, then the cell's own resistance lets down I r */
      const c0 = [xL, 0, zF], c1 = [xL, hs(P.E), 0], c2 = [xL, hs(Vt), zB], a = [-0.9, hs(Vt), zB], b = [1.3, 0, zB];
      const pts = [c0, c1, c2, a, b, [xR, 0, zB], [xR, 0, zF], c0];
      shadow(g, pts); posts(g, pts);
      g.box([xL - 0.35, -0.05, zB - 0.12], [xL + 0.35, hs(P.E) + 0.25, zF + 0.12], 'g', { d: 1, a: 0.5 }); g.tx([xL, hs(P.E) + 0.45, 0], 'the cell', 'g', { size: 11 });
      cell(g, c0, c1); zig(g, c1, c2, 'd'); g.tx(add(scl(add(c1, c2), 0.5), [0.55, 0.15, 0]), `r: ${N(Ic * P.r, 2)} V lost`, 'd', { size: 11, al: 'l' });
      g.l(c2, a, 'a', { w: 1.6 }); zig(g, a, b, 'e'); g.tx(add(scl(add(a, b), 0.5), [0, 0.4, 0]), `R = ${N(P.R, 1)} Ω`, 'e', { size: 11 });
      g.pl([b, [xR, 0, zB], [xR, 0, zF], c0], 'a', { w: 1.6 });
      g.tx(add(c1, [-0.3, 0.1, 0]), `E = ${N(P.E, 1)} V`, 'c', { size: 11, al: 'r' }); g.tx(add(c2, [-0.45, 0, 0]), `V = ${N(Vt, 2)} V`, 'ink', { size: 11, al: 'r' });
      flow(g, path(pts), spd(Ic), S.t, 0.32);
    },
    drift(g, S) {
      const P = S.P, A = P.A * 1e-6, n = P.n * 1e28, v = P.I / (n * A * QE), R = 0.35 + 0.42 * Math.sqrt(P.A), L = 6, t = S.t;
      S.mem.v = v;
      g.ring([-L / 2, 0, 0], [1, 0, 0], R, 'g', { a: 0.6 }, 48); g.ring([L / 2, 0, 0], [1, 0, 0], R, 'g', { a: 0.6 }, 48);
      [0, 1, 2, 3, 4, 5].forEach((k) => { const a = (k * PI) / 3; g.l([-L / 2, R * Math.cos(a), R * Math.sin(a)], [L / 2, R * Math.cos(a), R * Math.sin(a)], 'g', { a: 0.22 }); });
      /* the carriers: a random jiggle, and a slow drift along the wire (drawn much faster than it really is) */
      const rng = FX.rng(11), cnt = Math.round(20 + 7 * P.n * P.A), drift = clamp(v * 1e4 * 0.9, 0.05, 2.2);
      for (let i = 0; i < cnt; i++) { const x0 = rng() * L, r = R * Math.sqrt(rng()) * 0.9, a = rng() * TAU, ph = rng() * TAU, w = 3 + rng() * 3; const x = ((x0 - drift * t) % L + L) % L - L / 2; g.pt([x + 0.07 * Math.sin(w * t + ph), r * Math.cos(a) + 0.06 * Math.cos(w * 1.3 * t + ph), r * Math.sin(a)], 'a', 2.6); }
      g.ar([1.2, R + 0.45, 0], [2.6, R + 0.45, 0], 'c', {}); g.tx([1.9, R + 0.7, 0], `current ${N(P.I, 1)} A`, 'c', { size: 11 }); g.ar([-1.2, -R - 0.45, 0], [-2.6, -R - 0.45, 0], 'a', {}); g.tx([-1.9, -R - 0.7, 0], 'electrons drift this way', 'a', { size: 11 });
    },
    wire(g, S) {
      const P = S.P, [rho, name] = RHO[P.mat], A = PI * (P.d * 1e-3 / 2) ** 2, R = (rho * P.L) / A, L = 1.2 + 2.6 * P.L, r = 0.12 + 0.42 * P.d;
      S.mem.R = R; S.mem.A = A;
      const x0 = -L / 2, x1 = L / 2;
      for (let k = 0; k <= 8; k++) g.ring([lerp(x0, x1, k / 8), 0, 0], [1, 0, 0], r, 'c', { a: k % 8 ? 0.25 : 0.8 }, 36);
      [0, 1, 2, 3, 4, 5].forEach((k) => { const a = (k * PI) / 3; g.l([x0, r * Math.cos(a), r * Math.sin(a)], [x1, r * Math.cos(a), r * Math.sin(a)], 'c', { a: 0.5 }); });
      /* the potential falls steadily along a uniform wire */
      g.l([x0, r + 0.9, 0], [x1, r + 0.25, 0], 'e', { w: 1.5 }); g.tx([x0, r + 1.1, 0], 'potential along the wire (1.5 V across it)', 'e', { size: 10, al: 'l' });
      g.l([x0, -r - 0.35, 0], [x1, -r - 0.35, 0], 'g', {}); g.tx([0, -r - 0.6, 0], `L = ${N(P.L, 2)} m`, 'g', { size: 11 }); g.tx([x1 + 0.2, 0, 0], `d = ${N(P.d, 2)} mm`, 'g', { size: 11, al: 'l' });
      flow(g, path([[x0, 0, 0], [x1, 0, 0]]), clamp(0.3 + 1.5 / R, 0.2, 2.4), S.t, 0.35, 'c', 2.2);
    },
    power(g, S) {
      const P = S.P, Ic = P.P / 230, H = hs(6), xL = -2.4, xR = 2.4, zB = -1, zF = 1, t = S.t;
      S.mem.I = Ic;
      const pts = [[xL, 0, zF], [xL, H, zB], [-0.8, H, zB], [1.2, 0, zB], [xR, 0, zB], [xR, 0, zF], [xL, 0, zF]];
      shadow(g, pts); posts(g, pts); g.l(pts[0], pts[1], 'c', { w: 2 }); g.tx([xL - 0.2, H / 2, 0], 'mains 230 V', 'c', { size: 11, al: 'r' });
      g.l(pts[1], pts[2], 'a', { w: 1.6 }); zig(g, pts[2], pts[3], 'e'); g.tx([0.2, H / 2 + 0.45, zB], `${N(P.P, 0)} W`, 'e', { size: 12 }); g.pl(pts.slice(3), 'a', { w: 1.6 });
      flow(g, path(pts), spd(Ic), t, 0.32);
      /* a day of use, a block for every kWh (a slab for part of one) */
      const kwh = (P.P / 1000) * P.h, full = Math.floor(kwh), part = kwh - full, z0 = 1.9;
      for (let k = 0; k < Math.min(full, 24); k++) { const x = -2.4 + (k % 8) * 0.62, y = Math.floor(k / 8) * 0.5; g.box([x, y, z0], [x + 0.5, y + 0.42, z0 + 0.5], 'f', { a: 0.7 }); }
      if (part > 0.01 && full < 24) { const k = full, x = -2.4 + (k % 8) * 0.62, y = Math.floor(k / 8) * 0.5; g.box([x, y, z0], [x + 0.5, y + 0.42 * part, z0 + 0.5], 'f', { a: 0.7, d: 1 }); }
      g.tx([-2.4, -0.3, z0 + 0.25], `a day: ${N(kwh, 2)} kWh`, 'f', { size: 11, al: 'l' });
    }
  };
  const CR = {
    series(S) {
      const P = S.P, Ic = S.mem.I, Rs = S.mem.Rs;
      if (S.o.ks3) return `${Rs.length} bulb${Rs.length > 1 ? 's' : ''} in one loop: the same current everywhere, ${N(Ic, 2)} A · the battery’s ${N(P.V, 1)} V is shared: ${N(P.V / Rs.length, 2)} V each · more bulbs, more resistance, less current: each bulb is dimmer`;
      return `One loop, so one current: ${I('I')} = ${I('V')}/(${I('R')}₁ + ${I('R')}₂) = ${N(P.V, 1)} ÷ ${N(P.R1 + P.R2, 1)} = ${N(Ic, 3)} A everywhere · the p.d.s share the e.m.f. in the ratio of the resistances: ${N(Ic * P.R1, 2)} V + ${N(Ic * P.R2, 2)} V = ${N(P.V, 1)} V · the height of a wire is its potential: the cell lifts the charge, each resistor lets it down`;
    },
    parallel(S) {
      const P = S.P, I1 = S.mem.I1, I2 = S.mem.I2;
      if (P.ty === 'ser') return `In series: one current, ${I('I')} = ${N(P.V, 1)} ÷ ${N(P.R1 + P.R2, 1)} = ${N(I1, 3)} A; the two p.d.s add up to ${N(P.V, 1)} V; total resistance ${N(P.R1 + P.R2, 2)} Ω, more than either`;
      return `Each branch has the full ${N(P.V, 1)} V across it · ${I('I')}₁ = ${N(I1, 3)} A, ${I('I')}₂ = ${N(I2, 3)} A, and the cell supplies their sum, ${N(I1 + I2, 3)} A · combined resistance 1/(1/${N(P.R1, 1)} + 1/${N(P.R2, 1)}) = ${N(1 / (1 / P.R1 + 1 / P.R2), 3)} Ω, less than either branch`;
    },
    divider(S) {
      const P = S.P, R2 = S.mem.R2, Vo = S.mem.Vout, what = P.ty === 'ldr' ? `The LDR: brighter light, lower resistance (${N(R2, 2)} kΩ), so V_out falls` : P.ty === 'th' ? `The thermistor at ${N(P.T, 0)} °C: ${N(R2, 2)} kΩ; warmer, lower resistance, so V_out falls` : 'A fixed resistor';
      return `${I('V')}_out = ${I('V')} × ${I('R')}₂/(${I('R')}₁ + ${I('R')}₂) = ${N(P.V, 1)} × ${N(R2, 2)}/(${N(P.R1, 1)} + ${N(R2, 2)}) = ${N(Vo, 2)} V · ${what} · the larger resistor takes the larger share`;
    },
    internal(S) { const P = S.P, Ic = S.mem.I, Vt = S.mem.Vt; return `${I('I')} = ${I('E')}/(${I('R')} + ${I('r')}) = ${N(Ic, 3)} A · terminal p.d. ${I('V')} = ${I('E')} − ${I('Ir')} = ${N(Vt, 2)} V (lost volts ${N(Ic * P.r, 2)} V) · power in ${I('R')}: ${N(Ic * Ic * P.R, 2)} W${Math.abs(P.R - P.r) < 0.15 ? ', the most it can be: R equals r' : ''}`; },
    drift(S) { const P = S.P, v = S.mem.v; return `${I('I')} = ${I('Anvq')}, so the drift speed ${I('v')} = ${I('I')}/(${I('nAq')}) = ${SF(v, 3)} m/s, ${N(v * 1000, 3)} mm/s · slow, but every carrier in the circuit starts moving at once · thinner wire or fewer carriers: faster drift for the same current`; },
    wire(S) { const P = S.P, [rho, name] = RHO[P.mat]; return `${name}: ρ = ${SF(rho, 2)} Ω m · ${I('A')} = π(${I('d')}/2)² = ${SF(S.mem.A, 3)} m² · ${I('R')} = ρ${I('L')}/${I('A')} = ${SF(S.mem.R, 3)} Ω · double the length: double R; double the diameter: a quarter of R`; },
    power(S) { const P = S.P, kwh = (P.P / 1000) * P.h; return `${I('I')} = ${I('P')}/${I('V')} = ${N(P.P, 0)} ÷ 230 = ${N(S.mem.I, 2)} A · energy a day ${I('E')} = ${I('Pt')} = ${N(P.P / 1000, 2)} kW × ${N(P.h, 1)} h = ${N(kwh, 2)} kWh · cost ${N(kwh * P.c, 1)}¢ a day, ${N((kwh * P.c * 365) / 100, 0)} a year (at ${N(P.c, 0)}¢ per kWh)`; }
  };

  /* ================= fields ================= */
  /* field lines: follow the field from a start point, step by step (Runge–Kutta 2) */
  const trace = (F, p0, step, n, stop) => { const out = [p0]; let p = p0; for (let i = 0; i < n; i++) { const f1 = norm(F(p)), mid = add(p, scl(f1, step / 2)), f2 = norm(F(mid)); if (!isFinite(f2[0])) break; p = add(p, scl(f2, step)); out.push(p); if (stop(p)) break; } return out; };
  /* lines that do not change with time are traced once for each setting of the controls */
  const cached = (S, make) => { const key = JSON.stringify(S.P); if (!S.mem.fl || S.mem.flk !== key) { S.mem.fl = make(); S.mem.flk = key; } return S.mem.fl; };
  const linesWithArrows = (g, pts, col, o = {}) => { g.pl(pts, col, o); if (pts.length > 12) { const k = Math.floor(pts.length / 2); g.ar(pts[k - 3], pts[k], col, { h: 0.16, a: o.a }); } };
  FX.def('field', {
    p(sc) {
      return {
        mag: [],
        charge: [['q1', 'charge A', -3, 3, 0.5, 2, 'μC'], ['q2', 'charge B', -3, 3, 0.5, -2, 'μC'], ['d', 'distance apart', 1, 4, 0.1, 2.6, 'cm']],
        wire: [['I', 'current', -5, 5, 0.1, 3, 'A'], ['Nt', 'turns (solenoid)', 4, 20, 1, 10]],
        grav: [['M', 'mass of the planet (Earth = 1)', 0.1, 10, 0.1, 1], ['r', 'orbit radius (Earth radii)', 1.05, 10, 0.05, 6.6]]
      }[(sc.o || {}).m] || [];
    },
    ch(sc) {
      const m = (sc.o || {}).m;
      if (m === 'mag') return [['set', 'Magnets', [['one', 'one bar magnet'], ['att', 'two, N facing S'], ['rep', 'two, N facing N']], 'one']];
      if (m === 'wire') return [['shape', 'The conductor', [['wire', 'a straight wire'], ['sol', 'a solenoid']], 'wire']];
      return [];
    },
    vis(S) { if (S.o.m === 'wire') return S.P.shape === 'sol' ? ['I', 'Nt'] : ['I']; return Object.keys(S.P); },
    anim: true,
    view: (sc) => ({ mag: { yaw: 0.35, pitch: 0.42, r: 3.8 }, charge: { yaw: 0.35, pitch: 0.62, r: 4 }, wire: { yaw: 0.5, pitch: 0.32, r: 3.6 }, grav: { yaw: 0.35, pitch: 0.55, r: 4.4, at: [0, -0.6, 0] } }[(sc.o || {}).m] || {}),
    build(g, S) { FL[S.o.m](g, S); },
    read(S) { return FR[S.o.m](S); }
  });
  /* a bar magnet as two poles: B = Σ q r̂ / r², strong enough near each end */
  const poles = (list) => (p) => { let B = [0, 0, 0]; list.forEach(([c, q]) => { const d = sub(p, c), r = Math.max(0.12, len(d)); B = add(B, scl(d, q / (r * r * r))); }); return B; };
  const barMag = (g, x0, flip) => { const a = [x0 - 0.9, -0.22, -0.22], b = [x0 + 0.9, 0.22, 0.22], m = x0; const nSide = flip ? -1 : 1; g.box(a, b, 'g', { a: 0.8 }); g.face([[m, -0.22, 0.22], [m + nSide * 0.9, -0.22, 0.22], [m + nSide * 0.9, 0.22, 0.22], [m, 0.22, 0.22]], 'e', 0.35); g.face([[m, -0.22, 0.22], [m - nSide * 0.9, -0.22, 0.22], [m - nSide * 0.9, 0.22, 0.22], [m, 0.22, 0.22]], 'a', 0.35); g.tx([m + nSide * 0.55, 0, 0.3], 'N', 'e', { bold: 1 }); g.tx([m - nSide * 0.55, 0, 0.3], 'S', 'a', { bold: 1 }); };
  const FL = {
    mag(g, S) {
      const set = S.P.set, mags = set === 'one' ? [[0, false]] : set === 'att' ? [[-1.35, false], [1.35, false]] : [[-1.35, false], [1.35, true]];
      const list = []; mags.forEach(([x, f]) => { const s = f ? -1 : 1; list.push([[x + s * 0.75, 0, 0], 1], [[x - s * 0.75, 0, 0], -1]); });
      const B = poles(list), out = (p) => len(p) > 4.2, nearS = (p) => list.some(([c, q]) => q < 0 && len(sub(p, c)) < 0.16);
      mags.forEach(([x, f]) => barMag(g, x, f));
      /* lines leave each north pole in planes turned about the magnets’ axis, so the field shows all round */
      const lines = cached(S, () => { const starts = [], L = []; list.filter(([, q]) => q > 0).forEach(([c]) => { for (let k = 0; k < 10; k++) starts.push([c, ((k + 0.5) / 10) * TAU]); });
        [0, PI / 3, (2 * PI) / 3].forEach((rot, pi) => starts.forEach(([c, a]) => { const dir = [Math.cos(a), Math.sin(a) * Math.cos(rot), Math.sin(a) * Math.sin(rot)]; L.push([trace(B, add(c, scl(dir, 0.16)), 0.05, 220, (p) => out(p) || nearS(p)), pi === 0 ? 0.85 : 0.3]); })); return L; });
      lines.forEach(([pts, al]) => linesWithArrows(g, pts, 'a', { a: al }));
      /* compasses around it: the needle’s north end (red) points along the field */
      for (let k = 0; k < 8; k++) { const a = (k / 8) * TAU, p = [2.4 * Math.cos(a), -0.9, 2.4 * Math.sin(a) * 0.8]; const f = norm(B(p)); g.ring(p, [0, 1, 0], 0.2, 'g', { a: 0.6 }, 24); g.l(p, add(p, scl(f, 0.17)), 'e', { w: 2 }); g.l(p, sub(p, scl(f, 0.17)), 'g', { w: 2 }); }
      if (set === 'rep') g.tx([0, 0.5, 0], 'neutral point', 'g', { size: 11 });
    },
    charge(g, S) {
      const P = S.P, c = (P.d / 2) * 0.9, q = [[[-c, 0, 0], P.q1], [[c, 0, 0], P.q2]], X = 3.4;
      /* the potential as a landscape: V = Σ kq/r (high at + charges, deep at −) */
      const V = (x, z) => q.reduce((s, [p, qq]) => s + qq / Math.max(0.18, Math.hypot(x - p[0], z - p[2])), 0);
      const hgt = (v) => clamp(0.22 * v, -1.6, 1.6);
      const geo = cached(S, () => { const sl = []; for (let i = 0; i <= 34; i++) { const u = -X + (2 * X * i) / 34, a = []; for (let j = 0; j <= 60; j++) { const v = -2.4 + (4.8 * j) / 60; a.push([u, hgt(V(u, v)), v]); } sl.push(a); } for (let j = 0; j <= 24; j++) { const v = -2.4 + (4.8 * j) / 24, a = []; for (let i = 0; i <= 80; i++) { const u = -X + (2 * X * i) / 80; a.push([u, hgt(V(u, v)), v]); } sl.push(a); } return { sl, fl: null }; });
      geo.sl.forEach((a) => g.pl(a, 'g', { a: 0.28 }));
      /* field lines run straight downhill: drawn on the surface */
      const E = (p) => q.reduce((s, [c0, qq]) => { const d = sub([p[0], 0, p[2]], c0), r = Math.max(0.1, len(d)); return add(s, scl(d, qq / (r * r * r))); }, [0, 0, 0]);
      const src = q.filter(([, qq]) => qq > 0), back = !src.length, from = back ? q.filter(([, qq]) => qq < 0) : src;
      if (!geo.fl) { geo.fl = []; from.forEach(([c0, qq]) => { const nl = Math.round(6 + 3 * Math.abs(qq)); for (let k = 0; k < nl; k++) { const a = ((k + 0.5) / nl) * TAU, p0 = add(c0, [0.2 * Math.cos(a), 0, 0.2 * Math.sin(a)]); const F = back ? (p) => scl(E(p), -1) : E; const pts = trace(F, p0, 0.06, 140, (p) => Math.abs(p[0]) > X || Math.abs(p[2]) > 2.4 || q.some(([cc, q2]) => q2 * qq < 0 && Math.hypot(p[0] - cc[0], p[2] - cc[2]) < 0.2)).map((p) => [p[0], hgt(V(p[0], p[2])) + 0.02, p[2]]); if (back) pts.reverse(); geo.fl.push(pts); } }); }
      geo.fl.forEach((pts) => linesWithArrows(g, pts, 'a', { a: 0.85 }));
      q.forEach(([c0, qq]) => { const col = qq > 0 ? 'e' : qq < 0 ? 'a' : 'g'; const top = [c0[0], hgt(V(c0[0], c0[2])), c0[2]]; g.pt(top, col, 7); g.tx(add(top, [0, 0.3, 0]), qq > 0 ? `+${N(qq, 1)} μC` : qq < 0 ? `−${N(-qq, 1)} μC` : '0', col, { size: 11 }); });
    },
    wire(g, S) {
      const P = S.P, sgn = Math.sign(P.I) || 1, mag = Math.abs(P.I);
      if (P.shape === 'wire') {
        g.l([0, -1.9, 0], [0, 1.9, 0], 'c', { w: 2.4 }); g.ar([0, -0.3 * sgn, 0], [0, 0.7 * sgn, 0], 'c', { w: 2 }); g.tx([0.25, 1.9, 0], `I = ${N(mag, 1)} A`, 'c', { size: 11, al: 'l' });
        /* circles round the wire; their direction by the right-hand grip rule */
        [-1.2, 0, 1.2].forEach((y) => [0.5, 1, 1.6].forEach((r, k) => { const al = clamp((mag / 5) * (1.2 - k * 0.3), 0.15, 1); g.ring([0, y, 0], [0, 1, 0], r, 'a', { a: al }, 64); const a0 = y * 2 + k, p = [r * Math.cos(a0), y, r * Math.sin(a0)], tng = scl([-Math.sin(a0), 0, Math.cos(a0)], -sgn); g.ar(sub(p, scl(tng, 0.12)), add(p, scl(tng, 0.12)), 'a', { a: al, h: 0.14 }); }));
        return;
      }
      /* a solenoid along x: its field is like a bar magnet's, straight and strong inside */
      const L = 3.2, R = 0.6, n = P.Nt;
      g.cv((u) => [-L / 2 + L * u, R * Math.cos(u * n * TAU) * sgn, R * Math.sin(u * n * TAU)], 0, 1, n * 32, 'c', { w: 1.6 });
      const list = [[[L / 2, 0, 0], sgn], [[-L / 2, 0, 0], -sgn]], B = poles(list);
      for (let k = 0; k < 4; k++) { const y = (k - 1.5) * 0.24; g.l([-L / 2 + 0.05, y, 0], [L / 2 - 0.05, y, 0], 'a', { a: 0.8 }); g.ar([-0.2 * sgn, y, 0], [0.25 * sgn, y, 0], 'a', { h: 0.14 }); }
      const Np = list.find(([, q]) => q > 0)[0];
      const sl = cached(S, () => { const L = []; [0, PI / 2].forEach((rot) => { for (let k = 0; k < 6; k++) { const a = ((k + 0.5) / 6) * PI * 0.8 + 0.3, dir = [Math.cos(a) * Math.sign(Np[0]), Math.sin(a) * Math.cos(rot), Math.sin(a) * Math.sin(rot)]; [1, -1].forEach((s) => { const d2 = [dir[0], s * dir[1], s * dir[2]]; L.push([trace(B, add(Np, scl(d2, 0.15)), 0.05, 260, (p) => len(p) > 4 || len(sub(p, scl(Np, -1))) < 0.18), rot ? 0.3 : 0.7]); }); } }); return L; });
      sl.forEach(([pts, al]) => linesWithArrows(g, pts, 'a', { a: al }));
      g.tx(add(Np, [0.35 * Math.sign(Np[0]), 0.35, 0]), 'N', 'e', { bold: 1 }); g.tx(add(scl(Np, -1), [-0.35 * Math.sign(Np[0]), 0.35, 0]), 'S', 'a', { bold: 1 });
    },
    grav(g, S) {
      const P = S.P, k = 0.42, Rw = 0.42, rW = (re) => re * Rw, phi = (rw) => -0.55 * Math.sqrt(P.M) / Math.max(rw, Rw * 0.9);
      /* the well of gravitational potential, φ = −GM/r (its depth is squeezed to fit) */
      g.surf((u, v) => { const r = Rw + u; return [r * Math.cos(v), phi(r), r * Math.sin(v)]; }, 0, 4.2, 16, 0, TAU, 28, 'g', { a: 0.25, m: 60 });
      g.sph([0, phi(Rw) + 0.05, 0], Rw, 'b', { a: 0.6 }, 6, 8);
      /* the orbit at the chosen radius, and the satellite going round it */
      const r = rW(P.r), y = phi(r), GM = 6.67e-11 * 5.97e24 * P.M, R = P.r * 6.37e6, T = TAU * Math.sqrt((R * R * R) / GM), w = TAU / (4 + 10 * Math.sqrt(T / 86400));
      g.ring([0, y, 0], [0, 1, 0], r, 'c', { w: 1.4 }, 96); const a = w * S.t, sp = [r * Math.cos(a), y, r * Math.sin(a)]; g.pt(sp, 'c', 5.5);
      g.ar(sp, add(sp, scl([-Math.sin(a), 0, Math.cos(a)], 0.55)), 'd', { h: 0.15 }); g.ar(sp, add(sp, scl([-Math.cos(a), 0, -Math.sin(a)], clamp(0.6 * (2 / P.r) * Math.sqrt(P.M), 0.15, 0.9))), 'e', { h: 0.15 });
      [1.5, 2.5, 4].forEach((re) => { if (re * Rw < 4.6) g.ring([0, phi(re * Rw), 0], [0, 1, 0], re * Rw, 'a', { a: 0.4, d: 1 }, 72); });
      g.tx(add(sp, [0, 0.3, 0]), 'satellite', 'c', { size: 11 });
      S.mem.T = T; S.mem.GM = GM; S.mem.R = R;
    }
  };
  const FR = {
    mag() { return 'Field lines leave north poles and enter south poles; they never cross, and they are closest where the field is strongest · a compass needle lines up along the field · like poles repel, unlike poles attract'; },
    charge(S) {
      const P = S.P, d = P.d / 100, F = (KE * P.q1 * P.q2 * 1e-12) / (d * d);
      const head = S.o.gcse ? 'Field lines go from + to −: a small positive charge would be pushed along them' : `Coulomb: ${I('F')} = ${I('kQ')}₁${I('Q')}₂/${I('r')}² = ${N(Math.abs(F), 1)} N`;
      return `${head} · ${F > 0 ? 'like charges: they repel' : F < 0 ? 'unlike charges: they attract' : 'one charge is zero: no force between them'} · the surface is the electric potential (${I('V')} = ${I('kQ')}/${I('r')}): field lines run straight downhill, at right angles to the level lines (equipotentials)`;
    },
    wire(S) { const P = S.P; if (P.shape === 'wire') return `Right-hand grip: thumb along the current, fingers curl the way the field goes · ${I('B')} = μ₀${I('I')}/(2π${I('r')}) = ${SF((MU0 * Math.abs(P.I)) / (TAU * 0.01), 3)} T at 1 cm, half that at 2 cm · reverse the current and the field reverses`; const nL = P.Nt / 0.1; return `Inside a long solenoid the field is uniform: ${I('B')} = μ₀${I('nI')} = ${SF(MU0 * nL * Math.abs(P.I), 3)} T (for ${P.Nt} turns on 10 cm) · outside it is like a bar magnet's · more turns, more current or an iron core: stronger · reverse the current and N and S swap`; },
    grav(S) { const P = S.P, GM = S.mem.GM, R = S.mem.R, g = GM / (R * R), v = Math.sqrt(GM / R), T = S.mem.T; return `At ${N(P.r, 2)} Earth radii: ${I('g')} = ${I('GM')}/${I('r')}² = ${N(g, 3)} N/kg · φ = −${I('GM')}/${I('r')} = ${SF(-GM / R, 3)} J/kg · orbital speed ${I('v')} = √(${I('GM')}/${I('r')}) = ${N(v / 1000, 2)} km/s · period ${N(T / 3600, 2)} h${Math.abs(T / 3600 - 23.93) < 0.6 ? ': geostationary, it keeps over one place on the equator' : ''}`; }
  };

  /* ================= electromagnetism ================= */
  FX.def('emi', {
    p(sc) {
      return {
        force: [['I', 'current', -5, 5, 0.1, 3, 'A'], ['B', 'field strength', 0.05, 1, 0.01, 0.4, 'T'], ['L', 'length of wire in the field', 0.02, 0.15, 0.005, 0.08, 'm']],
        motor: [['I', 'current', 0.2, 4, 0.1, 2, 'A'], ['N', 'turns on the coil', 1, 200, 1, 50], ['B', 'field', 0.05, 0.5, 0.01, 0.2, 'T']],
        gen: [['f', 'turns per second', 0.2, 2, 0.05, 0.5], ['N', 'turns on the coil', 10, 500, 10, 100], ['B', 'field', 0.05, 0.5, 0.01, 0.2, 'T']],
        trans: [['Vp', 'primary voltage', 1, 400, 1, 230, 'V'], ['Np', 'primary turns', 20, 2000, 10, 1000], ['Ns', 'secondary turns', 20, 2000, 10, 50]],
        beam: [['v', 'speed', 1, 10, 0.1, 3, '× 10⁶ m/s'], ['B', 'field', 0.2, 5, 0.05, 1, 'mT'], ['al', 'angle to the field', 10, 90, 1, 90, '°']],
        ac: [['V0', 'peak voltage', 1, 20, 0.5, 10, 'V'], ['f', 'frequency', 10, 100, 1, 50, 'Hz'], ['RC', 'smoothing time constant', 5, 200, 1, 40, 'ms']]
      }[(sc.o || {}).m] || [];
    },
    ch(sc) {
      const m = (sc.o || {}).m;
      if (m === 'force') return [['fd', 'Field', [['ns', 'N on the left'], ['sn', 'N on the right']], 'ns']];
      if (m === 'gen') return [['ring', 'Connected by', [['slip', 'slip rings: a.c.'], ['split', 'a split ring: d.c.']], 'slip']];
      if (m === 'beam') return [['pa', 'Particle', [['e', 'electron'], ['p', 'proton']], 'e']];
      if (m === 'ac') return [['rc', 'Output', [['none', 'a.c.'], ['half', 'half-wave rectified'], ['full', 'full-wave rectified'], ['smooth', 'full-wave, smoothed']], 'none']];
      return [];
    },
    anim: true,
    view: (sc) => ({ force: { yaw: 0.55, pitch: 0.35, r: 3.4 }, motor: { yaw: 0.6, pitch: 0.35, r: 3.6 }, gen: { yaw: 0.55, pitch: 0.3, r: 4.2, at: [0.4, 0.3, 0] }, trans: { yaw: 0.35, pitch: 0.25, r: 3.8 }, beam: { yaw: 0.5, pitch: 0.3, r: 3.8 }, ac: { yaw: 0.2, pitch: 0.15, r: 4 } }[(sc.o || {}).m] || {}),
    build(g, S) { EM[S.o.m](g, S); },
    read(S) { return ER[S.o.m](S); }
  });
  const poleBlocks = (g, flip) => { const L = flip ? 'S' : 'N', R = flip ? 'N' : 'S'; g.box([-2.6, -1, -1], [-1.7, 1, 1], L === 'N' ? 'e' : 'a', { a: 0.7 }); g.box([1.7, -1, -1], [2.6, 1, 1], R === 'N' ? 'e' : 'a', { a: 0.7 }); g.tx([-2.15, 1.25, 0], L, L === 'N' ? 'e' : 'a', { bold: 1 }); g.tx([2.15, 1.25, 0], R, R === 'N' ? 'e' : 'a', { bold: 1 }); };
  const fieldLines = (g, dir, a = 0.35) => { for (let y = -0.75; y <= 0.76; y += 0.5) for (let z = -0.75; z <= 0.76; z += 0.5) { g.l([-1.65, y, z], [1.65, y, z], 'a', { a, d: 1 }); g.ar([-0.1 * dir, y, z], [0.12 * dir, y, z], 'a', { a: a + 0.2, h: 0.12 }); } };
  const coil = (g, th, w, hz, col, o) => { const c = Math.cos(th), s = Math.sin(th), A = [w * c, w * s, -hz], B = [w * c, w * s, hz], C = [-w * c, -w * s, hz], D = [-w * c, -w * s, -hz]; g.pl([A, B, C, D, A], col, o); return [A, B, C, D]; };
  const EM = {
    force(g, S) {
      const P = S.P, dir = P.fd === 'ns' ? 1 : -1, F = P.B * P.I * P.L, up = Math.sign(F * dir) * Math.min(0.4, Math.abs(F) * 1.2);
      poleBlocks(g, dir < 0); fieldLines(g, dir);
      /* force = I L × B: the wire along z, the field along x */
      const y0 = up * 0.3, sI = Math.sign(P.I) || 1;
      g.l([0, y0, -1.7], [0, y0, 1.7], 'c', { w: 2.4 }); g.ar([0, y0, -0.6 * sI], [0, y0, 0.6 * sI], 'c', { w: 2 }); g.tx([0, y0 - 0.25, 1.8], `current ${N(Math.abs(P.I), 1)} A`, 'c', { size: 11 });
      if (Math.abs(F) > 1e-6) { const s = Math.sign(F * dir); g.ar([0, y0, 0], [0, y0 + s * (0.5 + Math.min(1, Math.abs(F) * 2.5)), 0], 'd', { w: 2.2 }); g.tx([0.25, y0 + s * 1.2, 0], `force ${N(Math.abs(F), 3)} N`, 'd', { size: 11, al: 'l' }); }
      /* Fleming's left-hand rule, as three arrows at right angles */
      const o = [-1.9, -1.55, 1.5]; g.ar(o, add(o, [0.55 * dir, 0, 0]), 'a', { h: 0.12 }); g.ar(o, add(o, [0, 0, 0.55 * sI]), 'c', { h: 0.12 }); g.ar(o, add(o, [0, 0.55 * Math.sign(F * dir || 1), 0]), 'd', { h: 0.12 });
      g.tx(add(o, [0.7 * dir, 0, 0]), 'Field', 'a', { size: 10 }); g.tx(add(o, [0, -0.1, 0.75 * sI]), 'Current', 'c', { size: 10 }); g.tx(add(o, [0, 0.72 * Math.sign(F * dir || 1), 0]), 'thuMb: Motion', 'd', { size: 10 });
    },
    motor(g, S) {
      const P = S.P, w0 = 0.9 + 0.35 * P.I * Math.sqrt(P.N / 50) * (P.B / 0.2), th = (S.t * w0) % TAU, wd = 0.85, hz = 1.2;
      poleBlocks(g, false); fieldLines(g, 1, 0.25);
      const [A, B, C, D] = coil(g, th, wd, hz, 'c', { w: 2 });
      /* the split ring keeps the current going the same way round in the space, so the push on each side keeps the same direction */
      const side = Math.cos(th) >= 0 ? 1 : -1, Ff = 0.35 + 0.5 * clamp((P.I * P.N * P.B) / 20, 0, 1);
      const mAB = scl(add(A, B), 0.5), mCD = scl(add(C, D), 0.5);
      g.ar(mAB, add(mAB, [0, side * Ff, 0]), 'd', { w: 1.8, h: 0.16 }); g.ar(mCD, add(mCD, [0, -side * Ff, 0]), 'd', { w: 1.8, h: 0.16 });
      g.ar(add(A, scl(sub(B, A), 0.3)), add(A, scl(sub(B, A), 0.6 + 0.1 * side)), 'c', { h: 0.13 });
      /* the commutator: two half rings, and the brushes that touch them */
      const zc = -hz - 0.35; g.l([0, 0, -hz], [0, 0, zc], 'g', {}); for (let k = 0; k < 2; k++) g.ring([0, 0, zc], [0, 0, 1], 0.22, k ? 'b' : 'c', { w: 2 }, 24, th + k * PI + 0.15, th + (k + 1) * PI - 0.15);
      g.l([-0.5, 0, zc], [-0.24, 0, zc], 'g', { w: 3 }); g.l([0.5, 0, zc], [0.24, 0, zc], 'g', { w: 3 }); g.tx([0, -0.45, zc], 'split-ring commutator', 'g', { size: 10 });
      g.l([0, 0, -hz - 0.6], [0, 0, hz + 0.4], 'g', { d: 1, a: 0.5 });
      S.mem.th = th;
    },
    gen(g, S) {
      const P = S.P, w = TAU * P.f, t = S.t, th = (w * t) % TAU, wd = 0.75, hz = 1, split = P.ring === 'split';
      poleBlocks(g, false); fieldLines(g, 1, 0.22);
      coil(g, th, wd, hz, 'c', { w: 2 });
      const zc = -hz - 0.3; g.l([0, 0, -hz], [0, 0, zc - 0.3], 'g', {});
      if (split) for (let k = 0; k < 2; k++) g.ring([0, 0, zc], [0, 0, 1], 0.2, 'b', { w: 2 }, 24, th + k * PI + 0.15, th + (k + 1) * PI - 0.15);
      else [zc, zc - 0.25].forEach((z) => g.ring([0, 0, z], [0, 0, 1], 0.2, 'b', { w: 2 }, 30));
      /* the e.m.f. on a screen behind: N × the rate the flux linkage changes */
      const fr = FX.frame({ x: [0, 2], y: [-1.1, 1.1], w: 3.6, h: 1.6, at: [0.6, 1.9, -1.6] }), M = fr.M, e = (x) => (split ? Math.abs(Math.sin(TAU * x)) : Math.sin(TAU * x));
      g.l(M(0, 0), M(2, 0), 'g', { a: 0.6 }); g.l(M(0, -1.1), M(0, 1.1), 'g', { a: 0.6 }); g.tx(add(M(0, 1.1), [0, 0.15, 0]), 'e.m.f.', 'ink', { size: 11 });
      const tc = (P.f * t) % 2; g.cv((x) => M(x, e(x)), 0, 2, 160, 'd', { a: 0.3 }); g.cv((x) => M(x, e(x)), 0, tc, Math.max(2, Math.ceil(tc * 80)), 'd', { w: 1.8 }); g.pt(M(tc, e(tc)), 'd', 4);
      if (S.o.flux) { g.cv((x) => M(x, Math.cos(TAU * x)), 0, 2, 160, 'a', { a: 0.5, d: 1 }); g.tx(add(M(2, 1), [0.2, 0, 0]), 'flux linkage', 'a', { size: 10, al: 'l' }); }
      S.mem.th = th;
    },
    trans(g, S) {
      const P = S.P, t = S.t, ph = Math.sin(TAU * 0.6 * t);
      /* the soft iron core */
      const o = 1.6, i = 0.95, h = 0.3; g.box([-o, -o, -h], [o, o, h], 'g', { a: 0.6 }); g.box([-i, -i, -h - 0.01], [i, i, h + 0.01], 'g', { a: 0.4 });
      const nP = Math.round(4 + 16 * Math.min(1, P.Np / 2000)), nS = Math.round(4 + 16 * Math.min(1, P.Ns / 2000));
      const helix = (x, n, col) => g.cv((u) => [x + 0.42 * Math.cos(u * n * TAU), -1 + 2 * u, 0.42 * Math.sin(u * n * TAU)], 0, 1, n * 24, col, { w: 1.4 });
      helix(-(o + i) / 2, nP, 'c'); helix((o + i) / 2, nS, 'd');
      g.tx([-(o + i) / 2, 1.85, 0], `primary ${P.Np} turns`, 'c', { size: 11 }); g.tx([(o + i) / 2, 1.85, 0], `secondary ${P.Ns} turns`, 'd', { size: 11 });
      /* the changing flux goes round the core, one way then the other */
      const loop = path([[-1.27, -1.27, 0], [1.27, -1.27, 0], [1.27, 1.27, 0], [-1.27, 1.27, 0], [-1.27, -1.27, 0]]), off = 0.5 * (1 - Math.cos(TAU * 0.6 * t));
      for (let s = 0; s < loop.L; s += 0.5) g.pt(loop.at(s + off * 0.5), 'a', 2.2 + 1.8 * Math.abs(ph));
      g.tx([0, -1.95, 0], 'changing magnetic flux in the core', 'a', { size: 10 });
    },
    beam(g, S) {
      const P = S.P, el = P.pa === 'e', m = el ? ME : MP, v = P.v * 1e6, B = P.B * 1e-3, al = rad(P.al), r = (m * v * Math.sin(al)) / (QE * B), pitch = (TAU * m * v * Math.cos(al)) / (QE * B);
      S.mem.r = r; S.mem.T = (TAU * m) / (QE * B);
      /* the field, straight up */
      for (let x = -1.6; x <= 1.61; x += 0.8) for (let z = -1.6; z <= 1.61; z += 0.8) g.ar([x, -1.8, z], [x, 1.8, z], 'a', { a: 0.18, h: 0.12 });
      g.tx([1.6, 2, 1.6], 'B', 'a', { it: 1 });
      /* the path: a circle across the field, a helix if part of the velocity is along it */
      const Rw = clamp(r * 40, 0.25, 1.5), Pw = r > 1e-9 ? (pitch / r) * Rw : 0, sgn = el ? 1 : -1, wv = 1.6;
      const pos = (u) => [Rw * Math.cos(sgn * u) , -1.6 + (Pw * u) / TAU, Rw * Math.sin(sgn * u)];
      const u1 = clamp(((3.2 * TAU) / Math.max(Pw, 0.01)), TAU, 6 * TAU), uc = (S.t * wv) % u1;
      g.cv(pos, 0, u1, 260, 'c', { a: 0.25 }); g.cv(pos, 0, uc, Math.max(2, Math.ceil(uc * 12)), 'c', { w: 1.8 });
      const p = pos(uc), dv = norm(sub(pos(uc + 0.01), p)); g.pt(p, el ? 'b' : 'e', 5.5); g.ar(p, add(p, scl(dv, 0.5)), 'd', { h: 0.13 }); g.ar(p, add(p, scl(norm([-p[0], 0, -p[2]]), 0.45)), 'e', { h: 0.13 });
      g.tx(add(p, [0, 0.3, 0]), el ? 'electron' : 'proton', el ? 'b' : 'e', { size: 11 });
    },
    ac(g, S) {
      const P = S.P, fr = FX.frame({ x: [0, 3], y: [-1.15, 1.15], w: 6.8, h: 3.2 }), M = fr.M, t = S.t, rc = P.rc, w = TAU;
      const raw = (x) => Math.sin(w * x), out = (x) => (rc === 'half' ? Math.max(0, raw(x)) : rc === 'full' || rc === 'smooth' ? Math.abs(raw(x)) : raw(x));
      g.axes(fr, { lab: { x: 'time (cycles)', y: 'V' }, tx: 1, ty: 0.5, fy: (v) => N(v * P.V0, 1), fx: (v) => N(v, 0) });
      g.cv((x) => M(x, raw(x)), 0, 3, 240, 'g', { a: rc === 'none' ? 0 : 0.35, d: 1 });
      if (rc === 'smooth') {
        /* a capacitor across the output: it charges to each peak, then discharges through the load until the wave catches up */
        const tau = (P.RC / 1000) * P.f; let v = 0; const pts = [];
        for (let i = 0; i <= 600; i++) { const x = (3 * i) / 600, dt = 3 / 600, src = Math.abs(raw(x)); v = Math.max(src, v * Math.exp(-dt / tau)); pts.push(M(x, v)); }
        g.pl(pts, 'c', { w: 2 }); S.mem.rip = (() => { let lo = 1; for (let i = 300; i <= 600; i++) { const p = pts[i]; lo = Math.min(lo, (p[1] - M(0, 0)[1]) / (M(0, 1)[1] - M(0, 0)[1])); } return 1 - lo; })();
      } else g.cv((x) => M(x, out(x)), 0, 3, 300, 'c', { w: 2 });
      const rms = rc === 'half' ? 0.5 : 1 / Math.SQRT2; if (rc !== 'smooth') { g.l(M(0, rms), M(3, rms), 'd', { d: 1 }); g.tx(add(M(3, rms), [0.15, 0, 0]), 'r.m.s.', 'd', { size: 11, al: 'l' }); }
      const x = (t * 0.5) % 3; g.l(M(x, -1.15), M(x, 1.15), 'g', { a: 0.4 });
    }
  };
  const ER = {
    force(S) { const P = S.P, F = P.B * P.I * P.L; return `${I('F')} = ${I('BIL')} = ${N(P.B, 2)} × ${N(Math.abs(P.I), 1)} × ${N(P.L, 3)} = ${N(Math.abs(F), 4)} N, ${F * (P.fd === 'ns' ? 1 : -1) > 0 ? 'upwards' : F ? 'downwards' : 'none'} · Fleming’s left-hand rule: First finger Field (N to S), seCond finger Current, thuMb Motion · reverse the current or the field and the force reverses; reverse both and it does not`; },
    motor(S) { const P = S.P, th = S.mem.th || 0, tq = Math.abs(Math.cos(th)); return `The two sides carry current in opposite directions, so one is pushed up and the other down: a turning effect (${N(tq * 100, 0)}% of the most at this angle) · largest with the coil level, none with it upright · the split ring reverses the current every half turn, so it keeps turning the same way · more turns (${P.N}), more current or a stronger field: faster`; },
    gen(S) { const P = S.P, A = 0.0012, w = TAU * P.f, E0 = P.B * A * P.N * w; return `Turning the coil changes the flux through it, and that induces an e.m.f. (Faraday: ${I('E')} = −d(${I('N')}Φ)/d${I('t')}) · biggest when the coil is level, cutting the field fastest · peak ${I('E')}₀ = ${I('BANω')} = ${N(E0, 3)} V for a 3 cm × 4 cm coil · ${P.ring === 'slip' ? 'slip rings keep each end on its own ring: alternating current' : 'a split ring swaps the connections every half turn: a current one way only'} · turn it faster: a larger e.m.f., more often`; },
    trans(S) { const P = S.P, Vs = (P.Vp * P.Ns) / P.Np; return `${I('V')}ₚ/${I('V')}ₛ = ${I('N')}ₚ/${I('N')}ₛ: ${I('V')}ₛ = ${N(P.Vp, 0)} × ${P.Ns}/${P.Np} = ${N(Vs, Vs < 10 ? 2 : 1)} V, a step-${Vs > P.Vp ? 'up' : Vs < P.Vp ? 'down' : 'neither up nor down'} transformer · if no energy is lost, ${I('I')}ₚ${I('V')}ₚ = ${I('I')}ₛ${I('V')}ₛ: the current changes the other way · it needs a.c.: only a changing flux induces an e.m.f. · the grid sends power at high voltage, so a small current and little heating (${I('P')} = ${I('I')}²${I('R')}) in the cables`; },
    beam(S) { const P = S.P, r = S.mem.r, T = S.mem.T; return `${I('F')} = ${I('Bqv')} at right angles to the motion, so the speed stays the same and the path curves · ${I('r')} = ${I('mv')}/(${I('Bq')}) = ${SF(r, 3)} m (the drawing shrinks large circles) · one turn takes 2π${I('m')}/(${I('Bq')}) = ${SF(T, 3)} s, whatever the speed · ${P.al < 89 ? 'part of the velocity is along the field and is not changed: a helix' : 'velocity across the field: a circle'}`; },
    ac(S) { const P = S.P, rc = P.rc; if (rc === 'smooth') return `A capacitor charges at each peak and slowly discharges in between (time constant ${N(P.RC, 0)} ms against a ${N(1000 / (2 * P.f), 1)} ms gap between peaks): the ripple is about ${N((S.mem.rip || 0) * 100, 0)}% of the peak · a larger ${I('RC')}, smoother d.c.`; const rms = rc === 'half' ? P.V0 / 2 : P.V0 / Math.SQRT2; return `${rc === 'none' ? 'Alternating: the current reverses twice each cycle' : rc === 'half' ? 'One diode: only the forward half-cycles get through' : 'A bridge of four diodes turns every half-cycle the same way'} · r.m.s. ${N(rms, 2)} V${rc === 'none' ? ` = ${I('V')}₀/√2` : ''}: the steady d.c. voltage that would heat a resistor as much · mean power ${I('V')}ᵣₘₛ²/${I('R')} = ${N(rms * rms / 10, 2)} W in 10 Ω`; }
  };

  /* ================= I–V characteristics ================= */
  const IV = {
    res: (V) => V / 10,
    lamp: (V) => 0.28 * Math.sign(V) * Math.pow(Math.abs(V), 0.6),
    diode: (V) => Math.min(0.62, 1e-9 * (Math.exp(V / 0.05) - 1)),
    th: (V, P) => V / (20 * Math.exp(3000 * (1 / (P.T + 273) - 1 / 298))),
    ldr: (V, P) => V / (40 * Math.pow(10, -1.2 * P.lux))
  };
  FX.def('iv', {
    p: [['V', 'p.d. across it', -6, 6, 0.05, 3, 'V'], ['T', 'temperature', 0, 100, 1, 25, '°C'], ['lux', 'light', 0, 1, 0.01, 0.5]],
    ch: [['c', 'Component', [['res', 'resistor'], ['lamp', 'filament lamp'], ['diode', 'diode'], ['th', 'thermistor'], ['ldr', 'LDR']], 'res']],
    vis(S) { return S.P.c === 'th' ? ['V', 'T'] : S.P.c === 'ldr' ? ['V', 'lux'] : ['V']; },
    view: { yaw: 0.25, pitch: 0.18, r: 3.8 },
    build(g, S) {
      const P = S.P, f = (V) => IV[P.c](V, P), fr = FX.frame({ x: [-6, 6], y: [-0.7, 0.7], w: 6.6, h: 3.8 }), M = fr.M;
      g.grid(fr, 'xy', null, { a: 0.35 }); g.axes(fr, { lab: { x: 'V (volts)', y: 'I (A)' }, tx: 2, ty: 0.2 });
      g.cv((V) => { const i = f(V); return Math.abs(i) <= 0.7 ? M(V, i) : null; }, -6, 6, 400, 'a', { w: 2 });
      const i = f(P.V), p = M(P.V, clamp(i, -0.7, 0.7)); g.pt(p, 'c', 5.5); g.l(M(0, 0), p, 'c', { d: 1, a: 0.6 }); g.l(M(P.V, 0), p, 'g', { d: 1, a: 0.4 });
      S.mem.i = i;
    },
    read(S) {
      const P = S.P, i = S.mem.i, R = Math.abs(i) > 1e-6 ? P.V / i : Infinity;
      const what = { res: 'A straight line through the origin: the resistance stays the same (Ohm’s law, at constant temperature)', lamp: 'The curve bends over: as the filament heats up its resistance rises', diode: 'Almost no current backwards; forwards it conducts once the p.d. passes about 0.7 V', th: `Warmer, more current for the same p.d.: the resistance falls as the temperature rises (${N(P.T, 0)} °C now)`, ldr: 'Brighter light, more current: the resistance falls as the light gets brighter' }[P.c];
      return `${what} · at ${N(P.V, 2)} V: ${I('I')} = ${N(i, 3)} A, ${I('R')} = ${I('V')}/${I('I')} = ${isFinite(R) && Math.abs(R) < 1e6 ? N(R, 2) + ' Ω' : 'very large'} (the dashed chord: its slope is 1/${I('R')})`;
    }
  });

  /* ================= mains safety ================= */
  FX.def('mains', {
    p: [['P', 'power of the kettle', 500, 3000, 50, 2200, 'W']],
    ch: [['fuse', 'Fuse', [[3, '3 A'], [5, '5 A'], [13, '13 A']], 13], ['fault', 'Fault', [['none', 'none'], ['case', 'live wire touches the metal case'], ['noearth', 'the same, with no earth wire']], 'none']],
    anim: true,
    view: { yaw: 0.55, pitch: 0.35, r: 3.8 },
    build(g, S) {
      const P = S.P, Iw = P.P / 230, t = S.t, blown = P.fault === 'case' || Iw > P.fuse, live = P.fault === 'noearth';
      S.mem.I = Iw; S.mem.blown = blown;
      /* the kettle's metal case and its heating element */
      g.box([0.6, -1, -0.9], [2.4, 0.9, 0.9], live ? 'e' : 'g', { a: live ? 0.9 : 0.6 }); g.tx([1.5, 1.15, 0], live ? 'the case is live!' : 'metal case', live ? 'e' : 'g', { size: 11 });
      const el = [[0.9, -0.5, -0.5], [1.4, -0.5, 0.4], [1.9, -0.5, -0.4], [2.2, -0.5, 0.4]]; g.pl(el, 'e', { w: 1.8 });
      /* the plug and its three wires */
      g.box([-2.6, -0.5, -0.5], [-1.9, 0.5, 0.5], 'g', { a: 0.6 }); g.tx([-2.25, -0.8, 0], 'plug', 'g', { size: 11 });
      const Lw = [[-1.9, 0.25, 0], [-0.2, 0.25, 0], [0.9, -0.5, -0.5]], Nw = [[2.2, -0.5, 0.4], [0.3, -0.5, 0.4], [-1.9, -0.25, 0]], Ew = [[-1.9, 0, 0.3], [0.6, 0, 0.6]];
      g.pl(Lw, '#c07a3a', { w: 2 }); g.pl(Nw, 'a', { w: 2 }); if (P.fault !== 'noearth') g.pl(Ew, 'f', { w: 2 });
      g.tx([-0.5, 0.48, 0], 'live (brown)', '#c07a3a', { size: 10 }); g.tx([-0.6, -0.75, 0.4], 'neutral (blue)', 'a', { size: 10 }); if (P.fault !== 'noearth') g.tx([0.15, 0.25, 0.75], 'earth (green and yellow)', 'f', { size: 10 });
      /* the fuse in the live wire: it melts when the current is too large */
      const fz = [-1.6, 0.25, 0]; g.ring(fz, [1, 0, 0], 0.12, 'c', {}, 20); g.ring(add(fz, [0.3, 0, 0]), [1, 0, 0], 0.12, 'c', {}, 20); if (!blown) g.l(fz, add(fz, [0.3, 0, 0]), 'c', { w: 1.6 }); g.tx(add(fz, [0.15, 0.3, 0]), `${P.fuse} A fuse${blown ? ': blown' : ''}`, blown ? 'e' : 'c', { size: 10 });
      if (P.fault !== 'none') g.l([0.9, -0.5, -0.5], [0.6, 0.4, -0.9], 'e', { w: 2, d: 1 });
      if (!blown) { const loop = path(Lw.concat(el, Nw)); flow(g, loop, clamp(Iw / 5, 0.3, 2), t, 0.32); }
      else if (P.fault === 'case' && (t % 3) < 0.8) { flow(g, path([[0.9, -0.5, -0.5], [0.6, 0, 0.6], [-1.9, 0, 0.3]]), 4, t, 0.2, 'e'); }
    },
    read(S) {
      const P = S.P, Iw = S.mem.I;
      if (P.fault === 'case') return `The live wire touches the earthed case: a huge current flows to earth, the ${P.fuse} A fuse melts and cuts off the live wire · the case was never at a dangerous voltage: earthing and the fuse work together`;
      if (P.fault === 'noearth') return `With no earth wire nothing large flows, so the fuse does not blow, but the whole case is now at 230 V: touch it and the current goes through you to earth · plastic-cased, double-insulated appliances need no earth wire`;
      if (Iw > P.fuse) return `Normal current ${I('I')} = ${I('P')}/${I('V')} = ${N(P.P, 0)} ÷ 230 = ${N(Iw, 2)} A is more than ${P.fuse} A: this fuse blows even with no fault · choose the fuse just above the normal current`;
      return `Normal current ${I('I')} = ${I('P')}/${I('V')} = ${N(Iw, 2)} A, below the ${P.fuse} A fuse · the fuse goes in the live wire, so when it melts nothing in the appliance stays at 230 V · ${P.fuse >= 13 && Iw < 5 ? 'a smaller fuse would protect it better' : 'a sensible fuse'}`;
    }
  });

  /* ================= a capacitor charging and discharging ================= */
  FX.def('cap', {
    p: [['R', 'resistance', 1, 100, 1, 20, 'kΩ'], ['C', 'capacitance', 10, 1000, 10, 200, 'μF'], ['V', 'battery', 1, 12, 0.5, 6, 'V']],
    ch: [['md', 'The capacitor is', [['dis', 'discharging through R'], ['chg', 'charging from the battery']], 'dis']],
    anim: true,
    view: { yaw: 0.3, pitch: 0.25, r: 4 },
    build(g, S) {
      const P = S.P, tau = (P.R * 1e3) * (P.C * 1e-6), Ttot = 5 * tau, vis = 8, x = (S.t % (vis + 1.5)) / vis, tt = Math.min(1, x) * Ttot, chg = P.md === 'chg';
      const q = chg ? 1 - Math.exp(-tt / tau) : Math.exp(-tt / tau), cur = Math.exp(-tt / tau);
      S.mem.tau = tau; S.mem.q = q; S.mem.tt = tt;
      /* the plates, with + and − on them */
      const pl = (x0, col) => { g.face([[x0, -0.7, -0.6], [x0, 0.7, -0.6], [x0, 0.7, 0.6], [x0, -0.7, 0.6]], col, 0.12); g.pl([[x0, -0.7, -0.6], [x0, 0.7, -0.6], [x0, 0.7, 0.6], [x0, -0.7, 0.6], [x0, -0.7, -0.6]], col, {}); };
      const xa = -2.6, xb = -2.2; pl(xa, 'e'); pl(xb, 'a');
      const nq = Math.round(q * 16); for (let k = 0; k < nq; k++) { const y = -0.55 + ((k % 4) + 0.5) * 0.28, z = -0.45 + (Math.floor(k / 4) + 0.5) * 0.22; g.tx([xa - 0.1, y, z], '+', 'e', { size: 11 }); g.tx([xb + 0.1, y, z], '−', 'a', { size: 11 }); }
      /* the circuit, and the current in it */
      const loop = chg ? [[xb, 0, 0], [-1.2, 0, 0], [-1.2, 1.3, 0], [-3.6, 1.3, 0], [-3.6, 0, 0], [xa, 0, 0]] : [[xa, 0, 0], [-3.6, 0, 0], [-3.6, 1.3, 0], [-1.2, 1.3, 0], [-1.2, 0, 0], [xb, 0, 0]];
      g.pl(loop, 'g', { a: 0.6 }); zig(g, [-3.1, 1.3, 0], [-1.7, 1.3, 0], 'e'); g.tx([-2.4, 1.6, 0], `${N(P.R, 0)} kΩ`, 'e', { size: 11 });
      if (chg) { g.l([-1.4, 0.45, 0], [-1.0, 0.45, 0], 'c', { w: 1.2 }); g.l([-1.3, 0.62, 0], [-1.1, 0.62, 0], 'c', { w: 2.6 }); g.tx([-0.85, 0.55, 0], `${N(P.V, 1)} V`, 'c', { size: 11, al: 'l' }); }
      if (cur > 0.02) flow(g, path(loop), 0.2 + 2 * cur, S.t, 0.3);
      /* Q against t */
      const fr = FX.frame({ x: [0, 5], y: [0, 1.05], w: 4, h: 2.4, at: [1.6, 0.1, 0] }), M = fr.M;
      g.axes(fr, { lab: { x: 't / RC', y: chg ? 'Q / Q₀' : 'Q / Q₀' }, tx: 1, ty: 0.5 });
      const Q = (u) => (chg ? 1 - Math.exp(-u) : Math.exp(-u));
      g.cv((u) => M(u, Q(u)), 0, 5, 120, 'a', { a: 0.3 }); g.cv((u) => M(u, Q(u)), 0, tt / tau, Math.max(2, Math.ceil((tt / tau) * 24)), 'a', { w: 1.8 }); g.pt(M(tt / tau, Q(tt / tau)), 'c', 5);
      g.l(M(1, 0), M(1, Q(1)), 'd', { d: 1 }); g.tx(add(M(1, 0), [0, -0.3, 0]), 'τ = RC', 'd', { size: 10 });
    },
    read(S) {
      const P = S.P, tau = S.mem.tau, q = S.mem.q, Q0 = P.C * 1e-6 * P.V;
      return `Time constant τ = ${I('RC')} = ${N(P.R, 0)} kΩ × ${N(P.C, 0)} μF = ${N(tau, 2)} s · ${P.md === 'dis' ? `${I('Q')} = ${I('Q')}₀e<sup>−t/RC</sup>: after τ, 37% is left; it halves every ${N(tau * Math.LN2, 2)} s` : `${I('Q')} = ${I('Q')}₀(1 − e<sup>−t/RC</sup>): 63% charged after τ`} · now ${I('t')} = ${N(S.mem.tt, 2)} s, ${I('Q')} = ${N(q * Q0 * 1e6, 0)} μC of ${N(Q0 * 1e6, 0)} μC · energy stored ½${I('CV')}² = ${SF(0.5 * P.C * 1e-6 * P.V * P.V, 3)} J when full`;
    }
  });
})();
