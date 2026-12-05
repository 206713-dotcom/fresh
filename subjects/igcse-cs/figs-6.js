// Lesson figures for topics 9 (Databases) and 10 (Boolean logic). One idea per picture, placed under the note it explains.
import {fig, T, TL, box, circle, path, line, tag, step, arrow, curve, lead, fact, cells, table, C, INK, MUTE, MONO, esc} from './fig-kit.js';

/* ───────────── logic gates: the standard symbols, one function per gate ─────────────
   Each takes (x, y, scale, options): (x, y) is the centre of the gate body, which is 100 wide and 80 tall at scale 1.
   Returns {svg, a, b, out}: the drawing plus the [x, y] ends of its input and output pins, so circuits wire exactly to them.
   (NOT has one input: {svg, a, out}.) options: c colour, stub pin length (24), name true to print the gate name inside, nz its size. */
const SHAPES = {
  AND: {d: 'M-50 -40H10A40 40 0 0 1 10 40H-50Z', inX: -50, outX: 50, tx: -6},
  OR: {d: 'M-50 -40C-14 -40 22 -32 50 0C22 32 -14 40 -50 40Q-22 0 -50 -40Z', inX: -38, outX: 50, tx: 0},
  NOT: {d: 'M-40 -36L32 0L-40 36Z', inX: -40, outX: 32, bubble: true, one: true, tx: -17},
  NAND: {d: 'M-50 -40H10A40 40 0 0 1 10 40H-50Z', inX: -50, outX: 50, bubble: true, tx: -6},
  NOR: {d: 'M-50 -40C-14 -40 22 -32 50 0C22 32 -14 40 -50 40Q-22 0 -50 -40Z', inX: -38, outX: 50, bubble: true, tx: 0},
  XOR: {d: 'M-50 -40C-14 -40 22 -32 50 0C22 32 -14 40 -50 40Q-22 0 -50 -40Z', inX: -51.5, outX: 50, xor: true, tx: 0},
};
const gate = kind => (x, y, s = 1, o = {}) => {
  const g = SHAPES[kind], [f, e] = C[o.c || 'teal'], L = o.stub ?? 24, sw = 3 / s, ox = g.outX + (g.bubble ? 18 : 0), px = 50 + L, pox = ox + L, ins = g.one ? [0] : [-20, 20];
  const wireL = (x1, y1, x2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y1}" stroke="${INK}" stroke-width="${sw}"/>`;
  const svg = `<g transform="translate(${x} ${y}) scale(${s})" stroke-linecap="round" stroke-linejoin="round">`
    + ins.map(iy => wireL(-px, iy, g.inX)).join('') + wireL(ox, 0, pox)
    + (g.xor ? `<path d="M-62 -40Q-34 0 -62 40" fill="none" stroke="${e}" stroke-width="${sw}"/>` : '')
    + `<path d="${g.d}" fill="${f}" stroke="${e}" stroke-width="${sw}"/>`
    + (g.bubble ? `<circle cx="${g.outX + 9}" cy="0" r="9" fill="#fff" stroke="${e}" stroke-width="${sw}"/>` : '') + '</g>'
    + (o.name ? T(x + g.tx * s, y + (o.nz || 15) * .36, kind, {z: o.nz || 15, w: 700, a: 'middle'}) : '');
  const r1 = v => +v.toFixed(1), pin = (dx, dy) => [r1(x + dx * s), r1(y + dy * s)];
  return g.one ? {svg, a: pin(-px, 0), out: pin(pox, 0)} : {svg, a: pin(-px, -20), b: pin(-px, 20), out: pin(pox, 0)};
};
const AND = gate('AND'), OR = gate('OR'), NOT = gate('NOT'), NAND = gate('NAND'), NOR = gate('NOR'), XOR = gate('XOR');
// wires, junction dots and the round input / output terminals
const wire = pts => `<polyline points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
const dot = (x, y) => `<circle cx="${x}" cy="${y}" r="5.5" fill="${INK}"/>`;
const term = (cx, cy, s, c = 'blue', r = 19) => circle(cx, cy, r, c) + T(cx, cy + r * .36, s, {z: Math.max(15, r), w: 700, a: 'middle'});

/* ───────────── small parts shared by the figures ───────────── */
const num = (cx, cy, n, c = 'dark', r = 12) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${c === 'dark' ? C.dark[0] : C[c][1]}"/>` + T(cx, cy + 5, n, {z: 14, w: 700, a: 'middle', c: '#fff'});
const tick = (cx, cy, r = 10, c = 'green') => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${C[c][1]}"/><path d="M${cx - r * .45} ${cy + r * .05}l${r * .3} ${r * .32}l${r * .58} ${-r * .64}" fill="none" stroke="#fff" stroke-width="${r * .26}" stroke-linecap="round" stroke-linejoin="round"/>`;
const cross = (cx, cy, r = 10, c = 'red') => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${C[c][1]}"/><path d="M${cx - r * .38} ${cy - r * .38}l${r * .76} ${r * .76}M${cx + r * .38} ${cy - r * .38}l${-r * .76} ${r * .76}" fill="none" stroke="#fff" stroke-width="${r * .26}" stroke-linecap="round"/>`;
const dash = (cx, cy) => `<line x1="${cx - 6}" y1="${cy}" x2="${cx + 6}" y2="${cy}" stroke="#b8c6c2" stroke-width="2.5" stroke-linecap="round"/>`;
// an arrow with corners: the last segment carries the head
const elbow = (pts, c = 'blue', sw = 5) => { const n = pts.length, [ax, ay] = pts[n - 2], [bx, by] = pts[n - 1];
  return `<polyline points="${pts.slice(0, -1).map(p => p.join(',')).join(' ')}" fill="none" stroke="${C[c][1]}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>` + arrow(ax, ay, bx, by, c, {sw}); };
// the dark name tab that sits on top of a database table
const tabW = name => name.length * 9.5 + 26;
const tab = (x, y, name) => { const w = tabW(name); return `<path d="M${x} ${y}v-18a8 8 0 0 1 8 -8h${w - 16}a8 8 0 0 1 8 8v18z" fill="${C.dark[0]}"/>` + T(x + w / 2, y - 8, name, {z: 14, w: 700, a: 'middle', c: '#fff', m: true}); };
const keyIcon = (x, y, s = 1, c = 'purple') => `<g transform="translate(${x} ${y}) scale(${s})" stroke="${C[c][1]}" stroke-width="${2.5 / s}" stroke-linejoin="round" fill="${C[c][0]}"><path d="M16 -5H78V5H70V16H62V5H54V13H46V5H16Z"/><circle cx="0" cy="0" r="20"/><circle cx="-6" cy="0" r="6" fill="#fff"/></g>`;
const bell = (cx, cy, s = 1, ring = true) => { const [f, e] = ring ? C.yellow : C.grey, sw = 2.5 / s;
  return `<g transform="translate(${cx} ${cy}) scale(${s})" stroke-linejoin="round" stroke-linecap="round"><path d="M-6 16a6 6 0 0 0 12 0z" fill="${e}" stroke="${e}" stroke-width="${sw}"/><path d="M-24 16C-17 10 -16 2 -16 -6C-16 -17 -9 -25 0 -25C9 -25 16 -17 16 -6C16 2 17 10 24 16Z" fill="${f}" stroke="${e}" stroke-width="${sw}"/><circle cx="0" cy="-28" r="3.5" fill="${f}" stroke="${e}" stroke-width="${sw}"/>`
    + (ring ? `<path d="M31 -16Q39 -4 31 8M40 -22Q52 -4 40 14M-31 -16Q-39 -4 -31 8M-40 -22Q-52 -4 -40 14" fill="none" stroke="${C.red[1]}" stroke-width="${sw}"/>` : '') + '</g>'; };

