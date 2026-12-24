// SVG figures drawn in maths coordinates (y up): axes, grid and the §6 FigureItems.
// Used two ways:
//   • by the video engine — `new Figure(spec, {W, H})`, then `fig.add(item)` returns an ItemView whose
//     update(state, elapsed, alpha, glow, reduce) draws the item at any moment of its draw-on animation
//     (a pure function of its arguments, so the stage can render any time t deterministically);
//   • by practice questions — `drawFigureStatic(container, figureSpec)` draws every item finished, in a
//     light palette (`.mq-static`) that sits on a white card.
// Geometry is computed in "units" of a viewBox sized to the figure region (1 unit = 0.1% of the stage
// width on the video stage), so stroke widths and text sizes stay screen-consistent at any size.
// Nothing here touches the DOM at import time; the pure helpers (itemType, viewport, sampling, tweens)
// run in Node.
import {compile} from '../expr.js';
import {rich, plainText} from '../tex.js';

// ---------------------------------------------------------------------------------------------------
// Item types, durations, colours
// ---------------------------------------------------------------------------------------------------

/** Figure item kinds, in detection order (a shape key wins over an annotation `label`). */
export const ITEM_TYPES = ['fn', 'param', 'point', 'seg', 'line', 'vector', 'poly', 'circle', 'arc', 'angle', 'rect', 'shade', 'bars', 'label'];
const ITEM_DUR = {fn: 1.2, param: 1.2, seg: 1.2, line: 1.2, vector: 1.2, poly: 1.2, circle: 1.2, arc: 1.2, shade: 1.2, bars: 1.2,
  point: 0.35, label: 0.5, angle: 0.5, rect: 0.6};
/** Delay between successive items of one `draw` action, in seconds. */
export const DRAW_STAGGER = 0.25;
export const COLORS = ['blue', 'yellow', 'pink', 'green', 'orange', 'white', 'muted'];
const DEFAULT_COLOR = {fn: 'blue', param: 'pink', point: 'yellow', seg: 'white', line: 'muted', vector: 'orange', poly: 'blue',
  circle: 'green', arc: 'yellow', angle: 'yellow', rect: 'orange', shade: 'green', bars: 'blue', label: 'white'};
// Items whose geometry can run far outside the view are clipped to the plot area.
const CLIPPED = new Set(['fn', 'param', 'line', 'shade', 'circle', 'arc']);

/** The kind of a figure item, e.g. 'fn' or 'point'; null when unrecognised. */
export function itemType(item) {
  if (!item || typeof item !== 'object') return null;
  for (const t of ITEM_TYPES) {
    if (t === 'label') { if (Array.isArray(item.label)) return 'label'; continue; }
    if (item[t] !== undefined) return t;
  }
  return null;
}
/** Draw-on duration of one item in seconds (§ engine timing contract). */
export function itemDuration(item) { return ITEM_DUR[itemType(item)] ?? 0.5; }

// ---------------------------------------------------------------------------------------------------
// Easing and small numeric helpers (shared with the engine)
// ---------------------------------------------------------------------------------------------------
export const clamp01 = x => x <= 0 ? 0 : x >= 1 ? 1 : x;
export const easeOut = k => 1 - Math.pow(1 - clamp01(k), 3);
export const easeInOut = k => { k = clamp01(k); return k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; };
export const smooth = k => { k = clamp01(k); return k * k * (3 - 2 * k); };
/** Round for DOM output so serialised attributes are short and stable. */
export const r2 = x => Math.round(x * 100) / 100;
export const r3 = x => Math.round(x * 1000) / 1000;
const finite = x => typeof x === 'number' && Number.isFinite(x);

/** Linear interpolation of numbers, arrays and objects; non-numeric values switch at k = 1. */
export function lerpDeep(a, b, k) {
  if (finite(a) && finite(b)) return a + (b - a) * k;
  if (Array.isArray(b)) return b.map((v, i) => lerpDeep(Array.isArray(a) ? a[i] : undefined, v, k));
  if (b && typeof b === 'object') {
    const out = a && typeof a === 'object' && !Array.isArray(a) ? {...a} : {};
    for (const key of Object.keys(b)) out[key] = lerpDeep(out[key], b[key], k);
    return out;
  }
  return a === undefined || k >= 1 ? b : a;
}

// Expand shorthand targets: {r} for circles and arcs.
function normaliseTo(type, to, state) {
  if (!to || typeof to !== 'object') return {};
  const out = {...to};
  if (finite(to.r) && (type === 'circle' || type === 'arc')) {
    const src = state[type];
    out[type] = type === 'circle' ? [src[0], to.r] : [src[0], to.r, src[2], src[3]];
    delete out.r;
  }
  return out;
}

/**
 * The item's props at time t after its animate tweens (sorted by t0), each eased with smoothstep,
 * plus the latest started tween's endpoints: {state, from, to, k}. Labels glide from their best spot
 * for `from` to their best spot for `to`. Returns the original object as `state` when no tween has
 * started (cheap identity checks downstream).
 */
export function tweenState(item, tweens, t, reduce = false) {
  let state = item, from = item, to = item, k = 1;
  if (!tweens || !tweens.length) return {state, from, to, k};
  const type = itemType(item);
  for (const tw of tweens) {
    if (t < tw.t0) break;
    const target = normaliseTo(type, tw.to, state);
    k = reduce ? 1 : smooth((t - tw.t0) / tw.dur);
    from = state;
    to = lerpDeep(state, target, 1);
    state = k >= 1 ? to : lerpDeep(state, target, k);
  }
  return {state, from, to, k};
}
/** The item's props at time t after its animate tweens. */
export function applyTweens(item, tweens, t, reduce = false) { return tweenState(item, tweens, t, reduce).state; }

// ---------------------------------------------------------------------------------------------------
// Viewport: maths coordinates → figure units
// ---------------------------------------------------------------------------------------------------

/**
 * Map a figure spec onto a W×H unit box. `equal` keeps one scale for both axes and widens the view
 * (centred) to fill the box. Returns {X(x), Y(y), x0..y1 (the visible maths range), sx, sy, plot}.
 */
