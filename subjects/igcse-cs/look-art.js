// The drawings of the Computer Science site: one circuit board in isometric view, a part for each of the ten topics.
// Everything is drawn from the small kit below, lit from the left, so that every part belongs to the same board.
//   art(name)          one part on its plate: '1' to '10', or cards, terms, tools, test, guided, exam, class, runner, notes, python
//   board({href, of})  the whole board; each part links to its topic, and its track fills up with the student's mastery
// Colours for the pages (the field behind a drawing) are in look.css as --f; TOPIC here is the same list.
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
function laptop(...rows) {
  return box(1, 3.6, Z, 8, 5.4, .45, STEEL, .7) + top(1, 3.6, Z + .45, [0, 1, 2].map(r => Array.from({length: 11}, (_, k) => R(.42 + k * .66, .5 + r * .72, .5, .54, '#36504b', .08)).join('')).join('') + R(2.7, 3, 2.6, 1.7, lit(STEEL, .5), .15)) + shade(quad(1, 3.2, 8, .4), Z + .45, 0, 0)
    + box(1, 3.15, Z + .45, 8, .4, 5.9, ['#dfe9e5', '#17302b', '#0b1f1b']) + left(1, 3.55, Z + 6.35, R(.3, .3, 7.4, 5.2, '#0c2a26', .15) + rows.map((r, i) => r.map(([x, w, k]) => R(.35 + x, .85 + i * .92, w, .38, k, .19)).join('')).join('') + R(.75, 5.45, .6, .001, 'none'));
}
export const fieldOf = n => TOPIC[n] || DEEP;
const svg = (box, inner, cls = '') => `<svg class="${cls}" viewBox="${box.join(' ')}" aria-hidden="true" focusable="false">${inner}</svg>`;
const has = n => Object.hasOwn(PARTS, n) && typeof PARTS[n] === 'function';
// one part on its plate. `field` is the colour it stands on, so that the plate is a step lighter than its ground
export function art(n, field = fieldOf(n)) {
  if (!has(n)) return '';
  return svg([-182, -118, 364, 330], shade(quad(0, 0, 10, 10), 0, 1.6, .22) + plate(lit(field, .1)) + PARTS[n](field), 'lk-svg');
}

// where each part stands on a board: x, y, size. Tall parts stand at the back so that they hide nothing
const TOPICS_BOARD = {W: 59.6, H: 36.8, fingers: [11, 22],
  place: {4: [1.8, 1.8], 6: [1.8, 13.3], 9: [1.8, 24.8], 3: [15.4, 4, 1.72], 7: [13.3, 24.8], 1: [24.8, 24.8], 5: [36.3, 1.8], 2: [36.3, 13.3], 10: [36.3, 24.8], 8: [47.8, 1.8]},
  track: {4: 'M11.8 6.8H13L14 7.8H15.4', 6: 'M11.8 18.3H15.4', 9: 'M11.8 29.8H12.55V23.2L13.7 22.1H17V21.2', 7: 'M19.5 24.8V21.2', 1: 'M29 24.8V21.2', 5: 'M36.3 6.8H35.2L34.2 7.8H32.6', 2: 'M36.3 18.3H32.6', 10: 'M36.3 29.8H35.55V23.2L34.4 22.1H31.6V21.2', 8: 'M52.8 11.8V12.55H35.4L34.3 11.4H32.6'},
  free: ['M20 1.7V4', 'M23 1.7V4', 'M26 1.7V4', 'M29 1.7V4', 'M46.3 20H47.6L48.6 21H57.8', 'M46.3 22H47.4L48.9 23.5H57.8', 'M46.3 28H48L49 27', 'M46.3 31H48.4L50 32.6V35', 'M52.4 35V32', 'M54.8 35V32', 'M32.6 14.6H34.2', 'M11.8 21H13.6'],
  caps: [[49.6, 26.6], [53, 26.6], [56.4, 26.6], [49.6, 30], [56.4, 30]], chips: [[13, 13], [13, 15], [33.4, 2.4], [33.4, 4.4]], ram: [[49, 14.4], [49, 17], [49, 19.6]]};
// the first page of the subject: a processor with the four other places around it
const START_BOARD = {W: 50, H: 27, fingers: [9, 20],
  place: {exam: [2.4, 2], runner: [2.4, 15], igcse: [16.4, 4.9, 1.72], python: [37.6, 2], notes: [37.6, 15]},
  col: {exam: '#ab2f45', runner: '#a44217', igcse: '#0a7566', python: '#1b5cb4', notes: '#5d6812'},
  track: {exam: 'M12.4 7H14.2L15.2 8H16.4', runner: 'M12.4 20H14.2L15.2 19H16.4', python: 'M37.6 7H35.6L34.6 8H33.6', notes: 'M37.6 20H35.6L34.6 19H33.6'},
  free: ['M12.4 10H13.6L15 11.4H16.4', 'M33.6 11.6H35.2L36.4 10.4H37.6', 'M22 1.4V4.9', 'M25 1.4V4.9', 'M28 1.4V4.9', 'M22 25.6V22.1', 'M25 25.6V22.1', 'M28 25.6V22.1', 'M12.4 17H13.4L14.6 15.8H16.4', 'M33.6 15.8H35.4L36.4 17H37.6'],
  caps: [[31.4, 2.6], [18.4, 24.4]], chips: [[13.4, 12.6], [13.4, 14.2], [34.6, 12.8], [34.6, 14.4]], ram: []};
