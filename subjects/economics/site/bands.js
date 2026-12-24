/* EcBiz Economics: the pictures across the top of the pages, each one a district of the harbour town the homepage opens on.
   EconBand.band(n, art) gives the wide picture of chapter n (0 to 6; 7 is the whole town), or its sky and ground with one of the
   drawings of look-art.js (art) standing in it; EconBand.card(n, art) the same picture for a card, without the moving pieces.
   A picture is 300 units high and grows to the left as the screen gets wider: what matters stands between x = 1530 and 1980, and
   the words sit on the calm sky to the left of it. Ground at y = 262. Colours of each sky: BACK. */
window.EconBand = (() => {
  'use strict';
  const { INK, CREAM, WHITE, RED, RED2, GOLD, GOLD2, GREEN, GREEN2, BLUE, BLUE2, STONE, STONE2, LEAF, LEAF2, WOOD, WOOD2, r, p, c, l, g, many, block, panes, tree, cypress, person, crate, wave, mill, sails, bank, factory, town, stall, pile, ship, boat, freighter, truck, loco, wagon, gull, cloud, craneArt } = window.EconTown;
  //          sky top, sky low, sun
  const BACK = [['#a5d96b', '#f4f8cc', 1700], ['#f8bf3f', '#fff0c2', 1500], ['#74bfe9', '#e6f6fb', 1470], ['#ab98ec', '#f2eaff', 1450], ['#55cbbb', '#e6faee', 1460], ['#f58f74', '#ffeac6', 1440], ['#7fbfc4', '#fbf3d6', 1490], ['#56c5ba', '#f6f3c6', 1620]];
  const low = (d, f, o) => p(d + 'V300H0z', f, o);
  const rays = (x, y) => many(16, i => { const a = i / 16 * Math.PI * 2 + .1, b = a + .19, R = 2100; return p(`M${x} ${y}L${Math.round(x + Math.cos(a) * R)} ${Math.round(y + Math.sin(a) * R)}L${Math.round(x + Math.cos(b) * R)} ${Math.round(y + Math.sin(b) * R)}z`, 'rgba(255,253,235,.17)'); });
  const sun = (x, y, q) => c(x, y, q + 16, 'rgba(255,251,222,.4)') + c(x, y, q, '#fffbe2');
  const bush = (x, y, s, f, f2) => g(x, y, s, p('M-26 0a13 13 0 0 1 3-24q3-15 19-13 15-6 21 8 14 0 12 15 0 10-9 14z', f) + p('M8-36q9 2 9 7 14 0 12 15 0 10-9 14H6Q20-14 8-36z', f2));
  const lamp = (x, y, s = 1) => g(x, y, s, r(-2, -74, 4, 74, INK) + r(-6, -4, 12, 4, INK, 1) + p('M-8-90h16l-3 16h-10z', '#fff3b8') + p('M-10-90h20l-6-8h-8z', INK));
  const bench = (x, y, s = 1) => g(x, y, s, r(-26, -16, 52, 5, WOOD, 2) + r(-26, -28, 52, 4, WOOD, 2) + r(-22, -14, 4, 14, INK) + r(18, -14, 4, 14, INK));
  const barn = () => block(-54, -72, 108, 72, RED, RED2, .26) + p('M-64-70l31-46h68l31 46z', '#7c2413') + p('M35-116l31 46H28z', '#5f1a0d') + r(-24, -48, 38, 48, CREAM) + l('M-24-48l38 48M14-48l-38 48', RED, 4) + r(-13, -102, 18, 16, CREAM) + r(-54, -4, 108, 4, 'rgba(11,42,32,.25)');
  const tractor = () => p('M-8-22h40v-14H8l-4-26h-28v40z', RED) + p('M20-36h12v14H20z', RED2) + p('M-20-56h20l3 20h-23z', '#d8edf5') + r(-28, -66, 38, 6, RED2, 2) + r(22, -54, 4, 18, INK) + c(-16, -17, 17, INK) + c(-16, -17, 8, GOLD) + c(26, -10, 10, INK) + c(26, -10, 4.5, GOLD);
  const sheep = (x, y, s = 1) => g(x, y, s, r(-9, -8, 3, 8, INK) + r(6, -8, 3, 8, INK) + p('M-14-8q-6-8 2-12 2-7 10-5 8-4 12 3 7 2 4 10-2 6-10 5h-12q-5 1-6-1z', WHITE) + p('M10-20q8-2 9 5-2 6-8 4z', INK));
  const bale = (x, y, s = 1) => g(x, y, s, c(0, -14, 14, GOLD) + p('M0-28a14 14 0 0 1 0 28z', GOLD2) + `<circle cx="-1" cy="-14" r="8" fill="none" stroke="${GOLD2}" stroke-width="2"/>`);
  const house = (x, w, h, f, roof, k) => g(x, 262, 1, r(0, -h, w, h, f) + r(w * .8, -h, w * .2, h, 'rgba(90,45,10,.12)') + (k % 3 === 0 ? p(`M-4 ${-h}L${w / 2} ${-h - 30}L${w + 4} ${-h}z`, roof) : k % 3 === 1 ? p(`M-3 ${-h}l8-22h${w - 10}l8 22z`, roof) : r(-3, -h - 8, w + 6, 10, roof)) + many(Math.floor((h - 30) / 34), j => many(Math.floor(w / 26), i => r(9 + i * 26, -h + 14 + j * 34, 13, 19, k % 2 ? '#fff6dd' : '#a8662a', 1.5))));
  const bus = () => p('M0-10v-38q0-8 8-8h92q10 0 14 14l6 18v14z', GOLD) + r(0, -22, 120, 4, INK) + many(4, i => r(7 + i * 22, -48, 17, 15, '#d8f1f2', 2)) + p('M96-48h8q5 6 8 16H96z', '#d8f1f2') + r(116, -18, 6, 5, WHITE) + r(-3, -12, 124, 4, INK, 2) + c(24, -9, 10, INK) + c(24, -9, 4, STONE) + c(92, -9, 10, INK) + c(92, -9, 4, STONE);
  const lighthouse = () => p('M-12 0l5-74H7l5 74z', WHITE) + p('M-10.6-20h21.2l-1.3-18H-9.3zM-8.2-54H8.2L7-72H-7z', RED) + r(-10, -80, 20, 6, INK) + r(-6, -92, 12, 12, '#fff3b8') + p('M-9-92L0-102 9-92z', RED) + p('M-34 6q8-16 34-14 26-2 34 14z', '#7d6b58');
  const hall = () => block(-180, -104, 130, 104, '#efe3c6', STONE2) + p('M-190-102l74-42 74 42z', GREEN) + p('M-116-144l74 42h-74z', GREEN2) + panes(-162, -78, 4, 1, 27, 0, 15, 44, BLUE2) + block(50, -104, 130, 104, '#efe3c6', STONE2) + p('M42-102l74-42 74 42z', GREEN) + p('M116-144l74 42h-74z', GREEN2) + panes(66, -78, 4, 1, 27, 0, 15, 44, BLUE2)
    + block(-50, -176, 100, 176, CREAM, STONE2) + r(-58, -182, 116, 11, WHITE) + p('M-48-182l48-58 48 58z', RED) + p('M0-240l48 58H0z', RED2) + c(0, -134, 32, INK) + c(0, -134, 27, WHITE) + many(12, i => `<rect x="-1.4" y="-158" width="2.8" height="6" fill="${INK}" transform="rotate(${i * 30} 0 -134)"/>`) + l('M0-134v-18M0-134l12 7', INK, 3.6) + c(0, -134, 3.6, RED) + r(-58, -94, 116, 7, WHITE) + p('M-20 0v-48a20 20 0 0 1 40 0V0z', INK) + p('M-16 0v-46a16 16 0 0 1 16-16V0z', WOOD) + r(-30, -4, 60, 6, STONE, 1);
  const road = y => r(0, y, 2000, 300 - y, '#7f958c') + r(0, y, 2000, 3, '#e9dcb9') + many(28, i => r(20 + i * 74, y + (300 - y) / 2 + 1, 36, 3.4, '#f3ead2', 1.5));

  /* the districts: what is far away and what stands on the ground (used behind a lesson's drawing too), then the subject itself */
  const FAR = [
    () => low('M0 214Q220 150 460 196T900 190T1340 176T2000 150', '#cdea96') + low('M0 244Q300 196 620 226T1180 214T1600 200T2000 212', '#a3d465'),
    () => { let x = 1010, k = 0, s = low('M0 226Q400 190 800 216T2000 200', '#fbd987'); const W = [78, 62, 90, 70, 58, 84, 66, 92, 60, 76, 68, 88, 64, 80], C = ['#f2a65a', '#f7d9a0', '#e98a5b', '#fbe6bd', '#efb36c']; for (; x < 2010; k++) { const w = W[k % 14]; s += house(x, w, 78 + (k * 37) % 62 + (x > 1400 ? 26 : 0), C[k % 5], ['#c4572f', '#a8662a', '#d8792f'][k % 3], k); x += w + (k % 4 === 3 ? 12 : 2); } return `<g opacity=".55">${s}</g>`; },
    () => low('M0 224Q300 186 640 214T1240 196T2000 180', '#b9def0') + low('M0 246Q420 222 860 238T2000 226', '#8fcdb0') + many(9, i => r(1000 + i * 46, 214 - [22, 40, 30, 58, 34, 46, 26, 38, 20][i], 38, 50 + [22, 40, 30, 58, 34, 46, 26, 38, 20][i], '#a4d0e6')),
    () => many(20, i => { const h = [46, 82, 60, 104, 70, 54, 92, 66, 118, 76][i % 10], x = 940 + i * 54; return r(x, 262 - h, 46, h, i % 2 ? '#cbbdf4' : '#bfaef0') + panes(x + 8, 270 - h, 2, Math.floor(h / 24), 18, 20, 10, 9, '#e6defc'); }) + low('M0 240Q500 214 1000 238T2000 236', '#a9cf9f'),
    () => low('M0 220Q300 176 700 208T2000 180', '#b5ead5') + many(13, i => { const h = [40, 74, 52, 96, 60, 84, 46, 70, 108, 58, 88, 50, 66][i]; return r(1020 + i * 78, 262 - h, 56, h, '#97ddcd') + panes(1029 + i * 78, 270 - h, 2, Math.floor(h / 24), 22, 20, 12, 9, '#c6f1e5'); }) + low('M0 246Q500 228 1000 244T2000 240', '#6fc79a'),
    () => low('M900 224Q1010 196 1130 214T1300 208T1420 226', '#eeb39b') + r(0, 222, 2000, 78, '#46aeb0') + r(0, 222, 2000, 2.5, '#fff0cf') + many(9, i => r(1440 - 60 + (i * 41) % 40 - i * 3, 230 + i * 7, 70 + (i * 23) % 40, 3, '#ffe3b0', 1.5)),
    () => low('M0 222Q300 180 660 210T1300 196T2000 176', '#bddcc4') + low('M0 246Q500 222 1000 240T2000 234', '#8cc293') + many(12, i => tree(960 + i * 88, 246, .5 + (i % 3) * .1, '#74ad7c', '#5d9468')),
    () => low('M0 214Q240 168 560 204T1200 190T1560 150T2000 128', '#a6dfb9') + low('M1330 250Q1460 178 1640 186T2000 170', '#74c489')
  ];
  const GROUND = [
    () => low('M0 262Q300 240 700 256T1400 250T2000 244', '#7fbf45') + low('M0 284Q500 262 1000 278T2000 272', '#5f9e36') + many(26, i => l(`M${1090 + i * 34} 300q${(i - 13) * -.8}-14 ${(i - 13) * -2.4}-26`, i % 2 ? '#8bc750' : '#4b8429', 4)) + sheep(1240, 258, .9) + sheep(1284, 262, 1.1) + sheep(1204, 266, 1) + bale(1390, 262) + bale(1424, 266, 1.1),
    () => r(0, 258, 2000, 42, '#e9b765') + r(0, 258, 2000, 3, '#fbe0a6') + many(3, j => many(62, i => r(4 + i * 33 + (j % 2) * 16, 267 + j * 11, 28, 7, 'rgba(150,90,20,.16)', 3))) + g(1424, 270, 1, r(-40, -34, 82, 18, WOOD) + r(24, -34, 18, 18, WOOD2) + pile(-32, -40, LEAF, LEAF2, 6) + l('M42-24l34-8', WOOD2, 5) + c(0, -10, 12, WOOD2) + c(0, -10, 8, '#e9b765') + r(-1.5, -20, 3, 20, WOOD2) + r(-10, -11.5, 20, 3, WOOD2)),
    () => r(0, 254, 2000, 14, '#79c58f') + road(266) + many(6, i => bush(1000 + i * 92, 264, .6 + (i % 2) * .16, '#4fae7a', '#389463')) + g(1488, 264, .82, block(-26, -96, 52, 96, WHITE, STONE) + r(-30, -102, 60, 8, BLUE2) + r(-26, -70, 52, 8, RED) + block(-92, -74, 50, 74, '#d6ebf3', '#a9cfe0') + r(-96, -80, 58, 8, BLUE2)),
    () => low('M0 256Q600 248 1200 256T2000 254', '#7fb878') + r(0, 268, 2000, 32, '#ddd0ee') + r(0, 268, 2000, 3, '#f7f1ff') + many(28, i => r(8 + i * 74, 279, 66, 2.5, 'rgba(90,70,150,.16)')) + many(5, i => cypress(1010 + i * 104, 262, .62)) + many(4, i => bush(1062 + i * 104, 262, .56, '#5fa868', '#4a8f55')) + lamp(1478, 268, 1),
    () => low('M0 254Q600 246 1200 254T2000 252', '#55b482') + road(268) + many(6, i => tree(990 + i * 74 + (i % 2) * 14, 262, .66 + (i % 3) * .12, '#3da36b', '#2b8455')) + bench(1230, 264, .9),
    () => '',
    () => low('M0 256Q600 246 1200 256T2000 254', '#69ab72') + p('M1330 300Q1560 268 1742 262h36Q1700 280 1660 300z', '#efe3c6') + many(4, i => bush(1060 + i * 112, 264, .7, '#4c9560', '#397c4c')) + bench(1430, 268, .9) + lamp(1500, 266, 1),
    () => ''
  ];
  const quay = x => r(x, 252, 2000 - x, 48, '#b9a57c') + r(x - 6, 250, 2010 - x, 9, '#f3e7c9') + many(Math.ceil((2000 - x) / 58), i => r(x + 12 + i * 58, 262, 8, 38, WOOD2, 3));
  const sea = (f = ['#1f929a', '#117482']) => p(wave(-20, 268, 18, 120, 9, 300), f[0]) + p(wave(-60, 284, 14, 160, 9, 300), f[1]);
  const tuft = (x, y, s) => g(x, y, s, p('M-6 0q-2-18 6-24q8 6 6 24z', GOLD) + p('M0-24q8 6 6 24H0z', GOLD2));
  const NEAR = [
    () => g(1650, 256, 1.02, mill()) + g(1838, 258, 1, barn()) + tree(1928, 262, .95) + tree(1962, 268, .74, '#6fb045', '#4b8429') + tree(1568, 262, .7) + g(1498, 270, .86, tractor()) + many(5, i => tuft(1702 + i * 17, 286 + (i % 2) * 7, .9)),
    () => { const gap = 149, x0 = 1541; return l('M1440 40Q1560 84 1680 52T1880 54T2010 30', INK, 1.8) + many(15, i => { const u = i / 14, x = 1452 + u * 540, y = 48 + Math.sin(u * 8.2 + .3) * 11 + 6; return p(`M${x - 9} ${y - 2}h18l-9 19z`, [RED, WHITE, GREEN, BLUE][i % 4]); })
      + g(x0, 270, 1, person(74, -56, .95, WHITE, '#8a5232', GREEN) + stall(RED, RED2, pile(16, -72, '#ef6a3a', RED) + pile(76, -72, '#8cc152', LEAF2))) + g(x0 + gap, 270, 1, person(70, -56, .95, GOLD, '#d79a6c') + stall(GREEN, GREEN2, pile(18, -72, GOLD, GOLD2) + r(78, -90, 14, 26, STONE, 2) + r(94, -98, 14, 34, WHITE, 2) + r(110, -88, 12, 24, STONE2, 2))) + g(x0 + gap * 2, 270, 1, person(70, -56, .95, WHITE, '#b9764a', BLUE2) + stall(BLUE, BLUE2, r(12, -76, 118, 12, WHITE) + many(3, i => p(`M${20 + i * 36}-80q12-13 24-2l8-7v16l-8-6q-12 11-24-1z`, i % 2 ? '#a9cfe0' : '#d6ebf3') + c(26 + i * 36, -82, 1.8, INK))))
      + person(1588, 288, 1.05, '#7a67b8', '#d79a6c') + person(1722, 290, 1.05, RED, '#8a5232') + person(1748, 290, .74, GOLD, '#8a5232') + person(1876, 288, 1.05, GREEN, '#d79a6c'); },
    () => g(1536, 264, 1.02, factory()) + `<g opacity=".9">${g(1572, 14, .55, p('M4 40Q-2 26 10 22q2-14 16-12Q36-2 50 6q14-2 16 10 12 2 8 16 0 8-8 8z', '#f6fbfd'))}${g(1610, 44, .5, p('M4 40Q-2 26 10 22q2-14 16-12Q36-2 50 6q14-2 16 10 12 2 8 16 0 8-8 8z', '#f6fbfd'))}</g>` + g(1866, 292, 1, truck()) + g(1822, 264, 1, person(0, 0, .95, BLUE, '#8a5232', GOLD)) + tree(1976, 262, .62, '#6fb045', '#4b8429'),
    () => g(1756, 268, .86, bank()) + l('M1756 32V4', INK, 3) + p('M1757 5q12-6 23 0t23 0v17q-12 6-23 0t-23 0z', RED) + person(1700, 290, .84, BLUE, '#8a5232') + person(1722, 290, .84, GOLD, '#d79a6c') + person(1860, 288, .84, RED, '#b9764a'),
    () => '<g transform="translate(-64 0)">' + l('M1504 262V34M1512 262V34M1504 52l8 14-8 14 8 14-8 14 8 14-8 14 8 14-8 14 8 14-8 14 8 14-8 14 8 14', RED, 2.6) + l('M1416 40h136M1508 14l-88 24M1508 14l40 24M1508 14v20', RED, 3.2) + l('M1440 42v44', INK, 1.8) + r(1428, 86, 24, 9, GOLD) + r(1540, 40, 13, 16, INK) + '</g>' + g(1556, 266, .92, town()) + tree(1548, 268, .6, '#3da36b', '#2b8455') + tree(1963, 268, .8) + g(1700, 292, .92, bus()) + person(1650, 284, .8, RED, '#8a5232') + person(1632, 284, .6, BLUE, '#d79a6c'),
    () => g(1390, 236, .8, lighthouse()) + g(1240, 246, .55, boat(BLUE)) + g(1120, 256, .8, boat(RED)) + quay(1846) + craneArt(1880, 252, 110, 66, 190, 40) + g(1790, 12, 1, r(-14, 106, 28, 7, INK, 2) + l('M-8 104v44M8 104v44M0 148', INK, 2) + crate(-26, 148, 52, 25, 2)) + g(1530, 280, .74, ship()) + many(3, i => crate(1956, 227 - i * 23 + (i ? 0 : 0), 46, 22, i + 1)),
    () => g(1760, 266, .98, hall()) + tree(1566, 272, .9, '#5aa566', '#43894f') + tree(1958, 272, .98, '#5aa566', '#43894f') + person(1700, 292, .9, BLUE, '#8a5232') + person(1724, 292, .9, GOLD, '#d79a6c') + person(1822, 290, .9, RED, '#b9764a'),
    () => g(1590, 206, .72, mill()) + g(1590, 206 - 90, .72, sails()) + g(1800, 226, .62, bank()) + p('M1480 256Q1600 214 1760 226T2000 220V300H1480z', '#3f9f77') + g(1672, 252, .58, factory()) + g(1852, 254, .5, town()) + g(1210, 246, .6, freighter()) + g(1130, 258, .7, boat(BLUE)) + quay(1690) + craneArt(1716, 252, 128, 52, 150, 26) + g(1640, 0, 1, r(-12, 135, 24, 6, INK, 2) + l('M-7 138v28M7 138v28', INK, 1.8) + crate(-22, 166, 44, 22, 0)) + many(3, i => g(1824 + i * 74, 264, .5, stall([RED, GREEN, BLUE][i], [RED2, GREEN2, BLUE2][i], pile(18, -72, [RED, GOLD, LEAF][i], [RED2, GOLD2, LEAF2][i], 7)))) + g(1452, 280, .58, ship())
  ];
  // the pieces that move (kept off the cards): x and y of their own origin, then their box; bands.css moves them
  const mv = (x, y, box, body, cls, s = 1) => `<svg class="bd-mv ${cls}" viewBox="${box.join(' ')}" style="--r:${2000 - x - (box[0] + box[2]) * s};--b:${300 - y - (box[1] + box[3]) * s};--w:${box[2] * s};--h:${box[3] * s};transform-origin:${-box[0] / box[2] * 100}% ${-box[1] / box[3] * 100}%">${body}</svg>`;
  const clouds = () => mv(1450, 20, [0, 0, 130, 56], cloud(), 'is-cloud', .72);
  const MOVE = [() => mv(1650, 256 - 126 * 1.02, [-110, -110, 220, 220], sails(), 'is-spin', .98), () => '', () => '', () => '', () => '', () => '', () => '', () => ''];

  const paint = (n, art) => {
    const [, , sx] = BACK[n], sy = n === 5 ? 190 : n === 0 ? 120 : 150;
    const water = n === 5 || n === 7;
    const ground = !art ? GROUND[n]() + (n === 7 ? r(0, 246, 1760, 54, '#46aeb0') + r(0, 246, 1500, 2.5, '#fbf8d8') : '') + NEAR[n]() + (water ? sea() : '')
      : (water ? (n === 7 ? r(0, 246, 1560, 54, '#46aeb0') + r(0, 246, 1500, 2.5, '#fbf8d8') + p('M1480 256Q1600 226 1760 236T2000 230V300H1480z', '#3f9f77') + g(1210, 246, .6, freighter()) + g(1130, 258, .7, boat(BLUE)) : g(1390, 236, .8, lighthouse()) + g(1240, 246, .55, boat(BLUE)) + g(1120, 256, .8, boat(RED))) + sea() + quay(1500) : GROUND[n]()) + g(1536, art === 'harbour' ? 12 : 10, .86, window.EconArt.raw(art));
    return rays(sx, sy) + sun(sx, sy, n === 5 ? 46 : 38) + FAR[n]() + ground;
  };
  const sky = n => `background:linear-gradient(180deg,${BACK[n][0]},${BACK[n][1]} 88%)`;
  const svg = (n, art) => `<svg class="bd-still" viewBox="0 0 2000 300" preserveAspectRatio="xMaxYMax slice" focusable="false">${paint(n, art)}</svg>`;
  // the sky each drawing stands under on the pages that belong to no chapter
  const SKY = { easel: 2, calculator: 0, letters: 4, ledger: 1, clock: 3, containers: 5, coins: 1, crane: 7, notes: 3, jar: 4, papers: 6, clipboard: 0, games: 5 };
  return {
    page: pic => window.EconBand.band(SKY[pic] ?? 7, pic),
    band: (n, art) => `<div class="band" aria-hidden="true" style="${sky(n)}">${svg(n, art)}${clouds()}${art ? '' : MOVE[n]()}</div>`,
    card: (n, art) => `<span class="band is-card" aria-hidden="true" style="${sky(n)}">${svg(n, art)}${art || n ? '' : MOVE[0]()}</span>`,
    // a lesson's small picture: its drawing on the chapter's sky and ground, light enough to draw twenty at once
    thumb: (n, art) => `<span class="band is-thumb" aria-hidden="true" style="${sky(n)}"><svg viewBox="0 0 700 300" preserveAspectRatio="xMidYMax slice" focusable="false">${p('M0 220Q160 176 340 206T700 188V300H0z', 'rgba(255,253,240,.38)') + p('M0 262Q200 244 380 254T700 248V300H0z', ['#7fbf45', '#e9b765', '#79c58f', '#9fc48f', '#55b482', '#e3cfa6', '#69ab72', '#eadcbb'][n]) + g(144, 16, .86, window.EconArt.raw(art))}</svg></span>`
  };
})();
