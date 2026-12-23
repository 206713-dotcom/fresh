/* Fresh SAT, the drawings: one for each domain and each way of practising, as plain SVG (window.SATArt).
   They stand on the pale picture panels of ../format.css. Nothing here moves or saves anything. */
(() => {
  'use strict';
  const INK = '#0b1a3c', GOLD = '#ffc93c', AMBER = '#d9921a', PAPER = '#fffaf0', SHADE = '#d9deeb', CORAL = '#ee6a4c', SKY = '#8fb4ff', ROYAL = '#2c5fd6', STEEL = '#c3cee3', IRON = '#7f8fb0';
  const P = (d, fill, o = '') => `<path d="${d}" fill="${fill}" ${o}/>`;
  const S = (d, stroke, w = 3, o = '') => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
  const R = (x, y, w, h, fill, r = 0, o = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${o}/>`;
  const C = (x, y, r, fill, o = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${o}/>`;
  const T = (x, y, s, size, fill, o = '') => `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" ${o}>${s}</text>`;
  const G = (t, inner) => `<g transform="${t}">${inner}</g>`;
  // the shadow under a drawing: one soft ellipse, as on Chemistry's
  const cast = d => { const xs = d.match(/[MLH]\s*-?\d+/g).map(v => +v.replace(/[A-Z]\s*/, '')), l = Math.min(...xs), r = Math.max(...xs); return `<ellipse cx="${(l + r) / 2}" cy="190" rx="${(r - l) / 2}" ry="8.5" fill="#0b1a3c" opacity=".15"/>`; };
  const SERIF = 'font-family="Georgia, serif" font-weight="700"';
  const range = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  // a block seen from the front, with its top and its lit right side
  const box = (x, y, w, h, d, front, top, side) => P(`M${x} ${y}h${w}v${h}h${-w}z`, front) + P(`M${x} ${y}l${d} ${-d * .6}h${w}l${-d} ${d * .6}z`, top) + P(`M${x + w} ${y}l${d} ${-d * .6}v${h}l${-d} ${d * .6}z`, side);
  const pencil = (len, body = GOLD) => R(0, -7, len, 14, body) + R(0, -7, len, 4.5, '#ffe08a') + R(0, 3, len, 4, AMBER) + P(`M${len} -7l24 7-24 7z`, '#f2d3a0') + P(`M${len + 16} -2.4l8 2.4-8 2.4z`, INK) + R(-14, -7, 14, 14, STEEL) + R(-26, -7, 12, 14, '#f08f86', 4);

  // each drawing stands on y = 190 in a 320 x 200 frame
  const ART = {
    // Information and Ideas: a page with the key line marked, facing its bar chart
    info: cast('M0 196L36 178H290L276 196z') +
      P('M160 60C128 40 78 38 22 50V182C78 172 128 174 160 194C192 174 242 172 298 182V50C242 38 192 40 160 60z', INK) +
      P('M160 60C130 42 82 40 32 50V172C82 163 130 166 160 184z', PAPER) + P('M160 60C190 42 238 40 288 50V172C238 163 190 166 160 184z', SHADE) + P('M160 60C168 54 178 50 188 47V166C178 169 168 176 160 184z', '#b9c2d8') +
      S('M50 104C84 99 118 101 144 113', GOLD, 14) + S('M50 120C78 115 96 116 112 120', GOLD, 14) +
      range(6, i => S(`M48 ${72 + i * 16}C84 ${66 + i * 16} 118 ${68 + i * 16} ${i === 5 ? 104 : 146} ${i === 5 ? 148 : 82 + i * 16}`, i === 2 || i === 3 ? INK : '#8b98b5', 4)) +
      P('M204 160V120L222 116.500V157z', ROYAL) + P('M230 156V92L248 90V155z', CORAL) + P('M256 155V70L274 69V156z', INK) + S('M198 162C222 156 250 155 280 158', IRON, 3) +
      G('translate(196 192) rotate(-7)', R(0, -8, 82, 15, GOLD, 4) + R(0, -8, 82, 5, '#ffe28a', 3) + R(-24, -7, 26, 13, INK, 3) + P('M82 -5h12l8 3v5l-8 1h-12z', '#fff3c4')),
    // Craft and Structure: wooden type, with the exact piece still to go in
    craft: cast('M0 196L22 178H300L286 196z') +
      box(24, 116, 62, 74, 16, '#eec27f', '#ffe3ad', '#fff0cf') + T(55, 170, 'w', 58, INK, SERIF + ' text-anchor="middle"') +
      box(98, 116, 62, 74, 16, '#eec27f', '#ffe3ad', '#fff0cf') + T(129, 170, 'o', 58, INK, SERIF + ' text-anchor="middle"') +
      box(236, 116, 62, 74, 16, '#eec27f', '#ffe3ad', '#fff0cf') + T(267, 170, 'd', 58, INK, SERIF + ' text-anchor="middle"') +
      S('M176 188h50', INK, 4, 'stroke-dasharray="2 10" opacity=".6"') +
      G('rotate(-13 200 60)', box(166, 30, 62, 70, 16, GOLD, '#ffe89f', '#fff2c6') + T(197, 81, 'r', 58, INK, SERIF + ' text-anchor="middle"')),
    // Expression of Ideas: notes on cards, turned into one sentence by the pen
    expr: cast('M6 196L36 180H270L250 196z') +
      G('rotate(-9 90 130)', R(34, 66, 118, 122, '#c9d2e6', 6)) + G('rotate(-3 100 130)', R(44, 58, 122, 130, SHADE, 6)) +
      R(58, 52, 178, 138, PAPER, 6) + R(58, 52, 178, 26, CORAL, 6) + R(58, 70, 178, 9, CORAL) +
      range(3, i => C(78, 98 + i * 18, 4, INK) + S(`M92 ${98 + i * 18}h${[118, 92, 106][i]}`, '#8b98b5', 4)) + S('M76 166c16-9 26 8 42 0s24-7 36 0 18 4 30-2', ROYAL, 4.5) +
      G('translate(184 166) rotate(-52)', P('M0 0L30-13H44V13H30z', '#e9eefb') + P('M0 0L30-13H44V-2z', '#fff') + S('M4 0h22', INK, 1.8) + C(28, 0, 3, INK) + R(42, -14, 62, 28, INK, 3) + R(42, -14, 62, 8, '#33508f', 3) + R(104, -15, 9, 30, GOLD) + R(112, -14, 58, 28, '#1a3573', 6) + R(112, -14, 58, 8, '#4467b3', 4)),
    // Standard English Conventions: punctuation you could pick up
    sec: cast('M4 196L38 180H300L284 196z') +
      P('M62 128c22 0 34 15 32 34-3 20-17 30-35 34l-5-11c10-3 15-8 17-15-17 3-30-6-30-20 0-13 9-22 21-22z', INK) + P('M68 124c22 0 34 15 32 34-3 20-17 30-35 34l-5-11c10-3 15-8 17-15-17 3-30-6-30-20 0-13 9-22 21-22z', '#ffb59c') +
      C(154, 60, 33, INK) + C(162, 55, 33, GOLD) + P('M187 34a33 33 0 0 1-8 49 40 40 0 0 0 8-49z', '#ffeaa8') +
      P('M152 112c29 0 45 20 42 45-4 26-23 34-47 39l-6-14c13-4 20-11 22-20-22 4-40-8-40-26 0-15 12-24 29-24z', INK) + P('M160 106c29 0 45 20 42 45-4 26-23 36-47 41l-6-14c13-4 20-11 22-20-22 4-40-8-40-26 0-17 12-26 29-26z', GOLD) + P('M182 114c13 8 21 21 20 37-1 11-5 19-11 25 8-22 5-45-9-62z', '#ffeaa8') +
      C(254, 104, 22, INK) + C(260, 100, 22, '#fff') + C(254, 168, 22, INK) + C(260, 166, 22, '#fff') + P('M277 86a22 22 0 0 1-5 32 28 28 0 0 0 5-32zM277 152a22 22 0 0 1-5 32 28 28 0 0 0 5-32z', GOLD),
    // Algebra: both sides stay equal
    alg: cast('M50 196L96 182H250L224 196z') +
      P('M116 190l10-15h68l12 15z', AMBER) + P('M126 175h68l4 5h-75z', '#ffe08a') + R(154, 46, 12, 130, AMBER) + R(161, 46, 5, 130, '#ffe08a') +
      R(44, 48, 232, 9, AMBER, 4) + R(44, 48, 232, 4, '#ffe08a', 2) + C(160, 46, 12, GOLD) + C(163, 43, 5, '#fff3c4') +
      S('M60 54L30 128M60 54L90 128M260 54L230 128M260 54L290 128', IRON, 2.5) +
      box(26, 90, 32, 36, 7, CORAL, '#ffb59c', '#ffd2c3') + T(42, 117, 'x', 28, '#fff', SERIF + ' font-style="italic" text-anchor="middle"') + box(66, 106, 20, 20, 5, STEEL, '#fff', '#eef2fb') +
      box(232, 106, 20, 20, 5, STEEL, '#fff', '#eef2fb') + box(258, 106, 20, 20, 5, STEEL, '#fff', '#eef2fb') + box(245, 85, 20, 20, 5, STEEL, '#fff', '#eef2fb') +
      P('M14 127h92c-6 17-23 23-46 23s-40-6-46-23z', GOLD) + P('M72 127h34c-6 17-23 23-46 23 16-3 24-10 12-23z', '#ffe89f') + P('M214 127h92c-6 17-23 23-46 23s-40-6-46-23z', GOLD) + P('M272 127h34c-6 17-23 23-46 23 16-3 24-10 12-23z', '#ffe89f'),
    // Advanced Math: a curve on squared paper and the calculator that drew it
    adv: cast('M2 196L30 182H300L284 196z') +
      P('M22 26L204 18V186L22 190z', PAPER) + P('M196 18.400L204 18V186L196 186.200z', '#fff') +
      `<g stroke="#c5d0ea" stroke-width="1.5">${range(8, i => `<path d="M${44 + i * 20} ${25 - i * .9}V${189.5 - i * .400}"/>`)}${range(7, i => `<path d="M22 ${48 + i * 20}L204 ${41 + i * 20.6}"/>`)}</g>` +
      S('M113 28V184M30 110H198', INK, 3) + S('M50 30Q113 300 176 30', CORAL, 6) + C(113, 165, 6, INK) + C(73, 110, 6, INK) + C(153, 110, 6, INK) +
      R(204, 52, 92, 138, '#0a1530', 10) + R(210, 48, 92, 138, '#26386b', 10) + R(296, 56, 6, 122, '#5f78bd', 3) + R(220, 58, 70, 46, '#cfe6d4', 4) + S('M226 98C240 60 268 60 284 98', '#12324a', 3.5) + S('M224 90h62', '#7f9f93', 1.5) +
      range(4, r => range(4, c => R(221 + c * 18, 113 + r * 17, 13, 11, r === 3 && c === 3 ? GOLD : r === 0 ? SKY : '#eef2fb', 3))),
    // Problem-Solving and Data Analysis: bars, their trend, and a pair of dice
    psda: cast('M0 196L30 182H296L276 196z') +
      box(30, 138, 34, 52, 12, '#cfd9ee', '#fff', '#eef2fb') + box(80, 112, 34, 78, 12, '#cfd9ee', '#fff', '#eef2fb') + box(130, 92, 34, 98, 12, GOLD, '#ffe89f', '#fff2c6') + box(180, 58, 34, 132, 12, '#cfd9ee', '#fff', '#eef2fb') + box(230, 34, 34, 156, 12, CORAL, '#ffb59c', '#ffd2c3') +
      S('M40 110L262 8', INK, 3, 'stroke-dasharray="1 9"') + [[50, 112], [100, 74], [150, 66], [200, 30], [250, 18]].map(p => C(p[0], p[1], 5.5, INK)).join('') +
      G('translate(262 152)', box(0, 0, 38, 38, 12, PAPER, '#fff', '#fff') + P('M38 0l12-7.200v38l-12 7.200z', '#e8ecf6') + [[10, 10], [28, 10], [19, 19], [10, 28], [28, 28]].map(p => C(p[0], p[1], 3.8, INK)).join('') + C(25, -3.8, 3, INK)),
    // Geometry and Trigonometry: solids and a set square
    geo: cast('M0 196L26 182H300L280 196z') +
      P('M34 190V22L186 190zM62 94V164H126z', '#ffb84a', 'fill-rule="evenodd"') + P('M34 22l10-4 154 172h-12z', '#ffe6a6') + P('M62 94l5-2 65 72h-6z', '#ffe6a6') + range(9, i => S(`M34 ${178 - i * 15}h${i % 2 ? 7 : 12}`, INK, 2)) +
      P('M142 88V176C142 186 226 186 226 176V88z', '#c9d5ee') + P('M196 88V183C214 182 226 180 226 176V88z', '#f3f6fd') + P('M142 88V176c0 3 6 5 16 6V88z', '#9fb0d2') + `<ellipse cx="184" cy="88" rx="42" ry="10" fill="#fff"/>` + S('M184 88h42', INK, 2.5, 'stroke-dasharray="5 4"') +
      P('M258 70L220 180C228 192 290 192 298 180z', CORAL) + P('M258 70L298 180C292 187 278 189 268 189z', '#ffb59c') + P('M258 70L220 180c3 4 9 6 16 7z', '#c14a30'),

    // a laptop open on a question: the test itself
    laptop: cast('M0 196L30 184H300L286 196z') +
      R(50, 22, 222, 146, '#0a1530', 9) + R(268, 30, 3.5, 130, '#ffd98a', 2) + R(58, 30, 206, 128, '#f8faff', 3) + R(58, 30, 206, 18, '#1a3573', 3) + R(140, 35, 42, 8, GOLD, 4) +
      range(6, i => S(`M70 ${64 + i * 13}h${[74, 66, 72, 60, 74, 44][i]}`, i === 2 || i === 3 ? INK : '#a7b3cd', 4)) + P('M66 83h82v20H66z', GOLD, 'opacity=".5"') + S('M160 56v96', '#c9d3e8', 2) +
      range(4, i => R(172, 72 + i * 19, 82, 14, i === 1 ? '#dbe6ff' : '#fff', 4, `stroke="${i === 1 ? ROYAL : '#c9d3e8'}" stroke-width="1.5"`) + C(181, 79 + i * 19, 4.5, i === 1 ? ROYAL : '#fff', `stroke="${i === 1 ? ROYAL : '#93a2c2'}" stroke-width="1.5"`) + S(`M192 ${79 + i * 19}h${[46, 38, 50, 30][i]}`, '#8b98b5', 3)) + S('M172 60h64', INK, 4) +
      P('M40 168h242l20 20H20z', STEEL) + P('M58 171h206l9 10H49z', '#24345f') + P('M20 188h282v5H20z', IRON),
    // time, watched
    timer: cast('M52 196L88 182H250L232 196z') +
      R(146, 8, 28, 16, AMBER, 4) + R(152, 22, 16, 14, STEEL) + G('rotate(38 160 112)', R(151, 20, 18, 14, AMBER, 4)) +
      C(160, 112, 79, INK) + C(163, 110, 77, GOLD) + C(161, 111, 65, PAPER) + P('M161 111V46a65 65 0 0 1 61 43z', CORAL) +
      range(12, i => G(`rotate(${i * 30} 161 111)`, S(`M161 ${i % 3 ? 54 : 52}v${i % 3 ? 6 : 11}`, INK, i % 3 ? 2.5 : 4))) + S('M161 111L213 92', INK, 6) + C(161, 111, 7, INK) + P('M214 53a77 77 0 0 1 22 80 86 86 0 0 0-22-80z', '#ffeaa8'),
    // flashcards
    cards: cast('M10 196L40 182H284L262 196z') +
      G('rotate(-16 120 190)', R(48, 56, 150, 104, ROYAL, 10)) + G('rotate(-7 140 190)', R(66, 56, 158, 112, CORAL, 10)) +
      G('rotate(4 180 190)', R(92, 62, 176, 122, PAPER, 10) + R(258, 68, 10, 110, '#fff', 5) + T(112, 128, 'Aa', 64, INK, SERIF) + S('M114 146h118M114 162h84', '#a7b3cd', 5) + C(246, 82, 7, GOLD)),
    // a lesson: the board with a play key
    lesson: cast('M20 196L52 182H276L258 196z') +
      S('M84 190L112 140M236 190L208 140', '#8a5526', 9) + R(38, 14, 244, 144, '#8a5526', 8) + R(276, 20, 6, 132, '#ffd98a', 3) + R(48, 24, 224, 124, '#133a34', 3) + S('M66 48h84M66 66h64M66 118h70M66 132h46', '#cfe6d8', 4) + S('M66 92C84 78 96 106 118 88', GOLD, 5) +
      C(210, 86, 33, GOLD) + P('M200 68l30 18-30 18z', INK) + R(140, 158, 60, 7, '#d9a05b', 3) + R(150, 153, 20, 6, '#fff', 3),
    // sixty seconds
    glass: cast('M70 196L104 182H238L222 196z') +
      R(92, 12, 136, 16, AMBER, 5) + R(92, 12, 136, 6, '#ffe08a', 4) + R(92, 174, 136, 16, AMBER, 5) + R(92, 174, 136, 6, '#ffe08a', 4) + R(104, 28, 7, 146, '#b8761a') + R(209, 28, 7, 146, '#ffe08a') +
      P('M120 28h80c0 40-32 54-32 73s32 33 32 73h-80c0-40 32-54 32-73s-32-33-32-73z', '#e4edff', 'opacity=".92"') + P('M128 52h64c-7 24-24 34-24 49h-16c0-15-17-25-24-49z', CORAL) + P('M124 174c4-20 20-26 36-26s32 6 36 26z', CORAL) + S('M160 100v48', CORAL, 4) + P('M186 28h14c0 40-32 54-32 73s32 33 32 73h-14c0-40-28-56-28-73s28-33 28-73z', '#fff', 'opacity=".5"'),
    // the syllabus: eight dividers, one for each domain
    binder: cast('M20 196L54 182H270L250 196z') +
      range(8, i => P(`M${222 + i * 1.5} ${32 + i * 17}h${42}a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5h-42z`, ['#d8622f', '#b93b57', '#d39a1c', '#9a568c', '#3b71e8', '#6464d6', '#1f9ea6', '#2f9a62'][i])) +
      R(66, 16, 172, 174, '#d3dbea', 5) + R(66, 16, 164, 174, '#0e2350', 8) + R(66, 16, 26, 174, '#081737', 6) + R(222, 22, 8, 162, '#4467b3', 4) + R(112, 46, 96, 52, PAPER, 5) + S('M126 64h68M126 80h44', INK, 5) + [44, 103, 162].map(y => S(`M60 ${y}h28`, STEEL, 6)).join(''),
    // the question navigator, with one marked to come back to
    grid: cast('M30 196L62 182H266L248 196z') +
      R(58, 10, 202, 180, '#0a1530', 14) + R(256, 22, 3.5, 156, '#ffd98a', 2) + R(68, 20, 182, 160, '#f8faff', 5) + P('M73 20h172a5 5 0 0 1 5 5v23H68V25a5 5 0 0 1 5-5z', '#1a3573') + R(136, 28, 46, 12, GOLD, 6) +
      range(4, r => range(5, c => { const k = r * 5 + c, on = k < 13 && k !== 7; return R(80 + c * 33, 60 + r * 29, 25, 22, on ? ROYAL : '#fff', 4, on ? '' : 'stroke="#93a2c2" stroke-width="2" stroke-dasharray="4 3"') + (on ? S(`M${87 + c * 33} ${71 + r * 29}l4 4 7-8`, '#fff', 3) : ''); })) +
      S('M170 78v26', INK, 5) + P('M172 78l34 11-34 12z', CORAL) + G('translate(64 197) rotate(-2)', pencil(120)),
    // steps up
    steps: cast('M0 196L26 182H296L280 196z') +
      box(24, 156, 58, 34, 14, '#cfd9ee', '#fff', '#eef2fb') + box(82, 124, 58, 66, 14, '#cfd9ee', '#fff', '#eef2fb') + box(140, 90, 58, 100, 14, '#cfd9ee', '#fff', '#eef2fb') + box(198, 54, 62, 136, 14, GOLD, '#ffe89f', '#fff2c6') + S('M236 50V2', INK, 5) + P('M238 2l46 13-46 14z', CORAL),
    // tools for sentences
    jar: cast('M40 196L74 182H262L240 196z') +
      G('translate(150 118) rotate(-104)', pencil(84)) + G('translate(172 118) rotate(-80)', pencil(74, '#7fb0ff')) + G('translate(128 116) rotate(-124)', pencil(66, '#ff9d84')) +
      P('M104 96h104l-7 94h-90z', ROYAL) + P('M180 96h28l-7 94h-24z', '#7ba2f5') + `<ellipse cx="156" cy="96" rx="52" ry="8" fill="#0f2f80"/>` + T(148, 164, ';', 74, '#fff', SERIF + ' text-anchor="middle"') +
      G('translate(214 190)', R(0, -28, 62, 28, '#f3a39a', 6) + R(40, -28, 22, 28, '#ffd2cb', 6) + R(16, -28, 22, 28, INK)),
    // the break between the two sections
    pause: cast('M40 196L70 182H252L232 196z') +
      R(92, 20, 34, 18, ROYAL, 4) + P('M88 40h42l8 20v122a8 8 0 0 1-8 8H88a8 8 0 0 1-8-8V60z', '#bfe0ff') + P('M80 92h58v90a8 8 0 0 1-8 8H88a8 8 0 0 1-8-8z', '#6fb4f5') + P('M122 40h8l8 20v122a8 8 0 0 1-8 8h-8z', '#eaf5ff', 'opacity=".8"') + R(80, 110, 58, 34, '#fff') + S('M90 122h38M90 133h24', ROYAL, 4) +
      C(214, 156, 34, '#d7432f') + C(222, 152, 28, '#f0715a') + S('M214 124c0-10 4-16 12-20', '#5a3413', 5) + P('M218 116c10-14 24-14 32-10-6 12-20 16-32 10z', '#5fbf72')
  };
  const art = (k, cls = '') => `<svg class="art ${cls}" viewBox="0 0 320 200" aria-hidden="true" focusable="false">${ART[k] || ART.laptop}</svg>`;
  // progress as a row of answer bubbles, filled from the left
  const row = (share, n = 20) => `<span class="bubs" aria-hidden="true">${range(n, i => `<i style="--f:${Math.round(Math.max(0, Math.min(1, share * n - i)) * 100)}%"></i>`)}</span>`;
  // a score on its scale (400 to 1600 or 200 to 800), one bubble for each 50 or 25 points
  function score(est, lo, hi, both = true) {
    const a = both ? 400 : 200, z = both ? 1600 : 800, n = 25, k = v => (v - a) / (z - a) * (n - 1);
    return `<div class="scale" aria-hidden="true"><div class="scale-row">${range(n, i => `<i class="${i <= k(est) + .01 ? 'on' : ''}${i >= k(lo) - .01 && i <= k(hi) + .01 ? ' near' : ''}"></i>`)}</div><div class="scale-marks">${[0, 1, 2, 3, 4, 5, 6].map(i => `<span>${a + (z - a) / 6 * i}</span>`).join('')}</div></div>`;
  }
  // the modules of a mock, drawn to scale: [{sec, min, two}]
  function modules(list) {
    const total = list.reduce((t, s) => t + s.min * (s.two ? 2 : 1), 0), w = s => `style="flex-grow:${(s.min / total * 100).toFixed(1)}"`;
    return `<span class="mods" aria-hidden="true">${list.map(s => `<i class="${s.sec}" ${w(s)}></i>${s.two ? `<i class="${s.sec} split" ${w(s)}><u></u><u></u></i>` : ''}`).join('')}</span>`;
  }
  window.SATArt = { art, row, score, modules, keys: Object.keys(ART) };
})();
