// The drawings of the Computer Science site: one circuit board in isometric view, a part for each of the ten topics.
// Everything is drawn from the small kit below, lit from the left, so that every part belongs to the same board.
//   art(name, field, class)   one part on its plate: '1' to '10', or cards, terms, tools, test, guided, exam, class, runner, notes, python, igcse
// TOPIC is also the colour of each topic's page (--hue, set by page.js).
export const TOPIC = {1: '#0a7566', 2: '#0b6a8c', 3: '#276f38', 4: '#4650ac', 5: '#1b5cb4', 6: '#5d6812', 7: '#a44217', 8: '#8d3672', 9: '#875d06', 10: '#ab2f45'};
const DEEP = '#0c4a3f', IVORY = '#f7f2e2', INK = '#0d2b27', GOLD = '#f2b340', MINT = '#7ce3c1', STEEL = '#cfdcd8';

const C = .8660254, S = .5, U = 20;
const f = n => +n.toFixed(1);
const P = (x, y, z = 0) => [f((x - y) * C * U), f(((x + y) * S - z) * U)];
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, k) => { const p = hex(a), q = hex(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * k).toString(16).padStart(2, '0')).join(''); };
const lit = (h, k) => mix(h, '#ffffff', k), dim = (h, k) => mix(h, '#04140f', k);
const tones = h => [lit(h, .16), dim(h, .1), dim(h, .36)];                     // top, left side, right side
const poly = (pts, fill, more = '') => `<path d="M${pts.map(p => p.join(' ')).join('L')}Z" fill="${fill}"${more}/>`;

