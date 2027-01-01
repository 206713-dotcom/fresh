/* Fresh Beyond: things to draw on the board of a long lesson in any subject (beyond/vl/, FORMAT.md section 7), beside the
   physics kit in js/video-lessons.js and the maths kits (la, ps, pr, de, rq, cx, geo). Every painter is a pure function of the
   time. Any number marked (t) may be an expression in t, the seconds since the item appeared; `at` in a list is a sentence.
   art       {x, y (t), s (scale), rot (t, degrees), paths: [{d: SVG path, fill, col, w, at}]}   anything at all, drawn then filled
   boxes     {list: [{x, y, w, h, s: 'words', col, at, off}], links: [{a, b, s, col, dash, at}]}  a flow chart, a cause and its effects
   chart     {x, y, w, h, vals, labels, cols, max, unit, show, to: [vals at the end], toAt}       labelled bars, growing, then changing
   cells     {x, y, cell, rows: [[…]], cols: [[colour]], marks: [{r, c, col, at, off}]}          an array, a table of numbers, a picture in squares
   people    {x, y, n, per, gap, size, mark: k or [which], col, off, at}                           a crowd, some of it picked out
   years     {x, y, w, from, to, ev: [{y, s, at, up}], ticks}                                      a line of years with what happened
   person    {x, y (t), s, col, face: 'happy'|'sad'|'flat', s1: 'name'}                            somebody to talk about
   say       {x, y, w, s: 'words', col, tip: 'l'|'r'}                                              what they say                     */
