// Fresh Biology · drawing kit for the labelled diagrams in site/art/.
// The same helpers as Coordinated Science's redrawn biology diagrams (subjects/coordinated-science/diagrams-bio.js),
// so every diagram on Fresh has one look: soft gradients, leader-line labels ending in a dot, notes under labels,
// a 720-wide viewBox. Each topic file (tNN.js) builds its diagrams with these and exports them; see index.js.
export const INK = '#0c2a1a', LEAD = '#5b7568', NOTE = '#4f6a5c', ACC = '#2f8f4e';
export const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
export const f = n => Math.round(n * 10) / 10;
// text: o.size, o.w (weight), o.fill, o.raw (already-escaped markup)
export const T = (x, y, s, a = 'start', o = {}) => `<text x="${f(x)}" y="${f(y)}" text-anchor="${a}" font-size="${o.size || 15}" font-weight="${o.w || 500}" style="fill:${o.fill || INK}"${o.it ? ' font-style="italic"' : ''}>${o.raw ? s : esc(s)}</text>`;
export const N = (x, y, s, a = 'start', o = {}) => T(x, y, s, a, {size: 13, w: 400, fill: NOTE, ...o});
// words that must sit on a line: a rim of the ground's colour keeps the line off the letters
export const halo = (t, c = '#fff') => t.replace('style="', `style="paint-order:stroke;stroke:${c};stroke-width:5px;stroke-linejoin:round;`);
export const H = (x, y, s, a = 'middle', o = {}) => T(x, y, s, a, {size: 16, w: 600, ...o});
const textW = (s, size) => String(s).replace(/<[^>]*>/g, '').length * size * .5;
// label with a leader line ending in a dot on the part
export function L(tx, ty, a, px, py, s, o = {}) {
  let sx = a === 'end' ? tx + 5 : a === 'start' ? tx - 5 : tx;
  let sy = a === 'middle' ? (py < ty ? ty - 17 : ty + 5) : ty - 5;
  // where that line would run back through its own words, it leaves from the side of the words nearest the part instead
  const wide = Math.max(textW(s, o.size || 15), o.note ? textW(o.note, 13) : 0), x0 = a === 'end' ? tx - wide : a === 'start' ? tx : tx - wide / 2, x1 = x0 + wide;
  const y0 = ty - 13, y1 = ty + (o.note ? 20 : 4), [nx, ny] = o.via || [px, py];
  const through = (x, y) => { for (let i = 1; i < 24; i++) { const u = x + (nx - x) * i / 24, v = y + (ny - y) * i / 24; if (u > x0 && u < x1 && v > y0 && v < y1) return true; } return false; };
  if (through(sx, sy)) {
    const mid = Math.max(x0 + 8, Math.min(x1 - 8, nx)), best = [[x0 - 5, ty - 5], [x1 + 5, ty - 5], [mid, y0 - 3], [mid, y1 + 3]].filter(([x, y]) => !through(x, y)).sort((p, q) => Math.hypot(p[0] - nx, p[1] - ny) - Math.hypot(q[0] - nx, q[1] - ny))[0];
    if (best) [sx, sy] = best;
  }
  const via = o.via ? `L${o.via[0]} ${o.via[1]}` : '';
  return `<path d="M${f(sx)} ${f(sy)}${via}L${f(px)} ${f(py)}" fill="none" stroke="${LEAD}" stroke-width="1.2"/><circle cx="${f(px)}" cy="${f(py)}" r="2.5" fill="${LEAD}"/>` + T(tx, ty, s, a, o) + (o.note ? N(tx, ty + 16, o.note, a) : '');
}
// straight arrow
export function A(x1, y1, x2, y2, c = LEAD, w = 2, h = 10) {
  const a = Math.atan2(y2 - y1, x2 - x1), bx = x2 - h * Math.cos(a), by = y2 - h * Math.sin(a), hw = h * .5;
  return `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(bx)}" y2="${f(by)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${f(x2)},${f(y2)} ${f(bx + hw * Math.sin(a))},${f(by - hw * Math.cos(a))} ${f(bx - hw * Math.sin(a))},${f(by + hw * Math.cos(a))}" fill="${c}"/>`;
}
// curved arrow (quadratic Bezier); dash for a dashed line
export function AQ(x1, y1, cx, cy, x2, y2, c = LEAD, w = 2, h = 10, dash = '') {
  const a = Math.atan2(y2 - cy, x2 - cx), bx = x2 - h * .8 * Math.cos(a), by = y2 - h * .8 * Math.sin(a), hb = x2 - h * Math.cos(a), hby = y2 - h * Math.sin(a), hw = h * .5;
  return `<path d="M${f(x1)} ${f(y1)}Q${f(cx)} ${f(cy)} ${f(bx)} ${f(by)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/><polygon points="${f(x2)},${f(y2)} ${f(hb + hw * Math.sin(a))},${f(hby - hw * Math.cos(a))} ${f(hb - hw * Math.sin(a))},${f(hby + hw * Math.cos(a))}" fill="${c}"/>`;
}
// block arrow from (x1,y1) to (x2,y2), shaft width w
export function BA(x1, y1, x2, y2, w, c, o = {}) {
  const a = Math.atan2(y2 - y1, x2 - x1), ux = Math.cos(a), uy = Math.sin(a), nx = -uy, ny = ux, hl = o.hl || w * 1.1, hw = o.hw || w * .95;
  const bx = x2 - hl * ux, by = y2 - hl * uy;
  const p = [[x1 + nx * w / 2, y1 + ny * w / 2], [bx + nx * w / 2, by + ny * w / 2], [bx + nx * hw, by + ny * hw], [x2, y2], [bx - nx * hw, by - ny * hw], [bx - nx * w / 2, by - ny * w / 2], [x1 - nx * w / 2, y1 - ny * w / 2]];
  return `<polygon points="${p.map(q => q.map(f).join(',')).join(' ')}" fill="${c}"${o.op ? ` fill-opacity="${o.op}"` : ''}${o.stroke ? ` stroke="${o.stroke}" stroke-width="1.5" stroke-linejoin="round"` : ''}/>`;
}
export const pill = (cx, cy, s, w, o = {}) => `<rect x="${f(cx - w / 2)}" y="${f(cy - 17)}" width="${f(w)}" height="34" rx="17" fill="${o.fill || '#e8f4ec'}" stroke="${o.stroke || '#9fcdb0'}" stroke-width="1.2"/>` + T(cx, cy + 5, s, 'middle', {w: 600, raw: o.raw, size: o.size});
export const rad = (id, c1, c2, fx = .35, fy = .32, r = .75) => `<radialGradient id="${id}" cx="${fx}" cy="${fy}" r="${r}"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></radialGradient>`;
export const lin = (id, c1, c2, vert = true, c3) => `<linearGradient id="${id}" x1="0" y1="0" x2="${vert ? 0 : 1}" y2="${vert ? 1 : 0}"><stop offset="0" stop-color="${c1}"/>${c3 ? `<stop offset=".5" stop-color="${c3}"/>` : ''}<stop offset="1" stop-color="${c2}"/></linearGradient>`;
export const svg = (h, label, defs, body) => `<svg class="dg dg2" viewBox="0 0 720 ${h}" role="img" aria-label="${esc(label)}" font-family="Jost, system-ui, sans-serif"><defs>${defs}</defs>${body}</svg>`;
// seeded random numbers, so drawings are the same every time
export function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
export const ball = (x, y, r, g) => `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="url(#${g})"/>`;
// organelles
export const mitoG = (x, y, rx, ry, rot, p) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot})"><ellipse rx="${rx}" ry="${ry}" fill="url(#${p}mi)" stroke="#b5652e" stroke-width="1.5"/><path d="M${f(-rx * .72)} 0${Array.from({length: 5}, (_, i) => `q${f(rx * .144)} ${f(i % 2 ? ry * 1.1 : -ry * 1.1)} ${f(rx * .288)} 0`).join('')}" fill="none" stroke="#b5652e" stroke-width="1.2"/></g>`;
export const chlG = (x, y, rx, ry, rot, p) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot})"><ellipse rx="${rx}" ry="${ry}" fill="url(#${p}ch)" stroke="#2f6b28" stroke-width="1.3"/><path d="M${f(-rx * .55)} ${f(-ry * .3)}h${f(rx * 1.1)}M${f(-rx * .6)} ${f(ry * .25)}h${f(rx * 1.2)}" stroke="#2f6b28" stroke-width="1" opacity=".8"/></g>`;
export const orgDefs = p => rad(p + 'mi', '#fde2c8', '#f0b07c') + rad(p + 'ch', '#9ad77f', '#4c9a3c') + rad(p + 'nu', '#ece2f8', '#b49ad9', .4, .35, .8);
export const nucG = (x, y, rx, ry, p) => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${rx}" ry="${ry}" fill="url(#${p}nu)" stroke="#7a5bb0" stroke-width="2"/><circle cx="${f(x + rx * .2)}" cy="${f(y - ry * .15)}" r="${f(Math.min(rx, ry) * .28)}" fill="#8f6cc6" opacity=".8"/>`;

/* ---------- B1 characteristics of life ---------- */
