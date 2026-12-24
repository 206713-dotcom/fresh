/* Blueprint · Fresh Design & Technology: technical figures.
   window.DTFig = { keys, title(key), svg(key), topic(key), topics }
   Every figure is a self-contained, viewBox-based inline SVG in the blueprint style: navy line work on a transparent
   ground, one blue accent (motion, direction, forces, the eye's path) and one warm orange highlight (the thing that
   matters: the load, the heat, the working part). Labels use Geist Mono, headings Geist, as the site does.
   Ids inside a figure (hatch patterns, clip paths) are made unique on every call, so the same figure can appear twice. */
(function () {
  'use strict';
  var INK = '#0d2a4a', INK2 = '#33557a', INK3 = '#5f7c9c', LN = '#cadcf0', LN2 = '#a8c5e6',
    BLUE = '#1f6fd1', BLUED = '#1556a6', BLUEL = '#dceafb', BLUELL = '#eef5fd', BLUEM = '#b9d3f2',
    WARM = '#e8771a', WARMD = '#a9530b', WARML = '#fff0e1', WARMM = '#fbd3ad', PAPER = '#ffffff', PAPER2 = '#f5f9ff';
  var SANS = "Geist, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif";
  var MONO = 'GeistMono, ui-monospace, SFMono-Regular, Consolas, monospace';
  var REG = {}, ORDER = [], TOPICS = {}, uidN = 0;

  /* ---------- tiny SVG writer ---------- */
  function n(v) { return Math.round(v * 100) / 100; }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function at(o) {
    if (!o) return '';
    var a = '';
    if (o.f != null) a += ' fill="' + o.f + '"';
    if (o.s != null) a += ' stroke="' + o.s + '"';
    if (o.w != null) a += ' stroke-width="' + o.w + '"';
    if (o.d) a += ' stroke-dasharray="' + o.d + '"';
    if (o.o != null) a += ' opacity="' + o.o + '"';
    if (o.fo != null) a += ' fill-opacity="' + o.fo + '"';
    if (o.t) a += ' transform="' + o.t + '"';
    if (o.cap) a += ' stroke-linecap="' + o.cap + '"';
    if (o.x) a += ' ' + o.x;
    return a;
  }
  function L(x1, y1, x2, y2, o) { return '<line x1="' + n(x1) + '" y1="' + n(y1) + '" x2="' + n(x2) + '" y2="' + n(y2) + '"' + at(o) + '/>'; }
  function P(d, o) { return '<path d="' + d + '"' + at(o) + '/>'; }
  function R(x, y, w, h, o, rx) { return '<rect x="' + n(x) + '" y="' + n(y) + '" width="' + n(w) + '" height="' + n(h) + '"' + (rx ? ' rx="' + rx + '"' : '') + at(o) + '/>'; }
  function C(cx, cy, r, o) { return '<circle cx="' + n(cx) + '" cy="' + n(cy) + '" r="' + n(r) + '"' + at(o) + '/>'; }
  function E(cx, cy, rx, ry, o) { return '<ellipse cx="' + n(cx) + '" cy="' + n(cy) + '" rx="' + n(rx) + '" ry="' + n(ry) + '"' + at(o) + '/>'; }
  function PG(pts, o) { return '<polygon points="' + pts.map(function (p) { return n(p[0]) + ',' + n(p[1]); }).join(' ') + '"' + at(o) + '/>'; }
  function PL(pts, o) { return '<polyline points="' + pts.map(function (p) { return n(p[0]) + ',' + n(p[1]); }).join(' ') + '"' + at(o) + '/>'; }
  function G(inner, o) { return '<g' + at(o) + '>' + inner + '</g>'; }
  /* text: o.a = 's' | 'm' | 'e', o.sz size, o.c colour, o.b weight, o.sans, o.r rotate, o.it italic. "\n" makes lines. */
  function T(x, y, s, o) {
    o = o || {};
    var anc = o.a === 'm' ? 'middle' : o.a === 'e' ? 'end' : 'start', sz = o.sz || 12;
    var lines = String(s).split('\n');
    var body = lines.length === 1 ? esc(s) : lines.map(function (ln, i) { return '<tspan x="' + n(x) + '" dy="' + (i ? n(sz * 1.18) : 0) + '">' + esc(ln) + '</tspan>'; }).join('');
    return '<text x="' + n(x) + '" y="' + n(y) + '" text-anchor="' + anc + '" font-size="' + sz + '"' +
      (o.sans ? ' font-family="' + SANS + '"' : '') + (o.b ? ' font-weight="' + o.b + '"' : '') + (o.it ? ' font-style="italic"' : '') +
      ' fill="' + (o.c || INK2) + '" stroke="none"' + (o.r ? ' transform="rotate(' + o.r + ' ' + n(x) + ' ' + n(y) + ')"' : '') + '>' + body + '</text>';
  }
  /* view title in small caps, as on a drawing sheet */
  function VT(x, y, s, o) { o = o || {}; return T(x, y, String(s).toUpperCase(), { a: o.a || 'm', sz: o.sz || 11, c: o.c || INK, b: 650, sans: true }); }
  function H(x, y, s, o) { o = o || {}; return T(x, y, s, { a: o.a || 'm', sz: o.sz || 13.5, c: o.c || INK, b: 650, sans: true }); }
  function uid(p) { uidN += 1; return 'dtf' + uidN + (p || ''); }

  /* ---------- arrows, dimensions, leaders ---------- */
  function head(x1, y1, x2, y2, c, sz) {
    sz = sz || 8;
    var a = Math.atan2(y2 - y1, x2 - x1), w = sz * 0.42;
    var bx = x2 - Math.cos(a) * sz, by = y2 - Math.sin(a) * sz;
    return PG([[x2, y2], [bx + Math.sin(a) * w, by - Math.cos(a) * w], [bx - Math.sin(a) * w, by + Math.cos(a) * w]], { f: c || INK, s: 'none' });
  }
  /* arrow from 1 to 2; o.c colour, o.w width, o.sz head, o.both, o.d dash */
  function AR(x1, y1, x2, y2, o) {
    o = o || {};
    var c = o.c || INK, sz = o.sz || 8, a = Math.atan2(y2 - y1, x2 - x1);
    var ex = x2 - Math.cos(a) * sz * 0.8, ey = y2 - Math.sin(a) * sz * 0.8, sx = x1, sy = y1;
    if (o.both) { sx = x1 + Math.cos(a) * sz * 0.8; sy = y1 + Math.sin(a) * sz * 0.8; }
    return L(sx, sy, ex, ey, { s: c, w: o.w || 1.6, d: o.d }) + head(x1, y1, x2, y2, c, sz) + (o.both ? head(x2, y2, x1, y1, c, sz) : '');
  }
  /* curved rotation arrow round (cx,cy), radius r, from angle a0 to a1 in degrees (0 = east, clockwise positive) */
  function ROT(cx, cy, r, a0, a1, o) {
    o = o || {};
    var c = o.c || BLUE, rad = Math.PI / 180, sz = o.sz || 8;
    var cw = a1 > a0, back = (sz * 0.7) / r / rad * (cw ? 1 : -1);
    var ae = a1 - back;
    var x0 = cx + r * Math.cos(a0 * rad), y0 = cy + r * Math.sin(a0 * rad);
    var x1 = cx + r * Math.cos(ae * rad), y1 = cy + r * Math.sin(ae * rad);
    var large = Math.abs(ae - a0) > 180 ? 1 : 0;
    var tip = [cx + r * Math.cos(a1 * rad), cy + r * Math.sin(a1 * rad)];
    var t = a1 * rad, tx = -Math.sin(t) * (cw ? 1 : -1), ty = Math.cos(t) * (cw ? 1 : -1);
    return P('M' + n(x0) + ' ' + n(y0) + ' A' + r + ' ' + r + ' 0 ' + large + ' ' + (cw ? 1 : 0) + ' ' + n(x1) + ' ' + n(y1), { s: c, w: o.w || 1.8 }) +
      head(tip[0] - tx * 10, tip[1] - ty * 10, tip[0], tip[1], c, sz);
  }
  /* thin dimension line with arrowheads both ends; text centred, offset perpendicular */
  function DIM(x1, y1, x2, y2, s, o) {
    o = o || {};
    var c = o.c || INK, t;
    if (x2 < x1 - 0.01 || (Math.abs(x2 - x1) < 0.01 && y2 < y1)) { t = x1; x1 = x2; x2 = t; t = y1; y1 = y2; y2 = t; }
    var a = Math.atan2(y2 - y1, x2 - x1), deg = a * 180 / Math.PI, off = o.off == null ? 4 : o.off, mx = (x1 + x2) / 2, my = (y1 + y2) / 2, tx, ty, rot;
    if (Math.abs(deg - 90) < 0.5) { tx = mx - off; ty = my; rot = -90; } /* vertical: reads from the right-hand side */
    else { tx = mx + Math.sin(a) * off; ty = my - Math.cos(a) * off; rot = Math.abs(deg) < 0.5 ? 0 : n(deg); }
    return L(x1, y1, x2, y2, { s: c, w: 0.9 }) + head(x2, y2, x1, y1, c, 7) + head(x1, y1, x2, y2, c, 7) +
      (s ? T(tx, ty, s, { a: 'm', sz: o.sz || 11, c: c, r: rot }) : '');
  }
  /* projection (extension) line: leaves a small gap from the object and runs a little past the dimension line */
  function EXT(x1, y1, x2, y2) { return L(x1, y1, x2, y2, { s: INK, w: 0.75 }); }
  /* leader: dot on the feature, thin line to the label */
  /* (x2, y2) anchors the label; the leader joins the side of the label that faces the feature */
  function LD(x1, y1, x2, y2, s, o) {
    o = o || {};
    var a = o.a || (x2 >= x1 ? 's' : 'e'), dx = a === 's' ? 3 : a === 'e' ? -3 : 0, dy = o.dy == null ? 4 : o.dy, sz = o.sz || 11.5;
    var lines = String(s).split('\n'), wd = Math.max.apply(null, lines.map(function (t) { return t.length; })) * sz * 0.6;
    var tx = x2 + dx, ty = y2 + dy, left = a === 's' ? tx : a === 'e' ? tx - wd : tx - wd / 2, right = left + wd;
    var top = ty - sz * 0.85, bot = ty + (lines.length - 1) * sz * 1.18 + sz * 0.3, ex, ey;
    if (x1 < left - 4) { ex = left - 3; ey = ty - sz * 0.35; }
    else if (x1 > right + 4) { ex = right + 3; ey = ty - sz * 0.35; }
    else { ex = Math.max(left, Math.min(right, x1)); ey = y1 < top ? top - 2 : bot + 2; }
    return C(x1, y1, 1.9, { f: o.c || INK, s: 'none' }) + L(x1, y1, ex, ey, { s: o.lc || INK3, w: 0.9 }) +
      T(tx, ty, s, { a: a, sz: sz, c: o.c || INK2, b: o.b });
  }
  /* numbered callout */
  function CO(num, x, y, on) {
    return C(x, y, 9.5, { f: on ? BLUE : PAPER, s: BLUE, w: 1.6 }) + T(x, y + 4, num, { a: 'm', sz: 11, c: on ? PAPER : BLUE, b: 700, sans: true });
  }
  function hatchDef(id, ang, gap, c, w) {
    return '<pattern id="' + id + '" width="' + (gap || 6) + '" height="' + (gap || 6) + '" patternUnits="userSpaceOnUse" patternTransform="rotate(' + (ang == null ? 45 : ang) + ')">' +
      '<line x1="0" y1="0" x2="0" y2="' + (gap || 6) + '" stroke="' + (c || INK) + '" stroke-width="' + (w || 0.9) + '"/></pattern>';
  }
  function defs(s) { return '<defs>' + s + '</defs>'; }

  /* ---------- drawing parts ---------- */
  /* spur gear: pitch radius r, n teeth, o.rot degrees, o.f fill, o.hub */
  function GEAR(cx, cy, r, nt, o) {
    o = o || {};
    var h = o.h || Math.max(3.2, Math.min(7, r * 0.16)), rt = r + h / 2, rr = r - h / 2, p = 2 * Math.PI / nt, off = (o.rot || 0) * Math.PI / 180, d = '';
    for (var i = 0; i < nt; i++) {
      var a = off + i * p, pts = [[rr, a], [rt, a + p * 0.14], [rt, a + p * 0.36], [rr, a + p * 0.5]];
      pts.forEach(function (q, k) { d += (i === 0 && k === 0 ? 'M' : 'L') + n(cx + q[0] * Math.cos(q[1])) + ' ' + n(cy + q[0] * Math.sin(q[1])); });
      d += 'A' + n(rr) + ' ' + n(rr) + ' 0 0 1 ' + n(cx + rr * Math.cos(a + p)) + ' ' + n(cy + rr * Math.sin(a + p));
    }
    var hub = o.hub == null ? Math.max(3, r * 0.22) : o.hub;
    return P(d + 'Z', { f: o.f || PAPER, s: o.s || INK, w: o.w || 1.5 }) +
      (o.pitch ? C(cx, cy, r, { s: INK3, w: 0.7, d: '6 2 1.5 2' }) : '') +
      C(cx, cy, hub, { f: o.hf || BLUELL, s: INK, w: 1.2 }) + C(cx, cy, 1.6, { f: INK, s: 'none' });
  }
  function FULCRUM(x, y, sz) { sz = sz || 16; return PG([[x, y], [x - sz * 0.62, y + sz], [x + sz * 0.62, y + sz]], { f: INK, s: INK, w: 1.2 }) + L(x - sz, y + sz, x + sz, y + sz, { s: INK, w: 1.6 }) + hatchBase(x - sz, y + sz, sz * 2); }
  function hatchBase(x, y, w) { var s = ''; for (var i = 0; i <= w - 4; i += 5) s += L(x + i + 4, y, x + i, y + 5, { s: INK, w: 0.8 }); return s; }
  /* fixed ground with hatching under a line */
  function GROUND(x, y, w) { return L(x, y, x + w, y, { s: INK, w: 1.6 }) + hatchBase(x, y, w); }
  /* force arrow with a label (blue = effort / input, warm = load / output) */
  function FORCE(x1, y1, x2, y2, s, c, o) {
    o = o || {};
    return AR(x1, y1, x2, y2, { c: c, w: 2.4, sz: 11 }) + (s ? T(o.tx == null ? x1 : o.tx, o.ty == null ? y1 - 6 : o.ty, s, { a: o.a || 'm', sz: 12, c: c === WARM ? WARMD : c === BLUE ? BLUED : c, b: 650 }) : '');
  }
  /* pivot pin: circle with dot (moving pivot) or with hatched block (fixed pivot) */
  function PIN(x, y, fixed) {
    return (fixed ? PG([[x, y], [x - 8, y + 12], [x + 8, y + 12]], { f: BLUELL, s: INK, w: 1.2 }) + hatchBase(x - 11, y + 12, 22) + L(x - 11, y + 12, x + 11, y + 12, { s: INK, w: 1.4 }) : '') +
      C(x, y, 4, { f: PAPER, s: INK, w: 1.5 }) + C(x, y, 1.3, { f: INK, s: 'none' });
  }
  /* wood-grain lines inside a rectangle (horizontal grain) */
  function GRAIN(x, y, w, h, o) {
    o = o || {};
    var s = '', k = o.k || 5, c = o.c || INK3;
    for (var i = 1; i < k; i++) {
      var yy = y + h * i / k, j = (i % 3) - 1;
      s += P('M' + n(x + 2) + ' ' + n(yy) + ' C' + n(x + w * 0.3) + ' ' + n(yy - 2 - j) + ' ' + n(x + w * 0.6) + ' ' + n(yy + 2 + j) + ' ' + n(x + w - 2) + ' ' + n(yy - j), { s: c, w: 0.6, o: 0.55 });
    }
    return s;
  }
  function GRAINV(x, y, w, h, o) {
    o = o || {};
    var s = '', k = o.k || 5, c = o.c || INK3;
    for (var i = 1; i < k; i++) {
      var xx = x + w * i / k, j = (i % 3) - 1;
      s += P('M' + n(xx) + ' ' + n(y + 2) + ' C' + n(xx - 2 - j) + ' ' + n(y + h * 0.3) + ' ' + n(xx + 2 + j) + ' ' + n(y + h * 0.6) + ' ' + n(xx - j) + ' ' + n(y + h - 2), { s: c, w: 0.6, o: 0.55 });
    }
    return s;
  }
  /* end grain: growth-ring arcs centred off the piece */
  function ENDGRAIN(x, y, w, h, cx, cy, gap) {
    var id = uid('eg'), s = '<clipPath id="' + id + '"><rect x="' + n(x) + '" y="' + n(y) + '" width="' + n(w) + '" height="' + n(h) + '"/></clipPath><g clip-path="url(#' + id + ')">';
    for (var r = gap || 6; r < 260; r += gap || 6) s += C(cx, cy, r, { s: INK3, w: 0.6, o: 0.6 });
    return s + '</g>';
  }

  /* ---------- isometric engine (x to the right-down, y to the left-down, z up) ---------- */
  var C30 = Math.cos(Math.PI / 6), S30 = 0.5;
  function ISO(ox, oy, s) {
    s = s || 1;
    function pt(x, y, z) { return [ox + (x - y) * C30 * s, oy + (x + y) * S30 * s - z * s]; }
    var tones = {
      n: [PAPER, BLUELL, BLUEL], w: [WARML, '#ffe3c6', WARMM], b: ['#e6f0fc', BLUEL, BLUEM], g: ['#fbfcfe', '#eef2f7', '#dfe6ee'], none: ['none', 'none', 'none']
    };
    var api = {
      pt: pt,
      poly: function (pts3, o) { return PG(pts3.map(function (q) { return pt(q[0], q[1], q[2]); }), o || { f: PAPER, s: INK, w: 1.4 }); },
      line: function (a, b, o) { var p = pt(a[0], a[1], a[2]), q = pt(b[0], b[1], b[2]); return L(p[0], p[1], q[0], q[1], o || { s: INK, w: 1.4 }); },
      /* box: visible faces top (z+), right (x+), left (y+) */
      box: function (x, y, z, dx, dy, dz, tone, o) {
        o = o || {};
        var t = tones[tone || 'n'] || tones.n, w = o.w || 1.4, sc = o.s || INK;
        var top = [[x, y, z + dz], [x + dx, y, z + dz], [x + dx, y + dy, z + dz], [x, y + dy, z + dz]];
        var right = [[x + dx, y, z], [x + dx, y + dy, z], [x + dx, y + dy, z + dz], [x + dx, y, z + dz]];
        var left = [[x, y + dy, z], [x + dx, y + dy, z], [x + dx, y + dy, z + dz], [x, y + dy, z + dz]];
        return api.poly(top, { f: t[0], s: sc, w: w }) + api.poly(left, { f: t[1], s: sc, w: w }) + api.poly(right, { f: t[2], s: sc, w: w });
      },
      /* a hole (mortise / socket) cut into the top face: dark floor and two visible inner walls */
      holeTop: function (x, y, z, dx, dy, depth) {
        var f = api.poly([[x, y, z], [x + dx, y, z], [x + dx, y + dy, z], [x, y + dy, z]], { f: '#c9d9ee', s: INK, w: 1.2 });
        var wall1 = api.poly([[x, y, z], [x + dx, y, z], [x + dx, y, z - depth], [x, y, z - depth]], { f: BLUEM, s: INK, w: 0.9 });
        var wall2 = api.poly([[x, y, z], [x, y + dy, z], [x, y + dy, z - depth], [x, y, z - depth]], { f: '#a9c6ea', s: INK, w: 0.9 });
        return f + wall1 + wall2;
      },
      /* rectangle drawn on the right (x+) face, for a mortise seen from the side */
      holeX: function (x, y, z, dy, dz, depth) {
        var f = api.poly([[x, y, z], [x, y + dy, z], [x, y + dy, z + dz], [x, y, z + dz]], { f: '#b3cdec', s: INK, w: 1.2 });
        var wall = api.poly([[x, y, z + dz], [x, y + dy, z + dz], [x - depth, y + dy, z + dz], [x - depth, y, z + dz]], { f: '#8fb3e0', s: INK, w: 0.9 });
        var wall2 = api.poly([[x, y, z], [x, y, z + dz], [x - depth, y, z + dz], [x - depth, y, z]], { f: '#a3c2e8', s: INK, w: 0.9 });
        return f + wall + wall2;
      },
      holeY: function (x, y, z, dx, dz, depth) {
        var f = api.poly([[x, y, z], [x + dx, y, z], [x + dx, y, z + dz], [x, y, z + dz]], { f: '#b3cdec', s: INK, w: 1.2 });
        var wall = api.poly([[x, y, z + dz], [x + dx, y, z + dz], [x + dx, y - depth, z + dz], [x, y - depth, z + dz]], { f: '#8fb3e0', s: INK, w: 0.9 });
        var wall2 = api.poly([[x, y, z], [x, y, z + dz], [x, y - depth, z + dz], [x, y - depth, z]], { f: '#a3c2e8', s: INK, w: 0.9 });
        return f + wall + wall2;
      },
      /* isometric ellipse on the top face (horizontal circle) as a path */
      ellTop: function (cx, cy, cz, r, o) {
        var d = '';
        for (var i = 0; i <= 48; i++) { var a = i / 48 * Math.PI * 2, p = pt(cx + r * Math.cos(a), cy + r * Math.sin(a), cz); d += (i ? 'L' : 'M') + n(p[0]) + ' ' + n(p[1]); }
        return P(d + 'Z', o || { f: BLUELL, s: INK, w: 1.2 });
      },
      ellX: function (cx, cy, cz, r, o) {
        var d = '';
        for (var i = 0; i <= 48; i++) { var a = i / 48 * Math.PI * 2, p = pt(cx, cy + r * Math.cos(a), cz + r * Math.sin(a)); d += (i ? 'L' : 'M') + n(p[0]) + ' ' + n(p[1]); }
        return P(d + 'Z', o || { f: BLUELL, s: INK, w: 1.2 });
      },
      ellY: function (cx, cy, cz, r, o) {
        var d = '';
        for (var i = 0; i <= 48; i++) { var a = i / 48 * Math.PI * 2, p = pt(cx + r * Math.cos(a), cy, cz + r * Math.sin(a)); d += (i ? 'L' : 'M') + n(p[0]) + ' ' + n(p[1]); }
        return P(d + 'Z', o || { f: BLUELL, s: INK, w: 1.2 });
      },
      /* vertical cylinder standing on z: radius r, height h */
      cylZ: function (cx, cy, z, r, h, tone) {
        var t = tones[tone || 'n'], a = pt(cx, cy, z), b = pt(cx, cy, z + h), rx = r * C30 * s * Math.SQRT2, ry = r * S30 * s * Math.SQRT2;
        return P('M' + n(a[0] - rx) + ' ' + n(b[1]) + ' L' + n(a[0] - rx) + ' ' + n(a[1]) + ' A' + n(rx) + ' ' + n(ry) + ' 0 0 0 ' + n(a[0] + rx) + ' ' + n(a[1]) + ' L' + n(a[0] + rx) + ' ' + n(b[1]) + ' Z', { f: t[1], s: INK, w: 1.3 }) +
          E(b[0], b[1], rx, ry, { f: t[0], s: INK, w: 1.3 });
      },
      /* axis line for exploded views */
      axis: function (a, b) { var p = pt(a[0], a[1], a[2]), q = pt(b[0], b[1], b[2]); return L(p[0], p[1], q[0], q[1], { s: BLUE, w: 0.9, d: '7 3 1.5 3' }); }
    };
    return api;
  }

  /* ---------- registry ---------- */
  function def(key, topic, title, w, h, fn) {
    if (REG[key]) throw new Error('DTFig: duplicate key ' + key);
    REG[key] = { t: title, topic: topic, w: w, h: h, fn: fn };
    ORDER.push(key);
    (TOPICS[topic] = TOPICS[topic] || []).push(key);
  }
  function build(key) {
    var f = REG[key];
    if (!f) return '';
    var body;
    try { body = f.fn(); } catch (e) { if (window.console) console.warn('DTFig ' + key, e); return ''; }
    return '<svg xmlns="http://www.w3.org/2000/svg" class="dtfig" viewBox="0 0 ' + f.w + ' ' + f.h + '" width="100%" role="img" aria-label="' + esc(f.t) + '"' +
      ' font-family="' + MONO + '" font-size="12" fill="none" stroke="' + INK + '" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"' +
      ' style="display:block;max-width:100%;height:auto"><title>' + esc(f.t) + '</title>' + body + '</svg>';
  }


  /* =====================================================================================================
     DRAWING AND COMMUNICATION
     One stepped block (60 wide, 40 deep, 40 high, the right half stepped down to 20, with a 12 mm hole
     drilled through the step) is drawn the same way in every pictorial and orthographic figure.
     ===================================================================================================== */
  var BLK = { w: 60, d: 40, h: 40, sx: 30, sz: 20, hx: 45, hy: 20, hr: 6 };
  /* faces of the block as 3D polygons; vis = which faces a projection can see */
  function blockFaces() {
    var b = BLK;
    return {
      lowTop: [[b.sx, 0, b.sz], [b.w, 0, b.sz], [b.w, b.d, b.sz], [b.sx, b.d, b.sz]],
      lowRight: [[b.w, 0, 0], [b.w, b.d, 0], [b.w, b.d, b.sz], [b.w, 0, b.sz]],
      upTop: [[0, 0, b.h], [b.sx, 0, b.h], [b.sx, b.d, b.h], [0, b.d, b.h]],
      upRight: [[b.sx, 0, b.sz], [b.sx, b.d, b.sz], [b.sx, b.d, b.h], [b.sx, 0, b.h]],
      front: [[0, b.d, 0], [b.w, b.d, 0], [b.w, b.d, b.sz], [b.sx, b.d, b.sz], [b.sx, b.d, b.h], [0, b.d, b.h]]
    };
  }
  function ringVia(pr, cx, cy, cz, r) {
    var d = '';
    for (var i = 0; i <= 40; i++) { var a = i / 40 * Math.PI * 2, p = pr(cx + r * Math.cos(a), cy + r * Math.sin(a), cz); d += (i ? 'L' : 'M') + n(p[0]) + ' ' + n(p[1]); }
    return d + 'Z';
  }
  /* draw the block with any projection function pr(x,y,z) -> [X,Y] */
  function blockDraw(pr, o) {
    o = o || {};
    var f = blockFaces(), w = o.w || 1.6, s = '';
    function face(pts, fill) { return PG(pts.map(function (q) { return pr(q[0], q[1], q[2]); }), { f: fill, s: INK, w: w }); }
    s += face(f.lowTop, o.plain ? 'none' : PAPER) + face(f.lowRight, o.plain ? 'none' : BLUEL) + face(f.upTop, o.plain ? 'none' : PAPER) + face(f.upRight, o.plain ? 'none' : BLUEL) + face(f.front, o.plain ? 'none' : BLUELL);
    if (!o.noHole) s += P(ringVia(pr, BLK.hx, BLK.hy, BLK.sz, BLK.hr), { f: o.plain ? 'none' : '#c9d9ee', s: INK, w: w * 0.8 });
    return s;
  }
  function isoPr(ox, oy, s) { return function (x, y, z) { return [ox + (x - y) * C30 * s, oy + (x + y) * 0.5 * s - z * s]; }; }
  /* cabinet oblique: front (y = d face) true shape, receding lines at 45 degrees, half length */
  function oblPr(ox, oy, s) { return function (x, y, z) { var dep = (BLK.d - y) * 0.5; return [ox + (x + dep * Math.SQRT1_2) * s, oy - (z + dep * Math.SQRT1_2) * s]; }; }
  function p1Pr(cx, hy, f, camx, camy, camz) { return function (x, y, z) { var dep = camy - y; return [cx + f * (x - camx) / dep, hy - f * (z - camz) / dep]; }; }
  function p2Pr(cx, hy, f, phiDeg, dist, eye) {
    var ph = phiDeg * Math.PI / 180, c = Math.cos(ph), sn = Math.sin(ph), camX = 30 + dist * c, camY = 20 + dist * sn;
    return function (x, y, z) { var dx = x - camX, dy = y - camY, dz = z - eye, dep = -dx * c - dy * sn, rt = dx * sn - dy * c; return [cx + f * rt / dep, hy - f * dz / dep]; };
  }

  def('draw-isometric', 'drawing', 'Isometric drawing of a stepped block', 400, 250, function () {
    var pr = isoPr(186, 120, 1.6), s = blockDraw(pr), c = pr(60, 40, 0);
    s += L(c[0] - 90, c[1], c[0] + 90, c[1], { s: INK3, w: 0.8, d: '4 3' });
    s += P('M' + n(c[0] - 40) + ' ' + n(c[1]) + ' A40 40 0 0 1 ' + n(c[0] - 40 * C30) + ' ' + n(c[1] - 20), { s: WARM, w: 1.4 });
    s += P('M' + n(c[0] + 40) + ' ' + n(c[1]) + ' A40 40 0 0 0 ' + n(c[0] + 40 * C30) + ' ' + n(c[1] - 20), { s: WARM, w: 1.4 });
    s += T(c[0] - 46, c[1] - 6, '30°', { a: 'e', c: WARMD, b: 650 }) + T(c[0] + 46, c[1] - 6, '30°', { c: WARMD, b: 650 });
    var tl = pr(0, 40, 40);
    s += LD(c[0] + 1, c[1] - 12, c[0] + 44, c[1] + 22, 'vertical edges\nstay vertical', { a: 's' });
    s += LD(tl[0] + 4, tl[1] + 34, 84, 214, 'front face', { a: 'e', dy: 4 });
    var h = pr(45, 20, 20);
    s += LD(h[0] + 3, h[1] - 2, 282, 70, 'circle → ellipse', { a: 's' });
    s += T(386, 22, 'all three axes drawn true length', { a: 'e', sz: 11, c: INK3 });
    s += T(14, 22, 'ISOMETRIC', { sz: 11, c: INK, b: 650, sans: true });
    return s;
  });

  def('draw-oblique', 'drawing', 'Cabinet oblique drawing of a stepped block', 400, 250, function () {
    var pr = oblPr(70, 196, 2), s = blockDraw(pr), a = pr(60, 40, 0), u1 = pr(0, 40, 40), u2 = pr(0, 0, 40);
    s += L(a[0], a[1], a[0] + 60, a[1], { s: INK3, w: 0.8, d: '4 3' });
    s += P('M' + n(a[0] + 30) + ' ' + n(a[1]) + ' A30 30 0 0 0 ' + n(a[0] + 30 * Math.SQRT1_2) + ' ' + n(a[1] - 30 * Math.SQRT1_2), { s: WARM, w: 1.4 });
    s += T(a[0] + 36, a[1] - 5, '45°', { c: WARMD, b: 650 });
    s += DIM(u1[0] - 9, u1[1] - 9, u2[0] - 9, u2[1] - 9, '½ depth', { off: 5 });
    var fr = pr(15, 40, 30);
    s += LD(fr[0], fr[1], 120, 226, 'front face: true shape', { a: 's' });
    s += T(250, 92, 'Cabinet oblique:\nreceding lines at\n45°, drawn half\nlength so the\nblock does not\nlook stretched.', { sz: 11, c: INK3 });
    s += T(14, 22, 'OBLIQUE', { sz: 11, c: INK, b: 650, sans: true });
    return s;
  });

  def('draw-perspective-1pt', 'drawing', 'One-point perspective of a stepped block', 400, 240, function () {
    var cx = 300, hy = 46, pr = p1Pr(cx, hy, 300, 95, 190, 75), s = '';
    s += L(10, hy, 390, hy, { s: BLUE, w: 1.1 }) + T(14, hy - 8, 'horizon line (eye level)', { c: BLUED, sz: 11 });
    var fr = [[0, 40, 0], [60, 40, 0], [60, 40, 20], [30, 40, 40], [0, 40, 40], [30, 40, 20]];
    fr.forEach(function (q) { var p = pr(q[0], q[1], q[2]); s += L(p[0], p[1], cx, hy, { s: BLUE, w: 0.6, d: '3 3', o: 0.7 }); });
    s += blockDraw(pr);
    s += C(cx, hy, 4.5, { f: WARM, s: 'none' }) + T(cx + 9, hy - 7, 'VP', { c: WARMD, b: 700 });
    var p = pr(15, 40, 20);
    s += LD(p[0], p[1], 30, 222, 'front face: true shape', { a: 's' });
    s += T(386, 150, 'every receding\nline meets the\nvanishing point', { a: 'e', sz: 11, c: INK3 });
    return s;
  });

  def('draw-perspective-2pt', 'drawing', 'Two-point perspective of a stepped block', 400, 240, function () {
    var hy = 40, f = 172, ph = 55, cx = 12 + Math.tan(ph * Math.PI / 180) * f, pr = p2Pr(cx, hy, f, ph, 118, 64), s = '';
    var v1 = cx - Math.tan(ph * Math.PI / 180) * f, v2 = cx + f / Math.tan(ph * Math.PI / 180);
    s += L(4, hy, 396, hy, { s: BLUE, w: 1.1 }) + T(200, hy - 8, 'horizon line (eye level)', { a: 'm', c: BLUED, sz: 11 });
    var near = [[60, 40, 0], [60, 40, 20], [30, 40, 40], [30, 40, 20]];
    near.forEach(function (q) { var p = pr(q[0], q[1], q[2]); s += L(p[0], p[1], v1, hy, { s: BLUE, w: 0.6, d: '3 3', o: 0.7 }) + L(p[0], p[1], v2, hy, { s: BLUE, w: 0.6, d: '3 3', o: 0.7 }); });
    s += blockDraw(pr);
    s += C(v1, hy, 4.5, { f: WARM, s: 'none' }) + T(v1 + 2, hy - 11, 'VP1', { c: WARMD, b: 700 });
    s += C(v2, hy, 4.5, { f: WARM, s: 'none' }) + T(v2 - 2, hy - 11, 'VP2', { a: 'e', c: WARMD, b: 700 });
    var c = pr(60, 40, 0);
    s += LD(c[0], c[1] - 14, 200, 222, 'nearest vertical edge is the tallest', { a: 'm', dy: 12 });
    return s;
  });

  def('draw-systems', 'drawing', 'The same block in isometric, oblique and two-point perspective', 400, 330, function () {
    var s = '';
    s += VT(100, 18, 'Isometric') + VT(300, 18, 'Cabinet oblique') + VT(200, 196, 'Two-point perspective');
    s += blockDraw(isoPr(92, 72, 1.05), { w: 1.4 });
    s += T(100, 168, '30° · true length', { a: 'm', sz: 11, c: INK3 });
    s += blockDraw(oblPr(258, 150, 1.25), { w: 1.4 });
    s += T(300, 168, '45° · half depth', { a: 'm', sz: 11, c: INK3 });
    s += L(200, 22, 200, 176, { s: LN, w: 1 }) + L(10, 180, 390, 180, { s: LN, w: 1 });
    var hy = 214, f = 168, ph = 55, cx = 16 + Math.tan(ph * Math.PI / 180) * f * 0.98, pr = p2Pr(cx, hy, f, ph, 175, 70);
    var v1 = cx - Math.tan(ph * Math.PI / 180) * f, v2 = cx + f / Math.tan(ph * Math.PI / 180);
    s += L(8, hy, 392, hy, { s: BLUE, w: 1 });
    [[60, 40, 0], [30, 40, 40]].forEach(function (q) { var p = pr(q[0], q[1], q[2]); s += L(p[0], p[1], v1, hy, { s: BLUE, w: 0.55, d: '3 3', o: 0.7 }) + L(p[0], p[1], v2, hy, { s: BLUE, w: 0.55, d: '3 3', o: 0.7 }); });
    s += blockDraw(pr, { w: 1.4 });
    s += C(v1, hy, 4, { f: WARM, s: 'none' }) + C(v2, hy, 4, { f: WARM, s: 'none' }) + T(v1 + 2, hy - 8, 'VP1', { c: WARMD, b: 700, sz: 11 }) + T(v2 - 2, hy - 8, 'VP2', { a: 'e', c: WARMD, b: 700, sz: 11 });
    s += T(200, 322, 'lines converge to two vanishing points on the horizon', { a: 'm', sz: 11, c: INK3 });
    return s;
  });

  def('draw-crating', 'drawing', 'Crating: drawing a box first, then the shape inside it', 400, 270, function () {
    var s = '', A = ISO(100, 106, 1.25), B = ISO(290, 106, 1.25);
    /* cylinder in a crate */
    var crate = function (I, dz) {
      var q = '', pts = [[0, 0, 0], [60, 0, 0], [60, 60, 0], [0, 60, 0]];
      q += I.poly(pts.map(function (p) { return [p[0], p[1], dz]; }), { f: 'none', s: BLUE, w: 0.8, d: '4 3' });
      q += I.poly(pts, { f: 'none', s: BLUE, w: 0.8, d: '4 3' });
      pts.forEach(function (p) { q += I.line(p, [p[0], p[1], dz], { s: BLUE, w: 0.8, d: '4 3' }); });
      return q;
    };
    s += crate(A, 70);
    var top = A.pt(30, 30, 70), bot = A.pt(30, 30, 0), rx = 30 * C30 * 1.25 * Math.SQRT2, ry = 30 * 0.5 * 1.25 * Math.SQRT2;
    s += P('M' + n(bot[0] - rx) + ' ' + n(top[1]) + ' L' + n(bot[0] - rx) + ' ' + n(bot[1]) + ' A' + n(rx) + ' ' + n(ry) + ' 0 0 0 ' + n(bot[0] + rx) + ' ' + n(bot[1]) + ' L' + n(bot[0] + rx) + ' ' + n(top[1]), { f: BLUELL, s: INK, w: 2.2 });
    s += P('M' + n(bot[0] - rx) + ' ' + n(bot[1]) + ' A' + n(rx) + ' ' + n(ry) + ' 0 0 1 ' + n(bot[0] + rx) + ' ' + n(bot[1]), { s: INK3, w: 0.8, d: '3 3' });
    s += E(top[0], top[1], rx, ry, { f: PAPER, s: INK, w: 2.2 });
    /* wedge in a crate */
    s += crate(B, 70);
    s += B.poly([[0, 0, 70], [60, 0, 20], [60, 60, 20], [0, 60, 70]], { f: PAPER, s: INK, w: 2.2 });
    s += B.poly([[60, 0, 0], [60, 60, 0], [60, 60, 20], [60, 0, 20]], { f: BLUEL, s: INK, w: 2.2 });
    s += B.poly([[0, 60, 0], [60, 60, 0], [60, 60, 20], [0, 60, 70]], { f: BLUELL, s: INK, w: 2.2 });
    s += VT(100, 258, '1 · crate, then cylinder') + VT(290, 258, '2 · crate, then wedge');
    s += LD(A.pt(60, 0, 70)[0], A.pt(60, 0, 70)[1], 168, 14, 'faint crate lines', { a: 's', c: BLUED });
    return s;
  });

  def('draw-rendering', 'drawing', 'Rendering with three tones from one light source', 400, 230, function () {
    var s = '', I = ISO(120, 84, 1.25), g = uid('cy');
    s += defs('<linearGradient id="' + g + '" x1="0" x2="1"><stop offset="0" stop-color="' + BLUEM + '"/><stop offset=".28" stop-color="' + PAPER + '"/><stop offset=".6" stop-color="' + BLUEL + '"/><stop offset="1" stop-color="#8fb3e0"/></linearGradient>');
    s += I.poly([[0, 0, 60], [60, 0, 60], [60, 50, 60], [0, 50, 60]], { f: PAPER, s: INK, w: 1.5 });
    s += I.poly([[0, 50, 0], [60, 50, 0], [60, 50, 60], [0, 50, 60]], { f: BLUEL, s: INK, w: 1.5 });
    s += I.poly([[60, 0, 0], [60, 50, 0], [60, 50, 60], [60, 0, 60]], { f: '#8fb3e0', s: INK, w: 1.5 });
    /* light source */
    s += C(30, 30, 9, { f: WARML, s: WARM, w: 1.6 });
    for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4; s += L(30 + Math.cos(a) * 12, 30 + Math.sin(a) * 12, 30 + Math.cos(a) * 17, 30 + Math.sin(a) * 17, { s: WARM, w: 1.4 }); }
    s += AR(44, 40, 76, 62, { c: WARM, w: 1.3, sz: 7 }) + T(14, 58, 'light', { c: WARMD, sz: 11 });
    s += LD(I.pt(30, 25, 60)[0], I.pt(30, 25, 60)[1], 190, 24, 'lightest', { a: 's' });
    s += LD(I.pt(30, 50, 25)[0], I.pt(30, 50, 25)[1], 36, 190, 'mid tone', { a: 's' });
    s += LD(I.pt(60, 25, 20)[0], I.pt(60, 25, 20)[1], 172, 190, 'darkest', { a: 's' });
    /* cylinder */
    s += P('M270 70 L270 170 A40 13 0 0 0 350 170 L350 70', { f: 'url(#' + g + ')', s: INK, w: 1.5 }) + E(310, 70, 40, 13, { f: PAPER, s: INK, w: 1.5 });
    s += L(284, 84, 284, 178, { s: PAPER, w: 4, o: 0.9 });
    s += LD(285, 120, 380, 40, 'highlight', { a: 'e' });
    s += T(310, 222, 'tone bands follow the curve', { a: 'm', sz: 11, c: INK3 });
    return s;
  });

  def('draw-thick-thin', 'drawing', 'Thick and thin lines on a pictorial sketch', 400, 220, function () {
    var s = '', I = ISO(118, 100, 1.3), pts = [[0, 0, 60], [60, 0, 60], [60, 50, 60], [0, 50, 60]];
    s += I.poly(pts, { f: PAPER, s: 'none' }) + I.poly([[0, 50, 0], [60, 50, 0], [60, 50, 60], [0, 50, 60]], { f: BLUELL, s: 'none' }) + I.poly([[60, 0, 0], [60, 50, 0], [60, 50, 60], [60, 0, 60]], { f: BLUEL, s: 'none' });
    var out = [[0, 0, 60], [60, 0, 60], [60, 0, 0], [60, 50, 0], [0, 50, 0], [0, 50, 60]];
    s += I.poly(out, { f: 'none', s: INK, w: 3.4 });
    s += I.line([60, 50, 60], [0, 50, 60], { s: INK, w: 1 }) + I.line([60, 50, 60], [60, 0, 60], { s: INK, w: 1 }) + I.line([60, 50, 60], [60, 50, 0], { s: INK, w: 1 });
    var r = I.pt(60, 0, 30), b = I.pt(60, 50, 30);
    s += LD(r[0], r[1], 240, 60, 'thick: only one\nsurface is seen', { a: 's' });
    s += LD(b[0], b[1], 240, 140, 'thin: two visible\nsurfaces meet', { a: 's' });
    s += T(200, 206, 'Thick outlines make a sketch stand out from the page.', { a: 'm', sz: 11, c: INK3 });
    return s;
  });

  /* ----- orthographic views of the block ----- */
  function viewFront(x0, yb, s) {
    var b = BLK, q = '';
    q += PL([[x0, yb], [x0 + b.w * s, yb], [x0 + b.w * s, yb - b.sz * s], [x0 + b.sx * s, yb - b.sz * s], [x0 + b.sx * s, yb - b.h * s], [x0, yb - b.h * s], [x0, yb]], { s: INK, w: 2.2, f: 'none' });
    q += L(x0 + (b.hx - b.hr) * s, yb, x0 + (b.hx - b.hr) * s, yb - b.sz * s, { s: INK, w: 1, d: '5 3' }) + L(x0 + (b.hx + b.hr) * s, yb, x0 + (b.hx + b.hr) * s, yb - b.sz * s, { s: INK, w: 1, d: '5 3' });
    q += L(x0 + b.hx * s, yb + 8, x0 + b.hx * s, yb - b.sz * s - 8, { s: INK, w: 0.8, d: '12 3 2 3' });
    return q;
  }
  /* plan: frontAtBottom true for third angle */
  function viewPlan(x0, yt, s, frontAtBottom) {
    var b = BLK, q = '', cy = frontAtBottom ? yt + (b.d - b.hy) * s : yt + b.hy * s;
    q += R(x0, yt, b.w * s, b.d * s, { s: INK, w: 2.2, f: 'none' }) + L(x0 + b.sx * s, yt, x0 + b.sx * s, yt + b.d * s, { s: INK, w: 2.2 });
    q += C(x0 + b.hx * s, cy, b.hr * s, { s: INK, w: 2.2 });
    q += L(x0 + b.hx * s, cy - b.hr * s - 8, x0 + b.hx * s, cy + b.hr * s + 8, { s: INK, w: 0.8, d: '12 3 2 3' }) + L(x0 + b.hx * s - b.hr * s - 8, cy, x0 + b.hx * s + b.hr * s + 8, cy, { s: INK, w: 0.8, d: '12 3 2 3' });
    return q;
  }
  /* end view: fromRight = step edge visible; from the left it is hidden */
  function viewEnd(x0, yb, s, fromRight) {
    var b = BLK, q = '';
    q += R(x0, yb - b.h * s, b.d * s, b.h * s, { s: INK, w: 2.2, f: 'none' });
    q += L(x0, yb - b.sz * s, x0 + b.d * s, yb - b.sz * s, fromRight ? { s: INK, w: 2.2 } : { s: INK, w: 1, d: '5 3' });
    var c = x0 + b.hy * s;
    q += L(c - b.hr * s, yb, c - b.hr * s, yb - b.sz * s, { s: INK, w: 1, d: '5 3' }) + L(c + b.hr * s, yb, c + b.hr * s, yb - b.sz * s, { s: INK, w: 1, d: '5 3' });
    q += L(c, yb + 8, c, yb - b.sz * s - 8, { s: INK, w: 0.8, d: '12 3 2 3' });
    return q;
  }
  /* BS 8888 / ISO 5456-2 projection symbols: a truncated cone, small end on the left in the front view */
  function projSymbol(x, y, k, third) {
    var D = 20 * k, d = 10 * k, len = 20 * k, gap = 10 * k, q = '';
    var trap = function (tx) { return PG([[tx, y - d / 2], [tx + len, y - D / 2], [tx + len, y + D / 2], [tx, y + d / 2]], { f: 'none', s: INK, w: 1.6 }); };
    var circ = function (cx) { return C(cx, y, D / 2, { s: INK, w: 1.6 }) + C(cx, y, d / 2, { s: INK, w: 1.6 }) + L(cx, y - D / 2 - 4 * k, cx, y + D / 2 + 4 * k, { s: INK, w: 0.7, d: '6 2 1.5 2' }); };
    if (third) { q += circ(x + D / 2) + trap(x + D + gap); }
    else { q += trap(x) + circ(x + len + gap + D / 2); }
    q += L(x - 4 * k, y, x + D + gap + len + 4 * k, y, { s: INK, w: 0.7, d: '6 2 1.5 2' });
    return q;
  }
  function faint(x1, y1, x2, y2) { return L(x1, y1, x2, y2, { s: LN2, w: 0.7, d: '2 3' }); }

  def('ortho-third-angle', 'drawing', 'Third angle orthographic projection of the stepped block', 400, 300, function () {
    var s = '', k = 1.9, x0 = 34, fb = 222, b = BLK, pt = 26, ex = 190;
    s += viewPlan(x0, pt, k, true) + viewFront(x0, fb, k) + viewEnd(ex, fb, k, true);
    /* projection construction: plan to end view through a 45 degree line */
    var py = pt + b.d * k;
    s += faint(x0 + b.w * k + 4, pt, ex + b.d * k, pt) + faint(x0 + b.w * k + 4, py, ex, py);
    s += L(ex, py, ex + b.d * k, pt, { s: LN2, w: 0.9 });
    s += faint(ex, py, ex, fb - b.h * k - 4) + faint(ex + b.d * k, pt, ex + b.d * k, fb - b.h * k - 4);
    s += faint(x0 + b.w * k + 4, fb - b.sz * k, ex - 4, fb - b.sz * k) + faint(x0 + b.sx * k, fb - b.h * k - 4, x0 + b.sx * k, py + 22);
    s += VT(x0 + b.w * k / 2, pt + b.d * k + 16, 'Plan') + VT(x0 + b.w * k / 2, fb + 22, 'Front elevation') + VT(ex + b.d * k / 2, fb + 22, 'End elevation');
    s += T(ex + b.d * k / 2, fb + 37, '(seen from the right)', { a: 'm', sz: 11, c: INK3 });
    s += projSymbol(296, 250, 1.25, true) + VT(332, 285, 'Third angle');
    s += T(282, 40, 'Plan above front;\nview from the\nright drawn on\nthe right.', { sz: 11, c: INK3 });
    return s;
  });

  def('ortho-first-angle', 'drawing', 'First angle orthographic projection of the stepped block', 400, 300, function () {
    var s = '', k = 1.9, x0 = 34, b = BLK, ft = 26, fb = ft + b.h * k, pt = fb + 34, ex = 190;
    s += viewFront(x0, fb, k) + viewPlan(x0, pt, k, false) + viewEnd(ex, fb, k, false);
    s += faint(x0 + b.w * k + 4, fb - b.h * k, ex - 4, fb - b.h * k) + faint(x0 + b.w * k + 4, fb, ex - 4, fb);
    s += faint(x0, fb + 4, x0, pt - 4) + faint(x0 + b.w * k, fb + 4, x0 + b.w * k, pt - 4) + faint(x0 + b.sx * k, fb + 23, x0 + b.sx * k, pt - 4);
    s += VT(x0 + b.w * k / 2, fb + 18, 'Front elevation') + VT(x0 + b.w * k / 2, pt + b.d * k + 16, 'Plan') + VT(ex + b.d * k / 2, fb + 18, 'End elevation');
    s += T(ex + b.d * k / 2, fb + 33, '(seen from the left)', { a: 'm', sz: 11, c: INK3 });
    s += projSymbol(296, 250, 1.25, false) + VT(332, 285, 'First angle');
    s += T(282, 162, 'Plan below front;\nview from the\nleft drawn on\nthe right.', { sz: 11, c: INK3 });
    return s;
  });

  def('projection-symbols', 'drawing', 'First and third angle projection symbols', 400, 200, function () {
    var s = '';
    s += projSymbol(36, 74, 2.2, false) + VT(108, 132, 'First angle');
    s += projSymbol(232, 74, 2.2, true) + VT(304, 132, 'Third angle');
    s += L(200, 20, 200, 150, { s: LN, w: 1 });
    s += T(108, 152, 'circles on the side of the\ncone’s large end', { a: 'm', sz: 11, c: INK3 });
    s += T(304, 152, 'circles on the side of the\ncone’s small end', { a: 'm', sz: 11, c: INK3 });
    s += T(200, 194, 'Both show a truncated cone: front view and end view.', { a: 'm', sz: 11, c: INK2 });
    return s;
  });

  def('line-types', 'drawing', 'Line types used on technical drawings (BS 8888)', 400, 318, function () {
    var s = '', rows = [
      ['Continuous thick', 'visible outlines and edges', { s: INK, w: 3 }],
      ['Continuous thin', 'dimension, projection and leader\nlines, hatching', { s: INK, w: 1 }],
      ['Dashed thin', 'hidden detail', { s: INK, w: 1.1, d: '7 4' }],
      ['Chain thin', 'centre lines, lines of symmetry', { s: INK, w: 1, d: '16 3 2.5 3' }],
      ['Chain, thick ends', 'cutting planes for sections', null],
      ['Thin freehand', 'limits of part views, breaks', 'wave'],
      ['Thin with zigzags', 'break lines drawn with CAD', 'zig']
    ];
    rows.forEach(function (r, i) {
      var y = 26 + i * 44, x1 = 14, x2 = 134;
      if (r[2] === 'wave') s += P('M' + x1 + ' ' + y + ' C' + (x1 + 25) + ' ' + (y - 9) + ' ' + (x1 + 40) + ' ' + (y + 9) + ' ' + (x1 + 60) + ' ' + y + ' S' + (x1 + 100) + ' ' + (y - 8) + ' ' + x2 + ' ' + y, { s: INK, w: 1 });
      else if (r[2] === 'zig') s += PL([[x1, y], [x1 + 50, y], [x1 + 54, y - 8], [x1 + 62, y + 8], [x1 + 66, y], [x2, y]], { s: INK, w: 1 });
      else if (!r[2]) {
        s += L(x1, y, x1 + 14, y, { s: INK, w: 3 }) + L(x1 + 18, y, x2 - 18, y, { s: INK, w: 1, d: '16 3 2.5 3' }) + L(x2 - 14, y, x2, y, { s: INK, w: 3 });
        s += AR(x1 + 3, y, x1 + 3, y - 14, { c: INK, w: 1.2, sz: 7 }) + AR(x2 - 3, y, x2 - 3, y - 14, { c: INK, w: 1.2, sz: 7 });
        s += T(x1 + 9, y - 6, 'A', { sz: 11, b: 700, c: INK }) + T(x2 - 14, y - 6, 'A', { sz: 11, b: 700, c: INK, a: 'e' });
      } else s += L(x1, y, x2, y, r[2]);
      s += T(152, y - 3, r[0], { sz: 12, c: INK, b: 650, sans: true }) + T(152, y + 11, r[1], { sz: 11, c: INK3 });
    });
    return s;
  });

  def('dimensioning', 'drawing', 'Dimensioning conventions', 400, 290, function () {
    var s = '', x0 = 70, y0 = 76, w = 200, h = 110, k = 2;
    /* plate 100 x 55 with R10 corner, hole 20 diameter at 30, 27.5 */
    s += P('M' + x0 + ' ' + y0 + ' L' + (x0 + w - 20) + ' ' + y0 + ' A20 20 0 0 1 ' + (x0 + w) + ' ' + (y0 + 20) + ' L' + (x0 + w) + ' ' + (y0 + h) + ' L' + x0 + ' ' + (y0 + h) + ' Z', { f: BLUELL, s: INK, w: 2.4 });
    var hx = x0 + 30 * k, hy = y0 + h / 2;
    s += C(hx, hy, 10 * k, { f: PAPER, s: INK, w: 2.4 });
    s += L(hx - 28, hy, hx + 28, hy, { s: INK, w: 0.8, d: '12 3 2 3' }) + L(hx, hy - 28, hx, hy + 28, { s: INK, w: 0.8, d: '12 3 2 3' });
    /* overall width below */
    var yd = y0 + h + 30;
    s += EXT(x0, y0 + h + 4, x0, yd + 6) + EXT(x0 + w, y0 + h + 4, x0 + w, yd + 6) + DIM(x0, yd, x0 + w, yd, '100');
    /* hole position from the left datum edge */
    var yh = y0 + h + 14;
    s += EXT(hx, hy + 30, hx, yh + 6) + DIM(x0, yh, hx, yh, '30', { sz: 11 });
    /* height at the right, reading from the right-hand side */
    var xd = x0 + w + 28;
    s += EXT(x0 + w + 4, y0 + 20, xd + 6, y0 + 20) + EXT(x0 + w + 4, y0 + h, xd + 6, y0 + h);
    s += EXT(x0 + w - 20, y0 - 4, x0 + w - 20, y0 - 4);
    s += L(x0 + w + 4, y0, xd + 6, y0, { s: INK, w: 0.75 }) + DIM(xd, y0, xd, y0 + h, '55');
    /* diameter and radius by leaders */
    var a = -Math.PI / 4, lx = hx + Math.cos(a) * 20, ly = hy + Math.sin(a) * 20;
    s += L(lx, ly, hx + 52, hy - 48, { s: INK, w: 0.9 }) + head(hx + 52, hy - 48, lx, ly, INK, 7) + L(hx + 52, hy - 48, hx + 70, hy - 48, { s: INK, w: 0.9 }) + T(hx + 72, hy - 44, 'Ø20', { c: INK, sz: 12 });
    var rc = [x0 + w - 20, y0 + 20], ra = -Math.PI / 4, rx = rc[0] + Math.cos(ra) * 20, ry = rc[1] + Math.sin(ra) * 20;
    s += L(rx, ry, rx + 22, ry - 22, { s: INK, w: 0.9 }) + head(rx + 22, ry - 22, rx, ry, INK, 7) + L(rx + 22, ry - 22, rx + 38, ry - 22, { s: INK, w: 0.9 }) + T(rx + 40, ry - 18, 'R10', { c: INK, sz: 12 });
    s += T(x0 - 6, y0 + h + 50, 'projection lines start with a small gap', { sz: 11, c: INK3 });
    s += T(14, 22, 'ALL DIMENSIONS IN MM', { sz: 11, c: INK, b: 650, sans: true });
    s += T(14, 38, 'figures sit above the line and read\nfrom the bottom or the right', { sz: 11, c: INK3 });
    return s;
  });

  def('section-view', 'drawing', 'Sectional view with a cutting plane and hatching', 400, 300, function () {
    var s = '', h1 = uid('h'), h2 = uid('h');
    s += defs(hatchDef(h1, 45, 6) + hatchDef(h2, -45, 4.5));
    /* plan: square plate with a flanged bush */
    var cx = 130, cy = 72;
    s += R(cx - 90, cy - 44, 180, 88, { f: 'none', s: INK, w: 2.2 }) + C(cx, cy, 30, { s: INK, w: 2.2 }) + C(cx, cy, 13, { s: INK, w: 2.2 });
    s += L(cx, cy - 40, cx, cy + 40, { s: INK, w: 0.8, d: '12 3 2 3' });
    s += L(cx - 104, cy, cx - 90, cy, { s: INK, w: 3 }) + L(cx - 86, cy, cx + 86, cy, { s: INK, w: 0.9, d: '14 3 2.5 3' }) + L(cx + 90, cy, cx + 104, cy, { s: INK, w: 3 });
    s += AR(cx - 100, cy, cx - 100, cy - 18, { c: INK, w: 1.3, sz: 8 }) + AR(cx + 100, cy, cx + 100, cy - 18, { c: INK, w: 1.3, sz: 8 });
    s += T(cx - 110, cy - 6, 'A', { a: 'e', b: 700, c: INK }) + T(cx + 110, cy - 6, 'A', { b: 700, c: INK });
    s += VT(cx, cy + 62, 'Plan');
    /* section A-A below: plate 16 thick, bush with flange */
    var top = 172, base = top + 52, pl = top + 20, xL = cx - 90, xR = cx + 90;
    /* plate (hatched 45) */
    s += R(xL, pl, (cx - 22) - xL, base - pl, { f: 'url(#' + h1 + ')', s: 'none' }) + R(cx + 22, pl, xR - (cx + 22), base - pl, { f: 'url(#' + h1 + ')', s: 'none' });
    /* bush (hatched -45): flange on top of plate, sleeve through it */
    s += P('M' + (cx - 30) + ' ' + top + ' L' + (cx - 13) + ' ' + top + ' L' + (cx - 13) + ' ' + base + ' L' + (cx - 22) + ' ' + base + ' L' + (cx - 22) + ' ' + pl + ' L' + (cx - 30) + ' ' + pl + ' Z', { f: 'url(#' + h2 + ')', s: 'none' });
    s += P('M' + (cx + 30) + ' ' + top + ' L' + (cx + 13) + ' ' + top + ' L' + (cx + 13) + ' ' + base + ' L' + (cx + 22) + ' ' + base + ' L' + (cx + 22) + ' ' + pl + ' L' + (cx + 30) + ' ' + pl + ' Z', { f: 'url(#' + h2 + ')', s: 'none' });
    /* outlines */
    s += PL([[xL, pl], [cx - 30, pl], [cx - 30, top], [cx + 30, top], [cx + 30, pl], [xR, pl], [xR, base], [xL, base], [xL, pl]], { s: INK, w: 2.2 });
    s += L(cx - 22, pl, cx - 22, base, { s: INK, w: 2.2 }) + L(cx + 22, pl, cx + 22, base, { s: INK, w: 2.2 }) + L(cx - 13, top, cx - 13, base, { s: INK, w: 2.2 }) + L(cx + 13, top, cx + 13, base, { s: INK, w: 2.2 });
    s += L(cx, top - 10, cx, base + 10, { s: INK, w: 0.8, d: '12 3 2 3' });
    s += VT(cx, base + 22, 'Section A–A');
    s += LD(cx + 60, pl + 16, 234, 268, 'plate: hatched at 45°', { a: 's' });
    s += LD(cx + 26, top + 30, 234, 160, 'bush: adjacent part\nhatched the other way', { a: 's' });
    s += LD(cx, top + 42, 234, 214, 'hole and centre line\nare not hatched', { a: 's' });
    s += T(250, 30, 'arrows show the\ndirection of viewing', { sz: 11, c: INK3 });
    return s;
  });

  def('exploded-view', 'drawing', 'Exploded view with numbered parts and a parts list', 400, 320, function () {
    var s = '', I = ISO(140, 150, 1);
    /* part 3 top block, raised */
    var zT = 92;
    s += I.axis([20, 15, 10], [20, 15, zT + 10]) + I.axis([80, 15, 10], [80, 15, zT + 10]);
    s += I.box(0, 0, 0, 100, 30, 10, 'n');
    s += I.ellTop(20, 15, 10, 4, { f: '#a9c6ea', s: INK, w: 1 }) + I.ellTop(80, 15, 10, 4, { f: '#a9c6ea', s: INK, w: 1 });
    /* dowels, half way up */
    s += I.cylZ(20, 15, 34, 4, 26, 'w') + I.cylZ(80, 15, 34, 4, 26, 'w');
    s += I.box(0, 0, zT, 100, 30, 14, 'n');
    /* balloons */
    function bal(num, p, bx, by) { return L(p[0], p[1], bx, by, { s: INK, w: 0.9 }) + C(p[0], p[1], 1.8, { f: INK, s: 'none' }) + C(bx, by, 11, { f: PAPER, s: INK, w: 1.3 }) + T(bx, by + 4, num, { a: 'm', b: 700, c: INK, sans: true }); }
    s += bal('1', I.pt(50, 30, 5), 60, 252) + bal('2', I.pt(80, 15, 48), 300, 120) + bal('3', I.pt(100, 15, zT + 7), 300, 54);
    /* parts list */
    var tx = 196, ty = 228, rows = [['No.', 'Part', 'Qty', 'Material'], ['1', 'Base', '1', 'Pine'], ['2', 'Dowel Ø8', '2', 'Beech'], ['3', 'Top block', '1', 'Pine']];
    rows.forEach(function (r, i) {
      var y = ty + i * 22;
      s += R(tx, y, 196, 22, { f: i ? PAPER : BLUEL, s: INK, w: 0.9 });
      s += T(tx + 8, y + 15, r[0], { sz: 11, c: INK, b: i ? 400 : 650 }) + T(tx + 38, y + 15, r[1], { sz: 11, c: INK, b: i ? 400 : 650 }) + T(tx + 118, y + 15, r[2], { sz: 11, c: INK, b: i ? 400 : 650 }) + T(tx + 146, y + 15, r[3], { sz: 11, c: INK, b: i ? 400 : 650 });
    });
    s += T(14, 22, 'parts pulled apart along their assembly lines', { sz: 11, c: INK3 });
    return s;
  });

  def('development-net', 'drawing', 'Development (net) of a carton', 400, 290, function () {
    var s = '', x0 = 34, y0 = 92, H = 100, W = [70, 46, 70, 46], fold = { s: BLUE, w: 1.2, d: '6 4' }, cut = { s: INK, w: 2 };
    var xs = [x0], i;
    for (i = 0; i < 4; i++) xs.push(xs[i] + W[i]);
    /* glue tab on the right */
    var gx = xs[4];
    s += PG([[gx, y0], [gx + 16, y0 + 10], [gx + 16, y0 + H - 10], [gx, y0 + H]], { f: WARML, s: INK, w: 2 });
    s += T(gx + 8, y0 + H / 2, 'glue tab', { a: 'm', sz: 11, c: WARMD, r: -90 });
    /* panels */
    s += R(x0, y0, xs[4] - x0, H, { f: BLUELL, s: 'none' });
    /* top lid on panel 3 with tuck flap, bottom on panel 1 */
    var p3 = xs[2];
    s += P('M' + p3 + ' ' + y0 + ' L' + p3 + ' ' + (y0 - 46) + ' L' + (p3 + 70) + ' ' + (y0 - 46) + ' L' + (p3 + 70) + ' ' + y0, { f: BLUELL, s: INK, w: 2 });
    s += P('M' + p3 + ' ' + (y0 - 46) + ' Q' + p3 + ' ' + (y0 - 66) + ' ' + (p3 + 14) + ' ' + (y0 - 66) + ' L' + (p3 + 56) + ' ' + (y0 - 66) + ' Q' + (p3 + 70) + ' ' + (y0 - 66) + ' ' + (p3 + 70) + ' ' + (y0 - 46), { f: PAPER, s: INK, w: 2 });
    s += L(p3, y0 - 46, p3 + 70, y0 - 46, fold) + L(p3, y0, p3 + 70, y0, fold);
    /* dust flaps on side panels */
    [1, 3].forEach(function (k) {
      var a = xs[k], b = xs[k + 1];
      s += P('M' + a + ' ' + y0 + ' L' + (a + 4) + ' ' + (y0 - 26) + ' Q' + ((a + b) / 2) + ' ' + (y0 - 32) + ' ' + (b - 4) + ' ' + (y0 - 26) + ' L' + b + ' ' + y0, { f: PAPER, s: INK, w: 2 }) + L(a, y0, b, y0, fold);
      s += P('M' + a + ' ' + (y0 + H) + ' L' + (a + 4) + ' ' + (y0 + H + 26) + ' Q' + ((a + b) / 2) + ' ' + (y0 + H + 32) + ' ' + (b - 4) + ' ' + (y0 + H + 26) + ' L' + b + ' ' + (y0 + H), { f: PAPER, s: INK, w: 2 }) + L(a, y0 + H, b, y0 + H, fold);
    });
    /* bottom on panel 1 */
    s += P('M' + x0 + ' ' + (y0 + H) + ' L' + x0 + ' ' + (y0 + H + 46) + ' L' + (x0 + 70) + ' ' + (y0 + H + 46) + ' L' + (x0 + 70) + ' ' + (y0 + H), { f: BLUELL, s: INK, w: 2 }) + L(x0, y0 + H, x0 + 70, y0 + H, fold);
    /* outline of the strip and the vertical folds */
    s += L(x0, y0, x0, y0 + H, cut) + L(x0, y0, xs[2], y0, cut);
    s += L(xs[0] + 70, y0 + H, xs[1], y0 + H, cut);
    s += L(xs[2], y0 + H, xs[3], y0 + H, cut);
    for (i = 1; i <= 4; i++) s += L(xs[i], y0, xs[i], y0 + H, fold);
    s += VT(x0 + 35, y0 + 56, 'Front') + VT(xs[1] + 23, y0 + 56, 'Side') + VT(xs[2] + 35, y0 + 56, 'Back') + VT(xs[3] + 23, y0 + 56, 'Side');
    s += VT(p3 + 35, y0 - 22, 'Lid') + T(p3 + 35, y0 - 52, 'tuck flap', { a: 'm', sz: 11, c: INK3 }) + VT(x0 + 35, y0 + H + 28, 'Base');
    /* key */
    s += L(220, 254, 252, 254, cut) + T(258, 258, 'cut', { sz: 11 }) + L(220, 274, 252, 274, fold) + T(258, 278, 'fold (score)', { sz: 11 });
    return s;
  });

  def('cad-operations', 'drawing', 'CAD modelling: extrude and revolve a 2D sketch', 400, 250, function () {
    var s = '';
    /* extrude */
    s += VT(100, 18, 'Extrude') + VT(300, 18, 'Revolve') + L(200, 10, 200, 240, { s: LN, w: 1 });
    s += PG([[24, 62], [44, 62], [44, 82], [84, 82], [84, 102], [24, 102]], { f: BLUELL, s: BLUE, w: 1.6 });
    s += T(58, 124, '2D sketch', { a: 'm', sz: 11, c: BLUED });
        s += AR(104, 82, 126, 82, { c: BLUE, w: 1.4, sz: 7 });
    /* extruded L prism: profile in the y = 0 plane (x, z), extruded along y by 40 */
    s += blockDraw(isoPr(118, 150, 0.95), { noHole: true });
    s += AR(150, 186, 172, 199, { c: WARM, w: 1.6, sz: 8 });
    s += T(100, 230, 'pushes the profile out\nto a set depth', { a: 'm', sz: 11, c: INK3 });
    /* revolve: half-profile beside an axis */
    var ax = 240;
    s += L(ax, 40, ax, 140, { s: BLUE, w: 1, d: '10 3 2 3' }) + T(ax - 4, 36, 'axis', { a: 'e', sz: 11, c: BLUED });
    s += PG([[ax, 50], [ax + 26, 50], [ax + 26, 66], [ax + 14, 74], [ax + 14, 120], [ax + 30, 130], [ax, 130]], { f: BLUELL, s: BLUE, w: 1.6 });
    s += AR(ax + 36, 90, ax + 56, 90, { c: BLUE, w: 1.4, sz: 7 });
    /* solid of revolution drawn as a vase-like shape */
    var c = 330, k = 1.25;
    var prof2 = [[26, 0], [26, 16], [14, 24], [14, 70], [30, 80]];
    var left = prof2.map(function (p) { return [c - p[0] * k, 52 + p[1] * k]; }), right = prof2.map(function (p) { return [c + p[0] * k, 52 + p[1] * k]; }).reverse();
    s += PG(left.concat(right), { f: BLUEL, s: INK, w: 1.4 });
    s += E(c, 52, 26 * k, 7, { f: PAPER, s: INK, w: 1.4 }) + E(c, 52, 9, 3, { f: '#c9d9ee', s: INK, w: 1 });
    s += P('M' + (c - 30 * k) + ' ' + (52 + 80 * k) + ' A' + (30 * k) + ' 9 0 0 0 ' + (c + 30 * k) + ' ' + (52 + 80 * k), { s: INK, w: 1.4 });
    s += P('M' + (c - 14 * k) + ' ' + (52 + 40 * k) + ' A' + (14 * k) + ' 4 0 0 0 ' + (c + 14 * k) + ' ' + (52 + 40 * k), { s: INK3, w: 0.8 });
    s += ROT(c, 52 + 112, 22, 200, 340, { c: WARM, w: 1.6 });
    s += T(300, 230, 'spins the profile round\nthe axis, like turning', { a: 'm', sz: 11, c: INK3 });
    return s;
  });

  /* =====================================================================================================
     DESIGNING: process, specification, people, aesthetics, sustainability, planning and evaluation
     ===================================================================================================== */
  /* standing figure, feet at (x, yb), height h; o.c colour, o.arm 'down' | 'up' | 'fwd' */
  function MAN(x, yb, h, o) {
    o = o || {};
    var c = o.c || INK, u = h / 7.5, w = Math.max(2.2, u * 0.42), s = '';
    var hip = yb - h * 0.52, sh = yb - h * 0.82, neck = yb - h * 0.86;
    s += C(x, yb - h + u / 2, u * 0.48, { f: o.f || PAPER, s: c, w: 1.6 });
    s += L(x, neck, x, hip, { s: c, w: w * 1.5, cap: 'round' });
    s += L(x, hip, x - u * 0.45, yb, { s: c, w: w, cap: 'round' }) + L(x, hip, x + u * 0.45, yb, { s: c, w: w, cap: 'round' });
    if (o.arm === 'up') s += L(x, sh, x + u * 0.5, yb - h * 1.12, { s: c, w: w * 0.85, cap: 'round' }) + L(x, sh, x - u * 0.6, hip + u * 0.3, { s: c, w: w * 0.85, cap: 'round' });
    else if (o.arm === 'fwd') s += L(x, sh, x + h * 0.42, sh, { s: c, w: w * 0.85, cap: 'round' }) + L(x, sh, x - u * 0.4, hip + u * 0.4, { s: c, w: w * 0.85, cap: 'round' });
    else s += L(x, sh, x - u * 0.55, hip + u * 0.35, { s: c, w: w * 0.85, cap: 'round' }) + L(x, sh, x + u * 0.55, hip + u * 0.35, { s: c, w: w * 0.85, cap: 'round' });
    return s;
  }
  /* boxes and arrows around a circle */
  function ringNodes(cx, cy, r, labels, o) {
    o = o || {};
    var s = '', nn = labels.length, bw = o.bw || 104, bh = o.bh || 30, rx = o.rx || r, ry = r, pos = [];
    labels.forEach(function (lb, i) { var a = -Math.PI / 2 + i * 2 * Math.PI / nn; pos.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]); });
    /* arrows follow the ellipse from the edge of one box to the edge of the next */
    function inBox(x, y, p) { return Math.abs(x - p[0]) < bw / 2 + 4 && Math.abs(y - p[1]) < bh / 2 + 4; }
    pos.forEach(function (p, i) {
      var q = pos[(i + 1) % nn], a0 = -Math.PI / 2 + i * 2 * Math.PI / nn, pts = [];
      for (var k = 0; k <= 60; k++) { var a = a0 + (k / 60) * 2 * Math.PI / nn, x = cx + rx * Math.cos(a), y = cy + ry * Math.sin(a); if (!inBox(x, y, p) && !inBox(x, y, q)) pts.push([x, y]); }
      if (pts.length > 2) { var e = pts[pts.length - 1], b = pts[pts.length - 3]; s += PL(pts.slice(0, -1), { s: BLUE, w: 1.6 }) + head(b[0], b[1], e[0], e[1], BLUE, 8); }
    });
    labels.forEach(function (lb, i) {
      var x = pos[i][0], y = pos[i][1], hot = o.hot === i;
      s += R(x - bw / 2, y - bh / 2, bw, bh, { f: hot ? WARML : PAPER, s: hot ? WARM : INK, w: 1.4 }, 8);
      s += T(x, y + (lb.indexOf('\n') >= 0 ? -2 : 4), lb, { a: 'm', sz: o.sz || 11, c: INK, b: 600, sans: true });
    });
    return s;
  }

  def('design-cycle', 'design', 'The iterative design process', 400, 330, function () {
    var s = ringNodes(200, 168, 122, ['Identify a need', 'Research', 'Brief and\nspecification', 'Generate ideas', 'Develop and\nmodel', 'Plan and make', 'Test and\nevaluate'], { bw: 106, bh: 34, sz: 11.5, hot: 0, rx: 148 });
    s += T(200, 160, 'iterate:', { a: 'm', sz: 12, c: INK, b: 650, sans: true }) + T(200, 177, 'test, learn,', { a: 'm', sz: 11, c: INK3 }) + T(200, 191, 'improve', { a: 'm', sz: 11, c: INK3 });
    return s;
  });

  def('access-fm', 'design', 'ACCESS FM: headings for a full specification', 400, 330, function () {
    var s = '', cx = 200, cy = 166, r1 = 50, r2 = 104, words = [['A', 'Aesthetics'], ['C', 'Cost'], ['C', 'Customer'], ['E', 'Environment'], ['S', 'Size'], ['S', 'Safety'], ['F', 'Function'], ['M', 'Materials']];
    words.forEach(function (w, i) {
      var a0 = (-90 - 22.5 + i * 45) * Math.PI / 180, a1 = a0 + Math.PI / 4, am = (a0 + a1) / 2;
      var p = function (r, a) { return n(cx + r * Math.cos(a)) + ' ' + n(cy + r * Math.sin(a)); };
      s += P('M' + p(r1, a0) + ' L' + p(r2, a0) + ' A' + r2 + ' ' + r2 + ' 0 0 1 ' + p(r2, a1) + ' L' + p(r1, a1) + ' A' + r1 + ' ' + r1 + ' 0 0 0 ' + p(r1, a0) + 'Z', { f: i % 2 ? BLUELL : BLUEL, s: INK, w: 1.2 });
      s += T(cx + 78 * Math.cos(am), cy + 78 * Math.sin(am) + 7, w[0], { a: 'm', sz: 20, c: BLUED, b: 750, sans: true });
      var tx = cx + 126 * Math.cos(am), ty = cy + 126 * Math.sin(am) + 4, anc = Math.cos(am) > 0.3 ? 's' : Math.cos(am) < -0.3 ? 'e' : 'm';
      s += T(tx, ty, w[1], { a: anc, sz: 12, c: INK, b: 600, sans: true });
    });
    s += C(cx, cy, r1, { f: PAPER, s: INK, w: 1.2 }) + T(cx, cy - 2, 'ACCESS', { a: 'm', sz: 13, c: INK, b: 750, sans: true }) + T(cx, cy + 14, 'FM', { a: 'm', sz: 13, c: INK, b: 750, sans: true });
    s += T(200, 318, 'each point must be measurable and testable', { a: 'm', sz: 11, c: INK3 });
    return s;
  });

  def('percentiles', 'design', 'Anthropometric percentiles: designing for the 5th to 95th', 400, 250, function () {
    var s = '', x0 = 30, x1 = 370, yb = 196, top = 50, d = '', sh = '', i;
    function y(t) { var z = (t - 0.5) / 0.16; return yb - (yb - top) * Math.exp(-z * z / 2); }
    for (i = 0; i <= 100; i++) { var t = i / 100, x = x0 + (x1 - x0) * t; d += (i ? 'L' : 'M') + n(x) + ' ' + n(y(t)); }
    var t5 = 0.5 - 1.645 * 0.16, t95 = 0.5 + 1.645 * 0.16;
    sh = 'M' + n(x0 + (x1 - x0) * t5) + ' ' + yb;
    for (i = 0; i <= 60; i++) { var tt = t5 + (t95 - t5) * i / 60; sh += ' L' + n(x0 + (x1 - x0) * tt) + ' ' + n(y(tt)); }
    sh += ' L' + n(x0 + (x1 - x0) * t95) + ' ' + yb + 'Z';
    s += P(sh, { f: BLUEL, s: 'none' }) + P(d, { s: INK, w: 2 }) + GROUND(x0, yb, x1 - x0).replace(/stroke-width="0.8"/g, 'stroke-width="0"');
    s += L(x0, yb, x1, yb, { s: INK, w: 1.4 });
    [[t5, '5th'], [0.5, '50th'], [t95, '95th']].forEach(function (m) {
      var x = x0 + (x1 - x0) * m[0];
      s += L(x, yb + 4, x, y(m[0]) - (m[1] === '50th' ? 6 : 0), { s: m[1] === '50th' ? INK3 : WARM, w: 1.4, d: m[1] === '50th' ? '4 3' : null });
      s += T(x, yb + 18, m[1], { a: 'm', sz: 12, c: m[1] === '50th' ? INK : WARMD, b: 700 });
    });
    s += R(156, 137, 88, 18, { f: BLUEL, s: 'none' }) + T(x0 + (x1 - x0) * 0.5, 150, '90% of users', { a: 'm', sz: 12, c: BLUED, b: 650 });
    s += DIM(x0 + (x1 - x0) * t5, 168, x0 + (x1 - x0) * t95, 168, '');
    s += T(200, 236, 'body measurement (e.g. hand length) →', { a: 'm', sz: 11, c: INK3 });
    s += T(x0, 34, 'number of people', { sz: 11, c: INK3 });
    s += T(x0 + 4, 68, 'smallest 5%', { sz: 11, c: INK3 }) + T(x1 - 4, 68, 'largest 5%', { a: 'e', sz: 11, c: INK3 });
    return s;
  });

  def('reach-clearance', 'design', 'Reach and clearance: 5th percentile reach, 95th percentile clearance', 400, 260, function () {
    var s = '', yb = 226;
    s += GROUND(16, yb, 368);
    /* doorway */
    s += R(250, 42, 100, yb - 42, { f: 'none', s: INK, w: 2.2 }) + R(250, 42, 100, 10, { f: BLUEL, s: INK, w: 1.4 });
    s += MAN(300, yb, 168, { c: INK });
    s += DIM(366, 52, 366, yb, 'door height', { off: 5 });
    s += AR(300, 40, 300, 56, { c: WARM, w: 1.4, sz: 7 });
    s += T(300, 30, '95th percentile: clears', { a: 'm', sz: 11, c: WARMD, b: 650 });
    /* shelf and short user */
    s += R(28, 84, 120, 8, { f: BLUEL, s: INK, w: 1.4 }) + L(28, 92, 28, yb, { s: INK, w: 1.4 });
    s += MAN(112, yb, 132, { c: INK, arm: 'up' });
    s += C(121, 84 - 4, 3, { f: WARM, s: 'none' });
    s += T(88, 52, '5th percentile:\nstill reaches', { a: 'm', sz: 11, c: WARMD, b: 650 });
    s += T(200, 252, 'design reach for the small, clearance for the tall', { a: 'm', sz: 11, c: INK3 });
    return s;
  });

  def('body-dimensions', 'design', 'Key body measurements, standing and seated', 400, 292, function () {
    var s = '', yb = 262, h = 210, x = 92;
    s += GROUND(20, yb, 360);
    s += EXT(x - 7, yb - h * 0.8, x - 7, yb - h - 14) + EXT(x + h * 0.42, yb - h * 0.82 - 8, x + h * 0.42, yb - h - 14);
    s += MAN(x, yb, h, { arm: 'fwd' });
    s += DIM(36, yb - h, 36, yb, 'stature', { off: 5 });
    s += EXT(42, yb - h, x - 6, yb - h);
    s += DIM(60, yb - h * 0.93, 60, yb, 'eye height', { off: 5 });
    s += EXT(64, yb - h * 0.93, x - 10, yb - h * 0.93);
    s += DIM(x - 7, yb - h - 10, x + h * 0.42, yb - h - 10, 'forward reach');
    s += DIM(x + 18, yb - h * 0.52, x + 18, yb, 'hip', { off: -12 });
    /* seated figure */
    var sx = 262, seat = yb - 72, c = INK;
    s += R(sx - 26, seat, 74, 8, { f: BLUEL, s: INK, w: 1.2 }) + L(sx - 20, seat + 8, sx - 20, yb, { s: INK, w: 1.4 }) + L(sx + 40, seat + 8, sx + 40, yb, { s: INK, w: 1.4 }) + L(sx - 26, seat, sx - 26, seat - 70, { s: INK, w: 1.4 });
    s += C(sx - 6, seat - 104, 12, { f: PAPER, s: c, w: 1.6 }) + L(sx - 8, seat - 90, sx - 10, seat, { s: c, w: 7.5, cap: 'round' });
    s += L(sx - 10, seat - 2, sx + 52, seat - 2, { s: c, w: 5.5, cap: 'round' }) + L(sx + 52, seat - 2, sx + 52, yb, { s: c, w: 5.5, cap: 'round' }) + L(sx + 52, yb - 2, sx + 64, yb - 2, { s: c, w: 4, cap: 'round' });
    s += L(sx - 8, seat - 74, sx + 26, seat - 46, { s: c, w: 4.5, cap: 'round' }) + L(sx + 26, seat - 46, sx + 48, seat - 58, { s: c, w: 4.5, cap: 'round' });
    s += DIM(sx + 80, seat - 2, sx + 80, yb, 'popliteal', { off: -14 });
    s += DIM(sx - 46, seat - 116, sx - 46, seat, 'sitting height', { off: 5 });
    s += DIM(sx - 14, seat + 22, sx + 55, seat + 22, '', {}) + T(sx + 10, seat + 37, 'buttock\nto knee', { a: 'm', sz: 11, c: INK });
    s += VT(x, 18, 'Standing') + VT(sx + 10, 18, 'Seated');
    return s;
  });

  def('ergonomic-workstation', 'design', 'Ergonomic factors at a desk', 400, 270, function () {
    var s = '', yb = 240;
    s += GROUND(20, yb, 360);
    /* desk and screen */
    s += R(206, 134, 170, 9, { f: BLUEL, s: INK, w: 1.4 }) + L(366, 143, 366, yb, { s: INK, w: 1.6 });
    s += R(318, 66, 10, 60, { f: INK, s: INK, w: 1 }) + L(323, 126, 323, 134, { s: INK, w: 3 }) + R(304, 130, 38, 4, { f: INK, s: 'none' });
    s += R(236, 128, 44, 6, { f: PAPER, s: INK, w: 1.2 });
    /* chair */
    s += R(120, 164, 74, 9, { f: BLUEL, s: INK, w: 1.4 }) + L(157, 173, 157, 220, { s: INK, w: 2.4 }) + L(132, 228, 182, 228, { s: INK, w: 2.4 }) + C(132, 234, 5, { s: INK, w: 1.4 }) + C(182, 234, 5, { s: INK, w: 1.4 });
    s += P('M120 164 L112 98 Q112 90 120 92 L126 96', { s: INK, w: 2.4 });
    /* person */
    var c = INK;
    s += C(152, 58, 13, { f: PAPER, s: c, w: 1.6 });
    s += L(150, 74, 140, 160, { s: c, w: 8, cap: 'round' });
    s += L(142, 160, 214, 160, { s: c, w: 6, cap: 'round' }) + L(214, 160, 214, yb - 3, { s: c, w: 6, cap: 'round' }) + L(214, yb - 3, 230, yb - 3, { s: c, w: 4.5, cap: 'round' });
    s += L(148, 92, 156, 130, { s: c, w: 5, cap: 'round' }) + L(156, 130, 240, 126, { s: c, w: 5, cap: 'round' });
    /* sight line */
    s += AR(162, 56, 316, 78, { c: BLUE, w: 1.2, sz: 7, d: '5 3' });
    var M = function (x, y) { return [44 + 0.88 * x, 14 + 0.88 * y]; }, out = G(s, { t: 'translate(44 14) scale(0.88)' }), p;
    p = M(314, 70); out += LD(p[0], p[1], 300, 22, 'top of screen at\nor below eye level', { a: 'm', dy: 0 });
    p = M(156, 130); out += LD(p[0], p[1], 124, 118, 'elbows about 90°', { a: 'e' });
    p = M(116, 112); out += LD(p[0], p[1], 124, 86, 'back supported', { a: 'e' });
    p = M(157, 200); out += LD(p[0], p[1], 124, 186, 'adjustable height', { a: 'e' });
    p = M(222, yb - 3); out += LD(p[0], p[1], 250, 258, 'feet flat on floor', { a: 's', dy: 0 });
    return out;
  });

  def('aesthetic-elements', 'design', 'The elements of aesthetics', 400, 290, function () {
    var s = '', tiles = ['Line', 'Shape', 'Form', 'Texture', 'Pattern', 'Proportion'];
    tiles.forEach(function (t, i) {
      var x = 14 + (i % 3) * 126, y = 14 + Math.floor(i / 3) * 136;
      s += R(x, y, 120, 128, { f: PAPER, s: LN2, w: 1 }, 10) + VT(x + 60, y + 118, t);
      var cx = x + 60, cy = y + 56;
      if (i === 0) s += P('M' + (x + 14) + ' ' + (cy + 20) + ' C' + (x + 40) + ' ' + (cy - 40) + ' ' + (x + 70) + ' ' + (cy + 40) + ' ' + (x + 106) + ' ' + (cy - 22), { s: INK, w: 2.6 }) + L(x + 14, cy + 34, x + 106, cy + 34, { s: BLUE, w: 1.4 });
      if (i === 1) s += C(cx - 26, cy, 18, { f: BLUEL, s: INK, w: 1.6 }) + R(cx - 2, cy - 18, 34, 34, { f: WARML, s: INK, w: 1.6 }) + PG([[cx + 12, cy - 40], [cx + 30, cy - 22], [cx - 6, cy - 22]], { f: PAPER, s: INK, w: 1.6 });
      if (i === 2) { var I = ISO(cx - 4, cy - 14, 0.9); s += I.box(0, 0, 0, 34, 34, 34, 'n') + I.cylZ(60, -2, 0, 12, 28, 'b'); }
      if (i === 3) { for (var k = 0; k < 5; k++) for (var m = 0; m < 5; m++) s += C(x + 26 + k * 17 + (m % 2) * 8, cy - 32 + m * 16, 3.2, { f: m % 2 ? BLUEM : INK3, s: 'none' }); }
      if (i === 4) { for (var q = 0; q < 4; q++) for (var r = 0; r < 3; r++) s += PG([[x + 22 + q * 22, cy - 30 + r * 24], [x + 33 + q * 22, cy - 18 + r * 24], [x + 22 + q * 22, cy - 6 + r * 24], [x + 11 + q * 22, cy - 18 + r * 24]], { f: (q + r) % 2 ? WARML : BLUEL, s: INK, w: 1 }); }
      if (i === 5) { s += R(x + 14, cy - 30, 92, 57, { f: BLUELL, s: INK, w: 1.6 }) + L(x + 71, cy - 30, x + 71, cy + 27, { s: WARM, w: 1.4 }) + T(cx, cy + 44, '1 : 1.618', { a: 'm', sz: 11, c: INK3 }); }
    });
    return s;
  });

  def('colour-wheel', 'design', 'Colour wheel: primary, secondary, complementary and harmonious colours', 400, 300, function () {
    var s = '', cx = 146, cy = 148, r1 = 46, r2 = 112;
    var cols = ['#f2d21b', '#f6b21b', '#ef8a1c', '#e8541f', '#d62f2a', '#b8306f', '#7d3a98', '#4b4aa8', '#2a63b8', '#1f8fa8', '#2e9e57', '#9cc43a'];
    var names = ['yellow', '', 'orange', '', 'red', '', 'violet', '', 'blue', '', 'green', ''];
    cols.forEach(function (c, i) {
      var a0 = (-105 + i * 30) * Math.PI / 180, a1 = a0 + Math.PI / 6;
      var p = function (r, a) { return n(cx + r * Math.cos(a)) + ' ' + n(cy + r * Math.sin(a)); };
      s += P('M' + p(r1, a0) + ' L' + p(r2, a0) + ' A' + r2 + ' ' + r2 + ' 0 0 1 ' + p(r2, a1) + ' L' + p(r1, a1) + ' A' + r1 + ' ' + r1 + ' 0 0 0 ' + p(r1, a0) + 'Z', { f: c, s: PAPER, w: 1.5 });
      if (i % 4 === 0) { var am = (a0 + a1) / 2; s += T(cx + 80 * Math.cos(am), cy + 80 * Math.sin(am) + 5, 'P', { a: 'm', sz: 13, c: '#fff', b: 800, sans: true }); }
      if (i % 4 === 2) { var am2 = (a0 + a1) / 2; s += T(cx + 80 * Math.cos(am2), cy + 80 * Math.sin(am2) + 5, 'S', { a: 'm', sz: 13, c: '#fff', b: 800, sans: true }); }
      if (names[i]) { var a3 = (a0 + a1) / 2; s += T(cx + 126 * Math.cos(a3), cy + 126 * Math.sin(a3) + 4, names[i], { a: Math.cos(a3) > 0.2 ? 's' : Math.cos(a3) < -0.2 ? 'e' : 'm', sz: 11, c: INK2 }); }
    });
    /* complementary: blue and orange are opposite */
    var aB = (-105 + 8 * 30 + 15) * Math.PI / 180, aO = (-105 + 2 * 30 + 15) * Math.PI / 180;
    s += AR(cx + 40 * Math.cos(aB), cy + 40 * Math.sin(aB), cx + 40 * Math.cos(aO), cy + 40 * Math.sin(aO), { c: INK, w: 1.6, both: true, sz: 8 });
    s += T(292, 40, 'P  primary', { sz: 11.5, c: INK, b: 650 }) + T(292, 58, 'S  secondary', { sz: 11.5, c: INK, b: 650 });
    s += T(292, 110, 'Complementary:\nopposites, strong\ncontrast', { sz: 10.5, c: INK2 });
    s += T(292, 186, 'Harmonious:\nneighbours on\nthe wheel, calm', { sz: 10.5, c: INK2 });
    var a4 = (-105 + 10 * 30) * Math.PI / 180, a5 = (-105 + 12 * 30 + 30) * Math.PI / 180;
    s += P('M' + n(cx + 120 * Math.cos(a4)) + ' ' + n(cy + 120 * Math.sin(a4)) + ' A120 120 0 0 1 ' + n(cx + 120 * Math.cos(a5)) + ' ' + n(cy + 120 * Math.sin(a5)), { s: INK3, w: 1.4, d: '3 3' });
    s += T(200, 296, 'warm colours advance, cool colours recede', { a: 'm', sz: 11, c: INK3 });
    return s;
  });

  def('inclusive-design', 'design', 'Inclusive design: easier controls for more people', 400, 250, function () {
    var s = '';
    s += VT(100, 20, 'Harder to use') + VT(300, 20, 'Inclusive') + L(200, 12, 200, 196, { s: LN, w: 1 });
    /* round knob on a door */
    s += R(20, 36, 70, 110, { f: BLUELL, s: INK, w: 1.4 }) + C(74, 92, 11, { f: PAPER, s: INK, w: 1.8 }) + C(74, 92, 4, { f: BLUEL, s: INK, w: 1 }) + ROT(74, 92, 19, -60, 60, { c: WARM, w: 1.5, sz: 7 });
    s += T(100, 168, 'knob: needs grip\nand a twist', { a: 'm', sz: 11, c: INK2 });
    /* lever handle */
    s += R(220, 36, 70, 110, { f: BLUELL, s: INK, w: 1.4 }) + C(272, 92, 8, { f: PAPER, s: INK, w: 1.8 }) + R(272, 87, 46, 10, { f: PAPER, s: INK, w: 1.8 }, 5) + AR(306, 104, 306, 126, { c: BLUE, w: 1.6, sz: 8 });
    s += T(300, 168, 'lever: press down\nwith a fist or elbow', { a: 'm', sz: 11, c: INK2 });
    /* small vs large switch */
    s += R(132, 50, 54, 72, { f: PAPER, s: INK, w: 1.4 }, 4) + R(152, 78, 14, 16, { f: BLUEL, s: INK, w: 1.2 }, 2);
    s += R(330, 46, 60, 80, { f: PAPER, s: INK, w: 1.4 }, 4) + R(338, 54, 44, 64, { f: WARML, s: INK, w: 1.6 }, 6) + L(346, 86, 374, 86, { s: INK3, w: 1 }) + C(360, 70, 3, { f: INK, s: 'none' });
    s += T(200, 216, 'big targets, contrast, low force, no fine twisting', { a: 'm', sz: 11, c: INK3 });
    return s;
  });

  def('product-safety-features', 'design', 'Designing safety into a product: a kettle', 400, 196, function () {
    var s = '';
    s += P('M120 220 L134 84 Q140 62 170 60 L220 60 Q250 62 256 84 L270 220 Z', { f: BLUELL, s: INK, w: 2 });
    s += P('M134 92 L96 70 L90 76 L126 112', { f: BLUEL, s: INK, w: 1.8 });
    s += P('M256 84 Q312 86 310 140 Q308 196 266 196', { s: INK, w: 10, cap: 'round' }) + P('M256 84 Q312 86 310 140 Q308 196 266 196', { s: WARML, w: 6, cap: 'round' });
    s += R(156, 50, 78, 12, { f: PAPER, s: INK, w: 1.6 }, 4) + R(186, 40, 18, 10, { f: BLUEL, s: INK, w: 1.2 }, 3);
    s += R(104, 220, 182, 16, { f: BLUEL, s: INK, w: 1.8 }, 4) + R(150, 236, 90, 4, { f: INK, s: 'none' });
    s += R(146, 120, 16, 60, { f: PAPER, s: INK, w: 1 }) + R(148, 150, 12, 28, { f: BLUEM, s: 'none' }) + L(146, 136, 152, 136, { s: INK, w: 1 }) + L(146, 164, 152, 164, { s: INK, w: 1 });
    s += R(290, 192, 14, 8, { f: WARM, s: INK, w: 1 });
    var M = function (x, y) { return [52 + 0.74 * x, 4 + 0.74 * y]; }, out = G(s, { t: 'translate(52 4) scale(0.74)' }), p;
    p = M(308, 130); out += LD(p[0], p[1], 290, 70, 'cool-touch\ninsulated handle', { sz: 11 });
    p = M(297, 196); out += LD(p[0], p[1], 290, 168, 'auto switch-off', { sz: 11 });
    p = M(195, 42); out += LD(p[0], p[1], 240, 20, 'locking lid', { sz: 11 });
    p = M(150, 140); out += LD(p[0], p[1], 112, 108, 'min / max\nwater marks', { a: 'e', sz: 11 });
    p = M(140, 236); out += LD(p[0], p[1], 112, 170, 'cordless base:\nno trailing lead', { a: 'e', sz: 11 });
    p = M(98, 72); out += LD(p[0], p[1], 112, 40, 'filter in spout', { a: 'e', sz: 11 });
    return out;
  });

  def('six-rs', 'design', 'The 6Rs of sustainable design', 400, 340, function () {
    var s = '', cx = 200, cy = 170, r = 116, items = [['Reduce', 'less material,\nless energy'], ['Reuse', 'use it again,\nany job'], ['Recycle', 'reprocess the\nmaterial'], ['Repair', 'fix it, do\nnot replace'], ['Refuse', 'say no to\nwasteful items'], ['Rethink', 'design it a\nbetter way']];
    items.forEach(function (it, i) {
      var a = -Math.PI / 2 + i * Math.PI / 3;
      s += ROT(cx, cy, r, (a + 0.43) * 180 / Math.PI, (a + Math.PI / 3 - 0.43) * 180 / Math.PI, { c: BLUE, w: 1.6, sz: 8 });
    });
    items.forEach(function (it, i) {
      var a = -Math.PI / 2 + i * Math.PI / 3, x = cx + r * Math.cos(a), y = cy + r * Math.sin(a);
      s += C(x, y, 46, { f: i === 0 ? WARML : PAPER, s: i === 0 ? WARM : INK, w: 1.5 });
      s += T(x, y - 9, it[0], { a: 'm', sz: 13, c: INK, b: 700, sans: true }) + T(x, y + 7, it[1], { a: 'm', sz: 10, c: INK3 });
    });
    s += T(cx, cy - 2, '6Rs', { a: 'm', sz: 22, c: BLUED, b: 750, sans: true }) + T(cx, cy + 16, 'less waste', { a: 'm', sz: 11, c: INK3 });
    return s;
  });

  def('life-cycle-assessment', 'design', 'Life cycle of a product, cradle to grave', 400, 290, function () {
    var s = '', st = [['Raw materials', 'extract, grow, mine'], ['Processing', 'refine, convert'], ['Manufacture', 'make, assemble'], ['Distribution', 'pack, transport'], ['Use', 'energy, repair'], ['End of life', 'recover, dispose']];
    st.forEach(function (t, i) {
      var x = i < 3 ? 14 + i * 128 : 14 + (5 - i) * 128, y = i < 3 ? 40 : 166;
      s += R(x, y, 116, 52, { f: i === 5 ? WARML : PAPER, s: i === 5 ? WARM : INK, w: 1.4 }, 8);
      s += T(x + 58, y + 22, t[0], { a: 'm', sz: 12, c: INK, b: 650, sans: true }) + T(x + 58, y + 39, t[1], { a: 'm', sz: 10.5, c: INK3 });
    });
    s += AR(130, 66, 142, 66, { c: BLUE, w: 1.8 }) + AR(258, 66, 270, 66, { c: BLUE, w: 1.8 });
    s += L(328, 92, 328, 156, { s: BLUE, w: 1.8 }) + head(328, 150, 328, 166, BLUE, 9);
    s += AR(270, 192, 258, 192, { c: BLUE, w: 1.8 }) + AR(142, 192, 130, 192, { c: BLUE, w: 1.8 });
    s += P('M72 166 L72 124 Q72 116 80 116 L186 116 Q194 116 194 108 L194 100', { s: WARM, w: 1.6, d: '5 3' }) + head(194, 106, 194, 93, WARM, 8);
    s += T(132, 132, 'recycle', { a: 'm', sz: 11, c: WARMD, b: 650 });
    s += P('M110 218 Q110 246 140 246 L200 246 L200 228', { s: WARM, w: 1.6, d: '5 3' }) + head(200, 232, 200, 219, WARM, 8);
    s += T(156, 262, 'reuse or repair', { a: 'm', sz: 11, c: WARMD, b: 650 });
    s += T(16, 236, 'landfill or\nincineration', { sz: 10.5, c: INK3 });
    s += T(200, 20, 'energy in and pollution out at every stage', { a: 'm', sz: 11, c: INK3 });
    s += T(328, 240, 'transport\nbetween stages', { a: 'm', sz: 10.5, c: INK3 });
    return s;
  });

  /* resin identification code: triangle of chasing arrows with number and abbreviation */
  function RIC(x, y, num, ab, k) {
    k = k || 1;
    var s = '', r = 23 * k, pts = [0, 1, 2].map(function (i) { var a = -Math.PI / 2 + i * 2 * Math.PI / 3; return [x + r * Math.cos(a), y + 4 * k + r * Math.sin(a)]; });
    for (var i = 0; i < 3; i++) {
      var p = pts[i], q = pts[(i + 1) % 3], f = function (t) { return [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]; }, a = f(0.13), b = f(0.74), c = f(0.9);
      s += L(a[0], a[1], b[0], b[1], { s: INK, w: 2.6 * k, cap: 'round' }) + head(b[0], b[1], c[0], c[1], INK, 8 * k);
    }
    return s + (num ? T(x, y + 10 * k, num, { a: 'm', sz: 14 * k, c: INK, b: 800, sans: true }) : '') + (ab ? T(x, y + 40 * k, ab, { a: 'm', sz: 11, c: INK, b: 700, sans: true }) : '');
  }
  def('recycling-codes', 'design', 'Resin identification codes for polymers (1 to 7)', 400, 250, function () {
    var s = '', codes = [['1', 'PET'], ['2', 'HDPE'], ['3', 'PVC'], ['4', 'LDPE'], ['5', 'PP'], ['6', 'PS'], ['7', 'OTHER']], use = ['drinks bottles', 'milk bottles', 'pipes', 'carrier bags', 'food tubs', 'foam cups', 'ABS, PLA, mixes'];
    codes.forEach(function (c, i) {
      var x = i < 4 ? 52 + i * 98 : 101 + (i - 4) * 98, y = i < 4 ? 48 : 160;
      s += RIC(x, y, c[0], c[1], 1.1) + T(x, y + 58, use[i], { a: 'm', sz: 10, c: INK3 });
    });
    return s;
  });

  def('recycling-marks', 'design', 'Recycling and environment marks on products', 400, 230, function () {
    var s = '';
    s += RIC(70, 80, '', '', 1.7);
    s += VT(70, 150, 'Mobius loop') + T(70, 168, 'can be recycled;\nwith a % it holds\nrecycled material', { a: 'm', sz: 10.5, c: INK3 });
    var gx = 200, gy = 82, r = 22;
    s += C(gx, gy, 36, { f: BLUED, s: 'none' });
    s += P('M' + (gx - 4) + ' ' + (gy + r) + ' A' + r + ' ' + r + ' 0 0 1 ' + (gx - 4) + ' ' + (gy - r), { s: PAPER, w: 7 }) + head(gx - 14, gy - r, gx + 6, gy - r, PAPER, 14);
    s += P('M' + (gx + 4) + ' ' + (gy - r) + ' A' + r + ' ' + r + ' 0 0 1 ' + (gx + 4) + ' ' + (gy + r), { s: BLUEM, w: 7 }) + head(gx + 14, gy + r, gx - 6, gy + r, BLUEM, 14);
    s += VT(200, 150, 'Green Dot') + T(200, 168, 'maker paid towards\nrecovery; NOT a sign\nit is recyclable', { a: 'm', sz: 10.5, c: INK3 });
    var tx = 322, ty = 46;
    s += C(tx - 8, ty + 6, 7, { f: INK, s: 'none' }) + L(tx - 8, ty + 16, tx - 12, ty + 46, { s: INK, w: 7, cap: 'round' }) + L(tx - 12, ty + 46, tx - 22, ty + 72, { s: INK, w: 6, cap: 'round' }) + L(tx - 12, ty + 46, tx - 2, ty + 72, { s: INK, w: 6, cap: 'round' }) + L(tx - 9, ty + 24, tx + 10, ty + 34, { s: INK, w: 5, cap: 'round' });
    s += PG([[tx + 10, ty + 38], [tx + 34, ty + 38], [tx + 31, ty + 72], [tx + 13, ty + 72]], { f: INK, s: 'none' }) + R(tx + 14, ty + 30, 4, 4, { f: WARM, s: 'none' });
    s += VT(322, 150, 'Tidyman') + T(322, 168, 'put litter in\na bin', { a: 'm', sz: 10.5, c: INK3 });
    return s;
  });

  def('energy-sources', 'design', 'Finite and renewable energy sources', 400, 270, function () {
    var s = '';
    s += VT(100, 20, 'Finite (will run out)') + VT(300, 20, 'Renewable') + L(200, 12, 200, 256, { s: LN, w: 1 });
    function tile(x, y, lab, art) { return art + T(x, y + 50, lab, { a: 'm', sz: 11, c: INK, b: 600 }); }
    s += tile(54, 54, 'coal', PG([[36, 70], [48, 52], [66, 56], [74, 74], [58, 84], [40, 82]], { f: INK, s: INK, w: 1 }) + PG([[56, 60], [66, 56], [70, 66]], { f: INK3, s: 'none' }));
    s += tile(146, 54, 'oil', P('M146 40 C136 56 132 64 132 72 A14 14 0 0 0 160 72 C160 64 156 56 146 40 Z', { f: INK, s: INK, w: 1 }) + P('M140 70 A6 6 0 0 0 146 78', { s: PAPER, w: 2 }));
    s += tile(54, 160, 'gas', P('M54 136 C64 150 70 158 68 170 A14 14 0 0 1 40 170 C38 160 46 154 48 146 C52 154 56 152 54 136 Z', { f: BLUEL, s: INK, w: 1.5 }) + P('M54 160 C58 166 58 172 54 176 C50 172 50 166 54 160 Z', { f: BLUE, s: 'none' }));
    var nuc = C(146, 160, 6, { f: INK, s: 'none' });
    [0, 1, 2].forEach(function (i) {
      var a = -90 + i * 120, r1 = 10, r2 = 26, b0 = (a - 30) * Math.PI / 180, b1 = (a + 30) * Math.PI / 180;
      nuc += P('M' + n(146 + r1 * Math.cos(b0)) + ' ' + n(160 + r1 * Math.sin(b0)) + ' L' + n(146 + r2 * Math.cos(b0)) + ' ' + n(160 + r2 * Math.sin(b0)) + ' A' + r2 + ' ' + r2 + ' 0 0 1 ' + n(146 + r2 * Math.cos(b1)) + ' ' + n(160 + r2 * Math.sin(b1)) + ' L' + n(146 + r1 * Math.cos(b1)) + ' ' + n(160 + r1 * Math.sin(b1)) + ' A' + r1 + ' ' + r1 + ' 0 0 0 ' + n(146 + r1 * Math.cos(b0)) + ' ' + n(160 + r1 * Math.sin(b0)) + 'Z', { f: INK, s: 'none' });
    });
    s += tile(146, 160, 'nuclear', nuc);
    s += tile(256, 54, 'solar', C(254, 46, 9, { f: WARML, s: WARM, w: 1.6 }) + PG([[232, 84], [276, 84], [284, 66], [240, 66]], { f: BLUEL, s: INK, w: 1.4 }) + L(258, 66, 254, 84, { s: INK, w: 0.8 }) + L(236, 75, 280, 75, { s: INK, w: 0.8 }));
    s += tile(346, 54, 'wind', L(346, 46, 346, 88, { s: INK, w: 2.4 }) + [0, 120, 240].map(function (a) { var r = (a - 90) * Math.PI / 180; return L(346, 46, 346 + 22 * Math.cos(r), 46 + 22 * Math.sin(r), { s: INK, w: 3, cap: 'round' }); }).join('') + C(346, 46, 3, { f: PAPER, s: INK, w: 1.2 }));
    s += tile(254, 160, 'hydro', PG([[232, 140], [252, 140], [262, 182], [232, 182]], { f: BLUEL, s: INK, w: 1.4 }) + P('M262 170 Q272 168 280 182', { s: BLUE, w: 2 }) + P('M222 150 L232 150', { s: BLUE, w: 2 }) + C(268, 176, 4, { s: INK, w: 1.2 }));
    s += tile(342, 160, 'tidal, wave', P('M318 166 Q326 156 334 166 T350 166 T366 166', { s: BLUE, w: 2.4 }) + P('M318 178 Q326 168 334 178 T350 178 T366 178', { s: BLUE, w: 2.4 }) + L(342, 140, 342, 158, { s: INK, w: 2 }));
    s += T(300, 244, 'also biomass\nand geothermal', { a: 'm', sz: 10.5, c: INK3 });
    s += T(100, 244, 'burning fossil fuels\nreleases CO₂', { a: 'm', sz: 10.5, c: INK3 });
    return s;
  });

  def('product-analysis', 'design', 'Analysing an existing product: a desk lamp', 400, 250, function () {
    var s = '';
    s += P('M92 252 L100 236 L196 236 L204 252 Z', { f: BLUEL, s: INK, w: 1.8 });
    s += C(148, 230, 7, { f: PAPER, s: INK, w: 1.6 }) + R(176, 240, 14, 6, { f: WARM, s: INK, w: 1 });
    s += L(148, 230, 120, 140, { s: INK, w: 5, cap: 'round' }) + L(156, 228, 128, 142, { s: INK3, w: 1.2 });
    s += P('M138 202 L124 160', { s: BLUE, w: 1.4, d: '2 2' });
    s += C(120, 140, 6, { f: PAPER, s: INK, w: 1.6 }) + L(120, 140, 232, 82, { s: INK, w: 5, cap: 'round' }) + C(232, 82, 6, { f: PAPER, s: INK, w: 1.6 });
    s += P('M228 76 L296 90 L282 136 L226 108 Z', { f: BLUELL, s: INK, w: 1.8 }) + P('M282 136 Q260 140 226 108', { f: WARML, s: INK, w: 1.2 }) + C(262, 116, 8, { f: WARML, s: WARM, w: 1.2 });
    var k = 0.8, tx = 200 - 194 * k, ty = 228 - 252 * k, M = function (x, y) { return [tx + k * x, ty + k * y]; }, out = G(s, { t: 'translate(' + n(tx) + ' ' + n(ty) + ') scale(' + k + ')' }), p;
    p = M(100, 246); out += LD(p[0], p[1], 120, 214, 'heavy cast base:\nlow centre of\ngravity, stable', { a: 'e', sz: 11 });
    p = M(134, 186); out += LD(p[0], p[1], 120, 150, 'spring balances\nthe arm', { a: 'e', sz: 11 });
    p = M(120, 140); out += LD(p[0], p[1], 120, 104, 'friction joints', { a: 'e', sz: 11 });
    p = M(183, 243); out += LD(p[0], p[1], 260, 226, 'rocker switch', { sz: 11 });
    p = M(280, 86); out += LD(p[0], p[1], 262, 40, 'pressed steel shade,\npowder coated', { sz: 11 });
    p = M(268, 122); out += LD(p[0], p[1], 278, 150, 'LED: low energy,\nruns cool', { sz: 11 });
    out += T(14, 20, 'ask: function, user, materials, making, cost, impact', { sz: 10.5, c: INK3 });
    return out;
  });

  def('annotated-sketch', 'design', 'Annotating a design idea, not just labelling it', 400, 270, function () {
    var s = '', I = ISO(176, 150, 1.1);
    s += I.box(0, 0, 0, 60, 70, 8, 'n');
    s += I.poly([[22, 0, 8], [8, 0, 70], [0, 0, 70], [10, 0, 8]], { f: BLUEL, s: INK, w: 1.6 });
    s += I.poly([[22, 70, 8], [8, 70, 70], [0, 70, 70], [10, 70, 8]], { f: BLUEL, s: INK, w: 1.6 });
    s += I.poly([[8, 0, 70], [8, 70, 70], [0, 70, 70], [0, 0, 70]], { f: PAPER, s: INK, w: 1.6 });
    s += I.poly([[22, 0, 8], [22, 70, 8], [8, 70, 70], [8, 0, 70]], { f: BLUELL, s: INK, w: 1.6 });
    s += I.box(48, 0, 8, 6, 70, 10, 'w');
    s += I.ellY(36, 70, 4, 3, { f: '#a9c6ea', s: INK, w: 1 });
    var p = I.pt(54, 35, 18), q = I.pt(15, 35, 40), r = I.pt(36, 70, 4), t = I.pt(60, 0, 4);
    s += LD(p[0], p[1], 236, 236, 'lip 10 mm high stops\nthe phone sliding off', { sz: 11 });
    s += LD(q[0], q[1], 92, 52, '65° back:\nscreen at\neye level', { a: 'e', sz: 11 });
    s += LD(r[0], r[1], 120, 236, 'slot for the\ncharging cable', { a: 'e', sz: 11 });
    s += LD(t[0], t[1], 266, 110, 'birch ply, laser\ncut: quick, cheap\nbatch parts', { sz: 11 });
    s += T(386, 22, 'annotation explains why', { a: 'e', sz: 11, c: INK3 });
    return s;
  });

  def('model-types', 'design', 'Ways of modelling a design', 400, 270, function () {
    var s = '', names = [['Sketch model', 'card, quick'], ['Block model', 'foam, form and feel'], ['Prototype', '3D printed, working'], ['Virtual model', 'CAD, test on screen']];
    names.forEach(function (nm, i) {
      var x = 14 + (i % 2) * 190, y = 14 + Math.floor(i / 2) * 126;
      s += R(x, y, 182, 118, { f: PAPER, s: LN2, w: 1 }, 10) + T(x + 91, y + 96, nm[0], { a: 'm', sz: 12, c: INK, b: 650, sans: true }) + T(x + 91, y + 110, nm[1], { a: 'm', sz: 10.5, c: INK3 });
      var I = ISO(x + 88, y + 34, 0.8);
      if (i === 0) { s += I.poly([[0, 0, 40], [60, 0, 40], [60, 40, 40], [0, 40, 40]], { f: PAPER, s: INK, w: 1.3 }) + I.poly([[0, 40, 0], [60, 40, 0], [60, 40, 40], [0, 40, 40]], { f: BLUELL, s: INK, w: 1.3 }) + I.poly([[60, 0, 0], [60, 40, 0], [60, 40, 40], [60, 0, 40]], { f: BLUEL, s: INK, w: 1.3 }) + I.poly([[60, 0, 40], [60, 40, 40], [72, 40, 52], [72, 0, 52]], { f: WARML, s: INK, w: 1.2 }); }
      if (i === 1) { s += P('M' + (x + 50) + ' ' + (y + 70) + ' Q' + (x + 50) + ' ' + (y + 30) + ' ' + (x + 92) + ' ' + (y + 26) + ' Q' + (x + 134) + ' ' + (y + 24) + ' ' + (x + 136) + ' ' + (y + 54) + ' Q' + (x + 136) + ' ' + (y + 74) + ' ' + (x + 92) + ' ' + (y + 76) + ' Z', { f: BLUEL, s: INK, w: 1.5 }); for (var k = 0; k < 9; k++) s += C(x + 62 + (k * 23) % 64, y + 40 + (k * 13) % 30, 1.2, { f: INK3, s: 'none' }); }
      if (i === 2) { for (var j = 0; j < 9; j++) s += R(x + 60 - j * 0.6, y + 74 - j * 6, 64 + j * 1.2, 6, { f: j % 2 ? BLUELL : BLUEL, s: INK, w: 0.8 }); s += R(x + 84, y + 14, 16, 10, { f: INK, s: 'none' }) + PG([[x + 88, y + 24], [x + 96, y + 24], [x + 92, y + 30]], { f: WARM, s: 'none' }); }
      if (i === 3) { s += I.box(0, 0, 0, 60, 40, 40, 'none', { s: BLUE, w: 1 }) + I.line([0, 40, 0], [0, 0, 0], { s: BLUE, w: 0.8, d: '3 2' }) + I.line([0, 0, 0], [60, 0, 0], { s: BLUE, w: 0.8, d: '3 2' }) + I.line([0, 0, 0], [0, 0, 40], { s: BLUE, w: 0.8, d: '3 2' }); var o = I.pt(0, 60, 0); s += AR(o[0] + 6, o[1] - 2, o[0] - 14, o[1] + 10, { c: WARM, w: 1.2, sz: 6 }) + AR(o[0] + 6, o[1] - 2, o[0] + 6, o[1] - 22, { c: WARM, w: 1.2, sz: 6 }); }
    });
    return s;
  });

  def('gantt-chart', 'design', 'A Gantt chart for planning the making (example plan)', 400, 268, function () {
    var s = '', tasks = [['Mark out parts', 0, 1], ['Cut and shape', 1, 2], ['Joints', 2, 2], ['Electronics', 2, 3], ['Assemble', 4, 1], ['Finish', 5, 1], ['Test, evaluate', 5, 1]], x0 = 120, cw = 42, y0 = 40, rh = 26, i;
    for (i = 0; i < 6; i++) { s += R(x0 + i * cw, y0 - 22, cw, 22, { f: BLUEL, s: INK, w: 0.8 }) + T(x0 + i * cw + cw / 2, y0 - 7, 'wk ' + (i + 1), { a: 'm', sz: 10.5, c: INK, b: 600 }); }
    tasks.forEach(function (t, k) {
      var y = y0 + k * rh;
      s += R(14, y, x0 - 14 + 6 * cw, rh, { f: k % 2 ? PAPER : PAPER2, s: LN, w: 0.6 });
      s += T(20, y + 17, t[0], { sz: 11, c: INK });
      s += R(x0 + t[1] * cw + 3, y + 6, t[2] * cw - 6, rh - 12, { f: k === 3 ? WARM : BLUE, s: 'none' }, 4);
    });
    for (i = 0; i <= 6; i++) s += L(x0 + i * cw, y0 - 22, x0 + i * cw, y0 + tasks.length * rh, { s: LN2, w: 0.7 });
    var ye = y0 + tasks.length * rh;
    s += T(14, ye + 22, 'overlapping bars: tasks done in parallel', { sz: 10.5, c: INK3 }) + T(14, ye + 37, 'orange: longest task, so start it early', { sz: 10.5, c: WARMD });
    return s;
  });

  /* flowchart symbols */
  function FTERM(x, y, w, t) { return R(x - w / 2, y - 14, w, 28, { f: BLUEL, s: INK, w: 1.4 }, 14) + T(x, y + 4, t, { a: 'm', sz: 11, c: INK, b: 600, sans: true }); }
  function FPROC(x, y, w, t) { return R(x - w / 2, y - 14, w, 28, { f: PAPER, s: INK, w: 1.4 }) + T(x, y + 4, t, { a: 'm', sz: 11, c: INK, b: 600, sans: true }); }
  function FDEC(x, y, w, h, t) { return PG([[x, y - h / 2], [x + w / 2, y], [x, y + h / 2], [x - w / 2, y]], { f: WARML, s: WARM, w: 1.5 }) + T(x, y + 4, t, { a: 'm', sz: 11, c: INK, b: 600, sans: true }); }
  function FIO(x, y, w, t) { return PG([[x - w / 2 + 8, y - 14], [x + w / 2 + 8, y - 14], [x + w / 2 - 8, y + 14], [x - w / 2 - 8, y + 14]], { f: BLUELL, s: INK, w: 1.4 }) + T(x, y + 4, t, { a: 'm', sz: 11, c: INK, b: 600, sans: true }); }

  def('production-flowchart', 'design', 'Flowchart for making a part, with a quality check', 400, 360, function () {
    var s = '', x = 150;
    s += FTERM(x, 24, 90, 'Start') + AR(x, 38, x, 56, { w: 1.4, sz: 7 });
    s += FIO(x, 70, 130, 'Collect acrylic') + AR(x, 84, x, 102, { w: 1.4, sz: 7 });
    s += FPROC(x, 116, 150, 'Mark out and cut') + AR(x, 130, x, 150, { w: 1.4, sz: 7 });
    s += FPROC(x, 164, 150, 'File and polish edges') + AR(x, 178, x, 196, { w: 1.4, sz: 7 });
    s += FDEC(x, 226, 150, 58, 'To size?') + AR(x, 255, x, 276, { w: 1.4, sz: 7 }) + T(x + 8, 270, 'yes', { sz: 11, c: INK, b: 650 });
    s += P('M' + (x + 75) + ' 226 L' + (x + 110) + ' 226 L' + (x + 110) + ' 164 L' + (x + 75) + ' 164', { s: INK, w: 1.4 }) + head(x + 90, 164, x + 75, 164, INK, 7);
    s += T(x + 82, 220, 'no', { sz: 11, c: INK, b: 650 }) + T(x + 114, 196, 'rework', { sz: 10.5, c: INK3 });
    s += FPROC(x, 290, 150, 'Line bend to shape') + AR(x, 304, x, 322, { w: 1.4, sz: 7 });
    s += FTERM(x, 336, 90, 'Stop');
    /* key */
    var kx = 300;
    s += VT(kx + 40, 40, 'Symbols');
    s += R(kx + 8, 54, 64, 22, { f: BLUEL, s: INK, w: 1.2 }, 11) + T(kx + 40, 92, 'start / stop', { a: 'm', sz: 10.5 });
    s += R(kx + 8, 104, 64, 22, { f: PAPER, s: INK, w: 1.2 }) + T(kx + 40, 142, 'process', { a: 'm', sz: 10.5 });
    s += PG([[kx + 40, 152], [kx + 72, 166], [kx + 40, 180], [kx + 8, 166]], { f: WARML, s: WARM, w: 1.2 }) + T(kx + 40, 196, 'decision', { a: 'm', sz: 10.5 });
    s += PG([[kx + 14, 208], [kx + 76, 208], [kx + 66, 230], [kx + 4, 230]], { f: BLUELL, s: INK, w: 1.2 }) + T(kx + 40, 246, 'input / output', { a: 'm', sz: 10.5 });
    return s;
  });

  def('evaluation-radar', 'design', 'Evaluating a prototype against its specification (example scores)', 400, 300, function () {
    var s = '', cx = 200, cy = 148, R0 = 100, crit = ['Function', 'Aesthetics', 'Ergonomics', 'Safety', 'Cost', 'Environment'], score = [4, 3, 5, 5, 2, 3], i;
    function pt(i, v) { var a = -Math.PI / 2 + i * Math.PI / 3; return [cx + R0 * v / 5 * Math.cos(a), cy + R0 * v / 5 * Math.sin(a)]; }
    for (var lv = 1; lv <= 5; lv++) s += PG(crit.map(function (c, k) { return pt(k, lv); }), { f: 'none', s: lv === 5 ? INK3 : LN, w: lv === 5 ? 1 : 0.8 });
    for (i = 0; i < 6; i++) { var e = pt(i, 5); s += L(cx, cy, e[0], e[1], { s: LN, w: 0.8 }); var tp = pt(i, 5.9); s += T(tp[0], tp[1] + 4 + (i === 3 ? 6 : 0), crit[i], { a: Math.abs(tp[0] - cx) < 5 ? 'm' : tp[0] > cx ? 's' : 'e', sz: 11.5, c: INK, b: 600, sans: true }); }
    s += PG(score.map(function (v, k) { return pt(k, v); }), { f: BLUE, fo: 0.18, s: BLUE, w: 2 });
    score.forEach(function (v, k) { var p = pt(k, v); s += C(p[0], p[1], 3.5, { f: k === 4 ? WARM : BLUE, s: 'none' }); });
    var c4 = pt(4, 2);
    s += LD(c4[0], c4[1], 20, 262, 'weakest: cost. Propose\na cheaper material.', { a: 's', c: WARMD, sz: 11 });
    s += T(386, 292, 'scores 1 to 5 from tests and users', { a: 'e', sz: 10.5, c: INK3 });
    return s;
  });

  /* =====================================================================================================
     STRUCTURES AND MECHANISMS
     Colour code: blue = effort, input and motion; orange = load and output.
     ===================================================================================================== */
  def('structure-types', 'structures', 'Shell, frame and mass structures', 400, 230, function () {
    var s = '';
    s += VT(70, 20, 'Shell') + VT(200, 20, 'Frame') + VT(330, 20, 'Mass');
    /* shell: an egg and a drinks can section */
    s += E(52, 96, 26, 36, { f: BLUELL, s: INK, w: 2 }) + P('M100 66 L100 132 Q100 140 108 140 L124 140 Q132 140 132 132 L132 66', { s: INK, w: 2.4 }) + E(116, 66, 16, 5, { f: PAPER, s: INK, w: 1.6 });
    s += T(70, 166, 'thin outer skin\ncarries the load:\negg, can, car body', { a: 'm', sz: 10.5, c: INK3 });
    /* frame: pylon */
    var px = 200, base = 146, top = 40;
    s += L(px - 34, base, px - 8, top, { s: INK, w: 2.2 }) + L(px + 34, base, px + 8, top, { s: INK, w: 2.2 }) + L(px - 8, top, px + 8, top, { s: INK, w: 2.2 });
    for (var i = 0; i < 4; i++) { var y1 = base - i * 26, y2 = base - (i + 1) * 26, w1 = 34 - i * 6.5, w2 = 34 - (i + 1) * 6.5; s += L(px - w1, y1, px + w2, y2, { s: BLUE, w: 1.2 }) + L(px + w1, y1, px - w2, y2, { s: BLUE, w: 1.2 }) + L(px - w2, y2, px + w2, y2, { s: INK, w: 1.2 }); }
    s += L(px - 30, 62, px + 30, 62, { s: INK, w: 2 }) + L(px - 30, 62, px - 30, 70, { s: INK, w: 1 }) + L(px + 30, 62, px + 30, 70, { s: INK, w: 1 });
    s += GROUND(px - 48, base, 96);
    s += T(200, 166, 'members joined\nat nodes: pylon,\nbike frame, crane', { a: 'm', sz: 10.5, c: INK3 });
    /* mass: dam */
    s += P('M300 146 L316 50 L332 50 L370 146 Z', { f: BLUEL, s: INK, w: 2 }) + P('M276 70 L314 70 L314 146 L276 146', { f: '#c9dcf2', s: 'none' }) + P('M276 70 Q290 66 314 70', { s: BLUE, w: 1.4 });
    for (var k = 0; k < 14; k++) s += C(318 + (k * 13) % 44, 70 + (k * 29) % 70, 1.3, { f: INK3, s: 'none' });
    s += GROUND(270, base, 110) + T(292, 108, 'water', { a: 'm', sz: 10.5, c: BLUED });
    s += T(330, 166, 'own weight resists\nthe force: dam,\nwall, pyramid', { a: 'm', sz: 10.5, c: INK3 });
    return s;
  });

  /* a bar with arrows for each kind of force */
  def('forces-five', 'structures', 'The five forces: tension, compression, shear, bending and torsion', 400, 320, function () {
    var s = '', cards = ['Tension', 'Compression', 'Shear', 'Bending', 'Torsion'], sub = ['pulled apart', 'squashed', 'layers slide', 'one face stretched', 'twisted'];
    cards.forEach(function (c, i) {
      var x = i < 3 ? 14 + i * 126 : 77 + (i - 3) * 126, y = i < 3 ? 12 : 164, cx = x + 60, cy = y + 62;
      s += R(x, y, 120, 144, { f: PAPER, s: LN2, w: 1 }, 10) + T(cx, y + 116, c, { a: 'm', sz: 12.5, c: INK, b: 700, sans: true }) + T(cx, y + 132, sub[i], { a: 'm', sz: 10.5, c: INK3 });
      if (i === 0) { s += R(cx - 30, cy - 9, 60, 18, { f: BLUELL, s: INK, w: 1.5 }) + AR(cx - 32, cy, cx - 54, cy, { c: WARM, w: 2.2, sz: 10 }) + AR(cx + 32, cy, cx + 54, cy, { c: WARM, w: 2.2, sz: 10 }); }
      if (i === 1) { s += R(cx - 24, cy - 9, 48, 18, { f: BLUELL, s: INK, w: 1.5 }) + AR(cx - 54, cy, cx - 27, cy, { c: WARM, w: 2.2, sz: 10 }) + AR(cx + 54, cy, cx + 27, cy, { c: WARM, w: 2.2, sz: 10 }); }
      if (i === 2) { s += R(cx - 40, cy - 22, 36, 18, { f: BLUELL, s: INK, w: 1.5 }) + R(cx - 4, cy - 22, 36, 18, { f: BLUELL, s: INK, w: 1.5 }) + R(cx - 22, cy - 4, 36, 18, { f: BLUEL, s: INK, w: 1.5 }); s += AR(cx + 4, cy - 40, cx + 4, cy - 24, { c: WARM, w: 2.2, sz: 9 }) + AR(cx - 4, cy + 38, cx - 4, cy + 16, { c: WARM, w: 2.2, sz: 9 }) + L(cx - 4, cy - 26, cx - 4, cy + 18, { s: WARM, w: 1, d: '3 2' }); }
      if (i === 3) { s += P('M' + (cx - 48) + ' ' + (cy - 8) + ' Q' + cx + ' ' + (cy + 14) + ' ' + (cx + 48) + ' ' + (cy - 8) + ' L' + (cx + 48) + ' ' + (cy + 6) + ' Q' + cx + ' ' + (cy + 28) + ' ' + (cx - 48) + ' ' + (cy + 6) + ' Z', { f: BLUELL, s: INK, w: 1.5 }) + PG([[cx - 48, cy + 6], [cx - 54, cy + 18], [cx - 42, cy + 18]], { f: INK, s: 'none' }) + PG([[cx + 48, cy + 6], [cx + 42, cy + 18], [cx + 54, cy + 18]], { f: INK, s: 'none' }) + AR(cx, cy - 36, cx, cy + 2, { c: WARM, w: 2.2, sz: 10 }); s += T(cx - 11, cy - 6, 'C', { a: 'm', sz: 9, c: BLUED, b: 700 }) + T(cx, cy + 36, 'T', { a: 'm', sz: 9, c: BLUED, b: 700 }); }
      if (i === 4) { s += R(cx - 40, cy - 9, 80, 18, { f: BLUELL, s: INK, w: 1.5 }) + E(cx - 40, cy, 4, 9, { f: BLUEL, s: INK, w: 1.2 }); for (var k = 0; k < 4; k++) s += L(cx - 30 + k * 18, cy - 9, cx - 22 + k * 18, cy + 9, { s: INK3, w: 0.8 }); s += ROT(cx - 41, cy, 16, 220, 140, { c: WARM, w: 2, sz: 9 }) + ROT(cx + 41, cy, 16, -40, 40, { c: WARM, w: 2, sz: 9 }); }
    });
    return s;
  });

  def('static-dynamic-loads', 'structures', 'Static and dynamic loads', 400, 210, function () {
    var s = '';
    s += VT(100, 20, 'Static load') + VT(300, 20, 'Dynamic load') + L(200, 12, 200, 196, { s: LN, w: 1 });
    /* shelf with books */
    s += R(20, 50, 8, 120, { f: BLUEL, s: INK, w: 1.2 }) + R(28, 112, 150, 8, { f: BLUELL, s: INK, w: 1.6 }) + P('M28 120 L28 150 L70 120', { s: INK, w: 2 });
    [[44, 70, 14], [60, 78, 12], [74, 66, 16], [92, 82, 10], [104, 74, 14]].forEach(function (b) { s += R(b[0], b[1], b[2], 112 - b[1], { f: b[0] === 74 ? WARML : PAPER, s: INK, w: 1.2 }); });
    s += AR(140, 64, 140, 108, { c: WARM, w: 2.2, sz: 10 }) + T(146, 80, 'weight\nstays still', { sz: 10.5, c: WARMD });
    s += T(100, 188, 'does not change or move', { a: 'm', sz: 10.5, c: INK3 });
    /* bridge with a moving car */
    s += R(220, 120, 168, 10, { f: BLUELL, s: INK, w: 1.6 }) + R(232, 130, 12, 46, { f: BLUEL, s: INK, w: 1.2 }) + R(364, 130, 12, 46, { f: BLUEL, s: INK, w: 1.2 });
    s += P('M262 120 L266 106 L276 100 L302 100 L312 106 L318 120 Z', { f: WARML, s: INK, w: 1.6 }) + C(274, 120, 6, { f: INK, s: 'none' }) + C(306, 120, 6, { f: INK, s: 'none' });
    s += AR(326, 104, 360, 104, { c: BLUE, w: 2, sz: 9 }) + L(226, 104, 254, 104, { s: BLUE, w: 1, d: '3 3' });
    s += AR(290, 72, 290, 96, { c: WARM, w: 2.2, sz: 10 }) + T(298, 70, 'moves, vibrates,\nchanges', { sz: 10.5, c: WARMD });
    s += T(300, 188, 'wind, traffic, people', { a: 'm', sz: 10.5, c: INK3 });
    return s;
  });

  def('struts-ties', 'structures', 'Struts and ties in a shelf bracket', 400, 250, function () {
    var s = '';
    s += R(40, 30, 16, 200, { f: BLUEL, s: INK, w: 1.4 });
    for (var i = 0; i < 12; i++) s += L(40, 36 + i * 16, 30, 46 + i * 16, { s: INK, w: 0.8 });
    s += L(56, 70, 300, 70, { s: BLUE, w: 6, cap: 'round' }) + L(56, 190, 300, 70, { s: WARM, w: 6, cap: 'round' });
    s += C(56, 70, 5, { f: PAPER, s: INK, w: 1.6 }) + C(56, 190, 5, { f: PAPER, s: INK, w: 1.6 }) + C(300, 70, 5, { f: PAPER, s: INK, w: 1.6 });
    s += L(300, 75, 300, 116, { s: INK, w: 1.4 }) + R(282, 116, 36, 30, { f: WARML, s: INK, w: 1.6 }) + T(300, 136, 'load', { a: 'm', sz: 11, c: WARMD, b: 650 });
    s += AR(300, 152, 300, 182, { c: WARM, w: 2.4, sz: 10 });
    s += T(178, 58, 'TIE: in tension (stretched)', { a: 'm', sz: 11.5, c: BLUED, b: 700 });
    s += T(212, 156, 'STRUT: in compression', { a: 'm', sz: 11.5, c: WARMD, b: 700, r: -26 });
    s += AR(120, 82, 96, 82, { c: BLUE, w: 1.4, sz: 7 }) + AR(236, 82, 260, 82, { c: BLUE, w: 1.4, sz: 7 });
    s += T(200, 238, 'a tie could be a cable; a strut must be stiff', { a: 'm', sz: 10.5, c: INK3 });
    return s;
  });

  def('triangulation', 'structures', 'Triangulation: a triangle cannot change shape', 400, 230, function () {
    var s = '';
    s += VT(70, 20, 'Square frame') + VT(200, 20, 'Racks sideways') + VT(330, 20, 'Triangulated');
    var pin = function (x, y) { return C(x, y, 4, { f: PAPER, s: INK, w: 1.4 }); };
    s += R(30, 60, 80, 80, { s: INK, w: 3 }) + pin(30, 60) + pin(110, 60) + pin(30, 140) + pin(110, 140) + GROUND(16, 144, 108);
    s += PG([[160, 140], [240, 140], [270, 64], [190, 64]], { s: INK, w: 3 }) + pin(160, 140) + pin(240, 140) + pin(190, 64) + pin(270, 64) + GROUND(146, 144, 136);
    s += R(160, 60, 80, 80, { s: INK3, w: 1, d: '4 3' }) + AR(150, 64, 184, 64, { c: WARM, w: 2.4, sz: 10 }) + T(150, 54, 'push', { sz: 11, c: WARMD, b: 650 });
    s += R(290, 60, 80, 80, { s: INK, w: 3 }) + L(290, 140, 370, 60, { s: BLUE, w: 3 }) + pin(290, 60) + pin(370, 60) + pin(290, 140) + pin(370, 140) + GROUND(276, 144, 108);
    s += PG([[290, 60], [306, 60], [290, 76]], { f: BLUEL, s: INK, w: 1 }) + PG([[370, 140], [354, 140], [370, 124]], { f: BLUEL, s: INK, w: 1 });
    s += AR(280, 64, 288, 64, { c: WARM, w: 2.4, sz: 10 });
    s += T(330, 172, 'diagonal brace:\ntwo rigid triangles;\ngussets stiffen\ncorners', { a: 'm', sz: 10.5, c: INK3 });
    s += T(70, 172, 'four pin joints:\nfree to move', { a: 'm', sz: 10.5, c: INK3 });
    s += T(200, 172, 'parallelogram:\nthe frame collapses', { a: 'm', sz: 10.5, c: INK3 });
    return s;
  });

  def('beam-sections', 'structures', 'Beam sections and why they are stiff', 400, 300, function () {
    var s = '', h1 = uid('h');
    s += defs(hatchDef(h1, 45, 5));
    var secs = [['I-section', 'P{x-24},{y-30} h48 v8 h-20 v44 h20 v8 h-48 v-8 h20 v-44 h-20 Z'], ['Box', 'B'], ['Tube', 'O'], ['Channel', 'P{x-20},{y-30} h40 v8 h-32 v44 h32 v8 h-40 Z'], ['Angle', 'P{x-20},{y-30} h8 v52 h32 v8 h-40 Z'], ['T-section', 'P{x-24},{y-30} h48 v8 h-20 v52 h-8 v-52 h-20 Z']];
    secs.forEach(function (sc, i) {
      var x = 44 + (i % 3) * 128 + 20, y = 52 + Math.floor(i / 3) * 104, d = sc[1];
      if (d === 'B') s += P('M' + (x - 22) + ' ' + (y - 30) + ' h44 v60 h-44 Z M' + (x - 15) + ' ' + (y - 23) + ' v46 h30 v-46 Z', { f: 'url(#' + h1 + ')', s: INK, w: 1.6, x: 'fill-rule="evenodd"' });
      else if (d === 'O') s += P('M' + (x - 30) + ' ' + y + ' a30 30 0 1 0 60 0 a30 30 0 1 0 -60 0 Z M' + (x - 23) + ' ' + y + ' a23 23 0 1 1 46 0 a23 23 0 1 1 -46 0 Z', { f: 'url(#' + h1 + ')', s: INK, w: 1.6, x: 'fill-rule="evenodd"' });
      else s += P(d.replace(/\{x([+-]\d+)\}/g, function (m, a) { return n(x + Number(a)); }).replace(/\{y([+-]\d+)\}/g, function (m, a) { return n(y + Number(a)); }).replace(/^P/, 'M'), { f: 'url(#' + h1 + ')', s: INK, w: 1.6 });
      s += T(x, y + 50, sc[0], { a: 'm', sz: 12, c: INK, b: 650, sans: true });
    });
    /* bending beam */
    var y0 = 250;
    s += P('M40 ' + (y0 - 8) + ' Q200 ' + (y0 + 8) + ' 360 ' + (y0 - 8) + ' L360 ' + (y0 + 6) + ' Q200 ' + (y0 + 22) + ' 40 ' + (y0 + 6) + ' Z', { f: BLUELL, s: INK, w: 1.5 });
    s += P('M40 ' + (y0 - 1) + ' Q200 ' + (y0 + 15) + ' 360 ' + (y0 - 1), { s: INK3, w: 0.9, d: '10 3 2 3' });
    s += PG([[40, y0 + 6], [32, y0 + 20], [48, y0 + 20]], { f: INK, s: 'none' }) + PG([[360, y0 + 6], [352, y0 + 20], [368, y0 + 20]], { f: INK, s: 'none' });
    s += AR(200, y0 - 34, 200, y0 - 2, { c: WARM, w: 2.4, sz: 10 });
    s += T(110, y0 - 14, 'top: compression', { a: 'm', sz: 10.5, c: INK2 }) + T(110, y0 + 36, 'bottom: tension', { a: 'm', sz: 10.5, c: INK2 }) + T(300, y0 + 36, 'neutral axis', { a: 'm', sz: 10.5, c: INK3 });
    s += T(300, y0 - 30, 'put material far\nfrom the middle', { a: 'm', sz: 10.5, c: BLUED });
    return s;
  });

  def('stiffening-sheet', 'structures', 'Stiffening sheet material: folding, corrugating and ribbing', 400, 258, function () {
    var s = '';
    function panel(ox, oy, kind) {
      var J = ISO(ox, oy, 1.25), q = '';
      if (kind === 'flat') { q += J.poly([[0, 0, 0], [70, 0, -10], [70, 40, -10], [0, 40, 0]], { f: BLUELL, s: INK, w: 1.4 }); q += J.poly([[0, 40, 0], [70, 40, -10], [70, 40, -12], [0, 40, -2]], { f: BLUEL, s: INK, w: 1 }); }
      if (kind === 'fold') { q += J.poly([[0, 0, 0], [70, 0, 0], [70, 40, 0], [0, 40, 0]], { f: BLUELL, s: INK, w: 1.4 }) + J.poly([[0, 40, 0], [70, 40, 0], [70, 40, -14], [0, 40, -14]], { f: BLUEL, s: INK, w: 1.4 }) + J.poly([[70, 0, 0], [70, 40, 0], [70, 40, -14], [70, 0, -14]], { f: BLUEM, s: INK, w: 1.4 }); }
      if (kind === 'corr') { var top = '', k; for (k = 0; k <= 8; k++) { var y = k * 5, z = (k % 2) ? 6 : 0; top += (k ? ' ' : '') + y + ',' + z; } var pts = top.split(' ').map(function (p) { var a = p.split(','); return [70, +a[0], +a[1]]; }); q += J.poly([[0, 0, 0], [70, 0, 0], [70, 40, 0], [0, 40, 0]], { f: 'none', s: 'none' }); for (k = 0; k < 8; k++) { var y0 = k * 5, y1 = y0 + 5, z0 = (k % 2) ? 6 : 0, z1 = (k % 2) ? 0 : 6; q += J.poly([[0, y0, z0], [70, y0, z0], [70, y1, z1], [0, y1, z1]], { f: k % 2 ? BLUEL : BLUELL, s: INK, w: 1 }); } q += J.poly(pts.concat([[70, 40, -2], [70, 0, -2]]), { f: 'none', s: 'none' }); }
      if (kind === 'rib') { q += J.poly([[0, 0, 0], [70, 0, 0], [70, 40, 0], [0, 40, 0]], { f: BLUELL, s: INK, w: 1.4 }); [10, 22, 34].forEach(function (y) { q += J.box(0, y - 2, 0, 70, 4, 6, 'w', { w: 1 }); }); }
      return q;
    }
    s += panel(80, 46, 'flat') + panel(280, 40, 'fold') + panel(80, 156, 'corr') + panel(280, 152, 'rib');
    s += VT(100, 136, 'Flat sheet sags') + VT(300, 136, 'Folded edge (flange)') + VT(100, 248, 'Corrugated') + VT(300, 248, 'Ribs');
    s += AR(120, 30, 120, 58, { c: WARM, w: 2, sz: 9 });
    s += T(200, 20, 'same material, more depth = stiffer', { a: 'm', sz: 11, c: INK3 });
    return s;
  });

  /* ---------- motion ---------- */
  def('motion-types', 'mechanisms', 'The four types of motion', 400, 230, function () {
    var s = '', names = [['Linear', 'one direction, straight'], ['Reciprocating', 'backwards and forwards'], ['Rotary', 'round in a circle'], ['Oscillating', 'swings in an arc']];
    names.forEach(function (nm, i) {
      var x = 14 + (i % 2) * 190, y = 12 + Math.floor(i / 2) * 108, cx = x + 91, cy = y + 36;
      s += R(x, y, 182, 100, { f: PAPER, s: LN2, w: 1 }, 10) + T(cx, y + 80, nm[0], { a: 'm', sz: 12.5, c: INK, b: 700, sans: true }) + T(cx, y + 94, nm[1], { a: 'm', sz: 10.5, c: INK3 });
      if (i === 0) s += R(cx - 60, cy - 10, 34, 20, { f: BLUEL, s: INK, w: 1.4 }, 3) + AR(cx - 20, cy, cx + 60, cy, { c: BLUE, w: 2.4, sz: 11 }) + L(cx - 70, cy + 14, cx + 70, cy + 14, { s: INK3, w: 1 });
      if (i === 1) s += R(cx - 20, cy - 10, 40, 20, { f: BLUEL, s: INK, w: 1.4 }, 3) + AR(cx - 66, cy, cx + 66, cy, { c: BLUE, w: 2.4, sz: 11, both: true }) + L(cx - 70, cy + 14, cx + 70, cy + 14, { s: INK3, w: 1 });
      if (i === 2) s += C(cx, cy, 18, { f: BLUELL, s: INK, w: 1.6 }) + C(cx, cy, 3, { f: INK, s: 'none' }) + L(cx, cy, cx + 12, cy - 12, { s: INK, w: 1.4 }) + ROT(cx, cy, 26, -150, 120, { c: BLUE, w: 2.2, sz: 10 });
      if (i === 3) s += PIN(cx, cy - 26, false) + L(cx, cy - 26, cx + 12, cy + 10, { s: INK, w: 1.6 }) + C(cx + 12, cy + 12, 6, { f: BLUEL, s: INK, w: 1.4 }) + P('M' + (cx - 30) + ' ' + (cy + 12) + ' Q' + cx + ' ' + (cy + 30) + ' ' + (cx + 30) + ' ' + (cy + 12), { s: BLUE, w: 2.2 }) + head(cx + 18, cy + 21, cx + 30, cy + 12, BLUE, 10) + head(cx - 18, cy + 21, cx - 30, cy + 12, BLUE, 10);
    });
    return s;
  });

  /* ---------- levers ---------- */
  function leverPanel(x, y, w, kind) {
    /* kind 1: F middle; 2: load middle; 3: effort middle */
    var s = '', by = y + 50, x0 = x + 16, x1 = x + w - 16, fx, lx, ex, eUp;
    if (kind === 1) { fx = x0 + (x1 - x0) * 0.36; lx = x0 + 8; ex = x1 - 6; eUp = false; }
    if (kind === 2) { fx = x0 + 4; lx = x0 + (x1 - x0) * 0.4; ex = x1 - 6; eUp = true; }
    if (kind === 3) { fx = x0 + 4; ex = x0 + (x1 - x0) * 0.4; lx = x1 - 8; eUp = true; }
    s += R(x0, by - 4, x1 - x0, 8, { f: BLUELL, s: INK, w: 1.6 }, 2);
    s += FULCRUM(fx, by + 4, 16);
    s += R(lx - 12, by - 30, 24, 26, { f: WARML, s: INK, w: 1.4 }) + AR(lx, by - 28, lx, by - 8, { c: WARM, w: 2.2, sz: 9 });
    s += eUp ? AR(ex, by + 36, ex, by + 6, { c: BLUE, w: 2.4, sz: 10 }) : AR(ex, by - 36, ex, by - 6, { c: BLUE, w: 2.4, sz: 10 });
    s += T(lx, by - 36, 'L', { a: 'm', sz: 12, c: WARMD, b: 750 }) + T(ex + 9, eUp ? by + 34 : by - 30, 'E', { sz: 12, c: BLUED, b: 750 }) + T(fx - 16, by + 16, 'F', { a: 'm', sz: 12, c: INK, b: 750 });
    return s;
  }
  def('lever-classes', 'mechanisms', 'The three classes of lever', 400, 400, function () {
    var s = '', rows = [['First class', 'fulcrum between\neffort and load', 'see-saw, crowbar, scissors'], ['Second class', 'load between\nfulcrum and effort', 'wheelbarrow, nutcracker, bottle opener'], ['Third class', 'effort between\nfulcrum and load', 'tweezers, fishing rod, arm, tongs']];
    rows.forEach(function (r, i) {
      var y = 10 + i * 130;
      s += R(10, y, 380, 122, { f: PAPER, s: LN2, w: 1 }, 10);
      s += T(22, y + 24, r[0], { sz: 13, c: INK, b: 700, sans: true }) + T(22, y + 42, r[1], { sz: 10.5, c: INK3 });
      s += leverPanel(166, y + 14, 216, i + 1);
      s += T(22, y + 110, 'e.g. ' + r[2], { sz: 10.5, c: INK2 });
    });
    return s;
  });

  def('moments', 'mechanisms', 'The principle of moments (example values)', 400, 230, function () {
    var s = '', by = 110, fx = 250;
    s += R(40, by - 5, 320, 10, { f: BLUELL, s: INK, w: 1.6 }, 2) + FULCRUM(fx, by + 5, 18);
    s += R(48, by - 40, 34, 35, { f: WARML, s: INK, w: 1.4 }) + T(65, by - 18, '100 N', { a: 'm', sz: 10, c: WARMD, b: 700 });
    s += R(326, by - 54, 30, 49, { f: BLUEL, s: INK, w: 1.4 }) + T(341, by - 26, '150 N', { a: 'm', sz: 10, c: BLUED, b: 700, r: -90 });
    s += DIM(65, by + 36, fx, by + 36, '3 m') + DIM(fx, by + 36, 341, by + 36, '2 m');
    s += EXT(65, by + 8, 65, by + 42) + EXT(fx, by + 26, fx, by + 42) + EXT(341, by + 8, 341, by + 42);
    s += ROT(fx, by, 48, 200, 160, { c: WARM, w: 1.8, sz: 9 }) + ROT(fx, by, 48, -20, 20, { c: BLUE, w: 1.8, sz: 9 });
    s += T(200, 186, 'anticlockwise moment = clockwise moment', { a: 'm', sz: 11.5, c: INK, b: 650 });
    s += T(200, 206, '100 N × 3 m = 150 N × 2 m = 300 Nm', { a: 'm', sz: 11.5, c: INK2 });
    s += T(200, 224, 'moment = force × perpendicular distance to fulcrum', { a: 'm', sz: 10.5, c: INK3 });
    s += T(40, 30, 'balanced:', { sz: 11.5, c: INK, b: 650 });
    return s;
  });

  def('linkages', 'mechanisms', 'Linkages: reverse motion, parallel motion, bell crank and treadle', 400, 360, function () {
    var s = '', tiles = ['Reverse motion', 'Parallel motion', 'Bell crank', 'Treadle'], sub = ['output moves the opposite way', 'output moves the same way', 'turns motion through 90°', 'oscillating to rotary'];
    tiles.forEach(function (t, i) {
      var x = 10 + (i % 2) * 194, y = 10 + Math.floor(i / 2) * 170, cx = x + 93, cy = y + 66;
      s += R(x, y, 186, 160, { f: PAPER, s: LN2, w: 1 }, 10) + T(cx, y + 136, t, { a: 'm', sz: 12.5, c: INK, b: 700, sans: true }) + T(cx, y + 151, sub[i], { a: 'm', sz: 10, c: INK3 });
      if (i === 0) {
        s += L(cx, cy - 46, cx, cy + 46, { s: INK, w: 5, cap: 'round' }) + PIN(cx, cy, true) + PIN(cx, cy - 46, false) + PIN(cx, cy + 46, false);
        s += AR(cx - 8, cy - 46, cx - 62, cy - 46, { c: BLUE, w: 2.4, sz: 10 }) + T(cx - 62, cy - 54, 'in', { sz: 11, c: BLUED, b: 700 });
        s += AR(cx + 8, cy + 46, cx + 62, cy + 46, { c: WARM, w: 2.4, sz: 10 }) + T(cx + 44, cy + 38, 'out', { sz: 11, c: WARMD, b: 700 });
      }
      if (i === 1) {
        var xl = cx - 36, xr = cx + 34;
        s += L(xl, cy - 44, xl, cy + 44, { s: INK, w: 5, cap: 'round' }) + L(xr, cy - 44, xr, cy + 44, { s: INK, w: 5, cap: 'round' }) + L(xl, cy - 44, xr, cy - 44, { s: INK, w: 4, cap: 'round' });
        s += PIN(xl, cy, true) + PIN(xr, cy, true) + PIN(xl, cy - 44, false) + PIN(xr, cy - 44, false);
        s += AR(xl - 50, cy - 44, xl - 8, cy - 44, { c: BLUE, w: 2.4, sz: 10 }) + AR(xr + 8, cy - 44, xr + 50, cy - 44, { c: WARM, w: 2.4, sz: 10 });
        s += T(xl - 50, cy - 52, 'in', { sz: 11, c: BLUED, b: 700 }) + T(xr + 30, cy - 52, 'out', { sz: 11, c: WARMD, b: 700 });
      }
      if (i === 2) {
        s += L(cx - 20, cy + 30, cx - 20, cy - 34, { s: INK, w: 5, cap: 'round' }) + L(cx - 20, cy + 30, cx + 44, cy + 30, { s: INK, w: 5, cap: 'round' });
        s += PIN(cx - 20, cy + 30, true) + PIN(cx - 20, cy - 34, false) + PIN(cx + 44, cy + 30, false);
        s += AR(cx - 28, cy - 34, cx - 76, cy - 34, { c: BLUE, w: 2.4, sz: 10 }) + AR(cx + 44, cy + 22, cx + 44, cy - 24, { c: WARM, w: 2.4, sz: 10 });
        s += T(cx - 76, cy - 42, 'in (pull)', { sz: 11, c: BLUED, b: 700 }) + T(cx + 52, cy - 14, 'out', { sz: 11, c: WARMD, b: 700 });
      }
      if (i === 3) {
        var wx = cx + 36, wy = cy - 6;
        s += C(wx, wy, 30, { f: BLUELL, s: INK, w: 1.6 }) + C(wx, wy, 3, { f: INK, s: 'none' }) + L(wx, wy, wx - 18, wy + 14, { s: INK, w: 4, cap: 'round' });
        s += L(wx - 18, wy + 14, cx - 30, cy + 40, { s: INK, w: 4, cap: 'round' }) + L(cx - 70, cy + 40, cx - 30, cy + 40, { s: INK, w: 5, cap: 'round' });
        s += PIN(cx - 70, cy + 40, true) + PIN(cx - 30, cy + 40, false) + PIN(wx - 18, wy + 14, false);
        s += ROT(wx, wy, 40, -150, -40, { c: WARM, w: 2, sz: 9 }) + AR(cx - 46, cy + 10, cx - 46, cy + 32, { c: BLUE, w: 2.2, sz: 9 });
        s += T(cx - 66, cy + 6, 'foot', { sz: 11, c: BLUED, b: 700 });
      }
    });
    return s;
  });

  def('linkage-symbols', 'mechanisms', 'Drawing linkages: fixed and moving pivots', 400, 140, function () {
    var s = '';
    s += PIN(70, 54, true) + T(70, 104, 'fixed pivot', { a: 'm', sz: 11.5, c: INK, b: 650 }) + T(70, 120, 'joined to the frame', { a: 'm', sz: 10.5, c: INK3 });
    s += L(160, 60, 240, 60, { s: INK, w: 4, cap: 'round' }) + PIN(160, 60, false) + PIN(240, 60, false) + T(200, 104, 'link with moving', { a: 'm', sz: 11.5, c: INK, b: 650 }) + T(200, 120, 'pivots at each end', { a: 'm', sz: 10.5, c: INK3 });
    s += AR(300, 60, 370, 60, { c: BLUE, w: 2.4, sz: 10 }) + T(335, 104, 'input / output', { a: 'm', sz: 11.5, c: INK, b: 650 }) + T(335, 120, 'arrows show motion', { a: 'm', sz: 10.5, c: INK3 });
    return s;
  });

  /* ---------- cams ---------- */
  /* cam outlines about the camshaft (cx, cy), nose / largest radius at the top where the follower sits; k scales */
  function camPath(cx, cy, kind, k) {
    k = k || 1;
    var d = '', i;
    if (kind === 'pear') {
      var R1 = 22 * k, rn = 7 * k, c2 = [cx, cy - 33 * k], t = tangents([cx, cy], R1, c2, rn, false);
      var A = t[0][0][0] < cx ? t[0] : t[1], B = t[0][0][0] < cx ? t[1] : t[0];
      return 'M' + n(A[0][0]) + ' ' + n(A[0][1]) + ' L' + n(A[1][0]) + ' ' + n(A[1][1]) + ' A' + n(rn) + ' ' + n(rn) + ' 0 0 1 ' + n(B[1][0]) + ' ' + n(B[1][1]) +
        ' L' + n(B[0][0]) + ' ' + n(B[0][1]) + ' A' + n(R1) + ' ' + n(R1) + ' 0 1 1 ' + n(A[0][0]) + ' ' + n(A[0][1]) + 'Z';
    }
    if (kind === 'eccentric') return 'M' + n(cx - 26 * k) + ' ' + n(cy - 9 * k) + ' a' + n(26 * k) + ' ' + n(26 * k) + ' 0 1 0 ' + n(52 * k) + ' 0 a' + n(26 * k) + ' ' + n(26 * k) + ' 0 1 0 ' + n(-52 * k) + ' 0Z';
    for (i = 0; i <= 90; i++) {
      var deg = i * 4, a = deg * Math.PI / 180, r;
      if (kind === 'heart') { var t2 = deg <= 180 ? deg / 180 : (360 - deg) / 180; r = 12 + 26 * (1 - t2); }
      else { r = 16 + 22 * (i === 90 ? 1 : deg / 360); }
      d += (i ? 'L' : 'M') + n(cx + r * k * Math.sin(a)) + ' ' + n(cy - r * k * Math.cos(a));
    }
    return d + (kind === 'snail' ? 'L' + n(cx) + ' ' + n(cy - 16 * k) : '') + 'Z';
  }
  /* top of the cam (where the follower rests) above the camshaft, in units before scaling */
  function camTop(kind) { return kind === 'pear' ? 40 : kind === 'eccentric' ? 35 : 38; }
  /* follower lift as a fraction of the full lift, against cam rotation in degrees, starting from the lowest point */
  function camLift(kind, deg) {
    if (kind === 'pear') { if (deg <= 180) return 0; var t = deg <= 270 ? (deg - 180) / 90 : (360 - deg) / 90; return 0.5 - 0.5 * Math.cos(t * Math.PI); }
    if (kind === 'eccentric') return 0.5 - 0.5 * Math.cos(deg * Math.PI / 180);
    if (kind === 'heart') return deg <= 180 ? deg / 180 : (360 - deg) / 180;
    return deg / 360;
  }
  def('cam-follower', 'mechanisms', 'Cam and follower: rotary motion to reciprocating', 400, 290, function () {
    var s = '', cx = 140, cy = 196, k = 2, top = cy - camTop('pear') * k;
    s += P(camPath(cx, cy, 'pear', k), { f: BLUELL, s: INK, w: 2 });
    s += C(cx, cy, 6, { f: PAPER, s: INK, w: 1.6 }) + C(cx, cy, 1.6, { f: INK, s: 'none' });
    s += R(cx - 6, top - 96, 12, 92, { f: WARML, s: INK, w: 1.6 }) + R(cx - 16, top - 5, 32, 5, { f: WARML, s: INK, w: 1.4 });
    s += R(cx - 20, top - 80, 8, 40, { f: BLUEL, s: INK, w: 1.2 }) + R(cx + 12, top - 80, 8, 40, { f: BLUEL, s: INK, w: 1.2 });
    s += AR(cx + 34, top - 52, cx + 34, top - 92, { c: WARM, w: 2.2, sz: 9, both: true });
    s += ROT(cx, cy, 64, 120, 210, { c: BLUE, w: 2.2, sz: 10 }) + T(52, 270, 'cam turns', { a: 'm', sz: 10.5, c: BLUED });
    s += LD(cx + 6, top - 88, 226, 24, 'follower', { sz: 11.5 });
    s += LD(cx + 20, top - 60, 226, 58, 'guide', { sz: 11.5 });
    s += LD(cx + 14, top - 3, 226, 104, 'flat follower', { sz: 11.5 });
    s += LD(cx + 9, top + 10, 236, 150, 'nose: rise and fall', { sz: 11.5 });
    s += LD(cx + 4, cy + 4, 236, 196, 'camshaft', { sz: 11.5 });
    s += LD(cx + 30, cy + 32, 236, 246, 'base circle: dwell', { sz: 11.5 });
    s += T(cx - 26, top - 92, 'up and down', { a: 'e', sz: 10.5, c: WARMD });
    return s;
  });

  def('cam-profiles', 'mechanisms', 'Cam shapes, followers and displacement graphs', 400, 420, function () {
    var s = '', kinds = [['pear', 'Pear', 'dwell, then rise and fall', 'flat'], ['eccentric', 'Eccentric (circular)', 'smooth rise and fall', 'roller'], ['heart', 'Heart', 'steady rise and fall', 'knife'], ['snail', 'Snail (drop)', 'slow rise, sudden drop', 'knife']];
    kinds.forEach(function (kd, i) {
      var x = 10 + (i % 2) * 194, y = 10 + Math.floor(i / 2) * 204, cx = x + 46, cy = y + 96, k = 1.05, tp = cy - camTop(kd[0]) * k;
      s += R(x, y, 186, 196, { f: PAPER, s: LN2, w: 1 }, 10) + T(x + 93, y + 172, kd[1], { a: 'm', sz: 12, c: INK, b: 700, sans: true }) + T(x + 93, y + 187, kd[2], { a: 'm', sz: 10, c: INK3 });
      s += P(camPath(cx, cy, kd[0], k), { f: BLUELL, s: INK, w: 1.6 }) + C(cx, cy, 2.6, { f: INK, s: 'none' });
      if (kd[3] === 'roller') s += C(cx, tp - 6, 6, { f: WARML, s: INK, w: 1.4 }) + L(cx, tp - 12, cx, tp - 50, { s: INK, w: 3 });
      else if (kd[3] === 'flat') s += R(cx - 13, tp - 4, 26, 4, { f: WARML, s: INK, w: 1.2 }) + L(cx, tp - 4, cx, tp - 50, { s: INK, w: 3 });
      else s += PG([[cx, tp], [cx - 5, tp - 10], [cx + 5, tp - 10]], { f: WARML, s: INK, w: 1.2 }) + L(cx, tp - 10, cx, tp - 50, { s: INK, w: 3 });
      s += T(cx + 8, tp - 38, kd[3] + ' follower', { sz: 9.5, c: WARMD });
      s += ROT(cx, cy, 34 * k + 8, 120, 200, { c: BLUE, w: 1.4, sz: 7 });
      var gx = x + 100, gy = y + 140, gw = 76, gh = 52, d = '';
      s += L(gx, gy, gx + gw, gy, { s: INK, w: 1 }) + L(gx, gy, gx, gy - gh - 4, { s: INK, w: 1 });
      for (var a = 0; a <= 360; a += 5) d += (a ? 'L' : 'M') + n(gx + gw * a / 360) + ' ' + n(gy - 3 - (gh - 6) * camLift(kd[0], a));
      if (kd[0] === 'snail') d += 'L' + n(gx + gw) + ' ' + n(gy - 3);
      s += P(d, { s: WARM, w: 2 });
      s += T(gx + gw, gy + 12, '360°', { a: 'e', sz: 9, c: INK3 }) + T(gx, gy + 12, '0', { a: 'm', sz: 9, c: INK3 }) + T(gx + 3, gy - gh - 6, 'lift', { sz: 9, c: INK3 });
      s += L(gx + gw / 2, gy, gx + gw / 2, gy + 3, { s: INK, w: 1 }) + T(gx + gw / 2, gy + 12, '180°', { a: 'm', sz: 9, c: INK3 });
    });
    return s;
  });

  def('crank-slider', 'mechanisms', 'Crank and slider: rotary to reciprocating motion', 400, 220, function () {
    var s = '', cx = 90, cy = 110, r = 40, a = -50 * Math.PI / 180, px = cx + r * Math.cos(a), py = cy + r * Math.sin(a), rod = 150;
    var sx = px + Math.sqrt(rod * rod - (py - cy) * (py - cy));
    s += C(cx, cy, r + 10, { f: BLUELL, s: INK, w: 1.6 }) + C(cx, cy, 5, { f: PAPER, s: INK, w: 1.6 });
    s += L(cx, cy, px, py, { s: INK, w: 7, cap: 'round' }) + L(px, py, sx, cy, { s: INK3, w: 6, cap: 'round' }) + L(px, py, sx, cy, { s: PAPER, w: 2, cap: 'round' });
    s += R(sx - 24, cy - 18, 60, 36, { f: WARML, s: INK, w: 1.8 }, 3);
    s += R(sx - 40, cy - 26, 150, 6, { f: BLUEL, s: INK, w: 1.2 }) + R(sx - 40, cy + 20, 150, 6, { f: BLUEL, s: INK, w: 1.2 });
    s += PIN(px, py, false) + PIN(sx, cy, false);
    s += ROT(cx, cy, 64, 150, 260, { c: BLUE, w: 2.2, sz: 10 });
    s += AR(sx - 10, cy + 50, sx + 60, cy + 50, { c: WARM, w: 2.4, sz: 10, both: true });
    s += LD(cx - 30, cy + 30, 30, 194, 'crank (disc turns)', { a: 's', sz: 11 });
    s += LD((px + sx) / 2, (py + cy) / 2 - 2, 170, 40, 'connecting rod', { sz: 11 });
    s += LD(sx + 30, cy - 18, 290, 40, 'slider / piston', { sz: 11 });
    s += T(sx + 25, cy + 72, 'reciprocating', { a: 'm', sz: 10.5, c: WARMD });
    s += T(cx, 18, 'stroke = 2 × crank radius', { a: 'm', sz: 10.5, c: INK3 });
    return s;
  });

  def('rack-pinion', 'mechanisms', 'Rack and pinion: rotary to linear motion', 400, 220, function () {
    var s = '', cx = 200, cy = 92, r = 40, nt = 14, h = 6, p = 2 * Math.PI * r / nt, d = '', i, ry = cy + r;
    s += GEAR(cx, cy, r, nt, { h: h, rot: 90 - 0.25 * 360 / nt, f: BLUELL });
    d = 'M' + n(40) + ' ' + n(ry + 24);
    var x = 40;
    for (i = 0; x < 360; i++) { d += ' L' + n(x) + ' ' + n(ry + h / 2) + ' L' + n(x + p * 0.14) + ' ' + n(ry - h / 2) + ' L' + n(x + p * 0.36) + ' ' + n(ry - h / 2) + ' L' + n(x + p * 0.5) + ' ' + n(ry + h / 2) + ' L' + n(x + p) + ' ' + n(ry + h / 2); x += p; }
    var start = cx - p * 0.75 - p * Math.ceil((cx - 40) / p);
    d = 'M' + n(start) + ' ' + n(ry + 24);
    for (x = start; x < 360; x += p) d += ' L' + n(x) + ' ' + n(ry + h / 2) + ' L' + n(x + p * 0.14) + ' ' + n(ry - h / 2) + ' L' + n(x + p * 0.36) + ' ' + n(ry - h / 2) + ' L' + n(x + p * 0.5) + ' ' + n(ry + h / 2) + ' L' + n(x + p) + ' ' + n(ry + h / 2);
    d += ' L' + n(x) + ' ' + n(ry + 24) + ' Z';
    var clip = uid('rk');
    s += '<clipPath id="' + clip + '"><rect x="30" y="0" width="340" height="220"/></clipPath>' + G(P(d, { f: WARML, s: INK, w: 1.5 }), { x: 'clip-path="url(#' + clip + ')"' });
    s += ROT(cx, cy, 54, 200, 320, { c: BLUE, w: 2.2, sz: 10 });
    s += AR(140, ry + 46, 260, ry + 46, { c: WARM, w: 2.4, sz: 10 });
    s += T(cx, 28, 'pinion turns', { a: 'm', sz: 11, c: BLUED, b: 650 }) + T(cx, ry + 66, 'rack moves in a straight line', { a: 'm', sz: 11, c: WARMD, b: 650 });
    s += T(386, 24, 'e.g. car steering,\npillar drill feed', { a: 'e', sz: 10.5, c: INK3 });
    return s;
  });

  def('screw-thread', 'mechanisms', 'Screw thread: rotary to linear motion, and pitch', 400, 210, function () {
    var s = '', y = 92, x0 = 40, x1 = 300, pch = 20;
    s += R(x0, y - 22, x1 - x0, 44, { f: BLUELL, s: 'none' });
    for (var x = x0; x < x1; x += pch) s += L(x, y + 22, x + pch / 2, y - 22, { s: INK, w: 1.4 }) + L(x + pch / 2, y - 22, x + pch, y + 22, { s: INK3, w: 0.8, d: '2 2' });
    s += L(x0, y - 22, x1, y - 22, { s: INK, w: 1.6 }) + L(x0, y + 22, x1, y + 22, { s: INK, w: 1.6 }) + L(x0, y - 22, x0, y + 22, { s: INK, w: 1.6 });
    s += R(x1, y - 14, 50, 28, { f: BLUEL, s: INK, w: 1.4 }) + L(x1 + 50, y, x1 + 70, y, { s: INK, w: 3 }) + L(x1 + 70, y - 24, x1 + 70, y + 24, { s: INK, w: 4, cap: 'round' });
    s += R(140, y - 34, 40, 68, { f: WARML, s: INK, w: 1.8 }, 3);
    s += ROT(x1 + 70, y, 30, -60, 60, { c: BLUE, w: 2.2, sz: 10 });
    s += AR(170, y + 52, 110, y + 52, { c: WARM, w: 2.4, sz: 10 });
    s += EXT(x0 + 2 * pch + pch / 2, y - 26, x0 + 2 * pch + pch / 2, y - 48) + EXT(x0 + 3 * pch + pch / 2, y - 26, x0 + 3 * pch + pch / 2, y - 48) + DIM(x0 + 2 * pch + pch / 2, y - 42, x0 + 3 * pch + pch / 2, y - 42, '') + T(x0 + 3 * pch, y - 52, 'pitch', { a: 'm', sz: 11, c: INK, b: 650 });
    s += T(160, y + 76, 'nut moves one pitch per turn', { a: 'm', sz: 11, c: WARMD, b: 650 });
    s += T(386, 40, 'handle turns', { a: 'e', sz: 11, c: BLUED, b: 650 });
    s += T(200, 196, 'e.g. vice, G-clamp, car jack, lathe lead screw', { a: 'm', sz: 10.5, c: INK3 });
    return s;
  });

  def('ratchet-pawl', 'mechanisms', 'Ratchet and pawl: turning one way only', 400, 230, function () {
    var s = '', cx = 140, cy = 120, r = 62, nt = 14, d = '', i;
    for (i = 0; i < nt; i++) {
      var a0 = i * 2 * Math.PI / nt, a1 = (i + 1) * 2 * Math.PI / nt;
      d += (i ? ' L' : 'M') + n(cx + (r - 14) * Math.cos(a0)) + ' ' + n(cy + (r - 14) * Math.sin(a0)) + ' L' + n(cx + r * Math.cos(a1 - 0.02)) + ' ' + n(cy + r * Math.sin(a1 - 0.02));
    }
    s += P(d + 'Z', { f: BLUELL, s: INK, w: 1.6 }) + C(cx, cy, 10, { f: PAPER, s: INK, w: 1.6 });
    /* the pawl tip sits against the steep face of a tooth near the top */
    var ta = -2 * Math.PI / nt * 4, tipx = cx + (r - 8) * Math.cos(ta), tipy = cy + (r - 8) * Math.sin(ta), px = 222, py = 40;
    s += P('M' + px + ' ' + (py - 6) + ' L' + n(tipx) + ' ' + n(tipy) + ' L' + px + ' ' + (py + 8) + ' Z', { f: WARML, s: INK, w: 1.6 }) + PIN(px, py, true);
    s += P('M' + (px - 2) + ' ' + (py + 18) + ' l6 6 l-8 4 l8 4 l-8 4 l8 4', { s: INK, w: 1.2 });
    s += ROT(cx, cy, 82, 230, 160, { c: BLUE, w: 2.2, sz: 10 }) + T(40, 40, 'free to turn\nthis way', { a: 'm', sz: 10.5, c: BLUED });
    s += LD(tipx + 6, tipy, 270, 110, 'pawl drops into\nthe teeth: cannot\nturn back', { sz: 11 });
    s += LD(px + 4, py + 30, 270, 70, 'spring', { sz: 11 });
    s += T(140, 216, 'e.g. ratchet spanner, winch, clock', { a: 'm', sz: 10.5, c: INK3 });
    return s;
  });

  /* ---------- gears ---------- */
  function meshPair(c1, r1, n1, c2, r2, n2, h) {
    var p1 = 360 / n1, p2 = 360 / n2, ang = Math.atan2(c2[1] - c1[1], c2[0] - c1[0]) * 180 / Math.PI;
    return GEAR(c1[0], c1[1], r1, n1, { h: h, rot: ang - 0.25 * p1, f: BLUELL }) + GEAR(c2[0], c2[1], r2, n2, { h: h, rot: ang + 180 - 0.75 * p2, f: WARML });
  }
  def('gear-train-simple', 'mechanisms', 'A simple gear train: driver and driven', 400, 260, function () {
    var s = '', k = 2, r1 = 15 * k, r2 = 45 * k, c1 = [84, 124], c2 = [84 + r1 + r2, 124];
    s += meshPair(c1, r1, 15, c2, r2, 45, 6);
    s += ROT(c1[0], c1[1], r1 + 16, 200, 330, { c: BLUE, w: 2.2, sz: 10 }) + ROT(c2[0], c2[1], r2 + 14, 330, 200, { c: WARM, w: 2.2, sz: 10 });
    s += T(c1[0], c1[1] + r1 + 30, 'driver\n15 teeth\n600 rpm', { a: 'm', sz: 11, c: BLUED, b: 650 });
    s += T(c2[0], 18, 'driven: 45 teeth, 200 rpm', { a: 'm', sz: 11, c: WARMD, b: 650 });
    s += T(c2[0] + 70, c2[1] + r2 + 22, 'turns the\nopposite way', { a: 'm', sz: 10.5, c: INK3 });
    s += T(12, 236, 'gear ratio = driven ÷ driver', { sz: 11, c: INK, b: 650 }) + T(12, 252, '= 45 ÷ 15 = 3 : 1', { sz: 11, c: INK2 });
    return s;
  });

  def('idler-gear', 'mechanisms', 'An idler gear makes the driven gear turn the same way', 400, 220, function () {
    var s = '', h = 6, k = 2, rA = 15 * k, rI = 12 * k, rB = 30 * k, cy = 100, cA = [92, cy], cI = [92 + rA + rI, cy], cB = [92 + rA + 2 * rI + rB, cy];
    s += GEAR(cA[0], cA[1], rA, 15, { h: h, rot: -0.25 * 24, f: BLUELL }) + GEAR(cI[0], cI[1], rI, 12, { h: h, rot: 180 - 0.75 * 30, f: PAPER }) + GEAR(cB[0], cB[1], rB, 30, { h: h, rot: 180 - 0.75 * 12, f: WARML });
    s += ROT(cA[0], cA[1], rA + 12, 200, 320, { c: BLUE, w: 2, sz: 9 }) + ROT(cI[0], cI[1], rI + 12, 320, 220, { c: INK3, w: 2, sz: 9 }) + ROT(cB[0], cB[1], rB + 12, 210, 330, { c: WARM, w: 2, sz: 9 });
    s += T(cA[0], 184, 'driver', { a: 'm', sz: 11, c: BLUED, b: 650 }) + T(cI[0], 184, 'idler', { a: 'm', sz: 11, c: INK, b: 650 }) + T(cB[0], 184, 'driven', { a: 'm', sz: 11, c: WARMD, b: 650 });
    s += T(200, 210, 'same direction; the idler does not change the ratio', { a: 'm', sz: 10.5, c: INK3 });
    return s;
  });

  def('gear-train-compound', 'mechanisms', 'A compound gear train (side view)', 400, 290, function () {
    var s = '', k = 1.4, rA = 10 * k, rB = 40 * k, rC = 10 * k, rD = 30 * k, y2 = 140, y1 = y2 - rA - rB, y3 = y2 + rC + rD, xg = 110, xh = 160, tw = 12;
    function gearSide(x, y, r, f) {
      var q = R(x - tw / 2, y - r - 3, tw, 2 * r + 6, { f: f, s: INK, w: 1.4 });
      for (var yy = y - r + 2; yy < y + r; yy += 5) q += L(x - tw / 2, yy, x + tw / 2, yy, { s: INK3, w: 0.6 });
      return q;
    }
    s += L(40, y1, xg + 24, y1, { s: INK, w: 3 }) + L(70, y2, xh + 24, y2, { s: INK, w: 3 }) + L(xh - 24, y3, 230, y3, { s: INK, w: 3 });
    s += R(22, y1 - 12, 26, 24, { f: BLUEL, s: INK, w: 1.4 }, 3) + T(35, y1 - 18, 'motor', { a: 'm', sz: 10.5, c: BLUED });
    s += gearSide(xg, y1, rA, BLUELL) + gearSide(xg, y2, rB, PAPER) + gearSide(xh, y2, rC, PAPER) + gearSide(xh, y3, rD, WARML);
    s += T(xg + 12, y1 - 6, 'A 10', { sz: 11, c: INK, b: 650 }) + T(xg - 12, y2 + rB - 4, 'B 40', { a: 'e', sz: 11, c: INK, b: 650 }) + T(xh + 12, y2 - 18, 'C 10', { sz: 11, c: INK, b: 650 }) + T(xh + 12, y3 + rD - 2, 'D 30', { sz: 11, c: WARMD, b: 650 });
    s += T(230, y3 + 18, 'output', { a: 'e', sz: 10.5, c: WARMD });
    var tx = 238;
    s += T(tx, 40, 'A drives B:', { sz: 11, c: INK, b: 650 }) + T(tx, 56, '40 ÷ 10 = 4 : 1', { sz: 11, c: INK2 });
    s += T(tx, 82, 'C is fixed to B’s', { sz: 11, c: INK, b: 650 }) + T(tx, 98, 'shaft and drives D:', { sz: 11, c: INK, b: 650 }) + T(tx, 114, '30 ÷ 10 = 3 : 1', { sz: 11, c: INK2 });
    s += T(tx, 144, 'overall 4 × 3', { sz: 11.5, c: WARMD, b: 700 }) + T(tx, 160, '= 12 : 1', { sz: 11.5, c: WARMD, b: 700 });
    s += T(tx, 188, '1200 rpm in', { sz: 11, c: BLUED }) + T(tx, 204, '100 rpm out', { sz: 11, c: WARMD });
    return s;
  });

  def('worm-gear', 'mechanisms', 'Worm and wheel: a large reduction through 90°', 400, 250, function () {
    var s = '', cx = 180, cy = 150, r = 66, nt = 30;
    s += GEAR(cx, cy, r, nt, { h: 6, rot: -90 - 0.75 * 12, f: WARML });
    var wy = cy - r - 14, x0 = cx - 70, x1 = cx + 70;
    s += L(30, wy, x0, wy, { s: INK, w: 4 }) + L(x1, wy, 300, wy, { s: INK, w: 4 });
    s += R(x0, wy - 14, x1 - x0, 28, { f: BLUELL, s: INK, w: 1.6 }, 3);
    for (var x = x0 + 4; x < x1 - 4; x += 12) s += L(x, wy + 14, x + 8, wy - 14, { s: INK, w: 1.3 });
    s += ROT(48, wy, 16, -120, 120, { c: BLUE, w: 2, sz: 9 }) + T(48, wy - 26, 'worm (input)', { a: 'm', sz: 11, c: BLUED, b: 650 });
    s += ROT(cx, cy, r + 18, 40, 140, { c: WARM, w: 2, sz: 9 });
    s += T(cx, cy + 36, 'wheel: 30 teeth', { a: 'm', sz: 11, c: WARMD, b: 650 });
    s += T(386, 120, 'single-start\nworm acts as\n1 tooth', { a: 'e', sz: 10.5, c: INK2 }) + T(386, 184, 'ratio 30 ÷ 1\n= 30 : 1', { a: 'e', sz: 11, c: WARMD, b: 650 });
    s += T(386, 30, 'the wheel cannot\ndrive the worm', { a: 'e', sz: 10.5, c: INK3 });
    return s;
  });

  def('bevel-gears', 'mechanisms', 'Bevel gears: turning a drive through 90°', 400, 240, function () {
    var s = '', O = [230, 150], u = Math.SQRT1_2, a = 52 * u, b = 96 * u;
    var g1 = [[O[0] - b, O[1] - b], [O[0] - a, O[1] - a], [O[0] - a, O[1] + a], [O[0] - b, O[1] + b]];
    var g2 = [[O[0] - b, O[1] - b], [O[0] + b, O[1] - b], [O[0] + a, O[1] - a], [O[0] - a, O[1] - a]];
    s += L(40, O[1], O[0] - b, O[1], { s: INK, w: 6 }) + L(O[0], 14, O[0], O[1] - b, { s: INK, w: 6 });
    s += PG(g1, { f: BLUELL, s: INK, w: 1.6 }) + PG(g2, { f: WARML, s: INK, w: 1.6 });
    /* teeth across the meshing faces */
    for (var t = 0.08; t < 1; t += 0.14) {
      var p = [g1[0][0] + (g1[1][0] - g1[0][0]) * t, g1[0][1] + (g1[1][1] - g1[0][1]) * t];
      s += L(p[0] - 5, p[1] + 5, p[0] + 5, p[1] - 5, { s: INK, w: 1.1 });
      var q = [g1[3][0] + (g1[2][0] - g1[3][0]) * t, g1[3][1] + (g1[2][1] - g1[3][1]) * t];
      s += L(q[0] - 4, q[1] - 4, q[0] + 4, q[1] + 4, { s: INK3, w: 0.9 });
      var w = [g2[1][0] + (g2[2][0] - g2[1][0]) * t, g2[1][1] + (g2[2][1] - g2[1][1]) * t];
      s += L(w[0] - 4, w[1] - 4, w[0] + 4, w[1] + 4, { s: INK3, w: 0.9 });
    }
    s += L(O[0] - a, O[1], O[0] + 10, O[1], { s: INK3, w: 0.8, d: '6 3 1.5 3' }) + L(O[0], O[1] - a, O[0], O[1] + 10, { s: INK3, w: 0.8, d: '6 3 1.5 3' });
    s += ROT(70, O[1], 16, -120, 120, { c: BLUE, w: 2, sz: 9 }) + T(70, O[1] + 34, 'input shaft', { a: 'm', sz: 11, c: BLUED, b: 650 });
    s += ROT(O[0], 34, 16, 150, 30, { c: WARM, w: 2, sz: 9 }) + T(O[0] + 24, 26, 'output shaft', { sz: 11, c: WARMD, b: 650 });
    s += T(386, 214, 'e.g. hand drill,\ncar differential', { a: 'e', sz: 10.5, c: INK3 });
    s += T(40, 226, 'the cone-shaped gears mesh at 90°', { sz: 10.5, c: INK3 });
    return s;
  });

  /* ---------- belts, chains, pulleys ---------- */
  function tangents(c1, r1, c2, r2, crossed) {
    var dx = c2[0] - c1[0], dy = c2[1] - c1[1], d = Math.sqrt(dx * dx + dy * dy), ux = dx / d, uy = dy / d, out = [];
    [1, -1].forEach(function (sg) {
      var k = crossed ? -(r1 + r2) / d : (r2 - r1) / d, h = Math.sqrt(Math.max(0, 1 - k * k)) * sg;
      var nx = ux * k - uy * h, ny = uy * k + ux * h;
      out.push([[c1[0] - r1 * nx, c1[1] - r1 * ny], crossed ? [c2[0] + r2 * nx, c2[1] + r2 * ny] : [c2[0] - r2 * nx, c2[1] - r2 * ny]]);
    });
    return out;
  }
  function pulley(c, r, f) { return C(c[0], c[1], r, { f: f || BLUELL, s: INK, w: 1.6 }) + C(c[0], c[1], r * 0.3, { f: PAPER, s: INK, w: 1.2 }) + C(c[0], c[1], 2, { f: INK, s: 'none' }); }
  def('belt-drives', 'mechanisms', 'Belt and pulley drives: open and crossed belts', 400, 300, function () {
    var s = '', c1 = [70, 76], r1 = 24, c2 = [230, 76], r2 = 46;
    s += pulley(c1, r1) + pulley(c2, r2, WARML);
    tangents(c1, r1, c2, r2, false).forEach(function (t) { s += L(t[0][0], t[0][1], t[1][0], t[1][1], { s: INK, w: 4 }); });
    s += C(c1[0], c1[1], r1 + 1.5, { s: INK, w: 3 }) + C(c2[0], c2[1], r2 + 1.5, { s: INK, w: 3 });
    s += ROT(c1[0], c1[1], r1 - 8, 200, 330, { c: BLUE, w: 1.8, sz: 7 }) + ROT(c2[0], c2[1], r2 - 12, 200, 330, { c: WARM, w: 1.8, sz: 8 });
    s += T(300, 64, 'open belt:\nsame direction', { sz: 11, c: INK, b: 650 });
    var d1 = [70, 206], d2 = [230, 206];
    s += pulley(d1, r1) + pulley(d2, r2, WARML);
    tangents(d1, r1, d2, r2, true).forEach(function (t) { s += L(t[0][0], t[0][1], t[1][0], t[1][1], { s: INK, w: 4 }); });
    s += C(d1[0], d1[1], r1 + 1.5, { s: INK, w: 3 }) + C(d2[0], d2[1], r2 + 1.5, { s: INK, w: 3 });
    s += ROT(d1[0], d1[1], r1 - 8, 200, 330, { c: BLUE, w: 1.8, sz: 7 }) + ROT(d2[0], d2[1], r2 - 12, 330, 200, { c: WARM, w: 1.8, sz: 8 });
    s += T(300, 190, 'crossed belt:\nreverses\ndirection', { sz: 11, c: INK, b: 650 });
    s += T(70, 128, 'driver', { a: 'm', sz: 10.5, c: BLUED }) + T(230, 140, 'driven', { a: 'm', sz: 10.5, c: WARMD });
    /* V-belt section */
    var vx = 340, vy = 266;
    s += PG([[vx - 30, vy - 16], [vx + 30, vy - 16], [vx + 12, vy + 12], [vx - 12, vy + 12]], { f: BLUEL, s: INK, w: 1.2 }) + PG([[vx - 14, vy - 12], [vx + 14, vy - 12], [vx + 7, vy + 2], [vx - 7, vy + 2]], { f: INK, s: 'none' });
    s += T(vx - 40, vy - 4, 'V-belt wedges\nin the groove', { a: 'e', sz: 10.5, c: INK3 });
    s += T(14, 290, 'VR = driven Ø ÷ driver Ø', { sz: 11, c: INK2 });
    return s;
  });

  def('belt-tensioner', 'mechanisms', 'A jockey pulley keeps a belt tight', 400, 200, function () {
    var s = '', c1 = [70, 100], r1 = 28, c2 = [300, 100], r2 = 40;
    s += pulley(c1, r1) + pulley(c2, r2, WARML);
    var t = tangents(c1, r1, c2, r2, false);
    s += L(t[1][0][0], t[1][0][1], t[1][1][0], t[1][1][1], { s: INK, w: 4 });
    var j = [185, 84];
    s += L(t[0][0][0], t[0][0][1], j[0] - 10, j[1] - 12, { s: INK, w: 4 }) + L(j[0] + 10, j[1] - 12, t[0][1][0], t[0][1][1], { s: INK, w: 4 });
    s += C(c1[0], c1[1], r1 + 1.5, { s: INK, w: 3 }) + C(c2[0], c2[1], r2 + 1.5, { s: INK, w: 3 });
    s += C(j[0], j[1] - 2, 12, { f: BLUEL, s: INK, w: 1.6 }) + C(j[0], j[1] - 2, 2, { f: INK, s: 'none' });
    s += L(j[0], j[1] - 2, j[0], 20, { s: INK, w: 2 }) + P('M' + (j[0] - 6) + ' 28 l12 4 l-12 4 l12 4 l-12 4', { s: INK, w: 1.2 }) + GROUND(j[0] - 14, 20, 28);
    s += AR(j[0] + 24, 42, j[0] + 24, 66, { c: BLUE, w: 2, sz: 9 });
    s += LD(j[0] + 12, j[1] - 4, 250, 40, 'jockey pulley pushes\non the slack side', { sz: 11 });
    s += T(200, 186, 'chains use a sprung jockey wheel in the same way', { a: 'm', sz: 10.5, c: INK3 });
    return s;
  });

  def('chain-sprocket', 'mechanisms', 'Chain and sprockets: a positive drive that cannot slip', 400, 230, function () {
    var s = '', c1 = [96, 110], n1 = 32, c2 = [300, 110], n2 = 14, pl = 7.2, r1 = n1 * pl / (2 * Math.PI), r2 = n2 * pl / (2 * Math.PI);
    s += GEAR(c1[0], c1[1], r1, n1, { h: 6, f: BLUELL, hub: 10 }) + GEAR(c2[0], c2[1], r2, n2, { h: 6, f: WARML, hub: 6 });
    var t = tangents(c1, r1, c2, r2, false);
    t.forEach(function (tt) { s += L(tt[0][0], tt[0][1], tt[1][0], tt[1][1], { s: INK, w: 5, d: '6 1.5' }); });
    s += C(c1[0], c1[1], r1, { s: INK, w: 5, d: '6 1.5', o: 0.9 }) + C(c2[0], c2[1], r2, { s: INK, w: 5, d: '6 1.5', o: 0.9 });
    s += L(c1[0], c1[1], c1[0] + 30, c1[1] + 30, { s: INK, w: 6, cap: 'round' }) + R(c1[0] + 22, c1[1] + 34, 26, 8, { f: INK, s: 'none' }, 2);
    s += ROT(c1[0], c1[1], r1 + 18, 200, 300, { c: BLUE, w: 2.2, sz: 10 }) + ROT(c2[0], c2[1], r2 + 16, 220, 320, { c: WARM, w: 2.2, sz: 10 });
    s += T(c1[0], 210, 'chainring (driver)\n32 teeth', { a: 'm', sz: 11, c: BLUED, b: 650 }) + T(c2[0], 192, 'rear sprocket\n14 teeth', { a: 'm', sz: 11, c: WARMD, b: 650 });
    s += T(200, 22, 'both sprockets turn the same way', { a: 'm', sz: 10.5, c: INK3 });
    return s;
  });

  def('pulley-systems', 'mechanisms', 'Pulley systems for lifting: fixed, movable and block and tackle', 400, 300, function () {
    var s = '', top = 30;
    function beam(x, w) { return R(x, top - 10, w, 10, { f: BLUEL, s: INK, w: 1.4 }) + hatchBase(x, top - 18, w).replace(/<line/g, '<line opacity="0"'); }
    function wheel(x, y, r) { return C(x, y, r, { f: BLUELL, s: INK, w: 1.5 }) + C(x, y, 2.2, { f: INK, s: 'none' }); }
    function load(x, y, t) { return R(x - 18, y, 36, 28, { f: WARML, s: INK, w: 1.5 }) + T(x, y + 18, t, { a: 'm', sz: 10, c: WARMD, b: 700 }); }
    var rope = { s: INK, w: 1.8 };
    /* fixed */
    var x = 60, py = 62, r = 16;
    s += beam(x - 30, 60) + L(x, top, x, py, { s: INK, w: 2 }) + wheel(x, py, r);
    s += L(x - r, py, x - r, 200, rope) + L(x + r, py, x + r, 176, rope) + P('M' + (x - r) + ' ' + py + ' A' + r + ' ' + r + ' 0 0 1 ' + (x + r) + ' ' + py, rope);
    s += load(x - r, 200, 'load') + AR(x + r, 176, x + r, 212, { c: BLUE, w: 2.4, sz: 10 }) + T(x + r + 6, 200, 'E', { sz: 12, c: BLUED, b: 750 });
    s += VT(x, 262, 'Fixed') + T(x, 278, 'MA 1: changes\ndirection only', { a: 'm', sz: 10, c: INK3 });
    /* single movable */
    x = 190; var my = 170;
    s += beam(x - 40, 80) + L(x - r, top, x - r, my, rope) + L(x + r, my, x + r, 70, rope) + P('M' + (x - r) + ' ' + my + ' A' + r + ' ' + r + ' 0 0 0 ' + (x + r) + ' ' + my, rope) + wheel(x, my, r);
    s += L(x, my, x, 196, { s: INK, w: 2 }) + load(x, 196, 'load') + AR(x + r, 92, x + r, 56, { c: BLUE, w: 2.4, sz: 10 }) + T(x + r + 6, 80, 'E', { sz: 12, c: BLUED, b: 750 });
    s += VT(x, 262, 'Movable') + T(x, 278, 'MA 2: two ropes\nhold the load', { a: 'm', sz: 10, c: INK3 });
    /* block and tackle: two top, two bottom pulleys, four supporting ropes */
    var rr = 10, ty = 56, by = 168;
    s += beam(268, 96) + L(280, top, 280, ty - 14, { s: INK, w: 1.6 }) + R(276, ty - 16, 78, 6, { f: BLUEL, s: INK, w: 1 });
    s += L(300, ty - 10, 300, ty, { s: INK, w: 1.6 }) + L(340, ty - 10, 340, ty, { s: INK, w: 1.6 });
    s += L(280, ty - 10, 280, by, rope);
    s += L(300, by, 300, ty, rope) + L(320, ty, 320, by, rope) + L(340, by, 340, ty, rope) + L(360, ty, 360, 200, rope);
    s += P('M300 ' + ty + ' A10 10 0 0 1 320 ' + ty, rope) + P('M340 ' + ty + ' A10 10 0 0 1 360 ' + ty, rope);
    s += P('M280 ' + by + ' A10 10 0 0 0 300 ' + by, rope) + P('M320 ' + by + ' A10 10 0 0 0 340 ' + by, rope);
    s += wheel(310, ty, rr) + wheel(350, ty, rr) + wheel(290, by, rr) + wheel(330, by, rr);
    s += R(280, by + 12, 60, 6, { f: BLUEL, s: INK, w: 1 }) + L(310, by + 18, 310, 200, { s: INK, w: 2 }) + load(310, 200, 'load');
    s += AR(360, 196, 360, 232, { c: BLUE, w: 2.4, sz: 10 }) + T(366, 222, 'E', { sz: 12, c: BLUED, b: 750 });
    s += VT(320, 262, 'Block and tackle') + T(320, 278, 'four ropes:\nVR 4', { a: 'm', sz: 10, c: INK3 });
    return s;
  });

  def('friction', 'mechanisms', 'Friction: the force that resists sliding', 400, 210, function () {
    var s = '';
    s += R(30, 116, 200, 10, { f: BLUEL, s: INK, w: 1.4 }) + R(90, 74, 70, 42, { f: BLUELL, s: INK, w: 1.6 });
    s += AR(160, 95, 214, 95, { c: BLUE, w: 2.4, sz: 10 }) + T(190, 86, 'push', { a: 'm', sz: 11, c: BLUED, b: 650 });
    s += AR(90, 112, 40, 112, { c: WARM, w: 2.4, sz: 10 }) + T(56, 104, 'friction', { a: 'm', sz: 11, c: WARMD, b: 650 });
    s += AR(125, 60, 125, 74, { c: INK, w: 1.6, sz: 8 }) + T(125, 54, 'weight', { a: 'm', sz: 10.5, c: INK2 });
    /* magnified surfaces */
    var mx = 260, my = 100, d1 = 'M' + mx + ' ' + my, d2 = 'M' + mx + ' ' + (my + 6), i;
    for (i = 0; i <= 12; i++) { d1 += ' L' + (mx + i * 10) + ' ' + (my + (i % 2 ? 4 : -2) + (i % 3)); d2 += ' L' + (mx + i * 10 + 5) + ' ' + (my + 8 - (i % 2 ? 6 : 0) - (i % 3 === 1 ? 2 : 0)); }
    s += P(d1 + ' L' + (mx + 120) + ' ' + (my - 30) + ' L' + mx + ' ' + (my - 30) + ' Z', { f: BLUELL, s: INK, w: 1.2 }) + P(d2 + ' L' + (mx + 125) + ' ' + (my + 36) + ' L' + mx + ' ' + (my + 36) + ' Z', { f: BLUEL, s: INK, w: 1.2 });
    s += C(mx + 60, my + 3, 46, { s: INK3, w: 1, d: '3 3' });
    s += T(320, 168, 'magnified: rough\nsurfaces interlock', { a: 'm', sz: 10.5, c: INK3 });
    s += T(130, 160, 'friction acts against\nthe direction of motion', { a: 'm', sz: 10.5, c: INK3 });
    s += T(14, 22, 'unwanted: wear, heat, lost energy · useful: brakes, grip', { sz: 10.5, c: INK2 });
    return s;
  });

  def('bearings', 'mechanisms', 'Bearings: a plain bush and a ball bearing', 400, 230, function () {
    var s = '', h1 = uid('h'), h2 = uid('h');
    s += defs(hatchDef(h1, 45, 6) + hatchDef(h2, -45, 4));
    s += VT(100, 20, 'Plain bearing (bush)') + VT(300, 20, 'Ball bearing') + L(200, 12, 200, 216, { s: LN, w: 1 });
    /* plain: section through housing, bronze bush and shaft */
    s += R(40, 50, 120, 30, { f: 'url(#' + h1 + ')', s: INK, w: 1.4 }) + R(40, 130, 120, 30, { f: 'url(#' + h1 + ')', s: INK, w: 1.4 });
    s += R(60, 80, 80, 10, { f: 'url(#' + h2 + ')', s: INK, w: 1.2 }) + R(60, 120, 80, 10, { f: 'url(#' + h2 + ')', s: INK, w: 1.2 });
    s += R(20, 90, 160, 30, { f: BLUELL, s: INK, w: 1.6 }) + L(14, 105, 186, 105, { s: INK, w: 0.8, d: '10 3 2 3' });
    s += LD(140, 85, 100, 190, 'bronze or nylon bush:\nlow friction, replaceable', { a: 'm', dy: 0, sz: 10.5 });
    s += T(100, 44, 'housing', { a: 'm', sz: 10.5, c: INK }) + T(100, 101, 'shaft', { a: 'm', sz: 10.5, c: INK });
    /* ball: front view */
    var cx = 300, cy = 112;
    s += C(cx, cy, 70, { f: BLUEL, s: INK, w: 1.6 }) + C(cx, cy, 54, { f: PAPER, s: INK, w: 1.2 });
    s += C(cx, cy, 38, { f: BLUEL, s: INK, w: 1.2 }) + C(cx, cy, 24, { f: PAPER, s: INK, w: 1.6 });
    for (var i = 0; i < 10; i++) { var a = i * Math.PI / 5; s += C(cx + 46 * Math.cos(a), cy + 46 * Math.sin(a), 8, { f: WARML, s: INK, w: 1.2 }); }
    s += C(cx, cy, 46, { s: INK3, w: 0.8, d: '2 2' });
    s += LD(cx + 62, cy - 30, 380, 52, 'outer race', { a: 'e', dy: -6, sz: 10.5 }) + LD(cx - 30, cy + 10, 244, 206, 'inner race', { a: 'm', dy: 0, sz: 10.5 }) + LD(cx + 46 * Math.cos(0.63), cy + 46 * Math.sin(0.63), 334, 206, 'steel balls roll', { a: 'm', dy: 0, sz: 10.5 });
    return s;
  });

  /* =====================================================================================================
     ELECTRONICS AND CONTROL (symbols follow BS EN 60617 as used in UK schools)
     ===================================================================================================== */
  var W = { s: INK, w: 1.6 };
  function lead(x1, y1, x2, y2) { return L(x1, y1, x2, y2, W); }
  var SYM = {
    cell: function (x, y) { return lead(x - 30, y, x - 4, y) + lead(x + 4, y, x + 30, y) + L(x - 4, y - 13, x - 4, y + 13, { s: INK, w: 1.6 }) + L(x + 4, y - 7, x + 4, y + 7, { s: INK, w: 3.4 }); },
    battery: function (x, y) { return lead(x - 30, y, x - 13, y) + lead(x + 13, y, x + 30, y) + L(x - 13, y - 13, x - 13, y + 13, W) + L(x - 6, y - 7, x - 6, y + 7, { s: INK, w: 3.4 }) + L(x - 2, y, x + 2, y, { s: INK, w: 1, d: '1.5 1.5' }) + L(x + 6, y - 13, x + 6, y + 13, W) + L(x + 13, y - 7, x + 13, y + 7, { s: INK, w: 3.4 }); },
    resistor: function (x, y) { return lead(x - 30, y, x - 15, y) + lead(x + 15, y, x + 30, y) + R(x - 15, y - 6, 30, 12, { f: PAPER, s: INK, w: 1.6 }); },
    varres: function (x, y) { return SYM.resistor(x, y) + AR(x - 15, y + 13, x + 16, y - 13, { c: INK, w: 1.2, sz: 7 }); },
    ldr: function (x, y) { return SYM.resistor(x, y) + C(x, y, 19, { s: INK, w: 1.3 }) + AR(x - 26, y - 26, x - 12, y - 12, { c: INK, w: 1.1, sz: 6 }) + AR(x - 16, y - 30, x - 3, y - 17, { c: INK, w: 1.1, sz: 6 }); },
    thermistor: function (x, y) { return SYM.resistor(x, y) + PL([[x - 22, y + 12], [x - 15, y + 12], [x + 14, y - 12]], { s: INK, w: 1.2 }); },
    diode: function (x, y) { return lead(x - 30, y, x - 8, y) + lead(x + 8, y, x + 30, y) + PG([[x - 8, y - 9], [x - 8, y + 9], [x + 8, y]], { f: PAPER, s: INK, w: 1.6 }) + L(x + 8, y - 9, x + 8, y + 9, W); },
    led: function (x, y) { return SYM.diode(x, y) + AR(x, y - 12, x + 10, y - 22, { c: INK, w: 1.1, sz: 6 }) + AR(x + 7, y - 9, x + 17, y - 19, { c: INK, w: 1.1, sz: 6 }); },
    lamp: function (x, y) { var r = 10, k = r * Math.SQRT1_2; return lead(x - 30, y, x - r, y) + lead(x + r, y, x + 30, y) + C(x, y, r, { f: PAPER, s: INK, w: 1.6 }) + L(x - k, y - k, x + k, y + k, W) + L(x - k, y + k, x + k, y - k, W); },
    sw: function (x, y) { return lead(x - 30, y, x - 12, y) + lead(x + 12, y, x + 30, y) + C(x - 12, y, 2, { f: INK, s: 'none' }) + C(x + 12, y, 2, { f: INK, s: 'none' }) + L(x - 12, y, x + 11, y - 12, W); },
    ptm: function (x, y) { return lead(x - 30, y, x - 12, y) + lead(x + 12, y, x + 30, y) + C(x - 12, y, 2, { f: INK, s: 'none' }) + C(x + 12, y, 2, { f: INK, s: 'none' }) + L(x - 15, y - 7, x + 15, y - 7, W) + L(x, y - 7, x, y - 18, W) + L(x - 6, y - 18, x + 6, y - 18, W); },
    ptb: function (x, y) { return lead(x - 30, y, x - 12, y) + lead(x + 12, y, x + 30, y) + C(x - 12, y, 2, { f: INK, s: 'none' }) + C(x + 12, y, 2, { f: INK, s: 'none' }) + L(x - 15, y + 3, x + 15, y + 3, W) + L(x, y + 3, x, y - 16, W) + L(x - 6, y - 16, x + 6, y - 16, W); },
    buzzer: function (x, y) { return lead(x - 30, y, x - 10, y) + lead(x + 10, y, x + 30, y) + L(x - 10, y, x - 10, y - 4, W) + L(x + 10, y, x + 10, y - 4, W) + P('M' + (x - 13) + ' ' + (y - 4) + ' L' + (x + 13) + ' ' + (y - 4) + ' A13 13 0 0 0 ' + (x - 13) + ' ' + (y - 4) + ' Z', { f: PAPER, s: INK, w: 1.6 }); },
    motor: function (x, y) { return lead(x - 30, y, x - 12, y) + lead(x + 12, y, x + 30, y) + C(x, y, 12, { f: PAPER, s: INK, w: 1.6 }) + T(x, y + 5, 'M', { a: 'm', sz: 13, c: INK, b: 700, sans: true }); },
    npn: function (x, y) { return lead(x - 30, y, x - 7, y) + C(x, y, 17, { f: PAPER, s: INK, w: 1.3 }) + L(x - 7, y - 10, x - 7, y + 10, { s: INK, w: 2.4 }) + L(x - 7, y - 4, x + 7, y - 12, W) + lead(x + 7, y - 12, x + 7, y - 30) + L(x - 7, y + 4, x + 7, y + 12, W) + head(x - 7, y + 4, x + 6, y + 11.5, INK, 7) + lead(x + 7, y + 12, x + 7, y + 30); },
    cap: function (x, y) { return lead(x - 30, y, x - 4, y) + lead(x + 4, y, x + 30, y) + L(x - 4, y - 12, x - 4, y + 12, { s: INK, w: 2 }) + L(x + 4, y - 12, x + 4, y + 12, { s: INK, w: 2 }); },
    fuse: function (x, y) { return lead(x - 30, y, x - 15, y) + lead(x + 15, y, x + 30, y) + R(x - 15, y - 6, 30, 12, { f: PAPER, s: INK, w: 1.6 }) + L(x - 15, y, x + 15, y, { s: INK, w: 1 }); }
  };
  function vsym(name, x, y) { return G(SYM[name](x, y), { t: 'rotate(90 ' + n(x) + ' ' + n(y) + ')' }); }
  function dot(x, y) { return C(x, y, 2.8, { f: INK, s: 'none' }); }

  def('circuit-symbols', 'electronics', 'Circuit symbols', 400, 316, function () {
    var s = '', list = [['cell', 'Cell'], ['battery', 'Battery'], ['resistor', 'Resistor'], ['varres', 'Variable resistor'], ['ldr', 'LDR'], ['thermistor', 'Thermistor'], ['diode', 'Diode'], ['led', 'LED'], ['lamp', 'Lamp'], ['sw', 'Switch (on/off)'], ['ptm', 'Push to make'], ['ptb', 'Push to break'], ['buzzer', 'Buzzer'], ['motor', 'Motor'], ['npn', 'NPN transistor'], ['cap', 'Capacitor']];
    list.forEach(function (it, i) {
      var x = 50 + (i % 4) * 100, y = 34 + Math.floor(i / 4) * 78;
      s += SYM[it[0]](x, y) + T(x, y + 40, it[1], { a: 'm', sz: it[1].length > 14 ? 9.5 : 10.5, c: INK, b: 600 });
      if (it[0] === 'cell') s += T(x - 10, y - 16, '+', { a: 'm', sz: 11, c: INK, b: 700 });
      if (it[0] === 'thermistor') s += T(x + 18, y + 18, '−t°', { sz: 9, c: INK });
      if (it[0] === 'npn') s += T(x - 26, y - 5, 'b', { sz: 9, c: INK3 }) + T(x + 12, y - 22, 'c', { sz: 9, c: INK3 }) + T(x + 12, y + 28, 'e', { sz: 9, c: INK3 });
    });
    return s;
  });

  def('led-circuit', 'electronics', 'A simple LED circuit with a current-limiting resistor', 400, 250, function () {
    var s = '', x0 = 60, x1 = 260, y0 = 50, y1 = 190;
    s += vsym('battery', x0, (y0 + y1) / 2) + lead(x0, y0, x0, (y0 + y1) / 2 - 30) + lead(x0, (y0 + y1) / 2 + 30, x0, y1);
    s += lead(x0, y0, 100, y0) + SYM.sw(130, y0) + lead(160, y0, 180, y0) + SYM.resistor(210, y0) + lead(240, y0, x1, y0);
    s += vsym('led', x1, (y0 + y1) / 2) + lead(x1, y0, x1, (y0 + y1) / 2 - 30) + lead(x1, (y0 + y1) / 2 + 30, x1, y1) + lead(x0, y1, x1, y1);
    s += T(x0 - 22, (y0 + y1) / 2 - 18, '+', { a: 'm', sz: 13, c: INK, b: 700 }) + T(x0 - 40, (y0 + y1) / 2 + 4, '9 V', { a: 'm', sz: 11, c: INK });
    s += T(210, y0 - 16, '390 Ω', { a: 'm', sz: 11, c: INK, b: 650 }) + T(130, y0 - 22, 'switch', { a: 'm', sz: 10.5, c: INK3 });
    s += AR(110, y0 + 20, 150, y0 + 20, { c: BLUE, w: 1.4, sz: 7 }) + T(130, y0 + 34, 'current', { a: 'm', sz: 10.5, c: BLUED });
    /* physical LED */
    var lx = 326, ly = 96;
    s += P('M' + (lx - 14) + ' ' + (ly + 20) + ' L' + (lx - 14) + ' ' + (ly - 6) + ' A14 14 0 0 1 ' + (lx + 14) + ' ' + (ly - 6) + ' L' + (lx + 10) + ' ' + (ly + 20) + ' Z', { f: WARML, s: INK, w: 1.6 });
    s += R(lx - 18, ly + 20, 34, 5, { f: WARMM, s: INK, w: 1.2 }) + L(lx + 16, ly + 18, lx + 16, ly + 27, { s: INK, w: 2 });
    s += L(lx - 6, ly + 25, lx - 6, ly + 92, { s: INK, w: 2 }) + L(lx + 6, ly + 25, lx + 6, ly + 72, { s: INK, w: 2 });
    s += T(lx - 10, ly + 106, 'anode +\nlong leg', { a: 'e', sz: 10, c: INK2 }) + T(lx + 10, ly + 80, 'cathode −\nflat side\nshort leg', { sz: 10, c: INK2 });
    s += T(200, 236, 'R = (9 V − 2 V) ÷ 0.02 A = 350 Ω → use 390 Ω (example)', { a: 'm', sz: 10.5, c: INK3 });
    return s;
  });

  def('potential-divider', 'electronics', 'Potential dividers with an LDR and a thermistor', 400, 270, function () {
    var s = '';
    function divider(x, top, bot, label, note) {
      var q = '', y0 = 40, y1 = 220, ym = 130;
      q += lead(x - 40, y0, x + 70, y0) + lead(x - 40, y1, x + 70, y1);
      q += T(x - 40, y0 - 8, '+9 V', { sz: 11, c: INK, b: 650 }) + T(x - 40, y1 + 16, '0 V', { sz: 11, c: INK, b: 650 });
      q += vsym(top, x, (y0 + ym) / 2) + lead(x, y0, x, (y0 + ym) / 2 - 30) + lead(x, (y0 + ym) / 2 + 30, x, ym);
      q += vsym(bot, x, (ym + y1) / 2) + lead(x, ym, x, (ym + y1) / 2 - 30) + lead(x, (ym + y1) / 2 + 30, x, y1);
      q += dot(x, y0) + dot(x, ym) + dot(x, y1) + lead(x, ym, x + 60, ym) + C(x + 62, ym, 3, { f: PAPER, s: INK, w: 1.4 }) + T(x + 68, ym + 4, 'V out', { sz: 11, c: WARMD, b: 700 });
      q += VT(x + 10, 260, label) + T(x + 70, ym + 24, note, { a: 'm', sz: 10, c: INK3 });
      return q;
    }
    s += divider(70, 'resistor', 'ldr', 'Dark sensor', 'dark: LDR\nresistance\nrises, so\nV out rises');
    s += divider(260, 'thermistor', 'resistor', 'Heat sensor', 'hot: thermistor\nresistance falls,\nso V out rises');
    s += L(200, 20, 200, 250, { s: LN, w: 1 });
    return s;
  });

  def('transistor-switch', 'electronics', 'A transistor switching circuit: a lamp that comes on in the dark', 400, 282, function () {
    var s = '', y0 = 34, y1 = 236, xp = 70, xt = 240, ym = 136;
    s += lead(30, y0, 370, y0) + lead(30, y1, 370, y1) + T(30, y0 - 8, '+9 V', { sz: 11, c: INK, b: 650 }) + T(30, y1 + 16, '0 V', { sz: 11, c: INK, b: 650 });
    s += vsym('varres', xp, 85) + lead(xp, y0, xp, 55) + lead(xp, 115, xp, ym);
    s += vsym('ldr', xp, 186) + lead(xp, ym, xp, 156) + lead(xp, 216, xp, y1);
    s += dot(xp, y0) + dot(xp, ym) + dot(xp, y1);
    s += lead(xp, ym, 120, ym) + SYM.resistor(150, ym) + lead(180, ym, xt - 30, ym);
    s += SYM.npn(xt, ym) + lead(xt + 7, ym + 30, xt + 7, y1) + dot(xt + 7, y1);
    s += vsym('lamp', xt + 7, 76) + lead(xt + 7, y0, xt + 7, 46) + dot(xt + 7, y0);
    s += T(150, ym - 14, '1 kΩ', { a: 'm', sz: 10.5, c: INK }) + T(xp + 24, 78, 'sets the\nswitching\npoint', { sz: 10, c: INK3 }) + T(xp + 24, 190, 'LDR', { sz: 10.5, c: INK, b: 650 });
    s += T(xt + 30, ym + 4, 'transistor:\nsmall base\ncurrent switches\na larger one', { sz: 10, c: INK3 });
    s += T(xt + 26, 80, 'lamp', { sz: 10.5, c: WARMD, b: 650 });
    s += T(200, 274, 'dark → LDR resistance up → base over about 0.7 V → lamp on', { a: 'm', sz: 10, c: INK2 });
    return s;
  });

  def('series-parallel', 'electronics', 'Lamps in series and in parallel', 400, 230, function () {
    var s = '';
    s += VT(100, 20, 'Series') + VT(300, 20, 'Parallel') + L(200, 12, 200, 216, { s: LN, w: 1 });
    /* series loop */
    s += SYM.cell(100, 180) + lead(30, 180, 70, 180) + lead(130, 180, 170, 180) + lead(30, 60, 30, 180) + lead(170, 60, 170, 180);
    s += lead(30, 60, 40, 60) + SYM.lamp(70, 60) + lead(100, 60, 110, 60) + SYM.lamp(140, 60) + lead(170, 60, 170, 60);
    s += T(100, 120, 'one path: one lamp\nout, both go out;\nlamps share the voltage', { a: 'm', sz: 10, c: INK3 });
    /* parallel */
    var xa = 230, xb = 370;
    s += SYM.cell(300, 196) + lead(xa, 196, 270, 196) + lead(330, 196, xb, 196) + lead(xa, 50, xa, 196) + lead(xb, 50, xb, 196);
    s += lead(xa, 50, 270, 50) + SYM.lamp(300, 50) + lead(330, 50, xb, 50);
    s += lead(xa, 110, 270, 110) + SYM.lamp(300, 110) + lead(330, 110, xb, 110) + dot(xa, 110) + dot(xb, 110);
    s += T(300, 146, 'two paths: each lamp\nworks on its own and\ngets the full voltage', { a: 'm', sz: 10, c: INK3 });
    return s;
  });

  def('ohms-law', 'electronics', 'Ohm’s law: V = I × R', 400, 220, function () {
    var s = '', cx = 110, top = 30, b = 180;
    s += PG([[cx, top], [cx + 86, b], [cx - 86, b]], { f: BLUELL, s: INK, w: 2 }) + L(cx - 52, 110, cx + 52, 110, { s: INK, w: 1.6 }) + L(cx, 110, cx, b, { s: INK, w: 1.6 });
    s += T(cx, 92, 'V', { a: 'm', sz: 30, c: BLUED, b: 750, sans: true }) + T(cx - 34, 160, 'I', { a: 'm', sz: 30, c: WARMD, b: 750, sans: true }) + T(cx + 34, 160, 'R', { a: 'm', sz: 30, c: INK, b: 750, sans: true });
    s += T(cx, 206, 'cover the one you want', { a: 'm', sz: 10.5, c: INK3 });
    var tx = 230;
    s += T(tx, 44, 'V  voltage, volts (V)', { sz: 11, c: INK }) + T(tx, 62, 'I  current, amps (A)', { sz: 11, c: INK }) + T(tx, 80, 'R  resistance,', { sz: 11, c: INK }) + T(tx, 96, '   ohms (Ω)', { sz: 11, c: INK });
    s += T(tx, 128, 'V = I × R', { sz: 12, c: INK, b: 700 }) + T(tx, 146, 'I = V ÷ R', { sz: 12, c: INK, b: 700 }) + T(tx, 164, 'R = V ÷ I', { sz: 12, c: INK, b: 700 });
    s += T(tx, 192, 'e.g. 9 V ÷ 450 Ω', { sz: 10.5, c: INK3 }) + T(tx, 207, '= 0.02 A (20 mA)', { sz: 10.5, c: INK3 });
    return s;
  });

  def('resistor-colour-code', 'electronics', 'Reading a four-band resistor', 400, 230, function () {
    var s = '', cols = [['black', '#1b1b1b', 0], ['brown', '#7a4a21', 1], ['red', '#d23a2a', 2], ['orange', '#ef8a1c', 3], ['yellow', '#f2d21b', 4], ['green', '#2e9e57', 5], ['blue', '#2a63b8', 6], ['violet', '#7d3a98', 7], ['grey', '#8c96a3', 8], ['white', '#ffffff', 9]];
    var y = 60;
    s += L(20, y, 90, y, { s: INK3, w: 3 }) + L(310, y, 380, y, { s: INK3, w: 3 });
    s += P('M90 ' + (y - 18) + ' Q90 ' + (y - 24) + ' 108 ' + (y - 24) + ' L292 ' + (y - 24) + ' Q310 ' + (y - 24) + ' 310 ' + (y - 18) + ' L310 ' + (y + 18) + ' Q310 ' + (y + 24) + ' 292 ' + (y + 24) + ' L108 ' + (y + 24) + ' Q90 ' + (y + 24) + ' 90 ' + (y + 18) + ' Z', { f: '#e8d3b0', s: INK, w: 1.6 });
    [[124, '#f2d21b'], [156, '#7d3a98'], [188, '#7a4a21'], [262, '#c9a227']].forEach(function (b) { s += R(b[0], y - 24, 14, 48, { f: b[1], s: INK, w: 0.8 }); });
    s += T(131, y + 42, '4', { a: 'm', sz: 12, c: INK, b: 700 }) + T(163, y + 42, '7', { a: 'm', sz: 12, c: INK, b: 700 }) + T(195, y + 42, '× 10', { a: 'm', sz: 12, c: INK, b: 700 }) + T(269, y + 42, '± 5%', { a: 'm', sz: 12, c: INK, b: 700 });
    s += T(131, y - 32, '1st', { a: 'm', sz: 10, c: INK3 }) + T(163, y - 32, '2nd', { a: 'm', sz: 10, c: INK3 }) + T(206, y - 44, 'multiplier', { a: 'm', sz: 10, c: INK3 }) + T(269, y - 32, 'tolerance', { a: 'm', sz: 10, c: INK3 });
    s += T(200, y + 66, 'yellow violet brown gold = 47 × 10 = 470 Ω ± 5%', { a: 'm', sz: 11, c: INK, b: 650 });
    cols.forEach(function (c, i) {
      var x = 20 + i * 36;
      s += R(x, 168, 32, 22, { f: c[1], s: INK, w: 0.8 }, 3) + T(x + 16, 183, String(c[2]), { a: 'm', sz: 11, c: i < 3 || i === 6 || i === 7 ? '#fff' : INK, b: 700 }) + T(x + 16, 204, c[0], { a: 'm', sz: 9, c: INK3 });
    });
    s += T(20, 160, 'colour code', { sz: 10.5, c: INK3 });
    return s;
  });

  def('breadboard', 'electronics', 'Modelling a circuit on a breadboard', 400, 250, function () {
    var s = '', x0 = 24, y0 = 30, cols = 24, pitch = 14.5, i, j;
    s += R(x0 - 10, y0 - 12, cols * pitch + 14, 186, { f: '#f7f9fc', s: INK, w: 1.4 }, 6);
    /* rails */
    [y0, y0 + 12, y0 + 150, y0 + 162].forEach(function (y, k) { for (i = 0; i < cols; i++) s += R(x0 + i * pitch - 2, y - 2, 4, 4, { f: INK3, s: 'none' }); s += L(x0 - 4, y + (k % 2 ? 7 : -7), x0 + cols * pitch - 8, y + (k % 2 ? 7 : -7), { s: k % 2 ? INK : WARM, w: 1.2 }); });
    s += T(x0 - 13, y0 - 3, '+', { a: 'e', sz: 10, c: WARMD, b: 700 }) + T(x0 - 13, y0 + 23, '−', { a: 'e', sz: 10, c: INK, b: 700 });
    /* main strips: 5 holes per column, top and bottom half */
    for (i = 0; i < cols; i++) for (j = 0; j < 5; j++) { s += R(x0 + i * pitch - 2, y0 + 34 + j * 10 - 2, 4, 4, { f: INK3, s: 'none' }); s += R(x0 + i * pitch - 2, y0 + 92 + j * 10 - 2, 4, 4, { f: INK3, s: 'none' }); }
    s += R(x0 + 6 * pitch - 5, y0 + 28, 10, 52, { f: 'none', s: BLUE, w: 1.6 }, 3);
    s += L(x0 - 4, y0 + 85, x0 + cols * pitch - 8, y0 + 85, { s: LN2, w: 6 });
    /* components: resistor from rail to column 6, LED from col 6 to col 9, wire to - rail */
    var cx = function (i) { return x0 + i * pitch; };
    s += L(cx(3), y0, cx(3), y0 + 34, { s: WARM, w: 2 });
    s += L(cx(3), y0 + 44, cx(6), y0 + 44, { s: INK3, w: 1.4 }) + R(cx(3) + 10, y0 + 40, 24, 8, { f: '#e8d3b0', s: INK, w: 1 }, 3);
    s += L(cx(6), y0 + 54, cx(8), y0 + 54, { s: INK3, w: 1.4 }) + C(cx(7), y0 + 50, 6, { f: WARML, s: INK, w: 1.2 });
    s += L(cx(8), y0 + 64, cx(8), y0 + 12, { s: INK, w: 2 });
    s += LD(cx(6), y0 + 78, 20, 228, 'five holes in a column\nare joined underneath', { a: 's', sz: 10.5 });
    s += LD(cx(16), y0 + 85, 236, 228, 'gap: halves not joined', { a: 's', sz: 10.5 });
    return s;
  });

  def('soldering-joint', 'electronics', 'Soldering a component onto a PCB: good and bad joints', 400, 230, function () {
    var s = '';
    function board(x, y, kind) {
      var q = R(x - 50, y, 100, 12, { f: '#d9e8c9', s: INK, w: 1.2 }) + R(x - 22, y + 12, 44, 4, { f: '#d08a4a', s: INK, w: 1 });
      q += L(x, y - 50, x, y + 30, { s: INK3, w: 2.4 });
      if (kind === 'good') q += P('M' + (x - 20) + ' ' + (y + 16) + ' Q' + (x - 6) + ' ' + (y + 18) + ' ' + (x - 2) + ' ' + (y + 30) + ' L' + (x + 2) + ' ' + (y + 30) + ' Q' + (x + 6) + ' ' + (y + 18) + ' ' + (x + 20) + ' ' + (y + 16) + ' Z', { f: '#c8d0da', s: INK, w: 1.3 });
      if (kind === 'dry') q += C(x, y + 24, 9, { f: '#aeb6c0', s: INK, w: 1.3 }) + L(x - 22, y + 16, x - 10, y + 16, { s: WARM, w: 1.4, d: '2 2' });
      if (kind === 'bridge') q += P('M' + (x - 20) + ' ' + (y + 16) + ' Q' + x + ' ' + (y + 32) + ' ' + (x + 46) + ' ' + (y + 16) + ' Z', { f: '#aeb6c0', s: INK, w: 1.3 }) + R(x + 26, y + 12, 20, 4, { f: '#d08a4a', s: INK, w: 1 });
      return q;
    }
    s += board(70, 100, 'good') + board(200, 100, 'dry') + board(330, 100, 'bridge');
    s += P('M60 30 L100 70 L94 76 L54 36 Z', { f: BLUEL, s: INK, w: 1.2 });
    s += VT(70, 170, 'Good') + T(70, 186, 'shiny cone, wets\npad and lead', { a: 'm', sz: 10, c: INK3 });
    s += VT(200, 170, 'Dry joint') + T(200, 186, 'dull ball, pad\nnot wetted', { a: 'm', sz: 10, c: INK3 });
    s += VT(330, 170, 'Bridge') + T(330, 186, 'solder joins two\npads: short circuit', { a: 'm', sz: 10, c: INK3 });
    s += T(14, 22, 'heat pad and lead together, then feed in solder', { sz: 10.5, c: INK2 });
    s += LD(80, 112, 130, 50, 'copper pad', { sz: 10 }) + LD(70, 70, 40, 50, 'lead', { sz: 10, a: 'e' });
    return s;
  });

  def('system-diagram', 'electronics', 'A system: input, process, output and feedback', 400, 210, function () {
    var s = '', boxes = [['INPUT', 'sensor, switch'], ['PROCESS', 'microcontroller,\ntransistor, mechanism'], ['OUTPUT', 'motor, lamp,\nbuzzer, heater']];
    boxes.forEach(function (b, i) {
      var x = 14 + i * 130;
      s += R(x, 40, 112, 70, { f: i === 1 ? PAPER : i === 0 ? BLUELL : WARML, s: i === 2 ? WARM : i === 0 ? BLUE : INK, w: 1.8 }, 10);
      s += T(x + 56, 66, b[0], { a: 'm', sz: 13, c: INK, b: 750, sans: true }) + T(x + 56, 84, b[1], { a: 'm', sz: 9.5, c: INK3 });
    });
    s += AR(126, 75, 144, 75, { c: INK, w: 2 }) + AR(256, 75, 274, 75, { c: INK, w: 2 });
    s += P('M330 110 L330 150 L70 150 L70 116', { s: WARM, w: 1.8, d: '6 4' }) + head(70, 130, 70, 112, WARM, 9);
    s += T(200, 168, 'feedback (closed loop only)', { a: 'm', sz: 11, c: WARMD, b: 650 });
    s += T(200, 198, 'e.g. street light: LDR → transistor → lamp', { a: 'm', sz: 10.5, c: INK3 });
    return s;
  });

  def('open-closed-loop', 'electronics', 'Open loop and closed loop control', 400, 240, function () {
    var s = '';
    s += VT(200, 18, 'Open loop: a toaster timer');
    function box(x, y, t, f) { return R(x, y, 100, 34, { f: f || PAPER, s: INK, w: 1.4 }, 8) + T(x + 50, y + 21, t, { a: 'm', sz: 11, c: INK, b: 650, sans: true }); }
    s += box(14, 32, 'timer set', BLUELL) + box(150, 32, 'switch heater') + box(286, 32, 'heat bread', WARML);
    s += AR(114, 49, 148, 49, { w: 1.8 }) + AR(250, 49, 284, 49, { w: 1.8 });
    s += T(200, 88, 'no check: it stops when time is up, done or not', { a: 'm', sz: 10.5, c: INK3 });
    s += L(14, 104, 386, 104, { s: LN, w: 1 });
    s += VT(200, 126, 'Closed loop: a thermostat');
    s += box(14, 140, 'set 21 °C', BLUELL) + box(150, 140, 'compare') + box(286, 140, 'heater', WARML);
    s += AR(114, 157, 148, 157, { w: 1.8 }) + AR(250, 157, 284, 157, { w: 1.8 });
    s += P('M336 174 L336 204 L200 204 L200 176', { s: WARM, w: 1.8, d: '6 4' }) + head(200, 188, 200, 174, WARM, 9);
    s += T(268, 222, 'temperature sensor feeds back', { a: 'm', sz: 10.5, c: WARMD, b: 650 });
    return s;
  });

  def('control-flowchart', 'electronics', 'A program flowchart for a microcontroller night light', 400, 340, function () {
    var s = '', x = 140;
    s += FTERM(x, 24, 90, 'Start') + AR(x, 38, x, 56, { w: 1.4, sz: 7 });
    s += FIO(x, 70, 130, 'Read LDR') + AR(x, 84, x, 104, { w: 1.4, sz: 7 });
    s += FDEC(x, 134, 140, 56, 'Is it dark?') + AR(x, 162, x, 184, { w: 1.4, sz: 7 }) + T(x + 6, 178, 'yes', { sz: 11, b: 650, c: INK });
    s += FIO(x, 198, 130, 'LED on') + AR(x, 212, x, 230, { w: 1.4, sz: 7 });
    s += FPROC(x, 244, 130, 'Wait 10 s');
    s += P('M' + (x - 65) + ' 244 L30 244 L30 70 L' + (x - 73) + ' 70', { s: INK, w: 1.4 }) + head(x - 90, 70, x - 73, 70, INK, 7);
    s += L(x + 70, 134, 290, 134, { s: INK, w: 1.4 }) + T(x + 76, 128, 'no', { sz: 11, b: 650, c: INK });
    s += AR(290, 134, 290, 166, { w: 1.4, sz: 7 }) + FIO(290, 180, 110, 'LED off');
    s += P('M290 194 L290 300 L30 300 L30 244', { s: INK, w: 1.4 });
    s += T(200, 326, 'the program loops for ever, checking the sensor', { a: 'm', sz: 10.5, c: INK3 });
    return s;
  });

  def('input-components', 'electronics', 'Input components: switches and sensors', 400, 270, function () {
    var s = '', names = [['Push switch', 'press to make'], ['Toggle switch', 'stays on or off'], ['Micro switch', 'small force, lever'], ['Reed switch', 'closed by a magnet'], ['LDR', 'light dependent'], ['Thermistor', 'temperature']];
    names.forEach(function (nm, i) {
      var x = 10 + (i % 3) * 128, y = 10 + Math.floor(i / 3) * 128, cx = x + 61, cy = y + 52;
      s += R(x, y, 122, 120, { f: PAPER, s: LN2, w: 1 }, 10) + T(cx, y + 96, nm[0], { a: 'm', sz: 12, c: INK, b: 700, sans: true }) + T(cx, y + 111, nm[1], { a: 'm', sz: 9.5, c: INK3 });
      if (i === 0) s += R(cx - 24, cy - 4, 48, 26, { f: BLUEL, s: INK, w: 1.4 }, 3) + R(cx - 10, cy - 16, 20, 12, { f: WARML, s: INK, w: 1.4 }, 3) + L(cx - 12, cy + 22, cx - 12, cy + 34, { s: INK, w: 2 }) + L(cx + 12, cy + 22, cx + 12, cy + 34, { s: INK, w: 2 });
      if (i === 1) s += R(cx - 22, cy, 44, 22, { f: BLUEL, s: INK, w: 1.4 }, 3) + E(cx, cy, 10, 4, { f: PAPER, s: INK, w: 1.2 }) + L(cx, cy, cx + 12, cy - 26, { s: INK, w: 4, cap: 'round' }) + L(cx - 12, cy + 22, cx - 12, cy + 34, { s: INK, w: 2 }) + L(cx + 12, cy + 22, cx + 12, cy + 34, { s: INK, w: 2 });
      if (i === 2) s += R(cx - 26, cy - 6, 52, 24, { f: BLUEL, s: INK, w: 1.4 }, 2) + L(cx - 20, cy - 8, cx + 26, cy - 20, { s: INK, w: 2 }) + C(cx + 28, cy - 21, 4, { f: WARML, s: INK, w: 1.2 }) + R(cx - 4, cy - 10, 6, 4, { f: INK, s: 'none' }) + [-16, 0, 16].map(function (d) { return L(cx + d, cy + 18, cx + d, cy + 32, { s: INK, w: 2 }); }).join('');
      if (i === 3) s += R(cx - 30, cy - 8, 60, 16, { f: '#eef6ff', s: INK, w: 1.2 }, 8) + L(cx - 44, cy, cx - 4, cy - 2, { s: INK, w: 1.6 }) + L(cx + 44, cy, cx + 2, cy + 2, { s: INK, w: 1.6 }) + R(cx - 14, cy + 16, 28, 10, { f: WARM, s: INK, w: 1 }) + T(cx - 7, cy + 24, 'N', { a: 'm', sz: 7, c: '#fff', b: 700 }) + T(cx + 7, cy + 24, 'S', { a: 'm', sz: 7, c: '#fff', b: 700 });
      if (i === 4) { s += C(cx, cy, 20, { f: '#f3e6c8', s: INK, w: 1.4 }) + P('M' + (cx - 12) + ' ' + (cy - 8) + ' h22 v4 h-22 v4 h22 v4 h-22 v4 h22', { s: WARMD, w: 1.4 }) + L(cx - 8, cy + 20, cx - 8, cy + 36, { s: INK, w: 2 }) + L(cx + 8, cy + 20, cx + 8, cy + 36, { s: INK, w: 2 }); }
      if (i === 5) s += C(cx, cy - 8, 9, { f: BLUE, s: INK, w: 1.2 }) + L(cx - 4, cy, cx - 6, cy + 34, { s: INK, w: 1.8 }) + L(cx + 4, cy, cx + 6, cy + 34, { s: INK, w: 1.8 });
    });
    return s;
  });

  def('output-components', 'electronics', 'Output components: light, sound and movement', 400, 270, function () {
    var s = '', names = [['LED', 'light, low power'], ['Lamp', 'light, more power'], ['Buzzer', 'sound'], ['Speaker', 'sound, music'], ['Motor', 'rotary movement'], ['Solenoid', 'linear movement']];
    names.forEach(function (nm, i) {
      var x = 10 + (i % 3) * 128, y = 10 + Math.floor(i / 3) * 128, cx = x + 61, cy = y + 50;
      s += R(x, y, 122, 120, { f: PAPER, s: LN2, w: 1 }, 10) + T(cx, y + 96, nm[0], { a: 'm', sz: 12, c: INK, b: 700, sans: true }) + T(cx, y + 111, nm[1], { a: 'm', sz: 9.5, c: INK3 });
      if (i === 0) s += P('M' + (cx - 11) + ' ' + (cy + 10) + ' L' + (cx - 11) + ' ' + (cy - 8) + ' A11 11 0 0 1 ' + (cx + 11) + ' ' + (cy - 8) + ' L' + (cx + 8) + ' ' + (cy + 10) + ' Z', { f: WARML, s: INK, w: 1.4 }) + R(cx - 14, cy + 10, 27, 4, { f: WARMM, s: INK, w: 1 }) + L(cx - 5, cy + 14, cx - 5, cy + 38, { s: INK, w: 2 }) + L(cx + 5, cy + 14, cx + 5, cy + 32, { s: INK, w: 2 });
      if (i === 1) s += C(cx, cy - 6, 16, { f: WARML, s: INK, w: 1.4 }) + P('M' + (cx - 6) + ' ' + (cy + 4) + ' L' + (cx - 4) + ' ' + (cy - 8) + ' q4 -6 8 0 L' + (cx + 6) + ' ' + (cy + 4), { s: WARMD, w: 1.2 }) + R(cx - 9, cy + 9, 18, 16, { f: BLUEL, s: INK, w: 1.2 }) + L(cx - 9, cy + 15, cx + 9, cy + 13, { s: INK, w: 0.8 }) + L(cx - 9, cy + 20, cx + 9, cy + 18, { s: INK, w: 0.8 });
      if (i === 2) s += C(cx, cy, 20, { f: INK, s: INK, w: 1.2 }) + C(cx, cy, 5, { f: PAPER, s: 'none' }) + L(cx - 6, cy + 20, cx - 6, cy + 36, { s: WARM, w: 2 }) + L(cx + 6, cy + 20, cx + 6, cy + 36, { s: INK, w: 2 }) + P('M' + (cx + 26) + ' ' + (cy - 10) + ' q6 10 0 20 M' + (cx + 32) + ' ' + (cy - 16) + ' q10 16 0 32', { s: BLUE, w: 1.4 });
      if (i === 3) s += PG([[cx - 22, cy - 10], [cx - 10, cy - 10], [cx + 8, cy - 24], [cx + 8, cy + 24], [cx - 10, cy + 10], [cx - 22, cy + 10]], { f: BLUEL, s: INK, w: 1.4 }) + P('M' + (cx + 16) + ' ' + (cy - 10) + ' q6 10 0 20 M' + (cx + 24) + ' ' + (cy - 18) + ' q10 18 0 36', { s: BLUE, w: 1.4 });
      if (i === 4) s += R(cx - 22, cy - 18, 40, 36, { f: '#dfe6ee', s: INK, w: 1.4 }, 8) + R(cx + 18, cy - 8, 6, 16, { f: BLUEL, s: INK, w: 1.2 }) + L(cx + 24, cy, cx + 40, cy, { s: INK, w: 2.6 }) + ROT(cx + 34, cy, 9, -120, 120, { c: WARM, w: 1.4, sz: 6 }) + L(cx - 12, cy + 18, cx - 12, cy + 34, { s: INK, w: 2 }) + L(cx + 4, cy + 18, cx + 4, cy + 34, { s: INK, w: 2 });
      if (i === 5) { s += R(cx - 26, cy - 16, 40, 32, { f: '#dfe6ee', s: INK, w: 1.4 }, 3); for (var k = 0; k < 7; k++) s += L(cx - 22 + k * 5, cy - 16, cx - 22 + k * 5, cy + 16, { s: WARMD, w: 1, o: 0.7 }); s += R(cx - 4, cy - 5, 36, 10, { f: BLUEL, s: INK, w: 1.2 }) + AR(cx + 34, cy + 20, cx + 46, cy + 20, { c: WARM, w: 1.6, sz: 7, both: true }); }
    });
    return s;
  });

  def('power-sources', 'electronics', 'Power sources for portable products', 400, 150, function () {
    var s = '', names = [['AA cell', '1.5 V'], ['PP3 battery', '9 V'], ['Button cell', '3 V (CR2032)'], ['Solar cell', 'free, needs light']];
    names.forEach(function (nm, i) {
      var x = 10 + i * 96, cx = x + 44, cy = 52;
      s += R(x, 10, 88, 130, { f: PAPER, s: LN2, w: 1 }, 10) + T(cx, 112, nm[0], { a: 'm', sz: 11, c: INK, b: 700, sans: true }) + T(cx, 128, nm[1], { a: 'm', sz: 9.5, c: INK3 });
      if (i === 0) s += R(cx - 10, cy - 30, 20, 58, { f: BLUEL, s: INK, w: 1.4 }, 4) + R(cx - 4, cy - 34, 8, 4, { f: INK, s: 'none' }) + T(cx, cy + 2, '+', { a: 'm', sz: 12, c: INK, b: 700 });
      if (i === 1) s += R(cx - 18, cy - 24, 36, 52, { f: BLUEL, s: INK, w: 1.4 }, 3) + C(cx - 8, cy - 30, 4, { f: PAPER, s: INK, w: 1.2 }) + P('M' + (cx + 4) + ' ' + (cy - 26) + ' l4 -8 l4 8', { s: INK, w: 1.2 }) + T(cx, cy + 6, '9V', { a: 'm', sz: 11, c: INK, b: 700 });
      if (i === 2) s += E(cx, cy + 6, 22, 8, { f: '#dfe6ee', s: INK, w: 1.2 }) + R(cx - 22, cy - 4, 44, 10, { f: '#dfe6ee', s: 'none' }) + E(cx, cy - 4, 22, 8, { f: PAPER, s: INK, w: 1.2 }) + L(cx - 22, cy - 4, cx - 22, cy + 6, { s: INK, w: 1.2 }) + L(cx + 22, cy - 4, cx + 22, cy + 6, { s: INK, w: 1.2 }) + T(cx, cy - 1, '+', { a: 'm', sz: 10, c: INK, b: 700 });
      if (i === 3) { s += R(cx - 26, cy - 20, 52, 40, { f: BLUED, s: INK, w: 1.2 }, 2); for (var k = 1; k < 4; k++) s += L(cx - 26 + k * 13, cy - 20, cx - 26 + k * 13, cy + 20, { s: BLUEM, w: 0.8 }); s += L(cx - 26, cy, cx + 26, cy, { s: BLUEM, w: 0.8 }) + C(cx + 24, cy - 32, 6, { f: WARML, s: WARM, w: 1.2 }); }
    });
    return s;
  });

  /* =====================================================================================================
     MATERIALS
     ===================================================================================================== */
  function chip(x, y, t, o) { o = o || {}; var w = chipW(t); return R(x, y - 11, w, 20, { f: o.f || BLUELL, s: o.s || LN2, w: 1 }, 10) + T(x + w / 2, y + 3, t, { a: 'm', sz: 9.5, c: o.c || INK }); }
  function chipW(t) { return t.length * 5.8 + 12; }

  def('material-families', 'materials', 'How materials are classified', 400, 300, function () {
    var s = '', rows = [['Papers, boards', ['paper', 'card', 'corrugated']], ['Timbers', ['hardwoods', 'softwoods', 'boards']], ['Metals', ['ferrous', 'non-ferrous', 'alloys']], ['Polymers', ['thermoplastics', 'thermosets']], ['Composites', ['GRP', 'CFRP', 'MF laminate']], ['Smart, modern', ['SMA', 'thermochromic']]];
    s += R(10, 128, 74, 44, { f: INK, s: INK, w: 1 }, 8) + T(47, 155, 'Materials', { a: 'm', sz: 12, c: '#fff', b: 700, sans: true });
    rows.forEach(function (r, i) {
      var y = 26 + i * 48, x = 108;
      s += P('M84 150 C96 150 96 ' + y + ' 108 ' + y, { s: LN2, w: 1.4 });
      s += R(x, y - 15, 98, 30, { f: i === 2 ? WARML : PAPER, s: i === 2 ? WARM : INK, w: 1.4 }, 7) + T(x + 49, y + 5, r[0], { a: 'm', sz: 11, c: INK, b: 700, sans: true });
      var cx = 212;
      r[1].forEach(function (c) { s += chip(cx, y, c); cx += chipW(c) + 4; });
    });
    return s;
  });

  def('material-properties', 'materials', 'Mechanical properties of materials', 400, 270, function () {
    var s = '', names = [['Hardness', 'resists scratching\nand denting'], ['Toughness', 'absorbs a blow\nwithout breaking'], ['Strength', 'takes a force\nwithout breaking'], ['Elasticity', 'springs back\nto shape'], ['Plasticity', 'stays in its\nnew shape'], ['Ductility', 'can be drawn\ninto wire'], ['Malleability', 'can be hammered\ninto shape'], ['Stiffness', 'resists\nbending']];
    names.forEach(function (nm, i) {
      var x = 8 + (i % 4) * 97, y = 8 + Math.floor(i / 4) * 130, cx = x + 46, cy = y + 42;
      s += R(x, y, 92, 124, { f: PAPER, s: LN2, w: 1 }, 9) + T(cx, y + 86, nm[0], { a: 'm', sz: 11.5, c: INK, b: 700, sans: true }) + T(cx, y + 101, nm[1], { a: 'm', sz: 9, c: INK3 });
      if (i === 0) s += R(cx - 30, cy + 8, 60, 14, { f: BLUEL, s: INK, w: 1.2 }) + PG([[cx, cy + 8], [cx - 7, cy - 6], [cx + 7, cy - 6]], { f: WARML, s: INK, w: 1.2 }) + L(cx, cy - 6, cx, cy - 24, { s: INK, w: 3 }) + P('M' + (cx - 5) + ' ' + (cy + 8) + ' Q' + cx + ' ' + (cy + 13) + ' ' + (cx + 5) + ' ' + (cy + 8), { s: INK, w: 1 });
      if (i === 1) s += R(cx - 30, cy + 6, 60, 12, { f: BLUEL, s: INK, w: 1.2 }) + R(cx - 6, cy - 26, 26, 14, { f: '#dfe6ee', s: INK, w: 1.2 }, 2) + L(cx + 18, cy - 19, cx + 34, cy - 30, { s: INK, w: 3 }) + AR(cx + 7, cy - 10, cx + 7, cy + 4, { c: WARM, w: 2, sz: 8 });
      if (i === 2) s += R(cx - 18, cy - 4, 36, 14, { f: BLUEL, s: INK, w: 1.2 }) + AR(cx - 20, cy + 3, cx - 40, cy + 3, { c: WARM, w: 2, sz: 8 }) + AR(cx + 20, cy + 3, cx + 40, cy + 3, { c: WARM, w: 2, sz: 8 });
      if (i === 3) s += P('M' + (cx - 10) + ' ' + (cy - 22) + ' l20 5 l-20 5 l20 5 l-20 5 l20 5 l-20 5 l20 5', { s: INK, w: 1.8 }) + AR(cx + 22, cy - 6, cx + 22, cy - 22, { c: BLUE, w: 1.6, sz: 7 }) + AR(cx + 22, cy - 6, cx + 22, cy + 10, { c: BLUE, w: 1.6, sz: 7 });
      if (i === 4) s += P('M' + (cx - 30) + ' ' + (cy + 14) + ' L' + (cx - 4) + ' ' + (cy + 14) + ' Q' + (cx + 6) + ' ' + (cy + 14) + ' ' + (cx + 10) + ' ' + (cy + 4) + ' L' + (cx + 22) + ' ' + (cy - 22), { s: INK, w: 6, cap: 'round' }) + P('M' + (cx - 30) + ' ' + (cy + 14) + ' L' + (cx + 30) + ' ' + (cy + 14), { s: INK3, w: 1, d: '3 3' });
      if (i === 5) s += PG([[cx - 30, cy - 10], [cx - 10, cy - 10], [cx + 4, cy - 2], [cx + 30, cy - 2], [cx + 30, cy + 2], [cx + 4, cy + 2], [cx - 10, cy + 10], [cx - 30, cy + 10]], { f: BLUEL, s: INK, w: 1.2 }) + R(cx - 8, cy - 16, 10, 32, { f: '#dfe6ee', s: INK, w: 1 }) + AR(cx + 12, cy + 12, cx + 32, cy + 12, { c: WARM, w: 1.6, sz: 7 });
      if (i === 6) s += P('M' + (cx - 30) + ' ' + (cy + 16) + ' Q' + cx + ' ' + (cy + 4) + ' ' + (cx + 30) + ' ' + (cy + 16) + ' L' + (cx + 30) + ' ' + (cy + 20) + ' L' + (cx - 30) + ' ' + (cy + 20) + ' Z', { f: BLUEL, s: INK, w: 1.2 }) + R(cx - 10, cy - 22, 22, 12, { f: '#dfe6ee', s: INK, w: 1.2 }, 2) + L(cx + 10, cy - 16, cx + 28, cy - 28, { s: INK, w: 3 });
      if (i === 7) s += R(cx - 34, cy - 18, 8, 36, { f: BLUEL, s: INK, w: 1 }) + R(cx - 26, cy - 6, 58, 8, { f: BLUELL, s: INK, w: 1.4 }) + AR(cx + 26, cy - 22, cx + 26, cy - 8, { c: WARM, w: 2, sz: 8 }) + P('M' + (cx - 26) + ' ' + (cy + 2) + ' Q' + cx + ' ' + (cy + 4) + ' ' + (cx + 32) + ' ' + (cy + 8), { s: INK3, w: 1, d: '3 2' });
    });
    return s;
  });

  def('material-tests', 'materials', 'Simple workshop tests for materials', 400, 300, function () {
    var s = '', names = [['Hardness', 'compare the size of\na punched dent'], ['Toughness', 'count the blows a\nclamped strip takes'], ['Stiffness', 'measure how far a\nloaded strip bends'], ['Ductility', 'bend over until\nit cracks']];
    names.forEach(function (nm, i) {
      var x = 10 + (i % 2) * 194, y = 10 + Math.floor(i / 2) * 144, cx = x + 93, cy = y + 56;
      s += R(x, y, 186, 136, { f: PAPER, s: LN2, w: 1 }, 10) + T(cx, y + 106, nm[0], { a: 'm', sz: 12, c: INK, b: 700, sans: true }) + T(cx, y + 120, nm[1], { a: 'm', sz: 9.5, c: INK3 });
      if (i === 0) { s += R(cx - 60, cy + 14, 120, 14, { f: BLUEL, s: INK, w: 1.2 }); [-36, 0, 36].forEach(function (d, k) { s += P('M' + (cx + d - 3 - k * 2) + ' ' + (cy + 14) + ' Q' + (cx + d) + ' ' + (cy + 18 + k * 2) + ' ' + (cx + d + 3 + k * 2) + ' ' + (cy + 14), { s: INK, w: 1.2 }); }); s += PG([[cx, cy + 12], [cx - 4, cy + 2], [cx + 4, cy + 2]], { f: WARML, s: INK, w: 1 }) + R(cx - 4, cy - 30, 8, 32, { f: '#dfe6ee', s: INK, w: 1.2 }) + T(cx - 36, cy + 36, 'steel', { a: 'm', sz: 9, c: INK3 }) + T(cx, cy + 36, 'brass', { a: 'm', sz: 9, c: INK3 }) + T(cx + 36, cy + 36, 'alu', { a: 'm', sz: 9, c: INK3 }); }
      if (i === 1) s += R(cx - 40, cy + 2, 34, 30, { f: '#dfe6ee', s: INK, w: 1.2 }) + R(cx - 6, cy + 2, 34, 30, { f: '#dfe6ee', s: INK, w: 1.2 }) + R(cx - 10, cy - 30, 8, 34, { f: BLUEL, s: INK, w: 1.2 }) + R(cx + 6, cy - 40, 30, 14, { f: '#c8d0da', s: INK, w: 1.2 }, 2) + L(cx + 36, cy - 33, cx + 64, cy - 46, { s: INK, w: 3 }) + AR(cx + 6, cy - 24, cx - 2, cy - 24, { c: WARM, w: 2, sz: 8 });
      if (i === 2) s += R(cx - 70, cy - 26, 14, 50, { f: '#dfe6ee', s: INK, w: 1.2 }) + P('M' + (cx - 56) + ' ' + (cy - 6) + ' Q' + cx + ' ' + (cy - 4) + ' ' + (cx + 50) + ' ' + (cy + 12), { s: INK, w: 4 }) + L(cx - 56, cy - 6, cx + 54, cy - 6, { s: INK3, w: 1, d: '3 3' }) + R(cx + 42, cy + 16, 16, 14, { f: WARML, s: INK, w: 1.2 }) + L(cx + 50, cy + 12, cx + 50, cy + 16, { s: INK, w: 1 }) + DIM(cx + 64, cy - 6, cx + 64, cy + 12, '') + R(cx + 70, cy - 26, 4, 50, { f: PAPER, s: INK, w: 0.8 });
      if (i === 3) s += R(cx - 30, cy + 6, 60, 26, { f: '#dfe6ee', s: INK, w: 1.2 }) + P('M' + (cx - 4) + ' ' + (cy + 6) + ' L' + (cx - 4) + ' ' + (cy - 6) + ' Q' + (cx - 4) + ' ' + (cy - 14) + ' ' + (cx + 4) + ' ' + (cy - 16) + ' L' + (cx + 40) + ' ' + (cy - 22), { s: INK, w: 5 }) + ROT(cx - 4, cy - 6, 30, -90, -20, { c: BLUE, w: 1.6, sz: 7 }) + C(cx - 2, cy - 12, 4, { s: WARM, w: 1.4 });
    });
    return s;
  });

  def('tree-cross-section', 'materials', 'Cross-section of a tree trunk', 400, 260, function () {
    var s = '', cx = 140, cy = 130;
    s += C(cx, cy, 104, { f: '#c9b08a', s: INK, w: 2 }) + C(cx, cy, 96, { f: WARML, s: INK, w: 1 });
    s += C(cx, cy, 70, { f: WARMM, s: INK, w: 1 });
    for (var r = 10; r < 96; r += 8) s += C(cx, cy + (r % 3) - 1, r, { s: INK3, w: 0.6, o: 0.7 });
    for (var a = 0; a < 360; a += 30) { var rad = a * Math.PI / 180; s += L(cx + 8 * Math.cos(rad), cy + 8 * Math.sin(rad), cx + 94 * Math.cos(rad), cy + 94 * Math.sin(rad), { s: INK3, w: 0.6, d: '2 3' }); }
    s += C(cx, cy, 4, { f: INK, s: 'none' });
    s += LD(cx + 100, cy - 26, 270, 30, 'bark: protects', { sz: 11 });
    s += LD(cx + 95, cy + 20, 270, 74, 'cambium: new growth', { sz: 11 });
    s += LD(cx + 82, cy - 10, 270, 118, 'sapwood: lighter,\ncarries sap, softer', { sz: 11 });
    s += LD(cx + 40, cy + 30, 270, 168, 'heartwood: darker,\ndead, durable', { sz: 11 });
    s += LD(cx, cy, 270, 214, 'pith (centre)', { sz: 11 });
    s += LD(cx - 50, cy - 62, 30, 20, 'annual ring = one\nyear of growth', { a: 's', sz: 11, dy: -6 });
    s += LD(cx - 60, cy + 40, 14, 252, 'medullary rays', { a: 's', sz: 11, dy: 0 });
    return s;
  });

  def('hardwood-softwood-trees', 'materials', 'Hardwood and softwood trees', 400, 268, function () {
    var s = '';
    s += VT(100, 20, 'Hardwood: broadleaf') + VT(300, 20, 'Softwood: conifer') + L(200, 12, 200, 250, { s: LN, w: 1 });
    s += R(94, 130, 12, 56, { f: '#c9b08a', s: INK, w: 1.4 }) + P('M100 140 Q40 150 40 100 Q30 60 70 50 Q90 26 120 40 Q160 40 160 80 Q172 120 130 136 Q110 146 100 140 Z', { f: BLUEL, s: INK, w: 1.6 });
    s += GROUND(40, 186, 120);
    s += P('M60 214 Q70 200 84 206 Q76 220 60 214 Z', { f: BLUELL, s: INK, w: 1.2 }) + L(60, 214, 52, 220, { s: INK, w: 1 }) + T(96, 214, 'broad leaves,\nseeds in fruit', { sz: 10, c: INK3 });
    s += T(100, 246, 'mostly deciduous, slow\ngrowing, often dearer', { a: 'm', sz: 10, c: INK2 });
    s += R(294, 160, 12, 26, { f: '#c9b08a', s: INK, w: 1.4 }) + PG([[300, 36], [254, 100], [276, 100], [240, 150], [268, 150], [232, 166], [368, 166], [332, 150], [360, 150], [324, 100], [346, 100]], { f: BLUEL, s: INK, w: 1.6 });
    s += GROUND(240, 186, 120);
    s += E(258, 212, 6, 10, { f: WARML, s: INK, w: 1.2 }) + L(280, 204, 290, 218, { s: INK, w: 1.4 }) + L(284, 204, 294, 218, { s: INK, w: 1.4 }) + T(302, 214, 'needles,\ncones', { sz: 10, c: INK3 });
    s += T(300, 246, 'mostly evergreen, fast\ngrowing, cheaper', { a: 'm', sz: 10, c: INK2 });
    return s;
  });

  def('log-conversion', 'materials', 'Converting a log: through and through, and quarter sawn', 400, 250, function () {
    var s = '', id1 = uid('lg'), id2 = uid('lg');
    function log(cx, cy, id) {
      var q = '<clipPath id="' + id + '"><circle cx="' + cx + '" cy="' + cy + '" r="78"/></clipPath>' + C(cx, cy, 82, { f: '#c9b08a', s: INK, w: 1.8 }) + C(cx, cy, 78, { f: WARML, s: INK, w: 1 });
      for (var r = 8; r < 78; r += 9) q += C(cx, cy, r, { s: INK3, w: 0.6, o: 0.6 });
      return q;
    }
    s += log(100, 112, id1);
    for (var y = -66; y <= 66; y += 22) { var hw = Math.sqrt(78 * 78 - y * y); s += L(100 - hw, 112 + y, 100 + hw, 112 + y, { s: BLUE, w: 1.6 }); }
    s += VT(100, 214, 'Through and through') + T(100, 230, 'quick, little waste;\nboards tend to cup', { a: 'm', sz: 10, c: INK3 });
    s += log(300, 112, id2);
    s += L(222, 112, 378, 112, { s: WARM, w: 2 }) + L(300, 34, 300, 190, { s: WARM, w: 2 });
    [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (q) {
      for (var k = 1; k <= 3; k++) { var d = k * 18; s += L(300 + q[0] * d, 112 + q[1] * 4, 300 + q[0] * d * 0.98 + q[0] * 2, 112 + q[1] * (Math.sqrt(78 * 78 - d * d) - 2), { s: BLUE, w: 1.4 }); }
    });
    s += VT(300, 214, 'Quarter sawn') + T(300, 230, 'stable, shows figure;\nmore waste, dearer', { a: 'm', sz: 10, c: INK3 });
    s += T(200, 20, 'saw cuts in blue, end grain view', { a: 'm', sz: 10.5, c: INK3 });
    return s;
  });

  def('seasoning', 'materials', 'Seasoning timber: air seasoning and kiln seasoning', 400, 300, function () {
    var s = '';
    s += VT(100, 20, 'Air seasoning') + VT(300, 20, 'Kiln seasoning') + L(200, 12, 200, 286, { s: LN, w: 1 });
    /* roof */
    s += PG([[24, 58], [100, 34], [176, 58]], { f: BLUEL, s: INK, w: 1.6 }) + L(34, 58, 34, 186, { s: INK, w: 2 }) + L(166, 58, 166, 186, { s: INK, w: 2 });
    for (var i = 0; i < 6; i++) { var y = 168 - i * 18; s += R(46, y, 108, 10, { f: WARML, s: INK, w: 1.2 }) + R(54, y + 10, 8, 8, { f: INK, s: 'none' }) + R(96, y + 10, 8, 8, { f: INK, s: 'none' }) + R(138, y + 10, 8, 8, { f: INK, s: 'none' }) + R(46, y, 4, 10, { f: WARM, s: 'none' }); }
    s += R(44, 186, 112, 6, { f: BLUEL, s: INK, w: 1 }) + GROUND(24, 196, 152) + R(50, 192, 10, 4, { f: INK, s: 'none' }) + R(140, 192, 10, 4, { f: INK, s: 'none' });
    s += AR(10, 110, 40, 110, { c: BLUE, w: 1.6, sz: 7 }) + AR(160, 128, 190, 128, { c: BLUE, w: 1.6, sz: 7 });
    s += T(100, 220, 'stickers let air flow;\nraised off the ground;\nends painted. Slow:\nabout 1 year per 25 mm', { a: 'm', sz: 9.5, c: INK3 });
    /* kiln */
    s += R(214, 40, 172, 150, { f: PAPER2, s: INK, w: 2 }, 4);
    for (var j = 0; j < 5; j++) { var y2 = 150 - j * 18; s += R(240, y2, 120, 10, { f: WARML, s: INK, w: 1.2 }) + R(248, y2 + 10, 8, 8, { f: INK, s: 'none' }) + R(296, y2 + 10, 8, 8, { f: INK, s: 'none' }) + R(344, y2 + 10, 8, 8, { f: INK, s: 'none' }); }
    s += C(240, 60, 10, { f: BLUEL, s: INK, w: 1.2 }) + L(232, 56, 248, 64, { s: INK, w: 1.2 }) + L(232, 64, 248, 56, { s: INK, w: 1.2 }) + T(254, 64, 'fan', { sz: 9.5, c: INK });
    s += P('M224 178 h150', { s: WARM, w: 3 }) + T(300, 186, 'heating pipes', { a: 'm', sz: 9, c: WARMD });
    s += P('M330 58 l0 8 M340 58 l0 8 M350 58 l0 8', { s: BLUE, w: 1.4 }) + T(340, 54, 'steam', { a: 'm', sz: 9, c: BLUED });
    s += P('M370 40 l0 -10', { s: INK, w: 3 }) + T(362, 36, 'vent', { a: 'e', sz: 9, c: INK3 });
    s += T(300, 220, 'hot air and steam at a\ncontrolled humidity;\ndays, not years;\ndown to 6 to 12% moisture', { a: 'm', sz: 9.5, c: INK3 });
    return s;
  });

  def('timber-defects', 'materials', 'Defects in timber', 400, 260, function () {
    var s = '', names = [['Cupping', 'curves across the width'], ['Bowing', 'curves along the length'], ['Twisting', 'ends turn opposite ways'], ['Splitting', 'cracks at the ends'], ['Knots', 'weak, may fall out'], ['Shakes', 'cracks along the rings']];
    names.forEach(function (nm, i) {
      var x = 10 + (i % 3) * 128, y = 10 + Math.floor(i / 3) * 124, cx = x + 61, cy = y + 46;
      s += R(x, y, 122, 116, { f: PAPER, s: LN2, w: 1 }, 10) + T(cx, y + 88, nm[0], { a: 'm', sz: 12, c: INK, b: 700, sans: true }) + T(cx, y + 103, nm[1], { a: 'm', sz: 9, c: INK3 });
      if (i === 0) s += P('M' + (cx - 40) + ' ' + (cy - 10) + ' Q' + cx + ' ' + (cy + 12) + ' ' + (cx + 40) + ' ' + (cy - 10) + ' L' + (cx + 40) + ' ' + (cy) + ' Q' + cx + ' ' + (cy + 22) + ' ' + (cx - 40) + ' ' + cy + ' Z', { f: WARML, s: INK, w: 1.4 }) + T(cx, cy - 14, 'end view', { a: 'm', sz: 9, c: INK3 });
      if (i === 1) s += P('M' + (cx - 50) + ' ' + (cy + 6) + ' Q' + cx + ' ' + (cy - 22) + ' ' + (cx + 50) + ' ' + (cy + 6) + ' L' + (cx + 50) + ' ' + (cy + 14) + ' Q' + cx + ' ' + (cy - 14) + ' ' + (cx - 50) + ' ' + (cy + 14) + ' Z', { f: WARML, s: INK, w: 1.4 });
      if (i === 2) s += PG([[cx - 50, cy - 6], [cx + 46, cy - 18], [cx + 50, cy - 4], [cx - 46, cy + 14]], { f: WARML, s: INK, w: 1.4 }) + PG([[cx - 50, cy - 6], [cx - 46, cy + 14], [cx - 52, cy + 18], [cx - 56, cy - 2]], { f: WARMM, s: INK, w: 1.2 }) + L(cx - 40, cy - 8, cx + 40, cy - 14, { s: INK3, w: 0.7 });
      if (i === 3) s += R(cx - 50, cy - 12, 100, 24, { f: WARML, s: INK, w: 1.4 }) + P('M' + (cx + 50) + ' ' + (cy - 2) + ' L' + (cx + 26) + ' ' + cy + ' M' + (cx - 50) + ' ' + (cy + 4) + ' L' + (cx - 30) + ' ' + (cy + 2), { s: INK, w: 1.6 });
      if (i === 4) s += R(cx - 50, cy - 14, 100, 28, { f: WARML, s: INK, w: 1.4 }) + GRAIN(cx - 50, cy - 14, 100, 28, { k: 5 }) + E(cx, cy, 10, 7, { f: '#8a5a2a', s: INK, w: 1 }) + E(cx, cy, 4, 3, { f: INK, s: 'none' });
      if (i === 5) { s += C(cx, cy, 30, { f: WARML, s: INK, w: 1.4 }); for (var r = 6; r < 30; r += 6) s += C(cx, cy, r, { s: INK3, w: 0.6 }); s += P('M' + (cx - 18) + ' ' + (cy - 10) + ' A20 20 0 0 1 ' + (cx + 4) + ' ' + (cy - 20), { s: INK, w: 2 }); }
    });
    return s;
  });

  def('manufactured-boards', 'materials', 'Manufactured boards and how they are made', 400, 290, function () {
    var s = '', names = [['Plywood', 'odd number of veneers,\ngrain at 90°'], ['MDF', 'fine fibres and resin,\nno grain'], ['Chipboard', 'wood chips and resin,\noften melamine faced'], ['Blockboard', 'softwood strips between\nveneers'], ['Hardboard', 'thin, one smooth face']];
    names.forEach(function (nm, i) {
      var x = i < 3 ? 8 + i * 130 : 73 + (i - 3) * 130, y = i < 3 ? 8 : 150, cx = x + 63;
      s += R(x, y, 124, 134, { f: PAPER, s: LN2, w: 1 }, 10) + T(cx, y + 98, nm[0], { a: 'm', sz: 12, c: INK, b: 700, sans: true }) + T(cx, y + 113, nm[1], { a: 'm', sz: 9, c: INK3 });
      var I = ISO(cx - 4, y + 22, 0.9), th = i === 4 ? 4 : 22;
      if (i === 0) { for (var k = 0; k < 5; k++) s += I.box(0, 0, k * 4.4, 60, 40, 4.4, k % 2 ? 'w' : 'n', { w: 0.9 }); var a = I.pt(60, 10, 22), b2 = I.pt(60, 30, 22); s += L(a[0] - 18, a[1] - 9, a[0] - 2, a[1] - 1, { s: INK3, w: 0.8 }) + L(b2[0] - 18, b2[1] - 9, b2[0] - 2, b2[1] - 1, { s: INK3, w: 0.8 }); }
      if (i === 1) { s += I.box(0, 0, 0, 60, 40, th, 'g'); }
      if (i === 2) { s += I.box(0, 0, 0, 60, 40, 2, 'n') + I.box(0, 0, 2, 60, 40, th - 4, 'w') + I.box(0, 0, th - 2, 60, 40, 2, 'n'); for (var q = 0; q < 16; q++) { var p = I.pt(60, 3 + (q * 7) % 36, 4 + (q * 5) % 14); s += R(p[0] - 1.6, p[1] - 1, 3.2, 2, { f: WARMD, s: 'none', o: 0.7 }); } }
      if (i === 3) { s += I.box(0, 0, 0, 60, 40, 2.5, 'n'); for (var m = 0; m < 5; m++) s += I.box(0, m * 8, 2.5, 60, 8, 17, 'w', { w: 0.9 }); s += I.box(0, 0, 19.5, 60, 40, 2.5, 'n'); }
      if (i === 4) { s += I.box(0, 0, 0, 60, 40, th, 'g'); var t1 = I.pt(30, 20, th); s += T(t1[0], t1[1] + 3, 'smooth', { a: 'm', sz: 9, c: INK3 }); }
    });
    return s;
  });

  def('carbon-steels', 'materials', 'Carbon content of ferrous metals', 400, 230, function () {
    var s = '', x0 = 24, y = 120, k = 170;
    function X(c) { return c <= 1.5 ? x0 + c * k : x0 + 1.5 * k + 18 + (c - 2) * 40; }
    s += L(x0, y, X(1.5) + 6, y, { s: INK, w: 1.4 }) + L(X(2) - 6, y, X(4), y, { s: INK, w: 1.4 });
    s += P('M' + (X(1.5) + 4) + ' ' + (y + 6) + ' l4 -12 M' + (X(1.5) + 10) + ' ' + (y + 6) + ' l4 -12', { s: INK, w: 1.2 });
    [0, 0.5, 1, 1.5, 2, 3, 4].forEach(function (c) { s += L(X(c), y, X(c), y + 6, { s: INK, w: 1.2 }) + T(X(c), y + 20, c + '%', { a: 'm', sz: 10, c: INK2 }); });
    var bands = [[0.15, 0.35, 'Mild', 'nuts, bolts,\ngirders', BLUELL], [0.35, 0.7, 'Medium', 'springs,\nrails', BLUEL], [0.7, 1.4, 'High (tool)', 'chisels, files,\nsaw blades', BLUEM], [2, 4, 'Cast iron', 'vices, machine\nbeds', WARMM]];
    bands.forEach(function (b, i) {
      s += R(X(b[0]), y - 40, X(b[1]) - X(b[0]), 32, { f: b[4], s: INK, w: 1.2 }) + T((X(b[0]) + X(b[1])) / 2, y - 20, b[2], { a: 'm', sz: i === 0 ? 9.5 : 10.5, c: INK, b: 700, sans: true });
      s += T((X(b[0]) + X(b[1])) / 2, y + (i === 1 ? 68 : 40), b[3], { a: 'm', sz: 9, c: INK3 });
    });
    s += AR(40, 40, 360, 40, { c: WARM, w: 2, sz: 9 }) + T(200, 32, 'more carbon: harder and stronger, but more brittle', { a: 'm', sz: 10.5, c: WARMD, b: 650 });
    s += T(200, 216, 'only about 0.4% carbon and above can be hardened', { a: 'm', sz: 10.5, c: INK2 });
    return s;
  });

  def('alloy-compositions', 'materials', 'What common alloys are made of', 400, 260, function () {
    var s = '', x0 = 112, w = 270, rows = [['Brass', [[65, 'copper', BLUEL], [35, 'zinc', WARMM]]], ['Bronze', [[90, 'copper', BLUEL], [10, 'tin', WARML]]], ['Stainless steel', [[74, 'iron', '#dfe6ee'], [18, 'Cr', BLUEM], [8, 'Ni', WARMM]]], ['Duralumin', [[94, 'aluminium', BLUELL], [4, '', WARMM], [2, '', BLUEM]]], ['Pewter', [[92, 'mostly tin', WARML], [8, '', BLUEM]]]];
    rows.forEach(function (r, i) {
      var y = 24 + i * 44, x = x0;
      s += T(x0 - 8, y + 17, r[0], { a: 'e', sz: 11.5, c: INK, b: 700, sans: true });
      r[1].forEach(function (p) { var ww = w * p[0] / 100; s += R(x, y, ww, 24, { f: p[2], s: INK, w: 1 }); if (p[1]) s += T(x + ww / 2, ww < 34 ? y - 4 : y + 16, p[1] + (r[0] === 'Pewter' || r[0] === 'Duralumin' || p[1] === 'iron' ? '' : ' ' + p[0] + '%'), { a: 'm', sz: 10, c: INK, b: 600 }); x += ww; });
    });
    s += T(14, 240, 'Duralumin: about 4% copper plus a little Mg and Mn.\nPewter: tin with a little copper and antimony, lead-free.', { sz: 9.5, c: INK3 });
    return s;
  });

  def('grain-structure', 'materials', 'Grain structure: annealed, work hardened and normalised', 400, 210, function () {
    var s = '';
    function grains(ox, oy, w, h, cell, sx, sy, id) {
      var q = '<clipPath id="' + id + '"><rect x="' + ox + '" y="' + oy + '" width="' + w + '" height="' + h + '"/></clipPath><g clip-path="url(#' + id + ')">' + R(ox, oy, w, h, { f: BLUELL, s: 'none' });
      for (var r = -1; r < h / (cell * sy) + 2; r++) for (var c = -1; c < w / (cell * sx) + 2; c++) {
        var cx = ox + (c + (r % 2) * 0.5) * cell * sx + Math.sin(r * 3.1 + c * 1.7) * cell * 0.15 * sx, cy = oy + r * cell * 0.86 * sy + Math.cos(r * 2.3 + c * 2.9) * cell * 0.12 * sy, pts = [];
        for (var k = 0; k < 6; k++) { var a = Math.PI / 6 + k * Math.PI / 3, j = 0.92 + 0.12 * Math.sin(k * 7 + r + c * 3); pts.push([cx + Math.cos(a) * cell * 0.56 * sx * j, cy + Math.sin(a) * cell * 0.56 * sy * j]); }
        q += PG(pts, { f: 'none', s: INK, w: 0.9 });
      }
      return q + '</g>' + R(ox, oy, w, h, { f: 'none', s: INK, w: 1.6 });
    }
    s += grains(14, 30, 116, 110, 22, 1, 1, uid('g')) + grains(142, 30, 116, 110, 22, 1.7, 0.5, uid('g')) + grains(270, 30, 116, 110, 12, 1, 1, uid('g'));
    s += VT(72, 160, 'Annealed') + T(72, 176, 'large, even grains:\nsoft, ductile', { a: 'm', sz: 9.5, c: INK3 });
    s += VT(200, 160, 'Work hardened') + T(200, 176, 'grains squashed:\nharder, brittle', { a: 'm', sz: 9.5, c: INK3 });
    s += VT(328, 160, 'Normalised') + T(328, 176, 'fine, uniform grains:\ntough, even', { a: 'm', sz: 9.5, c: INK3 });
    s += T(200, 20, 'what heating and working do to the crystals', { a: 'm', sz: 10.5, c: INK2 });
    return s;
  });

  def('hardening-tempering-graph', 'materials', 'Hardening and tempering tool steel: temperature over time', 400, 250, function () {
    var s = '', x0 = 50, y0 = 210, w = 330, h = 170;
    function Y(t) { return y0 - h * t / 900; }
    s += L(x0, y0, x0 + w, y0, { s: INK, w: 1.4 }) + L(x0, y0, x0, y0 - h - 10, { s: INK, w: 1.4 });
    [0, 300, 600, 900].forEach(function (t) { s += L(x0 - 4, Y(t), x0, Y(t), { s: INK, w: 1 }) + T(x0 - 7, Y(t) + 4, t + '°', { a: 'e', sz: 9.5, c: INK3 }); });
    s += T(x0 + w, y0 + 16, 'time', { a: 'e', sz: 10.5, c: INK3 }) + T(x0 + 4, y0 - h - 14, 'temperature °C', { sz: 10.5, c: INK3 });
    var d = 'M' + x0 + ' ' + Y(20) + ' C' + (x0 + 40) + ' ' + Y(200) + ' ' + (x0 + 60) + ' ' + Y(780) + ' ' + (x0 + 100) + ' ' + Y(800) + ' L' + (x0 + 130) + ' ' + Y(800) + ' L' + (x0 + 140) + ' ' + Y(20) + ' L' + (x0 + 175) + ' ' + Y(20) + ' C' + (x0 + 200) + ' ' + Y(60) + ' ' + (x0 + 215) + ' ' + Y(270) + ' ' + (x0 + 240) + ' ' + Y(280) + ' L' + (x0 + 255) + ' ' + Y(20) + ' L' + (x0 + w - 10) + ' ' + Y(20);
    s += P(d, { s: WARM, w: 2.4 });
    s += R(x0 + 1, Y(300), w - 2, Y(230) - Y(300), { f: BLUE, fo: 0.08, s: 'none' }) + T(x0 + w - 4, Y(300) - 4, 'tempering range 230–300 °C', { a: 'e', sz: 9.5, c: BLUED });
    s += T(x0 + 115, Y(800) - 10, 'cherry red ≈ 800 °C', { a: 'm', sz: 10.5, c: WARMD, b: 650 });
    s += LD(x0 + 136, Y(400), x0 + 150, Y(560), 'quench in\nwater or oil', { sz: 10 });
    s += LD(x0 + 246, Y(150), x0 + 266, Y(150) - 4, 'quench at\nthe colour', { sz: 10 });
    s += T(x0 + 70, y0 - 12, 'HARDEN', { a: 'm', sz: 10, c: INK, b: 700, sans: true }) + T(x0 + 215, y0 - 12, 'TEMPER', { a: 'm', sz: 10, c: INK, b: 700, sans: true });
    s += T(x0 + 70, y0 + 16, 'very hard, brittle', { a: 'm', sz: 9.5, c: INK3 }) + T(x0 + 215, y0 + 16, 'tougher, less brittle', { a: 'm', sz: 9.5, c: INK3 });
    return s;
  });

  def('tempering-colours', 'materials', 'Tempering colours and the tools they suit', 400, 290, function () {
    var s = '', cols = [['230', 'pale straw', '#f4e7a8', 'scribers, lathe tools'], ['240', 'straw', '#e9cd72', 'drills, milling cutters'], ['250', 'dark straw', '#d6a750', 'taps, dies, punches'], ['260', 'brown', '#a86c3b', 'plane blades, shears'], ['270', 'brown-purple', '#8b4f6b', 'wood chisels, axes'], ['280', 'purple', '#6c3fa0', 'cold chisels, punches'], ['290', 'dark purple', '#4c3090', 'screwdrivers'], ['300', 'blue', '#2a50b4', 'springs, saws']];
    cols.forEach(function (c, i) {
      var y = 14 + i * 30;
      s += R(14, y, 60, 24, { f: c[2], s: INK, w: 0.8 }, 3) + T(84, y + 16, c[0] + ' °C', { sz: 11, c: INK, b: 700 }) + T(146, y + 16, c[1], { sz: 10.5, c: INK }) + T(240, y + 16, c[3], { sz: 9.5, c: INK3 });
    });
    s += AR(390, 16, 390, 250, { c: INK3, w: 1.2, sz: 7 }) + T(44, 30, 'hardest', { a: 'm', sz: 8.5, c: INK, b: 700 }) + T(44, 240, 'toughest', { a: 'm', sz: 8.5, c: '#fff', b: 700 });
    s += T(14, 282, 'temperatures vary slightly between books: learn the order', { sz: 9.5, c: INK3 });
    return s;
  });

  def('case-hardening', 'materials', 'Case hardening mild steel: hard case, tough core', 400, 230, function () {
    var s = '', cx = 100, cy = 112;
    s += C(cx, cy, 70, { f: WARM, s: INK, w: 1.6 }) + C(cx, cy, 62, { f: BLUEL, s: INK, w: 1 });
    for (var a = 0; a < 360; a += 15) { var r = a * Math.PI / 180; s += L(cx + 63 * Math.cos(r), cy + 63 * Math.sin(r), cx + 69 * Math.cos(r), cy + 69 * Math.sin(r), { s: WARMD, w: 0.6 }); }
    s += LD(cx + 52, cy - 40, 200, 40, 'hard, wear-resistant case:\ncarbon soaked into the surface', { sz: 10.5 });
    s += LD(cx + 10, cy + 10, 200, 100, 'tough, ductile core of\nlow carbon mild steel', { sz: 10.5 });
    s += T(200, 156, '1 heat mild steel to red\n2 dip in carbon powder (repeat)\n3 reheat and quench in water', { sz: 10.5, c: INK2 });
    s += T(100, 206, 'section through a pin or gear', { a: 'm', sz: 9.5, c: INK3 });
    return s;
  });

  def('polymer-structure', 'materials', 'Thermoplastics and thermosetting polymers', 400, 210, function () {
    var s = '';
    function chains(ox, cl) {
      var q = '';
      [['M10 20 Q40 5 70 25 T130 20 T170 30'], ['M10 50 Q50 40 80 60 T150 50 T170 60'], ['M10 85 Q40 70 90 90 T160 80 T170 95'], ['M10 115 Q60 100 100 118 T170 112']].forEach(function (d) { q += P(d[0].replace(/(-?\d+) (-?\d+)/g, function (m, a, b) { return (ox + Number(a)) + ' ' + (30 + Number(b)); }), { s: BLUE, w: 2.6 }); });
      if (cl) [[40, 47, 40, 78], [100, 52, 100, 85], [150, 55, 150, 88], [65, 85, 65, 112], [130, 82, 130, 115], [30, 115, 30, 140], [120, 118, 120, 145]].forEach(function (c) { q += L(ox + c[0], c[1], ox + c[2], c[3], { s: WARM, w: 2.6 }); });
      return q;
    }
    s += chains(10, false) + chains(214, true);
    s += VT(100, 168, 'Thermoplastic') + T(100, 184, 'no cross-links: softens when\nheated, can be reshaped, recycled', { a: 'm', sz: 9.5, c: INK3 });
    s += VT(304, 168, 'Thermoset') + T(304, 184, 'cross-links (orange) lock the\nshape: heat-resistant, cannot\nbe remoulded', { a: 'm', sz: 9.5, c: INK3 });
    return s;
  });

  def('polymer-stock-forms', 'materials', 'Polymer stock forms', 400, 230, function () {
    var s = '', names = ['Sheet', 'Rod and tube', 'Film', 'Granules', 'Filament', 'Foam block'];
    names.forEach(function (nm, i) {
      var x = 10 + (i % 3) * 128, y = 10 + Math.floor(i / 3) * 106, cx = x + 61, cy = y + 42, I = ISO(cx - 8, cy - 20, 0.9);
      s += R(x, y, 122, 100, { f: PAPER, s: LN2, w: 1 }, 10) + T(cx, y + 90, nm, { a: 'm', sz: 11.5, c: INK, b: 700, sans: true });
      if (i === 0) s += I.box(0, 0, 0, 60, 44, 4, 'b');
      if (i === 1) s += P('M' + (cx - 40) + ' ' + (cy - 6) + ' L' + (cx + 30) + ' ' + (cy - 20) + ' ', { s: INK, w: 10, cap: 'round' }) + P('M' + (cx - 40) + ' ' + (cy - 6) + ' L' + (cx + 30) + ' ' + (cy - 20), { s: BLUEL, w: 7, cap: 'round' }) + P('M' + (cx - 36) + ' ' + (cy + 18) + ' L' + (cx + 34) + ' ' + (cy + 4), { s: INK, w: 14, cap: 'butt' }) + P('M' + (cx - 36) + ' ' + (cy + 18) + ' L' + (cx + 34) + ' ' + (cy + 4), { s: BLUELL, w: 11, cap: 'butt' }) + E(cx + 34, cy + 4, 3, 7, { f: PAPER, s: INK, w: 1.2 });
      if (i === 2) s += C(cx - 24, cy, 16, { f: BLUELL, s: INK, w: 1.4 }) + C(cx - 24, cy, 5, { f: PAPER, s: INK, w: 1 }) + P('M' + (cx - 24) + ' ' + (cy + 16) + ' L' + (cx + 40) + ' ' + (cy + 16) + ' L' + (cx + 40) + ' ' + (cy - 6), { s: INK3, w: 1.2 });
      if (i === 3) for (var k = 0; k < 22; k++) s += E(cx - 30 + (k * 17) % 60, cy - 12 + (k * 11) % 28, 4, 3, { f: k % 3 ? BLUEL : WARML, s: INK, w: 0.8 });
      if (i === 4) s += C(cx, cy, 26, { f: BLUELL, s: INK, w: 1.4 }) + C(cx, cy, 20, { s: WARM, w: 4 }) + C(cx, cy, 8, { f: PAPER, s: INK, w: 1.2 }) + P('M' + (cx + 20) + ' ' + cy + ' Q' + (cx + 44) + ' ' + (cy + 6) + ' ' + (cx + 48) + ' ' + (cy + 28), { s: WARM, w: 2 });
      if (i === 5) s += I.box(0, 0, 0, 50, 36, 26, 'n') + [0, 1, 2, 3, 4].map(function (k) { var p = I.pt(10 + k * 8, 36, 6 + (k * 7) % 16); return C(p[0], p[1], 1.4, { f: INK3, s: 'none' }); }).join('');
    });
    return s;
  });

  def('composite-structure', 'materials', 'Composites: fibres or layers in a matrix', 400, 230, function () {
    var s = '', id1 = uid('c');
    s += VT(70, 20, 'GRP') + VT(200, 20, 'CFRP') + VT(330, 20, 'MF laminate');
    /* GRP: random chopped strands in resin */
    s += '<clipPath id="' + id1 + '"><rect x="16" y="34" width="108" height="100" rx="6"/></clipPath>' + R(16, 34, 108, 100, { f: WARML, s: INK, w: 1.4 }, 6);
    var g = '';
    for (var k = 0; k < 40; k++) { var x = 16 + (k * 37) % 108, y = 34 + (k * 53) % 100, a = (k * 47) % 180 * Math.PI / 180; g += L(x, y, x + 30 * Math.cos(a), y + 30 * Math.sin(a), { s: BLUE, w: 1.4 }); }
    s += G(g, { x: 'clip-path="url(#' + id1 + ')"' }) + T(70, 154, 'glass fibre mat in\npolyester resin', { a: 'm', sz: 9.5, c: INK3 });
    /* CFRP: woven layers */
    for (var r = 0; r < 6; r++) for (var c = 0; c < 6; c++) s += R(146 + c * 18, 34 + r * 17, 18, 17, { f: (r + c) % 2 ? '#2b3644' : '#4a5568', s: INK, w: 0.6 });
    for (var r2 = 0; r2 < 6; r2++) for (var c2 = 0; c2 < 6; c2++) s += L(146 + c2 * 18 + ((r2 + c2) % 2 ? 2 : 0), 34 + r2 * 17 + 8.5, 146 + c2 * 18 + 16, 34 + r2 * 17 + 8.5, { s: '#8a96a6', w: 0.6, o: (r2 + c2) % 2 ? 1 : 0 });
    s += T(200, 154, 'woven carbon fibre\nin epoxy resin', { a: 'm', sz: 9.5, c: INK3 });
    /* MF laminate layers */
    var layers = [['clear MF overlay', '#eef6ff'], ['printed decor paper', WARMM], ['kraft paper + resin', '#d9c39a'], ['kraft paper + resin', '#cfb78a'], ['kraft paper + resin', '#d9c39a']];
    layers.forEach(function (l, i) { s += R(276, 40 + i * 18, 108, 16, { f: l[1], s: INK, w: 1 }); s += T(330, 52 + i * 18, l[0], { a: 'm', sz: 8.5, c: INK }); });
    s += T(330, 154, 'pressed under heat\ninto one hard sheet', { a: 'm', sz: 9.5, c: INK3 });
    s += T(200, 210, 'fibres carry the load; the matrix holds them in place', { a: 'm', sz: 10, c: INK2 });
    return s;
  });

  def('smart-materials', 'materials', 'Smart materials: shape memory alloy, thermochromic, polymorph', 400, 250, function () {
    var s = '';
    s += VT(70, 20, 'Shape memory alloy') + VT(200, 20, 'Thermochromic') + VT(330, 20, 'Polymorph');
    /* SMA: bent cold, then straight when heated */
    s += P('M20 70 Q40 40 60 70 T100 70', { s: INK3, w: 3 }) + T(110, 74, 'bent', { sz: 9.5, c: INK3 });
    s += AR(60, 84, 60, 104, { c: WARM, w: 2, sz: 8 }) + T(68, 98, 'heat', { sz: 9.5, c: WARMD, b: 650 });
    s += L(20, 120, 110, 120, { s: INK, w: 3 }) + T(65, 140, 'returns to its\nremembered shape', { a: 'm', sz: 9.5, c: INK3 });
    s += T(70, 186, 'Nitinol (nickel–\ntitanium) wire:\nglasses, actuators,\nstents', { a: 'm', sz: 9.5, c: INK2 });
    /* thermochromic mug */
    var g = uid('tc');
    s += defs('<linearGradient id="' + g + '" x1="0" x2="1"><stop offset="0" stop-color="' + BLUE + '"/><stop offset="1" stop-color="' + WARM + '"/></linearGradient>');
    s += R(150, 52, 100, 14, { f: 'url(#' + g + ')', s: INK, w: 1 }, 3) + T(150, 80, 'cool', { sz: 9.5, c: BLUED }) + T(250, 80, 'hot', { a: 'e', sz: 9.5, c: WARMD });
    s += P('M166 96 L172 150 L218 150 L224 96 Z', { f: BLUEL, s: INK, w: 1.4 }) + P('M224 104 Q244 106 242 120 Q240 134 220 136', { s: INK, w: 3 }) + P('M180 90 q4 -8 0 -14 M196 90 q4 -8 0 -14', { s: WARM, w: 1.4 });
    s += T(200, 186, 'changes colour with\ntemperature and\nback: mugs, spoons', { a: 'm', sz: 9.5, c: INK2 });
    /* polymorph */
    s += P('M280 70 L286 110 L314 110 L320 70', { f: BLUELL, s: INK, w: 1.4 }) + P('M282 82 L318 82', { s: BLUE, w: 1.2 });
    for (var k = 0; k < 8; k++) s += C(290 + (k * 7) % 22, 92 + (k * 5) % 14, 2.4, { f: PAPER, s: INK, w: 0.8 });
    s += T(300, 128, '62 °C water', { a: 'm', sz: 9.5, c: BLUED, b: 650 });
    s += AR(326, 90, 346, 90, { c: INK, w: 1.4, sz: 7 }) + P('M352 76 Q372 70 378 88 Q384 106 366 110 Q350 112 352 96 Z', { f: PAPER, s: INK, w: 1.4 });
    s += T(330, 186, 'softens, mould by\nhand, sets hard;\nreusable: grips\nand models', { a: 'm', sz: 9.5, c: INK2 });
    return s;
  });

  def('metal-stock-forms', 'materials', 'Metal stock forms (sections)', 400, 300, function () {
    var s = '', h1 = uid('h'), list = ['Sheet', 'Plate', 'Flat bar', 'Square bar', 'Round bar', 'Hexagon bar', 'Round tube', 'Square tube', 'Angle', 'Channel', 'T-section', 'I-section'];
    s += defs(hatchDef(h1, 45, 4.5));
    list.forEach(function (nm, i) {
      var x = 8 + (i % 4) * 97, y = 8 + Math.floor(i / 4) * 96, cx = x + 46, cy = y + 38, f = 'url(#' + h1 + ')', st = { f: f, s: INK, w: 1.4 };
      s += R(x, y, 92, 90, { f: PAPER, s: LN2, w: 1 }, 9) + T(cx, y + 80, nm, { a: 'm', sz: 10.5, c: INK, b: 650, sans: true });
      if (i === 0) s += R(cx - 34, cy - 2, 68, 4, st);
      if (i === 1) s += R(cx - 34, cy - 8, 68, 16, st);
      if (i === 2) s += R(cx - 26, cy - 6, 52, 12, st);
      if (i === 3) s += R(cx - 18, cy - 18, 36, 36, st);
      if (i === 4) s += C(cx, cy, 20, st);
      if (i === 5) s += PG([0, 1, 2, 3, 4, 5].map(function (k) { var a = k * Math.PI / 3; return [cx + 21 * Math.cos(a), cy + 21 * Math.sin(a)]; }), st);
      if (i === 6) s += P('M' + (cx - 21) + ' ' + cy + ' a21 21 0 1 0 42 0 a21 21 0 1 0 -42 0 Z M' + (cx - 16) + ' ' + cy + ' a16 16 0 1 1 32 0 a16 16 0 1 1 -32 0 Z', { f: f, s: INK, w: 1.4, x: 'fill-rule="evenodd"' });
      if (i === 7) s += P('M' + (cx - 20) + ' ' + (cy - 20) + ' h40 v40 h-40 Z M' + (cx - 15) + ' ' + (cy - 15) + ' v30 h30 v-30 Z', { f: f, s: INK, w: 1.4, x: 'fill-rule="evenodd"' });
      if (i === 8) s += P('M' + (cx - 20) + ' ' + (cy - 22) + ' h6 v38 h36 v6 h-42 Z', st);
      if (i === 9) s += P('M' + (cx - 16) + ' ' + (cy - 22) + ' h32 v6 h-26 v32 h26 v6 h-32 Z', st);
      if (i === 10) s += P('M' + (cx - 22) + ' ' + (cy - 22) + ' h44 v6 h-19 v38 h-6 v-38 h-19 Z', st);
      if (i === 11) s += P('M' + (cx - 20) + ' ' + (cy - 22) + ' h40 v6 h-17 v32 h17 v6 h-40 v-6 h17 v-32 h-17 Z', st);
    });
    return s;
  });

  def('timber-stock-forms', 'materials', 'Timber and board stock forms', 400, 240, function () {
    var s = '', names = [['Rough sawn', 'straight from the mill'], ['PAR', 'planed all round'], ['Mouldings', 'shaped profiles'], ['Dowel', 'round rod'], ['Strip', 'small sections'], ['Sheet board', '2440 × 1220 mm']];
    names.forEach(function (nm, i) {
      var x = 10 + (i % 3) * 128, y = 10 + Math.floor(i / 3) * 112, cx = x + 61, cy = y + 40, I = ISO(cx - 4, cy - 22, 0.8);
      s += R(x, y, 122, 106, { f: PAPER, s: LN2, w: 1 }, 10) + T(cx, y + 82, nm[0], { a: 'm', sz: 11.5, c: INK, b: 700, sans: true }) + T(cx, y + 96, nm[1], { a: 'm', sz: 9, c: INK3 });
      if (i === 0) { s += I.box(0, 0, 0, 70, 22, 14, 'w'); var p = I.pt(70, 4, 12); s += P('M' + (p[0] - 22) + ' ' + (p[1] - 4) + ' l3 2 l3 -2 l3 2 l3 -2 l3 2', { s: INK3, w: 0.7 }); }
      if (i === 1) s += I.box(0, 0, 0, 70, 22, 14, 'n');
      if (i === 2) { s += P('M' + (cx - 30) + ' ' + (cy + 14) + ' L' + (cx - 30) + ' ' + (cy - 16) + ' A30 30 0 0 1 ' + cx + ' ' + (cy + 14) + ' Z', { f: WARML, s: INK, w: 1.4 }) + P('M' + (cx + 10) + ' ' + (cy + 14) + ' L' + (cx + 10) + ' ' + (cy - 16) + ' L' + (cx + 22) + ' ' + (cy - 16) + ' Q' + (cx + 22) + ' ' + (cy + 2) + ' ' + (cx + 40) + ' ' + (cy + 2) + ' L' + (cx + 40) + ' ' + (cy + 14) + ' Z', { f: WARML, s: INK, w: 1.4 }); }
      if (i === 3) s += I.cylZ(10, 10, 0, 7, 40, 'w');
      if (i === 4) s += I.box(0, 0, 0, 70, 8, 8, 'w') + I.box(0, 14, 0, 70, 12, 4, 'w');
      if (i === 5) s += I.box(0, 0, 0, 74, 44, 3, 'w');
    });
    return s;
  });

  /* =====================================================================================================
     TOOLS AND MACHINES (side views; steel in grey-blue, wood handles in warm tint)
     ===================================================================================================== */
  var STEEL = '#dfe6ee', STEEL2 = '#c3ceda', WOOD = '#f3dcbd', WOOD2 = '#e2bf91';
  function tiles(list, cols, tw, th, draw, o) {
    o = o || {};
    var s = '';
    list.forEach(function (nm, i) {
      var x = 8 + (i % cols) * (tw + 6), y = 8 + Math.floor(i / cols) * (th + 6), cx = x + tw / 2;
      s += R(x, y, tw, th, { f: PAPER, s: LN2, w: 1 }, 10) + T(cx, y + th - (nm[1] ? 22 : 10), nm[0], { a: 'm', sz: 11.5, c: INK, b: 700, sans: true });
      if (nm[1]) s += T(cx, y + th - 8, nm[1], { a: 'm', sz: 9, c: INK3 });
      s += draw(i, x, y, cx, y + (th - 26) / 2);
    });
    return s;
  }
  function handle(x, y, w, h) { return R(x, y - h / 2, w, h, { f: WOOD, s: INK, w: 1.3 }, h / 2.2); }

  def('marking-tools-wood', 'tools', 'Marking-out tools for wood', 400, 296, function () {
    return tiles([['Try square', 'mark 90° to an edge'], ['Marking gauge', 'line parallel to edge'], ['Marking knife', 'cuts a fine line'], ['Sliding bevel', 'set to any angle'], ['Mortise gauge', 'two pins: mortises'], ['Steel rule', 'measure in mm']], 3, 124, 136, function (i, x, y, cx, cy) {
      if (i === 0) return R(cx - 40, cy - 34, 16, 66, { f: WOOD, s: INK, w: 1.3 }) + R(cx - 24, cy - 34, 66, 12, { f: STEEL, s: INK, w: 1.3 }) + C(cx - 32, cy - 26, 1.6, { f: INK, s: 'none' }) + C(cx - 32, cy + 18, 1.6, { f: INK, s: 'none' }) + P('M' + (cx - 24) + ' ' + (cy - 20) + ' l6 6', { s: WARM, w: 1.6 });
      if (i === 1) return R(cx - 46, cy - 4, 92, 9, { f: WOOD, s: INK, w: 1.3 }) + R(cx - 4, cy - 26, 20, 52, { f: WOOD2, s: INK, w: 1.3 }, 3) + R(cx + 2, cy - 34, 8, 8, { f: STEEL, s: INK, w: 1 }) + L(cx - 42, cy + 5, cx - 42, cy + 12, { s: WARM, w: 2 }) + T(cx - 42, cy + 24, 'spur', { a: 'm', sz: 8.5, c: WARMD });
      if (i === 2) return handle(cx - 46, cy, 50, 14) + PG([[cx + 4, cy - 6], [cx + 40, cy - 6], [cx + 46, cy + 6], [cx + 4, cy + 6]], { f: STEEL, s: INK, w: 1.3 }) + L(cx + 40, cy - 6, cx + 46, cy + 6, { s: WARM, w: 1.6 });
      if (i === 3) return R(cx - 44, cy + 2, 56, 14, { f: WOOD, s: INK, w: 1.3 }, 3) + PG([[cx + 4, cy + 9], [cx + 44, cy - 26], [cx + 50, cy - 20], [cx + 10, cy + 15]], { f: STEEL, s: INK, w: 1.3 }) + C(cx + 6, cy + 9, 4, { f: PAPER, s: INK, w: 1.2 }) + P('M' + (cx + 24) + ' ' + (cy + 9) + ' A18 18 0 0 0 ' + (cx + 19) + ' ' + (cy - 4), { s: WARM, w: 1.4 });
      if (i === 4) return R(cx - 46, cy - 4, 92, 9, { f: WOOD, s: INK, w: 1.3 }) + R(cx - 4, cy - 26, 20, 52, { f: WOOD2, s: INK, w: 1.3 }, 3) + L(cx - 42, cy + 5, cx - 42, cy + 12, { s: WARM, w: 2 }) + L(cx - 36, cy + 5, cx - 36, cy + 12, { s: WARM, w: 2 }) + R(cx + 16, cy + 18, 14, 6, { f: STEEL, s: INK, w: 1 });
      if (i === 5) { var q = R(cx - 50, cy - 8, 100, 16, { f: STEEL, s: INK, w: 1.3 }); for (var k = 0; k <= 40; k++) q += L(cx - 48 + k * 2.4, cy - 8, cx - 48 + k * 2.4, cy - 8 + (k % 10 ? (k % 5 ? 3 : 5) : 7), { s: INK, w: 0.6 }); return q + T(cx - 48, cy + 5, '0', { sz: 7, c: INK }) + T(cx - 24, cy + 5, '10', { a: 'm', sz: 7, c: INK }); }
      return '';
    });
  });

  def('marking-tools-metal', 'tools', 'Marking-out tools for metal and plastic', 400, 296, function () {
    return tiles([['Scriber', 'scratches a line'], ['Engineer’s square', 'all steel, 90°'], ['Odd-leg callipers', 'line parallel to edge'], ['Dividers', 'scribe circles, arcs'], ['Centre punch', 'dot for a drill'], ['Engineer’s blue', 'makes lines show']], 3, 124, 136, function (i, x, y, cx, cy) {
      if (i === 0) { var q = R(cx - 26, cy - 4, 52, 8, { f: STEEL2, s: INK, w: 1.2 }, 3); for (var k = 0; k < 10; k++) q += L(cx - 22 + k * 5, cy - 4, cx - 19 + k * 5, cy + 4, { s: INK3, w: 0.7 }); return q + PG([[cx + 26, cy - 3], [cx + 50, cy], [cx + 26, cy + 3]], { f: STEEL, s: INK, w: 1.1 }) + PG([[cx - 26, cy - 3], [cx - 48, cy], [cx - 26, cy + 3]], { f: STEEL, s: INK, w: 1.1 }); }
      if (i === 1) return R(cx - 40, cy - 34, 14, 66, { f: STEEL2, s: INK, w: 1.3 }) + R(cx - 26, cy - 34, 66, 9, { f: STEEL, s: INK, w: 1.3 });
      if (i === 2) return C(cx, cy - 32, 5, { f: STEEL2, s: INK, w: 1.2 }) + L(cx - 3, cy - 28, cx - 18, cy + 30, { s: INK, w: 3 }) + P('M' + (cx + 3) + ' ' + (cy - 28) + ' Q' + (cx + 24) + ' ' + (cy) + ' ' + (cx + 18) + ' ' + (cy + 30) + ' L' + (cx + 10) + ' ' + (cy + 30), { s: INK, w: 3 }) + C(cx - 18, cy + 31, 2, { f: WARM, s: 'none' });
      if (i === 3) return C(cx, cy - 32, 5, { f: STEEL2, s: INK, w: 1.2 }) + L(cx - 3, cy - 28, cx - 22, cy + 30, { s: INK, w: 3 }) + L(cx + 3, cy - 28, cx + 22, cy + 30, { s: INK, w: 3 }) + P('M' + (cx - 14) + ' ' + (cy + 6) + ' Q' + cx + ' ' + (cy + 2) + ' ' + (cx + 14) + ' ' + (cy + 6), { s: INK, w: 1.2 }) + P('M' + (cx - 30) + ' ' + (cy + 34) + ' A30 10 0 0 0 ' + (cx + 30) + ' ' + (cy + 34), { s: WARM, w: 1.2, d: '3 2' });
      if (i === 4) { var q2 = R(cx - 34, cy - 6, 56, 12, { f: STEEL2, s: INK, w: 1.2 }); for (var m = 0; m < 10; m++) q2 += L(cx - 30 + m * 5, cy - 6, cx - 27 + m * 5, cy + 6, { s: INK3, w: 0.7 }); return q2 + PG([[cx + 22, cy - 6], [cx + 36, cy - 2], [cx + 44, cy], [cx + 36, cy + 2], [cx + 22, cy + 6]], { f: STEEL, s: INK, w: 1.2 }) + R(cx - 40, cy - 4, 6, 8, { f: STEEL, s: INK, w: 1 }) + T(cx + 44, cy + 16, '90°', { a: 'm', sz: 8.5, c: WARMD }); }
      if (i === 5) return R(cx - 40, cy - 10, 80, 34, { f: '#2a5fb5', s: INK, w: 1.2 }, 3) + L(cx - 34, cy + 4, cx + 30, cy + 4, { s: '#e8eef6', w: 1 }) + L(cx - 34, cy + 14, cx + 20, cy - 4, { s: '#e8eef6', w: 1 }) + R(cx - 12, cy - 34, 24, 24, { f: BLUEL, s: INK, w: 1.2 }, 3);
      return '';
    });
  });

  def('face-side-edge', 'tools', 'Face side and face edge: the datums for marking wood', 400, 230, function () {
    var s = '', I = ISO(170, 80, 1.4);
    s += I.box(0, 0, 0, 140, 40, 16, 'w');
    var t = I.pt(60, 18, 16);
    s += P('M' + (t[0] - 10) + ' ' + (t[1] + 6) + ' C' + (t[0] - 4) + ' ' + (t[1] - 14) + ' ' + (t[0] + 10) + ' ' + (t[1] - 4) + ' ' + (t[0] + 2) + ' ' + (t[1] + 6) + ' L' + (t[0] + 18) + ' ' + (t[1] + 8), { s: WARM, w: 2.2 });
    var e = I.pt(64, 40, 8);
    s += PL([[e[0] - 6, e[1] + 6], [e[0], e[1] - 6], [e[0] + 6, e[1] + 6]], { s: WARM, w: 2.2 });
    s += LD(t[0] + 4, t[1] - 4, 290, 60, 'face side mark', { sz: 11, c: WARMD, b: 650 });
    s += LD(e[0], e[1] + 4, 14, 200, 'face edge mark, pointing\nto the face side', { a: 's', sz: 11, c: WARMD, b: 650 });
    s += T(14, 20, 'plane and check these two first, then measure\nand mark everything from them', { sz: 10.5, c: INK3 });
    return s;
  });

  def('marking-out-metal', 'tools', 'Marking out a metal plate', 400, 250, function () {
    var s = '', x0 = 20, y0 = 40, w = 210, h = 140;
    s += R(x0, y0, w, h, { f: '#3d6fc0', s: INK, w: 1.6 }, 2);
    s += L(x0 + 30, y0, x0 + 30, y0 + h, { s: '#e8eef6', w: 1.1 }) + L(x0, y0 + 40, x0 + w, y0 + 40, { s: '#e8eef6', w: 1.1 });
    s += C(x0 + 150, y0 + 80, 36, { s: '#e8eef6', w: 1.1 }) + L(x0 + 140, y0 + 80, x0 + 160, y0 + 80, { s: '#e8eef6', w: 0.8 }) + L(x0 + 150, y0 + 70, x0 + 150, y0 + 90, { s: '#e8eef6', w: 0.8 }) + C(x0 + 150, y0 + 80, 2, { f: WARM, s: 'none' });
    /* odd-leg callipers against the left edge */
    s += L(x0 - 2, y0 + 110, x0 + 26, y0 + 70, { s: INK, w: 3 }) + L(x0 + 30, y0 + 70, x0 + 30, y0 + 112, { s: WARM, w: 1.4, d: '3 2' }) + PG([[x0 - 6, y0 + 112], [x0 + 2, y0 + 112], [x0 - 2, y0 + 120]], { f: INK, s: 'none' });
    s += LD(x0 + 30, y0 + 20, 256, 30, 'line parallel to\nthe datum edge\n(odd-leg callipers)', { sz: 10.5 });
    s += LD(x0 + 150, y0 + 80, 256, 108, 'centre punched,\nthen circle scribed\nwith dividers', { sz: 10.5 });
    s += LD(x0 + 100, y0 + 40, 256, 156, 'line square to the\nedge (engineer’s\nsquare and scriber)', { sz: 10.5 });
    s += T(x0, y0 + h + 30, 'datum edges filed straight and square first', { sz: 10.5, c: INK3 });
    s += T(x0, y0 - 10, 'surface coated with engineer’s blue', { sz: 10.5, c: BLUED });
    return s;
  });

  def('surface-plate', 'tools', 'Marking from a datum surface: surface plate and scribing block', 400, 250, function () {
    var s = '';
    s += R(20, 196, 360, 18, { f: STEEL2, s: INK, w: 1.6 }) + L(20, 214, 380, 214, { s: INK, w: 1 }) + T(200, 236, 'surface plate: a flat datum surface', { a: 'm', sz: 10.5, c: INK3 });
    /* scribing block */
    s += R(40, 176, 60, 20, { f: STEEL, s: INK, w: 1.4 }, 3) + L(70, 176, 70, 60, { s: INK, w: 3 }) + C(70, 112, 5, { f: PAPER, s: INK, w: 1.4 }) + L(70, 112, 136, 104, { s: INK, w: 2.2 }) + PG([[136, 102], [144, 104], [136, 106]], { f: WARM, s: 'none' });
    s += T(70, 50, 'scribing block', { a: 'm', sz: 10.5, c: INK, b: 650 });
    /* work against angle plate */
    s += R(150, 92, 80, 104, { f: '#3d6fc0', s: INK, w: 1.4 }) + L(150, 104, 230, 104, { s: '#e8eef6', w: 1 });
    s += P('M232 196 L232 70 L252 70 L252 176 L300 176 L300 196 Z', { f: STEEL, s: INK, w: 1.4 }) + T(266, 62, 'angle plate', { a: 'm', sz: 10.5, c: INK, b: 650 });
    s += R(222, 120, 18, 14, { f: STEEL2, s: INK, w: 1 }) + T(190, 86, 'work', { a: 'm', sz: 10, c: INK3 });
    /* vee block with bar */
    s += P('M310 196 L310 150 L330 150 L345 168 L360 150 L380 150 L380 196 Z', { f: STEEL, s: INK, w: 1.4 }) + C(345, 150, 17, { f: STEEL2, s: INK, w: 1.4 }) + T(345, 118, 'vee block', { a: 'm', sz: 10.5, c: INK, b: 650 }) + T(345, 132, 'holds round bar', { a: 'm', sz: 9, c: INK3 });
    return s;
  });

  def('vernier-scale', 'tools', 'Reading a vernier calliper scale (example: 23.4 mm)', 400, 230, function () {
    var s = '', x0 = 20, px = 8.4, y = 92;
    /* show main scale 15 to 40 mm */
    function X(mm) { return x0 + (mm - 15) * px; }
    s += R(x0 - 6, y - 46, 376, 46, { f: STEEL, s: INK, w: 1.4 });
    for (var m = 15; m <= 59; m++) { if (X(m) > 386) break; var len = m % 10 === 0 ? 22 : m % 5 === 0 ? 16 : 10; s += L(X(m), y, X(m), y - len, { s: m === 27 ? WARM : INK, w: m === 27 ? 2 : 1 }); if (m % 10 === 0) s += T(X(m), y - 26, String(m / 10), { a: 'm', sz: 11, c: INK, b: 700 }); }
    s += T(x0 - 6, y - 52, 'main scale (cm)', { sz: 9.5, c: INK3 });
    s += R(X(23.4) - 10, y, 120, 40, { f: BLUELL, s: INK, w: 1.4 });
    for (var k = 0; k <= 10; k++) { var xv = X(23.4 + 0.9 * k); s += L(xv, y, xv, y + (k % 5 === 0 ? 16 : 10), { s: k === 4 ? WARM : INK, w: k === 4 ? 2 : 1 }); if (k % 5 === 0) s += T(xv, y + 28, String(k), { a: 'm', sz: 10.5, c: INK, b: 700 }); }
    s += T(X(23.4) - 14, y + 14, 'vernier', { a: 'e', sz: 9, c: INK3 });
    s += AR(X(23.4), y + 58, X(23.4), y + 44, { c: BLUE, w: 1.6, sz: 7 }) + T(X(23.4), y + 72, 'zero is past 23 mm', { a: 'm', sz: 10.5, c: BLUED, b: 650 });
    s += AR(X(27), y + 58, X(27), y + 20, { c: WARM, w: 1.6, sz: 7 }) + T(X(27) + 30, y + 92, '4th line lines up: + 0.4 mm', { a: 'm', sz: 10.5, c: WARMD, b: 650 });
    s += T(200, 222, 'reading = 23 + 0.4 = 23.4 mm (to 0.1 mm)', { a: 'm', sz: 11.5, c: INK, b: 700 });
    return s;
  });

  def('saws', 'tools', 'Hand saws for wood, metal and plastic', 400, 296, function () {
    return tiles([['Tenon saw', 'straight cuts, joints'], ['Panel saw', 'cuts large boards'], ['Coping saw', 'curves in wood'], ['Hacksaw', 'metal and plastic'], ['Junior hacksaw', 'small metal work'], ['Piercing saw', 'fine curves in metal']], 3, 124, 136, function (i, x, y, cx, cy) {
      if (i === 0) return PG([[cx - 30, cy - 10], [cx + 46, cy - 10], [cx + 46, cy + 20], [cx - 30, cy + 20]], { f: STEEL, s: INK, w: 1.2 }) + R(cx - 30, cy - 16, 78, 8, { f: STEEL2, s: INK, w: 1.2 }) + P('M' + (cx - 30) + ' ' + (cy + 20) + Array.from({ length: 19 }, function (u, k) { return ' l2 ' + (k % 2 ? -3 : 3); }).join(''), { s: INK, w: 0.8 }) + P('M' + (cx - 30) + ' ' + (cy - 16) + ' L' + (cx - 52) + ' ' + (cy - 16) + ' Q' + (cx - 56) + ' ' + (cy + 14) + ' ' + (cx - 34) + ' ' + (cy + 16) + ' Z', { f: WOOD, s: INK, w: 1.3 });
      if (i === 1) return PG([[cx - 26, cy - 14], [cx + 50, cy - 2], [cx + 50, cy + 12], [cx - 26, cy + 18]], { f: STEEL, s: INK, w: 1.2 }) + P('M' + (cx - 26) + ' ' + (cy - 14) + ' L' + (cx - 50) + ' ' + (cy - 14) + ' Q' + (cx - 54) + ' ' + (cy + 18) + ' ' + (cx - 30) + ' ' + (cy + 18) + ' Z', { f: WOOD, s: INK, w: 1.3 });
      if (i === 2) return P('M' + (cx - 30) + ' ' + (cy + 14) + ' L' + (cx - 30) + ' ' + (cy - 24) + ' L' + (cx + 36) + ' ' + (cy - 24) + ' L' + (cx + 36) + ' ' + (cy + 14), { s: INK, w: 3 }) + L(cx - 30, cy + 12, cx + 36, cy + 12, { s: INK, w: 0.9 }) + handle(cx - 36, cy + 26, 12, 30) + R(cx - 37, cy + 14, 14, 24, { f: WOOD, s: INK, w: 1.3 }, 5);
      if (i === 3) return P('M' + (cx - 34) + ' ' + (cy + 12) + ' L' + (cx - 34) + ' ' + (cy - 20) + ' L' + (cx + 46) + ' ' + (cy - 20) + ' L' + (cx + 46) + ' ' + (cy + 12), { s: BLUED, w: 3.4 }) + L(cx - 34, cy + 10, cx + 46, cy + 10, { s: INK, w: 1.2 }) + P('M' + (cx - 34) + ' ' + (cy - 4) + ' L' + (cx - 54) + ' ' + (cy + 4) + ' Q' + (cx - 58) + ' ' + (cy + 24) + ' ' + (cx - 42) + ' ' + (cy + 26) + ' L' + (cx - 34) + ' ' + (cy + 14), { f: BLUEL, s: INK, w: 1.3 }) + C(cx + 46, cy + 12, 3, { f: STEEL, s: INK, w: 1 });
      if (i === 4) return P('M' + (cx - 30) + ' ' + (cy + 10) + ' Q' + (cx + 4) + ' ' + (cy - 34) + ' ' + (cx + 40) + ' ' + (cy + 10), { s: INK, w: 3 }) + L(cx - 30, cy + 10, cx + 40, cy + 10, { s: INK, w: 1 }) + R(cx - 44, cy + 4, 20, 10, { f: BLUEL, s: INK, w: 1.2 }, 4);
      if (i === 5) return P('M' + (cx - 30) + ' ' + (cy + 14) + ' L' + (cx - 30) + ' ' + (cy - 24) + ' L' + (cx + 40) + ' ' + (cy - 24) + ' L' + (cx + 40) + ' ' + (cy + 14), { s: INK, w: 2.4 }) + L(cx - 30, cy + 12, cx + 40, cy + 12, { s: INK, w: 0.6 }) + R(cx - 36, cy + 14, 12, 24, { f: WOOD, s: INK, w: 1.3 }, 5);
      return '';
    });
  });

  def('power-saws', 'tools', 'Powered saws: scroll saw, band saw and jigsaw', 400, 200, function () {
    return tiles([['Scroll saw', 'fine curves'], ['Band saw', 'straight or curved'], ['Jigsaw', 'portable, curves']], 3, 124, 180, function (i, x, y, cx, cy) {
      if (i === 0) return P('M' + (cx - 40) + ' ' + (cy + 46) + ' L' + (cx - 40) + ' ' + (cy - 44) + ' L' + (cx + 20) + ' ' + (cy - 44) + ' L' + (cx + 20) + ' ' + (cy - 30), { s: BLUED, w: 6 }) + L(cx + 20, cy - 30, cx + 20, cy + 30, { s: INK, w: 1 }) + R(cx - 20, cy + 4, 70, 6, { f: STEEL2, s: INK, w: 1.2 }) + R(cx - 48, cy + 46, 100, 10, { f: STEEL, s: INK, w: 1.2 }) + AR(cx + 28, cy - 10, cx + 28, cy - 24, { c: WARM, w: 1.4, sz: 6, both: true });
      if (i === 1) return R(cx - 30, cy - 50, 56, 110, { f: '#eef2f7', s: INK, w: 1.4 }, 10) + C(cx - 2, cy - 30, 18, { s: INK, w: 1.2 }) + C(cx - 2, cy + 40, 18, { s: INK, w: 1.2 }) + L(cx + 16, cy - 30, cx + 16, cy + 40, { s: WARM, w: 1.4 }) + R(cx - 6, cy + 8, 56, 6, { f: STEEL2, s: INK, w: 1.2 });
      if (i === 2) return P('M' + (cx - 34) + ' ' + (cy - 10) + ' Q' + (cx - 34) + ' ' + (cy - 30) + ' ' + (cx - 10) + ' ' + (cy - 30) + ' L' + (cx + 30) + ' ' + (cy - 30) + ' Q' + (cx + 40) + ' ' + (cy - 30) + ' ' + (cx + 40) + ' ' + (cy - 14) + ' L' + (cx + 40) + ' ' + (cy + 4) + ' L' + (cx - 34) + ' ' + (cy + 4) + ' Z', { f: BLUEL, s: INK, w: 1.4 }) + R(cx - 40, cy + 4, 86, 6, { f: STEEL2, s: INK, w: 1.2 }) + L(cx + 2, cy + 10, cx + 2, cy + 40, { s: INK, w: 2 }) + AR(cx + 12, cy + 22, cx + 12, cy + 38, { c: WARM, w: 1.4, sz: 6, both: true });
      return '';
    });
  });

  def('holding-devices', 'tools', 'Holding work securely', 400, 296, function () {
    return tiles([['Bench vice', 'wood, jaws lined'], ['Engineer’s vice', 'metal, soft jaws'], ['Machine vice', 'on the drill table'], ['G-clamp', 'holds work to bench'], ['Sash clamp', 'long frames, glue-ups'], ['Bench hook', 'sawing small pieces']], 3, 124, 136, function (i, x, y, cx, cy) {
      if (i === 0) return R(cx - 46, cy - 26, 20, 56, { f: WOOD, s: INK, w: 1.3 }) + R(cx - 26, cy - 26, 20, 56, { f: WOOD, s: INK, w: 1.3 }) + R(cx - 6, cy - 6, 40, 6, { f: STEEL2, s: INK, w: 1 }) + R(cx - 6, cy + 10, 40, 6, { f: STEEL2, s: INK, w: 1 }) + L(cx + 34, cy + 5, cx + 50, cy + 5, { s: INK, w: 3 }) + L(cx + 50, cy - 8, cx + 50, cy + 18, { s: INK, w: 3, cap: 'round' });
      if (i === 1) return R(cx - 40, cy + 26, 76, 8, { f: STEEL2, s: INK, w: 1.2 }) + P('M' + (cx - 36) + ' ' + (cy + 26) + ' L' + (cx - 36) + ' ' + (cy - 20) + ' L' + (cx - 16) + ' ' + (cy - 20) + ' L' + (cx - 16) + ' ' + (cy + 26), { f: BLUEL, s: INK, w: 1.3 }) + P('M' + (cx - 10) + ' ' + (cy + 26) + ' L' + (cx - 10) + ' ' + (cy - 20) + ' L' + (cx + 8) + ' ' + (cy - 20) + ' L' + (cx + 8) + ' ' + (cy + 4) + ' L' + (cx + 36) + ' ' + (cy + 4) + ' L' + (cx + 36) + ' ' + (cy + 26), { f: BLUEL, s: INK, w: 1.3 }) + R(cx - 16, cy - 20, 6, 14, { f: WARM, s: INK, w: 0.8 }) + L(cx + 36, cy + 14, cx + 50, cy + 14, { s: INK, w: 3 }) + L(cx + 50, cy + 2, cx + 50, cy + 26, { s: INK, w: 3, cap: 'round' });
      if (i === 2) return R(cx - 46, cy + 8, 92, 18, { f: STEEL2, s: INK, w: 1.3 }) + R(cx - 40, cy - 10, 18, 18, { f: STEEL, s: INK, w: 1.3 }) + R(cx + 4, cy - 10, 18, 18, { f: STEEL, s: INK, w: 1.3 }) + R(cx - 22, cy - 6, 26, 14, { f: '#3d6fc0', s: INK, w: 1 }) + L(cx + 46, cy + 17, cx + 56, cy + 17, { s: INK, w: 3 });
      if (i === 3) return P('M' + (cx - 20) + ' ' + (cy - 34) + ' L' + (cx + 20) + ' ' + (cy - 34) + ' Q' + (cx + 36) + ' ' + (cy - 34) + ' ' + (cx + 36) + ' ' + (cy - 18) + ' L' + (cx + 36) + ' ' + (cy + 14) + ' Q' + (cx + 36) + ' ' + (cy + 30) + ' ' + (cx + 20) + ' ' + (cy + 30) + ' L' + (cx - 20) + ' ' + (cy + 30), { s: BLUED, w: 6 }) + L(cx - 20, cy - 22, cx - 20, cy + 30, { s: INK, w: 3 }) + R(cx - 26, cy - 28, 12, 6, { f: STEEL, s: INK, w: 1 }) + L(cx - 32, cy + 36, cx - 8, cy + 36, { s: INK, w: 3, cap: 'round' });
      if (i === 4) return R(cx - 54, cy + 4, 108, 7, { f: STEEL2, s: INK, w: 1.2 }) + R(cx - 50, cy - 12, 10, 16, { f: BLUEL, s: INK, w: 1.2 }) + R(cx + 34, cy - 12, 10, 16, { f: BLUEL, s: INK, w: 1.2 }) + L(cx + 44, cy - 6, cx + 56, cy - 6, { s: INK, w: 3 }) + R(cx - 40, cy - 10, 74, 14, { f: WOOD, s: INK, w: 1.2 });
      if (i === 5) return R(cx - 46, cy - 6, 92, 14, { f: WOOD, s: INK, w: 1.3 }) + R(cx - 46, cy - 18, 16, 12, { f: WOOD2, s: INK, w: 1.3 }) + R(cx + 30, cy + 8, 16, 12, { f: WOOD2, s: INK, w: 1.3 }) + R(cx - 26, cy - 14, 40, 8, { f: WARML, s: INK, w: 1 });
      return '';
    });
  });

  def('files', 'tools', 'Files: shapes and filing methods', 400, 290, function () {
    var s = '', shapes = ['Flat', 'Hand', 'Half round', 'Round', 'Square', 'Three square'];
    shapes.forEach(function (nm, i) {
      var cx = 34 + i * 64, cy = 46;
      if (i === 0) s += R(cx - 20, cy - 5, 40, 10, { f: STEEL, s: INK, w: 1.3 });
      if (i === 1) s += R(cx - 20, cy - 5, 40, 10, { f: STEEL, s: INK, w: 1.3 }) + L(cx + 20, cy - 5, cx + 20, cy + 5, { s: WARM, w: 3 });
      if (i === 2) s += P('M' + (cx - 20) + ' ' + (cy + 5) + ' L' + (cx + 20) + ' ' + (cy + 5) + ' Q' + cx + ' ' + (cy - 14) + ' ' + (cx - 20) + ' ' + (cy + 5) + ' Z', { f: STEEL, s: INK, w: 1.3 });
      if (i === 3) s += C(cx, cy, 8, { f: STEEL, s: INK, w: 1.3 });
      if (i === 4) s += R(cx - 8, cy - 8, 16, 16, { f: STEEL, s: INK, w: 1.3 });
      if (i === 5) s += PG([[cx, cy - 10], [cx + 11, cy + 8], [cx - 11, cy + 8]], { f: STEEL, s: INK, w: 1.3 });
      s += T(cx, cy + 30, nm, { a: 'm', sz: 10, c: INK, b: 650 });
    });
    s += T(14, 18, 'sections', { sz: 10, c: INK3 }) + T(222, 92, 'hand file: one safe edge (orange) has no teeth', { a: 'm', sz: 9.5, c: WARMD });
    /* file in side view */
    var fy = 126;
    s += handle(30, fy, 50, 18) + L(80, fy, 96, fy, { s: INK, w: 4 }) + PG([[96, fy - 8], [330, fy - 6], [348, fy], [330, fy + 6], [96, fy + 8]], { f: STEEL, s: INK, w: 1.3 });
    for (var k = 0; k < 44; k++) s += L(104 + k * 5, fy - 7, 108 + k * 5, fy + 7, { s: INK3, w: 0.7 });
    s += T(54, fy + 26, 'handle', { a: 'm', sz: 9.5, c: INK3 }) + T(88, fy - 12, 'tang', { a: 'm', sz: 9.5, c: INK3 }) + T(220, fy + 24, 'teeth cut on the push stroke', { a: 'm', sz: 9.5, c: INK3 });
    /* cross filing and draw filing */
    s += R(40, 196, 120, 30, { f: '#c3ceda', s: INK, w: 1.2 }) + L(70, 176, 130, 248, { s: INK, w: 6, cap: 'round' }) + AR(140, 214, 160, 238, { c: BLUE, w: 1.8, sz: 8 }) + AR(60, 190, 40, 168, { c: BLUE, w: 1.2, sz: 6 });
    s += T(100, 274, 'cross filing: removes metal', { a: 'm', sz: 10, c: INK, b: 650 });
    s += R(240, 196, 120, 30, { f: '#c3ceda', s: INK, w: 1.2 }) + L(300, 170, 300, 252, { s: INK, w: 6, cap: 'round' }) + AR(250, 186, 350, 186, { c: BLUE, w: 1.8, sz: 8, both: true });
    s += T(300, 274, 'draw filing: smooth finish', { a: 'm', sz: 10, c: INK, b: 650 });
    return s;
  });

  def('rasp-surform-spokeshave', 'tools', 'Shaping wood: rasp, Surform and spokeshave', 400, 180, function () {
    return tiles([['Rasp', 'coarse, fast'], ['Surform', 'open blade, no clogging'], ['Spokeshave', 'curved edges']], 3, 124, 160, function (i, x, y, cx, cy) {
      if (i === 0) { var q = handle(cx - 54, cy, 30, 14) + R(cx - 24, cy - 8, 76, 16, { f: STEEL, s: INK, w: 1.2 }, 3); for (var k = 0; k < 30; k++) q += C(cx - 20 + (k % 15) * 4.8, cy - 3 + (k > 14 ? 6 : 0), 1, { f: INK, s: 'none' }); return q; }
      if (i === 1) { var q2 = R(cx - 50, cy - 12, 100, 24, { f: BLUEL, s: INK, w: 1.3 }, 6) + R(cx - 40, cy - 6, 80, 12, { f: STEEL, s: INK, w: 1 }); for (var m = 0; m < 14; m++) q2 += L(cx - 38 + m * 5.6, cy - 5, cx - 34 + m * 5.6, cy + 5, { s: INK, w: 0.8 }); return q2 + handle(cx - 50, cy + 22, 34, 10) + handle(cx + 16, cy + 22, 34, 10); }
      if (i === 2) return P('M' + (cx - 54) + ' ' + (cy + 4) + ' Q' + (cx - 30) + ' ' + (cy - 8) + ' ' + (cx - 14) + ' ' + (cy - 4) + ' L' + (cx + 14) + ' ' + (cy - 4) + ' Q' + (cx + 30) + ' ' + (cy - 8) + ' ' + (cx + 54) + ' ' + (cy + 4), { s: INK, w: 7, cap: 'round' }) + R(cx - 14, cy - 10, 28, 14, { f: STEEL, s: INK, w: 1.2 }, 2) + L(cx - 12, cy + 4, cx + 12, cy + 4, { s: WARM, w: 1.6 });
      return '';
    });
  });

  def('smoothing-plane', 'tools', 'Parts of a smoothing plane', 400, 250, function () {
    var s = '';
    s += P('M40 180 L360 180 L360 168 L52 168 Z', { f: STEEL2, s: INK, w: 1.6 });
    s += P('M60 168 L60 150 L340 150 L340 168', { f: BLUEL, s: INK, w: 1.4 });
    s += C(80, 132, 16, { f: WOOD, s: INK, w: 1.4 }) + R(74, 140, 12, 12, { f: WOOD2, s: INK, w: 1 });
    s += P('M150 150 L196 66 L214 72 L176 150 Z', { f: STEEL, s: INK, w: 1.4 });
    s += P('M168 150 L214 66 L226 68 L190 150 Z', { f: STEEL2, s: INK, w: 1.2 });
    s += P('M146 168 L156 150 L176 150 L168 168 Z', { f: '#c9d4e0', s: INK, w: 1 }) + L(147, 168, 151, 176, { s: WARM, w: 2.4 });
    s += P('M176 132 L206 80 L222 84 L196 134 Z', { f: BLUEM, s: INK, w: 1.2 }) + C(204, 96, 4, { f: PAPER, s: INK, w: 1 });
    s += P('M270 150 Q262 104 282 86 Q302 74 316 96 L322 112 L300 116 Q292 124 300 150 Z', { f: WOOD, s: INK, w: 1.4 });
    s += C(226, 150, 8, { f: STEEL, s: INK, w: 1.2 });
    s += LD(80, 124, 24, 104, 'knob', { a: 's', sz: 10.5 }) + LD(300, 92, 330, 40, 'handle (tote)', { a: 'm', dy: -4, sz: 10.5 });
    s += LD(208, 74, 196, 26, 'blade (cutting iron)', { a: 'm', dy: -2, sz: 10.5 }) + LD(200, 100, 136, 54, 'lever cap', { a: 'e', sz: 10.5 });
    s += LD(186, 118, 136, 84, 'cap iron', { a: 'e', sz: 10.5 }) + LD(226, 150, 254, 216, 'depth adjuster', { a: 'm', dy: 0, sz: 10.5 });
    s += LD(160, 160, 120, 216, 'frog', { a: 'm', dy: 0, sz: 10.5 }) + LD(150, 176, 60, 236, 'mouth', { a: 'm', dy: 0, sz: 10.5 }) + LD(300, 180, 320, 216, 'sole', { a: 'm', dy: 0, sz: 10.5 });
    return s;
  });

  def('chisels', 'tools', 'Chisels and gouges', 400, 200, function () {
    return tiles([['Firmer', 'general, strong'], ['Bevel edge', 'into corners'], ['Mortise', 'thick, for levering'], ['Gouge', 'curved blade']], 4, 90, 180, function (i, x, y, cx, cy) {
      var q = R(cx - 7, cy - 66, 14, 44, { f: WOOD, s: INK, w: 1.3 }, 5) + R(cx - 4, cy - 22, 8, 8, { f: STEEL2, s: INK, w: 1 });
      if (i === 0) q += R(cx - 9, cy - 14, 18, 66, { f: STEEL, s: INK, w: 1.3 }) + PG([[cx - 9, cy + 52], [cx + 9, cy + 52], [cx + 9, cy + 58]], { f: STEEL2, s: INK, w: 1 });
      if (i === 1) q += PG([[cx - 9, cy - 14], [cx + 9, cy - 14], [cx + 9, cy + 52], [cx - 9, cy + 52]], { f: STEEL, s: INK, w: 1.3 }) + L(cx - 6, cy - 14, cx - 6, cy + 52, { s: INK3, w: 0.8 }) + L(cx + 6, cy - 14, cx + 6, cy + 52, { s: INK3, w: 0.8 });
      if (i === 2) q += R(cx - 6, cy - 14, 12, 66, { f: STEEL, s: INK, w: 1.6 });
      if (i === 3) q += R(cx - 9, cy - 14, 18, 66, { f: STEEL, s: INK, w: 1.3 }) + P('M' + (cx - 9) + ' ' + (cy + 60) + ' Q' + cx + ' ' + (cy + 70) + ' ' + (cx + 9) + ' ' + (cy + 60), { s: INK, w: 2.4 });
      return q;
    });
  });

  def('abrasive-grades', 'tools', 'Abrasive paper grades: coarse to fine', 400, 210, function () {
    var s = '', g = [['P60', 1], ['P80', 0.86], ['P120', 0.7], ['P180', 0.55], ['P240', 0.42], ['P400', 0.3], ['P600', 0.2]];
    g.forEach(function (it, i) {
      var x = 14 + i * 54;
      s += R(x, 30, 48, 60, { f: i < 3 ? '#e8cf9e' : i < 5 ? '#d8c29a' : '#59616d', s: INK, w: 1 }, 3);
      for (var k = 0; k < 26 - i * 2; k++) s += C(x + 4 + (k * 13) % 40, 34 + (k * 17) % 52, 1.4 * it[1] + 0.3, { f: i < 5 ? '#8a6a3a' : '#c9d0d8', s: 'none' });
      s += T(x + 24, 106, it[0], { a: 'm', sz: 11, c: INK, b: 700 });
    });
    s += AR(20, 126, 380, 126, { c: BLUE, w: 1.6, sz: 8 }) + T(20, 142, 'coarse: fast', { sz: 10, c: INK2 }) + T(380, 142, 'fine: smooth', { a: 'e', sz: 10, c: INK2 });
    s += T(14, 172, 'work through the grades; sand along the grain with a cork block;', { sz: 10, c: INK3 }) + T(14, 188, 'wet and dry (silicon carbide) for metal and plastics', { sz: 10, c: INK3 });
    return s;
  });

  def('pillar-drill', 'tools', 'Parts of a pillar drill', 400, 320, function () {
    var s = '';
    s += R(70, 290, 140, 14, { f: STEEL2, s: INK, w: 1.6 }) + R(100, 60, 18, 230, { f: STEEL, s: INK, w: 1.4 });
    s += R(80, 30, 140, 50, { f: BLUEL, s: INK, w: 1.6 }, 8) + R(84, 18, 56, 14, { f: STEEL, s: INK, w: 1.2 }, 4);
    s += R(170, 80, 34, 26, { f: STEEL, s: INK, w: 1.4 }) + R(180, 106, 14, 30, { f: STEEL2, s: INK, w: 1.2 }) + PG([[178, 136], [196, 136], [192, 150], [182, 150]], { f: STEEL, s: INK, w: 1.2 }) + L(187, 150, 187, 186, { s: INK, w: 2.6 });
    s += P('M168 120 L148 156 M168 120 L150 108 M168 120 L156 96', { s: INK, w: 2.4 }) + C(148, 156, 4, { f: INK, s: 'none' }) + C(150, 108, 4, { f: INK, s: 'none' }) + C(156, 96, 4, { f: INK, s: 'none' });
    s += P('M162 134 L162 166 L212 166 L212 134', { s: BLUE, w: 1.4, d: '4 2' });
    s += R(118, 206, 120, 10, { f: STEEL2, s: INK, w: 1.4 }) + R(118, 216, 20, 14, { f: STEEL, s: INK, w: 1 });
    s += R(150, 192, 74, 14, { f: STEEL, s: INK, w: 1.2 }) + R(176, 186, 22, 6, { f: '#3d6fc0', s: INK, w: 1 });
    s += R(204, 82, 4, 40, { f: WARM, s: INK, w: 0.8 });
    s += LD(160, 40, 250, 26, 'motor and belt guard', { sz: 10.5 });
    s += LD(206, 96, 250, 66, 'depth stop', { sz: 10.5 });
    s += LD(187, 142, 270, 104, 'chuck', { sz: 10.5 });
    s += LD(210, 150, 270, 136, 'chuck guard (down)', { sz: 10.5 });
    s += LD(187, 176, 270, 168, 'drill bit', { sz: 10.5 });
    s += LD(220, 198, 270, 200, 'machine vice', { sz: 10.5 });
    s += LD(236, 210, 270, 232, 'table (adjusts)', { sz: 10.5 });
    s += LD(150, 156, 60, 150, 'feed\nhandle', { a: 'e', sz: 10.5 });
    s += LD(108, 240, 60, 240, 'column', { a: 'e', sz: 10.5 });
    s += LD(90, 296, 60, 280, 'base', { a: 'e', sz: 10.5 });
    s += LD(112, 24, 60, 30, 'stop\nswitch', { a: 'e', sz: 10.5 });
    return s;
  });

  def('drill-bits', 'tools', 'Drill bits and their uses', 400, 290, function () {
    return tiles([['Twist drill', 'metal, wood, plastic'], ['Flat (spade) bit', 'large holes in wood'], ['Forstner bit', 'flat-bottomed holes'], ['Hole saw', 'large thin holes'], ['Countersink', 'cone for screw heads'], ['Centre drill', 'starts holes on a lathe']], 3, 124, 133, function (i, x, y, cx, cy) {
      var shank = R(cx - 4, cy - 44, 8, 30, { f: STEEL2, s: INK, w: 1.2 });
      if (i === 0) { var q = shank + R(cx - 6, cy - 14, 12, 50, { f: STEEL, s: INK, w: 1.2 }); for (var k = 0; k < 6; k++) q += L(cx - 6, cy - 10 + k * 8, cx + 6, cy - 4 + k * 8, { s: INK, w: 1 }); return q + PG([[cx - 6, cy + 36], [cx + 6, cy + 36], [cx, cy + 44]], { f: STEEL, s: INK, w: 1.2 }); }
      if (i === 1) return R(cx - 3, cy - 44, 6, 52, { f: STEEL2, s: INK, w: 1.2 }) + PG([[cx - 18, cy + 8], [cx + 18, cy + 8], [cx + 18, cy + 30], [cx + 3, cy + 30], [cx, cy + 42], [cx - 3, cy + 30], [cx - 18, cy + 30]], { f: STEEL, s: INK, w: 1.2 });
      if (i === 2) return shank + R(cx - 3, cy - 14, 6, 24, { f: STEEL2, s: INK, w: 1 }) + R(cx - 20, cy + 10, 40, 24, { f: STEEL, s: INK, w: 1.2 }, 2) + L(cx, cy + 34, cx, cy + 40, { s: INK, w: 1.6 }) + L(cx - 20, cy + 22, cx + 20, cy + 22, { s: INK3, w: 0.8 });
      if (i === 3) { var q2 = R(cx - 3, cy - 44, 6, 40, { f: STEEL2, s: INK, w: 1.2 }) + R(cx - 26, cy - 4, 52, 32, { f: STEEL, s: INK, w: 1.2 }) + L(cx, cy - 4, cx, cy + 40, { s: INK, w: 2 }); for (var m = 0; m < 9; m++) q2 += L(cx - 26 + m * 6.5, cy + 28, cx - 23 + m * 6.5, cy + 33, { s: INK, w: 1 }); return q2; }
      if (i === 4) return shank + PG([[cx - 4, cy - 14], [cx + 4, cy - 14], [cx + 16, cy + 4], [cx, cy + 22], [cx - 16, cy + 4]], { f: STEEL, s: INK, w: 1.2 }) + T(cx + 22, cy + 8, '90°', { sz: 9, c: WARMD });
      if (i === 5) return R(cx - 8, cy - 40, 16, 60, { f: STEEL, s: INK, w: 1.2 }) + PG([[cx - 8, cy + 20], [cx + 8, cy + 20], [cx + 3, cy + 30], [cx - 3, cy + 30]], { f: STEEL, s: INK, w: 1.2 }) + R(cx - 2, cy + 30, 4, 8, { f: STEEL2, s: INK, w: 1 });
      return '';
    });
  });

  def('screw-holes', 'tools', 'Holes for a woodscrew: clearance, pilot and countersink', 400, 260, function () {
    var s = '', h1 = uid('h'), h2 = uid('h');
    s += defs(hatchDef(h1, 45, 6, INK3) + hatchDef(h2, -45, 6, INK3));
    var cx = 120, top = 60, mid = 110, bot = 210;
    s += R(20, top, 200, mid - top, { f: 'url(#' + h1 + ')', s: INK, w: 1.4 }) + R(20, mid, 200, bot - mid, { f: 'url(#' + h2 + ')', s: INK, w: 1.4 });
    s += P('M' + (cx - 14) + ' ' + top + ' L' + (cx - 6) + ' ' + (top + 9) + ' L' + (cx - 6) + ' ' + mid + ' L' + (cx - 3) + ' ' + mid + ' L' + (cx - 3) + ' ' + (bot - 20) + ' L' + (cx + 3) + ' ' + (bot - 20) + ' L' + (cx + 3) + ' ' + mid + ' L' + (cx + 6) + ' ' + mid + ' L' + (cx + 6) + ' ' + (top + 9) + ' L' + (cx + 14) + ' ' + top + ' Z', { f: PAPER, s: INK, w: 1.4 });
    s += LD(cx + 12, top + 3, 248, 40, 'countersink: head\nsits flush', { sz: 10.5 });
    s += LD(cx + 6, top + 30, 248, 92, 'clearance hole: screw\nshank slides through', { sz: 10.5 });
    s += LD(cx + 3, mid + 50, 248, 150, 'pilot hole: smaller, so\nthe thread bites', { sz: 10.5 });
    s += T(20, 50, 'top piece', { sz: 10, c: INK3 }) + T(20, 228, 'bottom piece', { sz: 10, c: INK3 });
    s += T(250, 200, 'counterbore: a flat\nrecess that hides the\nhead below a plug', { sz: 10, c: INK3 });
    return s;
  });

  def('taps-dies', 'tools', 'Cutting threads: taps and dies', 400, 240, function () {
    var s = '';
    s += VT(110, 20, 'Tap: internal thread') + VT(300, 20, 'Die: external thread') + L(205, 12, 205, 228, { s: LN, w: 1 });
    s += L(30, 50, 190, 50, { s: INK, w: 4, cap: 'round' }) + R(98, 42, 24, 16, { f: STEEL2, s: INK, w: 1.2 });
    ['taper', 'second', 'plug'].forEach(function (t, i) {
      var x = 60 + i * 50, top = i ? 90 : 62;
      s += R(x - 3, top, 6, 18, { f: STEEL2, s: INK, w: 1 }) + R(x - 5, top + 18, 10, 60, { f: STEEL, s: INK, w: 1.2 });
      var lead = i === 0 ? 24 : i === 1 ? 10 : 3;
      for (var k = 0; k < 10; k++) s += L(x - 5, top + 22 + k * 5.6, x + 5, top + 25 + k * 5.6, { s: INK, w: 0.8 });
      s += PG([[x - 5, top + 78 - lead], [x + 5, top + 78 - lead], [x + 2, top + 78], [x - 2, top + 78]], { f: STEEL, s: INK, w: 1 });
      s += T(x, top + 94, t, { a: 'm', sz: 10, c: INK, b: 650 });
    });
    s += T(110, 210, 'drill the tapping size first\n(e.g. 5 mm for M6)', { a: 'm', sz: 9.5, c: INK3 });
    /* die stock */
    s += L(220, 90, 380, 90, { s: INK, w: 4, cap: 'round' }) + C(300, 90, 34, { f: STEEL2, s: INK, w: 1.4 }) + C(300, 90, 26, { f: STEEL, s: INK, w: 1.2 }) + C(300, 90, 8, { f: PAPER, s: INK, w: 1.2 });
    for (var m = 0; m < 4; m++) { var a = m * Math.PI / 2 + Math.PI / 4; s += C(300 + 16 * Math.cos(a), 90 + 16 * Math.sin(a), 5, { f: PAPER, s: INK, w: 1 }); }
    s += L(300, 64, 300, 72, { s: WARM, w: 2 }) + T(300, 146, 'split die in a die stock', { a: 'm', sz: 10, c: INK, b: 650 });
    s += T(300, 196, 'turn half a turn back now\nand then to break the swarf', { a: 'm', sz: 9.5, c: INK3 });
    return s;
  });

  def('centre-lathe', 'tools', 'Parts of a centre lathe', 400, 260, function () {
    var s = '';
    s += R(30, 150, 340, 18, { f: STEEL2, s: INK, w: 1.6 }) + R(40, 168, 20, 60, { f: STEEL, s: INK, w: 1.2 }) + R(330, 168, 20, 60, { f: STEEL, s: INK, w: 1.2 }) + L(60, 190, 330, 190, { s: INK, w: 2 });
    s += R(30, 60, 70, 90, { f: BLUEL, s: INK, w: 1.6 }, 4) + R(100, 80, 18, 50, { f: STEEL, s: INK, w: 1.4 }) + R(116, 92, 6, 8, { f: STEEL2, s: INK, w: 1 }) + R(116, 110, 6, 8, { f: STEEL2, s: INK, w: 1 });
    s += R(122, 98, 110, 14, { f: WARML, s: INK, w: 1.4 });
    s += R(160, 130, 70, 20, { f: STEEL, s: INK, w: 1.4 }) + R(170, 118, 50, 12, { f: STEEL2, s: INK, w: 1.2 }) + R(184, 108, 22, 10, { f: INK, s: 'none' }) + PG([[194, 108], [202, 108], [198, 112]], { f: WARM, s: 'none' });
    s += R(156, 150, 80, 34, { f: BLUEL, s: INK, w: 1.2 }) + C(196, 168, 6, { f: PAPER, s: INK, w: 1 });
    s += R(296, 96, 50, 54, { f: BLUEL, s: INK, w: 1.4 }, 4) + R(262, 101, 34, 8, { f: STEEL, s: INK, w: 1.2 }) + PG([[262, 101], [252, 105], [262, 109]], { f: STEEL2, s: INK, w: 1 }) + L(346, 105, 370, 105, { s: INK, w: 3 });
    s += ROT(110, 105, 26, 230, 320, { c: BLUE, w: 1.6, sz: 7 });
    s += LD(60, 70, 60, 30, 'headstock', { a: 'm', dy: -4, sz: 10.5 });
    s += LD(112, 86, 150, 30, 'three-jaw chuck', { a: 'm', dy: -4, sz: 10.5 });
    s += LD(196, 110, 240, 54, 'tool post', { a: 'm', dy: -4, sz: 10.5 });
    s += LD(170, 124, 168, 68, 'cross slide', { a: 'm', dy: -4, sz: 10.5 });
    s += LD(320, 100, 330, 54, 'tailstock', { a: 'm', dy: -4, sz: 10.5 });
    s += LD(230, 104, 270, 80, 'work', { a: 's', dy: 0, sz: 10.5 });
    s += LD(200, 176, 200, 246, 'saddle and apron', { a: 'm', dy: 0, sz: 10.5 });
    s += LD(100, 190, 92, 246, 'lead screw', { a: 'm', dy: 0, sz: 10.5 });
    s += LD(300, 160, 320, 246, 'bed', { a: 'm', dy: 0, sz: 10.5 });
    return s;
  });

  def('lathe-operations', 'tools', 'Centre lathe operations (seen from above)', 400, 384, function () {
    var s = '', list = [['Facing off', 'tool across the end'], ['Parallel turning', 'tool along the bar'], ['Taper turning', 'compound slide at an angle'], ['Drilling', 'drill in the tailstock'], ['Knurling', 'pressed diamond grip'], ['Parting off', 'narrow tool cuts it free']];
    list.forEach(function (it, i) {
      var x = 8 + (i % 2) * 196, y = 8 + Math.floor(i / 2) * 124, cx = x + 94, cy = y + 38;
      s += R(x, y, 188, 118, { f: PAPER, s: LN2, w: 1 }, 10) + T(cx, y + 98, it[0], { a: 'm', sz: 11.5, c: INK, b: 700, sans: true }) + T(cx, y + 112, it[1], { a: 'm', sz: 9, c: INK3 });
      s += R(x + 12, cy - 22, 22, 44, { f: STEEL2, s: INK, w: 1.2 }) + L(x + 34, cy - 16, x + 40, cy - 16, { s: INK, w: 3 }) + L(x + 34, cy + 16, x + 40, cy + 16, { s: INK, w: 3 });
      var bx = x + 34, bl = 110;
      if (i === 2) s += PG([[bx, cy - 13], [bx + 50, cy - 13], [bx + bl, cy - 6], [bx + bl, cy + 6], [bx + 50, cy + 13], [bx, cy + 13]], { f: WARML, s: INK, w: 1.2 });
      else if (i === 5) s += R(bx, cy - 13, bl, 26, { f: WARML, s: INK, w: 1.2 }) + R(bx + 70, cy + 4, 6, 9, { f: PAPER, s: INK, w: 1 });
      else if (i === 4) { s += R(bx, cy - 13, bl, 26, { f: WARML, s: INK, w: 1.2 }); for (var k = 0; k < 8; k++) s += L(bx + 40 + k * 6, cy - 13, bx + 46 + k * 6, cy + 13, { s: INK, w: 0.7 }) + L(bx + 46 + k * 6, cy - 13, bx + 40 + k * 6, cy + 13, { s: INK, w: 0.7 }); }
      else s += R(bx, cy - 13, bl - (i === 0 ? 4 : 0), 26, { f: WARML, s: INK, w: 1.2 });
      if (i === 1) s += R(bx + 50, cy - 13, bl - 50, 5, { f: PAPER, s: INK3, w: 0.8, d: '2 2' });
      var tool = function (tx, ty, ang) { return G(PG([[0, 0], [8, -6], [40, -6], [40, 6], [8, 6]], { f: STEEL, s: INK, w: 1.2 }), { t: 'translate(' + tx + ' ' + ty + ') rotate(' + ang + ')' }); };
      if (i === 0) s += tool(bx + bl - 2, cy + 22, -90) + AR(bx + bl + 14, cy + 22, bx + bl + 14, cy - 18, { c: BLUE, w: 1.6, sz: 7 });
      if (i === 1) s += tool(bx + 70, cy + 14, -60) + AR(bx + 100, cy + 30, bx + 40, cy + 30, { c: BLUE, w: 1.6, sz: 7 });
      if (i === 2) s += tool(bx + 80, cy + 12, -70) + AR(bx + 106, cy + 30, bx + 60, cy + 22, { c: BLUE, w: 1.6, sz: 7 });
      if (i === 3) s += L(bx + 20, cy, bx + bl, cy, { s: INK3, w: 0.8, d: '3 2' }) + R(bx + bl - 10, cy - 5, 50, 10, { f: STEEL, s: INK, w: 1.2 }) + PG([[bx + bl - 10, cy - 5], [bx + bl - 18, cy], [bx + bl - 10, cy + 5]], { f: STEEL, s: INK, w: 1 }) + R(bx + bl + 40, cy - 12, 12, 24, { f: BLUEL, s: INK, w: 1 }) + AR(bx + bl + 32, cy - 18, bx + bl + 12, cy - 18, { c: BLUE, w: 1.6, sz: 7 });
      if (i === 4) s += C(bx + 60, cy + 22, 8, { f: STEEL, s: INK, w: 1.2 }) + C(bx + 78, cy + 22, 8, { f: STEEL, s: INK, w: 1.2 }) + R(bx + 52, cy + 30, 34, 8, { f: STEEL2, s: INK, w: 1 });
      if (i === 5) s += R(bx + 70, cy + 14, 6, 30, { f: STEEL, s: INK, w: 1.2 }) + AR(bx + 88, cy + 34, bx + 88, cy + 14, { c: BLUE, w: 1.6, sz: 7 });
      s += ROT(x + 23, cy, 26, 200, 250, { c: INK3, w: 1.2, sz: 6 });
    });
    return s;
  });

  def('lathe-work-holding', 'tools', 'Holding work on the lathe', 400, 268, function () {
    return tiles([['Three-jaw chuck', 'self-centring: round, hex'], ['Four-jaw chuck', 'independent: square, odd'], ['Faceplate', 'flat work bolted on'], ['Between centres', 'long work, driven by a carrier']], 2, 189, 120, function (i, x, y, cx, cy) {
      if (i === 0) return C(cx, cy, 34, { f: STEEL2, s: INK, w: 1.4 }) + [0, 1, 2].map(function (k) { var a = -Math.PI / 2 + k * 2 * Math.PI / 3; return G(R(-5, -30, 10, 18, { f: STEEL, s: INK, w: 1.2 }), { t: 'translate(' + cx + ' ' + cy + ') rotate(' + (a * 180 / Math.PI + 90) + ')' }); }).join('') + C(cx, cy, 12, { f: WARML, s: INK, w: 1.2 });
      if (i === 1) return R(cx - 34, cy - 34, 68, 68, { f: STEEL2, s: INK, w: 1.4 }, 8) + [0, 1, 2, 3].map(function (k) { return G(R(-5, -32, 10, 16, { f: STEEL, s: INK, w: 1.2 }), { t: 'translate(' + (cx + (k === 1 ? 4 : k === 3 ? -2 : 0)) + ' ' + cy + ') rotate(' + (k * 90) + ')' }); }).join('') + R(cx - 13, cy - 13, 26, 26, { f: WARML, s: INK, w: 1.2 });
      if (i === 2) return C(cx, cy, 34, { f: STEEL2, s: INK, w: 1.4 }) + [0, 1, 2, 3, 4, 5].map(function (k) { var a = k * Math.PI / 3; return R(cx + 24 * Math.cos(a) - 3, cy + 24 * Math.sin(a) - 1.5, 6, 3, { f: PAPER, s: INK, w: 0.8 }); }).join('') + PG([[cx - 16, cy - 12], [cx + 14, cy - 18], [cx + 18, cy + 12], [cx - 12, cy + 16]], { f: WARML, s: INK, w: 1.2 }) + C(cx - 8, cy - 6, 2.4, { f: INK, s: 'none' }) + C(cx + 10, cy + 6, 2.4, { f: INK, s: 'none' });
      if (i === 3) return PG([[cx - 40, cy - 4], [cx - 30, cy], [cx - 40, cy + 4]], { f: STEEL, s: INK, w: 1 }) + R(cx - 30, cy - 7, 60, 14, { f: WARML, s: INK, w: 1.2 }) + PG([[cx + 40, cy - 4], [cx + 30, cy], [cx + 40, cy + 4]], { f: STEEL, s: INK, w: 1 }) + R(cx - 32, cy - 18, 6, 22, { f: STEEL2, s: INK, w: 1 });
      return '';
    });
  });

  def('wood-lathe', 'tools', 'Wood turning: between centres and on a faceplate', 400, 220, function () {
    var s = '';
    s += VT(100, 20, 'Spindle turning') + VT(300, 20, 'Faceplate turning') + L(200, 12, 200, 206, { s: LN, w: 1 });
    s += R(14, 60, 26, 60, { f: BLUEL, s: INK, w: 1.4 }) + PG([[40, 86], [52, 90], [40, 94]], { f: STEEL, s: INK, w: 1 }) + P('M52 76 Q100 68 148 76 L148 104 Q100 112 52 104 Z', { f: WOOD, s: INK, w: 1.4 }) + PG([[160, 86], [148, 90], [160, 94]], { f: STEEL, s: INK, w: 1 }) + R(160, 70, 26, 50, { f: BLUEL, s: INK, w: 1.4 });
    s += R(60, 124, 80, 6, { f: STEEL2, s: INK, w: 1 }) + L(100, 130, 100, 150, { s: INK, w: 3 }) + L(80, 120, 120, 140, { s: INK, w: 3 }) + R(96, 140, 40, 10, { f: WOOD, s: INK, w: 1 });
    s += T(100, 170, 'table legs, handles', { a: 'm', sz: 10, c: INK3 }) + T(100, 186, 'tool rest close to the work', { a: 'm', sz: 9.5, c: INK3 });
    s += R(214, 60, 26, 60, { f: BLUEL, s: INK, w: 1.4 }) + R(240, 56, 8, 68, { f: STEEL2, s: INK, w: 1.2 }) + P('M248 58 L276 58 Q300 60 304 90 Q300 120 276 122 L248 122 Z', { f: WOOD, s: INK, w: 1.4 }) + P('M276 70 Q292 76 292 90 Q292 104 276 110', { s: INK3, w: 1 });
    s += R(316, 70, 6, 60, { f: STEEL2, s: INK, w: 1 }) + T(326, 74, 'tool rest', { sz: 9.5, c: INK3 });
    s += T(300, 170, 'bowls, platters', { a: 'm', sz: 10, c: INK3 }) + T(300, 186, 'wear a full face visor', { a: 'm', sz: 9.5, c: WARMD });
    s += ROT(100, 90, 50, 190, 230, { c: BLUE, w: 1.6, sz: 7 });
    return s;
  });

  def('cnc-router', 'tools', 'A CNC router: three axes under computer control', 400, 274, function () {
    var s = '', I = ISO(196, 74, 1.05);
    s += I.box(0, 0, 0, 150, 100, 10, 'g');
    s += I.box(30, 20, 10, 90, 60, 6, 'w');
    s += I.box(-6, 40, 10, 8, 10, 60, 'n') + I.box(148, 40, 10, 8, 10, 60, 'n') + I.box(-6, 40, 70, 162, 10, 10, 'b');
    s += I.box(70, 36, 34, 16, 18, 40, 'n') + I.cylZ(78, 45, 22, 3, 12, 'g');
    var o = I.pt(0, 100, 10);
    s += AR(o[0], o[1], o[0] + 40, o[1] + 23, { c: WARM, w: 1.8, sz: 8 }) + T(o[0] + 20, o[1] + 40, 'X', { sz: 12, c: WARMD, b: 700 });
    s += AR(o[0], o[1], o[0] - 36, o[1] - 21, { c: WARM, w: 1.8, sz: 8 }) + T(o[0] - 46, o[1] - 24, 'Y', { sz: 12, c: WARMD, b: 700 });
    var z = I.pt(110, 46, 74);
    s += AR(z[0] + 26, z[1] + 20, z[0] + 26, z[1] - 16, { c: WARM, w: 1.8, sz: 8, both: true }) + T(z[0] + 32, z[1] + 4, 'Z', { sz: 12, c: WARMD, b: 700 });
    s += LD(I.pt(78, 45, 50)[0] - 6, I.pt(78, 45, 50)[1], 14, 40, 'spindle and cutter', { a: 's', sz: 10.5 });
    s += LD(I.pt(75, 50, 16)[0], I.pt(75, 50, 16)[1] + 6, 120, 250, 'sheet clamped to the bed', { a: 'm', dy: 0, sz: 10.5 });
    s += LD(I.pt(150, 45, 76)[0], I.pt(150, 45, 76)[1], 330, 40, 'gantry', { sz: 10.5 });
    s += T(386, 250, 'wood, MDF, plastics', { a: 'e', sz: 10, c: INK3 });
    return s;
  });

  def('laser-cutter', 'tools', 'A laser cutter: cutting and engraving sheet', 400, 250, function () {
    var s = '';
    s += R(30, 40, 340, 150, { f: '#eef2f7', s: INK, w: 1.6 }, 8) + R(46, 52, 308, 104, { f: '#1f2b3a', s: INK, w: 1 }, 4);
    s += R(46, 52, 308, 104, { f: WARM, fo: 0.12, s: 'none' });
    s += R(60, 64, 280, 8, { f: STEEL2, s: INK, w: 1 }) + R(170, 60, 26, 22, { f: STEEL, s: INK, w: 1.2 });
    s += L(183, 82, 183, 128, { s: '#ff4b3a', w: 2 }) + L(60, 68, 170, 68, { s: '#ff4b3a', w: 1.2, d: '3 2' });
    s += R(70, 128, 260, 8, { f: WOOD, s: INK, w: 1 }) + L(70, 140, 330, 140, { s: INK3, w: 0.6, d: '2 2' });
    s += R(230, 120, 40, 8, { f: '#ffd6c2', s: 'none' });
    s += R(60, 190, 80, 10, { f: INK3, s: INK, w: 1 }) + R(320, 18, 34, 22, { f: STEEL2, s: INK, w: 1.2 }) + T(337, 14, 'extraction', { a: 'm', sz: 9.5, c: INK3 });
    s += LD(183, 70, 100, 22, 'laser head with lens', { a: 's', sz: 10.5 });
    s += LD(183, 120, 120, 214, 'beam focused to a point', { a: 'm', dy: 0, sz: 10.5 });
    s += LD(250, 126, 290, 214, 'sheet on the bed', { a: 'm', dy: 0, sz: 10.5 });
    s += T(14, 236, 'vector lines: cut · raster areas: engrave · never cut PVC', { sz: 10, c: INK2 });
    return s;
  });

  def('3d-printer', 'tools', 'An FDM 3D printer: building a model layer by layer', 400, 270, function () {
    var s = '';
    s += R(40, 30, 14, 210, { f: STEEL2, s: INK, w: 1.4 }) + R(250, 30, 14, 210, { f: STEEL2, s: INK, w: 1.4 }) + R(40, 26, 224, 10, { f: STEEL, s: INK, w: 1.2 });
    s += R(54, 86, 196, 8, { f: STEEL, s: INK, w: 1.2 }) + R(120, 72, 40, 34, { f: BLUEL, s: INK, w: 1.4 }, 3) + PG([[132, 106], [148, 106], [140, 118]], { f: WARM, s: INK, w: 1 });
    s += R(54, 210, 196, 10, { f: WARML, s: INK, w: 1.4 }) + L(54, 222, 250, 222, { s: WARM, w: 1.4, d: '3 2' });
    for (var k = 0; k < 9; k++) s += R(110 - k * 0.4 + (k > 5 ? (k - 5) * 3 : 0), 202 - k * 9, 60 - (k > 5 ? (k - 5) * 6 : 0), 8, { f: k % 2 ? BLUEL : BLUELL, s: INK, w: 0.8 }, 3);
    s += C(330, 80, 34, { f: BLUELL, s: INK, w: 1.4 }) + C(330, 80, 26, { s: BLUE, w: 4 }) + C(330, 80, 8, { f: PAPER, s: INK, w: 1.2 });
    s += P('M304 96 Q240 50 160 78', { s: BLUE, w: 2 });
    s += LD(160, 80, 200, 60, 'extruder', { sz: 10.5 });
    s += LD(146, 114, 300, 150, 'nozzle melts\nfilament, about\n200 °C', { sz: 10.5 });
    s += LD(220, 215, 300, 228, 'heated bed', { sz: 10.5 });
    s += LD(170, 170, 300, 192, 'layers about\n0.2 mm thick', { sz: 10.5 });
    s += T(330, 128, 'PLA filament', { a: 'm', sz: 10.5, c: BLUED, b: 650 });
    s += T(14, 262, 'CAD model → slicer software → printed layers', { sz: 10.5, c: INK2 });
    return s;
  });

  def('cad-cam-workflow', 'tools', 'From CAD to CAM: the digital workflow', 400, 170, function () {
    var s = '', st = [['CAD', '3D model or\n2D drawing'], ['CAM software', 'tool paths,\nslicing'], ['G-code', 'machine\ninstructions'], ['CNC machine', 'router, laser,\nprinter']];
    st.forEach(function (t, i) {
      var x = 10 + i * 98;
      s += R(x, 40, 86, 70, { f: i === 3 ? WARML : i === 0 ? BLUELL : PAPER, s: i === 3 ? WARM : INK, w: 1.4 }, 8) + T(x + 43, 64, t[0], { a: 'm', sz: 11, c: INK, b: 700, sans: true }) + T(x + 43, 80, t[1], { a: 'm', sz: 9.5, c: INK3 });
      if (i < 3) s += AR(x + 87, 75, x + 97, 75, { c: BLUE, w: 1.8, sz: 7 });
    });
    s += T(200, 140, 'the same file can make one part or thousands', { a: 'm', sz: 10.5, c: INK3 });
    s += T(10, 26, 'G01 X40 Y25 F300  (example line of G-code)', { sz: 9.5, c: BLUED });
    return s;
  });

  def('measuring-tools', 'tools', 'Measuring and setting-out tools', 400, 296, function () {
    return tiles([['Steel tape', 'long lengths'], ['Micrometer', 'reads to 0.01 mm'], ['Digital callipers', 'quick readings'], ['Centre square', 'finds the centre'], ['Mitre square', 'marks 45°'], ['Marker pen', 'lines on plastic']], 3, 124, 136, function (i, x, y, cx, cy) {
      if (i === 0) { var q = R(cx - 46, cy - 22, 44, 40, { f: '#f5c400', s: INK, w: 1.3 }, 8) + C(cx - 24, cy - 2, 9, { f: PAPER, s: INK, w: 1.2 }) + R(cx - 2, cy + 6, 50, 9, { f: '#f6e08a', s: INK, w: 1 }); for (var k = 0; k < 10; k++) q += L(cx + 2 + k * 4.6, cy + 6, cx + 2 + k * 4.6, cy + 9 + (k % 5 ? 0 : 2), { s: INK, w: 0.6 }); return q + R(cx + 46, cy + 4, 4, 13, { f: STEEL2, s: INK, w: 1 }); }
      if (i === 1) return P('M' + (cx - 44) + ' ' + (cy - 20) + ' Q' + (cx - 56) + ' ' + cy + ' ' + (cx - 44) + ' ' + (cy + 20) + ' L' + (cx - 14) + ' ' + (cy + 20) + ' L' + (cx - 14) + ' ' + (cy + 12) + ' L' + (cx - 38) + ' ' + (cy + 12) + ' Q' + (cx - 46) + ' ' + cy + ' ' + (cx - 38) + ' ' + (cy - 12) + ' L' + (cx - 30) + ' ' + (cy - 12) + ' L' + (cx - 30) + ' ' + (cy - 20) + ' Z', { f: BLUEL, s: INK, w: 1.2 }) + R(cx - 30, cy - 22, 12, 10, { f: STEEL, s: INK, w: 1 }) + R(cx - 14, cy - 22, 30, 10, { f: STEEL, s: INK, w: 1 }) + R(cx + 16, cy - 26, 24, 18, { f: STEEL2, s: INK, w: 1.2 }, 2) + R(cx + 40, cy - 22, 10, 10, { f: STEEL, s: INK, w: 1 }, 2);
      if (i === 2) return R(cx - 52, cy - 16, 104, 9, { f: STEEL, s: INK, w: 1.2 }) + P('M' + (cx - 52) + ' ' + (cy - 16) + ' L' + (cx - 52) + ' ' + (cy + 20) + ' L' + (cx - 44) + ' ' + (cy + 20) + ' L' + (cx - 40) + ' ' + (cy - 7), { f: STEEL, s: INK, w: 1.2 }) + R(cx - 24, cy - 22, 40, 22, { f: '#2a2f36', s: INK, w: 1.2 }, 3) + R(cx - 20, cy - 18, 26, 10, { f: '#bfe3c9', s: 'none' }) + T(cx - 7, cy - 10, '25.40', { a: 'm', sz: 7.5, c: '#1c3a26', b: 700 }) + P('M' + (cx - 24) + ' ' + cy + ' L' + (cx - 24) + ' ' + (cy + 20) + ' L' + (cx - 32) + ' ' + (cy + 20) + ' L' + (cx - 34) + ' ' + (cy - 7), { f: STEEL2, s: INK, w: 1.2 });
      if (i === 3) return P('M' + (cx - 40) + ' ' + (cy + 20) + ' L' + cx + ' ' + (cy - 20) + ' L' + (cx + 40) + ' ' + (cy + 20), { s: STEEL2, w: 7 }) + P('M' + (cx - 40) + ' ' + (cy + 20) + ' L' + cx + ' ' + (cy - 20) + ' L' + (cx + 40) + ' ' + (cy + 20), { s: INK, w: 1 }) + L(cx, cy - 20, cx, cy + 34, { s: INK, w: 3 }) + C(cx, cy + 16, 16, { s: WARM, w: 1.2, d: '3 2' });
      if (i === 4) return R(cx - 44, cy + 2, 50, 14, { f: WOOD, s: INK, w: 1.3 }, 2) + PG([[cx + 4, cy + 2], [cx + 38, cy - 32], [cx + 46, cy - 24], [cx + 12, cy + 10]], { f: STEEL, s: INK, w: 1.3 }) + T(cx + 26, cy + 18, '45°', { sz: 9, c: WARMD });
      if (i === 5) return R(cx - 40, cy - 7, 64, 14, { f: '#222b36', s: INK, w: 1.2 }, 5) + R(cx + 24, cy - 5, 12, 10, { f: '#ddd', s: INK, w: 1 }) + PG([[cx + 36, cy - 4], [cx + 46, cy], [cx + 36, cy + 4]], { f: '#222b36', s: 'none' }) + R(cx - 34, cy - 5, 18, 10, { f: WARM, s: 'none' });
      return '';
    });
  });

  def('cutting-polishing-tools', 'tools', 'More tools: cutting sheet, drilling, gripping and polishing', 400, 296, function () {
    return tiles([['Tin snips', 'cut thin sheet metal'], ['Guillotine', 'straight cuts in sheet'], ['Cordless drill', 'portable drilling'], ['Pliers', 'grip, bend, cut wire'], ['Disc sander', 'shapes edges fast'], ['Buffing wheel', 'polishes with compound']], 3, 124, 136, function (i, x, y, cx, cy) {
      if (i === 0) return PG([[cx - 50, cy - 6], [cx, cy - 2], [cx - 50, cy + 4]], { f: STEEL, s: INK, w: 1.2 }) + C(cx, cy - 1, 3, { f: PAPER, s: INK, w: 1 }) + P('M' + cx + ' ' + (cy - 2) + ' Q' + (cx + 24) + ' ' + (cy - 16) + ' ' + (cx + 50) + ' ' + (cy - 14) + ' M' + cx + ' ' + cy + ' Q' + (cx + 24) + ' ' + (cy + 14) + ' ' + (cx + 50) + ' ' + (cy + 12), { s: WARM, w: 5 });
      if (i === 1) return R(cx - 50, cy + 8, 90, 12, { f: STEEL2, s: INK, w: 1.2 }) + PG([[cx - 46, cy + 4], [cx + 40, cy - 8], [cx + 40, cy + 4]], { f: STEEL, s: INK, w: 1.2 }) + L(cx + 40, cy - 2, cx + 56, cy - 22, { s: WARM, w: 5 }) + R(cx - 40, cy + 20, 8, 10, { f: INK, s: 'none' }) + R(cx + 26, cy + 20, 8, 10, { f: INK, s: 'none' });
      if (i === 2) return P('M' + (cx - 34) + ' ' + (cy - 24) + ' L' + (cx + 16) + ' ' + (cy - 24) + ' Q' + (cx + 26) + ' ' + (cy - 24) + ' ' + (cx + 26) + ' ' + (cy - 14) + ' Q' + (cx + 26) + ' ' + (cy - 6) + ' ' + (cx + 16) + ' ' + (cy - 6) + ' L' + (cx - 34) + ' ' + (cy - 6) + ' Z', { f: '#f5c400', s: INK, w: 1.3 }) + R(cx + 26, cy - 18, 10, 6, { f: STEEL2, s: INK, w: 1 }) + L(cx + 36, cy - 15, cx + 52, cy - 15, { s: INK, w: 2 }) + P('M' + (cx - 20) + ' ' + (cy - 6) + ' L' + (cx - 24) + ' ' + (cy + 20) + ' L' + (cx - 8) + ' ' + (cy + 20) + ' L' + (cx - 6) + ' ' + (cy - 6), { f: '#333', s: INK, w: 1 }) + R(cx - 30, cy + 20, 30, 10, { f: '#333', s: INK, w: 1 }, 2);
      if (i === 3) return PG([[cx - 50, cy - 4], [cx - 6, cy - 1], [cx - 50, cy + 3]], { f: STEEL, s: INK, w: 1.2 }) + C(cx - 6, cy, 3, { f: PAPER, s: INK, w: 1 }) + P('M' + (cx - 6) + ' ' + (cy - 1) + ' Q' + (cx + 20) + ' ' + (cy - 14) + ' ' + (cx + 50) + ' ' + (cy - 12) + ' M' + (cx - 6) + ' ' + (cy + 1) + ' Q' + (cx + 20) + ' ' + (cy + 14) + ' ' + (cx + 50) + ' ' + (cy + 12), { s: '#d0312d', w: 6 });
      if (i === 4) return R(cx - 40, cy + 22, 80, 10, { f: STEEL2, s: INK, w: 1.2 }) + R(cx - 22, cy - 30, 36, 52, { f: '#dfe5ec', s: INK, w: 1.2 }) + C(cx - 4, cy - 6, 22, { f: '#c9a164', s: INK, w: 1.2 }) + R(cx + 4, cy + 4, 40, 5, { f: STEEL, s: INK, w: 1 }) + ROT(cx - 4, cy - 6, 28, 200, 260, { c: BLUE, w: 1.4, sz: 6 });
      if (i === 5) return R(cx - 14, cy - 12, 28, 20, { f: BLUEL, s: INK, w: 1.2 }, 6) + L(cx - 44, cy - 2, cx + 44, cy - 2, { s: INK, w: 2 }) + E(cx - 46, cy - 2, 7, 22, { f: '#fff4d6', s: INK, w: 1.2 }) + E(cx + 46, cy - 2, 7, 22, { f: '#fff4d6', s: INK, w: 1.2 }) + R(cx - 6, cy + 8, 12, 24, { f: STEEL2, s: INK, w: 1 });
      return '';
    });
  });

  /* =====================================================================================================
     PROCESSES: forming, moulding, casting (restyled from the old app's step diagrams, with labels)
     ===================================================================================================== */
  var HOT = WARM, MOLTEN = '#f39a4a', PLAS = '#9cc3f2', MET = '#c3ceda', METD = '#9aa8b8', SAND = '#e6d3a8';

  def('vacuum-forming', 'processes', 'Vacuum forming', 400, 270, function () {
    var s = '';
    s += R(70, 118, 260, 110, { f: '#eef2f7', s: INK, w: 1.6 });
    s += R(130, 172, 140, 10, { f: MET, s: INK, w: 1.4 }) + P('M150 172 L160 128 L240 128 L250 172 Z', { f: WOOD, s: INK, w: 1.4 });
    s += P('M78 118 L132 118 Q144 118 154 172 L162 126 Q164 122 170 122 L230 122 Q236 122 238 126 L246 172 Q256 118 268 118 L322 118', { s: BLUE, w: 3.4 });
    s += R(66, 110, 24, 14, { f: INK, s: 'none' }) + R(310, 110, 24, 14, { f: INK, s: 'none' });
    s += R(96, 40, 200, 16, { f: HOT, s: INK, w: 1.4 }) + P('M120 60 l0 8 M160 60 l0 8 M200 60 l0 8 M240 60 l0 8 M280 60 l0 8', { s: HOT, w: 1.6 }) + AR(300, 48, 336, 48, { c: INK3, w: 1.2, sz: 6 });
    s += R(180, 228, 40, 16, { f: INK3, s: INK, w: 1 }) + AR(200, 188, 200, 222, { c: BLUE, w: 1.6, sz: 7 }) + AR(130, 200, 170, 214, { c: BLUE, w: 1.2, sz: 6, d: '3 2' }) + AR(270, 200, 230, 214, { c: BLUE, w: 1.2, sz: 6, d: '3 2' });
    var M = function (x, y) { return [4 + 0.78 * x, 20 + 0.78 * y]; }, out = G(s, { t: 'translate(4 20) scale(0.78)' }), p;
    p = M(120, 48); out += LD(p[0], p[1], 14, 22, 'heater, pulled back\nwhen the sheet sags', { a: 's', sz: 10 });
    p = M(72, 114); out += LD(p[0], p[1], 48, 140, 'clamp\nframe', { a: 'e', sz: 10 });
    p = M(236, 120); out += LD(p[0], p[1], 280, 84, 'heated sheet\n(HIPS, PETG)', { sz: 10 });
    p = M(196, 150); out += LD(p[0], p[1], 280, 124, 'mould (MDF)', { sz: 10 });
    p = M(262, 177); out += LD(p[0], p[1], 280, 156, 'platen lifts', { sz: 10 });
    p = M(220, 236); out += LD(p[0], p[1], 280, 196, 'vacuum pump\nsucks air out', { sz: 10 });
    s = out;
    s += T(14, 262, 'heat · raise mould · vacuum · cool · release · trim', { sz: 9.5, c: INK3 });
    return s;
  });

  def('vacuum-mould-design', 'processes', 'Designing a mould for vacuum forming', 400, 230, function () {
    var s = '';
    s += VT(110, 20, 'Good mould') + VT(300, 20, 'Undercut: will not release') + L(210, 12, 210, 216, { s: LN, w: 1 });
    s += P('M40 170 L62 70 Q64 62 72 62 L148 62 Q156 62 158 70 L180 170 Z', { f: WOOD, s: INK, w: 1.6 }) + GROUND(28, 170, 164);
    s += L(62, 70, 62, 170, { s: INK3, w: 0.8, d: '3 2' }) + P('M62 120 A50 50 0 0 0 51 121', { s: WARM, w: 1.4 }) + T(66, 132, 'draft\nangle', { sz: 9.5, c: WARMD, b: 650 });
    s += C(110, 120, 3, { f: PAPER, s: INK, w: 1 }) + L(110, 123, 110, 170, { s: INK, w: 0.8, d: '2 2' });
    s += LD(70, 64, 84, 44, 'rounded corners', { sz: 9.5 }) + LD(110, 140, 120, 196, 'vent hole in a hollow', { a: 'm', dy: 0, sz: 9.5 });
    s += P('M240 170 L250 140 L238 120 L262 62 L338 62 L362 120 L350 140 L360 170 Z', { f: WOOD, s: INK, w: 1.6 }) + GROUND(228, 170, 164);
    s += P('M228 170 L240 170 L250 140 L238 120 L262 62 L338 62 L362 120 L350 140 L360 170 L372 170', { s: BLUE, w: 2.4 });
    s += L(246, 132, 256, 142, { s: WARM, w: 3 }) + L(256, 132, 246, 142, { s: WARM, w: 3 });
    s += T(300, 196, 'sheet locks under the\nnarrow waist', { a: 'm', sz: 9.5, c: INK3 });
    return s;
  });

  def('line-bending', 'processes', 'Line bending acrylic on a strip heater', 400, 230, function () {
    var s = '';
    s += VT(110, 20, '1 · heat along the line') + VT(300, 20, '2 · bend on a jig, hold, cool') + L(210, 12, 210, 216, { s: LN, w: 1 });
    s += R(30, 140, 160, 26, { f: MET, s: INK, w: 1.4 }, 3) + R(36, 134, 148, 6, { f: HOT, s: INK, w: 1 });
    s += R(40, 116, 140, 6, { f: PLAS, s: INK, w: 1.2 }) + L(110, 110, 110, 128, { s: INK, w: 1, d: '2 2' }) + P('M100 132 l0 -8 M110 132 l0 -8 M120 132 l0 -8', { s: HOT, w: 1.4 });
    s += T(110, 102, 'bend line over the element', { a: 'm', sz: 9.5, c: INK3 }) + T(110, 186, 'turn the sheet over often', { a: 'm', sz: 9.5, c: INK3 });
    s += P('M250 170 L330 170 L330 90 Z', { f: WOOD, s: INK, w: 1.4 }) + P('M240 166 L326 166 Q330 166 330 160 L330 76', { s: PLAS, w: 6 }) + P('M240 166 L326 166 Q330 166 330 160 L330 76', { s: INK, w: 0.8, f: 'none', d: '1 0' });
    s += P('M250 170 L330 170 L330 90', { s: INK, w: 1.4 });
    s += P('M330 110 A40 40 0 0 0 292 166', { s: WARM, w: 1.2, d: '3 2' }) + T(305, 154, '90°', { sz: 10, c: WARMD, b: 650 });
    s += T(300, 200, 'wooden jig (former) sets the angle', { a: 'm', sz: 9.5, c: INK3 });
    return s;
  });

  def('press-forming', 'processes', 'Press forming a heated sheet between two moulds', 400, 230, function () {
    var s = '';
    s += P('M120 40 L280 40 L280 60 L240 60 L240 96 Q240 102 234 102 L166 102 Q160 102 160 96 L160 60 L120 60 Z', { f: WOOD, s: INK, w: 1.6 });
    s += AR(200, 18, 200, 36, { c: BLUE, w: 2.2, sz: 9 });
    s += P('M100 132 L156 132 Q160 132 160 136 L160 168 Q160 174 166 174 L234 174 Q240 174 240 168 L240 136 Q240 132 244 132 L300 132', { s: PLAS, w: 5 });
    s += P('M100 140 L150 140 L150 184 L250 184 L250 140 L300 140 L300 200 L100 200 Z', { f: WOOD2, s: INK, w: 1.6 });
    var M = function (x, y) { return [-60 + 0.8 * x, 14 + 0.8 * y]; }, out = G(s, { t: 'translate(-60 14) scale(0.8)' }), p;
    p = M(260, 50); out += LD(p[0], p[1], 200, 40, 'plug (male mould)', { sz: 10 });
    p = M(296, 132); out += LD(p[0], p[1], 200, 100, 'softened thermoplastic\nsheet', { sz: 10 });
    p = M(280, 190); out += LD(p[0], p[1], 200, 168, 'yoke (female mould)', { sz: 10 });
    s = out;
    s += T(14, 222, 'used for thin trays and dishes; also sheet metal in industry', { sz: 9.5, c: INK3 });
    return s;
  });

  def('injection-moulding', 'processes', 'Injection moulding', 400, 250, function () {
    var s = '';
    s += P('M50 30 L100 30 L86 92 L64 92 Z', { f: BLUELL, s: INK, w: 1.4 });
    for (var k = 0; k < 12; k++) s += C(62 + (k % 4) * 8, 46 + Math.floor(k / 4) * 12, 3, { f: PLAS, s: INK, w: 0.6 });
    s += R(30, 96, 230, 48, { f: '#eef2f7', s: INK, w: 1.4 });
    [0, 1, 2, 3].forEach(function (i) { s += R(110 + i * 36, 88, 26, 64, { f: HOT, fo: 0.65, s: INK, w: 1 }); });
    s += R(40, 108, 190, 24, { f: MET, s: INK, w: 1.2 });
    for (var j = 0; j < 9; j++) s += L(48 + j * 20, 108, 58 + j * 20, 132, { s: INK, w: 1.6 });
    s += R(150, 110, 78, 20, { f: MOLTEN, fo: 0.8, s: 'none' });
    s += P('M260 108 L282 116 L282 124 L260 132 Z', { f: METD, s: INK, w: 1.2 });
    s += R(284, 70, 40, 100, { f: MET, s: INK, w: 1.4 }) + R(324, 70, 40, 100, { f: METD, s: INK, w: 1.4 });
    s += P('M302 92 L324 92 L324 148 L302 148 L302 136 L314 136 L314 104 L302 104 Z', { f: MOLTEN, s: INK, w: 1.2 }) + R(282, 117, 22, 6, { f: MOLTEN, s: 'none' });
    s += L(344, 100, 374, 100, { s: INK, w: 2.4 }) + L(344, 140, 374, 140, { s: INK, w: 2.4 });
    s += P('M292 62 q6 -8 12 0 M332 62 q6 -8 12 0', { s: BLUE, w: 1.6 });
    s += ROT(24, 120, 12, -120, 120, { c: BLUE, w: 1.6, sz: 7 });
    s += LD(80, 34, 120, 24, 'hopper: polymer granules', { sz: 10 });
    s += LD(160, 92, 150, 50, 'heaters melt the polymer', { a: 's', sz: 10 });
    s += LD(100, 132, 100, 172, 'screw turns, then rams forward', { a: 'm', dy: 0, sz: 10 });
    s += LD(316, 160, 288, 204, 'split steel mould,\nwater cooled', { a: 'm', dy: 0, sz: 10 });
    s += LD(374, 140, 392, 188, 'ejector pins', { a: 'e', dy: 0, sz: 10 });
    s += T(14, 238, 'melt · inject under pressure · cool · open · eject', { sz: 9.5, c: INK3 });
    return s;
  });

  def('moulding-features', 'processes', 'Clues on a moulded part: how to tell it was injection moulded', 400, 260, function () {
    var s = '', I = ISO(196, 70, 1);
    s += I.poly([[0, 0, 40], [100, 0, 40], [100, 70, 40], [0, 70, 40]], { f: BLUELL, s: INK, w: 1.6 });
    s += I.poly([[0, 70, 0], [100, 70, 0], [100, 70, 40], [0, 70, 40]], { f: BLUEL, s: INK, w: 1.6 });
    s += I.poly([[100, 0, 0], [100, 70, 0], [100, 70, 40], [100, 0, 40]], { f: BLUEM, s: INK, w: 1.6 });
    s += I.line([0, 70, 20], [100, 70, 20], { s: WARM, w: 1.6 }) + I.line([100, 70, 20], [100, 0, 20], { s: WARM, w: 1.6 });
    var e1 = I.pt(30, 20, 40), e2 = I.pt(70, 20, 40), e3 = I.pt(30, 50, 40), e4 = I.pt(70, 50, 40);
    [e1, e2, e3, e4].forEach(function (p) { s += E(p[0], p[1], 5, 2.6, { s: INK, w: 1.2 }); });
    var g = I.pt(50, 35, 40);
    s += C(g[0], g[1], 3.2, { f: WARM, s: INK, w: 1 });
    s += LD(e2[0] + 4, e2[1], 290, 30, 'ejector pin marks', { sz: 10 });
    s += LD(g[0], g[1], 120, 30, 'gate / sprue mark', { a: 'e', sz: 10 });
    s += LD(I.pt(100, 40, 20)[0], I.pt(100, 40, 20)[1], 290, 140, 'split line: where\nmould halves met', { sz: 10, a: 's' });
    s += LD(I.pt(40, 70, 30)[0], I.pt(40, 70, 30)[1], 124, 200, 'draft: slight taper\nso it releases', { a: 'e', sz: 10 });
    s += T(200, 244, 'inside: ribs for stiffness, bosses for screws, even walls', { a: 'm', sz: 10, c: INK3 });
    return s;
  });

  def('blow-moulding', 'processes', 'Blow moulding a bottle', 400, 250, function () {
    var s = '';
    s += VT(110, 20, '1 · parison drops') + VT(300, 20, '2 · mould closes, air blows') + L(210, 12, 210, 236, { s: LN, w: 1 });
    s += R(90, 30, 40, 22, { f: MET, s: INK, w: 1.2 }) + R(102, 52, 16, 118, { f: MOLTEN, s: INK, w: 1.2 }, 5);
    s += P('M30 56 L80 56 L80 76 Q60 86 60 110 L60 176 Q60 184 70 186 L80 186 L80 210 L30 210 Z', { f: MET, s: INK, w: 1.4 }) + P('M190 56 L140 56 L140 76 Q160 86 160 110 L160 176 Q160 184 150 186 L140 186 L140 210 L190 210 Z', { f: METD, s: INK, w: 1.4 });
    s += AR(26, 132, 46, 132, { c: INK, w: 1.4, sz: 7 }) + AR(194, 132, 174, 132, { c: INK, w: 1.4, sz: 7 });
    s += T(110, 230, 'hot tube of polymer', { a: 'm', sz: 9.5, c: INK3 });
    var x = 300;
    s += R(x - 20, 30, 40, 22, { f: MET, s: INK, w: 1.2 }) + L(x, 28, x, 90, { s: BLUE, w: 2.4, d: '5 3' });
    s += P('M' + (x - 50) + ' 56 L' + (x - 4) + ' 56 L' + (x - 4) + ' 76 Q' + (x - 36) + ' 88 ' + (x - 36) + ' 112 L' + (x - 36) + ' 176 Q' + (x - 36) + ' 184 ' + (x - 28) + ' 186 L' + x + ' 186 L' + x + ' 210 L' + (x - 50) + ' 210 Z', { f: MET, s: INK, w: 1.4 });
    s += P('M' + (x + 50) + ' 56 L' + (x + 4) + ' 56 L' + (x + 4) + ' 76 Q' + (x + 36) + ' 88 ' + (x + 36) + ' 112 L' + (x + 36) + ' 176 Q' + (x + 36) + ' 184 ' + (x + 28) + ' 186 L' + x + ' 186 L' + x + ' 210 L' + (x + 50) + ' 210 Z', { f: METD, s: INK, w: 1.4 });
    s += P('M' + (x - 4) + ' 56 L' + (x - 4) + ' 78 Q' + (x - 34) + ' 90 ' + (x - 34) + ' 112 L' + (x - 34) + ' 176 Q' + (x - 34) + ' 182 ' + (x - 28) + ' 184 L' + (x + 28) + ' 184 Q' + (x + 34) + ' 182 ' + (x + 34) + ' 176 L' + (x + 34) + ' 112 Q' + (x + 34) + ' 90 ' + (x + 4) + ' 78 L' + (x + 4) + ' 56', { f: PLAS, s: INK, w: 1.2 });
    s += AR(x - 14, 130, x - 30, 130, { c: BLUE, w: 1.4, sz: 7 }) + AR(x + 14, 130, x + 30, 130, { c: BLUE, w: 1.4, sz: 7 });
    s += T(x, 160, 'air', { a: 'm', sz: 10, c: BLUED, b: 700 });
    s += T(300, 230, 'cools against the cold mould', { a: 'm', sz: 9.5, c: INK3 });
    return s;
  });

  def('extrusion', 'processes', 'Extrusion: a continuous profile', 400, 220, function () {
    var s = '';
    s += P('M40 30 L90 30 L76 86 L54 86 Z', { f: BLUELL, s: INK, w: 1.4 });
    s += R(24, 90, 190, 40, { f: '#eef2f7', s: INK, w: 1.4 });
    [0, 1, 2].forEach(function (i) { s += R(90 + i * 36, 84, 26, 52, { f: HOT, fo: 0.65, s: INK, w: 1 }); });
    s += R(30, 100, 160, 20, { f: MET, s: INK, w: 1.2 });
    for (var k = 0; k < 8; k++) s += L(36 + k * 20, 100, 46 + k * 20, 120, { s: INK, w: 1.6 });
    s += R(214, 86, 16, 48, { f: METD, s: INK, w: 1.2 }) + R(230, 103, 150, 14, { f: PLAS, s: INK, w: 1.2 });
    s += R(262, 114, 70, 26, { f: '#cfe3fb', fo: 0.8, s: INK, w: 1 }) + T(297, 154, 'cooling water', { a: 'm', sz: 9.5, c: BLUED });
    s += L(362, 82, 362, 100, { s: INK, w: 3 }) + T(362, 76, 'cut to length', { a: 'm', sz: 9.5, c: INK3 });
    s += C(100, 186, 16, { s: INK, w: 5 }) + C(100, 186, 7, { f: PAPER, s: INK, w: 1 }) + R(140, 176, 30, 20, { f: PLAS, s: INK, w: 1.2 }) + P('M190 196 h30 v-20 h-8 v12 h-14 v-12 h-8 Z', { f: PLAS, s: INK, w: 1.2 });
    s += T(250, 186, 'pipes, rods, window\nframes, gutters', { sz: 9.5, c: INK3 });
    s += LD(222, 90, 226, 60, 'die gives the shape', { a: 's', sz: 10 });
    s += T(40, 24, 'granules', { sz: 9.5, c: INK3 });
    return s;
  });

  def('rotational-moulding', 'processes', 'Rotational moulding of hollow products', 400, 220, function () {
    var s = '';
    s += R(40, 40, 170, 150, { f: WARML, s: HOT, w: 1.6, d: '6 3' }, 10) + T(125, 32, 'oven', { a: 'm', sz: 10, c: WARMD, b: 650 });
    s += L(20, 115, 125, 115, { s: INK, w: 4 }) + P('M85 75 L165 75 L165 155 L85 155 Z', { f: MET, s: INK, w: 1.6 }) + P('M93 83 L157 83 L157 147 L93 147 Z', { f: PLAS, s: INK, w: 1.2 }) + R(99, 89, 52, 52, { f: '#f5f9ff', s: 'none' });
    s += ROT(125, 115, 58, 200, 330, { c: BLUE, w: 2, sz: 9 }) + ROT(125, 115, 66, 20, 150, { c: BLUE, w: 2, sz: 9 });
    s += T(235, 70, 'polymer powder is\nput in the mould,\nwhich turns about two\naxes while heated,\nthen cooled', { sz: 10, c: INK2 });
    s += T(235, 160, 'kayaks, traffic cones,\nwater tanks, bins', { sz: 10, c: INK3 });
    return s;
  });

  def('compression-moulding', 'processes', 'Compression moulding a thermoset', 400, 230, function () {
    var s = '';
    s += P('M130 30 L270 30 L270 60 L240 60 L240 100 L160 100 L160 60 L130 60 Z', { f: MET, s: INK, w: 1.6 }) + AR(200, 10, 200, 28, { c: BLUE, w: 2.2, sz: 9 });
    s += P('M110 110 L150 110 L150 170 L250 170 L250 110 L290 110 L290 200 L110 200 Z', { f: METD, s: INK, w: 1.6 });
    s += R(160, 150, 80, 20, { f: '#e8d3b0', s: INK, w: 1 }) + T(200, 164, 'charge', { a: 'm', sz: 9.5, c: INK });
    s += P('M116 186 h168', { s: HOT, w: 3 }) + P('M136 44 h128', { s: HOT, w: 3 });
    var M = function (x, y) { return [-68 + 0.8 * x, 14 + 0.8 * y]; }, out = G(s, { t: 'translate(-68 14) scale(0.8)' }), p;
    p = M(260, 52); out += LD(p[0], p[1], 200, 40, 'heated plug (male)', { sz: 10 });
    p = M(284, 186); out += LD(p[0], p[1], 200, 176, 'heated mould', { sz: 10 });
    p = M(236, 160); out += LD(p[0], p[1], 200, 120, 'thermoset powder\nor pellet (charge)', { sz: 10 });
    s = out;
    s += T(14, 222, 'heat and pressure set the cross-links: plug sockets, handles', { sz: 9.5, c: INK3 });
    return s;
  });

  def('sand-casting', 'processes', 'Sand casting: the mould in section', 400, 260, function () {
    var s = '';
    s += R(60, 60, 280, 70, { f: SAND, s: INK, w: 1.6 }) + R(60, 130, 280, 70, { f: '#dcc694', s: INK, w: 1.6 });
    for (var k = 0; k < 90; k++) s += C(64 + (k * 37) % 272, 64 + (k * 53) % 132, 1.1, { f: '#9a7a40', s: 'none', o: 0.5 });
    s += L(48, 130, 352, 130, { s: INK, w: 1, d: '8 3 2 3' });
    s += P('M160 130 L170 106 L250 106 L260 130 L250 154 L170 154 Z', { f: MOLTEN, s: INK, w: 1.4 });
    s += P('M108 60 L114 124 L126 124 L132 60 Z', { f: MOLTEN, s: INK, w: 1.2 }) + R(114, 118, 52, 10, { f: MOLTEN, s: INK, w: 1.2 });
    s += P('M276 60 L280 112 L256 112 L260 120 L290 120 L292 60 Z', { f: MOLTEN, s: INK, w: 1.2 });
    s += P('M70 20 L126 20 L118 44 L78 44 Z', { f: '#5f6b7a', s: INK, w: 1.2, t: 'rotate(22 98 32)' }) + P('M124 46 Q124 54 120 60', { s: MOLTEN, w: 6 });
    s += T(333, 100, 'cope', { a: 'e', sz: 11, c: INK, b: 700 }) + T(333, 174, 'drag', { a: 'e', sz: 11, c: INK, b: 700 });
    s += LD(120, 70, 36, 90, 'sprue', { a: 'e', sz: 10 }) + LD(140, 123, 100, 222, 'runner', { a: 'm', dy: 0, sz: 10 }) + LD(210, 140, 210, 222, 'mould cavity', { a: 'm', dy: 0, sz: 10 });
    s += LD(284, 70, 330, 40, 'riser', { sz: 10 }) + LD(340, 130, 354, 124, 'parting\nline', { sz: 10 });
    s += T(24, 32, 'ladle', { sz: 10, c: INK3 });
    s += T(14, 250, 'pattern (with draft) rammed in sand, removed, metal poured in', { sz: 9.5, c: INK3 });
    return s;
  });

  def('die-casting', 'processes', 'Pressure die casting', 400, 220, function () {
    var s = '';
    s += R(190, 40, 70, 140, { f: MET, s: INK, w: 1.6 }) + R(266, 40, 70, 140, { f: METD, s: INK, w: 1.6 });
    s += P('M240 80 L286 80 L286 140 L240 140 Z', { f: MOLTEN, s: INK, w: 1.2 });
    s += R(60, 104, 130, 16, { f: '#e3e8ef', s: INK, w: 1.2 }) + R(70, 106, 24, 12, { f: INK, s: 'none' }) + L(70, 112, 24, 112, { s: INK, w: 4 }) + R(94, 106, 96, 12, { f: MOLTEN, s: 'none' });
    s += P('M110 64 L140 64 L132 102 L118 102 Z', { f: '#5f6b7a', s: INK, w: 1 });
    s += AR(40, 96, 62, 96, { c: BLUE, w: 2, sz: 8 }) + AR(346, 110, 370, 110, { c: INK, w: 1.6, sz: 8 });
    s += T(126, 56, 'molten metal', { a: 'm', sz: 10, c: INK3 }) + T(225, 198, 'fixed die', { a: 'm', sz: 10, c: INK, b: 650 }) + T(301, 198, 'moving die', { a: 'm', sz: 10, c: INK, b: 650 });
    s += T(24, 140, 'plunger: high\npressure', { sz: 10, c: BLUED, b: 650 }) + T(372, 96, 'opens', { a: 'e', sz: 9.5, c: INK3 });
    s += T(14, 214, 'aluminium and zinc alloys; fast, accurate, smooth; dies are costly', { sz: 9.5, c: INK3 });
    return s;
  });

  def('laminating', 'processes', 'Laminating wood: veneers glued and clamped on a former', 400, 230, function () {
    var s = '';
    s += P('M50 60 L350 60 L350 96 Q200 56 50 96 Z', { f: WOOD2, s: INK, w: 1.6 });
    [0, 1, 2, 3, 4].forEach(function (i) { s += P('M50 ' + (110 + i * 6) + ' Q200 ' + (70 + i * 6) + ' 350 ' + (110 + i * 6), { s: i % 2 ? '#d8b47f' : '#a8763e', w: 5 }); });
    s += P('M50 150 Q200 110 350 150 L350 186 L50 186 Z', { f: WOOD2, s: INK, w: 1.6 });
    [90, 200, 310].forEach(function (x) { s += R(x - 8, 40, 16, 156, { f: 'none', s: BLUE, w: 3 }) + L(x - 14, 200, x + 14, 200, { s: BLUE, w: 3 }); });
    s += T(108, 74, 'male former', { sz: 10, c: INK }) + T(108, 176, 'female former', { sz: 10, c: INK });
    s += LD(260, 104, 216, 17, 'veneers with PVA or\nUF glue between', { a: 's', sz: 10 });
    s += T(14, 224, 'clamped until set: chair backs, salad servers, skateboards', { sz: 9.5, c: INK3 });
    return s;
  });

  def('steam-bending', 'processes', 'Steam bending solid timber', 400, 230, function () {
    var s = '';
    s += VT(110, 20, '1 · steam softens the fibres') + VT(300, 20, '2 · bend over a former') + L(210, 12, 210, 216, { s: LN, w: 1 });
    s += R(24, 70, 170, 46, { f: '#eef2f7', s: INK, w: 1.6 }, 6) + R(36, 86, 146, 14, { f: WOOD, s: INK, w: 1.2 });
    s += R(80, 116, 30, 40, { f: MET, s: INK, w: 1.2 }) + R(70, 156, 50, 20, { f: METD, s: INK, w: 1.2 }) + P('M88 66 q4 -8 0 -16 M100 66 q4 -8 0 -16', { s: BLUE, w: 1.4 });
    s += T(110, 196, 'about 1 hour per 25 mm', { a: 'm', sz: 9.5, c: INK3 });
    s += P('M230 160 A70 70 0 0 1 370 160 L350 160 A50 50 0 0 0 250 160 Z', { f: WOOD2, s: INK, w: 1.4 });
    s += P('M226 160 A74 74 0 0 1 374 160', { s: WOOD, w: 8 }) + P('M222 160 A78 78 0 0 1 378 160', { s: INK, w: 1.6 });
    s += P('M220 168 A80 80 0 0 1 380 168', { s: INK3, w: 2 }) + T(300, 196, 'metal strap stops it splitting', { a: 'm', sz: 9.5, c: INK3 });
    return s;
  });

  def('forging', 'processes', 'Forging hot metal on an anvil', 400, 230, function () {
    var s = '';
    s += P('M110 120 L290 120 Q300 120 300 112 L300 104 L330 104 Q312 92 290 92 L120 92 Q110 92 110 100 Z', { f: '#5f6b7a', s: INK, w: 1.6 }) + P('M140 120 L150 150 L250 150 L260 120', { f: '#4a5563', s: INK, w: 1.4 }) + R(130, 150, 140, 22, { f: '#5f6b7a', s: INK, w: 1.4 });
    s += R(150, 80, 120, 12, { f: HOT, s: INK, w: 1.2 }) + R(150, 80, 40, 12, { f: '#ffd07a', s: 'none' });
    s += L(270, 86, 350, 70, { s: INK, w: 3 }) + L(270, 86, 350, 92, { s: INK, w: 3 });
    s += R(176, 30, 40, 26, { f: MET, s: INK, w: 1.4 }) + L(196, 30, 150, 10, { s: WOOD2, w: 6 }) + AR(226, 40, 226, 70, { c: BLUE, w: 2, sz: 9 });
    s += T(360, 82, 'tongs', { sz: 10, c: INK }) + T(80, 104, 'anvil', { a: 'e', sz: 10, c: INK, b: 650 }) + T(150, 74, 'red-hot bar', { a: 'e', sz: 10, c: WARMD, b: 650 });
    s += T(14, 202, 'drawing down, upsetting, bending and twisting while hot;', { sz: 9.5, c: INK3 }) + T(14, 216, 'forged parts have a strong, continuous grain flow', { sz: 9.5, c: INK3 });
    return s;
  });

  def('metal-folding', 'processes', 'Bending sheet metal in folding bars', 400, 220, function () {
    var s = '';
    s += R(100, 90, 40, 100, { f: MET, s: INK, w: 1.4 }) + R(140, 90, 40, 100, { f: MET, s: INK, w: 1.4 }) + R(180, 130, 60, 10, { f: METD, s: INK, w: 1 });
    s += R(138, 60, 4, 30, { f: '#c8d2de', s: INK, w: 1 }) + P('M140 60 L140 52 Q140 44 148 44 L200 44', { s: INK, w: 3 });
    s += P('M142 60 L142 90 M140 90 L140 190', { s: INK, w: 0.8 });
    s += R(196, 30, 30, 20, { f: WOOD, s: INK, w: 1.2 }, 3) + L(211, 50, 240, 90, { s: WOOD2, w: 5 }) + AR(176, 26, 150, 40, { c: BLUE, w: 1.6, sz: 7 });
    s += T(120, 206, 'folding bars in a vice', { a: 'm', sz: 9.5, c: INK3 }) + T(250, 40, 'mallet', { sz: 10, c: INK });
    s += T(260, 110, 'sheet clamped on\nthe bend line, then\nbent over with a\nmallet or block', { sz: 10, c: INK2 });
    return s;
  });

  def('grp-layup', 'processes', 'Hand lay-up of glass reinforced polymer (GRP)', 400, 230, function () {
    var s = '';
    s += P('M40 70 Q200 230 360 70 L360 190 L40 190 Z', { f: WOOD2, s: INK, w: 1.6 });
    s += P('M40 70 Q200 230 360 70', { s: '#c9a227', w: 2 }) + P('M44 66 Q200 222 356 66', { s: WARM, w: 4 }) + P('M48 60 Q200 212 352 60', { s: BLUE, w: 5, d: '2 2' }) + P('M52 54 Q200 202 348 54', { s: '#a8c5e6', w: 4 });
    s += R(170, 110, 60, 14, { f: '#5f6b7a', s: INK, w: 1.2 }, 6) + L(200, 110, 230, 60, { s: INK, w: 3 });
    s += LD(70, 97, 14, 42, 'release agent (wax)', { a: 's', sz: 10 }) + LD(120, 123, 100, 18, 'gel coat (coloured)', { a: 's', sz: 10 });
    s += LD(285, 112, 222, 18, 'glass fibre mat', { a: 's', sz: 10 }) + LD(330, 71, 300, 42, 'resin + catalyst', { a: 's', sz: 10 });
    s += T(206, 82, 'roller removes air', { a: 'e', sz: 10, c: INK });
    s += T(14, 214, 'layers built up, cured, removed and trimmed: boats, canoes', { sz: 9.5, c: INK3 });
    return s;
  });

  def('dip-coating', 'processes', 'Plastic dip coating in a fluidised bed', 400, 230, function () {
    var s = '';
    s += R(30, 60, 110, 90, { f: WARML, s: HOT, w: 1.6 }, 6) + T(85, 52, '1 · heat to about 200 °C', { a: 'm', sz: 9.5, c: WARMD, b: 650 });
    s += R(66, 84, 40, 30, { f: MET, s: INK, w: 1.2 }) + L(86, 84, 86, 66, { s: INK, w: 1.4 });
    s += AR(150, 100, 196, 100, { c: INK, w: 1.4, sz: 7 });
    s += R(206, 90, 140, 100, { f: '#eef2f7', s: INK, w: 1.6 }) + R(206, 110, 140, 80, { f: '#dbe8fa', s: 'none' });
    for (var k = 0; k < 40; k++) s += C(212 + (k * 23) % 128, 114 + (k * 17) % 70, 1.5, { f: BLUE, s: 'none', o: 0.6 });
    s += R(256, 104, 40, 30, { f: BLUEL, s: BLUE, w: 2.4 }) + L(276, 104, 276, 54, { s: INK, w: 1.4 });
    s += L(206, 190, 346, 190, { s: INK, w: 1 }) + AR(276, 214, 276, 194, { c: BLUE, w: 1.6, sz: 7 }) + T(286, 212, 'air in', { sz: 9.5, c: BLUED });
    s += T(276, 34, '2 · dip in the bed of\npowder: it melts on', { a: 'm', sz: 9.5, c: INK2, b: 650 });
    s += T(14, 186, '3 · return to the oven\nto smooth the coat', { sz: 9.5, c: INK3 });
    return s;
  });

  def('brazing', 'processes', 'Brazing mild steel on a brazing hearth', 400, 230, function () {
    var s = '';
    s += R(30, 150, 340, 30, { f: '#e3e8ef', s: INK, w: 1.4 });
    [[40, 110], [80, 110], [300, 110], [340, 110], [40, 70]].forEach(function (b) { s += R(b[0] - 10, b[1], 40, 40, { f: '#e8d0c0', s: INK, w: 1.2 }); });
    s += R(130, 132, 70, 14, { f: MET, s: INK, w: 1.2 }) + R(200, 132, 70, 14, { f: MET, s: INK, w: 1.2 }) + R(196, 128, 8, 6, { f: WARML, s: INK, w: 0.8 });
    s += R(160, 128, 80, 20, { f: HOT, fo: 0.35, s: 'none' }, 6);
    s += L(240, 40, 214, 124, { s: '#c9a227', w: 3 }) + T(244, 36, 'brass spelter rod', { sz: 10, c: INK });
    s += P('M90 60 L150 110', { s: INK, w: 6 }) + P('M150 110 L172 128', { s: HOT, w: 8, o: 0.7 }) + T(60, 50, 'gas torch', { sz: 10, c: INK });
    s += LD(200, 130, 286, 66, 'joint cleaned,\nflux added,\nheated red', { sz: 10 });
    s += T(200, 198, 'firebricks reflect the heat; about 850 to 900 °C', { a: 'm', sz: 9.5, c: INK3 });
    s += T(200, 214, 'the parent metal does not melt', { a: 'm', sz: 9.5, c: INK3 });
    return s;
  });

  /* =====================================================================================================
     JOINING, COMPONENTS, FINISHING, SAFETY AND MANUFACTURE
     ===================================================================================================== */
  function jointTile(x, y, w, h, name, sub) { return R(x, y, w, h, { f: PAPER, s: LN2, w: 1 }, 10) + T(x + w / 2, y + h - 22, name, { a: 'm', sz: 12, c: INK, b: 700, sans: true }) + T(x + w / 2, y + h - 8, sub, { a: 'm', sz: 9, c: INK3 }); }
  var GLUE = { f: WARMM, s: INK, w: 1.1 };

  def('joints-simple', 'joining', 'Simple wood joints: butt, lap, cross halving and mitre', 400, 330, function () {
    var s = '', tw = 189, th = 155, I;
    s += jointTile(8, 8, tw, th, 'Butt', 'glue and pins: weakest');
    I = ISO(80, 40, 1);
    s += I.box(0, 0, 0, 12, 60, 34, 'w') + I.poly([[12, 0, 0], [12, 12, 0], [12, 12, 34], [12, 0, 34]], GLUE) + I.axis([20, 6, 17], [34, 6, 17]) + I.box(34, 0, 0, 60, 12, 34, 'w');
    s += jointTile(203, 8, tw, th, 'Lap (rebate)', 'more glue area than a butt');
    I = ISO(276, 40, 1);
    s += I.box(0, 12, 0, 12, 48, 34, 'w') + I.box(0, 0, 0, 6, 12, 34, 'w') + I.poly([[6, 0, 0], [6, 12, 0], [6, 12, 34], [6, 0, 34]], GLUE) + I.axis([14, 6, 17], [30, 6, 17]) + I.box(30, 0, 0, 60, 12, 34, 'w');
    s += jointTile(8, 169, tw, th, 'Cross halving', 'half cut from each piece');
    I = ISO(102, 214, 0.95);
    s += I.box(0, 33, 0, 33, 14, 14, 'w') + I.box(33, 33, 0, 14, 14, 7, 'w') + I.poly([[33, 33, 7], [47, 33, 7], [47, 47, 7], [33, 47, 7]], GLUE) + I.box(47, 33, 0, 33, 14, 14, 'w');
    s += I.axis([40, 40, 14], [40, 40, 30]);
    s += I.box(33, 0, 37, 14, 33, 7, 'w') + I.box(33, 0, 44, 14, 80, 7, 'w') + I.box(33, 47, 37, 14, 33, 7, 'w');
    s += jointTile(203, 169, tw, th, 'Mitre', '45° ends hide the end grain');
    var mx = 250, my = 190, wd = 18;
    s += PG([[mx, my], [mx + 120, my], [mx + 120, my + wd], [mx + wd, my + wd]], { f: WARML, s: INK, w: 1.5 }) + PG([[mx, my], [mx + wd, my + wd], [mx + wd, my + 96], [mx, my + 96]], { f: '#ffe3c6', s: INK, w: 1.5 });
    s += L(mx, my, mx + wd, my + wd, { s: WARM, w: 2.4 }) + GRAIN(mx + wd, my, 100, wd, { k: 3 }) + GRAINV(mx, my + wd, wd, 78, { k: 3 });
    s += P('M' + (mx + 40) + ' ' + my + ' A40 40 0 0 1 ' + (mx + 28.3) + ' ' + (my + 28.3), { s: INK3, w: 0.9 }) + T(mx + 46, my + 34, '45°', { sz: 10.5, c: WARMD, b: 650 });
    s += T(mx + 70, my + 60, 'plan view\nof a frame\ncorner', { sz: 9, c: INK3 });
    return s;
  });

  def('joints-frame', 'joining', 'Frame joints: housing, mortise and tenon, bridle and dowel', 400, 360, function () {
    var s = '', tw = 189, th = 170, I;
    s += jointTile(8, 8, tw, th, 'Housing', 'shelf sits in a groove');
    I = ISO(87, 80, 0.8);
    s += I.box(0, 0, 0, 7, 40, 70, 'w') + I.box(7, 0, 0, 5, 40, 30, 'w') + I.poly([[7, 0, 30], [7, 40, 30], [7, 40, 40], [7, 0, 40]], GLUE) + I.box(7, 0, 40, 5, 40, 30, 'w');
    s += I.axis([14, 20, 35], [28, 20, 35]) + I.box(28, 0, 30, 60, 40, 10, 'w');
    s += jointTile(203, 8, tw, th, 'Mortise and tenon', 'strong frame joint');
    I = ISO(269, 86, 0.8);
    s += I.box(0, 0, 0, 20, 20, 84, 'w') + I.holeX(20, 6, 34, 8, 22, 14);
    s += I.axis([22, 10, 45], [32, 10, 45]);
    s += I.box(32, 6, 34, 16, 8, 22, 'w', { s: INK }) + I.poly([[32, 6, 56], [48, 6, 56], [48, 14, 56], [32, 14, 56]], GLUE) + I.box(48, 0, 30, 56, 20, 30, 'w');
    s += jointTile(8, 184, tw, th, 'Bridle', 'open slot and tongue');
    I = ISO(81, 274, 0.8);
    s += I.box(0, 0, 0, 20, 20, 44, 'w') + I.box(0, 0, 44, 20, 6, 22, 'w') + I.poly([[0, 6, 44], [20, 6, 44], [20, 14, 44], [0, 14, 44]], GLUE) + I.box(0, 14, 44, 20, 6, 22, 'w');
    s += I.axis([10, 10, 66], [10, 10, 80]) + I.box(0, 6, 80, 20, 8, 22, 'w') + I.box(20, 0, 80, 64, 20, 22, 'w');
    s += jointTile(203, 184, tw, th, 'Dowel', 'wooden pegs in drilled holes');
    I = ISO(284, 272, 0.8);
    s += I.box(0, 0, 0, 80, 40, 12, 'w') + I.ellTop(8, 12, 12, 3.5, { f: '#a9c6ea', s: INK, w: 1 }) + I.ellTop(8, 28, 12, 3.5, { f: '#a9c6ea', s: INK, w: 1 });
    s += I.cylZ(8, 12, 18, 3.5, 22, 'w') + I.cylZ(8, 28, 18, 3.5, 22, 'w') + I.box(0, 0, 48, 14, 40, 52, 'w');
    return s;
  });

  def('joints-box', 'joining', 'Box joints: dovetail, finger (comb) and biscuit', 400, 230, function () {
    var s = '', tw = 124, th = 214;
    s += jointTile(8, 8, tw, th, 'Dovetail', 'strong, decorative');
    var x0 = 22, base = 104, top = 64, i;
    s += R(x0, base, 96, 56, { f: '#ffe3c6', s: INK, w: 1.4 }) + GRAINV(x0, base, 96, 56, { k: 5 });
    s += R(x0, top, 96, base - top, { f: BLUEL, s: INK, w: 1.2 });
    for (i = 0; i < 9; i++) s += C(x0 + 6 + (i * 11) % 90, top + 6 + (i * 7) % 30, 0.9, { f: INK3, s: 'none' });
    [[30, 48], [58, 76], [86, 104]].forEach(function (t) { s += PG([[x0 + t[0] - 22 + 4, base], [x0 + t[1] - 22 - 4, base], [x0 + t[1] - 22 + 2, top], [x0 + t[0] - 22 - 2, top]], { f: WARML, s: INK, w: 1.4 }); });
    s += T(70, 58, 'pins (end grain)', { a: 'm', sz: 9, c: BLUED }) + T(70, 176, 'tails: slope 1:6 to 1:8', { a: 'm', sz: 9, c: WARMD });
    s += jointTile(138, 8, tw, th, 'Finger (comb)', 'big glue area');
    var fx = 152, fy = 44;
    for (i = 0; i < 6; i++) s += R(fx + i * 16, fy, 16, 32, { f: i % 2 ? '#ffe3c6' : BLUEL, s: INK, w: 1.2 }) + R(fx + i * 16, fy + 32, 16, 32, { f: i % 2 ? BLUEL : '#ffe3c6', s: INK, w: 1.2 });
    s += R(fx, fy + 64, 96, 30, { f: BLUEL, s: INK, w: 1.2 }) + R(fx, fy - 20, 96, 20, { f: '#ffe3c6', s: INK, w: 1.2 });
    s += T(200, fy + 118, 'equal fingers\ninterlock', { a: 'm', sz: 9, c: INK3 });
    s += jointTile(268, 8, tw, th, 'Biscuit', 'beech biscuit in slots');
    var I = ISO(316, 50, 0.85);
    s += I.box(0, 0, 0, 70, 26, 12, 'w');
    var lens = [], k;
    for (k = 0; k <= 20; k++) { var a = Math.PI * k / 20; lens.push([35 - 14 * Math.cos(a), 26, 6 + 2.6 * Math.sin(a)]); }
    for (k = 0; k <= 20; k++) { var b = Math.PI * k / 20; lens.push([35 + 14 * Math.cos(b), 26, 6 - 2.6 * Math.sin(b)]); }
    s += I.poly(lens, { f: '#8fb3e0', s: INK, w: 1 });
    var disk = [];
    for (k = 0; k < 40; k++) { var c = k / 40 * Math.PI * 2; disk.push([35 + 14 * Math.cos(c), 40 + 8 * Math.sin(c), 6]); }
    s += I.poly(disk, { f: WARMM, s: INK, w: 1.2 }) + I.box(0, 54, 0, 70, 26, 12, 'w');
    s += T(330, 170, 'slots cut with a\nbiscuit jointer', { a: 'm', sz: 9, c: INK3 });
    return s;
  });

  def('frame-carcase-stool', 'joining', 'Frame, carcase and stool construction', 400, 210, function () {
    var s = '', I;
    s += jointTile(8, 8, 124, 194, 'Frame', 'door, picture frame');
    s += R(30, 36, 80, 104, { f: 'none', s: INK, w: 10 }) + R(30, 36, 80, 104, { f: 'none', s: '#ffe3c6', w: 7 }) + R(40, 46, 60, 84, { f: BLUELL, s: INK, w: 1 });
    s += jointTile(138, 8, 124, 194, 'Carcase', 'box, cabinet, drawer');
    I = ISO(196, 98, 0.8);
    s += I.box(0, 0, 0, 70, 50, 8, 'w') + I.box(0, 0, 8, 8, 50, 70, 'w') + I.box(62, 0, 8, 8, 50, 70, 'w') + I.box(8, 0, 40, 54, 50, 6, 'w') + I.box(0, 0, 78, 70, 50, 8, 'w');
    s += jointTile(268, 8, 124, 194, 'Stool', 'legs, rails: tables');
    I = ISO(330, 90, 0.8);
    [[0, 0], [60, 0], [0, 50], [60, 50]].forEach(function (p, i) { if (i === 3) return; s += I.box(p[0], p[1], 0, 8, 8, 70, 'w'); });
    s += I.box(0, 0, 54, 68, 8, 8, 'w') + I.box(0, 0, 54, 8, 58, 8, 'w') + I.box(60, 0, 54, 8, 58, 8, 'w') + I.box(0, 50, 54, 68, 8, 8, 'w') + I.box(60, 50, 0, 8, 8, 70, 'w') + I.box(-4, -4, 70, 76, 66, 8, 'n');
    return s;
  });

  def('kd-fittings', 'joining', 'Knock-down (KD) fittings for flat-pack furniture', 400, 318, function () {
    var s = '', K = INK, M = STEEL;
    var tiles = [['Cam lock', 'turn the cam to pull the\nbolt tight'], ['Cross dowel', 'bolt into a barrel nut'], ['Block (modesty)', 'plastic block, screwed'], ['Scan fitting', 'bolt into an insert'], ['Rigid joint', 'two-part plastic block'], ['Corner plate', 'steel bracket, screws']];
    tiles.forEach(function (t, i) {
      var x = 8 + (i % 3) * 130, y = 8 + Math.floor(i / 3) * 150, cx = x + 61, cy = y + 52;
      s += R(x, y, 124, 144, { f: PAPER, s: LN2, w: 1 }, 10) + T(cx, y + 106, t[0], { a: 'm', sz: 11.5, c: INK, b: 700, sans: true }) + T(cx, y + 120, t[1], { a: 'm', sz: 8.8, c: INK3 });
      /* two boards at a corner, section view */
      s += R(x + 14, y + 14, 16, 74, { f: WOOD, s: K, w: 1.2 }) + R(x + 30, y + 72, 84, 16, { f: WOOD, s: K, w: 1.2 });
      if (i === 0) s += L(x + 22, y + 80, x + 22, y + 30, { s: K, w: 3 }) + C(x + 22, y + 30, 8, { f: M, s: K, w: 1.2 }) + L(x + 18, y + 30, x + 26, y + 30, { s: K, w: 1.4 }) + R(x + 18, y + 80, 8, 8, { f: M, s: K, w: 1 });
      if (i === 1) s += L(x + 14, y + 80, x + 86, y + 80, { s: K, w: 3 }) + C(x + 86, y + 80, 6, { f: M, s: K, w: 1.2 }) + R(x + 8, y + 76, 6, 8, { f: M, s: K, w: 1 });
      if (i === 2) s += R(x + 30, y + 52, 20, 20, { f: '#e9eef4', s: K, w: 1.2 }) + L(x + 34, y + 62, x + 22, y + 62, { s: K, w: 1.6 }) + L(x + 40, y + 56, x + 40, y + 80, { s: K, w: 1.6 });
      if (i === 3) s += L(x + 10, y + 80, x + 70, y + 80, { s: K, w: 3 }) + R(x + 60, y + 74, 18, 12, { f: M, s: K, w: 1.2 }) + R(x + 4, y + 75, 10, 10, { f: M, s: K, w: 1 });
      if (i === 4) s += R(x + 30, y + 50, 14, 22, { f: '#e9eef4', s: K, w: 1.2 }) + R(x + 44, y + 58, 22, 14, { f: '#e9eef4', s: K, w: 1.2 }) + L(x + 37, y + 61, x + 55, y + 65, { s: K, w: 2 });
      if (i === 5) s += P('M' + (x + 30) + ' ' + (y + 40) + ' L' + (x + 30) + ' ' + (y + 72) + ' L' + (x + 62) + ' ' + (y + 72), { s: '#7a8696', w: 4 }) + C(x + 30, y + 50, 2, { f: K, s: 'none' }) + C(x + 50, y + 72, 2, { f: K, s: 'none' });
    });
    s += T(200, 314, 'quick to assemble and take apart; flat-pack; weaker than glued joints', { a: 'm', sz: 9.5, c: INK2 });
    return s;
  });

  /* fastener side views */
  function threadV(x, y0, y1, w) { var q = ''; for (var y = y0; y < y1 - 2; y += 4) q += L(x - w, y, x + w, y + 3, { s: INK, w: 0.8 }); return q; }
  def('screws', 'joining', 'Screws: heads, drives and types', 400, 300, function () {
    var s = '', M = STEEL;
    var heads = [['Countersunk', 'csk'], ['Raised csk', 'rcsk'], ['Round head', 'round'], ['Pan head', 'pan']];
    heads.forEach(function (h, i) {
      var cx = 52 + i * 98, y = 30;
      if (h[1] === 'csk') s += PG([[cx - 16, y], [cx + 16, y], [cx + 5, y + 12], [cx - 5, y + 12]], { f: M, s: INK, w: 1.3 });
      if (h[1] === 'rcsk') s += P('M' + (cx - 16) + ' ' + y + ' Q' + cx + ' ' + (y - 8) + ' ' + (cx + 16) + ' ' + y + ' L' + (cx + 5) + ' ' + (y + 12) + ' L' + (cx - 5) + ' ' + (y + 12) + ' Z', { f: M, s: INK, w: 1.3 });
      if (h[1] === 'round') s += P('M' + (cx - 14) + ' ' + (y + 12) + ' Q' + (cx - 14) + ' ' + (y - 6) + ' ' + cx + ' ' + (y - 6) + ' Q' + (cx + 14) + ' ' + (y - 6) + ' ' + (cx + 14) + ' ' + (y + 12) + ' Z', { f: M, s: INK, w: 1.3 });
      if (h[1] === 'pan') s += P('M' + (cx - 14) + ' ' + (y + 12) + ' L' + (cx - 14) + ' ' + (y + 2) + ' Q' + (cx - 14) + ' ' + (y - 4) + ' ' + (cx - 6) + ' ' + (y - 4) + ' L' + (cx + 6) + ' ' + (y - 4) + ' Q' + (cx + 14) + ' ' + (y - 4) + ' ' + (cx + 14) + ' ' + (y + 2) + ' L' + (cx + 14) + ' ' + (y + 12) + ' Z', { f: M, s: INK, w: 1.3 });
      s += PG([[cx - 5, y + 12], [cx + 5, y + 12], [cx + 5, y + 50], [cx, y + 62], [cx - 5, y + 50]], { f: M, s: INK, w: 1.2 }) + threadV(cx, y + 24, y + 56, 5);
      s += T(cx, y + 80, h[0], { a: 'm', sz: 10.5, c: INK, b: 650 });
    });
    s += T(14, 18, 'heads (the countersunk head sits flush)', { sz: 9.5, c: INK3 });
    var dr = [['Slot', 'slot'], ['Pozidriv', 'pozi'], ['Phillips', 'phil'], ['Torx', 'torx']];
    dr.forEach(function (d, i) {
      var cx = 52 + i * 98, cy = 156;
      s += C(cx, cy, 18, { f: M, s: INK, w: 1.3 });
      if (d[1] === 'slot') s += R(cx - 14, cy - 2.5, 28, 5, { f: INK, s: 'none' });
      if (d[1] === 'phil' || d[1] === 'pozi') s += R(cx - 12, cy - 2.5, 24, 5, { f: INK, s: 'none' }) + R(cx - 2.5, cy - 12, 5, 24, { f: INK, s: 'none' });
      if (d[1] === 'pozi') s += L(cx - 6, cy - 6, cx + 6, cy + 6, { s: INK, w: 1 }) + L(cx - 6, cy + 6, cx + 6, cy - 6, { s: INK, w: 1 });
      if (d[1] === 'torx') { var pts = []; for (var k = 0; k < 12; k++) { var a = k * Math.PI / 6, r = k % 2 ? 6 : 11; pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); } s += PG(pts, { f: INK, s: 'none' }); }
      s += T(cx, cy + 34, d[0], { a: 'm', sz: 10.5, c: INK, b: 650 });
    });
    s += T(14, 128, 'drives', { sz: 9.5, c: INK3 });
    s += T(14, 222, 'woodscrew: tapered, coarse thread, plain shank', { sz: 10, c: INK }) + T(14, 238, 'self-tapping: hard, cuts its own thread in sheet', { sz: 10, c: INK }) + T(14, 254, 'machine screw: parallel thread, into a nut or tapped hole', { sz: 10, c: INK });
    s += T(14, 280, 'specify: length × gauge or diameter, head, drive, material, finish', { sz: 9.5, c: INK3 });
    return s;
  });

  def('nails', 'joining', 'Nails and pins', 400, 200, function () {
    var s = '', list = [['Round wire', 'rough,\nstrong'], ['Oval wire', 'less\nsplitting'], ['Lost head', 'punched\nbelow'], ['Panel pin', 'small,\nfine work'], ['Clout', 'big head:\nfelt'], ['Masonry', 'hardened:\nbrick']];
    list.forEach(function (it, i) {
      var cx = 36 + i * 66, y = 26, len = i === 3 ? 70 : 100, M = i === 5 ? '#7a8696' : STEEL;
      var hw = i === 4 ? 14 : i === 2 ? 4 : i === 1 ? 6 : i === 3 ? 3.5 : 8, sw = i === 3 ? 1.6 : i === 1 ? 2.6 : 3;
      s += R(cx - hw, y, hw * 2, 4, { f: M, s: INK, w: 1.1 }, 1) + PG([[cx - sw, y + 4], [cx + sw, y + 4], [cx + sw, y + len - 6], [cx, y + len], [cx - sw, y + len - 6]], { f: M, s: INK, w: 1.1 });
      if (i === 5) for (var k = 0; k < 8; k++) s += L(cx - 3, y + 14 + k * 9, cx + 3, y + 18 + k * 9, { s: INK, w: 0.7 });
      s += T(cx, y + 124, it[0], { a: 'm', sz: 10, c: INK, b: 650 }) + T(cx, y + 138, it[1], { a: 'm', sz: 8.5, c: INK3 });
    });
    s += T(200, 194, 'quick, but hard to remove; nails at angles grip better', { a: 'm', sz: 9, c: INK2 });
    return s;
  });

  def('nuts-bolts', 'joining', 'Nuts, bolts and washers', 400, 260, function () {
    var s = '', M = STEEL;
    function hexSide(cx, y, w, h) { return R(cx - w / 2, y, w, h, { f: M, s: INK, w: 1.3 }) + L(cx - w / 6, y, cx - w / 6, y + h, { s: INK, w: 0.8 }) + L(cx + w / 6, y, cx + w / 6, y + h, { s: INK, w: 0.8 }); }
    var cx = 60;
    s += hexSide(cx, 30, 40, 14) + R(cx - 9, 44, 18, 110, { f: M, s: INK, w: 1.2 }) + threadV(cx, 90, 154, 9) + T(cx, 176, 'hexagon bolt', { a: 'm', sz: 10, c: INK, b: 650 });
    cx = 150;
    s += P('M' + (cx - 14) + ' 44 Q' + (cx - 14) + ' 28 ' + cx + ' 28 Q' + (cx + 14) + ' 28 ' + (cx + 14) + ' 44 Z', { f: M, s: INK, w: 1.3 }) + R(cx - 7, 44, 14, 8, { f: M, s: INK, w: 1 }) + R(cx - 6, 52, 12, 100, { f: M, s: INK, w: 1.2 }) + threadV(cx, 96, 152, 6) + T(cx, 176, 'coach bolt', { a: 'm', sz: 10, c: INK, b: 650 }) + T(cx, 190, 'square neck grips wood', { a: 'm', sz: 8.5, c: INK3 });
    cx = 240;
    s += P('M' + (cx - 30) + ' 40 Q' + (cx - 40) + ' 20 ' + (cx - 24) + ' 26 L' + (cx - 10) + ' 40 Z', { f: M, s: INK, w: 1.2 }) + P('M' + (cx + 30) + ' 40 Q' + (cx + 40) + ' 20 ' + (cx + 24) + ' 26 L' + (cx + 10) + ' 40 Z', { f: M, s: INK, w: 1.2 }) + R(cx - 12, 40, 24, 14, { f: M, s: INK, w: 1.3 }) + T(cx, 76, 'wing nut', { a: 'm', sz: 10, c: INK, b: 650 }) + T(cx, 90, 'turn by hand', { a: 'm', sz: 8.5, c: INK3 });
    s += hexSide(cx, 110, 36, 16) + R(cx - 16, 126, 32, 7, { f: BLUEM, s: INK, w: 1 }) + T(cx, 150, 'nyloc nut', { a: 'm', sz: 10, c: INK, b: 650 }) + T(cx, 164, 'nylon ring locks it', { a: 'm', sz: 8.5, c: INK3 });
    cx = 336;
    s += E(cx, 40, 26, 8, { f: M, s: INK, w: 1.3 }) + E(cx, 40, 9, 3, { f: PAPER, s: INK, w: 1 }) + T(cx, 70, 'plain washer', { a: 'm', sz: 10, c: INK, b: 650 }) + T(cx, 84, 'spreads the load', { a: 'm', sz: 8.5, c: INK3 });
    s += P('M' + (cx - 22) + ' 116 A22 7 0 1 0 ' + (cx + 20) + ' 112', { s: INK, w: 5 }) + P('M' + (cx - 22) + ' 116 A22 7 0 1 0 ' + (cx + 20) + ' 112', { s: M, w: 3 }) + L(cx + 20, 112, cx + 24, 120, { s: INK, w: 2 }) + T(cx, 150, 'spring washer', { a: 'm', sz: 10, c: INK, b: 650 }) + T(cx, 164, 'resists vibration', { a: 'm', sz: 8.5, c: INK3 });
    s += T(14, 226, 'specify: M6 × 40 = metric thread 6 mm diameter, 40 mm long', { sz: 9.5, c: INK2 }) + T(14, 242, 'nuts and bolts are temporary: they can be taken apart', { sz: 9.5, c: INK3 });
    return s;
  });

  def('riveting', 'joining', 'Riveting with a snap head rivet', 400, 220, function () {
    var s = '', steps = ['1 · drill and\ninsert rivet', '2 · close the\ngap (set)', '3 · hammer\nthe tail', '4 · snap forms\nthe head'];
    steps.forEach(function (t, i) {
      var cx = 52 + i * 98, y = 100;
      s += R(cx - 40, y, 80, 10, { f: MET, s: INK, w: 1.2 }) + R(cx - 40, y + 10, 80, 10, { f: METD, s: INK, w: 1.2 });
      s += P('M' + (cx - 12) + ' ' + (y + 30) + ' A12 10 0 0 1 ' + (cx + 12) + ' ' + (y + 30) + ' Z', { f: STEEL, s: INK, w: 1.2 });
      s += R(cx - 4, y - (i < 2 ? 16 : i === 2 ? 8 : 0), 8, (i < 2 ? 16 : i === 2 ? 8 : 0) + 20, { f: STEEL, s: INK, w: 1.2 });
      if (i === 2) s += P('M' + (cx - 7) + ' ' + y + ' L' + (cx - 4) + ' ' + (y - 8) + ' L' + (cx + 4) + ' ' + (y - 8) + ' L' + (cx + 7) + ' ' + y + ' Z', { f: STEEL, s: INK, w: 1.2 });
      if (i === 3) s += P('M' + (cx - 11) + ' ' + y + ' A11 9 0 0 1 ' + (cx + 11) + ' ' + y + ' Z', { f: WARML, s: INK, w: 1.2 });
      if (i === 1) s += R(cx - 10, y - 46, 20, 28, { f: MET, s: INK, w: 1.2 }) + C(cx, y - 18, 0.1, { s: 'none' }) + AR(cx, y - 66, cx, y - 48, { c: BLUE, w: 1.6, sz: 7 });
      if (i === 3) s += R(cx - 12, y - 44, 24, 30, { f: MET, s: INK, w: 1.2 }) + P('M' + (cx - 11) + ' ' + (y - 14) + ' A11 9 0 0 0 ' + (cx + 11) + ' ' + (y - 14), { f: PAPER, s: INK, w: 1 }) + AR(cx, y - 64, cx, y - 46, { c: BLUE, w: 1.6, sz: 7 });
      if (i === 2) s += AR(cx + 20, y - 40, cx + 6, y - 12, { c: BLUE, w: 1.6, sz: 7 });
      s += T(cx, y + 68, t, { a: 'm', sz: 9.5, c: INK, b: 650 });
    });
    s += T(200, 196, 'snap head held in a dolly underneath; countersunk rivets finish flush', { a: 'm', sz: 9.5, c: INK3 });
    s += T(200, 212, 'a permanent joint for sheet and strip metal', { a: 'm', sz: 9.5, c: INK3 });
    return s;
  });

  def('pop-riveting', 'joining', 'Pop riveting: a rivet set from one side', 400, 210, function () {
    var s = '', steps = ['1 · rivet in the gun', '2 · push through\nboth sheets', '3 · squeeze: tail\nswells, mandrel\nsnaps'];
    steps.forEach(function (t, i) {
      var cx = 70 + i * 130, y = 110;
      s += R(cx - 46, y, 92, 10, { f: MET, s: INK, w: 1.2 }) + R(cx - 46, y + 10, 92, 10, { f: METD, s: INK, w: 1.2 });
      if (i === 0) s += R(cx - 6, y - 74, 12, 30, { f: BLUEL, s: INK, w: 1.2 }) + R(cx - 8, y - 44, 16, 4, { f: STEEL, s: INK, w: 1 }) + R(cx - 4, y - 40, 8, 22, { f: STEEL, s: INK, w: 1 }) + L(cx, y - 50, cx, y - 14, { s: INK, w: 1.4 }) + C(cx, y - 14, 2.4, { f: INK, s: 'none' });
      if (i === 1) s += R(cx - 6, y - 40, 12, 30, { f: BLUEL, s: INK, w: 1.2 }) + R(cx - 8, y - 4, 16, 4, { f: STEEL, s: INK, w: 1 }) + R(cx - 4, y, 8, 30, { f: STEEL, s: INK, w: 1 }) + L(cx, y - 20, cx, y + 34, { s: INK, w: 1.4 }) + C(cx, y + 34, 2.4, { f: INK, s: 'none' });
      if (i === 2) s += R(cx - 8, y - 4, 16, 4, { f: STEEL, s: INK, w: 1 }) + R(cx - 4, y, 8, 20, { f: STEEL, s: INK, w: 1 }) + P('M' + (cx - 4) + ' ' + (y + 20) + ' Q' + (cx - 10) + ' ' + (y + 26) + ' ' + (cx - 4) + ' ' + (y + 32) + ' L' + (cx + 4) + ' ' + (y + 32) + ' Q' + (cx + 10) + ' ' + (y + 26) + ' ' + (cx + 4) + ' ' + (y + 20) + ' Z', { f: WARML, s: INK, w: 1.2 }) + L(cx, y - 36, cx, y - 20, { s: INK, w: 1.4 }) + AR(cx + 14, y - 22, cx + 14, y - 44, { c: BLUE, w: 1.6, sz: 7 });
      s += T(cx, y + 54, t, { a: 'm', sz: 9.5, c: INK, b: 650 });
    });
    s += T(200, 200, 'only one side of the work needs to be reached: hollow sections, panels', { a: 'm', sz: 9.5, c: INK3 });
    return s;
  });

  def('solder-braze-weld', 'joining', 'Soldering, brazing and welding compared', 400, 250, function () {
    var s = '', rows = [['Soft soldering', '180–230 °C', 'electronics, copper pipe', 0.25], ['Hard (silver) soldering', '600–800 °C', 'copper, brass, jewellery', 0.5], ['Brazing', '850–900 °C', 'mild steel', 0.65], ['Welding', 'parent metal melts', 'steel: strongest joint', 1]];
    rows.forEach(function (r, i) {
      var y = 20 + i * 52;
      s += R(150, y, 230 * r[3], 20, { f: i === 3 ? WARM : WARM, fo: 0.25 + 0.2 * i, s: INK, w: 1 }, 3);
      s += T(14, y + 14, r[0], { sz: 11, c: INK, b: 700, sans: true }) + T(i ? 156 : 214, y + 14, r[1], { sz: 10, c: INK, b: 650 }) + T(14, y + 32, r[2], { sz: 9.5, c: INK3 });
    });
    s += T(150, 232, 'joining temperature →', { sz: 9.5, c: INK3 });
    s += T(14, 244, 'solder and braze: filler melts, parent metal does not', { sz: 9.5, c: INK2 });
    return s;
  });

  def('hinges', 'joining', 'Hinges', 400, 230, function () {
    var s = '', M = STEEL, B = '#e8c873';
    function scr(x, y) { return C(x, y, 3, { f: PAPER, s: INK, w: 1 }) + L(x - 2, y, x + 2, y, { s: INK, w: 1 }); }
    var list = [['Butt', 'recessed into door\nand frame'], ['Flush', 'no recess, light doors'], ['Piano', 'long, full length'], ['Tee', 'gates and sheds'], ['Concealed', 'kitchen cupboards']];
    list.forEach(function (it, i) {
      var x = i < 3 ? 8 + i * 130 : 73 + (i - 3) * 130, y = i < 3 ? 8 : 116, cx = x + 61, cy = y + 38;
      s += R(x, y, 124, 102, { f: PAPER, s: LN2, w: 1 }, 10) + T(cx, y + 76, it[0], { a: 'm', sz: 11.5, c: INK, b: 700, sans: true }) + T(cx, y + 90, it[1].split('\n')[0], { a: 'm', sz: 8.5, c: INK3 });
      if (i === 0) s += R(cx - 38, cy - 24, 34, 48, { f: B, s: INK, w: 1.2 }) + R(cx + 4, cy - 24, 34, 48, { f: B, s: INK, w: 1.2 }) + R(cx - 4, cy - 26, 8, 52, { f: '#c9a24a', s: INK, w: 1.2 }, 3) + scr(cx - 21, cy - 12) + scr(cx - 21, cy + 12) + scr(cx + 21, cy - 12) + scr(cx + 21, cy + 12);
      if (i === 1) s += R(cx - 30, cy - 24, 30, 48, { f: M, s: INK, w: 1.2 }) + R(cx, cy - 24, 20, 48, { f: STEEL2, s: INK, w: 1.2 }) + R(cx - 4, cy - 26, 8, 52, { f: M, s: INK, w: 1.2 }, 3) + scr(cx - 16, cy - 12) + scr(cx - 16, cy + 12) + scr(cx + 10, cy);
      if (i === 2) { s += R(cx - 54, cy - 14, 108, 12, { f: M, s: INK, w: 1.2 }) + R(cx - 54, cy + 2, 108, 12, { f: M, s: INK, w: 1.2 }) + R(cx - 54, cy - 3, 108, 6, { f: STEEL2, s: INK, w: 1 }); for (var k = 0; k < 4; k++) s += scr(cx - 40 + k * 27, cy - 8) + scr(cx - 40 + k * 27, cy + 8); }
      if (i === 3) s += R(cx - 46, cy - 22, 20, 44, { f: '#4a5563', s: INK, w: 1.2 }) + PG([[cx - 22, cy - 8], [cx + 52, cy - 4], [cx + 52, cy + 4], [cx - 22, cy + 8]], { f: '#4a5563', s: INK, w: 1.2 }) + R(cx - 27, cy - 24, 6, 48, { f: '#5f6b7a', s: INK, w: 1 }, 2);
      if (i === 4) s += C(cx - 22, cy, 16, { f: M, s: INK, w: 1.2 }) + R(cx - 10, cy - 7, 44, 14, { f: M, s: INK, w: 1.2 }, 3) + R(cx + 24, cy - 14, 20, 28, { f: STEEL2, s: INK, w: 1.2 }) + scr(cx + 34, cy - 7) + scr(cx + 34, cy + 7);
    });
    return s;
  });

  def('catches', 'joining', 'Catches and bolts for doors', 400, 150, function () {
    var s = '', M = STEEL;
    var list = [['Magnetic', 'magnet and plate'], ['Ball', 'sprung ball clicks'], ['Barrel bolt', 'slides to lock']];
    list.forEach(function (it, i) {
      var x = 8 + i * 130, cx = x + 61, cy = 52;
      s += R(x, 8, 124, 134, { f: PAPER, s: LN2, w: 1 }, 10) + T(cx, 110, it[0], { a: 'm', sz: 11.5, c: INK, b: 700, sans: true }) + T(cx, 126, it[1], { a: 'm', sz: 9, c: INK3 });
      if (i === 0) s += R(cx - 40, cy - 14, 44, 28, { f: '#f3f3f3', s: INK, w: 1.2 }, 4) + R(cx - 2, cy - 10, 6, 20, { f: '#4a5563', s: 'none' }) + R(cx + 14, cy - 14, 20, 28, { f: M, s: INK, w: 1.2 }) + AR(cx + 12, cy, cx + 6, cy, { c: BLUE, w: 1.2, sz: 5 });
      if (i === 1) s += R(cx - 40, cy - 8, 56, 16, { f: '#e8c873', s: INK, w: 1.2 }, 8) + C(cx + 16, cy, 8, { f: M, s: INK, w: 1.2 }) + P('M' + (cx - 26) + ' ' + cy + ' l4 -4 l4 8 l4 -8 l4 8 l4 -4', { s: INK, w: 1 }) + R(cx + 26, cy - 16, 14, 32, { f: '#e8c873', s: INK, w: 1.2 });
      if (i === 2) s += R(cx - 44, cy - 14, 60, 28, { f: M, s: INK, w: 1.2 }, 3) + R(cx - 40, cy - 5, 70, 10, { f: STEEL2, s: INK, w: 1.2 }, 5) + R(cx - 24, cy - 16, 6, 11, { f: STEEL2, s: INK, w: 1 }) + R(cx + 26, cy - 12, 16, 24, { f: M, s: INK, w: 1.2 }) + AR(cx - 10, cy + 22, cx + 14, cy + 22, { c: BLUE, w: 1.4, sz: 6 });
    });
    return s;
  });

  def('glue-clamping', 'joining', 'Gluing up a frame with sash clamps', 400, 230, function () {
    var s = '';
    s += R(80, 50, 240, 120, { f: 'none', s: INK, w: 14 }) + R(80, 50, 240, 120, { f: 'none', s: '#ffe3c6', w: 11 });
    [70, 150].forEach(function (y) { s += R(40, y + 12, 320, 8, { f: STEEL2, s: INK, w: 1.2 }) + R(50, y, 14, 20, { f: BLUEL, s: INK, w: 1.2 }) + R(334, y, 14, 20, { f: BLUEL, s: INK, w: 1.2 }) + L(348, y + 6, 368, y + 6, { s: INK, w: 3 }); });
    s += R(64, 54, 8, 22, { f: WOOD2, s: INK, w: 1 }) + R(326, 54, 8, 22, { f: WOOD2, s: INK, w: 1 });
    s += L(80, 50, 320, 170, { s: BLUE, w: 1, d: '5 3' }) + L(320, 50, 80, 170, { s: BLUE, w: 1, d: '5 3' });
    s += T(200, 196, 'equal diagonals = square frame', { a: 'm', sz: 10.5, c: BLUED, b: 650 });
    s += T(200, 214, 'scrap blocks protect the work; wipe off squeezed-out PVA', { a: 'm', sz: 9.5, c: INK3 });
    s += T(60, 40, 'sash clamp', { sz: 10, c: INK, b: 650 });
    return s;
  });

  def('wood-finish-layers', 'finishing', 'Finishing wood: preparation and coats', 400, 220, function () {
    var s = '', layers = [['top coat: varnish', '#e9d8b8'], ['second coat', '#efdcbc'], ['sanding sealer', '#f2e3c8'], ['stain (optional)', '#c7955a']];
    s += R(40, 140, 220, 50, { f: WOOD, s: INK, w: 1.4 }) + GRAIN(40, 140, 220, 50, { k: 5 });
    layers.forEach(function (l, i) { s += R(40, 126 - i * 14 + 14, 220, 12, { f: l[1], s: INK, w: 0.9 }); s += LD(250, 132 - i * 14 + 14, 280, 52 + i * 22, l[0], { sz: 9.5 }); });
    s += T(200, 206, 'sand along the grain, P120 → P240; rub down between coats', { a: 'm', sz: 9, c: INK3 });
    s += T(14, 22, 'finishes protect against moisture and dirt and improve appearance', { sz: 9.5, c: INK2 });
    return s;
  });

  def('electroplating', 'finishing', 'Electroplating', 400, 230, function () {
    var s = '';
    s += R(80, 70, 240, 120, { f: '#dcebfb', s: INK, w: 1.6 }, 4) + L(80, 92, 320, 92, { s: BLUE, w: 1, d: '4 3' });
    s += R(110, 60, 20, 110, { f: '#c88a4a', s: INK, w: 1.2 }) + R(270, 70, 26, 80, { f: STEEL, s: INK, w: 1.2 }) + R(267, 67, 32, 86, { f: 'none', s: '#c88a4a', w: 2 });
    s += L(120, 60, 120, 30, { s: INK, w: 1.6 }) + L(283, 66, 283, 30, { s: INK, w: 1.6 }) + L(120, 30, 170, 30, { s: INK, w: 1.6 }) + L(230, 30, 283, 30, { s: INK, w: 1.6 });
    s += SYM.cell(200, 30) + T(186, 18, '+', { a: 'm', sz: 12, c: INK, b: 700 }) + T(214, 18, '−', { a: 'm', sz: 12, c: INK, b: 700 });
    for (var k = 0; k < 5; k++) s += AR(140 + k * 4, 110 + k * 12, 262, 104 + k * 10, { c: WARM, w: 0.9, sz: 5, d: '2 3' });
    s += T(120, 206, 'anode: plating metal\n(e.g. copper, nickel)', { a: 'm', sz: 9.5, c: INK }) + T(283, 206, 'cathode: the object', { a: 'm', sz: 9.5, c: INK });
    s += T(200, 180, 'electrolyte', { a: 'm', sz: 9.5, c: BLUED });
    return s;
  });

  def('galvanising', 'finishing', 'Hot-dip galvanising steel', 400, 210, function () {
    var s = '';
    s += R(90, 90, 220, 90, { f: '#c3ccd8', s: INK, w: 1.6 }, 4) + R(96, 104, 208, 70, { f: '#aab4c2', s: 'none' });
    for (var k = 0; k < 6; k++) s += P('M' + (110 + k * 32) + ' 104 q6 -6 12 0', { s: WARM, w: 1.4 });
    s += L(200, 20, 200, 60, { s: INK, w: 1.6 }) + R(176, 60, 48, 80, { f: STEEL, s: INK, w: 1.4 }) + AR(240, 70, 240, 120, { c: BLUE, w: 1.6, sz: 7 });
    s += T(200, 196, 'molten zinc at about 450 °C', { a: 'm', sz: 10, c: INK, b: 650 });
    s += T(330, 40, 'cleaned steel\nis dipped', { a: 'm', sz: 9.5, c: INK3 }) + T(60, 40, 'zinc coating protects\neven if scratched:\ngates, fences, nails', { a: 'm', sz: 9.5, c: INK3 });
    return s;
  });

  def('anodising', 'finishing', 'Anodising aluminium', 400, 210, function () {
    var s = '';
    s += R(80, 70, 240, 110, { f: '#e6f0fc', s: INK, w: 1.6 }, 4);
    s += R(120, 80, 24, 80, { f: '#dfe6ee', s: INK, w: 1.2 }) + R(117, 77, 30, 86, { f: 'none', s: '#7d3a98', w: 2.4 }) + R(260, 80, 20, 80, { f: '#8a96a6', s: INK, w: 1.2 });
    s += L(132, 77, 132, 36, { s: INK, w: 1.6 }) + L(270, 80, 270, 36, { s: INK, w: 1.6 }) + L(132, 36, 170, 36, { s: INK, w: 1.6 }) + L(230, 36, 270, 36, { s: INK, w: 1.6 });
    s += SYM.cell(200, 36) + T(186, 24, '+', { a: 'm', sz: 12, c: INK, b: 700 });
    s += T(132, 196, 'aluminium = anode', { a: 'm', sz: 9.5, c: INK }) + T(270, 196, 'cathode', { a: 'm', sz: 9.5, c: INK });
    s += T(200, 168, 'acid electrolyte', { a: 'm', sz: 9.5, c: BLUED });
    s += T(326, 110, 'thicker oxide\nlayer forms;\ncan be dyed', { sz: 9, c: INK3 });
    return s;
  });

  def('powder-coating', 'finishing', 'Powder coating', 400, 210, function () {
    var s = '';
    s += L(60, 30, 340, 30, { s: INK, w: 2 }) + L(140, 30, 140, 60, { s: INK, w: 1.4 }) + R(120, 60, 40, 70, { f: STEEL, s: INK, w: 1.4 });
    s += P('M20 110 L60 98 L84 98 L84 116 L60 116 Z', { f: BLUEL, s: INK, w: 1.4 }) + L(30, 110, 30, 140, { s: INK, w: 6 });
    for (var k = 0; k < 24; k++) s += C(90 + (k * 7) % 28, 90 + (k * 13) % 40, 1.4, { f: BLUE, s: 'none' });
    s += T(84, 160, 'charged powder sticks\nto the earthed part', { a: 'm', sz: 9.5, c: INK2 });
    s += AR(180, 95, 220, 95, { c: INK, w: 1.4, sz: 7 });
    s += R(230, 50, 140, 100, { f: WARML, s: WARM, w: 1.6 }, 6) + R(280, 66, 40, 70, { f: BLUEL, s: BLUE, w: 2.4 }) + T(300, 170, 'oven: powder melts\nto a tough coat', { a: 'm', sz: 9.5, c: INK2 });
    s += T(200, 204, 'bikes, garden furniture, radiators', { a: 'm', sz: 9.5, c: INK3 });
    return s;
  });

  /* ---------- safety ---------- */
  function signShape(kind, x, y, r) {
    var s = '';
    if (kind === 'pro') s += C(x, y, r, { f: '#fff', s: '#d0312d', w: r * 0.2 }) + L(x - r * 0.7, y - r * 0.7, x + r * 0.7, y + r * 0.7, { s: '#d0312d', w: r * 0.2 });
    if (kind === 'man') s += C(x, y, r, { f: '#1e63b6', s: 'none' });
    if (kind === 'war') s += PG([[x, y - r], [x + r * 1.1, y + r * 0.85], [x - r * 1.1, y + r * 0.85]], { f: '#f5c400', s: '#111', w: r * 0.12 });
    if (kind === 'safe') s += R(x - r, y - r, 2 * r, 2 * r, { f: '#1d8a4a', s: 'none' }, 3);
    if (kind === 'fire') s += R(x - r, y - r, 2 * r, 2 * r, { f: '#d0312d', s: 'none' }, 3);
    return s;
  }
  def('safety-signs', 'safety', 'Safety signs: shapes and colours by category', 400, 250, function () {
    var s = '', list = [['pro', 'Prohibition', 'red circle and bar:\nno naked flames'], ['man', 'Mandatory', 'blue circle:\nyou must'], ['war', 'Warning', 'yellow triangle:\nhazard'], ['safe', 'Safe condition', 'green square:\nfirst aid, exits'], ['fire', 'Fire equipment', 'red square:\nextinguishers']];
    list.forEach(function (it, i) {
      var x = i < 3 ? 8 + i * 130 : 73 + (i - 3) * 130, y = i < 3 ? 8 : 128, cx = x + 61, cy = y + 40;
      s += R(x, y, 124, 114, { f: PAPER, s: LN2, w: 1 }, 10) + T(cx, y + 84, it[1], { a: 'm', sz: 11, c: INK, b: 700, sans: true }) + T(cx, y + 97, it[2], { a: 'm', sz: 8.5, c: INK3 });
      s += signShape(it[0], cx, cy, 26);
      if (it[0] === 'pro') s += P('M' + cx + ' ' + (cy - 16) + ' C' + (cx + 11) + ' ' + (cy - 4) + ' ' + (cx + 8) + ' ' + (cy + 10) + ' ' + cx + ' ' + (cy + 12) + ' C' + (cx - 10) + ' ' + (cy + 10) + ' ' + (cx - 10) + ' ' + (cy - 2) + ' ' + (cx - 3) + ' ' + (cy - 7) + ' C' + (cx - 3) + ' ' + (cy - 2) + ' ' + cx + ' ' + cy + ' ' + cx + ' ' + (cy - 16) + ' Z', { f: '#111', s: 'none' }) + L(cx - 18, cy - 18, cx + 18, cy + 18, { s: '#d0312d', w: 5.2 });
      if (it[0] === 'man') s += P('M' + (cx - 16) + ' ' + (cy - 2) + ' Q' + (cx - 16) + ' ' + (cy - 8) + ' ' + (cx - 8) + ' ' + (cy - 8) + ' L' + (cx + 8) + ' ' + (cy - 8) + ' Q' + (cx + 16) + ' ' + (cy - 8) + ' ' + (cx + 16) + ' ' + (cy - 2) + ' L' + (cx + 16) + ' ' + (cy + 2) + ' Q' + (cx + 16) + ' ' + (cy + 8) + ' ' + (cx + 8) + ' ' + (cy + 8) + ' L' + (cx + 4) + ' ' + (cy + 8) + ' L' + (cx + 2) + ' ' + (cy + 3) + ' L' + (cx - 2) + ' ' + (cy + 3) + ' L' + (cx - 4) + ' ' + (cy + 8) + ' L' + (cx - 8) + ' ' + (cy + 8) + ' Q' + (cx - 16) + ' ' + (cy + 8) + ' ' + (cx - 16) + ' ' + (cy + 2) + ' Z', { f: '#fff', s: 'none' });
      if (it[0] === 'war') s += R(cx - 2.5, cy - 8, 5, 16, { f: '#111', s: 'none' }) + R(cx - 2.5, cy + 11, 5, 5, { f: '#111', s: 'none' });
      if (it[0] === 'safe') s += R(cx - 5, cy - 16, 10, 32, { f: '#fff', s: 'none' }) + R(cx - 16, cy - 5, 32, 10, { f: '#fff', s: 'none' });
      if (it[0] === 'fire') s += R(cx - 6, cy - 10, 12, 26, { f: '#fff', s: 'none' }, 3) + P('M' + cx + ' ' + (cy - 10) + ' L' + cx + ' ' + (cy - 16) + ' L' + (cx + 10) + ' ' + (cy - 16), { s: '#fff', w: 3 });
    });
    return s;
  });

  def('ppe', 'safety', 'Personal protective equipment (PPE)', 400, 230, function () {
    var s = '', list = [['Goggles', 'eyes: machines, chemicals'], ['Visor', 'face: lathe, hot metal'], ['Apron', 'leather for heat work'], ['Gloves', 'heat-resistant, hot work'], ['Dust mask', 'MDF dust, sanding'], ['Ear defenders', 'noisy machines']];
    list.forEach(function (it, i) {
      var x = 8 + (i % 3) * 130, y = 8 + Math.floor(i / 3) * 110, cx = x + 61, cy = y + 38;
      s += R(x, y, 124, 104, { f: PAPER, s: LN2, w: 1 }, 10) + T(cx, y + 78, it[0], { a: 'm', sz: 11.5, c: INK, b: 700, sans: true }) + T(cx, y + 92, it[1], { a: 'm', sz: 8.5, c: INK3 });
      if (i === 0) s += R(cx - 34, cy - 12, 30, 22, { f: '#cfe3fb', s: INK, w: 1.6 }, 8) + R(cx + 4, cy - 12, 30, 22, { f: '#cfe3fb', s: INK, w: 1.6 }, 8) + L(cx - 4, cy - 2, cx + 4, cy - 2, { s: INK, w: 2 }) + L(cx - 34, cy - 4, cx - 44, cy - 6, { s: INK, w: 2 }) + L(cx + 34, cy - 4, cx + 44, cy - 6, { s: INK, w: 2 });
      if (i === 1) s += R(cx - 30, cy - 26, 60, 8, { f: INK3, s: INK, w: 1 }, 3) + P('M' + (cx - 28) + ' ' + (cy - 18) + ' L' + (cx + 28) + ' ' + (cy - 18) + ' L' + (cx + 24) + ' ' + (cy + 22) + ' Q' + cx + ' ' + (cy + 28) + ' ' + (cx - 24) + ' ' + (cy + 22) + ' Z', { f: '#cfe3fb', fo: 0.8, s: INK, w: 1.4 });
      if (i === 2) s += P('M' + (cx - 14) + ' ' + (cy - 26) + ' L' + (cx + 14) + ' ' + (cy - 26) + ' L' + (cx + 16) + ' ' + (cy - 10) + ' L' + (cx + 26) + ' ' + (cy + 28) + ' L' + (cx - 26) + ' ' + (cy + 28) + ' L' + (cx - 16) + ' ' + (cy - 10) + ' Z', { f: '#b07a4a', s: INK, w: 1.4 }) + P('M' + (cx - 14) + ' ' + (cy - 26) + ' Q' + cx + ' ' + (cy - 40) + ' ' + (cx + 14) + ' ' + (cy - 26), { s: INK, w: 1.4 });
      if (i === 3) s += P('M' + (cx - 16) + ' ' + (cy + 26) + ' L' + (cx - 16) + ' ' + (cy - 4) + ' L' + (cx - 24) + ' ' + (cy - 14) + ' L' + (cx - 18) + ' ' + (cy - 20) + ' L' + (cx - 10) + ' ' + (cy - 10) + ' L' + (cx - 10) + ' ' + (cy - 28) + ' L' + (cx - 2) + ' ' + (cy - 28) + ' L' + (cx - 2) + ' ' + (cy - 14) + ' L' + (cx + 2) + ' ' + (cy - 30) + ' L' + (cx + 10) + ' ' + (cy - 30) + ' L' + (cx + 10) + ' ' + (cy - 12) + ' L' + (cx + 16) + ' ' + (cy - 24) + ' L' + (cx + 22) + ' ' + (cy - 20) + ' L' + (cx + 18) + ' ' + (cy + 26) + ' Z', { f: WARMM, s: INK, w: 1.3 });
      if (i === 4) s += P('M' + (cx - 24) + ' ' + (cy - 4) + ' Q' + cx + ' ' + (cy - 26) + ' ' + (cx + 24) + ' ' + (cy - 4) + ' Q' + (cx + 20) + ' ' + (cy + 22) + ' ' + cx + ' ' + (cy + 24) + ' Q' + (cx - 20) + ' ' + (cy + 22) + ' ' + (cx - 24) + ' ' + (cy - 4) + ' Z', { f: '#f3f3f3', s: INK, w: 1.4 }) + L(cx - 24, cy - 2, cx - 40, cy - 12, { s: INK, w: 1.4 }) + L(cx + 24, cy - 2, cx + 40, cy - 12, { s: INK, w: 1.4 });
      if (i === 5) s += P('M' + (cx - 26) + ' ' + (cy + 4) + ' Q' + (cx - 26) + ' ' + (cy - 30) + ' ' + cx + ' ' + (cy - 30) + ' Q' + (cx + 26) + ' ' + (cy - 30) + ' ' + (cx + 26) + ' ' + (cy + 4), { s: INK, w: 4 }) + E(cx - 26, cy + 8, 9, 14, { f: '#f5c400', s: INK, w: 1.4 }) + E(cx + 26, cy + 8, 9, 14, { f: '#f5c400', s: INK, w: 1.4 });
    });
    return s;
  });

  def('hazard-symbols', 'safety', 'Hazard pictograms on chemical containers (COSHH)', 400, 170, function () {
    var s = '', list = [['Flammable', 'glues, solvents'], ['Harmful, irritant', 'resins, some glues'], ['Corrosive', 'acids, etching'], ['Toxic', 'poisonous']];
    list.forEach(function (it, i) {
      var cx = 52 + i * 98, cy = 62, r = 34;
      s += PG([[cx, cy - r], [cx + r, cy], [cx, cy + r], [cx - r, cy]], { f: '#fff', s: '#d0312d', w: 4 });
      if (i === 0) s += P('M' + cx + ' ' + (cy - 18) + ' C' + (cx + 14) + ' ' + (cy - 4) + ' ' + (cx + 10) + ' ' + (cy + 12) + ' ' + cx + ' ' + (cy + 14) + ' C' + (cx - 12) + ' ' + (cy + 12) + ' ' + (cx - 12) + ' ' + (cy - 2) + ' ' + (cx - 4) + ' ' + (cy - 8) + ' C' + (cx - 4) + ' ' + (cy - 2) + ' ' + cx + ' ' + cy + ' ' + cx + ' ' + (cy - 18) + ' Z', { f: '#111', s: 'none' }) + R(cx - 12, cy + 15, 24, 3, { f: '#111', s: 'none' });
      if (i === 1) s += R(cx - 3, cy - 16, 6, 20, { f: '#111', s: 'none' }, 2) + C(cx, cy + 11, 3.4, { f: '#111', s: 'none' });
      if (i === 2) s += P('M' + (cx - 14) + ' ' + (cy - 16) + ' l8 0 l-2 10 Z M' + (cx + 4) + ' ' + (cy - 16) + ' l8 0 l-2 10 Z', { f: '#111', s: 'none' }) + C(cx - 9, cy - 1, 1.6, { f: '#111', s: 'none' }) + C(cx + 9, cy - 1, 1.6, { f: '#111', s: 'none' }) + R(cx - 16, cy + 8, 32, 6, { f: '#111', s: 'none' });
      if (i === 3) s += C(cx, cy - 6, 9, { f: '#111', s: 'none' }) + C(cx - 3.5, cy - 7, 2.2, { f: '#fff', s: 'none' }) + C(cx + 3.5, cy - 7, 2.2, { f: '#fff', s: 'none' }) + L(cx - 12, cy + 4, cx + 12, cy + 16, { s: '#111', w: 3.4 }) + L(cx + 12, cy + 4, cx - 12, cy + 16, { s: '#111', w: 3.4 });
      s += T(cx, cy + 56, it[0], { a: 'm', sz: 10.5, c: INK, b: 700, sans: true }) + T(cx, cy + 70, it[1], { a: 'm', sz: 8.5, c: INK3 });
    });
    s += T(200, 160, 'simplified: read the label and the safety data sheet', { a: 'm', sz: 9, c: INK3 });
    return s;
  });

  /* ---------- manufacture ---------- */
  def('production-aids', 'manufacture', 'Production aids: jig, template, mould and former', 400, 300, function () {
    var s = '', list = [['Drilling jig', 'holes in the same place'], ['Template', 'draw round the same shape'], ['Mould', 'shapes the material'], ['Former', 'bend or laminate to shape']];
    list.forEach(function (it, i) {
      var x = 8 + (i % 2) * 196, y = 8 + Math.floor(i / 2) * 146, cx = x + 94, cy = y + 52;
      s += R(x, y, 188, 140, { f: PAPER, s: LN2, w: 1 }, 10) + T(cx, y + 110, it[0], { a: 'm', sz: 12, c: INK, b: 700, sans: true }) + T(cx, y + 125, it[1], { a: 'm', sz: 9, c: INK3 });
      if (i === 0) s += R(cx - 60, cy + 6, 120, 18, { f: WOOD, s: INK, w: 1.2 }) + R(cx - 64, cy - 8, 128, 14, { f: BLUEL, s: INK, w: 1.4 }) + R(cx - 68, cy - 8, 6, 34, { f: BLUEM, s: INK, w: 1.2 }) + R(cx - 30, cy - 10, 10, 18, { f: STEEL, s: INK, w: 1 }) + R(cx + 20, cy - 10, 10, 18, { f: STEEL, s: INK, w: 1 }) + L(cx - 25, cy - 40, cx - 25, cy - 12, { s: INK, w: 3 }) + T(x + 182, cy - 22, 'hardened bushes', { a: 'e', sz: 8.5, c: INK3 }) + T(cx - 66, cy + 40, 'end stop', { sz: 8.5, c: INK3 });
      if (i === 1) s += R(cx - 60, cy - 18, 120, 50, { f: WOOD, s: INK, w: 1.2 }) + P('M' + (cx - 40) + ' ' + (cy + 20) + ' Q' + (cx - 40) + ' ' + (cy - 24) + ' ' + cx + ' ' + (cy - 24) + ' Q' + (cx + 40) + ' ' + (cy - 24) + ' ' + (cx + 40) + ' ' + (cy + 20) + ' Z', { f: BLUEL, s: INK, w: 1.4 }) + P('M' + (cx - 44) + ' ' + (cy + 22) + ' Q' + (cx - 44) + ' ' + (cy - 28) + ' ' + cx + ' ' + (cy - 28) + ' Q' + (cx + 44) + ' ' + (cy - 28) + ' ' + (cx + 44) + ' ' + (cy + 22), { s: WARM, w: 1.4, d: '3 2' });
      if (i === 2) s += P('M' + (cx - 50) + ' ' + (cy + 26) + ' L' + (cx - 38) + ' ' + (cy - 20) + ' L' + (cx + 38) + ' ' + (cy - 20) + ' L' + (cx + 50) + ' ' + (cy + 26) + ' Z', { f: WOOD, s: INK, w: 1.4 }) + P('M' + (cx - 64) + ' ' + (cy + 26) + ' L' + (cx - 52) + ' ' + (cy + 26) + ' L' + (cx - 40) + ' ' + (cy - 22) + ' L' + (cx + 40) + ' ' + (cy - 22) + ' L' + (cx + 52) + ' ' + (cy + 26) + ' L' + (cx + 64) + ' ' + (cy + 26), { s: BLUE, w: 2.6 });
      if (i === 3) s += P('M' + (cx - 60) + ' ' + (cy + 26) + ' Q' + cx + ' ' + (cy - 30) + ' ' + (cx + 60) + ' ' + (cy + 26) + ' Z', { f: WOOD, s: INK, w: 1.4 }) + P('M' + (cx - 62) + ' ' + (cy + 20) + ' Q' + cx + ' ' + (cy - 38) + ' ' + (cx + 62) + ' ' + (cy + 20), { s: WARM, w: 4 });
    });
    return s;
  });

  def('scales-of-production', 'manufacture', 'Scales of production', 400, 270, function () {
    var s = '', list = [['One-off', 'a single item, made to order', 'wedding cake, bridge', 1], ['Batch', 'a set number, then change', 'bread, furniture ranges', 2], ['Mass', 'thousands, production line', 'cars, phones, kettles', 3], ['Continuous', 'non-stop, 24 hours a day', 'steel, paper, chemicals', 4]];
    list.forEach(function (it, i) {
      var y = 18 + i * 56;
      s += R(14, y, 372, 48, { f: i % 2 ? PAPER : PAPER2, s: LN2, w: 1 }, 8);
      s += T(26, y + 20, it[0], { sz: 12.5, c: INK, b: 700, sans: true }) + T(26, y + 37, it[1], { sz: 9.5, c: INK3 }) + T(216, y + 37, it[2], { sz: 9.5, c: INK2 });
      for (var k = 0; k < [1, 4, 10, 18][i]; k++) s += R(216 + k * 9, y + 10, 6, 12, { f: i === 3 ? WARM : BLUE, s: 'none' }, 1);
    });
    s += AR(20, 252, 380, 252, { c: INK3, w: 1.2, sz: 7 }) + T(20, 266, 'more units: lower cost each, less flexible, more automation', { sz: 9.5, c: INK3 });
    return s;
  });

  def('go-no-go-gauge', 'manufacture', 'Quality control: go / no-go gauges and tolerance', 400, 250, function () {
    var s = '';
    s += VT(110, 20, 'Plug gauge for a hole') + VT(300, 20, 'Gap gauge for a shaft') + L(205, 12, 205, 196, { s: LN, w: 1 });
    s += R(40, 72, 26, 26, { f: '#2e9e57', s: INK, w: 1.2 }) + R(66, 76, 60, 18, { f: '#c8d0da', s: INK, w: 1.2 }, 4) + R(126, 68, 28, 34, { f: '#d0312d', s: INK, w: 1.2 });
    s += T(53, 120, 'GO', { a: 'm', sz: 11, c: '#1d7a43', b: 750 }) + T(140, 120, 'NO GO', { a: 'm', sz: 11, c: '#b0281f', b: 750 });
    s += T(53, 136, '9.9', { a: 'm', sz: 10, c: INK }) + T(140, 136, '10.1', { a: 'm', sz: 10, c: INK });
    s += T(100, 168, 'GO end must enter,\nNO GO end must not', { a: 'm', sz: 9.5, c: INK2 });
    s += P('M240 50 L360 50 L360 150 L240 150 L240 124 L280 124 L280 110 L240 110 L240 96 L280 96 L280 76 L240 76 Z', { f: '#c8d0da', s: INK, w: 1.4 });
    s += T(288, 90, 'GO 10.1', { sz: 10, c: '#1d7a43', b: 750 }) + T(288, 121, 'NO GO 9.9', { sz: 10, c: '#b0281f', b: 750 });
    s += T(300, 176, 'larger gap passes the shaft,\nsmaller gap stops it', { a: 'm', sz: 9.5, c: INK2 });
    s += T(200, 222, 'tolerance: 10 ± 0.1 mm means anything from 9.9 to 10.1 mm passes', { a: 'm', sz: 9.5, c: INK, b: 650 });
    s += T(200, 240, 'example values', { a: 'm', sz: 9, c: INK3 });
    return s;
  });

  def('qc-qa', 'manufacture', 'Quality control and quality assurance', 400, 220, function () {
    var s = '';
    s += R(14, 30, 180, 150, { f: BLUELL, s: BLUE, w: 1.4 }, 10) + R(206, 30, 180, 150, { f: WARML, s: WARM, w: 1.4 }, 10);
    s += T(104, 52, 'Quality control', { a: 'm', sz: 12.5, c: INK, b: 700, sans: true }) + T(296, 52, 'Quality assurance', { a: 'm', sz: 12.5, c: INK, b: 700, sans: true });
    s += T(26, 76, '• checks the product\n• inspection at stages\n• measuring, gauges,\n  visual and test checks\n• rejects faulty parts', { sz: 9.8, c: INK2 });
    s += T(218, 76, '• the whole system\n• planned procedures\n• trained staff\n• standards (e.g. ISO 9001)\n• prevents faults', { sz: 9.8, c: INK2 });
    s += T(200, 204, 'QC finds faults; QA stops them happening', { a: 'm', sz: 10.5, c: INK, b: 650 });
    return s;
  });

  def('robot-arm', 'manufacture', 'Automation: a robot arm on a production line', 400, 230, function () {
    var s = '';
    s += R(20, 170, 360, 14, { f: '#dfe6ee', s: INK, w: 1.4 }) + [40, 100, 160, 220, 280, 340].map(function (x) { return C(x, 184, 6, { f: STEEL, s: INK, w: 1 }); }).join('');
    s += AR(40, 200, 120, 200, { c: BLUE, w: 1.6, sz: 7 }) + T(130, 204, 'conveyor', { sz: 9.5, c: INK3 });
    s += R(240, 150, 40, 20, { f: WARML, s: INK, w: 1.2 }) + R(310, 150, 40, 20, { f: WARML, s: INK, w: 1.2 });
    s += R(80, 140, 50, 30, { f: BLUEL, s: INK, w: 1.4 }, 4) + L(105, 140, 120, 80, { s: INK, w: 12, cap: 'round' }) + L(120, 80, 210, 70, { s: INK, w: 9, cap: 'round' }) + L(210, 70, 250, 120, { s: INK, w: 7, cap: 'round' });
    [[105, 140], [120, 80], [210, 70], [250, 120]].forEach(function (p) { s += C(p[0], p[1], 6, { f: PAPER, s: INK, w: 1.4 }); });
    s += P('M244 128 L244 142 M256 128 L256 142', { s: INK, w: 3 });
    s += P('M252 112 L262 92', { s: WARM, w: 2 });
    s += T(14, 24, 'robots: welding, painting, picking and placing,', { sz: 9.5, c: INK2 }) + T(14, 38, 'working 24/7 with very consistent quality', { sz: 9.5, c: INK2 });
    s += T(300, 60, 'gripper or tool\non the end', { a: 'm', sz: 9.5, c: INK3 });
    return s;
  });

  def('product-sales-cycle', 'manufacture', 'The product life cycle in the market', 400, 230, function () {
    var s = '', x0 = 40, y0 = 190, w = 340, h = 150, d = '', i;
    s += L(x0, y0, x0 + w, y0, { s: INK, w: 1.4 }) + L(x0, y0, x0, y0 - h - 6, { s: INK, w: 1.4 });
    for (i = 0; i <= 60; i++) { var t = i / 60, v = Math.pow(Math.sin(Math.min(1, t * 1.25) * Math.PI * 0.9), 2) * (t < 0.8 ? 1 : 1 - (t - 0.8) * 3); d += (i ? 'L' : 'M') + n(x0 + w * t) + ' ' + n(y0 - 4 - (h - 14) * Math.max(0, v)); }
    s += P(d, { s: WARM, w: 2.6 });
    ['Introduction', 'Growth', 'Maturity', 'Decline'].forEach(function (p, k) { var xx = x0 + w * [0.08, 0.3, 0.55, 0.85][k]; s += T(xx, y0 + 16, p, { a: 'm', sz: 10, c: INK, b: 650 }); if (k) s += L(x0 + w * [0, 0.2, 0.42, 0.72][k], y0, x0 + w * [0, 0.2, 0.42, 0.72][k], y0 - h, { s: LN2, w: 0.8, d: '3 3' }); });
    s += T(x0 + 4, y0 - h - 10, 'sales', { sz: 10, c: INK3 }) + T(x0 + w, y0 + 32, 'time →', { a: 'e', sz: 10, c: INK3 });
    s += T(x0 + w * 0.58, y0 - h - 6, 'redesign or new model here', { a: 'm', sz: 9.5, c: BLUED });
    return s;
  });

  def('design-for-disassembly', 'manufacture', 'Designing for maintenance, disassembly and recycling', 400, 210, function () {
    var s = '';
    s += VT(100, 20, 'Hard to take apart') + VT(300, 20, 'Designed to come apart') + L(200, 12, 200, 196, { s: LN, w: 1 });
    s += R(30, 50, 140, 70, { f: BLUEL, s: INK, w: 1.4 }, 6) + R(40, 60, 120, 50, { f: WARML, s: INK, w: 1.2 }, 4);
    s += P('M36 52 q4 6 8 0 q4 6 8 0 q4 6 8 0 q4 6 8 0 q4 6 8 0 q4 6 8 0 q4 6 8 0 q4 6 8 0 q4 6 8 0 q4 6 8 0 q4 6 8 0 q4 6 8 0 q4 6 8 0 q4 6 8 0 q4 6 8 0 q4 6 8 0', { s: WARM, w: 1.4 });
    s += T(100, 146, 'glued, mixed materials,\nno labels: goes to landfill', { a: 'm', sz: 9.5, c: INK2 });
    s += R(230, 70, 140, 50, { f: BLUEL, s: INK, w: 1.4 }, 6) + R(230, 40, 140, 26, { f: BLUELL, s: INK, w: 1.4 }, 6);
    s += C(250, 54, 4, { f: STEEL, s: INK, w: 1 }) + L(248, 54, 252, 54, { s: INK, w: 1 }) + C(350, 54, 4, { f: STEEL, s: INK, w: 1 }) + L(348, 54, 352, 54, { s: INK, w: 1 });
    s += P('M296 66 l4 -6 l4 6', { s: INK, w: 1.4 }) + T(300, 100, '>PP<', { a: 'm', sz: 10, c: INK, b: 700 });
    s += T(300, 146, 'screws or snap fits,\nparts labelled, one\nmaterial where possible', { a: 'm', sz: 9.5, c: INK2 });
    return s;
  });

  /* ---------- public API ---------- */
  window.DTFig = {
    keys: ORDER.slice(),
    title: function (key) { return REG[key] ? REG[key].t : ''; },
    svg: build,
    topic: function (key) { return REG[key] ? REG[key].topic : ''; },
    topics: (function () { var o = {}; Object.keys(TOPICS).forEach(function (k) { o[k] = TOPICS[k].slice(); }); return o; })(),
    has: function (key) { return !!REG[key]; }
  };
})();