(function (root) {
  'use strict';
  root.VLKit = function (A) {
    const { C, col, line, arrow, poly, ease, cl, lerp, num } = A, P2 = new Map();
    const path = d => { let p = P2.get(d); if (!p) P2.set(d, p = new Path2D(d)); return p; };
    const since = (q, t) => q._t != null ? t - q._t : t;                       // seconds since this part of the item came in
    const inn = (q, t, k) => q.at != null ? cl(since(q, t) / .6) : k;          // how far it has come in
    const out = (q, t) => q._off != null ? cl(1 - (t - q._off) / .4) : 1;
    const words = (g, s, x, y, c, px, al, max) => {                              // plain words on the picture, wrapped to max
      px = (px || 18) * A.txt(); g.save(); g.fillStyle = c || C.ink; g.textAlign = al || 'center'; g.textBaseline = 'middle';
      const set = () => { g.font = `500 ${px.toFixed(1)}px Jost, system-ui, sans-serif`; }, wrap = () => { const L = ['']; String(s).split('\n').forEach((p, i) => { if (i) L.push(''); p.split(' ').forEach(w => { const a = L[L.length - 1], b = a ? a + ' ' + w : w; if (max && a && g.measureText(b).width > max) L.push(w); else L[L.length - 1] = b; }); }); return L; };
      set(); let L = wrap(); while (max && px > 9 && L.some(l => g.measureText(l).width > max)) { px *= .94; set(); L = wrap(); }
      L.forEach((l, i) => g.fillText(l, x, y + (i - (L.length - 1) / 2) * px * 1.18)); g.restore(); return L.length * px * 1.18;
    };
    const rr = (g, x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.lineTo(x + w - r, y); g.quadraticCurveTo(x + w, y, x + w, y + r); g.lineTo(x + w, y + h - r); g.quadraticCurveTo(x + w, y + h, x + w - r, y + h); g.lineTo(x + r, y + h); g.quadraticCurveTo(x, y + h, x, y + h - r); g.lineTo(x, y + r); g.quadraticCurveTo(x, y, x + r, y); g.closePath(); };
    const edge = (b, tx, ty) => { const dx = tx - b.x, dy = ty - b.y, k = Math.min((b.w / 2 + 5) / (Math.abs(dx) || 1e-9), (b.h / 2 + 5) / (Math.abs(dy) || 1e-9), 1); return [b.x + dx * k, b.y + dy * k]; };
    const ITEMS = {
      art(g, it, k, t) {
        g.save(); g.translate(num(it.x, t, 0), num(it.y, t, 0)); g.rotate(num(it.rot, t, 0) * Math.PI / 180); const s = num(it.s, t, 1); g.scale(s * (it.flip ? -1 : 1), s); g.lineJoin = g.lineCap = 'round';
        it.paths.forEach((p, i) => { const q = p.at != null ? inn(p, t, k) : cl(k * 1.6 - i / it.paths.length * .6), o = out(p, t); if (q <= 0 || o <= 0) return; g.save(); g.globalAlpha *= o; const P = path(p.d); if (p.fill) { g.save(); g.globalAlpha *= cl(q * 2 - .6); g.fillStyle = col(p.fill); g.fill(P); g.restore(); } if (p.col || !p.fill) { g.strokeStyle = col(p.col); g.lineWidth = (p.w || 2.4) / s; if (q < 1) { const L = p.len || 900; g.setLineDash([L * ease(q), L * 2]); } g.stroke(P); } g.restore(); }); g.restore();
      },
      boxes(g, it, k, t) {
        const L = it.list, n = L.length; L.forEach((b, i) => { b.w = b.w || 170; b.h = b.h || 62; const q = b.at != null ? inn(b, t, k) : cl(k * n * .6 - i * .6 + .4), o = out(b, t); if (q <= 0) return; const c = col(b.col || 'gold'), e = ease(q); g.save(); g.globalAlpha *= e * Math.max(o, .22); rr(g, b.x - b.w / 2, b.y - b.h / 2 + (1 - e) * 10, b.w, b.h, 12); g.fillStyle = 'rgba(10,25,20,.82)'; g.fill(); g.strokeStyle = c; g.lineWidth = b.big ? 3.4 : 2.2; g.stroke(); words(g, b.s, b.x, b.y + (1 - e) * 10 + 1, b.ink ? col(b.ink) : C.ink, b.px || it.px || 18, 'center', b.w - 18); g.restore(); b._q = q; });
        (it.links || []).forEach(l => { const a = L[l.a], b = L[l.b], q = l.at != null ? inn(l, t, k) : Math.min(a._q || 0, b._q || 0); if (q <= 0) return; const p = edge(a, b.x, b.y), r = edge(b, a.x, a.y), c = col(l.col || 'dim'); g.save(); if (l.dash) g.setLineDash([7, 7]); arrow(g, p[0], p[1], r[0], r[1], c, l.w || 2.4, ease(q), 11); g.restore(); if (l.s && q > .6) { const mx = (p[0] + r[0]) / 2, my = (p[1] + r[1]) / 2, v = Math.abs(r[1] - p[1]) > Math.abs(r[0] - p[0]); words(g, l.s, mx + (v ? 10 : 0), my - (v ? 0 : 15), c, 15, v ? 'left' : 'center', l.max || 150); } });
      },
      chart(g, it, k, t) {
        const V = it.vals, n = V.length, bw = it.w / n, top = it.max || Math.max(...V, ...(it.to || [0])) || 1, f = it.to ? ease(cl((t - (it._to || 2)) / 1.4)) : 0, base = it.y + it.h; line(g, it.x - 6, base, it.x + it.w + 6, base, C.axis, 2);
        V.forEach((v0, i) => { const v = it.to ? lerp(v0, it.to[i], f) : v0, e = ease(cl(k * 1.8 - i / n * .8)), h = v / top * it.h * e, c = col((it.cols || [])[i] || it.col || 'gold'); g.save(); g.fillStyle = c; g.globalAlpha *= .86; g.fillRect(it.x + (i + .5) * bw - bw * .33, base - h, bw * .66, h); g.restore(); if (it.labels) words(g, it.labels[i], it.x + (i + .5) * bw, base + (String(it.labels[i]).length > 12 ? 24 : 17), C.dim, it.px || 16, 'center', bw - 4); if (it.show !== false && e > .7) { const a = Math.abs(v), d = it.dp != null ? it.dp : V.concat(it.to || []).every(Number.isInteger) ? 0 : 1; words(g, (it.pre || '') + a.toFixed(d).replace(/\B(?=(\d{3})+(?!\d))/g, d ? '' : ',') + (it.unit || ''), it.x + (i + .5) * bw, base - h - 14, c, it.px || 17); } });
      },
      cells(g, it, k, t) {
        const s = it.cell || 46, R = it.rows, n = R.length * R[0].length, M = it.marks || [];
        R.forEach((r, i) => r.forEach((v, j) => { const q = cl(k * 1.8 - (i * r.length + j) / n * .8); if (q <= 0) return; const x = it.x + j * s, y = it.y + i * s, c = ((it.cols || [])[i] || [])[j]; g.save(); g.globalAlpha *= q; g.fillStyle = c ? col(c) : 'rgba(10,25,20,.6)'; g.fillRect(x + 1.5, y + 1.5, s - 3, s - 3); g.strokeStyle = 'rgba(228,238,178,.28)'; g.lineWidth = 1.2; g.strokeRect(x + 1.5, y + 1.5, s - 3, s - 3); if (v !== '' && v != null) words(g, String(v), x + s / 2, y + s / 2 + 1, c ? '#0a1914' : C.ink, it.px || s * .42, 'center', s - 6); g.restore(); }));
        M.forEach(m => { const q = inn(m, t, k) * out(m, t); if (q <= 0) return; g.save(); g.globalAlpha *= q; g.strokeStyle = col(m.col || 'gold'); g.lineWidth = 3.4; g.strokeRect(it.x + m.c * s, it.y + m.r * s, s * (m.cs || 1), s * (m.rs || 1)); g.restore(); });
      },
      people(g, it, k, t) {
        const n = it.n, per = it.per || 10, gap = it.gap || 34, s = (it.size || 26) / 26, mk = Array.isArray(it.mark) ? new Set(it.mark) : null, m = it._at != null ? cl((t - it._at) / .8) : cl(k * 2 - 1);
        for (let i = 0; i < n; i++) { const q = cl(k * 1.7 - i / n * .7); if (q <= 0) continue; const x = it.x + i % per * gap, y = it.y + Math.floor(i / per) * gap * 1.25, on = mk ? mk.has(i) : i < (it.mark || 0); g.save(); g.globalAlpha *= q; g.fillStyle = on && m > i / n * .5 ? col(it.col || 'gold') : col(it.off || 'rgba(159,179,164,.5)'); g.beginPath(); g.arc(x, y - 8 * s, 5.4 * s, 0, 7); g.fill(); g.beginPath(); g.moveTo(x - 8 * s, y + 13 * s); g.quadraticCurveTo(x - 8 * s, y - 1 * s, x, y - 1 * s); g.quadraticCurveTo(x + 8 * s, y - 1 * s, x + 8 * s, y + 13 * s); g.closePath(); g.fill(); g.restore(); }
      },
      years(g, it, k, t) {
        const X = y => it.x + (y - it.from) / (it.to - it.from) * it.w; arrow(g, it.x, it.y, it.x + it.w + 14, it.y, C.axis, 2.6, ease(k), 10); (it.ticks || []).forEach(y => { line(g, X(y), it.y - 5, X(y), it.y + 5, C.dim, 1.6); words(g, y < 0 ? -y + ' BC' : String(y), X(y), it.y + 20, C.dim, 14); });
        it.ev.forEach((e, i) => { const q = e.at != null ? inn(e, t, k) : cl(k * it.ev.length - i); if (q <= 0) return; const x = X(e.y), up = e.up != null ? e.up : i % 2 === 0, h = e.h || 62, c = col(e.col || 'gold'), y = it.y + (up ? -h : h + 14); g.save(); g.globalAlpha *= q; line(g, x, it.y, x, it.y + (up ? -h + 16 : h - 6), c, 1.6, [4, 4]); g.fillStyle = c; g.beginPath(); g.arc(x, it.y, 6.5, 0, 7); g.fill(); words(g, e.s, x, y - (up ? 8 : -6), c, e.px || 16, 'center', e.max || 150); g.restore(); });
      },
      person(g, it, k, t) {
        const s = it.s || 1, c = col(it.col || 'gold'); g.save(); g.globalAlpha *= cl(k * 2); g.translate(num(it.x, t, 0), num(it.y, t, 0)); g.scale(s, s); g.fillStyle = c; g.beginPath(); g.moveTo(-34, 62); g.quadraticCurveTo(-36, 12, 0, 10); g.quadraticCurveTo(36, 12, 34, 62); g.closePath(); g.fill(); g.beginPath(); g.arc(0, -16, 23, 0, 7); g.fillStyle = it.skin || '#e6bd98'; g.fill(); g.fillStyle = it.hair || '#3a2a20'; g.beginPath(); g.arc(0, -19, 24, Math.PI * 1.02, Math.PI * 1.98); g.quadraticCurveTo(0, -30, -23, -19); g.fill();
        g.fillStyle = '#1b2420'; g.beginPath(); g.arc(-8, -14, 2.5, 0, 7); g.arc(8, -14, 2.5, 0, 7); g.fill(); g.strokeStyle = '#1b2420'; g.lineWidth = 2; g.lineCap = 'round'; g.beginPath(); if (it.face === 'sad') g.arc(0, 2, 6.5, Math.PI * 1.15, Math.PI * 1.85); else if (it.face === 'flat') { g.moveTo(-6, -3); g.lineTo(6, -3); } else g.arc(0, -7, 7, Math.PI * .15, Math.PI * .85); g.stroke(); g.restore(); if (it.s1) { g.save(); g.globalAlpha *= cl(k * 2); words(g, it.s1, num(it.x, t, 0), num(it.y, t, 0) + 78 * s, c, 17); g.restore(); }
      },
      say(g, it, k, t) {
        const w = it.w || 220, px = it.px || 18, n = Math.max(1, Math.ceil(String(it.s).length * px * .5 / (w - 26))), h = it.h || n * px * 1.25 * A.txt() + 22, c = col(it.col || 'ink'), e = ease(k); g.save(); g.globalAlpha *= e; rr(g, it.x, it.y, w, h, 14); g.fillStyle = 'rgba(240,244,232,.94)'; g.fill(); const tx = it.tip === 'r' ? it.x + w - 34 : it.x + 34; g.beginPath(); g.moveTo(tx - 9, it.y + h - 1); g.lineTo(tx + 9, it.y + h - 1); g.lineTo(tx + (it.tip === 'r' ? 14 : -14), it.y + h + 17); g.closePath(); g.fill(); words(g, it.s, it.x + w / 2, it.y + h / 2 + 1, c === C.ink ? '#16241e' : c, px, 'center', w - 24); g.restore();
      },
    };
    // a sentence number inside an item becomes seconds from the item's start
    const timing = (it, toT) => { ['paths', 'list', 'links', 'marks', 'ev'].forEach(f => (Array.isArray(it[f]) ? it[f] : []).forEach(q => { if (q.at != null) q._t = toT(q.at) - it._t0; if (q.off != null) q._off = toT(q.off) - it._t0; })); if (it.toAt != null) it._to = toT(it.toAt) - it._t0; if (it.markAt != null) it._at = toT(it.markAt) - it._t0; };
    return { ITEMS, timing };
  };
})(typeof window !== 'undefined' ? window : globalThis);
