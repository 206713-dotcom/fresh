/* Plates 2 to 6, 8 and 12: cells, molecules and plant tissue */
import { P, C, E, R, G, T, n, seed, curve, poly, dot, blob, bez, lin, rad, plate } from './kit.mjs';
const INK = '#17342a';

function chloroplast(x, y, rot, s = 1) {
  const g = []; for (const [cx, k] of [[-15, 3], [-3, 4], [10, 3]]) for (let i = 0; i < k; i++) g.push(`M${cx - 4} ${n(-6 + i * 4 + (4 - k) * 2)}h8`);
  return T(`translate(${n(x)} ${n(y)}) rotate(${n(rot)}) scale(${s})`, E(0, 0, 24, 13, 0, 'url(#chl)', '#1f5a2a', 2), P('M-19 0H18', '', '#2d6b32', 1.4), P(g.join(''), '', '#cfe88a', 2.4, { 'stroke-linecap': 'butt' }));
}
function mito(x, y, rot, s = 1) { return T(`translate(${n(x)} ${n(y)}) rotate(${n(rot)}) scale(${s})`, E(0, 0, 20, 10, 0, '#f0a45a', '#9c4416', 2), P('M-13-5V3M-6 7V-2M1-8V3M8 7V-2M13-5V2', '', '#9c4416', 2)); }

