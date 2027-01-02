/* Fresh Beyond: the star atlas. Every course is a constellation and every lecture is one of its stars, which turns gold when
   the student marks it as done. This file holds the shapes and draws them two ways:
     Atlas.svg(id, o)       a still drawing of one course (cards, headers), as inline SVG
     Atlas.globe(host, o)   the celestial globe the home page opens on: a canvas the student can spin
   A new course needs a shape in SHAPE (lines through points from -1 to 1, y upwards, in the order of its lectures) and a place
   in ORDER, beside the others of its section. The globe draws at most 30 frames a second, only while it is on the screen, and
   does not turn by itself for reduced motion. */
(function () {
  'use strict';
  const TAU = Math.PI * 2, STILL = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  // each part of the sky has one colour: on the night pages, and in ink on the paper ones
  const TINT = { maths: ['#f0c66a', '#855d12'], physics: ['#8cc8ff', '#215f9c'], science: ['#96e2b4', '#1c7350'], computing: ['#cdb9ff', '#6248a8'], society: ['#f9ab90', '#a8482a'], olympiad: ['#e4eeb2', '#566a18'] };

  /* ---------- the shapes ---------- */
  const curve = (f, a, b, n) => Array.from({ length: n + 1 }, (_, i) => f(a + (b - a) * i / n));
  const ring = (x, y, r, n, from, to) => curve(t => [x + r * Math.cos(t), y + r * Math.sin(t)], from == null ? Math.PI / 2 : from, to == null ? Math.PI * 2.5 : to, n || 24);
  const SHAPE = {
    calc1: [curve(x => [x, 1.5 * x * x * x - 1.25 * x + .1], -1.05, 1.05, 30), [[-.95, .62], [.1, .62]]],
    calc2: [[[.5, .66], [.5, .86], [.36, .97], [.2, .93], [.11, .74], [.06, .4], [0, 0], [-.06, -.4], [-.11, -.74], [-.2, -.93], [-.36, -.97], [-.5, -.86], [-.5, -.66]]],
    calc3: [curve(t => [.95 * Math.cos(t) * (.25 + t / 15), -.95 + t / 13 + .24 * Math.sin(t)], 0, TAU * 3.4, 70), [[0, -.98], [0, .98]]],
    linalg: [[[-.85, -.75], [.35, -.75], [.35, .4], [-.85, .4], [-.85, -.75]], [[-.85, .4], [-.3, .85], [.88, .85], [.35, .4]], [[.88, .85], [.88, -.3], [.35, -.75]]],
    prob: [curve(x => [x, 1.55 * Math.exp(-x * x * 5.4) - .72], -1.05, 1.05, 32), [[-1.05, -.8], [1.05, -.8]]],
    de: [curve(t => { const s = Math.sin(t), c = Math.cos(t), d = 1 + s * s; return [1.05 * c / d, 1.9 * s * c / d * (c > 0 ? 1.08 : .86) + .1 * c]; }, 0, TAU, 48), curve(t => [.55 + .26 * Math.cos(t), .06 + .3 * Math.sin(t)], 0, TAU, 20), curve(t => [-.55 + .22 * Math.cos(t), -.05 + .24 * Math.sin(t)], 0, TAU, 20)],
    cx: [ring(0, 0, .95, 5).map((p, i, a) => a[i * 2 % 5]).concat([ring(0, 0, .95, 5)[0]]), ring(0, 0, .95, 30)],
    pa: [curve(t => { const s = Math.sin(t), c = Math.cos(t), d = 1 + s * s; return [1.05 * c / d, 1.35 * s * c / d]; }, 0, TAU, 44)],
    ra: [curve(t => [-1 + t * 2, .75 * Math.exp(-t * 2.4) * Math.cos(t * 26)], 0, 1, 60), [[-1, 0], [1.05, 0]]],
    ht: [[[-1, .05], [-.55, -.12], [.75, -.12], [1, .06], [.72, .2], [-.62, .16], [-.95, .55], [-1, .05]], [[-.15, .02], [-.5, -.75], [-.25, -.75], [.35, .02]]],
    cm: [[[-.8, .9], [.8, .9]], [[0, .9], [.52, -.42]], ring(.62, -.65, .25, 14), curve(t => [1.62 * Math.sin(t), .9 - 1.62 * Math.cos(t)], -.62, .18, 12)],
    em: [[[.28, 1], [-.5, .05], [.02, .05], [-.3, -1], [.55, .22], [.02, .22], [.28, 1]]],
    th: [curve(t => [.62 * Math.sin(t) * (1 - .25 * Math.cos(t)), -.28 - .66 * Math.cos(t) + (t > 2.4 && t < 3.9 ? .62 * (1 - Math.abs(t - Math.PI) / .75) : 0)], 0, TAU, 30), curve(t => [.26 * Math.sin(t), -.55 - .3 * Math.cos(t) + (Math.abs(t - Math.PI) < .6 ? .24 : 0)], 0, TAU, 14)],
    rq: [curve(t => [1.02 * Math.cos(t), .36 * Math.sin(t)], 0, TAU, 28), curve(t => { const x = 1.02 * Math.cos(t), y = .36 * Math.sin(t); return [x * .5 - y * .866, x * .866 + y * .5]; }, 0, TAU, 28), curve(t => { const x = 1.02 * Math.cos(t), y = .36 * Math.sin(t); return [-x * .5 - y * .866, x * .866 - y * .5]; }, 0, TAU, 28)],
    oc: [ring(-.28, 0, .62, 6), [[.26, .31], [.62, .52], [.98, .31]], [[.62, .52], [.62, .92]]],
    bi: [curve(y => [.42 * Math.sin(y * 4.4), y], -1, 1, 34), curve(y => [-.42 * Math.sin(y * 4.4), y], 1, -1, 34)],
    br: [[[0, .42], [.35, .85], [.85, .95], [1, .62], [.78, .12], [.3, 0], [.62, -.25], [.66, -.68], [.32, -.82], [.06, -.45], [0, -.1]], [[0, .42], [-.35, .85], [-.85, .95], [-1, .62], [-.78, .12], [-.3, 0], [-.62, -.25], [-.66, -.68], [-.32, -.82], [-.06, -.45], [0, -.1]], [[0, .42], [0, -.55]], [[0, .42], [-.16, .78]], [[0, .42], [.16, .78]]],
    st: [ring(0, 0, .52, 26), curve(t => { const x = 1.08 * Math.cos(t), y = .26 * Math.sin(t); return [x * .94 - y * .34, x * .34 + y * .94]; }, 0, TAU, 34)],
    ea: [[[-1.05, -.72], [-.35, .42], [-.12, .3], [.12, .42], [1.05, -.72], [-1.05, -.72]], [[-.12, .3], [-.2, .72], [.02, .98]], [[-.12, .3], [.3, .8]]],
    ai: [[[-.9, .6], [0, .85], [.9, .4]], [[-.9, .6], [0, 0], [.9, .4]], [[-.9, -.6], [0, 0], [.9, -.4]], [[-.9, -.6], [0, -.85], [.9, -.4]], [[-.9, .6], [0, -.85]], [[-.9, -.6], [0, .85]]],
    al: [ring(-.55, .25, .4, 20), [[-.18, .1], [.95, -.4]], [[.95, -.4], [.86, -.66]], [[.62, -.25], [.52, -.52]]],
    ds: [[[0, .92], [-.55, .3], [-.85, -.35], [-1, -.92]], [[-.85, -.35], [-.62, -.92]], [[-.55, .3], [-.25, -.35], [-.3, -.92]], [[0, .92], [.55, .3], [.25, -.35], [.2, -.92]], [[.55, .3], [.85, -.35], [.75, -.92]], [[.85, -.35], [1.02, -.92]]],
    ml: [[[-.95, -.9], [-.95, .95]], [[-.95, -.9], [1, -.9]], curve(x => [x, .62 * Math.tanh(x * 3.4)], -.9, 1, 26)],
    gm: [[[-.55, -.9], [.6, -.9], [.45, -.55], [.55, .1], [.35, .62], [-.02, .8], [-.08, 1], [-.28, .72], [-.72, .2], [-.6, -.02], [-.28, .1], [-.05, .08], [-.4, -.55], [-.55, -.9]]],
    ec: [[[-.9, .85], [.9, -.75]], [[-.9, -.75], [.9, .85]], [[-1, .95], [-1, -.92], [1.02, -.92]]],
    ph: [ring(0, .3, .58, 24, -Math.PI * .32, Math.PI * 1.32), [[-.32, -.2], [-.24, -.55], [.24, -.55], [.32, -.2]], [[-.22, -.74], [.22, -.74]], [[-.12, -.94], [.12, -.94]]],
    aa: [ring(0, 0, .95, 12), ring(0, 0, .95, 12).slice(0, 12).map((q, i, a) => a[i * 5 % 12]).concat([ring(0, 0, .95, 12)[0]])],
    nt: [[[0, 0], [.22, 0], [.22, .22], [-.22, .22], [-.22, -.22], [.46, -.22], [.46, .46], [-.46, .46], [-.46, -.46], [.7, -.46], [.7, .7], [-.7, .7], [-.7, -.7], [.94, -.7], [.94, .9]]],
    to: [curve(t => [(Math.sin(t) + 2 * Math.sin(2 * t)) * .34, (Math.cos(t) - 2 * Math.cos(2 * t)) * .34 - .06], 0, TAU, 54)],
    sa: [[[-1, -.85], [1, -.85]], [[-.9, -.85], [-.9, -.45], [-.54, -.45], [-.54, -.85]], [[-.54, -.45], [-.54, .2], [-.18, .2], [-.18, -.85]], [[-.18, .2], [-.18, .85], [.18, .85], [.18, -.85]], [[.18, .4], [.54, .4], [.54, -.85]], [[.54, -.3], [.9, -.3], [.9, -.85]]],
    gc: [ring(0, 0, .98, 5), ring(0, 0, .48, 5).map((q, i, a) => a[i * 2 % 5]).concat([[0, .48]]), ...ring(0, 0, 1, 5).slice(0, 5).map(q => [[q[0] * .48, q[1] * .48], [q[0] * .98, q[1] * .98]])],
    fo: [curve(x => [x, .72 * (Math.sin(x * 6) + Math.sin(x * 18) / 3 + Math.sin(x * 30) / 5)], -1.05, 1.05, 90), [[-1.05, 0], [1.05, 0]]],
    qm: [curve(t => [.68 * Math.cos(t), .12 + .72 * Math.sin(t)], Math.PI, TAU, 22), [[-.68, .12], [-.68, .62], [-.86, .72]], [[.68, .12], [.68, .62], [.86, .72]], [[0, .98], [0, -.98]]],
    ow: [curve(t => [.62 * Math.cos(t) - .4, .98 * Math.sin(t)], -.8, .8, 14).concat(curve(t => [-.62 * Math.cos(t) + .46, .98 * Math.sin(t)], .8, -.8, 14)), [[-1.05, .42], [0, .42], [1.02, -.12]], [[-1.05, 0], [1.02, 0]], [[-1.05, -.42], [0, -.42], [1.02, .12]]],
    as: [curve(t => [(.08 + .135 * t) * Math.cos(t), (.05 + .085 * t) * Math.sin(t)], 0, TAU * 1.05, 34), curve(t => [-(.08 + .135 * t) * Math.cos(t), -(.05 + .085 * t) * Math.sin(t)], 0, TAU * 1.05, 34)],
    pn: [curve(t => [.5 * t * Math.cos(1.6 * t), .5 * t * Math.sin(1.6 * t)], 0, 2, 18), curve(t => [-.46 * t * Math.cos(1.2 * t), .46 * t * Math.sin(1.2 * t)], 0, 2.1, 18), curve(t => [-.3 * t, -.42 * t + .05 * t * t], 0, 2.6, 10), curve(t => [.42 * t, -.36 * t - .03 * t * t], 0, 2.1, 10), [[0, 0], [.12, .98]]],
    fl: [curve(t => { const x = .5 + .5 * Math.cos(t), y = (t < Math.PI ? .62 : -.18) * Math.sqrt(x) * (1 - x) * 1.5; return [x * 1.7 - .85, y - .2 * x]; }, 0, TAU, 40), curve(x => [x, .62 * Math.exp(-(x + .3) * (x + .3) * 2) + .2 - .16 * x], -1.05, 1.05, 24), curve(x => [x, -.42 - .16 * x], -1.05, 1.05, 14)],
    se: [[[-1, -.4], [1, -.4], [.6, .42], [-.6, .42], [-1, -.4]], [[-.6, .42], [-.33, -.4], [0, .42], [.33, -.4], [.6, .42]]],
    el: [[[-1, .3], [-.62, .3], [-.52, .56], [-.36, .04], [-.2, .56], [-.04, .04], [.1, .3], [1, .3], [1, -.18]], [[.7, -.18], [1.05, -.18]], [[.7, -.36], [1.05, -.36]], [[.88, -.36], [.88, -.8], [-1, -.8], [-1, .3]]],
    pc: [[[-.24, .95], [.24, .95]], [[-.16, .95], [-.16, .3], [-.78, -.72], [-.66, -.92], [.66, -.92], [.78, -.72], [.16, .3], [.16, .95]], [[-.5, -.28], [.5, -.28]]],
    ge: [[[0, -.98], [0, -.4]], [[0, -.4], [-.55, .1], [-.85, .92]], [[-.55, .1], [-.38, .92]], [[0, -.4], [.4, 0], [.1, .5], [-.02, .92]], [[.1, .5], [.32, .92]], [[.4, 0], [.72, .4], [.62, .92]], [[.72, .4], [.98, .92]]],
    ne: [ring(-.5, .3, .22, 12), [[-.62, .5], [-.82, .95]], [[-.72, .32], [-1.05, .42]], [[-.68, .16], [-.95, -.2]], [[-.44, .52], [-.3, .92]], curve(t => [-.32 + 1.05 * t, .18 - .75 * t + .24 * Math.sin(t * 7)], 0, 1, 20), [[.73, -.41], [1.02, -.28]], [[.73, -.41], [.98, -.7]], [[.73, -.41], [.7, -.88]]],
    hp: [curve(t => [.058 * 16 * Math.pow(Math.sin(t), 3), .06 * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) + .08], 0, TAU, 40), [[-.62, .05], [-.25, .05], [-.1, .4], [.08, -.36], [.22, .05], [.62, .05]]],
    cl: [curve(t => [-.52 + .4 * Math.cos(t), .1 + .36 * Math.sin(t)], 4.5, 1.2, 14).concat(curve(t => [.08 + .46 * Math.cos(t), .4 + .46 * Math.sin(t)], 2.7, .25, 14), curve(t => [.62 + .36 * Math.cos(t), .08 + .34 * Math.sin(t)], 1.5, -1.6, 12), [[-.6, -.25]]), [[-.4, -.45], [-.52, -.85]], [[.05, -.45], [-.07, -.85]], [[.5, -.45], [.38, -.85]]],
    cs: [[[-.6, -.6], [.6, -.6], [.6, .6], [-.6, .6], [-.6, -.6]], [[-.28, -.28], [.28, -.28], [.28, .28], [-.28, .28], [-.28, -.28]], ...[-.35, 0, .35].flatMap(v => [[[v, .6], [v, .95]], [[v, -.6], [v, -.95]], [[.6, v], [.95, v]], [[-.6, v], [-.95, v]]])],
    tc: [[[-1.02, .3], [1.02, .3]], [[-1.02, -.2], [1.02, -.2]], ...[-.75, -.25, .25, .75].map(v => [[v, .3], [v, -.2]]), [[0, -.32], [-.24, -.85], [.24, -.85], [0, -.32]]],
    cr: [ring(-.55, 0, .4, 18, 0, TAU), [[-.15, 0], [1, 0], [1, -.42]], [[.7, 0], [.7, -.32]], ring(-.62, 0, .12, 8)],
    mc: [ring(0, 0, .82, 14, .35, Math.PI - .35), [[-.95, .5], [-.77, .28], [-.52, .42]], ring(0, 0, .82, 14, Math.PI + .35, TAU - .35), [[.95, -.5], [.77, -.28], [.52, -.42]], [[-.3, -.25], [-.3, .12], [0, .38], [.3, .12], [.3, -.25], [-.3, -.25]]],
    fi: [[[-1, -.8], [-.62, -.3], [-.35, -.52], [.05, .22], [.32, -.06], [.95, .85]], [[.62, .78], [.95, .85], [.98, .48]], [[-1, -.95], [1, -.95]]],
    li: [[[-.62, -.95], [-.42, -.42], [-.88, -.32], [-1, 0], [-.95, .55], [-.6, .85], [.6, .85], [.95, .55], [.95, -.05], [.6, -.38], [-.08, -.4], [-.62, -.95]], [[-.5, .42], [.5, .42]], [[-.5, .08], [.2, .08]]],
    lw: [[[0, .95], [0, -.85]], [[-.45, -.85], [.45, -.85]], [[-.78, .62], [0, .75], [.78, .62]], [[-.78, .62], [-1.05, -.05]], [[-.78, .62], [-.5, -.05]], curve(t => [-.775 + .28 * Math.cos(t), -.05 + .26 * Math.sin(t)], Math.PI, TAU, 10), [[.78, .62], [.5, -.05]], [[.78, .62], [1.05, -.05]], curve(t => [.775 + .28 * Math.cos(t), -.05 + .26 * Math.sin(t)], Math.PI, TAU, 10)],
    po: [[[-1, .3], [0, .92], [1, .3], [-1, .3]], ...[-.72, -.24, .24, .72].map(v => [[v, .3], [v, -.6]]), [[-.95, -.6], [.95, -.6]], [[-1.05, -.85], [1.05, -.85]]],
    oi: [[[-.42, .9], [-.62, .82], [-.68, .55], [-.68, .2], [-.95, 0], [-.68, -.2], [-.68, -.55], [-.62, -.82], [-.42, -.9]], [[.42, .9], [.62, .82], [.68, .55], [.68, .2], [.95, 0], [.68, -.2], [.68, -.55], [.62, -.82], [.42, -.9]], [[-.3, -.42], [0, .42]], [[0, .42], [.3, -.42]]],
    ofm: [[[-.95, -.8], [.95, -.8]], curve(t => [-.9 + 1.8 * t, -.8 + 6.4 * t * (1 - t)], 0, 1, 28), [[-.9, -.8], [-.35, .55]]],
    bp0: [ring(0, 0, .78, 26), [[-.42, -.66], [.42, .66]]],   // 0, 1 and 2, for the three rounds
    bp1: [[[-.42, .5], [0, .92], [0, -.85]], [[-.5, -.85], [.5, -.85]]],
    bp2: [curve(t => [.56 * Math.cos(t), .36 + .54 * Math.sin(t)], Math.PI * .95, -.5, 18).concat([[-.62, -.88], [.66, -.88]])],
    'oly-ps': [[[-.98, -.72], [.98, -.72], [.12, .95], [-.98, -.72]], ring(.03, -.19, .52, 26)],
    'oly-proof': [[[-1, -.7], [-1, .42], [-.5, -.05], [0, .85], [.5, -.05], [1, .42], [1, -.7], [-1, -.7]], [[-1, -.42], [1, -.42]]],
  };
  // the order of the courses round the globe, four to a column, so that each part of the sky stays together
  const ORDER = 'calc1 calc2 linalg calc3 prob de cx ra aa nt to sa gc fo pa cm em th rq qm ow as pn fl se el ht st ea oc bi pc ge ne hp cl br ai al ds ml cs tc cr gm ec mc fi ph li lw po oly-proof oly-ps ofm bp0 bp1 bp2 oi'.split(' ');
  const FALLBACK = [ring(0, 0, .8, 8)];
  const shape = id => SHAPE[id] || FALLBACK;
  // n stars spread evenly along the lines of a shape, in order
  const starCache = {};
  function stars(id, n) {
    const key = id + n; if (starCache[key]) return starCache[key];
    const L = shape(id), segs = []; let tot = 0;
    L.forEach(P => { for (let i = 1; i < P.length; i++) { const d = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); if (d > 1e-6) { segs.push([P[i - 1], P[i], tot, d]); tot += d; } } });
    const out = []; let k = 0;
    for (let i = 0; i < n; i++) { const s = tot * (i + .35) / n; while (k < segs.length - 1 && segs[k][2] + segs[k][3] < s) k++; const [a, b, t0, d] = segs[k], u = Math.min(1, Math.max(0, (s - t0) / d)); out.push([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]); }
    return starCache[key] = out;
  }
  // how bright a star is drawn: a fixed pattern, so that every constellation has a few large ones
  const size = i => [1.5, .8, 1.05, .75, 1.25, .85, .7][i % 7];
  const spark = (x, y, r) => `M${(x).toFixed(1)} ${(y - r).toFixed(1)}Q${x.toFixed(1)} ${y.toFixed(1)} ${(x + r).toFixed(1)} ${y.toFixed(1)}Q${x.toFixed(1)} ${y.toFixed(1)} ${x.toFixed(1)} ${(y + r).toFixed(1)}Q${x.toFixed(1)} ${y.toFixed(1)} ${(x - r).toFixed(1)} ${y.toFixed(1)}Q${x.toFixed(1)} ${y.toFixed(1)} ${x.toFixed(1)} ${(y - r).toFixed(1)}Z`;

  /* ---------- one course, still ----------
     o: { list: lectures in order, done: Set, sec: section id, ink: 1 on paper, big: 1 for a header (each star is a link),
          on: lecture id with a ring round it, lit: Set of lecture ids that stay bright while the others fade } */
  function svg(id, o) {
    o = o || {}; const list = o.list || [], n = list.length || 7, W = 320, H = o.big ? 300 : 190, k = o.big ? 122 : 76, cx = W / 2, cy = H / 2, X = p => cx + p[0] * k, Y = p => cy - p[1] * k, t = (TINT[o.sec] || TINT.maths)[o.ink ? 1 : 0], f = v => v.toFixed(1);
    const lines = shape(id).map(P => `<path d="M${P.map(p => f(X(p)) + ' ' + f(Y(p))).join('L')}"/>`).join('');
    const S = stars(id, n), r0 = o.big ? Math.min(3.4, 2.1 + 14 / n) : Math.min(3.2, 1.7 + 11 / n);
    const dots = S.map((p, i) => {
      const L = list[i], on = L && o.done && o.done.has(L.id), r = r0 * size(i), x = X(p), y = Y(p), dim = L && o.lit && !o.lit.has(L.id);
      const mark = `${L && o.on === L.id ? `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r + 6)}" class="at-here"/>` : ''}${on ? `<path d="${spark(x, y, r * 2.9)}" class="at-gold"/><circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" class="at-gold"/>` : `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" class="at-star"/>`}`;
      return o.big && L ? `<a href="#${L.id}" tabindex="-1" data-star="${L.id}"${dim ? ' class="is-dim"' : ''}><circle cx="${f(x)}" cy="${f(y)}" r="9" fill="transparent"/>${mark}</a>` : dim ? `<g class="is-dim">${mark}</g>` : mark;
    }).join('');
    // a piece of the chart behind it: two circles of the sky and the scale of degrees
    const R = o.big ? 143 : 90, tk = Array.from({ length: 72 }, (_, i) => { const a = i / 72 * TAU, q = i % 6 ? 3 : 6; return `M${f(cx + R * Math.cos(a))} ${f(cy + R * Math.sin(a))}L${f(cx + (R - q) * Math.cos(a))} ${f(cy + (R - q) * Math.sin(a))}`; }).join('');
    return `<svg class="at${o.big ? ' at-big' : ''}" viewBox="0 0 ${W} ${H}" style="--t:${t}" fill="none" aria-hidden="true"><g class="at-chart"><circle cx="${cx}" cy="${cy}" r="${R}"/><circle cx="${cx}" cy="${cy}" r="${R * .62}"/><path d="M${cx - R} ${cy}H${cx + R}M${cx} ${cy - R}V${cy + R}"/><path d="${tk}"/></g><g class="at-lines">${lines}</g>${dots}</svg>`;
  }

  /* ---------- the celestial globe ----------
     o: { courses: [{ id, sec, title, list }], done: Set, pick(id) called when a constellation is chosen, start: id }
     returns { to(id), stop() } */
  const D2 = Math.PI / 180;
  function globe(host, o) {
    const c = document.createElement('canvas'); c.setAttribute('aria-hidden', 'true'); host.prepend(c);
    const g = c.getContext('2d'); if (!g) return { to() { }, stop() { } };
    const sph = (lon, lat) => [Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon)];
    const all = o.courses.filter(x => ORDER.includes(x.id)).sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id)), step = 360 / Math.ceil(all.length / 4);
    const C = all.map((x, i) => {
      const row = i % 4, lon = ((i >> 2) + (row % 2) / 2) * step * D2, lat = [50, 17, -16, -48][row] * D2, sz = Math.min(.25, step * [.0063, .0083, .0083, .0066][row]), m = sph(lon, lat), e = [Math.cos(lon), 0, -Math.sin(lon)], u = [-Math.sin(lat) * Math.sin(lon), Math.cos(lat), -Math.sin(lat) * Math.cos(lon)];
      const put = p => { const v = [0, 1, 2].map(i => m[i] + (e[i] * p[0] + u[i] * p[1]) * sz), l = Math.hypot(...v); return v.map(q => q / l); };
      return { ...x, lon, lat, m, low: put([0, -1.28]), lines: shape(x.id).map(P => P.map(put)), stars: stars(x.id, x.list.length || 7).map(put), rgb: (TINT[x.sec] || TINT.maths)[0], glow: 0 };
    });
    // small stars that belong to no course
    let sd = 7; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
    const dust = Array.from({ length: 260 }, () => { const z = rnd() * 2 - 1, a = rnd() * TAU, r = Math.sqrt(1 - z * z); return [r * Math.cos(a), z, r * Math.sin(a), .35 + rnd() * .8]; });
    const net = []; for (let k = 0; k < 12; k++) net.push(curve(t => sph(k * 30 * D2, t), -80 * D2, 80 * D2, 22)); for (let k = -3; k <= 3; k++) net.push(curve(t => sph(t, k * 24 * D2), 0, TAU, 48));
    let w = 0, h = 0, R = 1, X0 = 0, Y0 = 0, yaw = 0, pit = .16, vy = 0, aim = null, on = null, hov = null, drag = null, raf = 0, last = 0, seen = true, dead = false, idle = 0, dirty = true;
    const PAD = 1.17;
    function fit() { const d = Math.min(window.devicePixelRatio || 1, 2); w = c.clientWidth; h = c.clientHeight; if (!w || !h) return; c.width = Math.round(w * d); c.height = Math.round(h * d); g.setTransform(d, 0, 0, d, 0, 0); R = Math.min(w / (2 * PAD), h / (2 * 1.1)); X0 = w / 2; Y0 = h / 2; dirty = true; }
    let cy, sy, cp, sp; const rot = v => { const x = v[0] * cy - v[2] * sy, z = v[0] * sy + v[2] * cy; return [x, v[1] * cp - z * sp, v[1] * sp + z * cp]; };
    const px = v => X0 + v[0] * R, py = v => Y0 - v[1] * R;
    function stroke(P, front, col, a, lw) { g.beginPath(); let up = true; for (const q of P) { const v = rot(q); if (front ? v[2] < 0 : v[2] >= 0) { up = true; continue; } up ? g.moveTo(px(v), py(v)) : g.lineTo(px(v), py(v)); up = false; } g.strokeStyle = col; g.globalAlpha = a; g.lineWidth = lw; g.stroke(); }
    function star(x, y, r, gold) { if (gold) { g.beginPath(); const q = r * 3.1; g.moveTo(x, y - q); g.quadraticCurveTo(x, y, x + q, y); g.quadraticCurveTo(x, y, x, y + q); g.quadraticCurveTo(x, y, x - q, y); g.quadraticCurveTo(x, y, x, y - q); g.fill(); } g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
    function band(front) {   // the brass horizon the globe stands in
      const rx = R * 1.15, ry = R * .24, y = Y0 + R * .02, a = front ? 0 : Math.PI, b = front ? Math.PI : TAU;
      g.globalAlpha = front ? .95 : .4; g.strokeStyle = '#d8ab52'; g.lineWidth = 1.5; g.beginPath(); g.ellipse(X0, y, rx, ry, 0, a, b); g.stroke(); g.lineWidth = 1; g.beginPath(); g.ellipse(X0, y, rx * .965, ry * .95, 0, a, b); g.stroke();
      g.beginPath(); for (let i = 0; i <= 90; i++) { const t = a + (b - a) * i / 90, k = i % 5 ? .983 : .965; g.moveTo(X0 + rx * Math.cos(t), y + ry * Math.sin(t)); g.lineTo(X0 + rx * k * Math.cos(t), y + ry * (k - .012) * Math.sin(t)); } g.stroke();
    }
    function paint() {
      cy = Math.cos(yaw); sy = Math.sin(yaw); cp = Math.cos(pit); sp = Math.sin(pit); g.clearRect(0, 0, w, h); g.globalAlpha = 1; g.lineCap = g.lineJoin = 'round';
      band(false);
      let q = g.createRadialGradient(X0 - R * .35, Y0 - R * .42, R * .1, X0, Y0, R); q.addColorStop(0, 'rgba(58,112,90,.62)'); q.addColorStop(.62, 'rgba(18,48,38,.78)'); q.addColorStop(1, 'rgba(7,20,16,.93)'); g.globalAlpha = 1; g.fillStyle = q; g.beginPath(); g.arc(X0, Y0, R, 0, TAU); g.fill();
      net.forEach(P => stroke(P, false, '#e4eeb2', .05, 1));
      C.forEach(K => { if (rot(K.m)[2] < .1) K.lines.forEach(P => stroke(P, false, K.rgb, .13, 1)); });
      net.forEach(P => stroke(P, true, '#e4eeb2', .13, 1));
      g.fillStyle = '#eef3e2'; dust.forEach(d => { const v = rot(d); if (v[2] < 0) return; g.globalAlpha = .18 + .4 * v[2]; g.fillRect(px(v), py(v), d[3] * 1.5, d[3] * 1.5); });
      const narrow = w < 460;
      C.map(K => [rot(K.m), K]).sort((a, b) => a[0][2] - b[0][2]).forEach(([m, K]) => {
        K.glow += ((K === on || K === hov ? 1 : 0) - K.glow) * (STILL ? 1 : .25); if (Math.abs((K === on || K === hov ? 1 : 0) - K.glow) > .02) dirty = true;
        if (m[2] < -.25) return; const f = Math.max(0, Math.min(1, (m[2] + .1) * 1.25)), a = .28 + .55 * f;
        if (K.glow > .03) { K.lines.forEach(P => stroke(P, true, K.rgb, .2 * K.glow, 9)); }
        K.lines.forEach(P => stroke(P, true, K.rgb, a * (.6 + .4 * K.glow), 1.15 + .9 * K.glow));
        K.stars.forEach((s, i) => { const v = rot(s); if (v[2] < 0) return; const L = K.list[i], gold = L && o.done.has(L.id); g.globalAlpha = Math.min(1, .35 + .75 * f); g.fillStyle = gold ? '#ffd56b' : '#fbfaf0'; star(px(v), py(v), Math.max(.8, R / 330 * (gold ? 2.5 : 1.55) * size(i) * (.75 + .35 * v[2]) * (1 + .3 * K.glow)), gold); });
      });
      // the names: the one in front first, and none that would touch a name already written
      const put = []; C.map(K => [rot(K.m)[2] + (K === on ? 2 : K === hov ? 1 : 0), rot(K.m)[2], K]).sort((a, b) => b[0] - a[0]).forEach(([, mz, K]) => {
        const la = Math.max(0, Math.min(1, (mz - .45) * 3)); if (la > .02 && (!narrow || K === on || mz > .78)) {
          const v = rot(K.low), fs = Math.max(13, Math.min(18, R / 18)); g.font = `italic 400 ${fs}px "Source Serif 4", Georgia, serif`; const hw = g.measureText(K.title).width / 2 + 5, X = px(v), Y = py(v);
          if (put.some(q => Math.abs(q[0] - X) < q[2] + hw && Math.abs(q[1] - Y) < fs * 1.25)) return; put.push([X, Y, hw]); g.textAlign = 'center'; g.textBaseline = 'middle'; g.globalAlpha = la * (.88 + .12 * K.glow);
          g.lineWidth = 4; g.strokeStyle = 'rgba(12,34,27,.85)'; g.strokeText(K.title, px(v), py(v)); g.fillStyle = K === on || K === hov ? '#fff' : K.rgb; g.fillText(K.title, px(v), py(v));
        }
      });
      // the glass, and the brass ring round it with its scale of degrees
      g.globalAlpha = 1; q = g.createRadialGradient(X0, Y0, R * .8, X0, Y0, R); q.addColorStop(0, 'rgba(228,238,178,0)'); q.addColorStop(1, 'rgba(228,238,178,.13)'); g.fillStyle = q; g.beginPath(); g.arc(X0, Y0, R, 0, TAU); g.fill();
      g.strokeStyle = '#d8ab52'; g.lineWidth = 1.6; g.beginPath(); g.arc(X0, Y0, R * 1.012, 0, TAU); g.stroke(); g.lineWidth = 1; g.beginPath(); g.arc(X0, Y0, R * 1.06, 0, TAU); g.stroke();
      g.beginPath(); for (let i = 0; i < 180; i++) { const t = i / 180 * TAU, k = i % 5 ? 1.032 : 1.012; g.moveTo(X0 + R * 1.06 * Math.cos(t), Y0 + R * 1.06 * Math.sin(t)); g.lineTo(X0 + R * k * Math.cos(t), Y0 + R * k * Math.sin(t)); } g.globalAlpha = .75; g.stroke();
      band(true); g.globalAlpha = 1;
    }
    const near = a => Math.atan2(Math.sin(a), Math.cos(a));
    function loop(t) {
      if (dead) return; raf = requestAnimationFrame(loop); if (!seen || document.hidden || t - last < 32) return; const dt = Math.min(.08, (t - last) / 1000); last = t;
      if (drag) dirty = true;
      else if (aim) { const dy = near(aim[0] - yaw), dp = aim[1] - pit; if (Math.abs(dy) + Math.abs(dp) < .002 || STILL) { yaw = aim[0]; pit = aim[1]; aim = null; } else { yaw += dy * Math.min(1, dt * 5.5); pit += dp * Math.min(1, dt * 5.5); } dirty = true; }
      else if (Math.abs(vy) > .02) { yaw += vy * dt; vy *= Math.pow(.12, dt); dirty = true; }
      else if (!STILL && t > idle) { yaw -= dt * .045; dirty = true; }
      if (dirty) { dirty = false; paint(); }
    }
    const rest = s => { idle = performance.now() + s * 1000; };
    function to(id, quiet) { const K = C.find(x => x.id === id); if (!K) return; on = K; aim = [K.lon, K.lat * .62 + .06]; vy = 0; rest(14); dirty = true; if (!quiet && o.pick) o.pick(id); }
    const at = e => { const r = c.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; let best = null, bd = R * .27; C.forEach(K => { const m = rot(K.m); if (m[2] < .25) return; const d = Math.hypot(px(m) - x, py(m) - y); if (d < bd) { bd = d; best = K; } }); return best; };
    const down = e => { if (e.button) return; drag = { x: e.clientX, y: e.clientY, yaw, pit, t: performance.now(), px: e.clientX, far: 0 }; aim = null; vy = 0; try { c.setPointerCapture(e.pointerId); } catch (x) { } };
    const move = e => { if (!drag) { if (e.pointerType === 'mouse') { const K = at(e); if (K !== hov) { hov = K; c.style.cursor = K ? 'pointer' : 'grab'; dirty = true; rest(5); } } return; } const dx = e.clientX - drag.x, dy = e.clientY - drag.y, now = performance.now(); drag.far = Math.max(drag.far, Math.hypot(dx, dy)); if (drag.far < 5) return; yaw = drag.yaw - dx / R; pit = Math.max(-.85, Math.min(.95, drag.pit + dy / R)); vy = -(e.clientX - drag.px) / R / Math.max(.008, (now - drag.t) / 1000); drag.px = e.clientX; drag.t = now; };
    const end = e => { if (!drag) return; const tap = drag.far < 6; if (performance.now() - drag.t > 90) vy = 0; vy = Math.max(-5, Math.min(5, vy)); drag = null; rest(7); if (tap && e.type === 'pointerup') { const K = at(e); if (K) to(K.id); } };
    c.addEventListener('pointerdown', down); c.addEventListener('pointermove', move); c.addEventListener('pointerup', end); c.addEventListener('pointercancel', end); c.addEventListener('pointerleave', () => { if (hov) { hov = null; dirty = true; } });
    fit(); to(o.start || C[0].id, true); yaw = aim[0] + (STILL ? 0 : .7); pit = aim[1]; if (STILL) aim = null; rest(9); paint();
    if (document.fonts) document.fonts.ready.then(() => { dirty = true; });
    const ro = window.ResizeObserver ? new ResizeObserver(() => { fit(); if (w) paint(); }) : null; if (ro) ro.observe(c);
    const io = window.IntersectionObserver ? new IntersectionObserver(es => { seen = es[0].isIntersecting; }) : null; if (io) io.observe(c);
    raf = requestAnimationFrame(loop);
    return { to, stop() { dead = true; cancelAnimationFrame(raf); if (ro) ro.disconnect(); if (io) io.disconnect(); } };
  }
  window.Atlas = { svg, globe, TINT, has: id => !!SHAPE[id] && ORDER.includes(id) };
})();