export function viewport(spec, W, H) {
  const v = Array.isArray(spec?.view) && spec.view.length === 4 && spec.view.every(finite) ? spec.view : [-5, 5, -5, 5];
  let [x0, x1, y0, y1] = v;
  if (!(x1 > x0)) x1 = x0 + 1;
  if (!(y1 > y0)) y1 = y0 + 1;
  const axes = spec?.axes ?? false;
  const pad = axes === true ? {l: 36, r: 22, t: 22, b: 30} : axes === 'x' ? {l: 24, r: 24, t: 16, b: 34} : {l: 16, r: 16, t: 16, b: 16};
  const pw = W - pad.l - pad.r, ph = H - pad.t - pad.b;
  let sx = pw / (x1 - x0), sy = ph / (y1 - y0);
  if (spec?.equal) {
    const s = Math.min(sx, sy), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    x0 = cx - pw / s / 2; x1 = cx + pw / s / 2;
    y0 = cy - ph / s / 2; y1 = cy + ph / s / 2;
    sx = sy = s;
  }
  const X = x => pad.l + (x - x0) * sx, Y = y => pad.t + (y1 - y) * sy;
  // screen position of the y-axis (x = 0) and the x-axis (y = 0), clamped to the view
  const axisX = X(Math.min(x1, Math.max(x0, 0))), axisY = Y(Math.min(y1, Math.max(y0, 0)));
  const r = W - pad.r;
  // where the axis names sit (curve labels keep clear of them)
  const obstacles = !axes ? [] : [{x0: r - 34, y0: axisY - 36, x1: r + 14, y1: axisY + 8},
    ...(axes === true ? [{x0: axisX - 8, y0: pad.t - 24, x1: axisX + 34, y1: pad.t + 22}] : [])];
  return {W, H, x0, x1, y0, y1, sx, sy, axes, equal: !!spec?.equal, X, Y, axisX, axisY, obstacles,
    plot: {l: pad.l, t: pad.t, r, b: H - pad.b, w: pw, h: ph}};
}

/** A "nice" step (1, 2 or 5 × 10ⁿ) giving at most `max` intervals over `range`. */
export function niceStep(range, max) {
  const raw = range / Math.max(1, max);
  const mag = Math.pow(10, Math.floor(Math.log10(raw)));
  const n = raw / mag;
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * mag;
}
/** Axis number text: trimmed decimals and a true minus sign. */
export function fmtNum(v) {
  const s = String(+(+v.toFixed(6)).toPrecision(10));
  return s.replace('-', '−');
}

// ---------------------------------------------------------------------------------------------------
// Polylines
// ---------------------------------------------------------------------------------------------------
function polyLength(pts) {
  let L = 0;
  for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  return L;
}
/** The first `frac` of a polyline by length, with the direction at its tip. */
function partial(pts, frac) {
  if (pts.length < 2) return {pts: pts.slice(), tip: pts[0], dir: [1, 0]};
  const L = polyLength(pts);
  let want = clamp01(frac) * L;
  const out = [pts[0]];
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], b = pts[i];
    const seg = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const dir = seg > 0 ? [(b[0] - a[0]) / seg, (b[1] - a[1]) / seg] : [1, 0];
    if (want <= seg || i === pts.length - 1) {
      const k = seg > 0 ? Math.min(1, want / seg) : 1;
      const tip = [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
      out.push(tip);
      return {pts: out, tip, dir};
    }
    want -= seg;
    out.push(b);
  }
  return {pts: out, tip: pts[pts.length - 1], dir: [1, 0]};
}
function pathD(pts, close = false) {
  if (!pts || pts.length < 2) return '';
  let d = `M${r2(pts[0][0])} ${r2(pts[0][1])}`;
  for (let i = 1; i < pts.length; i++) d += `L${r2(pts[i][0])} ${r2(pts[i][1])}`;
  return close ? d + 'Z' : d;
}
// Shorten a polyline's end by `cut` units (so a stroke stops under its arrowhead).
function trimEnd(pts, cut) {
  const L = polyLength(pts);
  return L > cut ? partial(pts, (L - cut) / L).pts : pts.slice(0, 1);
}
// The same polyline with extra points so that no piece is longer than `step` units (for label scoring).
function densify(pts, step = 3) {
  const out = pts.length ? [pts[0]] : [];
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], b = pts[i];
    const n = Math.min(2000, Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / step)));
    for (let k = 1; k <= n; k++) out.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]);
  }
  return out;
}
function arrowD(tip, dir, size = 13) {
  const [dx, dy] = dir, w = size * 0.42;
  const bx = tip[0] - dx * size, by = tip[1] - dy * size;
  return `M${r2(tip[0])} ${r2(tip[1])}L${r2(bx - dy * w)} ${r2(by + dx * w)}L${r2(bx + dy * w)} ${r2(by - dx * w)}Z`;
}

/**
 * Sample y = f(x) (≈300 points) into screen polylines, breaking on NaN/±Infinity and on jumps larger
 * than 3× the plot height (asymptotes). y values far off-screen are clamped (the layer is clipped).
 */
export function sampleCurve(fx, fy, a, b, vp, n = 300) {
  const lines = [];
  let cur = null, prevY = null;
  const limit = 3 * vp.plot.h, lo = -2 * vp.H, hi = 3 * vp.H;
  for (let i = 0; i <= n; i++) {
    const u = a + (b - a) * i / n;
    const x = fx(u), y = fy(u);
    if (!finite(x) || !finite(y)) { cur = null; prevY = null; continue; }
    const X = vp.X(x), Y = vp.Y(y);
    if (cur && Math.abs(Y - prevY) > limit) cur = null;
    if (!cur) { cur = []; lines.push(cur); }
    cur.push([X, Math.min(hi, Math.max(lo, Y))]);
    prevY = Y;
  }
  return lines.filter(l => l.length > 1);
}

const warned = new Set();
function compileSafe(src) {
  try { return compile(String(src)); }
  catch (e) {
    if (!warned.has(src)) { warned.add(src); console.warn(`Figure: cannot parse "${src}": ${e.message}`); }
    return null;
  }
}

// Anchor name for a direction in screen space (y down).
const OCT = ['e', 'ne', 'n', 'nw', 'w', 'sw', 's', 'se'];
function octant(dx, dy) {
  const a = Math.atan2(-dy, dx) * 180 / Math.PI;
  return OCT[((Math.round(a / 45) % 8) + 8) % 8];
}
const inPlot = (p, vp, m = 4) => p[0] >= vp.plot.l - m && p[0] <= vp.plot.r + m && p[1] >= vp.plot.t - m && p[1] <= vp.plot.b + m;

