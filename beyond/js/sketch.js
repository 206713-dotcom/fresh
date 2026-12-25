/* Fresh Beyond: printed diagrams for the lecture notes, drawn as SVG in the ink of the page. In a lecture:
     !fig {"t":"chart", …} | caption
   They stand still and fit any width (drawn 480 wide). Colours: ink, dim, t (the subject's own colour), red, blue, gold, green.
   chart  { x: [a, b], y: [a, b], lx, ly, h, c: [{ f: "expression in x", col, lab, at: x of the label, dx, dy, from, to, dash }] (or p: [[x, y], …] in place of f),
            fill: [{ f, g, from, to, col }], pts: [{ x, y, lab, dx, dy, col, drop: 1 }], v: [{ x, y0, y1, lab, col }], xt: [[v, "label"]], yt: [[v, "label"]] }
   draw   { h, e: ["line x y x y", "arrow x y x y", "both x y x y", "dash x y x y", "box x y w h", "disc x y r", "ring x y r",
            "arc x y r from to" (degrees, anticlockwise from the right), "coil x y x y", "poly x y x y …", "path x y x y …" (open), "curve x y cx cy x y",
            "curl x y cx cy x y" (a curve with an arrow head), "text x y"], each followed by " col |label" when it needs them }
            x goes right from 0 to 480, y goes down from 0 to h
   mol    { h, a: [[x, y, "OH"], …] (no letter: a carbon corner), b: [[i, j, order, "wedge"|"dash"]], e: […] as in draw }
   tree   { v: [8, 3, 10, null, …] level by level, hot: [indexes], lab: { index: "note" }, h }
   cells  { rows: [{ lab, v: […], hot: [i, …], idx: 1, arr: [[from, to]] }] } */