/* a table drawn cell by cell, for database tables and truth tables.
   o: rh row height, z text size, hz header size, c header colour, mono / hmono, cell(j, i, v) → colour name to fill a cell,
   headFill(i) → colour name for a header cell, bold(j, i, v), ink(j, i, v). Returns the svg plus where its rows and columns are. */
const grid = (x, y, head, rows, widths, o = {}) => {
  const rh = o.rh || 30, z = o.z || 15, hz = o.hz || z, hc = C[o.c || 'teal'][1], n = rows.length, m = widths.length, W = widths.reduce((a, b) => a + b, 0), H = rh * (n + 1);
  const lx = i => x + widths.slice(0, i).reduce((a, b) => a + b, 0), cx = i => lx(i) + widths[i] / 2, ry = j => y + rh * (j + 1), my = j => ry(j) + rh / 2;
  const cellD = (px, py, w, h, tl, tr, br, bl) => `M${px + tl} ${py}H${px + w - tr}${tr ? `a${tr} ${tr} 0 0 1 ${tr} ${tr}` : ''}V${py + h - br}${br ? `a${br} ${br} 0 0 1 ${-br} ${br}` : ''}H${px + bl}${bl ? `a${bl} ${bl} 0 0 1 ${-bl} ${-bl}` : ''}V${py + tl}${tl ? `a${tl} ${tl} 0 0 1 ${tl} ${-tl}` : ''}Z`;
  let s = `<rect x="${x}" y="${y}" width="${W}" height="${H}" rx="8" fill="#fff"/>`;
  head.forEach((h, i) => { const c = o.headFill && o.headFill(i); s += `<path d="${cellD(lx(i), y, widths[i], rh, i === 0 ? 8 : 0, i === m - 1 ? 8 : 0, 0, 0)}" fill="${c ? C[c][1] : hc}"/>`; });
  rows.forEach((r, j) => r.forEach((v, i) => { const c = o.cell && o.cell(j, i, v); if (c) s += `<path d="${cellD(lx(i), ry(j), widths[i], rh, 0, 0, j === n - 1 && i === m - 1 ? 7 : 0, j === n - 1 && i === 0 ? 7 : 0)}" fill="${C[c][0]}"/>`; }));
  for (let j = 1; j < n; j++) s += `<line x1="${x}" y1="${ry(j)}" x2="${x + W}" y2="${ry(j)}" stroke="#c9d6d2" stroke-width="1.5"/>`;
  for (let i = 1; i < m; i++) s += `<line x1="${lx(i)}" y1="${y + rh}" x2="${lx(i)}" y2="${y + H}" stroke="#c9d6d2" stroke-width="1.5"/><line x1="${lx(i)}" y1="${y + 5}" x2="${lx(i)}" y2="${y + rh - 5}" stroke="#fff" stroke-opacity=".35" stroke-width="1.5"/>`;
  head.forEach((h, i) => { if (h !== '') s += T(cx(i), y + rh / 2 + hz * .36, h, {z: hz, w: 600, a: 'middle', c: '#fff', m: o.hmono}); });
  rows.forEach((r, j) => r.forEach((v, i) => { if (v !== '') s += T(cx(i), my(j) + z * .36, v, {z, a: 'middle', m: o.mono, w: o.bold && o.bold(j, i, v) ? 700 : 500, c: (o.ink && o.ink(j, i, v)) || INK}); }));
  s += `<rect x="${x}" y="${y}" width="${W}" height="${H}" rx="8" fill="none" stroke="${hc}" stroke-width="2.5"/>`;
  return {svg: s, lx, cx, ry, my, x, y, W, H, r: x + W, b: y + H};
};

/* an SQL query in a dark editor panel: keywords mint, text values yellow. o: z, lh, pad, title, paren (colour brackets),
   band [[first line, last line, colour]] to light up lines. Returns the svg plus the baseline (ly) and middle (my) of each line. */
const SQLRE = /(ORDER BY|\b(?:SELECT|FROM|WHERE|AND|OR|ASC|DESC|SUM|COUNT)\b|'[^']*'|[()])/;
const sql = (x, y, w, lines, o = {}) => {
  const z = o.z || 17, lh = o.lh || Math.round(z * 1.65), top = 36, h = top + lines.length * lh + 8, pad = o.pad || 18, ly = i => y + top + i * lh + z * .9;
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${C.dark[0]}" stroke="${C.dark[1]}" stroke-width="2.5"/>` + T(x + 18, y + 23, o.title || 'SQL query', {z: 14, w: 600, c: '#8fd8c2'})
    + [18, 34, 50].map(d => `<circle cx="${x + w - d}" cy="${y + 18}" r="4" fill="#2d5a50"/>`).join('');
  (o.band || []).forEach(([i0, i1, c]) => { s += `<rect x="${x + 8}" y="${ly(i0) - z - 3}" width="${w - 16}" height="${(i1 - i0) * lh + z + 12}" rx="6" fill="${C[c || 'yellow'][0]}" opacity=".17"/>`; });
  lines.forEach((ln, i) => { s += `<text x="${x + pad}" y="${ly(i)}" font-size="${z}" font-weight="500" fill="#eaf5f1" font-family='${MONO}'>` + ln.split(SQLRE).filter(Boolean).map(p => {
    const kw = /^(ORDER BY|SELECT|FROM|WHERE|AND|OR|ASC|DESC|SUM|COUNT)$/.test(p), str = p[0] === "'", par = o.paren && /^[()]$/.test(p), t = esc(p.replace(/ /g, ' '));
    return kw ? `<tspan fill="#7ef3c5" font-weight="700">${t}</tspan>` : str ? `<tspan fill="#ffe9a6">${t}</tspan>` : par ? `<tspan fill="#ffd34d" font-weight="700">${t}</tspan>` : `<tspan>${t}</tspan>`; }).join('') + '</text>'; });
  return {svg: s, h, b: y + h, ly, my: i => ly(i) - z * .32};
};

/* ───────────── the GAMES table used all through topic 9 ───────────── */
const GF = ['GameID', 'Title', 'Genre', 'Price', 'Stock', 'ReleaseDate', 'Multiplayer'];
const GAMES = [
  ['G001', 'Star Racer', 'Racing', '29.99', '12', '15/03/2024', 'TRUE'],
  ['G002', 'Castle Quest', 'Adventure', '19.99', '0', '02/11/2022', 'FALSE'],
  ['G003', 'Pixel Football', 'Sports', '39.99', '7', '20/08/2025', 'TRUE'],
  ['G004', 'Ocean Explorer', 'Adventure', '24.50', '15', '30/06/2023', 'FALSE'],
  ['G005', 'Turbo Kart', 'Racing', '34.99', '4', '10/01/2025', 'TRUE'],
  ['G006', 'Puzzle Planet', 'Puzzle', '9.99', '25', '05/09/2021', 'FALSE'],
  ['G007', 'Dragon Isle', 'Adventure', '44.99', '3', '01/10/2025', 'TRUE'],
  ['G008', 'Court Kings', 'Sports', '27.50', '9', '12/12/2024', 'TRUE'],
];
const cols = (...ix) => GAMES.map(r => ix.map(i => r[i])), heads = (...ix) => ix.map(i => GF[i]);
const W7 = [70, 128, 92, 62, 58, 104, 100];
const R8 = Array.from({length: 8}, (_, r) => r.toString(2).padStart(3, '0').split(''));

