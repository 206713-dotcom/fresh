/* EcBiz Business: the picture the homepage opens on (../../../wow.css, ../../../wow.js). Hearth & Grain, the bakery of the
   course, with its walls cut away at golden hour: people at work in every room, a lift, bread on the belt, a street in front.
   The student can pull the sun down (or tap it): the evening comes, the street lamps and windows light; the moon brings the day back.
   Laid out in units for the size of the screen: y is counted up from the bottom, x from the right edge. What stands still is SVG,
   what moves is a small picture of its own (hq.css). The evening is the same drawing in darker colours, faded in over the first.
   Rooms open the six sections, which the page lists under the picture too. BizHQ.mount(el) draws it; app.js calls it. */
(function () {
  'use strict';
  const R = (x, y, w, h, f, r, o) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"${r ? ` rx="${r}"` : ''}${o ? ` opacity="${o}"` : ''}/>`;
  const P = (d, f, o) => `<path d="${d}" fill="${f}"${o ? ` opacity="${o}"` : ''}/>`;
  const C = (x, y, r, f, o) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${o ? ` opacity="${o}"` : ''}/>`;
  const E = (x, y, a, b, f, o) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}"${o ? ` opacity="${o}"` : ''}/>`;
  const L = (d, s, w, o) => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${o ? ` opacity="${o}"` : ''}/>`;
  const T = (x, y, s, f, t, w, a) => `<text x="${x}" y="${y}" font-size="${s}" fill="${f}" font-family="Jost,sans-serif" font-weight="${w || 600}"${a ? ` text-anchor="${a}"` : ''}>${t}</text>`;
  const G = (x, y, s, inner, flip) => `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">${inner}</g>`;
  const INK = '#16302a', WOOD = '#b77a43', WOOD2 = '#8e5a2e', CREAM = '#fff8e6', GOLD = '#e6b23c', CRUST = '#bd7430', RED = '#cf4a34', FOREST = '#1d4a3a';
  const SK = ['#f2c7a2', '#d99a6c', '#8d5a3b', '#e8b48a', '#6b4229'];
  const loaf = (x, y, s) => G(x, y, s || 1, P('M0 0V-13C-5-17-3-26 6-26H40C49-26 51-17 46-13V0Z', CRUST) + P('M3-15C0-19 1-24 7-24H39C46-24 47-18 43-15Z', '#dfa053') + L('M12-23l5 7M22-23l5 7M32-23l5 7', '#f6d9a4', 2.4) + R(38, -13, 8, 13, '#000', 0, .13));
  const shadow = (x, y, w) => E(x, y, w, 5, '#000', .16);
  const lamp = (x, len, f) => L(`M${x} 0V${len}`, INK, 2.5) + P(`M${x - 17} ${len + 15}C${x - 17} ${len - 4} ${x + 17} ${len - 4} ${x + 17} ${len + 15}Z`, f || GOLD) + R(x - 17, len + 13, 34, 4, '#fff3c4', 2);
  const plant = (x, y, s) => G(x, y, s || 1, P('M0-26C-26-34-30-62-22-74-8-64-1-46 0-26Z', '#2f8a5c') + P('M0-26C22-34 30-56 24-70 8-60 1-44 0-26Z', '#1f6b48') + P('M0-26C-8-50-4-78 3-86 12-74 10-46 0-26Z', '#3ea06d') + P('M-15-28H15L11 0H-11Z', '#c9693f') + P('M4-28H15L11 0H4Z', '#000', .13));
  const paper = (x, y, w, h, n, f) => R(x, y, w, h, f || '#fff', 2) + Array.from({ length: n || 4 }, (_, i) => R(x + w * .14, y + h * (.18 + i * .72 / (n || 4)), w * (i % 3 === 2 ? .45 : .72), Math.max(2, h * .05), '#9db3a6', 1)).join('');
  const frame = (x, y, w, h, inner, f) => R(x + 3, y + 4, w, h, '#000', 3, .14) + R(x, y, w, h, f || INK, 3) + R(x + 4, y + 4, w - 8, h - 8, '#fffdf4', 1) + G(x + 4, y + 4, 1, inner || '');
  const coins = (x, y, n, w) => { let o = ''; w = w || 14; for (let i = 0; i < n; i++) { const yy = y - i * 6; o += R(x - w, yy - 6, w * 2, 6, i % 2 ? '#e0a92e' : '#f0c04a', 2) + R(x + w * .35, yy - 6, w * .65, 6, '#000', 2, .12); } return o + R(x - w, y - n * 6 - 2, w * 2, 3, '#ffe08a', 1.5); };
  const carton = (x, y, w, h, f) => R(x, y - h, w, h, f || '#d19a5b', 1) + R(x + w * .72, y - h, w * .28, h, '#000', 0, .13) + R(x, y - h, w, 4, '#fff', 0, .25) + R(x + w * .42, y - h, w * .13, h, '#f4dba8', 0, .8);
  const desk = (x, y, w, f) => R(x, y - 66, w, 9, f || WOOD, 2) + R(x, y - 60, w, 4, '#000', 0, .16) + R(x + 8, y - 57, 8, 57, WOOD2) + R(x + w - 16, y - 57, 8, 57, WOOD2) + shadow(x + w / 2, y + 1, w / 2);
  const monitor = (x, y, w, h, inner, f) => R(x + w / 2 - 5, y + h, 10, 9, '#4b5f57') + R(x + w / 2 - 16, y + h + 7, 32, 4, '#4b5f57', 2) + R(x, y, w, h, INK, 4) + R(x + 4, y + 4, w - 8, h - 8, f || '#eafaf0', 2) + G(x + 4, y + 4, 1, inner || '');
  const laptop = (x, y, f) => P(`M${x} ${y - 28}h42l6 28h-42z`, '#394e47') + P(`M${x + 4} ${y - 25}h35l5 22h-35z`, f || '#bfe7d6') + R(x + 2, y - 3, 62, 4, '#5d726a', 2);
  const clock = (x, y, r) => C(x + 2, y + 4, r, '#000', .15) + C(x, y, r, INK) + C(x, y, r - 5, CREAM) + [0, 90, 180, 270].map(a => `<rect x="${x - 1.2}" y="${y - r + 8}" width="2.4" height="6" fill="${INK}" transform="rotate(${a} ${x} ${y})"/>`).join('') + L(`M${x} ${y}V${y - r + 15}M${x} ${y}l${r * .42} ${r * .22}`, INK, 3.4) + C(x, y, 3, RED);
  const curve = (c1, c2) => L('M6 40C20 38 24 14 42 12S62 30 72 34', c1, 3.6) + L('M4 4V46H76', c2 || INK, 2);
  const be = w => L(`M4 3V${w}H${w * 1.6}`, INK, 2) + L(`M4 ${w * .7}H${w * 1.5}`, '#8ba79a', 2) + L(`M4 ${w * .7}L${w * 1.5} ${w * .3}`, RED, 3) + L(`M4 ${w}L${w * 1.4} 4`, '#1f7a52', 3) + C(w * .84, w * .47, 4, GOLD);
  const shelf = (x, y, w, f) => R(x, y, w, 6, f || WOOD, 1) + R(x, y + 6, w, 3, '#000', 0, .15);
  const awning = (x, y, w, n, a, b) => { let o = '', s = w / n; for (let i = 0; i < n; i++) o += P(`M${x + i * s} ${y}h${s}v22a${s / 2} ${s / 2} 0 0 1-${s} 0z`, i % 2 ? b || CREAM : a || RED); return o + R(x, y, w, 7, '#000', 0, .14); };
  function man(x, y, o) {
    const s = o.s || 1, skin = SK[o.k || 0], top = o.t || '#2f6d9c', leg = o.l || '#24433a', hair = o.h || '#2b1b14', a = o.a || [-24, -76, -20, -54], b = o.b || [24, -76, 20, -54];
    const arm = (m, sx) => L(`M${sx} -98L${m[0]} ${m[1]}L${m[2]} ${m[3]}`, top, 10) + C(m[2], m[3], 5.6, skin);
    let g = shadow(0, 1, 22);
    if (o.hs === 'long') g += P('M-16-122C-18-142 18-142 16-122L18-94H-18Z', hair);
    g += arm(a, -13);
    g += o.skirt ? P('M-14-62H14L20-22H-20Z', leg) + R(-10, -24, 7, 20, skin) + R(4, -24, 7, 20, skin) : R(-14, -62, 13, 58, leg, 3) + R(1, -62, 13, 58, leg, 3) + R(1, -62, 13, 58, '#000', 3, .15);
    g += P('M-16-3C-16-8-3-8-2-3V1H-17Z', '#1b2622') + P('M1-3C2-8 15-8 16-3V1H1Z', '#1b2622');
    g += P('M-18-94C-18-106-9-108 0-108S18-106 18-94V-56H-18Z', top) + P('M6-108C14-107 18-104 18-94V-56H6Z', '#000', .12);
    g += R(-5, -114, 10, 10, skin) + R(-5, -109, 10, 4, '#000', 0, .12);
    g += C(0, -124, 14, skin) + P('M4-137.4A14 14 0 0 1 4-110.6 18 18 0 0 0 4-137.4Z', '#000', .08);
    if (o.tie) g += P('M-4-107H4L2-102 5-76 0-70-5-76-2-102Z', o.tie);
    if (o.hs === 'scarf') g += P('M0-141C-19-141-19-120-16-106-8-98 8-98 16-106 19-120 19-141 0-141ZM0-134C11-134 11-116 0-112-11-116-11-134 0-134Z', hair) .replace('/>', ' fill-rule="evenodd"/>');
    else if (o.hs === 'cap') g += P('M-15-126C-15-144 15-144 15-126H24C24-122 20-122 15-122H-15Z', hair);
    else if (o.hs === 'chef') g += P('M-13-128V-140C-24-144-18-160-6-156 0-164 12-162 13-154 24-152 20-140 13-139V-128Z', '#fff') + R(-13, -133, 26, 6, '#dfe8e2');
    else if (o.hs === 'bun') g += C(3, -143, 8, hair) + P('M-15-122C-16-144 16-144 15-122 8-132-4-134-15-122Z', hair);
    else g += P('M-15-120C-18-143 18-143 15-120 12-130 4-133-6-131-12-130-14-126-15-120Z', hair);
    if (o.apron) g += P('M-12-96H12V-80H16V-36H-16V-80H-12Z', o.apron) + P('M4-96H12V-80H16V-36H4Z', '#000', .08);
    g += C(4, -124, 1.6, INK) + C(-5, -124, 1.6, INK) + L('M-4-118Q0-115 4-118', INK, 1.5) + (o.glass ? L('M-10-124a5 5 0 1 0 10 0 5 5 0 1 0-10 0M0-124a5 5 0 1 0 10 0 5 5 0 1 0-10 0', INK, 1.4) : '');
    g += arm(b, 13) + (o.x || '');
    return G(x, y, s, g, o.flip);
  }
  const wall = (w, f, lo) => R(0, 0, 360, 240, w) + R(0, 150, 360, 54, '#000', 0, .05) + P('M0 0H360V10H0Z', '#000', .1) + P('M0 0H70L0 120Z', '#fff', .16) + R(0, 200, 360, 5, lo || '#fff', 0, .55) + R(0, 205, 360, 35, f) + R(0, 205, 360, 5, '#000', 0, .13);
  const FL = 214;
  const ROOM = {
    shop: () => wall('#bfe0c4', '#d9a765') + shelf(22, 62, 150) + shelf(22, 104, 150) + shelf(22, 146, 150)
      + [30, 82, 126].map((x, i) => loaf(x, 62, .82) + loaf(x - 4 + i, 104, .82)).join('') + [32, 64, 96].map(x => P(`M${x} 146c0-26 20-26 20 0z`, '#d9954c') + P(`M${x + 4} 138c2-10 10-10 12 0`, '#f0c27a')).join('') + R(128, 118, 30, 28, '#cf4a34', 2) + R(128, 126, 30, 11, CREAM)
      + frame(248, 22, 70, 42, T(31, 25, 19, '#1f7a52', '£2.50', 600, 'middle'), '#8e5a2e')
     
      + man(210, FL - 4, { k: 1, t: '#fff', apron: '#1f7a52', hs: 'chef', a: [-26, -78, -38, -64], b: [30, -84, 48, -78], x: loaf(36, -72, .7) })
      + R(24, 146, 226, 68, WOOD, 2) + R(24, 146, 226, 10, '#e2ad72', 2) + [40, 92, 144, 196].map(x => R(x, 166, 42, 38, '#000', 2, .1)).join('') + R(204, 146, 46, 68, '#000', 0, .1)
      + R(48, 118, 40, 28, INK, 3) + R(52, 122, 32, 13, '#cdeedd', 1) + R(44, 142, 48, 6, '#3c5049', 2)
      + man(306, FL + 14, { k: 3, t: '#e6b23c', l: '#2f6d9c', hs: 'long', h: '#5a2f1a', a: [-28, -80, -44, -88], b: [22, -74, 24, -50], x: P('M12-50H38L42-12H8Z', '#fff3cf') + L('M18-50c0-12 14-12 14 0', '#8e5a2e', 2.4) + loaf(12, -44, .5) }),
    people: () => wall('#f3d38a', '#a86a35') + frame(28, 30, 124, 86, G(58, 8, 1, [[-14, 0], [-46, 28], [-14, 28], [18, 28], [-46, 56], [-14, 56], [18, 56]].map(p => R(p[0], p[1], 28, 16, p[1] === 0 ? '#b07a1e' : p[1] === 28 ? '#e6b23c' : '#f6dc9c', 2)).join('') + L('M0 16V28M-32 28V22H32V28M-32 44V56M0 44V56M32 44V56', '#8e5a2e', 2)))
      + R(262, 26, 76, 92, '#8fc9d8', 3) + R(262, 80, 76, 38, '#5fae8a') + P('M262 84l18-18 16 14 14-20 28 24v14h-76z', '#7cc3a0') + R(297, 26, 5, 92, CREAM) + R(262, 68, 76, 5, CREAM) + L('M260 24H340V120H260Z', CREAM, 6)
      + man(100, FL - 2, { k: 2, t: '#7c4a92', l: '#2b3a55', hs: 'bun', b: [30, -80, 48, -68], glass: 1 }) + man(262, FL - 2, { k: 0, t: '#1f7a52', l: '#24433a', tie: '#e6b23c', flip: 1, h: '#6b3a1e', b: [30, -78, 50, -72] })
      + desk(74, FL + 10, 212, '#c98a4d') + paper(160, 132, 34, 22, 3) + R(204, 146, 20, 12, RED, 3) + R(128, 150, 26, 5, '#1f7a52', 1) + plant(334, FL + 8, .9),
    marketing: () => wall('#a9d0e6', '#7f98a8') + frame(20, 26, 92, 106, R(0, 0, 84, 98, '#e6b23c') + C(42, 42, 30, '#fff3cf') + loaf(13, 56, 1.2) + R(14, 80, 56, 6, '#17384f', 2))
      + frame(132, 30, 96, 62, G(4, 3, 1, curve(RED, '#17384f'))) + L('M130 104l34 0M130 112l58 0', '#17384f', 3, .35)
      + P('M318 62L262 40V108L318 88Z', '#fff', .28) + P('M316 56h26v38h-26z', INK) + P('M318 58L300 50V100L318 92Z', CREAM) + L('M330 94V214M330 180L312 214M330 180L350 214', INK, 4)
      + R(222, 162, 62, 52, '#fff', 2) + R(222, 162, 62, 8, '#dbeaf2', 2) + R(268, 162, 16, 52, '#000', 0, .1) + loaf(226, 162, 1.12) + shadow(253, 215, 34)
      + L('M150 152L132 222M150 152L170 222M150 152V218', INK, 4) + R(128, 126, 44, 28, INK, 4) + R(168, 131, 18, 18, '#3c5049', 3) + C(184, 140, 7, '#8fc9d8') + R(138, 118, 16, 9, INK, 2)
      + man(98, FL + 10, { k: 4, t: RED, l: '#17384f', hs: 'short', b: [26, -92, 40, -84], a: [-22, -76, -14, -56] }) + carton(18, 226, 46, 34) + carton(24, 192, 32, 24, '#e2b277'),
    bakery: () => wall('#efb89c', '#8f9b95') + R(0, 20, 360, 12, '#9aa9a2') + R(0, 29, 360, 3, '#000', 0, .15) + [40, 316].map(x => R(x, 20, 12, 34, '#83948c')).join('')
      + R(20, 54, 128, 160, '#4d625a', 5) + R(20, 54, 128, 14, '#6b8279', 5) + R(120, 54, 28, 160, '#000', 0, .13) + R(36, 82, 88, 54, INK, 5) + R(42, 88, 76, 42, '#f08a34', 3) + R(42, 112, 76, 18, '#f7b54a', 2) + [46, 82].map(x => loaf(x, 124, .68)).join('') + R(40, 148, 80, 7, '#cfdad4', 3) + [48, 70, 92].map((x, i) => C(x, 172, 7, i === 2 ? RED : '#cfdad4') + L(`M${x} 172V167`, INK, 2)).join('')
      + man(196, FL - 14, { k: 1, t: '#fff', l: '#5d726a', apron: '#b04a3e', hs: 'chef', a: [-26, -80, -34, -62], b: [28, -78, 38, -64] })
      + frame(246, 48, 84, 58, [18, 28, 24, 38].map((h, i) => R(8 + i * 17, 46 - h, 12, h, i === 3 ? '#b04a3e' : '#e6b23c')).join('') + L('M4 46H74', INK, 2))
      + R(134, 160, 226, 16, '#33463f', 8) + R(134, 160, 226, 5, '#6b8279', 3) + [146, 188, 230, 272, 314, 352].map(x => C(x, 168, 5, '#cfdad4')).join('') + R(170, 176, 9, 42, '#4d625a') + R(300, 176, 9, 42, '#4d625a')
      + P('M296 120h36v-6h-36z', '#6b8279') + carton(320, 228, 38, 34),
    finance: () => wall('#a8d8cd', '#6f8f86') + frame(22, 28, 118, 78, G(12, 6, 1, be(58))) + clock(182, 54, 22)
      + R(236, 78, 104, 136, '#3c5a52', 5) + R(236, 78, 104, 10, '#5f8077', 5) + R(316, 78, 24, 136, '#000', 0, .14) + R(248, 96, 78, 100, '#15302a', 3) + coins(268, 146, 5) + coins(302, 146, 7) + R(248, 146, 78, 5, '#5f8077') + coins(266, 195, 3) + coins(300, 195, 6) + P('M236 92L212 82V210L236 200Z', '#527168') + C(224, 146, 8, GOLD) + L('M224 138V154M216 146H232', '#8e5a2e', 2)
      + man(94, FL + 4, { k: 3, t: '#2f6d9c', l: INK, hs: 'scarf', h: '#e6b23c', a: [-26, -80, -18, -64], b: [30, -80, 46, -70] })
      + desk(20, FL + 12, 180, '#c98a4d') + laptop(112, 160) + paper(48, 136, 30, 24, 4) + coins(186, 160, 4, 10) + R(28, 146, 14, 14, RED, 2),
    outside: () => R(0, 0, 360, 240, '#cfe3ee') + R(0, 0, 360, 80, '#a3cbe4') + C(288, 44, 20, '#fff3c4') + P('M20 50c4-16 26-16 30-4 14-4 20 12 8 16H26c-12 0-14-10-6-12z', '#fff', .9) + P('M176 34c4-12 20-12 24-2 10-2 16 8 6 12h-26c-10 0-12-8-4-10z', '#fff', .75)
      + P('M0 138l34-24 26 14 40-34 44 34 30-16 40 26v20H0z', '#7fae98', .7) + R(0, 138, 360, 66, '#3d86ad') + [[20, 150], [210, 146], [90, 166], [280, 158]].map(p => L(`M${p[0]} ${p[1]}h34`, '#8cc4de', 2.4)).join('')
      + P('M118 150H336L318 186H140Z', '#b04a3e') + P('M118 150H336L333 157H122Z', '#fff', .5) + R(300, 108, 28, 42, CREAM, 2) + R(304, 114, 20, 7, '#2f6d9c') + R(312, 92, 8, 16, RED)
      + [[134, 0, '#1f7a52'], [174, 0, '#e6b23c'], [214, 0, '#6a58a8'], [254, 0, '#2f6d9c'], [154, 1, RED], [194, 1, '#1f7f78'], [234, 1, '#e6b23c'], [174, 2, '#6a58a8'], [214, 2, '#1f7a52']].map(c => R(c[0], 131 - c[1] * 19, 39, 18, c[2]) + [7, 14, 21, 28].map(d => R(c[0] + d, 131 - c[1] * 19, 2, 18, '#000', 0, .14)).join('')).join('')
      + L('M30 200V44M62 200V44M30 60L62 88 30 116 62 144 30 172 62 200M20 44H168M46 20L20 44M46 20L150 44M46 20V44', '#6a58a8', 5) + L('M132 46V76', INK, 2) + R(114, 74, 38, 16, '#e6b23c')
      + L('M4 4H356V198H4ZM122 4V198M240 4V198', CREAM, 8) + R(0, 198, 360, 42, '#8a93a8') + R(0, 198, 360, 6, '#dfe4ee') + carton(18, 232, 52, 40) + carton(26, 192, 36, 26, '#e2b277') + carton(300, 232, 48, 36)
      + man(94, FL + 10, { k: 1, t: '#6a58a8', l: INK, hs: 'cap', h: '#2f6d9c', b: [28, -100, 52, -118], a: [-24, -76, -18, -56] }) + R(198, 176, 70, 8, WOOD, 2) + R(228, 184, 9, 44, WOOD2) + C(233, 150, 24, '#2f6d9c') + P('M216 140c8-12 20-14 28-10 2 8-6 10-6 18-8 4-16 0-22-8zM232 160c8-4 16 0 18 4-4 6-10 10-16 10z', '#7cc3a0') + L('M233 176v-4M209 154a25 25 0 0 0 42 12', GOLD, 3),
    meeting: () => wall('#cfe3c8', '#a86a35') + R(24, 28, 190, 92, '#c08a52', 3) + R(30, 34, 178, 80, '#d9a765') + paper(42, 44, 44, 58, 6) + paper(98, 50, 40, 50, 5, '#fff3cf') + R(152, 46, 44, 30, '#1f7a52', 2) + T(174, 67, 17, '#fff', 'P1', 600, 'middle') + R(152, 80, 44, 26, '#2f6d9c', 2) + T(174, 99, 17, '#fff', 'P2', 600, 'middle') + [[64, 44], [118, 50], [174, 46]].map(p => C(p[0], p[1] + 2, 3.6, RED)).join('')
      + clock(262, 60, 24) + plant(334, FL + 2, 1.05) + man(238, FL - 4, { k: 2, t: '#b07a1e', l: INK, hs: 'long', h: '#1b1210', a: [-28, -78, -40, -66], b: [26, -78, 18, -64], glass: 1 })
      + R(20, 148, 290, 12, WOOD, 3) + R(20, 157, 290, 4, '#000', 0, .16) + R(38, 160, 10, 58, WOOD2) + R(282, 160, 10, 58, WOOD2)
      + P('M54 146l64-10 8 10z', '#e6b23c') + P('M52 147l70-14 4 5-62 11z', '#f4d07a') + paper(134, 120, 0, 0, 1) + P('M138 146h62l-6-12h-50z', '#fff') + L('M150 138h36M148 142h42', '#9db3a6', 2) + L('M206 146l26-10', RED, 5) + L('M232 136l5-2', INK, 4) + R(262, 128, 22, 20, '#1f7a52', 3) + L('M284 133c8 0 8 10 0 10', '#1f7a52', 3),
    studio: () => wall('#294a56', '#7a5636') + R(112, 24, 206, 122, INK, 5) + R(120, 32, 190, 106, '#e6b23c', 2) + C(215, 85, 34, CREAM) + P('M204 67V103L234 85Z', RED) + P('M120 112C160 96 180 128 226 118S290 108 310 116V138H120Z', '#c98f22', .55) + R(150, 32, 4, 106, '#fff', 0, .2)
      + P('M34 40L96 78V20Z', '#fff4c8', .18) + R(16, 26, 30, 26, INK, 4) + L('M30 52V212M30 190L14 214M30 190L48 214', '#0f2620', 4)
      + man(96, FL + 6, { k: 3, t: RED, l: '#0f2620', hs: 'cap', h: '#1f7a52', b: [28, -92, 42, -92] }) + R(122, 100, 50, 32, INK, 5) + C(136, 94, 11, INK) + C(158, 94, 11, INK) + C(136, 94, 4, '#6b8279') + C(158, 94, 4, '#6b8279') + P('M172 108l18-8v32l-18-8z', '#3c5049') + L('M146 132L126 226M146 132L168 226M146 132V222', '#0f2620', 5)
      + P('M262 158H322V164H262Z', RED) + R(260, 186, 64, 7, RED, 2) + L('M266 158L322 226M320 158L264 226', WOOD, 5) + P('M214 226h40v-24h-40z', INK) + P('M212 201l40-8 2 7-40 8z', CREAM) + L('M222 200l6-4M234 198l6-4', INK, 4),
    /* the loading bay */
    bay: () => wall('#d9c08e', '#7d8b86') + R(196, 20, 150, 194, '#5f7f8c') + R(206, 74, 130, 140, '#f7d79a') + R(206, 150, 130, 64, '#e9b765') + R(196, 20, 150, 54, '#4d6a76') + [30, 42, 54, 66].map(y => R(200, y, 142, 3, '#ffffff', 0, .2)).join('') + carton(262, 214, 56, 44) + carton(270, 170, 40, 30, '#e2b277')
      + shelf(16, 76, 158) + shelf(16, 134, 158) + [22, 66, 122].map((x, i) => carton(x, 76, 38, [30, 36, 26][i], ['#d19a5b', '#e2b277', '#c98a4d'][i])).join('') + [28, 84, 128].map((x, i) => carton(x, 134, [46, 34, 40][i], [36, 28, 34][i], ['#e2b277', '#d19a5b', '#c98a4d'][i])).join('') + R(14, 30, 6, 184, WOOD2) + R(170, 30, 6, 184, WOOD2),
  };

  const f1 = n => Math.round(n * 10) / 10, many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  // the evening's colours: every colour a little bluer and darker, windows and lamps lit
  const LIT = { '#fde9b4': '#ffd37a', '#fff0c8': '#ffdf94' };
  const night = s => s.replace(/#[0-9a-f]{6}\b/gi, h => LIT[h] || '#' + [1, 3, 5].map((i, k) => Math.round(parseInt(h.substr(i, 2), 16) * [.36, .37, .56][k] + [10, 8, 34][k]).toString(16).padStart(2, '0')).join(''));
  // someone walking: the legs swing, the rest is the same person
  const walker = (o, bag) => { const s = man(0, 0, o), a = s.indexOf(R(-14, -62, 13, 58, o.l, 3)), b = s.indexOf(P('M-18-94')) > 0 ? s.indexOf('<path d="M-18-94') : s.indexOf('<path d="M-18-94'); return s.slice(0, a) + `<g class="leg">${R(-6.5, -62, 13, 58, o.l, 3)}${R(-6.5, -62, 13, 58, '#000000', 3, .18)}${P('M-8-3C-8-8 7-8 10-3V1H-8Z', '#1b2622')}</g><g class="leg b">${R(-6.5, -62, 13, 58, o.l, 3)}${P('M-8-3C-8-8 7-8 10-3V1H-8Z', '#1b2622')}</g>` + s.slice(b, -4) + (bag || '') + '</g>'; };
  const tree = (x, y, s) => G(x, y, s, R(-5, -74, 10, 74, WOOD2) + C(0, -112, 40, '#3f9a63') + C(-24, -88, 28, '#2f8455') + C(24, -86, 26, '#24694a') + C(-12, -122, 20, '#5bb47a'));
  const post = (x, y) => R(x - 2.5, y - 128, 5, 128, INK) + R(x - 7, y - 8, 14, 8, INK, 2) + P(`M${x - 11} ${y - 150}h22l-5 22h-12z`, '#fff0c8') + P(`M${x - 14} ${y - 150}l14-13 14 13z`, INK) + R(x - 7, y - 129, 14, 4, INK, 1);
  const van = () => shadow(66, 1, 78) + R(0, -80, 100, 66, '#fff6df', 6) + R(0, -34, 100, 20, '#1f7a52') + P('M100-66h26q8 2 12 14l10 16v22h-48z', '#1f7a52') + P('M107-59h18q6 2 9 12l4 9h-31z', '#cfe9f2') + loaf(24, -42, 1.05) + R(142, -26, 7, 7, '#fff0c8', 2) + [28, 118].map(x => C(x, -11, 14, INK) + C(x, -11, 6, '#cfdad4')).join('');
  const car = (f, f2) => shadow(56, 1, 62) + P('M4-14v-20q4-10 18-11l14-19q4-5 12-5h26q8 0 14 7l14 17q14 2 16 12v19z', f) + P('M4-14v-10h118v10z', f2) + P('M31-46l10-14q2-3 7-3h8v17zM62-63h11q5 0 9 5l9 12H62z', '#cfe9f2') + R(114, -32, 8, 7, '#fff0c8', 2) + [30, 94].map(x => C(x, -11, 13, INK) + C(x, -11, 5, '#cfdad4')).join('');
  const bird = () => L('M-13-2Q-6-10 0 0Q6-10 13-2', '#8e4a2a', 3);
  const cloud = f => P('M10 34a10 10 0 0 1 0-20q14 2 22-4 16-14 34-2 14-8 28 2 12-4 24 6h24a9 9 0 0 1 0 18z', f);
  // one shop of the street: its front on (x, base), w wide, h tall
  const shop = (x, y, w, h, f, f2, a, kind) => R(x, y - h, w, h, f) + R(x + w * .86, y - h, w * .14, h, f2) + (kind === 1 ? P(`M${x - 6} ${y - h}l${w / 2 + 6}-34 ${w / 2 + 6} 34z`, a) + C(x + w / 2, y - h - 12, 6, '#fde9b4') : R(x - 5, y - h - 8, w + 10, 10, a, 2) + (kind === 2 ? R(x + w * .16, y - h - 30, 18, 24, f2) + R(x + w * .16 - 3, y - h - 33, 24, 6, a) : ''))
    + many(3, i => R(x + w * (.12 + i * .27), y - h + 14, w * .16, h * .22, '#fde9b4', 2) + R(x + w * (.12 + i * .27) - 2, y - h + 14 + h * .22, w * .16 + 4, 4, f2)) + R(x + w * .08, y - h * .46, w * .5, h * .34, '#fde9b4', 2) + R(x + w * .08 + w * .24, y - h * .46, 3, h * .34, f2) + R(x + w * .68, y - h * .46, w * .2, h * .46, INK, 2) + R(x + w * .71, y - h * .42, w * .14, h * .2, '#fde9b4', 1) + awning(x, y - h * .56, w, 7, a, '#fff8e6');

  let host, S, W, H, n = 0, held = null, sun = null, io = 0;
  function build() {
    if (!host || !host.isConnected) return; const cw = host.clientWidth, ch = host.clientHeight; if (!cw || !ch) return;
    const tall = ch > cw * 1.12, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    S = tall ? Math.max(cw / 900, .63) : Math.max(ch / 800, cw / 1500, .7); W = cw / S; H = ch / S;
    const two = tall && W < 700, Y = b => H - b, px = v => f1(v * S), at = host.getBoundingClientRect().left;
    let words = 0; host.parentNode.querySelectorAll('h1, .wow-line').forEach(e => { const q = document.createRange(); q.selectNodeContents(e); for (const b of q.getClientRects()) words = Math.max(words, (b.right - at) / S); });
    const last = host.parentNode.querySelector('.wow-copy > :last-child'), foot = last ? (last.getBoundingClientRect().bottom - host.getBoundingClientRect().top) / S : 0; // where the words end
    const plan = two ? (H - foot < 590 ? [['finance', 'marketing'], ['shop', 'bakery']] : [['people', 'marketing'], ['finance', 'outside'], ['shop', 'bakery']]) : tall && H - foot < 700 ? [['finance', 'people', 'marketing'], ['shop', 'bakery', 'outside']] : [['people', 'meeting', 'marketing'], ['finance', 'studio', 'outside'], ['shop', 'bakery', 'bay']], cols = plan[0].length, rows = plan.length;
    const g0 = tall ? (two ? 104 : 116) : 112, gap = 10, lift = two ? 0 : 50, right = tall ? (two ? 14 : 20) : 30;
    const k = tall ? Math.min(two ? .575 : .62, (H - foot - g0 - 98 - gap * (rows + 1)) / (rows * 240)) : Math.min(.68, (W - right - lift - gap * 5 - words - 40) / 1080, (H - g0 - 150) / 735), rw = 360 * k, rh = 240 * k;
    const bw = cols * rw + (cols + 1) * gap + (lift ? lift + gap : 0), bh = rows * rh + (rows + 1) * gap, bx = W - right - bw, by = g0 + bh; // the building: left edge, roof
    const out = []; let open = false;
    const layer = d => { if (open) out.push('</div>'); open = true; out.push(`<div class="hq-l" data-depth="${d}">`); };
    const st = (x, y, w, h, body, cls = '') => out.push(`<svg class="hq-s ${cls}" style="left:${px(x)}px;top:${px(y)}px;width:${px(w)}px;height:${px(h)}px" viewBox="${f1(x)} ${f1(y)} ${f1(w)} ${f1(h)}">${body}</svg>`);
    const both = (x, y, w, h, body, extra = '') => { st(x, y, w, h, body); st(x, y, w, h, night(body) + extra, 'nt'); };
    const mv = (x, y, s, box, body, cls, css = '') => out.push(`<svg class="hq-s ${cls}" style="left:${px(x + box[0] * s)}px;top:${px(y + box[1] * s)}px;width:${px(box[2] * s)}px;height:${px(box[3] * s)}px;transform-origin:${px(-box[0] * s)}px ${px(-box[1] * s)}px;${css}" viewBox="${box.join(' ')}">${body}</svg>`);

    /* the sky, day and evening; the sun and the moon */
    const sx = tall ? (two ? 62 : 104) : Math.min(bx - 6, W * .47), sb = tall ? by - (two ? 60 : 40) : 322, sr = two ? 58 : 78, sink = sb - 90;
    layer(0);
    out.push(`<div class="hq-sky"></div><div class="hq-sky is-night nt"></div>`);
    st(0, 0, W, H * .8, many(46, i => { const x = (i * 197.3) % W, y = (i * 89.7) % (H * .62); return C(f1(x), f1(y), i % 5 ? 1.3 : 2.1, '#fff4d8', i % 3 ? .55 : .9); }), 'nt hq-stars');
    st(sx - 330, Y(sb) - 330, 660, 660, [330, 240, 160].map((q, i) => C(sx, Y(sb), q, '#fff3c4', [.16, .2, .26][i])).join(''), 'dy');
    layer(1);
    if (!tall) [[W * .30, 26, 1.1, '#ffe7b0', 100], [W * .60, 60, 1.3, '#ffdc9c', 130], [W * .84, 24, 1, '#ffe7b0', 90]].forEach(([x, y, s, f, t], i) => mv(x, y, s, [0, 0, 156, 36], cloud(f), 'hq-cloud dy2', `animation-duration:${t}s;animation-delay:${-i * 31}s;--d:${px(90)}px`));
    mv(sx, Y(sb), 1, [-sr - 4, -sr - 4, sr * 2 + 8, sr * 2 + 8], C(0, 0, sr, '#fff6d6'), 'hq-sun', `--fall:${px(sink)}px`);
    mv(sx - (tall ? 0 : 30), Y(sb + (tall ? 26 : 34)), 1, [-44, -44, 88, 88], C(0, 0, 40, '#fff3d0') + C(12, -8, 7, '#e8d6a6', .7) + C(-14, 10, 9, '#e8d6a6', .7) + C(8, 18, 4, '#e8d6a6', .7), 'hq-moon nt');
    const sky = (seed, f, a, b, w0) => { let o = '', x = -40, i = seed; while (x < W + 40) { const w = w0 + (i * 37) % 50, h = a + (i * 61) % b; o += R(f1(x), f1(Y(g0 + h)), w, h + 20, f) + (i % 3 === 0 ? P(`M${f1(x)} ${f1(Y(g0 + h))}l${w / 2}-22 ${w / 2} 22z`, f) : i % 3 === 1 ? R(f1(x + w * .3), f1(Y(g0 + h + 16)), w * .22, 18, f) : '') + many(Math.floor(h / 30), r => many(Math.floor(w / 20), c => (c * 5 + r * 3 + i) % 4 ? '' : R(f1(x + 9 + c * 19), f1(Y(g0 + h - 14 - r * 28)), 8, 13, '#fde9b4', 1))); x += w + (i % 4 ? 0 : 8); i++; } return o; };
    both(-40, Y(g0 + 330), W + 80, 360, sky(2, '#efb257', 80, tall ? 120 : 96, 58), ''); 
    /* the street behind and beside the bakery */
    layer(2);
    both(-40, Y(g0 + 230), W + 80, 250, (() => { let o = '', x = tall ? -60 : -34, i = 0; const T = [['#f3ddb0', '#d8b985', '#1f7a52', 2], ['#e58f6b', '#c26f4e', '#8e3a2c', 1], ['#9cc7b4', '#76a593', '#2f6d9c', 0], ['#f6cf78', '#d9a94c', '#b04a3e', 2], ['#c7a9c9', '#a284a8', '#59489a', 1]]; while (x < W) { const [f, f2, a, kd] = T[i % 5], w = [142, 124, 150, 132, 138][i % 5], h = [134, 112, 126, 140, 110][i % 5]; if (x < bx + 20 || x + w > bx + bw - 10) o += shop(x, Y(g0 - 2), w, h, f, f2, a, kd); x += w + 6; i++; } return o; })());

    /* the bakery */
    layer(3);
    const D = '#14392d', D2 = '#0e2a21', mid = bx + bw / 2, sw = two ? Math.min(330, bw - 96) : 400 * Math.min(1, k / .6), sh = sw * .15, sgx = two ? bx + 80 : mid - sw / 2 + 10;
    const rx = c => bx + gap + c * (rw + gap) + (lift && c > 0 ? lift + gap : 0), ry = r => Y(by) + gap + r * (rh + gap);
    both(bx - 60, Y(by + 130), bw + 120, bh + 150, R(bx + 30, Y(by + 84), 32, 90, '#b5583f') + R(bx + 50, Y(by + 84), 12, 90, '#8f4431') + R(bx + 24, Y(by + 90), 44, 11, D) + (two ? '' : [0, 1, 2].map(i => P(`M${f1(bx + bw - 190 + i * 58)} ${Y(by + 6)}l12-30h46l-12 30z`, '#2f6d9c') + L(`M${f1(bx + bw - 172 + i * 58)} ${Y(by + 21)}h42M${f1(bx + bw - 164 + i * 58)} ${Y(by + 6)}l12-30`, '#a9d0e6', 1.8)).join(''))
      + [.12, .5, .88].map(d => R(f1(sgx + sw * d - 3), Y(by + 32), 6, 34, D)).join('') + R(bx - 12, Y(by + 8), bw + 24, 14, D2, 3) + R(bx, Y(by), bw, bh, D) + R(bx, Y(by), bw, 4, '#3f7a63') + R(bx + bw - 7, Y(by), 7, bh, D2));
    st(bx - 20, Y(by + 120), bw + 40, 120, R(f1(sgx), f1(Y(by + 30 + sh)), f1(sw), f1(sh), D, 6) + R(f1(sgx + 5), f1(Y(by + 25 + sh)), f1(sw - 10), f1(sh - 10), 'none', 4).replace('/>', ' stroke="#e6b23c" stroke-width="2"/>') + G(sgx + sw * .05, Y(by + 30 + sh * .24), sh / 58, loaf(0, 0, 1)) + `<text x="${f1(sgx + sw * .205)}" y="${f1(Y(by + 30 + sh * .3))}" font-size="${f1(sh * .62)}" fill="#fff3cf" font-family="'Source Serif 4',Georgia,serif" font-weight="500" textLength="${f1(sw * .74)}" lengthAdjust="spacingAndGlyphs">Hearth &amp; Grain</text>`);
    let rooms = `<defs><clipPath id="hqc"><rect width="360" height="240"/></clipPath></defs>`; const SEC = { shop: 1, people: 2, marketing: 3, bakery: 4, finance: 5, outside: 6 }, NAME = ['', 'Business activity', 'People in business', 'Marketing', 'Operations', 'Finance', 'External influences'];
    const pos = {}; plan.forEach((row, r) => row.forEach((nm, c) => { pos[nm] = [rx(c), ry(r)]; const g = `<g transform="translate(${f1(rx(c))} ${f1(ry(r))}) scale(${k.toFixed(4)})" clip-path="url(#hqc)">${ROOM[nm]()}<rect class="edge" x="4" y="4" width="352" height="232" fill="none" stroke="#fff" stroke-width="8"/></g>`; rooms += SEC[nm] ? `<a href="#s${SEC[nm]}" tabindex="-1" data-name="${NAME[SEC[nm]]}" data-at="${px(rx(c) + rw / 2)},${px(ry(r) + 14)}">${g}</a>` : g; }));
    if (lift) { const x = bx + gap + rw + gap; rooms += R(f1(x), Y(by) + gap, lift, bh - gap * 2, '#23493d') + R(f1(x + lift / 2 - 1), Y(by) + gap, 2, bh - gap * 2, '#0e2a21') + many(3, i => R(f1(x), ry(i) + rh, lift, gap * .5, '#3f7a63')); }
    st(bx, Y(by), bw, bh, rooms, 'hq-rooms');
    // a piece that moves inside a room, cut off at the room's walls; x and y are the room's own
    const inside = (nm, box, body, cls, css = '', clip = [0, 0, 360, 240]) => { if (!pos[nm]) return; const [a, b] = pos[nm]; out.push(`<div class="hq-clip" style="left:${px(a + clip[0] * k)}px;top:${px(b + clip[1] * k)}px;width:${px(clip[2] * k)}px;height:${px(clip[3] * k)}px">`); mv((box[4] - clip[0]) * k, (box[5] - clip[1]) * k, k, box.slice(0, 4), body, cls, css); out.push('</div>'); };
    inside('bakery', [0, -30, 500, 32, 134 - 138, 160], many(10, i => loaf(i * 46, 0, .8)), 'hq-belt', `--d:${px(46 * 3 * k)}px`, [136, 0, 224, 240]);
    inside('bakery', [0, 0, 76, 42, 42, 88], R(0, 0, 76, 42, '#ffd36b', 3, .55), 'hq-glow');
    inside('marketing', [0, 0, 360, 240, 0, 0], R(0, 0, 360, 240, '#ffffff', 0, .8), 'hq-flash');
    inside('studio', [-6, -6, 12, 12, 300, 44], C(0, 0, 5, '#ff5a42'), 'hq-rec');
    [['shop', 118, 16, '#1f7a52', 0], ['shop', 204, 16, '#1f7a52', 1], ['people', 206, 26, '#b04a3e', 2]].forEach(([r, x, len, f, i]) => inside(r, [-22, 0, 44, 48, x, 0], lamp(0, len, f), 'hq-swing', `animation-delay:${-i * 1.7}s`));
    inside('finance', [-3, -17, 6, 20, 182, 54], R(-1.2, -16, 2.4, 17, RED, 1), 'hq-hand');
    inside('meeting', [-14, -40, 28, 42, 272, 126], L('M-5 0q-7-9 0-18t0-18M6 0q-7-9 0-18t0-18', '#ffffff', 3, .8), 'hq-steam');
    inside('outside', [0, 0, 80, 26, 10, 26], cloud('#ffffff').replace('/>', ' transform="scale(.6)"/>'), 'hq-drift', `--d:${px(200 * k)}px`, [8, 8, 344, 60]);
    if (pos.bay) inside('bay', [-34, -150, 120, 156, 40, 222], walker({ k: 1, t: '#e6b23c', l: '#24433a', hs: 'cap', h: RED, b: [24, -80, 34, -74], a: [-10, -78, 26, -70] }, carton(12, -66, 40, 32)), 'hq-pace', `--d:${px(150 * k)}px`);
    if (lift) { const x = bx + gap + rw + gap; out.push(`<div class="hq-clip" style="left:${px(x)}px;top:${px(Y(by) + gap)}px;width:${px(lift)}px;height:${px(bh - gap * 2)}px">`); mv(lift / 2, bh - gap * 2 - rh * .02, k, [-37, -190, 74, 192], R(-1.5, -900, 3, 720, '#0e2a21') + R(-34, -182, 68, 182, '#ffe9ad', 4) + R(-34, -182, 68, 10, '#c98f22', 4) + R(-34, -8, 68, 8, '#c98f22', 2) + man(0, -8, { s: .98, k: 4, t: '#1f7f78', l: INK, hs: 'bun', b: [26, -92, 22, -112], a: [-22, -76, -16, -54] }) + R(-34, -172, 5, 164, '#c98f22') + R(29, -172, 5, 164, '#c98f22'), 'hq-lift', `--f:${px(-(rh + gap))}px;--f2:${px(-(rh + gap) * (rows - 1))}px`); out.push('</div>'); }
    [0, 1, 2].forEach(i => mv(bx + 46, Y(by + 96), 1, [-16, -30, 70, 42], P('M4 8Q-6-4 6-10q0-14 14-12Q28-32 40-22q14-2 14 10 8 6 2 16 0 6-8 6H14Q4 10 4 8z', '#fff3da'), 'hq-puff', `animation-delay:${-i * 3}s;--d:${px(64)}px;--u:${px(-52)}px`));

    /* the street in front */
    layer(4);
    const lamps = tall ? (two ? [96] : [118]) : [Math.min(bx - 44, words + 6), bx - 330].filter(x => x > 60).concat(W > 1600 ? [] : []);
    both(-40, Y(g0 + 190), W + 80, g0 + 200, R(-40, Y(g0), W + 80, 34, '#f0d49a') + R(-40, Y(g0), W + 80, 4, '#fff1cc') + many(Math.ceil((W + 80) / 60), i => R(-40 + i * 60, Y(g0 - 5), 2, 24, '#d9b877')) + R(-40, Y(g0 - 30), W + 80, 7, '#c79a56') + R(-40, Y(g0 - 37), W + 80, g0, '#7d6a5e') + R(-40, Y(g0 - 37), W + 80, 4, '#66564c') + many(Math.ceil((W + 80) / 96), i => R(-20 + i * 96, Y(g0 - 74), 46, 5, '#f3e2bd', 2))
      + (tall ? '' : tree(bx - 128, Y(g0 - 14), .86) + tree(bx - 420, Y(g0 - 14), .74) + (bx > 800 ? tree(bx - 640, Y(g0 - 14), .9) : '')) + (two ? '' : tree(W - 2, Y(g0 - 14), .8)) + lamps.map(x => post(x, Y(g0 - 18))).join(''),
      lamps.map(x => P(`M${x - 9} ${Y(g0 + 104)}h18l56 122h-130z`, 'url(#hqLamp)') + `<ellipse cx="${x}" cy="${Y(g0 - 18)}" rx="70" ry="8" fill="#ffd37a" opacity=".3"/>`).join('') + P(`M${bx + gap} ${Y(g0)}h${rw}l30 26h${-rw - 60}z`, '#ffd37a', .28) + `<defs><linearGradient id="hqLamp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe3a0" stop-opacity=".55"/><stop offset="1" stop-color="#ffe3a0" stop-opacity="0"/></linearGradient></defs>`);
    const folk = [[{ k: 1, t: '#7c4a92', l: '#2b3a55', hs: 'long', h: '#3a2116', b: [22, -76, 26, -52] }, P('M16-52H36L39-20H13Z', '#fff3cf') + L('M20-52c0-11 12-11 12 0', '#8e5a2e', 2.4), 1, 62, -20], [{ k: 4, t: '#cf4a34', l: '#24433a', hs: 'cap', h: '#1f7a52', b: [22, -80, 30, -66] }, '', -1, 74, -46], [{ k: 0, t: '#2f6d9c', l: '#5a2f1a', hs: 'short', h: '#6b3a1e', b: [22, -76, 20, -54] }, '', 1, 86, -70], [{ k: 2, t: '#e6b23c', l: '#2f6d9c', hs: 'bun', b: [22, -76, 20, -54] }, '', -1, 68, -8]];
    folk.slice(0, tall ? 3 : 4).forEach(([o, bag, dir, t, d], i) => mv(0, Y(g0 - 22 - (i % 2) * 5), .62, [-34, -162, 80, 166], walker(o, bag), 'hq-walk dim', `--a:${px(dir > 0 ? -60 : W + 60)}px;--b:${px(dir > 0 ? W + 60 : -60)}px;--f:${dir};--at:${px(W * [.36, .27, .83, .6][i])}px;animation-duration:${t}s;animation-delay:${d}s`));
    layer(5);
    [[van(), 1, 74, 30, -11, 156, 1.02], [car('#cf4a34', '#a33524'), -1, 50, 26, -4, 124, .94], [car('#3f86b0', '#2c6488'), 1, 88, 38, -31, 124, .9]].forEach(([b, dir, y, t, d, w, s], i) => mv(0, Y(g0 - y), s, [-6, -92, w + 6, 100], b, 'hq-drive dim', `--a:${px(dir > 0 ? -190 : W + 190)}px;--b:${px(dir > 0 ? W + 190 : -190)}px;--f:${dir};--at:${px(W * [.42, .72, .16][i])}px;animation-duration:${t}s;animation-delay:${d}s;transform-origin:50% 50%`));
    if (open) out.push('</div>');
    host.innerHTML = out.join('') + '<b class="hq-tip"></b>';
    sun = { el: host.querySelector('.hq-sun'), moon: host.querySelector('.hq-moon'), fall: sink };
    const go = host.parentNode.querySelector('.wow-go'); if (go) go.style.maxWidth = tall ? '' : Math.max(240, (bx - 34) * S + at - go.getBoundingClientRect().left) + 'px';
    set(n, true); if (window.WOW) WOW.find();
  }

  /* the sun: pull it down for the evening, up for the day; a tap does it too. The moon answers a tap as well */
  function set(v, now) { n = Math.max(0, Math.min(1, v)); host.classList.toggle('is-held', !!now); host.style.setProperty('--n', n.toFixed(3)); host.parentNode.classList.toggle('is-night', n > .5); if (now === true && held === null) requestAnimationFrame(() => host.classList.remove('is-held')); }
  function wire() {
    let y0 = 0, n0 = 0, moved = 0;
    host.addEventListener('pointerdown', e => { const t = e.target.closest('.hq-sun, .hq-moon'); if (!t) return; held = e.pointerId; y0 = e.clientY; n0 = n; moved = 0; t.setPointerCapture(held); e.preventDefault(); });
    host.addEventListener('pointermove', e => { if (e.pointerId !== held) return; const d = (e.clientY - y0) / S / sun.fall; moved = Math.max(moved, Math.abs(e.clientY - y0)); if (moved > 5) set(n0 + d, 1); });
    const up = e => { if (e.pointerId !== held) return; held = null; host.classList.remove('is-held'); set(moved > 5 ? (n > .5 ? 1 : 0) === n0 && Math.abs(n - n0) > .18 ? 1 - n0 : n > .5 ? 1 : 0 : 1 - n0); };
    host.addEventListener('pointerup', up); host.addEventListener('pointercancel', up);
    const tip = e => { const a = e.target.closest && e.target.closest('a[data-name]'), b = host.querySelector('.hq-tip'); if (!b) return; b.classList.toggle('is-on', !!a); if (!a) return; const [x, y] = a.dataset.at.split(','); b.textContent = a.dataset.name; b.style.left = x + 'px'; b.style.top = y + 'px'; };
    host.addEventListener('pointerover', e => { if (e.pointerType === 'mouse') tip(e); }); host.addEventListener('pointerleave', tip);
  }
  let ro = null, t = 0;
  window.BizHQ = { mount(el) { host = el; held = null; wire(); build(); if (ro) ro.disconnect(); ro = new ResizeObserver(() => { clearTimeout(t); t = setTimeout(build, 120); }); ro.observe(el); if (document.fonts) document.fonts.ready.then(build); } };
})();
