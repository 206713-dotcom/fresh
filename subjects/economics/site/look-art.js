/* EcBiz Economics: the drawings. Each chapter has one (a farm, a market, a factory, a bank, a town, a harbour, a clock tower)
   and so does every page and lesson. Each is flat SVG in a 480 by 300 box, standing on its bottom edge and lit from the left,
   made to sit in the picture slots of ../../format.css. EconArt.pic(name) gives one; EconArt.lesson(id) the one for a lesson.
   Nothing here moves. The graphs follow the course's own convention: D slopes down, S slopes up. */
window.EconArt = (() => {
  'use strict';
  const INK = '#0b2a20', CREAM = '#fff4dc', WHITE = '#fffdf6', RED = '#e2492b', RED2 = '#b5341b', GOLD = '#f4b731', GOLD2 = '#cf8a17',
    GREEN = '#1f7a58', GREEN2 = '#125640', DEEP = '#0d3f30', BLUE = '#3489b4', BLUE2 = '#1f6488', STONE = '#e6d8b8', STONE2 = '#c3b08a', LEAF = '#5aa03a', LEAF2 = '#3d7a28';
  const r = (x, y, w, h, f, rx = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"${rx ? ` rx="${rx}"` : ''}/>`;
  const p = (d, f) => `<path d="${d}" fill="${f}"/>`;
  const c = (x, y, q, f) => `<circle cx="${x}" cy="${y}" r="${q}" fill="${f}"/>`;
  const l = (d, s, w = 3, cap = 'round') => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="${cap}" stroke-linejoin="round"/>`;
  const t = (x, y, s, size, f = INK, w = 600, a = 'middle') => `<text x="${x}" y="${y}" font-size="${size}" font-weight="${w}" text-anchor="${a}" fill="${f}">${s}</text>`;
  const g = (x, y, s, body) => `<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`;
  const many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  // a block with its shadow side on the right
  const block = (x, y, w, h, f, f2, side = .24) => r(x, y, w, h, f) + r(x + w * (1 - side), y, w * side, h, f2);
  const panes = (x, y, cols, rows, dx, dy, w, h, f) => many(rows, j => many(cols, i => r(x + i * dx, y + j * dy, w, h, f)));
  const tree = (x, y, s = 1, f = LEAF, f2 = LEAF2) => g(x, y, s, r(-3, -26, 6, 26, '#7a4a22') + c(0, -44, 24, f) + p('M0-68a24 24 0 0 1 0 48z', f2));
  const cypress = (x, y, s = 1) => g(x, y, s, p('M0-74c10 18 14 40 10 74h-20c-4-34 0-56 10-74z', GREEN) + p('M0-74c10 18 14 40 10 74H0z', GREEN2));
  const coin = (x, y, q = 22, mark = '$') => c(x + q * .08, y + q * .1, q, GOLD2) + c(x, y, q, GOLD) + `<circle cx="${x}" cy="${y}" r="${q * .74}" fill="none" stroke="${GOLD2}" stroke-width="${q * .09}"/>` + (mark ? t(x, y + q * .36, mark, q * 1.02, '#8a5608', 600) : '');
  const stack = (x, y, n, w = 46) => many(n, i => { const Y = y - i * 9; return r(x - w / 2, Y - 9, w, 9, i % 2 ? GOLD : '#e6a21f', 3) + r(x + w * .22, Y - 9, w * .28, 9, GOLD2, 3); }) + `<ellipse cx="${x}" cy="${y - n * 9}" rx="${w / 2}" ry="5" fill="#ffd76f"/>`;
  const person = (x, y, s, f, skin = '#b9764a') => g(x, y, s, p('M-11 0v-30a11 11 0 0 1 22 0V0z', f) + p('M3 0v-41a11 11 0 0 1 8 11V0z', 'rgba(11,42,32,.22)') + c(0, -50, 9, skin) + p('M-9-51a9 9 0 0 1 18 0c-6-3-12-3-18 0z', INK));
  const box = (x, y, w, h, f, f2) => r(x, y, w, h, f) + r(x + w * .78, y, w * .22, h, f2) + many(Math.floor(w / 11), i => i ? r(x + i * 11, y + 4, 2, h - 8, 'rgba(11,42,32,.2)') : '');

  const van = r(376, 234, 62, 48, WHITE) + r(420, 234, 18, 48, STONE) + p('M438 246h20l16 18v18h-36z', RED) + p('M444 251h12l10 13h-22z', '#cfe5ef') + c(394, 284, 12, INK) + c(394, 284, 5, STONE) + c(454, 284, 12, INK) + c(454, 284, 5, STONE) + c(406, 258, 11, GREEN) + r(376, 278, 98, 5, INK);

  // the graph board: axes with their letters, then the curves
  const board = (curves, up = 'P', along = 'Q') => l('M150 300L196 40M330 300L284 40M240 200v100', '#7a4a22', 9) + r(104, 44, 272, 196, '#7a4a22', 6) + r(114, 54, 252, 176, WHITE, 2) + r(114, 54, 252, 8, STONE)
    + l('M150 206V78M150 206h188', INK, 4) + curves + t(up.length > 1 ? 136 : 138, up.length > 1 ? 76 : 90, up, up.length > 1 ? 14 : 18) + t(336, 224, along, 18) + r(94, 238, 292, 12, '#5a3315', 4)
    + r(128, 230, 30, 9, GREEN, 3) + r(168, 230, 24, 9, RED, 3) + stack(414, 300, 6) + stack(60, 300, 3);
  // demand and supply: a sideways shift, a faded one for the old curve (o), and the letter at its end
  const D = (x = 0, o = 1, m = 'D') => `<g transform="translate(${x} 0)" opacity="${o}">` + l('M168 92l138 98', GREEN, 6) + (o < 1 ? '' : t(312, 203, m, 19, GREEN2, 600, 'start')) + '</g>';
  const S = (x = 0, o = 1, m = 'S') => `<g transform="translate(${x} 0)" opacity="${o}">` + l('M168 190L306 92', RED, 6) + (o < 1 ? '' : t(312, 97, m, 19, RED2, 600, 'start')) + '</g>';
  const dash = d => `<path d="${d}" fill="none" stroke="${STONE2}" stroke-width="3" stroke-dasharray="7 6"/>`;

  const ART = {
    /* chapter 1: the land, where the resources come from */
    farm: () => p('M12 300Q8 214 92 206C150 180 196 176 246 190C312 206 352 208 396 196Q474 196 470 300z', '#7dbb46')
      + p('M12 300q4-40 26-50C120 222 200 224 282 246c70 18 130 14 186 4q4 20 2 50z', '#5f9e36')
      + many(5, i => l(`M${52 + i * 32} 298q${10 + i * 3}-20 ${30 + i * 5}-38`, '#8bc750', 5)) + many(4, i => l(`M${286 + i * 40} 298q-6-14-18-26`, '#4b8429', 5))
      + p('M116 192l12-118h38l12 118z', CREAM) + p('M150 192V74h16l12 118z', STONE2) + p('M122 78q25-34 50 0z', RED) + p('M147 61q16 2 25 17h-25z', RED2) + r(138, 158, 18, 34, '#7a4a22') + r(140, 112, 13, 16, BLUE2)
      + g(147, 78, 1, many(4, i => `<g transform="rotate(${i * 90 + 22})">` + r(-2.5, -86, 5, 86, '#7a4a22') + r(2.5, -84, 19, 58, WHITE) + many(4, k => r(2.5, -84 + 14.5 * k, 19, 2, STONE2)) + '</g>') + c(0, 0, 7, '#7a4a22'))
      + r(282, 156, 106, 72, RED) + r(360, 156, 28, 72, RED2) + p('M272 160l30-44h66l30 44z', '#7c2413') + p('M302 116h66l30 44h-36z', '#5f1a0d') + r(312, 180, 36, 48, CREAM) + l('M312 180l36 48M348 180l-36 48', RED, 4) + r(322, 130, 18, 16, CREAM)
      + tree(416, 226, 1.05) + tree(444, 236, .74, '#6fb045') + tree(70, 232, .9)
      + many(4, i => g(214 + i * 17, 262 + (i % 2) * 8, 1, p('M-6 0q-2-18 6-24q8 6 6 24z', GOLD) + p('M0-24q8 6 6 24H0z', GOLD2))),
    /* chapter 2: the market, where buyers and sellers agree a price */
    market: () => {
      const stall = (x, f, f2, goods, tag) => g(x, 0, 1, r(8, 176, 6, 124, '#7a4a22') + r(126, 176, 6, 124, '#5a3315') + r(14, 176, 112, 60, 'rgba(11,42,32,.32)')
        + r(0, 236, 140, 64, '#b06f35') + r(104, 236, 36, 64, '#8b5324') + many(3, i => r(0, 252 + i * 16, 140, 2, 'rgba(11,42,32,.22)')) + goods
        + many(7, i => p(`M${i * 20} 134h20l0 44a10 10 0 0 1-20 0z`, i % 2 ? WHITE : f)) + p('M100 134h40v44a10 10 0 0 1-20 0 10 10 0 0 1-20 0z', 'rgba(11,42,32,.16)') + p('M12 112h116l12 24H0z', f2)
        + r(50, 258, 40, 26, WHITE, 3) + t(70, 277, tag, 18));
      const pile = (x, y, f, f2) => many(4, i => c(x + i * 13, y, 7.5, f)) + many(3, i => c(x + 6.5 + i * 13, y - 10, 7.5, f)) + c(x + 39, y, 7.5, f2) + c(x + 32.5, y - 10, 7.5, f2);
      return l('M10 74Q120 116 240 78T470 70', INK, 2) + many(13, i => { const u = i / 12, x = 14 + u * 452, y = 76 + Math.sin(u * Math.PI * 2) * 16 + 4; return p(`M${x - 9} ${y}h18l-9 20z`, [RED, WHITE, GREEN, GOLD][i % 4]); })
        + stall(12, RED, RED2, pile(16, 229, '#ef6a3a', RED) + pile(74, 229, '#8cc152', LEAF2), '$2') + stall(170, GREEN, GREEN2, pile(16, 229, GOLD, GOLD2) + r(78, 208, 14, 28, STONE) + r(94, 200, 14, 36, WHITE) + r(110, 210, 12, 26, STONE2), '$5')
        + stall(328, BLUE, BLUE2, r(12, 224, 118, 12, WHITE) + many(3, i => p(`M${20 + i * 36} 222q12-13 24-2l8-7v16l-8-6q-12 11-24-1z`, i % 2 ? '#a9cfe0' : '#d6ebf3') + c(26 + i * 36, 220, 1.8, INK)), '$4')
        + person(162, 300, 1.15, GOLD, '#8a5232') + person(318, 300, 1.08, RED, '#d79a6c');
    },
    /* chapter 3: the factory, the workers and the van */
    factory: () => p('M60 122q-14-20 8-30 4-22 26-16 16-20 36-2 22-4 20 18 14 6 4 22z', 'rgba(255,253,246,.72)') + block(84, 96, 28, 140, '#d9674a', RED2) + r(80, 90, 36, 12, WHITE) + r(84, 118, 28, 10, WHITE) + block(136, 122, 26, 114, '#d9674a', RED2) + r(132, 116, 34, 10, WHITE)
      + many(4, i => p(`M${34 + i * 78} 214v-60l78 34v26z`, i % 2 ? '#f0e4c8' : CREAM) + p(`M${40 + i * 78} 210v-44l22 10v34z`, BLUE)) + r(34, 210, 312, 90, STONE) + r(300, 210, 46, 90, STONE2)
      + panes(52, 228, 5, 1, 34, 0, 24, 26, BLUE2) + panes(52, 228, 5, 1, 34, 0, 10, 26, BLUE) + r(230, 232, 54, 68, DEEP) + many(5, i => r(230, 238 + i * 12, 54, 3, GREEN)) + r(34, 268, 312, 5, 'rgba(11,42,32,.14)')
      + van
      + person(358, 300, 1, BLUE, '#8a5232') + p('M349 249a9 9 0 0 1 18 0z', GOLD) + person(212, 300, 1, GREEN, '#d79a6c') + p('M203 249a9 9 0 0 1 18 0z', GOLD),
    /* chapter 4: the central bank and the government */
    bank: () => block(20, 160, 84, 140, '#9d8bd6', '#7a67b8') + panes(32, 176, 3, 5, 18, 22, 10, 12, '#f1ecff') + block(376, 130, 88, 170, '#9d8bd6', '#7a67b8') + panes(388, 146, 3, 6, 18, 23, 10, 12, '#f1ecff')
      + p('M196 92a44 44 0 0 1 88 0z', GREEN) + p('M250 49a44 44 0 0 1 34 43h-34z', GREEN2) + r(190, 90, 100, 16, WHITE) + l('M240 48V8', INK, 4) + p('M242 10h42l-10 11 10 11h-42z', RED)
      + p('M92 152l148-54 148 54z', WHITE) + p('M240 98l148 54H240z', STONE) + p('M132 146l108-38 108 38z', '#d9ccaa') + coin(240, 132, 13) + r(92, 152, 296, 14, WHITE) + r(92, 164, 296, 5, STONE2)
      + r(106, 169, 268, 101, '#8d7a55') + r(220, 194, 40, 76, INK) + r(224, 198, 15, 72, GREEN2) + r(241, 198, 15, 72, GREEN2)
      + many(6, i => { const x = 108 + i * 46 + (i > 2 ? 6 : 0); return r(x - 3, 169, 34, 7, WHITE) + r(x, 176, 28, 90, WHITE) + r(x + 18, 176, 10, 90, STONE) + r(x + 7, 180, 2, 82, STONE2) + r(x - 3, 264, 34, 7, WHITE); })
      + r(88, 270, 304, 10, WHITE) + r(74, 280, 332, 10, STONE) + r(60, 290, 360, 10, STONE2) + cypress(46, 300, 1.05) + cypress(436, 300, 1.05),
    /* chapter 5: the growing town: school, clinic, homes, and a tower going up */
    town: () => block(26, 226, 70, 74, CREAM, STONE2) + p('M18 228l43-36 43 36z', RED) + p('M61 192l43 36H61z', RED2) + r(40, 246, 16, 18, BLUE) + r(66, 262, 16, 38, '#7a4a22')
      + block(110, 190, 92, 110, WHITE, STONE) + r(110, 182, 92, 10, GREEN2) + r(150, 200, 12, 34, RED) + r(139, 211, 34, 12, RED) + panes(122, 246, 3, 1, 26, 0, 14, 16, BLUE) + r(148, 272, 18, 28, BLUE2)
      + block(216, 140, 72, 160, '#f0a63a', GOLD2) + panes(228, 156, 3, 5, 18, 24, 11, 14, CREAM) + r(240, 278, 22, 22, INK) + p('M222 140l12-16h44l-12 16z', BLUE2) + l('M238 138l8-12M252 138l8-12', '#cfe5ef', 2)
      + block(302, 92, 70, 208, '#4fb3a1', '#24897b') + panes(313, 108, 3, 7, 18, 25, 11, 14, '#e8fbf4')
      + r(386, 150, 8, 150, INK) + r(426, 150, 8, 150, INK) + many(4, i => r(382, 156 + i * 36, 62, 7, STONE2)) + r(394, 235, 32, 65, STONE) + r(394, 271, 32, 3, STONE2)
      + l('M454 300V44M448 300V44M448 60l6 12-6 12 6 12-6 12 6 12-6 12 6 12-6 12 6 12-6 12 6 12-6 12', RED, 3) + l('M320 48h150M451 22L340 47M451 22l18 26M451 22v26', RED, 4) + r(462, 48, 14, 18, INK) + l('M352 50v52', INK, 2) + r(338, 102, 28, 10, GOLD)
      + tree(12, 300, .7) + tree(208, 300, .62) + person(180, 300, .72, GOLD, '#8a5232') + person(196, 300, .55, BLUE, '#8a5232'),
    /* chapter 6: the harbour, where goods come in and go out */
    harbour: () => r(300, 262, 170, 38, STONE2, 6) + r(300, 262, 170, 8, STONE, 4) + l('M352 262V62M432 262V62M352 150h80M352 262l80-112M352 150l80-88', GREEN2, 8, 'butt') + r(338, 60, 110, 15, GREEN) + r(338, 254, 28, 10, INK) + r(418, 254, 28, 10, INK)
      + l('M150 67h300', GREEN, 10, 'butt') + l('M392 62V20L190 64M392 20l54 42', GREEN2, 4) + r(384, 74, 34, 24, GOLD) + r(390, 79, 14, 12, BLUE2) + r(246, 72, 26, 10, INK) + l('M250 82v34M268 82v34', INK, 2) + box(228, 116, 62, 30, RED, RED2)
      + box(56, 182, 56, 26, BLUE, BLUE2) + box(114, 182, 56, 26, GOLD, GOLD2) + box(172, 182, 56, 26, GREEN, GREEN2) + box(230, 182, 50, 26, '#f7e9c6', STONE2) + box(56, 155, 56, 26, RED, RED2) + box(114, 155, 56, 26, GREEN, GREEN2) + box(172, 155, 56, 26, BLUE, BLUE2) + box(114, 128, 56, 26, GOLD, GOLD2)
      + block(12, 122, 40, 86, WHITE, STONE) + r(8, 116, 48, 9, INK) + r(17, 134, 30, 10, BLUE2) + panes(17, 154, 2, 2, 16, 18, 9, 9, BLUE2) + r(24, 92, 14, 26, RED) + r(24, 92, 14, 8, INK)
      + p('M-6 208h306l-20 62H22z', DEEP) + p('M-1 222h296l-4 12H4z', RED) + p('M4 288v-19q18-9 36 0' + 't36 0'.repeat(8) + 'v19q0 12-12 12H16q-12 0-12-12z', '#1a7a86') + p('M4 288v-4q18-9 36 0' + 't36 0'.repeat(8) + 'v4q0 12-12 12H16q-12 0-12-12z', '#0f5a66'),
    /* chapter 7: the clock tower over the exam hall */
    clock: () => block(60, 196, 130, 104, STONE, STONE2) + p('M50 198l74-40 74 40z', GREEN) + p('M124 158l74 40h-74z', GREEN2) + panes(78, 220, 4, 1, 27, 0, 15, 40, BLUE2) + block(290, 196, 130, 104, STONE, STONE2) + p('M282 198l74-40 74 40z', GREEN) + p('M356 158l74 40h-74z', GREEN2) + panes(306, 220, 4, 1, 27, 0, 15, 40, BLUE2)
      + block(188, 92, 104, 208, CREAM, STONE2) + r(180, 86, 120, 12, WHITE) + p('M190 86l50-70 50 70z', RED) + p('M240 16l50 70h-50z', RED2) + l('M240 18V2', INK, 4) + c(240, 140, 35, INK) + c(240, 140, 30, WHITE) + many(12, i => `<rect x="238.6" y="113" width="2.8" height="7" fill="${INK}" transform="rotate(${i * 30} 240 140)"/>`) + l('M240 140V120M240 140l13 8', INK, 4) + c(240, 140, 4, RED)
      + r(180, 184, 120, 8, WHITE) + p('M220 300v-52a20 20 0 0 1 40 0v52z', INK) + p('M224 300v-50a16 16 0 0 1 16-16v66z', '#7a4a22') + tree(34, 300, .95) + tree(450, 300, .95),

    /* the other pages */
    easel: () => board(D() + S() + dash('M150 141h87M237 141v65') + c(237, 141, 7, GOLD2)),
    demand: () => board(D()), supply: () => board(S()),
    demandShift: () => board(D(-14, .35) + D(34) + l('M200 124h34M226 117l9 7-9 7', GOLD2, 4)),
    supplyShift: () => board(S(-14, .35) + S(34) + l('M190 166h36M218 159l9 7-9 7', GOLD2, 4)),
    priceShift: () => board(D(-16, .35) + D(34) + S() + dash('M150 147h79M150 129h104M229 147v59M254 129v77') + c(229, 147, 6, GOLD2) + c(254, 129, 6, GOLD2)),
    maxPrice: () => board(D() + S() + l('M150 172h172', GOLD2, 5) + t(300, 166, 'Max', 15)),
    tax: () => board(D() + S(34, .35) + S(-14) + l('M286 126h-32M262 119l-9 7 9 7', GOLD2, 4)),
    labour: () => board(D(0, 1, 'DL') + S(0, 1, 'SL') + dash('M150 141h87M237 141v65'), 'W', 'L'),
    minWage: () => board(D(0, 1, 'DL') + S(0, 1, 'SL') + l('M150 112h172', GOLD2, 5) + dash('M196 112v94M278 112v94'), 'W', 'L'),
    ppc: () => board(l('M150 92Q268 96 292 206', GREEN, 6) + c(236, 116, 7, GOLD2) + c(196, 162, 7, RED), 'A', 'B'),
    ppcShift: () => board(`<g opacity=".4">${l('M150 124Q226 128 246 206', GREEN, 6)}</g>` + l('M150 86Q286 92 312 206', GREEN, 6) + l('M226 152l22-16M238 135l11 0-3 11', GOLD2, 4), 'A', 'B'),
    cost: () => board(l('M170 98Q206 194 250 180Q296 166 326 104', RED, 6) + dash('M238 182v24') + c(238, 182, 7, GOLD2) + t(334, 98, 'AC', 17, RED2), 'C', 'Q'),
    growth: () => board(l('M156 192L196 172 226 178 268 132 300 126 330 88', GREEN, 6) + c(330, 88, 7, GOLD2), 'GDP', 't'),
    recession: () => board(l('M156 126L190 98 222 112 258 162 292 184 330 166', RED, 6) + c(292, 184, 7, GOLD2), 'GDP', 't'),
    scales: () => r(170, 286, 140, 14, '#5a3315', 6) + r(232, 70, 16, 218, '#7a4a22') + r(242, 70, 6, 218, '#5a3315') + c(240, 62, 14, GOLD) + l('M96 96L384 76', '#5a3315', 10) + c(240, 86, 9, GOLD2)
      + l('M96 96l-44 104M96 96l44 104M384 76l-44 104M384 76l44 104', INK, 2.5) + p('M40 200h112q-8 34-56 34t-56-34z', GREEN) + p('M96 200h56q-8 34-56 34z', GREEN2) + p('M328 180h112q-8 34-56 34t-56-34z', BLUE) + p('M384 180h56q-8 34-56 34z', BLUE2) + stack(78, 200, 4, 42) + stack(116, 200, 6, 42) + box(348, 144, 72, 36, RED, RED2),
    signpost: () => r(230, 40, 20, 260, '#7a4a22') + r(242, 40, 8, 260, '#5a3315') + p('M228 66H92l-30 26 30 26h136z', GREEN) + t(146, 100, 'A', 30, WHITE) + p('M252 136h132l30 26-30 26H252z', RED) + t(332, 171, 'B', 30, WHITE) + p('M150 300q8-26 40-24 12-20 42-14 36-10 52 14 36-4 44 24z', LEAF) + p('M240 262q34-10 48 14 34-4 42 24h-90z', LEAF2) + person(96, 300, 1.4, BLUE, '#8a5232'),
    workers: () => person(110, 300, 2.5, BLUE, '#8a5232') + p('M86 176a24 24 0 0 1 48 0z', GOLD) + r(80, 174, 60, 6, GOLD2, 3) + person(240, 300, 2.7, GREEN, '#d79a6c') + r(226, 236, 28, 40, WHITE, 3) + l('M232 248h16M232 257h16M232 266h10', STONE2, 3) + person(370, 300, 2.5, RED, '#b9764a') + p('M344 178q0-34 26-34t26 34q-26-12-52 0z', WHITE) + r(344, 170, 52, 10, STONE, 4),
    crowd: () => person(80, 300, 1.7, GOLD, '#8a5232') + person(400, 300, 1.7, BLUE, '#d79a6c') + person(156, 300, 2.3, RED, '#d79a6c') + person(324, 300, 2.3, GREEN, '#8a5232') + person(240, 300, 2.9, '#7a67b8', '#b9764a') + person(196, 300, 1.1, GOLD, '#d79a6c') + person(284, 300, 1.1, RED, '#8a5232'),
    piggy: () => p('M150 250h34v50h-34zM290 250h34v50h-34z', '#d97a8c') + `<ellipse cx="236" cy="196" rx="124" ry="82" fill="#f0a0ae"/>` + p('M236 114a124 82 0 0 1 0 164q70-60 0-164z', '#e58c9d') + p('M330 142l44-26-6 50z', '#d97a8c') + `<ellipse cx="362" cy="202" rx="18" ry="26" fill="#d97a8c"/>` + c(360, 194, 4, INK) + c(360, 210, 4, INK) + c(318, 176, 6, INK) + l('M114 186q-34-6-22-30t22 4', '#d97a8c', 7) + r(204, 118, 62, 8, INK, 4) + coin(235, 74, 32) + stack(68, 300, 4) + stack(424, 300, 6),
    basket: () => box(150, 96, 60, 92, BLUE, BLUE2) + r(222, 112, 46, 76, WHITE, 6) + r(222, 134, 46, 26, RED) + r(234, 98, 22, 18, RED2, 3) + c(300, 160, 26, RED) + c(334, 168, 22, LEAF) + l('M116 176Q240 -10 364 176', '#5a3315', 8) + p('M92 176h296l-34 124H126z', '#c9853f') + p('M300 176h88l-34 124h-60z', '#a5682b') + many(4, i => r(98 + i * 7, 200 + i * 24, 284 - i * 14, 5, '#8b5324')) + many(8, i => l(`M${126 + i * 33} 178L${144 + i * 28} 298`, '#8b5324', 4)) + `<g transform="rotate(8 410 150)">` + p('M388 104h44v72l-22 18-22-18z', GOLD) + c(410, 118, 5, WHITE) + t(410, 160, '$', 30, '#8a5608') + '</g>',
    globe: () => p('M196 288h88l14 12H182z', '#5a3315') + r(232, 262, 16, 28, '#7a4a22') + `<path d="M240 20a126 126 0 0 1 0 252" fill="none" stroke="${GOLD2}" stroke-width="10"/>` + c(240, 146, 108, BLUE) + p('M240 38a108 108 0 0 1 0 216q58-108 0-216z', BLUE2) + p('M156 96q26-40 70-44 10 20-14 34 18 14-4 32-30 4-26 28-26-4-26-50zM206 172q34-8 44 18-2 34-26 54-20-28-18-72zM270 74q44-12 60 24 22 34 6 60-24 2-26-26-34-6-40-58zM296 182q24-10 34 6-10 30-30 40-12-22-4-46z', LEAF) + coin(76, 262, 28) + coin(410, 262, 28, '£'),
    target: () => l('M160 300l40-70M320 300l-40-70', '#7a4a22', 10) + c(240, 142, 124, WHITE) + c(240, 142, 124, 'none') + c(240, 142, 112, RED) + c(240, 142, 84, WHITE) + c(240, 142, 56, RED) + c(240, 142, 28, GOLD) + l('M240 142L372 48', INK, 7) + p('M362 40l44-20-6 28 26 10-42 18z', GREEN) + stack(66, 300, 5) + stack(420, 300, 3),
    barrier: () => box(196, 206, 130, 94, BLUE, BLUE2) + box(218, 128, 108, 76, GOLD, GOLD2) + r(56, 120, 46, 180, INK, 6) + r(80, 120, 22, 180, DEEP, 6) + c(79, 142, 12, RED) + many(9, i => p(`M${84 + i * 38} ${182 - i * 4}h38v26h-38z`, i % 2 ? WHITE : RED)) + r(414, 140, 16, 160, INK, 4),
    notes: () => { const note = (rot, f, f2, x) => `<g transform="rotate(${rot} 240 420)">` + r(x, 86, 176, 104, f, 8) + r(x + 8, 94, 160, 88, 'none') + `<rect x="${x + 9}" y="95" width="158" height="86" rx="4" fill="none" stroke="${CREAM}" stroke-width="3"/>` + c(x + 88, 138, 27, f2) + `<circle cx="${x + 88}" cy="138" r="21" fill="none" stroke="${CREAM}" stroke-width="2.5"/>` + r(x + 22, 108, 22, 6, CREAM) + r(x + 132, 162, 22, 6, CREAM) + '</g>';
      return g(48, 36, .8, note(-36, BLUE, BLUE2, 152) + note(-12, RED, RED2, 152) + note(12, GOLD2, '#a86a0c', 152) + note(36, GREEN, GREEN2, 152)) + p('M178 300l26-86h72l26 86z', INK) + p('M250 214h26l26 86h-40z', DEEP) + stack(92, 300, 5) + stack(392, 300, 7); },
    containers: () => { const big = (x, y, f, f2, s) => r(x, y, 148, 72, f) + r(x + 116, y, 32, 72, f2) + many(9, i => r(x + 12 + i * 15, y + 8, 3, 56, 'rgba(11,42,32,.16)')) + r(x, y, 148, 5, 'rgba(255,253,246,.35)') + c(x + 58, y + 36, 24, WHITE) + t(x + 58, y + 46, s, 29);
      return big(88, 228, GREEN, GREEN2, 'C') + big(240, 228, BLUE, BLUE2, 'D') + big(120, 154, RED, RED2, 'A') + big(272, 154, GOLD, GOLD2, 'B') + l('M346 0v100M346 100l-54 54M346 100l54 54', INK, 4) + r(332, 92, 28, 14, INK, 3) + stack(424, 300, 4) + person(52, 300, 1.3, RED, '#8a5232') + p('M40 234a12 12 0 0 1 24 0z', GOLD); },
    ledger: () => r(70, 288, 350, 12, '#7a4a22') + p('M84 288V126q80-30 156 0 76-30 156 0v162q-80-26-156 0-76-26-156 0z', WHITE) + p('M240 126q76-30 156 0v162q-80-26-156 0z', '#f0e4c8') + l('M240 126v162', STONE2, 3)
      + many(5, i => l(`M106 ${152 + i * 24}q58-20 112 0`, i ? STONE2 : GREEN, i ? 3 : 6)) + many(5, i => l(`M262 ${152 + i * 24}q${i % 2 ? 40 : 58}-20 ${i % 2 ? 78 : 112} 0`, STONE2, 3)) + l('M330 196l12 13 26-33', RED, 8)
      + g(392, 262, .95, `<g transform="rotate(20)">` + r(-9, -190, 18, 150, RED, 3) + r(3, -190, 6, 150, RED2) + r(-9, -196, 18, 16, GOLD2) + p('M-9-40h18L0-8z', CREAM) + p('M-3-19h6L0-8z', INK) + '</g>') + stack(46, 300, 6),
    calculator: () => r(262, 74, 104, 226, WHITE) + p('M262 300l13-12 13 12 13-12 13 12 13-12 13 12 13-12 13 12v-12H262z', STONE) + many(7, i => r(276, 96 + i * 22, i % 3 ? 40 : 52, 5, STONE2) + r(336, 96 + i * 22, 18, 5, i === 6 ? RED : INK)) + r(256, 62, 116, 18, INK, 6)
      + r(112, 60, 138, 240, GREEN2, 14) + r(112, 60, 126, 240, GREEN, 14) + r(126, 76, 98, 44, '#dff0cf', 5) + t(214, 108, '1.25', 28, INK, 600, 'end') + many(4, j => many(4, i => r(126 + i * 26, 136 + j * 37, 20, 27, i === 3 ? (j === 3 ? RED : GOLD) : CREAM, 5))) + stack(76, 300, 4) + stack(412, 300, 8),
    clipboard: () => r(128, 44, 206, 256, '#7a4a22', 10) + r(300, 44, 34, 256, '#5a3315', 10) + r(144, 66, 168, 222, WHITE, 3) + r(196, 32, 72, 34, INK, 8) + c(232, 40, 8, GOLD) + many(5, i => r(160, 92 + i * 38, 24, 24, i < 3 ? GREEN : '#efe6cf', 5) + (i < 3 ? l(`M166 ${104 + i * 38}l5 6 10-12`, WHITE, 4) : '') + r(196, 97 + i * 38, i % 2 ? 72 : 96, 6, INK) + r(196, 109 + i * 38, i % 2 ? 92 : 60, 4, STONE2)) + box(346, 252, 112, 48, RED, RED2) + box(360, 202, 90, 48, GOLD, GOLD2) + box(24, 252, 92, 48, BLUE, BLUE2),
    jar: () => p('M158 104h164q22 22 22 60v110q0 26-26 26H162q-26 0-26-26V164q0-38 22-60z', 'rgba(255,253,246,.72)') + many(5, j => many(7 - (j % 2), i => { const x = 156 + i * 28 + (j % 2) * 14, y = 282 - j * 24; return `<ellipse cx="${x}" cy="${y}" rx="15" ry="13" fill="${(i + j) % 3 ? GOLD : '#ffd76f'}"/><ellipse cx="${x}" cy="${y}" rx="10" ry="8.5" fill="none" stroke="${GOLD2}" stroke-width="2"/>`; })) + p('M300 104h22q22 22 22 60v110q0 26-26 26h-22q24-6 24-34V166q0-36-20-62z', 'rgba(11,42,32,.14)') + r(150, 82, 180, 26, RED, 6) + r(286, 82, 44, 26, RED2, 6) + r(212, 78, 56, 7, INK, 3) + coin(240, 44, 27) + r(192, 176, 96, 42, WHITE, 4) + l('M212 198l12 12 28-28', GREEN, 7) + stack(92, 300, 3) + stack(398, 300, 5),
    coins: () => many(6, i => stack(52 + i * 75, 300, 3 + [0, 2, 4, 9, 13, 19][i], 58)) + l('M52 240L127 220 202 200 277 154 352 116 412 62', RED, 7) + p('M396 58l34-14-6 36z', RED),
    letters: () => r(56, 286, 368, 14, '#7a4a22', 3) + coin(134, 222, 62, 'P') + coin(352, 214, 70, 'Q') + coin(240, 108, 76, '$') + stack(240, 286, 3, 60),
    crane: () => l('M118 300V40M158 300V40M118 60l40 34-40 34 40 34-40 34 40 34-40 34 40 34', GREEN, 6) + r(104, 28, 68, 26, GREEN2) + l('M40 40h390', GREEN, 10, 'butt') + l('M138 28V4L420 38M138 4L46 38', GREEN2, 3) + r(30, 40, 46, 34, INK) + l('M338 44v64M338 108l-46 34M338 108l46 34', INK, 3) + box(282, 142, 112, 48, RED, RED2) + box(226, 252, 104, 48, BLUE, BLUE2) + box(334, 252, 104, 48, GOLD, GOLD2) + box(280, 202, 104, 48, GREEN, GREEN2) + person(200, 300, 1.05, GOLD, '#8a5232') + p('M190 246a10 10 0 0 1 20 0z', RED),
    games: () => p('M30 300l64-86h292l64 86z', WHITE) + many(4, j => many(8, i => { const y0 = 214 + j * 21.5, y1 = y0 + 21.5, a = y => 94 - (y - 214) * .744, w = y => (292 + (y - 214) * 1.488) / 8; return (i + j) % 2 ? p(`M${a(y0) + i * w(y0)} ${y0}h${w(y0)}L${a(y1) + (i + 1) * w(y1)} ${y1}h${-w(y1)}z`, GREEN) : ''; })) + g(170, 276, 1.35, p('M-24 0q0-14 12-18l5-38h14l5 38q12 4 12 18z', RED) + p('M2-56h5l5 38q12 4 12 18H4z', RED2) + c(0, -64, 16, RED) + p('M4-80a16 16 0 0 1 0 32z', RED2)) + r(250, 180, 84, 84, WHITE, 12) + r(314, 180, 20, 84, STONE, 10) + many(5, i => c([270, 306, 288, 270, 306][i], [200, 200, 221, 243, 243][i], 7, INK)) + stack(384, 264, 7, 52) + coin(92, 190, 26),
    papers: () => many(6, i => r(118 + (i % 2) * 8, 286 - i * 13, 226, 12, i % 2 ? STONE : WHITE, 2)) + `<g transform="rotate(-7 230 140)">` + r(140, 34, 170, 190, WHITE, 4) + r(280, 34, 30, 190, '#f0e4c8', 4) + r(158, 56, 90, 12, GREEN) + many(6, i => r(158, 86 + i * 20, i % 2 ? 96 : 118, 5, STONE2)) + r(158, 204, 52, 8, RED) + '</g>' + l('M230 300v-76', RED, 8) + g(398, 300, 1, r(-22, -62, 44, 62, BLUE, 4) + r(8, -62, 14, 62, BLUE2, 4) + l('M-10-62l-10-60M2-62v-72M12-62l12-54', GOLD, 8)) + stack(74, 300, 4)
  };
  const CHAPTER = ['farm', 'market', 'factory', 'bank', 'town', 'harbour', 'clock'];
  // a drawing for one of the picture slots; the farm and the harbour bring their own ground, the rest stand on a soft shadow
  const pic = name => { const n = ART[name] ? name : 'crane'; return `<svg class="qa" viewBox="-6 -6 492 318" aria-hidden="true" focusable="false">${n === 'farm' || n === 'harbour' ? '' : '<ellipse cx="240" cy="301" rx="232" ry="8" fill="rgba(11,42,32,.13)"/>'}${ART[n]()}</svg>`; };

  // the picture for each lesson: the thing it is about, or the diagram it teaches
  const LESSON = { 2864: 'farm', 2868: 'signpost', 2869: 'workers', 2870: 'scales', 2871: 'ppc', 2872: 'ppcShift',
    2873: 'market', 2874: 'demand', 2875: 'demandShift', 2876: 'supply', 2877: 'supplyShift', 2878: 'scales', 2879: 'easel', 2880: 'priceShift', 2881: 'calculator', 2882: 'coins', 2883: 'market', 2884: 'calculator', 2885: 'market', 2886: 'factory', 2887: 'factory', 2891: 'bank', 2888: 'maxPrice', 2889: 'tax', 2890: 'clipboard',
    2892: 'notes', 2893: 'bank', 2894: 'piggy', 2895: 'signpost', 2896: 'workers', 2897: 'labour', 2898: 'minWage', 2899: 'coins', 2900: 'signpost', 2901: 'factory', 2902: 'market', 2903: 'factory', 2904: 'containers', 2905: 'cost', 2906: 'crane', 2907: 'workers', 2908: 'factory', 2909: 'calculator', 2910: 'coins', 2911: 'target', 2912: 'market', 2913: 'games',
    2914: 'target', 2915: 'scales', 2916: 'bank', 2917: 'papers', 2918: 'bank', 2919: 'notes', 2920: 'crane', 2921: 'crane', 2922: 'growth', 2923: 'growth', 2924: 'recession', 2925: 'crane', 2926: 'calculator', 2927: 'workers', 2928: 'workers', 2929: 'basket', 2930: 'basket', 2931: 'bank',
    2932: 'town', 2933: 'scales', 2934: 'crowd', 2935: 'town', 2936: 'crowd', 2937: 'crowd', 2938: 'globe',
    2939: 'globe', 2940: 'harbour', 2941: 'globe', 2942: 'factory', 2944: 'barrier', 2943: 'barrier', 2945: 'notes', 2946: 'easel', 2947: 'priceShift', 2948: 'ledger', 2949: 'scales', 2950: 'clipboard',
    2951: 'papers', 2952: 'ledger', 2953: 'clipboard', 2954: 'containers', 2955: 'clock', 2956: 'ledger', 2957: 'ledger', 2958: 'clock' };

  const TOOL = { games: 'games', progress: 'coins', 'progress-weak-topics': 'coins', 'flashcard-review': 'jar', sources: 'papers', syllabus: 'clipboard', revision: 'crane', 'revision-topics': 'ledger',
    'revision-review': 'jar', 'revision-diagrams': 'easel', 'revision-examples': 'ledger', 'revision-test': 'clock', 'revision-retry': 'clock', 'revision-drills': 'papers', 'revision-papers': 'papers',
    'revision-history': 'coins', 'revision-corrections': 'ledger', 'revision-mistakes': 'containers', 'revision-writing': 'ledger', 'revision-written-retry': 'ledger', 'revision-checklist': 'clipboard' };
  // a tool draws its own heading each time it renders: show it in the page's header instead of twice
  function mirror(host, head) {
    const title = head.querySelector('h1'), sub = head.querySelector('[data-sub]');
    const sync = () => {
      const h = host.querySelector('h1:not(.lk-moved)');
      if (!h) return;
      const next = h.nextElementSibling, eyebrow = h.previousElementSibling;
      title.textContent = h.textContent;
      sub.textContent = next && next.tagName === 'P' && !next.id && !next.querySelector('a, button, input') ? next.textContent : '';
      sub.hidden = !sub.textContent;
      if (!sub.hidden) next.classList.add('lk-moved');
      if (eyebrow && eyebrow.classList.contains('eyebrow')) eyebrow.classList.add('lk-moved');
      h.classList.add('lk-moved');
    };
    const watch = new MutationObserver(sync);
    watch.observe(host, { childList: true, subtree: true });
    sync();
    return () => watch.disconnect();
  }
  // the drawing alone, for the pictures at the top of the pages (bands.js)
  const raw = name => (ART[name] || ART.crane)();
  return { pic, raw, mirror, CHAPTER, lesson: id => LESSON[id], toolPic: page => TOOL[page.split('&')[0]] || 'crane' };
})();