/* ═════════════ 9.1 ═════════════ */
const f91a = (() => {
  const g = grid(70, 104, GF, GAMES, W7, {rh: 28, z: 14, cell: (j, i) => j === 4 ? 'yellow' : i === 3 ? 'blue' : null, headFill: i => i === 3 ? 'blue' : null, bold: (j, i) => j === 4 || i === 3});
  return fig(446, [tab(82, 104, 'GAMES'), g.svg,
    tag(g.cx(3), 47, 'Field (column)', 'blue', {z: 18, w: 300, sub: 'one category of data, e.g. Price'}),
    arrow(g.cx(3), 77, g.cx(3), 101, 'blue', {sw: 6}),
    elbow([[100, 399], [42, 399], [42, g.my(4)], [67, g.my(4)]], 'yellow', 5),
    tag(260, 399, 'Record (row)', 'yellow', {z: 18, w: 320, sub: 'all the data about one game'}),
  ].join(''), 'The GAMES table with the Price column highlighted and labelled as a field, and the row for game G005 highlighted and labelled as a record');
})();
const f91b = (() => {
  const g = grid(64, 100, GF, GAMES, W7, {rh: 28, z: 14});
  return fig(424, [g.svg,
    tag(g.x + g.W / 2, 36, '7 fields: count the columns', 'blue', {z: 16, w: 300}),
    GF.map((_, i) => num(g.cx(i), 78, i + 1, 'blue')).join(''),
    cross(38, g.y + 14, 11),
    GAMES.map((_, j) => num(38, g.my(j), j + 1, 'yellow')).join(''),
    tag(204, 388, '8 records: count the data rows', 'yellow', {z: 16, w: 304}),
    tag(528, 388, 'Row of field names: not a record', 'red', {z: 16, w: 304}),
  ].join(''), 'The GAMES table with its seven columns numbered 1 to 7 as fields and its eight data rows numbered 1 to 8 as records; the header row is marked with a cross because it is not a record');
})();
const f91c = (() => {
  const w = [84, 116, 92, 84, 84, 112, 108], ty = ['teal', 'teal', 'teal', 'purple', 'blue', 'yellow', 'green'];
  const g = grid(20, 64, GF, [GAMES[4]], w, {rh: 46, z: 16, hz: 15, mono: true, bold: () => true, cell: (j, i) => ty[i]});
  const one = (i, name, c, wd, d) => arrow(g.cx(i), 160, g.cx(i), 191, c, {sw: 5}) + tag(g.cx(i), 210, name, c, {z: 16, w: wd}) + TL(g.cx(i), 252, d, {z: 14, c: MUTE, a: 'middle', lh: 18});
  return fig(300, [tab(32, 64, 'GAMES: one record'), g.svg,
    path(`M32 160v9H300v-9`, 'teal', {fill: 'none', sw: 3}), arrow(166, 169, 166, 191, 'teal', {sw: 5}),
    tag(166, 210, 'Text / alphanumeric', 'teal', {z: 16, w: 230}), T(166, 252, 'any mix of letters, digits and symbols', {z: 14, c: MUTE, a: 'middle'}),
    one(3, 'Real', 'purple', 74, ['decimal', 'numbers']), one(4, 'Integer', 'blue', 78, ['whole', 'numbers']),
    one(5, 'Date/time', 'yellow', 104, ['a date and/or', 'a time']), one(6, 'Boolean', 'green', 94, ['TRUE or', 'FALSE only']),
  ].join(''), 'One record from the GAMES table with the data type of each field underneath: GameID, Title and Genre are text, Price is real, Stock is integer, ReleaseDate is date/time and Multiplayer is Boolean');
})();

/* ═════════════ 9.2 ═════════════ */
const f92a = (() => {
  const g = grid(296, 60, heads(0, 1, 2, 3), cols(0, 1, 2, 3), [90, 140, 104, 70], {rh: 30, z: 15, cell: (j, i) => i === 0 ? 'purple' : null, headFill: i => i === 0 ? 'purple' : null, bold: (j, i) => i === 0});
  return fig(352, [tab(308, 60, 'GAMES'), g.svg,
    keyIcon(78, 104, 1.7),
    tag(138, 200, 'Primary key', 'purple', {z: 19, w: 212, sub: 'the GameID field'}),
    arrow(249, 200, 293, 200, 'purple', {sw: 6}),
    tick(44, 268, 11), T(64, 274, 'unique for every record', {z: 16}),
    tick(44, 304, 11), T(64, 310, 'never left empty', {z: 16}),
  ].join(''), 'The GAMES table with the GameID column highlighted as the primary key: every value from G001 to G008 is different');
})();
const f92b = (() => {
  const card = (x, y, id) => box(x, y, 290, 150, 'grey', {fill: '#fff', r: 14})
    + path(`M${x + 22} ${y + 122}a30 30 0 0 1 60 0z`, 'grey') + circle(x + 52, y + 62, 18, 'grey')
    + T(x + 104, y + 50, 'Name', {z: 14, c: MUTE}) + box(x + 178, y + 29, 98, 32, 'red', {r: 7}) + T(x + 227, y + 51, 'Sam Lee', {z: 17, w: 600, a: 'middle'})
    + T(x + 104, y + 86, 'Year', {z: 14, c: MUTE}) + T(x + 227, y + 87, '10', {z: 17, a: 'middle'})
    + T(x + 104, y + 122, 'StudentID', {z: 14, c: MUTE}) + box(x + 178, y + 101, 98, 32, 'purple', {r: 7}) + T(x + 227, y + 123, id, {z: 17, w: 700, a: 'middle', m: true});
  return fig(352, [
    card(40, 100, '20417'), card(390, 100, '20582'),
    lead(267, 62, 267, 128), lead(617, 62, 617, 128),
    tag(442, 44, 'Same name: which Sam Lee?', 'red', {z: 18, w: 430}),
    lead(267, 291, 267, 234), lead(617, 291, 617, 234),
    tag(442, 308, 'StudentID is different: it finds exactly one record', 'purple', {z: 17, w: 450}), keyIcon(112, 308, .9),
  ].join(''), 'Two student records that both have the name Sam Lee but different StudentID values, 20417 and 20582, so only the StudentID can tell them apart');
})();
const f92c = (() => {
  const g = grid(90, 56, heads(0, 1, 2), cols(0, 1, 2), [130, 190, 150], {rh: 30, z: 15, cell: (j, i, v) => i === 0 ? 'purple' : v === 'Adventure' ? 'red' : null, headFill: i => i === 0 ? 'purple' : null, bold: (j, i, v) => v === 'Adventure'});
  const ys = [1, 3, 6].map(j => g.my(j));
  return fig(412, [tab(102, 56, 'GAMES'), g.svg,
    path(`M${g.r + 5} ${ys[0]}H${g.r + 22}V${ys[2]}H${g.r + 5}M${g.r + 5} ${ys[1]}H${g.r + 22}`, 'red', {fill: 'none', sw: 3}),
    TL(g.r + 34, ys[1] - 14, ['Adventure', 'appears', '3 times'], {z: 15, c: C.red[1], w: 600, lh: 19}),
    tag(g.cx(0), 369, 'Good key', 'purple', {z: 18, w: 126, sub: 'always unique'}), tick(96, 345, 11),
    tag(g.cx(1), 369, 'Risky', 'yellow', {z: 18, w: 180, sub: 'could repeat in future'}), cross(229, 345, 11, 'yellow'),
    tag(g.cx(2), 369, 'Not a key', 'red', {z: 18, w: 144, sub: 'values repeat'}), cross(417, 345, 11),
  ].join(''), 'Three fields of the GAMES table judged as possible primary keys: GameID is always unique, Title could repeat in future, and Genre already repeats because Adventure appears three times');
})();

