/* Physics Bites: pictures that act out what the video is saying, one sentence at a time (asked for by Linze, December
   2026: "when talking about measuring a sheet of paper, a ruler measuring the paper"). Each picture is a short
   animation of the very thing the sentence names (a ruler laid against a stack of paper, a stopwatch timing twenty
   swings, a spring stretching as masses are hung on it), drawn live on the video's canvas in plain strokes, so it stays
   light on phones. js/video.js gives every sentence the picture its words call for (PB.pics.match), keeps it while the
   next sentences say nothing new, and falls back to the topic's diagram (js/art.js) where nothing matches. The spoken
   words are not changed, so the recorded narration still fits.
   Pictures are defined in js/pics-a.js and js/pics-b.js (IGCSE), js/pics-c.js (A Level) and js/pics-d.js (Olympiad) with
   PB.pics.def(id, words, draw, rank): words is a regular expression tried on the sentence in lower case (the first picture
   defined that matches wins, so the more particular ones come first); rank 'early' is tried before all the others (A Level's
   pictures, whose words are narrower; in IGCSE videos only after IGCSE's), 'oly' first of all in Olympiad videos, true
   (broad, catching whole topics) only after every other. draw(t, s, k) draws in a 100 × 100 box, t seconds after the picture came on, s the sentence, k the kit. The files load in that order. */
