/* Language Studio drawings: every question part has one object from the writer's desk and one colour, the same on the course
   page, in the lessons and on the Practice Desk. Each object is drawn round 0,0, about 220 wide, with the light from the upper
   left. Its coloured parts use the CSS variables --c (colour), --d (dark) and --h (light) of whatever it sits in (studio.css,
   [data-part]). EnglishArt.pic(name) is the object alone, for a card or a page's header (site.js says which goes where). */
(() => {
  'use strict';
  const P = '#fdf9ec', PS = '#e6dec6', L = '#b7b19c', I = '#15302f', Y = '#f7cf3d', SH = 'rgba(8,22,24,.28)';
  const SERIF = `font-family="'Source Serif 4',Georgia,serif" font-weight="600"`;
  const r = (x, y, w, h, f, rx = 0, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" ${more}/>`;
  const p = (d, f, more = '') => `<path d="${d}" fill="${f}" ${more}/>`;
  const s = (d, c, w = 3, more = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;
  const c = (x, y, rad, f, more = '') => `<circle cx="${x}" cy="${y}" r="${rad}" fill="${f}" ${more}/>`;
  const t = (x, y, size, str, f = I, more = '') => `<text x="${x}" y="${y}" font-size="${size}" ${SERIF} fill="${f}" ${more}>${str}</text>`;
  const g = (tr, inner, more = '') => `<g transform="${tr}" ${more}>${inner}</g>`;
  const lines = (x, y, ws, gap = 11, col = L, h = 4) => ws.map((w, i) => r(x, y + i * gap, w, h, col, 2)).join('');
  // a sheet of paper with its shadow and a shaded lower edge
  const sheet = (x, y, w, h, more = '') => r(x + 6, y + 8, w, h, SH, 3) + r(x, y, w, h, P, 3) + p(`M${x} ${y + h - 5}h${w}v3a3 3 0 0 1-3 3h${6 - w}a3 3 0 0 1-3-3z`, PS) + more;
  const pencil = (len = 130) => p(`M4 9L${len} 9L${len} 16L18 16Z`, SH) + p(`M0 0L20 -8V8Z`, '#ecd2a4') + p('M0 0L8 -3.2V3.2Z', I)
    + r(20, -8, len - 40, 5.4, 'var(--h)') + r(20, -2.7, len - 40, 5.4, 'var(--c)') + r(20, 2.6, len - 40, 5.4, 'var(--d)') + r(len - 20, -8, 8, 16, '#cfd8d5') + r(len - 12, -8, 13, 16, '#e79a8f', 4);

  const O = {
    // Q1 comprehension: Text A under a magnifying glass
    mag: () => g('rotate(-5)', sheet(-104, -66, 186, 132, t(-90, -38, 25, 'Text A') + r(-90, -29, 158, 3, I) + lines(-90, -16, [72, 66, 74, 70, 62, 73, 40]) + lines(-4, -16, [72, 68, 74, 60, 72, 66, 70])))
      + g('translate(38 14)', g('rotate(43)', r(50, 0, 74, 18, SH, 9) + r(48, -9, 74, 18, 'var(--d)', 9) + r(52, -7, 64, 6, 'var(--h)', 3) + r(44, -6, 12, 12, '#cfd8d5'))
        + c(5, 7, 52, SH) + c(0, 0, 50, '#e9f3f0') + r(-41, -8, 78, 27, Y, 3) + t(0, 13, 34, 'clue', I, 'text-anchor="middle"') + lines(-32, -30, [64], 9, L, 5) + lines(-26, 29, [52], 9, L, 5)
        + `<circle r="50" fill="none" stroke="var(--d)" stroke-width="11"/><circle r="50" fill="none" stroke="var(--h)" stroke-width="5"/>` + s('M-33 -20A39 39 0 0 1 -14 -36', '#fff', 6)),
    // Q1 own words: a word crossed out, another put in its place
    own: () => g('rotate(-4)', sheet(-98, -68, 188, 138, r(-98, -68, 22, 138, 'var(--h)', 3) + [-52, -30, -8, 14, 36, 56].map((y) => c(-87, y, 4, I)).join('')
        + t(-60, 6, 34, 'hurried') + s('M-64 -2C-30 -10 20 6 60 -7', '#c23b34', 5) + t(-48, -29, 30, 'rushed', 'var(--c)', 'font-style="italic"') + s('M-4 -22L4 -14L14 -24', '#c23b34', 3) + lines(-60, 28, [132, 118, 126], 14)))
      + g('translate(24 34) rotate(24)', pencil(112)),
    // Q1 explain how, explain why: two cards joined by a thread
    why: () => g('translate(-48 -14) rotate(-7)', sheet(-56, -40, 112, 84, t(0, 14, 38, 'How', I, 'text-anchor="middle"')))
      + g('translate(56 16) rotate(6)', sheet(-56, -40, 112, 84, t(0, 14, 38, 'Why', 'var(--c)', 'text-anchor="middle"')))
      + s('M-46 -44C-10 -100 40 -76 52 -20', SH, 5) + s('M-48 -48C-12 -104 38 -80 50 -24', Y, 5) + c(-48, -48, 8, '#c23b34') + c(-50, -50, 3, '#f0aaa2') + c(50, -22, 8, '#c23b34') + c(48, -24, 3, '#f0aaa2'),
    // Q2(a) summary: only the lines that matter are cut out
    scis: () => g('translate(26 8) rotate(-7)', sheet(-82, -62, 150, 126, lines(-68, -48, [122, 116, 124], 11) + r(-71, -13, 128, 30, Y, 2) + lines(-65, -6, [116, 98], 11, I, 5) + lines(-68, 28, [120, 124, 70], 11)))
      + s('M-68 -4L108 -26', '#7b8d88', 2.5, 'stroke-dasharray="3 9"')
      + g('translate(-34 36) rotate(52)', g('translate(6 8)', p('M-6 6L0 -88L8 6Z', SH))
        + ['rotate(-14)', 'rotate(14) scale(-1 1)'].map((k, i) => g(k, p('M-8 6L-5 -80Q-3 -92 1 -82L9 6Z', i ? '#eef3f1' : '#c4d0cc') + p('M2 6L1 -82L9 6Z', i ? '#c4d0cc' : '#9fb0ab') + s('M2 4C4 22 14 24 17 34', 'var(--d)', 12) + `<ellipse cx="22" cy="54" rx="16" ry="21" fill="none" stroke="var(--d)" stroke-width="12"/><ellipse cx="21" cy="53" rx="16" ry="21" fill="none" stroke="var(--h)" stroke-width="7"/>`)).join('') + c(0, 2, 5, I) + c(-1, 1, 2, '#fff')),
    // Q2(b) the writer's attitude: the spectacles they see it through
    specs: () => sheet(-106, -62, 212, 126, lines(-92, -48, [184, 176, 182], 12) + lines(-92, 38, [180, 150], 12))
      + g('translate(5 8)', `<g fill="none" stroke="${SH}" stroke-width="10"><rect x="-92" y="-22" width="80" height="58" rx="27"/><rect x="12" y="-22" width="80" height="58" rx="27"/></g>`)
      + s('M-90 -6L-78 -78L-62 -86', 'var(--d)', 9) + s('M90 -6L78 -78L62 -86', 'var(--d)', 9) + s('M-91 -8L-79 -78', 'var(--h)', 3) + s('M89 -8L77 -78', 'var(--h)', 3)
      + r(-92, -22, 80, 58, '#fbf6d9', 27) + r(12, -22, 80, 58, '#fbf6d9', 27) + t(-52, 13, 21, 'proud', I, 'text-anchor="middle"') + t(52, 13, 21, 'wary', I, 'text-anchor="middle"')
      + `<g fill="none" stroke="var(--d)" stroke-width="10"><rect x="-92" y="-22" width="80" height="58" rx="27"/><rect x="12" y="-22" width="80" height="58" rx="27"/><path d="M-13 2Q0 -10 13 2"/></g><g fill="none" stroke="var(--h)" stroke-width="4"><rect x="-93" y="-23" width="80" height="58" rx="27"/><rect x="11" y="-23" width="80" height="58" rx="27"/><path d="M-13 0Q0 -12 13 0"/></g>` + s('M-80 0A20 20 0 0 1 -66 -11', '#fff', 5) + s('M24 0A20 20 0 0 1 38 -11', '#fff', 5),
    // Q3(a) to (c): single words, set in type
    type: () => [['w', -84, 6, -8], ['o', -28, -10, 5], ['r', 28, 8, -3], ['d', 84, -6, 9]].map(([ch, x, y, a]) => g(`translate(${x} ${y}) rotate(${a})`,
      r(-20, -16, 56, 56, SH, 6) + p('M-26 -20L-26 26L-18 38L34 38L34 -14L26 -26Z', 'var(--d)') + r(-26, -26, 52, 52, '#f2d9a3', 5) + p('M-26 21V-21a5 5 0 0 1 5-5H21', 'none', 'stroke="#fff3d6" stroke-width="3"') + s('M-18 -14C-4 -18 6 -10 20 -14M-18 17C-6 13 8 20 20 16', '#dcb871', 2) + t(0, 14, 48, ch, I, 'text-anchor="middle"'))).join(''),
    // Q3(d) the writer's use of language: one word, highlighted
    high: () => g('rotate(-3)', sheet(-108, -52, 214, 106, lines(-94, -38, [184, 176], 12) + r(-16, -8, 102, 33, Y, 2) + t(-94, 17, 30, 'wind clawed') + lines(-94, 34, [178], 12)))
      + g('translate(46 28) rotate(36)', p('M2 10L30 6L128 6L128 24L30 24Z', SH) + p('M0 -5L16 -9V9L4 8Z', Y) + p('M16 -9L34 -13V13L16 9Z', I) + r(34, -14, 78, 28, 'var(--h)', 3) + r(34, 3, 78, 11, 'var(--d)', 3) + r(34, -10, 78, 5, '#fff', 2, 'opacity=".45"') + r(108, -14, 14, 28, I, 4)),
    // Q4 extended response: write in someone else's voice
    typewriter: (says) => `<ellipse cx="6" cy="78" rx="122" ry="11" fill="${SH}"/>` + r(-54, -104, 108, 84, P) + p('M54 -104v84h-9v-84z', PS) + t(-45, -80, 16, says || 'Dear diary,') + lines(-42, -68, [84, 76, 82], 11)
      + r(-108, -39, 216, 14, I, 6) + r(-94, -46, 188, 26, '#2a3f45', 7) + r(-88, -42, 176, 5, '#6d868b', 2) + r(-54, -36, 108, 8, P) + s('M-94 -38L-120 -56', '#cfd8d5', 6) + c(-120, -56, 6, 'var(--h)')
      + p('M-82 -20H82Q92 -20 94 -10L100 22H-100L-94 -10Q-92 -20 -82 -20Z', 'var(--h)') + p('M54 -20H82Q92 -20 94 -10L100 22H64Z', 'var(--c)') + p('M-46 -20H46Q40 12 0 12Q-40 12 -46 -20Z', I) + [-32, -20, -8, 4, 16, 28].map((x) => s(`M${x + 1} -18L${x * 0.35} 6`, '#8fa3a5', 2)).join('')
      + p('M-100 22H100L114 68H-114Z', 'var(--c)') + p('M-100 22H100L102 29H-102Z', 'var(--d)') + [[-84, 38, 8, 24], [-90, 51, 8, 25.6]].map(([x, y, n, gp]) => Array.from({ length: n }, (_, i) => c(x + i * gp, y + 2.5, 8, 'var(--d)') + c(x + i * gp, y, 7.5, P) + c(x + i * gp, y, 4.6, '#e9e2cc')).join('')).join('')
      + r(-46, 60, 92, 8, P, 4) + r(-116, 68, 232, 11, 'var(--d)', 4),
    // Paper 2 Q1(a): a question on Text A and Text B
    ab: () => g('translate(-42 -4) rotate(-9)', sheet(-54, -62, 104, 126, t(-40, -12, 54, 'A', 'var(--c)') + lines(-40, 4, [76, 70, 74, 48], 12)))
      + g('translate(40 4) rotate(6)', sheet(-54, -62, 104, 126, t(-40, -12, 54, 'B', 'var(--c)') + lines(-40, 4, [76, 66, 74, 40], 12)))
      + g('translate(-14 52) rotate(-24)', pencil(128)),
    // Paper 2 Q1(b): a voice for an audience
    mic: () => `<ellipse cx="10" cy="80" rx="66" ry="10" fill="${SH}"/>` + p('M-56 74Q-52 56 0 56Q52 56 56 74V80H-56Z', 'var(--h)') + p('M10 56Q52 58 56 74V80H22Z', 'var(--c)') + r(-58, 76, 116, 7, 'var(--d)', 3) + r(-7, 22, 14, 38, '#cfd8d5') + r(1, 22, 6, 38, '#94a5a0')
      + s('M-46 -34V-6Q-46 26 0 26Q46 26 46 -6V-34', '#94a5a0', 9) + s('M-47 -34V-6Q-47 24 -4 25', '#e4eae7', 4)
      + r(-35, -92, 70, 108, '#dfe6e3', 35) + p('M8 -91A35 35 0 0 1 35 -57V-19A35 35 0 0 1 8 15Z', '#a9b8b3') + [-74, -62, -50, -38].map((y) => r(-30, y, 60, 6, '#3c5254', 3)).join('') + r(-35, -28, 70, 15, 'var(--h)') + r(8, -28, 27, 15, 'var(--c)') + [-6, 5].map((y) => r(-27, y, 54, 5, '#3c5254', 3)).join('') + s('M-22 -70V-40', '#fff', 5, 'opacity=".7"') + c(-46, -30, 7, 'var(--d)') + c(46, -30, 7, 'var(--d)'),
    // a letter in its envelope
    letter: () => g('rotate(-5)', sheet(-74, -86, 148, 96, t(-60, -58, 23, 'Dear Editor,') + lines(-60, -46, [118, 108, 116], 11)) + r(-92, -30, 196, 114, SH, 4) + p('M-98 -38H98V72a4 4 0 0 1-4 4H-94a4 4 0 0 1-4-4Z', '#f1e6c9') + p('M-98 -38L0 30L98 -38V72a4 4 0 0 1-4 4H-94a4 4 0 0 1-4-4Z', P) + p('M-98 76L-20 12L0 26L20 12L98 76Z', PS)
      + r(56, 28, 32, 38, '#fff') + r(59, 31, 26, 32, 'var(--c)') + p('M59 63l9-14 7 8 5-6 5 12z', 'var(--h)') + s('M34 40q6 5 12 0t12 0M34 50q6 5 12 0t12 0', '#6b7d7a', 2)),
    // articles and reports: the front page
    news: () => g('rotate(-4)', r(-94, -76, 184, 160, SH, 3) + r(-94, -82, 184, 160, PS, 3) + r(-100, -88, 184, 160, P, 3) + t(-8, -60, 27, 'The Report', I, 'text-anchor="middle"') + r(-88, -52, 160, 3, I) + r(-88, -42, 160, 11, I) + r(-88, -26, 120, 11, I)
      + r(-88, -6, 84, 66, 'var(--h)') + c(-28, 10, 9, Y) + p('M-88 60V34L-66 14L-46 34L-34 24L-4 48V60Z', 'var(--d)') + lines(4, -6, [68, 64, 68, 58, 66, 62, 40], 10)),
    // descriptive writing: the view
    window: () => r(-62, -76, 124, 142, '#23545f') + p('M-62 -76H62V-34H-62Z', '#4e8f9b') + p('M-62 -40H62V-10H-62Z', '#e9a277') + p('M-62 -16H62V8H-62Z', '#f6cd85') + c(12, 6, 17, '#fff0bd') + p('M-62 8H62V66H-62Z', '#2a7280') + p('M-4 8H30L40 66H-20Z', '#f3c985', 'opacity=".55"') + [[-52, 20, 34], [-30, 32, 44], [22, 26, 34], [-56, 48, 40], [18, 52, 40]].map(([x, y, w]) => r(x, y, w, 3, '#8fc3c8', 2)).join('')
      + p('M-62 8V-12Q-48 -18 -38 -4L-26 8Z', '#143c45') + r(-53, -40, 9, 28, P) + r(-53, -30, 9, 6, '#c23b34') + r(-55, -48, 13, 8, I) + r(-51, -46, 5, 5, Y) + p('M30 30H52L47 38H34Z', I) + p('M40 28V4L52 28Z', P) + p('M38 28V10L29 28Z', PS)
      + `<path fill="${P}" fill-rule="evenodd" d="M-74 -88H74V78H-74ZM-62 -76V-14H-5V-76ZM5 -76V-14H62V-76ZM-62 -5V66H-5V-5ZM5 -5V66H62V-5Z"/>` + p('M62 -76v62H59V-73H5v-3zM-5 -76v62H-8V-73H-62v-3zM62 -5v71H59V-2H5v-3zM-5 -5v71H-8V-2H-62v-3z', '#c9bf9f')
      + [-1, 1].map((k) => g(`scale(${k} 1)`, p('M74 -88L112 -98V90L74 78Z', k < 0 ? 'var(--h)' : 'var(--c)') + [-74, -56, -38, -20, -2, 16, 34, 52].map((y) => p(`M80 ${y}L106 ${y - 4}V${y + 5}L80 ${y + 8}Z`, 'var(--d)', 'opacity=".75"')).join(''))).join('') + r(-90, 78, 180, 13, P, 2) + r(-90, 87, 180, 5, '#c9bf9f'),
    // narrative writing: a story that stands up off the page
    book: () => `<ellipse cx="4" cy="82" rx="132" ry="12" fill="${SH}"/>` + p('M0 44Q-60 26 -122 44L-136 84Q-60 66 0 86Q60 66 136 84L122 44Q60 26 0 44Z', 'var(--d)') + p('M0 38Q-58 20 -116 38L-130 77Q-58 59 0 78Z', P) + p('M0 38Q58 20 116 38L130 77Q58 59 0 78Z', '#efe7d0') + s('M0 38V78', '#c9bf9f', 3)
      + [0, 1, 2].map((i) => s(`M${-108 - i * 4} ${48 + i * 9}Q-60 ${35 + i * 9} -22 ${46 + i * 9}`, L, 3)).join('') + s('M58 66Q86 60 112 66', L, 3)
      + p('M60 -87A18 18 0 1 0 84 -66A20 20 0 0 1 60 -87Z', '#fff0bd') + s('M62 -52V34', PS, 2) + p('M-104 42Q-84 -2 -46 10Q-10 -34 30 4Q66 -12 100 40Q50 24 0 40Q-52 24 -104 42Z', 'var(--h)') + p('M10 12Q34 -6 56 10Q80 14 100 40Q50 24 0 40Z', 'var(--c)')
      + [[-78, 24, 1], [-58, 16, 1.25], [84, 28, 0.9]].map(([x, y, k]) => g(`translate(${x} ${y}) scale(${k})`, r(-2, -4, 4, 10, '#6b4a2a') + p('M0 -40L13 -16H7L16 0H-16L-7 -16H-13Z', '#2f6b57') + p('M0 -40L13 -16H7L16 0H0Z', '#1f4c40'))).join('')
      + r(-22, -30, 48, 56, P) + r(10, -30, 16, 56, PS) + p('M-30 -28L2 -62L34 -28Z', '#c4553d') + p('M2 -62L34 -28H12Z', '#96392a') + r(14, -58, 8, 18, '#96392a') + r(-14, -20, 14, 14, Y) + s('M-7 -20V-6M-14 -13H0', I, 2) + r(-2, 0, 13, 26, I, 2) + p('M-2 26H11Q14 44 34 56Q20 70 26 74L0 78Q-2 60 10 54Q-4 42 -2 26Z', Y),
    // accuracy: ink, and the mark that joins two sentences
    ink: () => `<ellipse cx="2" cy="78" rx="92" ry="10" fill="${SH}"/>` + g('translate(-88 72) rotate(-58)', r(34, -5, 130, 10, 'var(--h)', 5) + r(34, 0, 130, 5, 'var(--d)', 3) + p('M0 0L30 -8H40V8H30Z', '#e8c66a') + p('M0 0L30 0H40V8H30Z', '#b98f35') + s('M8 0H26', I, 1.6))
      + p('M-14 -22H54V-8Q74 -2 74 18V66a10 10 0 0 1-10 10H-24a10 10 0 0 1-10-10V18Q-34 -2 -14 -8Z', '#1d3a4a') + p('M44 -22H54V-8Q74 -2 74 18V66a10 10 0 0 1-10 10H48Z', '#122732') + s('M-24 60V20Q-24 6 -10 0', '#7fa3b3', 5) + r(-20, -46, 80, 26, 'var(--h)', 5) + r(30, -46, 30, 26, 'var(--c)', 5) + r(-6, 8, 54, 56, P, 4) + t(21, 48, 64, ';', '#c23b34', 'text-anchor="middle"'),
    // the whole paper: two hours
    clock: (n) => g('translate(-40 2) rotate(-7)', sheet(-62, -78, 122, 152, t(-48, -50, 21, 'Paper') + (n ? t(-2, 40, 110, n, 'var(--c)', 'text-anchor="middle"') : lines(-48, -30, [92, 84, 90, 70, 88, 60], 14)) + lines(-48, 56, [92], 11)))
      + g('translate(56 14)', c(5, 8, 58, SH) + p('M-38 46L-50 64M38 46L50 64', 'none', 'stroke="var(--d)" stroke-width="11" stroke-linecap="round"') + p('M-44 -32A24 24 0 0 1 -10 -56ZM44 -32A24 24 0 0 0 10 -56Z', 'var(--h)') + c(0, 0, 56, 'var(--d)') + c(-2, -2, 53, 'var(--h)') + c(0, 0, 44, P) + p('M0 0V-38A38 38 0 0 1 33 -19Z', Y)
        + [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((a) => `<path d="M0 -40V${a % 90 ? -36 : -32}" stroke="${I}" stroke-width="${a % 90 ? 2.5 : 4}" transform="rotate(${a})"/>`).join('') + s('M0 0L20 -12', I, 6) + s('M0 0V-30', I, 4) + c(0, 0, 5, '#c23b34')),
    // quizzes: pick one
    quiz: () => g('rotate(-4)', sheet(-92, -78, 184, 158, lines(-76, -62, [150, 96], 12, I, 5) + [0, 1, 2].map((i) => r(-76, -28 + i * 34, 152, 26, i === 1 ? 'var(--h)' : '#f1ead4', 6) + c(-60, -15 + i * 34, 7, i === 1 ? 'var(--d)' : P, `stroke="${I}" stroke-width="2"`) + r(-42, -18 + i * 34, [92, 100, 70][i], 5, i === 1 ? I : L, 2)).join('') + s('M46 18L58 32L84 0', '#c23b34', 8))),
    // things that keep an object company in a page's header
    lamp: () => `<ellipse cx="4" cy="4" rx="62" ry="10" fill="${SH}"/>` + p('M-52 0Q-50 -18 0 -18Q50 -18 52 0Z', Y) + p('M10 -18Q50 -17 52 0H24Z', '#cf9f22') + s('M0 -18L-46 -140L44 -238', '#cf9f22', 11) + s('M-2 -20L-48 -140L42 -237', Y, 6) + c(-46, -140, 10, I) + c(44, -238, 10, I) + g('translate(44 -238) rotate(-34)', p('M-20 -10H20L58 62H-58Z', Y) + p('M4 -10H20L58 62H24Z', '#cf9f22') + `<ellipse cx="0" cy="62" rx="58" ry="11" fill="#fff6d4"/>` + r(-20, -24, 40, 16, '#cf9f22', 6)),
    mug: () => `<ellipse cx="4" cy="42" rx="44" ry="8" fill="${SH}"/>` + g('translate(-12 -30) rotate(-104)', pencil(84)) + s('M8 -30L20 -92', '#c23b34', 9) + s('M22 -30L46 -84', '#e8c66a', 8) + s('M36 -16Q62 -14 56 8Q52 24 34 24', '#e4eae7', 8) + p('M-36 -34H38L34 34Q34 42 26 42H-24Q-32 42 -32 34Z', '#e4eae7') + p('M14 -34H38L34 34Q34 42 26 42H10Z', '#b3c1bc') + `<ellipse cx="1" cy="-34" rx="37" ry="7" fill="#33494a"/>`,
    // checklist
    clip: () => g('rotate(4)', r(-66, -74, 144, 166, SH, 8) + r(-74, -82, 144, 166, 'var(--h)', 8) + r(-60, -64, 116, 136, P, 2) + r(-30, -92, 56, 26, '#cfd8d5', 5) + r(-18, -98, 32, 14, '#94a5a0', 5) + [0, 1, 2, 3].map((i) => r(-48, -44 + i * 28, 16, 16, '#fff', 3, `stroke="${I}" stroke-width="2.5"`) + r(-22, -38 + i * 28, [66, 54, 62, 44][i], 5, L, 2) + (i < 3 ? s(`M-46 ${-38 + i * 28}l6 7l12 -16`, '#c23b34', 4.5) : '')).join('')),
    // past papers
    stack: () => [[10, 24, 7, '#d8cfb4'], [-6, 12, -5, PS], [2, 0, 2, P]].map(([x, y, a, f], i) => g(`translate(${x} ${y}) rotate(${a})`, r(-66, -78, 140, 148, SH, 3) + r(-72, -84, 140, 148, f, 3) + (i === 2 ? r(-72, -84, 140, 34, 'var(--h)', 3) + t(-58, -59, 24, '0500') + lines(-58, -34, [112, 100, 108, 84], 13) + r(-58, 24, 112, 26, '#f1ead4', 3) + t(-50, 43, 18, 'June 2024') : ''))).join(''),
  };

  const BOX = { scis: [-146, -86, 280, 206], window: [-140, -108, 280, 206], mag: [-128, -92, 280, 206], high: [-124, -80, 280, 206], specs: [-140, -112, 280, 206], own: [-124, -96, 280, 206] };
  // an object alone, trimmed to itself, for a picture slot of the page format (../format.css)
  const pic = (name, arg) => `<svg class="qa" viewBox="${(BOX[name] || [-140, -106, 280, 206]).join(' ')}" aria-hidden="true" focusable="false">${(O[name] || O.mag)(arg)}</svg>`;

  /* The picture side of a page's header: the object, large, on the desk of the opening picture, under a lamp. The wall and the desk
     are the header's own background (studio-look.css), so they run the whole width; this is drawn 900 by 300, the desk's edge at 238. */
  const SIDE = [() => g('translate(838 226) scale(.92)', O.mug()), () => g('translate(828 176) scale(.68)', O.ink()), () => [[112, 26, 'var(--h)', 'var(--c)'], [92, 22, '#f0c24a', '#b9862a'], [102, 18, '#e9e2cf', '#bdb397']].map(([w, h, a, b], i, all) => { const y = 262 - all.slice(0, i + 1).reduce((n, k) => n + k[1], 0), x = 784 + (i % 2) * 7; return (i ? '' : `<ellipse cx="842" cy="262" rx="70" ry="7" fill="${SH}"/>`) + r(x, y, w, h, b, 3) + r(x, y, w, h - 5, a, 3) + r(x + 12, y, 7, h, 'rgba(8,22,24,.35)') + r(x + w - 8, y + 4, 8, h - 9, P); }).join('')];
  const UP = { ink: 1, typewriter: 1, mic: 1, window: 0, book: 1, type: 1 };   // 1 stands on the desk; the window is in the wall; the rest are papers, held up a little higher
  const band = (name, arg) => {
    const [x, y, w, h] = BOX[name] || [-140, -106, 280, 206], k = name === 'typewriter' ? 1.22 : name === 'window' ? 1.2 : 1.3, up = UP[name] ? 270 : name === 'window' ? 232 : 262, side = SIDE[name === 'ink' ? 2 : name.length % 3];
    return `<div class="bd" aria-hidden="true"><svg viewBox="0 0 900 300" preserveAspectRatio="xMaxYMax slice" focusable="false">${p('M436 34L330 262H880L500 22Z', '#fff3c0', 'opacity=".13" class="bd-lamp"')}<ellipse cx="612" cy="264" rx="250" ry="24" fill="#ffd693" opacity=".3"/>
      ${name === 'window' ? '' : g('translate(396 262) scale(.98)', O.lamp(), 'class="bd-lamp"')}<svg class="bd-it" x="${614 - w * k / 2}" y="${up - h * k}" width="${w * k}" height="${h * k}" viewBox="${x} ${y} ${w} ${h}" overflow="visible">${(O[name] || O.mag)(arg)}</svg>${g('', side(), 'class="bd-side"').replace('transform="" ', '')}</svg></div>`;
  };

  window.EnglishArt = { pic, band };
})();