/* ═════════════ 9.3 ═════════════ */
const f93a = (() => {
  const p = sql(20, 40, 226, ['SELECT *', 'FROM GAMES', 'WHERE Stock = 0;'], {z: 17, lh: 28, band: [[2, 2, 'yellow']]});
  const g = grid(300, 68, ['GameID', 'Title', 'Genre', 'Price', 'Stock', '…'], GAMES.map(r => [...r.slice(0, 5), '…']), [66, 112, 84, 54, 54, 30],
    {rh: 30, z: 14, cell: (j, i) => j === 1 ? (i === 4 ? 'green' : 'yellow') : null, headFill: i => i === 4 ? 'blue' : null, bold: (j, i) => j === 1 || i === 4, ink: (j, i) => i === 5 ? MUTE : null});
  return fig(362, [p.svg, tab(312, 68, 'GAMES'), g.svg,
    arrow(250, g.my(1), 296, g.my(1), 'blue', {sw: 6}),
    tag(133, 226, '1 record returned', 'green', {z: 18, w: 226, sub: 'only Castle Quest has Stock = 0'}),
    T(133, 290, '* means show every field', {z: 15, c: MUTE, a: 'middle'}),
  ].join(''), 'The query SELECT * FROM GAMES WHERE Stock = 0 beside the GAMES table: only the record for G002 Castle Quest, which has a Stock of 0, is highlighted as the result');
})();
const f93b = (() => {
  const sorted = [...GAMES].sort((a, b) => b[3] - a[3]);
  const p = sql(20, 40, 264, ['SELECT Title, Price', 'FROM GAMES', 'ORDER BY Price DESC;'], {z: 17, lh: 28, band: [[2, 2, 'yellow']]});
  const g = grid(336, 56, ['Title', 'Price', ''], sorted.map(r => [r[1], r[3], '']), [140, 76, 110], {rh: 32, z: 15, headFill: i => i === 1 ? 'blue' : null, bold: (j, i) => i === 1});
  return fig(366, [p.svg, tab(348, 56, 'Output'), g.svg,
    sorted.map((r, j) => `<rect x="${g.lx(2) + 10}" y="${g.my(j) - 8}" width="${(r[3] / 44.99 * 90).toFixed(1)}" height="16" rx="4" fill="${C.blue[0]}" stroke="${C.blue[1]}" stroke-width="1.5"/>`).join(''),
    arrow(684, g.ry(0) + 4, 684, g.b - 2, 'blue', {sw: 8}),
    tag(152, 226, 'DESC', 'blue', {z: 18, w: 264, sub: 'largest to smallest, Z to A'}),
    tag(152, 294, 'ASC', 'grey', {z: 18, w: 264, sub: 'smallest to largest, A to Z (default)'}),
  ].join(''), 'A query ending ORDER BY Price DESC and its output: the eight games listed from the highest price, 44.99, down to the lowest, 9.99');
})();
const f93c = (() => {
  const hit = j => +GAMES[j][3] < 25;
  const p = sql(20, 24, 284, ['SELECT Title, Price', 'FROM GAMES', 'WHERE Price < 25', 'ORDER BY Price ASC;'], {z: 17, lh: 34, pad: 50, title: 'Work through it in this order'});
  const g = grid(360, 56, ['GameID', 'Title', 'Price', '< 25?'], GAMES.map(r => [r[0], r[1], r[3], '']), [64, 146, 78, 52], {rh: 30, z: 14, cell: j => hit(j) ? 'yellow' : null, bold: j => hit(j), headFill: i => i === 3 ? 'yellow' : null});
  const res = GAMES.filter((r, j) => hit(j)).sort((a, b) => a[3] - b[3]);
  const r = grid(70, 270, ['Title', 'Price'], res.map(x => [x[1], x[3]]), [150, 80], {rh: 32, z: 15, c: 'green', bold: (j, i) => i === 1});
  return fig(446, [p.svg,
    [[0, 4, 'green'], [1, 1, 'teal'], [2, 2, 'yellow'], [3, 3, 'blue']].map(([i, n, c]) => num(46, p.my(i), n, c, 13)).join(''),
    tab(372, 56, 'GAMES'), num(372 + tabW('GAMES') + 20, 42, 1, 'teal', 13), g.svg, num(g.cx(3), 38, 2, 'yellow', 13),
    GAMES.map((_, j) => hit(j) ? tick(g.cx(3), g.my(j), 10) : dash(g.cx(3), g.my(j))).join(''),
    tab(82, 270, 'Output'), num(82 + tabW('Output') + 20, 256, 4, 'green', 13), T(82 + tabW('Output') + 40, 261, 'only Title and Price', {z: 14, c: MUTE}), r.svg,
    arrow(354, 300, 307, 300, 'green', {sw: 6}),
    num(40, 300, 3, 'blue', 13), arrow(40, 320, 40, r.b - 2, 'blue', {sw: 6}),
    T(70, 424, 'sorted by Price, smallest first', {z: 15, c: MUTE}),
  ].join(''), 'A four-line query with its clauses numbered in the order to read them: 1 FROM picks the GAMES table, 2 WHERE ticks the three games under 25, 3 ORDER BY sorts them by price, 4 SELECT shows only Title and Price');
})();

