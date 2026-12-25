/* Fresh Beyond: pictures for probability, on js/la-kit.js. They work in the notes (!fig) and in the films (kind "la"), and each
   one is a pure function of the time: chance comes from a fixed seed, so a picture is the same every time it is drawn.
   `at` is a sentence in a film, `t` seconds in a figure. Every picture is centred on (cx, cy).
   dice     { s, vals: 'sum'|'max'|'diff', marks: [{ sum|min|max|diff|a|b|any: v, dbl, ge: 1 (at least), col, at }] }   the 36 rolls of two dice
   tree     { br: [{ lab, p, col, end, ch: [...] }], w, hh, seq: [{ at }, …] (one a level), runs: [{ path: [0, 1], col, at }] }
   crowd    { n, per, r, marks: [{ n, from, col, ring: 1, at }] }          n people as dots, groups coloured in one after another
   hist     { p: [...] | seq: [{ p, at }], x0, labs, w, hh, max, vals, mean: 1, curve: 1, fit: 1 (each of a seq fills the width), marks: [{ i|from, to, col, at }] }
   pdf      { f: ['normal', 0, 1], x: [a, b], max, w, hh, ticks: [..], runs: [{ a: [from, to], b: [from, to], col, at, dur }],
              pts: [{ x, lab, col, at }], marks: [{ f, col, lab, lx, at }] (more curves) }
              f: normal m s · exp l · unif a b · tri a b · lin (2x on 0…1) · hump (6x(1−x)) · gamma n l
   galton   { rows, n, s, p, gap, curve }                                 balls fall through pegs
   paths    { src: 'pm'|'coin'|'die'|'cauchy', p, avg, n, m, y: [a, b], w, hh, mu, env, lines: [{ v, lab, col }], from, seed, dur, wall: [lo, hi] }
   square   { rule: 'meet'|'circle'|'sum'|'prod'|'less'|'stick', d, dots, w, seed, dur, labs: ['x', 'y'] }      a unit square, a region and random points
   doors    { seq: [{ pick, open: [2], car, swap, at }], s }               three doors, a car and two goats
   darts    { r, n, at }      cloud { r: correlation, w, n, col, at }      nets { n, w, hh, seed, at }   (confidence intervals, misses in rose)
   mosaic   { b: [{ w, lab, p, col }], w, hh, only: 1, marks: [{ at }, …] }   a square cut into columns, then each column cut again */
