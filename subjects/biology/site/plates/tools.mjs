/* Plates for the site's own pages: the lab, exam practice, flashcards, films, simulations, the notebook and diagrams */
import { P, C, E, R, G, T, n, seed, curve, poly, dot, blob, bez, lin, rad, plate } from './kit.mjs';
const INK = '#17342a';
const leaf = (x, y, s, rot, a = '#6fae48', b = '#23541f') => T(`translate(${x} ${y}) rotate(${rot}) scale(${s})`, P('M0 60C-46 30 -46 -30 0 -70C46 -30 46 30 0 60Z', a, b, 3), P('M0 78V-62M0 40L-26 18M0 40L26 18M0 18L-32 -8M0 18L32 -8M0 -6L-28 -30M0 -6L28 -30M0 -28L-16 -44M0 -28L16 -44', '', b, 2.4));

export const tools = {
  // a light microscope, seen from the side, with a slide on its stage
  lab() {
    return plate({ title: 'A microscope', defs: lin('m', '#f4f7f2', '#a9bcb2', [0, 0, 1, 0]) + lin('d', '#2f6a52', '#133528'), field: E(200, 352, 150, 14, 0, '#1b2f22', '', 0, { opacity: .18 }),
      over: P('M92 350C92 328 110 322 140 322H262C296 322 310 330 310 350Z', 'url(#d)', INK, 4) + P('M236 326C300 300 322 236 296 178C284 140 256 110 206 104V148C250 152 270 208 250 256C240 274 224 286 204 292V326Z', 'url(#m)', INK, 4) + C(262, 268, 19, '#d9a13a', INK, 4) + C(262, 268, 9, '#f6d27a', INK, 2.4) + C(276, 206, 12, '#d9a13a', INK, 3.4)
        + R(100, 246, 140, 15, 5, 'url(#d)', INK, 3.6) + R(116, 238, 90, 8, 2, '#bfe4ef', '#1f5f80', 2.4) + E(156, 238, 13, 4, 0, '#d8576a') + P('M104 246V234H122M224 246V234H208', '', INK, 4) + R(140, 262, 34, 16, 4, '#c7d3d8', INK, 3) + E(157, 306, 24, 9, -16, '#eaf6fa', INK, 3.4) + P('M157 298V280', '', '#ffd45e', 7, { opacity: .8 })
        + R(150, 60, 40, 124, 9, 'url(#m)', INK, 4) + R(146, 38, 48, 30, 7, 'url(#d)', INK, 4) + R(154, 24, 32, 16, 5, '#dfe8eb', INK, 3.4) + P('M160 76V172', '', '#fff', 6, { opacity: .8 }) + R(140, 174, 60, 17, 7, 'url(#d)', INK, 4) + R(188, 112, 30, 28, 5, 'url(#d)', INK, 3.6) + R(145, 191, 23, 30, 4, '#f6d27a', INK, 3.4) + R(149, 220, 15, 12, 3, '#dfe8eb', INK, 3) + R(174, 190, 20, 24, 4, '#8fc0e6', INK, 3.4) });
  },
  // a question paper with a drawing to label, and a pencil
  paper() {
    return plate({ title: 'A question paper', defs: lin('pe', '#ffd45e', '#e39a1e'),
      over: T('rotate(-7 200 200)', R(92, 52, 214, 300, 8, '#1b2f22', '', 0, { opacity: .2 }) + R(84, 42, 214, 300, 8, '#fffef8', INK, 3.6) + P('M106 72H196M106 88H164', '', INK, 6) + P('M262 72H276', '', '#d8576a', 6) + P(blob(172, 158, 46, 9, .16, seed(3), .86), '#e9f4c4', '#2f7f35', 3.4) + C(164, 160, 15, '#8a62c9', '#3d2673', 2.6) + E(196, 140, 9, 5, 20, '#f0a45a', '#9c4416', 2) + E(190, 180, 9, 5, -20, '#f0a45a', '#9c4416', 2) + P('M168 158L250 136M200 178L250 178M212 146', '', INK, 2.4) + P('M254 136H280M254 178H280', '', '#7a9a8a', 3, { 'stroke-dasharray': '3 5' })
        + P('M106 232H276M106 256H276M106 280H276M106 304H226', '', '#9db4a8', 3) + P('M108 226C118 214 122 230 132 220S146 230 156 220S172 228 182 218S198 228 210 220M108 250C120 240 126 254 136 244S152 254 164 244S176 250 184 246', '', '#28557a', 3.4) + P('M252 292L264 306L290 268', '', '#2f8f4a', 8))
        + T('translate(292 262) rotate(38)', P('M-11 -118H11V52L0 84L-11 52Z', 'url(#pe)', INK, 3.6) + P('M-11 52L0 84L11 52C6 48 4 56 0 52C-4 56 -6 48 -11 52Z', '#fbe3bd', INK, 2.8) + P('M-4 72L0 84L4 72Z', INK) + R(-12, -140, 24, 24, 5, '#e0668a', INK, 3.4) + P('M-12 -116H12M-12 -110H12', '', INK, 3) + P('M-3 -104V46', '', '#fff', 4, { opacity: .6 })) });
  },
  // flashcards: a picture on one, its name on another
  cards() {
    const card = (x, y, rot, bg, kid) => T(`translate(${x} ${y}) rotate(${rot})`, R(-78, -106, 164, 224, 18, '#1b2f22', '', 0, { opacity: .2 }), R(-84, -114, 164, 224, 18, bg, INK, 4), kid);
    return plate({ title: 'Flashcards', over: card(126, 214, -17, '#a83a64', P('M-54 -72H50M-54 -44H20', '', '#f6c9d8', 7) + C(-2, 36, 34, '#f6c9d8')) + card(268, 210, 15, '#e0a02c', P('M-54 -76H40', '', '#fff1c8', 7) + P('M-30 60C-10 0 10 -10 40 -30', '', '#fff1c8', 7)) + card(198, 198, -2, '#fffef8', leaf(-2, -8, 1.02, 14)) });
  },
  // a strip of film: a cell dividing by mitosis, stage by stage
  films() {
    const cell = (x, y, art, two) => T(`translate(${x} ${y})`, two ? P('M0 -30C12 -44 46 -38 46 0C46 38 12 44 0 30C-12 44 -46 38 -46 0C-46 -38 -12 -44 0 -30Z', '#f3e3f7', '#5a3a8a', 3) : E(0, 0, 44, 37, 0, '#f3e3f7', '#5a3a8a', 3), art);
    const chr = (x, y, c, rot = 0) => T(`translate(${x} ${y}) rotate(${rot})`, P('M-6 -11Q0 0 -6 11M6 -11Q0 0 6 11', '', c, 5.4)), v = (x, y, c, s) => P(`M${x + s * 9} ${y - 7}Q${x - s * 5} ${y} ${x + s * 9} ${y + 7}`, '', c, 5), a = '#d8435a', b = '#28699a', sp = P('M-38 0C-14 -30 14 -30 38 0M-38 0C-14 -13 14 -13 38 0M-38 0H38M-38 0C-14 13 14 13 38 0M-38 0C-14 30 14 30 38 0', '', '#b9a0cc', 1.5);
    const fr = [cell(0, 0, C(0, 0, 21, '#cdb1e0', '#5a3a8a', 2.4) + P('M-13 -5C-4 -14 2 4 10 -6M-12 8C-2 -2 4 14 12 4', '', a, 3)), cell(0, 0, chr(-14, -9, a, 24) + chr(13, -11, b, -30) + chr(-10, 14, b, 60) + chr(15, 12, a, 10)), cell(0, 0, sp + [-22, -7, 8, 23].map((y, i) => T(`translate(0 ${y}) scale(.72)`, chr(0, 0, i % 2 ? a : b))).join('')), cell(0, 0, sp + [-20, -7, 7, 20].map((y, i) => v(-19, y, i % 2 ? a : b, 1) + v(19, y, i % 2 ? a : b, -1)).join('')), cell(0, 0, C(-23, 0, 14, '#cdb1e0', '#5a3a8a', 2.2) + C(23, 0, 14, '#cdb1e0', '#5a3a8a', 2.2) + P('M-30 -3C-24 -9 -20 3 -15 -3M16 -3C22 -9 26 3 31 -3', '', a, 2.6), 1)];
    const strip = (list, y) => { let h = ''; const w = 118, x0 = 200 - list.length * w / 2; h += P(`M-20 ${y - 68}H420V${y + 68}H-20Z`, '#1d3428', '#0c1a13', 3); for (let x = -8; x < 410; x += 22) h += R(x, y - 61, 11, 9, 2, '#f3efd8') + R(x, y + 52, 11, 9, 2, '#f3efd8'); list.forEach((c, i) => { h += R(x0 + i * w + 5, y - 46, w - 10, 92, 7, '#fffdf2') + T(`translate(${n(x0 + (i + .5) * w)} ${y})`, c); }); return h; };
    return plate({ title: 'A cell dividing, frame by frame', field: T('rotate(-11 200 200)', strip([fr[4], fr[0], fr[1], fr[2]], 122) + strip([fr[2], fr[3], fr[4], fr[0]], 278)) });
  },
  // a rate graph with its optimum, and a flask
  graph() {
    let g = ''; for (let i = 0; i < 11; i++) g += `M${70 + i * 26} 60V320M70 ${60 + i * 26}H330`;
    return plate({ title: 'A graph of rate against temperature', over: R(66, 54, 272, 272, 10, '#1b2f22', '', 0, { opacity: .18 }) + R(58, 46, 284, 286, 10, '#fffef8', INK, 3.6) + P(g, '', '#c9dcc4', 1.6) + P('M96 288C150 276 188 200 214 134C224 108 240 96 250 112C264 136 268 220 280 288Z', '#bfe0a4', '', 0, { opacity: .7 }) + P('M96 72V288H326', '', INK, 5) + P('M89 82l7-12 7 12M316 281l12 7-12 7', '', INK, 4) + P('M96 288C150 276 188 200 214 134C224 108 240 96 250 112C264 136 268 220 280 288', '', '#c2334f', 7) + P('M240 106V288', '', INK, 2.6, { 'stroke-dasharray': '3 8' }) + [[122, 281], [152, 258], [182, 206], [212, 138], [240, 104], [262, 158], [274, 244]].map(q => P(`M${q[0] - 6} ${q[1] - 6}l12 12m0-12l-12 12`, '', '#28557a', 3.6)).join('')
      + T('translate(318 288)', P('M-14 -66V-28L-46 34C-50 44 -44 52 -34 52H34C44 52 50 44 46 34L14 -28V-66Z', '#eef7f4', INK, 4) + P('M-29 2L-46 34C-50 44 -44 52 -34 52H34C44 52 50 44 46 34L29 2C14 10 -12 -6 -29 2Z', '#f0a83c', INK, 3) + P('M-20 -66H20', '', INK, 7) + C(-10, 26, 5, '#fff') + C(10, 34, 4, '#fff') + C(6, 16, 3, '#fff') + P('M-6 -56V-24L-22 6', '', '#fff', 4)) });
  },
  // a naturalist's notebook with a pressed leaf
  book() {
    return plate({ title: 'A notebook with a pressed leaf', defs: lin('pg', '#fffdf2', '#efe6c6', [0, 0, 1, 0]) + lin('pg2', '#efe6c6', '#fffdf2', [0, 0, .5, 0]),
      over: T('rotate(-5 200 200)', R(38, 84, 330, 250, 12, '#1b2f22', '', 0, { opacity: .22 }) + R(30, 74, 340, 250, 12, '#7a2f45', INK, 4) + P('M200 92C160 74 90 76 46 84V306C90 298 160 296 200 314Z', 'url(#pg)', INK, 3) + P('M200 92C240 74 310 76 354 84V306C310 298 240 296 200 314Z', 'url(#pg2)', INK, 3) + P('M200 92V314', '', INK, 2.4)
        + leaf(124, 186, 1.02, -14) + P('M88 238L112 246M140 128L160 138', '', '#f3e2a8', 13, { opacity: .85, 'stroke-linecap': 'butt' }) + P('M160 170H180M150 214H178', '', INK, 2.2) + P('M232 116H318', '', '#7a2f45', 7) + P('M232 142C262 138 300 140 332 144M232 162C262 158 300 160 332 164M232 182C262 178 300 180 310 182', '', '#7d9488', 3.6) + P('M234 214l7 8 13-16M234 242l7 8 13-16', '', '#2f8f4a', 5) + P('M266 216H330M266 244H318M266 272H326', '', '#7d9488', 3.6) + C(244, 272, 7, '', '#7d9488', 3)
        + P('M300 74V132L312 120L324 132V74Z', '#e0a02c', INK, 3)) });
  },
  // a leaf ready to label
  label() {
    return plate({ title: 'A leaf to label', over: leaf(186, 190, 2.05, 0, '#7dbb4e') + P('M190 110H300M232 176H318M214 252H304M186 342H290', '', INK, 3) + [[190, 110], [232, 176], [214, 252], [186, 342]].map(q => C(q[0], q[1], 5.5, INK)).join('') + [[300, 98], [318, 164], [304, 240], [290, 330]].map((q, i) => R(q[0], q[1], 74, 25, 7, i === 1 ? '#f5c447' : '#fffef8', INK, 3) + P(`M${q[0] + 12} ${q[1] + 13}h${[44, 50, 36, 46][i]}`, '', i === 1 ? INK : '#9db4a8', 4)).join('') });
  },
};
