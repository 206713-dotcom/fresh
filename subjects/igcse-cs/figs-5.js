// Lesson figures for topic 8 (Programming): 8.1a–8.1d, 8.2 and 8.3. One idea per picture, drawn with the shared kit.
import {fig, T, TL, box, circle, path, line, tag, step, arrow, curve, lead, fact, cells, table, C, INK, MUTE, MONO} from './fig-kit.js';

const G = C.green[1], R = C.red[1], B = C.blue[1], P = C.purple[1];
// the site stylesheet has `.dg text { fill: var(--ink) }`, which beats the fill attribute the kit writes on each <text>;
// repeating the colour as an inline style keeps white badge numbers and coloured labels the colour they were drawn in
const draw = (h, body, label) => fig(h, body.replace(/<text ([^>]*?)fill="([^"]+)"/g, '<text $1fill="$2" style="fill:$2"'), label);

// ---------- parts used by more than one figure ----------
// a line of pseudocode
const K = (x, y, s, o = {}) => T(x, y, s, {m: true, z: 16, w: 600, ...o});
// a variable: a box in memory with its name on a plate on the front and its value inside
const mem = (x, y, w, h, name, value, c = 'teal', o = {}) => { const pw = name.length * 8.4 + 22, px = x + w / 2 - pw / 2;
  return box(x, y, w, h, c, {r: 10, dash: o.dash, fill: o.fill})
    + T(x + w / 2, y + h / 2 + (o.z || 26) * .35 - 4, value, {m: true, z: o.z || 26, w: 700, a: 'middle', c: o.ink})
    + `<rect x="${px}" y="${y + h - 11}" width="${pw}" height="24" rx="6" fill="#fff" stroke="${C[c][1]}" stroke-width="2"/>`
    + T(x + w / 2, y + h + 6, name, {m: true, z: 14, w: 600, a: 'middle'}); };
// a row of big cells with a colour per cell: colour(i) returns the kit colour name
const row = (x, y, vals, o = {}) => { const cw = o.cw || 72, h = o.h || 64;
  return vals.map((v, i) => { const c = o.colour ? o.colour(i) : 'teal';
    return c === 'empty' ? box(x + i * cw, y, cw - 4, h, 'grey', {r: 8, fill: '#fff', dash: '4 6'})
      : box(x + i * cw, y, cw - 4, h, c, {r: 8}) + T(x + i * cw + (cw - 4) / 2, y + h / 2 + (o.z || 30) * .35, v, {m: true, z: o.z || 30, w: 700, a: 'middle'}); }).join(''); };