(function () {
  const PB = (window.PB = window.PB || {});
  const TAU = Math.PI * 2;
  const C = { ink: '#f5f5f7', soft: '#a1a1a6', dim: 'rgba(255,255,255,.34)', faint: 'rgba(255,255,255,.13)', blue: '#7fb4ff', orange: '#ffb86b', green: '#86e3b6',
    red: '#ff8f8a', purple: '#c49bff', yellow: '#ffd36b', teal: '#5fd6c8', pink: '#ff9ad5', wood: '#c8955a', metal: '#b9c2cf', glass: 'rgba(160,200,255,.16)', water: 'rgba(90,160,255,.32)' };
  const FONT = 'Jost, "Avenir Next", system-ui, -apple-system, "Segoe UI", sans-serif';
  let c = null;
  const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const ease = (x) => { x = cl(x); return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  const K = {
    C, TAU, cl, ease,
    lerp: (a, b, k) => a + (b - a) * k,
    ph: (t, a, b) => ease((t - a) / (b - a)),          // 0 → 1 between a and b seconds, eased
    lin: (t, a, b) => cl((t - a) / (b - a)),
    cyc: (t, p) => ((t % p) + p) % p / p,              // 0 → 1 each p seconds
    get ctx() { return c; },
    line(x1, y1, x2, y2, col, w, dash) { c.strokeStyle = col || C.ink; c.lineWidth = w || 0.6; c.setLineDash(dash || []); c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); c.setLineDash([]); },
    circ(x, y, r, fill, stroke, w) { c.beginPath(); c.arc(x, y, Math.max(0.05, r), 0, TAU); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = w || 0.6; c.stroke(); } },
    arc(x, y, r, a0, a1, col, w, dash) { c.strokeStyle = col || C.ink; c.lineWidth = w || 0.6; c.setLineDash(dash || []); c.beginPath(); c.arc(x, y, Math.max(0.05, r), a0, a1, a1 < a0); c.stroke(); c.setLineDash([]); },
    rect(x, y, w, h, fill, stroke, lw, r) { c.beginPath(); if (r && c.roundRect) c.roundRect(x, y, w, h, r); else c.rect(x, y, w, h); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw || 0.6; c.stroke(); } },
    poly(pts, fill, stroke, w, open) { c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); if (!open) c.closePath(); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = w || 0.6; c.lineJoin = 'round'; c.stroke(); } },
    path(f, col, w, dash) { c.strokeStyle = col || C.ink; c.lineWidth = w || 0.6; c.setLineDash(dash || []); c.lineJoin = 'round'; c.beginPath(); f(c); c.stroke(); c.setLineDash([]); },
    arrow(x1, y1, x2, y2, col, w, head) {
      const a = Math.atan2(y2 - y1, x2 - x1), L = Math.hypot(x2 - x1, y2 - y1); if (L < 0.3) return;
      const hd = Math.min(head || 2.4, L * 0.6); col = col || C.ink;
      K.line(x1, y1, x2 - Math.cos(a) * hd * 0.6, y2 - Math.sin(a) * hd * 0.6, col, w || 0.8);
      K.poly([[x2, y2], [x2 - Math.cos(a - 0.45) * hd, y2 - Math.sin(a - 0.45) * hd], [x2 - Math.cos(a + 0.45) * hd, y2 - Math.sin(a + 0.45) * hd]], col);
    },
    text(s, x, y, col, size, align, weight, base) { c.fillStyle = col || C.ink; c.font = `${weight || 500} ${size || 4}px ${FONT}`; c.textAlign = align || 'center'; c.textBaseline = base || 'middle'; c.fillText(s, x, y); },
    alpha(a, f) { c.save(); c.globalAlpha *= cl(a); f(); c.restore(); },
    at(x, y, rot, f) { c.save(); c.translate(x, y); if (rot) c.rotate(rot); f(); c.restore(); },
    clip(x, y, w, h, f) { c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); f(); c.restore(); },
    // a number written in the sentence just before one of the words (e.g. 200 in "a stack of 200 sheets")
    num(s, words, d) { const m = String(s || '').match(new RegExp('(\\d[\\d,.]*)\\s*(?:' + words + ')', 'i')); return m ? parseFloat(m[1].replace(/,/g, '')) : d; },
    // a small thing everyone recognises, reused by many pictures
    eye(x, y, dir, size) { const r = size || 3; K.at(x, y, 0, () => { K.poly([[-r * 1.4 * dir, 0], [0, -r * 0.8], [r * 1.4 * dir, 0], [0, r * 0.8]], 'rgba(255,255,255,.08)', C.ink, 0.5); K.circ(r * 0.35 * dir, 0, r * 0.45, C.blue); K.circ(r * 0.35 * dir, 0, r * 0.2, '#000'); }); },
    lamp(x, y, on, r) { r = r || 4; if (on > 0) K.circ(x, y, r * (1.6 + 0.4 * on), `rgba(255,211,107,${0.18 * on})`); K.circ(x, y, r, on > 0 ? `rgba(255,211,107,${0.35 + 0.5 * on})` : 'rgba(255,255,255,.04)', C.ink, 0.5); K.line(x - r * 0.7, y - r * 0.7, x + r * 0.7, y + r * 0.7, C.ink, 0.4); K.line(x - r * 0.7, y + r * 0.7, x + r * 0.7, y - r * 0.7, C.ink, 0.4); },
    cell(x, y, w) { w = w || 6; K.line(x - w / 2, y, x - 0.8, y, C.ink, 0.5); K.line(x + 0.8, y, x + w / 2, y, C.ink, 0.5); K.line(x - 0.8, y - 3.2, x - 0.8, y + 3.2, C.ink, 0.7); K.line(x + 0.8, y - 1.8, x + 0.8, y + 1.8, C.ink, 1.3); },
    meter(x, y, letter, val, col) { K.circ(x, y, 4.6, '#0d0d0f', col || C.ink, 0.6); K.text(letter, x, y - 0.4, col || C.ink, 4.2, 'center', 600); if (val != null) K.text(val, x, y + 8, col || C.ink, 3.4, 'center', 500); },
    // a few seconds of a graph drawing itself: f(x) for x in 0..1, drawn in the box x0, y0 (bottom left), gw × gh
    graph(x0, y0, gw, gh, f, k, col, xl, yl) {
      K.arrow(x0, y0, x0 + gw + 3, y0, C.soft, 0.4, 1.6); K.arrow(x0, y0, x0, y0 - gh - 3, C.soft, 0.4, 1.6);
      if (xl) K.text(xl, x0 + gw + 2, y0 + 3.6, C.soft, 3, 'right'); if (yl) K.text(yl, x0 + 1.2, y0 - gh - 3, C.soft, 3, 'left');
      K.path((g) => { const n = 60, m = Math.max(1, Math.round(n * cl(k))); for (let i = 0; i <= m; i++) { const x = i / n, y = f(x); const px = x0 + x * gw, py = y0 - cl(y, -0.2, 1.2) * gh; i ? g.lineTo(px, py) : g.moveTo(px, py); } }, col || C.blue, 0.8);
    },
    // particles bouncing in a box, the same every time (seeded)
    seeded(n) { let a = n >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let x = a; x = Math.imul(x ^ (x >>> 15), x | 1); x ^= x + Math.imul(x ^ (x >>> 7), x | 61); return ((x ^ (x >>> 14)) >>> 0) / 4294967296; }; },
    bounce(p, lo, hi) { const L = hi - lo, q = ((p - lo) % (2 * L) + 2 * L) % (2 * L); return lo + (q < L ? q : 2 * L - q); }
  };

  const LIST = [], BY = {};
  PB.pics = {
    K,
    def(id, words, draw, rank) { const p = { id, re: words, draw, rank: rank === 'oly' ? -1 : rank === 'early' ? 0 : rank ? 2 : 1 }; LIST.push(p); BY[id] = p; },
    has: (id) => !!BY[id],
    get ids() { return LIST.map((p) => p.id); },
    // the picture a sentence calls for, or null
    // lvl is the video's course: 'ig', 'al' or 'ol' (true means 'ig'). A Level pictures ('early') come first in A Level and
    // Olympiad videos, Olympiad ones ('oly') first in Olympiad videos; elsewhere they wait until the others have had their turn.
    match(text, lvl) {
      if (lvl === true) lvl = 'ig';
      const rk = (p) => p.rank === -1 ? (lvl === 'ol' ? -1 : 1) : p.rank === 0 && lvl === 'ig' ? 1 : p.rank;
      const s = String(text || '').replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/g, ' ').replace(/\s+/g, ' ').toLowerCase();
      for (let r = -1; r < 3; r++) for (const p of LIST) if (rk(p) === r && p.re.test(s)) return p.id;
      return null;
    },
    paint(id, ctx, w, h, t, s) {
      const p = BY[id]; if (!p) return;
      const S = Math.min(w, h);
      c = ctx; ctx.save();
      try { ctx.translate((w - S) / 2, (h - S) / 2); ctx.scale(S / 100, S / 100); ctx.lineCap = 'round'; p.draw(Math.max(0, t), String(s || '').replace(/<[^>]+>/g, ' ').toLowerCase(), K); }
      finally { ctx.restore(); }
    }
  };
})();