/* ═════════════ 9.4 ═════════════ */
const f94a = (() => {
  const inG = j => GAMES[j][2] === 'Racing' || GAMES[j][2] === 'Sports', withB = j => inG(j) && +GAMES[j][3] < 30, noB = j => GAMES[j][2] === 'Racing' || (GAMES[j][2] === 'Sports' && +GAMES[j][3] < 30);
  const pa = sql(20, 36, 262, ["WHERE (Genre = 'Racing'", "    OR Genre = 'Sports')", '   AND Price < 30;'], {z: 15, lh: 25, title: 'With brackets', paren: true, band: [[0, 1, 'yellow']]});
  const pb = sql(20, 172, 262, ["WHERE Genre = 'Racing'", "   OR Genre = 'Sports'", '  AND Price < 30;'], {z: 15, lh: 25, title: 'Without brackets', band: [[1, 2, 'red']]});
  const g = grid(300, 60, ['Title', 'Genre', 'Price', 'with ( )', 'no ( )'], GAMES.map(r => [r[1], r[2], r[3], '', '']), [124, 88, 60, 64, 64],
    {rh: 30, z: 14, cell: (j, i) => i === 3 && withB(j) ? 'green' : i === 4 && noB(j) ? (withB(j) ? 'green' : 'red') : null, headFill: i => i === 3 ? 'yellow' : i === 4 ? 'red' : null, bold: (j, i) => i < 3 && noB(j)});
  return fig(404, [pa.svg, pb.svg, fact(151, 308, 'AND is worked out before OR', {z: 15, w: 262}), tab(312, 60, 'GAMES'), g.svg,
    GAMES.map((_, j) => (withB(j) ? tick(g.cx(3), g.my(j), 10) : dash(g.cx(3), g.my(j))) + (noB(j) ? tick(g.cx(4), g.my(j), 10, withB(j) ? 'green' : 'red') : dash(g.cx(4), g.my(j)))).join(''),
    tag(500, 370, 'Without brackets, Turbo Kart (34.99) gets in too', 'red', {z: 15, w: 400}),
  ].join(''), 'The same WHERE clause with and without brackets, beside the GAMES table: with brackets Star Racer and Court Kings are returned; without brackets Turbo Kart at 34.99 is returned as well');
})();
const sumCount = count => {
  const adv = j => GAMES[j][2] === 'Adventure', J = [1, 3, 6];
  const p = sql(20, 40, 282, [count ? 'SELECT COUNT(*)' : 'SELECT SUM(Stock)', 'FROM GAMES', "WHERE Genre = 'Adventure';"], {z: 15, lh: 26, band: [[0, 0, 'yellow']]});
  const g = grid(336, 60, heads(1, 2, 4), cols(1, 2, 4), [130, 96, 64], {rh: 30, z: 15, cell: (j, i) => adv(j) ? (!count && i === 2 ? 'green' : 'yellow') : null, bold: (j, i) => adv(j) && (count || i === 2), headFill: i => !count && i === 2 ? 'green' : null});
  const out = grid(60, 338, [count ? 'COUNT(*)' : 'SUM(Stock)'], [[count ? '3' : '18']], [170], {rh: 32, z: 18, hz: 15, c: 'green', hmono: true, mono: true, bold: () => true});
  return fig(420, [p.svg, tab(348, 60, 'GAMES'), g.svg,
    count ? J.map((j, k) => line(630, g.my(j), 640, g.my(j), 'yellow', {sw: 3}) + num(655, g.my(j), k + 1, 'yellow', 13)).join('') + arrow(655, g.my(6) + 18, 655, 355, 'yellow', {sw: 4})
      : path(J.map(j => `M630 ${g.my(j)}H660`).join('') + `M660 ${g.my(1)}V338`, 'green', {fill: 'none', sw: 4}) + arrow(660, 334, 660, 356, 'green', {sw: 4}),
    fact(596, 360, count ? '3 records' : '0 + 15 + 3 = 18', {z: 18, w: 200, m: !count}),
    arrow(490, 378, 238, 378, 'green', {sw: 6}), tab(72, 338, 'Output'), out.svg,
    count ? tag(161, 224, 'COUNT counts the rows', 'yellow', {z: 18, w: 282, sub: 'how many records match'}) : tag(161, 224, 'SUM adds up one field', 'green', {z: 18, w: 282, sub: 'the Stock of the matching records'}),
    T(161, 278, count ? 'SUM(Stock) would give 18 copies' : 'COUNT(*) would give 3 games', {z: 14, c: MUTE, a: 'middle'}),
  ].join(''), count ? 'The query SELECT COUNT(*) FROM GAMES WHERE Genre = Adventure: the three Adventure records are numbered 1, 2 and 3, so the output is the single value 3'
    : 'The query SELECT SUM(Stock) FROM GAMES WHERE Genre = Adventure: the Stock values 0, 15 and 3 of the three Adventure records are added to give the single value 18');
};

/* ═════════════ 10.1 and 10.2: one big gate beside its truth table ═════════════ */
const gateFig = (name, G, rows, expr, label) => {
  const one = rows[0].length === 2, last = rows[0].length - 1, g = G(250, 148, 2);
  const o = {rh: one ? 44 : 40, z: 20, hz: 19, mono: true, bold: () => true, cell: (j, i) => rows[j][last] === '1' ? (i === last ? 'green' : 'yellow') : null, headFill: i => i === last ? 'green' : 'blue', ink: j => rows[j][last] === '1' ? INK : MUTE};
  const tt = one ? grid(534, 84, ['A', 'X'], rows, [72, 76], o) : grid(520, 62, ['A', 'B', 'X'], rows, [56, 56, 62], o);
  return fig(320, [
    tag(250, 37, name + ' gate', 'teal', {z: 18, w: 160}),
    wire([[81, g.a[1]], g.a]), term(62, g.a[1], 'A'), one ? '' : wire([[81, g.b[1]], g.b]) + term(62, g.b[1], 'B'),
    g.svg, wire([g.out, [447, 148]]), term(466, 148, 'X', 'green'),
    T(62, one ? 192 : 234, one ? 'input' : 'inputs', {z: 14, c: MUTE, a: 'middle'}), T(466, 192, 'output', {z: 14, c: MUTE, a: 'middle'}),
    fact(250, 264, expr, {m: true, z: 17}),
    T(tt.x + tt.W / 2, tt.y - 10, 'Truth table', {z: 14, c: MUTE, a: 'middle', w: 600}), tt.svg,
  ].join(''), label);
};
const TT = s => s.split(' ').map(r => r.split(''));

const f101a = (() => {
  const stack = (cx, n) => Array.from({length: 2 ** n}, (_, r) => cells(cx - n * 23 + 2, 76 + r * 34, r.toString(2).padStart(n, '0').split(''), {cw: 46, h: 30, z: 19})).join('');
  const x2 = (x1, x2) => arrow(x1, 106, x2, 106, 'blue', {sw: 7}) + T((x1 + x2) / 2, 90, '× 2', {z: 19, w: 700, a: 'middle', c: C.blue[1]});
  return fig(404, [
    tag(120, 42, '1 input', 'blue', {z: 17, w: 120}), stack(120, 1), tag(120, 164, '2 rows', 'green', {z: 17, w: 110}),
    x2(176, 266),
    tag(340, 42, '2 inputs', 'blue', {z: 17, w: 120}), stack(340, 2), tag(340, 232, '4 rows', 'green', {z: 17, w: 110}),
    x2(412, 492),
    tag(580, 42, '3 inputs', 'blue', {z: 17, w: 120}), stack(580, 3), tag(580, 368, '8 rows', 'green', {z: 17, w: 110}),
    fact(250, 328, 'Each extra input doubles the number of rows', {z: 16, w: 400}),
  ].join(''), 'Three lists of input combinations: one input gives 2 rows (0, 1), two inputs give 4 rows (00 to 11) and three inputs give 8 rows (000 to 111), doubling each time');
})();

const f102d = (() => {
  const six = [['AND', AND, '0001'], ['OR', OR, '0111'], ['NOT', NOT, '10'], ['NAND', NAND, '1110'], ['NOR', NOR, '1000'], ['XOR', XOR, '0110']];
  return fig(410, six.map(([n, G, pat], k) => {
    const cx = 138 + (k % 3) * 228, y0 = 20 + Math.floor(k / 3) * 196, bits = pat.split(''), ins = bits.length === 2 ? ['0', '1'] : ['00', '01', '10', '11'], x0 = cx - bits.length * 18 + 2;
    return tag(cx, y0 + 16, n, 'teal', {z: 17, w: 96}) + G(cx, y0 + 80, .9).svg
      + cells(x0, y0 + 126, bits, {cw: 36, h: 30, z: 18, c: 'grey', fill: '#fff', hc: 'green', hi: bits.map((b, i) => b === '1' ? i : -1).filter(i => i >= 0)})
      + ins.map((s, i) => T(x0 + i * 36 + 16, y0 + 175, s, {z: 14, c: MUTE, a: 'middle', m: true})).join('')
      + T(x0 - 10, y0 + 148, 'X', {z: 17, w: 700, a: 'end'}) + T(x0 - 10, y0 + 175, bits.length === 2 ? 'A' : 'AB', {z: 14, c: MUTE, a: 'end', w: 600});
  }).join(''), 'The six gate symbols, AND, OR, NOT, NAND, NOR and XOR, each with its outputs for inputs 00, 01, 10 and 11: AND 0001, OR 0111, NAND 1110, NOR 1000, XOR 0110, and NOT turning 0 into 1 and 1 into 0');
})();