// index numbers under a row of cells (blue = addresses)
const idx = (x, y, nums, cw) => nums.map((n, i) => T(x + i * cw + (cw - 4) / 2, y, n, {m: true, z: 18, w: 700, a: 'middle', c: B})).join('');
// a square bracket that gathers a run of cells: dir 1 opens upwards (sits under the cells), -1 opens downwards
const bracket = (x1, x2, y, dir, c = 'teal') => `<path d="M${x1} ${y} v${dir * 10} H${x2} v${-dir * 10}" fill="none" stroke="${C[c][1]}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
// flowchart decision
const diamond = (cx, cy, hw, hh, c = 'yellow') => path(`M${cx} ${cy - hh} L${cx + hw} ${cy} L${cx} ${cy + hh} L${cx - hw} ${cy}Z`, c);
// tick and cross badges
const tick = (cx, cy) => `<circle cx="${cx}" cy="${cy}" r="13" fill="${G}"/><path d="M${cx - 6} ${cy} l4.5 5 l8 -10" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`;
const cross = (cx, cy) => `<circle cx="${cx}" cy="${cy}" r="13" fill="${R}"/><path d="M${cx - 5.5} ${cy - 5.5} l11 11 M${cx + 5.5} ${cy - 5.5} l-11 11" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/>`;
// a text file: a page with a folded corner and its file name on the top line
const doc = (x, y, w, h, name) => path(`M${x} ${y} H${x + w - 22} L${x + w} ${y + 22} V${y + h} H${x} Z`, 'grey', {fill: '#fff'})
  + path(`M${x + w - 22} ${y} V${y + 22} H${x + w}`, 'grey', {fill: C.grey[0]}) + K(x + 14, y + 27, name, {z: 14}) + line(x + 12, y + 40, x + w - 12, y + 40, 'grey', {sw: 1.5});
// a program window with a title bar
const win = (x, y, w, h, title) => box(x, y, w, h, 'grey', {fill: '#fff', r: 10})
  + `<path d="M${x} ${y + 26} V${y + 10} a10 10 0 0 1 10 -10 H${x + w - 10} a10 10 0 0 1 10 10 V${y + 26} Z" fill="${C.grey[0]}" stroke="${C.grey[1]}" stroke-width="2.5" stroke-linejoin="round"/>`
  + [0, 1, 2].map(i => `<circle cx="${x + 16 + i * 14}" cy="${y + 13}" r="4" fill="${[R, C.yellow[1], G][i]}"/>`).join('') + T(x + w / 2 + 14, y + 18, title, {z: 14, w: 600, a: 'middle'});
// grey bars that stand for lines of code or text
const bars = (x, y, ws) => ws.map((w, i) => `<rect x="${x}" y="${y + i * 16}" width="${w}" height="7" rx="3.5" fill="${C.grey[0]}"/>`).join('');
// a wrapped sweet
const sweet = (cx, cy, c = 'teal') => { const [f, e] = C[c];
  return `<path d="M${cx - 11} ${cy} l-9 -7 v14z M${cx + 11} ${cy} l9 -7 v14z" fill="${f}" stroke="${e}" stroke-width="2.5" stroke-linejoin="round"/><ellipse cx="${cx}" cy="${cy}" rx="12.5" ry="10.5" fill="${f}" stroke="${e}" stroke-width="2.5"/><path d="M${cx - 6} ${cy - 4} q6 -5 12 0" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>`; };
// a dice face showing n
const die = (cx, cy, s, n) => { const d = s * .26, pip = (dx, dy) => `<circle cx="${cx + dx * d}" cy="${cy + dy * d}" r="${s * .085}" fill="${INK}"/>`;
  const P6 = {1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]]};
  return box(cx - s / 2, cy - s / 2, s, s, 'green', {r: s * .2, fill: '#fff'}) + P6[n].map(p => pip(p[0], p[1])).join(''); };
// a padlock (body centred on cx, cy)
const padlock = (cx, cy) => `<path d="M${cx - 10} ${cy - 12} v-9 a10 10 0 0 1 20 0 v9" fill="none" stroke="${P}" stroke-width="5" stroke-linecap="round"/>` + box(cx - 18, cy - 13, 36, 28, 'purple', {r: 6}) + `<circle cx="${cx}" cy="${cy - 1}" r="3.6" fill="${P}"/><rect x="${cx - 1.5}" y="${cy}" width="3" height="8" rx="1.5" fill="${P}"/>`;
// an arrow-shaped label that carries an operation from one value to the next
const chevron = (x, cy, w, s) => path(`M${x} ${cy - 21} H${x + w - 16} L${x + w} ${cy} L${x + w - 16} ${cy + 21} H${x} Z`, 'purple') + T(x + (w - 10) / 2, cy + 5.5, s, {z: 15, w: 600, a: 'middle'});

// ---------- 8.1a ----------
const f81a = [
  {at: 0, title: 'A variable is a named box in memory', caption: 'A variable is a named memory location whose value can change while the program runs. A constant is given its value once and cannot be changed while the program runs.',
    svg: draw(350, [
      line(360, 34, 360, 316, 'grey', {sw: 2, dash: '3 9'}),
      tag(190, 46, 'VARIABLE', 'teal', {z: 18, w: 150}),
      K(190, 96, 'Score ← 0', {a: 'middle', z: 19}),
      arrow(190, 108, 190, 154, 'blue', {sw: 8}),
      mem(100, 160, 180, 96, 'Score', '0', 'teal', {z: 42}),
      TL(190, 298, ['the value can change', 'while the program runs'], {a: 'middle', z: 16, c: MUTE}),
      tag(530, 46, 'CONSTANT', 'purple', {z: 18, w: 156}),
      K(530, 96, 'CONSTANT MaxLives ← 3', {a: 'middle', z: 19}),
      mem(440, 160, 180, 96, 'MaxLives', '3', 'grey', {z: 42}),
      padlock(530, 158),
      TL(530, 298, ['set once: it cannot change', 'while the program runs'], {a: 'middle', z: 16, c: MUTE}),
    ].join(''), 'A variable drawn as a box in memory labelled Score with the value 0 going in, beside a locked box labelled MaxLives holding the constant 3')},
  {at: 1, title: 'A phone number is a STRING, not an INTEGER', caption: 'Stored as an INTEGER, 07700 900123 loses its leading 0 and its space. Stored as a STRING it is kept exactly as typed, and you never do arithmetic with it.',
    svg: draw(340, [
      tag(360, 52, '07700 900123', 'yellow', {z: 26, m: true, w: 264, h: 56}),
      arrow(286, 88, 196, 150, 'red', {sw: 7}), arrow(434, 88, 524, 150, 'green', {sw: 7}),
      T(206, 112, 'stored as', {z: 15, c: MUTE, a: 'end'}), T(514, 112, 'stored as', {z: 15, c: MUTE}),
      mem(60, 160, 260, 84, 'INTEGER', '7700900123', 'red', {z: 26}),
      mem(400, 160, 260, 84, 'STRING', '"07700 900123"', 'green', {z: 24}),
      cross(78, 302), T(100, 308, 'the leading 0 and the space are lost', {z: 15, w: 600}),
      tick(438, 302), T(460, 308, 'kept exactly as typed', {z: 15, w: 600}),
    ].join(''), 'The phone number 07700 900123 stored two ways: as an INTEGER it becomes 7700900123, as a STRING it stays "07700 900123"')},
  {at: 3, title: 'DIV and MOD: sharing 17 sweets into groups of 5', caption: '17 DIV 5 = 3 because three whole groups of 5 fit into 17. 17 MOD 5 = 2 because 2 are left over as the remainder.',
    svg: draw(370, [
      T(360, 44, '17 sweets shared into groups of 5', {z: 19, w: 600, a: 'middle'}),
      ...[30, 194, 358].map(x => box(x, 68, 154, 106, 'grey', {fill: '#fff', r: 12})
        + [29, 77, 125].map(d => sweet(x + d, 100)).join('') + [53, 101].map(d => sweet(x + d, 142)).join('')),
      box(556, 68, 110, 106, 'yellow', {fill: '#fffaf0', r: 12, dash: '7 6'}), sweet(587, 121, 'yellow'), sweet(635, 121, 'yellow'),
      bracket(30, 512, 186, 1, 'teal'), bracket(556, 666, 186, 1, 'yellow'),
      tag(271, 234, '17 DIV 5 = 3', 'teal', {z: 20, m: true, w: 196, h: 44}), T(271, 280, '3 full groups', {z: 16, a: 'middle', c: MUTE}),
      tag(611, 234, '17 MOD 5 = 2', 'yellow', {z: 20, m: true, w: 172, h: 44}), T(611, 280, '2 left over', {z: 16, a: 'middle', c: MUTE}),
      fact(360, 310, '3 groups of 5, plus 2 left over, makes 17'),
    ].join(''), 'Seventeen sweets shared into groups of five: three full groups, so 17 DIV 5 is 3, and two sweets left over, so 17 MOD 5 is 2')},
];

// ---------- 8.1b ----------
const loopCol = [128, 352, 600];
const f81b = [
  {at: 1, title: 'IF: one condition, two paths', caption: 'An IF statement tests a condition: TRUE follows one path, FALSE follows the other. Nesting a second IF in the ELSE part gives a third outcome.',
    svg: draw(434, [
      arrow(220, 18, 220, 48, 'grey', {sw: 6}),
      diamond(220, 104, 112, 54), K(220, 110, 'Mark >= 70?', {a: 'middle', z: 17}),
      arrow(336, 104, 424, 104, 'green', {sw: 6}), T(376, 90, 'TRUE', {z: 15, w: 700, a: 'middle', c: G}),
      tag(552, 104, 'Grade ← "Distinction"', 'teal', {m: true, z: 16, w: 248, h: 52}),
      arrow(220, 162, 220, 204, 'red', {sw: 6}), T(234, 188, 'FALSE', {z: 15, w: 700, c: R}),
      diamond(220, 262, 112, 54), K(220, 268, 'Mark >= 50?', {a: 'middle', z: 17}),
      arrow(336, 262, 424, 262, 'green', {sw: 6}), T(376, 248, 'TRUE', {z: 15, w: 700, a: 'middle', c: G}),
      tag(552, 262, 'Grade ← "Pass"', 'teal', {m: true, z: 16, w: 248, h: 52}),
      arrow(220, 320, 220, 358, 'red', {sw: 6}), T(234, 344, 'FALSE', {z: 15, w: 700, c: R}),
      tag(220, 388, 'Grade ← "Fail"', 'teal', {m: true, z: 16, w: 224, h: 52}),
      TL(428, 362, ['Test the highest mark first:', 'a mark of 85 is also at least 50.'], {z: 16, c: MUTE}),
    ].join(''), 'Flowchart: a decision diamond Mark >= 70 with a TRUE path to Distinction and a FALSE path to a second diamond Mark >= 50, whose TRUE path gives Pass and FALSE path gives Fail')},
  {at: 3, title: 'Three loops: where is the test?', caption: 'FOR repeats a fixed number of times. WHILE tests its condition before each pass, so it may never run. REPEAT … UNTIL tests after each pass, so it always runs at least once.',
    svg: draw(446, [
      tag(loopCol[0], 50, 'FOR … NEXT', 'teal', {z: 18, w: 204, sub: 'count-controlled'}),
      tag(loopCol[1], 50, 'WHILE … ENDWHILE', 'blue', {z: 18, w: 204, sub: 'pre-condition: tests first'}),
      tag(loopCol[2], 50, 'REPEAT … UNTIL', 'purple', {z: 18, w: 200, sub: 'post-condition: tests last'}),
      // FOR: no condition, a counter
      arrow(128, 82, 128, 170, 'grey', {sw: 5}),
      curve('M182 131.7 A84 84 0 1 1 63.1 142.7', 74, 131.7, -45, 'blue', {sw: 6}),
      tag(128, 196, 'OUTPUT Count', 'teal', {m: true, z: 15, w: 140, h: 46}),
      T(128, 312, 'Count', {z: 15, w: 600, a: 'middle', m: true}),
      cells(40, 322, ['1', '2', '3', '4', '5'], {cw: 36, h: 36, z: 17, hi: [2]}),
      fact(128, 394, 'runs exactly 5 times', {z: 15}),
      // WHILE: test, then body
      arrow(352, 80, 352, 110, 'grey', {sw: 5}),
      diamond(352, 154, 86, 42), K(352, 159, 'Balance < 1000?', {a: 'middle', z: 15}),
      arrow(352, 198, 352, 238, 'green', {sw: 5}), T(364, 224, 'TRUE', {z: 14, w: 700, c: G}),
      box(272, 242, 160, 56, 'teal'), K(352, 265, 'Balance ←', {a: 'middle', z: 14}), K(352, 285, 'Balance * 1.05', {a: 'middle', z: 14}),
      curve('M352 300 V322 H250 V94 H338', 347, 94, 0, 'blue', {sw: 5}),
      curve('M440 154 H462 V320', 462, 332, 90, 'red', {sw: 5}), T(442, 140, 'FALSE', {z: 14, w: 700, c: R}),
      fact(352, 394, 'may run 0 times', {z: 15}),
      // REPEAT: body, then test
      arrow(600, 80, 600, 112, 'grey', {sw: 5}),
      tag(600, 140, 'INPUT Guess', 'teal', {m: true, z: 15, w: 150, h: 48}),
      arrow(600, 166, 600, 204, 'grey', {sw: 5}),
      diamond(600, 248, 86, 42), K(600, 253, 'Guess = Secret?', {a: 'middle', z: 15}),
      curve('M512 248 H498 V94 H586', 595, 94, 0, 'red', {sw: 5}), T(506, 228, 'FALSE', {z: 14, w: 700, c: R}),
      arrow(600, 292, 600, 334, 'green', {sw: 5}), T(612, 318, 'TRUE', {z: 14, w: 700, c: G}),
      fact(600, 394, 'runs at least once', {z: 15}),
    ].join(''), 'Three loops side by side. FOR: a counter going 1 to 5 around one statement. WHILE: the test comes before the loop body. REPEAT UNTIL: the test comes after the loop body')},
  {at: 4, title: 'Nested loops: the inner loop runs fully every time', caption: 'The inner loop runs completely for every pass of the outer loop, so 3 rows × 4 columns gives 12 outputs. Here the program has reached Row 2, Column 3.',
    svg: draw(366, [
      box(24, 42, 340, 296, 'teal', {r: 12}), K(42, 76, 'FOR Row ← 1 TO 3'),
      box(44, 98, 300, 176, 'yellow', {r: 10}), K(60, 130, 'FOR Column ← 1 TO 4'),
      box(60, 146, 268, 66, 'green', {r: 8, fill: '#fff'}), K(72, 173, 'OUTPUT Row, " x ", Column,', {z: 14}), K(131, 195, '" = ", Row * Column', {z: 14}),
      K(60, 254, 'NEXT Column'), K(42, 316, 'NEXT Row'),
      tag(326, 42, '× 3', 'teal', {z: 16, w: 60}), tag(306, 98, '× 4', 'yellow', {z: 16, w: 60}),
      T(574, 40, 'Column', {z: 15, w: 600, a: 'middle', c: MUTE}),
      ...[1, 2, 4].map(n => T(456 + (n - 1) * 60 + 28, 78, n, {m: true, z: 17, w: 700, a: 'middle', c: MUTE})),
      tag(604, 72, '3', 'blue', {z: 17, w: 40, m: true}),
      T(444, 124, 'Row 1', {z: 15, w: 600, a: 'end', c: MUTE}), tag(416, 178, 'Row 2', 'blue', {z: 15, w: 64}), T(444, 244, 'Row 3', {z: 15, w: 600, a: 'end', c: MUTE}),
      row(456, 92, ['1', '2', '3', '4'], {cw: 60, h: 52, z: 20, colour: () => 'green'}),
      row(456, 152, ['2', '4', '6', ''], {cw: 60, h: 52, z: 20, colour: i => i < 2 ? 'green' : i === 2 ? 'yellow' : 'empty'}),
      row(456, 212, ['', '', '', ''], {cw: 60, h: 52, z: 20, colour: () => 'empty'}),
      fact(574, 286, '3 × 4 = 12 outputs'),
    ].join(''), 'The inner FOR Column loop drawn inside the outer FOR Row loop, beside a 3 by 4 grid being filled one row at a time, with Row 2 Column 3 highlighted')},
];

// ---------- 8.1c ----------
const f81c = [
  {at: 0, title: 'A string is a row of numbered characters', caption: 'In Cambridge pseudocode the first character is at position 1. SUBSTRING("Computer", 4, 3) starts at position 4 and takes 3 characters, giving "put"; LENGTH counts all 8 characters.',
    svg: draw(326, [
      tag(380, 46, 'SUBSTRING("Computer", 4, 3)', 'yellow', {m: true, z: 17, w: 310, h: 40}),
      arrow(541, 46, 590, 46, 'green', {sw: 6}), tag(642, 46, '"put"', 'green', {m: true, z: 19, w: 92, h: 40}),
      T(418, 94, 'start at position 4, take 3 characters', {a: 'middle', z: 15, c: MUTE}),
      bracket(312, 524, 118, -1, 'yellow'),
      row(96, 128, [...'Computer'], {cw: 72, colour: i => i >= 3 && i <= 5 ? 'yellow' : 'teal'}),
      T(86, 222, 'position', {a: 'end', z: 15, w: 600, c: B}), idx(96, 223, [1, 2, 3, 4, 5, 6, 7, 8], 72),
      bracket(96, 664, 238, 1, 'teal'),
      tag(380, 286, 'LENGTH("Computer") = 8', 'teal', {m: true, z: 17, w: 270, h: 40}),
    ].join(''), 'The string Computer as eight character cells numbered 1 to 8, with positions 4 to 6 highlighted as the substring put and a bracket showing the length is 8')},
  {at: 1, title: 'Looping through a string one character at a time', caption: 'The loop counter Index is used as the position, so SUBSTRING(Word, Index, 1) picks out one character on each pass. LCASE turns "O" into "o", so capital vowels are counted too.',
    svg: draw(356, [
      tag(148, 46, 'Index = 1', 'blue', {m: true, z: 16, w: 128}), arrow(148, 66, 148, 118, 'blue', {sw: 7}),
      T(418, 78, 'then Index = 2, 3, 4, 5, 6', {a: 'middle', z: 15, c: MUTE}), arrow(232, 96, 606, 96, 'blue', {sw: 4, dash: '2 9'}),
      row(108, 124, [...'Orange'], {cw: 84, colour: i => i === 0 ? 'yellow' : 'teal'}),
      T(98, 218, 'position', {a: 'end', z: 15, w: 600, c: B}), idx(108, 219, [1, 2, 3, 4, 5, 6], 84),
      arrow(148, 230, 148, 262, 'purple', {sw: 6}), K(162, 252, 'LCASE', {z: 14, c: P}),
      mem(78, 268, 140, 60, 'Letter', '"o"', 'teal', {z: 24}),
      arrow(226, 298, 320, 298, 'green', {sw: 6}), T(272, 284, 'a vowel?', {a: 'middle', z: 14, c: MUTE}),
      mem(328, 268, 140, 60, 'Vowels', '1', 'green', {z: 26}),
      TL(486, 292, ['add 1 when Letter is', 'a, e, i, o or u'], {z: 15, c: MUTE}),
    ].join(''), 'The word Orange as six character cells. A pointer labelled Index = 1 sits on the first character, which is copied in lower case into Letter and adds 1 to Vowels')},
  {at: 2, title: 'A whole number from RANDOM()', caption: 'RANDOM() returns a number between 0 and 1. Multiplying by 5 and rounding gives a whole number from 0 to 5, and adding 1 gives 1 to 6. The ends, 1 and 6, come up half as often as the others.',
    svg: draw(318, [
      tag(75, 58, 'RANDOM()', 'purple', {m: true, z: 15, w: 104}), arrow(75, 74, 75, 94, 'purple', {sw: 4}),
      tag(75, 130, '0.73', 'yellow', {m: true, z: 24, w: 90, h: 64}), chevron(126, 130, 86, '× 5'),
      tag(263, 130, '3.65', 'yellow', {m: true, z: 24, w: 90, h: 64}), chevron(314, 130, 86, 'ROUND'),
      tag(451, 130, '4', 'yellow', {m: true, z: 24, w: 90, h: 64}), chevron(502, 130, 86, '+ 1'),
      tag(639, 130, '5', 'green', {m: true, z: 24, w: 90, h: 64}),
      T(75, 188, 'between 0 and 1', {a: 'middle', z: 14, c: MUTE}), T(263, 188, 'between 0 and 5', {a: 'middle', z: 14, c: MUTE}), T(451, 188, 'whole: 0 to 5', {a: 'middle', z: 14, c: MUTE}),
      arrow(639, 166, 639, 212, 'green', {sw: 7}), die(639, 252, 68, 5),
      fact(300, 232, 'Dice ← ROUND(RANDOM() * 5, 0) + 1', {m: true, z: 16, w: 366}),
      T(300, 292, '1 to 6, but 1 and 6 are less likely', {a: 'middle', z: 15, c: MUTE}),
    ].join(''), 'Worked example: RANDOM gives 0.73, times 5 is 3.65, rounded is 4, plus 1 is 5, shown as a dice face with five spots')},
];

// ---------- 8.1d ----------
const f81d = [
  {at: 1, title: 'Arguments are matched to parameters in order', caption: 'The values in the CALL are the arguments. They are passed to the parameters in the same order: 5 goes into Size and \'*\' goes into Symbol.',
    svg: draw(372, [
      K(232, 83, 'CALL DrawLine(', {a: 'end', z: 19}), tag(284, 76, '5', 'yellow', {m: true, z: 22, w: 90, h: 50}), K(336, 84, ',', {z: 19}),
      tag(464, 76, "'*'", 'yellow', {m: true, z: 22, w: 90, h: 50}), K(516, 83, ')', {z: 19}),
      tag(634, 76, 'arguments', 'yellow', {z: 16, w: 116}),
      arrow(284, 106, 284, 178, 'blue', {sw: 8}), arrow(464, 106, 464, 178, 'blue', {sw: 8}), step(254, 138, 1), step(434, 138, 2),
      K(196, 212, 'PROCEDURE DrawLine(', {a: 'end', z: 15}), tag(284, 206, 'Size : INTEGER', 'teal', {m: true, z: 15, w: 160, h: 46}), K(368, 213, ',', {z: 17}),
      tag(464, 206, 'Symbol : CHAR', 'teal', {m: true, z: 15, w: 160, h: 46}), K(548, 212, ')', {z: 17}),
      tag(634, 206, 'parameters', 'teal', {z: 16, w: 120}),
      arrow(374, 234, 374, 276, 'green', {sw: 7}),
      win(254, 282, 240, 72, 'Output'), K(374, 345, '*****', {a: 'middle', z: 28, ls: 5}),
      TL(510, 314, ['Symbol is output', 'Size times'], {z: 15, c: MUTE}),
    ].join(''), 'CALL DrawLine(5, \'*\') above the procedure header: an arrow carries the first argument 5 to the parameter Size and the second argument to Symbol, and the output is five stars')},
  {at: 2, title: 'A function is a machine: values in, one value out', caption: 'The arguments 4.5 and 3 are passed in to the parameters Length and Width. The function works out Length * Width and RETURN sends the single value 13.5 back to where it was called.',
    svg: draw(388, [
      K(86, 126, 'Length', {a: 'middle', z: 15, c: MUTE}), tag(86, 160, '4.5', 'yellow', {m: true, z: 22, w: 96, h: 50}),
      K(86, 216, 'Width', {a: 'middle', z: 15, c: MUTE}), tag(86, 250, '3', 'yellow', {m: true, z: 22, w: 96, h: 50}),
      arrow(140, 160, 244, 160, 'blue', {sw: 8}), arrow(140, 250, 244, 250, 'blue', {sw: 8}),
      box(252, 92, 220, 226, 'grey', {r: 18}),
      ...[[268, 108], [456, 108], [268, 302], [456, 302]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="${C.grey[1]}"/>`),
      `<rect x="244" y="146" width="12" height="28" rx="3" fill="${C.grey[1]}"/><rect x="244" y="236" width="12" height="28" rx="3" fill="${C.grey[1]}"/><rect x="468" y="190" width="12" height="32" rx="3" fill="${C.grey[1]}"/>`,
      T(362, 130, 'FUNCTION', {a: 'middle', z: 14, w: 600, c: MUTE, ls: 1.5}), T(362, 166, 'Area', {a: 'middle', z: 32, w: 700}),
      box(276, 186, 172, 54, 'purple', {r: 8}), K(362, 219, 'Length * Width', {a: 'middle', z: 16}),
      circle(326, 278, 17, 'grey', {fill: '#fff'}), line(326, 278, 336, 268, 'grey', {sw: 3}), circle(398, 278, 17, 'grey', {fill: '#fff'}), line(398, 278, 388, 268, 'grey', {sw: 3}),
      arrow(484, 206, 566, 206, 'green', {sw: 10}), K(520, 184, 'RETURN', {a: 'middle', z: 14, c: G}),
      tag(628, 206, '13.5', 'green', {m: true, z: 24, w: 108, h: 60}),
      TL(628, 262, ['one value,', 'of type REAL'], {a: 'middle', z: 15, c: MUTE}),
      fact(360, 338, 'RoomArea ← Area(4.5, 3)', {m: true, z: 16, w: 290}),
    ].join(''), 'A machine labelled FUNCTION Area with the values 4.5 and 3 going in as Length and Width, and a single returned value 13.5 coming out')},
  {at: 3, title: 'Scope: global and local variables', caption: 'A global variable is declared in the main program and can be used anywhere, including inside a subroutine. A local variable is declared inside a subroutine and cannot be used outside it.',
    svg: draw(390, [
      box(24, 24, 672, 342, 'teal', {fill: '#eefaf7', r: 14}), T(46, 60, 'Main program', {z: 20, w: 700}),
      tag(140, 112, 'GLOBAL', 'teal', {z: 15, w: 100}), mem(60, 138, 160, 64, 'Score', '0', 'teal', {z: 26}),
      TL(140, 248, ['can be used anywhere', 'in the program'], {a: 'middle', z: 15, c: MUTE}),
      box(420, 60, 256, 286, 'purple', {fill: '#f3eefe', r: 12}), K(438, 92, 'PROCEDURE DrawLine', {z: 15}),
      tag(548, 176, 'LOCAL', 'purple', {z: 15, w: 90}), mem(468, 202, 160, 64, 'Count', '1', 'purple', {z: 26}),
      TL(548, 306, ['exists only while', 'DrawLine runs'], {a: 'middle', z: 15, c: MUTE}),
      arrow(228, 160, 470, 160, 'green', {sw: 6}), tick(420, 160), T(318, 144, 'can be used inside', {a: 'middle', z: 15, w: 600, c: G}),
      arrow(460, 238, 388, 238, 'red', {sw: 6}), cross(420, 238), T(404, 216, 'cannot be used outside', {a: 'end', z: 15, w: 600, c: R}),
    ].join(''), 'Nested boxes: the main program holds the global variable Score, and inside it the procedure DrawLine holds the local variable Count. Score can be used inside the procedure; Count cannot be used outside')},
];

