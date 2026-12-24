/* Fresh Beyond: pictures for proofs and problem solving, on js/la-kit.js. They work in the notes (!fig) and in the films
   (kind "la"), and each one is a pure function of the time. `at` is a sentence in a film, `t` seconds in a figure.
   Every picture is centred on (cx, cy).
   board    { n, m, s, chess, cols: [[…]], out: [[r, c]], tiles: [{ cells: [[r, c], …], col, at }], marks: [{ r, c, s, col, at }] }
   tromino  { k, hole: [r, c], s, per }   a 2^k board with one square missing, tiled step by step
   gnomon   { n, s, per }                 1 + 3 + 5 + … as a growing square           stairs { n, s, at2 }  1 + 2 + … + n, then doubled
   graph    { ring: n, r | nodes: [{ x, y, lab, col, at }], full, edges: [{ a, b, col, w, dash, lab, at, off }], deg, size, arcs }
   holes    { boxes, labs, balls: [{ b, lab, col, at }], per, w, rows }     things that fall into boxes; a box with two or more lights up
   fall     { n, stop, gap, wait }        a row of dominoes: the first one falls and takes the rest (stop: one that is missing)
   flips    { seq: [{ v: [0, 1, …], at }], s, up, down, hl }                 coins or cups, turned from one state to the next
   numline  { a, b, step, w, pts: [{ v, lab, col, at }], hops: [{ from, to, lab, col, at }] } */
