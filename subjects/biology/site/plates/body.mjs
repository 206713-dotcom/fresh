/* Plates 7, 9, 10, 11, 13, 14 and 15: the human body, disease and drugs. Organs are drawn as a doctor sees them: the body's right is on the left */
import { P, C, E, R, G, T, n, seed, curve, poly, dot, blob, bez, lin, rad, plate } from './kit.mjs';
const INK = '#3a1420';

export const body = {
  // the alimentary canal: oesophagus, stomach, liver and gall bladder, pancreas, small intestine, large intestine, rectum and anus
  t07() {
    const tube = (d, w, a, b, c) => P(d, '', a, w + 5) + P(d, '', b, w) + (c ? P(d, '', c, w * .28, { opacity: .55 }) : '');
    const hau = []; // haustra: bulges along the large intestine
    const pts = [[126, 332], [114, 312], [109, 290], [108, 268], [112, 247], [127, 231], [148, 226], [170, 227], [192, 232], [214, 232], [236, 227], [258, 225], [278, 229], [292, 244], [296, 264], [296, 285], [292, 306], [280, 325], [262, 337], [242, 343], [222, 345]];
    pts.forEach(q => hau.push(dot(q[0], q[1], 14.5)));
    const si = curve([[158, 208], [142, 222], [140, 248], [156, 258], [196, 254], [246, 252], [266, 262], [254, 276], [208, 272], [158, 276], [138, 288], [150, 302], [196, 296], [244, 294], [264, 306], [250, 322], [204, 316], [162, 318], [126, 314]]);
    return plate({ title: 'The alimentary canal', defs: lin('li', '#b5533c', '#73261b') + lin('st', '#f2a08e', '#c9594f') + lin('gb', '#8fc25a', '#4b7f2e'),
      over: tube('M216 14C214 60 214 92 226 122', 13, '#7c2a2a', '#e58f82', '#ffd6cb')
        + P(hau.join(''), '#c9786a', '#7c2a2a', 5) + P(hau.join(''), '#d98d7c') + tube('M210 346C205 358 206 366 205 386', 17, '#7c2a2a', '#d98d7c', '') + P('M116 336C108 346 112 356 118 360', '', '#7c2a2a', 9) + P('M116 336C108 346 112 356 118 360', '', '#d98d7c', 4.6)
        + tube(si, 10.5, '#8f3b3b', '#f5b3a4', '#ffe3da')
        + P('M160 214C180 196 220 196 262 184C272 182 276 192 266 198C236 214 196 216 166 224Z', '#f0c268', '#8f621a', 2.4) + P('M184 209h.1M204 206h.1M226 201h.1M246 195h.1', '', '#b98426', 5)
        + P('M212 122C228 104 236 112 240 108C262 88 304 104 300 146C296 186 252 204 214 200C196 199 184 200 172 212L156 200C170 180 188 176 206 172C228 166 226 142 212 122Z', 'url(#st)', '#7c2a2a', 3.4) + P('M282 120C294 150 270 176 238 184M268 114C276 140 262 160 236 170', '', '#a4423c', 2.4, { opacity: .7 }) + P('M246 112C256 104 268 104 276 108', '', '#fff', 5, { opacity: .5 })
        + P('M168 168C178 172 180 190 172 198C162 202 154 190 157 176Z', 'url(#gb)', '#2f5220', 2.6)
        + P('M84 168C76 120 120 92 168 94C206 94 238 100 262 110C246 134 214 134 194 152C176 170 130 192 96 192C88 190 86 180 84 168Z', 'url(#li)', '#4b130d', 3.4) + P('M204 98C198 116 190 134 178 160', '', '#4b130d', 2.4) + P('M102 140C108 120 130 110 152 108', '', '#fff', 5.5, { opacity: .4 }) });
  },
  // the heart cut open: four chambers, the thicker left ventricle, valves, and the four great vessels
  t09() {
    const ves = (d, w, a, b, hi) => P(d, '', a, w + 6, { 'stroke-linecap': 'butt' }) + P(d, '', b, w, { 'stroke-linecap': 'butt' }) + (hi ? P(d, '', hi, w * .2, { opacity: .5, transform: 'translate(-4 -2)' }) : '');
    const D = '#5a0f1c', bl = '#3f74b8', bd = '#1b3a6b', rd = '#d63b3f', db = '#6e1218';
    return plate({ title: 'The heart cut open', defs: lin('mu', '#e2766f', '#a82f3a') + lin('B', '#6d9fdb', '#2c5a9c') + lin('Rr', '#f06a5e', '#c2262f'),
      over: ves('M118 34V150', 30, bd, bl, '#cfe2f8') + ves('M112 250V356', 28, bd, bl, '#cfe2f8')
        + ves('M392 168C360 160 330 164 300 176', 17, db, rd, '#ffd0c6') + ves('M392 204C360 200 330 202 300 204', 17, db, rd, '#ffd0c6')
        + ves('M226 170C224 110 214 60 252 48C296 38 312 74 310 120V170', 31, db, rd, '#ffd0c6') + ves('M232 42V4M258 34V2M284 42V8', 11, db, rd)
        + P('M88 176C78 132 116 118 150 128C176 134 190 150 206 150C222 150 240 134 268 130C312 124 338 150 330 194C342 262 306 326 246 372C196 356 126 324 100 262C90 238 84 206 88 176Z', 'url(#mu)', D, 4)
        + P('M108 186C102 156 126 142 150 148C172 152 184 162 184 180C184 198 168 208 146 210C124 212 112 204 108 186Z', 'url(#B)', bd, 2.6)
        + P('M122 226C140 222 162 220 184 214C196 232 214 262 222 322C188 316 142 292 128 256C124 246 122 236 122 226Z', 'url(#B)', bd, 2.6)
        + P('M230 184C228 160 252 146 280 146C304 146 316 162 312 184C308 202 286 208 264 208C246 208 232 200 230 184Z', 'url(#Rr)', db, 2.6)
        + P('M224 216C246 222 268 222 292 214C300 250 282 292 254 324C246 296 230 250 224 216Z', 'url(#Rr)', db, 2.6)
        + ves('M176 236C172 200 170 150 186 116', 28, bd, bl, '#cfe2f8') + ves('M186 122C184 92 166 82 72 92M186 122C186 96 210 88 236 96', 22, bd, bl) + P('M186 124C184 100 170 90 130 88', '', '#cfe2f8', 4, { opacity: .5 })
        + ves('M236 236C234 216 230 190 227 160', 21, db, rd, '#ffd0c6')
        + P('M120 214C130 220 136 230 138 240M156 212C152 222 148 232 146 242M252 212C256 224 258 232 260 242M292 210C288 222 280 234 272 242M168 206L176 216L186 205M224 206L234 216L244 206', '', '#fff6e4', 5) + P('M138 240L150 286M146 242L166 292M260 242L256 296M272 242L262 292', '', '#fff6e4', 1.8)
        + P('M96 244C106 284 140 320 184 338M318 214C322 256 300 300 262 336', '', '#fff', 4, { opacity: .28 }) });
  },
  // a phagocyte with a lobed nucleus engulfing bacteria, and antibodies on another
  t10() {
    const rod = (x, y, rot, s = 1, tail) => T(`translate(${x} ${y}) rotate(${rot}) scale(${s})`, tail ? P('M26 0c10-8 14 8 24 0s14 8 24 0', '', '#2f6a52', 2.6) : '', R(-28, -13, 56, 26, 13, 'url(#ba)', '#16483a', 3), P('M-17-5H4', '', '#fff', 4, { opacity: .55 }), P('M-10 4c6-6 10 4 16-1s8 1 10 2', '', '#16483a', 2)), Y = (x, y, rot, s = 1) => T(`translate(${x} ${y}) rotate(${rot}) scale(${s})`, P('M0 22V2L-13-14M0 2L13-14', '', '#7c4205', 8.6), P('M0 22V2L-13-14M0 2L13-14', '', '#f3a52e', 5), P('M-9-9l-4-5M9-9l4-5', '', '#d8433a', 5));
    const r = seed(9); let gr = ''; for (let i = 0; i < 60; i++) { const a = r() * 6.28, q = 30 + r() * 82; gr += dot(170 + Math.cos(a) * q, 228 + Math.sin(a) * q, 1.4 + r() * 1.6); }
    return plate({ title: 'A phagocyte engulfing bacteria', defs: rad('ce', '#f4e8fb', '#bfa3dc') + lin('nu', '#8a62c9', '#4a2a86') + lin('ba', '#7fd0a4', '#2f8f6c'),
      over: P(curve([[52, 238], [66, 160], [128, 112], [176, 104], [214, 74], [246, 76], [246, 100], [226, 122], [232, 150], [262, 158], [292, 144], [310, 158], [300, 188], [276, 208], [282, 262], [246, 320], [176, 346], [96, 322]], true), 'url(#ce)', '#4a2a78', 3.8)
        + P(gr, '#8a5fbf', '', 0, { opacity: .55 }) + P('M74 208C80 174 104 146 134 132', '', '#fff', 7, { opacity: .8 })
        + P('M104 236C96 210 124 192 146 208C160 216 158 228 168 230C178 206 214 206 222 230C230 252 208 268 194 262C184 260 180 268 184 280C184 306 148 312 138 290C132 274 146 262 142 254C126 262 108 256 104 236Z', 'url(#nu)', '#2d1560', 3) + P('M118 224C122 214 132 210 140 214M180 226C186 220 196 218 202 222', '', '#d9c6f5', 4)
        + C(226, 302, 25, '#fdf7ff', '#4a2a78', 2.4) + rod(226, 302, 30, .62) + rod(262, 120, -38, 1, 0) + rod(318, 86, -20, .96, 1) + rod(96, 84, 24, .9, 0) + rod(334, 250, 68, .92, 0) + Y(292, 246, -88, .82) + Y(336, 206, 184, .82) + Y(374, 268, 98, .82) + Y(96, 52, 196, .7) + Y(60, 100, 60, .7) });
  },
  // the lungs: trachea with rings of cartilage, bronchi and bronchioles; three lobes on the body's right, two on its left
  t11() {
    const r = seed(21), seg = {}; const add = (w, a, b, m) => { (seg[w] = seg[w] || []).push(`M${n(a[0])} ${n(a[1])}Q${n(m[0])} ${n(m[1])} ${n(b[0])} ${n(b[1])}`); }, tips = [];
    const grow = (x, y, a, len, w, k) => { const e = [x + Math.cos(a) * len, y + Math.sin(a) * len], m = [x + Math.cos(a - .12) * len * .5, y + Math.sin(a - .12) * len * .5]; add(w, [x, y], e, m); if (!k) { tips.push(e); return; } const s = .36 + r() * .2; grow(e[0], e[1], a - s, len * .78, Math.max(1.6, +(w * .7).toFixed(1)), k - 1); grow(e[0], e[1], a + s * 1.05, len * .78, Math.max(1.6, +(w * .7).toFixed(1)), k - 1); };
    grow(152, 164, 2.5, 26, 8, 4); grow(152, 164, 1.72, 40, 9, 5); grow(150, 162, -2.05, 32, 7, 4); grow(250, 166, .56, 26, 8, 4); grow(250, 166, 1.25, 40, 9, 5); grow(250, 164, -1.1, 32, 7, 4);
    const tree = c => Object.entries(seg).sort((a, b) => b[0] - a[0]).map(([w, d]) => P(d.join(''), '', c, w)).join('');
    const RL = 'M166 104C140 74 104 92 82 140C58 194 46 256 50 316C52 332 66 330 84 322C112 310 146 306 170 318C178 322 182 312 180 296C176 260 180 220 178 180C178 150 180 122 166 104Z', LL = 'M234 104C260 74 296 92 318 140C342 194 354 256 350 316C348 332 334 330 316 322C294 312 278 308 258 316C246 322 240 312 246 296C258 270 244 252 226 244C218 236 222 210 222 180C222 150 220 122 234 104Z';
    let ring = ''; for (let y = 40; y < 128; y += 11) ring += `M185 ${y}Q200 ${y + 5} 215 ${y}`;
    return plate({ title: 'The lungs', defs: lin('lu', '#f7b5ae', '#d5686a') + `<clipPath id="L"><path d="${RL}${LL}"/></clipPath>`,
      over: P('M40 342C110 302 290 302 360 342', '', '#8f2f37', 11) + P('M40 342C110 302 290 302 360 342', '', '#d9707a', 6)
        + P(RL + LL, 'url(#lu)', '#7a2431', 4) + G({ 'clip-path': 'url(#L)' }, tree('#8f2f42'), G({ transform: 'translate(-.8 -.8)' }, tree('#ffe9dc')), P(tips.map(q => dot(q[0], q[1], 3.4)).join(''), '#ffd9cc', '#8f2f42', 1.2), P('M54 236C96 214 146 218 182 236M92 122C120 152 152 172 184 176M348 262C312 214 276 180 222 156', '', '#8f2f42', 2.8), P('M66 268C66 214 84 158 108 122M334 236C326 190 314 154 298 126', '', '#fff', 6, { opacity: .35 }))
        + P('M200 118C196 140 174 150 150 166M200 118C204 140 226 150 252 168', '', '#7a2431', 21) + P('M200 118C196 140 174 150 150 166M200 118C204 140 226 150 252 168', '', '#ffe3d6', 15) + P('M181 28H219V126Q200 142 181 126Z', '#ffe3d6', '#7a2431', 3.4) + P(ring, '', '#c98a86', 5.4) + P('M176 30C176 12 190 6 200 14C210 6 224 12 224 30Z', '#f0c7b6', '#7a2431', 3.4) });
  },
  // a kidney cut open: cortex, medulla in pyramids, pelvis and ureter; renal artery and vein
  t13() {
    const O = 'M214 48C140 26 72 92 70 194C70 300 136 368 212 350C262 338 274 290 252 252C240 232 238 216 240 200C240 180 246 166 256 148C280 104 262 62 214 48Z', cx = 252, cy = 200, py = [];
    for (const [a, q, w] of [[-112, 126, 20], [-138, 134, 17], [-160, 142, 15], [180, 146, 15], [160, 142, 15], [138, 134, 17], [112, 126, 20]]) { const A = a / 57.3, W = w / 57.3, p = (t, k) => [cx + Math.cos(t) * k * .98, cy + Math.sin(t) * k], tip = p(A, 58), l = p(A - W * .82, q), m = p(A + W * .82, q), top = p(A, q + 13); let st = ''; for (let i = 1; i < 8; i++) { const e = p(A - W * .82 + W * 1.64 * i / 8, q + 2); st += `M${n(tip[0])} ${n(tip[1])}L${n(e[0])} ${n(e[1])}`; } py.push(P(`M${n(tip[0])} ${n(tip[1])}L${n(l[0])} ${n(l[1])}Q${n(top[0])} ${n(top[1])} ${n(m[0])} ${n(m[1])}Z`, 'url(#py)', '#7a2030', 2.6), P(st, '', '#8f2f3d', 1.3, { opacity: .7 }), P(`M${n(tip[0])} ${n(tip[1])}L${n(cx - 12)} ${n(cy + Math.sin(A) * 24)}`, '', '#8f621a', 21), P(`M${n(tip[0])} ${n(tip[1])}L${n(cx - 12)} ${n(cy + Math.sin(A) * 24)}`, '', '#f7dc9a', 15.5)); }
    return plate({ title: 'A kidney cut open', defs: lin('ko', '#d9836f', '#a1433d') + lin('py', '#c9505a', '#98303f'), field: P(O, '#5a2a1c', '', 0, { opacity: .2, transform: 'translate(8 10)' })
        + P(O, 'url(#ko)', '#5a1420', 4.4) + P('M206 62C146 46 88 104 86 194C86 288 142 348 204 334', '', '#f0ac98', 5, { opacity: .8 })
        + P('M400 166C350 160 300 168 262 182', '', '#6e1218', 21, { 'stroke-linecap': 'butt' }) + P('M400 166C350 160 300 168 262 182', '', '#d63b3f', 15, { 'stroke-linecap': 'butt' }) + P('M400 206C350 202 300 202 262 202', '', '#1b3a6b', 27, { 'stroke-linecap': 'butt' }) + P('M400 206C350 202 300 202 262 202', '', '#4a80c4', 21, { 'stroke-linecap': 'butt' })
        + py.join('') + P('M238 178C268 180 280 200 282 224C284 262 280 320 296 398', '', '#8f621a', 21) + P('M222 156C250 160 262 188 256 216C250 244 236 246 222 246C210 226 208 176 222 156Z', '#f7dc9a', '#8f621a', 2.8) + P('M238 178C268 180 280 200 282 224C284 262 280 320 296 398', '', '#f7dc9a', 15.5) + P('M276 250C277 300 277 340 288 384', '', '#fff', 3.4, { opacity: .7 }) });
  },
  // a motor neurone: cell body and dendrites, a long axon in a myelin sheath, and its endings on a muscle
  t14() {
    const a = [126, 128], b = [236, 150], c = [170, 262], d = [286, 292], my = []; for (let i = 0; i < 7; i++) { const u = .1 + i * .118, v = u + .1, p = []; for (let k = 0; k <= 6; k++) p.push(bez(a, b, c, d, u + (v - u) * k / 6)); my.push(P(curve(p), '', '#1d3f66', 25), P(curve(p), '', '#8fc0e6', 19), P(curve(p), '', '#e2f1fb', 5, { opacity: .85, transform: 'translate(-4 -4)' })); const m = p[3]; if (i !== 3) my.push(E(m[0] + 5, m[1] + 4, 5.5, 3.4, 40, '#4c7fb0')); else my.push(E(m[0] + 5, m[1] + 4, 5.5, 3.4, 40, '#4c7fb0')); }
    const den = 'M112 112C84 92 62 96 32 74M78 95C64 76 66 58 54 38M112 104C108 74 122 58 110 24M113 62C100 50 92 48 84 32M128 104C144 82 160 78 172 46M150 78C166 74 182 78 204 66M98 128C68 130 52 142 20 134M62 135C52 148 44 152 34 170M104 144C88 164 88 178 66 200M88 170C96 182 94 194 100 208';
    const end = 'M286 292C296 304 306 306 322 300M286 292C292 308 292 318 300 330M286 292C276 308 268 312 262 324M306 303C316 312 326 312 338 318'; let st = ''; for (let i = 0; i < 28; i++) st += `M${222 + i * 9} ${n(338 + Math.sin(i / 3) * 2)}l-5 52`;
    return plate({ title: 'A motor neurone', defs: rad('cb', '#fbd98c', '#e08a2c') + lin('ms', '#e8857c', '#b5404a', [0, 0, 0, 1]), field: P('M196 356C250 326 330 316 410 322V420H180Z', 'url(#ms)', '#6e1a26', 3) + P(st, '', '#7e2530', 2, { opacity: .5 }),
      over: P(den, '', '#8a4a0c', 11) + P(curve(Array.from({ length: 9 }, (_, i) => bez(a, b, c, d, i / 8))), '', '#8a4a0c', 12) + P(end, '', '#8a4a0c', 10.5)
        + P(den, '', '#f0b04e', 6) + P(curve(Array.from({ length: 9 }, (_, i) => bez(a, b, c, d, i / 8))), '', '#f0b04e', 7) + P(end, '', '#f0b04e', 5.5)
        + [[322, 300], [300, 331], [262, 325], [338, 318]].map(q => C(q[0], q[1], 8.6, '#f0b04e', '#8a4a0c', 2.6)).join('')
        + my.join('') + P('M92 108C104 88 140 88 152 110C164 134 146 156 124 154C98 154 80 132 92 108Z', 'url(#cb)', '#8a4a0c', 3.2) + C(121, 121, 15, '#8a62c9', '#3d2673', 2.6) + C(124, 119, 5, '#3d2673') + P('M100 116C104 106 112 102 120 101', '', '#fff', 4, { opacity: .7 }) });
  },
  // testing antibiotics: bacteria grown on agar, discs of antibiotic, and clear zones where the bacteria cannot grow
  t15() {
    const r = seed(17), disc = [[140, 128, 50, '#fff'], [254, 112, 26, '#fff'], [292, 208, 42, '#fff'], [222, 296, 12, '#fff'], [118, 246, 36, '#fff'], [204, 200, 12, '#fff']]; let bac = ['', '', '']; for (let i = 0; i < 2500; i++) { const a = r() * 6.283, q = Math.sqrt(r()) * 156, x = 200 + Math.cos(a) * q, y = 200 + Math.sin(a) * q; if (disc.some(d => Math.hypot(d[0] - x, d[1] - y) < d[2])) continue; bac[i % 3] += `M${Math.round(x)} ${Math.round(y)}h${1 + (i % 3)}`; }
    const pill = (x, y, rot, a, b) => T(`translate(${x} ${y}) rotate(${rot})`, R(-46, -13, 100, 36, 18, '#1b2f22', '', 0, { opacity: .25 }), R(-48, -18, 96, 36, 18, a, INK, 3.4), P('M0-18H30A18 18 0 0 1 30 18H0Z', b, INK, 3.4), P('M-30-8H28', '', '#fff', 6, { opacity: .65 }));
    return plate({ title: 'Antibiotic discs on a plate of bacteria', defs: rad('ag', '#fbe6ae', '#e2b45c'),
      over: C(206, 208, 180, '#1b2f22', '', 0, { opacity: .2 }) + C(200, 200, 179, '#eef6f2', '#48665c', 3) + C(200, 200, 166, 'url(#ag)', '#8f6a22', 3) + bac.map((d, i) => P(d, '', ['#a8702a', '#8f5a1c', '#c08a3c'][i], 3)).join('')
        + disc.map(d => (d[2] > 14 ? C(d[0], d[1], d[2], '#fdf0c4', '#c79a48', 1.4, { opacity: .75 }) : '') + C(d[0] + 1.6, d[1] + 2.4, 11, '#6b4a10', '', 0, { opacity: .35 }) + C(d[0], d[1], 11, '#fffef8', '#55606a', 2.2)).join('') + P('M46 158C62 98 106 56 160 42M352 256C336 300 310 330 276 346', '', '#fff', 7, { opacity: .75 })
        + pill(330, 334, -24, '#f7f3ea', '#d8433a') + pill(262, 368, 8, '#f2c14a', '#3f8f9f') });
  },
};