// Rough size (units) of a label from its source text: ~0.55 em per glyph, taller with fractions.
// One em is ≈20 units in both stage and static figures (label font 2cqw of a 1000-unit stage).
const EM = 20;
function labelSize(text) {
  const s = String(text ?? '');
  const tex = /\$/.test(s);
  const plain = s.replace(/\$/g, '').replace(/\\[a-zA-Z]+/g, 'x').replace(/[{}^_\s]/g, '');
  const ops = tex ? (plain.match(/[=+\-<>]/g) || []).length : 0;
  const w = (plain.length * (tex ? 0.64 : 0.56) + ops * 0.5 + 0.5) * EM;
  return {w, h: (/\\(?:d|t)?frac|\\binom/.test(s) ? 2.2 : 1.4) * EM};
}
// The box a label occupies when anchored at (X, Y); mirrors the .mqv-a-* CSS transforms.
function labelBox(X, Y, anchor, {w, h}, g = 0.38 * EM) {
  const k = anchor.length === 2 ? 0.75 : 1;
  let x0 = X - w / 2, y0 = Y - h / 2;
  if (anchor.includes('e')) x0 = X + g * k; else if (anchor.includes('w')) x0 = X - g * k - w;
  if (anchor.includes('n')) y0 = Y - g * k - h; else if (anchor.includes('s')) y0 = Y + g * k;
  return {x0, y0, x1: x0 + w, y1: y0 + h};
}

// Score a label box: penalties for leaving the plot, sitting on an axis (or its numbers), covering
// an axis name or another label, and for every curve sample (own or other items') under it.
const NO_OBSTACLES = {lines: [], boxes: []};
const overlaps = (b, o) => b.x0 < o.x1 && b.x1 > o.x0 && b.y0 < o.y1 && b.y1 > o.y0;
function scoreBox(b, lines, vp, boxes = []) {
  let score = 1.5 * (Math.max(0, vp.plot.l - b.x0) + Math.max(0, b.x1 - vp.plot.r) + Math.max(0, vp.plot.t - b.y0) + Math.max(0, b.y1 - vp.plot.b));
  if (vp.axes && b.y0 - 4 < vp.axisY + 20 && b.y1 + 4 > vp.axisY) score += 35;
  if (vp.axes === true && b.x0 - 6 < vp.axisX && b.x1 + 30 > vp.axisX) score += 35;
  for (const o of vp.obstacles) if (overlaps(b, o)) score += 30;
  for (const o of boxes) if (overlaps(b, o)) score += 30;
  for (const l of lines) for (const p of l) if (p[0] > b.x0 - 4 && p[0] < b.x1 + 4 && p[1] > b.y0 - 4 && p[1] < b.y1 + 4) score += 2;
  return score;
}
// Best label beside point `tip` (curve direction `dir`), on either side of the curve.
function sideLabel(tip, dir, lines, vp, text, bias = 0, boxes = []) {
  let best = null;
  for (const n of [[dir[1], -dir[0]], [-dir[1], dir[0]]]) {
    const anchor = octant(n[0], n[1]);
    const score = bias + scoreBox(labelBox(tip[0], tip[1], anchor, labelSize(text)), lines, vp, boxes);
    if (!best || score < best.score) best = {score, X: tip[0], Y: tip[1], anchor};
  }
  return best;
}

const FRACS = [0.04, 0.12, 0.2, 0.28, 0.36, 0.44, 0.52, 0.6, 0.68, 0.76, 0.84, 0.92];
/**
 * Label position for a curve: tries points along its visible part, on both sides, and keeps the one
 * that stays inside the plot, off the axes, off itself and off other items (`obs`), preferring the
 * fraction `prefer` along the curve. `frac` pins the position along the curve; `anchor` pins the side.
 */
function curveLabel(lines, vp, text, {frac, anchor, prefer = 0.82, obs = NO_OBSTACLES} = {}) {
  const vis = [];
  for (const l of lines) for (const p of l) if (inPlot(p, vp, -6)) vis.push(p);
  if (vis.length < 2) return null;
  if (anchor) { const {tip} = partial(vis, frac ?? prefer); return {X: tip[0], Y: tip[1], anchor}; }
  const hits = lines.concat(obs.lines);
  let best = null;
  for (const f of frac != null ? [frac] : FRACS) {
    const {tip, dir} = partial(vis, f);
    const cand = sideLabel(tip, dir, hits, vp, text, Math.abs(f - prefer) * 10, obs.boxes);
    if (!best || cand.score < best.score) best = cand;
  }
  return best;
}
// Label for a point: the clearest of the eight anchors, preferring north-east.
const POINT_ANCHORS = [['ne', 0], ['nw', 1], ['se', 1.5], ['sw', 2], ['n', 2.5], ['e', 2.5], ['s', 3], ['w', 3]];
function pointLabel(p, vp, text, obs) {
  let best = null;
  for (const [anchor, bias] of POINT_ANCHORS) {
    const score = bias + scoreBox(labelBox(p[0], p[1], anchor, labelSize(text), 0.6 * EM), obs.lines, vp, obs.boxes);
    if (!best || score < best.score) best = {score, X: p[0], Y: p[1], anchor, gap: 'pt'};
  }
  return best;
}

// ---------------------------------------------------------------------------------------------------
// Geometry per item kind → {strokes:[{pts, arrow?}], fills:[pts], dot, labels:[{X,Y,anchor}], bars, shade}
// `obs` = other items' strokes/label boxes for label placement; false = shapes only (no labels).
// ---------------------------------------------------------------------------------------------------
const P = (vp, p) => [vp.X(p[0]), vp.Y(p[1])];

