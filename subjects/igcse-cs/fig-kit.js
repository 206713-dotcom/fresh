// Drawing kit for the CS lesson figures (figs-*.js): one palette and one set of parts, so every figure looks like
// it came from the same textbook. Plain SVG strings: no scripts, no images, no animation.
export const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
export const INK = '#0f2a25', MUTE = '#4d6660', LINE = '#0f2a25', PAPER = '#ffffff', SOFT = '#f3f8f6';
export const MONO = 'ui-monospace, "JetBrains Mono", Consolas, monospace';
// each colour is [fill, edge]: a flat pastel with a darker edge of the same hue. Keep the meaning the same everywhere:
// teal = the main thing / data, blue = addresses and movement, green = correct or output, yellow = highlight or working,
// red = error or attack, purple = control or keys, grey = neutral hardware
export const C = {
  teal: ['#bfeee4', '#0b7d69'], blue: ['#c6e4fb', '#2a6fcf'], green: ['#cbf0c4', '#2c8a3c'], yellow: ['#ffe9a6', '#a87400'],
  red: ['#ffcdc6', '#cc3d30'], purple: ['#dfd2fb', '#6a45c0'], grey: ['#e6ecea', '#566f69'], dark: ['#12332c', '#061b17'],
};
const col = c => C[c] || C.teal;

// the figure: 720 wide, h between 300 and 460. id = lesson id + letter with dashes, e.g. "f1-1a"; used to prefix any <defs> ids
export const fig = (h, body, label) => `<svg class="dg dg2 fg" viewBox="0 0 720 ${h}" role="img" aria-label="${esc(label)}" font-family="Jost, system-ui, sans-serif">${body}</svg>`;

// text. o: z size (default 17), w weight (500), c colour, a anchor (start|middle|end), m mono font, i italic
export const T = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-size="${o.z || 17}" font-weight="${o.w || 500}" fill="${o.c || INK}" text-anchor="${o.a || 'start'}"${o.m ? ` font-family='${MONO}'` : ''}${o.i ? ' font-style="italic"' : ''}${o.ls ? ` letter-spacing="${o.ls}"` : ''}>${esc(s)}</text>`;
// several lines of text, centred or not; returns them stacked from y with line height lh
export const TL = (x, y, lines, o = {}) => lines.map((s, i) => T(x, y + i * (o.lh || (o.z || 17) * 1.3), s, o)).join('');

// shapes: flat fill + 2.5px edge of the same hue (the house outline)
export const box = (x, y, w, h, c = 'teal', o = {}) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r ?? 10}" fill="${o.fill || col(c)[0]}" stroke="${o.edge || col(c)[1]}" stroke-width="${o.sw || 2.5}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;
export const circle = (cx, cy, r, c = 'teal', o = {}) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${o.fill || col(c)[0]}" stroke="${o.edge || col(c)[1]}" stroke-width="${o.sw || 2.5}"/>`;
export const path = (d, c = 'teal', o = {}) => `<path d="${d}" fill="${o.fill ?? col(c)[0]}" stroke="${o.edge || col(c)[1]}" stroke-width="${o.sw || 2.5}" stroke-linejoin="round" stroke-linecap="round"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;
export const line = (x1, y1, x2, y2, c = 'grey', o = {}) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${o.edge || col(c)[1]}" stroke-width="${o.sw || 2.5}" stroke-linecap="round"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;

// a label box centred on (cx, cy): the bold coloured tag that names a part ("FETCH", "Control unit"). o.z size, o.w width, o.sub a second line
export const tag = (cx, cy, s, c = 'teal', o = {}) => {
  const z = o.z || 17, w = o.w || Math.max(64, String(s).length * z * .6 + 28), h = o.h || (o.sub ? z * 2.5 + 8 : z * 1.9);
  return box(cx - w / 2, cy - h / 2, w, h, c, {r: o.r ?? 8}) + T(cx, cy + (o.sub ? -2 : z * .35), s, {z, w: 600, a: 'middle', c: o.ink || INK, m: o.m})
    + (o.sub ? T(cx, cy + z * .95, o.sub, {z: Math.max(13, z - 4), a: 'middle', c: MUTE, w: 500}) : '');
};
// a numbered step badge
export const step = (cx, cy, n, c = 'dark') => `<circle cx="${cx}" cy="${cy}" r="15" fill="${col(c)[c === 'dark' ? 0 : 1]}"/>` + T(cx, cy + 6, n, {z: 17, w: 700, a: 'middle', c: '#fff'});

// a thick straight arrow from (x1,y1) to (x2,y2). o.sw width (default 5), o.both for a two-way arrow, o.dash
export const arrow = (x1, y1, x2, y2, c = 'blue', o = {}) => {
  const sw = o.sw || 5, e = o.edge || col(c)[1], a = Math.atan2(y2 - y1, x2 - x1), L = sw * 2.6, Wd = sw * 1.5;
  const head = (x, y, ang) => { const bx = x - Math.cos(ang) * L, by = y - Math.sin(ang) * L; return `<polygon points="${x},${y} ${bx - Math.sin(ang) * Wd},${by + Math.cos(ang) * Wd} ${bx + Math.sin(ang) * Wd},${by - Math.cos(ang) * Wd}" fill="${e}"/>`; };
  const sx = o.both ? x1 + Math.cos(a) * L * .8 : x1, sy = o.both ? y1 + Math.sin(a) * L * .8 : y1, ex = x2 - Math.cos(a) * L * .8, ey = y2 - Math.sin(a) * L * .8;
  return `<line x1="${sx}" y1="${sy}" x2="${ex}" y2="${ey}" stroke="${e}" stroke-width="${sw}" stroke-linecap="round"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>` + head(x2, y2, a) + (o.both ? head(x1, y1, a + Math.PI) : '');
};
// a thick curved arrow along path d, ending at (x, y) pointing at angle deg (0 = right, 90 = down)
export const curve = (d, x, y, deg, c = 'blue', o = {}) => {
  const sw = o.sw || 5, e = o.edge || col(c)[1], a = deg * Math.PI / 180, L = sw * 2.6, Wd = sw * 1.5, bx = x - Math.cos(a) * L, by = y - Math.sin(a) * L;
  return `<path d="${d}" fill="none" stroke="${e}" stroke-width="${sw}" stroke-linecap="round"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/><polygon points="${x},${y} ${bx - Math.sin(a) * Wd},${by + Math.cos(a) * Wd} ${bx + Math.sin(a) * Wd},${by - Math.cos(a) * Wd}" fill="${e}"/>`;
};
// a thin leader line from a label to the part it names, ending in a dot on the part
export const lead = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${MUTE}" stroke-width="1.5"/><circle cx="${x2}" cy="${y2}" r="3.2" fill="${INK}"/>`;
// the one key fact of the figure, in a soft pill centred on cx
export const fact = (cx, y, s, o = {}) => { const z = o.z || 16, w = o.w || String(s).length * z * .56 + 40; return `<rect x="${cx - w / 2}" y="${y}" width="${w}" height="${z * 2.1}" rx="${z * 1.05}" fill="${SOFT}" stroke="${C.teal[1]}" stroke-width="1.5"/>` + T(cx, y + z * 1.4, s, {z, w: 600, a: 'middle', m: o.m}); };
// a row of bit cells (or array cells): values = ['1','0',…]; o.cw cell width (44), o.h height (44), o.hi = indexes to highlight, o.c colour
export const cells = (x, y, values, o = {}) => { const cw = o.cw || 44, h = o.h || 44, hi = o.hi || [];
  return values.map((v, i) => box(x + i * cw, y, cw - 4, h, hi.includes(i) ? (o.hc || 'yellow') : (o.c || 'teal'), {r: 6, fill: hi.includes(i) ? undefined : (o.fill || undefined)}) + T(x + i * cw + (cw - 4) / 2, y + h / 2 + 7, v, {z: o.z || 20, w: 700, a: 'middle', m: true})).join(''); };