export const cells = {
  // a plant cell cut open: cell wall, membrane, permanent vacuole, nucleus, chloroplasts, mitochondria, ribosomes
  t02() {
    const r = seed(7), wall = [[82, 92], [200, 62], [322, 84], [338, 200], [322, 318], [196, 336], [74, 314], [62, 200]], shr = k => wall.map(([x, y]) => [200 + (x - 200) * k, 200 + (y - 200) * k]);
    const box = p => { let d = ''; const m = p.length; for (let i = 0; i < m; i++) { const a = p[i], b = p[(i + 1) % m], q = .22, s = [a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q], e = [b[0] + (a[0] - b[0]) * q, b[1] + (a[1] - b[1]) * q]; d += `${i ? 'L' : 'M'}${n(s[0])} ${n(s[1])}L${n(e[0])} ${n(e[1])}Q${n(b[0])} ${n(b[1])} `; const c = p[(i + 2) % m]; d += `${n(b[0] + (c[0] - b[0]) * q)} ${n(b[1] + (c[1] - b[1]) * q)}`; } return d + 'Z'; };
    const ribo = []; while (ribo.length < 46) { const a = r() * 6.28, q = 95 + r() * 26; ribo.push(dot(200 + Math.cos(a) * q * 1.02, 200 + Math.sin(a) * q * .98, 1.7)); }
    return plate({ title: 'A plant cell', defs: lin('w', '#b9d56f', '#6f9a38') + lin('cy', '#f3f8cf', '#d5e6a0') + rad('v', '#e6f7fb', '#9fd2e2') + rad('nu', '#b79be0', '#6b4bb0') + lin('chl', '#6fb845', '#2f7f35'),
      field: T('translate(9 11)', P(box(wall), '#45682a', '', 0, { opacity: .5 })),
      over: P(box(wall), 'url(#w)', INK, 3) + P(box(shr(.9)), 'url(#cy)', '#8a5a2a', 2.6)
        + P(curve([[150, 122], [215, 112], [282, 130], [296, 200], [276, 262], [208, 276], [176, 236], [142, 190]], true), 'url(#v)', '#3b87a0', 2.6) + P('M166 138C200 124 242 126 264 138', '', '#fff', 6, { opacity: .8 })
        + P(ribo.join(''), '#7a4a24')
        + C(132, 262, 34, 'url(#nu)', '#3d2673', 2.8) + C(139, 258, 11, '#472c86') + P('M108 250C112 238 122 232 132 232', '', '#e9defa', 4)
        + chloroplast(116, 122, -38) + chloroplast(192, 91, -4) + chloroplast(284, 108, 24) + chloroplast(308, 176, 82) + chloroplast(300, 256, 98) + chloroplast(226, 304, 4) + chloroplast(97, 190, 84)
        + mito(276, 294, -22) + mito(178, 298, 14, .95) + mito(238, 96, 12, .8) });
  },
  // the cell membrane: two layers of phospholipids with a channel; many particles on one side, few on the other
  t03() {
    const r = seed(3), A = [-10, 250], B = [110, 150], Cc = [290, 150], D = [410, 250], tail = [], hd = [], hi = [], N = 34, gap = i => i === 16 || i === 17;
    for (let i = 0; i <= N; i++) { if (gap(i)) continue; const t = i / N, p = bez(A, B, Cc, D, t), q = bez(A, B, Cc, D, t + .002), L = Math.hypot(q[0] - p[0], q[1] - p[1]), u = [(q[0] - p[0]) / L, (q[1] - p[1]) / L], v = [u[1], -u[0]];
      for (const s of [1, -1]) { const h = [p[0] + v[0] * s * 34, p[1] + v[1] * s * 34]; (s > 0 ? hd : hi).push(dot(h[0], h[1], 6.4)); for (const k of [-2.6, 2.6]) { const a = [h[0] + u[0] * k - v[0] * s * 6, h[1] + u[1] * k - v[1] * s * 6]; tail.push(`M${n(a[0])} ${n(a[1])}q${n(u[0] * 3 - v[0] * s * 6)} ${n(u[1] * 3 - v[1] * s * 6)} ${n(-v[0] * s * 12)} ${n(-v[1] * s * 12)}t${n(-v[0] * s * 13)} ${n(-v[1] * s * 13)}`); } } }
    const up = [], dn = [], sug = []; for (let i = 0; i < 700 && up.length < 46; i++) { const x = 30 + r() * 340, y = 34 + r() * 100, lim = 122 + Math.abs(x - 200) ** 2 / 460; if (y < lim && Math.hypot(x - 200, y - 200) < 172 && !up.some(q => Math.hypot(q[0] - x, q[1] - y) < 19) && !(y > 92 && Math.abs(x - 200) < 46)) up.push([x, y]); }
    for (let i = 0; i < 300 && dn.length < 9; i++) { const x = 70 + r() * 260, y = 262 + r() * 90; if (Math.hypot(x - 200, y - 200) < 168 && !dn.some(q => Math.hypot(q[0] - x, q[1] - y) < 40) && Math.abs(x - 200) > 24) dn.push([x, y]); }
    const ball = ([x, y]) => C(x, y, 7, 'url(#b)', '#164a72', 1.6);
    const half = s => P(`M${200 + s * 9} 118C${200 + s * 40} 112 ${200 + s * 44} 140 ${200 + s * 34} 176C${200 + s * 42} 206 ${200 + s * 42} 238 ${200 + s * 9} 230C${200 + s * 20} 200 ${200 + s * 20} 150 ${200 + s * 9} 118Z`, 'url(#pr)', '#4a2a78', 2.6);
    return plate({ title: 'Particles moving through a cell membrane', defs: rad('b', '#9fdcf5', '#2374ad') + lin('pr', '#b48be0', '#6a429f') + lin('in', '#f6e7bf', '#edd49a', [0, 0, 0, 1]),
      field: P('M-10 250C110 150 290 150 410 250V400H-10Z', 'url(#in)') + P(tail.join(''), '', '#c9852c', 2.3) + P(hd.join(''), '#e9604a', '#8a2718', 1.6) + P(hi.join(''), '#e9604a', '#8a2718', 1.6)
        + half(-1) + half(1) + P('M176 132C172 160 172 188 178 212M224 132C228 160 228 188 222 212', '', '#e6d6fa', 3, { opacity: .8 }) + up.map(ball).join('') + dn.map(ball).join('') + [[200, 100], [200, 142], [200, 178], [200, 214], [200, 252]].map(ball).join('') + P('M200 268V300M191 291l9 10 9-10', '', '#164a72', 3.4) });
  },
  // a carbohydrate (glucose units in a chain), a fat (glycerol and three fatty acids) and a protein (a chain of amino acids)
  t04() {
    const hex = (x, y, rot) => { const p = [[-19, 0], [-9, -13], [11, -13], [20, 0], [10, 13], [-10, 13]]; return T(`translate(${n(x)} ${n(y)}) rotate(${n(rot)})`, P(poly(p), 'url(#g)', '#7d4a08', 2.4), P('M-10 13L10 13', '', '#7d4a08', 4.6), C(11, -13, 4.6, '#d8402f', '#7c1a10', 1.4)); };
    const s = [], k = 8; let link = ''; for (let i = 0; i < k; i++) { const p = bez([38, 178], [90, 46], [250, 36], [352, 128], i / (k - 1)), q = bez([38, 178], [90, 46], [250, 36], [352, 128], i / (k - 1) + .01); s.push([p[0], p[1], Math.atan2(q[1] - p[1], q[0] - p[0]) * 57.3]); link += (i ? 'L' : 'M') + n(p[0]) + ' ' + n(p[1]); }
    const br = [[196, 118, 78], [214, 160, 58]];
    const cols = ['#d8576a', '#3f8fbf', '#7a55b8', '#4f9a4c', '#e08a2c'], bead = []; let last = null, path = '';
    for (let i = 0; i <= 17; i++) { const t = i / 17, x = 78 + t * 236, y = 306 + Math.sin(t * 9.4) * 34 * (1 - t * .3), o = cols['031420314203142031'[i]]; path += (i ? 'L' : 'M') + n(x) + ' ' + n(y); bead.push(C(x, y, 11, o, INK, 2) + C(x - 3.4, y - 3.6, 3, '#fff', '', 0, { opacity: .7 })); }
    const fat = (y, kink) => P(`M150 ${y}` + Array.from({ length: 12 }, (_, i) => `l14 ${i % 2 ? 9 : -9}`).join(''), '', '#a5701a', 5) ;
    return plate({ title: 'Glucose units in a chain, a fat and a protein', defs: lin('g', '#ffd98a', '#eba93a'),
      field: P(link + 'M180 62L196 118L214 160', '', '#7d4a08', 4) + s.map(q => hex(...q)).join('') + br.map(q => hex(...q)).join('')
        + T('translate(-10 -4)', fat(204) + fat(228) + fat(252) + R(122, 190, 26, 76, 9, '#e08f7a', '#7c2c1c', 2.4) + [204, 228, 252].map(y => C(150, y, 6, '#d8402f', '#7c1a10', 1.4)).join(''))
        + P(path, '', INK, 4) + bead.join('') });
  },
  // an enzyme and its substrate: the active site is complementary to the substrate
  t05() {
    const fit = (dy, o = 0) => `${n(128 - o)} ${172 + dy}C${128 - o} ${206 + dy} ${150 - o} ${226 + dy + o} ${170} ${222 + dy + o}C186 ${219 + dy + o} 192 ${206 + dy + o} 200 ${206 + dy + o}L${236} ${246 + dy + o}L${272 + o} ${206 + dy}V${172 + dy}`;
    const sub = (dx, dy, rot = 0) => T(`translate(${dx} ${dy}) rotate(${rot} 200 170)`, P(`M200 206C192 206 186 219 170 222C150 226 128 206 128 172C128 140 152 126 200 134Z`, 'url(#a)', '#6e1f2e', 3), P('M142 164C144 150 158 142 176 142', '', '#fff', 5, { opacity: .55 }));
    const sub2 = (dx, dy, rot = 0) => T(`translate(${dx} ${dy}) rotate(${rot} 236 170)`, P(`M200 134C240 126 272 140 272 172V206L236 246L200 206Z`, 'url(#c)', '#7a4a05', 3), P('M214 146C232 142 250 144 258 156', '', '#fff', 5, { opacity: .55 }));
    return plate({ title: 'An enzyme, its active site and its substrate', defs: rad('a', '#f29aa4', '#c93f56') + rad('c', '#ffdc83', '#e39a1e') + rad('z', '#8fdcc6', '#1f8a78', .3, .2, 1),
      field: E(200, 372, 150, 14, 0, '#1b2f22', '', 0, { opacity: .12 }),
      over: P(`M52 236C44 196 84 170 ${fit(0, 5)}C320 166 358 196 350 246C366 300 320 352 262 344C226 366 170 362 144 344C86 352 34 298 52 236Z`, 'url(#z)', '#0d4a40', 3.4)
        + P('M74 232C74 210 92 194 112 190', '', '#d6fbf0', 7, { opacity: .8 }) + P('M92 300C120 326 150 320 176 330M236 318C270 322 300 304 318 276M126 262C150 276 176 262 196 280M262 268C284 268 300 254 316 236', '', '#0d5a4d', 2.4, { opacity: .55 })
        + sub(0, -78) + sub2(0, -78) + P('M106 118V152M97 143l9 10 9-10M294 118V152M285 143l9 10 9-10', '', INK, 3.6) });
  },
  // a leaf in section: cuticle, upper epidermis, palisade mesophyll, spongy mesophyll with air spaces, a vein, lower epidermis and a stoma
  t06() {
    const r = seed(11); let ep = '', pal = '', nuc = '', chl = '', sp = '', low = '';
    for (let x = -12; x < 410; x += 42) { ep += `M${x + 3} 86q18-7 36 0q3 13 0 26q-18 4-36 0q-3-13 0-26Z`; }
    for (let x = 0; x < 400; x += 27) { pal += `M${x + 2} 126q11-10 22 0V${n(210 + r() * 8)}q-11 12-22 0Z`; for (let y = 134; y < 210; y += 14) { chl += `M${n(x + 4.6)} ${n(y + r() * 4)}a2.9 5 0 1 0 5.8 0a2.9 5 0 1 0-5.8 0M${n(x + 15.6)} ${n(y + 4 + r() * 4)}a2.9 5 0 1 0 5.8 0a2.9 5 0 1 0-5.8 0`; } nuc += dot(x + 13, 168 + r() * 20, 4); }
    const sc = []; const put = (x, y, q) => { sc.push([x, y, q]); sp += blob(x, y, q, 7, .34, r); for (let i = 0; i < 6; i++) { const a = i / 6 * 6.28 + r(), d = q * .68; chl += `M${n(x + Math.cos(a) * d - 4.4)} ${n(y + Math.sin(a) * d)}a4.4 3 0 1 0 8.8 0a4.4 3 0 1 0-8.8 0`; } nuc += dot(x + 2, y + 1, 3.8); };
    [[26, 246, 19], [66, 238, 18], [104, 250, 20], [142, 236, 17], [44, 284, 18], [86, 290, 19], [130, 280, 18], [170, 262, 17], [330, 240, 19], [368, 252, 19], [334, 284, 18], [376, 292, 18], [150, 300, 12], [300, 296, 13]].forEach(q => put(...q));
    for (const [a, b] of [[-10, 26], [30, 66], [70, 106], [110, 146], [150, 180], [250, 282], [286, 324], [328, 366], [370, 410]]) low += `M${a} 318q${(b - a) / 2}-6 ${b - a} 0q3 11 0 21q-${(b - a) / 2} 5-${b - a} 0q-3-11 0-21Z`;
    let xy = ''; for (const [x, y, q] of [[238, 236, 10], [256, 230, 11], [275, 236, 10], [246, 252, 9], [264, 250, 10]]) xy += dot(x, y, q); let ph = ''; for (const [x, y] of [[240, 270], [250, 274], [261, 276], [272, 272], [246, 283], [257, 286], [268, 283]]) ph += dot(x, y, 5);
    const guard = s => P(`M${215 + s * 4} 312C${215 + s * 40} 304 ${215 + s * 42} 350 ${215 + s * 4} 345C${215 + s * 15} 336 ${215 + s * 15} 322 ${215 + s * 4} 312Z`, '#7fbf57', '#1f5a2a', 2.6) + E(215 + s * 23, 325, 4.4, 2.8, 0, '#2f7f35') + E(215 + s * 23, 335, 4.4, 2.8, 0, '#2f7f35');
    return plate({ title: 'A leaf in section', tone: ['#fffef4', '#e3eccb'], defs: lin('pa', '#d3ea9d', '#a9d06a', [0, 0, 0, 1]) + lin('sg', '#dff0b4', '#b5d77f', [0, 0, 0, 1]) + lin('bd', '#f6fae2', '#eef4d3', [0, 0, 0, 1]),
      field: '<g transform="translate(0 -44) scale(1 1.16)">' + R(-10, 82, 420, 260, 0, 'url(#bd)') + P('M-10 80Q200 72 410 80V87Q200 80-10 87Z', '#e6c65a', '#8f6c14', 1.6) + P(ep, '#f2f4d2', '#6d8a3a', 2) + P(pal, 'url(#pa)', '#4a7a2c', 2) + P(sp, 'url(#sg)', '#4a7a2c', 2)
        + E(256, 256, 37, 41, 0, '#f3edcf', '#6d8a3a', 2.2) + P(ph, '#8fb8dc', '#28527c', 2) + P('M228 262Q256 268 284 262', '', '#6d8a3a', 1.6) + P(xy, '#fbe1dc', '#a8323c', 3.2)
        + P(low, '#f2f4d2', '#6d8a3a', 2) + guard(-1) + guard(1) + P(chl, '#3f8f3a', '#22602a', .9) + P(nuc, '#7a55b8') + '</g>' });
  },
  // a young stem in section: epidermis, cortex, a ring of vascular bundles (phloem outside, cambium, xylem inside) and pith
  t08() {
    const r = seed(5), cor = [], pith = [], N = 9, bund = Array.from({ length: N }, (_, i) => i / N * 6.283 - 1.57), inB = (x, y) => bund.some(a => { const u = (x - 200) * Math.cos(a) + (y - 200) * Math.sin(a), v = -(x - 200) * Math.sin(a) + (y - 200) * Math.cos(a); return Math.abs(u - 112) < 41 && Math.abs(v) < 25; });
    const cell = (x, y, q) => { const k = 6, o = r(); return poly(Array.from({ length: k }, (_, i) => { const a = (i + o) / k * 6.283, d = q * (.9 + r() * .16); return [x + Math.cos(a) * d, y + Math.sin(a) * d]; })); };
    const pack = (step, lo, hi, out, q) => { for (let j = -16; j < 17; j++) for (let i = -16; i < 17; i++) { const x = 200 + (i + (j & 1) / 2) * step + (r() - .5) * 2, y = 200 + j * step * .866 + (r() - .5) * 2, d = Math.hypot(x - 200, y - 200); if (d > lo && d < hi && !inB(x, y)) out.push(cell(x, y, q)); } };
    pack(19, 0, 118, pith, 9.6); pack(14, 119, 162, cor, 7);
    const ep = Array.from({ length: 66 }, (_, i) => { const a = i / 66 * 6.283, b = (i + .86) / 66 * 6.283, p = (t, q) => [200 + Math.cos(t) * q, 200 + Math.sin(t) * q]; return poly([p(a, 170), p(b, 170), p(b, 182), p(a, 182)]); }).join('');
    let base = '', xy = '', ph = '', cap = ''; for (const a of bund) { const w = (u, v) => [200 + Math.cos(a) * u - Math.sin(a) * v, 200 + Math.sin(a) * u + Math.cos(a) * v]; base += curve([w(74, 0), w(92, -15), w(122, -22), w(146, -14), w(152, 0), w(146, 14), w(122, 22), w(92, 15)], true);
      for (const [u, v, q] of [[80, 0, 4], [90, -6, 5], [90, 6, 5], [102, -11, 6.6], [102, 1, 6.6], [103, 13, 6.4], [115, -14, 5], [115, -4, 5.6], [115, 7, 5.6], [115, 16, 4.4]]) xy += dot(...w(u, v), q);
      cap += `M${w(123, -21).map(n).join(' ')}Q${w(126, 0).map(n).join(' ')} ${w(123, 21).map(n).join(' ')}`; for (const [u, v] of [[131, -14], [131, -5], [131, 4], [131, 13], [139, -10], [139, 0], [139, 9], [146, -3], [146, 5]]) ph += dot(...w(u, v), 3.9); }
    return plate({ title: 'A young stem in section', field: C(200, 200, 183, '#dcebb0'), over: C(200, 200, 182, '#c5dc8c') + C(200, 200, 120, '#f6f1cd') + P(pith.join(''), '#fffbe2', '#a79a55', 1.5) + P(cor.join(''), '#e3f0b8', '#6f9440', 1.4) + P(ep, '#8fbf55', '#3b6a26', 1.6) + P(base, '#fbe9d2', '#7a5a2a', 1.8) + P(xy, '#fff3ef', '#b22f3c', 2.8) + P(cap, '', '#4f8a3a', 3) + P(ph, '#a9cdec', '#22588a', 2) + C(200, 200, 183, '', '#2f5a20', 3.4) });
  },
  // a mitochondrion cut open: outer membrane, inner membrane folded into cristae, matrix
  t12() {
    const a = 158, b = 82, top = (x, k) => b * k * Math.sqrt(Math.max(0, 1 - Math.pow(Math.abs(x) / (a * k + 4), 2.6))), K = .83, w = 7.5; let d = '';
    const xs = [-104, -70, -36, -2, 32, 66, 100], bx = [-87, -53, -19, 15, 49, 83]; d += `M${-a * K} 0C${-a * K} -16 ${-127} -28 ${n(xs[0] - w - 7)} ${n(-top(xs[0] - w - 7, K))}`;
    const fold = (x, y0, y1, dir) => `L${n(x - w * dir)} ${n(y0)}L${n(x - w * dir)} ${n(y1)}A${w} ${w} 0 0 ${dir > 0 ? (y1 > y0 ? 0 : 1) : (y1 > y0 ? 1 : 0)} ${n(x + w * dir)} ${n(y1)}L${n(x + w * dir)} ${n(y0)}`;
    xs.forEach((x, i) => { d += fold(x, -top(x, K), [18, 34, 30, 36, 28, 34, 14][i], 1); }); d += `C132 -46 ${a * K} -30 ${a * K} 0C${a * K} 28 128 48 ${n(bx[5] + w + 9)} ${n(top(bx[5] + w + 9, K))}`;
    [...bx].reverse().forEach((x, i) => { d += fold(x, top(x, K), [-26, -32, -28, -34, -30, -24][i], -1); }); d += `C-124 36 ${-a * K} 20 ${-a * K} 0Z`;
    const r = seed(4); let rib = ''; for (let i = 0; i < 34; i++) rib += dot(-120 + r() * 240, (r() < .5 ? -1 : 1) * (6 + r() * 34), 1.8);
    const out = `M${-a} 0C${-a} -74 -96 ${-b} 0 ${-b}S${a} -74 ${a} 0S96 ${b} 0 ${b}S${-a} 74 ${-a} 0Z`;
    return plate({ title: 'A mitochondrion cut open', defs: lin('o', '#f7b267', '#c65f1e') + lin('m', '#fff0bd', '#f6cf7c'), field: T('translate(208 222) rotate(-28)', P(out, '#7a4a1c', '', 0, { opacity: .22 })),
      over: T('translate(200 200) rotate(-28)', P(out, 'url(#o)', '#6e2a0a', 4) + P(`M${-a + 12} 0C${-a + 12} -64 -90 ${-b + 9} 0 ${-b + 9}S${a - 12} -64 ${a - 12} 0S90 ${b - 9} 0 ${b - 9}S${-a + 12} 64 ${-a + 12} 0Z`, '#fbd9a0', '#a14b14', 1.6) + P(d, 'url(#m)', '#b0451a', 5) + P(rib, '#8a5a1a') + P('M-128 -38C-108 -62 -60 -72 -6 -74', '', '#fff', 5, { opacity: .6 }) + P('M112 6c10-10 18 2 10 8s-16-2-8-8M-122 -6c8-10 16 0 10 8s-18 0-10-8', '', '#6b4bb0', 2.2)) });
  },
};