function geometry(type, s, vp, obs = NO_OBSTACLES) {
  const g = {strokes: [], fills: [], dot: null, labels: []};
  const anchor = s.anchor;
  const want = obs !== false;   // compute label positions?
  if (!want) obs = NO_OBSTACLES;
  switch (type) {
    case 'fn': {
      const f = compileSafe(s.fn);
      if (!f) return g;
      const scope = {...(s.params || {})};
      const m = (vp.x1 - vp.x0) * 0.01;
      let [a, b] = Array.isArray(s.domain) ? s.domain : [vp.x0 - m, vp.x1 + m];
      a = Math.max(a, vp.x0 - m); b = Math.min(b, vp.x1 + m);
      if (!(b > a)) return g;
      const lines = sampleCurve(x => x, x => { scope.x = x; return f(scope); }, a, b, vp);
      g.strokes = lines.map(pts => ({pts}));
      if (!want) break;
      if (finite(s.labelAt)) {
        scope.x = s.labelAt;
        const y = f(scope), p = [vp.X(s.labelAt), vp.Y(y)];
        scope.x = s.labelAt + 1e-3;
        const p2 = [vp.X(s.labelAt + 1e-3), vp.Y(f(scope))];
        const d = Math.hypot(p2[0] - p[0], p2[1] - p[1]) || 1;
        g.labels.push(anchor ? {X: p[0], Y: p[1], anchor} : sideLabel(p, [(p2[0] - p[0]) / d, (p2[1] - p[1]) / d], lines.concat(obs.lines), vp, s.label, 0, obs.boxes));
      } else g.labels.push(curveLabel(lines, vp, s.label, {anchor, obs}));
      break;
    }
    case 'param': {
      const [sx, sy] = Array.isArray(s.param) ? s.param : [];
      const fx = compileSafe(sx), fy = compileSafe(sy);
      if (!fx || !fy) return g;
      const scope = {...(s.params || {})};
      const [a, b] = Array.isArray(s.t) ? s.t : [0, 2 * Math.PI];
      const lines = sampleCurve(t => { scope.t = t; return fx(scope); }, t => { scope.t = t; return fy(scope); }, a, b, vp);
      g.strokes = lines.map(pts => ({pts}));
      if (want) g.labels.push(curveLabel(lines, vp, s.label, {frac: finite(s.labelAt) ? s.labelAt : undefined, anchor, prefer: 0.9, obs}));
      break;
    }
    case 'point': {
      const p = P(vp, s.point);
      g.dot = p;
      if (want) g.labels.push(anchor ? {X: p[0], Y: p[1], anchor, gap: 'pt'} : pointLabel(p, vp, s.label, obs));
      break;
    }
    case 'seg': case 'vector': {
      const pts = (s[type] || []).map(q => P(vp, q));
      if (pts.length < 2) return g;
      g.strokes.push({pts, arrow: type === 'vector' || !!s.arrow});
      const {tip, dir} = partial(pts, finite(s.labelAt) ? s.labelAt : 0.5);
      if (want) g.labels.push(anchor ? {X: tip[0], Y: tip[1], anchor} : sideLabel(tip, dir, [pts, ...obs.lines], vp, s.label, 0, obs.boxes));
      break;
    }
    case 'line': {
      const [[ax, ay], [bx, by]] = s.line;
      const dx = bx - ax, dy = by - ay;
      const mx = (vp.x1 - vp.x0) * 0.05, my = (vp.y1 - vp.y0) * 0.05;
      let t0 = -Infinity, t1 = Infinity;
      for (const [p, d, lo, hi] of [[ax, dx, vp.x0 - mx, vp.x1 + mx], [ay, dy, vp.y0 - my, vp.y1 + my]]) {
        if (Math.abs(d) < 1e-12) { if (p < lo || p > hi) return g; continue; }
        const u = (lo - p) / d, w = (hi - p) / d;
        t0 = Math.max(t0, Math.min(u, w)); t1 = Math.min(t1, Math.max(u, w));
      }
      if (!(t1 > t0)) return g;
      const pts = [P(vp, [ax + dx * t0, ay + dy * t0]), P(vp, [ax + dx * t1, ay + dy * t1])];
      // The drawn ends lie just outside the view, so the label finder works on a densely sampled copy: it keeps
      // the samples inside the plot (the visible part) and places the label along them, clear of the line itself.
      // The samples also make the line an obstacle for other items' labels.
      const hit = densify(pts);
      g.strokes.push({pts, hit});
      if (want) g.labels.push(curveLabel([hit], vp, s.label, {frac: finite(s.labelAt) ? s.labelAt : undefined, anchor, obs}));
      break;
    }
    case 'poly': {
      const pts = (s.poly || []).map(q => P(vp, q));
      if (pts.length < 2) return g;
      const open = !!s.open;
      g.strokes.push({pts: open ? pts : [...pts, pts[0]]});
      if (s.fill && !open) g.fills.push(pts);
      const c = pts.reduce((m, p) => [m[0] + p[0] / pts.length, m[1] + p[1] / pts.length], [0, 0]);
      g.labels.push({X: c[0], Y: c[1], anchor: anchor || 'c'});
      break;
    }
    case 'circle': case 'arc': {
      const src = s[type];
      const [c, r] = src;
      const [from, to] = type === 'arc' ? [src[2], src[3]] : [0, 360];
      const n = type === 'arc' ? Math.max(12, Math.ceil(Math.abs(to - from) / 4)) : 120;
      const pts = [];
      for (let i = 0; i <= n; i++) {
        const a = (from + (to - from) * i / n) * Math.PI / 180;
        pts.push(P(vp, [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)]));
      }
      g.strokes.push({pts});
      if (type === 'circle' && s.fill) g.fills.push(pts);
      if (!want) break;
      if (anchor) {
        const am = (type === 'arc' ? (from + to) / 2 : 45) * Math.PI / 180;
        const lp = P(vp, [c[0] + r * Math.cos(am), c[1] + r * Math.sin(am)]);
        g.labels.push({X: lp[0], Y: lp[1], anchor});
      } else g.labels.push(curveLabel([pts], vp, s.label, {prefer: type === 'arc' ? 0.5 : 0.125, obs}));
      break;
    }
    case 'angle': {
      const [A, B, C] = (s.angle || []).map(q => P(vp, q));
      if (!A || !B || !C) return g;
      const u = [A[0] - B[0], A[1] - B[1]], v = [C[0] - B[0], C[1] - B[1]];
      const lu = Math.hypot(...u) || 1, lv = Math.hypot(...v) || 1;
      const a1 = Math.atan2(u[1], u[0]);
      let delta = Math.atan2(v[1], v[0]) - a1;
      while (delta > Math.PI) delta -= 2 * Math.PI;
      while (delta <= -Math.PI) delta += 2 * Math.PI;
      const rad = Math.max(10, Math.min(0.075 * Math.min(vp.W, vp.H), 0.42 * Math.min(lu, lv)));
      if (s.right) {
        const k = rad * 0.72, ux = u[0] / lu, uy = u[1] / lu, vx = v[0] / lv, vy = v[1] / lv;
        g.strokes.push({pts: [[B[0] + k * ux, B[1] + k * uy], [B[0] + k * (ux + vx), B[1] + k * (uy + vy)], [B[0] + k * vx, B[1] + k * vy]]});
      } else {
        const pts = [];
        for (let i = 0; i <= 32; i++) { const a = a1 + delta * i / 32; pts.push([B[0] + rad * Math.cos(a), B[1] + rad * Math.sin(a)]); }
        g.strokes.push({pts});
      }
      const am = a1 + delta / 2, dist = rad + 17;
      g.labels.push({X: B[0] + dist * Math.cos(am), Y: B[1] + dist * Math.sin(am), anchor: anchor || 'c'});
      break;
    }
    case 'rect': {
      const [[x, y], w, h] = s.rect;
      const pts = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]].map(q => P(vp, q));
      g.strokes.push({pts: [...pts, pts[0]]});
      if (s.fill) g.fills.push(pts);
      g.labels.push({X: (pts[0][0] + pts[2][0]) / 2, Y: (pts[0][1] + pts[2][1]) / 2, anchor: anchor || 'c'});
      break;
    }
    case 'shade': {
      const sh = s.shade || {};
      const f = compileSafe(sh.fn ?? '0'), f2 = compileSafe(sh.to2 ?? '0');
      if (!f || !f2) return g;
      const scope = {...(s.params || sh.params || {})};
      const a = finite(sh.from) ? sh.from : vp.x0, b = finite(sh.to) ? sh.to : vp.x1;
      g.shade = {a, b, f: x => { scope.x = x; return f(scope); }, f2: x => { scope.x = x; return f2(scope); }};
      const xm = (a + b) / 2, ym = (g.shade.f(xm) + g.shade.f2(xm)) / 2;
      g.labels.push({X: vp.X(xm), Y: vp.Y(finite(ym) ? ym : 0), anchor: anchor || 'c'});
      break;
    }
    case 'bars': {
      const bs = s.bars || {};
      const values = bs.values || [], x0 = finite(bs.x0) ? bs.x0 : 0.5, w = finite(bs.width) ? bs.width : 0.8;
      const base = Math.min(vp.y1, Math.max(vp.y0, 0));
      g.bars = values.map((v, i) => ({x: x0 + i - w / 2, w, v: finite(v) ? v : 0, base, xc: x0 + i}));
      break;
    }
    case 'label': {
      const p = P(vp, s.label);
      g.labels.push({X: p[0], Y: p[1], anchor: anchor || 'c'});
      break;
    }
  }
  return g;
}

