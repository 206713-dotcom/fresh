/* Fresh SAT, the look: "your seat in the hall".
   Every page has a wall in its own colour, morning light from the right, a wooden desk edge and something real standing on it.
   The desk edge is a ruler: 400 to 1600 on the first page and on a mock's result, questions correct on a skill's page.
   Drawings only, as plain SVG; nothing here moves by itself or saves anything. Used by index.html (window.SATLook). */
(() => {
  'use strict';
  const INK = '#0b1a3c', GOLD = '#ffc93c', AMBER = '#d9921a', PAPER = '#fffaf0', SHADE = '#d9deeb', CORAL = '#ee6a4c', SKY = '#8fb4ff', ROYAL = '#2c5fd6', STEEL = '#c3cee3', IRON = '#7f8fb0';
  const P = (d, fill, o = '') => `<path d="${d}" fill="${fill}" ${o}/>`;
  const S = (d, stroke, w = 3, o = '') => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
  const R = (x, y, w, h, fill, r = 0, o = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${o}/>`;
  const C = (x, y, r, fill, o = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${o}/>`;
  const T = (x, y, s, size, fill, o = '') => `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" ${o}>${s}</text>`;
  const G = (t, inner) => `<g transform="${t}">${inner}</g>`;
  const cast = d => P(d, '#050d24', 'opacity=".34"');          // shadows fall to the left, on the desk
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
      S('M176 188h50', '#fff', 4, 'stroke-dasharray="2 10" opacity=".8"') +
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
      S('M60 54L30 128M60 54L90 128M260 54L230 128M260 54L290 128', '#e9eefb', 2.5) +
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
      S('M40 110L262 8', '#fff', 3, 'stroke-dasharray="1 9"') + [[50, 112], [100, 74], [150, 66], [200, 30], [250, 18]].map(p => C(p[0], p[1], 5.5, '#fff')).join('') +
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
  const at = (k, x, y, s = 1) => G(`translate(${x} ${y}) scale(${s})`, ART[k]);
  // two or three things side by side, for the wide pages (640 x 220)
  const WIDE = {
    rw: at('info', 8, 26, .92) + at('sec', 292, 2, 1.04),
    math: at('adv', 0, 6, 1) + at('geo', 318, 14, .96),
    practice: at('laptop', 60, -8, 1.08) + at('timer', 388, 62, .72),
    test: at('binder', 30, 2, 1.03) + at('grid', 300, 8, 1),
    revise: at('info', 8, 26, .92) + at('alg', 312, 10, .98)
  };
  // which drawing a page or lesson uses
  const art = (k, cls = '') => WIDE[k] ? `<svg class="lk-svg wide ${cls}" viewBox="0 0 640 206" aria-hidden="true" focusable="false">${WIDE[k]}</svg>`
    : `<svg class="lk-svg ${cls}" viewBox="0 0 320 200" aria-hidden="true" focusable="false">${ART[k] || ART.laptop}</svg>`;

  /* The desk edge as a ruler. marks: labels in order; at / from / to: 0 to 1 along it. */
  const pc = v => (Math.max(0, Math.min(1, v)) * 100).toFixed(2) + '%';
  function rule({ marks, ticks, fill, from, to, point, tag }) {
    const n = marks.length - 1;
    return `<div class="lk-rule" aria-hidden="true"><div class="lk-rule-in"><div class="lk-scale" style="--n:${ticks || n * 4};--big:${n}">
      ${fill != null ? `<i class="lk-fill" style="width:${pc(fill)}"></i>` : ''}${from != null ? `<i class="lk-range" style="left:${pc(from)};width:${pc(to - from)}"></i>` : ''}
      ${marks.map((m, i) => `<span class="${i % 2 ? 'odd' : ''}" style="left:${pc(i / n)}">${m}</span>`).join('')}
      ${point != null ? `<b class="lk-point" style="left:${pc(point)}">${tag ? `<em>${tag}</em>` : ''}</b>` : ''}</div></div></div>`;
  }
  const SCORE = [400, 600, 800, 1000, 1200, 1400, 1600], SECTION = [200, 300, 400, 500, 600, 700, 800];
  const scoreRule = (est, lo, hi, both = true) => { const a = both ? SCORE : SECTION, k = v => (v - a[0]) / (a[6] - a[0]); return rule({ marks: a, from: lo && k(lo), to: hi && k(hi), point: est && k(est), tag: est ? '≈ ' + est : '' }); };
  // questions correct, out of a round set of marks
  function countRule(done, total) {
    const step = [1, 2, 5, 10, 15, 20, 25, 50, 100, 200, 250, 500].find(s => total / s <= 7) || 500, marks = [];
    for (let v = 0; v < total; v += step) marks.push(v);
    // the marks are only even when the total is a round number of steps, so place each by its value
    if (total - marks[marks.length - 1] < step * .45) marks.pop();
    marks.push(total);
    return `<div class="lk-rule count" aria-hidden="true"><div class="lk-rule-in"><div class="lk-scale" style="--n:${(total / step * 5).toFixed(3)};--big:${(total / step).toFixed(3)}"><i class="lk-fill" style="width:${pc(done / total)}"></i>${marks.map((v, i) => `<span class="${i % 2 ? 'odd' : ''}" style="left:${pc(v / total)}">${v}</span>`).join('')}${done ? `<b class="lk-point" style="left:${pc(done / total)}"></b>` : ''}</div></div></div>`;
  }

  /* The coloured wall at the top of a page. */
  const band = ({ tone, pic, head, after = '', id }) => `<div class="band${WIDE[pic || tone] ? ' wide' : ''}"${id ? ` id="${id}"` : ''} data-tone="${tone}"><div class="band-text">${head}</div><div class="band-art">${art(pic || tone)}</div>${after || '<div class="lk-edge"></div>'}</div>`;

  /* The modules of a mock, drawn to scale: [{sec, min, two}] */
  function modules(list) {
    const total = list.reduce((t, s) => t + s.min * (s.two ? 2 : 1), 0);
    return `<span class="lk-mods" aria-hidden="true">${list.map(s => `<i class="${s.sec}" style="flex-grow:${(s.min / total * 100).toFixed(1)}"></i>${s.two ? `<i class="${s.sec} split" style="flex-grow:${(s.min / total * 100).toFixed(1)}"><u></u><u></u></i>` : ''}`).join('')}</span>`;
  }

  /* The first page: a test hall at eight in the morning. */
  function hall() {
    const win = (x, w) => { const m = x + w / 2; return P(`M${x - 14} 24h${w + 28}v322h${-w - 28}z`, '#0c1f49') + P(`M${x - 14} 24h14v322h-14z`, '#e9a23f') + R(x, 24, w, 312, 'url(#lk-sky)') + P(`M${x} 262c${w * .3}-26 ${w * .6}-8 ${w} -22v96H${x}z`, '#c96f3a', 'opacity=".55"') + P(`M${x} 296c${w * .35} -18 ${w * .7} 4 ${w} -12v52H${x}z`, '#7a4650', 'opacity=".75"') +
      R(m - 4, 24, 8, 312, '#10275a') + [100, 180, 260].map(y => R(x, y, w, 6, '#10275a')).join('') + R(x - 24, 334, w + 48, 14, '#27468a') + R(x - 24, 334, w + 48, 4, '#ffd98a'); };
    const seat = (x, y, s, o = 1) => G(`translate(${x} ${y}) scale(${s})`, `<g opacity="${o}">` + P('M-72 6L-150 74H-10L62 6z', '#06102b', 'opacity=".45"') + R(-58, 6, 5, 66, '#0a1838') + R(54, 6, 5, 66, '#0a1838') + P('M-66 0h132l8 8H-74z', '#ffd08a') + R(-74, 8, 148, 6, '#a5672c') +
      R(-32, -40, 64, 40, '#091634', 3) + R(-28, -36, 56, 32, '#dfe9ff', 1) + R(-28, -36, 56, 6, '#5b82d8') + S('M-22 -22h18M-22 -15h14M6 -22h16M6 -15h16', '#8fa6d6', 2.5) + P('M-40 0h80l6 4h-92z', '#8d9bb8') +
      R(-24, 26, 48, 34, '#27468a', 6) + R(-24, 26, 48, 5, '#ffc97a', 3) + R(-20, 60, 4, 24, '#27468a') + R(16, 60, 4, 24, '#27468a') + '</g>');
    return `<svg class="lk-hall" viewBox="0 0 1600 640" preserveAspectRatio="xMaxYMax slice" aria-hidden="true" focusable="false">
      <defs><linearGradient id="lk-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9b4"/><stop offset=".55" stop-color="#ffcf74"/><stop offset="1" stop-color="#f79a4b"/></linearGradient>
      <linearGradient id="lk-dim"><stop offset="0" stop-color="#0e2250"/><stop offset=".7" stop-color="#0e2250" stop-opacity=".9"/><stop offset="1" stop-color="#0e2250" stop-opacity="0"/></linearGradient>
      <linearGradient id="lk-wood" x1="0" x2="1"><stop offset="0" stop-color="#8d5526"/><stop offset=".5" stop-color="#c98b48"/><stop offset="1" stop-color="#e6b06a"/></linearGradient></defs>
      ${R(0, 0, 1600, 640, '#14306b')}${P('M0 392H1600V640H0z', '#0c1d45')}${P('M0 384H1600V394H0z', '#244384')}
      ${win(900, 146)}${win(1130, 146)}${win(1360, 150)}
      ${C(1452, 226, 34, '#fff6d8')}${R(1431, 24, 8, 312, '#10275a')}${R(1360, 180, 150, 6, '#10275a')}
      ${['900 146', '1130 146', '1360 150'].map(s => { const [x, w] = s.split(' ').map(Number); return P(`M${x} 396h${w}L${x + w - 250} 545H${x - 290}z`, '#ffc45e', 'opacity=".26"'); }).join('')}
      ${[850, 1300, 1400, 1500].map(x => seat(x, 408, .52, .8)).join('')}
      ${[800, 1370, 1526].map(x => seat(x, 446, .86)).join('')}
      ${R(0, 0, 860, 560, 'url(#lk-dim)')}
      ${P('M0 540H1600V640H0z', 'url(#lk-wood)')}${P('M0 540H1600V544H0z', '#ffd9a0', 'opacity=".7"')}
      <g stroke="#7d4a1c" stroke-width="2" opacity=".28" fill="none"><path d="M0 566C400 560 700 574 1600 562M0 592C500 600 900 584 1600 594M0 620C300 612 1100 626 1600 616"/></g>
      ${P('M1350 540h150L1190 640H980z', '#ffe2a8', 'opacity=".5"')}${P('M1100 540h146L900 640H690z', '#ffe2a8', 'opacity=".42"')}
      ${P('M1340 606L1258 634H640L806 606z', '#2a1408', 'opacity=".42"')}
      ${R(846, 226, 468, 320, '#060e22', 16)}${P('M862 226h436a16 16 0 0 1 16 16v288', 'none', 'stroke="#ffd98a" stroke-width="4"')}
      ${R(860, 240, 440, 290, '#fbfcff', 5)}${P('M865 240h430a5 5 0 0 1 5 5v31H860v-31a5 5 0 0 1 5-5z', '#17326f')}
      ${T(878, 264, 'Module 1', 17, '#fff', 'font-weight="700"')}${R(1040, 246, 80, 24, GOLD, 12)}${T(1080, 264, '32:00', 17, INK, 'font-weight="800" text-anchor="middle"')}${R(1240, 253, 44, 10, '#4467b3', 5)}
      ${P('M874 328h188v18H874zM874 350h140v18H874z', GOLD, 'opacity=".62"')}${range(8, i => S(`M880 ${293 + i * 22}h${[168, 178, 176, 128, 172, 180, 160, 96][i]}`, i === 2 || i === 3 ? INK : '#a9b5cf', 6))}
      ${S('M1080 288v194', '#ccd6ea', 3)}${R(1096, 288, 26, 24, INK, 4)}${T(1109, 306, '9', 17, '#fff', 'font-weight="800" text-anchor="middle"')}${S('M1096 330h180M1096 346h112', INK, 6)}
      ${range(4, i => R(1096, 362 + i * 32, 190, 25, i === 1 ? '#dce7ff' : '#fff', 7, `stroke="${i === 1 ? ROYAL : '#c5d0e6'}" stroke-width="2.5"`) + C(1111, 374.5 + i * 32, 8.5, i === 1 ? ROYAL : '#fff', `stroke="${i === 1 ? ROYAL : '#93a2c2'}" stroke-width="2"`) + T(1111, 379 + i * 32, 'ABCD'[i], 11.5, i === 1 ? '#fff' : '#4a5873', 'font-weight="800" text-anchor="middle"') + S(`M1130 ${374.5 + i * 32}h${[120, 96, 132, 80][i]}`, i === 1 ? '#3d5fae' : '#a9b5cf', 5))}
      ${R(860, 496, 440, 34, '#e9eefa')}${R(1024, 502, 112, 22, INK, 11)}${T(1080, 518, 'Question 9 of 27', 12, '#fff', 'font-weight="700" text-anchor="middle"')}${R(1226, 502, 62, 22, GOLD, 11)}${T(1257, 518, 'Next', 13, INK, 'font-weight="800" text-anchor="middle"')}
      ${P('M838 546h484l42 54H796z', '#d5ddec')}${P('M1284 546h38l42 54h-44z', '#f7f1e2')}${P('M884 551h392l18 26H866z', '#1a2a55')}<g stroke="#5a6fa5" stroke-width="2.5">${range(3, r => `<path d="M${880 - r * 5} ${557.5 + r * 7}H${1280 + r * 5}" stroke-dasharray="${20 + r * .6} 5"/>`)}</g>${P('M1024 581h112l5 15H1019z', '#b9c5da')}${P('M796 600h568v7a4 4 0 0 1-4 4H800a4 4 0 0 1-4-4z', '#8492b2')}
      ${P('M560 566l186-8-34 66-206 6z', '#2a1408', 'opacity=".3"')}${P('M572 560l186-8-34 66-206 6z', PAPER)}${P('M752 552.200l6-.200-34 66-7 .200z', '#fff')}${S('M600 612L640 562M560 604L716 598', INK, 2.5)}${S('M582 575C596 618 640 622 690 566', CORAL, 4)}${S('M676 612h28M680 604h26', '#7f8fb0', 3)}
      ${P('M560 640L742 584l-6 14L590 640z', '#2a1408', 'opacity=".25"')}${G('translate(584 630) rotate(-17)', pencil(140))}
      ${P('M1392 616l58-6-60 26h-90z', '#2a1408', 'opacity=".35"')}${R(1404, 396, 40, 24, '#2c5fd6', 5)}${P('M1396 424h56l12 30v150a12 12 0 0 1-12 12h-56a12 12 0 0 1-12-12V454z', '#a9cdf6')}${P('M1384 488h80v116a12 12 0 0 1-12 12h-56a12 12 0 0 1-12-12z', '#5e9fe6')}${P('M1444 424h8l12 30v150a12 12 0 0 1-12 12h-6z', '#fff3d2', 'opacity=".9"')}${R(1384, 512, 80, 44, '#fff')}${S('M1398 528h50M1398 542h30', ROYAL, 5)}
      ${P('M1488 578l92-3 34 48-104 5z', '#2a1408', 'opacity=".3"')}${P('M1500 572l84-3 32 46-96 5z', '#1a2a55')}${P('M1500 572l20 48v5l-20-47z', '#0a1530')}${P('M1508 576l72-2.5 6 9-74 3z', '#cfe6d4')}<g stroke="#e8edf9" stroke-width="5" stroke-dasharray="12 7"><path d="M1516 594l76-3M1521 602l78-3M1526 611l80-4"/></g>
    </svg>`;
  }

  // the pages written in index.html: hang their picture on the wall
  function dress() {
    const hero = document.querySelector('.track-intro');
    if (hero) hero.insertAdjacentHTML('afterbegin', hall());
    document.querySelectorAll('.band[data-art]').forEach(b => { b.firstElementChild.classList.add('band-text'); if (WIDE[b.dataset.art]) b.classList.add('wide'); b.insertAdjacentHTML('beforeend', `<div class="band-art">${art(b.dataset.art)}</div><div class="lk-edge"></div>`); });
    document.querySelectorAll('[data-pic]').forEach(b => { b.insertAdjacentHTML('afterbegin', art(b.dataset.pic)); });
  }
  window.SATLook = { art, band, rule, scoreRule, countRule, modules, dress, keys: Object.keys(ART).concat(Object.keys(WIDE)) };
})();