(function (root) {
  'use strict';
  const W = 480, INK = { ink: 'var(--sk-ink)', dim: 'var(--sk-dim)', t: 'var(--sk-t)', red: 'var(--sk-red)', blue: 'var(--sk-blue)', gold: 'var(--sk-gold)', green: 'var(--sk-green)' };
  const col = c => INK[c] || INK.ink, n1 = v => Math.round(v * 10) / 10, esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  // x_1 and x^2 in a label become small letters below or above
  const lab = s => esc(s).replace(/([_^])(\{[^}]*\}|[\w+−-])/g, (_, k, v) => `<tspan dy="${k === '_' ? 4 : -6}" font-size=".72em">${v.replace(/[{}]/g, '')}</tspan><tspan dy="${k === '_' ? -4 : 6}">&#8203;</tspan>`);
  const text = (x, y, s, c, o = {}) => `<text x="${n1(x)}" y="${n1(y)}" fill="${col(c)}" text-anchor="${o.a || 'middle'}" dominant-baseline="${o.b || 'central'}" class="${o.k || ''}"${o.px ? ` font-size="${o.px}"` : ''}>${lab(s)}</text>`;
  const stroke = (d, c, w, x = '') => `<path d="${d}" fill="none" stroke="${col(c)}" stroke-width="${w || 1.8}" stroke-linecap="round" stroke-linejoin="round"${x}/>`;
  const head = (x0, y0, x1, y1, c) => { const a = Math.atan2(y1 - y0, x1 - x0), p = (r, t) => `${n1(x1 - r * Math.cos(a + t))} ${n1(y1 - r * Math.sin(a + t))}`; return `<path d="M${n1(x1)} ${n1(y1)}L${p(11, .42)}L${p(8, 0)}L${p(11, -.42)}Z" fill="${col(c)}"/>`; };

  // straight from point to point, for measured curves
  const through = P => x => { const i = Math.max(1, P.findIndex(p => p[0] >= x)), [a, b] = P[i - 1], [c, d] = P[i]; return b + (d - b) * (x - a) / (c - a || 1); };

  function chart(o) {
    const h = o.h || 300, L = o.yt ? 58 : 40, R = 24, T = 18, B = o.xt ? 50 : 36, [xa, xb] = o.x, [ya, yb] = o.y, X = x => L + (x - xa) / (xb - xa) * (W - L - R), Y = y => h - B - (y - ya) / (yb - ya) * (h - T - B), M = root.BMath;
    const fn = s => typeof s === 'function' ? s : M.fn(String(s), ['x']), run = (f, a, b) => Array.from({ length: 121 }, (_, i) => { const x = a + (b - a) * i / 120; return [x, f(x)]; }).filter(p => isFinite(p[1]));
    const y0 = ya <= 0 && yb >= 0 ? 0 : ya, x0 = xa <= 0 && xb >= 0 ? 0 : xa; let s = '';
    const id = 'sk' + (++N); s += `<clipPath id="${id}"><rect x="${L - 1}" y="${T}" width="${W - L - R + 2}" height="${h - T - B + 1}"/></clipPath>`;
    (o.fill || []).forEach(q => { const u = run(fn(q.f), q.from, q.to), d = run(fn(q.g == null ? '0' : q.g), q.from, q.to).reverse(); s += `<path d="M${[...u, ...d].map(p => n1(X(p[0])) + ' ' + n1(Y(p[1]))).join('L')}Z" fill="${col(q.col || 't')}" opacity=".16" clip-path="url(#${id})"/>`; });
    s += stroke(`M${L} ${n1(Y(y0))}H${W - R + 8}`, 'ink', 1.4) + head(L, Y(y0), W - R + 12, Y(y0), 'ink') + stroke(`M${n1(X(x0))} ${h - B}V${T - 6}`, 'ink', 1.4) + head(X(x0), h, X(x0), T - 10, 'ink');
    (o.xt || []).forEach(q => { s += stroke(`M${n1(X(q[0]))} ${n1(Y(y0) - 4)}v8`, 'ink', 1.2) + text(X(q[0]), Y(y0) + 17, q[1], 'dim', { px: 13.5 }); });
    (o.yt || []).forEach(q => { s += stroke(`M${n1(X(x0) - 4)} ${n1(Y(q[0]))}h8`, 'ink', 1.2) + text(X(x0) - 10, Y(q[0]), q[1], 'dim', { a: 'end', px: 13.5 }); });
    if (o.lx) s += text(W - R + 8, y0 === 0 && ya < 0 ? Y(y0) + 16 : h - 9, o.lx, 'ink', { a: 'end' });
    if (o.ly) s += text(X(x0) + 14, T - 6, o.ly, 'ink', { a: 'start' });
    (o.v || []).forEach(q => { s += stroke(`M${n1(X(q.x))} ${n1(Y(q.y0 == null ? ya : q.y0))}V${n1(Y(q.y1 == null ? yb : q.y1))}`, q.col || 'dim', 1.4, ' stroke-dasharray="5 5"'); if (q.lab) s += text(X(q.x), T + 2, q.lab, q.col || 'dim'); });
    (o.c || []).forEach(q => { const P = q.p, f = P ? through(P) : fn(q.f), a = P ? P[0][0] : q.from == null ? xa : q.from, b = P ? P[P.length - 1][0] : q.to == null ? xb : q.to; let d = '', on = false; (P || run(f, a, b)).forEach(p => { const y = Math.max(-2000, Math.min(2000, Y(p[1]))); d += (on ? 'L' : 'M') + n1(X(p[0])) + ' ' + n1(y); on = true; }); s += `<g clip-path="url(#${id})">${stroke(d, q.col || 't', 2.6, q.dash ? ' stroke-dasharray="7 6"' : '')}</g>`; if (q.lab) { const x = q.at == null ? b : q.at; s += text(X(x) + (q.dx || 0), Y(f(x)) + (q.dy == null ? -14 : q.dy), q.lab, q.col || 't', { a: X(x) > W - 70 ? 'end' : 'middle' }); } });
    (o.pts || []).forEach(q => { if (q.drop) s += stroke(`M${n1(X(x0))} ${n1(Y(q.y))}H${n1(X(q.x))}V${n1(Y(y0))}`, 'dim', 1.2, ' stroke-dasharray="4 5"'); s += `<circle cx="${n1(X(q.x))}" cy="${n1(Y(q.y))}" r="5" fill="${col(q.col || 'ink')}"/>`; if (q.lab) s += text(X(q.x) + (q.dx == null ? 10 : q.dx), Y(q.y) + (q.dy == null ? -14 : q.dy), q.lab, q.col || 'ink', { a: 'start' }); });
    return [h, s];
  }
  function parts(list) {
    let s = '';
    for (const line of list || []) {
      const k = line.indexOf('|'), label = k < 0 ? '' : line.slice(k + 1), w = (k < 0 ? line : line.slice(0, k)).trim().split(/\s+/), t = w.shift(), v = []; while (w.length && isFinite(w[0])) v.push(+w.shift()); const c = w[0] || 'ink', big = w[1] ? { px: +w[1] || undefined } : {};
      const [a, b, x, y] = v, mid = (dx = 0, dy = -12) => label ? text((a + x) / 2 + dx, (b + y) / 2 + dy, label, c) : '';
      if (t === 'line' || t === 'dash') s += stroke(`M${a} ${b}L${x} ${y}`, c, 1.8, t === 'dash' ? ' stroke-dasharray="6 6"' : '') + mid();
      else if (t === 'arrow' || t === 'both') { const D = Math.hypot(x - a, y - b) || 1, ex = 7 * (x - a) / D, ey = 7 * (y - b) / D; s += stroke(`M${n1(a + (t === 'both' ? ex : 0))} ${n1(b + (t === 'both' ? ey : 0))}L${n1(x - ex)} ${n1(y - ey)}`, c, 2.4) + head(a, b, x, y, c) + (t === 'both' ? head(x, y, a, b, c) : ''); if (label) { const up = Math.abs(y - b) > Math.abs(x - a); s += t === 'both' ? text((a + x) / 2 + (up ? 12 : 0), (b + y) / 2 - (up ? 0 : 13), label, c, { a: up ? 'start' : 'middle' }) : text(x + ex * 2.2, y + ey * 2.2, label, c, { a: Math.abs(ex) < 3 ? 'middle' : ex > 0 ? 'start' : 'end' }); } }
      else if (t === 'box') s += `<rect x="${a}" y="${b}" width="${x}" height="${y}" rx="5" fill="var(--sk-wash)" stroke="${col(c)}" stroke-width="1.8"/>` + (label ? label.split('/').map((q, i, A) => text(a + x / 2, b + y / 2 + (i - (A.length - 1) / 2) * 19, q, c, { px: 15 })).join('') : '');
      else if (t === 'disc' || t === 'ring') s += `<circle cx="${a}" cy="${b}" r="${x}" ${t === 'disc' ? `fill="${col(c)}"` : `fill="var(--sk-wash)" stroke="${col(c)}" stroke-width="1.8"`}/>` + (label ? text(a, b + .5, label, t === 'disc' ? 'ink' : c, { px: 15, k: t === 'disc' ? 'on' : '' }) : '');
      else if (t === 'arc') { const r = x, f = v[3] * Math.PI / 180, u = v[4] * Math.PI / 180, p = q => `${n1(a + r * Math.cos(q))} ${n1(b - r * Math.sin(q))}`; s += stroke(`M${p(f)}A${r} ${r} 0 ${Math.abs(v[4] - v[3]) > 180 ? 1 : 0} ${v[4] > v[3] ? 0 : 1} ${p(u)}`, c, 1.6) + (label ? text(a + (r + 15) * Math.cos((f + u) / 2), b - (r + 15) * Math.sin((f + u) / 2), label, c) : ''); }
      else if (t === 'coil') { const D = Math.hypot(x - a, y - b), ux = (x - a) / D, uy = (y - b) / D, m = 14; let d = `M${a} ${b}`; for (let i = 1; i < m; i++) { const q = D * (.08 + .84 * (i - .5) / (m - 1)), z = i % 2 ? 9 : -9; d += `L${n1(a + ux * q - uy * z)} ${n1(b + uy * q + ux * z)}`; } s += stroke(d + `L${x} ${y}`, c, 1.8) + mid(0, -22); }
      else if (t === 'poly' || t === 'path') { let d = 'M'; for (let i = 0; i < v.length; i += 2) d += (i ? 'L' : '') + v[i] + ' ' + v[i + 1]; s += t === 'poly' ? `<path d="${d}Z" fill="var(--sk-wash)" stroke="${col(c)}" stroke-width="1.8" stroke-linejoin="round"/>` : stroke(d, c, 2.2); }
      else if (t === 'curve' || t === 'curl') { const [, , , , X, Y] = v; s += stroke(`M${a} ${b}Q${x} ${y} ${X} ${Y}`, c, 2.2) + (t === 'curl' ? head(x, y, X, Y, c) : '') + (label ? text(x, y - 8, label, c) : ''); }
      else if (t === 'text') s += text(a, b, label, c, Object.assign({}, big));
    }
    return s;
  }
  const draw = o => [o.h || 260, parts(o.e)];
  function mol(o) {
    let s = ''; const A = o.a, gap = (i, ux) => A[i][2] ? 12 + Math.abs(ux) * (A[i][2].replace(/[_^{}]/g, '').length - 1) * 5 : 0;
    (o.b || []).forEach(([i, j, k = 1, way]) => {
      const [x0, y0] = A[i], [x1, y1] = A[j], D = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / D, uy = (y1 - y0) / D, gi = gap(i, ux), gj = gap(j, ux), a = [x0 + ux * gi, y0 + uy * gi], b = [x1 - ux * gj, y1 - uy * gj];
      const ln = (d, cut = 0) => stroke(`M${n1(a[0] - uy * d + ux * cut)} ${n1(a[1] + ux * d + uy * cut)}L${n1(b[0] - uy * d - ux * cut)} ${n1(b[1] + ux * d - uy * cut)}`, 'ink', 2);
      if (way === 'wedge') s += `<path d="M${n1(a[0])} ${n1(a[1])}L${n1(b[0] - uy * 6)} ${n1(b[1] + ux * 6)}L${n1(b[0] + uy * 6)} ${n1(b[1] - ux * 6)}Z" fill="${col('ink')}"/>`;
      else if (way === 'dash') { for (let q = 1; q <= 6; q++) { const f = q / 6, z = 6 * f, x = a[0] + (b[0] - a[0]) * f, y = a[1] + (b[1] - a[1]) * f; s += stroke(`M${n1(x - uy * z)} ${n1(y + ux * z)}L${n1(x + uy * z)} ${n1(y - ux * z)}`, 'ink', 1.7); } }
      else if (k === 2) s += way === 'mid' || gi || gj ? ln(-3) + ln(3) : ln(0) + ln(6, 6); else if (k === -2) s += ln(0) + ln(-6, 6); else if (k === 3) s += ln(0) + ln(5) + ln(-5); else s += ln(0);
    });
    A.forEach(([x, y, t, c]) => { if (t) s += text(x, y, t, c || (/^[NO]/.test(t) ? 'red' : /^(Br|Cl|I|F)/.test(t) ? 'green' : 'ink'), { px: 17 }); });
    return [o.h || 200, s + parts(o.e)];
  }
  function tree(o) {
    const d = Math.floor(Math.log2(o.v.length)) + 1, h = o.h || d * 62 + 20, hot = new Set(o.hot || []), at = i => { const l = Math.floor(Math.log2(i + 1)), k = i + 1 - 2 ** l; return [W * (k + .5) / 2 ** l, 30 + l * 62]; }; let s = '';
    o.v.forEach((v, i) => { if (v == null || !i) return; const [x, y] = at(i), [a, b] = at((i - 1) >> 1); s += stroke(`M${n1(a)} ${b}L${n1(x)} ${y}`, hot.has(i) && hot.has((i - 1) >> 1) ? 't' : 'dim', hot.has(i) ? 2.4 : 1.6); });
    o.v.forEach((v, i) => { if (v == null) return; const [x, y] = at(i), H = hot.has(i); s += `<circle cx="${n1(x)}" cy="${y}" r="17" fill="${H ? col('t') : 'var(--sk-paper)'}" stroke="${col(H ? 't' : 'ink')}" stroke-width="1.8"/>` + text(x, y + .5, v, 'ink', { px: 15, k: H ? 'on' : '' }); if (o.lab && o.lab[i]) s += text(x + 23, y - 12, o.lab[i], 'dim', { a: 'start', px: 13 }); });
    return [h, s];
  }
  function cells(o) {
    let s = '', y = 16; const wl = o.rows.some(r => r.lab) ? 104 : 14, m = Math.max(...o.rows.map(r => r.v.length)), w = Math.min(Math.max(46, o.cw || 0), (W - wl - 14) / m);
    o.rows.forEach(r => {
      if (r.idx) y += 14; if (r.arr) y += 20; const hot = new Set(r.hot || []); if (r.lab) s += text(wl - 12, y + 17, r.lab, 'dim', { a: 'end', px: 14 });
      r.v.forEach((v, i) => { const x = wl + i * w, H = hot.has(i); if (v === null) return; s += `<rect x="${n1(x)}" y="${y}" width="${n1(w)}" height="34" fill="${H ? col('t') : 'var(--sk-paper)'}" stroke="${col('ink')}" stroke-width="1.4"/>` + text(x + w / 2, y + 17.5, v, 'ink', { px: Math.min(15, w * .42), k: H ? 'on' : '' }); if (r.idx) s += text(x + w / 2, y - 8, i, 'dim', { px: 12 }); });
      (r.arr || []).forEach(([a, b]) => { const x0 = wl + (a + .5) * w, x1 = wl + (b + .5) * w; s += stroke(`M${n1(x0)} ${y - 3}Q${n1((x0 + x1) / 2)} ${y - 32} ${n1(x1)} ${y - 5}`, 't', 2) + head((x0 + x1) / 2, y - 32, x1, y - 2, 't'); });
      y += 46;
    });
    return [y + 2, s];
  }
  let N = 0; const KINDS = { chart, draw, mol, tree, cells };
  root.Sketch = { KINDS, svg: o => { const [h, s] = KINDS[o.t](o); return `<svg class="sk" viewBox="0 0 ${W} ${h}" aria-hidden="true">${s}</svg>`; } };
})(typeof window !== 'undefined' ? window : globalThis);
