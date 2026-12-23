/* EcBiz Business: the pictures in the page headers and on the cards. Plain SVG text drawn in code: no files, nothing moves.
   BizArt.pic(name)   a lesson's picture (l1-1 to l6-4), a section's (s1 to s6), or a page's (see OBJ), as one <span class="qa">
   BizArt.forHash(h)  the picture that belongs to an address
   At the end, every page header the other scripts draw (tools, diagnostic, info, flashcards) gets its picture. */
(function () {
  'use strict';
  const R = (x, y, w, h, f, r, o) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"${r ? ` rx="${r}"` : ''}${o ? ` opacity="${o}"` : ''}/>`;
  const P = (d, f, o) => `<path d="${d}" fill="${f}"${o ? ` opacity="${o}"` : ''}/>`;
  const C = (x, y, r, f, o) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${o ? ` opacity="${o}"` : ''}/>`;
  const E = (x, y, a, b, f, o) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}"${o ? ` opacity="${o}"` : ''}/>`;
  const L = (d, s, w, o) => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${o ? ` opacity="${o}"` : ''}/>`;
  const G = (x, y, s, inner, flip) => `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">${inner}</g>`;
  const loaf = (x, y, s) => G(x, y, s || 1, P('M0 0V-13C-5-17-3-26 6-26H40C49-26 51-17 46-13V0Z', CRUST) + P('M3-15C0-19 1-24 7-24H39C46-24 47-18 43-15Z', '#dfa053') + L('M12-23l5 7M22-23l5 7M32-23l5 7', '#f6d9a4', 2.4) + R(38, -13, 8, 13, '#000', 0, .13));
  const shadow = (x, y, w) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="4" fill="#000" opacity=".14" stroke="none"/>`;
  const coins = (x, y, n, w) => { let o = ''; w = w || 14; for (let i = 0; i < n; i++) { const yy = y - i * 6; o += R(x - w, yy - 6, w * 2, 6, i % 2 ? '#e0a92e' : '#f0c04a', 2) + R(x + w * .35, yy - 6, w * .65, 6, '#000', 2, .12); } return o + R(x - w, y - n * 6 - 2, w * 2, 3, '#ffe08a', 1.5); };
  const be = w => L(`M4 3V${w}H${w * 1.6}`, INK, 2) + L(`M4 ${w * .7}H${w * 1.5}`, '#8ba79a', 2) + L(`M4 ${w * .7}L${w * 1.5} ${w * .3}`, RED, 3) + L(`M4 ${w}L${w * 1.4} 4`, '#1f7a52', 3) + C(w * .84, w * .47, 4, GOLD);
  const awning = (x, y, w, n, a, b) => { let o = '', s = w / n; for (let i = 0; i < n; i++) o += P(`M${x + i * s} ${y}h${s}v22a${s / 2} ${s / 2} 0 0 1-${s} 0z`, i % 2 ? b || CREAM : a || RED); return o + R(x, y, w, 7, '#000', 0, .14); };
  const shopfront = (x, y, s, f) => G(x, y, s, R(0, -40, 50, 40, CREAM) + R(5, -20, 14, 20, INK) + R(24, -22, 21, 14, '#a9d0e6') + awning(-3, -46, 56, 5, f || RED) + shadow(25, 1, 28));
  const factory = (x, y, s, f) => G(x, y, s, R(44, -58, 9, 30, WOOD2) + P('M0 0V-34L16-46V-34L32-46V-34L56-34V0Z', f || '#b5583f') + [6, 22, 38].map(d => R(d, -22, 10, 10, '#ffe08a')).join('') + R(46, -34, 10, 34, '#000', 0, .13));
  const T = (x, y, s, f, t, w, a) => `<text stroke="none" x="${x}" y="${y}" font-size="${s}" fill="${f}" font-family="Jost,sans-serif" font-weight="${w || 600}"${a ? ` text-anchor="${a}"` : ''}>${t}</text>`;
  const INK = '#16302a', LINE = '#54746a', GREEN = '#2f8a5c', WOOD = '#b77a43', WOOD2 = '#8e5a2e', CREAM = '#fff8e6', GOLD = '#e6b23c', CRUST = '#bd7430', RED = '#cf4a34', BLUE = '#8fc9d8', GREY = '#9db3a6';
  const SK = ['#f2c7a2', '#d99a6c', '#8d5a3b'];
  const lines = (x, y, w, n, g) => Array.from({ length: n }, (_, i) => `<rect x="${x}" y="${y + i * (g || 10)}" width="${i % 3 === 2 ? w * .6 : w}" height="4" rx="2" fill="${GREY}" stroke="none"/>`).join('');
  const sheet = (x, y, w, h, f) => R(x, y, w, h, f || '#fff', 4);
  const tick = (x, y, s, c) => L(`M${x} ${y}l${5 * s} ${6 * s} ${9 * s}-${12 * s}`, c || GREEN, 3.4 * s);
  const face = (x, y, s, skin, top) => G(x, y, s, P('M-19 34C-19 8 19 8 19 34Z', top) + C(0, 0, 12, skin) + P('M-12-1C-13-15 13-15 12-1 6-8-6-8-12-1Z', INK));
  const clock = (x, y, r) => C(x, y, r, '#fff') + L(`M${x} ${y - r * .62}V${y}L${x + r * .42} ${y + r * .26}`, INK, 3.4) + [0, 90, 180, 270].map(a => `<rect x="${x - 1}" y="${y - r + 3}" width="2" height="4" fill="${INK}" stroke="none" transform="rotate(${a} ${x} ${y})"/>`).join('');
  const pen = (x, y, s) => G(x, y, s, P('M0 0L6-15 40-49 50-39 16-5Z', GOLD) + P('M0 0L6-15 16-5Z', CREAM) + P('M34-43L40-49 50-39 44-33Z', RED));
  const screen = (x, y, w, h, inner) => R(x + w / 2 - 7, y + h, 14, 12, GREY) + R(x + w / 2 - 24, y + h + 11, 48, 5, LINE, 2.5) + R(x, y, w, h, INK, 7) + R(x + 6, y + 6, w - 12, h - 12, '#f4fbf6', 3) + inner;

  const TH = {
    'l1-1': () => L('M34 58h12M72 58h8', LINE, 4) + P('M4 72c4-26 8-40 10-44 4 6 8 20 10 44z', '#ffd873') + L('M14 72V30M8 50l6 6 6-6M8 40l6 6 6-6', '#c98f22', 2.4) + P('M48 74V46h20v28z', CREAM) + R(48, 40, 20, 8, '#d9b77a', 2) + L('M58 54v12M54 60h8', '#c98f22', 2.4) + G(82, 74, .72, loaf(0, 0, 1)) + coins(98, 48, 3, 8),
    'l1-2': () => shopfront(6, 78, .55) + shopfront(38, 78, .8, '#2f6d9c') + G(82, 78, .68, R(0, -86, 48, 86, CREAM) + [0, 1, 2].map(i => [0, 1].map(j => R(6 + j * 20, -78 + i * 22, 15, 14, '#a9d0e6')).join('')).join('') + R(34, -86, 14, 86, '#000', 0, .1)) + L('M10 34L44 24 74 8', GOLD, 4) + P('M80 4l-13 1 8 10z', GOLD),
    'l1-3': () => L('M60 4V14', LINE, 3) + R(14, 14, 92, 30, CREAM, 4) + T(60, 35, 18, INK, 'Ltd', 600, 'middle') + [28, 60, 92].map((x, i) => C(x, 58, 8, SK[[0, 2, 1][i]]) + P(`M${x - 13} 88c0-26 26-26 26 0z`, [RED, GOLD, '#8fc9d8'][i])).join(''),
    'l1-4': () => C(54, 48, 36, CREAM) + C(54, 48, 26, RED) + C(54, 48, 16, CREAM) + C(54, 48, 7, RED) + L('M54 48L104 10', INK, 5) + P('M98 6l12-2-2 12-8 4z', GOLD),
    'l2-1': () => R(24, 6, 60, 78, CREAM, 4) + C(42, 28, 9, SK[1]) + P('M29 46c0-16 26-16 26 0z', '#2f6d9c') + R(60, 20, 18, 4, '#9db3a6') + R(60, 29, 14, 4, '#9db3a6') + [54, 63, 72].map(y => R(32, y, 44, 4, '#9db3a6')).join('') + C(90, 66, 16, '#1f7a52') + L('M82 66l6 6 10-12', '#fff', 4.6),
    'l2-2': () => L('M60 28V44M22 60V44H98V60M60 44V60', LINE, 3.4) + R(42, 8, 36, 22, GOLD, 4) + [6, 44, 82].map((x, i) => R(x, 58, 32, 22, [CREAM, '#8fc9d8', '#f0b49c'][i], 4)).join(''),
    'l2-3': () => P('M8 10H70C76 10 78 14 78 18V42C78 48 74 50 70 50H34L20 64V50H14C10 50 8 46 8 42Z', CREAM) + R(20, 22, 44, 5, '#9db3a6', 2) + R(20, 33, 30, 5, '#9db3a6', 2) + P('M54 58H104C110 58 112 62 112 66V78C112 82 108 84 104 84H62C56 84 54 80 54 76Z', GOLD) + R(64, 68, 36, 5, '#8c5f12', 2),
    'l2-4': () => [['#8fc9d8', 100, 72], ['#8cc79a', 80, 57], [CREAM, 60, 42], ['#f0b49c', 40, 27]].map(b => R(60 - b[1] / 2, b[2], b[1], 13, b[0], 2)).join('') + P('M60 2L74 25H46Z', GOLD),
    'l3-1': () => C(46, 48, 34, CREAM) + P('M46 48V14A34 34 0 0 1 78 60Z', GOLD) + P('M46 48L78 60A34 34 0 0 1 46 82Z', RED) + [94, 108].map((x, i) => C(x, 38 + i * 10, 7, SK[i * 2]) + P(`M${x - 10} ${68 + i * 10}c0-24 20-24 20 0z`, ['#8fc9d8', '#fff'][i])).join(''),
    'l3-2': () => R(16, 6, 56, 76, CREAM, 3) + [20, 38, 56].map((y, i) => R(24, y, 10, 10, i === 1 ? '#cfdad4' : '#1f7a52', 2) + R(40, y + 3, 24, 4, '#9db3a6')).join('') + `<circle cx="80" cy="46" r="18" fill="#cfe9f2" stroke="${INK}" stroke-width="6"/>` + L('M93 60L110 80', GOLD, 8),
    'l3-3': () => R(8, 8, 48, 34, CREAM, 4) + G(12, 38, .85, loaf(0, 0, 1)) + R(62, 8, 48, 34, GOLD, 4) + T(86, 33, 20, INK, '£', 600, 'middle') + R(8, 48, 48, 34, '#8fc9d8', 4) + G(18, 80, .55, shopfront(0, 0, 1)) + R(62, 48, 48, 34, '#f0b49c', 4) + P('M70 62l24-9v26l-24-9z', RED) + R(94, 60, 8, 10, INK, 2),
    'l3-4': () => C(50, 46, 34, '#8fc9d8') + P('M26 28c10-10 20-6 22 4s-12 8-14 18-10-2-12-10zM52 48c12-6 24 0 20 12S56 74 54 66s-8-10-2-18zM58 16c8 0 14 6 18 12-8 4-20 0-18-12z', '#1f7a52') + G(84, 84, .9, L('M0 0V-62', WOOD2, 4) + P('M2-62H34L26-50 34-38H2Z', RED)),
    'l4-1': () => R(6, 56, 108, 14, INK, 7) + R(6, 56, 108, 4, '#9aa9a2', 2) + [18, 42, 66, 90].map(x => C(x + 6, 64, 4, '#cfdad4')).join('') + [12, 46, 80].map(x => G(x, 56, .66, loaf(0, 0, 1))).join('') + [20, 90].map(x => R(x, 70, 7, 16, '#4d625a')).join('') + L('M20 24h58', GREEN, 4) + P('M92 24L78 16V32Z', GREEN),
    'l4-2': () => L('M30 82V60L56 36 86 46', '#cfdad4', 11) + C(30, 60, 8, GOLD) + C(56, 36, 8, GOLD) + L('M86 46l10 6-4 12M86 46l-4 12 6 6', LINE, 4.6) + R(12, 76, 38, 10, INK, 3) + P('M92 30C78 22 82 6 100 4 104 20 102 28 92 30Z', '#7fce97') + L('M92 30L98 12', '#1f7a52', 2),
    'l4-3': () => R(6, 4, 108, 82, CREAM, 4) + G(14, 7, .9, be(66)),
    'l4-4': () => P('M40 6C18 6 12 22 12 32 12 52 40 74 40 74S68 52 68 32C68 22 62 6 40 6Z', RED) + C(40, 32, 13, CREAM) + G(74, 80, .9, C(18, -26, 18, GOLD) + C(18, -26, 13, '#fff3cf') + L('M11-26l5 6 9-11', '#1f7a52', 4) + P('M8-12L4 8 16 1ZM28-12L32 8 20 1Z', GOLD)),
    'l5-1': () => P('M6 36L42 12 78 36Z', CREAM) + [14, 32, 50, 66].map(x => R(x, 38, 8, 32, CREAM)).join('') + R(4, 70, 76, 9, CREAM) + coins(98, 80, 8, 13) + C(42, 27, 4, INK),
    'l5-2': () => P('M20 12h24v26h14L32 62 6 38h14z', '#8fe0b0') + P('M76 80h24V54h14L88 30 62 54h14z', '#ffb49c') + C(60, 74, 11, GOLD) + T(60, 80, 16, '#7a5310', '£', 600, 'middle') + C(60, 16, 11, GOLD) + T(60, 22, 16, '#7a5310', '£', 600, 'middle'),
    'l5-3': () => R(20, 4, 80, 82, CREAM, 3) + [[14, 50, INK], [25, 44, RED], [41, 48, INK], [52, 40, RED]].map(r => R(28, r[0], r[1] * .62, 5, '#9db3a6', 1) + R(80, r[0], 12, 5, r[2], 1)).join('') + L('M28 36h64M28 64h64', INK, 2) + R(28, 69, 34, 8, '#1f7a52', 1) + R(76, 69, 16, 8, '#1f7a52', 1),
    'l5-4': () => L('M60 78V18M20 26H100', GOLD, 6) + C(60, 16, 6, GOLD) + L('M20 26L6 52M20 26L34 52M100 26L86 52M100 26L114 52', LINE, 2) + P('M2 52H38C36 66 4 66 2 52ZM82 52H118C116 66 84 66 82 52Z', CREAM) + R(38, 76, 44, 8, GOLD, 3) + R(11, 38, 18, 14, '#8fc9d8', 1) + coins(100, 52, 2, 9),
    'l6-1': () => L('M6 60C22 60 22 20 40 20S58 64 76 64 94 26 112 26', GOLD, 6) + L('M6 82H114M6 82V8', LINE, 3) + C(40, 20, 6, '#8fe0b0') + C(76, 64, 6, '#ffb49c'),
    'l6-2': () => C(60, 46, 36, '#8fc9d8') + L('M24 46H96M60 10V82M60 10C38 28 38 64 60 82M60 10C82 28 82 64 60 82', '#fff', 2.4) + G(4, 90, .72, P('M0-20H80L70 0H10Z', RED) + [[8, GOLD], [30, CREAM], [52, '#1f7a52']].map(c => R(c[0], -34, 20, 14, c[1])).join('')),
    'l6-3': () => P('M20 78C6 40 40 8 104 10 108 60 70 92 20 78Z', '#7fce97') + P('M20 78C44 84 104 70 104 10 90 50 60 66 20 78Z', '#1f7a52', .5) + L('M12 86C34 62 56 46 84 30M44 60l-6-22M60 48l24 4', '#fff', 3.4),
    'l6-4': () => R(56, 44, 7, 42, WOOD) + R(24, 6, 72, 44, CREAM, 4) + P('M60 42C36 26 46 12 60 21 74 12 84 26 60 42Z', RED) + [[24, 2], [98, 1]].map(p => C(p[0], 62, 8, SK[p[1]]) + P(`M${p[0] - 13} 90c0-26 26-26 26 0z`, p[1] === 1 ? '#8fc9d8' : GOLD)).join('')
  };

  /* ---------- a drawing for each section and page, 160 x 120 ---------- */
  const OBJ = {
    s1: () => shadow(80, 110, 66) + R(24, 40, 112, 68, CREAM) + R(36, 64, 26, 44, GREEN, 2) + C(56, 87, 2.4, GOLD) + R(74, 62, 52, 30, BLUE, 2) + G(80, 91, .82, loaf(0, 0, 1)) + awning(18, 24, 124, 7, RED) + R(52, 6, 56, 18, GOLD, 4) + T(80, 20, 13, INK, 'OPEN', 600, 'middle'),
    s2: () => shadow(80, 112, 66) + face(38, 58, 1.35, SK[0], GREEN) + face(122, 58, 1.35, SK[1], BLUE) + face(80, 46, 1.7, SK[2], GOLD),
    s3: () => P('M30 46L104 14V98L30 68Z', RED) + R(16, 42, 18, 30, CREAM, 5) + P('M44 74L52 104H68L62 81Z', INK) + P('M104 10C116 24 116 88 104 102Z', GOLD) + L('M124 34l16-10M128 56h20M124 78l16 10', LINE, 5),
    s4: () => shadow(80, 114, 70) + G(14, 74, 1.12, factory(0, 0, 1)) + R(8, 80, 144, 16, INK, 8) + [26, 53, 80, 107, 134].map(x => C(x, 88, 4.6, GREY)).join('') + [84, 118].map(x => G(x, 80, .74, loaf(0, 0, 1))).join('') + R(24, 96, 8, 16, LINE) + R(128, 96, 8, 16, LINE),
    s5: () => shadow(80, 112, 70) + R(18, 14, 56, 94, '#fff', 7) + R(26, 22, 40, 18, '#bfe0cb', 3) + T(62, 36, 14, INK, '£250', 600, 'end') + [0, 1, 2, 3].map(r => [0, 1, 2].map(c => R(26 + c * 14, 48 + r * 14, 11, 10, c === 2 ? GOLD : CREAM, 2)).join('')).join('') + coins(98, 108, 7, 14) + coins(130, 108, 12, 14),
    s6: () => C(84, 52, 44, BLUE) + `<g fill="none" stroke="#fff" stroke-width="2.4"><path d="M41 52H127M84 9V95M84 9C58 30 58 74 84 95M84 9C110 30 110 74 84 95"/></g>` + P('M8 92H104L92 114H22Z', RED) + [[18, GOLD], [42, CREAM], [66, GREEN]].map(c => R(c[0], 74, 22, 18, c[1])).join('') + L('M4 116q8-5 16 0t16 0 16 0 16 0 16 0 16 0', '#2f6d9c', 3),
    practice: () => sheet(20, 10, 66, 92) + R(30, 20, 24, 14, GREEN, 3) + T(42, 31, 11, '#fff', 'P1', 600, 'middle') + lines(30, 44, 46, 5) + sheet(64, 20, 66, 92, CREAM) + R(74, 30, 24, 14, RED, 3) + T(86, 41, 11, '#fff', 'P2', 600, 'middle') + lines(74, 54, 46, 5) + pen(98, 112, 1.12),
    mocks: () => sheet(22, 10, 72, 100) + R(22, 10, 72, 18, GREEN, 4) + lines(32, 40, 52, 6) + clock(112, 68, 32) + R(107, 24, 10, 10, GOLD, 2),
    models: () => screen(16, 6, 128, 84, L('M34 22V76H132', INK, 2.6) + L('M34 60H128', GREY, 2.6) + L('M34 60L128 34', RED, 4) + L('M34 76L122 18', GREEN, 4) + C(82, 46.6, 5, GOLD)),
    films: () => screen(16, 6, 128, 84, C(80, 48, 24, GOLD) + P('M73 36V60L93 48Z', INK) + `<rect x="30" y="77" width="100" height="4" rx="2" fill="${GREY}" stroke="none"/><rect x="30" y="77" width="38" height="4" rx="2" fill="${RED}" stroke="none"/>`),
    terms: () => P('M80 28C60 14 34 14 18 20V98C34 92 60 92 80 106 100 92 126 92 142 98V20C126 14 100 14 80 28Z', '#fff') + L('M80 28V106', INK, 2) + lines(30, 36, 36, 5, 11) + R(94, 32, 34, 12, GOLD, 3) + lines(94, 54, 34, 4, 11),
    flashcards: () => `<g transform="rotate(-13 50 110)">${R(28, 20, 56, 80, GREEN, 8)}</g><g transform="rotate(13 110 110)">${R(76, 20, 56, 80, RED, 8)}</g>` + R(50, 12, 60, 88, '#fff', 8) + C(80, 48, 18, GOLD) + T(80, 56, 22, INK, '£', 600, 'middle') + lines(64, 78, 32, 2, 9),
    quiz: () => sheet(24, 8, 112, 104) + [['A', '#fff'], ['B', '#d5efdf'], ['C', '#fff']].map((o, i) => R(36, 20 + i * 28, 88, 22, o[1], 11) + C(48, 31 + i * 28, 7, i === 1 ? GREEN : CREAM) + T(48, 35 + i * 28, 10, i === 1 ? '#fff' : INK, o[0], 600, 'middle') + `<rect x="62" y="${29 + i * 28}" width="${[42, 34, 46][i]}" height="4" rx="2" fill="${GREY}" stroke="none"/>`).join('') + tick(102, 60, 1.2),
    tools: () => shadow(80, 112, 60) + L('M58 42V30C58 24 62 20 68 20H92C98 20 102 24 102 30V42', INK, 6) + R(18, 42, 124, 68, RED, 8) + R(18, 60, 124, 8, INK) + R(68, 52, 24, 24, GOLD, 4) + R(28, 76, 30, 22, CREAM, 3) + lines(34, 82, 18, 2, 7) + R(102, 76, 30, 22, CREAM, 3) + tick(110, 88, .9),
    progress: () => shadow(80, 112, 66) + [[18, 30, BLUE], [42, 50, GOLD], [66, 74, GREEN]].map(b => R(b[0], 110 - b[1], 18, b[1], b[2], 3)).join('') + P('M100 22H140V44C140 60 130 68 120 68S100 60 100 44Z', GOLD) + L('M100 28C86 28 88 52 103 52M140 28C154 28 152 52 137 52', GOLD, 5) + R(115, 68, 10, 20, GOLD) + R(102, 88, 36, 12, INK, 3) + R(98, 98, 44, 12, WOOD, 3),
    checklist: () => R(32, 14, 96, 98, WOOD, 7) + sheet(40, 24, 80, 80) + R(60, 6, 40, 18, GOLD, 5) + [0, 1, 2].map(i => R(50, 38 + i * 22, 14, 14, i < 2 ? '#d5efdf' : '#fff', 3) + (i < 2 ? tick(53, 45 + i * 22, .75) : '') + `<rect x="72" y="${43 + i * 22}" width="${[38, 30, 36][i]}" height="4" rx="2" fill="${GREY}" stroke="none"/>`).join(''),
    review: () => sheet(20, 10, 74, 98) + lines(32, 24, 50, 3) + L('M34 62l12 12M46 62L34 74', RED, 4.4) + `<rect x="54" y="66" width="28" height="4" rx="2" fill="${GREY}" stroke="none"/>` + tick(33, 90, 1.1) + `<rect x="54" y="88" width="28" height="4" rx="2" fill="${GREY}" stroke="none"/>` + L('M138 60A24 24 0 1 1 128 42', GREEN, 6) + P('M122 30L142 40 124 54Z', GREEN),
    achievements: () => P('M52 6H76L88 48 66 56ZM108 6H84L72 48 94 56Z', RED) + C(80, 76, 34, GOLD) + C(80, 76, 24, CREAM) + P('M80 58L85.5 70 98.5 71.5 89 80.5 91.5 93.5 80 87 68.5 93.5 71 80.5 61.5 71.5 74.5 70Z', GOLD),
    marker: () => screen(16, 6, 128, 84, sheet(32, 20, 46, 56) + lines(40, 30, 30, 4, 11) + C(106, 48, 22, GREEN) + tick(96, 48, 1.35, '#fff')),
    papers: () => shadow(80, 112, 66) + sheet(36, 8, 72, 60) + lines(46, 20, 50, 3) + sheet(50, 20, 72, 60, CREAM) + lines(60, 32, 50, 2) + R(18, 52, 124, 58, '#d19a5b', 4) + R(18, 52, 124, 12, WOOD, 4) + R(58, 74, 44, 20, CREAM, 3) + `<rect x="66" y="82" width="28" height="4" rx="2" fill="${GREY}" stroke="none"/>`,
    compare: () => L('M80 104V20M30 30H130', GOLD, 7) + C(80, 18, 7, GOLD) + L('M30 30L12 66M30 30L48 66M130 30L112 66M130 30L148 66', LINE, 2.4) + P('M6 66H54C50 86 10 86 6 66ZM106 66H154C150 86 110 86 106 66Z', '#fff') + R(52, 102, 56, 10, GOLD, 4) + T(30, 60, 24, GREEN, '+', 600, 'middle') + T(130, 60, 24, RED, '−', 600, 'middle'),
    sheets: () => sheet(56, 8, 74, 96, CREAM) + sheet(30, 16, 74, 96) + R(40, 26, 54, 12, GREEN, 3) + [0, 1].map(r => [0, 1].map(c => R(40 + c * 29, 46 + r * 26, 25, 21, [[BLUE, GOLD], ['#f0b49c', '#bfe0cb']][r][c], 3)).join('')).join('') + lines(40, 100, 54, 1),
    formulas: () => R(14, 12, 132, 86, WOOD, 6) + R(21, 19, 118, 72, '#1f5342', 3) + T(80, 50, 19, '#fff', 'TR = P × Q', 500, 'middle') + T(80, 76, 15, '#ffe7a6', 'TR − TC = profit', 500, 'middle') + R(96, 95, 30, 6, CREAM, 2),
    boss: () => shadow(80, 112, 44) + P('M36 44L48 88H112L124 44 100 64 80 28 60 64Z', GOLD) + [[36, 40], [80, 24], [124, 40]].map(p => C(p[0], p[1], 7, RED)).join('') + R(46, 88, 68, 16, GOLD, 4) + [62, 80, 98].map(x => C(x, 96, 4, BLUE)).join(''),
    focus: () => L('M34 74V60C34 32 54 14 80 14S126 32 126 60V74', INK, 8) + R(20, 62, 28, 44, GREEN, 10) + R(112, 62, 28, 44, GREEN, 10) + clock(80, 78, 26),
    themes: () => P('M80 12C38 12 16 38 16 64 16 92 40 110 70 110 88 110 80 92 90 86 102 78 144 92 144 60 144 32 116 12 80 12Z', CREAM) + [[46, 58, RED], [64, 34, GOLD], [96, 32, GREEN], [122, 54, '#2f6d9c'], [52, 84, '#8a6ee6']].map(c => C(c[0], c[1], 9, c[2])).join(''),
    diagnostic: () => shadow(80, 114, 40) + R(75, 8, 10, 106, WOOD) + P('M40 18H122L138 31 122 44H40Z', GREEN) + T(84, 36, 13, '#fff', 'Marketing', 500, 'middle') + P('M120 52H42L26 65 42 78H120Z', GOLD) + T(80, 70, 13, INK, 'Finance', 500, 'middle'),
    info: () => R(24, 14, 112, 74, '#fff', 12) + P('M50 86V108L74 87Z', '#fff') + C(80, 34, 6, GREEN) + R(75, 46, 10, 30, GREEN, 4),
    export: () => L('M80 12V66', GREEN, 10) + P('M56 58H104L80 86Z', GREEN) + P('M18 72V104C18 108 21 110 24 110H136C139 110 142 108 142 104V72H126V94H34V72Z', CREAM)
  };
  Object.assign(OBJ, { video: OBJ.films, record: OBJ.progress, drill: OBJ.quiz, pastpapers: OBJ.papers, help: OBJ.info, sources: OBJ.papers, about: OBJ.info });

  const wrap = (box, inner) => `<span class="qa" aria-hidden="true"><svg viewBox="${box}" focusable="false"><g stroke="${INK}" stroke-width="1.7" stroke-linejoin="round">${inner}</g></svg></span>`;
  const pic = name => TH[name] ? wrap('-3 -2 126 96', TH[name]()) : OBJ[name] ? wrap('0 0 160 120', OBJ[name]()) : '';
  const row = names => `<span class="qa is-row" aria-hidden="true">${names.map(n => pic(n).replace(' class="qa" aria-hidden="true"', '')).join('')}</span>`;
  const ALIAS = { 'ai-marker': 'marker', archive: 'papers', 'chapter-sheets': 'sheets', 'boss-battle': 'boss', 'study-space': 'focus', dashboard: 'progress', mistakes: 'review' };
  function forHash(h) {
    const k = String(h || '').replace(/^#/, ''), m = /^(?:tool|info)\/(?:open=)?([a-z0-9-]+)/.exec(k), n = m ? ALIAS[m[1]] || m[1] : k.split('/')[0];
    return pic(OBJ[n] || TH[n] ? n : 'tools');
  }
  window.BizArt = { pic, row, forHash, names: Object.keys(OBJ) };

  /* the headers drawn by the other scripts */
  const view = document.getElementById('view'); if (!view || !window.MutationObserver) return;
  const dress = () => view.querySelectorAll('.page-head:not(.has-qa), .bt-head:not(.has-qa)').forEach(h => {
    let at = ''; try { at = decodeURIComponent(location.hash.slice(1)); } catch (e) { }
    h.classList.add('page-head', 'has-qa'); if (window.BizRooms) h.classList.add('has-band'); h.insertAdjacentHTML('afterbegin', window.BizRooms ? BizRooms.forHash(at) : forHash(at));
  });
  dress(); new MutationObserver(dress).observe(view, { childList: true, subtree: true });
})();