// ---------- 8.2 ----------
const marks = [[12, 15, 9, 18], [20, 17, 14, 19], [8, 11, 16, 13]];
const f82 = [
  {at: 0, title: 'One identifier, many numbered elements', caption: 'An array stores a fixed number of values of the same data type under one identifier. Each element is found using its index, so Names[3] is the element at index 3.',
    svg: draw(326, [
      tag(340, 50, 'Names[3] ← "Priya"', 'yellow', {m: true, z: 17, w: 226, h: 40}), arrow(340, 74, 340, 118, 'blue', {sw: 7}),
      row(112, 124, ['"Ali"', '"Mei"', '"Priya"', '"Tom"', '"Zara"'], {cw: 92, z: 16, colour: i => i === 2 ? 'yellow' : 'teal'}),
      T(590, 164, '…', {z: 26, w: 700, a: 'middle', c: MUTE}), box(612, 124, 88, 64, 'teal', {r: 8}), T(656, 162, '"Sam"', {m: true, z: 16, w: 700, a: 'middle'}),
      T(100, 162, 'element', {a: 'end', z: 15, w: 600}), T(100, 219, 'index', {a: 'end', z: 15, w: 600, c: B}),
      idx(112, 220, [1, 2, 3, 4, 5], 92), T(590, 220, '…', {z: 20, w: 700, a: 'middle', c: B}), T(656, 220, '30', {m: true, z: 18, w: 700, a: 'middle', c: B}),
      bracket(112, 700, 238, 1, 'teal'),
      tag(406, 286, 'Names : ARRAY[1:30] OF STRING', 'teal', {m: true, z: 16, w: 320, h: 40}),
    ].join(''), 'The array Names drawn as a row of cells with index numbers 1 to 30 underneath. The value "Priya" is stored in the element at index 3')},
  {at: 1, title: 'A loop counter points at each element in turn', caption: 'The loop counter Day is used as the index, so each pass of the FOR loop reaches the next element. Here Day is 4, so Temps[4] is added to Total.',
    svg: draw(404, [
      tag(400, 50, 'Day = 4', 'blue', {m: true, z: 17, w: 124}), arrow(400, 70, 400, 122, 'blue', {sw: 7}),
      arrow(470, 50, 544, 50, 'blue', {sw: 4, dash: '2 9'}), K(554, 55, 'NEXT Day', {z: 15, c: MUTE}),
      T(232, 110, 'already added', {a: 'middle', z: 15, c: MUTE}),
      row(108, 128, ['18.5', '20.0', '19.5', '22.0', '21.5', '17.0', '21.5'], {cw: 84, h: 60, z: 19, colour: i => i < 3 ? 'green' : i === 3 ? 'yellow' : 'teal'}),
      K(98, 164, 'Temps', {a: 'end'}), T(98, 217, 'index', {a: 'end', z: 15, w: 600, c: B}), idx(108, 218, [1, 2, 3, 4, 5, 6, 7], 84),
      arrow(400, 230, 400, 266, 'blue', {sw: 6}), K(414, 252, '+ 22.0', {z: 15}),
      mem(320, 272, 160, 60, 'Total', '80.0', 'green', {z: 26}),
      T(306, 308, 'was 58.0', {a: 'end', z: 15, c: MUTE}), T(494, 308, 'after adding Temps[4]', {z: 15, c: MUTE}),
      fact(400, 358, 'Total ← Total + Temps[Day]', {m: true, z: 15, w: 290}),
    ].join(''), 'The array Temps as seven cells with index numbers. A pointer labelled Day = 4 sits on the fourth cell, whose value 22.0 is added to Total, making 80.0')},
  {at: 2, title: 'A 2D array: row first, then column', caption: 'A 2D array is a table of rows and columns, and an element needs two indexes, [Row, Column]. Marks[2, 3] is in row 2, column 3: student 2\'s mark in test 3, which is 14.',
    svg: draw(396, [
      `<rect x="104" y="168" width="524" height="68" rx="12" fill="#e4f1fd"/><rect x="420" y="20" width="104" height="284" rx="12" fill="#e4f1fd"/>`,
      step(126, 202, 1), step(472, 40, 2),
      ...[0, 1, 2, 3].map(c => T(272 + c * 100, 78, 'Column ' + (c + 1), {a: 'middle', z: 15, w: 600}) + T(272 + c * 100, 97, 'Test ' + (c + 1), {a: 'middle', z: 14, c: MUTE})),
      ...[0, 1, 2].map(r => T(210, 134 + r * 64, 'Row ' + (r + 1), {a: 'end', z: 15, w: 600}) + T(210, 153 + r * 64, 'Student ' + (r + 1), {a: 'end', z: 14, c: MUTE})
        + row(224, 108 + r * 64, marks[r], {cw: 100, h: 60, z: 22, colour: c => r === 1 && c === 2 ? 'yellow' : r === 1 || c === 2 ? 'blue' : 'teal'})),
      fact(372, 318, 'Marks[2, 3] = 14', {m: true, z: 18, w: 240}),
      T(372, 380, 'row index first, then column index', {a: 'middle', z: 15, c: MUTE}),
    ].join(''), 'A grid of marks with 3 rows and 4 columns. Row 2 and column 3 are shaded and cross at the highlighted element Marks[2, 3], which holds 14')},
];

