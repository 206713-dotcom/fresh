// Lesson figures for topics 1 (Data representation) and 2 (Data transmission). One idea per picture, placed under the
// note it explains. Drawn with fig-kit.js; the device icons below are defined once and reused so they look the same everywhere.
import {fig as kitFig, T, TL, box, circle, path, line, tag, step, arrow, curve, lead, fact, cells, table, C, INK, MUTE, MONO} from './fig-kit.js';

/* ---------- shared parts ---------- */
// The site's older diagram rule (.dg text { fill: … } in visual.css) repaints every label in one ink colour, which hides the white
// numbers on step badges and dark cells. An inline style on each label keeps the colour the kit gave it.
const fig = (h, body, label) => kitFig(h, body.replace(/<text ([^>]*?)fill="([^"]+)"/g, '<text $1fill="$2" style="fill:$2"'), label);
const g = (x, y, s, body) => `<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`;
const dot = (cx, cy, r, f) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${f}"/>`;
// text turned to read bottom-to-top, centred on (x, y)
const vtext = (x, y, s, o = {}) => `<g transform="rotate(-90 ${x} ${y})">${T(x, y, s, {a: 'middle', ...o})}</g>`;
// a row of big bit cells. o.col(v, i) names the colour of each cell: a kit colour, 'white' or 'dark'
const bits = (x, y, vals, o = {}) => { const cw = o.cw || 60, w = o.w || cw - 6, h = o.h || 54, z = o.z || 26;
  return [...vals].map((v, i) => { const c = o.col ? o.col(v, i) : (v === '1' ? 'teal' : 'white');
    return box(x + i * cw, y, w, h, c === 'white' ? 'grey' : c, {r: 7, fill: c === 'white' ? '#fff' : undefined})
      + T(x + i * cw + w / 2, y + h / 2 + z * .35, v, {z, w: 700, a: 'middle', m: true, c: c === 'dark' ? '#fff' : INK}); }).join(''); };
const tick = (cx, cy, s = 1) => `<path d="M${cx - 9 * s} ${cy} l${6 * s} ${7 * s} l${12 * s} ${-15 * s}" fill="none" stroke="${C.green[1]}" stroke-width="${4.5 * s}" stroke-linecap="round" stroke-linejoin="round"/>`;
const cross = (cx, cy, s = 1) => `<path d="M${cx - 8 * s} ${cy - 8 * s} l${16 * s} ${16 * s} M${cx + 8 * s} ${cy - 8 * s} l${-16 * s} ${16 * s}" fill="none" stroke="${C.red[1]}" stroke-width="${4.5 * s}" stroke-linecap="round"/>`;
// an upside-down U bracket (open = 'down') or a U bracket (open = 'up') spanning x1..x2 at y
const bracket = (x1, x2, y, c = 'yellow', open = 'up') => path(`M${x1} ${y} v${open === 'up' ? 10 : -10} H${x2} v${open === 'up' ? -10 : 10}`, c, {fill: 'none', sw: 3});

// a desktop computer: monitor, stand and base. Centre of the screen is (cx, cy)
const pc = (cx, cy, c = 'teal') => box(cx - 11, cy + 34, 22, 14, 'grey', {r: 0}) + box(cx - 34, cy + 46, 68, 10, 'grey', {r: 5})
  + box(cx - 56, cy - 40, 112, 76, 'grey', {r: 10}) + box(cx - 46, cy - 30, 92, 56, c, {r: 5, sw: 2});
// a router: flat case, two aerials, status lights
const router = (cx, cy) => line(cx - 24, cy - 12, cx - 32, cy - 38, 'grey', {sw: 4}) + line(cx + 24, cy - 12, cx + 32, cy - 38, 'grey', {sw: 4})
  + dot(cx - 32, cy - 38, 4.5, C.grey[1]) + dot(cx + 32, cy - 38, 4.5, C.grey[1]) + box(cx - 42, cy - 14, 84, 32, 'grey', {r: 9})
  + dot(cx - 24, cy + 2, 4.5, C.green[1]) + dot(cx - 9, cy + 2, 4.5, C.green[1]) + dot(cx + 6, cy + 2, 4.5, C.yellow[1]) + line(cx + 20, cy + 2, cx + 30, cy + 2, 'grey', {sw: 4});
// a key lying flat, bow on the left, centred on (cx, cy)
const key = (cx, cy, c = 'purple', s = 1) => g(cx, cy, s, path('M-8 -5 H36 V5 H30 V15 H22 V5 H16 V12 H9 V5 H-8 Z', c) + circle(-20, 0, 16, c)
  + `<circle cx="-23" cy="0" r="5.5" fill="#fff" stroke="${C[c][1]}" stroke-width="2.5"/>`);
// a closed padlock centred on (cx, cy)
const padlock = (cx, cy, c = 'purple', s = 1) => g(cx, cy, s, path('M-11 -6 V-15 A11 11 0 0 1 11 -15 V-6', c, {fill: 'none', sw: 5})
  + box(-18, -6, 36, 30, c, {r: 6}) + dot(0, 6, 4.2, C[c][1]) + line(0, 6, 0, 15, c, {sw: 3.5}));
// a sheet of paper with a folded corner and a few lines of writing
const page = (x, y, w, h, c, lines = [], o = {}) => { const f = 22;
  return path(`M${x} ${y + 8} a8 8 0 0 1 8 -8 H${x + w - f} L${x + w} ${y + f} V${y + h - 8} a8 8 0 0 1 -8 8 H${x + 8} a8 8 0 0 1 -8 -8 Z`, c, {fill: o.fill || '#fff'})
    + path(`M${x + w - f} ${y} V${y + f} H${x + w} Z`, c)
    + lines.map((s, i) => T(x + 14, y + (o.top || 44) + i * (o.lh || 28), s, {z: o.z || 17, m: true, w: 600, c: o.ink || INK})).join(''); };
