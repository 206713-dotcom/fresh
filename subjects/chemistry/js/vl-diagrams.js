/* Quilio video lessons: reusable animated diagrams for fx scenes.
   Every function is (g, u, k, X, opt): g canvas ctx, u scene progress 0..1, k Films.kit, X engine helpers. */
(function () {
  'use strict';
  const cl = v => Math.max(0, Math.min(1, v));
  const pal = ['#4ea3ff', '#ffd84a', '#4fd08a', '#ff7ab6', '#ff9a3c', '#b592ff'];
  const rv = (k, u, i, n, a0 = 0.08, a1 = 0.8) => k.sg(u, a0 + (a1 - a0) * i / Math.max(n, 1), a0 + (a1 - a0) * (i + 0.6) / Math.max(n, 1));

  // boxes joined by arrows; opt {items:[string|{t,s}], cycle, cols}
  function flow(g, u, k, X, o) {
    const it = o.items, n = it.length;
    let pos;
    if (o.cycle) {
      const cx = 480, cy = 300, rx = 300, ry = 150;
      pos = it.map((_, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / n; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)]; });
    } else if (n <= 4) pos = it.map((_, i) => [120 + (720 / (n - 1 || 1)) * i, 290]);
    else { const top = Math.ceil(n / 2); pos = it.map((_, i) => i < top ? [130 + (700 / (top - 1 || 1)) * i, 200] : [830 - (700 / ((n - top - 1) || 1)) * (i - top), 390]); }
    const bw = o.cycle ? 200 : (n <= 4 ? 190 : 175), bh = 92;
    pos.forEach((p, i) => {
      const a = rv(k, u, i, n), q = it[i], t = typeof q === 'string' ? q : q.t, s = typeof q === 'string' ? '' : q.s;
      const col = (o.cols && o.cols[i]) || pal[i % pal.length];
      X.card(g, p[0] - bw / 2, p[1] - bh / 2, bw, bh, col, a);
      const ty = X.text(g, t, p[0], p[1] - (s ? 38 : 22), { px: s ? 18 : 20, al: 'center', a, max: bw - 18, lh: 21, wt: 600, col });
      if (s) X.text(g, s, p[0], Math.max(p[1] - 6, ty + 2), { px: 14.5, al: 'center', a, max: bw - 16, lh: 17, col: '#c9d6ea' });
      const j = i + 1; if (j >= n && !o.cycle) return;
      const r = pos[j % n], b = rv(k, u, i + 0.7, n);
      const dx = r[0] - p[0], dy = r[1] - p[1], L = Math.hypot(dx, dy) || 1, ox = dx / L, oy = dy / L;
      const sx = p[0] + ox * (Math.abs(ox) > 0.5 ? bw / 2 + 4 : 20), sy = p[1] + oy * (Math.abs(oy) > 0.5 ? bh / 2 + 4 : 10);
      const ex = r[0] - ox * (Math.abs(ox) > 0.5 ? bw / 2 + 6 : 20), ey = r[1] - oy * (Math.abs(oy) > 0.5 ? bh / 2 + 6 : 10);
      k.arrow(g, sx, sy, ex, ey, '#cfe0ff', b, 2.5);
    });
    if (o.note) X.text(g, o.note, 480, 482, { px: 17, al: 'center', col: '#9fb0cc', a: k.sg(u, 0.85, 0.95), max: 820 });
  }

  // ball-and-stick molecule; opt {atoms:[[sym,x,y]], bonds:[[i,j,n]], s:scale px, ox, oy, notes:[[text,x,y,col]]}
  function mol(g, u, k, X, o) {
    const s = o.s || 70, ox = o.ox == null ? 480 : o.ox, oy = o.oy == null ? 290 : o.oy;
    const P = o.atoms.map(a => [ox + a[1] * s, oy + a[2] * s]);
    const a1 = k.sg(u, 0.05, 0.35), a2 = k.sg(u, 0.25, 0.55);
    (o.bonds || []).forEach(b => k.bond(g, P[b[0]][0], P[b[0]][1], P[b[1]][0], P[b[1]][1], b[2] || 1, a2));
    o.atoms.forEach((a, i) => { const sym = a[0], r = sym === 'H' ? 15 : (a[3] || 23); k.atom(g, P[i][0], P[i][1], r, k.C[sym] || k.C.M, sym.replace(/[0-9]/g, ''), a1, sym === 'H' ? '#123' : '#fff'); });
    (o.notes || []).forEach((n, i) => X.text(g, n[0], ox + n[1] * s, oy + n[2] * s, { px: 17, al: 'center', col: n[3] || '#ffd84a', a: k.sg(u, 0.5 + i * 0.08, 0.65 + i * 0.08), max: 260 }));
  }

  // axes with animated curves; opt {xl, yl, curves:[{f:(x 0..1)=>y 0..1, col, label, lx, ly}], vlines:[[x,label]], hlines:[[y,label]]}
  function graph(g, u, k, X, o) {
    const x0 = 170, x1 = 800, y0 = 440, y1 = 135, a = k.sg(u, 0, 0.1);
    k.line(g, x0, y0, x0, y1 - 10, '#93a8c4', 2, a); k.line(g, x0, y0, x1 + 10, y0, '#93a8c4', 2, a);
    X.text(g, o.yl || '', x0 + 10, y1 - 30, { px: 16, col: '#93a8c4', a }); X.text(g, o.xl || '', (x0 + x1) / 2, y0 + 40, { px: 16, al: 'center', col: '#93a8c4', a });
    (o.curves || []).forEach((c, i) => {
      const b = k.sg(u, 0.12 + i * 0.22, 0.42 + i * 0.22), col = c.col || pal[i % pal.length];
      k.curve(g, x => y0 - (y0 - y1) * cl(c.f((x - x0) / (x1 - x0))), x0 + 2, x1, col, 4, 1, b);
      if (c.label) X.text(g, c.label, x0 + (x1 - x0) * (c.lx == null ? 0.82 : c.lx), y0 - (y0 - y1) * (c.ly == null ? c.f(0.82) + 0.06 : c.ly), { px: 17, col, a: k.sg(u, 0.35 + i * 0.22, 0.5 + i * 0.22), max: 220 });
    });
    (o.vlines || []).forEach((v, i) => { const x = x0 + (x1 - x0) * v[0], b = k.sg(u, 0.6 + i * 0.1, 0.75 + i * 0.1); k.line(g, x, y0, x, y1, '#ffd84a', 1.5, b, [6, 6]); X.text(g, v[1], x, y0 + 10, { px: 14, al: 'center', col: '#ffd84a', a: b }); });
    (o.hlines || []).forEach((v, i) => { const y = y0 - (y0 - y1) * v[0], b = k.sg(u, 0.6 + i * 0.1, 0.75 + i * 0.1); k.line(g, x0, y, x1, y, '#ffd84a', 1.5, b, [6, 6]); X.text(g, v[1], x1 + 8, y - 10, { px: 15, col: '#ffd84a', a: b }); });
  }

  // energy levels joined by arrows (Hess cycles, Born–Haber, level diagrams); opt {lv:[[label, x 0..1, y 0..1]], ar:[[from,to,label,col]]}
  function levels(g, u, k, X, o) {
    const P = o.lv.map(l => [140 + l[1] * 680, 470 - l[2] * 340]);
    o.lv.forEach((l, i) => { const a = rv(k, u, i, o.lv.length, 0.04, 0.5); k.line(g, P[i][0] - 85, P[i][1], P[i][0] + 85, P[i][1], '#eaf2ff', 3, a); X.text(g, l[0], P[i][0], P[i][1] - 28, { px: 17, al: 'center', a, max: 230 }); });
    (o.ar || []).forEach((r, i) => {
      const a = rv(k, u, i, o.ar.length, 0.45, 0.92), p = P[r[0]], q = P[r[1]], col = r[3] || pal[(i + 1) % pal.length];
      const sx = p[0] + (q[0] === p[0] ? 0 : (q[0] > p[0] ? 40 : -40)), ex = q[0] + (q[0] === p[0] ? 0 : (q[0] > p[0] ? -40 : 40));
      k.arrow(g, sx, p[1] + (q[1] > p[1] ? 4 : -4), ex, q[1] + (q[1] > p[1] ? -4 : 4), col, a, 3);
      X.text(g, r[2], (sx + ex) / 2 + 12, (p[1] + q[1]) / 2 - 10, { px: 16, col, a, max: 200 });
    });
    if (o.note) X.text(g, o.note, o.nx || 160, o.ny || 120, { px: 18, col: '#ffd84a', a: k.sg(u, 0.6, 0.75), max: 360 });
  }

  // two cards side by side; opt {l:{h,p:[]}, r:{h,p:[]}}
  function vs(g, u, k, X, o) {
    [[o.l, 70, '#4ea3ff'], [o.r, 500, '#ff9a3c']].forEach(([c, x, col], j) => {
      const a = k.sg(u, 0.05 + j * 0.3, 0.2 + j * 0.3); X.card(g, x, 110, 390, 380, col, a);
      X.text(g, c.h, x + 195, 128, { px: 23, al: 'center', wt: 600, col, a, max: 360 });
      let y = 178; c.p.forEach((p, i) => { y = X.text(g, '• ' + p, x + 22, y, { px: 18, a: k.sg(u, 0.12 + j * 0.3 + i * 0.05, 0.25 + j * 0.3 + i * 0.05), max: 350, lh: 23 }) + 10; });
    });
    k.txt(g, 'vs', 480, 300, 26, '#ffd84a', 'center', k.sg(u, 0.3, 0.4), 700);
  }

  // bar chart; opt {items:[[label, value]], max, yl, unit}
  function bars(g, u, k, X, o) {
    const n = o.items.length, mx = o.max || Math.max(...o.items.map(i => i[1])) * 1.1, bw = Math.min(110, 560 / n);
    k.line(g, 160, 460, 820, 460, '#93a8c4', 2, k.sg(u, 0, 0.1)); X.text(g, o.yl || '', 160, 96, { px: 16, col: '#93a8c4', a: k.sg(u, 0, 0.1) });
    o.items.forEach((it, i) => {
      const a = rv(k, u, i, n, 0.08, 0.85), h = 330 * it[1] / mx * a, x = 190 + i * (620 / n) + (620 / n - bw) / 2, col = it[2] || pal[i % pal.length];
      g.save(); g.globalAlpha = 0.85; g.fillStyle = col; g.fillRect(x, 460 - h, bw, h); g.restore();
      X.text(g, it[0], x + bw / 2, 470, { px: 16, al: 'center', a: k.sg(u, 0.05, 0.15), max: 620 / n });
      X.text(g, String(it[1]) + (o.unit || ''), x + bw / 2, 460 - h - 26, { px: 16, al: 'center', a, col });
    });
  }

  // curly-arrow mechanism strip: opt {steps:[{t, s}]} rendered as flow, plus title note
  const mech = (g, u, k, X, o) => flow(g, u, k, X, { items: o.steps, note: o.note });

  window.VLD = { flow, mol, graph, levels, vs, bars, mech };
})();