/**
 * Geometry of one item in viewport `vp` (pure; for tests and tools): {strokes:[{pts, arrow?, hit?}], fills,
 * dot, labels:[{X, Y, anchor} | null], bars?, shade?}. `obs` = other items' {lines, boxes} for label placement.
 */
export function itemGeometry(item, vp, obs = NO_OBSTACLES) { return geometry(itemType(item), item, vp, obs); }

// Polygon of a shade region between f and f2 over [a, b'] (b' grows during the sweep).
function shadePts(sh, vp, b) {
  const n = 160, top = [], bot = [];
  for (let i = 0; i <= n; i++) {
    const x = sh.a + (b - sh.a) * i / n;
    const y1 = sh.f(x), y2 = sh.f2(x);
    if (!finite(y1) || !finite(y2)) continue;
    top.push([vp.X(x), Math.max(-vp.H, Math.min(2 * vp.H, vp.Y(y1)))]);
    bot.push([vp.X(x), Math.max(-vp.H, Math.min(2 * vp.H, vp.Y(y2)))]);
  }
  return top.concat(bot.reverse());
}

// ---------------------------------------------------------------------------------------------------
// DOM helpers (only used when called)
// ---------------------------------------------------------------------------------------------------
const SVGNS = 'http://www.w3.org/2000/svg';
function svgEl(tag, attrs = {}) {
  const e = document.createElementNS(SVGNS, tag);
  for (const k of Object.keys(attrs)) e.setAttribute(k, attrs[k]);
  return e;
}
function div(cls, html) {
  const e = document.createElement('div');
  if (cls) e.className = cls;
  if (html != null) e.innerHTML = html;
  return e;
}
/** Set an attribute only when its value changes (cached on the element, not in the DOM). */
export function setAttr(e, name, value) {
  const c = e._mqa || (e._mqa = {});
  const v = String(value);
  if (c[name] !== v) { c[name] = v; e.setAttribute(name, v); }
}
/** Replace an element's inline style only when it changes. */
export function setCss(e, css) {
  if (e._mqcss !== css) { e._mqcss = css; e.style.cssText = css; }
}
function setClass(e, cls) {
  if (e._mqcls !== cls) { e._mqcls = cls; e.setAttribute('class', cls); }
}
const colorOf = (item, type) => COLORS.includes(item.color) ? item.color : DEFAULT_COLOR[type] || 'white';

// Keep exactly n children of `parent` created by `make` (so DOM shape always matches the state).
function pool(list, parent, n, make) {
  while (list.length < n) { const e = make(); parent.append(e); list.push(e); }
  while (list.length > n) list.pop().remove();
  return list;
}

// ---------------------------------------------------------------------------------------------------
// Axes and grid
// ---------------------------------------------------------------------------------------------------
function tickSteps(spec, vp) {
  const t = spec.ticks;
  if (Array.isArray(t)) return [t[0], t[1]];
  if (finite(t) && t > 0) return [t, t];
  return [niceStep(vp.x1 - vp.x0, Math.max(2, Math.floor(vp.plot.w / 52))), niceStep(vp.y1 - vp.y0, Math.max(2, Math.floor(vp.plot.h / 42)))];
}
function multiples(lo, hi, step) {
  const out = [];
  if (!(step > 0)) return out;
  for (let k = Math.ceil(lo / step - 1e-9); k * step <= hi + 1e-9 && out.length < 200; k++) out.push(+(k * step).toFixed(10));
  return out;
}