// a face to draw on in the board's own units: top (x, y), left (x, down), right (from the front corner back, down)
const top = (x, y, z, inner) => { const [a, b] = P(x, y, z); return `<g transform="matrix(${C * U} ${S * U} ${-C * U} ${S * U} ${a} ${b})">${inner}</g>`; };
const left = (x, y, z, inner) => { const [a, b] = P(x, y, z); return `<g transform="matrix(${C * U} ${S * U} 0 ${U} ${a} ${b})">${inner}</g>`; };
const right = (x, y, z, inner) => { const [a, b] = P(x, y, z); return `<g transform="matrix(${C * U} ${-S * U} 0 ${U} ${a} ${b})">${inner}</g>`; };
const R = (x, y, w, h, fill, r = 0, more = '') => `<rect x="${f2(x)}" y="${f2(y)}" width="${f2(w)}" height="${f2(h)}"${r ? ` rx="${r}"` : ''} fill="${fill}"${more}/>`;
const f2 = n => +n.toFixed(2);
const L = (d, stroke, w, more = '') => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${more}/>`;

const hull = pts => { const p = [...pts].sort((a, b) => a[0] - b[0] || a[1] - b[1]), half = a => { const h = []; for (const q of a) { while (h.length > 1 && (h.at(-1)[0] - h.at(-2)[0]) * (q[1] - h.at(-2)[1]) - (h.at(-1)[1] - h.at(-2)[1]) * (q[0] - h.at(-2)[0]) <= 0) h.pop(); h.push(q); } h.pop(); return h; }; return [...half(p), ...half([...p].reverse())]; };
// the shadow a shape of height h throws on the plane below it, to the right
const shade = (pts, z, h, o = .24) => poly(hull(pts.flatMap(([x, y]) => [[x, y], [x + h * .62, y - h * .34]])).map(([x, y]) => P(x, y, z)), '#031510', ` opacity="${o}"`);
const quad = (x, y, w, d) => [[x, y], [x + w, y], [x + w, y + d], [x, y + d]];
function box(x, y, z, w, d, h, t, sh = 0) {
  if (typeof t === 'string') t = tones(t);
  return (sh ? shade(quad(x, y, w, d), z, Math.min(h, sh)) : '')
    + poly([P(x, y + d, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x, y + d, z + h)], t[1])
    + poly([P(x + w, y, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x + w, y, z + h)], t[2])
    + poly([P(x, y, z + h), P(x + w, y, z + h), P(x + w, y + d, z + h), P(x, y + d, z + h)], t[0]);
}
// any convex outline pushed up: sides shaded by the way they face
function prism(pts, z, h, col, sh = 0) {
  const t = tones(col); let out = sh ? shade(pts, z, sh) : '';
  pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length], nx = q[1] - p[1], ny = p[0] - q[0], n = Math.hypot(nx, ny) || 1; if ((nx + ny) / n <= 0) return;
    out += poly([P(...p, z), P(...q, z), P(...q, z + h), P(...p, z + h)], mix(t[1], t[2], Math.max(0, Math.min(1, (nx - ny) / n / 2 + .5))), ` stroke="${mix(t[1], t[2], Math.max(0, Math.min(1, (nx - ny) / n / 2 + .5)))}" stroke-width=".6"`); });
  return out + poly(pts.map(p => P(...p, z + h)), t[0]);
}
const ring = (cx, cy, r, n = 28, a = 0, b = 6.2832) => Array.from({length: n}, (_, i) => [cx + r * Math.cos(a + (b - a) * i / n), cy + r * Math.sin(a + (b - a) * i / n)]);
const disc = (cx, cy, z, r, h, col, sh = 0) => prism(ring(cx, cy, r, 40), z, h, col, sh);
const zero = (x, y, c, w = .22) => `<rect x="${x - .34}" y="${y - .52}" width=".68" height="1.04" rx=".34" fill="none" stroke="${c}" stroke-width="${w}"/>`;
const one = (x, y, c, w = .22) => L(`M${x - .26} ${y - .28}L${x + .04} ${y - .52}V${y + .52}`, c, w);
const plate = c => box(0, 0, 0, 10, 10, .9, [lit(c, .13), dim(c, .22), dim(c, .46)]) + top(0, 0, .9, `<rect x=".45" y=".45" width="9.1" height="9.1" rx=".5" fill="none" stroke="#fff" stroke-opacity=".2" stroke-width=".09"/>`);
const Z = .9;

const PARTS = {
  // the letters C and S in binary (0100 0011, 0101 0011): a tall key for every 1
  1: c => ['0100', '0011', '0101', '0011'].map((row, y) => [...row].map((b, x) => { const X = 1.05 + x * 2.05, Y = 1.05 + y * 2.05, on = b === '1', h = on ? 2.1 : .55;
    return box(X, Y, Z, 1.75, 1.75, h, on ? GOLD : lit(c, .5), h) + top(X, Y, Z + h, (on ? one : zero)(.875, .875, on ? '#4a2e00' : dim(c, .35))); }).join('')).join(''),
  // packets on two lanes, one lane each way
  2: c => { const lane = (y, d) => box(.0, y, Z, 10, d, .25, dim(c, .3)); const pk = (x, y, w, col, n) => box(x, y, Z + .25, w, 2.2, 1.7, col, 1.7) + left(x, y + 2.2, Z + 1.95, R(0, 0, .55, 1.7, GOLD) + R(.95, .5, w - 1.4, .22, INK, .1, ' opacity=".5"') + R(.95, .95, (w - 1.4) * .65, .22, INK, .1, ' opacity=".5"')) + top(x, y, Z + 1.95, R(0, 0, .55, 2.2, lit(GOLD, .25)) + [...n].map((b, i) => (b === '1' ? one : zero)(1.15 + i * .85, 1.1, INK, .17)).join(''));
    return lane(1.2, 3.1) + lane(5.7, 3.1) + top(0, 0, Z + .25, L('M.6 2.75H9.4M.6 7.25H9.4', '#fff', .1, ' stroke-dasharray=".35 .5" opacity=".6"')) + pk(5.6, 1.65, 3, IVORY, '01') + pk(.9, 6.15, 3, IVORY, '10') + pk(5.4, 6.15, 3, IVORY, '11'); },
  // a processor in its socket
  3: () => { let s = box(1, 1, Z, 8, 8, .5, '#123f38', 1.6); for (let i = 0; i < 7; i++) s += box(1.55 + i * 1.03, 8.55, Z, .55, .75, .32, GOLD) + box(8.55, 1.55 + i * 1.03, Z, .75, .55, .32, GOLD);
    return s + top(1, 1, Z + .5, Array.from({length: 6}, (_, i) => R(.7 + i * 1.15, .25, .75, .35, GOLD) + R(.25, .7 + i * 1.15, .35, .75, GOLD)).join('')) + box(2.2, 2.2, Z + .5, 5.6, 5.6, 1.15, STEEL, 1.3)
      + top(2.2, 2.2, Z + 1.65, R(.5, .5, 4.6, 4.6, '#eef4f1', .35) + R(1.35, 1.35, 2.9, 2.9, INK, .25) + R(1.8, 1.8, .85, .85, MINT, .12) + R(2.95, 1.8, .85, .85, GOLD, .12) + R(1.8, 2.95, .85, .85, GOLD, .12) + R(2.95, 2.95, .85, .85, MINT, .12)); },
  // hardware, operating system, application: layers, with a window on top
  4: c => { const post = (z, h) => [[1.6, 8.4], [8.4, 8.4], [8.4, 1.6]].map(([x, y]) => { const a = P(x, y, z), b = P(x, y, z + h); return L(`M${a.join(' ')}L${b.join(' ')}`, '#fff', 1.6, ' opacity=".55"'); }).join('');
    return box(1.2, 1.2, Z, 7.6, 7.6, .55, INK, 1.4) + top(1.2, 1.2, Z + .55, R(.6, .6, 6.4, 6.4, 'none', .3, ` stroke="${MINT}" stroke-width=".14" opacity=".6"`)) + post(Z + .55, 1.7)
      + box(1.2, 1.2, Z + 2.25, 7.6, 7.6, .55, lit(c, .42)) + top(1.2, 1.2, Z + 2.8, `<circle cx="3.8" cy="3.8" r="1.5" fill="none" stroke="#fff" stroke-width=".5" stroke-dasharray=".62 .56"/>`) + post(Z + 2.8, 1.7)
      + box(1.2, 1.2, Z + 4.5, 7.6, 7.6, .55, IVORY) + top(1.2, 1.2, Z + 5.05, R(0, 0, 7.6, 1.35, GOLD) + `<circle cx=".75" cy=".68" r=".27" fill="${INK}"/><circle cx="1.6" cy=".68" r=".27" fill="${INK}"/>` + R(.7, 2.1, 2.7, 4.7, lit(c, .55), .2) + R(4, 2.1, 2.9, 1.9, lit(c, .2), .2) + R(4, 4.6, 2.9, .5, dim(c, .2), .2) + R(4, 5.55, 2, .5, dim(c, .2), .2)); },
  // the internet: a globe with its links down to three machines
  5: c => { const [x, y] = P(5, 5, Z + 4.35), r = 3.5 * U, id = 'g' + (PARTS.n = (PARTS.n || 0) + 1); const el = k => `<ellipse cx="0" cy="0" rx="${f(r * k)}" ry="${f(r)}"/>`;
    const node = (a, b) => box(a, b, Z, 1.7, 1.7, 1.3, IVORY, 1.3) + left(a, b + 1.7, Z + 1.3, R(.3, .3, 1.1, .2, INK) + `<circle cx=".42" cy=".9" r=".14" fill="${c}"/>`);
    return top(0, 0, Z, L('M1.6 1.6L5 5M8.5 1.5L5 5M1.5 8.5L5 5M8.4 8.4L5 5', GOLD, .22)) + node(.7, .7) + shade(ring(5, 5, 2.1), Z, 3.4, .26) + disc(5, 5, Z, 1.5, .5, INK) + node(7.6, .7) + node(.7, 7.6)
      + `<g transform="translate(${x} ${y})"><clipPath id="${id}"><circle r="${r}"/></clipPath><circle r="${r}" fill="${lit(c, .62)}"/><g clip-path="url(#${id})"><path d="M${-r} ${-r * .15}C${-r * .5} ${-r * .75} ${-r * .1} ${-r * .55} ${r * .02} ${-r * .28}S${-r * .32} ${r * .1} ${-r * .3} ${r * .36}S${-r * .62} ${r * .5} ${-r * .72} ${r * .2}ZM${r * .25} ${-r * .82}C${r * .9} ${-r * .7} ${r * 1.05} ${-r * .1} ${r * .74} ${r * .02}S${r * .3} ${-r * .2} ${r * .28} ${-r * .42}ZM${r * .22} ${r * .3}C${r * .5} ${r * .12} ${r * .8} ${r * .36} ${r * .6} ${r * .66}S${r * .2} ${r * .62} ${r * .22} ${r * .3}Z" fill="${lit(c, .12)}"/><circle cx="${-r * .34}" cy="${-r * .22}" r="${r * 1.22}" fill="none" stroke="${dim(c, .35)}" stroke-width="${r * .46}" opacity=".38"/></g><g fill="none" stroke="#fff" stroke-width="2" opacity=".85">${el(.38)}${el(.78)}<path d="M${-r} 0H${r}M${-r * .87} ${-r * .5}H${r * .87}M${-r * .87} ${r * .5}H${r * .87}"/></g></g>` + node(7.6, 7.6); },
  // a robot arm lifting a part off the line
  6: c => { const J = [P(3.4, 5.6, 2.5), P(2.6, 4.8, 7), P(7.1, 4.2, 7.7), P(7.4, 4.5, 5.3)], seg = (a, b, w, k) => L(`M${a.join(' ')}L${b.join(' ')}`, dim(k, .3), w) + L(`M${a[0] - w * .11} ${a[1] - w * .13}L${b[0] - w * .11} ${b[1] - w * .13}`, k, w * .7);
    const j = ([x, y], r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}"/><circle cx="${x}" cy="${y}" r="${r * .48}" fill="${GOLD}"/>`, g = J[3];
    return box(5, 0, Z, 4.6, 10, .3, dim(c, .3)) + top(5, 0, Z + .3, L('M.5 1H4.1M.5 2.6H4.1M.5 8H4.1M.5 9.3H4.1', '#fff', .1, ' opacity=".35"')) + box(6.1, 1, Z + .3, 1.9, 1.7, 1.5, IVORY, 1.5) + box(6.6, 3.7, Z + 1.7, 1.9, 1.7, 1.5, IVORY) + shade(quad(6.6, 3.7, 1.9, 1.7), Z + .3, .6, .2)
      + disc(3.2, 5.8, Z, 2.1, .7, INK, 1) + disc(3.2, 5.8, Z + .7, 1.4, .9, STEEL) + seg(J[0], J[1], 27, IVORY) + seg(J[1], J[2], 22, IVORY) + seg(J[2], [g[0], g[1] - 6], 15, STEEL)
      + L(`M${g[0] - 21} ${g[1] + 26}V${g[1] + 4}H${g[0] + 21}V${g[1] + 26}`, INK, 7) + j(J[0], 15) + j(J[1], 15) + j(J[2], 12); },
  // a flowchart: start, a step, a decision that loops back
  7: c => { const pill = [...ring(2.6, 1.9, .85, 12, 1.5708, 4.7124), ...ring(5, 1.9, .85, 12, -1.5708, 1.5708)], line = (d, k) => top(0, 0, Z, L(d, '#fff', .24)) ;
    return line('M3.8 2.6V7.4M5.8 7.4H8.4V4.9H5.8') + top(0, 0, Z, `<path d="M6.35 4.45L5.5 4.9L6.35 5.35Z" fill="#fff"/>`) + prism(pill, Z, .95, MINT, .95) + top(0, 0, Z + .95, R(2.7, 1.72, 2.2, .3, INK, .15, ' opacity=".7"'))
      + box(1.75, 3.95, Z, 4.1, 1.6, .95, IVORY, .95) + top(1.75, 3.95, Z + .95, R(.55, .42, 2.9, .26, INK, .13, ' opacity=".7"') + R(.55, .92, 1.9, .26, INK, .13, ' opacity=".7"'))
      + prism([[3.8, 6.05], [5.95, 7.85], [3.8, 9.65], [1.65, 7.85]], Z, .95, GOLD, .95) + top(0, 0, Z + .95, L('M3.35 7.4a.5.5 0 1 1 .72.5c-.22.1-.27.2-.27.45', INK, .24) + `<circle cx="3.8" cy="8.75" r=".16" fill="${INK}"/>`); },
  // a laptop with a program on its screen
  8: () => laptop([[.4, 1.5, '#ff9ec7'], [2.2, 2.2, '#f7f2e2']], [[.9, 1.2, MINT], [2.4, 2.8, GOLD]], [[1.4, 3, '#f7f2e2']], [[1.4, 1.1, '#ff9ec7'], [2.8, 1.6, MINT]], [[.4, 1.9, '#ff9ec7']]),
  // tables kept on three discs
  9: c => [0, 1, 2].map(i => { const z = Z + i * 1.75, [x, y] = P(5, 5, z + .95); return disc(5, 5, z, 3.55, 1.45, i === 1 ? GOLD : IVORY, i ? 0 : 3) + (i < 2 ? disc(5, 5, z + 1.45, 3.3, .3, dim(c, .4)) : '') + [-1.9, -1.35].map((k, n) => `<circle cx="${f(x + k * U * .9)}" cy="${f(y + Math.sqrt(1 - (k * .9 / (3.55 * 1.2247)) ** 2) * 3.55 * .7071 * U - 2)}" r="3.6" fill="${n ? c : INK}"/>`).join(''); }).join('')
    + top(5, 5, Z + 4.95, `<ellipse rx="2.7" ry="2.7" fill="none" stroke="${c}" stroke-width=".16" opacity=".55"/><path d="M-1.6 -1.3H1.6V1.3H-1.6ZM-1.6 -.45H1.6M-1.6 .4H1.6M-.4 -1.3V1.3" fill="#fff" stroke="${INK}" stroke-width=".16"/>`),
  // an AND gate: two switches in, a lamp out
  10: c => { const wire = (x, y, w) => box(x, y - .25, Z, w, .5, .3, GOLD), sw = y => box(.5, y - .85, Z, 1.7, 1.7, .7, INK, .7) + box(1.2, y - .55, Z + .7, .75, 1.1, .45, GOLD);
    const D = [[3.1, 2.2], [4.9, 2.2], ...ring(4.9, 5, 2.8, 24, -1.5708, 1.5708), [4.9, 7.8], [3.1, 7.8]];
    return wire(2.1, 3.4, 1.2) + wire(2.1, 6.6, 1.2) + sw(3.4) + sw(6.6) + wire(7.6, 5, .9) + prism(D, Z, 1.2, IVORY, 1.2) + top(0, 0, Z + 1.2, `<text x="5.2" y="5.6" text-anchor="middle" font-family="Jost, sans-serif" font-weight="600" font-size="1.65" fill="${INK}">AND</text>`) + disc(8.8, 5, Z, .85, .5, INK, .9) + disc(8.8, 5, Z + .5, .62, .85, GOLD); },

  cards: () => [[1.1, 2.6, 0, MINT], [1.7, 2, .75, GOLD], [2.3, 1.4, 1.5, IVORY]].map(([x, y, z, k], i) => box(x, y, Z + z, 6.6, 5.6 + .8, .45, k, i ? 0 : 1)).join('') + top(2.3, 1.4, Z + 1.95, R(.6, .6, 5.4, 5.2, 'none', .3, ` stroke="${INK}" stroke-width=".12" opacity=".35"`) + L('M2.5 2.5a.85.85 0 1 1 1.25.78c-.36.2-.45.36-.45.75', INK, .36) + `<circle cx="3.3" cy="4.75" r=".24" fill="${INK}"/>`),
  terms: c => box(1.1, 1.3, Z, 8, 7.4, .4, GOLD, 1.9) + box(1.1, 1.5, Z + .4, 7.7, 6.9, 1.2, ['#fff', '#e4dcc4', '#cfc6ab']) + left(1.1, 8.4, Z + 1.6, L('M.2 .35H7.5M.2 .65H7.5M.2 .95H7.5', '#b8ae90', .07)) + box(1.1, 1.3, Z + 1.6, 8, 7.4, .4, GOLD) + top(1.1, 1.3, Z + 2, R(0, 0, 1.1, 7.4, dim(GOLD, .22)) + R(2.1, 1.4, 5, 2.7, IVORY, .25) + `<text x="4.6" y="3.4" text-anchor="middle" font-family="Jost, sans-serif" font-weight="600" font-size="1.9" fill="${INK}">A–Z</text>` + R(2.1, 5, 3.4, .32, '#6d4600', .16) + R(2.1, 5.7, 2.3, .32, '#6d4600', .16)),
  tools: () => box(.9, 2, Z, 8.2, 6, 1.1, INK, 1.1) + [...'01000011'].map((b, i) => { const on = b === '1', x = 1.45 + (i % 4) * 1.9, y = 2.6 + (i > 3 ? 2.7 : 0); return top(x, y, Z + 1.1, R(0, 0, 1.4, 2.1, '#1e4a42', .7)) + disc(x + .7, y + (on ? .7 : 1.4), Z + 1.1, .55, .6, on ? GOLD : STEEL); }).join(''),
  test: c => box(1, .9, Z, 6, 8.2, .3, IVORY, .5) + top(1, .9, Z + .3, [0, 1, 2, 3].map(i => R(.7, 1 + i * 1.75, 3.6, .28, INK, .14, ' opacity=".65"') + [0, 1, 2, 3].map(k => `<circle cx="${.95 + k * 1.05}" cy="${1.95 + i * 1.75}" r=".3" fill="${k === [1, 3, 0, 2][i] ? c : 'none'}" stroke="${INK}" stroke-width=".1"/>`).join('')).join('')) + disc(7.4, 3.4, Z, 2.1, .9, GOLD, 1) + disc(7.4, 3.4, Z + .9, 1.75, .06, '#ffffff') + top(7.4, 3.4, Z + .96, `<path d="M0 0L0 -1.45A1.45 1.45 0 0 1 1.26 .72Z" fill="${lit(GOLD, .35)}"/>` + L('M0 -1.1V0L.85 .5', INK, .22)),
  guided: () => [0, 1, 2, 3].map(i => box(.9 + i * 2.05, 1.8, Z, 2.05, 6.4, 1 + i * 1.15, i === 3 ? GOLD : [IVORY, MINT, IVORY][i], i ? 0 : 1)).join('') + (() => { const a = P(8.1, 5, Z + 4.45), b = P(8.1, 5, Z + 8.2); return L(`M${a.join(' ')}V${b[1]}`, INK, 5) + `<path d="M${b[0] + 2} ${b[1]}l42 13l-42 15z" fill="#fff"/>`; })(),
  exam: () => box(2.9, 2.3, Z, 4, 2.6, .35, INK, .6) + box(4.4, 3, Z + .35, 1, .7, 1.4, STEEL) + box(.9, 3, Z + 1.5, 8.2, .7, 5.3, INK) + left(.9, 3.7, Z + 6.8, R(.3, .3, 7.6, 4.7, '#0e5a4c', .2) + L('M1.2 1.4L2.3 2.25L1.2 3.1M3 3.15H4.5', MINT, .34) + R(5.3, 1.3, 1.9, .3, GOLD, .15) + R(5.3, 2, 1.3, .3, IVORY, .15)) + box(1, 6.2, Z, 5.4, 2.4, .35, STEEL, .4) + top(1, 6.2, Z + .35, [0, 1, 2].map(r => Array.from({length: 8}, (_, k) => R(.3 + k * .61, .28 + r * .64, .46, .46, '#fff', .08)).join('')).join('')) + box(7, 5.6, Z, 2.3, 3.5, .15, IVORY, .3) + top(7, 5.6, Z + .15, [0, 1, 2, 3].map(i => R(.35, .5 + i * .7, i % 2 ? 1 : 1.55, .2, INK, .1, ' opacity=".6"')).join('')),
  class: c => [[1, .9, IVORY], [5.6, .9, MINT], [1, 5.3, GOLD], [5.6, 5.3, IVORY]].map(([x, y, k], i) => box(x, y, Z, 3.5, 3.8, .5, INK, .7) + top(x, y, Z + .5, R(.25, .25, 3, 3.3, k, .2) + (i % 2 ? L('M.9 1.9L1.5 2.5L2.6 1.2', INK, .3) : R(.65, .8, 2.2, .28, INK, .14) + R(.65, 1.5, 2.2, .28, INK, .14, ' opacity=".5"') + R(.65, 2.2, 1.4, .28, INK, .14, ' opacity=".5"')))).join(''),
  runner: () => box(1.2, 1.2, Z, 7.6, 7.6, 1.1, INK, 1.6) + (() => { const a = [[1.7, 1.7], [8.3, 1.7], [8.3, 8.3], [1.7, 8.3]], b = [[2.3, 2.3], [7.7, 2.3], [7.7, 7.7], [2.3, 7.7]], q = (i, j, k) => poly([P(...a[i], Z + 1.1), P(...a[j], Z + 1.1), P(...b[j], Z + 3), P(...b[i], Z + 3)], k); return q(3, 2, dim(GOLD, .14)) + q(1, 2, dim(GOLD, .38)) + poly(b.map(p => P(...p, Z + 3)), lit(GOLD, .16)); })() + top(0, 0, Z + 3, `<path d="M4 3.35L6.9 5L4 6.65Z" fill="${INK}" stroke="${INK}" stroke-width=".4" stroke-linejoin="round"/>`),
  notes: c => box(1.3, 1.2, Z, 6.6, 7.8, .3, STEEL, .5) + box(1.8, .9, Z + .3, 6.6, 7.8, .3, IVORY) + top(1.8, .9, Z + .6, R(.7, .8, 3.4, .5, INK, .2) + R(.55, 2.1, 4.6, .72, GOLD, .15) + [2.35, 3.4, 4.3, 5.2, 6.1].map((y, i) => R(.7, y, [4.2, 5.1, 4.4, 5, 3][i], .26, INK, .13, ' opacity=".6"')).join('')) + box(7.4, 5.2, Z + .6, .9, 3.6, .7, GOLD, .7) + box(7.4, 8.8, Z + .6, .9, .6, .7, INK),
  python: () => laptop([[.4, 1.3, GOLD], [2, 1.6, '#f7f2e2']], [[1, 2, '#8fc6ff'], [3.3, 1.2, MINT]], [[1, 3.2, '#f7f2e2']], [[.4, 1.6, GOLD]], [[1, 2.4, '#8fc6ff']]),
};
// one small drawing for each simulation and calculator, in the same hand (name: s- and its id)
const word = (x, y, t, size, c = INK) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Jost, sans-serif" font-weight="600" font-size="${size}" fill="${c}">${t}</text>`;
const sheet = (x, y, w, d, inner) => box(x, y, Z, w, d, .35, IVORY, .5) + top(x, y, Z + .35, inner);
const bars = (list, c) => list.map(([h, k], i) => box(.9 + i * 1.42, 4.1, Z, 1.12, 1.5, h, k || lit(c, .55), 1.6)).join('');
Object.assign(PARTS, {
  's-binary': PARTS.tools, 's-packets': PARTS[2], 's-fde': PARTS[3], 's-gates': PARTS[10],
  // a picture made of pixels
  's-images': () => { const rows = ['sssssss', 'swwssys', 'sssssss', 'ssgssss', 'sgggsgs', 'gggggGG', 'GGGGGGG'], K = {s: '#79b8f0', w: '#ffffff', y: GOLD, g: '#3f9d6a', G: '#2c7a50'}; return rows.map((r, y) => [...r].map((k, x) => box(1 + x * 1.15, 1 + y * 1.15, Z, 1.08, 1.08, k === 's' ? .45 : k === 'y' || k === 'w' ? 1 : .8, K[k])).join('')).join(''); },
  // a long row of pixels becomes three short blocks
  's-compression': c => ['#ff8f70', '#ff8f70', '#ff8f70', '#ff8f70', MINT, MINT, GOLD, GOLD].map((k, i) => box(.9 + i * 1.04, 1.5, Z, .96, 1.9, .6, k, .6)).join('') + top(0, 0, Z, L('M5 4.3V5.5M4.3 5L5 5.7L5.7 5', '#fff', .26)) + [['4', '#ff8f70'], ['2', MINT], ['2', GOLD]].map(([n, k], i) => box(1.3 + i * 2.6, 6.3, Z, 2.1, 2.1, 1.3, k, 1.3) + top(1.3 + i * 2.6, 6.3, Z + 1.3, word(1.05, 1.6, n, 1.6))).join(''),
  // a byte with one bit flipped on the way
  's-errors': () => [...'01101001'].map((b, i) => { const X = 1.1 + (i % 4) * 2, Y = 2.1 + (i > 3 ? 2.9 : 0), bad = i === 6, h = bad ? 1.8 : .7; return box(X, Y, Z, 1.75, 2.4, h, bad ? '#f0674f' : IVORY, h) + top(X, Y, Z + h, (b === '1' ? one : zero)(.88, 1.2, bad ? '#fff' : INK, .26)); }).join(''),
  // a padlock on a chip
  's-encrypt': () => { const [x, y] = P(5, 5.5, Z + 4), s = (k, w) => `<path d="M${x - 33} ${y + 4}V${y - 26}a33 33 0 0 1 66 0V${y + 4}" fill="none" stroke="${k}" stroke-width="${w}"/>`; return shade(quad(2.2, 3.8, 5.6, 3.4), Z, 3.6, .3) + s('#8fa5a2', 15) + s('#e6efec', 8) + box(2.2, 3.8, Z, 5.6, 3.4, 3.7, GOLD) + left(2.2, 7.2, Z + 3.7, `<circle cx="2.8" cy="1.5" r=".55" fill="${INK}"/><path d="M2.5 1.6H3.1L3.3 2.8H2.3Z" fill="${INK}"/>`); },
  's-sort': c => bars([[1.6], [3.1], [5, GOLD], [3.8, GOLD], [5.6], [6.3]], c),
  's-search': c => [0, 1, 2, 3, 4, 5].map(i => box(.8 + i * 1.42, 4, Z, 1.2, 2.2, i === 3 ? 1.9 : .9, i === 3 ? GOLD : IVORY, .9) + top(.8 + i * 1.42, 4, Z + (i === 3 ? 1.9 : .9), word(.6, 1.45, [3, 8, 12, 17, 24, 31][i], .92))).join('') + (() => { const [x, y] = P(5.7, 5, Z + 3.4); return L(`M${x + 24} ${y + 24}L${x + 50} ${y + 50}`, INK, 12) + `<circle cx="${x}" cy="${y}" r="31" fill="#dff3ff" fill-opacity=".28" stroke="${INK}" stroke-width="8"/><circle cx="${x}" cy="${y}" r="31" fill="none" stroke="#e6efec" stroke-width="3"/>`; })(),
  's-trace': c => sheet(1, 1, 8, 8, R(0, 0, 8, 1.6, c, .1) + R(0, 4.8, 8, 1.6, lit(GOLD, .35)) + L('M0 3.2H8M0 4.8H8M0 6.4H8M2.67 0V8M5.33 0V8', INK, .09, ' opacity=".5"') + ['x', 'i', 'OUT'].map((t, i) => word(1.33 + i * 2.67, 1.15, t, 1, '#fff')).join('') + [[1, 2.8, '2'], [4, 2.8, '1'], [1, 4.4, '4'], [4, 4.4, '2'], [1, 6, '8'], [4, 6, '3'], [6.67, 6, '8']].map(([x, y, t]) => word(x + .3, y, t, 1.05)).join('')),
  's-logic': c => sheet(1, 1, 8, 8, R(0, 0, 8, 1.6, INK, .1) + ['A', 'B', 'X'].map((t, i) => word(1.33 + i * 2.67, 1.18, t, 1.1, '#fff')).join('') + [0, 1, 2, 3].map(r => [r >> 1, r & 1, r === 3 ? 1 : 0].map((b, i) => `<circle cx="${1.33 + i * 2.67}" cy="${2.4 + r * 1.6}" r=".56" fill="${b ? (i === 2 ? GOLD : MINT) : '#d9d3bf'}"/>` + word(1.33 + i * 2.67, 2.76 + r * 1.6, b, .98)).join('')).join('')),
  // the same number three ways
  's-convert': () => [[.9, .9, 'B5', MINT, 1.9], [5.3, .9, '181', IVORY, 1.5]].map(([x, y, t, k, z]) => box(x, y, Z, 3.8, 3.4, 1.4, k, 1.4) + top(x, y, Z + 1.4, word(1.9, 2.25, t, z))).join('') + box(.9, 5.5, Z, 8.2, 3, 1.4, GOLD, 1.4) + top(.9, 5.5, Z + 1.4, word(4.1, 1.95, '1011 0101', 1.5)),
  's-add': c => ['0101', '0011', '1000'].map((row, y) => [...row].map((b, x) => { const X = 1.2 + x * 1.95, Y = .9 + y * 2.75 + (y === 2 ? .5 : 0), h = y === 2 ? 1.5 : .7; return box(X, Y, Z, 1.7, 2.1, h, y === 2 ? GOLD : IVORY, h) + top(X, Y, Z + h, (b === '1' ? one : zero)(.85, 1.05, INK, .24)); }).join('')).join(''),
  's-twos': () => box(.9, 1, Z, 4.6, 3.6, 1.7, MINT, 1.7) + top(.9, 1, Z + 1.7, word(2.25, 2.4, '+75', 1.9)) + box(4.4, 5.3, Z, 4.6, 3.6, .8, '#ff8f70', .8) + top(4.4, 5.3, Z + .8, word(2.25, 2.4, '−75', 1.9)) + top(0, 0, Z, L('M3.2 5.4V7.1H4M7 4.6V3H6', '#fff', .2)),
  's-filesize': () => [['GB', 4.4, GOLD, .9], ['MB', 2.2, MINT, 3.8], ['KB', .8, IVORY, 6.7]].map(([t, h, k, x]) => box(x, 3.2, Z, 2.4, 3.6, h, k, 2) + top(x, 3.2, Z + h, word(1.2, 2.2, t, 1.35))).join(''),
});
// one for each lesson that has no drawing above (name: l- and the lesson's number); the rest share one, see LESSON
const CORAL = '#ff8f70', gate = (x, y, w, d, t, size) => prism([[x, y], [x + w * .4, y], ...ring(x + w * .4, y + d / 2, d / 2, 20, -1.5708, 1.5708), [x + w * .4, y + d], [x, y + d]], Z, 1.1, IVORY, 1.1) + top(0, 0, Z + 1.1, word(x + w * .42, y + d / 2 + size * .35, t, size));
Object.assign(PARTS, {
  // a printer at work, and a keyboard
  'l-3.2': () => box(2.2, .9, Z, 6, 3.6, 2.2, STEEL, 1.8) + top(2.2, .9, Z + 2.2, R(.7, .5, 4.6, 1.1, INK, .2)) + box(3, 1.2, Z + 2.2, 4.4, .16, 2.3, IVORY) + left(2.2, 4.5, Z + 2.2, R(.6, .9, 4.8, .5, INK, .1) + `<circle cx="5.4" cy=".45" r=".18" fill="${MINT}"/>`) + box(2.9, 4.5, Z + .5, 4.6, 1.5, .12, IVORY) + top(2.9, 4.5, Z + .62, R(.4, .35, 3, .22, INK, .1, ' opacity=".5"') + R(.4, .8, 2.2, .22, INK, .1, ' opacity=".5"')) + box(1, 6.7, Z, 6.2, 2.4, .35, INK, .4) + top(1, 6.7, Z + .35, [0, 1, 2].map(r => Array.from({length: 9}, (_, k) => R(.25 + k * .64, .25 + r * .66, .5, .5, r === 1 && k === 4 ? GOLD : '#dfe9e5', .08)).join('')).join('')) + disc(8.4, 7.9, Z, .75, .5, IVORY, .5),
  // memory in its slots, and a disc
  'l-3.3': () => [1, 2.5, 4].map((y, i) => box(.8, y, Z, 8.4, .5, 2.7, i === 1 ? '#1e8a72' : '#14685a', 2) + left(.8, y + .5, Z + 2.7, Array.from({length: 5}, (_, k) => R(.4 + k * 1.58, .45, 1.2, 1.2, '#06231d', .1)).join('') + R(.2, 2.25, 8, .35, GOLD))).join('') + disc(6.6, 7.3, Z, 2, .3, STEEL, .5) + top(6.6, 7.3, Z + .3, `<circle r="1.5" fill="none" stroke="#9fc4ff" stroke-width=".5"/><circle r=".6" fill="${INK}"/>`),
  // a router
  'l-3.4': () => { const rod = x => { const a = P(x, 3, Z + 1.5), b = P(x, 3, Z + 6.2); return L(`M${a.join(' ')}V${b[1]}`, INK, 8) + L(`M${a[0] - 1.6} ${a[1]}V${b[1]}`, '#6f8d88', 2) + `<path d="M${b[0] - 17} ${b[1] - 9}a24 24 0 0 1 34 0M${b[0] - 27} ${b[1] - 19}a38 38 0 0 1 54 0" fill="none" stroke="${MINT}" stroke-width="4.5" stroke-linecap="round"/>`; };
    return rod(2.6) + rod(7.6) + box(1.2, 3, Z, 7.8, 4.6, 1.5, IVORY, 1.5) + left(1.2, 7.6, Z + 1.5, [0, 1, 2, 3].map(i => R(.7 + i * 1.25, .45, .85, .7, INK, .1)).join('') + `<circle cx="6.3" cy=".8" r=".2" fill="${GOLD}"/><circle cx="7" cy=".8" r=".2" fill="#2fb36e"/>`) + top(1.2, 3, Z + 1.5, R(.7, .6, 6.4, 3.4, 'none', .4, ` stroke="${INK}" stroke-width=".12" opacity=".3"`)) + top(0, 0, Z, L('M2.4 7.8V10M3.6 7.8V9.2H6V10', GOLD, .26)); },
  // a program turned into machine code
  'l-4.2': () => box(.8, 1, Z, 4.2, 7.6, .4, INK, .5) + top(.8, 1, Z + .4, [[.5, 1.9, CORAL], [.5, 2.9, MINT], [1.1, 2.3, GOLD], [1.1, 1.6, IVORY], [.5, 2.4, CORAL], [.5, 1.4, MINT]].map(([x, w, k], i) => R(x, .8 + i * 1.08, w, .42, k, .2)).join('')) + top(0, 0, Z, L('M5.3 4.9H6.3M5.9 4.3L6.5 4.9L5.9 5.5', '#fff', .28)) + ['01', '10', '11'].flatMap((r, y) => [...r].map((b, x) => box(6.7 + x * 1.3, 1.6 + y * 2.3, Z, 1.15, 1.9, b === '1' ? 1.5 : .6, b === '1' ? GOLD : IVORY, .8) + top(6.7 + x * 1.3, 1.6 + y * 2.3, Z + (b === '1' ? 1.5 : .6), (b === '1' ? one : zero)(.57, .95, INK, .22)))).join(''),
  // coins, and the chain of blocks that records them
  'l-5.2': () => [0, 1, 2].map(i => (i ? top(0, 0, Z, L(`M${.9 + i * 2.8} 7.4H${1.7 + i * 2.8}`, '#fff', .34)) : '') + box(.9 + i * 2.9, 6.3, Z, 2.1, 2.2, 1.4, [IVORY, MINT, IVORY][i], 1.4) + left(.9 + i * 2.9, 8.5, Z + 1.4, R(.3, .35, 1.5, .2, INK, .1, ' opacity=".6"') + R(.3, .8, 1, .2, INK, .1, ' opacity=".6"'))).join('') + [[3.2, 3.2, 5], [6.9, 2.7, 3]].map(([x, y, n]) => Array.from({length: n}, (_, i) => disc(x, y, Z + i * .55, 1.75, .5, i % 2 ? '#e0a02c' : GOLD, i ? 0 : 1.6)).join('') + top(x, y, Z + (n - 1) * .55 + .5, `<circle r="1.3" fill="none" stroke="#8a5a08" stroke-width=".14"/>` + word(0, .55, '1', 1.6, '#8a5a08'))).join(''),
  // a firewall in front of a machine
  'l-5.3': () => box(2.4, 1, Z, 5.2, 3.4, 2.6, STEEL, 2) + left(2.4, 4.4, Z + 2.6, R(.5, .5, 4.2, .3, INK, .1) + R(.5, 1.1, 4.2, .3, INK, .1)) + top(2.4, 1, Z + 2.6, L('M1.8 1.7L2.5 2.4L3.7 1.1', '#1c8a56', .4)) + [0, 1, 2, 3].map(r => { let o = '', x = .6; const step = 2.2; for (let i = 0; i < 5; i++) { const w = r % 2 && (i === 0 || i === 4) ? 1.05 : step - .05; if (!(r % 2) && i > 3) break; o += box(x, 6.7, Z + r * .95, w, 1.2, .9, (i + r) % 3 ? '#e8694c' : '#f58a63', r || i ? 0 : 0); x += w + .06; } return (r ? '' : shade(quad(.6, 6.7, 8.8, 1.2), Z, 3, .28)) + o; }).join(''),
  // a greenhouse that looks after itself
  'l-6.1': () => { const face = (p, o) => poly(p, '#dff7ff', ` opacity="${o}" stroke="#fff" stroke-width="2.4" stroke-linejoin="round"`), h = Z + 3.2, r = Z + 5; const leaf = (x, y, k) => { const [a, b] = P(x, y, Z + .8); return `<path d="M${a} ${b}V${b - 26}" stroke="#2f7d46" stroke-width="4"/><path d="M${a} ${b - 14}c-20 -2 -24 -16 -24 -22c14 0 24 8 24 22zM${a} ${b - 20}c18 -2 24 -16 24 -24c-14 0 -24 10 -24 24z" fill="${k}"/>`; };
    return box(1.4, 1.4, Z, 7.2, 6.4, .6, '#7a4f2c', 1.4) + leaf(3.4, 3.4, '#4fb86d') + leaf(6.4, 3.6, '#3f9d5a') + leaf(3.6, 6, '#3f9d5a') + leaf(6.6, 6.2, '#4fb86d') + face([P(8.6, 1.4, Z + .6), P(8.6, 7.8, Z + .6), P(8.6, 7.8, h), P(8.6, 4.6, r), P(8.6, 1.4, h)], .32) + face([P(1.4, 7.8, Z + .6), P(8.6, 7.8, Z + .6), P(8.6, 7.8, h), P(1.4, 7.8, h)], .3) + face([P(1.4, 7.8, h), P(8.6, 7.8, h), P(8.6, 4.6, r), P(1.4, 4.6, r)], .42) + L(`M${P(3.8, 7.8, Z + .6).join(' ')}L${P(3.8, 7.8, h).join(' ')}L${P(3.8, 4.6, r).join(' ')}M${P(6.2, 7.8, Z + .6).join(' ')}L${P(6.2, 7.8, h).join(' ')}L${P(6.2, 4.6, r).join(' ')}`, '#fff', 2.2) + box(1, 8.6, Z, 2.6, 1, .9, INK, .6) + left(1, 9.6, Z + .9, R(.3, .25, 1.2, .4, MINT, .1) + `<circle cx="2" cy=".45" r=".17" fill="${GOLD}"/>`); },
  // a small neural network
  'l-6.3': () => { const A = [[1.7, 2.6], [1.7, 5], [1.7, 7.4]], B = [[5, 1.5], [5, 3.9], [5, 6.3], [5, 8.6]], D = [[8.3, 3.8], [8.3, 6.4]], j = (a, b) => a.map(p => b.map(q => `M${p.join(' ')}L${q.join(' ')}`).join('')).join(''); return top(0, 0, Z, L(j(A, B) + j(B, D), '#fff', .1, ' opacity=".75"') + L('M1.7 5L5 3.9L8.3 3.8', GOLD, .26)) + [...A.map(p => [p, IVORY]), ...B.map(p => [p, MINT]), ...D.map(p => [p, GOLD])].sort((a, b) => a[0][0] + a[0][1] - b[0][0] - b[0][1]).map(([p, k]) => disc(...p, Z, .85, .9, k, .9)).join(''); },
  // the four stages, one after another and round again
  'l-7.1': () => top(0, 0, Z, L('M4.5 2.7H5.6M5.1 2.1L5.7 2.7L5.1 3.3M7.3 4.5V5.6M6.7 5.1L7.3 5.7L7.9 5.1M5.5 7.3H4.4M4.9 6.7L4.3 7.3L4.9 7.9', '#fff', .26)) + [[1, 1, IVORY, 1], [5.9, 1, MINT, 2], [1, 5.9, IVORY, 4], [5.9, 5.9, GOLD, 3]].map(([x, y, k, n]) => box(x, y, Z, 3.2, 3.2, 1.2, k, 1.2) + top(x, y, Z + 1.2, word(1.6, 2.4, n, 2.1))).join(''),
  // a structure diagram
  'l-7.2': () => top(0, 0, Z, L('M5 3.4V4.9M2 6.4V4.9H8V6.4M5 4.9V6.4', '#fff', .24)) + box(3.2, 1, Z, 3.6, 2.2, 1.5, GOLD, 1.5) + top(3.2, 1, Z + 1.5, R(.6, .7, 2.4, .3, INK, .15, ' opacity=".7"') + R(.6, 1.25, 1.6, .3, INK, .15, ' opacity=".7"')) + [.8, 3.8, 6.8].map((x, i) => box(x, 6.4, Z, 2.3, 2.3, .9, i === 1 ? MINT : IVORY, .9) + top(x, 6.4, Z + .9, R(.4, .6, 1.5, .28, INK, .14, ' opacity=".7"') + R(.4, 1.2, 1, .28, INK, .14, ' opacity=".7"'))).join(''),
  // a form checked before it is let in
  'l-7.4': c => sheet(.9, 1, 5.4, 8, [0, 1, 2].map(i => R(.6, .8 + i * 2.35, 2, .34, INK, .15, ' opacity=".6"') + R(.6, 1.4 + i * 2.35, 4.2, .95, '#fff', .15, ` stroke="${i === 1 ? '#d0422c' : c}" stroke-width=".14"`)).join('')) + [[7.9, 2.5, '#2fb36e', 'M-.65 .05L-.15 .55L.75 -.5'], [7.9, 6.6, '#e8573f', 'M-.65 0H.65M0 -.65V.65']].map(([x, y, k, d]) => disc(x, y, Z, 1.35, .8, k, .8) + top(x, y, Z + .8, L(d, '#fff', .34))).join(''),
  // normal data in the middle, the boundary at each end, wrong data outside
  'l-7.5': () => [[CORAL, .6], [GOLD, 1.4], [MINT, 2.2], [MINT, 2.2], [MINT, 2.2], [GOLD, 1.4], [CORAL, .6]].map(([k, h], i) => box(.75 + i * 1.23, 3.2, Z, 1.12, 3.2, h, k, h)).join('') + top(0, 0, Z, L('M2 7.4H8M2 7V7.8M8 7V7.8', '#fff', .2)),
  // a program with one wrong line
  'l-7.7': () => box(1, 1, Z, 7, 8, .4, INK, .6) + top(1, 1, Z + .4, R(0, 3.35, 7, 1.15, '#8a2b22') + [[.6, 3, MINT], [1.2, 3.6, IVORY], [1.2, 2.4, GOLD], [1.2, 4.2, '#ffd0c4'], [1.2, 3, IVORY], [.6, 1.7, MINT]].map(([x, w, k], i) => R(x, .75 + i * 1.05, w, .4, k, .2)).join('')) + disc(8, 5.1, Z + .4, 1.25, .7, '#e8573f', .7) + top(8, 5.1, Z + 1.1, L('M-.6 0H.6M0 -.6V.6', '#fff', .32)),
  // a variable: a named box that holds one value
  'l-8.1a': () => box(1.6, 1.8, Z, 6, 5.6, .3, '#a87722', 2) + poly([P(1.6, 1.8, Z + .3), P(7.6, 1.8, Z + .3), P(7.6, 1.8, Z + 3), P(1.6, 1.8, Z + 3)], '#c98f2c') + poly([P(1.6, 1.8, Z + .3), P(1.6, 7.4, Z + .3), P(1.6, 7.4, Z + 3), P(1.6, 1.8, Z + 3)], '#b37a1e') + box(3.1, 3.2, Z + .3, 3, 2.8, 4.1, IVORY) + top(3.1, 3.2, Z + 4.4, word(1.5, 2.1, '7', 2.1)) + poly([P(1.6, 7.4, Z), P(7.6, 7.4, Z), P(7.6, 7.4, Z + 3), P(1.6, 7.4, Z + 3)], GOLD) + poly([P(7.6, 1.8, Z), P(7.6, 7.4, Z), P(7.6, 7.4, Z + 3), P(7.6, 1.8, Z + 3)], '#b98528') + left(1.6, 7.4, Z + 3, R(.7, .65, 4.6, 1.75, '#fff6dc', .2) + word(3, 1.95, 'Score', 1.35)),
  // a string, letter by letter
  'l-8.1c': () => [...'HELLO'].map((t, i) => box(.8 + i * 1.72, 2.6, Z, 1.56, 2.6, i ? .9 : 1.9, i ? IVORY : GOLD, 1) + top(.8 + i * 1.72, 2.6, Z + (i ? .9 : 1.9), word(.78, 1.85, t, 1.6))).join('') + top(0, 0, Z, [1, 2, 3, 4, 5].map((n, i) => word(1.58 + i * 1.72, 7.2, n, 1.3, '#fff')).join('')),
  // a program that calls its own small programs
  'l-8.1d': () => top(0, 0, Z, L('M4.6 3H6M5.5 2.5L6.1 3L5.5 3.5M4.6 6.8H6M5.5 6.3L6.1 6.8L5.5 7.3', '#fff', .24)) + box(.8, .9, Z, 3.6, 8.1, .5, INK, .6) + top(.8, .9, Z + .5, [[.5, 2, IVORY], [.5, 2.6, GOLD], [.5, 1.6, IVORY], [.5, 2.2, IVORY], [.5, 2.6, MINT], [.5, 1.6, IVORY]].map(([x, w, k], i) => R(x, .8 + i * 1.15, w, .46, k, .22)).join('')) + [[1.3, GOLD], [5.3, MINT]].map(([y, k]) => box(6.2, y, Z, 3, 3.2, 1.6, k, 1.5) + top(6.2, y, Z + 1.6, [0, 1, 2].map(i => R(.5, .65 + i * .7, 2 - i * .4, .3, INK, .14, ' opacity=".7"')).join(''))).join(''),
  // an array: numbered places, one of them picked
  'l-8.2': () => [0, 1, 2].map(y => [0, 1, 2, 3].map(x => { const on = x === 2 && y === 1, h = on ? 1.3 : .7; return box(.95 + x * 2.05, 1.6 + y * 2.35, Z, 1.85, 2.1, h, on ? GOLD : IVORY, h) + top(.95 + x * 2.05, 1.6 + y * 2.35, Z + h, word(.92, 1.5, [[4, 9, 2, 7], [1, 5, 8, 3], [6, 0, 4, 2]][y][x], 1.35)); }).join('')).join(''),
  // papers in a folder
  'l-8.3': () => box(1.2, 2.4, Z, 7.6, .4, 5, '#d9962a', 1.5) + box(1.7, 3, Z, 6.6, .3, 5.4, '#ffffff') + left(1.7, 3.3, Z + 5.4, [0, 1, 2].map(i => R(.8, .6 + i * .6, [4.6, 3.6, 4][i], .24, INK, .1, ' opacity=".55"')).join('')) + box(1.7, 3.9, Z, 6.6, .3, 4.6, IVORY) + left(1.7, 4.2, Z + 4.6, R(.8, .45, 3.4, .28, INK, .1, ' opacity=".6"')) + box(1.2, 4.8, Z, 7.6, .5, 3.7, GOLD) + left(1.2, 5.3, Z + 3.7, R(2.4, 1.1, 2.8, 1.2, '#fff6dc', .15) + word(3.8, 1.98, '.txt', .95)),
  // a key
  'l-9.2': c => { const k = z => { const o = ring(3.1, 5, 2.1, 36); return prism(o, Z + z, .9, GOLD, .9) + top(3.1, 5, Z + z + .9, `<circle r="1.1" fill="${dim(c, .1)}"/><circle r="1.55" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width=".12"/>`) + box(5.1, 4.55, Z + z, 4.1, .9, .9, GOLD, .9) + box(7.1, 5.45, Z + z, .6, 1.2, .9, GOLD, .5) + box(8.4, 5.45, Z + z, .6, 1.5, .9, GOLD, .5); }; return k(0); },
  // a table with the chosen fields and rows lit
  'l-9.3': c => sheet(1, 1, 8, 8, R(0, 0, 8, 1.6, INK, .1) + [0, 1, 2, 3].map(i => R(.4 + i * 2, .6, 1.2, .4, '#fff', .2)).join('') + R(2, 1.6, 2, 6.4, lit(MINT, .3)) + R(6, 1.6, 2, 6.4, lit(MINT, .3)) + R(0, 4.8, 8, 1.6, GOLD, 0, ' opacity=".75"') + L('M0 3.2H8M0 4.8H8M0 6.4H8M2 0V8M4 0V8M6 0V8', INK, .08, ' opacity=".45"') + [0, 1, 2, 3].flatMap(r => [0, 1, 2, 3].map(i => R(.4 + i * 2, 2.2 + r * 1.6, [1.2, .9, 1.1, .8][(i + r) % 4], .34, INK, .17, ' opacity=".6"'))).join('')),
  // sum and count
  'l-9.4': () => box(.9, .9, Z, 4, 8.2, .35, IVORY, .5) + top(.9, .9, Z + .35, R(0, 0, 4, 1.5, INK, .1) + [[12, 0], [7, 1], [31, 2], [4, 3]].map(([n, i]) => word(2, 2.95 + i * 1.55, n, 1.3)).join('') + L('M0 3.1H4M0 4.65H4M0 6.2H4', INK, .08, ' opacity=".4"')) + top(0, 0, Z, L('M5.1 5H5.7', '#fff', .26)) + box(5.9, 1.2, Z, 3.2, 3.3, 2, GOLD, 1.8) + top(5.9, 1.2, Z + 2, word(1.6, 2.2, '54', 1.8)) + box(5.9, 5.5, Z, 3.2, 3.3, 1, MINT, 1) + top(5.9, 5.5, Z + 1, word(1.6, 2.2, '4', 1.8)),
  // a gate whose answer is turned over
  'l-10.2': () => box(.4, 3.1, Z, 1.7, .5, .3, GOLD) + box(.4, 6.3, Z, 1.7, .5, .3, GOLD) + box(8.4, 4.7, Z, 1.2, .5, .3, GOLD) + gate(1.9, 1.9, 6.6, 6, 'NAND', 1.35) + disc(8.1, 4.95, Z, .75, 1.1, GOLD, .8),
  // two gates, one circuit
  'l-10.3': () => [[.4, 1.6, 1.6], [.4, 3.2, 1.6], [.4, 7.6, 5]].map(([x, y, w]) => box(x, y, Z, w, .4, .3, GOLD)).join('') + gate(1.9, 1, 3, 3, 'AND', .95) + box(4.6, 2.3, Z, 1, .4, .3, GOLD) + box(5.2, 2.7, Z, .4, 2.7, .3, GOLD) + gate(5.4, 4.8, 3.4, 3.6, 'OR', 1.2) + box(8.5, 6.4, Z, 1.2, .4, .3, MINT),
  // a lamp that answers a question
  'l-10.5': () => { const [x, y] = P(5, 4.4, Z + 4.4); return disc(5, 4.4, Z, 1.8, .9, INK, 1) + disc(5, 4.4, Z + .9, 1.15, .9, STEEL) + `<path d="M${x - 20} ${y + 40}C${x - 20} ${y + 24} ${x - 38} ${y + 18} ${x - 38} ${y - 6}a38 38 0 0 1 76 0C${x + 38} ${y + 18} ${x + 20} ${y + 24} ${x + 20} ${y + 40}Z" fill="#ffd873"/><path d="M${x - 24} ${y - 8}a25 25 0 0 1 18 -22" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".85"/>` + L(`M${x - 9} ${y + 38}V${y + 8}L${x} ${y + 16}L${x + 9} ${y + 8}V${y + 38}`, '#b06c0a', 3.4) + [1.3, 3.9, 6.5].map((a, i) => box(a, 7.6, Z, 1.9, 1.5, .5, INK, .4) + box(a + (i === 1 ? .95 : .15), 7.75, Z + .5, .8, 1.2, .5, i === 1 ? '#8fa5a2' : MINT)).join(''); },
});
function laptop(...rows) {
  return box(1, 3.6, Z, 8, 5.4, .45, STEEL, .7) + top(1, 3.6, Z + .45, [0, 1, 2].map(r => Array.from({length: 11}, (_, k) => R(.42 + k * .66, .5 + r * .72, .5, .54, '#36504b', .08)).join('')).join('') + R(2.7, 3, 2.6, 1.7, lit(STEEL, .5), .15)) + shade(quad(1, 3.2, 8, .4), Z + .45, 0, 0)
    + box(1, 3.15, Z + .45, 8, .4, 5.9, ['#dfe9e5', '#17302b', '#0b1f1b']) + left(1, 3.55, Z + 6.35, R(.3, .3, 7.4, 5.2, '#0c2a26', .15) + rows.map((r, i) => r.map(([x, w, k]) => R(.35 + x, .85 + i * .92, w, .38, k, .19)).join('')).join('') + R(.75, 5.45, .6, .001, 'none'));
}
const PLACE = {igcse: '#0a7566', exam: '#4650ac', runner: '#a44217', tools: '#0b6a8c', test: '#875d06', cards: '#8d3672', terms: '#5d6812', guided: '#276f38', class: '#1b5cb4', notes: '#0b6a8c', python: '#1b5cb4'};
export const fieldOf = n => TOPIC[n] || PLACE[n] || DEEP;          // the colour a drawing stands on, and its page's or card's colour
const TOP = {4: -95, 5: -106, 6: -81, 8: -103, 9: -71, exam: -115, python: -103, guided: -51, terms: -34, runner: -32, 's-sort': -45, 's-encrypt': -62, 's-search': -38, 's-filesize': -56, 'l-3.2': -62, 'l-3.3': -34, 'l-3.4': -104, 'l-6.1': -58, 'l-10.5': -62, 'l-8.3': -62, 'l-8.1a': -42, 'l-5.3': -34, 'l-9.4': -22, 's-convert': -22, 's-twos': -26, 'l-5.2': -26, 'l-7.1': -22};   // how far the tall ones reach up, so that no drawing sits in empty space
// the drawing of a lesson: its own, or the one its topic or a simulation already has
const SHARED = {'1.1': '1', '1.2': 's-images', '1.3': 's-compression', '2.1': '2', '2.2': 's-errors', '2.3': 's-encrypt', '3.1': '3', '4.1': '4', '5.1': '5', '6.2': '6', '7.3': 's-sort', '7.6': 's-trace', '8.1b': '7', '9.1': '9', '10.1': '10', '10.4': 's-logic'};
export const lessonArt = id => SHARED[id] || (Object.hasOwn(PARTS, 'l-' + id) ? 'l-' + id : id.split('.')[0]);
export const rise = n => Math.max(0, -(TOP[n] || 0));
const svg = (box, inner, cls = '') => `<svg class="${cls}" viewBox="${box.join(' ')}" aria-hidden="true" focusable="false">${inner}</svg>`;
const has = n => Object.hasOwn(PARTS, n) && typeof PARTS[n] === 'function';
// one part on its plate, for a pale picture place: the plate is a soft tint of the field, so that the part stands out on it
export function art(n, field, cls = 'qa') {
  field ||= fieldOf(n);
  if (!has(n)) return '';
  const y = (TOP[n] ?? -18) - 6;
  return svg([-182, y, 392, 211 - y], shade(quad(0, 0, 10, 10), 0, 1.6, .12) + plate(lit(field, .34)) + PARTS[n](field), cls);
}

PARTS.igcse = PARTS[3];
// the same pencils, for the homepage's picture (wow-board.js)
export const kit = {PARTS, P, f, f2, C, S, U, Z, GOLD, MINT, IVORY, INK, STEEL, lit, dim, mix, tones, poly, top, left, right, R, L, ring, quad, shade, box, prism, plate};