(function (root) {
  'use strict';
  const L = root.LA; if (!L) return;
  const { C, col, alpha, STILL, cl, lerp, ease, line, arrow, text, ITEMS, KINDS } = L, TAU = Math.PI * 2;
  const CY = ['gold', 'blue', 'rose', 'green', 'violet', 'lime'];
  // how far a part has come in: 0 before its time, 1 once it is there
  const inn = (q, t, i, per, d) => { const at = q && q._t != null ? q._t : q && q.t != null ? q.t : per == null ? 0 : .5 + i * per; return cl((t - at) / (d || .6)); };
  const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect ? g.roundRect(x, y, w, h, r) : g.rect(x, y, w, h); };

  // dark letters on a bright disc, without the board's dark outline
  const ink = (g, s, x, y, px) => { g.fillStyle = '#13251f'; g.font = `700 ${px}px Jost, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, x, y); };

  function board(g, it, k, t) {
    const n = it.n || 8, m = it.m || n, s = it.s || Math.min(400 / n, 560 / m), x0 = it.cx - m * s / 2, y0 = it.cy - n * s / 2, G = g.globalAlpha, out = new Set((it.out || []).map(q => q.join()));
    for (let r = 0; r < n; r++) for (let c = 0; c < m; c++) {
      g.globalAlpha = G * cl(k * 2.4 - (r + c) / (n + m)); if (out.has(r + ',' + c)) { g.strokeStyle = alpha('red', .7); g.lineWidth = 1.6; g.setLineDash([5, 5]); g.strokeRect(x0 + c * s + 2, y0 + r * s + 2, s - 4, s - 4); g.setLineDash([]); continue; }
      const v = it.cols ? it.cols[r % it.cols.length][c % it.cols[r % it.cols.length].length] : it.chess ? ((r + c) % 2 ? 'dk' : 'lt') : null;
      g.fillStyle = v === 'dk' ? '#1c4a3c' : v === 'lt' ? 'rgba(240,244,232,.30)' : v ? alpha(v, .38) : 'rgba(240,244,232,.07)'; g.fillRect(x0 + c * s, y0 + r * s, s, s); g.strokeStyle = 'rgba(228,238,178,.28)'; g.lineWidth = 1; g.strokeRect(x0 + c * s, y0 + r * s, s, s);
    }
    (it.tiles || []).forEach((q, i) => { const a = inn(q, t, i, it.per == null ? .35 : it.per); if (a <= 0) return; tile(g, q.cells, x0, y0, s, q.col || CY[i % 6], G * a, ease(a)); });
    (it.marks || []).forEach((q, i) => { const a = inn(q, t, i, 0); if (a <= 0) return; g.globalAlpha = G * a; text(g, q.s, x0 + (q.c + .5) * s, y0 + (q.r + .5) * s + 1, col(q.col || 'ink'), q.px || Math.min(24, s * .5), 'center', '600'); });
    g.globalAlpha = G;
  }
  // one tile made of squares: a rounded shape with the inner edges closed up
  function tile(g, cells, x0, y0, s, c, a, z) {
    const p = Math.max(2, s * .09), has = (r, q) => cells.some(e => e[0] === r && e[1] === q), dy = (1 - (z == null ? 1 : z)) * -26; g.globalAlpha = a; g.fillStyle = alpha(c, .82);
    cells.forEach(([r, q]) => { const x = x0 + q * s, y = y0 + r * s + dy, R = has(r, q + 1), D = has(r + 1, q); g.fillRect(x + (has(r, q - 1) ? 0 : p), y + (has(r - 1, q) ? 0 : p), s - (has(r, q - 1) ? 0 : p) - (R ? 0 : p), s - (has(r - 1, q) ? 0 : p) - (D ? 0 : p)); });
  }
  // the recursive tiling of a 2^k board without one square
  function trominoes(k, hr, hc) {
    const T = []; (function go(r, c, n, a, b, d) {
      if (n === 1) return; const h = n / 2, mr = r + h, mc = c + h, P = [], Q = [[0, 0], [0, 1], [1, 0], [1, 1]].map(([i, j]) => { const inQ = (a >= mr) === !!i && (b >= mc) === !!j, cr = i ? mr : mr - 1, cc = j ? mc : mc - 1; if (!inQ) P.push([cr, cc]); return [i, j, inQ ? a : cr, inQ ? b : cc]; });
      T.push({ cells: P, d }); Q.forEach(([i, j, x, y]) => go(i ? mr : r, j ? mc : c, h, x, y, d + 1));
    })(0, 0, 2 ** k, hr, hc, 0); return T.sort((a, b) => a.d - b.d);
  }
  function tromino(g, it, k, t) {
    const K = it.k || 3, n = 2 ** K, s = it.s || 344 / n, h = it.hole || [1, 2], x0 = it.cx - n * s / 2, y0 = it.cy - n * s / 2, T = it._T || (it._T = trominoes(K, h[0], h[1])), per = it.per || 1.6, G = g.globalAlpha;
    board(g, { n, s, cx: it.cx, cy: it.cy, out: [h] }, k, t);
    T.forEach((q, i) => { const a = STILL ? 1 : cl((t - (it.wait == null ? 1.2 : it.wait) - q.d * per - (i % 7) * .06) / .6); if (a > 0) tile(g, q.cells, x0, y0, s, CY[q.d === 0 ? 0 : 1 + (i * 7 + q.d) % 5], G * a, ease(a)); });
    g.globalAlpha = G * cl(t / 2); for (let i = 0; i < (it.cut || 0); i++) { const z = 2 ** (i + 1); for (let j = 1; j < z; j++) { line(g, x0 + n * s * j / z, y0, x0 + n * s * j / z, y0 + n * s, C.lime, 2.4 - i * .7); line(g, x0, y0 + n * s * j / z, x0 + n * s, y0 + n * s * j / z, C.lime, 2.4 - i * .7); } } g.globalAlpha = G;
  }
  function gnomon(g, it, k, t) {
    const n = it.n || 6, s = it.s || 344 / n, x0 = it.cx - n * s / 2, y1 = it.cy + n * s / 2, G = g.globalAlpha, per = it.per || 1;
    for (let i = 0; i < n; i++) { const a = STILL ? 1 : cl((t - .3 - i * per) / .5); if (a <= 0) continue; for (let r = 0; r <= i; r++) for (let c = 0; c <= i; c++) if (Math.max(r, c) === i) { g.globalAlpha = G * a; g.fillStyle = col(CY[i % 6]); g.beginPath(); g.arc(x0 + (c + .5) * s, y1 - (r + .5) * s, s * .32 * ease(a), 0, TAU); g.fill(); } if (it.labs !== false) { g.globalAlpha = G * a; text(g, String(2 * i + 1), x0 + (i + .5) * s, y1 + 20, col(CY[i % 6]), 19, 'center', '600'); } }
    g.globalAlpha = G;
  }
  function stairs(g, it, k, t) {
    const n = it.n || 6, s = it.s || Math.min(344 / n, 480 / (n + 1)), x0 = it.cx - (n + 1) * s / 2, y1 = it.cy + n * s / 2, G = g.globalAlpha, b = STILL ? 1 : ease(cl((t - (it.flip2 == null ? n * .35 + 1.6 : it.flip2)) / 2)), dx = (1 - b) * 0, dy = (1 - b) * -120;
    for (let i = 0; i < n; i++) { const a = STILL ? 1 : cl((t - .3 - i * .35) / .5); for (let r = 0; r <= i; r++) { g.globalAlpha = G * a; g.fillStyle = alpha('gold', .8); g.fillRect(x0 + (i + 1) * s + 2, y1 - (r + 1) * s + 2, s - 4, s - 4); } }
    if (b > 0) for (let i = 0; i < n; i++) for (let r = i; r < n; r++) { g.globalAlpha = G * b; g.fillStyle = alpha('blue', .75); g.fillRect(x0 + i * s + 2 + dx, y1 - (r + 1) * s + 2 + dy, s - 4, s - 4); }
    g.globalAlpha = G * b; if (b > .9) { text(g, 'n + 1', it.cx, y1 + 22, C.ink, 20, 'center', '600'); text(g, 'n', x0 - 20, it.cy, C.ink, 20, 'center', '600'); } g.globalAlpha = G;
  }
  function graph(g, it, k, t) {
    const G = g.globalAlpha, R = it.r || 170, N = it.nodes ? it.nodes.map(q => ({ ...q, x: it.cx + q.x, y: it.cy + q.y })) : Array.from({ length: it.ring }, (_, i) => { const a = -Math.PI / 2 + i * TAU / it.ring; return { x: it.cx + R * Math.cos(a), y: it.cy + R * Math.sin(a), lab: it.labs ? it.labs[i] : null }; }), E = (it.edges || []).slice();
    if (it.full) for (let i = 0; i < N.length; i++) for (let j = i + 1; j < N.length; j++) line(g, N[i].x, N[i].y, N[j].x, N[j].y, `rgba(228,238,178,${.26 * cl(k * 2)})`, 1.6);
    const deg = N.map(() => 0), z = it.size || 15;
    E.forEach((e, i) => { let a = inn(e, t, i, it.per == null ? 0 : it.per); const off = e._off != null ? e._off : e.off2; if (off != null) a *= 1 - cl((t - off) / .6); if (a <= 0) return; if (a > .5) { deg[e.a]++; deg[e.b]++; } const p = N[e.a], q = N[e.b], f = ease(a); g.globalAlpha = G * a; line(g, p.x, p.y, lerp(p.x, q.x, f), lerp(p.y, q.y, f), col(e.col || 'lime'), e.w || 3.4, e.dash ? [9, 7] : null); if (e.lab) text(g, e.lab, (p.x + q.x) / 2 + (e.lx || 0), (p.y + q.y) / 2 + (e.ly || -14), col(e.col || 'lime'), 18, 'center', '600'); });
    N.forEach((q, i) => { const a = inn(q, t, i, 0) * cl(k * 2.5 - i / N.length); if (a <= 0) return; g.globalAlpha = G * a; if (z > 7) { g.fillStyle = '#14382f'; g.beginPath(); g.arc(q.x, q.y, z, 0, TAU); g.fill(); g.fillStyle = alpha(q.col || 'gold', .3); g.fill(); g.strokeStyle = col(q.col || 'gold'); g.lineWidth = 2.2; g.stroke(); } else { g.fillStyle = col(q.col || 'gold2'); g.beginPath(); g.arc(q.x, q.y, z, 0, TAU); g.fill(); } const s = it.deg ? String(deg[i]) : q.lab; if (s != null) z > 7 ? text(g, s, q.x, q.y + 1, C.ink, Math.min(20, z * 1.15), 'center', '600') : text(g, s, q.x + (q.lx || 0), q.y + (q.ly || -18), C.ink, 18, 'center', '600'); });
    (it.arcs || []).forEach((c, i) => { const a = inn(c, t, i, 0, 1); if (a <= 0) return; g.globalAlpha = G * a; g.strokeStyle = col(c.col || 'blue'); g.lineWidth = 2; if (c.dash) g.setLineDash([8, 7]); g.beginPath(); g.arc(it.cx + c.x, it.cy + c.y, c.r, 0, TAU * ease(a)); g.stroke(); g.setLineDash([]); if (c.fill) { g.fillStyle = alpha(c.col || 'blue', .14); g.fill(); } }); g.globalAlpha = G;
  }
  function holes(g, it, k, t) {
    const n = it.boxes, rows = it.rows || 1, per = Math.ceil(n / rows), W = it.w || 560, w = W / per, H = it.bh || (rows > 1 ? 120 : 150), G = g.globalAlpha, cnt = Array(n).fill(0), B = it.balls || [], gap = 46;
    const bx = b => it.cx - W / 2 + (b % per + .5) * w, by = b => it.cy + (rows > 1 ? (Math.floor(b / per) - (rows - 1) / 2) * (H + gap) : 30) + H / 2;
    const P = B.map((q, i) => { const a = inn(q, t, i, it.per == null ? .7 : it.per, .7); return a > 0 ? { q, a, i, slot: a >= 0 ? cnt[q.b]++ : 0 } : null; });
    for (let b = 0; b < n; b++) { const hot = P.filter(p => p && p.q.b === b && p.a > .95).length >= (it.hot || 2); g.globalAlpha = G * cl(k * 2); g.fillStyle = hot ? alpha('gold', .2) : 'rgba(240,244,232,.05)'; g.strokeStyle = hot ? C.gold : 'rgba(228,238,178,.4)'; g.lineWidth = hot ? 3 : 1.8; rr(g, bx(b) - w * .42, by(b) - H, w * .84, H, 10); g.fill(); g.stroke(); if (it.labs) text(g, it.labs[b], bx(b), by(b) + 20, hot ? C.gold : C.dim, it.lpx || 18, 'center', '600'); }
    const r = it.br || Math.min(19, w * .2); P.forEach(p => { if (!p) return; const c = Math.max(1, Math.floor(w * .8 / (r * 2.15))), x = bx(p.q.b) + ((p.slot % c) - (Math.min(cnt[p.q.b], c) - 1) / 2) * r * 2.15, y1 = by(p.q.b) - r - 7 - Math.floor(p.slot / c) * r * 2.15, y = lerp(y1 - 150, y1, 1 - Math.pow(1 - p.a, 3)); g.globalAlpha = G * cl(p.a * 2); g.fillStyle = col(p.q.col || CY[p.i % 6]); g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); if (p.q.lab != null) ink(g, p.q.lab, x, y + 1, it.px || Math.min(17, r)); }); g.globalAlpha = G;
  }
  function fall(g, it, k, t) {
    const n = it.n || 10, dx = (it.w || 560) / n, h = Math.min(130, dx * 1.62), w = dx * .24, y = it.cy + 70, x0 = it.cx - (n - 1) * dx / 2 - dx * .2, G = g.globalAlpha, T = STILL ? 1e3 : t - (it._w != null ? it._w : it.wait == null ? 1 : it.wait), lean = Math.asin(Math.min(1, (dx - w) / h)) + .22; g.globalAlpha = G * cl(k * 2); line(g, it.cx - (it.w || 560) / 2 - 24, y, it.cx + (it.w || 560) / 2 + 40, y, C.axis, 2);
    const stop = it.stop == null ? n : it.stop;
    for (let i = 0; i < n; i++) { if (i === stop) { g.setLineDash([5, 5]); g.strokeStyle = alpha('red', .8); g.lineWidth = 1.8; g.strokeRect(x0 + i * dx, y - h, w, h); g.setLineDash([]); if (it.labs !== false) text(g, '?', x0 + i * dx + w / 2, y + 20, C.red, 18, 'center', '600'); continue; }
      const a = i > stop ? 0 : cl((T - i * .26) / .5), last = i === n - 1 || i === stop - 1, an = (last ? Math.PI / 2 : lean + .28) * a * a; g.save(); g.translate(x0 + i * dx + w, y); g.rotate(an); g.fillStyle = alpha(a > 0 ? 'gold' : 'lime', a > 0 ? .9 : .5); rr(g, -w, -h, w, h, 4); g.fill(); g.restore(); if (it.labs !== false) text(g, i === n - 1 && it.dots !== false ? '…' : String(i + 1), x0 + i * dx + w / 2, y + 20, C.dim, 17, 'center', '600'); } g.globalAlpha = G;
  }
  function flips(g, it, k, t) {
    const S = it.seq, n = S[0].v.length, s = it.s || Math.min(64, 520 / n), G = g.globalAlpha, tm = i => i === 0 ? 0 : S[i]._t != null ? S[i]._t : S[i].t != null ? S[i].t : 1 + (i - 1) * (it.per || 1.6); let j = 0; for (let i = 0; i < S.length; i++) if (STILL || t >= tm(i)) j = i; const f = STILL || !j ? 1 : ease(cl((t - tm(j)) / .8)), A = S[Math.max(0, j - 1)].v, B = S[j].v;
    for (let i = 0; i < n; i++) { const ch = j > 0 && A[i] !== B[i], v = ch && f < .5 ? A[i] : B[i], z = ch ? Math.abs(Math.cos(Math.PI * f)) : 1, x = it.cx + (i - (n - 1) / 2) * s * 1.18, num = typeof v === 'string'; g.globalAlpha = G * cl(k * 2.5 - i / n); g.save(); g.translate(x, it.cy - (ch ? Math.sin(Math.PI * f) * 26 : 0)); g.scale(1, Math.max(.05, z)); if (!num) { g.fillStyle = v ? alpha('gold', .92) : '#1c4a3c'; g.strokeStyle = v ? C.gold2 : C.lime; } else { g.fillStyle = 'rgba(240,244,232,.08)'; g.strokeStyle = ch ? C.gold : 'rgba(228,238,178,.4)'; } g.lineWidth = 2.2; g.beginPath(); g.arc(0, 0, s * .46, 0, TAU); g.fill(); g.stroke(); !num && v ? ink(g, it.up == null ? 'H' : it.up, 0, 1, s * .4) : text(g, num ? v : it.down == null ? 'T' : it.down, 0, 1, C.ink, s * .4, 'center', '700'); g.restore(); }
    g.globalAlpha = G; if (S[j].lab) { g.globalAlpha = G * f; text(g, S[j].lab, it.cx, it.cy + s * .46 + 42, C.gold2, 22, 'center', '500'); g.globalAlpha = G; }
  }
  function numline(g, it, k, t) {
    const a = it.a, b = it.b, W = it.w || 560, X = v => it.cx - W / 2 + (v - a) / (b - a) * W, y = it.cy + 20, G = g.globalAlpha, st = it.step || 1; g.globalAlpha = G * cl(k * 2); line(g, X(a) - 16, y, X(b) + 16, y, C.lime, 2.2);
    for (let v = a; v <= b + 1e-9; v += st) { line(g, X(v), y - 8, X(v), y + 8, C.axis, 1.8); text(g, String(+v.toFixed(3)), X(v), y + 28, C.dim, it.px || 17, 'center', '500'); }
    (it.hops || []).forEach((h, i) => { const q = inn(h, t, i, it.per == null ? .8 : it.per, .8); if (q <= 0) return; const x1 = X(h.from), x2 = X(h.to), xm = (x1 + x2) / 2, R = Math.abs(x2 - x1) / 2, H = Math.min(R, 120); g.globalAlpha = G * q; g.strokeStyle = col(h.col || 'gold'); g.lineWidth = 3; g.beginPath(); for (let z = 0; z <= 24; z++) { const u = z / 24 * ease(q), an = Math.PI * (1 - u), px = xm + (x2 > x1 ? 1 : -1) * R * Math.cos(an), py = y - 10 - H * Math.sin(an); z ? g.lineTo(px, py) : g.moveTo(px, py); } g.stroke(); if (h.lab) text(g, h.lab, xm, y - 26 - H, col(h.col || 'gold'), 18, 'center', '600'); });
    (it.pts || []).forEach((p, i) => { const q = inn(p, t, i, 0); if (q <= 0) return; g.globalAlpha = G * q; g.fillStyle = col(p.col || 'gold'); g.beginPath(); g.arc(X(p.v), y, 8 * ease(q), 0, TAU); g.fill(); if (p.lab) text(g, p.lab, X(p.v), y - 24, col(p.col || 'gold'), 19, 'center', '600'); }); g.globalAlpha = G;
  }

  const MINE = { board, tromino, gnomon, stairs, graph, holes, fall, flips, numline };
  Object.keys(MINE).forEach(n => { const f = MINE[n]; ITEMS[n] = (g, it, k, t) => { const q = it.cx == null || it.cy == null ? { ...it, cx: it.cx == null ? 480 : it.cx, cy: it.cy == null ? 290 : it.cy } : it; f(g, q, k, t); }; KINDS.push(n); });
  L.trominoes = trominoes; L.tile = tile; L.CENTRED = Object.keys(MINE);
})(typeof window !== 'undefined' ? window : globalThis);