function buildAxes(spec, vp, labelLayer) {
  const g = svgEl('g', {class: 'mqv-axes'});
  const [dx, dy] = tickSteps(spec, vp);
  const {l, t, r, b} = vp.plot;
  if (spec.grid) {
    const grid = svgEl('g', {class: 'mqv-grid'});
    let d = '';
    for (const x of multiples(vp.x0, vp.x1, dx)) d += `M${r2(vp.X(x))} ${r2(t)}V${r2(b)}`;
    if (spec.axes !== 'x') for (const y of multiples(vp.y0, vp.y1, dy)) d += `M${r2(l)} ${r2(vp.Y(y))}H${r2(r)}`;
    grid.append(svgEl('path', {d}));
    g.append(grid);
  }
  if (!spec.axes) return g;
  const ax = svgEl('g', {class: 'mqv-axis'});
  const yAxisX = Math.min(vp.x1, Math.max(vp.x0, 0));
  const xAxisY = spec.axes === 'x' ? Math.min(vp.y1, Math.max(vp.y0, 0)) : Math.min(vp.y1, Math.max(vp.y0, 0));
  const AY = vp.Y(xAxisY), AX = vp.X(yAxisX);
  const both = spec.axes === true;
  // x-axis line + arrowhead(s)
  const xStart = spec.axes === 'x' ? l - 12 : l - 4, xEnd = r + 12;
  ax.append(svgEl('path', {class: 'mqv-axis-line', d: `M${r2(spec.axes === 'x' ? xStart + 10 : xStart)} ${r2(AY)}H${r2(xEnd - 10)}`}));
  ax.append(svgEl('path', {class: 'mqv-axis-head', d: arrowD([xEnd, AY], [1, 0], 11)}));
  if (spec.axes === 'x') ax.append(svgEl('path', {class: 'mqv-axis-head', d: arrowD([xStart, AY], [-1, 0], 11)}));
  if (both) {
    const yStart = b + 4, yEnd = t - 12;
    ax.append(svgEl('path', {class: 'mqv-axis-line', d: `M${r2(AX)} ${r2(yStart)}V${r2(yEnd + 10)}`}));
    ax.append(svgEl('path', {class: 'mqv-axis-head', d: arrowD([AX, yEnd], [0, -1], 11)}));
  }
  // ticks and numbers
  let ticks = '';
  const nums = svgEl('g', {class: 'mqv-ticknums'});
  const originBoth = both && yAxisX === 0 && xAxisY === 0;
  for (const x of multiples(vp.x0, vp.x1, dx)) {
    const X = vp.X(x);
    if (X > r + 1 || X < l - 1) continue;
    if (both && Math.abs(x - yAxisX) < 1e-9) continue;
    ticks += `M${r2(X)} ${r2(AY - 4)}V${r2(AY + 4)}`;
    if (originBoth || x !== 0 || !both) {
      const txt = svgEl('text', {x: r2(X), y: r2(AY + 18), 'text-anchor': 'middle'});
      txt.textContent = fmtNum(x);
      nums.append(txt);
    }
  }
  if (both) for (const y of multiples(vp.y0, vp.y1, dy)) {
    const Y = vp.Y(y);
    if (Y < t - 1 || Y > b + 1 || Math.abs(y - xAxisY) < 1e-9) continue;
    ticks += `M${r2(AX - 4)} ${r2(Y)}H${r2(AX + 4)}`;
    const txt = svgEl('text', {x: r2(AX - 8), y: r2(Y + 4.5), 'text-anchor': 'end'});
    txt.textContent = fmtNum(y);
    nums.append(txt);
  }
  if (originBoth) {
    const txt = svgEl('text', {x: r2(AX - 7), y: r2(AY + 17), 'text-anchor': 'end'});
    txt.textContent = '0';
    nums.append(txt);
  }
  ax.append(svgEl('path', {class: 'mqv-axis-tick', d: ticks}));
  ax.append(nums);
  g.append(ax);
  // axis names (KaTeX) in the HTML overlay
  const [lx, ly] = Array.isArray(spec.axisLabels) ? spec.axisLabels : [];
  const place = (txt, X, Y, anchor) => {
    const e = div(`mqv-flabel mqv-axlabel mqv-a-${anchor}`, rich(/\$/.test(txt) ? txt : `$${txt}$`));
    e.style.cssText = `left:${r3(X / vp.W * 100)}%;top:${r3(Y / vp.H * 100)}%`;
    labelLayer.append(e);
  };
  if (lx) place(lx, xEnd - 2, AY - 5, 'nw');
  if (ly && both) place(ly, AX + 7, t - 12, 'se');
  return g;
}

// ---------------------------------------------------------------------------------------------------
// Item views
// ---------------------------------------------------------------------------------------------------
const DASH = '7 9';

/** One figure item; update() renders it for a given state and draw-on progress. */
class ItemView {
  constructor(fig, item, {glow = false} = {}) {
    this.fig = fig;
    this.item = item;
    this.type = itemType(item);
    this.dur = itemDuration(item);
    this.color = colorOf(item, this.type);
    this.alpha = 1;
    this.g = svgEl('g', {class: `mqv-item mqv-i-${this.type} mqv-c-${this.color}${item.dashed ? ' mqv-dashed' : ''}`});
    this.haloG = glow ? svgEl('g', {class: 'mqv-halo'}) : null;
    if (this.haloG) this.g.append(this.haloG);
    this.fillG = svgEl('g', {class: 'mqv-fills'});
    this.strokeG = svgEl('g', {class: 'mqv-strokes'});
    this.arrowG = svgEl('g', {class: 'mqv-arrows'});
    this.g.append(this.fillG, this.strokeG, this.arrowG);
    this.fills = []; this.strokes = []; this.arrows = []; this.halos = [];
    if (this.type === 'point') {
      this.dotG = svgEl('g', {class: 'mqv-dot'});
      this.dotG.append(svgEl('circle', {r: 6.5, cx: 0, cy: 0}));
      this.g.append(this.dotG);
    }
    // HTML labels: the text of a label item, an item's annotation label, or a bar chart's labels/values.
    this.labelEls = [];
    const addLabel = (txt, kind = '') => {
      const e = div('', rich(txt));
      e._base = `mqv-flabel mqv-c-${this.color}${kind}`;
      fig.labelLayer.append(e);
      this.labelEls.push(e);
    };
    if (this.type === 'label') addLabel(item.text ?? '');
    else if (this.type === 'bars') {
      const bs = item.bars || {};
      (bs.values || []).forEach((v, i) => {
        addLabel(String((bs.labels || [])[i] ?? ''), ' mqv-barlabel');
        if (bs.showValues) addLabel(`$${v}$`, ' mqv-barvalue');
      });
    } else if (item.label != null && item.label !== '') addLabel(String(item.label));
    (CLIPPED.has(this.type) ? fig.clipLayer : fig.freeLayer).append(this.g);
  }

  // Shapes of the base item without labels (what other items' labels steer around).
  shape() { return this._shape || (this._shape = geometry(this.type, this.item, this.fig.vp, false)); }

  // Geometry for a state: memoised by identity for the base item and by value for animated states.
  // Labels avoid every other item of the figure (their base shapes), so all items are added first.
  geo(state) {
    const obs = this._obs || (this._obs = this.fig.obstaclesFor(this));
    if (state === this.item) return this._base || (this._base = geometry(this.type, this.item, this.fig.vp, obs));
    const key = JSON.stringify(state);
    const cache = this._cache || (this._cache = new Map());
    let g = cache.get(key);
    if (!g) {
      g = geometry(this.type, state, this.fig.vp, obs);
      cache.set(key, g);
      if (cache.size > 16) cache.delete(cache.keys().next().value);
    }
    return g;
  }

  // Label placements for this frame: during a tween they glide from the best spot for the tween's
  // start state to the best spot for its end state (dipping out if they change side).
  labelsFor(g, motion) {
    if (!motion || motion.k >= 1 || motion.from === motion.to) return g.labels.map(l => l && {...l, op: 1});
    const a = this.geo(motion.from).labels, b = this.geo(motion.to).labels, k = motion.k;
    return g.labels.map((_, i) => {
      const la = a[i], lb = b[i];
      if (!la || !lb) return (k < 0.5 ? la : lb) && {...(k < 0.5 ? la : lb), op: Math.abs(1 - 2 * k)};
      const same = la.anchor === lb.anchor;
      return {X: la.X + (lb.X - la.X) * k, Y: la.Y + (lb.Y - la.Y) * k, anchor: k < 0.5 ? la.anchor : lb.anchor, gap: la.gap,
        op: same ? 1 : smooth(Math.abs(1 - 2 * k) * 1.4)};
    });
  }