(function (root) {
  'use strict';
  const L = root.LA; if (!L) return;
  const { C, col, alpha, STILL, cl, lerp, ease, line, arrow, text, num, ITEMS, KINDS } = L, TAU = Math.PI * 2;
  const T = (q, d) => q && q._t != null ? q._t : q && q.t != null ? q.t : d || 0;
  const inn = (q, t, d, dur) => STILL ? 1 : cl((t - T(q, d)) / (dur || .6));
  const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect ? g.roundRect(x, y, w, h, r) : g.rect(x, y, w, h); };
  const rng = seed => { let a = seed >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let z = Math.imul(a ^ a >>> 15, 1 | a); z = z + Math.imul(z ^ z >>> 7, 61 | z) ^ z; return ((z ^ z >>> 14) >>> 0) / 4294967296; }; };
  const ink = (g, s, x, y, px) => { g.fillStyle = '#13251f'; g.font = `700 ${px}px Jost, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, x, y); };
  const sans = (g, s, x, y, c, px, al) => text(g, String(s), x, y, c, px, al || 'center', '500');

  /* ---------- the maths, also used by the labs and the tests ---------- */
  const fact = n => { let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; };
  const binom = (n, p) => { const q = []; let c = 1; for (let k = 0; k <= n; k++) { q.push(c * Math.pow(p, k) * Math.pow(1 - p, n - k)); c = c * (n - k) / (k + 1); } return q; };
  const poisson = (m, n) => Array.from({ length: n + 1 }, (_, k) => Math.exp(-m) * Math.pow(m, k) / fact(k));
  const conv = (a, b) => { const r = Array(a.length + b.length - 1).fill(0); a.forEach((x, i) => b.forEach((y, j) => { r[i + j] += x * y; })); return r; };
  const sums = (p, n) => { let r = p; for (let i = 1; i < n; i++) r = conv(r, p); return r; };
  const mean = (p, x0) => p.reduce((s, v, i) => s + v * (i + (x0 || 0)), 0);
  const variance = p => { const m = mean(p); return p.reduce((s, v, i) => s + v * (i - m) * (i - m), 0); };
  function dens(f) {
    const [n, a, b] = Array.isArray(f) ? f : [f];
    return n === 'normal' ? x => Math.exp(-(x - (a || 0)) * (x - (a || 0)) / (2 * (b || 1) * (b || 1))) / ((b || 1) * Math.sqrt(TAU))
      : n === 'exp' ? x => x < 0 ? 0 : a * Math.exp(-a * x) : n === 'unif' ? x => x < a || x > b ? 0 : 1 / (b - a)
        : n === 'tri' ? x => x <= a || x >= b ? 0 : (1 - Math.abs(x - (a + b) / 2) / ((b - a) / 2)) * 2 / (b - a)
          : n === 'lin' ? x => x < 0 || x > 1 ? 0 : 2 * x : n === 'hump' ? x => x < 0 || x > 1 ? 0 : 6 * x * (1 - x)
            : x => x < 0 ? 0 : Math.pow(b, a) * Math.pow(x, a - 1) * Math.exp(-b * x) / fact(a - 1);
  }
  const PR = L.pr = { rng, fact, binom, poisson, conv, sums, mean, variance, dens };

  /* ---------- pictures ---------- */
  function dice(g, it, k, t) {
    const s = it.s || 54, x0 = it.cx - 3 * s + 14, y0 = it.cy - 3 * s + 14, G = g.globalAlpha, val = (a, b) => it.vals === 'max' ? Math.max(a, b) : it.vals === 'diff' ? Math.abs(a - b) : it.vals === 'min' ? Math.min(a, b) : a + b;
    const hit = (q, a, b) => { const c = (v, w) => q.ge ? v >= w : q.le ? v <= w : v === w; return q.sum != null ? c(a + b, q.sum) : q.max != null ? c(Math.max(a, b), q.max) : q.min != null ? c(Math.min(a, b), q.min) : q.diff != null ? c(Math.abs(a - b), q.diff) : q.a != null ? c(a, q.a) : q.b != null ? c(b, q.b) : q.any != null ? a === q.any || b === q.any : q.dbl ? a === b : false; };
    for (let i = 1; i <= 6; i++) { g.globalAlpha = G * cl(k * 2); sans(g, i, x0 - 20, y0 + (i - .5) * s, C.gold, 20); sans(g, i, x0 + (i - .5) * s, y0 - 20, C.blue, 20); }
    for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) {
      const x = x0 + (b - 1) * s, y = y0 + (a - 1) * s; g.globalAlpha = G * cl(k * 2.4 - (a + b) / 12); g.fillStyle = 'rgba(240,244,232,.07)'; rr(g, x + 2, y + 2, s - 4, s - 4, 6); g.fill();
      (it.marks || []).forEach((q, i) => { const z = hit(q, a, b) ? inn(q, t, .6 + i * 1.2 + (a + b) * .03, .5) : 0; if (z <= 0) return; g.globalAlpha = G * z; if (q.ring) { g.strokeStyle = col(q.col || 'rose'); g.lineWidth = 3.4; rr(g, x + 4, y + 4, s - 8, s - 8, 6); g.stroke(); } else { g.fillStyle = alpha(q.col || 'gold', .62); rr(g, x + 2, y + 2, s - 4, s - 4, 6); g.fill(); } });
      g.globalAlpha = G * cl(k * 2.4 - (a + b) / 12); if (it.vals !== 0) sans(g, val(a, b), x + s / 2, y + s / 2 + 1, C.ink, s * .38);
    } g.globalAlpha = G;
  }
  function tree(g, it, k, t) {
    const W = it.w || 520, H = it.hh || 330, G = g.globalAlpha, S = it.seq || []; let D = 1; (function dep(b, d) { D = Math.max(D, d); b.forEach(q => q.ch && dep(q.ch, d + 1)); })(it.br, 1);
    const leaves = b => b.reduce((s, q) => s + (q.ch ? leaves(q.ch) : 1), 0), ends = it.br.some(function e(q) { return q.end || (q.ch || []).some(e); }) ? 118 : 30, dx = (W - ends) / D, x0 = it.cx - W / 2;
    const hot = path => { let c = null; (it.runs || []).forEach(q => { const a = inn(q, t, 99); if (a > 0 && path.every((v, i) => q.path[i] === v)) c = [q.col || 'gold', a]; }); return c; };
    (function go(b, d, x, y, h, path) { const N = leaves(b); let y1 = y - h / 2; b.forEach((q, i) => {
      const hh = h * (q.ch ? leaves(q.ch) : 1) / N, yy = y1 + hh / 2, a = inn(S[d], t, .4 + d * 1.1), P = path.concat(i), z = hot(P), c = z ? z[0] : q.col || 'lime'; y1 += hh; if (a <= 0) return; const f = ease(a), X = x + dx - 26, off = d ? 24 : 6;
      g.globalAlpha = G * a; line(g, x + off, y, lerp(x + off, X, f), lerp(y, yy, f), z ? col(c) : alpha(c, .6), z ? 5 : 2.6); const mx = lerp(x + off, X, .52), my = lerp(y, yy, .52); if (q.p) sans(g, q.p, mx, my + (yy <= y ? -17 : 17), z ? col(c) : C.ink, it.ppx || 19);
      g.fillStyle = '#14382f'; g.beginPath(); g.arc(x + dx, yy, 24, 0, TAU); g.fill(); g.strokeStyle = col(c); g.lineWidth = z ? 4 : 2.2; g.stroke(); sans(g, q.lab, x + dx, yy + 1, C.ink, String(q.lab).length > 2 ? 14 : 20); if (q.end) { g.globalAlpha = G * (z ? 1 : a * .9); sans(g, q.end, x + dx + 36, yy, z ? col(c) : C.dim, 19, 'left'); } if (q.ch) go(q.ch, d + 1, x + dx, yy, hh, P); }); })(it.br, 0, x0, it.cy, H, []); g.globalAlpha = G;
  }
  function crowd(g, it, k, t) {
    const n = it.n || 100, c = it.per || Math.ceil(Math.sqrt(n * 1.5)), rows = Math.ceil(n / c), r = it.r || Math.min(560 / c, 360 / rows) * .4, s = r / .4, x0 = it.cx - c * s / 2, y0 = it.cy - rows * s / 2, G = g.globalAlpha;
    for (let i = 0; i < n; i++) { const x = x0 + (i % c + .5) * s, y = y0 + (Math.floor(i / c) + .5) * s; let f = 'rgba(228,238,178,.26)', z = null, sz = 1; (it.marks || []).forEach((q, j) => { const from = q.from || 0; if (i < from || i >= from + q.n) return; const a = inn(q, t, .8 + j * 1.3 + (i - from) / q.n * .6, .4); if (a <= 0) return; if (q.ring) z = [q.col, a]; else { f = q.dim ? 'rgba(228,238,178,.10)' : a > .5 ? col(q.col || 'gold') : f; sz = q.dim ? 1 : 1 + .3 * Math.sin(Math.PI * a); } });
      g.globalAlpha = G * cl(k * 2.5 - i / n); g.fillStyle = f; g.beginPath(); g.arc(x, y, r * .82 * sz, 0, TAU); g.fill(); if (z) { g.globalAlpha = G * z[1]; g.strokeStyle = col(z[0] || 'rose'); g.lineWidth = Math.max(2, r * .26); g.beginPath(); g.arc(x, y, r * 1.02, 0, TAU); g.stroke(); } } g.globalAlpha = G;
  }
  function hist(g, it, k, t) {
    const S = it.seq || [{ p: it.p, t: 0 }], W = it.w || 540, H = it.hh || 290, x0 = it.cx - W / 2, y1 = it.cy + H / 2 - 4, G = g.globalAlpha, tm = i => i ? T(S[i], 1.2 + (i - 1) * 2.2) : 0; let j = 0; for (let i = 0; i < S.length; i++) if (STILL || t >= tm(i)) j = i;
    const f = STILL || !j ? 1 : ease(cl((t - tm(j)) / (it.fit ? .9 : 1.1))), B = S[j], A = it.fit ? { p: B.p.map(() => 0) } : S[Math.max(0, j - 1)], n = it.fit ? B.p.length : Math.max(...S.map(q => q.p.length)), P = Array.from({ length: n }, (_, i) => lerp(A.p[i] || 0, B.p[i] || 0, f)), mx = (!it.fit && it.max) || Math.max(...(it.fit ? B.p : S.flatMap(q => q.p))) * 1.12, w = W / n, X = i => x0 + (i + .5) * w, x00 = it.x0 || 0, step = it.step || (n > 24 ? 5 : n > 14 ? 2 : 1);
    g.globalAlpha = G * cl(k * 2); line(g, x0 - 8, y1, x0 + W + 8, y1, C.axis, 2);
    P.forEach((v, i) => { let c = it.col || 'lime'; (it.marks || []).forEach((q, m) => { if ((q.i != null ? i === q.i : i >= (q.from || 0) && i <= (q.to == null ? 1e9 : q.to)) && inn(q, t, 1.2 + m) > .3) c = q.col || 'gold'; }); const h = Math.min(H, H * v / mx) * ease(cl(k * 1.8 - i / n * .6)); g.globalAlpha = G; g.fillStyle = alpha(c, .58); const b = Math.max(1, w * (n > 30 ? .92 : .76)); g.fillRect(X(i) - b / 2, y1 - h, b, h); if (v > 0) { g.fillStyle = col(c); g.fillRect(X(i) - b / 2, y1 - h, b, 3); } g.globalAlpha = G * cl(k * 2); if (it.labs !== 0 && i % step === 0) sans(g, it.labs ? it.labs[i] : i + x00, X(i), y1 + 21, C.dim, Math.min(18, it.lpx || 18)); if (it.vals && v > .0004) sans(g, Array.isArray(it.vals) ? it.vals[i] : String(+v.toFixed(it.dp || 2)), X(i), y1 - h - 15, C.ink, Math.min(18, w * .42)); });
    const m = mean(P), sd = Math.sqrt(variance(P)); if (it.curve) { const a = it.curve === 1 ? inn(null, t, (S.length > 1 ? tm(S.length - 1) : 0) + 1.6, 1) : inn(it.curve, t, 0, 1), N = dens(['normal', m, sd]); if (a > 0) { g.globalAlpha = G * a; g.strokeStyle = C.gold2; g.lineWidth = 3.4; g.beginPath(); for (let i = 0; i <= 160; i++) { const u = -.5 + n * i / 160, y = y1 - H * N(u) / mx; i ? g.lineTo(x0 + (u + .5) * w, y) : g.moveTo(x0 + (u + .5) * w, y); } g.stroke(); } }
    if (it.mean) { const a = it.mean === 1 ? cl((t - 1) / .6) : inn(it.mean, t, 0); if (a > 0) { const x = X(m), y2 = y1 - H * 1.02; g.globalAlpha = G * a; line(g, x, y1, x, lerp(y1, y2, ease(a)), C.rose, 2.8, [8, 7]); sans(g, it.mlab || 'mean ' + num(m + x00), x, y2 - 14, C.rose, 20); } }
    g.globalAlpha = G; if (B.lab) { g.globalAlpha = G * f; sans(g, B.lab, it.lx != null ? it.cx + it.lx : it.cx, y1 - H - 8, C.gold2, 21); g.globalAlpha = G; }
  }
  function pdf(g, it, k, t) {
    const W = it.w || 560, H = it.hh || 270, [a, b] = it.x, x0 = it.cx - W / 2, y1 = it.cy + H / 2, f = dens(it.f), G = g.globalAlpha, X = v => x0 + (v - a) / (b - a) * W; let mx = it.max; if (!mx) { mx = 0; for (let i = 0; i <= 300; i++) mx = Math.max(mx, f(a + (b - a) * i / 300)); mx *= 1.1; } const Y = v => y1 - Math.min(H * 1.05, H * v / mx);
    (it.runs || []).forEach((q, i) => { const d = T(q, 1 + i * 2), z = STILL ? 1 : ease(cl((t - d) / (q.dur || 1.6))); if (!STILL && t < d) return; const u = lerp(q.a[0], q.a[1] == null ? q.a[0] : q.a[1], z), v = lerp(q.b[0], q.b[1] == null ? q.b[0] : q.b[1], z); if (v <= u) return; g.globalAlpha = G; g.fillStyle = alpha(q.col || 'gold', .5); g.beginPath(); g.moveTo(X(u), y1); for (let j = 0; j <= 120; j++) { const s = u + (v - u) * j / 120; g.lineTo(X(s), Y(f(s))); } g.lineTo(X(v), y1); g.fill(); });
    const curve = (h, c, z, w) => { g.strokeStyle = col(c); g.lineWidth = w || 3.6; g.lineJoin = 'round'; g.beginPath(); const N = Math.round(260 * z); for (let i = 0; i <= N; i++) { const s = a + (b - a) * i / 260; i ? g.lineTo(X(s), Y(h(s))) : g.moveTo(X(s), Y(h(s))); } g.stroke(); };
    g.globalAlpha = G * cl(k * 2); line(g, x0 - 8, y1, x0 + W + 8, y1, C.axis, 2); (it.ticks || []).forEach(v => { const [p, s] = Array.isArray(v) ? v : [v, num(v)]; line(g, X(p), y1 - 5, X(p), y1 + 5, C.axis, 1.8); sans(g, s, X(p), y1 + 23, C.dim, 18); });
    curve(f, it.col || 'lime', ease(k)); (it.marks || []).forEach((q, i) => { const z = inn(q, t, 1 + i, 1); if (z <= 0) return; g.globalAlpha = G; curve(dens(q.f), q.col || 'blue', z); if (q.lab) { g.globalAlpha = G * z; sans(g, q.lab, X(q.lx), Y(dens(q.f)(q.lx)) - 18, col(q.col || 'blue'), 19); } });
    (it.pts || []).forEach(q => { const z = inn(q, t, .8); if (z <= 0) return; g.globalAlpha = G * z; const h = q.y != null ? y1 - H * q.y : Y(f(q.x)); line(g, X(q.x), y1, X(q.x), lerp(y1, h, ease(z)), col(q.col || 'rose'), 2.6, q.dash === 0 ? null : [7, 6]); if (q.lab) sans(g, q.lab, X(q.x) + (q.lx || 0), h - 16 + (q.ly || 0), col(q.col || 'rose'), 20); }); g.globalAlpha = G;
  }
  // where ball j of a Galton board goes: rights in each row, from the seed
  const drops = (n, rows, p, seed) => { const R = rng(seed || 7); return Array.from({ length: n }, () => Array.from({ length: rows }, () => R() < p ? 1 : 0)); };
  function galton(g, it, k, t) {
    const R = it.rows || 8, n = it.n || 120, s = it.s || Math.min(46, 420 / (R + 1)), h = s * .62, G = g.globalAlpha, B = it._B || (it._B = drops(n, R, it.p == null ? .5 : it.p, it.seed)), gap = it.gap || .06, dt = it.dt || .16, T0 = it._w != null ? it._w : .5, H = it.hh || 150, y0 = it.cy - (R * h + H) / 2 - 6, yb = y0 + R * h + H + 14, r = Math.min(6, s * .16);
    const cnt = Array(R + 1).fill(0), top = Math.max(...B.reduce((a, b) => { a[b.reduce((x, y) => x + y, 0)]++; return a; }, Array(R + 1).fill(0))), u = Math.min(r * 1.9, H / top); g.globalAlpha = G * cl(k * 2);
    for (let i = 0; i < R; i++) for (let j = 0; j <= i; j++) { g.fillStyle = alpha('lime', .55); g.beginPath(); g.arc(it.cx + (j - i / 2) * s, y0 + i * h, 3.4, 0, TAU); g.fill(); }
    for (let j = 0; j <= R + 1; j++) line(g, it.cx + (j - (R + 1) / 2) * s, yb - H - 2, it.cx + (j - (R + 1) / 2) * s, yb, 'rgba(228,238,178,.25)', 1.4); line(g, it.cx - (R + 1) / 2 * s, yb, it.cx + (R + 1) / 2 * s, yb, C.axis, 2);
    const fly = []; g.fillStyle = C.gold; B.forEach((b, j) => { const q = STILL ? 99 : (t - T0 - j * gap) / dt; if (q <= 0) return; if (q >= R + 2) { cnt[b.reduce((x, y) => x + y, 0)]++; return; } fly.push([b, q]); });
    cnt.forEach((c, j) => { const x = it.cx + (j - R / 2) * s; g.fillStyle = alpha('gold', .7); if (c) { g.fillRect(x - s * .38, yb - c * u, s * .76, c * u); } if (it.vals && c) sans(g, c, x, yb + 18, C.dim, 16); });
    fly.forEach(([b, q]) => { const i = Math.floor(q), f = q - i; let a = 0; for (let m = 0; m < Math.min(i, R); m++) a += b[m] ? .5 : -.5; const d = i < R ? (b[i] ? .5 : -.5) : 0, x = it.cx + (a + d * f) * s, y = i < R ? y0 + (i + f * f) * h - 10 - Math.sin(Math.PI * f) * 5 : lerp(y0 + R * h - 10, yb - 8, cl((q - R) / 2) ** 2); g.fillStyle = C.gold2; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); });
    if (it.curve) { const a = STILL ? 1 : cl((t - T0 - n * gap - R * dt - .3) / 1); if (a > 0) { const p = it.p == null ? .5 : it.p, sd = Math.sqrt(R * p * (1 - p)), N = dens(['normal', R * p, sd]); g.globalAlpha = G * a; g.strokeStyle = C.rose; g.lineWidth = 3; g.beginPath(); for (let i = 0; i <= 120; i++) { const v = -.5 + (R + 1) * i / 120, y = yb - n * N(v) * u; i ? g.lineTo(it.cx + (v - R / 2) * s, y) : g.moveTo(it.cx + (v - R / 2) * s, y); } g.stroke(); } } g.globalAlpha = G;
  }
  // m sample paths of n steps: sums, or running averages, of a source of chance
  function sample(it) {
    const n = it.n || 100, m = it.m || 4, R = rng(it.seed || 11), p = it.p == null ? .5 : it.p, d = { pm: () => R() < p ? 1 : -1, coin: () => R() < p ? 1 : 0, die: () => 1 + Math.floor(R() * 6), cauchy: () => Math.tan(Math.PI * (R() - .5)) }[it.src || 'pm'];
    return Array.from({ length: m }, () => { let s = it.from || 0; const q = [it.avg ? null : s]; for (let i = 1; i <= n; i++) { if (it.wall && (s <= it.wall[0] || s >= it.wall[1])) break; s += d(); q.push(it.avg ? s / i : s); } return q; });
  }
  function paths(g, it, k, t) {
    const P = it._P || (it._P = sample(it)), n = it.n || 100, W = it.w || 560, H = it.hh || 320, x0 = it.cx - W / 2, y0 = it.cy - H / 2, [a, b] = it.y, X = i => x0 + W * i / n, Y = v => y0 + H * (b - v) / (b - a), G = g.globalAlpha, z = STILL ? 1 : cl((t - (it._w != null ? it._w : .6)) / (it.dur || 5)), CS = it.cols || ['gold', 'blue', 'rose', 'green', 'violet', 'lime'];
    g.globalAlpha = G * cl(k * 2); line(g, x0, y0, x0, y0 + H, C.axis, 1.8); line(g, x0, Y(it.base != null ? it.base : Math.max(a, 0)), x0 + W, Y(it.base != null ? it.base : Math.max(a, 0)), C.axis, 1.8);
    if (it.env) [1, -1].forEach(s => { g.strokeStyle = alpha('lime', .8); g.setLineDash([8, 7]); g.lineWidth = 2; g.beginPath(); let on = 0; for (let i = it.avg ? 1 : 0; i <= n; i++) { const e = it.env * (it.avg ? 1 / Math.sqrt(i) : Math.sqrt(i)), v = (it.mu || 0) + s * e; if (v > b || v < a) continue; on++ ? g.lineTo(X(i), Y(v)) : g.moveTo(X(i), Y(v)); } g.stroke(); g.setLineDash([]); });
    (it.lines || []).forEach(q => { line(g, x0, Y(q.v), x0 + W, Y(q.v), col(q.col || 'lime'), 2.2, q.solid ? null : [8, 7]); if (q.lab) sans(g, q.lab, x0 - 10, Y(q.v), col(q.col || 'lime'), 18, 'right'); }); (it.ticks || []).forEach(v => sans(g, v, X(v), y0 + H + 18, C.dim, 17));
    g.save(); g.beginPath(); g.rect(x0 - 2, y0 - 4, W + 14, H + 8); g.clip(); g.globalAlpha = G; P.forEach((q, j) => { const N = Math.min(q.length - 1, z * n), i1 = Math.floor(N), many = P.length > 8; g.strokeStyle = alpha(CS[j % CS.length], many ? .35 : .95); g.lineWidth = many ? 1.6 : 2.6; g.lineJoin = 'round'; g.beginPath(); const s0 = it.avg ? 1 : 0; for (let i = s0; i <= i1; i++) i > s0 ? g.lineTo(X(i), Y(q[i])) : g.moveTo(X(i), Y(q[i])); g.stroke(); if (i1 >= s0 && !many) { g.fillStyle = col(CS[j % CS.length]); g.beginPath(); g.arc(X(i1), Y(q[i1]), 5, 0, TAU); g.fill(); } }); g.restore(); g.globalAlpha = G;
  }
  const RULE = { meet: d => (x, y) => Math.abs(x - y) < d, circle: () => (x, y) => x * x + y * y < 1, sum: d => (x, y) => x + y < d, prod: d => (x, y) => x * y < d, stick: () => (x, y) => Math.min(x, y) < .5 && Math.max(x, y) > .5 && Math.abs(x - y) < .5, less: d => (x, y) => y < d * x };
  function square(g, it, k, t) {
    const W = it.w || 320, x0 = it.cx - W / 2, y1 = it.cy + W / 2, G = g.globalAlpha, f = RULE[it.rule || 'meet'](it.d == null ? .25 : it.d), N = it.dots || 0, X = v => x0 + v * W, Y = v => y1 - v * W; g.globalAlpha = G * cl(k * 2); g.fillStyle = 'rgba(240,244,232,.06)'; g.fillRect(x0, y1 - W, W, W);
    const ra = it.region ? inn(it.region, t, 0, 1) : cl(k); if (ra > 0) { g.globalAlpha = G * ra; g.fillStyle = alpha('gold', .3); const M = 160; for (let i = 0; i < M; i++) { let s = null; for (let j = 0; j <= M; j++) { const on = j < M && f((i + .5) / M, (j + .5) / M); if (on && s == null) s = j; if (!on && s != null) { g.fillRect(X(i / M), Y(j / M), W / M + .6, W * (j - s) / M); s = null; } } } }
    g.globalAlpha = G * cl(k * 2); g.strokeStyle = C.lime; g.lineWidth = 2.2; g.strokeRect(x0, y1 - W, W, W); const lb = it.labs || ['0', '1']; if (it.ax) { sans(g, it.ax[0], it.cx, y1 + 26, C.ink, 19); g.save(); g.translate(x0 - 24, it.cy); g.rotate(-Math.PI / 2); sans(g, it.ax[1], 0, 0, C.ink, 19); g.restore(); } sans(g, lb[0], x0, y1 + 20, C.dim, 17); sans(g, lb[1], x0 + W, y1 + 20, C.dim, 17);
    if (N) { const D = it._D || (it._D = (() => { const R = rng(it.seed || 5); return Array.from({ length: N }, () => [R(), R()]); })()), m = STILL ? N : Math.floor(N * cl((t - (it._w != null ? it._w : .8)) / (it.dur || 5))); let hit = 0; g.globalAlpha = G; for (let i = 0; i < m; i++) { const [x, y] = D[i], on = f(x, y); hit += on; g.fillStyle = on ? C.gold2 : alpha('blue', .75); g.beginPath(); g.arc(X(x), Y(y), N > 500 ? 1.8 : 3, 0, TAU); g.fill(); } if (m && it.count !== 0) sans(g, `${hit} of ${m}`, it.cx, y1 - W - 20, C.gold2, 21); } g.globalAlpha = G;
  }
  function doors(g, it, k, t) {
    const S = it.seq, s = it.s || 150, G = g.globalAlpha, h = s * 1.5; let j = 0; for (let i = 0; i < S.length; i++) if (STILL || t >= (i ? T(S[i], 1 + (i - 1) * 2) : 0)) j = i; const q = S[j], f = STILL || !j ? 1 : ease(cl((t - T(S[j], 1 + (j - 1) * 2)) / .8)), pr = S[Math.max(0, j - 1)];
    for (let i = 0; i < 3; i++) { const x = it.cx + (i - 1) * s * 1.18, y = it.cy, op = (q.open || []).includes(i), was = (pr.open || []).includes(i), o = op ? was && j ? 1 : f : 0; g.globalAlpha = G * cl(k * 2.4 - i * .3); g.fillStyle = '#0a1914'; rr(g, x - s / 2, y - h / 2, s, h, 8); g.fill(); g.strokeStyle = alpha('lime', .6); g.lineWidth = 2; g.stroke();
      if (o > 0) { g.globalAlpha = G * o; if (q.car === i || it.car === i) { g.fillStyle = C.gold; rr(g, x - s * .34, y + 4, s * .68, s * .2, 8); g.fill(); rr(g, x - s * .19, y - s * .13, s * .38, s * .2, 9); g.fill(); g.fillStyle = C.ink; [-.2, .2].forEach(d => { g.beginPath(); g.arc(x + d * s, y + s * .22, s * .085, 0, TAU); g.fill(); }); } else { g.fillStyle = C.ink; rr(g, x - s * .24, y - s * .06, s * .42, s * .24, 12); g.fill(); g.beginPath(); g.ellipse(x + s * .24, y - s * .12, s * .11, s * .09, .3, 0, TAU); g.fill(); g.strokeStyle = C.ink; g.lineWidth = 5; [-.16, -.06, .06, .13].forEach(d => { g.beginPath(); g.moveTo(x + d * s, y + s * .14); g.lineTo(x + d * s, y + s * .34); g.stroke(); }); g.lineWidth = 3.4; g.beginPath(); g.arc(x + s * .17, y - s * .25, s * .1, .2, 1.9); g.stroke(); } }
      const dw = s * (1 - o * .86); g.globalAlpha = G * cl(k * 2.4 - i * .3); const pk = q.pick === i; g.fillStyle = pk ? '#7a5a22' : '#1c4a3c'; rr(g, x - s / 2, y - h / 2, dw, h, 8); g.fill(); g.strokeStyle = pk ? C.gold : C.lime; g.lineWidth = pk ? 5 : 2.4; g.stroke(); if (o < .3) { sans(g, i + 1, x, y - 8, pk ? C.gold2 : C.ink, s * .36); g.fillStyle = C.gold2; g.beginPath(); g.arc(x + s * .36, y + 14, 5, 0, TAU); g.fill(); }
      if (pk) { sans(g, q.plab || 'your door', x, y + h / 2 + 24, C.gold, 20); } if (q.p && q.p[i]) sans(g, q.p[i], x, y - h / 2 - 22, C.gold2, 22); } g.globalAlpha = G;
  }
  function mosaic(g, it, k, t) {
    const W = it.w || 420, H = it.hh || 330, x0 = it.cx - W / 2, y1 = it.cy + H / 2, G = g.globalAlpha, S = it.marks || [], a1 = inn(S[0], t, .4, .8), a2 = inn(S[1], t, 1.8, .9), a3 = it.only ? inn(S[2], t, 3.4, .9) : 0; let x = x0; g.globalAlpha = G * cl(k * 2); g.fillStyle = 'rgba(240,244,232,.08)'; g.fillRect(x0, it.cy - H / 2, W, H);
    it.b.forEach((q, i) => { const w = W * q.w, c = q.col || ['gold', 'blue', 'green', 'rose'][i % 4]; g.globalAlpha = G * a1 * (1 - .85 * a3); g.fillStyle = alpha(c, .22); g.fillRect(x + 1, it.cy - H / 2, w - 2, H); if (a2 > 0) { g.globalAlpha = G; g.fillStyle = alpha(c, .82); const h = H * q.p * ease(a2); g.fillRect(x + 1, y1 - h, w - 2, h); if (q.pl) { g.globalAlpha = G * a2; const inside = q.p > .16 && w > 56; inside ? ink(g, q.pl, x + w / 2, y1 - H * q.p / 2, 19) : sans(g, q.pl, x + w / 2 + (q.plx || 0), y1 - H * q.p - 15, col(c), 19); } } g.globalAlpha = G * a1; if (q.lab) sans(g, q.lab, x + w / 2 + (q.lx || 0), y1 + 22, col(c), 19); x += w; }); g.globalAlpha = G * cl(k * 2) * (1 - .6 * a3); g.strokeStyle = C.lime; g.lineWidth = 2; g.strokeRect(x0, it.cy - H / 2, W, H); g.globalAlpha = G;
  }

  const gauss = R => Math.sqrt(-2 * Math.log(1 - R())) * Math.cos(TAU * R());
  const pairs = (it, rho) => it._D || (it._D = (() => { const R = rng(it.seed || 5); return Array.from({ length: it.n || 200 }, () => { const x = gauss(R), y = gauss(R); return [x, rho * x + Math.sqrt(1 - rho * rho) * y]; }); })());
  function darts(g, it, k, t) {
    const r = it.r || 170, s = r / 3, D = pairs(it, 0), m = STILL ? D.length : Math.floor(D.length * cl((t - .6) / (it.dur || 6))), G = g.globalAlpha; g.globalAlpha = G * cl(k * 2);
    [1, 2, 3].forEach(i => { g.strokeStyle = alpha('lime', .5); g.lineWidth = 2; g.beginPath(); g.arc(it.cx, it.cy, s * i, 0, TAU); g.stroke(); }); line(g, it.cx - r, it.cy, it.cx + r, it.cy, C.axis, 1.6); line(g, it.cx, it.cy - r, it.cx, it.cy + r, C.axis, 1.6); g.globalAlpha = G; g.fillStyle = C.gold2;
    for (let i = 0; i < m; i++) { const [x, y] = D[i]; if (Math.hypot(x, y) > 3.2) continue; g.beginPath(); g.arc(it.cx + x * s, it.cy - y * s, 3, 0, TAU); g.fill(); }
  }
  function cloud(g, it, k, t) {
    const W = it.w || 200, rho = it.r || 0, D = pairs(it, rho), a = inn(null, t, .2, 1.4), G = g.globalAlpha; if (a <= 0) return; g.globalAlpha = G * a; line(g, it.cx - W / 2, it.cy + W / 2, it.cx + W / 2, it.cy + W / 2, C.axis, 2); line(g, it.cx - W / 2, it.cy - W / 2, it.cx - W / 2, it.cy + W / 2, C.axis, 2); g.fillStyle = col(it.col || 'gold');
    D.forEach(([x, y], i) => { if (i > a * D.length || Math.abs(x) > 2.4 || Math.abs(y) > 2.4) return; g.beginPath(); g.arc(it.cx + x * W / 5, it.cy - y * W / 5, 3, 0, TAU); g.fill(); }); sans(g, it.lab || 'ρ = ' + String(rho).replace('-', '−'), it.cx, it.cy + W / 2 + 26, col(it.col || 'gold'), 20); g.globalAlpha = G;
  }
  const intervals = it => { const R = rng(it.seed || 1); return Array.from({ length: it.n || 20 }, () => gauss(R)); };   // how many standard errors each average is off
  function nets(g, it, k, t) {
    const E = it._E || (it._E = intervals(it)), n = E.length, W = it.w || 480, H = it.hh || 350, s = W / 9, h = H / n, y0 = it.cy - H / 2, z = STILL ? n : n * cl((t - .6) / (it.dur || 6)), G = g.globalAlpha; g.globalAlpha = G * cl(k * 2); line(g, it.cx, y0 - 8, it.cx, y0 + H + 6, C.lime, 3); sans(g, 'the truth', it.cx, y0 + H + 24, C.lime, 19);
    E.forEach((e, i) => { const a = cl(z - i); if (a <= 0) return; const x = it.cx + e * s, y = y0 + (i + .5) * h, c = Math.abs(e) > 1.96 ? C.rose : C.blue, d = 1.96 * s * ease(a); g.globalAlpha = G * a; line(g, x - d, y, x + d, y, c, 4); g.fillStyle = C.gold2; g.beginPath(); g.arc(x, y, 4.5, 0, TAU); g.fill(); }); g.globalAlpha = G;
  }

  const MINE = { darts, cloud, nets, dice, tree, crowd, hist, pdf, galton, paths, square, doors, mosaic };
  Object.keys(MINE).forEach(n => { const f = MINE[n]; ITEMS[n] = (g, it, k, t) => { if (it.cx == null) it.cx = 480; if (it.cy == null) it.cy = 290; f(g, it, k, t); }; KINDS.push(n); });
  Object.assign(PR, { drops, sample, intervals, RULE }); L.CENTRED = (L.CENTRED || []).concat(Object.keys(MINE));
})(typeof window !== 'undefined' ? window : globalThis);
