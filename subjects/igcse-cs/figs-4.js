// Lesson figures for topic 7 (Algorithm design and problem-solving): one idea per picture, placed under the note it explains.
import {fig as kitFig, T, TL, box, circle, path, line, tag, step, arrow, curve, lead, fact, cells, table, C, INK, MUTE, MONO, SOFT, esc} from './fig-kit.js';

const r1 = n => Math.round(n * 10) / 10;
// the site's mono font has ligatures that would turn >= into a single ≥ glyph and merge <>: pseudocode must show the real characters
const fig = (h, body, label) => kitFig(h, `<g style="font-variant-ligatures:none">${body}</g>`, label);

// ---------- shared parts ----------
// centred block of text lines (mono by default: flowchart boxes hold pseudocode)
const ctext = (cx, cy, lines, o = {}) => { const L = [].concat(lines), z = o.z || 15, lh = o.lh || z * 1.3, y0 = cy - (L.length - 1) * lh / 2 + z * .35;
  return L.map((s, i) => T(cx, r1(y0 + i * lh), s, {z, w: o.tw || 600, a: 'middle', m: o.m !== false, c: o.ink})).join(''); };

// Cambridge flowchart symbols: terminator (rounded), process (rectangle), input/output (parallelogram),
// decision (diamond), subroutine (rectangle with double side lines), and the flow line
const term = (cx, cy, s, o = {}) => { const w = o.w || 120, h = o.h || 36; return box(cx - w / 2, cy - h / 2, w, h, 'grey', {r: h / 2}) + ctext(cx, cy, s, {z: o.z || 16, tw: 700, m: false}); };
const proc = (cx, cy, s, o = {}) => { const w = o.w || 190, h = o.h || 44; return box(cx - w / 2, cy - h / 2, w, h, o.c || 'teal', {r: 2}) + ctext(cx, cy, s, o); };
const io = (cx, cy, s, o = {}) => { const w = o.w || 180, h = o.h || 44, k = 9; return path(`M${cx - w / 2 + k} ${cy - h / 2}H${cx + w / 2 + k}L${cx + w / 2 - k} ${cy + h / 2}H${cx - w / 2 - k}Z`, o.c || 'blue') + ctext(cx, cy, s, o); };
const dec = (cx, cy, s, o = {}) => { const w = o.w || 200, h = o.h || 90; return path(`M${cx} ${cy - h / 2}L${cx + w / 2} ${cy}L${cx} ${cy + h / 2}L${cx - w / 2} ${cy}Z`, o.c || 'purple') + ctext(cx, cy, s, o); };
const subr = (cx, cy, s, o = {}) => { const w = o.w || 180, h = o.h || 44, x = cx - w / 2, y = cy - h / 2;
  return box(x, y, w, h, 'yellow', {r: 2}) + `<path d="M${x + 14} ${y}V${y + h}M${x + w - 14} ${y}V${y + h}" fill="none" stroke="${C.yellow[1]}" stroke-width="2.5"/>` + ctext(cx, cy, s, o); };
const flow = (pts, o = {}) => { const e = o.edge || INK, sw = o.sw || 3, n = pts.length, [x1, y1] = pts[n - 2], [x2, y2] = pts[n - 1], a = Math.atan2(y2 - y1, x2 - x1), L = 12, W = 6;
  const bx = x2 - Math.cos(a) * L, by = y2 - Math.sin(a) * L, body = [...pts.slice(0, n - 1), [r1(x2 - Math.cos(a) * 9), r1(y2 - Math.sin(a) * 9)]];
  return `<path d="M${body.map(p => p.join(' ')).join('L')}" fill="none" stroke="${e}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round"/>`
    + `<polygon points="${x2},${y2} ${r1(bx - Math.sin(a) * W)},${r1(by + Math.cos(a) * W)} ${r1(bx + Math.sin(a) * W)},${r1(by - Math.cos(a) * W)}" fill="${e}"/>`; };
const yn = (x, y, s) => T(x, y, s, {z: 15, w: 700, a: 'middle'});

// a tick or a cross in a filled circle
const tick = (cx, cy, r = 13) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${C.green[1]}"/><path d="M${r1(cx - r * .45)} ${r1(cy + r * .05)}l${r1(r * .3)} ${r1(r * .32)}l${r1(r * .58)} ${r1(-r * .66)}" fill="none" stroke="#fff" stroke-width="${r1(r * .24)}" stroke-linecap="round" stroke-linejoin="round"/>`;
const cross = (cx, cy, r = 13) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${C.red[1]}"/><path d="M${r1(cx - r * .38)} ${r1(cy - r * .38)}l${r1(r * .76)} ${r1(r * .76)}M${r1(cx + r * .38)} ${r1(cy - r * .38)}l${r1(-r * .76)} ${r1(r * .76)}" fill="none" stroke="#fff" stroke-width="${r1(r * .24)}" stroke-linecap="round"/>`;

// one value cell (array element, trace-table cell, digit)
const cell = (x, y, w, h, v, c = 'teal', o = {}) => box(x, y, w, h, c, {r: 6, fill: o.fill, edge: o.edge, sw: o.sw, dash: o.dash}) + T(x + w / 2, r1(y + h / 2 + (o.z || 20) * .35), v, {z: o.z || 20, w: o.w || 700, a: 'middle', m: o.m !== false, c: o.ink});
const dim = {fill: '#fff', edge: '#b9c7c3', ink: MUTE, w: 500};