  /**
   * Render at `elapsed` seconds after the item's draw started (negative = not drawn yet), with overall
   * opacity `alpha` (fades/clears), highlight intensity `glow` (0..1) and the active tween `motion`
   * ({from, to, k} from tweenState). Every attribute is recomputed from the arguments, so the DOM is a
   * pure function of them.
   */
  update(state, elapsed, alpha = 1, glow = 0, reduce = false, motion = null) {
    const g = this.geo(state);
    const vp = this.fig.vp;
    const dur = this.dur;
    const p = reduce ? (elapsed >= 0 ? 1 : 0) : clamp01(elapsed / dur);
    const hasFill = g.fills.length > 0;
    const strokeP = reduce ? p : easeInOut(hasFill ? p / 0.75 : p);
    const fillP = reduce ? p : clamp01((p - 0.62) / 0.38);
    const labelP = reduce ? p : clamp01((elapsed - dur * 0.6) / 0.35);
    const shown = elapsed >= 0 && alpha > 0.002;
    this.alpha = shown ? alpha : 0;
    setCss(this.g, shown ? `opacity:${r3(alpha)}` : 'opacity:0;visibility:hidden');

    // Fills: polygons/circles fade in after their stroke; a shade sweeps left → right; bars grow.
    const fillPts = g.shade ? [shadePts(g.shade, vp, g.shade.a + (g.shade.b - g.shade.a) * (reduce ? p : easeInOut(p)))] : g.fills.slice();
    const fillOp = g.shade ? 0.3 : 0.2 * fillP;
    const bars = (g.bars || []).map((bar, i, all) => {
      const n = all.length, stag = n > 1 ? Math.min(0.12, 0.45 / (n - 1)) : 0;
      const bp = reduce ? p : easeOut((p - i * stag) / (1 - (n - 1) * stag));
      const top = bar.base + (bar.v - bar.base) * bp;
      return {bp, pts: [[bar.x, bar.base], [bar.x + bar.w, bar.base], [bar.x + bar.w, top], [bar.x, top]].map(q => P(vp, q)),
        topPt: P(vp, [bar.xc, top]), basePt: P(vp, [bar.xc, bar.base])};
    });
    pool(this.fills, this.fillG, fillPts.length + bars.length, () => svgEl('path', {class: 'mqv-fill'}));
    fillPts.forEach((pts, i) => {
      setAttr(this.fills[i], 'd', pathD(pts, true));
      setAttr(this.fills[i], 'fill-opacity', r3(fillOp));
    });
    bars.forEach((bar, i) => {
      const f = this.fills[fillPts.length + i];
      setAttr(f, 'class', 'mqv-fill mqv-bar');
      setAttr(f, 'd', bar.bp > 0 ? pathD(bar.pts, true) : '');
      setAttr(f, 'fill-opacity', '0.32');
    });

    // Strokes: solid ones trace with pathLength=1 + dashoffset; dashed or arrowed ones are cut to length.
    const strokes = g.strokes;
    const lens = strokes.map(s => polyLength(s.pts));
    const total = lens.reduce((a, b) => a + b, 0) || 1;
    pool(this.strokes, this.strokeG, strokes.length, () => svgEl('path', {class: 'mqv-stroke'}));
    pool(this.arrows, this.arrowG, strokes.filter(s => s.arrow).length, () => svgEl('path', {class: 'mqv-arrow'}));
    let done = 0, ai = 0;
    strokes.forEach((s, i) => {
      const el = this.strokes[i];
      const sp = clamp01((strokeP * total - done) / (lens[i] || 1));
      done += lens[i];
      if (s.arrow || this.item.dashed) {
        const part = partial(s.pts, sp);
        setAttr(el, 'd', sp > 0 ? pathD(s.arrow ? trimEnd(part.pts, 7) : part.pts) : '');
        setAttr(el, 'style', this.item.dashed ? `stroke-dasharray:${DASH}` : '');
        if (s.arrow) setAttr(this.arrows[ai++], 'd', sp > 0 ? arrowD(part.tip, part.dir) : '');
      } else {
        setAttr(el, 'd', pathD(s.pts));
        setAttr(el, 'pathLength', '1');
        setAttr(el, 'style', sp >= 1 ? '' : sp <= 0 ? 'visibility:hidden' : `stroke-dasharray:1 1;stroke-dashoffset:${r3(1 - sp)}`);
      }
    });

    // Point pop: scale 0 → 1.15 → 1.
    if (this.dotG && g.dot) {
      const k = reduce ? p : p < 0.65 ? 1.15 * easeOut(p / 0.65) : 1.15 - 0.15 * smooth((p - 0.65) / 0.35);
      setAttr(this.dotG, 'transform', `translate(${r2(g.dot[0])} ${r2(g.dot[1])}) scale(${r3(k)})`);
    }

    // Highlight halo: wide translucent copies of the outline (no SVG filters, works everywhere).
    if (this.haloG) {
      const outlines = this.type === 'point' && g.dot ? [[[g.dot[0] - 0.01, g.dot[1]], [g.dot[0] + 0.01, g.dot[1]]]]
        : [...strokes.map(s => s.pts), ...(g.shade ? fillPts : []), ...bars.map(b => [...b.pts, b.pts[0]])];
      pool(this.halos, this.haloG, outlines.length, () => svgEl('path', {class: 'mqv-halo-path'}));
      outlines.forEach((pts, i) => {
        setAttr(this.halos[i], 'd', pathD(pts));
        setAttr(this.halos[i], 'style', this.type === 'point' ? `stroke-width:30;opacity:${r3(glow * 0.45)}` : `opacity:${r3(glow * 0.32)}`);
      });
    }

    // Labels follow the current geometry.
    if (this.type === 'bars') {
      const per = (this.item.bars || {}).showValues ? 2 : 1;
      bars.forEach((bar, i) => {
        const le = this.labelEls[i * per], ve = per === 2 ? this.labelEls[i * per + 1] : null;
        if (le) this.placeLabel(le, bar.basePt[0], bar.basePt[1] + 2, 's', clamp01(bar.bp * 1.5), glow);
        if (ve) this.placeLabel(ve, bar.topPt[0], bar.topPt[1] - 2, 'n', clamp01((bar.bp - 0.7) / 0.3), glow);
      });
      return;
    }
    const places = this.labelsFor(g, motion);
    this.labelEls.forEach((le, i) => {
      const at = places[i] || places[0];
      if (!at) return this.placeLabel(le, 0, 0, 'c', 0, 0);
      if (this.type === 'label') this.placeLabel(le, at.X, at.Y, at.anchor, (reduce ? p : easeOut(p)) * at.op, glow, '', reduce ? 0 : (1 - easeOut(p)) * 0.4);
      else this.placeLabel(le, at.X, at.Y, at.anchor, labelP * at.op, glow, at.gap);
    });
  }

