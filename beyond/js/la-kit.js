/* Fresh Beyond: the linear algebra kit. Everything that moves in the Linear Algebra course is drawn from here: the video
   lessons (items for BVL.KIT), the short films (film kinds) and the labs (la-labs.js). Colours keep one meaning in the whole
   course: i-hat green, j-hat rose, k-hat blue, the vector in question gold, the moved grid lime.
   Every painter is a pure function of the time, so a video can be scrubbed. Items and film kinds (FORMAT.md, section 8):
   plane   the plane with its grid, moved by one matrix after another          space3  vectors, planes and boxes in space, turning
   matmul  a matrix product, row by column                                      pix     a picture rebuilt from its first k singular values
   net     pages and links, or states and probabilities, with the weight moving scatter points, their best line, residuals, main axes
   flow2   particles carried by x' = Ax                                         bars    a list of numbers as bars, moving between states */
(function (root) {
  'use strict';
  const TAU = Math.PI * 2;
  const C = { bg0: '#0a1914', bg1: '#11302a', faint: 'rgba(228,238,178,.075)', axis: 'rgba(228,238,178,.34)', ink: '#f0f4e8', dim: '#9fb3a4', gold: '#e8bd62', gold2: '#f5dca2', lime: '#e4eeb2', blue: '#8cc8ff', rose: '#f6a58a', green: '#9fe0b6', red: '#ff8a7a', violet: '#c9b4ff' };
  const col = c => C[c] || c || C.ink;
  const STILL = !!(root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k;
  const ease = k => { k = cl(k); return k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; };
  const alpha = (hex, a) => { const c = col(hex); if (c[0] !== '#') return c; const n = parseInt(c.slice(1), 16); return `rgba(${n >> 16},${n >> 8 & 255},${n & 255},${a})`; };

  /* ---------- small matrices ([[a, b], [c, d]], rows first) ---------- */
  const mul = (A, B) => A.map(r => B[0].map((_, j) => r.reduce((s, v, k) => s + v * B[k][j], 0)));
  const app = (A, v) => A.map(r => r.reduce((s, x, k) => s + x * v[k], 0));
  const det2 = M => M[0][0] * M[1][1] - M[0][1] * M[1][0];
  const det3 = M => M[0][0] * (M[1][1] * M[2][2] - M[1][2] * M[2][1]) - M[0][1] * (M[1][0] * M[2][2] - M[1][2] * M[2][0]) + M[0][2] * (M[1][0] * M[2][1] - M[1][1] * M[2][0]);
  const inv2 = M => { const d = det2(M); return [[M[1][1] / d, -M[0][1] / d], [-M[1][0] / d, M[0][0] / d]]; };
  const I2 = [[1, 0], [0, 1]];
  const rot = a => [[Math.cos(a), -Math.sin(a)], [Math.sin(a), Math.cos(a)]];
  // real eigenvalues of a 2 × 2 matrix with a direction for each (null when they are not real)
  function eig2(M) {
    const t = M[0][0] + M[1][1], d = det2(M), D = t * t / 4 - d; if (D < -1e-10) return null;
    const s = Math.sqrt(Math.max(0, D)), L = s < 1e-7 ? [t / 2] : [t / 2 + s, t / 2 - s];
    return L.map(l => { const a = M[0][0] - l, b = M[0][1], c = M[1][0], e = M[1][1] - l; let v = Math.hypot(a, b) > Math.hypot(c, e) ? [-b, a] : [-e, c]; const n = Math.hypot(v[0], v[1]); if (n < 1e-9) return { l, v: null }; v = [v[0] / n, v[1] / n]; if (v[0] < -1e-9 || (Math.abs(v[0]) < 1e-9 && v[1] < 0)) v = [-v[0], -v[1]]; return { l, v }; });
  }
  // from A to B: a turn is shown as a turn, everything else moves each point along a straight line
  function between(A, B, k) {
    if (k <= 0) return A; if (k >= 1) return B; const d = det2(A);
    if (Math.abs(d) > 1e-6) { const R = mul(B, inv2(A)); if (Math.abs(R[0][0] - R[1][1]) < 1e-6 && Math.abs(R[0][1] + R[1][0]) < 1e-6) { const a = Math.atan2(R[1][0], R[0][0]), s = Math.hypot(R[0][0], R[1][0]); if (Math.abs(a) > 1e-6) { const q = lerp(1, s, k), T = rot(a * k); return mul([[T[0][0] * q, T[0][1] * q], [T[1][0] * q, T[1][1] * q]], A); } } }
    return A.map((r, i) => r.map((v, j) => lerp(v, B[i][j], k)));
  }
  const mat = m => !m ? I2 : Array.isArray(m[0]) ? m : m.length === 4 ? [[m[0], m[1]], [m[2], m[3]]] : [[m[0], m[1], m[2]], [m[3], m[4], m[5]], [m[6], m[7], m[8]]];
  // exp(At) for a real 2 × 2 matrix
  function expm2(A, t) {
    const h = (A[0][0] + A[1][1]) / 2, B = [[A[0][0] - h, A[0][1]], [A[1][0], A[1][1] - h]], q = -det2(B), e = Math.exp(h * t); let c, s;
    if (q > 1e-12) { const w = Math.sqrt(q); c = Math.cosh(w * t); s = Math.sinh(w * t) / w; } else if (q < -1e-12) { const w = Math.sqrt(-q); c = Math.cos(w * t); s = Math.sin(w * t) / w; } else { c = 1; s = t; }
    return [[e * (c + s * B[0][0]), e * s * B[0][1]], [e * s * B[1][0], e * (c + s * B[1][1])]];
  }
  // singular values by one-sided Jacobi: M = sum of s[k] u[k] v[k]^T
  function svd(M) {
    const m = M.length, n = M[0].length, U = Array.from({ length: n }, (_, j) => M.map(r => r[j])), V = Array.from({ length: n }, (_, j) => Array.from({ length: n }, (_, i) => i === j ? 1 : 0));
    for (let sweep = 0; sweep < 30; sweep++) { let off = 0;
      for (let p = 0; p < n - 1; p++) for (let q = p + 1; q < n; q++) {
        let a = 0, b = 0, c = 0; for (let i = 0; i < m; i++) { a += U[p][i] * U[p][i]; b += U[q][i] * U[q][i]; c += U[p][i] * U[q][i]; }
        if (Math.abs(c) < 1e-12 * Math.sqrt(a * b) + 1e-18) continue; off++; const z = (b - a) / (2 * c), t = Math.sign(z || 1) / (Math.abs(z) + Math.sqrt(1 + z * z)), cs = 1 / Math.sqrt(1 + t * t), sn = cs * t;
        for (let i = 0; i < m; i++) { const x = U[p][i], y = U[q][i]; U[p][i] = cs * x - sn * y; U[q][i] = sn * x + cs * y; } for (let i = 0; i < n; i++) { const x = V[p][i], y = V[q][i]; V[p][i] = cs * x - sn * y; V[q][i] = sn * x + cs * y; }
      } if (!off) break; }
    return U.map((u, j) => { const s = Math.hypot(...u); return { s, u: u.map(x => s > 1e-12 ? x / s : 0), v: V[j] }; }).sort((a, b) => b.s - a.s);
  }
  // the matrix at time t of a list of moves [{ m, _t (seconds from the start), dur }]
  function matAt(it, t) {
    let M = mat(it.m0); if (it.m && !it.seq) return between(M, mat(it.m), STILL ? 1 : ease((t - (it.wait == null ? .8 : it.wait)) / (it.move || 2.2)));
    (it.seq || []).forEach((q, i) => { const t0 = q._t != null ? q._t : q.t != null ? q.t : 1 + i * 3.4, k = (t - t0) / (q.dur || 2); if (k > 0) M = between(M, mat(q.m), STILL ? 1 : ease(k)); });
    return M;
  }

  /* ---------- pens ---------- */
  function line(g, x1, y1, x2, y2, c, w, dash) { g.strokeStyle = c; g.lineWidth = w || 2; g.lineCap = 'round'; g.setLineDash(dash || []); g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.setLineDash([]); }
  function arrow(g, x1, y1, x2, y2, c, w, hs) {
    const L = Math.hypot(x2 - x1, y2 - y1); if (L < 2) { g.fillStyle = c; g.beginPath(); g.arc(x1, y1, 3.5, 0, TAU); g.fill(); return; }
    const a = Math.atan2(y2 - y1, x2 - x1), h = Math.min(hs || 14, L * .5), bx = x2 - Math.cos(a) * h * .8, by = y2 - Math.sin(a) * h * .8;
    line(g, x1, y1, bx, by, c, w || 3.4); g.fillStyle = c; g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - h * Math.cos(a - .42), y2 - h * Math.sin(a - .42)); g.lineTo(x2 - h * Math.cos(a + .42), y2 - h * Math.sin(a + .42)); g.closePath(); g.fill();
  }
  let GA = 1;   // how visible the whole item is (a video fades items in and out)
  const hats = { i: 'i', j: 'j', k: 'k' };
  let TXT = 1;
  function text(g, s, x, y, c, px, al, wt, halo) {
    px = (px || 18) * TXT; const hat = /^\^[ijk]$/.test(s), str = hat ? hats[s[1]] : s; g.font = `${wt || 'italic 500'} ${px}px "Source Serif 4", Georgia, serif`; g.textAlign = al || 'center'; g.textBaseline = 'middle';
    if (halo !== 0) { g.strokeStyle = 'rgba(10,25,20,.85)'; g.lineWidth = 5; g.lineJoin = 'round'; g.strokeText(str, x, y); }
    g.fillStyle = c || C.ink; g.fillText(str, x, y);
    if (hat) { g.strokeStyle = c || C.ink; g.lineWidth = Math.max(1.6, px * .085); g.lineCap = 'round'; g.beginPath(); g.moveTo(x - px * .2, y - px * .4); g.lineTo(x + px * .03, y - px * .56); g.lineTo(x + px * .26, y - px * .4); g.stroke(); }
  }
  const num = v => { const r = Math.round(v * 100) / 100; return String(Object.is(r, -0) ? 0 : r).replace('-', '−'); };

  /* ---------- the plane ---------- */
  function frame2(it) { const x = it.x == null ? 0 : it.x, y = it.y == null ? 0 : it.y, w = it.w || 960, h = it.h || 540, u = it.u || 60, ox = it.ox == null ? x + w / 2 : it.ox, oy = it.oy == null ? y + h / 2 : it.oy; return { x, y, w, h, u, ox, oy, X: a => ox + a * u, Y: b => oy - b * u }; }
  // it: the item; k: how far it has appeared (0–1); t: seconds since; M: the matrix now
  function plane(g, it, k, t, M) {
    const F = frame2(it), { X, Y, u } = F, P = v => { const q = app(M, v); return [X(q[0]), Y(q[1])]; }; k = cl(k == null ? 1 : k); t = t || 0;
    g.save(); g.beginPath(); g.rect(F.x, F.y, F.w, F.h); g.clip();
    const nx = Math.ceil(Math.max(F.ox - F.x, F.x + F.w - F.ox) / u), ny = Math.ceil(Math.max(F.oy - F.y, F.y + F.h - F.oy) / u);
    // where the grid was: faint and still
    g.globalAlpha = GA * cl(k * 2); g.strokeStyle = C.faint; g.lineWidth = 1; g.beginPath();
    for (let i = -nx; i <= nx; i++) { g.moveTo(X(i), F.y); g.lineTo(X(i), F.y + F.h); } for (let j = -ny; j <= ny; j++) { g.moveTo(F.x, Y(j)); g.lineTo(F.x + F.w, Y(j)); } g.stroke();
    line(g, F.x, Y(0), F.x + F.w, Y(0), C.axis, 1.1); line(g, X(0), F.y, X(0), F.y + F.h, C.axis, 1.1);
    if (it.grid !== false) {   // the grid that moves, long enough that its ends stay off the picture
      const s = Math.max(.35, Math.min(Math.hypot(M[0][0], M[1][0]), Math.hypot(M[0][1], M[1][1]))), n = Math.min(26, Math.ceil(Math.max(nx, ny) * 1.5 / s)), e = n * ease(k);
      const gc = it.gcol || 'lime'; g.lineCap = 'butt';
      for (let pass = 0; pass < 2; pass++) { g.beginPath(); for (let i = -n; i <= n; i++) { if ((i === 0) !== (pass === 1)) continue; let a = P([i, -e]), b = P([i, e]); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); a = P([-e, i]); b = P([e, i]); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); } g.strokeStyle = alpha(gc, pass ? .62 : .26); g.lineWidth = pass ? 1.8 : 1.15; g.stroke(); }
    }
    const show = o => { const a = o._t != null ? cl((t - o._t) / .6) : o.t != null ? cl((t - o.t) / .6) : cl(k * 3 - 1.4); return a; };
    if (it.shape) [].concat(it.shape).forEach(s => {
      const S = typeof s === 'object' && !Array.isArray(s) ? s : { p: s }, a = show(S); if (a <= 0) return;
      const pts = S.p === 'square' ? [[0, 0], [1, 0], [1, 1], [0, 1]] : S.p === 'circle' ? Array.from({ length: 73 }, (_, i) => [Math.cos(i / 72 * TAU), Math.sin(i / 72 * TAU)]) : S.p === 'F' ? [[0, 0], [.45, 0], [.45, .8], [1.1, .8], [1.1, 1.2], [.45, 1.2], [.45, 1.6], [1.35, 1.6], [1.35, 2], [0, 2]] : S.p;
      const c = S.col || 'gold', neg = det2(M) < -1e-9 && S.flip !== false; g.beginPath(); pts.forEach((p, i) => { const q = S.stay ? [X(p[0]), Y(p[1])] : P(p); i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); }); g.closePath();
      g.globalAlpha = GA * a; g.fillStyle = alpha(neg ? 'violet' : c, S.p === 'circle' ? .12 : .26); g.fill(); g.strokeStyle = col(neg ? 'violet' : c); g.lineWidth = 2; g.stroke();
      if (S.area) { const cx = pts.reduce((s, p) => s + p[0], 0) / pts.length, cy = pts.reduce((s, p) => s + p[1], 0) / pts.length, q = P([cx, cy]); text(g, num(det2(M) * (S.area === true ? 1 : S.area)), q[0], q[1], C.gold2, 20, 'center', '600'); }
    });
    if (it.eig) { const E = eig2(mat(it.eig === true ? (it.m || (it.seq && it.seq[it.seq.length - 1].m)) : it.eig)), a = it.eigT == null ? cl(k * 2 - 1) : cl((t - it.eigT) / .8); if (E && a > 0) E.forEach((e, i) => { if (!e.v) return; const L = 30; g.globalAlpha = GA * a * .8; line(g, X(-L * e.v[0]), Y(-L * e.v[1]), X(L * e.v[0]), Y(L * e.v[1]), col(i ? 'violet' : 'gold'), 2.2, [9, 7]); }); }
    (it.lines || []).forEach(l => { const a = show(l); if (a <= 0) return; g.globalAlpha = GA * a; const n = 40, d = l.d, p = l.p || [0, 0], A = [p[0] - n * d[0], p[1] - n * d[1]], B = [p[0] + n * d[0], p[1] + n * d[1]], q = l.stay === false ? [P(A), P(B)] : [[X(A[0]), Y(A[1])], [X(B[0]), Y(B[1])]]; line(g, q[0][0], q[0][1], q[1][0], q[1][1], col(l.col || 'blue'), l.w || 2.2, l.dash); });
    if (it.basis) { const a = cl(k * 3 - 1.4), O = [X(0), Y(0)], i = P([1, 0]), j = P([0, 1]); g.globalAlpha = GA * a; arrow(g, O[0], O[1], lerp(O[0], i[0], a), lerp(O[1], i[1], a), C.green, 4); arrow(g, O[0], O[1], lerp(O[0], j[0], a), lerp(O[1], j[1], a), C.rose, 4);
      if (it.basis !== 'bare' && a > .9) { const off = (q, s) => { const dx = q[0] - O[0], dy = q[1] - O[1], L = Math.hypot(dx, dy) || 1; return [q[0] + dx / L * 16 - s * dy / L * 12, q[1] + dy / L * 16 + s * dx / L * 12]; }; const a1 = off(i, 1), a2 = off(j, -1); text(g, '^i', a1[0], a1[1], C.green, 21); text(g, '^j', a2[0], a2[1], C.rose, 21); } }
    (it.vecs || []).forEach(v => {
      const a = show(v); if (a <= 0) return; g.globalAlpha = GA * a; const T = p => v.stay ? [X(p[0]), Y(p[1])] : P(p), V = typeof v.v === 'function' ? v.v(t) : v.v, from = v.from ? T(v.from) : T([0, 0]), tip = T(v.from ? [v.from[0] + V[0], v.from[1] + V[1]] : V), e = ease(a), c = col(v.col || 'gold');
      const x = lerp(from[0], tip[0], e), y = lerp(from[1], tip[1], e);
      if (v.dash) line(g, from[0], from[1], x, y, c, 2, [6, 6]); else if (v.dot) { g.fillStyle = c; g.beginPath(); g.arc(tip[0], tip[1], v.dot === true ? 6 : v.dot, 0, TAU); g.fill(); } else arrow(g, from[0], from[1], x, y, c, v.w || 3.6);
      if (v.comp) { const q = app(M, [V[0], 0]); g.globalAlpha = GA * a * .8; line(g, X(0), Y(0), X(q[0]), Y(q[1]), C.green, 2.2, [6, 6]); line(g, X(q[0]), Y(q[1]), tip[0], tip[1], C.rose, 2.2, [6, 6]); g.globalAlpha = GA * a; }
      if (v.lab && a > .7) { const dx = tip[0] - from[0], dy = tip[1] - from[1], L = Math.hypot(dx, dy) || 1, s = v.side || 1; text(g, v.lab, tip[0] + dx / L * 13 - s * dy / L * 14 + (v.lx || 0), tip[1] + dy / L * 13 + s * dx / L * 14 + (v.ly || 0), c, v.px || 20); }
    });
    if (it.read) { g.globalAlpha = GA * cl(k * 3 - 2) * .82; g.fillStyle = '#0c211b'; g.beginPath(); g.rect(F.x + 12, F.y + F.h - 102, it.read === 'det' ? 250 : 130, 88); g.fill(); g.globalAlpha = GA * cl(k * 3 - 2); matrix(g, M, F.x + 24, F.y + F.h - 88, 30, [C.green, C.rose]); if (it.read === 'det') text(g, 'det = ' + num(det2(M)), F.x + 150, F.y + F.h - 58, C.gold2, 20, 'left', '500'); }
    g.restore();
  }
  // a matrix as numbers in brackets, its columns coloured as the basis vectors they are
  function matrix(g, M, x, y, s, cols, hl) {
    const n = M.length, m = M[0].length, cw = s * 1.55, w = cw * m, h = s * n; g.strokeStyle = C.ink; g.lineWidth = 2; g.lineCap = 'round'; g.beginPath(); g.moveTo(x + 6, y - 4); g.lineTo(x, y - 4); g.lineTo(x, y + h + 4); g.lineTo(x + 6, y + h + 4); g.moveTo(x + w + 6, y - 4); g.lineTo(x + w + 12, y - 4); g.lineTo(x + w + 12, y + h + 4); g.lineTo(x + w + 6, y + h + 4); g.stroke();
    M.forEach((r, i) => r.forEach((v, j) => { if (v == null) return; const lit = hl && hl(i, j); if (lit) { g.fillStyle = alpha(lit, .22); g.fillRect(x + 6 + j * cw + 2, y + i * s + 1, cw - 4, s - 2); } text(g, typeof v === 'number' ? num(v) : v, x + 6 + (j + .5) * cw, y + (i + .5) * s + 1, lit ? col(lit) : cols ? cols[j % cols.length] : C.ink, s * .64 / TXT, 'center', '500', 0); }));
    return w + 12;
  }

  /* ---------- space ---------- */
  function cam(it, t) { const yaw = (it.yaw == null ? -.62 : it.yaw) + (STILL ? 0 : t * (it.spin == null ? .14 : it.spin)), pit = it.pit == null ? .42 : it.pit, cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pit), sp = Math.sin(pit), S = it.u || 70, ox = it.x == null ? 480 : it.x, oy = it.y == null ? 290 : it.y; return p => { const X = p[0] * cy - p[1] * sy, Y = p[0] * sy + p[1] * cy; return [ox + X * S, oy - (p[2] * cp + Y * sp) * S, Y * cp - p[2] * sp]; }; }
  // the piece of the plane n·x = d inside the cube |x|, |y|, |z| <= R
  function cut(n, d, R) {
    const c = []; for (let a = 0; a < 3; a++) { const b = (a + 1) % 3, e = (a + 2) % 3; for (const s of [-R, R]) for (const q of [-R, R]) { if (Math.abs(n[a]) < 1e-9) continue; const v = (d - n[b] * s - n[e] * q) / n[a]; if (Math.abs(v) <= R + 1e-9) { const p = []; p[a] = v; p[b] = s; p[e] = q; if (!c.some(o => Math.hypot(o[0] - p[0], o[1] - p[1], o[2] - p[2]) < 1e-6)) c.push(p); } } }
    if (c.length < 3) return null; const o = [0, 1, 2].map(i => c.reduce((s, p) => s + p[i], 0) / c.length), L = Math.hypot(...n), N = n.map(x => x / L); let e1 = [c[0][0] - o[0], c[0][1] - o[1], c[0][2] - o[2]]; const l1 = Math.hypot(...e1); e1 = e1.map(x => x / l1); const e2 = [N[1] * e1[2] - N[2] * e1[1], N[2] * e1[0] - N[0] * e1[2], N[0] * e1[1] - N[1] * e1[0]];
    return c.map(p => { const w = [p[0] - o[0], p[1] - o[1], p[2] - o[2]]; return [Math.atan2(w[0] * e2[0] + w[1] * e2[1] + w[2] * e2[2], w[0] * e1[0] + w[1] * e1[1] + w[2] * e1[2]), p]; }).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  }
  function meet(p, q, R) {   // where two planes cross, inside the cube
    const a = p.n, b = q.n, d = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], L = d[0] * d[0] + d[1] * d[1] + d[2] * d[2]; if (L < 1e-9) return null;
    const c = [p.d * b[0] - q.d * a[0], p.d * b[1] - q.d * a[1], p.d * b[2] - q.d * a[2]], o = [(c[1] * d[2] - c[2] * d[1]) / L, (c[2] * d[0] - c[0] * d[2]) / L, (c[0] * d[1] - c[1] * d[0]) / L];
    let lo = -1e9, hi = 1e9; for (let i = 0; i < 3; i++) { if (Math.abs(d[i]) < 1e-9) { if (Math.abs(o[i]) > R) return null; continue; } const u = (-R - o[i]) / d[i], v = (R - o[i]) / d[i]; lo = Math.max(lo, Math.min(u, v)); hi = Math.min(hi, Math.max(u, v)); } if (hi <= lo) return null; const at = s => [o[0] + s * d[0], o[1] + s * d[1], o[2] + s * d[2]]; return [at(lo), at(hi)];
  }
  function space3(g, it, k, t) {
    const P = it._cam || cam(it, t), R = it.R || 2, a0 = cl(k * 2); g.save(); if (it.clip) { g.beginPath(); g.rect(...it.clip); g.clip(); }
    const show = o => o._t != null ? cl((t - o._t) / .8) : o.t != null ? cl((t - o.t) / .8) : cl(k * 3 - 1.2);
    if (it.floor !== false) { g.globalAlpha = GA * a0; g.strokeStyle = C.faint; g.lineWidth = 1; g.beginPath(); for (let i = -R; i <= R + 1e-9; i++) { [[[i, -R, 0], [i, R, 0]], [[-R, i, 0], [R, i, 0]]].forEach(([p, q]) => { const A = P(p), B = P(q); g.moveTo(A[0], A[1]); g.lineTo(B[0], B[1]); }); } g.stroke(); }
    if (it.axes !== false) [[[1, 0, 0], 'x'], [[0, 1, 0], 'y'], [[0, 0, 1], 'z']].forEach(([d, l]) => { const A = P(d.map(x => -R * x)), B = P(d.map(x => (R + .3) * x)); g.globalAlpha = GA * a0; line(g, A[0], A[1], B[0], B[1], C.axis, 1.3); text(g, l, B[0] + (B[0] - A[0]) * .025, B[1] + (B[1] - A[1]) * .025, C.dim, 16); });
    const pl = (it.planes || []).map(p => ({ p, a: show(p), c: cut(p.n, p.d || 0, R) })).filter(x => x.a > 0 && x.c);
    pl.map(x => ({ x, z: x.c.reduce((s, p) => s + P(p)[2], 0) / x.c.length })).sort((a, b) => b.z - a.z).forEach(({ x }) => { g.globalAlpha = GA * x.a; g.beginPath(); x.c.forEach((p, i) => { const q = P(p); i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); }); g.closePath(); g.fillStyle = alpha(x.p.col || 'lime', x.p.op || .2); g.fill(); g.strokeStyle = alpha(x.p.col || 'lime', .8); g.lineWidth = 1.5; g.stroke(); });
    if (it.meet !== false) for (let i = 0; i < pl.length; i++) for (let j = i + 1; j < pl.length; j++) { const s = meet(pl[i].p, pl[j].p, R); if (!s) continue; const A = P(s[0]), B = P(s[1]); g.globalAlpha = GA * Math.min(pl[i].a, pl[j].a); line(g, A[0], A[1], B[0], B[1], C.ink, 2.2); }
    (it.boxes || []).forEach(b => { const a = show(b); if (a <= 0) return; const [u, v, w] = b.v.map(x => x.map(y => y * ease(a))), at = (i, j, l) => [0, 1, 2].map(n => i * u[n] + j * v[n] + l * w[n]);
      const f = [[[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0]], [[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]], [[0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1]], [[0, 1, 0], [1, 1, 0], [1, 1, 1], [0, 1, 1]], [[0, 0, 0], [0, 1, 0], [0, 1, 1], [0, 0, 1]], [[1, 0, 0], [1, 1, 0], [1, 1, 1], [1, 0, 1]]].map(F => F.map(c => P(at(...c)))).sort((p, q) => q.reduce((s, x) => s + x[2], 0) - p.reduce((s, x) => s + x[2], 0));
      g.globalAlpha = GA * a; f.forEach(F => { g.beginPath(); F.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.fillStyle = alpha(b.col || 'gold', .13); g.fill(); g.strokeStyle = alpha(b.col || 'gold', .75); g.lineWidth = 1.5; g.stroke(); }); });
    (it.lines || []).forEach(l => { const a = show(l); if (a <= 0) return; const L = l.len || R, p = l.p || [0, 0, 0], A = P(p.map((x, i) => x - L * l.d[i])), B = P(p.map((x, i) => x + L * l.d[i])); g.globalAlpha = GA * a; line(g, A[0], A[1], lerp(A[0], B[0], ease(a)), lerp(A[1], B[1], ease(a)), col(l.col || 'gold'), l.w || 3.4, l.dash); });
    (it.vecs || []).map(v => ({ v, z: P(v.v)[2] })).sort((a, b) => b.z - a.z).forEach(({ v }) => { const a = show(v); if (a <= 0) return; const f = v.from || [0, 0, 0], A = P(f), e = ease(a), B = P(v.v.map((x, i) => f[i] + x * e)), T = P(v.v.map((x, i) => f[i] + x * 1.12)); g.globalAlpha = GA * a; if (v.dash) line(g, A[0], A[1], B[0], B[1], col(v.col || 'gold'), 2.2, [6, 6]); else arrow(g, A[0], A[1], B[0], B[1], col(v.col || 'gold'), v.w || 3.6); if (v.lab && a > .7) text(g, v.lab, T[0] + (v.lx || 0), T[1] + (v.ly || 0), col(v.col || 'gold'), 20); });
    (it.dots || []).forEach(d => { const a = show(d); if (a <= 0) return; const q = P(d.p); g.globalAlpha = GA * a; g.fillStyle = col(d.col || 'gold2'); g.beginPath(); g.arc(q[0], q[1], (d.r || 6) * ease(a), 0, TAU); g.fill(); if (d.lab) text(g, d.lab, q[0] + 12, q[1] - 14, col(d.col || 'gold2'), 18, 'left', '500'); });
    g.restore();
  }

  /* ---------- a product, row by column ---------- */
  function matmul(g, it, k, t) {
    const A = it.A, B = it.B, s = it.s || 44, cw = s * 1.55, W1 = cw * A[0].length + 12, W2 = cw * B[0].length + 12, W3 = W2, gap = s * .9, wAll = W1 + W2 + W3 + gap * 2, x = it.x == null ? (960 - wAll) / 2 : it.x, y = it.y == null ? 200 : it.y;
    const per = it.per || 2.2, n = A.length * B[0].length, st = STILL ? n : Math.floor((t - (it.wait || .9)) / per), i = Math.floor(st / B[0].length), j = st % B[0].length, on = st >= 0 && st < n, AB = mul(A, B), h = m => y + (Math.max(A.length, B.length) - m.length) * s / 2;
    g.save(); g.globalAlpha = GA * cl(k * 2); matrix(g, A, x, h(A), s, null, (r, c) => on && r === i ? 'gold' : 0); matrix(g, B, x + W1 + gap * .4, h(B), s, [C.green, C.rose, C.blue], (r, c) => on && c === j ? 'gold' : 0); text(g, '=', x + W1 + gap * .4 + W2 + gap * .55, y + Math.max(A.length, B.length) * s / 2, C.ink, 30, 'center', '500');
    matrix(g, AB.map((r, a) => r.map((v, b) => a * B[0].length + b <= st ? v : null)), x + W1 + W2 + gap * 1.5, h(AB), s, [C.green, C.rose, C.blue], (r, c) => on && r === i && c === j ? 'gold' : 0);
    if (on && it.sum !== false) text(g, A[i].map((v, m) => `${num(v)} × ${v < 0 || B[m][j] < 0 ? num(B[m][j]).replace(/^(−.*)$/, '($1)') : num(B[m][j])}`).join('  +  ') + `  =  ${num(AB[i][j])}`, 480, y + Math.max(A.length, B.length) * s + 56, C.gold2, 24, 'center', '500'); g.restore();
  }

  /* ---------- a picture from its singular values ---------- */
  const PIC = {};
  // a small night scene drawn from formulas (a moon, hills, stars and their light on the water): 40 × 40 grey values
  function picture() { const N = 40, o = []; for (let j = 0; j < N; j++) { const r = []; for (let i = 0; i < N; i++) { const x = i / (N - 1), y = j / (N - 1); let v = .12 + .3 * y; const d = Math.hypot(x - .68, y - .26); if (d < .15) v = .98 - .5 * Math.max(0, Math.hypot(x - .63, y - .22) < .035 ? .4 : 0); else v += .3 * Math.exp(-(d - .15) * 9); const h1 = .62 - .16 * Math.sin(x * 5.2 + .4), h2 = .74 - .1 * Math.sin(x * 7.5 + 2.6); if (y > h1) v = .3 - .1 * (y - h1); if (y > h2) v = .14; if (y > .86) v = .2 + .5 * Math.exp(-Math.pow((x - .68) * 7, 2)) * (j % 2 ? 1 : .55); if (y < .5 && ((i * 7 + j * 13) % 61 === 0) && d > .24) v = .9; r.push(v); } o.push(r); } return o; }
  function picSvd(data, key) { key = key || 'night'; if (!PIC[key]) { const M = data || picture(), m = M.reduce((s, r) => s + r.reduce((a, b) => a + b, 0), 0) / (M.length * M[0].length); PIC[key] = { M, S: svd(M), m }; } return PIC[key]; }
  function picRank(q, k) { const h = q.M.length, w = q.M[0].length, o = Array.from({ length: h }, () => new Float64Array(w)), f = Math.floor(k), r = k - f; for (let n = 0; n < Math.min(q.S.length, Math.ceil(k)); n++) { const s = q.S[n], a = s.s * (n < f ? 1 : r); for (let i = 0; i < h; i++) for (let j = 0; j < w; j++) o[i][j] += a * s.u[i] * s.v[j]; } return o; }
  const tone = v => { v = cl(v); const a = [10, 32, 27], b = [120, 158, 112], c = [250, 236, 196]; const p = v < .5 ? [a, b, v * 2] : [b, c, v * 2 - 1]; return `rgb(${p[0].map((x, i) => Math.round(lerp(x, p[1][i], p[2]))).join(',')})`; };
  function drawPix(g, D, x, y, s, a) { g.save(); g.globalAlpha = GA * (a == null ? 1 : a); const h = D.length, w = D[0].length; for (let i = 0; i < h; i++) for (let j = 0; j < w; j++) { g.fillStyle = tone(D[i][j]); g.fillRect(x + j * s, y + i * s, s + .6, s + .6); } g.restore(); }
  function pix(g, it, k, t) { const q = picSvd(it.data, it.key), ks = it.ks || [it.k || q.S.length]; let r = ks[0]; if (it.seq) { r = it.k0 || 0; it.seq.forEach(z => { if (t >= (z._t != null ? z._t : z.t)) r = z.k; }); } else if (!STILL && ks.length > 1) r = ks[Math.min(ks.length - 1, Math.max(0, Math.floor((t - .5) / (it.per || 1.6))))]; else r = ks[ks.length - 1]; const s = it.s || 8; if (it._r !== r) { it._r = r; it._D = r >= q.S.length ? q.M : picRank(q, r); } drawPix(g, it._D, it.x, it.y, s, cl(k * 2)); g.save(); g.globalAlpha = GA * cl(k * 2); g.strokeStyle = alpha('lime', .5); g.lineWidth = 1.5; g.strokeRect(it.x - 1, it.y - 1, q.M[0].length * s + 2, q.M.length * s + 2); if (it.lab !== false) text(g, it.lab || (r === 0 ? 'k = 0' : `k = ${r}`), it.x + q.M[0].length * s / 2, it.y + q.M.length * s + 24, C.gold2, 19, 'center', '500'); g.restore(); }

  /* ---------- links, states and probabilities ---------- */
  function net(g, it, k, t) {
    const N = it.nodes, r0 = it.r || 26, n = N.length, P = it.P; let p = it.p0 || N.map(() => 1 / n);   // P[i][j]: from j to i
    const per = it.per || 1.8, s = STILL ? 40 : Math.max(0, (t - (it.wait || 1.2)) / per), whole = Math.floor(s), f = ease(cl((s - whole) * 1.4)); if (it.run !== false) { for (let i = 0; i < Math.min(whole, 60); i++) p = app(P, p); }
    const nx = it.run === false ? p : app(P, p), now = p.map((v, i) => lerp(v, nx[i], f)); g.save(); g.globalAlpha = GA * cl(k * 2);
    N.forEach((a, j) => N.forEach((b, i) => { const w = P[i][j]; if (!(w > 1e-9) || (it.hide && w < it.hide)) return;
      if (i === j) { const an = a.loop == null ? -Math.PI / 2 : a.loop, cx = a.x + Math.cos(an) * (r0 + 15), cy = a.y + Math.sin(an) * (r0 + 15); g.strokeStyle = alpha('lime', .2 + .6 * w); g.lineWidth = 1.4 + 2 * w; g.beginPath(); g.arc(cx, cy, 17, 0, TAU); g.stroke(); if (it.labels) text(g, num(w), cx + Math.cos(an) * 32, cy + Math.sin(an) * 32, C.dim, 16, 'center', '500'); return; }
      const dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, both = P[j][i] > 1e-9, o = both ? 9 : 0, x1 = a.x + ux * (r0 + 6) - uy * o, y1 = a.y + uy * (r0 + 6) + ux * o, x2 = b.x - ux * (r0 + 10) - uy * o, y2 = b.y - uy * (r0 + 10) + ux * o; arrow(g, x1, y1, x2, y2, alpha('lime', .25 + .6 * w), 1.4 + 2 * w, 11);
      if (it.labels) text(g, num(w), lerp(x1, x2, .42) - uy * 15, lerp(y1, y2, .42) + ux * 15, C.dim, 16, 'center', '500');
      if (!STILL && it.run !== false && s > 0) { const z = (s - whole); if (z < .72) { const q = z / .72; g.fillStyle = C.gold2; g.beginPath(); g.arc(lerp(x1, x2, q), lerp(y1, y2, q), 2 + 8 * Math.sqrt(p[j] * w), 0, TAU); g.fill(); } } }));
    N.forEach((a, i) => { const r = it.size === false ? r0 : r0 * (.62 + 1.15 * Math.sqrt(now[i])); g.fillStyle = '#14382f'; g.beginPath(); g.arc(a.x, a.y, r, 0, TAU); g.fill(); g.fillStyle = alpha(a.col || 'gold', .16 + .7 * now[i]); g.fill(); g.strokeStyle = col(a.col || 'gold'); g.lineWidth = 2.2; g.stroke(); text(g, a.lab || String(i + 1), a.x, a.y + 1, C.ink, 19, 'center', '600'); if (it.read) text(g, now[i].toFixed(2), a.x, a.y + r + 17, C.gold2, 16, 'center', '500'); }); g.restore();
  }

  /* ---------- points: the best line, residuals, main axes ---------- */
  function fit(pts) { const n = pts.length, mx = pts.reduce((s, p) => s + p[0], 0) / n, my = pts.reduce((s, p) => s + p[1], 0) / n; let xx = 0, xy = 0, yy = 0; pts.forEach(p => { xx += (p[0] - mx) ** 2; xy += (p[0] - mx) * (p[1] - my); yy += (p[1] - my) ** 2; }); return { m: xy / xx, c: my - xy / xx * mx, mx, my, S: [[xx / n, xy / n], [xy / n, yy / n]] }; }
  function scatter(g, it, k, t) {
    const F = frame2(it), { X, Y } = F, q = it._f || (it._f = fit(it.pts)), at = (o, d) => o == null ? 0 : typeof o === 'number' ? cl((t - o) / (d || 1)) : cl(k * 3 - 1.5); g.save(); g.beginPath(); g.rect(F.x, F.y, F.w, F.h); g.clip(); g.globalAlpha = GA * cl(k * 2);
    g.strokeStyle = C.faint; g.lineWidth = 1; g.beginPath(); for (let a = Math.ceil((F.x - F.ox) / F.u); a <= (F.x + F.w - F.ox) / F.u; a++) { g.moveTo(X(a), F.y); g.lineTo(X(a), F.y + F.h); } for (let b = Math.ceil((F.oy - F.y - F.h) / F.u); b <= (F.oy - F.y) / F.u; b++) { g.moveTo(F.x, Y(b)); g.lineTo(F.x + F.w, Y(b)); } g.stroke(); line(g, F.x, Y(0), F.x + F.w, Y(0), C.axis, 1.3); line(g, X(0), F.y, X(0), F.y + F.h, C.axis, 1.3);
    const L0 = it.line0, e = ease(at(it.settle, 2.4)), m = L0 ? lerp(L0[0], q.m, e) : q.m, c = L0 ? lerp(L0[1], q.c, e) : q.c, al = at(it.line, 1), ar = at(it.res, 1), as = at(it.sq, 1), aa = at(it.axes, 1.2);
    if (as > 0) it.pts.forEach(p => { const r = (p[1] - m * p[0] - c) * F.u, x = X(p[0]), y = Y(p[1]); g.globalAlpha = GA * as; g.fillStyle = alpha('blue', .16); g.strokeStyle = alpha('blue', .6); g.lineWidth = 1.2; g.beginPath(); g.rect(x, y, -r, r); g.fill(); g.stroke(); });
    if (al > 0) { g.globalAlpha = GA * al; const x0 = (F.x - F.ox) / F.u, x1 = (F.x + F.w - F.ox) / F.u, xe = lerp(x0, x1, ease(al)); line(g, X(x0), Y(m * x0 + c), X(xe), Y(m * xe + c), C.gold, 3); }
    if (ar > 0) it.pts.forEach(p => { g.globalAlpha = GA * ar; line(g, X(p[0]), Y(p[1]), X(p[0]), Y(m * p[0] + c), C.rose, 2.2); });
    if (aa > 0) { const E = eig2(q.S); E.forEach((v, i) => { const s = Math.sqrt(v.l) * 2 * ease(aa); g.globalAlpha = GA * aa; arrow(g, X(q.mx), Y(q.my), X(q.mx + s * v.v[0]), Y(q.my + s * v.v[1]), i ? C.violet : C.gold, 4); if (aa > .8) text(g, i ? 'v₂' : 'v₁', X(q.mx + (s + .35) * v.v[0]), Y(q.my + (s + .35) * v.v[1]), i ? C.violet : C.gold, 20); }); }
    it.pts.forEach((p, i) => { const a = cl(k * 3 - i / it.pts.length * 1.6); g.globalAlpha = GA * a; g.fillStyle = C.gold2; g.beginPath(); g.arc(X(p[0]), Y(p[1]), (it.r || 6) * a, 0, TAU); g.fill(); }); g.restore();
  }

  /* ---------- particles carried by x' = Ax ---------- */
  function flow2(g, it, k, t) {
    const F = frame2(it), { X, Y } = F, A = mat(it.m), T = it.T || 4, n = it.n || 9; g.save(); g.beginPath(); g.rect(F.x, F.y, F.w, F.h); g.clip(); g.globalAlpha = GA * cl(k * 2); line(g, F.x, Y(0), F.x + F.w, Y(0), C.axis, 1.2); line(g, X(0), F.y, X(0), F.y + F.h, C.axis, 1.2);
    const rx = F.w / F.u / 2, ry = F.h / F.u / 2, tt = STILL ? T / 2 : t; g.lineCap = 'round';
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const h = Math.sin(i * 127.1 + j * 311.7) * 43758.5453, f = h - Math.floor(h), p0 = [(-1 + 2 * (i + .5) / n) * rx + (f - .5) * .6, (-1 + 2 * (j + .5) / n) * ry + (f - .5) * .6], ph = ((tt + f * T) % T); const a = Math.sin(Math.PI * ph / T); g.beginPath(); for (let s = 0; s <= 10; s++) { const q = app(expm2(A, (ph - T / 2 - .5 + s * .05) * (it.speed || .7)), p0); s ? g.lineTo(X(q[0]), Y(q[1])) : g.moveTo(X(q[0]), Y(q[1])); } g.globalAlpha = GA * cl(k * 2) * a * .85; g.strokeStyle = (i + j) % 3 ? C.lime : C.gold; g.lineWidth = 2; g.stroke(); }
    g.globalAlpha = GA * cl(k * 2 - 1); const E = it.eig === false ? null : eig2(A); if (E) E.forEach(e => { if (e.v) line(g, X(-30 * e.v[0]), Y(-30 * e.v[1]), X(30 * e.v[0]), Y(30 * e.v[1]), e.l > 0 ? C.rose : C.blue, 2.2, [9, 7]); }); if (it.path) { const p = it.path, q = []; const end = Math.min(it.pathT || 8, tt); for (let s = 0; s <= end; s += .04) q.push(app(expm2(A, s), p)); g.globalAlpha = GA * 1; g.strokeStyle = C.gold2; g.lineWidth = 3; g.beginPath(); q.forEach((z, i) => i ? g.lineTo(X(z[0]), Y(z[1])) : g.moveTo(X(z[0]), Y(z[1]))); g.stroke(); const z = q[q.length - 1]; if (z) { g.fillStyle = C.gold2; g.beginPath(); g.arc(X(z[0]), Y(z[1]), 6, 0, TAU); g.fill(); } } g.restore();
  }
  function bars(g, it, k, t) { const V = it.vs || [it.v], per = it.per || 1.4, s = STILL ? V.length - 1 : cl((t - (it.wait || .8)) / per, 0, V.length - 1), a = Math.floor(s), f = ease(s - a), v = V[a].map((x, i) => lerp(x, (V[a + 1] || V[a])[i], f)), n = v.length, bw = it.w / n, mx = it.max || Math.max(...V.flat().map(Math.abs)) || 1; g.save(); g.globalAlpha = GA * cl(k * 2); line(g, it.x, it.y + it.h, it.x + it.w, it.y + it.h, C.axis, 1.6); v.forEach((x, i) => { const h = it.h * x / mx * ease(k), c = (it.cols || ['gold', 'lime', 'blue', 'rose', 'green', 'violet'])[i % (it.cols ? it.cols.length : 6)]; g.fillStyle = alpha(c, .5); g.fillRect(it.x + (i + .17) * bw, it.y + it.h - h, bw * .66, h); g.fillStyle = col(c); g.fillRect(it.x + (i + .17) * bw, it.y + it.h - h, bw * .66, 3); if (it.labs) text(g, it.labs[i], it.x + (i + .5) * bw, it.y + it.h + 18, C.dim, 16, 'center', '500'); if (it.vals !== false) text(g, it.dp == null ? num(x) : x.toFixed(it.dp), it.x + (i + .5) * bw, it.y + it.h - h - 14, C.ink, 16, 'center', '500'); }); g.restore(); }

  const ITEMS = {
    plane: (g, it, k, t) => plane(g, it, k, t, matAt(it, t)), space3, matmul, pix, net, scatter, flow2, bars,
    mat: (g, it, k) => { g.save(); g.globalAlpha *= cl(k * 2); matrix(g, it.M, it.x, it.y, it.s || 40, it.cols ? it.cols.map(col) : null, it.hl ? (i, j) => it.hl.some(h => (h[0] === i || h[0] == null) && (h[1] === j || h[1] == null)) ? 'gold' : 0 : null); g.restore(); },
  };
  Object.keys(ITEMS).forEach(n => { const f = ITEMS[n]; ITEMS[n] = (g, it, k, t) => { GA = g.globalAlpha; try { f(g, it, k, t); } finally { GA = 1; } }; });
  // inside a video, "at" (a sentence number) on a move, a vector, a shape or a plane becomes seconds from the item's start
  function timing(it, toT) { ['seq', 'vecs', 'planes', 'boxes', 'lines', 'dots', 'nodes', 'edges', 'arcs', 'tiles', 'marks', 'balls', 'pts', 'hops', 'draw', 'runs'].forEach(f => (Array.isArray(it[f]) ? it[f] : []).forEach(q => { if (q && q.at != null) q._t = toT(q.at) - it._t0; if (q && q.off != null) q._off = toT(q.off) - it._t0; })); if (it.t === 'fn') (it.f || []).forEach(q => { if (q.at != null) q._t = toT(q.at) - it._t0; }); if (it.go != null) it._w = toT(it.go) - it._t0; [].concat(it.shape || []).forEach(q => { if (q && typeof q === 'object' && q.at != null) q._t = toT(q.at) - it._t0; }); ['mean', 'curve', 'region'].forEach(f => { if (it[f] && it[f].at != null) it[f]._t = toT(it[f].at) - it._t0; }); if (it.eigAt != null) it.eigT = toT(it.eigAt) - it._t0; ['line', 'res', 'sq', 'axes', 'settle'].forEach(f => { if (it.t === 'scatter' && it[f] && typeof it[f] === 'object' && it[f].at != null) it[f] = toT(it[f].at) - it._t0; }); }
  /* ---------- a figure in the notes: { items, h } on a board 960 wide, drawn finished; Play again shows it move ---------- */
  function figure(el) {
    let F; try { F = JSON.parse(el.dataset.fig); } catch (e) { el.remove(); return () => { }; }
    const items = F.items || [F], H = F.h || 380, c = el.querySelector('canvas'), g = c.getContext('2d'), END = F.end || 9; let raf = 0, t0 = 0, run = false;
    items.forEach(it => { if (it.h == null && it.t === 'plane') it.h = H; if (it.cy == null) it.cy = H / 2; });
    const moves = !STILL && items.some(i => i.play || /^(tromino|gnomon|stairs|holes|fall|flips)$/.test(i.t) || i.runs || i.seq || i.m || i.t === 'space3' || i.t === 'matmul' || i.t === 'net' || i.t === 'flow2' || (i.ks && i.ks.length > 1) || i.vs);
    // on a phone one centred picture is cropped to its middle 600, so it is not tiny ("wide": 1 keeps all of it)
    const one = (F.crop || (items.length === 1 && !F.wide && (root.LA.CENTRED || []).includes(F.t) && (F.cx == null || F.cx === 480))) || items.length === 1 && !F.wide && !(F.A && F.A[0].length + F.B[0].length > 4) && /^(plane|space3|matmul)$/.test(F.t) && F.x == null && F.w == null, cx = one && F.ox != null ? F.ox : 480;
    const draw = t => { const w = c.clientWidth || 600, d = Math.min(root.devicePixelRatio || 1, 2), nar = w < 560 && one, V = nar ? 600 : 960, k = w * d / V, x0 = nar ? cx - 300 : 0; if (c.width !== Math.round(w * d)) { c.width = Math.round(w * d); c.height = Math.round(H * k); } g.setTransform(k, 0, 0, k, -x0 * k, 0); g.fillStyle = '#0e221b'; g.fillRect(x0, 0, V, H); TXT = cl(620 * V / 960 / w, 1, 1.7); items.forEach(it => { const a = t - (it.t0 || 0); if (a < 0) return; g.save(); if (ITEMS[it.t]) ITEMS[it.t](g, it, cl(a / 1), a); else if (it.t === 'text') text(g, it.s, it.x, it.y, col(it.col), it.px || 20, it.al, it.wt || '500'); g.restore(); }); };
    const step = now => { raf = 0; if (!run) return; const t = (now - t0) / 1000; draw(Math.min(t, END)); if (t < END) raf = requestAnimationFrame(step); else { run = false; el.classList.remove('is-run'); } };
    let b = null; if (moves) { b = document.createElement('button'); b.type = 'button'; b.className = 'la-play'; b.innerHTML = '<span aria-hidden="true">▶</span> Play'; b.addEventListener('click', () => { t0 = performance.now(); run = true; el.classList.add('is-run'); if (!raf) raf = requestAnimationFrame(step); }); c.after(b); }
    const ro = root.ResizeObserver ? new ResizeObserver(() => { if (!run) draw(END); }) : null; if (ro) ro.observe(c); draw(END);
    return () => { run = false; cancelAnimationFrame(raf); if (ro) ro.disconnect(); };
  }

  root.LA = { figure, C, col, alpha, STILL, cl, lerp, ease, mul, app, det2, det3, inv2, eig2, rot, between, mat, expm2, svd, matAt, line, arrow, text, num, frame2, plane, matrix, cam, cut, meet, space3, matmul, picture, picSvd, picRank, drawPix, tone, net, fit, scatter, flow2, bars, ITEMS, timing, KINDS: ['plane', 'space3', 'matmul', 'pix', 'net', 'scatter', 'flow2', 'bars'], setText: v => { TXT = v; } };

  /* ---------- a film scene (beyond/films/*.json): { kind: 'la', …one item, or items: […], side: [lines], sat: [sentences], title, sub }
     The pictures on the left (or all over the board), lines of text beside them; `at` inside an item is a sentence, from 0. ---------- */
  if (root.Films && Films.kind) Films.kind('la', {
    build(st) {
      const s = st.s, L = JSON.parse(JSON.stringify(s.items || [s])); if (!s.items) { delete L[0].h; if (s.hh) L[0].h = s.hh; } st.la = L;   // h is the scene's heading, hh a picture's height
      if (s.side && L.length === 1) { const it = L[0]; if (it.t === 'plane') { if (it.ox == null) it.ox = 300; } else if (it.t === 'flow2' && it.w == null) { it.x = 0; it.y = 0; it.w = 600; it.h = 540; } else if (it.t === 'space3' && it.x == null) it.x = 300; else if (it.cx == null) it.cx = 300; }
    },
    overlay(st) {
      const s = st.s, M = ((st.sc || {}).sen || []).length || 1, inl = x => root.GC ? GC.inline(x) : x, n = (s.side || []).length;
      if (s.title) return `<div class="fm-title"><p class="fm-kick" data-at="0">Fresh Beyond</p><h3 data-at="0">${inl(s.title)}</h3>${s.sub ? `<p class="fm-sub" data-at="0.4">${inl(s.sub)}</p>` : ''}</div>`;
      const f = M > n ? 1 : 0, at = i => s.sat && s.sat[i] != null ? s.sat[i] : Math.min(M - 1, f + Math.floor(i * (M - f) / n));
      return (n ? `<div class="la-side vl-fit"><ul>${s.side.map((x, i) => `<li data-cur data-at="${at(i)}">${inl(x)}</li>`).join('')}</ul></div>` : '') + (s.label ? `<div class="fm-label" data-at="0">${inl(s.label)}</div>` : '');
    },
    paint(g, st, u, T, still) {
      const s = st.s, d = (st.sc || {}).d || 10, t = u * d;
      if (st.laD !== d && root.BVLCore) { st.laD = d; st.la.forEach(it => { it._t0 = it.at != null ? BVLCore.uAt(st.sc, it.at) * d : 0; timing(it, k => BVLCore.uAt(st.sc, k) * d); }); }
      GA = 1; st.la.forEach(it => { const a = t - (it._t0 || 0); if (a <= 0) return; g.save(); if (it.t === 'text') { g.globalAlpha = cl(a / .6); text(g, it.s, it.x, it.y, col(it.col), it.px || 22, it.al, it.wt || '500'); } else if (ITEMS[it.t]) ITEMS[it.t](g, it, cl(a / 1.2), a); g.restore(); });
      const fade = (x0, x1) => { const G = g.createLinearGradient(x0, 0, x1, 0); G.addColorStop(0, 'rgba(12,30,25,.96)'); G.addColorStop(1, 'rgba(12,30,25,0)'); g.fillStyle = G; g.fillRect(Math.min(x0, x1), 0, Math.abs(x1 - x0), 540); };
      if (s.title) { g.fillStyle = 'rgba(12,30,25,.55)'; g.fillRect(0, 0, 960, 540); fade(180, 800); g.fillStyle = 'rgba(12,30,25,.96)'; g.fillRect(0, 0, 180.5, 540); }
      else {
        if (s.side) fade(960, 520);
        if (s.h) { const G = g.createLinearGradient(0, 0, 0, 92); G.addColorStop(0, 'rgba(14,38,32,.95)'); G.addColorStop(.55, 'rgba(14,38,32,.8)'); G.addColorStop(1, 'rgba(14,38,32,0)'); g.fillStyle = G; g.fillRect(0, 0, 960, 92); }
      }
    }
  });
  if (typeof module !== 'undefined' && module.exports) module.exports = root.LA;
})(typeof window !== 'undefined' ? window : globalThis);