// a small table: head = [..], rows = [[..]], widths = [..]; o.hi = row index to highlight; mono cells
export const table = (x, y, head, rows, widths, o = {}) => { const rh = o.rh || 34, W = widths.reduce((a, b) => a + b, 0); let s = `<rect x="${x}" y="${y}" width="${W}" height="${rh * (rows.length + 1)}" rx="8" fill="#fff" stroke="${C[o.c || 'teal'][1]}" stroke-width="2.5"/><path d="M${x} ${y + rh}V${y + 8}a8 8 0 0 1 8 -8H${x + W - 8}a8 8 0 0 1 8 8V${y + rh}z" fill="${C[o.c || 'teal'][1]}"/>`;
  let cx = x; head.forEach((hd, i) => { s += T(cx + widths[i] / 2, y + rh / 2 + 6, hd, {z: 15, w: 600, a: 'middle', c: '#fff'}); cx += widths[i]; });
  rows.forEach((r, j) => { const ry = y + rh * (j + 1); if (j === o.hi) s += `<rect x="${x + 1.5}" y="${ry}" width="${W - 3}" height="${rh}" fill="${C.yellow[0]}"/>`; if (j) s += `<line x1="${x}" y1="${ry}" x2="${x + W}" y2="${ry}" stroke="${C.grey[0]}" stroke-width="1.5"/>`;
    let px = x; r.forEach((v, i) => { s += T(px + widths[i] / 2, ry + rh / 2 + 6, v, {z: 15, a: 'middle', m: o.mono !== false, w: 500}); px += widths[i]; }); });
  let vx = x; widths.slice(0, -1).forEach(w => { vx += w; s += `<line x1="${vx}" y1="${y + rh}" x2="${vx}" y2="${y + rh * (rows.length + 1)}" stroke="${C.grey[0]}" stroke-width="1.5"/>`; });
  return s; };