/* ═════════════ 10.3 ═════════════ */
const f103a = (() => {
  const part = (cx, G, c, n, name, sub) => arrow(cx, 89, cx, 143, c, {sw: 6}) + G(cx, 200, 1.2, {c, stub: 18}).svg + num(cx - 44, 280, n, 'dark', 13) + T(cx - 24, 286, name, {z: 17, w: 600}) + T(cx, 310, sub, {z: 14, c: MUTE, a: 'middle'});
  return fig(384, [
    T(40, 70, 'X =', {z: 26, w: 700, m: true}),
    tag(210, 62, '(A AND B)', 'yellow', {z: 22, w: 184, m: true}), tag(400, 62, 'OR', 'blue', {z: 22, w: 76, m: true}), tag(590, 62, '(NOT C)', 'purple', {z: 22, w: 160, m: true}),
    part(210, AND, 'yellow', 1, 'AND gate', 'inside a bracket: first'), part(400, OR, 'blue', 3, 'OR gate', 'last: joins the two results'), part(590, NOT, 'purple', 2, 'NOT gate', 'inside a bracket: first'),
    fact(360, 332, '3 gate names in the expression = 3 gates in the circuit', {z: 16, w: 480}),
  ].join(''), 'The expression X = (A AND B) OR (NOT C) split into three parts, each pointing to its gate: the bracket A AND B is an AND gate, the bracket NOT C is a NOT gate, and the OR between them is an OR gate drawn last');
})();
const f103b = (() => {
  const a = AND(270, 110, 1.3, {name: true, nz: 17}), n = NOT(270, 262, 1.3, {name: true, nz: 16}), o = OR(520, 186, 1.3, {name: true, nz: 17});
  return fig(396, [
    wire([[73, a.a[1]], a.a]), wire([[73, a.b[1]], a.b]), wire([[73, n.a[1]], n.a]),
    wire([a.out, [396, 110], [396, o.a[1]], o.a]), wire([n.out, [396, 262], [396, o.b[1]], o.b]), wire([o.out, [643, 186]]),
    a.svg, n.svg, o.svg,
    term(56, a.a[1], 'A', 'blue', 17), term(56, a.b[1], 'B', 'blue', 17), term(56, n.a[1], 'C', 'blue', 17), term(662, 186, 'X', 'green'),
    T(380, 98, 'P', {z: 19, w: 700, a: 'middle'}), T(380, 249, 'Q', {z: 19, w: 700, a: 'middle'}),
    num(270, 40, 1, 'dark', 14), num(270, 198, 2, 'dark', 14), num(520, 116, 3, 'dark', 14),
    fact(360, 342, 'X = (A AND B) OR (NOT C)', {m: true, z: 18}),
  ].join(''), 'Logic circuit for X = (A AND B) OR (NOT C): inputs A and B go into AND gate 1 with output P, input C goes into NOT gate 2 with output Q, and P and Q go into OR gate 3 which gives X');
})();
const f103c = (() => {
  const p = NOR(270, 108, 1.2, {name: true, nz: 16}), q = XOR(270, 264, 1.2, {name: true, nz: 16}), x = AND(520, 186, 1.2, {name: true, nz: 16});
  return fig(372, [
    wire([[75, p.a[1]], p.a]), wire([[75, 186], [124, 186], [124, p.b[1]], p.b]), wire([[124, 186], [124, q.a[1]], q.a]), dot(124, 186), wire([[75, q.b[1]], q.b]),
    wire([p.out, [406, 108], [406, x.a[1]], x.a]), wire([q.out, [406, 264], [406, x.b[1]], x.b]), wire([x.out, [643, 186]]),
    p.svg, q.svg, x.svg,
    term(56, p.a[1], 'A'), term(56, 186, 'B'), term(56, q.b[1], 'C'), term(662, 186, 'X', 'green'),
    T(420, 100, 'P', {z: 19, w: 700, a: 'middle'}), T(420, 284, 'Q', {z: 19, w: 700, a: 'middle'}),
    tag(270, 36, 'P = A NOR B', 'yellow', {z: 16, w: 170, m: true}), tag(270, 336, 'Q = B XOR C', 'yellow', {z: 16, w: 170, m: true}),
    tag(545, 318, 'X = (A NOR B) AND (B XOR C)', 'green', {z: 16, w: 300, m: true}),
  ].join(''), 'Logic circuit read from left to right: A and B go into a NOR gate, output P; B and C go into an XOR gate, output Q; P and Q go into an AND gate, so X = (A NOR B) AND (B XOR C)');
})();

/* ═════════════ 10.4 ═════════════ */
const f104a = (() => {
  const g = grid(200, 30, ['A', 'B', 'C'], R8, [130, 130, 130], {rh: 34, z: 20, hz: 19, mono: true, bold: (j, i, v) => v === '1', ink: (j, i, v) => v === '1' ? INK : MUTE, cell: (j, i, v) => v === '1' ? 'teal' : null, headFill: () => 'blue'});
  return fig(404, [g.svg,
    T(160, 52, 'denary', {z: 14, c: MUTE, a: 'middle'}), R8.map((_, j) => T(160, g.my(j) + 6, j, {z: 17, c: MUTE, a: 'middle', m: true})).join(''),
    TL(74, g.my(3) - 2, ['count up', 'in binary'], {z: 17, w: 600, a: 'middle'}),
    T(644, 54, '000', {z: 17, w: 700, a: 'middle', m: true}), arrow(644, 68, 644, 312, 'blue', {sw: 8}), T(644, 336, '111', {z: 17, w: 700, a: 'middle', m: true}),
    tag(g.cx(0), 368, 'four 0s, four 1s', 'teal', {z: 15, w: 118}), tag(g.cx(1), 368, 'in pairs', 'teal', {z: 15, w: 118}), tag(g.cx(2), 368, 'alternates', 'teal', {z: 15, w: 118}),
  ].join(''), 'The eight input rows for A, B and C from 000 to 111 with the 1s shaded: column A is four 0s then four 1s, column B changes in pairs and column C alternates 0, 1');
})();
const f104b = (() => {
  const rows = R8.map(([a, b, c]) => { const P = a & b, Q = 1 - c; return [a, b, c, String(P), String(Q), String(P | Q)]; });
  const g = grid(66, 92, ['A', 'B', 'C', 'P = A AND B', 'Q = NOT C', 'X = P OR Q'], rows, [56, 56, 56, 150, 130, 140],
    {rh: 32, z: 18, hz: 15, mono: true, hmono: true, cell: (j, i) => i === 3 || i === 4 ? 'yellow' : i === 5 ? 'green' : null, headFill: i => i < 3 ? 'blue' : i < 5 ? 'yellow' : 'green', bold: (j, i, v) => v === '1', ink: (j, i, v) => v === '1' ? INK : MUTE});
  return fig(402, [g.svg,
    T(g.cx(1), 76, 'inputs', {z: 16, w: 600, a: 'middle', c: C.blue[1]}),
    path(`M${g.lx(3) + 8} 52v-8H${g.lx(5) - 8}v8`, 'yellow', {fill: 'none', sw: 3}), T(g.lx(4), 36, 'working columns', {z: 16, w: 600, a: 'middle', c: C.yellow[1]}),
    step(g.cx(3), 70, 1), step(g.cx(4), 70, 2),
    T(g.cx(5), 36, 'final output', {z: 16, w: 600, a: 'middle', c: C.green[1]}), step(g.cx(5), 70, 3),
  ].join(''), 'Truth table for X = (A AND B) OR (NOT C) with two working columns, P = A AND B and Q = NOT C, filled in first, and the final column X = P OR Q filled in last');
})();
const f104c = (() => {
  const s = .85, p = XOR(148, 110, s, {c: 'yellow', name: true, nz: 14}), q = NOR(148, 270, s, {c: 'purple', name: true, nz: 14}), x = OR(312, 190, s, {c: 'green', name: true, nz: 14});
  const rows = R8.map(([a, b, c]) => { const P = a ^ b, Q = +!(+b | +c); return [a, b, c, String(P), String(Q), String(P | Q)]; });
  const cc = i => i === 3 ? 'yellow' : i === 4 ? 'purple' : i === 5 ? 'green' : null;
  const g = grid(428, 40, ['A', 'B', 'C', 'P', 'Q', 'X'], rows, [33, 33, 33, 58, 58, 57], {rh: 34, z: 17, hz: 17, mono: true, cell: (j, i) => cc(i), headFill: i => cc(i) || 'blue', bold: (j, i, v) => v === '1', ink: (j, i, v) => v === '1' ? INK : MUTE});
  return fig(384, [
    wire([[51, p.a[1]], p.a]), wire([[51, 190], [66, 190], [66, p.b[1]], p.b]), wire([[66, 190], [66, q.a[1]], q.a]), dot(66, 190), wire([[51, q.b[1]], q.b]),
    wire([p.out, [238, 110], [238, x.a[1]], x.a]), wire([q.out, [238, 270], [238, x.b[1]], x.b]), wire([x.out, [382, 190]]),
    p.svg, q.svg, x.svg,
    term(36, p.a[1], 'A', 'blue', 15), term(36, 190, 'B', 'blue', 15), term(36, q.b[1], 'C', 'blue', 15), term(396, 190, 'X', 'green', 15),
    tag(148, 48, 'P = A XOR B', 'yellow', {z: 15, w: 150, m: true}), tag(148, 332, 'Q = B NOR C', 'purple', {z: 15, w: 150, m: true}), tag(318, 128, 'X = P OR Q', 'green', {z: 15, w: 132, m: true}),
    g.svg,
  ].join(''), 'A circuit and its truth table: the XOR gate output P, the NOR gate output Q and the OR gate output X each have their own colour-matched column, giving X = 1, 0, 1, 1, 1, 1, 0, 0');
})();

