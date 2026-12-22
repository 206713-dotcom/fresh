/* Elements — line drawings of mathematics, shared by the entrance film and the pages.
   Eight objects are built here as lists of short segments: the Hopf fibration, spherical harmonics, the trefoil knot,
   the 600-cell, a Bessel drum, the Klein bottle, the Riemann zeta function and a Calabi–Yau slice. The film
   (el-journey.js) draws them with WebGL and keeps them moving; the pages draw still pictures of them on canvases
   (EL.art.mount), in the colours of the screen the student chose: soft colours on dark, inks on white. A still picture
   is drawn once (the home page's draws itself in, the first time), and again only if its size or the screen changes.
   Each segment is 12 numbers: its two ends (4 each, read differently by each kind of object), then colour, lightness,
   family and how far along its line it lies. */
(function () {
  'use strict';
  const EL = (window.EL = window.EL || {});
  const A = (EL.art = EL.art || {});
  const PI = Math.PI, TAU = PI * 2, PHI = (1 + Math.sqrt(5)) / 2;
  const clamp = (x, a, b) => (x < a ? a : x > b ? b : x);
  const smooth = (x) => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
  const smoother = (x) => { x = clamp(x, 0, 1); return x * x * x * (x * (6 * x - 15) + 10); };
  const sstep = (a, b, x) => smooth((x - a) / (b - a));
  const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const scl = (a, s) => [a[0] * s, a[1] * s, a[2] * s], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const norm = (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
  const hx = (s) => [1, 3, 5].map((k) => parseInt(s.slice(k, k + 2), 16) / 255);
  A.v = { clamp, smooth, smoother, add, sub, scl, dot, cross, norm, hx };

  /* ---------- 4×4 matrices, column-major ---------- */
  const mul = (a, b) => { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3]; return o; };
  const T4 = (p) => new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, p[0], p[1], p[2], 1]);
  const RX = (a) => { const c = Math.cos(a), s = Math.sin(a); return new Float32Array([1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]); };
  const RY = (a) => { const c = Math.cos(a), s = Math.sin(a); return new Float32Array([c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]); };
  const RZ = (a) => { const c = Math.cos(a), s = Math.sin(a); return new Float32Array([c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]); };
  /* a turn of 4D space: by a in the plane of axes i, j and by b in the plane of axes k, l */
  const R4 = (i, j, a, k, l, b) => { const m = new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]), ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
    m[i * 4 + i] = ca; m[j * 4 + j] = ca; m[i * 4 + j] = sa; m[j * 4 + i] = -sa; m[k * 4 + k] = cb; m[l * 4 + l] = cb; m[k * 4 + l] = sb; m[l * 4 + k] = -sb; return m; };
  function persp(fy, asp, n, f, shift) { const t = 1 / Math.tan(fy / 2); return new Float32Array([t / asp, 0, 0, 0, 0, t, 0, 0, -shift, 0, (f + n) / (n - f), -1, 0, 0, (2 * f * n) / (n - f), 0]); }
  function look(e, c, up) { const z = norm(sub(e, c)), x = norm(cross(up, z)), y = cross(z, x); return new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, e), -dot(y, e), -dot(z, e), 1]); }
  const mv4 = (m, q) => [0, 1, 2, 3].map((i) => m[i] * q[0] + m[4 + i] * q[1] + m[8 + i] * q[2] + m[12 + i] * q[3]);
  A.m = { mul, T4, RX, RY, RZ, R4, persp, look };

  /* ---------- the segments of each object ---------- */
  function Lines() { this.a = []; }
  Lines.prototype.seg = function (p, q, x) { this.a.push(p[0], p[1], p[2], p[3] || 0, q[0], q[1], q[2], q[3] || 0, x[0], x[1], x[2] || 0, x[3] || 0); };
  Lines.prototype.poly = function (n, at, x) { let p = at(0); for (let k = 1; k <= n; k++) { const q = at(k / n); this.seg(p, q, [x[0], x[1], x[2] || 0, (k - 0.5) / n]); p = q; } };
  const n4 = (q) => { const l = Math.hypot(q[0], q[1], q[2], q[3]); return q.map((v) => v / l); };

  /* the Hopf fibration: the circles over four rings of points on the sphere, each ring giving one of the nested tori */
  function hopf() {
    const L = new Lines(), TH = [0.38, 0.82, 1.26, 1.7];
    TH.forEach((th, i) => {
      const c = Math.cos(th / 2), s = Math.sin(th / 2), light = 0.8 + 0.12 * i;
      for (let j = 0; j < 16; j++) {
        const lam = (j * TAU) / 16 + i * 0.2;
        L.poly(120, (u) => { const ps = u * TAU; return [c * Math.cos(ps), c * Math.sin(ps), s * Math.cos(ps - lam), s * Math.sin(ps - lam)]; }, [lam / TAU, light]);
      }
    });
    return L.a;
  }
  /* the 600-cell: its 120 corners on the 3-sphere, and its 720 edges drawn along the sphere */
  function cell600() {
    const V = [], L = new Lines();
    for (let i = 0; i < 4; i++) for (const s of [1, -1]) { const v = [0, 0, 0, 0]; v[i] = s; V.push(v); }
    for (let k = 0; k < 16; k++) V.push([0, 1, 2, 3].map((b) => ((k >> b) & 1 ? 0.5 : -0.5)));
    const base = [PHI / 2, 0.5, 1 / (2 * PHI), 0], perms = [];
    const P = (a, l) => { if (l === a.length) { perms.push(a.slice()); return; } for (let i = l; i < a.length; i++) { [a[l], a[i]] = [a[i], a[l]]; P(a, l + 1); [a[l], a[i]] = [a[i], a[l]]; } };
    P([0, 1, 2, 3], 0);
    const odd = (p) => { let c = 0; for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) if (p[i] > p[j]) c++; return c % 2; };
    for (const p of perms.filter((p) => !odd(p))) for (let s = 0; s < 8; s++) { const v = [0, 0, 0, 0]; for (let j = 0; j < 4; j++) v[p[j]] = j < 3 && (s >> j) & 1 ? -base[j] : base[j]; V.push(v); }
    for (let a = 0; a < V.length; a++) for (let b = a + 1; b < V.length; b++) {
      if (Math.abs(Math.hypot(V[a][0] - V[b][0], V[a][1] - V[b][1], V[a][2] - V[b][2], V[a][3] - V[b][3]) - 1 / PHI) > 1e-6) continue;
      L.poly(10, (u) => n4(V[a].map((x, k) => x + (V[b][k] - x) * u)), [0, 1]);
    }
    return L.a;
  }
  /* Hanson's picture of z₁⁵ + z₂⁵ = 1: 25 patches, each a grid of lines; the points are (Re z₁, Im z₁, Re z₂, Im z₂) */
  function calabiYau() {
    const L = new Lines(), cp = (r, i, p) => { const m = Math.pow(Math.hypot(r, i), p), a = Math.atan2(i, r) * p; return [m * Math.cos(a), m * Math.sin(a)]; };
    for (let k1 = 0; k1 < 5; k1++) for (let k2 = 0; k2 < 5; k2++) {
      const a1 = (TAU * k1) / 5, a2 = (TAU * k2) / 5;
      const at = (x, y) => {
        const ch = cp(Math.cosh(x) * Math.cos(y), Math.sinh(x) * Math.sin(y), 0.4), sh = cp(Math.cosh(x) * Math.sin(y), -Math.sinh(x) * Math.cos(y), 0.4);
        return [ch[0] * Math.cos(a1) - ch[1] * Math.sin(a1), ch[0] * Math.sin(a1) + ch[1] * Math.cos(a1), sh[0] * Math.cos(a2) - sh[1] * Math.sin(a2), sh[0] * Math.sin(a2) + sh[1] * Math.cos(a2)];
      };
      const c = (k1 * 5 + k2) / 25;
      for (let j = 0; j <= 7; j++) { const y = (j / 7) * (PI / 2); L.poly(24, (u) => at(-1.1 + 2.2 * u, y), [c, 1]); }
      for (let j = 0; j <= 8; j++) { const x = -1.1 + (2.2 * j) / 8; L.poly(16, (u) => at(x, (u * PI) / 2), [c, 0.85]); }
    }
    return L.a;
  }
  /* the Klein bottle: lines along it (family 0) and rings round it (family 1), as (u, v) */
  function klein() {
    const L = new Lines();
    for (let j = 0; j < 20; j++) { const v = (j * TAU) / 20; L.poly(120, (u) => [u * PI, v, 0, 0], [0, 1, 0]); }
    for (let j = 0; j < 26; j++) { const u = (j * PI) / 26; L.poly(64, (s) => [u, s * TAU, 0, 0], [0, 0.8, 1]); }
    return L.a;
  }
  /* a sphere of latitudes and meridians, as (θ, φ), pushed out to |Y(θ, φ)| */
  function harmonics() {
    const L = new Lines();
    for (let j = 1; j < 24; j++) { const th = (j * PI) / 24; L.poly(96, (u) => [th, u * TAU, 0, 0], [0, 1]); }
    for (let j = 0; j < 32; j++) { const ph = (j * TAU) / 32; L.poly(64, (u) => [u * PI, ph, 0, 0], [0, 0.85]); }
    return L.a;
  }
  /* a round drum: rings and spokes, as (r, θ) */
  function drum() {
    const L = new Lines();
    for (let j = 1; j <= 14; j++) { const r = j / 14; L.poly(72, (u) => [r, u * TAU, 0, 0], [0, j === 14 ? 1.15 : 1]); }
    for (let j = 0; j < 36; j++) { const th = (j * TAU) / 36; L.poly(20, (u) => [u, th, 0, 0], [0, 0.8]); }
    return L.a;
  }
  /* sixteen strands round the trefoil, as (s along the knot, angle round it) */
  function rope() {
    const L = new Lines();
    for (let j = 0; j < 16; j++) L.poly(360, (u) => [u * TAU, (j * TAU) / 16, 0, 0], [j % 2, 1]);
    return L.a;
  }
  /* ζ(s) by the Dirichlet eta series with Borwein's acceleration (n = 60: about 1e-10 here) */
  function zeta(sr, si) {
    const n = 60, d = [1]; let t = 1;
    for (let i = 1; i <= n; i++) { t *= (4 * (n + i - 1) * (n - i + 1)) / (2 * i * (2 * i - 1)); d.push(d[i - 1] + t); }
    let er = 0, ei = 0;
    for (let k = 0; k < n; k++) { const c = ((k % 2 ? -1 : 1) * (d[k] - d[n])) / d[n], l = Math.log(k + 1), m = Math.exp(-sr * l); er -= c * m * Math.cos(si * l); ei += c * m * Math.sin(si * l); }
    const m2 = Math.exp((1 - sr) * Math.LN2), dr = 1 - m2 * Math.cos(si * Math.LN2), di = m2 * Math.sin(si * Math.LN2), q = dr * dr + di * di;
    return [(er * dr + ei * di) / q, (ei * dr - er * di) / q];
  }
  A.zeta = zeta;
  const ZEROS = (A.ZEROS = [14.134725, 21.022040, 25.010858, 30.424876, 32.935062, 37.586178, 40.918719, 43.327073, 48.005151, 49.773832]);
  /* ζ(σ + it) for t from 0 to 50 (upwards) and σ = 0.3, ½, 0.7; the axis; and a ring at each zero */
  function zetaLines() {
    const L = new Lines(), T = 50, Y = (t) => (t - 25) * 0.3, S = 1.9;
    for (const [sg, c, l] of [[0.3, 0, 0.6], [0.7, 0, 0.6], [0.5, 1, 1.1]]) {
      let p = null, pt = 0;
      for (let k = 0; k <= 1000; k++) { const t = (k / 1000) * T, z = zeta(sg, t), q = [z[0] * S, Y(t), z[1] * S]; if (p) L.seg(p, q, [c, l, pt / T, pt / T]); p = q; pt = t; }
    }
    L.poly(40, (u) => [0, Y(u * T), 0], [0.5, 0.45, 0]);
    for (const z of ZEROS) L.poly(32, (u) => [0.38 * Math.cos(u * TAU), Y(z), 0.38 * Math.sin(u * TAU)], [1, 1.1, z / T]);
    return L.a;
  }

  /* ---------- spherical harmonics: the shapes the drawing melts through, each scaled so its largest value is 1 ---------- */
  const SH = (A.SH = [[2, 0], [3, 2], [4, -3], [5, 1], [6, 4], [3, -1], [4, 2], [5, -4], [6, 0], [4, 4]]);
  function plm(l, m, x) {
    let pmm = 1; const s = Math.sqrt(Math.max(1 - x * x, 0)); let f = 1;
    for (let i = 1; i <= m; i++) { pmm *= -f * s; f += 2; }
    if (l === m) return pmm;
    let p1 = x * (2 * m + 1) * pmm; if (l === m + 1) return p1;
    let pl = 0; for (let n = m + 2; n <= l; n++) { pl = (x * (2 * n - 1) * p1 - (n + m - 1) * pmm) / (n - m); pmm = p1; p1 = pl; }
    return pl;
  }
  const ylm = (l, m, k, th, ph) => { const am = Math.abs(m), e = m > 0 ? Math.cos(am * ph) : m < 0 ? Math.sin(am * ph) : 1; return k * plm(l, am, Math.cos(th)) * e; };
  const SHK = (A.SHK = SH.map(([l, m]) => {
    const am = Math.abs(m), f = (n) => { let r = 1; for (let k = 2; k <= n; k++) r *= k; return r; };
    const K = Math.sqrt(((2 * l + 1) / (4 * PI)) * (f(l - am) / f(l + am))) * (m ? Math.SQRT2 : 1);
    let mx = 0; for (let i = 0; i <= 90; i++) for (let j = 0; j < 48; j++) mx = Math.max(mx, Math.abs(ylm(l, m, K, (i / 90) * PI, (j / 48) * TAU)));
    return K / mx;
  }));

  /* ---------- each object: its kind, its segments, size, colours (on dark), and how it moves at time t ----------
     u(t, rel) gives the values its kind needs; model(t) turns it in 3D. The film sends these to the GPU; the still
     pictures work them out here. */
  const kb = (u, v) => {
    const cu = Math.cos(u), su = Math.sin(u), cv = Math.cos(v), sv = Math.sin(v), c2 = cu * cu, c3 = c2 * cu, c4 = c2 * c2, c5 = c4 * cu, c6 = c4 * c2, c7 = c6 * cu;
    return [(-2 / 15) * cu * (3 * cv - 30 * su + 90 * c4 * su - 60 * c6 * su + 5 * cu * cv * su),
      (-1 / 15) * su * (3 * cv - 3 * c2 * cv - 48 * c4 * cv + 48 * c6 * cv - 60 * su + 5 * cu * cv * su - 5 * c3 * cv * su - 80 * c5 * cv * su + 80 * c7 * cv * su),
      (2 / 15) * (3 + 5 * cu * su) * sv];
  };
  const bj = (m, z) => { const h = 0.5 * z; let t = 1; for (let k = 1; k <= m; k++) t *= h / k; let s = t; const h2 = -h * h; for (let k = 1; k < 26; k++) { t *= h2 / (k * (k + m)); s += t; } return s; };
  const kn = (s) => { const r = 2 + Math.cos(3 * s); return [r * Math.cos(2 * s), -Math.sin(3 * s), r * Math.sin(2 * s)]; };
  const shState = (t) => { const p = t / 2.6, k = Math.floor(p), n = SH.length, a = ((k % n) + n) % n, b = (a + 1) % n; return { u_lm: [SH[a][0], SH[a][1], SH[b][0], SH[b][1]], u_kn: [SHK[a], SHK[b]], u_s: smoother((p - k - 0.45) / 0.55) }; };
  const drumW = (t) => { const e = (ph) => 0.15 + 0.85 * Math.pow(0.5 + 0.5 * Math.sin(0.23 * t + ph), 3); return [e(0) * Math.cos(0.55 * 5.5201 * t), e(1.6) * Math.cos(0.55 * 5.1356 * t), e(3.2) * Math.cos(0.55 * 7.0156 * t), e(4.7) * Math.cos(0.55 * 9.761 * t)]; };
  A.FIG = {
    hopf: { kind: 's3', gen: hopf, k: 3.1, alpha: 0.78, pal: ['#62d6cf', '#7c8dff', '#c98bff', '#ffb98a'], cyc: 1,
      u: (t) => ({ u_r4: mul(R4(2, 3, 0.35 * t, 0, 1, 0.12 * t), R4(0, 3, 0.28 * Math.sin(0.13 * t), 1, 2, 0.2 * Math.sin(0.09 * t))), u_pw: 1, u_rmax: 3.2, u_cw: 0 }), model: (t) => mul(RX(0.5), RY(0.05 * t)) },
    sh: { kind: 'sh', gen: harmonics, k: 5.2, alpha: 0.7, pal: ['#5ea8ff', '#9cc8ff', '#ffd0a4', '#ff9e6e'], cyc: 0, u: shState, model: (t) => mul(RY(0.18 * t), RX(0.35)) },
    rope: { kind: 'rope', gen: rope, k: 2.2, alpha: 0.85, pal: ['#9fc3ff', '#cfe0ff', '#ffe2a6', '#f4bd5c'], cyc: 0,
      u: (t) => ({ u_sp: 0.5 * t, u_tw: 3, u_rho: 0.42 }), model: (t) => mul(RY(0.12 * t), RX(0.55 + 0.2 * Math.sin(0.1 * t))) },
    cell600: { kind: 's3', gen: cell600, k: 4, alpha: 0.6, pal: ['#6fd0ff', '#7f9cff', '#b08cff', '#f3b8ff'], cyc: 0,
      u: (t) => ({ u_r4: R4(0, 3, 0.13 * t, 1, 2, 0.21 * t), u_pw: 1.18, u_rmax: 9, u_cw: 1 }), model: (t) => RY(0.03 * t) },
    drum: { kind: 'drum', gen: drum, k: 7, alpha: 0.85, pal: ['#4f8dff', '#a9c8ff', '#ffd3b6', '#ff9878'], cyc: 0, u: (t) => ({ u_wt: drumW(t) }), model: (t) => RY(0.06 * t) },
    klein: { kind: 'klein', gen: klein, k: 2.4, alpha: 0.75, pal: ['#59d2c3', '#5fa8ff', '#8f86ff', '#c792ff'], cyc: 0,
      u: (t) => ({ u_gv: 0.25 * t, u_gu: 0.12 * t }), model: (t) => mul(RY(0.15 * t), RZ(0.25)) },
    zeta: { kind: 'zeta', gen: zetaLines, k: 1, alpha: 0.9, pal: ['#6385c4', '#9fb5de', '#ffdc92', '#ffc35a'], cyc: 0,
      u: (t, rel) => ({ u_rev: smooth(((rel == null ? 99 : rel) + 1.5) / 8) }), model: (t) => RY(0.1 * t) },
    cy: { kind: 'c2', gen: calabiYau, k: 4.2, alpha: 0.55, pal: ['#6cd3ff', '#8f7dff', '#ff8fc8', '#ffc77d'], cyc: 1,
      u: (t) => ({ u_r4: R4(0, 2, 0.07 * t, 1, 3, 0.05 * t), u_al: 0.5 + 0.18 * t }), model: (t) => mul(RY(0.08 * t), RX(0.3)) }
  };
  /* how the GPU is told each value (anything not listed is a float, or a 4×4 matrix) */
  A.UTYPE = { u_lm: 'i4', u_kn: 'f2', u_wt: 'f4' };

  /* ---------- colours: soft on dark; on white, the same hues as darker inks ---------- */
  A.ink = (c) => {
    const [r, g, b] = c, mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
    let h = 0, s = 0;
    if (d > 1e-6) { s = d / (1 - Math.abs(2 * l - 1)); h = mx === r ? ((g - b) / d + 6) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h /= 6; }
    const L = clamp(l * 0.62, 0.26, 0.46), S = Math.min(1, s * 1.08 + 0.05), C = (1 - Math.abs(2 * L - 1)) * S, X = C * (1 - Math.abs(((h * 6) % 2) - 1)), m = L - C / 2;
    const q = h < 1 / 6 ? [C, X, 0] : h < 2 / 6 ? [X, C, 0] : h < 3 / 6 ? [0, C, X] : h < 4 / 6 ? [0, X, C] : h < 5 / 6 ? [X, 0, C] : [C, 0, X];
    return [q[0] + m, q[1] + m, q[2] + m];
  };
  A.colours = (name, light) => { const P = A.FIG[name].pal.map(hx); return light ? P.map(A.ink) : P; };
  const pal = (P, cyc, c, l) => {
    const s = cyc ? (c - Math.floor(c)) * 4 : clamp(c, 0, 1) * 2.999, k = Math.floor(s); let f = s - k; f = f * f * (3 - 2 * f);
    const a = P[k], b = P[(k + 1) % 4]; return [(a[0] + (b[0] - a[0]) * f) * l, (a[1] + (b[1] - a[1]) * f) * l, (a[2] + (b[2] - a[2]) * f) * l];
  };

  /* ---------- the same kinds as the film's shaders, worked out here for still pictures: [point, colour, opacity] ---------- */
  const PROJ = {
    s3(q, x, U, k) { const r = mv4(U.u_r4, q), d = Math.max(U.u_pw - r[3], 0.03), p = [r[0] / d, r[1] / d, r[2] / d]; return [scl(p, k), U.u_cw ? 0.5 - 0.5 * r[3] : x[0], 1 - sstep(0.6 * U.u_rmax, U.u_rmax, Math.hypot(p[0], p[1], p[2]))]; },
    c2(q, x, U, k) { const r = mv4(U.u_r4, q); return [scl([r[0], r[2], Math.cos(U.u_al) * r[1] + Math.sin(U.u_al) * r[3]], k), x[0], 1]; },
    klein(q, x, U, k) { let u = q[0], v = q[1]; if (x[2] < 0.5) v += U.u_gv; else u = (((u + U.u_gu) % PI) + PI) % PI; return [scl(sub(kb(u, v), [0.15, 2.1, 0]), k), Math.sin(u), 1]; },
    sh(q, x, U, k) { const th = q[0], ph = q[1], Y = ylm(U.u_lm[0], U.u_lm[1], U.u_kn[0], th, ph) * (1 - U.u_s) + ylm(U.u_lm[2], U.u_lm[3], U.u_kn[1], th, ph) * U.u_s, r = (0.16 + Math.abs(Y)) * k;
      return [[r * Math.sin(th) * Math.cos(ph), r * Math.cos(th), r * Math.sin(th) * Math.sin(ph)], 0.5 + 0.5 * clamp(Y * 6, -1, 1), 0.3 + 0.7 * sstep(0, 0.3, Math.abs(Y))]; },
    zeta(q, x, U, k) { return [scl([q[0], q[1], q[2]], k), x[0], 1 - sstep(U.u_rev - 0.004, U.u_rev + 0.004, x[2])]; },
    drum(q, x, U, k) { const r = q[0], th = q[1], w = U.u_wt, h = w[0] * bj(0, 5.5201 * r) + w[1] * bj(2, 5.1356 * r) * Math.cos(2 * th) + w[2] * bj(1, 7.0156 * r) * Math.cos(th) + w[3] * bj(3, 9.761 * r) * Math.cos(3 * th);
      return [scl([r * Math.cos(th), h * 0.3, r * Math.sin(th)], k), 0.5 + 0.5 * clamp(h * 3, -1, 1), 1]; },
    rope(q, x, U, k) { const s = q[0], al = q[1] + U.u_sp + U.u_tw * s, K = kn(s), T = norm(sub(kn(s + 0.003), kn(s - 0.003))); let N = sub(K, [2 * Math.cos(2 * s), 0, 2 * Math.sin(2 * s)]); N = norm(sub(N, scl(T, dot(N, T))));
      const B = cross(T, N); return [scl(add(K, scl(add(scl(N, Math.cos(al)), scl(B, Math.sin(al))), U.u_rho)), k), x[0], 1]; }
  };

  /* ---------- still pictures ---------- */
  const segs = {};
  A.segments = (name) => segs[name] || (segs[name] = new Float32Array(A.FIG[name].gen()));
  const posed = {};
  /* the object at time t, turned: a world point, colour, lightness, opacity and place along its line for each segment end */
  function pose(name, t) {
    const key = name + '@' + t; if (posed[key]) return posed[key];
    const F = A.FIG[name], S = A.segments(name), U = F.u(t, null), M = F.model(t), n = S.length / 12, out = new Float32Array(n * 12), proj = PROJ[F.kind];
    for (let i = 0; i < n; i++) {
      const b = i * 12, x = [S[b + 8], S[b + 9], S[b + 10], S[b + 11]];
      for (let e = 0; e < 2; e++) {
        const [p, c, a] = proj([S[b + e * 4], S[b + e * 4 + 1], S[b + e * 4 + 2], S[b + e * 4 + 3]], x, U, F.k), w = mv4(M, [p[0], p[1], p[2], 1]), o = b + e * 5;
        out[o] = w[0]; out[o + 1] = w[1]; out[o + 2] = w[2]; out[o + 3] = c; out[o + 4] = a;
      }
      out[b + 10] = x[1]; out[b + 11] = x[3];
    }
    return (posed[key] = out);
  }
  /* draw it on a canvas, seen from (yaw, pitch) at a distance; `from`/`to` draw only part of each line (for drawing in).
     The lines fade out near the canvas edges (fade, a fraction of its size) and inside an ellipse kept clear for words
     (hole: [x, y, rx, ry], fractions of the canvas). */
  A.paint = function (cv, o, from, to) {
    const w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return false;
    const dpr = Math.min((window.devicePixelRatio || 1) * (cv.currentCSSZoom || 1), 2), W = Math.round(w * dpr), H = Math.round(h * dpr), ctx = cv.getContext('2d');
    if (from == null || cv.width !== W || cv.height !== H) { if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; } from = 0; }
    if (!from && !o.keep) ctx.clearRect(0, 0, W, H);
    to = to == null ? 1 : to;
    const F = A.FIG[o.fig], light = document.documentElement.dataset.theme === 'light', P = A.colours(o.fig, light), D = pose(o.fig, o.t || 0);
    const cp = Math.cos(o.pitch || 0), e = [o.dist * cp * Math.sin(o.yaw || 0), o.dist * Math.sin(o.pitch || 0), o.dist * cp * Math.cos(o.yaw || 0)];
    const VP = mul(persp(o.fov || 0.8, W / H, 0.5, 400, o.pan || 0), look(e, [0, o.lift || 0, 0], [0, 1, 0])), R = o.r || 8;
    const n = D.length / 12, buckets = new Map(), base = (o.alpha == null ? 1 : o.alpha) * F.alpha * (light ? 1.15 : 1);
    const sp = (wx, wy, wz) => { const c = mv4(VP, [wx, wy, wz, 1]); return c[3] > 0.5 ? [((c[0] / c[3]) * 0.5 + 0.5) * W, (0.5 - (c[1] / c[3]) * 0.5) * H, c[3]] : null; };
    for (let i = 0; i < n; i++) {
      const b = i * 12, f = D[b + 11]; if (f < from || f >= to) continue;
      const a = sp(D[b], D[b + 1], D[b + 2]), c = sp(D[b + 5], D[b + 6], D[b + 7]); if (!a || !c) continue;
      const mx = (a[0] + c[0]) / (2 * W), my = (a[1] + c[1]) / (2 * H), fd = o.fade || 0.12;
      let room = smooth(Math.min(mx, 1 - mx) / fd) * smooth(Math.min(my, 1 - my) / fd);
      if (o.hole) { const hx_ = (mx - o.hole[0]) / o.hole[2], hy = (my - o.hole[1]) / o.hole[3]; room *= sstep(0.75, 1.2, Math.hypot(hx_, hy)); }
      const depth = clamp(1.25 - (0.5 * ((a[2] + c[2]) / 2 - o.dist)) / R, 0.3, 1), al = base * depth * room * (D[b + 4] + D[b + 9]) * 0.5; if (al < 0.02) continue;
      const col = pal(P, F.cyc, (D[b + 3] + D[b + 8]) * 0.5, D[b + 10]), key = Math.round(col[0] * 20) + ',' + Math.round(col[1] * 20) + ',' + Math.round(col[2] * 20) + ',' + Math.round(al * 12);
      let pth = buckets.get(key); if (!pth) { pth = { p: new Path2D(), c: col, a: Math.round(al * 12) / 12 }; buckets.set(key, pth); }
      pth.p.moveTo(a[0], a[1]); pth.p.lineTo(c[0], c[1]);
    }
    ctx.lineWidth = (o.width || 1.1) * dpr; ctx.lineCap = 'round';
    buckets.forEach((q) => { ctx.strokeStyle = `rgba(${Math.round(clamp(q.c[0], 0, 1) * 255)},${Math.round(clamp(q.c[1], 0, 1) * 255)},${Math.round(clamp(q.c[2], 0, 1) * 255)},${Math.min(1, q.a)})`; ctx.stroke(q.p); });
    return true;
  };

  /* where each picture goes and how it is seen (pan moves an object sideways in the picture; a list draws several) */
  A.PRESET = {
    hero: [{ fig: 'sh', t: 13.3, yaw: 0.4, pitch: 0.3, dist: 17, fov: 0.8, alpha: 0.85, pan: -0.62, fade: 0.14, hole: [0.5, 0.47, 0.29, 0.36] },
      { fig: 'hopf', t: 2.6, yaw: 0.55, pitch: 0.3, dist: 21, fov: 0.8, alpha: 0.9, pan: 0.6, fade: 0.14, hole: [0.5, 0.47, 0.29, 0.36] }],
    end: [{ fig: 'rope', t: 3, yaw: 0.3, pitch: 0.45, dist: 21, fov: 0.8, alpha: 0.75, pan: -0.6, fade: 0.16, hole: [0.5, 0.5, 0.3, 0.42] },
      { fig: 'cy', t: 14, yaw: -0.5, pitch: 0.35, dist: 20, fov: 0.8, alpha: 0.75, pan: 0.6, fade: 0.16, hole: [0.5, 0.5, 0.3, 0.42] }],
    courses: { fig: 'cy', t: 22, yaw: 0.4, pitch: 0.3, dist: 18.5, fov: 0.8, alpha: 0.85 },
    study: { fig: 'sh', t: 10.5, yaw: 0.3, pitch: 0.25, dist: 15.1, fov: 0.8, alpha: 0.9 },
    review: { fig: 'klein', t: 4, yaw: 0.8, pitch: 0.15, dist: 17.6, fov: 0.8, alpha: 0.85, lift: 0.5 },
    tests: { fig: 'cell600', t: 6, yaw: 0.2, pitch: 0.2, dist: 17.6, fov: 0.8, alpha: 0.85 },
    plan: { fig: 'drum', t: 1.4, yaw: 0.3, pitch: 0.55, dist: 17.6, fov: 0.8, alpha: 0.9 },
    sets: { fig: 'rope', t: 2, yaw: 0.2, pitch: 0.5, dist: 18.5, fov: 0.8, alpha: 0.85 },
    activity: { fig: 'zeta', t: 3, yaw: 0.6, pitch: 0.75, dist: 19.3, fov: 0.8, alpha: 0.9 }
  };
  const LESSON = ['rope', 'klein', 'sh', 'drum', 'cell600', 'cy', 'hopf', 'zeta'];
  A.forLesson = (id) => { let h = 0; for (const ch of String(id)) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return 'lesson-' + LESSON[h % LESSON.length]; };
  A.PRESET.hopf = { fig: 'hopf', t: 2.6, yaw: 0.55, pitch: 0.3, dist: 18, fov: 0.8, alpha: 0.9 };
  LESSON.forEach((f, i) => { const base = A.PRESET[{ rope: 'sets', klein: 'review', sh: 'study', drum: 'plan', cell600: 'tests', cy: 'courses', hopf: 'hopf', zeta: 'activity' }[f]]; A.PRESET['lesson-' + f] = Object.assign({}, base, { t: base.t + 3 * i + 1, alpha: (base.alpha || 1) * 0.8 }); });

  /* draw every canvas[data-art] inside root; the one marked data-reveal draws itself in the first time. Returns a function
     that lets them go. */
  const shown = {};
  A.mount = function (root) {
    const cvs = Array.from(root.querySelectorAll('canvas[data-art]')), raf = [];
    const reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    const list = (cv) => [].concat(A.PRESET[cv.dataset.art] || []).map((o, i) => (i ? Object.assign({ keep: true }, o) : o));
    const still = (cv) => list(cv).forEach((o) => A.paint(cv, o));
    const reveal = (cv) => {
      const L = list(cv); if (!L.length) return;
      if (reduced || shown[cv.dataset.art]) { still(cv); return; }
      shown[cv.dataset.art] = true;
      let t0 = 0, done = 0;
      const step = (now) => {
        if (!t0) t0 = now;
        const k = smoother((now - t0) / 1600);
        if (!L.every((o) => A.paint(cv, o, done, k))) { still(cv); return; }
        done = k; if (k < 1) raf[0] = requestAnimationFrame(step);
      };
      raf[0] = requestAnimationFrame(step);
    };
    /* draw after the page has laid out, a picture at a time, so the page itself comes first */
    const idle = window.requestIdleCallback || ((f) => setTimeout(f, 30));
    cvs.forEach((cv) => idle(() => { if (cv.isConnected) (cv.dataset.reveal ? reveal : still)(cv); }));
    let tm = 0;
    const ro = window.ResizeObserver ? new ResizeObserver(() => { clearTimeout(tm); tm = setTimeout(() => cvs.forEach((cv) => cv.isConnected && still(cv)), 140); }) : null;
    if (ro) cvs.forEach((cv) => ro.observe(cv));
    const onTheme = () => cvs.forEach((cv) => cv.isConnected && still(cv));
    document.addEventListener('el-theme', onTheme);
    return () => { if (ro) ro.disconnect(); clearTimeout(tm); raf.forEach((r) => cancelAnimationFrame(r)); document.removeEventListener('el-theme', onTheme); };
  };
})();