PARTS.igcse = PARTS[3];

function drawBoard(b, {href, title, of = () => 0, label, cls}) {
  const {W, H} = b;
  const ground = shade(quad(0, 0, W, H), 0, 3, .3) + box(0, 0, 0, W, H, 1.3, ['#12594b', '#0a3a31', '#07291f'])
    + left(0, H, 1.3, Array.from({length: b.fingers[1]}, (_, i) => R(b.fingers[0] + i * 1.5, .12, .95, 1.05, GOLD)).join(''))
    + top(0, 0, 1.3, `<rect x=".8" y=".8" width="${W - 1.6}" height="${H - 1.6}" rx="1.2" fill="none" stroke="#2f8a76" stroke-width=".18"/>`
      + b.free.map(d => { const m = d.match(/^M([\d.]+) ([\d.]+)/); return L(d, '#2b8571', .34) + `<circle cx="${m[1]}" cy="${m[2]}" r=".5" fill="#12594b" stroke="#2b8571" stroke-width=".3"/>`; }).join('')
      + Object.entries(b.track).map(([n, d]) => { const m = Math.round(of(n)); return L(d, '#3fa58d', .62) + (m > 0 ? `<path d="${d}" pathLength="100" stroke-dasharray="${m} 100" fill="none" stroke="${GOLD}" stroke-width=".72" stroke-linejoin="round"/>` : ''); }).join('')
      + [[W - 2.2, 2], [2, H - 1.9], [W - 2.2, H - 1.9]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".85" fill="#07291f" stroke="${GOLD}" stroke-width=".4"/>`).join(''));
  const caps = b.caps.map(([x, y]) => [x + y, disc(x, y, 1.3, 1.05, 2.3, STEEL, 1.6) + top(x, y, 3.6, `<path d="M-.7 0H.7M0 -.7V.7" stroke="${INK}" stroke-width=".14" opacity=".5"/>`)]);
  const chips = b.chips.map(([x, y]) => [x + y, box(x, y, 1.3, 2, 1, .7, INK, .5) + box(x, y, 1.3, .45, 1, .75, STEEL) + box(x + 1.55, y, 1.3, .45, 1, .75, STEEL)]);
  const ram = b.ram.map(([x, y]) => [x + y + 5, box(x, y, 1.3, 8.2, .8, 3.3, '#1f7a66', 2.2) + left(x, y + .8, 4.6, Array.from({length: 5}, (_, i) => R(.45 + i * 1.52, .5, 1.15, 1.6, INK, .1)).join('') + R(.3, 2.75, 7.6, .4, GOLD))]);
  const parts = Object.keys(b.place).map(n => { const [x, y, k = 1] = b.place[n], [px, py] = P(x, y, 1.3), c = b.col?.[n] || TOPIC[n];
    return [x + y + 10 * k - 4, `<a class="lk-part" href="${href(n)}" data-n="${n}" aria-label="${title(n)}"><g transform="translate(${px} ${py}) scale(${k})">${shade(quad(0, 0, 10, 10), 0, 1.5, .28)}<g class="lk-up">${plate(c)}${PARTS[n](c)}</g></g></a>`]; });
  return `<svg class="lk-board ${cls || ''}" viewBox="${f(-H * C * U) - 6} -78 ${f((W + H) * C * U) + 30} ${f((W + H) * S * U) + 128}" role="group" aria-label="${label}">${ground}${[...caps, ...chips, ...ram, ...parts].sort((p, q) => p[0] - q[0]).map(x => x[1]).join('')}</svg>`;
}
export const board = o => drawBoard(TOPICS_BOARD, o);
export const startBoard = o => drawBoard(START_BOARD, o);

/* ---------- putting the drawings on the pages of the site ----------
   Called once with the app's root. Every page header gets its drawing and every topic mark its part, whoever drew the page
   (key terms, tests, guided practice, flashcards and class activities each draw their own). */
const PAGE = {revise: 'cards', terms: 'terms', tools: 'tools', test: 'test', guided: 'guided', exam: 'exam', activities: 'class'};
export function dress(root) {
  const go = () => {
    const [page = 'home', topic] = location.hash.replace(/^#\/?/, '').split('/');
    document.body.dataset.page = PAGE[page] || page === 'topic' ? page : 'home';
    for (const h of root.querySelectorAll('.topic-head:not(.lk-head), .fcx-head:not(.lk-head), .ac-head:not(.lk-head), .ac-do-head:not(.lk-head), .cs-hero:not(.lk-head)')) {
      h.classList.add('lk-head');
      const n = (page === 'topic' || page === 'activities') && TOPIC[topic] ? topic : PAGE[page];
      if (n) h.insertAdjacentHTML('beforeend', `<div class="lk-art">${art(n)}</div>`);
    }
    for (const e of root.querySelectorAll('.kt-emoji:not(.lk-on)')) { const n = e.closest('[class*="t-"]')?.className.match(/\bt-(\d+)\b/)?.[1] || e.parentElement.textContent.match(/Topic (\d+)/)?.[1]; e.classList.add('lk-on'); if (TOPIC[n]) { e.style.setProperty('--f', TOPIC[n]); e.innerHTML = art(n); } }
    for (const e of root.querySelectorAll('.lk-slot:empty')) e.innerHTML = art(e.dataset.art);
  };
  new MutationObserver(go).observe(root, {childList: true, subtree: true});
  go();
}
