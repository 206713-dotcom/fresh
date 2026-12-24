/* EcBiz Economics: the drawings of the harbour town, shared by the opening picture (harbour.js) and the pictures at the top of
   the pages (bands.js). Flat SVG, lit from the left; each thing stands on y = 0 and is drawn from its own origin. */
window.EconTown = (() => {
  'use strict';
  const INK = '#0b2a20', CREAM = '#fff4dc', WHITE = '#fffdf6', RED = '#e2492b', RED2 = '#b5341b', GOLD = '#f4b731', GOLD2 = '#cf8a17', GREEN = '#1f7a58', GREEN2 = '#125640', DEEP = '#0d3f30',
    BLUE = '#3489b4', BLUE2 = '#1f6488', STONE = '#e6d8b8', STONE2 = '#c3b08a', LEAF = '#5aa03a', LEAF2 = '#3d7a28', WOOD = '#7a4a22', WOOD2 = '#5a3315';
  const f1 = n => Math.round(n * 10) / 10;
  const r = (x, y, w, h, f, rx = 0) => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" fill="${f}"${rx ? ` rx="${rx}"` : ''}/>`;
  const p = (d, f, o) => `<path d="${d}" fill="${f}"${o ? ` opacity="${o}"` : ''}/>`;
  const c = (x, y, q, f) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${q}" fill="${f}"/>`;
  const l = (d, s, w = 3, cap = 'round') => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="${cap}" stroke-linejoin="round"/>`;
  const g = (x, y, s, body) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})">${body}</g>`;
  const many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const block = (x, y, w, h, f, f2, side = .24) => r(x, y, w, h, f) + r(x + w * (1 - side), y, w * side, h, f2);
  const panes = (x, y, cols, rows, dx, dy, w, h, f) => many(rows, j => many(cols, i => r(x + i * dx, y + j * dy, w, h, f)));
  const tree = (x, y, s = 1, f = LEAF, f2 = LEAF2) => g(x, y, s, r(-3, -26, 6, 26, WOOD) + c(0, -44, 24, f) + p('M0-68a24 24 0 0 1 0 48z', f2));
  const cypress = (x, y, s = 1) => g(x, y, s, p('M0-74c10 18 14 40 10 74h-20c-4-34 0-56 10-74z', GREEN) + p('M0-74c10 18 14 40 10 74H0z', GREEN2));
  const person = (x, y, s, f, skin = '#b9764a', hat = '') => g(x, y, s, p('M-11 0v-30a11 11 0 0 1 22 0V0z', f) + p('M3 0v-41a11 11 0 0 1 8 11V0z', 'rgba(11,42,32,.22)') + c(0, -50, 9, skin) + (hat ? p('M-10-51a10 10 0 0 1 20 0z', hat) + r(-13, -52, 26, 3, hat, 1.5) : p('M-9-51a9 9 0 0 1 18 0c-6-3-12-3-18 0z', INK)));
  const BOXES = [[RED, RED2], [BLUE, BLUE2], [GOLD, GOLD2], [GREEN, GREEN2], ['#f7e9c6', STONE2]];
  const crate = (x, y, w, h, k) => { const [f, f2] = BOXES[k % 5]; return r(x, y, w, h, f) + r(x + w * .8, y, w * .2, h, f2) + many(Math.floor(w / 9) - 1, i => r(x + 7 + i * 9, y + 4, 2, h - 8, 'rgba(11,42,32,.2)')) + r(x, y, w, 2.5, 'rgba(255,253,246,.4)') + r(x, y + h - 2, w, 2, 'rgba(11,42,32,.22)'); };
  const wave = (x, y, n, w, h, H) => `M${x} ${y}q${w / 2} ${-h} ${w} 0${`t${w} 0`.repeat(n - 1)}V${H}H${x}z`;

  /* ---------- the drawings: each stands on y = 0 ---------- */
  const mill = () => p('M-30 0L-19-126h38L30 0z', '#f6e0b0') + p('M5 0V-126h14L30 0z', '#c9a873') + r(-28, -30, 57, 4, '#b8965f') + r(-25, -68, 48, 4, '#b8965f') + p('M-24-122Q0-160 24-122z', RED) + p('M3-141q15 4 21 19H3z', RED2) + p('M-9 0v-26a9 9 0 0 1 18 0V0z', WOOD) + r(-6, -92, 12, 14, BLUE2, 2) + r(-9, -54, 11, 12, BLUE2, 2) + r(-36, -2, 72, 5, '#b8965f', 2);
  const sails = () => many(4, i => `<g transform="rotate(${i * 90})">` + r(-2.5, -108, 5, 108, WOOD) + r(2.5, -105, 24, 76, WHITE) + r(18, -105, 8.5, 76, '#efe2c4') + many(5, k => r(2.5, -105 + 15 * k, 24, 2, STONE2)) + r(13, -105, 1.6, 76, STONE2) + '</g>') + c(0, 0, 8, WOOD) + c(0, 0, 3.5, GOLD);
  const bank = () => { let s = block(-232, -152, 92, 152, '#9d8bd6', '#7a67b8') + panes(-221, -138, 3, 6, 20, 22, 11, 12, '#f1ecff') + block(138, -186, 98, 186, '#9d8bd6', '#7a67b8') + panes(150, -172, 3, 7, 20, 23, 11, 13, '#f1ecff') + r(-236, -156, 100, 7, '#6a58a6') + r(134, -190, 106, 7, '#6a58a6');
    s += p('M-52-214a52 52 0 0 1 104 0z', GREEN) + p('M10-265a52 52 0 0 1 42 51H10z', GREEN2) + l('M-30-216q4-34 22-48M-8-216q2-32 8-50', 'rgba(255,253,246,.28)', 2.5) + r(-62, -218, 124, 20, WHITE) + r(30, -218, 32, 20, STONE) + many(7, i => r(-50 + i * 15, -213, 6, 12, '#cdbf9b')) + r(-6, -276, 12, 12, WHITE, 2);
    s += p('M-160-142L0-202l160 60z', WHITE) + p('M0-202l160 60H0z', STONE) + p('M-118-148L0-190l118 42z', '#d9ccaa') + c(1, -164, 15, GOLD2) + c(0, -165, 15, GOLD) + `<circle cx="0" cy="-165" r="11" fill="none" stroke="${GOLD2}" stroke-width="1.6"/><text x="0" y="-159.5" font-size="16" font-weight="700" text-anchor="middle" fill="#8a5608">$</text>`;
    s += r(-160, -142, 320, 13, WHITE) + r(-160, -131, 320, 5, STONE2) + r(-146, -126, 292, 102, '#8d7a55') + r(-22, -102, 44, 78, INK) + r(-18, -98, 17, 74, GREEN2) + r(1, -98, 17, 74, GREEN2) + c(-4, -60, 1.6, GOLD) + c(4, -60, 1.6, GOLD);
    s += many(6, i => { const x = -143 + i * 48 + (i > 2 ? 16 : 0); return r(x - 3, -126, 36, 7, WHITE) + r(x, -119, 30, 90, WHITE) + r(x + 20, -119, 10, 90, STONE) + r(x + 7, -115, 2, 82, STONE2) + r(x + 13, -115, 2, 82, STONE2) + r(x - 3, -31, 36, 7, WHITE); });
    return s + r(-164, -24, 328, 8, WHITE) + r(-178, -16, 356, 8, STONE) + r(-192, -8, 384, 9, STONE2) + cypress(-206, 1, 1) + cypress(208, 1, 1); };
  const factory = () => block(24, -196, 26, 130, '#d9674a', RED2) + r(20, -202, 34, 11, WHITE) + r(24, -176, 26, 9, WHITE) + block(66, -168, 24, 100, '#d9674a', RED2) + r(62, -174, 32, 10, WHITE) + r(66, -150, 24, 8, WHITE)
    + many(4, i => p(`M${i * 66}-80v-50l66 29v24z`, i % 2 ? '#f0e4c8' : CREAM) + p(`M${6 + i * 66}-84v-36l19 8v28z`, BLUE)) + r(0, -82, 264, 82, STONE) + r(224, -82, 40, 82, STONE2) + panes(14, -66, 5, 1, 28, 0, 20, 24, BLUE2) + panes(14, -66, 5, 1, 28, 0, 8, 24, BLUE) + r(166, -62, 46, 62, DEEP) + many(5, i => r(166, -56 + i * 11, 46, 3, GREEN)) + r(0, -28, 264, 4, 'rgba(11,42,32,.14)') + r(-4, -84, 272, 5, WHITE);
  const town = () => block(-6, -76, 66, 76, CREAM, STONE2) + p('M-14-74l41-36 41 36z', RED) + p('M27-110l41 36H27z', RED2) + r(8, -54, 15, 17, BLUE) + r(33, -36, 15, 36, WOOD)
    + block(72, -112, 88, 112, WHITE, STONE) + r(72, -120, 88, 10, GREEN2) + r(109, -100, 12, 34, RED) + r(98, -89, 34, 12, RED) + panes(84, -54, 3, 1, 25, 0, 14, 16, BLUE) + r(108, -28, 18, 28, BLUE2)
    + block(172, -178, 72, 178, '#f0a63a', GOLD2) + panes(183, -164, 3, 6, 18, 24, 11, 14, CREAM) + r(196, -22, 22, 22, INK) + p('M178-178l12-15h44l-12 15z', BLUE2) + l('M194-180l8-11M208-180l8-11', '#cfe5ef', 2)
    + block(256, -236, 74, 236, '#4fb3a1', '#24897b') + panes(268, -220, 3, 8, 18, 25, 11, 14, '#e8fbf4') + r(284, -20, 20, 20, INK) + l('M292-236v-26', INK, 3) + c(292, -264, 3.5, RED)
    + block(342, -140, 80, 140, '#e98d6b', '#c4694a') + panes(354, -126, 3, 5, 20, 24, 12, 14, CREAM) + r(338, -146, 88, 8, WHITE);
  const stall = (f, f2, goods) => r(8, -118, 6, 118, WOOD) + r(126, -118, 6, 118, WOOD2) + r(14, -120, 112, 62, 'rgba(11,42,32,.42)') + r(0, -60, 140, 60, '#b06f35') + r(106, -60, 34, 60, '#8b5324') + many(3, i => r(0, -45 + i * 15, 140, 2, 'rgba(11,42,32,.22)')) + r(-3, -64, 146, 6, '#c98645') + goods
    + many(7, i => p(`M${i * 20} -164h20v44a10 10 0 0 1-20 0z`, i % 2 ? WHITE : f)) + p('M100-164h40v44a10 10 0 0 1-20 0 10 10 0 0 1-20 0z', 'rgba(11,42,32,.15)') + p('M12-186h116l12 24H0z', f2) + r(0, -165, 140, 4, 'rgba(11,42,32,.18)');
  const pile = (x, y, f, f2, n = 4) => many(n, i => c(x + i * 13, y, 7.5, f)) + many(n - 1, i => c(x + 6.5 + i * 13, y - 10, 7.5, f)) + many(n - 2, i => c(x + 13 + i * 13, y - 20, 7.5, i ? f2 : f)) + c(x + (n - 1) * 13, y, 7.5, f2) + c(x + (n - 1.5) * 13, y - 10, 7.5, f2);
  const ship = () => { const cols = [[1, 0, 3], [3, 1, 2], [0, 3], [2, 4, 0, 1], [4, 0]]; // hull 420 long, waterline at 0
    return block(30, -196, 62, 132, WHITE, STONE) + r(24, -204, 74, 11, INK, 2) + r(36, -186, 50, 12, BLUE2, 2) + panes(38, -162, 3, 4, 17, 22, 10, 10, BLUE2) + r(18, -176, 12, 5, STONE2) + r(92, -176, 14, 5, STONE2) + block(48, -230, 24, 26, RED, RED2, .3) + r(48, -230, 24, 7, INK) + l('M86-204v-26M80-224h12', INK, 2.5)
      + cols.map((k, i) => k.map((q, j) => crate(108 + i * 52, -90 - j * 26, 50, 25, q)).join('')).join('') + `<g class="slot">${crate(212, -142, 50, 25, 2)}</g>`
      + l('M388-64v-52l-22 22', INK, 2.5) + p('M0-70h428q-8 34-30 62l-4 30H26Q8-20 0-70z', DEEP) + p('M0-70h428l-2 9H2z', '#1c6048') + p('M12-24h398l-12 20H20z', RED) + r(104, -66, 264, 4, 'rgba(255,253,246,.35)') + c(398, -48, 4, STONE) + l('M398-46v12', STONE, 2) + many(5, i => c(36 + i * 13, -48, 3, STONE)); };
  const boat = f => p('M-26-12h52q-4 14-14 14h-28q-8-2-10-14z', WOOD) + p('M-26-12h52l-1 4h-50z', CREAM) + r(-2, -74, 3, 62, WOOD) + p('M3-72q26 24 28 54H3z', WHITE) + p('M-4-66q-20 22-22 48h22z', f);
  const freighter = () => p('M0-14h120q-2 10-10 16H12Q2-2 0-14z', '#2c6f78') + r(10, -38, 16, 24, '#f7f1dc') + r(14, -46, 6, 9, '#d9674a') + many(6, i => r(32 + i * 13, -24 - (i % 3 ? 9 : 0), 12, 19, ['#e0826a', '#6ba9c4', '#eec26c'][i % 3]) + '');
  // the truck faces left; its box is drawn apart, so the crane can take it
  const truck = () => r(-6, -17, 106, 7, INK) + p('M30-16v-40H12Q0-52-4-34v18z', RED) + p('M12-56Q0-52-4-34v18h8v-20z', RED2) + p('M23-50H13q-9 4-11 15h25z', '#cfe5ef') + r(-8, -20, 6, 5, GOLD) + many(3, i => c([10, 66, 86][i], -9, 9.5, INK) + c([10, 66, 86][i], -9, 4, STONE)) + `<g class="load">${crate(36, -45, 60, 28, 0)}</g>`;
  const loco = () => p('M0-6v-30h46v-8h18q16 6 20 38z', RED) + p('M46-44h18q16 6 20 38H56z', RED2) + p('M52-38h12q8 5 10 14H52z', '#cfe5ef') + r(0, -20, 78, 4, CREAM) + r(6, -31, 9, 7, INK) + r(20, -31, 9, 7, INK) + r(0, -6, 82, 3, INK) + many(4, i => c([10, 24, 54, 68][i], -3, 5, INK));
  const wagon = k => r(0, -7, 54, 4, INK) + crate(1, -29, 52, 22, k) + c(10, -3, 4.5, INK) + c(44, -3, 4.5, INK) + r(-6, -7, 8, 2, INK);
  const gull = () => l('M-13-2Q-6-10 0 0Q6-10 13-2', WHITE, 3.2);
  const puff = () => p('M4 40Q-2 26 10 22q2-14 16-12Q36-2 50 6q14-2 16 10 12 2 8 16 0 8-8 8z', '#f4fbef');
  const cloud = () => p('M14 50a12 12 0 0 1-2-24q2-14 18-12 6-16 26-12 14 2 18 12 12-8 22 0 6 4 7 11 14-4 19 7a9.5 9.5 0 0 1 4 18z', '#f6fff2') + p('M14 50a12 12 0 0 1-9-6q26 3 56 0 34 4 70-3-1 8-9 9z', 'rgba(120,205,182,.38)');
  const balloon = () => p('M-34-92C-34-128 34-128 34-92 34-66 14-50 9-38H-9C-14-50-34-66-34-92z', RED) + p('M-14-117q-10 26 2 79h7q-8-50 5-81z', CREAM) + p('M14-117q10 26-2 79H5q8-50-5-81z', CREAM) + p('M16-116q18 8 18 24C34-66 14-50 9-38H5Q24-66 16-116z', 'rgba(11,42,32,.16)') + l('M-8-38l2 16M8-38l-2 16', WOOD, 1.6) + r(-8, -23, 16, 13, WOOD, 3) + r(3, -23, 5, 13, WOOD2, 2);
  function craneArt(x, base, boom, w, out, back) { // out: how far the arm reaches over the water, back: over the quay
    const L = out + w + back + 40, x0 = x - out - 20;
    return l(`M${x} ${base}V${boom}M${x + w} ${base}V${boom}`, RED, 8, 'butt') + r(x + 1, boom, 3, base - boom, RED2) + r(x + w + 1, boom, 3, base - boom, RED2) + l(`M${x} ${base - 34}H${x + w}M${x} ${base - 34}L${x + w} ${boom + 10}M${x + w} ${base - 34}L${x} ${boom + 10}`, RED2, 3.6) + r(x - 14, base - 9, 30, 9, INK, 3) + r(x + w - 16, base - 9, 30, 9, INK, 3)
      + l(`M${x} ${boom}V${boom - 100}L${x + w} ${boom}`, RED, 6.5) + l(`M${x} ${boom - 98}L${x - out} ${boom - 4}M${x} ${boom - 98}L${x - out * .5} ${boom - 4}M${x} ${boom - 98}L${x + w + back} ${boom - 4}`, RED2, 2.4) + r(x0, boom - 8, L, 12, RED) + r(x0, boom + 1, L, 3, RED2) + many(Math.floor(L / 24), i => r(x0 + 8 + i * 24, boom - 6, 2.5, 7, 'rgba(11,42,32,.25)'))
      + r(x + w - 34, boom - 36, 40, 28, WHITE, 3) + r(x + w - 8, boom - 36, 14, 28, STONE, 3) + r(x + w - 29, boom - 31, 15, 12, BLUE2, 2) + c(x, boom - 101, 5, GOLD);
  }
  return { INK, CREAM, WHITE, RED, RED2, GOLD, GOLD2, GREEN, GREEN2, DEEP, BLUE, BLUE2, STONE, STONE2, LEAF, LEAF2, WOOD, WOOD2, f1, r, p, c, l, g, many, block, panes, tree, cypress, person, BOXES, crate, wave, mill, sails, bank, factory, town, stall, pile, ship, boat, freighter, truck, loco, wagon, gull, puff, cloud, balloon, craneArt };
})();