// ---------- 8.3 ----------
const ram = (x, y, w, h) => box(x, y, w, h, 'green', {r: 5}) + [0, 1, 2, 3].map(i => `<rect x="${x + 16 + i * (w - 32) / 4 + 5}" y="${y + 10}" width="${(w - 32) / 4 - 10}" height="${h - 30}" rx="3" fill="${C.dark[0]}"/>`).join('')
  + Array.from({length: Math.floor((w - 20) / 10)}, (_, i) => `<rect x="${x + 12 + i * 10}" y="${y + h - 12}" width="5" height="10" fill="${C.yellow[1]}"/>`).join('');
const drive = (x, y, w, h) => box(x, y, w, h, 'grey', {r: 10}) + box(x + 14, y + 12, w - 70, h - 24, 'grey', {fill: '#fff', r: 5, sw: 2}) + T(x + 14 + (w - 70) / 2, y + h / 2 + 6, 'SSD', {z: 17, w: 700, a: 'middle'})
  + `<circle cx="${x + w - 28}" cy="${y + h / 2}" r="6" fill="${G}"/>`;
const f83 = [
  {at: 0, title: 'RAM forgets, a file remembers', caption: 'Variables are held in RAM, which is volatile, so their values are lost when the program ends. Data written to a file on secondary storage is kept permanently for the next time the program runs.',
    svg: draw(346, [
      tag(360, 44, 'When the program ends…', 'yellow', {z: 17, w: 252}),
      line(360, 78, 360, 326, 'grey', {sw: 2, dash: '3 9'}),
      ram(70, 86, 240, 62), T(190, 178, 'RAM is volatile', {a: 'middle', z: 16, w: 600}),
      mem(110, 198, 160, 60, 'HighScore', '250', 'red', {z: 26, dash: '7 6', fill: '#fff5f3', ink: '#b9a5a1'}), line(152, 225, 228, 225, 'red', {sw: 3}),
      cross(104, 310), T(126, 316, 'the variable is lost', {z: 16, w: 600}),
      drive(420, 86, 220, 62), T(530, 178, 'secondary storage keeps data', {a: 'middle', z: 16, w: 600}),
      doc(455, 194, 150, 90, 'HighScore.txt'), K(471, 254, 'Ada', {z: 15}), K(471, 274, '250', {z: 15}),
      tick(448, 310), T(470, 316, 'the file is still there', {z: 16, w: 600}),
    ].join(''), 'When the program ends: on the left a RAM module and a crossed-out variable HighScore that is lost; on the right a storage drive and the file HighScore.txt that is still there')},
  {at: 1, title: 'Open, then read or write, then close', caption: 'A file must be opened before it is used and closed afterwards. WRITEFILE sends data from the program to the file; READFILE brings the next line from the file into a variable.',
    svg: draw(380, [
      win(30, 50, 232, 290, 'Program'), bars(50, 96, [150, 110]), mem(56, 148, 180, 58, 'PlayerName', '"Ada"', 'teal', {z: 22}), bars(50, 246, [170, 120, 150, 90]),
      doc(506, 50, 174, 290, 'Scores.txt'), K(522, 122, 'Ada', {z: 16}), bars(522, 142, [110, 80, 124, 96, 70]),
      line(274, 76, 496, 76, 'purple', {sw: 3, dash: '2 8'}), step(298, 76, 1), tag(400, 76, 'OPENFILE', 'purple', {z: 17, w: 140}),
      T(386, 112, 'FOR WRITE or FOR READ', {a: 'middle', z: 14, c: MUTE, w: 600}),
      step(298, 140, 2), tag(400, 140, 'WRITEFILE', 'teal', {z: 16, w: 140}), arrow(272, 178, 498, 178, 'teal', {sw: 9}),
      T(386, 213, 'or', {a: 'middle', z: 16, c: MUTE, i: true}),
      step(298, 236, 2), tag(400, 236, 'READFILE', 'blue', {z: 16, w: 140}), arrow(498, 274, 272, 274, 'blue', {sw: 9}),
      line(274, 322, 496, 322, 'purple', {sw: 3, dash: '2 8'}), step(298, 322, 3), tag(400, 322, 'CLOSEFILE', 'purple', {z: 17, w: 140}),
      T(386, 362, 'saves the data and frees the file', {a: 'middle', z: 14, c: MUTE, w: 600}),
    ].join(''), 'A program window on the left and the file Scores.txt on the right. Step 1 OPENFILE links them, step 2 is WRITEFILE from program to file or READFILE from file to program, step 3 is CLOSEFILE')},
  {at: 2, title: 'Lines come back in the order they were written', caption: 'WRITEFILE puts each value on a new line of the file. READFILE reads the lines back in the same order, so the name must be read first and the score second.',
    svg: draw(372, [
      doc(270, 56, 180, 240, 'HighScore.txt'),
      T(288, 156, '1', {m: true, z: 14, c: MUTE, a: 'middle'}), box(300, 128, 138, 44, 'yellow', {r: 6}), K(369, 156, 'Ada', {a: 'middle', z: 18}),
      T(288, 236, '2', {m: true, z: 14, c: MUTE, a: 'middle'}), box(300, 208, 138, 44, 'yellow', {r: 6}), K(369, 236, '250', {a: 'middle', z: 18}),
      T(360, 284, 'one value on each line', {a: 'middle', z: 14, c: MUTE}),
      tag(110, 64, 'WRITEFILE', 'teal', {z: 17, w: 150}),
      mem(30, 124, 160, 52, 'PlayerName', '"Ada"', 'teal', {z: 20}), mem(30, 204, 160, 52, 'HighScore', '250', 'teal', {z: 20}),
      arrow(198, 150, 264, 150, 'teal', {sw: 7}), arrow(198, 230, 264, 230, 'teal', {sw: 7}), step(228, 120, 1), step(228, 200, 2),
      tag(610, 64, 'READFILE', 'blue', {z: 17, w: 140}),
      mem(530, 124, 160, 52, 'PlayerName', '"Ada"', 'blue', {z: 20}), mem(530, 204, 160, 52, 'HighScore', '250', 'blue', {z: 20}),
      arrow(456, 150, 522, 150, 'blue', {sw: 7}), arrow(456, 230, 522, 230, 'blue', {sw: 7}), step(488, 120, 3), step(488, 200, 4),
      fact(360, 318, 'read back in the same order: name first, then score', {z: 15}),
    ].join(''), 'The file HighScore.txt in the middle with two lines, Ada and 250. On the left the variables PlayerName and HighScore are written to lines 1 and 2; on the right the same lines are read back in the same order')},
];

export const FIGS = {'8.1a': f81a, '8.1b': f81b, '8.1c': f81c, '8.1d': f81d, '8.2': f82, '8.3': f83};
