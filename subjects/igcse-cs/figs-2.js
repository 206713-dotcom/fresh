// Lesson figures for topic 3 (Hardware) and topic 4 (Software): one idea per picture, placed under the note it explains.
import {fig, T, TL, box, circle, path, line, tag, step, arrow, curve, lead, fact, cells, table, C, INK, MUTE, MONO, esc} from './fig-kit.js';

/* ---------- small helpers ---------- */
const n1 = v => Math.round(v * 10) / 10;
const J = a => a.flat(Infinity).join('');
// a figure that shows program text: the site's mono font would merge pairs such as >= or <> into one glyph, so ligatures are off
const figCode = (h, body, label) => fig(h, `<g style="font-variant-ligatures:none">${body}</g>`, label);
const rc = (x, y, w, h, fill, o = {}) => `<rect x="${x}" y="${y}" width="${w}" height="${h}"${o.r ? ` rx="${o.r}"` : ''} fill="${fill}"${o.e ? ` stroke="${o.e}" stroke-width="${o.sw || 2.5}"` : ''}/>`;
const dot = (cx, cy, r, fill) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/>`;
const pol = (cx, cy, r, deg) => [n1(cx + r * Math.cos(deg * Math.PI / 180)), n1(cy + r * Math.sin(deg * Math.PI / 180))];
const DARK = '#12332c', DARKE = '#061b17', PIN = '#c5d0cc', GOLD = '#e2c15a', GOLDE = '#8a6a12', GLOW = '#9fd8c9';
const LASER = '#e2382b', AMBER = '#e39a00';

// a thick arrow that follows a circle from angle a0 to a1 (degrees, 0 = right, 90 = down), clockwise unless ccw
const arcArrow = (cx, cy, r, a0, a1, c, sw = 11, ccw = false) => {
  const s = ccw ? -1 : 1, L = sw * 2.6, deg = L / r * 180 / Math.PI, [x0, y0] = pol(cx, cy, r, a0), [x1, y1] = pol(cx, cy, r, a1 - s * deg * .8), [tx, ty] = pol(cx, cy, r, a1);
  return curve(`M${x0} ${y0} A${r} ${r} 0 ${Math.abs(a1 - a0) - deg * .8 > 180 ? 1 : 0} ${ccw ? 0 : 1} ${x1} ${y1}`, tx, ty, n1(a1 + s * (90 - deg / 2)), c, {sw});
};
// a numbered line of a key: the badge, then one to three short lines of text
const leg = (x, y, n, lines, o = {}) => { const z = o.z || 16, lh = n1(z * 1.3);
  return step(x + 15, y, n) + TL(x + 42, n1(y + z * .35 - (lines.length - 1) * lh / 2), lines, {z, lh}); };
// a quieter line (or two) of explanation under a label
const note = (cx, y, lines, o = {}) => TL(cx, y, lines, {z: 15, c: MUTE, a: o.a || 'middle', lh: 20});

/* ---------- the same devices, drawn the same way in every figure ---------- */
// a processor chip seen from above: dark package, pins on all four sides, the die in the middle
const chip = (cx, cy, r = 56, label = 'CPU', n = 5) => { const pw = Math.max(8, n1(r * .15)), pl = n1(r * .24), a = r * .7; let s = '';
  for (let i = 0; i < n; i++) { const d = n1(-a + i * 2 * a / (n - 1));
    s += rc(n1(cx + d - pw / 2), n1(cy - r - pl), pw, n1(2 * (r + pl)), PIN, {r: 2, e: C.grey[1], sw: 1.5}) + rc(n1(cx - r - pl), n1(cy + d - pw / 2), n1(2 * (r + pl)), pw, PIN, {r: 2, e: C.grey[1], sw: 1.5}); }
  return s + rc(cx - r, cy - r, 2 * r, 2 * r, DARK, {r: n1(r * .14), e: DARKE}) + rc(n1(cx - r * .62), n1(cy - r * .62), n1(r * 1.24), n1(r * 1.24), C.teal[0], {r: n1(r * .1), e: C.teal[1]})
    + dot(n1(cx - r * .8), n1(cy - r * .8), n1(Math.max(3, r * .06)), GLOW) + T(cx, n1(cy + r * .13), label, {z: Math.round(r * .36), w: 700, a: 'middle'}); };
// a memory module: pale circuit board with gold contacts along the bottom edge
const ramCard = (x, y, w, h) => { let s = ''; const n = Math.floor((w - 28) / 14), x0 = x + (w - (n * 14 - 6)) / 2;
  for (let i = 0; i < n; i++) s += rc(n1(x0 + i * 14), y + h - 4, 8, 14, GOLD, {r: 2, e: GOLDE, sw: 1.2});
  return s + box(x, y, w, h, 'teal', {fill: '#e6f8f3', r: 8}); };
// a sheet of paper with a folded corner
const doc = (x, y, w, h, c = 'grey') => { const f = 24;
  return path(`M${x + 8} ${y}H${x + w - f}L${x + w} ${y + f}V${y + h - 8}a8 8 0 0 1 -8 8H${x + 8}a8 8 0 0 1 -8 -8V${y + 8}a8 8 0 0 1 8 -8Z`, c, {fill: '#fff'}) + path(`M${x + w - f} ${y}V${y + f}H${x + w}Z`, c); };
// a cog, and the "translator machine" box that uses two of them
const gear = (cx, cy, r, c = 'purple') => { const p = []; for (let k = 0; k < 8; k++) { const a = k * 45; p.push(pol(cx, cy, r * .74, a - 15), pol(cx, cy, r, a - 8), pol(cx, cy, r, a + 8), pol(cx, cy, r * .74, a + 15)); }
  return `<polygon points="${p.map(q => q.join(',')).join(' ')}" fill="#fff" stroke="${C[c][1]}" stroke-width="2.2" stroke-linejoin="round"/>` + `<circle cx="${cx}" cy="${cy}" r="${n1(r * .28)}" fill="${C[c][0]}" stroke="${C[c][1]}" stroke-width="2.2"/>`; };
const machine = (cx, cy, name, w = 176) => box(cx - w / 2, cy - 48, w, 96, 'purple', {r: 12}) + T(cx, cy - 16, name, {z: 19, w: 700, a: 'middle'}) + gear(cx - 16, cy + 18, 17) + gear(cx + 17, cy + 25, 12);
// a program window: white, with a dark title bar
const win = (x, y, w, h, title) => box(x, y, w, h, 'grey', {fill: '#fff', r: 12}) + `<path d="M${x} ${y + 32}V${y + 12}a12 12 0 0 1 12 -12H${x + w - 12}a12 12 0 0 1 12 12V${y + 32}Z" fill="${DARK}"/>`
  + dot(x + 20, y + 16, 5, '#ff8a7a') + dot(x + 38, y + 16, 5, '#ffd166') + dot(x + 56, y + 16, 5, '#7ee2a8') + T(x + w / 2, y + 22, title, {z: 15, c: '#fff', a: 'middle', w: 600});
// one line of colour-coded program text: parts = [[text, colour], …]
const codeLine = (x, y, parts, z = 15) => `<text x="${x}" y="${y}" font-size="${z}" font-weight="500" font-family='${MONO}'>${parts.map(([s, c]) => `<tspan fill="${c || INK}">${esc(s)}</tspan>`).join('')}</text>`;
// network devices
const laptop = (cx, cy) => box(cx - 34, cy - 26, 68, 46, 'grey', {r: 6}) + rc(cx - 27, cy - 20, 54, 34, C.blue[0], {r: 3}) + path(`M${cx - 46} ${cy + 22}H${cx + 46}L${cx + 40} ${cy + 31}H${cx - 40}Z`, 'grey');
const phone = (cx, cy) => box(cx - 16, cy - 27, 32, 54, 'grey', {r: 7}) + rc(cx - 11, cy - 20, 22, 34, C.blue[0], {r: 2}) + dot(cx, cy + 20, 2.5, C.grey[1]);
const printer = (cx, cy) => rc(cx - 19, cy - 26, 38, 18, '#fff', {e: C.grey[1], sw: 2}) + box(cx - 33, cy - 11, 66, 30, 'grey', {r: 6}) + rc(cx - 21, cy + 9, 42, 15, '#fff', {e: C.grey[1], sw: 2}) + dot(cx + 22, cy - 2, 3, C.green[1]);
const cloud = (cx, cy, s = 1) => `<g transform="translate(${cx} ${cy}) scale(${s})">${path('M-52 30H50a27 27 0 0 0 4 -53a37 37 0 0 0 -70 -12a31 31 0 0 0 -36 65z', 'blue', {fill: '#e3f1fd'})}</g>`;
const router = (cx, cy) => line(cx - 40, cy - 18, cx - 52, cy - 58, 'grey', {sw: 4}) + line(cx + 40, cy - 18, cx + 52, cy - 58, 'grey', {sw: 4}) + dot(cx - 52, cy - 58, 5, C.grey[1]) + dot(cx + 52, cy - 58, 5, C.grey[1])
  + rc(cx - 62, cy - 20, 124, 40, DARK, {r: 9, e: DARKE}) + [0, 1, 2, 3].map(i => dot(cx - 40 + i * 16, cy, 4, i === 3 ? '#ffd166' : '#6fe39a')).join('') + rc(cx + 28, cy - 6, 22, 12, '#2c5c50', {r: 2});
const envelope = (cx, cy, w = 60, h = 40) => box(cx - w / 2, cy - h / 2, w, h, 'yellow', {r: 5}) + path(`M${cx - w / 2 + 2} ${cy - h / 2 + 3}L${cx} ${cy + 4}L${cx + w / 2 - 2} ${cy - h / 2 + 3}`, 'yellow', {fill: 'none'});
// a fingertip pressing down; the tip is at (x, y)
const finger = (x, y, deg = 0) => `<g transform="translate(${x} ${y}) rotate(${deg})">${path('M-26 -172V-26a26 26 0 0 0 52 0V-172', 'grey', {fill: '#f8d6ba', edge: '#b5774f'})}${path('M-13 -56a13 9 0 0 1 26 0V-24a13 13 0 0 1 -26 0Z', 'grey', {fill: '#fdeee2', edge: '#b5774f', sw: 2})}</g>`;
// one slab of an isometric stack
const plate = (cx, cy, hw, hh, th, c) => { const e = C[c][1], side = (d, op) => `<path d="${d}" fill="#fff"/><path d="${d}" fill="${e}" fill-opacity="${op}" stroke="${e}" stroke-width="2.5" stroke-linejoin="round"/>`;
  return side(`M${cx - hw} ${cy}L${cx} ${cy + hh}V${cy + hh + th}L${cx - hw} ${cy + th}Z`, .4) + side(`M${cx + hw} ${cy}L${cx} ${cy + hh}V${cy + hh + th}L${cx + hw} ${cy + th}Z`, .65) + path(`M${cx} ${cy - hh}L${cx + hw} ${cy}L${cx} ${cy + hh}L${cx - hw} ${cy}Z`, c); };

/* ---------- data used by the figures ---------- */
const MEM = [['0001 0100', 'purple'], ['0011 0101', 'purple'], ['0010 0110', 'purple'], ['0000 1100', 'teal'], ['0001 1110', 'teal'], ['0000 0000', 'teal']];
const REG = [['PC', 'blue', 'address of the next instruction'], ['MAR', 'blue', 'address being read or written'], ['MDR', 'teal', 'data or instruction just fetched'], ['CIR', 'purple', 'instruction being decoded'], ['ACC', 'green', 'result from the ALU']];
const BUS = [[110, 'Address bus', 'blue', false, 'addresses: CPU to memory only'], [210, 'Data bus', 'teal', true, 'data and instructions: both ways'], [310, 'Control bus', 'purple', true, 'control signals: both ways']];
const BARS = [[74, 12], [94, 8], [110, 12], [182, 8], [198, 14], [220, 8], [236, 20], [268, 10], [300, 56], [366, 8], [382, 14], [404, 8]];
const KW = C.purple[1], FN = C.blue[1], NUM = C.green[1];

export const FIGS = {
  /* ================= 3.1 Computer architecture ================= */
  '3.1': [
    {at: 0, title: 'The stored program concept', caption: 'In the von Neumann architecture, program instructions and the data they use are stored together in main memory (RAM). The CPU fetches the instructions one at a time and executes them in sequence.',
      svg: fig(404, J([
        chip(138, 196, 62),
        note(138, 304, ['fetches and executes', 'one instruction at a time']),
        arrow(360, 196, 224, 196, 'blue', {sw: 10}),
        TL(292, 148, ['fetched one', 'at a time'], {z: 16, a: 'middle', lh: 21}),
        ramCard(372, 30, 190, 306),
        T(467, 58, 'Main memory (RAM)', {z: 17, w: 700, a: 'middle'}),
        MEM.map((r, i) => box(420, 72 + i * 42, 130, 36, r[1], {r: 6}) + T(485, 96 + i * 42, r[0], {z: 16, w: 600, a: 'middle', m: true}) + T(408, 96 + i * 42, i, {z: 16, w: 700, a: 'end', m: true, c: C.blue[1]})),
        T(356, 322, 'addresses', {z: 15, a: 'end', c: C.blue[1], w: 600}), lead(360, 316, 392, 304),
        path('M572 74h9v116h-9', 'purple', {fill: 'none'}), TL(592, 127, ['program', 'instructions'], {z: 16, w: 600, lh: 21}),
        path('M572 200h9v116h-9', 'teal', {fill: 'none'}), T(592, 264, 'data', {z: 16, w: 600}),
        fact(360, 358, 'Stored program concept: instructions and data share the same memory'),
      ]), 'A CPU chip on the left fetches instructions one at a time from main memory on the right. The memory holds six numbered locations: three contain program instructions and three contain data, all stored as binary.')},
    {at: 1, title: 'Inside the CPU', caption: 'The control unit decodes instructions and sends control signals, the ALU carries out calculations and logical operations, and the registers hold the addresses, instructions and data being worked on right now.',
      svg: fig(400, J([
        Array.from({length: 14}, (_, i) => rc(66 + i * 44, 20, 16, 360, PIN, {r: 3, e: C.grey[1], sw: 1.5})),
        rc(30, 34, 660, 332, DARK, {r: 18, e: DARKE}), rc(42, 46, 636, 308, '#f6faf8', {r: 10}),
        box(58, 62, 250, 132, 'purple'), T(183, 110, 'Control unit (CU)', {z: 19, w: 700, a: 'middle'}), note(183, 140, ['decodes instructions and', 'sends control signals']),
        box(58, 206, 250, 132, 'yellow'), T(183, 254, 'Arithmetic logic unit (ALU)', {z: 17, w: 700, a: 'middle'}), note(183, 284, ['carries out calculations', 'and logical operations']),
        box(322, 62, 342, 276, 'grey', {fill: '#fff'}), T(340, 92, 'Registers', {z: 19, w: 700}), T(648, 92, 'tiny, very fast stores', {z: 15, c: MUTE, a: 'end'}),
        REG.map((r, i) => tag(364, 126 + i * 46, r[0], r[1], {w: 68, z: 17}) + T(410, 131 + i * 46, r[2], {z: 16})),
      ]), 'A large CPU chip opened up. Inside are the control unit, the arithmetic logic unit and five registers: PC, MAR, MDR, CIR and ACC, each with its job.')},
    {at: 2, title: 'The three buses', caption: 'The address bus carries addresses one way, from the CPU to memory. The data bus and the control bus are bidirectional: they carry signals in both directions.',
      svg: fig(396, J([
        chip(151, 210, 106, 'CPU', 9),
        ramCard(560, 66, 130, 294), T(625, 98, 'RAM', {z: 19, w: 700, a: 'middle'}),
        [0, 1, 2].map(i => rc(582, 120 + i * 76, 86, 58, DARK, {r: 6, e: DARKE})),
        BUS.map(([y, name, c, both, what]) => arrow(292, y, 546, y, c, {sw: 11, both}) + tag(419, y - 35, name, c, {z: 17, w: 150}) + T(419, y + 33, what, {z: 15, c: MUTE, a: 'middle'})),
      ]), 'A CPU chip joined to a RAM module by three thick arrows: the address bus points one way from the CPU to memory; the data bus and the control bus have arrowheads at both ends.')},
    {at: 3, title: 'The fetch–decode–execute cycle', caption: 'The CPU repeats three stages for every instruction: fetch it from memory, decode it in the control unit, then execute it. Then the cycle starts again with the next instruction.',
      svg: fig(384, J([
        arcArrow(360, 226, 120, -146, -34, 'blue'), arcArrow(360, 226, 120, -26, 86, 'purple'), arcArrow(360, 226, 120, 94, 206, 'green'),
        chip(360, 226, 50),
        T(360, 36, 'the next instruction is copied from RAM into the CPU', {z: 15, c: MUTE, a: 'middle'}),
        tag(360, 72, 'FETCH', 'blue', {z: 19, w: 124}), step(274, 72, 1),
        tag(566, 290, 'DECODE', 'purple', {z: 19, w: 136}), step(658, 290, 2),
        note(566, 332, ['the control unit works', 'out what it means']),
        tag(154, 290, 'EXECUTE', 'green', {z: 19, w: 144}), step(58, 290, 3),
        note(154, 332, ['the instruction is carried', 'out, e.g. by the ALU']),
      ]), 'Cycle diagram: a CPU chip in the middle with three thick arrows going round it clockwise, labelled 1 fetch, 2 decode and 3 execute.')},
  ],

  /* ================= 3.2 Input and output devices ================= */
  '3.2': [
    {at: 0, title: 'How a barcode scanner reads a barcode', caption: 'Light is shone across the barcode. The white spaces reflect more light than the dark bars, and a sensor converts the pattern of reflected light into a binary number.',
      svg: fig(372, J([
        box(100, 28, 280, 62, 'grey'), rc(116, 80, 248, 10, DARK, {r: 3}), T(228, 62, 'Barcode scanner', {z: 17, w: 700, a: 'middle'}), step(354, 55, 3),
        box(60, 196, 364, 104, 'grey', {fill: '#fff', r: 6}), BARS.map(([x, w]) => rc(x, 206, w, 84, INK)),
        arrow(138, 94, 138, 192, 'red', {sw: 5, edge: LASER}), arrow(166, 192, 166, 96, 'red', {sw: 9, edge: LASER}),
        arrow(318, 94, 318, 192, 'red', {sw: 5, edge: LASER}), arrow(342, 192, 342, 100, 'red', {sw: 3, edge: LASER, dash: '7 7'}),
        step(104, 142, 1), step(202, 142, 2),
        T(152, 326, 'white space', {z: 16, w: 600, a: 'middle'}), T(152, 347, 'reflects a lot of light', {z: 15, c: MUTE, a: 'middle'}),
        T(330, 326, 'dark bar', {z: 16, w: 600, a: 'middle'}), T(330, 347, 'reflects less light', {z: 15, c: MUTE, a: 'middle'}),
        leg(456, 52, 1, ['A laser or LED shines', 'light across the bars']),
        leg(456, 132, 2, ['White spaces reflect', 'more light than the', 'dark bars']),
        leg(456, 220, 3, ['A sensor turns the', 'pattern into a', 'binary number']),
        cells(466, 278, ['0', '1', '1', '0', '1', '0', '0', '1'], {cw: 28, h: 38, z: 18}),
        T(576, 342, 'the product code', {z: 15, c: MUTE, a: 'middle'}),
      ]), 'A barcode scanner above a barcode. A thin red beam goes down to a white space and a thick beam reflects back; over a dark bar only a faint dashed beam reflects. The sensor turns the pattern into binary.')},
    {at: 2, title: 'A resistive touch screen', caption: 'Pressing the screen pushes the flexible top layer onto the bottom layer. The two conductive layers touch, a circuit is completed, and the change in voltage shows where the touch was.',
      svg: fig(344, J([
        TL(40, 82, ['Pressing pushes', 'the top layer down'], {z: 16, lh: 21}), arrow(104, 114, 104, 152, 'blue', {sw: 5}),
        box(40, 216, 440, 26, 'blue', {r: 5}),
        [86, 136, 384, 434].map(x => dot(x, 199, 6, C.grey[1])),
        path('M40 158H166C213 158 223 192 260 192C297 192 307 158 354 158H480V182H354C307 182 297 216 260 216C223 216 213 182 166 182H40Z', 'teal'),
        circle(260, 216, 9, 'yellow'),
        finger(260, 191, 8),
        tag(596, 142, 'Flexible top layer', 'teal', {z: 16, w: 188}), lead(502, 142, 464, 169),
        tag(596, 199, 'Tiny gap', 'grey', {z: 16, w: 112}), lead(540, 199, 464, 199),
        tag(596, 256, 'Bottom layer', 'blue', {z: 16, w: 150}), lead(521, 256, 464, 230),
        tag(260, 300, 'The layers touch: a circuit is completed', 'yellow', {z: 16, w: 336}), lead(260, 285, 260, 221),
      ]), 'Cross-section of a resistive touch screen: a finger presses the flexible top layer down across a tiny gap until it touches the bottom layer, completing a circuit at that point.')},
    {at: 3, title: 'How a laser printer prints a page', caption: 'A laser draws the page on a charged drum, powdered toner sticks to the charged image and is transferred to the paper, then heated rollers fuse the toner in place.',
      svg: fig(356, J([
        rc(30, 253, 406, 10, '#fff', {e: C.grey[1], sw: 2}), T(34, 242, 'paper', {z: 15, c: MUTE}), arrow(40, 288, 116, 288, 'blue', {sw: 4}),
        Array.from({length: 9}, (_, i) => dot(238 + i * 15, 250, 3, DARKE)),
        box(36, 150, 96, 66, 'grey', {fill: '#3c4f4a', edge: '#1d2a27', r: 8}), T(84, 189, 'toner', {z: 16, w: 600, a: 'middle', c: '#fff'}), circle(138, 185, 10, 'grey', {fill: '#3c4f4a', edge: '#1d2a27'}),
        circle(215, 185, 68, 'teal'), circle(215, 185, 11, 'grey'), T(215, 228, 'drum', {z: 16, w: 600, a: 'middle'}),
        arcArrow(215, 185, 42, -25, -155, 'grey', 4.5, true),
        [168, 152, 136, 120, 104].map(a => dot(...pol(215, 185, 68, a), 3.5, DARKE)),
        circle(277.8, 132.3, 13, 'yellow'),
        box(96, 26, 100, 40, 'red', {r: 8}), T(146, 52, 'laser', {z: 16, w: 600, a: 'middle'}),
        `<line x1="160" y1="68" x2="175.5" y2="127" stroke="${LASER}" stroke-width="4" stroke-linecap="round"/>`, dot(176, 129, 5, LASER),
        circle(392, 233, 18, 'red'), circle(392, 283, 18, 'red'),
        step(312, 108, 1), step(210, 88, 2), step(84, 124, 3), step(215, 290, 4), step(392, 194, 5),
        leg(456, 50, 1, ['The drum is given', 'an electrical charge']),
        leg(456, 114, 2, ['A laser removes charge', 'where the page is blank']),
        leg(456, 178, 3, ['Toner sticks to the', 'charged areas']),
        leg(456, 242, 4, ['The toner is transferred', 'to the paper']),
        leg(456, 306, 5, ['Heated rollers fuse', 'the toner in place']),
      ]), 'Side view of a laser printer: a rotating drum is charged, a laser beam hits it, toner from a hopper sticks to the drum and is pressed onto the paper passing underneath, then two heated rollers fuse the toner.')},
    {at: 4, title: 'How one LCD pixel makes its colour', caption: 'The liquid crystals do not make light themselves. A backlight shines through them, and a current twists the crystals to block or allow light through the red, green and blue filters.',
      svg: fig(376, J([
        box(60, 78, 40, 224, 'yellow', {r: 8}),
        [115, 190, 265].map(y => arrow(108, y, 227, y, 'yellow', {sw: 8, edge: '#e3a400'})),
        [0, 1].map(i => box(235, 80 + i * 75, 40, 70, 'teal', {r: 6}) + [-18, 0, 18].map(d => line(245, 115 + i * 75 + d, 265, 115 + i * 75 + d, 'teal')).join('')),
        box(235, 230, 40, 70, 'teal', {r: 6, fill: '#1f4d44'}), [-18, 0, 18].map(d => line(247, 273 + d, 263, 257 + d, 'teal', {edge: GLOW})),
        [115, 190].map(y => arrow(283, y, 397, y, 'yellow', {sw: 8, edge: '#e3a400'})),
        T(340, 270, 'light blocked', {z: 15, w: 600, c: C.red[1], a: 'middle'}),
        box(405, 80, 30, 70, 'red', {r: 6, fill: '#f0584c', edge: '#a52a20'}), box(405, 155, 30, 70, 'green', {r: 6, fill: '#46b862', edge: '#1f7a35'}), box(405, 230, 30, 70, 'blue', {r: 6, fill: '#4a86e8', edge: '#1f4fae'}),
        arrow(443, 115, 556, 115, 'red', {sw: 8, edge: '#e2483b'}), arrow(443, 190, 556, 190, 'green', {sw: 8, edge: '#2fa34a'}),
        rc(566, 78, 88, 224, DARK, {r: 10, e: DARKE}), rc(576, 88, 68, 62, '#f0584c', {r: 4}), rc(576, 159, 68, 62, '#46b862', {r: 4}), rc(576, 230, 68, 62, '#1d2b36', {r: 4}),
        tag(80, 44, 'Backlight', 'yellow', {z: 16, w: 112}), tag(255, 44, 'Liquid crystals', 'teal', {z: 16, w: 150}), tag(420, 44, 'Colour filters', 'grey', {z: 16, w: 140}), tag(610, 44, 'What you see', 'green', {z: 16, w: 136}),
        note(80, 330, ['shines white', 'light']), note(255, 330, ['a current twists them', 'to block or pass light']), note(420, 330, ['red, green', 'and blue']), note(610, 330, ['red and green', 'on, blue off']),
      ]), 'Light from a backlight passes through three liquid crystal cells and then red, green and blue filters. Two cells let the light through and one is twisted to block it, so the pixel shows red and green but no blue.')},
  ],

  /* ================= 3.3 Data storage ================= */
  '3.3': [
    {at: 1, title: 'Inside a magnetic hard disk drive', caption: 'The platter spins at high speed while a read/write head on a moving arm magnetises tiny areas of its surface in one of two directions, representing 1 or 0.',
      svg: fig(380, J([
        box(30, 24, 384, 332, 'grey', {r: 18}), [[50, 44], [394, 44], [50, 336], [394, 336]].map(([x, y]) => dot(x, y, 5, C.grey[1])),
        circle(205, 180, 132, 'teal', {fill: '#dcf5ef'}),
        [112, 90, 40].map(r => `<circle cx="205" cy="180" r="${r}" fill="none" stroke="#9fd3c8" stroke-width="1.5"/>`),
        `<circle cx="205" cy="180" r="64" fill="none" stroke="${C.blue[1]}" stroke-width="3.5"/>`,
        circle(205, 180, 24, 'grey'), dot(205, 180, 7, C.grey[1]),
        arcArrow(205, 180, 121, -160, -118, 'blue', 5),
        path('M360.9 302.6L258.4 216.4L251.6 223.6L343.1 321.4Z', 'grey'), circle(352, 312, 18, 'grey'), dot(352, 312, 6, C.grey[1]), circle(255, 220, 8, 'yellow'),
        tag(560, 50, 'Platter', 'teal', {z: 17, w: 104}), lead(508, 50, 296, 92), note(560, 86, ['magnetic coating, spins fast']),
        tag(560, 134, 'Read/write head', 'yellow', {z: 17, w: 176}), lead(472, 134, 261, 216), note(560, 170, ['floats just above the surface']),
        tag(560, 214, 'Moving arm', 'grey', {z: 17, w: 132}), lead(494, 214, 312, 272),
        T(570, 268, 'magnetised areas on a track', {z: 15, c: MUTE, a: 'middle'}),
        [1, 0, 1, 1, 0, 0].map((b, i) => box(452 + i * 40, 280, 36, 36, 'blue', {r: 6}) + (b ? arrow(460 + i * 40, 298, 481 + i * 40, 298, 'blue', {sw: 3.5}) : arrow(480 + i * 40, 298, 459 + i * 40, 298, 'blue', {sw: 3.5}))),
        ['1', '0', '1', '1', '0', '0'].map((b, i) => T(470 + i * 40, 340, b, {z: 18, w: 700, a: 'middle', m: true})),
      ]), 'A hard disk drive seen from above: a round platter with tracks, and an arm that swings a read/write head over the surface. A close-up shows magnetised areas pointing one of two ways, read as 1s and 0s.')},
    {at: 2, title: 'Pits and lands on an optical disc', caption: 'A laser is shone on the spinning disc. Lands reflect the light back to a sensor but pits scatter it, and the change in reflection is read as binary 1s and 0s.',
      svg: fig(366, J([
        path('M40 230H120V256H170V230H290V256H330V230H420V256H560V230H610V256H650V230H680V292H40Z', 'teal'),
        T(54, 281, 'spinning disc', {z: 15, w: 600}), arrow(52, 200, 116, 200, 'blue', {sw: 4}),
        [230, 490].map(x => box(x - 68, 30, 136, 46, 'grey') + T(x, 59, 'laser + sensor', {z: 16, w: 600, a: 'middle'})),
        arrow(214, 80, 214, 226, 'red', {sw: 5, edge: LASER}), arrow(246, 226, 246, 82, 'red', {sw: 9, edge: LASER}),
        arrow(490, 80, 490, 252, 'red', {sw: 5, edge: LASER}),
        arrow(480, 244, 410, 204, 'red', {sw: 3, edge: LASER, dash: '6 6'}), arrow(500, 244, 570, 204, 'red', {sw: 3, edge: LASER, dash: '6 6'}),
        T(230, 322, 'Land', {z: 18, w: 700, a: 'middle'}), T(230, 345, 'reflects the light back', {z: 15, c: MUTE, a: 'middle'}),
        T(490, 322, 'Pit', {z: 18, w: 700, a: 'middle'}), T(490, 345, 'scatters the light', {z: 15, c: MUTE, a: 'middle'}),
      ]), 'Cross-section of an optical disc surface with flat lands and lower pits. Over a land the laser beam reflects straight back to the sensor; over a pit the light is scattered away.')},
    {at: 3, title: 'A flash memory transistor', caption: 'A voltage forces electrons onto the floating gate, where they stay trapped even when the power is off. Whether electrons are trapped or not represents a 0 or a 1.',
      svg: fig(350, J([
        box(50, 240, 400, 56, 'grey'), T(70, 276, 'silicon', {z: 15, c: MUTE}),
        box(100, 36, 300, 204, 'grey', {fill: '#f3f8f6', dash: '6 5', r: 8}), T(116, 62, 'insulator', {z: 15, c: MUTE}),
        box(135, 76, 230, 50, 'purple', {r: 7}), box(135, 156, 230, 56, 'teal', {r: 7}),
        [0, 1, 2, 3, 4, 5].map(i => circle(165 + i * 34, 184, 11, 'yellow') + T(165 + i * 34, 190, '–', {z: 18, w: 700, a: 'middle'})),
        arrow(250, 290, 250, 218, 'blue', {sw: 9}),
        T(250, 326, 'a voltage forces electrons onto the floating gate', {z: 15, c: MUTE, a: 'middle'}),
        tag(590, 101, 'Control gate', 'purple', {z: 17, w: 150}), lead(515, 101, 356, 101),
        tag(590, 184, 'Floating gate', 'teal', {z: 17, w: 156}), lead(512, 184, 357, 202), note(590, 224, ['electrons stay trapped here,', 'even with the power off']),
        fact(590, 274, 'Trapped or not = 0 or 1', {w: 212}),
      ]), 'Cross-section of a flash memory transistor: a control gate on top, and below it a floating gate holding trapped electrons, surrounded by an insulator on a silicon base.')},
    {at: 4, title: 'Virtual memory', caption: 'When RAM is full, data that is not needed at the moment is moved out to virtual memory on secondary storage, then swapped back into RAM when it is needed again.',
      svg: fig(356, '<g transform="translate(0 -34)">' + J([
        ramCard(40, 62, 236, 240), T(158, 92, 'RAM (full)', {z: 18, w: 700, a: 'middle'}),
        [['Browser', 'Email'], ['Game', 'Music'], ['Editor', 'Maps']].map((r, j) => r.map((s, i) => box(56 + i * 106, 108 + j * 62, 98, 54, s === 'Email' ? 'yellow' : 'teal', {r: 7}) + T(105 + i * 106, 141 + j * 62, s, {z: 16, w: 600, a: 'middle'}))),
        box(444, 62, 236, 240, 'grey', {r: 12}), T(562, 92, 'HDD or SSD', {z: 18, w: 700, a: 'middle'}), dot(662, 80, 4, C.green[1]),
        box(460, 106, 204, 180, 'purple', {fill: '#fff', dash: '7 5'}), T(562, 130, 'virtual memory', {z: 16, w: 600, a: 'middle', c: C.purple[1]}),
        box(476, 142, 172, 54, 'yellow', {fill: '#fffaf0', dash: '6 5', r: 7}), T(562, 175, 'space for Email', {z: 15, c: MUTE, a: 'middle'}),
        box(476, 208, 172, 54, 'teal', {r: 7}), T(562, 241, 'Video', {z: 16, w: 600, a: 'middle'}),
        arrow(290, 160, 432, 160, 'blue', {sw: 10}), TL(360, 114, ['not needed now:', 'moved out'], {z: 15, a: 'middle', lh: 20}),
        arrow(432, 236, 290, 236, 'blue', {sw: 10}), TL(360, 274, ['needed again:', 'swapped back in'], {z: 15, a: 'middle', lh: 20}),
        fact(360, 336, 'Much slower than RAM: too much swapping is called disk thrashing'),
      ]) + '</g>', 'RAM full of programs on the left and a hard disk or SSD on the right with an area set aside as virtual memory. One arrow moves a program that is not needed out of RAM; another swaps a program back in.')},
  ],

  /* ================= 3.4 Network hardware ================= */
  '3.4': [
    {at: 0, title: 'The parts of a MAC address', caption: 'A MAC address is 48 bits long, written as 12 hexadecimal digits in six pairs. The first half is the manufacturer code and the second half is the serial code of the device.',
      svg: fig(360, J([
        rc(76, 88, 66, 12, GOLD, {r: 2, e: GOLDE, sw: 1.2}), box(60, 34, 150, 56, 'teal', {fill: '#e6f8f3', r: 6}), rc(98, 46, 32, 30, DARK, {r: 4, e: DARKE}), rc(150, 50, 16, 8, GOLD, {r: 2}), rc(150, 64, 16, 8, GOLD, {r: 2}),
        box(196, 40, 34, 44, 'grey', {r: 4}), rc(204, 50, 18, 24, DARK, {r: 2}),
        T(254, 58, 'Network interface card (NIC)', {z: 18, w: 700}), T(254, 82, 'given a unique MAC address when it is made', {z: 15, c: MUTE}),
        ['00', '1A', '2B', '3C', '4D', '5E'].map((v, i) => box(61 + i * 104, 128, 78, 66, i < 3 ? 'blue' : 'teal', {r: 8}) + T(100 + i * 104, 173, v, {z: 30, w: 700, a: 'middle', m: true}) + (i < 5 ? T(152 + i * 104, 170, ':', {z: 30, w: 700, a: 'middle', m: true, c: MUTE}) : '')),
        path('M61 204v9h286v-9', 'blue', {fill: 'none'}), path('M373 204v9h286v-9', 'teal', {fill: 'none'}),
        tag(204, 244, 'Manufacturer code', 'blue', {z: 17, w: 200}), T(204, 282, 'identifies the company that made it', {z: 15, c: MUTE, a: 'middle'}),
        tag(516, 244, 'Serial code', 'teal', {z: 17, w: 140}), T(516, 282, 'unique to this device', {z: 15, c: MUTE, a: 'middle'}),
        fact(360, 306, '6 pairs of hex digits × 8 bits each = 48 bits'),
      ]), 'A network interface card, and below it the MAC address 00:1A:2B:3C:4D:5E in six boxes. The first three pairs are bracketed as the manufacturer code and the last three as the serial code.')},
    {at: 1, title: 'IPv4 and IPv6 addresses', caption: 'An IPv4 address is 32 bits, written as four denary numbers separated by full stops. An IPv6 address is 128 bits, written as eight groups of four hexadecimal digits separated by colons.',
      svg: fig(340, J([
        tag(62, 46, 'IPv4', 'blue', {z: 17, w: 76}), T(114, 52, '32 bits: four denary numbers from 0 to 255, separated by full stops', {z: 16}),
        ['192', '168', '1', '24'].map((v, i) => box(123 + i * 126, 70, 96, 58, 'blue', {r: 8}) + T(171 + i * 126, 110, v, {z: 28, w: 700, a: 'middle', m: true}) + (i < 3 ? T(234 + i * 126, 112, '.', {z: 30, w: 700, a: 'middle', m: true}) : '') + T(171 + i * 126, 150, '8 bits', {z: 15, c: MUTE, a: 'middle'})),
        line(40, 178, 680, 178, 'grey', {edge: '#d5dfdc', sw: 2}),
        tag(62, 214, 'IPv6', 'teal', {z: 17, w: 76}), T(114, 220, '128 bits: eight groups of four hexadecimal digits, separated by colons', {z: 16}),
        ['2001', '0db8', '85a3', '0000', '0000', '8a2e', '0370', '7334'].map((v, i) => box(39 + i * 82, 238, 68, 52, 'teal', {r: 7}) + T(73 + i * 82, 271, v, {z: 19, w: 700, a: 'middle', m: true}) + (i < 7 ? T(114 + i * 82, 270, ':', {z: 20, w: 700, a: 'middle', m: true, c: MUTE}) : '') + T(73 + i * 82, 312, '16 bits', {z: 15, c: MUTE, a: 'middle'})),
      ]), 'The IPv4 address 192.168.1.24 shown as four boxes of 8 bits each, and the IPv6 address 2001:0db8:85a3:0000:0000:8a2e:0370:7334 shown as eight boxes of 16 bits each.')},
    {at: 3, title: 'What a router does with a packet', caption: 'When a packet arrives, the router reads the destination IP address in its header, uses its routing table to decide where to send it, and forwards it to the correct device or on to the next router.',
      svg: fig(380, J([
        box(30, 30, 222, 326, 'teal', {fill: '#f3fbf9', dash: '8 6', r: 14}), T(46, 56, 'Local network (LAN)', {z: 16, w: 600, c: C.teal[1]}),
        line(140, 208, 322, 206, 'grey'), line(156, 294, 324, 216, 'grey'),
        laptop(120, 96), tag(120, 150, '192.168.1.24', 'green', {z: 15, m: true, w: 136}),
        phone(120, 210), T(120, 258, '192.168.1.25', {z: 15, m: true, a: 'middle', c: MUTE}),
        printer(120, 300), T(120, 344, '192.168.1.26', {z: 15, m: true, a: 'middle', c: MUTE}),
        arrow(320, 192, 174, 106, 'green', {sw: 7}),
        cloud(616, 214), T(620, 216, 'Internet', {z: 18, w: 700, a: 'middle'}),
        arrow(538, 206, 456, 206, 'blue', {sw: 8}),
        router(385, 206),
        envelope(498, 152), T(452, 114, 'To: 192.168.1.24', {z: 15, m: true, w: 600}), step(430, 108, 1),
        tag(385, 262, 'Router', 'grey', {z: 17, w: 100}), step(313, 262, 2), note(385, 302, ['reads the destination IP', 'address, then uses its', 'routing table']),
        step(232, 176, 3),
      ]), 'A packet addressed to 192.168.1.24 arrives from the internet at a router. The router reads the destination IP address and forwards the packet to the laptop with that address on the local network, not to the phone or the printer.')},
  ],

  /* ================= 4.1 Types of software and interrupts ================= */
  '4.1': [
    {at: 2, title: 'The layers of a computer system', caption: 'Each layer relies on the one below it: applications run on the operating system, the operating system is loaded by the firmware (bootloader), and the firmware is stored on the hardware.',
      svg: fig(384, J([
        [['Hardware', 'grey', 288, 'CPU, memory, storage, devices'], ['Firmware', 'purple', 218, 'the bootloader loads the OS'], ['Operating system', 'teal', 148, 'manages the hardware for apps'], ['Applications', 'green', 78, 'word processor, browser, games']].map(([name, c, cy, what]) => { const w = n1(name.length * 10.2 + 30);
          return plate(200, cy, 150, 50, 22, c) + tag(410 + w / 2, cy - 4, name, c, {z: 17, w}) + lead(408, cy - 2, 346, cy + 10) + T(412, cy + 32, what, {z: 15, c: MUTE}); }),
        [-58, 0, 58].map(d => path(`M${200 + d} 70L${222 + d} 78L${200 + d} 86L${178 + d} 78Z`, 'green', {fill: '#fff', sw: 2})),
      ]), 'Four slabs stacked on top of each other. From the bottom: hardware, firmware, operating system, applications.')},
    {at: 3, title: 'Where interrupts come from', caption: 'An interrupt is a signal sent to the processor by a hardware device or by software to show that something needs attention.',
      svg: figCode(392, J([
        tag(134, 56, 'Hardware interrupts', 'grey', {z: 17, w: 212}), tag(586, 56, 'Software interrupts', 'teal', {z: 17, w: 208}),
        chip(360, 212, 56),
        box(176, 104, 50, 50, 'grey', {r: 10}) + rc(183, 109, 36, 34, '#fff', {r: 7}) + T(201, 133, 'A', {z: 19, w: 700, a: 'middle'}), T(164, 135, 'key pressed', {z: 16, a: 'end'}),
        printer(200, 214), TL(156, 207, ['printer out', 'of paper'], {z: 16, a: 'end', lh: 21}),
        line(180, 297, 160, 297, 'grey', {sw: 6}) + box(180, 280, 38, 34, 'grey', {r: 6}) + rc(218, 287, 16, 20, PIN, {e: C.grey[1], sw: 1.5}), TL(150, 291, ['device', 'plugged in'], {z: 16, a: 'end', lh: 21}),
        arrow(238, 130, 286, 178, 'yellow', {sw: 5, edge: AMBER}), arrow(244, 212, 286, 212, 'yellow', {sw: 5, edge: AMBER}), arrow(238, 294, 286, 246, 'yellow', {sw: 5, edge: AMBER}),
        [[128, '÷0'], [212, '2→1'], [296, '!']].map(([y, s]) => box(486, y - 26, 56, 50, 'teal', {fill: '#fff', r: 7}) + `<path d="M486 ${y - 12}v-7a7 7 0 0 1 7 -7h42a7 7 0 0 1 7 7v7z" fill="${C.teal[1]}"/>` + T(514, y + 10, s, {z: 16, w: 700, a: 'middle', m: true})),
        T(552, 135, 'divide by zero', {z: 16}), TL(552, 207, ['two processes want', 'the same memory'], {z: 16, lh: 21}), T(552, 303, 'program error', {z: 16}),
        arrow(480, 130, 434, 178, 'yellow', {sw: 5, edge: AMBER}), arrow(476, 212, 434, 212, 'yellow', {sw: 5, edge: AMBER}), arrow(480, 294, 434, 246, 'yellow', {sw: 5, edge: AMBER}),
        fact(360, 342, 'An interrupt is a signal that something needs the processor’s attention', {z: 15}),
      ]), 'A CPU chip in the middle receiving signals. From the left, hardware interrupts: a key pressed, a printer out of paper, a device plugged in. From the right, software interrupts: divide by zero, two processes wanting the same memory, a program error.')},
    {at: 4, title: 'How an interrupt is handled', caption: 'The current task is paused and its state (the registers, including the PC) is saved. The interrupt service routine runs, then the state is restored and the task continues from where it stopped.',
      svg: fig(388, J([
        arrow(240, 34, 240, 106, 'red', {sw: 8}), step(274, 48, 1), T(298, 46, 'Interrupt signal arrives', {z: 17, w: 600}), T(298, 70, 'checked at the end of each fetch–decode–execute cycle', {z: 15, c: MUTE}),
        box(40, 112, 200, 50, 'teal'), T(140, 143, 'Current task', {z: 17, w: 600, a: 'middle'}),
        box(240, 112, 260, 50, 'grey', {fill: '#fff', dash: '7 6'}), T(370, 143, 'task paused', {z: 16, c: MUTE, a: 'middle', i: true}),
        box(500, 112, 180, 50, 'teal'), step(526, 137, 5), T(608, 143, 'continues', {z: 17, w: 600, a: 'middle'}),
        box(280, 240, 180, 52, 'purple'), step(306, 266, 3), T(388, 272, 'ISR runs', {z: 17, w: 600, a: 'middle'}),
        curve('M240 168V258Q240 266 248 266H262', 276, 266, 0, 'blue', {sw: 7}), step(206, 214, 2), TL(182, 210, ['registers and PC', 'saved on a stack'], {z: 15, a: 'end', lh: 20}),
        curve('M464 266H492Q500 266 500 258V182', 500, 166, -90, 'blue', {sw: 7}), step(534, 214, 4), TL(558, 210, ['saved state', 'is restored'], {z: 15, lh: 20}),
        T(370, 316, 'the interrupt service routine for that interrupt', {z: 15, c: MUTE, a: 'middle'}),
        fact(360, 336, 'A lower-priority interrupt waits until the CPU is free'),
      ]), 'A timeline. The current task runs, an interrupt arrives, the registers are saved, the interrupt service routine runs, the saved state is restored and the task continues.')},
  ],

  /* ================= 4.2 Languages, translators and IDEs ================= */
  '4.2': [
    {at: 2, title: 'What a compiler does', caption: 'A compiler translates the whole high-level program into machine code in one go, producing an executable file. Any errors are reported together for the whole program after translation.',
      svg: figCode(336, J([
        T(105, 44, 'Source code', {z: 17, w: 700, a: 'middle'}), doc(40, 58, 130, 160, 'blue'),
        ['a = 5', 'b = 7', 'c = a + b', 'print(c)'].map((s, i) => T(56, 104 + i * 28, s, {z: 15, m: true})),
        note(105, 246, ['the whole program', 'is translated at once']),
        arrow(180, 138, 264, 138, 'blue', {sw: 10}), machine(360, 138, 'Compiler'), arrow(456, 138, 540, 138, 'green', {sw: 10}),
        T(615, 44, 'Executable file', {z: 17, w: 700, a: 'middle'}), doc(550, 58, 130, 160, 'green'),
        ['01001101', '10110010', '00101110', '11010001'].map((s, i) => T(566, 104 + i * 28, s, {z: 15, m: true})),
        note(615, 246, ['machine code that runs', 'without the compiler']),
        arrow(360, 192, 360, 238, 'red', {sw: 6}),
        box(256, 242, 208, 70, 'red', {r: 10}), T(360, 272, 'Error report', {z: 17, w: 700, a: 'middle'}), T(360, 296, 'for the whole program', {z: 15, c: MUTE, a: 'middle'}),
      ]), 'A source code file goes into a compiler, which produces an executable file of machine code. A second arrow from the compiler leads to an error report for the whole program.')},
    {at: 3, title: 'What an interpreter does', caption: 'An interpreter translates and executes the program one line at a time. When it finds an error it stops at that line, and no executable file is produced.',
      svg: figCode(370, J([
        win(30, 30, 324, 310, 'Source code'),
        ['name = "Sam"', 'print("Hi", name)', 'prnt(name)', 'age = 14', 'print(age)'].map((s, i) => { const cy = 98 + i * 46;
          return (i < 3 ? rc(36, cy - 19, 312, 38, i < 2 ? C.green[0] : C.red[0], {r: 5}) : '') + T(60, cy + 5, i + 1, {z: 15, m: true, a: 'end', c: MUTE}) + T(72, cy + 5, s, {z: 15, m: true, c: i > 2 ? MUTE : INK})
            + (i < 3 ? T(330, cy + 7, i < 2 ? '✓' : '✗', {z: 19, w: 700, a: 'middle', c: C[i < 2 ? 'green' : 'red'][1]}) : T(340, cy + 5, 'not run', {z: 15, a: 'end', c: MUTE, i: true})); }),
        arrow(360, 98, 444, 98, 'blue', {sw: 8}), T(400, 72, 'one line', {z: 15, a: 'middle'}), T(400, 134, 'at a time', {z: 15, a: 'middle'}),
        machine(540, 98, 'Interpreter'),
        arrow(540, 152, 540, 190, 'green', {sw: 8}),
        rc(400, 194, 280, 66, DARK, {r: 10, e: DARKE}), T(416, 218, 'Output', {z: 15, c: GLOW, w: 600}), T(416, 245, 'Hi Sam', {z: 17, m: true, c: '#fff', w: 600}),
        curve('M358 190H370Q378 190 378 198V301Q378 309 386 309H387', 398, 309, 0, 'red', {sw: 5}),
        box(400, 278, 280, 62, 'red', {r: 10}), T(540, 304, 'Error on line 3', {z: 17, w: 700, a: 'middle'}), T(540, 326, 'the interpreter stops here', {z: 15, c: MUTE, a: 'middle'}),
      ]), 'A five-line program. The interpreter has translated and run lines 1 and 2, which are ticked, and produced the output Hi Sam. Line 3 contains an error, so the interpreter stops there and lines 4 and 5 are not run.')},
    {at: 4, title: 'The tools in an IDE', caption: 'An IDE puts the tools for writing, testing and debugging a program in one place: a code editor, prettyprint, error diagnostics, auto-completion and a run-time environment.',
      svg: figCode(420, J([
        win(24, 24, 430, 372, 'my_program.py'), rc(388, 31, 56, 20, C.green[1], {r: 5}), T(416, 46, '▶ Run', {z: 14, c: '#fff', w: 600, a: 'middle'}),
        rc(25.5, 56, 38, 234, '#eef3f1'),
        [1, 2, 3, 4, 5].map((n, i) => T(54, 86 + i * 34, n, {z: 15, m: true, a: 'end', c: MUTE})),
        codeLine(74, 86, [['total = '], ['0', NUM]]),
        codeLine(74, 120, [['for', KW], [' i '], ['in', KW], [' '], ['range', FN], ['('], ['5', NUM], ['):']]),
        codeLine(74, 154, [['    total = total + i']]),
        codeLine(74, 188, [['prnt(total)']]), `<path d="M74 194q4.5 -5 9 0t9 0t9 0t9 0" fill="none" stroke="${C.red[1]}" stroke-width="2.2" stroke-linecap="round"/>`, dot(34, 183, 5, C.red[1]),
        codeLine(74, 222, [['pri']]), line(104, 209, 104, 226, 'grey', {edge: INK, sw: 2}),
        box(74, 230, 150, 54, 'blue', {fill: '#fff', r: 6, sw: 2}), rc(76, 232, 146, 25, C.blue[0], {r: 4}), T(86, 250, 'print', {z: 15, m: true, w: 600}), T(86, 276, 'property', {z: 15, m: true, c: MUTE}),
        `<path d="M24 290H454V384a12 12 0 0 1 -12 12H36a12 12 0 0 1 -12 -12Z" fill="${DARK}"/>`,
        T(40, 314, 'Output', {z: 15, c: GLOW, w: 600}), T(40, 342, '> run my_program.py', {z: 15, m: true, c: '#fff'}), T(40, 368, "Error on line 4: 'prnt' is not defined", {z: 15, m: true, c: '#ffb4a8'}),
        tag(548, 62, 'Code editor', 'teal', {z: 16, w: 140}), lead(476, 62, 300, 80), T(480, 97, 'type and edit the program', {z: 15, c: MUTE}),
        tag(543, 132, 'Prettyprint', 'purple', {z: 16, w: 130}), lead(476, 132, 252, 116), T(480, 167, 'colours and indents the code', {z: 15, c: MUTE}),
        tag(568, 202, 'Error diagnostics', 'red', {z: 16, w: 180}), lead(476, 202, 186, 184), T(480, 237, 'shows where the errors are', {z: 15, c: MUTE}),
        tag(563, 272, 'Auto-completion', 'blue', {z: 16, w: 170}), lead(476, 272, 228, 258), T(480, 307, 'suggests the rest of a word', {z: 15, c: MUTE}),
        tag(581, 342, 'Run-time environment', 'green', {z: 16, w: 206}), `<line x1="476" y1="342" x2="440" y2="342" stroke="${MUTE}" stroke-width="1.5"/><line x1="453" y1="342" x2="436" y2="342" stroke="#fff" stroke-width="1.5"/><circle cx="436" cy="342" r="3.4" fill="#fff"/>`, T(480, 377, 'runs the program for testing', {z: 15, c: MUTE}),
      ]), 'An IDE window with a short program. Labels point to the code editor, the colour-coded text (prettyprint), a misspelt word underlined in red (error diagnostics), a pop-up suggesting print (auto-completion) and the output panel at the bottom (run-time environment).')},
  ],
};
