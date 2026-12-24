/* Drawing helpers for the plates (make.mjs). Everything is a string of SVG in a 400 by 400 box; light comes from the top left. */
export const n = v => String(Math.round(v * 10) / 10);
export const seed = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const at = o => Object.entries(o || {}).map(([k, v]) => ` ${k}="${v}"`).join('');
const paint = (fill, stroke, w, o) => `${fill ? ` fill="${fill}"` : ' fill="none"'}${stroke ? ` stroke="${stroke}" stroke-width="${w || 2}"` : ''}${at(o)}`;
export const P = (d, fill, stroke, w, o) => `<path d="${d}"${paint(fill, stroke, w, o)}/>`;
export const C = (x, y, r, fill, stroke, w, o) => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}"${paint(fill, stroke, w, o)}/>`;
export const E = (x, y, a, b, rot, fill, stroke, w, o) => `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(a)}" ry="${n(b)}"${rot ? ` transform="rotate(${n(rot)} ${n(x)} ${n(y)})"` : ''}${paint(fill, stroke, w, o)}/>`;
export const R = (x, y, w, h, r, fill, stroke, sw, o) => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${n(r)}"${paint(fill, stroke, sw, o)}/>`;
export const G = (o, ...kids) => `<g${at(o)}>${kids.flat(9).join('')}</g>`;
export const T = (t, ...kids) => G({ transform: t }, ...kids);
// a smooth curve through points (Catmull-Rom to Bezier)
export function curve(p, closed) {
  const m = p.length, g = i => closed ? p[(i + m) % m] : p[Math.max(0, Math.min(m - 1, i))]; let d = `M${n(p[0][0])} ${n(p[0][1])}`;
  for (let i = 0; i < (closed ? m : m - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${n(b[0] + (c[0] - a[0]) / 6)} ${n(b[1] + (c[1] - a[1]) / 6)} ${n(c[0] - (e[0] - b[0]) / 6)} ${n(c[1] - (e[1] - b[1]) / 6)} ${n(c[0])} ${n(c[1])}`; }
  return d + (closed ? 'Z' : '');
}
export const poly = p => 'M' + p.map(q => n(q[0]) + ' ' + n(q[1])).join('L') + 'Z';
export const dot = (x, y, r) => `M${n(x - r)} ${n(y)}a${n(r)} ${n(r)} 0 1 0 ${n(2 * r)} 0a${n(r)} ${n(r)} 0 1 0 ${n(-2 * r)} 0`;
export const blob = (x, y, r, k, jig, rnd, sy = 1) => curve(Array.from({ length: k }, (_, i) => { const a = i / k * Math.PI * 2, q = r * (1 + (rnd() - .5) * jig); return [x + Math.cos(a) * q, y + Math.sin(a) * q * sy]; }), true);
// points along a cubic
export const bez = (a, b, c, d, t) => { const u = 1 - t; return [0, 1].map(i => u * u * u * a[i] + 3 * u * u * t * b[i] + 3 * u * t * t * c[i] + t * t * t * d[i]); };
export const lin = (id, a, b, dir = [0, 0, 1, 1]) => `<linearGradient id="${id}" x1="${dir[0]}" y1="${dir[1]}" x2="${dir[2]}" y2="${dir[3]}"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
export const rad = (id, a, b, cx = .35, cy = .3, r = .8) => `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`;
/* the field of view: a lit disc with a fine graticule at its edge. `over` is drawn outside the field as well */
export function plate({ defs = '', field = '', over = '', tone = ['#fffdf2', '#e9e4c6'], title }) {
  const ticks = Array.from({ length: 72 }, (_, i) => { const a = i / 72 * Math.PI * 2, r = i % 6 ? 184 : 179; return `M${n(200 + Math.cos(a) * r)} ${n(200 + Math.sin(a) * r)}L${n(200 + Math.cos(a) * 189)} ${n(200 + Math.sin(a) * 189)}`; }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" stroke-linecap="round" stroke-linejoin="round"><title>${title}</title><defs>${rad('f', tone[0], tone[1], .42, .36, .72)}<clipPath id="k"><circle cx="200" cy="200" r="190"/></clipPath>${defs}</defs><circle cx="200" cy="200" r="194" fill="url(#f)"/><g clip-path="url(#k)">${field}</g><path d="${ticks}" fill="none" stroke="#1b2f22" stroke-opacity=".32"/>${over}</svg>\n`;
}