// a person: head and shoulders
const person = (cx, cy, c = 'teal') => path(`M${cx - 40} ${cy + 42} a40 36 0 0 1 80 0 Z`, c) + circle(cx, cy - 20, 21, c);
// a small packet: header | payload (with its number) | trailer, the same colours as the big packet figure
const packet = (cx, cy, n) => box(cx - 30, cy - 17, 60, 34, 'teal', {r: 6}) + `<path d="M${cx - 30} ${cy - 11} a6 6 0 0 1 6 -6 h8 v34 h-8 a6 6 0 0 1 -6 -6 Z" fill="${C.blue[0]}" stroke="${C.blue[1]}" stroke-width="2.5"/>`
  + `<path d="M${cx + 30} ${cy - 11} a6 6 0 0 0 -6 -6 h-4 v34 h4 a6 6 0 0 0 6 -6 Z" fill="${C.purple[0]}" stroke="${C.purple[1]}" stroke-width="2.5"/>` + T(cx + 2, cy + 7, n, {z: 19, w: 700, a: 'middle'});
// a clock face (the ARQ timer)
const clock = (cx, cy) => circle(cx, cy, 14, 'purple', {fill: '#fff'}) + line(cx, cy, cx, cy - 8, 'purple', {sw: 3}) + line(cx, cy, cx + 6, cy + 3, 'purple', {sw: 3});

/* ---------- 1.1 Number systems ---------- */
const PV = [128, 64, 32, 16, 8, 4, 2, 1];
const f11a = () => { const b = '10110101', x0 = 150, cw = 64, cx = i => x0 + i * cw + 29;
  let s = T(24, 54, 'Place value', {z: 16, c: MUTE}) + T(24, 118, 'Bit', {z: 16, c: MUTE});
  s += PV.map((v, i) => tag(cx(i), 48, v, 'blue', {z: 18, w: 58, m: true})).join('');
  s += bits(x0, 78, b, {cw, w: 58, h: 64, z: 32});
  [...b].forEach((v, i) => { if (v === '1') s += arrow(cx(i), 150, cx(i), 190, 'teal', {sw: 5}) + T(cx(i), 220, PV[i], {z: 23, w: 700, a: 'middle', m: true}); });
  s += bracket(x0, x0 + 7 * cw + 58, 232, 'teal') + arrow(cx(3) + 32, 244, cx(3) + 32, 268, 'teal', {sw: 5});
  s += fact(cx(3) + 32, 274, '128 + 32 + 16 + 4 + 1 = 181', {z: 22, m: true, w: 420});
  return fig(340, s, 'Eight bit cells 1 0 1 1 0 1 0 1 with the place values 128 to 1 above them. The place values under each 1 are added: 128 + 32 + 16 + 4 + 1 = 181'); };

const f11b = () => { const cw = 64, x1 = 112, x2 = 404, mid = x => x + (3 * cw + 58) / 2;
  let s = T(24, 86, 'Binary', {z: 16, c: MUTE}) + T(24, 240, 'Hex', {z: 16, c: MUTE});
  [x1, x2].forEach((x, k) => {
    s += [8, 4, 2, 1].map((v, i) => T(x + i * cw + 29, 38, v, {z: 17, c: C.blue[1], w: 600, a: 'middle', m: true})).join('');
    s += bits(x, 48, k ? '0101' : '1011', {cw, w: 58, h: 60, z: 30});
    s += bracket(x, x + 3 * cw + 58, 116) + arrow(mid(x), 128, mid(x), 186, 'yellow', {sw: 6});
    s += T(mid(x) + 18, 162, k ? '4 + 1 = 5' : '8 + 2 + 1 = 11', {z: 17, c: MUTE, m: true, w: 600});
    s += box(mid(x) - 44, 194, 88, 72, 'green', {r: 12}) + T(mid(x), 245, k ? '5' : 'B', {z: 42, w: 700, a: 'middle', m: true});
  });
  s += T(mid(x1) + 58, 236, '11 is B', {z: 16, c: MUTE});
  s += fact(360, 296, '1011 0101₂  =  B5₁₆', {z: 23, w: 300});
  return fig(366, s, 'The byte 1011 0101 split into two nibbles. 1011 is 8 + 2 + 1 = 11, which is hex B. 0101 is 4 + 1 = 5. So the byte is B5 in hexadecimal'); };

const f11c = () => { const x0 = 188, cw = 60, cx = i => x0 + i * cw + 27, top = '00010110', bot = '01011000';
  let s = tag(cx(3) + 30, 32, 'Logical shift left by 2 places', 'blue', {z: 18, w: 310});
  s += T(24, 88, 'Before', {z: 16, c: MUTE}) + T(24, 116, '22', {z: 26, w: 700, m: true});
  s += bits(x0, 66, top, {cw});
  for (let i = 0; i < 8; i++) s += i < 2 ? arrow(cx(i), 126, cx(i - 2), 220, 'red', {sw: 4, dash: '1 9'}) : arrow(cx(i), 126, cx(i - 2), 220, 'blue', {sw: 4});
  s += [-2, -1].map(i => box(cx(i) - 27, 226, 54, 54, 'red', {r: 7, fill: '#fff', dash: '6 5'}) + T(cx(i), 262, '0', {z: 26, w: 700, a: 'middle', m: true, c: C.red[1]})).join('');
  s += bits(x0, 226, bot, {cw, col: (v, i) => i > 5 ? 'yellow' : v === '1' ? 'teal' : 'white'});
  s += TL(cx(-1.5), 304, ['pushed off the', 'left end: lost'], {z: 15, a: 'middle', c: C.red[1], w: 600, lh: 19});
  s += TL(cx(6.5), 304, ['0s fill the', 'empty places'], {z: 15, a: 'middle', c: C.yellow[1], w: 600, lh: 19});
  s += fact(cx(2.5), 296, 'After: 88   (22 × 4 = 88)', {z: 18, w: 280});
  return fig(350, s, 'A logical left shift by two places. 00010110, which is 22, becomes 01011000, which is 88. Every bit moves two places left, the two left-most bits are lost and two 0s fill the right'); };