/* ═════════════ 10.5 ═════════════ */
const f105a = (() => {
  const toggle = (cx, cy) => box(cx - 32, cy - 17, 64, 34, 'green', {r: 17}) + circle(cx + 15, cy, 12, 'green', {fill: '#fff'});
  const door = (cx, cy) => box(cx - 24, cy - 30, 48, 60, 'grey', {r: 3, fill: '#fff'}) + path(`M${cx - 24} ${cy - 30}L${cx + 6} ${cy - 23}V${cy + 37}L${cx - 24} ${cy + 30}Z`, 'teal') + `<circle cx="${cx - 1}" cy="${cy + 6}" r="3.2" fill="${C.teal[1]}"/>`;
  const sensor = (cx, cy) => path(`M${cx - 24} ${cy + 26}a24 24 0 0 1 48 0z`, 'grey') + `<circle cx="${cx}" cy="${cy + 14}" r="5" fill="${C.red[1]}"/>` + path(`M${cx - 15} ${cy - 8}a19 19 0 0 1 30 0M${cx - 27} ${cy - 18}a33 33 0 0 1 54 0`, 'blue', {fill: 'none', sw: 3.5});
  const card = (x, letter, title, icon, on, off) => box(x, 24, 206, 172, 'blue', {fill: '#fff', r: 14}) + term(x + 32, 54, letter, 'blue', 17) + T(x + 58, 60, title, {z: 17, w: 600}) + icon(x + 103, 108)
    + T(x + 103, 164, on, {z: 15, a: 'middle', w: 600}) + T(x + 103, 184, off, {z: 15, a: 'middle', c: MUTE}) + arrow(x + 103, 201, x + 103, 232, 'blue', {sw: 6});
  return fig(394, [
    card(20, 'S', 'System switch', toggle, '1 = switched on', '0 = switched off'),
    card(257, 'D', 'Door sensor', door, '1 = door open', '0 = door closed'),
    card(494, 'M', 'Motion sensor', sensor, '1 = movement', '0 = no movement'),
    box(20, 236, 680, 54, 'yellow'), T(360, 271, 'X = 1 if S = 1 and (D = 1 or M = 1)', {z: 21, w: 700, a: 'middle', m: true}),
    arrow(360, 294, 360, 328, 'green', {sw: 6}),
    tag(360, 352, 'X = 1: alarm sounds', 'green', {z: 17, w: 230}), bell(536, 352, 1, true),
  ].join(''), 'An alarm system with three inputs, each with what 1 and 0 mean: S the system switch, D the door sensor and M the motion sensor. The rule is written in short form as X = 1 if S = 1 and (D = 1 or M = 1)');
})();
const f105b = (() => {
  const ph = [['A and B', AND, 'A AND B'], ['A or B (or both)', OR, 'A OR B'], ['A is off / not A', NOT, 'NOT A'], ['not both A and B', NAND, 'A NAND B'], ['neither A nor B', NOR, 'A NOR B'], ['A or B, but not both', XOR, 'A XOR B']];
  return fig(404, ph.map(([p, G, e], k) => { const cx = 130 + (k % 3) * 230, y0 = 22 + Math.floor(k / 3) * 192;
    return tag(cx, y0 + 17, '“' + p + '”', 'yellow', {z: 16, w: 208}) + arrow(cx, y0 + 38, cx, y0 + 63, 'blue', {sw: 5}) + G(cx, y0 + 110, 1).svg + T(cx, y0 + 174, e, {z: 17, w: 700, a: 'middle', m: true});
  }).join(''), 'Six phrases from problem statements matched to their gates: and is AND, or (or both) is OR, off or not is NOT, not both is NAND, neither nor is NOR, and but not both is XOR');
})();
const f105c = (() => {
  const rows = R8.map(([s, d, m]) => [s, d, m, String(+s & (+d | +m))]);
  const g = grid(250, 44, ['S', 'D', 'M', 'X'], rows, [60, 60, 60, 70], {rh: 36, z: 19, mono: true, cell: (j, i, v) => j < 4 ? 'grey' : i === 3 && v === '1' ? 'green' : i === 0 ? 'yellow' : null, headFill: i => i === 3 ? 'green' : 'blue', bold: (j, i, v) => v === '1', ink: (j, i, v) => j < 4 && i ? MUTE : INK});
  const top = (g.ry(0) + g.ry(4)) / 2, bot = (g.ry(4) + g.b) / 2;
  return fig(392, [g.svg,
    path(`M240 ${g.ry(0) + 5}h-10V${g.ry(4) - 5}h10`, 'grey', {fill: 'none', sw: 3}), tag(120, top, 'S = 0: system off', 'grey', {z: 18, w: 200, sub: 'X = 0 in all four rows'}),
    path(`M240 ${g.ry(4) + 5}h-10V${g.b - 5}h10`, 'yellow', {fill: 'none', sw: 3}), tag(120, bot, 'S = 1: system on', 'yellow', {z: 18, w: 200, sub: 'X = 1 if D or M is 1'}),
    bell(614, top - 8, 1.3, false), T(614, top + 40, 'alarm silent', {z: 15, c: MUTE, a: 'middle'}),
    path(`M506 ${g.my(5)}h12V${g.my(7)}h-12`, 'green', {fill: 'none', sw: 3}), arrow(518, g.my(6), 550, g.my(6), 'green', {sw: 5}),
    bell(616, g.my(6) - 6, 1.3, true), T(616, g.my(6) + 44, 'alarm sounds', {z: 15, w: 600, c: C.green[1], a: 'middle'}),
  ].join(''), 'Truth table for the alarm with inputs S, D and M: the four rows where S = 0 all have X = 0, and in the four rows where S = 1 the output X is 1 whenever D or M is 1');
})();