// pseudocode: a soft panel and lines with Cambridge keywords picked out in bold purple
const KW = new Set('DECLARE CONSTANT INPUT OUTPUT IF THEN ELSE ENDIF FOR TO NEXT WHILE DO ENDWHILE REPEAT UNTIL AND OR NOT MOD DIV INTEGER REAL STRING BOOLEAN ARRAY OF TRUE FALSE'.split(' '));
const codeLine = (x, y, s, z = 15) => { const ind = s.match(/^ */)[0].length, parts = s.trim().split(/("[^"]*"|\/\/.*$|\b[A-Z]{2,}\b)/).filter(p => p !== '');
  return `<text x="${r1(x + ind * z * .58)}" y="${y}" font-size="${z}" font-weight="500" fill="${INK}" font-family='${MONO}'>` + parts.map(p => KW.has(p) ? `<tspan font-weight="700" fill="${C.purple[1]}">${p}</tspan>` : p[0] === '"' ? `<tspan fill="${C.green[1]}">${esc(p)}</tspan>` : esc(p)).join('') + '</text>'; };
const panel = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${SOFT}" stroke="${C.grey[1]}" stroke-width="2"/>`;
const band = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${C[c][0]}"/>`;

// ---------- 7.1 icons and drawings ----------
const icoAnalysis = (cx, cy) => box(cx - 30, cy - 28, 40, 52, 'grey', {r: 4, fill: '#fff', sw: 2}) + [0, 1, 2, 3].map(i => line(cx - 22, cy - 16 + i * 10, cx + 2, cy - 16 + i * 10, 'grey', {sw: 2})).join('')
  + circle(cx + 10, cy + 4, 15, 'teal', {fill: '#eafaf6', sw: 3}) + line(cx + 21, cy + 15, cx + 31, cy + 25, 'teal', {sw: 6});
const icoDesign = (cx, cy) => line(cx, cy - 18, cx, cy + 18, 'purple', {sw: 2.5}) + box(cx - 19, cy - 30, 38, 14, 'purple', {r: 7, fill: '#fff'})
  + path(`M${cx} ${cy - 12}L${cx + 19} ${cy}L${cx} ${cy + 12}L${cx - 19} ${cy}Z`, 'purple', {fill: '#fff'}) + box(cx - 19, cy + 16, 38, 14, 'purple', {r: 2, fill: '#fff'});
const icoCode = (cx, cy) => box(cx - 32, cy - 27, 64, 54, 'dark', {r: 7}) + line(cx - 20, cy - 12, cx + 2, cy - 12, 'grey', {sw: 4, edge: '#7ef3c5'})
  + line(cx - 10, cy, cx + 18, cy, 'grey', {sw: 4, edge: '#c6e4fb'}) + line(cx - 10, cy + 12, cx + 8, cy + 12, 'grey', {sw: 4, edge: '#ffe9a6'});
const icoTest = (cx, cy) => { const row = (y, ok) => (ok ? `<path d="M${cx - 15} ${y}l4 4l7 -8" fill="none" stroke="${C.green[1]}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>`
    : `<path d="M${cx - 14} ${y - 4}l8 8M${cx - 6} ${y - 4}l-8 8" fill="none" stroke="${C.red[1]}" stroke-width="2.8" stroke-linecap="round"/>`) + line(cx + 2, y, cx + 15, y, 'grey', {sw: 2.5});
  return box(cx - 24, cy - 24, 48, 54, 'green', {r: 5, fill: '#fff'}) + box(cx - 11, cy - 30, 22, 11, 'green', {r: 3, fill: C.green[1]}) + row(cy - 6, true) + row(cy + 7, true) + row(cy + 20, false); };
const stage = (x, n, name, c, icon, q) => { const cx = x + 67.5; return box(x, 30, 135, 186, c) + step(x + 22, 52, n) + icon(cx, 100) + T(cx, 160, name, {z: 19, w: 700, a: 'middle'}) + TL(cx, 184, q, {z: 14, a: 'middle', lh: 18}); };

// a bus full of detail the fare program does not need (body 180 x 80 from x, y)
const bus = (x, y) => path(`M${x + 14} ${y}H${x + 158}Q${x + 180} ${y} ${x + 180} ${y + 26}V${y + 80}H${x}V${y + 14}Q${x} ${y} ${x + 14} ${y}Z`, 'red')
  + [0, 1, 2].map(i => box(x + 12 + i * 40, y + 12, 32, 28, 'blue', {r: 4, sw: 2})).join('') + box(x + 134, y + 12, 36, 28, 'blue', {r: 4, sw: 2})
  + `<circle cx="${x + 152}" cy="${y + 25}" r="7" fill="#f1c9a2" stroke="${INK}" stroke-width="1.5"/><path d="M${x + 141} ${y + 40}q11 -12 22 0z" fill="${C.dark[0]}"/>`
  + box(x + 36, y + 48, 88, 22, 'yellow', {r: 3, sw: 2}) + T(x + 80, y + 64, 'ADVERT', {z: 14, w: 700, a: 'middle', ls: 1})
  + circle(x + 172, y + 60, 5, 'yellow', {sw: 2})
  + [42, 142].map(d => `<circle cx="${x + d}" cy="${y + 82}" r="16" fill="#2a3b37" stroke="${C.dark[1]}" stroke-width="2.5"/><circle cx="${x + d}" cy="${y + 82}" r="6" fill="${C.grey[0]}"/>`).join('');

// ---------- 7.4 drawings ----------
const paper = (x, y, w, h) => path(`M${x} ${y}H${x + w - 24}L${x + w} ${y + 24}V${y + h}H${x}Z`, 'grey', {fill: '#fff'}) + path(`M${x + w - 24} ${y}V${y + 24}H${x + w}Z`, 'grey');
const monitor = (x, y, w, h) => box(x, y, w, h, 'grey', {r: 10}) + `<rect x="${x + 10}" y="${y + 10}" width="${w - 20}" height="${h - 20}" rx="4" fill="#fff" stroke="${C.grey[1]}" stroke-width="1.5"/>`
  + `<rect x="${x + w / 2 - 14}" y="${y + h}" width="28" height="14" fill="${C.grey[1]}"/>` + box(x + w / 2 - 40, y + h + 13, 80, 9, 'grey', {r: 4});

export const FIGS = {
  '7.1': [
    {at: 0, title: 'The four stages of the life cycle', caption: 'The stages are followed in order: analysis, design, coding, then testing. If testing finds a problem, the developer goes back, corrects it and tests again. This is iteration.',
      svg: fig(344, [
        stage(30, 1, 'Analysis', 'teal', icoAnalysis, ['What exactly must', 'the program do?']),
        stage(205, 2, 'Design', 'purple', icoDesign, ['How will the', 'program do it?']),
        stage(380, 3, 'Coding', 'blue', icoCode, ['How do we write it', 'in a real language?']),
        stage(555, 4, 'Testing', 'green', icoTest, ['Does it work for', 'every kind of data?']),
        [170, 345, 520].map(x => arrow(x, 122, x + 30, 122, 'blue', {sw: 7})).join(''),
        curve('M622.5 222V250Q622.5 266 606 266H289Q272.5 266 272.5 250V238', 272.5, 222, -90, 'red', {sw: 6}),
        arrow(447.5, 266, 447.5, 222, 'red', {sw: 6}),
        fact(360, 290, 'Iteration: if a test fails, go back to coding or design, then test again', {z: 15}),
      ].join(''), 'Four stage cards in a row, analysis, design, coding and testing, joined by arrows, with a red arrow looping back from testing to coding and design')},
    {at: 1, title: 'Abstraction: keep only what matters', caption: 'Abstraction removes unnecessary detail. A program that works out bus fares needs the stops and the distances between them, not the colour of the buses.',
      svg: fig(350, [
        T(165, 44, 'The real bus route', {z: 17, w: 700, a: 'middle'}), T(560, 44, 'What the fare program keeps', {z: 17, w: 700, a: 'middle'}),
        line(30, 213, 300, 213, 'grey', {sw: 3}), `<g transform="translate(48 84) scale(1.3)">${bus(0, 0)}</g>`,
        T(284, 68, 'driver', {z: 15, c: MUTE, i: true, a: 'middle'}), lead(278, 74, 250, 108),
        T(34, 264, 'bus colour', {z: 15, c: MUTE, i: true}), lead(70, 250, 66, 178),
        T(168, 264, 'adverts', {z: 15, c: MUTE, i: true, a: 'middle'}), lead(168, 250, 160, 172),
        arrow(306, 150, 406, 150, 'blue', {sw: 9}), tag(355, 114, 'ABSTRACTION', 'purple', {z: 15, w: 126}),
        [0, 1, 2].map(i => line(456 + i * 80, 150, 504 + i * 80, 150, 'blue', {sw: 6}) + T(480 + i * 80, 190, ['2 km', '3 km', '5 km'][i], {z: 16, a: 'middle', w: 600})).join(''),
        ['A', 'B', 'C', 'D'].map((s, i) => circle(440 + i * 80, 150, 17, 'teal') + T(440 + i * 80, 156, s, {z: 18, w: 700, a: 'middle'})).join(''),
        T(520, 106, 'stop', {z: 15, c: MUTE, i: true, a: 'middle'}), lead(520, 112, 520, 131), T(600, 236, 'distance between stops', {z: 15, c: MUTE, i: true, a: 'middle'}), lead(560, 221, 560, 198),
        tag(165, 310, 'Ignored: bus colour', 'red', {z: 16, w: 216}), tag(560, 310, 'Kept: stops and distances', 'green', {z: 16, w: 268}),
      ].join(''), 'A detailed bus with a driver, adverts and a colour on the left; an arrow labelled abstraction leads to a simple line of four stops with the distances between them')},
    {at: 3, title: 'Iterative testing of one module', caption: 'Each module is written, run and tested. Any errors are corrected and the module is tested again, round and round until it works.',
      svg: fig(414, [
        term(215, 40, 'START'), flow([[215, 58], [215, 84]]),
        proc(215, 108, 'Write the code for one module', {w: 270, h: 48, z: 16, m: false}), flow([[215, 132], [215, 158]]),
        proc(215, 182, 'Run the module and test it', {w: 270, h: 48, z: 16, m: false}), flow([[215, 206], [215, 232]]),
        dec(215, 280, ['Any errors', 'found?'], {w: 210, h: 96, z: 16, m: false}),
        flow([[215, 328], [215, 358]]), yn(238, 348, 'No'), term(215, 376, 'STOP'), T(290, 382, 'this module works', {z: 15, c: MUTE, i: true}),
        flow([[320, 280], [418, 280]], {edge: C.yellow[1], sw: 4}), yn(366, 270, 'Yes'),
        proc(525, 280, 'Correct the errors', {w: 210, h: 48, z: 16, m: false, c: 'yellow'}),
        flow([[525, 256], [525, 182], [352, 182]], {edge: C.yellow[1], sw: 4}),
        tag(545, 124, 'Iterative testing', 'yellow', {z: 18, sub: 'test, correct, re-test', w: 230}),
      ].join(''), 'Flowchart: write the code for one module, run and test it, then a decision any errors found. Yes leads to correct the errors and loops back to testing; No leads to stop')},
  ],

  '7.2': [
    {at: 2, title: 'Structure diagram for a burglar alarm', caption: 'The top box is the whole system. Each level below splits a box into the smaller sub-systems it is made of. This is top-down design.',
      svg: fig(388, (() => { const kids = [['Input PIN'], ['Check PIN'], ['Read door', 'sensor'], ['Read motion', 'sensor'], ['Sound', 'siren'], ['Send text', 'message', 'to owner']];
        let s = `<path d="M360 76V100M130 100H590M130 100V124M360 100V124M590 100V124${[130, 360, 590].map(p => `M${p} 176V212M${p - 55} 212H${p + 55}M${p - 55} 212V248M${p + 55} 212V248`).join('')}" fill="none" stroke="${C.teal[1]}" stroke-width="2.5" stroke-linecap="round"/>`;
        s += box(240, 24, 240, 52, 'dark') + ctext(360, 50, 'Burglar alarm system', {z: 18, tw: 700, m: false, ink: '#fff'});
        ['Set / unset alarm', 'Detect intruder', 'Raise alarm'].forEach((t, i) => { const cx = 130 + i * 230; s += box(cx - 95, 124, 190, 52, 'teal') + ctext(cx, 150, t, {z: 17, tw: 700, m: false}); });
        kids.forEach((t, i) => { const cx = 130 + Math.floor(i / 2) * 230 + (i % 2 ? 55 : -55); s += box(cx - 50, 248, 100, 74, 'teal', {fill: '#fff'}) + ctext(cx, 285, t, {z: 15, tw: 500, m: false, lh: 18}); });
        return s + T(360, 348, 'left to right: the order in which the tasks usually happen', {z: 14, c: MUTE, a: 'middle'}) + arrow(190, 366, 530, 366, 'blue', {sw: 5}); })(),
      'Structure diagram: burglar alarm system at the top, split into set or unset alarm, detect intruder and raise alarm, each split into two smaller tasks')},
    {at: 3, title: 'The flowchart symbols', caption: 'Each kind of step has its own symbol. Flow lines join the symbols and show the order of the steps. A decision always has two exits, labelled Yes and No.',
      svg: fig(428, (() => { const nm = (cx, y, a, b) => T(cx, y, a, {z: 18, w: 700, a: 'middle'}) + T(cx, y + 22, b, {z: 14, c: MUTE, a: 'middle'});
        return [
          term(130, 80, 'START', {w: 160, h: 56, z: 19}), nm(130, 146, 'Terminator', 'START and STOP'),
          proc(360, 80, 'Total ← Total + Mark', {w: 214, h: 60, z: 15}), nm(360, 146, 'Process', 'an action or calculation'),
          io(590, 80, 'INPUT Mark', {w: 176, h: 60, z: 16}), nm(590, 146, 'Input / Output', 'data going in or results out'),
          dec(130, 270, 'Mark >= 50?', {w: 204, h: 100, z: 15}), flow([[232, 270], [258, 270]]), yn(248, 258, 'No'), flow([[130, 320], [130, 354]]), yn(152, 344, 'Yes'),
          nm(130, 386, 'Decision', 'a question with two exits'),
          subr(360, 270, 'CheckPIN', {w: 180, h: 60, z: 16}), nm(360, 386, 'Subroutine', 'calls a procedure or function'),
          flow([[520, 270], [664, 270]], {sw: 3.5}), nm(590, 386, 'Flow line', 'direction and order of steps'),
        ].join(''); })(),
      'The six flowchart symbols: rounded terminator, rectangle process, parallelogram input or output, diamond decision with Yes and No exits, subroutine box with double side lines, and the flow line arrow')},
    {at: 4, title: 'The pass or fail algorithm as a flowchart', caption: 'This is the same algorithm as the pseudocode above. The IF becomes a decision with a Yes exit and a No exit, and both paths join again before STOP.',
      svg: fig(442, (() => { const lab = (y, s, x2) => T(524, y + 5, s, {z: 15, c: MUTE, i: true}) + lead(516, y, x2, y);
        return [
          term(360, 38, 'START'), lab(38, 'terminator', 420), flow([[360, 56], [360, 76]]),
          proc(360, 96, 'PassMark ← 50', {w: 190, h: 40}), lab(96, 'process', 455), flow([[360, 116], [360, 136]]),
          io(360, 156, 'OUTPUT "Enter the mark"', {w: 260, h: 40}), lab(156, 'output', 490), flow([[360, 176], [360, 196]]),
          io(360, 216, 'INPUT Mark', {w: 170, h: 40}), lab(216, 'input', 445), flow([[360, 236], [360, 256]]),
          dec(360, 301, 'Mark >= PassMark?', {w: 250, h: 90}), T(524, 262, 'decision', {z: 15, c: MUTE, i: true}), lead(516, 258, 440, 285),
          flow([[235, 301], [192, 301]]), yn(219, 290, 'Yes'), io(110, 301, 'OUTPUT "Pass"', {w: 160, h: 44}),
          flow([[485, 301], [528, 301]]), yn(502, 290, 'No'), io(610, 301, 'OUTPUT "Fail"', {w: 160, h: 44}),
          flow([[110, 323], [110, 404], [300, 404]]), flow([[610, 323], [610, 404], [420, 404]]), term(360, 404, 'STOP'),
        ].join(''); })(),
      'Flowchart: start, set PassMark to 50, output enter the mark, input Mark, then a decision Mark greater than or equal to PassMark. Yes outputs Pass, No outputs Fail, and both lead to stop')},
  ],

  '7.3': [
    {at: 0, title: 'A running total and a count', caption: 'Total and Expensive are both set to 0 once, before the loop. Every price is added to Total, but Expensive only goes up by 1 when the price is more than 20. The first five items are shown.',
      svg: fig(388, (() => { const P = [12, 25, 8, 30, 15], TT = [12, 37, 45, 75, 90], E = [0, 1, 1, 2, 2], X = [312, 398, 484, 570, 656];
        let s = T(24, 82, 'Price', {z: 18, w: 700}) + T(24, 101, 'input on each pass', {z: 14, c: MUTE}) + T(24, 172, 'Total', {z: 18, w: 700}) + T(24, 191, 'the running total', {z: 14, c: MUTE})
          + T(24, 272, 'Expensive', {z: 18, w: 700}) + T(24, 291, 'how many are over 20', {z: 14, c: MUTE});
        s += TL(215, 32, ['before', 'the loop'], {z: 14, c: MUTE, a: 'middle', lh: 17}) + cell(186, 152, 58, 44, '0', 'grey') + cell(186, 252, 58, 44, '0', 'grey');
        X.forEach((cx, i) => { const hit = P[i] > 20, px = i ? X[i - 1] + 33 : 248;
          s += T(cx, 46, 'Item ' + (i + 1), {z: 15, w: 600, a: 'middle'}) + cell(cx - 29, 62, 58, 44, P[i], hit ? 'yellow' : 'blue')
            + arrow(cx, 110, cx, 148, 'blue', {sw: 4}) + T(cx + 9, 135, '+', {z: 20, w: 700, c: C.blue[1]})
            + arrow(px, 174, cx - 33, 174, 'teal', {sw: 3.5}) + cell(cx - 29, 152, 58, 44, TT[i], 'teal')
            + T(cx, 220, P[i] + ' > 20', {z: 14, c: MUTE, a: 'middle', m: true}) + (hit ? T(cx, 241, '+1', {z: 17, w: 700, a: 'middle', c: C.yellow[1]}) : T(cx, 240, 'no', {z: 14, c: MUTE, a: 'middle'}))
            + arrow(px, 274, cx - 33, 274, 'grey', {sw: 3.5}) + cell(cx - 29, 252, 58, 44, E[i], hit ? 'yellow' : 'grey', hit ? {} : {fill: '#fff'}); });
        return s + tag(170, 342, 'Total ← Total + Price', 'teal', {z: 18, m: true, w: 270, sub: 'totalling: on every pass'})
          + tag(505, 342, 'Expensive ← Expensive + 1', 'yellow', {z: 18, m: true, w: 310, sub: 'counting: only when Price > 20'}); })(),
      'Three rows for five items: the prices 12, 25, 8, 30 and 15; the running total 12, 37, 45, 75, 90; and the count of prices over 20, which rises to 1 at 25 and to 2 at 30')},
    {at: 2, title: 'Linear search for "Lena"', caption: 'A linear search checks each element in turn, starting with the first. Lena is found at position 4 after 4 comparisons, so the loop stops and the last element is never checked.',
      svg: fig(326, (() => { const N = ['Amir', 'Bea', 'Chen', 'Lena', 'Omar']; let s = tag(360, 46, 'Target: "Lena"', 'yellow', {z: 18, w: 200});
        N.forEach((n, i) => { const x = 65 + i * 120, cx = x + 55;
          s += T(cx, 106, `Names[${i + 1}]`, {z: 14, c: MUTE, a: 'middle', m: true})
            + (i < 3 ? cell(x, 118, 110, 60, n, 'grey', {m: false}) : i === 3 ? cell(x, 118, 110, 60, n, 'green', {m: false}) : cell(x, 118, 110, 60, n, 'grey', {m: false, dash: '6 5', ...dim}))
            + (i < 3 ? cross(cx, 212, 14) + T(cx, 250, 'no match', {z: 14, c: MUTE, a: 'middle'}) + arrow(cx + 22, 212, cx + 98, 212, 'blue', {sw: 5})
              : i === 3 ? tick(cx, 212, 14) + T(cx, 250, 'match', {z: 15, w: 700, c: C.green[1], a: 'middle'}) : T(cx, 217, 'not checked', {z: 14, c: MUTE, a: 'middle', i: true})); });
        return s + fact(360, 272, 'Found ← TRUE at Index 4, so the loop stops after 4 comparisons', {z: 15}); })(),
      'An array of five names. Amir, Bea and Chen are checked and do not match, Lena matches at position 4, and Omar is never checked')},
    {at: 3, title: 'Bubble sort: the first pass', caption: 'Each neighbouring pair is compared and swapped if the left value is bigger. After the first pass the largest value, 9, has bubbled to the end of the list.',
      svg: fig(392, (() => { const R = [[[7, 3, 9, 1, 5], 0, '7 > 3', 1], [[3, 7, 9, 1, 5], 1, '7 > 9', 0], [[3, 7, 9, 1, 5], 2, '9 > 1', 1], [[3, 7, 1, 9, 5], 3, '9 > 5', 1]]; let s = '';
        R.forEach(([l, p, q, sw], i) => { const y = 28 + i * 68;
          s += step(42, y + 23, i + 1) + T(68, y + 29, q, {z: 18, w: 700, m: true}) + l.map((v, k) => cell(180 + k * 70, y, 62, 46, v, k === p || k === p + 1 ? 'yellow' : 'teal', k === p || k === p + 1 ? {} : {fill: '#fff'})).join('')
            + (sw ? arrow(215 + p * 70, y + 57, 277 + p * 70, y + 57, 'yellow', {sw: 3.5, both: true}) : '') + tag(615, y + 23, sw ? 'Yes: swap' : 'No: no swap', sw ? 'yellow' : 'grey', {z: 16, w: 150}); });
        s += line(30, 306, 690, 306, 'grey', {dash: '6 6', sw: 2}) + T(30, 351, 'After pass 1', {z: 17, w: 700})
          + [3, 7, 1, 5, 9].map((v, k) => cell(180 + k * 70, 322, 62, 46, v, k === 4 ? 'green' : 'teal', k === 4 ? {} : {fill: '#fff'})).join('') + TL(540, 342, ['9 has bubbled', 'to the end'], {z: 15, c: MUTE, lh: 19});
        return s; })(),
      'Four comparisons on the list 7, 3, 9, 1, 5: 7 and 3 swap, 7 and 9 do not, 9 and 1 swap, 9 and 5 swap, leaving 3, 7, 1, 5, 9 with 9 in its final place')},
  ],

  '7.4': [
    {at: 0, title: 'Validation is not verification', caption: 'Validation accepts 46 because it lies in the range 0 to 100, even though the real mark was 64. Verification compares the entry with the original source, so it finds the mistake.',
      svg: fig(376, [
        T(110, 26, 'source document', {z: 14, c: MUTE, a: 'middle'}), paper(40, 36, 140, 140), T(56, 68, 'Mark sheet', {z: 15, w: 700}), line(56, 78, 140, 78, 'grey', {sw: 2}), T(56, 104, 'Mark', {z: 15, c: MUTE}),
        T(110, 152, '64', {z: 40, w: 700, a: 'middle', m: true}),
        arrow(190, 100, 262, 100, 'blue', {sw: 7}), T(224, 84, 'typed in', {z: 14, c: MUTE, a: 'middle'}),
        T(360, 26, 'what was typed', {z: 14, c: MUTE, a: 'middle'}), monitor(270, 36, 180, 118), T(294, 72, 'Mark', {z: 15, c: MUTE}),
        `<rect x="294" y="82" width="132" height="48" rx="5" fill="#fff" stroke="${C.blue[1]}" stroke-width="2.5"/>`, T(360, 118, '46', {z: 32, w: 700, a: 'middle', m: true}),
        tag(596, 84, 'Typed 46, not 64', 'red', {z: 18, sub: 'two digits swapped round', w: 196}), arrow(496, 96, 458, 96, 'red', {sw: 4}),
        flow([[360, 178], [360, 194], [190, 194], [190, 208]], {edge: C.blue[1], sw: 4}), flow([[360, 178], [360, 194], [530, 194], [530, 208]], {edge: C.blue[1], sw: 4}),
        box(30, 226, 320, 130, 'purple', {fill: '#fff'}), tag(190, 226, 'VALIDATION', 'purple', {z: 16, w: 160}),
        T(190, 272, 'Is 46 in the range 0 to 100?', {z: 17, a: 'middle'}), tick(74, 304, 14), T(98, 310, 'Yes: 46 is accepted', {z: 17, w: 700}), T(190, 340, 'sensible data, but the wrong mark', {z: 14, c: MUTE, a: 'middle'}),
        box(370, 226, 320, 130, 'blue', {fill: '#fff'}), tag(530, 226, 'VERIFICATION', 'blue', {z: 16, w: 176}),
        T(530, 272, 'Does 46 match the source, 64?', {z: 17, a: 'middle'}), cross(412, 304, 14), T(436, 310, 'No: the mistake is found', {z: 17, w: 700}), T(530, 340, 'so the mark is entered again', {z: 14, c: MUTE, a: 'middle'}),
      ].join(''), 'A mark sheet showing 64 is typed into a screen as 46. Validation asks whether 46 is in the range 0 to 100 and accepts it; verification compares 46 with the source 64 and finds the mistake')},
    {at: 2, title: 'A range check as a flowchart', caption: 'The flow line loops back from the error message to the prompt, so the user has to enter the mark again and again until it passes the range check. Invalid data can never get through.',
      svg: fig(436, [
        term(250, 38, 'START'), flow([[250, 56], [250, 92]]),
        io(250, 120, ['OUTPUT', '"Enter a mark from 0 to 100"'], {w: 300, h: 56}), flow([[250, 148], [250, 170]]),
        io(250, 192, 'INPUT Mark', {w: 170, h: 44}), flow([[250, 214], [250, 236]]),
        dec(250, 292, ['Mark < 0 OR', 'Mark > 100?'], {w: 250, h: 112}),
        flow([[250, 348], [250, 378]]), yn(272, 368, 'No'), term(250, 396, 'STOP'), T(324, 402, 'the mark is accepted', {z: 15, c: MUTE, i: true}),
        flow([[375, 292], [445, 292]], {edge: C.red[1], sw: 3.5}), yn(408, 282, 'Yes'),
        io(560, 292, ['OUTPUT', '"Error: the mark must', 'be from 0 to 100"'], {w: 226, h: 84, c: 'red'}),
        flow([[560, 250], [560, 72], [253, 72]], {edge: C.red[1], sw: 3.5}),
        TL(576, 150, ['invalid mark:', 'ask again'], {z: 15, w: 600, c: C.red[1], lh: 20}),
      ].join(''), 'Flowchart: start, output a prompt, input Mark, then a decision Mark less than 0 or greater than 100. Yes outputs an error message and loops back to the prompt; No goes to stop')},
    {at: 3, title: 'Working out a check digit', caption: 'Multiply the digits alternately by 1 and 3 and add the results to get 29. The remainder when 29 is divided by 10 is 9, and 10 − 9 = 1, so the check digit is 1 and the full code is 4072911.',
      svg: fig(376, (() => { const D = [4, 0, 7, 2, 9, 1], PR = [4, 0, 7, 6, 9, 3]; let s = T(30, 85, 'Code digits', {z: 16, w: 700}) + T(385, 36, 'the six digits of the code', {z: 14, c: MUTE, a: 'middle'}) + T(655, 36, 'check digit', {z: 14, c: MUTE, a: 'middle'});
        D.forEach((d, i) => { const x = 190 + i * 68; s += cell(x, 52, 50, 52, d, 'teal', {z: 26}) + tag(x + 25, 128, i % 2 ? '×3' : '×1', 'purple', {z: 15, w: 46, h: 28}) + cell(x, 152, 50, 48, PR[i], 'yellow', {z: 22}); });
        s += cell(625, 52, 60, 52, '1', 'green', {z: 26});
        s += step(38, 151, 1) + T(62, 157, 'Multiply', {z: 16, w: 700}) + step(38, 240, 2) + T(62, 246, 'Add', {z: 16, w: 700}) + T(190, 247, '4 + 0 + 7 + 6 + 9 + 3 = 29', {z: 20, w: 700, m: true})
          + step(38, 286, 3) + T(62, 292, 'Remainder', {z: 16, w: 700}) + T(190, 293, '29 MOD 10 = 9', {z: 20, w: 700, m: true})
          + step(38, 332, 4) + T(62, 338, 'Take from 10', {z: 16, w: 700}) + T(190, 339, '10 − 9 =', {z: 20, w: 700, m: true}) + cell(304, 310, 46, 44, '1', 'green', {z: 22})
          + curve('M356 332H641Q655 332 655 318V122', 655, 108, -90, 'green', {sw: 5});
        return s; })(),
      'The code digits 4, 0, 7, 2, 9, 1 are multiplied by 1, 3, 1, 3, 1, 3 to give 4, 0, 7, 6, 9, 3, which add to 29. 29 MOD 10 is 9 and 10 minus 9 is 1, the check digit')},
  ],

  '7.5': [
    {at: 0, title: 'Expected outcome against actual outcome', caption: 'The expected outcome is decided before the test is run. Here 10 is valid, so it should be accepted, but the program rejects it. The mismatch shows there is an error to find: < was written instead of <=.',
      svg: fig(306, [
        T(90, 104, 'Test data', {z: 16, w: 700, a: 'middle'}), cell(55, 120, 70, 70, '10', 'yellow', {z: 28}), TL(90, 214, ['valid: the rule is', '1 to 10 inclusive'], {z: 14, c: MUTE, a: 'middle', lh: 18}),
        arrow(134, 155, 184, 155, 'blue', {sw: 7}),
        box(192, 90, 278, 130, 'grey', {fill: '#fff'}), `<path d="M192 118V100a10 10 0 0 1 10 -10H460a10 10 0 0 1 10 10V118z" fill="${C.grey[1]}"/>`, T(208, 110, 'the program', {z: 14, w: 600, c: '#fff'}),
        codeLine(208, 146, 'IF Number >= 1'), band(202, 156, 258, 26, 'red'), codeLine(208, 174, '   AND Number < 10'), T(208, 206, 'bug: < should be <=', {z: 14, w: 700, c: C.red[1]}),
        arrow(478, 155, 522, 155, 'blue', {sw: 7}),
        tag(605, 62, 'Accepted', 'green', {z: 19, sub: 'expected outcome', w: 160}), T(605, 121, '≠', {z: 30, w: 700, a: 'middle', c: C.red[1]}), tag(605, 155, 'Rejected', 'red', {z: 19, sub: 'actual outcome', w: 160}),
        fact(360, 250, 'Expected and actual differ, so there is an error to track down', {z: 15}),
      ].join(''), 'The test value 10 goes into a program whose condition wrongly uses less than 10. The expected outcome is accepted but the actual outcome is rejected, so the two do not match')},
    {at: 1, title: 'The four types of test data on a number line', caption: 'For a whole number from 1 to 10: normal data is sensible and accepted, abnormal data is rejected, extreme data is the smallest and largest valid values, and boundary data tests each limit from both sides.',
      svg: fig(344, (() => { const nx = n => 118 + 44 * n, dot = (x, c) => `<circle cx="${x}" cy="193" r="9" fill="${C[c][1]}" stroke="#fff" stroke-width="2"/>`;
        let s = box(30, 178, 108, 30, 'red', {r: 6}) + box(141, 178, 438, 30, 'green', {r: 6}) + box(582, 178, 108, 30, 'red', {r: 6})
          + T(97, 198, 'rejected', {z: 14, w: 700, a: 'middle', c: C.red[1]}) + T(360, 198, 'accepted', {z: 14, w: 700, a: 'middle', c: C.green[1]}) + T(622, 198, 'rejected', {z: 14, w: 700, a: 'middle', c: C.red[1]});
        for (let n = 0; n <= 11; n++) s += line(nx(n), 211, nx(n), 217, 'grey', {sw: 2}) + T(nx(n), 237, n, {z: 16, a: 'middle', m: true, w: 600});
        s += T(50, 237, '−3', {z: 16, a: 'middle', m: true, w: 600}) + T(670, 237, '25', {z: 16, a: 'middle', m: true, w: 600}) + T(84, 235, '…', {z: 16, a: 'middle', c: MUTE}) + T(636, 235, '…', {z: 16, a: 'middle', c: MUTE});
        s += tag(90, 60, 'Abnormal', 'red', {z: 17, w: 120}) + lead(62, 76, 50, 181) + tag(630, 60, 'Abnormal', 'red', {z: 17, w: 120}) + lead(658, 76, 670, 181)
          + tag(360, 60, 'Normal', 'teal', {z: 17, w: 110}) + lead(340, 76, 294, 181) + lead(380, 76, 426, 181)
          + tag(200, 120, 'Extreme', 'purple', {z: 17, w: 110}) + lead(178, 136, 162, 181) + tag(520, 120, 'Extreme', 'purple', {z: 17, w: 110}) + lead(542, 136, 558, 181);
        s += dot(50, 'red') + dot(nx(1), 'purple') + dot(nx(4), 'teal') + dot(nx(7), 'teal') + dot(nx(10), 'purple') + dot(670, 'red');
        s += [0, 10].map(n => `<path d="M${nx(n)} 246v8h44v-8M${nx(n) + 22} 254v12" fill="none" stroke="${C.yellow[1]}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`).join('')
          + tag(140, 294, 'Boundary', 'yellow', {z: 18, sub: '0 rejected, 1 accepted', w: 200}) + tag(580, 294, 'Boundary', 'yellow', {z: 18, sub: '10 accepted, 11 rejected', w: 200})
          + tag(360, 294, 'Abnormal: "seven"', 'red', {z: 18, sub: 'wrong data type', w: 210});
        return s; })(),
      'A number line from 0 to 11 with 1 to 10 shaded as accepted. Normal values 4 and 7 lie inside, extreme values are 1 and 10, abnormal values minus 3, 25 and the word seven are rejected, and the boundary pairs are 0 with 1 and 10 with 11')},
    {at: 2, title: 'Extreme data and boundary data compared', caption: 'Extreme data is always valid: 1 and 10 are the smallest and largest values accepted. Boundary data is a pair at each limit: 0 and 1 at the lower limit, 10 and 11 at the upper limit.',
      svg: fig(322, (() => { const strip = (y, hi, c) => Array.from({length: 12}, (_, n) => cell(60 + 50 * n, y, 44, 44, n, c, hi.includes(n) ? {} : dim)).join('');
        return [
          `<path d="M107 58V270M607 58V270" fill="none" stroke="${C.red[1]}" stroke-width="2" stroke-dasharray="5 5"/>`,
          T(107, 48, 'lower limit', {z: 14, c: C.red[1], a: 'middle', w: 600}), T(607, 48, 'upper limit', {z: 14, c: C.red[1], a: 'middle', w: 600}),
          tag(357, 36, 'Extreme', 'purple', {z: 17, w: 120}), strip(64, [1, 10], 'purple'), tick(132, 130, 12), tick(582, 130, 12),
          T(357, 135, '1 and 10: the smallest and largest valid values', {z: 15, a: 'middle'}),
          tag(357, 190, 'Boundary', 'yellow', {z: 17, w: 120}), strip(218, [0, 1, 10, 11], 'yellow'), cross(82, 284, 12), tick(132, 284, 12), tick(582, 284, 12), cross(632, 284, 12),
          T(357, 289, 'a pair at each limit: one accepted, one rejected', {z: 15, a: 'middle'}),
        ].join(''); })(),
      'Two strips of the numbers 0 to 11. On the extreme strip 1 and 10 are highlighted and both accepted. On the boundary strip 0 and 1, and 10 and 11, are highlighted: 0 and 11 rejected, 1 and 10 accepted')},
  ],

  '7.6': [
    {at: 0, title: 'An algorithm and its trace table', caption: 'A trace table has one column for each variable and one for the output. Each time the loop goes round a new row is started, and a cell is left blank when the value has not changed.',
      svg: fig(318, [
        T(155, 32, 'The algorithm', {z: 16, w: 700, a: 'middle'}), panel(24, 44, 262, 222),
        ['Total ← 0', 'Count ← 0', 'INPUT Number', 'WHILE Number <> -1 DO', '    Total ← Total + Number', '    Count ← Count + 1', '    INPUT Number', 'ENDWHILE', 'OUTPUT Total / Count'].map((l, i) => codeLine(38, 70 + i * 23, l, 15)).join(''),
        T(155, 294, 'Input data: 4, 7, 10, −1', {z: 15, w: 700, a: 'middle'}),
        `<path d="M338 54v-8h250v8M596 54v-8h88v8" fill="none" stroke="${C.teal[1]}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`,
        T(463, 36, 'one column for each variable', {z: 14, c: MUTE, a: 'middle'}), T(640, 36, 'outputs', {z: 14, c: MUTE, a: 'middle'}),
        table(334, 62, ['Number', 'Total', 'Count', 'OUTPUT'], [['', '0', '0', ''], ['4', '4', '1', ''], ['7', '11', '2', ''], ['10', '21', '3', ''], ['-1', '', '', '7']], [86, 86, 86, 96]),
        arrow(311, 100, 311, 264, 'blue', {sw: 5}), T(302, 296, 'a new row for each pass', {z: 14, c: C.blue[1], w: 600}),
        T(492, 296, 'blank = no change', {z: 14, c: MUTE}), lead(549, 281, 549, 252),
      ].join(''), 'Pseudocode that totals and counts numbers until minus 1 is entered, next to its trace table with columns Number, Total, Count and OUTPUT, filled in for the inputs 4, 7, 10 and minus 1; the output is 7')},
    {at: 1, title: 'Filling in one row', caption: 'Work through one line at a time. Each new value is worked out from the most recent values: Total was 4 and Number is now 7, so Total becomes 11; Count was 1, so it becomes 2.',
      svg: fig(350, (() => { const X = [240, 430, 620]; let s = fact(360, 18, '7 <> -1 is TRUE, so the loop goes round again: start a new row', {z: 15})
          + T(24, 120, 'previous row', {z: 15, c: MUTE}) + T(24, 304, 'new row', {z: 15, w: 700});
        ['Number', 'Total', 'Count'].forEach((h, i) => { const cx = X[i];
          s += T(cx, 78, h, {z: 16, w: 700, a: 'middle', m: true}) + cell(cx - 65, 88, 130, 52, ['4', '4', '1'][i], 'grey', {z: 22})
            + (i ? arrow(cx, 144, cx, 170, 'blue', {sw: 4}) : '')
            + T(cx, 191, ['INPUT Number', 'Total ← Total + Number', 'Count ← Count + 1'][i], {z: 14, a: 'middle', m: true, w: 600})
            + tag(cx, 222, ['reads 7', '4 + 7 = 11', '1 + 1 = 2'][i], i ? 'yellow' : 'blue', {z: 16, w: 150, m: i > 0})
            + arrow(cx, 242, cx, 268, 'blue', {sw: 4}) + cell(cx - 65, 272, 130, 52, ['7', '11', '2'][i], 'yellow', {z: 22}); });
        return s; })(),
      'The previous row of a trace table holds Number 4, Total 4, Count 1. The next input is 7, Total becomes 4 plus 7 equals 11 and Count becomes 1 plus 1 equals 2, giving the new row 7, 11, 2')},
    {at: 2, title: 'Tracing the array', caption: 'Max and Pos only change when the test is TRUE. At index 4 the test 45 > 45 is FALSE, so Pos stays at 2: the algorithm outputs the first position of the largest value.',
      svg: fig(360, (() => { const V = [12, 45, 7, 45, 30], Q = ['start', '45 > 12', '7 > 45', '45 > 45', '30 > 45'], R = ['', 'TRUE', 'FALSE', 'FALSE', 'FALSE'], M = [12, 45, 45, 45, 45], PS = [1, 2, 2, 2, 2];
        let s = T(30, 34, 'Each element is tested:', {z: 15, c: MUTE}) + T(200, 34, 'Values[Index] > Max', {z: 15, w: 700, m: true}) + T(88, 216, 'Max', {z: 17, w: 700, a: 'end', m: true}) + T(88, 266, 'Pos', {z: 17, w: 700, a: 'end', m: true});
        V.forEach((v, i) => { const x = 100 + i * 104, cx = x + 48, ch = i < 2;
          s += T(cx, 62, `Values[${i + 1}]`, {z: 14, c: MUTE, a: 'middle', m: true}) + cell(x, 72, 96, 52, v, 'teal', {z: 24})
            + T(cx, 150, Q[i], {z: 15, a: 'middle', m: true, w: 600, c: i ? INK : MUTE}) + T(cx, 172, R[i], {z: 15, a: 'middle', m: true, w: 700, c: R[i] === 'TRUE' ? C.green[1] : i === 3 ? C.red[1] : MUTE})
            + cell(x, 190, 96, 40, M[i], 'yellow', ch ? {} : dim) + cell(x, 240, 96, 40, PS[i], 'yellow', ch ? {} : dim); });
        s += `<rect x="407" y="132" width="106" height="154" rx="10" fill="none" stroke="${C.red[1]}" stroke-width="2.5" stroke-dasharray="6 5"/>` + line(460, 288, 460, 306, 'red')
          + tag(330, 322, '45 > 45 is FALSE: Pos stays at 2', 'red', {z: 15, w: 316}) + arrow(606, 284, 606, 305, 'green', {sw: 4}) + tag(606, 322, 'OUTPUT 2', 'green', {z: 15, m: true, w: 130});
        return s; })(),
      'The array Values holds 12, 45, 7, 45, 30. Max and Pos start at 12 and 1, change to 45 and 2 at index 2, and stay the same after that because 7, 45 and 30 are not greater than 45. The output is 2')},
  ],

  '7.7': [
    {at: 0, title: 'Four common errors in one algorithm', caption: 'Most errors belong to a few types. Here the total starts at 1 instead of 0, the loop runs 9 times instead of 10, the comparison uses < instead of >, and the average divides by the wrong variable.',
      svg: fig(376, (() => { const L = ['Total ← 1', 'Count ← 0', 'FOR Index ← 1 TO 9', '    INPUT Number', '    Total ← Total + Number', '    IF Number < 50', '      THEN', '        Count ← Count + 1', '    ENDIF', 'NEXT Index', 'Average ← Total / Index', 'OUTPUT Average, " ", Count'];
        const E = [[0, 'Wrong initial value', 'a total must start at 0'], [2, 'Wrong loop limit', 'runs 9 times, not 10'], [5, 'Wrong operator', '< should be >'], [10, 'Wrong variable', 'divide by 10, not Index']];
        let s = T(24, 32, 'It should input 10 numbers, then output their average and how many are over 50.', {z: 15}) + panel(24, 48, 366, 308);
        E.forEach(([i]) => { s += band(30, 59 + i * 24, 354, 23, 'red'); });
        L.forEach((l, i) => { s += T(38, 76 + i * 24, String(i + 1).padStart(2, '0'), {z: 15, c: MUTE, m: true}) + codeLine(72, 76 + i * 24, l); });
        E.forEach(([i, a, b], k) => { const cy = 80 + k * 80; s += lead(441, cy, 386, 70.5 + i * 24) + tag(566, cy, a, 'red', {z: 18, sub: b, w: 250}); });
        return s; })(),
      'A twelve line algorithm with four lines highlighted in red: line 1 has a wrong initial value, line 3 a wrong loop limit, line 6 a wrong operator and line 11 a wrong variable')},
    {at: 2, title: 'The six parts of an algorithm', caption: 'Plan an algorithm in six parts: declare, initialise, loop, input, process, output. Totals are set to 0 before the loop, and the output usually comes after it.',
      svg: fig(376, (() => { const L = ['DECLARE Total : INTEGER', 'DECLARE Mark : INTEGER', 'DECLARE Count : INTEGER', 'Total ← 0', 'FOR Count ← 1 TO 10', '    INPUT Mark', '    Total ← Total + Mark', 'NEXT Count', 'OUTPUT "Total: ", Total'];
        const col = ['grey', 'grey', 'grey', 'purple', 'blue', 'teal', 'yellow', 'blue', 'green'], P = [[88, 'Declare', 'the variables', 'grey'], [156, 'Initialise', 'totals start at 0', 'purple'], [190, 'Loop', 'FOR: 10 repeats', 'blue'], [224, 'Input', 'inside the loop', 'teal'], [258, 'Process', 'add to the total', 'yellow'], [326, 'Output', 'after the loop', 'green']];
        let s = panel(24, 28, 396, 326);
        L.forEach((l, i) => { s += band(30, 38 + i * 34, 384, 32, col[i]) + codeLine(44, 60 + i * 34, l); });
        P.forEach(([cy, a, b, c], k) => { s += line(418, cy, 436, cy, c, {sw: 2.5}) + step(452, cy, k + 1, c === 'grey' ? 'dark' : c) + T(476, cy + 6, a, {z: 17, w: 700}) + T(566, cy + 5, b, {z: 14, c: MUTE}); });
        return s; })(),
      'Pseudocode for totalling ten marks with each part colour coded and numbered: 1 declare, 2 initialise, 3 loop, 4 input, 5 process, 6 output')},
    {at: 3, title: 'Amending: adding validation inside the loop', caption: 'To reject marks outside 0 to 100, the single INPUT Mark is replaced by a REPEAT … UNTIL validation loop inside the FOR loop. The rest of the algorithm is left unchanged.',
      svg: fig(368, [
        T(147, 40, 'Before', {z: 18, w: 700, a: 'middle'}), T(520, 40, 'After', {z: 18, w: 700, a: 'middle'}),
        panel(24, 54, 246, 186), band(30, 119, 234, 27, 'yellow'), T(262, 138, 'replace', {z: 14, w: 700, c: C.yellow[1], a: 'end'}),
        ['Total ← 0', 'FOR Count ← 1 TO 10', '    INPUT Mark', '    Total ← Total + Mark', 'NEXT Count', 'OUTPUT Total'].map((l, i) => codeLine(38, 84 + i * 27, l)).join(''),
        arrow(278, 152, 336, 152, 'blue', {sw: 8}), T(306, 132, 'amend', {z: 14, c: MUTE, a: 'middle'}),
        panel(344, 54, 352, 240), band(350, 119, 340, 81, 'green'), T(684, 138, 'new', {z: 14, w: 700, c: C.green[1], a: 'end'}),
        ['Total ← 0', 'FOR Count ← 1 TO 10', '    REPEAT', '        INPUT Mark', '    UNTIL Mark >= 0 AND Mark <= 100', '    Total ← Total + Mark', 'NEXT Count', 'OUTPUT Total'].map((l, i) => codeLine(358, 84 + i * 27, l)).join(''),
        fact(360, 316, 'Only the INPUT line changes: the rest of the algorithm stays the same', {z: 15}),
      ].join(''), 'Before and after pseudocode. Before, a FOR loop inputs a mark and adds it to the total. After, the INPUT line has been replaced by a REPEAT UNTIL loop that only accepts marks from 0 to 100')},
  ],
};