const f11d = () => { const x0 = 236, cw = 56, cx = i => x0 + i * cw + 25, rows = [['00101101', 64], ['11010010', 144], ['11010011', 224]];
  let s = ['−128', 64, 32, 16, 8, 4, 2, 1].map((v, i) => tag(cx(i), 34, v, i ? 'blue' : 'yellow', {z: 16, w: 50, m: true})).join('');
  rows.forEach(([b, y], r) => { s += bits(x0, y, b, {cw, w: 50, h: 46, z: 24, col: (v, i) => r === 2 && i === 0 ? 'yellow' : v === '1' ? 'teal' : 'white'}); });
  s += arrow(cx(3) + 28, 114, cx(3) + 28, 140, 'grey', {sw: 5}) + arrow(cx(3) + 28, 194, cx(3) + 28, 220, 'grey', {sw: 5});
  s += step(40, 87, 1) + TL(66, 82, ['Write +45', 'in 8 bits'], {z: 17, lh: 21}) + step(40, 167, 2) + TL(66, 162, ['Flip (invert)', 'every bit'], {z: 17, lh: 21}) + step(40, 247, 3) + T(66, 253, 'Add 1', {z: 17});
  s += fact(360, 290, '−128 + 64 + 16 + 2 + 1 = −45', {z: 21, m: true, w: 420});
  return fig(354, s, 'Finding minus 45 in 8-bit two’s complement. Step 1: plus 45 is 00101101. Step 2: flip every bit to get 11010010. Step 3: add 1 to get 11010011. The left-most bit is worth minus 128'); };

/* ---------- 1.2 Text, sound and images ---------- */
const f12a = () => { let s = '';
  // the key cap
  s += box(34, 96, 116, 116, 'grey', {r: 18}) + box(48, 104, 88, 86, 'grey', {r: 12, fill: '#fff'}) + T(92, 166, 'A', {z: 50, w: 700, a: 'middle'});
  s += arrow(162, 152, 216, 152, 'blue', {sw: 8});
  s += box(228, 106, 108, 92, 'yellow', {r: 12}) + T(282, 168, '65', {z: 46, w: 700, a: 'middle', m: true});
  s += arrow(348, 152, 396, 152, 'blue', {sw: 8});
  s += bits(408, 126, '01000001', {cw: 36, w: 31, h: 52, z: 22});
  s += step(92, 60, 1) + step(282, 60, 2) + step(550, 60, 3);
  s += T(92, 242, 'key pressed', {a: 'middle', w: 600}) + T(282, 242, 'character code', {a: 'middle', w: 600}) + T(550, 242, 'stored as binary', {a: 'middle', w: 600});
  s += fact(360, 270, 'The codes run in order: A = 65, B = 66, C = 67 …', {z: 17});
  return fig(330, s, 'Pressing the A key: the character set gives A the code 65, and 65 is stored as the binary pattern 01000001'); };