export const FIGS = {
  '9.1': [
    {at: 0, title: 'Fields and records in the GAMES table', caption: 'A field is one column: one category of data, such as Price, for every game. A record is one row: all the data about one game.', svg: f91a},
    {at: 1, title: 'Counting fields and records', caption: 'Count the columns for fields (7) and the data rows for records (8). The row of field names at the top is never counted as a record.', svg: f91b},
    {at: 2, title: 'A data type for every field', caption: 'Each field has the data type that suits its values: text for GameID, Title and Genre, real for Price, integer for Stock, date/time for ReleaseDate and Boolean for Multiplayer.', svg: f91c},
  ],
  '9.2': [
    {at: 0, title: 'GameID is the primary key', caption: 'The primary key is the field that uniquely identifies each record. No two games share a GameID, and it is never left empty.', svg: f92a},
    {at: 1, title: 'Why the key must be unique', caption: 'Searching by name finds two students called Sam Lee, so the database cannot tell which is meant. Each StudentID belongs to only one record.', svg: f92b},
    {at: 2, title: 'Which field makes a good key?', caption: 'GameID is designed to be different for every record. Title is unique today but could repeat in future, and Genre already repeats, so neither can be the primary key.', svg: f92c},
  ],
  '9.3': [
    {at: 1, title: 'WHERE keeps only the records that match', caption: 'The condition Stock = 0 is checked for every record. Only Castle Quest has a Stock of 0, so one record is returned, and * displays all of its fields.', svg: f93a},
    {at: 2, title: 'ORDER BY sorts the results', caption: 'ORDER BY Price DESC lists the records from the largest price to the smallest. ASC, or leaving the word out, would sort from smallest to largest.', svg: f93b},
    {at: 3, title: 'Reading a query step by step', caption: 'Read FROM first (which table), then WHERE (tick the records that match), then ORDER BY (sort them), and SELECT last (show only the listed fields).', svg: f93c},
  ],
  '9.4': [
    {at: 1, title: 'Brackets change the result', caption: 'AND is worked out before OR. Without brackets the query means Racing, or (Sports and under 30), so Turbo Kart is included even though it costs 34.99.', svg: f94a},
    {at: 2, title: 'SUM adds up a field', caption: 'WHERE picks the three Adventure records, then SUM(Stock) adds their Stock values: 0 + 15 + 3 = 18. The output is a single value.', svg: sumCount(false)},
    {at: 3, title: 'COUNT counts the records', caption: 'COUNT(*) counts how many records meet the condition. Three records are Adventure games, so the output is 3: the number of games, not the number of copies.', svg: sumCount(true)},
  ],
  '10.1': [
    {at: 0, title: 'Every extra input doubles the rows', caption: 'A truth table needs a row for every combination of inputs: 2 rows for 1 input, 4 rows for 2 inputs and 8 rows for 3 inputs, listed by counting up in binary.', svg: f101a},
    {at: 1, title: 'The NOT gate', caption: 'A NOT gate has one input and its output is the opposite of the input. The small circle (bubble) on the tip of the triangle means invert.', svg: gateFig('NOT', NOT, TT('01 10'), 'X = NOT A', 'NOT gate symbol, a triangle with a small circle on its tip, with input A and output X, beside its truth table: A = 0 gives X = 1 and A = 1 gives X = 0')},
    {at: 2, title: 'The AND gate', caption: 'An AND gate has a flat back and a rounded front. Its output is 1 only when both inputs are 1.', svg: gateFig('AND', AND, TT('000 010 100 111'), 'X = A AND B', 'AND gate symbol, a D shape with a flat back and rounded front, with inputs A and B and output X, beside its truth table: X is 1 only for inputs 1 and 1')},
    {at: 3, title: 'The OR gate', caption: 'An OR gate has a curved back and a pointed front. Its output is 1 when at least one input is 1, and 0 only when both inputs are 0.', svg: gateFig('OR', OR, TT('000 011 101 111'), 'X = A OR B', 'OR gate symbol, with a curved back and pointed front, with inputs A and B and output X, beside its truth table: X is 0 only for inputs 0 and 0')},
  ],
  '10.2': [
    {at: 0, title: 'The NAND gate', caption: 'A NAND gate is the AND shape with a bubble on the output. Its output is 0 only when both inputs are 1: the opposite of AND.', svg: gateFig('NAND', NAND, TT('001 011 101 110'), 'X = A NAND B', 'NAND gate symbol, the AND D shape with a small circle on the output, with inputs A and B and output X, beside its truth table: X is 0 only for inputs 1 and 1')},
    {at: 1, title: 'The NOR gate', caption: 'A NOR gate is the OR shape with a bubble on the output. Its output is 1 only when both inputs are 0: the opposite of OR.', svg: gateFig('NOR', NOR, TT('001 010 100 110'), 'X = A NOR B', 'NOR gate symbol, the OR shape with a small circle on the output, with inputs A and B and output X, beside its truth table: X is 1 only for inputs 0 and 0')},
    {at: 2, title: 'The XOR gate', caption: 'An XOR gate is the OR shape with an extra curved line behind its back. Its output is 1 when exactly one input is 1, so when the inputs are different.', svg: gateFig('XOR', XOR, TT('000 011 101 110'), 'X = A XOR B', 'XOR gate symbol, the OR shape with an extra curved line at the back, with inputs A and B and output X, beside its truth table: X is 1 when the inputs are different')},
    {at: 3, title: 'All six gates and their outputs', caption: 'Each box shows the output X for that input. NAND is the opposite of AND above it, NOR is the opposite of OR above it, and XOR is 1 only when the inputs differ.', svg: f102d},
  ],
  '10.3': [
    {at: 0, title: 'One gate for each part of the expression', caption: 'Each bracket is one gate and is worked out first. The OR between the brackets is the last gate: it joins the two results to give X.', svg: f103a},
    {at: 1, title: 'From expression to circuit', caption: 'Inputs on the left, output on the right. Draw the gates for the brackets first (1 and 2), then feed their outputs P and Q into the final gate (3).', svg: f103b},
    {at: 2, title: 'From circuit to expression', caption: 'Label each gate output and write its expression, starting nearest the inputs. Then substitute P and Q into the final gate. The dot shows where input B splits to feed two gates.', svg: f103c},
  ],
  '10.4': [
    {at: 0, title: 'The eight input rows in order', caption: 'Count up in binary from 000 to 111. Column A is four 0s then four 1s, column B changes in pairs and column C alternates.', svg: f104a},
    {at: 1, title: 'Working columns', caption: 'Add a working column for the output of each gate, fill them in one at a time, then use them to work out X.', svg: f104b},
    {at: 2, title: 'Truth table from a circuit', caption: 'Each gate output is one column of the table. Fill in P and Q from the inputs first, then X = P OR Q from the P and Q columns.', svg: f104c},
  ],
  '10.5': [
    {at: 0, title: 'List the inputs, then write the rule', caption: 'For an alarm, write down what 1 and 0 mean for each input, then put the rule in short form using the input letters before choosing any gates.', svg: f105a},
    {at: 1, title: 'Key phrases and their gates', caption: 'Certain phrases map straight onto a gate. Plain "or" means OR; a question says "but not both" when it wants XOR.', svg: f105b},
    {at: 2, title: 'Half the table straight away', caption: 'The alarm can only sound when the system is switched on, so every row with S = 0 has X = 0. Only the four rows with S = 1 need working out.', svg: f105c},
  ],
};