  // Position an HTML label (percentages of the figure box) with its anchor class and opacity.
  placeLabel(le, X, Y, anchor, op, glow, gap = '', rise = 0) {
    const vp = this.fig.vp;
    setClass(le, `${le._base} mqv-a-${anchor}${gap === 'pt' ? ' mqv-gap-pt' : ''}`);
    const o = r3(op * this.alpha);
    const glowCss = glow > 0.01 ? `;text-shadow:0 0 0.5em rgb(var(--glow-rgb) / ${r3(glow * 0.9)}), 0 0 0.2em var(--c-bg)` : '';
    setCss(le, `left:${r3(X / vp.W * 100)}%;top:${r3(Y / vp.H * 100)}%;opacity:${o}${o <= 0 ? ';visibility:hidden' : ''}${rise ? `;translate:0 ${r3(rise)}em` : ''}${glowCss}`);
  }
}

// ---------------------------------------------------------------------------------------------------
// Figure
// ---------------------------------------------------------------------------------------------------

/** One-line description of a figure for its aria-label. */
export function describeFigure(spec, items = []) {
  const vp = viewport(spec, 100, 100);
  const parts = [];
  if (spec.axes) parts.push(`axes from x = ${fmtNum(r2(vp.x0))} to ${fmtNum(r2(vp.x1))}${spec.axes === true ? `, y = ${fmtNum(r2(vp.y0))} to ${fmtNum(r2(vp.y1))}` : ''}`);
  const names = {fn: 'graph', param: 'curve', point: 'point', seg: 'segment', line: 'line', vector: 'vector', poly: 'polygon', circle: 'circle',
    arc: 'arc', angle: 'angle', rect: 'rectangle', shade: 'shaded region', bars: 'bar chart', label: 'label'};
  for (const it of items) {
    const t = itemType(it);
    if (!t) continue;
    let d = names[t];
    if (t === 'fn') d += ` of y = ${it.fn}`;
    else if (t === 'point') d += ` (${it.point.join(', ')})`;
    else if (t === 'label') d += ` "${plainText(it.text)}"`;
    else if (t === 'bars') d += ` of ${(it.bars?.labels || []).map((l, i) => `${plainText(l)} ${it.bars.values[i]}`).join(', ')}`;
    if (it.label && t !== 'label') d += ` labelled ${plainText(it.label)}`;
    parts.push(d);
  }
  return parts.length ? `Figure: ${parts.join('; ')}.` : 'Figure.';
}

/**
 * A figure: SVG (grid, axes, a clipped layer for curves, a free layer) plus an HTML label overlay.
 * `W`/`H` are unit dimensions matching the box the figure will fill.
 */
export class Figure {
  constructor(spec = {}, {W = 480, H = 320, staticMode = false, items = []} = {}) {
    this.spec = spec;
    this.vp = viewport(spec, W, H);
    this.el = div(`mqv-fig${staticMode ? ' mq-static' : ''}`);
    this.svg = svgEl('svg', {class: 'mqv-svg', viewBox: `0 0 ${r2(W)} ${r2(H)}`, role: 'img', 'aria-label': describeFigure(spec, items), preserveAspectRatio: 'xMidYMid meet'});
    this.labelLayer = div('mqv-flabels');
    const {l, t, w, h} = this.vp.plot, m = 8;
    this.clipLayer = svgEl('svg', {class: 'mqv-cliplayer', x: r2(l - m), y: r2(t - m), width: r2(w + 2 * m), height: r2(h + 2 * m),
      viewBox: `${r2(l - m)} ${r2(t - m)} ${r2(w + 2 * m)} ${r2(h + 2 * m)}`, overflow: 'hidden'});
    this.freeLayer = svgEl('g', {class: 'mqv-freelayer'});
    this.svg.append(buildAxes(spec, this.vp, this.labelLayer), this.clipLayer, this.freeLayer);
    this.el.append(this.svg, this.labelLayer);
    this.views = [];
  }
  /** Add an item; returns its view. `glow` reserves highlight halo elements. */
  add(item, opts) {
    const v = new ItemView(this, item, opts);
    this.views.push(v);
    return v;
  }
  /** Strokes, dots, bars and fixed label boxes of every item except `view`, for label placement. */
  obstaclesFor(view) {
    const lines = [], boxes = [], vp = this.vp;
    for (const v of this.views) {
      if (v === view) continue;
      const g = v.shape();
      for (const st of g.strokes) lines.push(st.hit || st.pts);
      if (g.dot) lines.push([[g.dot[0] - 7, g.dot[1] - 7], [g.dot[0], g.dot[1]], [g.dot[0] + 7, g.dot[1] + 7]]);
      for (const b of g.bars || []) lines.push([[b.x, b.base], [b.x, b.v], [b.x + b.w, b.v], [b.x + b.w, b.base]].map(q => P(vp, q)));
      if (v.type === 'label') boxes.push(labelBox(vp.X(v.item.label[0]), vp.Y(v.item.label[1]), v.item.anchor || 'c', labelSize(v.item.text)));
      else if (v.item.label && v.item.anchor) {
        // A label with a fixed anchor does not depend on obstacles, so its spot is known up front.
        const at = (v._fixed || (v._fixed = geometry(v.type, v.item, vp, NO_OBSTACLES))).labels[0];
        if (at) boxes.push(labelBox(at.X, at.Y, at.anchor, labelSize(v.item.label), at.gap === 'pt' ? 0.6 * EM : 0.38 * EM));
      }
    }
    return {lines, boxes};
  }
}

/**
 * Draw a finished static figure (practice questions) into `container`, light-theme palette.
 * figureSpec = {view, axes?, grid?, ticks?, axisLabels?, equal?, items:[FigureItem], aspect?: width/height}.
 * Returns the created element.
 */
export function drawFigureStatic(container, figureSpec = {}) {
  const v = Array.isArray(figureSpec.view) ? figureSpec.view : [-5, 5, -5, 5];
  const ratio = (v[1] - v[0]) / (v[3] - v[2]);
  const aspect = finite(figureSpec.aspect) ? figureSpec.aspect : figureSpec.axes === 'x' ? 3.2
    : figureSpec.equal ? Math.min(2, Math.max(0.75, ratio)) : 1.5;
  const W = 480, H = Math.round(W / aspect);
  const items = Array.isArray(figureSpec.items) ? figureSpec.items : [];
  const fig = new Figure(figureSpec, {W, H, staticMode: true, items});
  fig.el.style.aspectRatio = `${W} / ${H}`;
  const views = items.filter(itemType).map(it => fig.add(it));   // add all first: labels avoid each other
  views.forEach(v => v.update(v.item, 1e6, 1, 0, true));
  container.append(fig.el);
  return fig.el;
}