const f12b = () => { const X = t => 112 + t * 48, Y = v => 316 - v * 34, lev = t => 3.5 + 2.4 * Math.sin(t * .62 + .3) + .9 * Math.sin(t * 1.7 + 1.2);
  let s = '';
  for (let v = 0; v <= 7; v++) s += `<line x1="96" y1="${Y(v)}" x2="664" y2="${Y(v)}" stroke="${C.grey[0]}" stroke-width="1.5"/>` + T(84, Y(v) + 5, v, {z: 14, c: MUTE, a: 'end', m: true});
  s += arrow(96, 320, 96, 44, 'grey', {sw: 3}) + arrow(92, 316, 690, 316, 'grey', {sw: 3});
  let d = ''; for (let t = -.3; t <= 11.31; t += .1) d += `${d ? 'L' : 'M'}${X(t).toFixed(1)} ${Y(lev(t)).toFixed(1)}`;
  s += `<path d="${d}" fill="none" stroke="${C.blue[1]}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
  const q = []; for (let k = 0; k < 12; k++) { const v = Math.round(lev(k)); q.push(v);
    s += line(X(k), 316, X(k), Y(v), 'teal', {sw: 5}) + circle(X(k), Y(v), 7, 'teal', {fill: C.teal[1]}) + T(X(k), 344, v.toString(2).padStart(3, '0'), {z: 15, a: 'middle', m: true, w: 600}); }
  s += vtext(40, 180, 'Amplitude', {z: 16, c: MUTE, w: 600}) + T(388, 376, 'Time: one sample at every regular interval', {z: 16, c: MUTE, a: 'middle', w: 600});
  s += T(24, 344, 'stored:', {z: 14, c: MUTE});
  return {s, q, X, Y, lev}; };
const f12bFig = () => { const {s, q, X, Y, lev} = f12b();
  // label the wave at its first peak and one sample away from it
  const pk = 3.5;
  let out = s + tag(250, 30, 'analogue sound wave', 'blue', {z: 16}) + lead(262, 46, X(pk), Y(lev(pk)) - 3);
  out += tag(566, 30, 'sample', 'teal', {z: 16, w: 96}) + lead(580, 46, X(11) - 3, Y(q[11]) - 6);
  return fig(392, out, 'A smooth analogue sound wave on amplitude and time axes. Twelve samples are taken at regular intervals, and each sample height is rounded to one of eight levels and stored as a 3-bit binary number'); };

const f12c = () => { const px = 32, gx = 78, gy = 62, cols = ['#ffffff', '#ffc2c7', '#e0453a', '#8f1d1d'];
  const map = ['00000000', '02200220', '21222222', '22222223', '02222230', '00222300', '00023000', '00000000'];
  let s = map.map((row, r) => [...row].map((v, c) => `<rect x="${gx + c * px}" y="${gy + r * px}" width="${px}" height="${px}" fill="${cols[v]}" stroke="#c3cfcb" stroke-width="1.5"/>`).join('')).join('');
  s += box(gx, gy, 8 * px, 8 * px, 'grey', {r: 0, fill: 'none', sw: 3});
  s += arrow(gx, 42, gx + 8 * px, 42, 'blue', {sw: 3, both: true}) + T(gx + 4 * px, 28, '8 pixels wide', {z: 16, a: 'middle', w: 600});
  s += arrow(54, gy, 54, gy + 8 * px, 'blue', {sw: 3, both: true}) + vtext(38, gy + 4 * px, '8 pixels high', {z: 16, w: 600});
  s += T(gx + 4 * px, 348, 'resolution = 8 × 8 = 64 pixels', {z: 16, a: 'middle', c: MUTE, w: 600});
  // colour key: 2 bits per pixel
  s += T(560, 46, 'Colour depth: 2 bits per pixel', {z: 17, a: 'middle', w: 600});
  s += cols.map((f, k) => `<rect x="474" y="${66 + k * 56}" width="50" height="44" rx="6" fill="${f}" stroke="${C.grey[1]}" stroke-width="2.5"/>` + T(548, 98 + k * 56, k.toString(2).padStart(2, '0'), {z: 28, w: 700, m: true})).join('');
  const hx = gx + 7 * px, hy = gy + 2 * px;
  s += `<rect x="${hx}" y="${hy}" width="${px}" height="${px}" fill="none" stroke="${INK}" stroke-width="3"/>` + lead(470, 66 + 2 * 56 + 22, hx + px, hy + px / 2);
  s += fact(560, 300, '2² = 4 possible colours', {z: 17});
  return fig(370, s, 'An 8 by 8 pixel bitmap of a heart drawn with four colours. Each pixel stores a 2-bit code, 00, 01, 10 or 11, so the colour depth is 2 bits and there are 4 possible colours'); };

/* ---------- 1.3 Data storage and compression ---------- */
const f13a = () => { const units = [['bit', '0 or 1'], ['nibble', '4 bits'], ['byte', '8 bits'], ['KiB', '1024 bytes'], ['MiB', '1024 KiB'], ['GiB', '1024 MiB']], mult = ['× 4', '× 2', '× 1024', '× 1024', '× 1024'];
  let s = fact(296, 22, 'From KiB upwards, each unit is 1024 × the one before', {z: 16, w: 500});
  units.forEach(([n, sub], i) => { const x = 24 + i * 114, h = 60 + i * 38, y = 300 - h;
    s += box(x, y, 100, h, i < 3 ? 'teal' : 'blue') + T(x + 50, y + 29, n, {z: 21, w: 700, a: 'middle'}) + T(x + 50, y + 50, sub, {z: 15, a: 'middle', c: MUTE}); });
  s += arrow(24, 338, 698, 338, 'grey', {sw: 5});
  s += mult.map((m, i) => tag(131 + i * 114, 338, m, 'yellow', {z: 16, w: i < 2 ? 60 : 84})).join('');
  return fig(376, s, 'A staircase of data units getting bigger: bit, nibble (4 bits), byte (8 bits), kibibyte (1024 bytes), mebibyte (1024 KiB), gibibyte (1024 MiB)'); };

const f13b = () => { let s = '';
  // the photo
  s += `<rect x="70" y="64" width="240" height="180" fill="${C.blue[0]}"/>` + dot(250, 106, 22, '#ffd75e');
  s += `<path d="M70 244 V196 Q130 150 190 196 T310 176 V244 Z" fill="#8fd694"/><path d="M70 244 V226 Q150 190 230 222 T310 214 V244 Z" fill="#5fb96a"/>`;
  s += box(70, 64, 240, 180, 'grey', {r: 3, fill: 'none', sw: 3});
  s += arrow(70, 44, 310, 44, 'blue', {sw: 3, both: true}) + T(190, 30, '800 pixels', {z: 16, a: 'middle', w: 600});
  s += arrow(48, 64, 48, 244, 'blue', {sw: 3, both: true}) + vtext(32, 154, '600 pixels', {z: 16, w: 600});
  s += `<rect x="183" y="225" width="13" height="13" fill="#fff" stroke="${INK}" stroke-width="2.5"/>` + line(189.5, 240, 189.5, 280, 'dark', {sw: 1.5, edge: MUTE});
  s += bits(71, 284, '10010110', {cw: 30, w: 26, h: 32, z: 17, col: () => 'yellow'});
  s += T(190, 342, 'each pixel: 8 bits (colour depth)', {z: 15, a: 'middle', c: MUTE, w: 600});
  // the working
  const st = (y, n, lab, l1, l2) => step(368, y + 22, n) + T(396, y, lab, {z: 15, c: MUTE}) + T(396, y + 27, l1, {z: 18, m: true, w: 600}) + (l2 ? T(396, y + 53, l2, {z: 18, m: true, w: 600}) : '');
  s += st(50, 1, 'width × height × colour depth', '800 × 600 × 8', '= 3 840 000 bits');
  s += st(150, 2, 'bits to bytes: divide by 8', '3 840 000 ÷ 8', '= 480 000 bytes');
  s += st(250, 3, 'bytes to KiB: divide by 1024', '480 000 ÷ 1024');
  s += tag(500, 326, '= 468.75 KiB', 'green', {z: 19, m: true, w: 208});
  return fig(366, s, 'A photo 800 pixels wide and 600 pixels high where each pixel stores 8 bits. Working: 800 × 600 × 8 = 3 840 000 bits, divided by 8 is 480 000 bytes, divided by 1024 is 468.75 KiB'); };

const f13c = () => { const seq = 'WWWWWWBBBWWWWBBBBBBB', x0 = 32, cw = 33, runs = [[0, 6, 'W'], [6, 3, 'B'], [9, 4, 'W'], [13, 7, 'B']];
  let s = T(32, 38, 'Original data: 20 values', {z: 17, w: 600});
  s += bits(x0, 52, seq, {cw, w: 29, h: 42, z: 18, col: v => v === 'W' ? 'white' : 'dark'});
  runs.forEach(([a, n, v], k) => { const xl = x0 + a * cw, xr = x0 + (a + n - 1) * cw + 29, cx = (xl + xr) / 2;
    s += bracket(xl, xr, 102) + arrow(cx, 114, cx, 168, 'yellow', {sw: 6});
    s += box(cx - 49, 176, 47, 54, 'yellow', {r: 8}) + T(cx - 25.5, 213, n, {z: 28, w: 700, a: 'middle', m: true});
    s += box(cx + 2, 176, 47, 54, v === 'W' ? 'grey' : 'dark', {r: 8, fill: v === 'W' ? '#fff' : undefined}) + T(cx + 25.5, 213, v, {z: 28, w: 700, a: 'middle', m: true, c: v === 'W' ? INK : '#fff'});
    if (!k) s += T(cx - 25.5, 252, 'count', {z: 15, a: 'middle', c: MUTE, w: 600}) + T(cx + 25.5, 252, 'value', {z: 15, a: 'middle', c: MUTE, w: 600}); });
  s += fact(400, 268, 'Run-length encoded: 8 values instead of 20', {z: 17});
  return fig(326, s, 'Twenty values: six W, three B, four W, seven B. Each run is replaced by a count and the value, giving 6 W 3 B 4 W 7 B, which is 8 values'); };

/* ---------- 2.1 Types and methods of data transmission ---------- */
const f21a = () => { const parts = [[50, 190, 'blue', 'Header', 'control information', ['destination IP address', 'source IP address', 'packet number']], [240, 270, 'teal', 'Payload', 'the data being carried', ['the actual data:', 'one chunk of the file']], [510, 160, 'purple', 'Trailer', 'end of the packet', ['end-of-packet marker', 'error-checking value', '(e.g. checksum or CRC)']]];
  let s = '';
  parts.forEach(([x, w, c]) => { s += path(`M${x} 74 l24 -24 h${w} l-24 24 Z`, c, {fill: '#fff'}) + `<path d="M${x} 74 l24 -24 h${w} l-24 24 Z" fill="${C[c][0]}" opacity=".55"/>`; });
  s += path('M670 74 l24 -24 v100 l-24 24 Z', 'purple', {fill: C.purple[1]});
  parts.forEach(([x, w, c, n, sub, list]) => { const cx = x + w / 2;
    s += box(x, 74, w, 100, c, {r: 0}) + T(cx, 118, n, {z: 24, w: 700, a: 'middle'}) + T(cx, 144, sub, {z: 15, a: 'middle', c: MUTE, w: 600});
    s += lead(cx, 206, cx, 162) + TL(cx, 228, list, {z: 16, a: 'middle', lh: 23}); });
  return fig(304, s, 'A packet drawn as a long parcel in three sections. Header: destination IP address, source IP address and packet number. Payload: the actual data. Trailer: end-of-packet marker and an error-checking value'); };

const f21b = () => { const R = {a: [214, 196], b: [360, 76], c: [360, 318], d: [506, 196]};
  const seg = (p, q, pad = 54, pad2 = pad) => { const dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy); return [p[0] + dx / L * pad, p[1] + dy / L * pad, q[0] - dx / L * pad2, q[1] - dy / L * pad2]; };
  let s = line(360, 100, 360, 284, 'grey', {sw: 4, dash: '2 9'});
  s += arrow(142, 196, 168, 196, 'grey', {sw: 6}) + arrow(552, 196, 578, 196, 'grey', {sw: 6});
  s += arrow(...seg(R.a, R.b, 52, 50), 'blue', {sw: 6}) + arrow(...seg(R.b, R.d, 50, 54), 'blue', {sw: 6});
  s += arrow(...seg(R.a, R.c, 52, 60), 'teal', {sw: 6}) + arrow(...seg(R.c, R.d, 50, 50), 'teal', {sw: 6});
  s += Object.values(R).map(([x, y]) => router(x, y)).join('');
  s += pc(84, 190) + pc(636, 190) + T(84, 196, 'Sender', {z: 16, a: 'middle', w: 600}) + T(636, 196, 'Receiver', {z: 16, a: 'middle', w: 600});
  s += packet(256, 110, 3) + packet(464, 110, 1) + packet(464, 284, 2);
  s += TL(84, 276, ['file split into', 'packets 1, 2, 3'], {z: 15, a: 'middle', c: MUTE, w: 600, lh: 19}) + TL(636, 276, ['put back in order', 'by packet number'], {z: 15, a: 'middle', c: MUTE, w: 600, lh: 19});
  s += tag(360, 376, 'each router picks the next step for a packet', 'grey', {z: 15, w: 340});
  return fig(408, s, 'A sender and a receiver joined by four routers. Packets 1 and 3 travel along the top route and packet 2 along the bottom route, then the receiver puts them back in order using the packet numbers'); };

const f21c = () => { const b = '10110010';
  const tower = (x, name) => box(x, 54, 96, 346, 'grey', {r: 12}) + line(x + 22, 76, x + 74, 76, 'grey', {sw: 4}) + line(x + 22, 88, x + 74, 88, 'grey', {sw: 4}) + dot(x + 48, 122, 7, C.green[1]) + T(x + 48, 164, name, {z: 16, a: 'middle', w: 600});
  let s = tower(24, 'Sender') + tower(600, 'Receiver');
  s += tag(360, 40, 'Serial: one bit at a time on one wire', 'teal', {z: 16, w: 372});
  s += arrow(120, 100, 598, 100, 'blue', {sw: 5}) + bits(210, 82, b, {cw: 36, w: 31, h: 36, z: 19});
  s += tag(360, 176, 'Parallel: 8 bits at once on 8 wires', 'teal', {z: 16, w: 372});
  [...b].forEach((v, i) => { const y = 218 + i * 23; s += arrow(120, y, 598, y, 'blue', {sw: 3}) + box(342, y - 10, 36, 20, v === '1' ? 'teal' : 'grey', {r: 5, sw: 2, fill: v === '1' ? undefined : '#fff'}) + T(360, y + 5, v, {z: 15, w: 700, a: 'middle', m: true}); });
  return fig(420, s, 'Two computers joined two ways. Serial: the bits 1 0 1 1 0 0 1 0 follow one another along a single wire. Parallel: the same eight bits travel side by side at the same time along eight wires'); };

/* ---------- 2.2 Methods of error detection ---------- */
const f22a = () => { const x0 = 90, cw = 68, cx = i => x0 + i * cw + 31, b = '01011001';
  let s = tag(cx(0), 40, 'parity bit', 'yellow', {z: 16, w: 100}) + line(cx(0), 56, cx(0), 82, 'yellow', {sw: 3});
  s += bracket(x0 + cw, x0 + 7 * cw + 62, 76, 'teal', 'down') + T(cx(4), 54, '7 data bits', {z: 17, a: 'middle', w: 600});
  s += bits(x0, 86, b, {cw, w: 62, h: 64, z: 32, col: (v, i) => !i ? 'yellow' : v === '1' ? 'teal' : 'white'});
  let n = 0; [...b].forEach((v, i) => { if (i && v === '1') s += step(cx(i), 178, ++n, 'green'); });
  s += T(cx(0), 184, 'count the 1s', {z: 15, a: 'middle', c: MUTE, w: 600});
  s += fact(360, 216, 'Even parity: there are already four 1s, so the parity bit is 0', {z: 17, w: 530});
  return fig(300, s, 'A byte of eight cells: 0 1 0 1 1 0 0 1. The first cell is the parity bit. The seven data bits contain four 1s, which is already even, so with even parity the parity bit is 0'); };

const f22b = () => { const rows = [['Byte 1', '10110100'], ['Byte 2', '01010101'], ['Byte 3', '11101001'], ['Byte 4', '00011110'], ['Parity byte', '00011110']], x0 = 178, cw = 50, cx = i => x0 + i * cw + 22, ry = r => 58 + r * 44 + (r === 4 ? 10 : 0);
  let s = ['1 (P)', 2, 3, 4, 5, 6, 7, 8].map((h, i) => T(cx(i), 44, h, {z: i ? 16 : 15, a: 'middle', c: MUTE, w: 600})).join('') + T(596, 44, 'Row check', {z: 15, c: MUTE, w: 600});
  s += `<rect x="${x0 - 8}" y="${ry(2) - 5}" width="${8 * cw + 10}" height="48" rx="8" fill="${C.red[0]}" opacity=".6"/><rect x="${cx(4) - 27}" y="50" width="54" height="${ry(4) + 38 + 6 - 50}" rx="8" fill="${C.red[0]}" opacity=".6"/>`;
  rows.forEach(([name, b], r) => { const y = ry(r);
    s += T(x0 - 18, y + 25, name, {z: 16, a: 'end', w: 600});
    s += bits(x0, y, b, {cw, w: 44, h: 38, z: 20, col: (v, i) => r === 2 && i === 4 ? 'red' : r === 4 ? 'purple' : 'white'});
    const odd = [...b].filter(v => v === '1').length % 2;
    s += odd ? cross(608, y + 19) + T(626, y + 25, 'odd', {z: 16, w: 700, c: C.red[1]}) : tick(608, y + 20) + T(626, y + 25, 'even', {z: 16, w: 600, c: C.green[1]}); });
  s += T(x0 - 18, 312, 'Column check', {z: 15, a: 'end', c: MUTE, w: 600});
  for (let i = 0; i < 8; i++) { const odd = rows.reduce((n, r) => n + +r[1][i], 0) % 2; s += odd ? cross(cx(i), 306) : tick(cx(i), 307); }
  s += fact(360, 336, 'Byte 3 and column 5 are odd: they cross at the wrong bit', {z: 16, w: 470});
  return fig(390, s, 'An even-parity block of four bytes and a parity byte. Every row and column has an even number of 1s except byte 3 and column 5, which are highlighted and cross at the bit that is wrong'); };

const f22c = () => { const d = '978030640615', x0 = 112, cw = 44, cx = i => x0 + i * cw + 20;
  let s = T(x0, 34, 'The first 12 digits of an ISBN-13, then the check digit', {z: 16, c: MUTE, w: 600});
  s += T(24, 82, 'Digit', {z: 16, c: MUTE}) + T(24, 130, 'Weight', {z: 16, c: MUTE}) + T(24, 166, 'Product', {z: 16, c: MUTE});
  s += bits(x0, 50, d + '7', {cw, w: 40, h: 46, z: 24, col: (v, i) => i === 12 ? 'green' : 'teal'});
  let total = 0; [...d].forEach((v, i) => { const wt = i % 2 ? 3 : 1; total += v * wt;
    s += T(cx(i), 130, '×' + wt, {z: 17, a: 'middle', m: true, w: 600, c: C.blue[1]}) + T(cx(i), 166, v * wt, {z: 18, a: 'middle', m: true, w: 700}); });
  const up = Math.ceil(total / 10) * 10;
  s += bracket(x0, x0 + 11 * cw + 40, 176) + arrow(150, 190, 150, 212, 'yellow', {sw: 5});
  s += tag(150, 244, `total = ${total}`, 'yellow', {z: 18, w: 190, sub: 'add up the products'}) + arrow(250, 244, 274, 244, 'yellow', {sw: 5});
  s += tag(396, 244, `${up} − ${total} = ${up - total}`, 'yellow', {z: 18, w: 232, sub: 'up to the next multiple of 10'}) + arrow(517, 244, 541, 244, 'yellow', {sw: 5});
  s += tag(620, 244, 'check digit 7', 'green', {z: 18, w: 148, h: 53}) + arrow(660, 214, 660, 102, 'green', {sw: 5});
  return fig(300, s,'Working out an ISBN-13 check digit. The twelve digits 9 7 8 0 3 0 6 4 0 6 1 5 are multiplied by weights 1, 3, 1, 3 and so on. The products add up to 93. The next multiple of 10 is 100, so the check digit is 7'); };

const f22d = () => { const L = 112, Rr = 608;
  let s = line(L, 130, L, 404, 'grey', {sw: 3, dash: '2 9'}) + line(Rr, 130, Rr, 404, 'grey', {sw: 3, dash: '2 9'});
  s += pc(L, 66) + pc(Rr, 66) + T(L, 72, 'Sender', {z: 16, a: 'middle', w: 600}) + T(Rr, 72, 'Receiver', {z: 16, a: 'middle', w: 600});
  const msg = (y, dir, c, label) => (dir > 0 ? arrow(L + 8, y, Rr - 8, y + 22, c, {sw: 6}) : arrow(Rr - 8, y, L + 8, y + 22, c, {sw: 6})) + T(360, y - 3, label, {z: 17, a: 'middle', w: 600});
  s += msg(158, 1, 'blue', 'data sent') + msg(222, -1, 'red', 'negative acknowledgement');
  s += msg(292, 1, 'blue', 'the same data sent again') + msg(356, -1, 'green', 'positive acknowledgement');
  s += step(38, 158, 1) + clock(76, 158) + T(20, 192, 'timer starts', {z: 14, c: MUTE, w: 600});
  s += step(682, 208, 2) + cross(646, 208) + T(700, 240, 'error found', {z: 14, c: C.red[1], w: 600, a: 'end'});
  s += step(38, 292, 3) + clock(76, 292) + T(20, 326, 'timer restarts', {z: 14, c: MUTE, w: 600});
  s += step(682, 344, 4) + tick(646, 345) + T(700, 376, 'no error', {z: 14, c: C.green[1], w: 600, a: 'end'});
  return fig(416, s, 'Automatic repeat query between a sender and a receiver. 1: the data is sent and a timer starts. 2: the receiver finds an error and sends a negative acknowledgement. 3: the same data is sent again. 4: no error, so a positive acknowledgement is returned'); };

/* ---------- 2.3 Encryption ---------- */
const CIPHER = ['Xq7#pL2', '&k9!Tw$', 'z4Vb%8', 'Hm@3'];
const f23a = () => { let s = page(40, 74, 124, 150, 'teal', ['Meet me', 'at 9 pm', 'by the', 'gate']);
  s += arrow(176, 150, 258, 150, 'blue', {sw: 8});
  s += box(270, 100, 180, 100, 'purple', {r: 12}) + padlock(308, 147) + TL(338, 144, ['encryption', 'algorithm'], {z: 17, w: 600, lh: 22});
  s += key(352, 42) + T(398, 48, 'key', {z: 18, w: 600}) + arrow(360, 64, 360, 96, 'purple', {sw: 5});
  s += arrow(462, 150, 544, 150, 'blue', {sw: 8});
  s += page(556, 74, 124, 150, 'grey', CIPHER, {ink: MUTE});
  s += tag(102, 258, 'plaintext', 'teal', {z: 18, w: 124, sub: 'readable'}) + tag(618, 258, 'ciphertext', 'grey', {z: 18, w: 124, sub: 'scrambled'});
  s += curve('M618 292 V306 a12 12 0 0 1 -12 12 H114 a12 12 0 0 1 -12 -12 V298', 102, 289, -90, 'purple', {sw: 5}) + tag(360, 318, 'decryption with the key reverses it', 'purple', {z: 15, w: 286});
  return fig(352, s, 'A readable plaintext message goes into an encryption algorithm with a key and comes out as scrambled ciphertext. Decryption with the key turns the ciphertext back into plaintext'); };

const f23b = () => { let s = pc(96, 96) + pc(624, 96) + T(96, 102, 'Sender', {z: 16, a: 'middle', w: 600}) + T(624, 102, 'Receiver', {z: 16, a: 'middle', w: 600});
  s += arrow(164, 96, 300, 96, 'blue', {sw: 8}) + arrow(420, 96, 556, 96, 'blue', {sw: 8});
  s += page(318, 40, 84, 104, 'grey', ['Xq7#', '&k9!'], {ink: MUTE, z: 16, top: 42, lh: 24}) + padlock(392, 134, 'purple', .9);
  s += T(360, 182, 'ciphertext', {z: 16, a: 'middle', w: 600});
  s += arrow(164, 226, 556, 226, 'purple', {sw: 4, dash: '10 9'}) + tag(360, 226, 'an identical copy of the key is shared', 'purple', {z: 15, w: 304});
  s += key(100, 226, 'purple', 1.2) + key(628, 226, 'purple', 1.2);
  s += TL(96, 272, ['encrypts', 'with the key'], {z: 16, a: 'middle', w: 600, lh: 20}) + TL(624, 272, ['decrypts with', 'the same key'], {z: 16, a: 'middle', w: 600, lh: 20});
  s += tag(360, 282, 'weak point: the key could be intercepted', 'red', {z: 15, w: 330});
  return fig(322, s, 'A sender and a receiver each hold an identical key. The sender encrypts with the key, the ciphertext travels to the receiver, and the receiver decrypts with the same key. The key has to be shared, so it could be intercepted'); };

const f23c = () => { let s = person(84, 176) + person(636, 176) + tag(84, 244, 'Ana', 'teal', {z: 17, w: 76}) + tag(636, 244, 'Ben', 'teal', {z: 17, w: 76});
  // 1: Ben's public key goes to Ana
  s += step(214, 54, 1) + T(238, 60, 'Ben sends Ana his public key', {z: 16, w: 600});
  s += arrow(574, 110, 420, 110, 'blue', {sw: 6}) + arrow(304, 110, 150, 110, 'blue', {sw: 6}) + key(362, 110, 'blue', 1.25) + T(360, 152, 'public key', {z: 15, a: 'middle', w: 600, c: C.blue[1]});
  // 3: the ciphertext goes to Ben
  s += arrow(150, 222, 304, 222, 'teal', {sw: 6}) + arrow(420, 222, 574, 222, 'teal', {sw: 6});
  s += page(322, 176, 80, 92, 'grey', ['Xq7#', '&k9!'], {ink: MUTE, z: 15, top: 40, lh: 22}) + padlock(394, 258, 'blue', .9);
  s += step(234, 306, 3) + T(258, 312, 'ciphertext sent to Ben', {z: 16, w: 600});
  // 2 and 4: what each person does
  s += step(36, 300, 2) + TL(60, 298, ['encrypts with', 'Ben’s public key'], {z: 15, w: 600, lh: 19});
  s += step(520, 300, 4) + TL(544, 298, ['decrypts with', 'his private key'], {z: 15, w: 600, lh: 19});
  s += key(636, 362, 'purple', 1.25) + T(636, 402, 'private key', {z: 15, a: 'middle', w: 600, c: C.purple[1]});
  s += fact(300, 352, 'Ben’s private key never leaves his device', {z: 16, w: 400});
  return fig(420, s, 'Asymmetric encryption in four steps. 1: Ben sends Ana his public key. 2: Ana encrypts the message with Ben’s public key. 3: the ciphertext is sent to Ben. 4: Ben decrypts it with his private key, which never leaves his device'); };

export const FIGS = {
  '1.1': [
    {at: 1, title: 'Binary to denary with place values', caption: 'Write the place values above the bits, then add the place values wherever there is a 1. Here 10110101 is 128 + 32 + 16 + 4 + 1 = 181.', svg: f11a()},
    {at: 2, title: 'One hex digit for every four bits', caption: 'Split the binary into nibbles (groups of four bits) from the right and convert each nibble to one hex digit. 1011 0101 becomes B5.', svg: f11b()},
    {at: 4, title: 'A logical left shift', caption: 'Every bit moves two places to the left. Bits pushed off the left end are lost and 0s fill the empty places on the right, so the value is multiplied by 4.', svg: f11c()},
    {at: 5, title: 'Writing −45 in two’s complement', caption: 'Write the positive number in 8 bits, flip every bit, then add 1. The left-most bit has the place value −128, so a 1 there means the number is negative.', svg: f11d()},
  ],
  '1.2': [
    {at: 0, title: 'From a key press to binary', caption: 'Each character has its own code in the character set. Pressing A stores the code 65 as the binary pattern 01000001, not a picture of the letter.', svg: f12a()},
    {at: 2, title: 'Sampling a sound wave', caption: 'The amplitude of the analogue wave is measured at regular intervals and each sample is stored as a binary number. Here the sample resolution is 3 bits, so there are 8 possible values.', svg: f12bFig()},
    {at: 3, title: 'Pixels, resolution and colour depth', caption: 'A bitmap is a grid of pixels and each pixel stores a binary code for its colour. A colour depth of 2 bits allows 2² = 4 different colours.', svg: f12c()},
  ],
  '1.3': [
    {at: 0, title: 'Units of data storage', caption: '4 bits make a nibble and 8 bits make a byte. From the kibibyte (KiB) upwards each unit is 1024 times the one before: MiB, GiB, then TiB, PiB and EiB.', svg: f13a()},
    {at: 1, title: 'Calculating the file size of an image', caption: 'Multiply width × height × colour depth to get the size in bits. Divide by 8 for bytes, then by 1024 for KiB.', svg: f13b()},
    {at: 4, title: 'Run-length encoding', caption: 'Each run of repeated values is stored as a count followed by the value. No data is lost, so decompressing gives back exactly the original 20 values.', svg: f13c()},
  ],
  '2.1': [
    {at: 0, title: 'The three parts of a packet', caption: 'The header carries the addresses and the packet number, the payload carries the data, and the trailer marks the end of the packet and holds an error-checking value.', svg: f21a()},
    {at: 1, title: 'Packet switching', caption: 'Each packet is sent independently and routers choose its route, so packets from one file can take different routes and arrive out of order. The receiver reorders them using the packet numbers.', svg: f21b()},
    {at: 2, title: 'Serial and parallel transmission', caption: 'Serial transmission sends one bit at a time down a single wire. Parallel transmission sends several bits at the same time, each on its own wire.', svg: f21c()},
  ],
  '2.2': [
    {at: 1, title: 'Setting an even parity bit', caption: 'With even parity the parity bit is set so that the total number of 1s in the byte is even. The data 1011001 already has four 1s, so the parity bit is 0 and the byte sent is 01011001.', svg: f22a()},
    {at: 2, title: 'Finding the wrong bit in a parity block', caption: 'With even parity every row and column should have an even number of 1s. The row and the column that fail the check cross at the bit that has been flipped.', svg: f22b()},
    {at: 4, title: 'Calculating an ISBN-13 check digit', caption: 'Multiply the first 12 digits by the weights 1, 3, 1, 3 … and add the results. The check digit is what must be added to reach the next multiple of 10.', svg: f22c()},
    {at: 5, title: 'Automatic repeat query (ARQ)', caption: 'The receiver checks the data and returns an acknowledgement. After a negative acknowledgement, or if the timeout runs out with no acknowledgement, the sender resends the data.', svg: f22d()},
  ],
  '2.3': [
    {at: 0, title: 'Plaintext to ciphertext', caption: 'An encryption algorithm and a key turn readable plaintext into scrambled ciphertext. If the ciphertext is intercepted it cannot be understood without the key.', svg: f23a()},
    {at: 1, title: 'Symmetric encryption', caption: 'The same key is used to encrypt and to decrypt. The key has to be shared with the receiver, and if it is intercepted every message can be decrypted.', svg: f23b()},
    {at: 2, title: 'Asymmetric encryption', caption: 'The public key encrypts and only the matching private key can decrypt. The private key is never sent, so intercepting the public key and the message is not enough to read it.', svg: f23c()},
  ],
};
