// "Picture it" diagrams for IGCSE CS lessons: one labelled SVG per lesson where a picture beats a paragraph.
// Plain SVG strings (no images, no scripts, no animation). Every colour is inline, so the drawings do not depend on page CSS.
// Each id inside a drawing is prefixed with its lesson id (cs1-1-…) so ids stay unique across the page.
const W = 720;
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));

export const DIAGRAMS = {};

/* ---------- palette ---------- */
const INK = '#10302a', MUTE = '#4f6a64', LEAD = '#5b756f';
const K = '#0b7d69', K2 = '#25b59b', KS = '#dcf3ee', KD = '#075446';
const AMB = '#d4930f', AMBS = '#fff4d6', RED = '#d9483b', REDS = '#fde8e6', BLU = '#3d6fd1', BLUS = '#e5edfb', PUR = '#7a52c7', PURS = '#efe8fb';
const GRY = '#eef2f1', EDGE = '#c3d2cd', SLATE = '#2c3b41', DARK = '#1b272c';
const SANS = 'Jost, system-ui, sans-serif', MONO = "'JetBrains Mono', ui-monospace, Consolas, monospace";
const f = n => Math.round(n * 10) / 10;

/* ---------- primitives ---------- */
function t(x, y, s, o = {}) {
  const {z = 15, w = 500, c = INK, a = 'start', m = false, raw = false, ls = 0, tr = ''} = o;
  return `<text x="${f(x)}" y="${f(y)}"${a === 'start' ? '' : ` text-anchor="${a}"`}${tr ? ` transform="${tr}"` : ''} style="font:${w} ${z}px ${m ? MONO : SANS};fill:${c}${m ? ';font-variant-ligatures:none' : ''}${ls ? `;letter-spacing:${ls}em` : ''}">${raw ? s : esc(s)}</text>`;
}
const note = (x, y, s, a = 'start', c = MUTE) => t(x, y, s, {z: 13, c, a});
const head = (x, y, s, a = 'start', c = K) => t(x, y, s.toUpperCase(), {z: 12.5, w: 700, c, a, ls: .08});
const mono = (x, y, s, o = {}) => t(x, y, s, {m: true, z: 14, ...o});
function R(x, y, w, h, fill, stroke = 'none', o = {}) {
  const {r = 8, sw = 1.5, dash = '', op = 1} = o;
  return `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${r}" fill="${fill}"${stroke === 'none' ? '' : ` stroke="${stroke}" stroke-width="${sw}"`}${dash ? ` stroke-dasharray="${dash}"` : ''}${op < 1 ? ` opacity="${op}"` : ''}/>`;
}
const Ln = (x1, y1, x2, y2, c = LEAD, w = 1.5, dash = '') => `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const Pa = (d, fill = 'none', stroke = 'none', w = 1.5, o = {}) => `<path d="${d}" fill="${fill}"${stroke === 'none' ? '' : ` stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`}${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}${o.op ? ` opacity="${o.op}"` : ''}/>`;
const Ci = (cx, cy, r, fill, stroke = 'none', w = 1.5) => `<circle cx="${f(cx)}" cy="${f(cy)}" r="${r}" fill="${fill}"${stroke === 'none' ? '' : ` stroke="${stroke}" stroke-width="${w}"`}/>`;
const G = (tr, body) => `<g transform="${tr}">${body}</g>`;
// arrowheads and arrows
function tip(x, y, ang, c = LEAD, s = 9) {
  const p = [[x, y], [x - s * Math.cos(ang - .42), y - s * Math.sin(ang - .42)], [x - s * Math.cos(ang + .42), y - s * Math.sin(ang + .42)]];
  return `<polygon points="${p.map(q => q.map(f).join(',')).join(' ')}" fill="${c}"/>`;
}
function Ar(x1, y1, x2, y2, c = LEAD, w = 2, o = {}) {
  const a = Math.atan2(y2 - y1, x2 - x1), s = o.s || 8 + w;
  return Ln(o.both ? x1 + s * .6 * Math.cos(a) : x1, o.both ? y1 + s * .6 * Math.sin(a) : y1, x2 - s * .6 * Math.cos(a), y2 - s * .6 * Math.sin(a), c, w, o.dash) + tip(x2, y2, a, c, s) + (o.both ? tip(x1, y1, a + Math.PI, c, s) : '');
}
// a path arrow: d ends at (x2, y2) travelling at angle ang
const ArP = (d, x2, y2, ang, c = LEAD, w = 2, o = {}) => Pa(d, 'none', c, w, o) + tip(x2, y2, ang, c, o.s || 8 + w);
// label with a leader line ending in a dot on the part
function lab(tx, ty, s, px, py, a = 'end', sub = '') {
  const lx = a === 'end' ? tx + 6 : a === 'start' ? tx - 6 : tx, ly = a === 'middle' ? (py > ty ? ty + 6 : ty - 18) : ty - 5;
  return Ln(lx, ly, px, py, LEAD, 1.2) + Ci(px, py, 2.5, LEAD) + t(tx, ty, s, {a}) + (sub ? note(tx, ty + 17, sub, a) : '');
}
const pill = (cx, y, w, s, o = {}) => R(cx - w / 2, y, w, 34, o.f || KS, o.s || K2, {r: 17}) + t(cx, y + 22, s, {a: 'middle', w: 600, c: o.c || KD, m: o.m, z: o.z || 15});
const ok = (x, y, r = 9) => Ci(x, y, r, K) + Pa(`M${f(x - r * .45)} ${f(y + r * .02)}l${f(r * .3)} ${f(r * .32)}l${f(r * .58)} ${f(-r * .62)}`, 'none', '#fff', 2);
const no = (x, y, r = 9) => Ci(x, y, r, RED) + Pa(`M${f(x - r * .36)} ${f(y - r * .36)}l${f(r * .72)} ${f(r * .72)}M${f(x + r * .36)} ${f(y - r * .36)}l${f(-r * .72)} ${f(r * .72)}`, 'none', '#fff', 2);
const num = (x, y, n, c = K) => Ci(x, y, 11, c) + t(x, y + 4.5, n, {z: 12.5, w: 700, c: '#fff', a: 'middle'});
// gradients
const lg = (id, c1, c2, vert = true) => `<linearGradient id="${id}" x1="0" y1="0" x2="${vert ? 0 : 1}" y2="${vert ? 1 : 0}"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>`;
const rg = (id, c1, c2, cx = .38, cy = .35) => `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r=".75"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></radialGradient>`;

/* ---------- code cards (dark editor) ---------- */
const KW = new Set('DECLARE CONSTANT INPUT OUTPUT IF THEN ELSE ENDIF CASE OF OTHERWISE ENDCASE FOR TO STEP NEXT WHILE DO ENDWHILE REPEAT UNTIL PROCEDURE ENDPROCEDURE FUNCTION RETURNS RETURN ENDFUNCTION CALL OPENFILE READFILE WRITEFILE CLOSEFILE READ WRITE AND OR NOT SELECT FROM WHERE ORDER BY ASC DESC SUM COUNT INTEGER REAL STRING CHAR BOOLEAN TRUE FALSE MOD DIV LENGTH SUBSTRING UCASE LCASE ROUND RANDOM'.split(' '));
function hl(line) {
  return line.replace(/("[^"]*"|'[^']*'|\b[A-Z]{2,}\b|\b\d+(?:\.\d+)?\b|←|[^"'A-Z0-9←]+|.)/g, tok => {
    const c = /^["']/.test(tok) ? '#ffd27a' : KW.has(tok) ? '#6fe3c8' : /^\d/.test(tok) ? '#f5a97f' : tok === '←' ? '#ffffff' : '#e4f1ed';
    return `<tspan fill="${c}">${esc(tok)}</tspan>`;
  });
}
const codeH = (n, o = {}) => (o.title ? 34 : 12) + n * (o.lh || 22) + 10;
function code(x, y, w, lines, o = {}) {
  const z = o.z || 13.5, lh = o.lh || 22, cw = z * .6, top = o.title ? 34 : 12, h = o.h || codeH(lines.length, o);
  let s = R(x, y, w, h, '#132a26', '#0b1c19', {r: 10});
  if (o.title) s += Ci(x + 15, y + 15, 4.5, '#ff6b5e') + Ci(x + 30, y + 15, 4.5, '#ffbd2e') + Ci(x + 45, y + 15, 4.5, '#28c840') + t(x + w / 2 + 18, y + 20, o.title, {z: 12.5, c: '#9fc4bb', a: 'middle', m: true}) + Ln(x + 1, y + 28, x + w - 1, y + 28, '#24423c', 1);
  lines.forEach((L, i) => {
    const ry = y + top + i * lh, base = ry + lh * .7, ind = L.match(/^ */)[0].length;
    const mk = o.mark && o.mark[i];
    if (mk) s += R(x + 4, ry + 1, w - 8, lh - 2, mk, 'none', {r: 4});
    if (o.nums !== false) s += t(x + 26, base, i + 1, {z: 12, c: '#6a8c85', a: 'end', m: true});
    s += `<text x="${f(x + (o.nums === false ? 14 : 36) + ind * cw)}" y="${f(base)}" style="font:500 ${z}px ${MONO};font-variant-ligatures:none">${hl(L.trimStart())}</text>`;
  });
  return s;
}

/* ---------- tables ---------- */
// cols: column widths; rows[0] is the header. o.cell(r, c) may return {f, c, w, m} to override a cell.
function table(x, y, cols, rh, rows, o = {}) {
  let s = '', cx = x;
  const xs = cols.map(w => (cx += w) - w), tw = cols.reduce((a, b) => a + b, 0);
  rows.forEach((row, r) => row.forEach((v, c) => {
    const d = (o.cell && o.cell(r, c)) || {};
    const fill = d.f || (r === 0 ? (o.hf || K) : r % 2 ? '#ffffff' : '#f4f8f7');
    s += R(xs[c], y + r * rh, cols[c], rh, fill, '#d3e0dc', {r: 0, sw: 1});
    const tx = o.left && o.left.includes(c) ? xs[c] + 10 : xs[c] + cols[c] / 2;
    s += t(tx, y + r * rh + rh / 2 + 5, v, {a: o.left && o.left.includes(c) ? 'start' : 'middle', z: d.z || (r === 0 ? 13.5 : o.z || 14), w: d.w || (r === 0 ? 700 : 500), c: d.c || (r === 0 ? (o.hc || '#fff') : INK), m: d.m !== undefined ? d.m : (r > 0 && o.mono)});
  }));
  return s + R(x, y, tw, rows.length * rh, 'none', '#b9cbc5', {r: 4, sw: 1.5});
}

/* ---------- small drawings of real things (no ids inside) ---------- */
function laptop(x, y, w = 100, scr = '#d9f2ec') {
  const h = w * .62;
  return R(x, y, w, h, SLATE, DARK, {r: 6}) + R(x + 6, y + 6, w - 12, h - 12, scr, 'none', {r: 2})
    + Pa(`M${x - 12} ${y + h + 1}h${w + 24}l-7 9h${-(w + 10)}z`, '#c3ceca', '#8a9a95', 1.2) + R(x + w / 2 - 14, y + h + 1, 28, 3, '#8a9a95', 'none', {r: 1.5});
}
function monitor(x, y, w, h, scr = '#d9f2ec') {
  return R(x, y, w, h, SLATE, DARK, {r: 7}) + R(x + 6, y + 6, w - 12, h - 14, scr, 'none', {r: 2})
    + Pa(`M${x + w / 2 - 9} ${y + h}h18l5 14h-28z`, '#9aa9a4') + R(x + w / 2 - 26, y + h + 13, 52, 6, '#8a9a95', 'none', {r: 3});
}
function phone(x, y, w = 34, h = 62, scr = '#d9f2ec') {
  return R(x, y, w, h, SLATE, DARK, {r: 7}) + R(x + 4, y + 8, w - 8, h - 16, scr, 'none', {r: 2}) + R(x + w / 2 - 6, y + 3, 12, 2.5, '#5d6d72', 'none', {r: 1});
}
function server(x, y, w = 64, h = 96) {
  let s = R(x, y, w, h, '#3a4a50', DARK, {r: 6});
  const n = Math.floor((h - 8) / 22);
  for (let i = 0; i < n; i++) {
    const yy = y + 6 + i * 22;
    s += R(x + 5, yy, w - 10, 18, '#25343a', 'none', {r: 3}) + Ci(x + 13, yy + 9, 2.5, '#3ee08f') + Ci(x + 21, yy + 9, 2.5, i % 2 ? '#f5c451' : '#3ee08f');
    for (let k = 0; k < 4; k++) s += Ln(x + w - 30 + k * 6, yy + 5, x + w - 30 + k * 6, yy + 13, '#56686e', 1.5);
  }
  return s;
}
function router(cx, cy, w = 96) {
  const x = cx - w / 2, y = cy - 14;
  let s = Ln(x + 16, y + 2, x + 8, y - 26, '#56676d', 3) + Ln(x + w - 16, y + 2, x + w - 8, y - 26, '#56676d', 3) + Ci(x + 8, y - 26, 3.5, '#56676d') + Ci(x + w - 8, y - 26, 3.5, '#56676d');
  s += R(x, y, w, 28, SLATE, DARK, {r: 8}) + R(x + 3, y + 3, w - 6, 8, '#3d4f56', 'none', {r: 4});
  for (let i = 0; i < 5; i++) s += Ci(x + 20 + i * 11, y + 19, 2.6, i < 4 ? '#3ee08f' : '#f5c451');
  return s;
}
function cloud(cx, cy, s = 1, fill = '#eef7f5', stroke = '#9fb9b2') {
  const d = 'M-52 22 C-74 22 -76 -6 -54 -8 C-56 -30 -26 -38 -14 -22 C-6 -44 30 -42 32 -16 C52 -22 66 0 52 12 C60 20 52 24 44 22 Z';
  return G(`translate(${cx} ${cy}) scale(${s})`, Pa(d, fill, stroke, 1.8 / s));
}
function padlock(x, y, s = 1, col = K, open = false) {
  return G(`translate(${x} ${y}) scale(${s})`, Pa(open ? 'M5 0 v-8 a7 7 0 0 1 14 0 v-2' : 'M5 0 v-7 a7 7 0 0 1 14 0 v7', 'none', '#6e7f7a', 3.2)
    + R(0, 0, 24, 19, col, 'none', {r: 3.5}) + Ci(12, 8, 2.6, '#fff') + R(11, 9, 2, 6, '#fff', 'none', {r: 1}));
}
function key(x, y, col = AMB, s = 1, ang = 0) {
  return G(`translate(${x} ${y}) rotate(${ang}) scale(${s})`, Pa('M8 -3 h30 v6 h-4 v6 h-5 v-6 h-4 v5 h-5 v-5 h-12 z', col, 'rgba(0,0,0,.25)', 1) + Ci(0, 0, 10, col, 'rgba(0,0,0,.25)', 1) + Ci(-2, 0, 3.6, '#fff'));
}
function doc(x, y, w, h, fill = '#fff', stroke = '#9fb3ad') {
  return Pa(`M${x} ${y + 4}q0 -4 4 -4h${w - 18}l14 14v${h - 18}q0 4 -4 4h${-(w - 4)}q-4 0 -4 -4z`, fill, stroke, 1.5) + Pa(`M${x + w - 14} ${y}v10q0 4 4 4h10`, '#e3ebe8', stroke, 1.5);
}
function person(cx, cy, col = '#7e9690', s = 1) {
  return G(`translate(${cx} ${cy}) scale(${s})`, Ci(0, -14, 10, col) + Pa('M-18 20 q0 -22 18 -22 q18 0 18 22 z', col));
}
function gear(cx, cy, r, n = 8, col = K2, hole = '#fff') {
  let d = '';
  for (let i = 0; i < n * 2; i++) {
    const a0 = i * Math.PI / n, a1 = (i + 1) * Math.PI / n, rr = i % 2 ? r * .78 : r;
    d += `${i ? 'L' : 'M'}${f(cx + rr * Math.cos(a0 + .06))} ${f(cy + rr * Math.sin(a0 + .06))}L${f(cx + rr * Math.cos(a1 - .06))} ${f(cy + rr * Math.sin(a1 - .06))}`;
  }
  return Pa(d + 'Z', col, 'rgba(0,0,0,.2)', 1) + Ci(cx, cy, r * .32, hole);
}
function cylinder(x, y, w, h, fill = KS, stroke = K) {
  const ry = w * .16;
  return Pa(`M${x} ${y + ry}v${h - 2 * ry}a${w / 2} ${ry} 0 0 0 ${w} 0v${-(h - 2 * ry)}`, fill, stroke, 1.8)
    + `<ellipse cx="${x + w / 2}" cy="${y + ry}" rx="${w / 2}" ry="${ry}" fill="#fff" stroke="${stroke}" stroke-width="1.8"/>`
    + Pa(`M${x} ${y + h * .42}a${w / 2} ${ry} 0 0 0 ${w} 0`, 'none', stroke, 1.2, {op: .5});
}
function chip(x, y, w, h, label = '', pins = 6) {
  let s = '';
  for (let i = 0; i < pins; i++) {
    const px = x + (i + .5) * w / pins - 3, py = y + (i + .5) * h / pins - 3;
    s += R(px, y - 7, 6, 8, '#b8c2bf', 'none', {r: 1}) + R(px, y + h - 1, 6, 8, '#b8c2bf', 'none', {r: 1}) + R(x - 7, py, 8, 6, '#b8c2bf', 'none', {r: 1}) + R(x + w - 1, py, 8, 6, '#b8c2bf', 'none', {r: 1});
  }
  return s + R(x, y, w, h, '#26343a', DARK, {r: 6}) + R(x + 8, y + 8, w - 16, h - 16, 'none', '#3d5157', {r: 4}) + Ci(x + 14, y + 14, 3, '#55686e') + (label ? t(x + w / 2, y + h / 2 + 6, label, {a: 'middle', w: 700, z: 17, c: '#e6f2ef', m: true}) : '');
}
function envelope(x, y, w, h, n, col = K) {
  return R(x, y, w, h, '#fff', col, {r: 3, sw: 1.6}) + Pa(`M${x + 1} ${y + 1}l${w / 2 - 1} ${h * .55}l${w / 2 - 1} ${-h * .55}`, 'none', col, 1.3) + (n !== undefined ? Ci(x + w, y, 8.5, col) + t(x + w, y + 4.3, n, {z: 11.5, w: 700, c: '#fff', a: 'middle'}) : '');
}

/* ---------- registry ---------- */
function add(id, title, caption, h, label, draw) {
  const p = 'cs' + id.replace(/\./g, '-') + '-';
  const out = draw(p), [defs, body] = Array.isArray(out) ? out : ['', out];
  DIAGRAMS[id] = {title, caption, svg: `<svg class="dg dg2" viewBox="0 0 ${W} ${h}" role="img" aria-label="${esc(label)}">${defs ? `<defs>${defs}</defs>` : ''}<g font-family="Jost, system-ui, sans-serif">${body}</g></svg>`};
}

/* ======================= Paper 1 ======================= */

add('1.1', 'Binary place values', 'Each bit is worth double the one to its right: add the place values where there is a 1. Each group of four bits (a nibble) is one hex digit. In two’s complement the left-most bit is worth −128, so the same byte means −75.', 310,
  'The byte 10110101 under place values 128 to 1, adding to 181, split into nibbles B and 5, with its two’s complement value −75', p => {
    const v = [128, 64, 32, 16, 8, 4, 2, 1], b = [1, 0, 1, 1, 0, 1, 0, 1], sup = '⁷⁶⁵⁴³²¹⁰';
    let s = '';
    v.forEach((n, i) => {
      const x = 24 + i * 66, cx = x + 30;
      s += t(cx, 34, '2' + sup[i], {z: 12.5, c: MUTE, a: 'middle'}) + mono(cx, 58, n, {z: 16, w: 700, a: 'middle', c: i === 0 ? PUR : INK});
      s += R(x, 70, 60, 64, `url(#${p}${b[i] ? 'on' : 'off'})`, b[i] ? KD : EDGE, {r: 10, sw: 1.5}) + mono(cx, 114, b[i], {z: 30, w: 700, a: 'middle', c: b[i] ? '#fff' : '#9aaba6'});
    });
    s += note(24, 154, 'in two’s complement this bit is worth −128', 'start', PUR);
    s += mono(285, 182, '128 + 32 + 16 + 4 + 1 = 181', {z: 16, w: 600, a: 'middle'});
    const brace = x => Pa(`M${x} 196q0 10 10 10h109q10 0 10 10q0 -10 10 -10h109q10 0 10 -10`, 'none', LEAD, 1.5);
    s += brace(24) + brace(288) + mono(153, 240, '1011 = 11 → B', {a: 'middle', z: 15}) + mono(417, 240, '0101 = 5 → 5', {a: 'middle', z: 15});
    s += R(572, 52, 132, 198, '#f4f8f7', EDGE, {r: 12});
    s += head(638, 76, 'Denary', 'middle', MUTE) + t(638, 106, '181', {z: 28, w: 700, a: 'middle'}) + Ln(588, 120, 688, 120, '#d3e0dc', 1)
      + head(638, 142, 'Hex', 'middle', MUTE) + mono(638, 172, 'B5', {z: 28, w: 700, a: 'middle', c: K}) + Ln(588, 186, 688, 186, '#d3e0dc', 1)
      + head(638, 208, 'Two’s comp.', 'middle', MUTE) + t(638, 238, '−75', {z: 26, w: 700, a: 'middle', c: PUR});
    s += pill(285, 262, 360, '10110101₂ = 181₁₀ = B5₁₆');
    return [lg(p + 'on', '#2fc3a6', '#0b7d69') + lg(p + 'off', '#ffffff', '#e4ece9'), s];
  });

add('1.2', 'Sampling sound, storing pixels', 'Sound is sampled: its amplitude is measured at regular intervals and each sample is stored as a binary number. An image is a grid of pixels, each stored as a binary colour code. Higher sample rate, sample resolution, image resolution or colour depth gives better quality and a bigger file.', 330,
  'A sound wave sampled at regular intervals into 3-bit levels, and a monitor showing a 12 by 8 pixel letter A in four colours with their 2-bit codes', p => {
    let s = head(24, 26, 'Sound: sampling');
    const yW = x => 144 - 74 * Math.sin((x - 60) / 34) * (.78 + .22 * Math.cos((x - 60) / 80));
    for (let k = 0; k < 8; k++) { const y = 60 + k * 24; s += Ln(60, y, 392, y, '#e3ebe8', 1) + mono(54, y + 4, (7 - k).toString(2).padStart(3, '0'), {z: 12, c: MUTE, a: 'end'}); }
    s += Ln(60, 50, 60, 240, '#8a9a95', 1.5) + Ar(60, 240, 398, 240, '#8a9a95', 1.5) + note(398, 260, 'time', 'end') + note(66, 46, 'amplitude');
    let d = '';
    for (let x = 60; x <= 392; x += 3) d += `${x === 60 ? 'M' : 'L'}${x} ${f(yW(x))}`;
    s += Pa(d, 'none', '#a9b9b4', 2.5);
    let st = '', dots = '';
    for (let j = 0; j < 12; j++) {
      const x = 72 + j * 28, lv = Math.max(0, Math.min(7, Math.round((228 - yW(x)) / 24))), yq = 228 - lv * 24;
      st += `${j ? 'H' + x + 'V' : 'M' + x + ' '}${yq}`;
      dots += Ln(x, 240, x, yq, K2, 1.2, '3 3') + Ci(x, yq, 4.2, K, '#fff', 1.5);
      if (j === 11) st += `H${x + 14}`;
    }
    s += Pa(st, 'none', K, 2.5) + dots;
    s += Pa('M156 250v6h28v-6', 'none', LEAD, 1.2) + note(170, 274, 'sample interval', 'middle');
    s += Ln(24, 298, 44, 298, '#a9b9b4', 3) + note(50, 302, 'analogue sound wave') + Ln(200, 298, 220, 298, K, 3) + note(226, 302, 'stored samples');
    s += note(24, 322, 'more samples per second, more bits per sample → closer match');
    // monitor with a pixel letter
    s += head(432, 26, 'Images: pixels');
    const pal = ['#f4fbf9', '#bfe9df', '#25b59b', '#0b5e50'], codes = ['00', '01', '10', '11'];
    const art = ['000013310000', '000132231000', '001320023100', '003200002300', '013333333310', '032000000230', '130000000031', '320000000023'];
    s += R(432, 40, 268, 186, SLATE, DARK, {r: 10}) + R(442, 50, 248, 166, '#0e1a1d', 'none', {r: 3});
    art.forEach((row, r) => [...row].forEach((v, c) => { s += `<rect x="${452 + c * 19}" y="${56 + r * 19}" width="19" height="19" fill="${pal[v]}" stroke="#0e1a1d" stroke-width=".8"/>`; }));
    s += Pa('M556 226h20l6 18h-32z', '#8a9a95') + R(526, 242, 80, 8, '#7b8b86', 'none', {r: 4}) + note(616, 248, '12 × 8 pixels');
    codes.forEach((c, i) => { const x = 436 + i * 66; s += R(x, 266, 22, 22, pal[i], '#7b8b86', {r: 4, sw: 1}) + mono(x + 28, 282, c, {z: 14, w: 600}); });
    s += note(436, 316, 'colour depth 2 bits → 2² = 4 colours');
    return s;
  });

add('1.3', 'Making files smaller', 'File size in bits = width × height × colour depth (images) or sample rate × resolution × seconds (sound). Run-length encoding is lossless: it stores each run as a count and a value, so the file rebuilds exactly. Lossy compression removes detail permanently to make a much smaller file.', 320,
  'Run-length encoding of a row of 16 pixels into 4 count-colour pairs, a block showing width times height times colour depth, and an image before and after lossy compression', p => {
    const C = {W: '#f4fbf9', T: '#25b59b', D: '#0b5e50'}, runs = [[5, 'W'], [3, 'T'], [6, 'D'], [2, 'W']];
    let s = head(24, 28, 'Run-length encoding (lossless)'), i = 0;
    runs.forEach(([n, c]) => {
      const x0 = 24 + i * 22;
      for (let k = 0; k < n; k++, i++) s += `<rect x="${24 + i * 22}" y="44" width="22" height="22" fill="${C[c]}" stroke="#8fa49e" stroke-width=".8"/>`;
      const x1 = 24 + i * 22, m = (x0 + x1) / 2;
      s += Pa(`M${x0 + 2} 72q0 6 6 6H${m - 5}q5 0 5 6q0 -6 5 -6H${x1 - 8}q6 0 6 -6`, 'none', LEAD, 1.3) + mono(m, 102, n, {z: 15, w: 700, a: 'middle'});
    });
    s += note(24, 126, '16 pixel values');
    s += Ar(394, 55, 444, 55, K, 2.5);
    runs.forEach(([n, c], j) => { const x = 452 + j * 62; s += R(x, 39, 58, 32, '#fff', EDGE, {r: 7}) + mono(x + 15, 61, n, {z: 16, w: 700, a: 'middle'}) + R(x + 30, 46, 18, 18, C[c], '#7b8b86', {r: 3, sw: 1}); });
    s += note(452, 98, '4 pairs = 8 values instead of 16') + note(452, 118, 'decodes to exactly the same row');
    // file size block
    s += head(24, 168, 'Image file size');
    for (let k = 2; k >= 0; k--) {
      const x = 90 + k * 14, y = 202 - k * 10;
      s += R(x, y, 132, 88, k ? (k === 2 ? '#bfe2d9' : '#d6efe8') : '#fff', K, {r: 2, sw: 1.3});
    }
    for (let c = 1; c < 6; c++) s += Ln(90 + c * 22, 202, 90 + c * 22, 290, '#b7d3cb', 1);
    for (let r = 1; r < 4; r++) s += Ln(90, 202 + r * 22, 222, 202 + r * 22, '#b7d3cb', 1);
    s += note(156, 308, 'width 6 pixels', 'middle') + note(82, 250, 'height 4', 'end');
    s += lab(252, 178, 'colour depth 3 bits', 240, 186, 'start');
    s += mono(252, 226, 'size = 6 × 4 × 3', {z: 14}) + mono(294, 248, '= 72 bits = 9 bytes', {z: 14}) + note(252, 276, 'sound: rate × resolution × time');
    // lossy
    s += head(488, 168, 'Lossy compression');
    const lerp = (a, b, q) => '#' + [0, 2, 4].map(o => Math.round(parseInt(a.substr(o + 1, 2), 16) * (1 - q) + parseInt(b.substr(o + 1, 2), 16) * q).toString(16).padStart(2, '0')).join('');
    const val = (r, c) => Math.min(1, Math.max(0, (r * .12 + Math.abs(c - 2) * .09 + ((r * 7 + c * 13) % 5) * .06)));
    for (let r = 0; r < 6; r++) for (let c = 0; c < 6; c++) {
      s += `<rect x="${488 + c * 15}" y="${184 + r * 15}" width="15" height="15" fill="${lerp('#f6d58e', '#1f6f86', val(r, c))}"/>`;
      if (r % 2 === 0 && c % 2 === 0) { const q = (val(r, c) + val(r + 1, c) + val(r, c + 1) + val(r + 1, c + 1)) / 4; s += `<rect x="${608 + c * 15}" y="${184 + r * 15}" width="30" height="30" fill="${lerp('#f6d58e', '#1f6f86', Math.round(q * 3) / 3)}"/>`; }
    }
    s += R(488, 184, 90, 90, 'none', '#7b8b86', {r: 0, sw: 1}) + R(608, 184, 90, 90, 'none', '#7b8b86', {r: 0, sw: 1}) + Ar(582, 229, 604, 229, K, 2);
    s += note(533, 292, 'original', 'middle') + note(653, 292, 'lossy (JPEG)', 'middle') + note(653, 310, 'detail lost for good', 'middle');
    return s;
  });

add('2.1', 'Inside a packet, and packet switching', 'Data is split into packets. The header holds the destination and source IP addresses and the packet number; the payload holds the data; the trailer marks the end and holds an error check. Each router sends each packet on the best route at that moment, so packets may arrive out of order and are reassembled using the packet numbers.', 350,
  'A packet made of header, payload and trailer, and a network where four numbered packets take different routes through routers and are put back in order', p => {
    let s = head(24, 24, 'One packet');
    s += R(24, 34, 316, 70, KS, K, {r: 10}) + R(560, 34, 136, 70, AMBS, AMB, {r: 10}) + R(330, 34, 236, 70, '#fff', 'none', {r: 0}) + Ln(330, 34.75, 566, 34.75, EDGE, 1.5) + Ln(330, 103.25, 566, 103.25, EDGE, 1.5) + Ln(330, 34, 330, 104, K, 1.5) + Ln(566, 34, 566, 104, AMB, 1.5);
    s += t(40, 57, 'Header', {w: 700, c: KD}) + mono(40, 78, 'to 203.0.113.9 · from 192.168.1.24', {z: 12.5}) + mono(40, 96, 'packet 3 of 5', {z: 12.5});
    s += t(346, 57, 'Payload', {w: 700}) + note(346, 77, 'a slice of the actual data') + mono(346, 96, '01001000 01101001 …', {z: 12.5, c: MUTE});
    s += t(578, 57, 'Trailer', {w: 700, c: '#8a5a00'}) + note(578, 77, 'end of packet') + note(578, 95, 'error check');
    s += head(24, 146, 'Packet switching');
    const N = {S: [76, 252], R1: [210, 190], R2: [210, 300], R3: [370, 176], R4: [370, 270], R5: [512, 226], D: [640, 232]};
    const links = [['S', 'R1'], ['S', 'R2'], ['R1', 'R3'], ['R1', 'R4'], ['R2', 'R4'], ['R3', 'R5'], ['R4', 'R5'], ['R5', 'D']];
    links.forEach(([a, b]) => { s += Ln(...N[a], ...N[b], '#c9d6d2', 3); });
    s += laptop(30, 222, 92) + monitor(598, 196, 86, 62);
    ['R1', 'R2', 'R3', 'R4', 'R5'].forEach(r => { s += router(N[r][0], N[r][1] + 4, 64); });
    const at = (a, b, q) => [N[a][0] + (N[b][0] - N[a][0]) * q - 13, N[a][1] + (N[b][1] - N[a][1]) * q - 9];
    [[at('R1', 'R3', .5), 1, K], [at('S', 'R2', .55), 2, BLU], [at('R4', 'R5', .5), 3, PUR], [at('R3', 'R5', .42), 4, AMB]].forEach(([[x, y], n, c]) => { s += envelope(x, y, 26, 18, n, c); });
    s += note(76, 316, 'sender', 'middle') + note(640, 290, 'receiver', 'middle');
    s += note(512, 330, 'arrived', 'end') + [2, 1, 4, 3].map((n, i) => R(520 + i * 22, 316, 18, 20, '#fff', EDGE, {r: 4}) + mono(529 + i * 22, 331, n, {z: 12.5, a: 'middle', w: 700})).join('')
      + Ar(612, 326, 626, 326, K, 1.5) + [1, 2, 3, 4].map((n, i) => R(630 + i * 17, 316, 15, 20, KS, K, {r: 4, sw: 1}) + mono(637.5 + i * 17, 331, n, {z: 12.5, a: 'middle', w: 700, c: KD})).join('');
    s += note(296, 336, 'each router reads the destination IP', 'middle');
    return s;
  });

add('2.2', 'Parity blocks and ARQ', 'With even parity every byte, and every column of a parity block, must have an even number of 1s. One flipped bit makes one row and one column odd: the wrong bit is where they cross, so it can be corrected. ARQ uses acknowledgements and a timeout: if no positive acknowledgement arrives in time, the data is sent again.', 330,
  'A parity block of four bytes and a parity byte with one flipped bit found where the odd row and odd column cross, beside an ARQ timeline where lost data is resent after a timeout', p => {
    const rows = ['01011001', '10110111', '11100110', '10011100', '10010000'], names = ['byte 1', 'byte 2', 'byte 3', 'byte 4', 'parity byte'];
    let s = head(24, 24, 'Parity block · even parity');
    ['P', 1, 2, 3, 4, 5, 6, 7].forEach((h, c) => { s += t(127 + c * 34, 52, h, {z: 12.5, w: 700, c: c ? MUTE : '#8a5a00', a: 'middle'}); });
    rows.forEach((r, i) => {
      s += t(100, 82 + i * 34, names[i], {z: 13.5, c: i === 4 ? '#8a5a00' : INK, a: 'end'});
      [...r].forEach((b, c) => {
        const bad = i === 2 && c === 5;
        s += R(110 + c * 34, 60 + i * 34, 34, 34, bad ? REDS : (c === 0 || i === 4) ? AMBS : '#fff', bad ? RED : '#d3e0dc', {r: 0, sw: bad ? 2 : 1}) + mono(127 + c * 34, 83 + i * 34, b, {z: 16, w: 700, a: 'middle', c: bad ? RED : INK});
      });
      const odd = [...r].filter(x => x === '1').length % 2;
      s += odd ? no(400, 77 + i * 34) : ok(400, 77 + i * 34);
    });
    for (let c = 0; c < 8; c++) { const odd = rows.reduce((a, r) => a + +r[c], 0) % 2; s += odd ? no(127 + c * 34, 250, 8) : ok(127 + c * 34, 250, 8); }
    s += R(106, 124, 280, 40, 'none', RED, {r: 6, dash: '5 4', sw: 1.5}) + R(276, 56, 36, 180, 'none', RED, {r: 6, dash: '5 4', sw: 1.5});
    s += note(110, 284, 'row 3 and column 5 have an odd number of 1s:') + note(110, 302, 'the flipped bit is where they cross');
    // ARQ
    s += head(446, 24, 'Automatic repeat query');
    s += R(444, 38, 72, 26, '#fff', EDGE, {r: 6}) + t(480, 56, 'Sender', {z: 13.5, w: 600, a: 'middle'}) + R(624, 38, 72, 26, '#fff', EDGE, {r: 6}) + t(660, 56, 'Receiver', {z: 13.5, w: 600, a: 'middle'});
    s += Ln(480, 64, 480, 318, '#b9cbc5', 2, '4 4') + Ln(660, 64, 660, 318, '#b9cbc5', 2, '4 4');
    s += Ar(480, 82, 660, 104, BLU, 2) + t(570, 84, 'data 1', {z: 13, w: 600, c: BLU, a: 'middle'});
    s += Ar(660, 116, 480, 138, K, 2) + t(570, 118, 'ACK', {z: 13, w: 600, c: K, a: 'middle'});
    s += Ln(480, 156, 566, 167, BLU, 2) + no(574, 168, 8) + t(522, 152, 'data 2', {z: 13, w: 600, c: BLU, a: 'middle'}) + note(592, 172, 'lost');
    s += Pa('M474 158h-8v76h8', 'none', AMB, 2) + Ci(452, 196, 10, '#fff', AMB, 2) + Ln(452, 196, 452, 190, AMB, 1.8) + Ln(452, 196, 457, 196, AMB, 1.8) + note(438, 200, 'timeout', 'end', '#8a5a00');
    s += Ar(480, 240, 660, 262, BLU, 2) + t(570, 242, 'data 2 again', {z: 13, w: 600, c: BLU, a: 'middle'});
    s += Ar(660, 274, 480, 296, K, 2) + t(570, 276, 'ACK', {z: 13, w: 600, c: K, a: 'middle'});
    return s;
  });

add('2.3', 'Symmetric and asymmetric encryption', 'Encryption turns plaintext into ciphertext that is meaningless if intercepted. Symmetric encryption uses the same secret key to encrypt and decrypt, so the key itself must be shared safely. Asymmetric encryption uses a key pair: data encrypted with the receiver’s public key can only be decrypted with the receiver’s private key.', 356,
  'Two rows: plaintext encrypted and decrypted with the same secret key, and plaintext encrypted with the receiver’s public key and decrypted with their private key', p => {
    let s = '';
    const lane = (y0, title, k1, k2, c1, c2, kl1, kl2, foot) => {
      const cy = y0 + 62;
      let g = head(24, y0, title);
      const page = (x, txt, c, lock) => doc(x, cy - 44, 78, 88) + [0, 1, 2].map(i => Ln(x + 12, cy + 12 + i * 10, x + 66 - (i === 2 ? 20 : 0), cy + 12 + i * 10, '#d3e0dc', 3)).join('') + mono(x + 39, cy - 6, txt, {z: 14.5, w: 700, a: 'middle', c}) + (lock ? padlock(x + 56, cy + 22, .9, AMB) : '');
      g += page(24, 'HELLO', INK) + note(63, cy + 62, 'plaintext', 'middle');
      g += Ar(112, cy, 318, cy, c1, 2.5) + key(198, cy - 22, k1, 1.05) + t(215, cy + 24, 'encrypt', {z: 13, w: 600, a: 'middle', c: MUTE}) + t(215, cy - 38, kl1, {z: 13.5, w: 600, a: 'middle', c: c1});
      g += page(321, 'Wk#9q', RED, true) + note(360, cy + 62, 'ciphertext', 'middle');
      g += Ar(408, cy, 612, cy, c2, 2.5) + key(492, cy - 22, k2, 1.05) + t(510, cy + 24, 'decrypt', {z: 13, w: 600, a: 'middle', c: MUTE}) + t(510, cy - 38, kl2, {z: 13.5, w: 600, a: 'middle', c: c2});
      g += page(618, 'HELLO', INK) + note(657, cy + 62, 'plaintext', 'middle');
      return g + note(24, cy + 84, foot);
    };
    s += lane(22, 'Symmetric · one shared secret key', AMB, AMB, '#a26f00', '#a26f00', 'secret key', 'same secret key', 'Problem: the secret key itself has to reach the receiver safely.');
    s += lane(198, 'Asymmetric · a public and private key pair', K2, PUR, K, PUR, 'receiver’s public key', 'receiver’s private key', 'Anyone can encrypt with the public key; only the private key can decrypt.');
    return s;
  });

add('3.1', 'Von Neumann architecture', 'Instructions and data are stored together in memory. In the fetch stage the address in the PC goes to the MAR and along the address bus; the instruction at that address comes back on the data bus to the MDR and is copied to the CIR, and the PC goes up by 1. The CU decodes it and the ALU executes it.', 360,
  'A CPU chip containing the control unit, ALU and the registers PC, MAR, MDR, CIR and ACC, joined to RAM by the address, data and control buses', p => {
    let s = '';
    for (let y = 48; y <= 322; y += 22) s += R(14, y, 10, 6, '#b8c2bf', 'none', {r: 1});
    for (let x = 48; x <= 360; x += 24) s += R(x, 20, 6, 10, '#b8c2bf', 'none', {r: 1}) + R(x, 340, 6, 10, '#b8c2bf', 'none', {r: 1});
    s += R(24, 30, 362, 310, `url(#${p}die)`, '#101a1d', {r: 14, sw: 2}) + R(32, 38, 346, 294, 'none', '#3c5157', {r: 10, sw: 1});
    s += t(44, 62, 'CPU', {z: 17, w: 700, c: '#e6f2ef'}) + t(86, 62, 'central processing unit', {z: 13, c: '#9fbdb6'});
    s += R(44, 76, 160, 80, `url(#${p}blk)`, K2, {r: 10, sw: 2}) + t(124, 110, 'Control unit', {w: 700, a: 'middle'}) + note(124, 132, 'decodes · sends signals', 'middle', KD);
    s += Pa('M224 76H276L296 100L316 76H368L338 156H254Z', `url(#${p}blk)`, K2, 2) + t(296, 132, 'ALU', {w: 700, a: 'middle', z: 17}) + t(296, 176, 'arithmetic and logic', {z: 13, c: '#9fbdb6', a: 'middle'});
    s += t(44, 206, 'REGISTERS', {z: 12.5, w: 700, c: '#8fd8c6', ls: .08});
    [['PC', '22'], ['MAR', '21'], ['MDR', 'ADD 24'], ['CIR', 'ADD 24'], ['ACC', '5']].forEach(([n, v], i) => {
      const x = 44 + i * 64;
      s += R(x, 216, 60, 56, '#0f1c20', '#3f6a66', {r: 7}) + t(x + 30, 237, n, {z: 13.5, w: 700, c: '#8fd8c6', a: 'middle'}) + mono(x + 30, 260, v, {z: 13, c: '#fff', a: 'middle'});
    });
    s += R(44, 288, 150, 34, '#16252a', '#3f6a66', {r: 8}) + t(119, 310, 'cache', {z: 14, c: '#d6ebe6', a: 'middle'}) + R(210, 288, 154, 34, '#16252a', '#3f6a66', {r: 8}) + t(287, 310, 'clock · 3.2 GHz', {z: 14, c: '#d6ebe6', a: 'middle'});
    // buses
    const bus = (y, c, name, sub, both) => {
      let g = '';
      for (const o of [-5, 0, 5]) g += Ln(392, y + o, 516, y + o, c, 2);
      return g + Pa(`M522 ${y}l-14 -13v26z`, c) + (both ? Pa(`M386 ${y}l14 -13v26z`, c) : '') + t(454, y - 16, name, {z: 14, w: 700, c, a: 'middle'}) + note(454, y + 28, sub, 'middle');
    };
    s += bus(112, BLU, 'Address bus', 'one-way', false) + bus(196, K, 'Data bus', 'two-way', true) + bus(280, AMB, 'Control bus', 'two-way', true);
    // memory
    s += R(528, 30, 176, 310, '#f6faf9', EDGE, {r: 12}) + head(542, 54, 'Memory (RAM)');
    const mem = [['Address', 'Contents'], ['20', 'LDA 23'], ['21', 'ADD 24'], ['22', 'STO 25'], ['23', '5'], ['24', '2'], ['25', '0']];
    s += table(540, 66, [66, 86], 30, mem, {mono: true, cell: (r) => r === 2 ? {f: AMBS, w: 700} : null});
    s += note(542, 302, 'instructions and data') + note(542, 320, 'share one memory');
    return [lg(p + 'die', '#33454c', '#1a2529') + lg(p + 'blk', '#f1fbf8', '#c9ede3'), s];
  });

add('3.2', 'Input and output devices', 'Input devices send data into the computer, for example a keyboard, microphone, barcode scanner or sensor. Output devices present the results, for example a printer, speaker or projector. An actuator is an output device that makes something move, such as a motor.', 320,
  'Keyboard, microphone, barcode scanner and temperature sensor sending data into a processor, which sends results to a printer, speaker, motor and projector', p => {
    let s = head(24, 24, 'Input devices') + head(696, 24, 'Output devices', 'end');
    // keyboard
    s += R(26, 62, 108, 48, '#e9efed', '#9fb3ad', {r: 7});
    for (let r = 0; r < 3; r++) for (let c = 0; c < 8; c++) s += R(32 + c * 12.6, 68 + r * 11, 10, 8.5, '#fff', '#b8c7c2', {r: 2, sw: 1});
    s += R(52, 102, 56, 5.5, '#fff', '#b8c7c2', {r: 2, sw: 1});
    // microphone
    s += Pa('M176 88a20 20 0 0 0 40 0', 'none', '#56676d', 3) + Ln(196, 108, 196, 118, '#56676d', 3) + Ln(182, 119, 210, 119, '#56676d', 3.5) + R(184, 48, 24, 46, `url(#${p}mic)`, '#3d4c52', {r: 12});
    for (let k = 0; k < 4; k++) s += Ln(188, 56 + k * 7, 204, 56 + k * 7, '#9aa9a4', 1.2);
    // barcode scanner
    [3, 1, 2, 1, 3, 1, 1, 2, 3, 1, 2, 1].reduce((x, w, i) => { if (i % 2 === 0) s += R(x, 244, w * 1.6, 28, '#1f2a2e', 'none', {r: 0}); return x + w * 2.4; }, 34);
    s += Pa('M56 214L36 244L96 244L76 214Z', 'rgba(229,72,77,.18)') + Ln(30, 258, 102, 258, '#e5484d', 2);
    s += Pa('M50 196h40q8 0 8 8v10h-48q-6 0 -6 -6v-6q0 -6 6 -6z', '#3a4a50') + Pa('M78 214l10 0l8 30h-12z', '#3a4a50') + R(56, 210, 26, 5, '#e5484d', 'none', {r: 2});
    // temperature sensor
    s += Pa('M150 266q20 0 26 -24', 'none', '#56676d', 2.5) + R(164, 222, 22, 22, '#2f3e44', 'none', {r: 5}) + R(186, 228, 52, 10, '#c9d3d0', '#8a9a95', {r: 5, sw: 1}) + Ci(238, 233, 6, '#e5484d');
    s += t(80, 148, 'keyboard', {a: 'middle'}) + t(196, 148, 'microphone', {a: 'middle'}) + t(70, 296, 'barcode scanner', {a: 'middle'}) + t(200, 296, 'temperature sensor', {a: 'middle'});
    // processor
    s += Ar(252, 176, 296, 176, K, 3) + chip(312, 132, 88, 88, 'CPU', 6) + Ar(416, 176, 462, 176, K, 3);
    s += t(356, 254, 'processor', {a: 'middle', w: 600}) + note(356, 272, 'data in → results out', 'middle');
    // printer
    s += R(500, 50, 60, 22, '#fff', '#9fb3ad', {r: 2}) + R(486, 66, 88, 40, '#dfe6e3', '#8a9a95', {r: 8}) + R(496, 96, 68, 5, '#56676d', 'none', {r: 2}) + Pa('M500 100h60l-4 20h-52z', '#fff', '#9fb3ad', 1.2) + Ci(562, 78, 3, '#3ee08f') + Ln(510, 108, 548, 108, '#c5d2ce', 2) + Ln(510, 114, 538, 114, '#c5d2ce', 2);
    // speaker
    s += R(604, 46, 56, 74, '#3a4a50', DARK, {r: 8}) + Ci(632, 94, 17, '#26343a', '#7b8b86', 2) + Ci(632, 94, 6, '#56676d') + Ci(632, 62, 7, '#26343a', '#7b8b86', 1.5);
    s += Pa('M670 76a24 24 0 0 1 0 36M680 66a38 38 0 0 1 0 56', 'none', K2, 2.5);
    // motor
    s += R(482, 214, 66, 40, `url(#${p}mot)`, '#56676d', {r: 8}) + `<ellipse cx="482" cy="234" rx="7" ry="20" fill="#7b8b86"/>` + R(548, 230, 22, 8, '#9aa9a4', 'none', {r: 2}) + Ci(574, 234, 10, '#fff', '#56676d', 2.5);
    s += ArP('M562 214a18 18 0 0 1 26 6', 589, 222, 1.1, AMB, 2) + Ln(498, 214, 498, 254, 'rgba(255,255,255,.25)', 2);
    // projector
    s += Pa('M652 230L704 206L704 266L652 246Z', 'rgba(245,196,81,.35)') + R(598, 222, 58, 32, '#e3e9e7', '#8a9a95', {r: 7}) + Ci(648, 238, 9, '#2f3e44', '#56676d', 2) + Ci(648, 238, 4, '#9fd8ff') + R(604, 252, 8, 6, '#8a9a95', 'none', {r: 1}) + R(642, 252, 8, 6, '#8a9a95', 'none', {r: 1});
    s += t(530, 148, 'printer', {a: 'middle'}) + t(640, 148, 'speaker', {a: 'middle'}) + t(530, 296, 'actuator (motor)', {a: 'middle'}) + t(650, 296, 'projector', {a: 'middle'});
    return [lg(p + 'mic', '#7b8b91', '#3d4c52', false) + lg(p + 'mot', '#a8b5b1', '#66767c'), s];
  });

add('3.3', 'Primary and secondary storage', 'Primary storage is accessed directly by the CPU: RAM is volatile and holds what is in use now, ROM is non-volatile and holds the bootloader. Secondary storage is non-volatile: magnetic disks store data as magnetised regions, optical discs as pits and lands read by a laser, and solid state drives as electrons trapped in flash memory.', 346,
  'A RAM stick and a ROM chip as primary storage beside a hard disk drive, an optical disc and a solid state drive as secondary storage', p => {
    let s = R(16, 14, 230, 284, '#f6faf9', '#dbe6e2', {r: 14}) + R(256, 14, 448, 284, '#f6faf9', '#dbe6e2', {r: 14});
    s += head(32, 38, 'Primary') + note(98, 38, 'CPU reads it directly') + head(272, 38, 'Secondary') + note(374, 38, 'non-volatile, for keeps');
    // RAM stick
    s += R(36, 62, 190, 58, '#1f7a4d', '#145236', {r: 4}) + Pa('M126 120v-8h8v8z', '#f6faf9');
    for (let i = 0; i < 4; i++) s += R(46 + i * 44, 70, 34, 26, '#1d2326', 'none', {r: 2}) + R(48 + i * 44, 72, 30, 3, '#3a4448', 'none', {r: 1});
    for (let x = 40; x < 222; x += 6) if (x < 124 || x > 134) s += R(x, 106, 4, 12, '#d8b24a', 'none', {r: 1});
    s += t(131, 146, 'RAM', {w: 700, a: 'middle'}) + note(131, 164, 'volatile · read and write', 'middle');
    // ROM chip
    for (let i = 0; i < 8; i++) s += R(90 + i * 11, 184, 5, 9, '#b8c2bf', 'none', {r: 1}) + R(90 + i * 11, 236, 5, 9, '#b8c2bf', 'none', {r: 1});
    s += R(84, 192, 94, 46, '#22292c', DARK, {r: 4}) + Ci(94, 202, 3, '#4a5559') + mono(131, 221, 'ROM', {z: 14, w: 700, a: 'middle', c: '#cfd8d5'});
    s += t(131, 270, 'ROM', {w: 700, a: 'middle'}) + note(131, 288, 'non-volatile · read only', 'middle');
    // HDD
    s += R(276, 60, 136, 150, `url(#${p}case)`, '#8f9c98', {r: 8}) + Ci(334, 128, 54, `url(#${p}plat)`, '#8f9c98', 1.5) + Ci(334, 128, 36, 'none', 'rgba(255,255,255,.35)', 1) + Ci(334, 128, 9, '#9aa6a3', '#6f7c78', 1.5);
    s += Pa('M396 188L352 116', 'none', '#56676d', 7) + R(345, 106, 12, 9, '#2f3e44', 'none', {r: 2}) + Ci(396, 188, 10, '#6f7c78', '#4b585c', 1.5);
    s += t(344, 236, 'Magnetic (HDD)', {w: 700, a: 'middle'}) + note(344, 254, 'spinning platters and', 'middle') + note(344, 272, 'a moving read/write head', 'middle');
    // optical
    s += Ci(504, 128, 60, `url(#${p}disc)`, '#9aa6a3', 1.5) + Ci(504, 128, 20, '#f6faf9', '#c3cfcb', 1) + Ci(504, 128, 8, '#fff', '#9aa6a3', 1);
    for (const r of [30, 40, 50]) s += Ci(504, 128, r, 'none', 'rgba(255,255,255,.45)', .8);
    s += R(534, 196, 20, 12, '#2f3e44', 'none', {r: 2}) + Ln(544, 196, 538, 162, '#e5484d', 2.5) + Ci(538, 160, 3, '#e5484d');
    s += t(504, 236, 'Optical (CD, DVD)', {w: 700, a: 'middle'}) + note(504, 254, 'a laser reads', 'middle') + note(504, 272, 'pits and lands', 'middle');
    // SSD (M.2 board)
    s += R(602, 60, 80, 150, '#1f6e57', '#134a3a', {r: 5}) + R(610, 72, 64, 44, '#1d2326', 'none', {r: 3}) + R(610, 124, 64, 44, '#1d2326', 'none', {r: 3}) + R(620, 176, 44, 22, '#2a3337', 'none', {r: 3});
    s += mono(642, 98, 'NAND', {z: 12, c: '#aab8b4', a: 'middle'}) + mono(642, 150, 'NAND', {z: 12, c: '#aab8b4', a: 'middle'});
    for (let y = 66; y < 206; y += 6) if (y < 128 || y > 138) s += R(682, y, 8, 4, '#d8b24a', 'none', {r: 1});
    s += t(642, 236, 'Solid state', {w: 700, a: 'middle'}) + note(642, 254, 'flash memory,', 'middle') + note(642, 272, 'no moving parts', 'middle');
    s += Ar(40, 314, 680, 314, '#8a9a95', 2, {both: true}) + note(24, 338, 'faster · smaller · costs more per GB') + note(696, 338, 'slower · bigger · cheaper per GB', 'end');
    return [lg(p + 'case', '#d5ddda', '#b7c3bf') + rg(p + 'plat', '#ffffff', '#8e9a97') + rg(p + 'disc', '#fdfdfd', '#c7d4e6', .4, .3), s];
  });

add('3.4', 'Network hardware', 'Every device connects through a network interface card (NIC) with a unique 48-bit MAC address set by the manufacturer. The network gives each device an IP address, which can change. The router reads the destination IP address of each packet and forwards it inside the local network or out to the internet.', 360,
  'A laptop, phone and desktop each with an IP and a MAC address, connected to a router that links the local network to the internet and a web server', p => {
    let s = head(24, 22, 'Local network');
    const devs = [['Laptop', '192.168.1.24', '3C:22:FB:0A:91:E4', 46], ['Phone', '192.168.1.31', 'A4:83:E7:5C:10:2B', 140], ['Desktop', '192.168.1.40', '00:1B:44:11:3A:B7', 214]];
    devs.forEach(([n, ip, mac, y], i) => {
      s += i === 0 ? laptop(30, y + 6, 76) : i === 1 ? phone(50, y - 4, 34, 62) : monitor(28, y, 80, 52);
      s += t(130, y + 12, n, {w: 700}) + mono(130, y + 32, 'IP  ' + ip, {z: 12.5, c: BLU}) + mono(130, y + 50, 'MAC ' + mac, {z: 12.5, c: KD});
    });
    s += Pa('M298 74C334 74 330 160 364 172', 'none', '#9fb3ad', 3) + Pa('M298 256C334 256 330 196 364 186', 'none', '#9fb3ad', 3);
    s += Pa('M298 166C320 166 336 176 364 179', 'none', K2, 2.5, {dash: '3 5'}) + Pa('M310 150a12 12 0 0 1 16 0M304 143a21 21 0 0 1 28 0M298 136a30 30 0 0 1 40 0', 'none', K2, 2.5) + Ci(318, 158, 3, K2) + note(318, 122, 'Wi-Fi', 'middle', K);
    s += router(416, 180, 104) + t(416, 222, 'Router', {w: 700, a: 'middle'}) + note(416, 240, 'forwards packets', 'middle') + note(416, 258, 'by destination IP', 'middle');
    s += Ln(470, 180, 516, 180, '#9fb3ad', 3) + cloud(566, 176, 1.05) + t(566, 186, 'Internet', {w: 700, a: 'middle'}) + Ln(628, 180, 640, 180, '#9fb3ad', 3);
    s += server(640, 128, 60, 96) + note(670, 244, 'web server', 'middle');
    s += R(24, 294, 330, 54, KS, K2, {r: 10}) + t(38, 316, 'MAC address', {w: 700, c: KD}) + note(38, 336, '48 bits in hex · fixed by the manufacturer');
    s += R(366, 294, 330, 54, BLUS, '#9db5ea', {r: 10}) + t(380, 316, 'IP address', {w: 700, c: '#284f9e'}) + note(380, 336, 'IPv4 32 bits · IPv6 128 bits · can change');
    return s;
  });

add('4.1', 'Software layers and interrupts', 'Each layer of software relies on the one below: applications run on the operating system, which is loaded by the firmware (bootloader) on the hardware. When an interrupt arrives, the CPU finishes its current cycle, saves its registers, runs the interrupt service routine (ISR), then restores the registers and carries on.', 348,
  'Software layers stacked from hardware up to applications and the user, beside a timeline where a program is paused for an interrupt service routine and then resumed', p => {
    let s = head(24, 24, 'Software layers');
    const slab = (y, name, sub, front, side, top, tc = INK, sc = MUTE) => R(24, y, 250, 44, front, 'rgba(0,0,0,.18)', {r: 4, sw: 1})
      + Pa(`M24 ${y}l18 -12h250l-18 12z`, top, 'rgba(0,0,0,.18)', 1) + Pa(`M274 ${y}l18 -12v44l-18 12z`, side, 'rgba(0,0,0,.18)', 1)
      + t(38, y + 19, name, {w: 700, c: tc}) + t(38, y + 36, sub, {z: 12.5, c: sc});
    s += slab(258, 'Hardware', 'CPU, memory, storage, devices', '#33454c', '#1f2b30', '#4a5d64', '#fff', '#b9ccc7');
    s += slab(204, 'Firmware', 'bootloader in ROM: loads the OS', '#d6e0dd', '#b2c1bc', '#e9efed');
    s += slab(150, 'Operating system', 'files, memory, interrupts, security', '#2a9e86', '#1c7563', '#53c0a8', '#fff', '#dcf5ee');
    s += slab(96, 'Applications', 'browser, word processor, games', KS, '#b6e3d8', '#eefaf7');
    s += person(158, 74, '#7e9690', .82) + t(182, 70, 'user', {z: 13.5, w: 600, c: MUTE});
    // timeline
    s += head(334, 24, 'Handling an interrupt');
    s += note(334, 122, 'ISR', 'start', '#8a5a00') + note(334, 218, 'program', 'start', KD);
    s += Ln(390, 118, 700, 118, '#e7ecea', 1.5, '4 5') + Ln(390, 214, 700, 214, '#e7ecea', 1.5, '4 5');
    s += R(392, 203, 86, 22, K2, 'none', {r: 6}) + R(622, 203, 78, 22, K2, 'none', {r: 6});
    for (const x of [420, 449, 650, 676]) s += Ln(x, 205, x, 223, 'rgba(255,255,255,.7)', 1.5);
    s += R(500, 107, 104, 22, '#f2b84b', 'none', {r: 6}) + t(552, 123, 'ISR runs', {z: 13, w: 700, c: '#5a3a00', a: 'middle'});
    s += ArP('M478 214C478 160 492 118 498 118', 498, 118, 0, LEAD, 2) + ArP('M604 118C612 118 622 160 622 210', 622, 212, Math.PI / 2, LEAD, 2);
    s += Pa('M452 150l-11 22h9l-7 20l20 -26h-9l8 -16z', RED, '#a5281e', 1) + Ar(452, 194, 462, 200, RED, 1.5, {s: 7});
    for (let i = 0; i < 3; i++) s += R(500 + i * 4, 168 - i * 7, 30, 8, i === 2 ? AMBS : '#fff', AMB, {r: 2, sw: 1.2});
    s += R(618 - 4, 168, 30, 8, '#fff', AMB, {r: 2, sw: 1.2}) + R(618, 161, 30, 8, '#fff', AMB, {r: 2, sw: 1.2});
    s += note(518, 192, 'save', 'middle', '#8a5a00') + note(631, 192, 'restore', 'middle', '#8a5a00');
    s += num(430, 164, 1, RED) + num(478, 240, 2) + num(552, 92, 3, AMB) + num(632, 240, 4);
    const steps = ['an interrupt signal arrives (e.g. printer out of paper)', 'the CPU finishes its current cycle and checks priority', 'registers are saved and the ISR runs', 'registers are restored; the program carries on'];
    steps.forEach((x, i) => { s += num(345, 262 + i * 20, i + 1, [RED, K, AMB, K][i]) + t(362, 266 + i * 20, x, {z: 13.5, c: INK}); });
    return s;
  });

add('4.2', 'Translators: from code to machine code', 'The CPU can only run machine code. A compiler translates the whole high-level program into an executable file before it runs and lists all the errors at the end; an interpreter translates and runs one line at a time and stops at the first error. An assembler translates assembly language, usually one machine code instruction per line.', 350,
  'The same program in high-level code, assembly language and machine code, with a compiler or interpreter and an assembler translating to machine code, and a comparison of compiler and interpreter', p => {
    let s = '';
    s += code(24, 70, 180, ['total = a + b', 'print(total)'], {title: 'high-level', h: 110}) + code(248, 70, 160, ['LDA 7', 'ADD 8', 'STO 9'], {title: 'assembly', h: 110});
    s += R(476, 70, 220, 110, '#132a26', '#0b1c19', {r: 10}) + Ci(491, 85, 4.5, '#ff6b5e') + Ci(506, 85, 4.5, '#ffbd2e') + Ci(521, 85, 4.5, '#28c840') + t(604, 90, 'machine code', {z: 12.5, c: '#9fc4bb', a: 'middle', m: true}) + Ln(477, 98, 695, 98, '#24423c', 1);
    ['0001 0111', '0010 1000', '0011 1001'].forEach((b, i) => { s += mono(500, 124 + i * 22, b.slice(0, 4), {z: 14, c: '#6fe3c8', w: 600}) + mono(546, 124 + i * 22, b.slice(5), {z: 14, c: '#f5a97f', w: 600}); });
    s += t(626, 124, 'opcode', {z: 12.5, c: '#6fe3c8'}) + t(626, 146, 'operand', {z: 12.5, c: '#f5a97f'});
    s += ArP('M114 66C114 22 586 22 586 64', 586, 66, Math.PI / 2, PUR, 2.5) + t(350, 28, 'compiler or interpreter', {z: 14, w: 700, c: PUR, a: 'middle'});
    s += Ar(412, 125, 472, 125, BLU, 2.5) + t(442, 114, 'assembler', {z: 13, w: 700, c: BLU, a: 'middle'});
    s += t(114, 202, 'High-level language', {w: 700, a: 'middle'}) + note(114, 220, 'portable, easy to read', 'middle');
    s += t(328, 202, 'Assembly language', {w: 700, a: 'middle'}) + note(328, 220, 'mnemonics for the CPU', 'middle');
    s += t(586, 202, 'Machine code', {w: 700, a: 'middle'}) + note(586, 220, 'binary the CPU runs', 'middle');
    s += Ln(24, 240, 696, 240, '#e1e9e6', 1.5);
    s += t(24, 274, 'Compiler', {w: 700, c: PUR}) + t(24, 324, 'Interpreter', {w: 700, c: PUR});
    const chipL = (x, y, n, fill, stroke, c) => R(x, y, 34, 26, fill, stroke, {r: 5}) + mono(x + 17, y + 18, n, {z: 12.5, w: 700, a: 'middle', c});
    for (let i = 0; i < 5; i++) s += chipL(130 + i * 38, 256, 'L' + (i + 1), '#fff', EDGE, INK);
    s += R(124, 250, 198, 38, 'none', PUR, {r: 8, dash: '4 4'}) + Ar(328, 269, 364, 269, PUR, 2) + gear(384, 269, 15, 8, '#b9a3e6', '#fff') + Ar(404, 269, 436, 269, PUR, 2);
    s += R(440, 255, 78, 28, SLATE, 'none', {r: 6}) + mono(479, 274, 'app.exe', {z: 12.5, c: '#e6f2ef', a: 'middle'}) + note(530, 274, 'all errors listed at the end');
    for (let i = 0; i < 5; i++) {
      const bad = i === 2, done = i < 2;
      s += chipL(130 + i * 38, 306, 'L' + (i + 1), bad ? REDS : done ? KS : '#f4f6f5', bad ? RED : done ? K2 : '#dde4e1', bad ? RED : done ? KD : '#a4b3ae');
      if (done) s += ok(161 + i * 38, 306, 7); if (bad) s += no(161 + i * 38, 306, 7);
    }
    s += note(330, 324, 'runs line by line · stops at the first error');
    return s;
  });

add('5.1', 'How a web page is found', 'A URL has a protocol, a domain name and a file name or path. The browser asks a DNS server for the IP address that matches the domain name, then sends a request to the web server at that IP address. The server sends back the HTML (and other files), and the browser renders the page.', 350,
  'A browser address bar split into protocol, domain name and path, and a sequence where the browser asks a DNS server for the IP address, then requests the page from the web server', p => {
    let s = R(20, 12, 680, 60, '#e9efed', '#c9d6d2', {r: 12}) + Ci(40, 42, 5, '#ff6b5e') + Ci(56, 42, 5, '#ffbd2e') + Ci(72, 42, 5, '#28c840');
    s += R(96, 24, 590, 36, '#fff', '#c9d6d2', {r: 18}) + padlock(112, 38, .62, K);
    s += `<text x="140" y="48" style="font:500 16px ${MONO}"><tspan fill="${K}" font-weight="700">https://</tspan><tspan fill="${INK}" font-weight="700">www.gisfresh.me</tspan><tspan fill="${MUTE}">/subjects/index.html</tspan></text>`;
    const br = (x1, x2, lbl, c) => Pa(`M${x1} 78q0 6 6 6H${(x1 + x2) / 2 - 5}q5 0 5 6q0 -6 5 -6H${x2 - 6}q6 0 6 -6`, 'none', c, 1.5) + t((x1 + x2) / 2, 108, lbl, {a: 'middle', z: 14, w: 600, c});
    s += br(140, 216, 'protocol', K) + br(218, 360, 'domain name', INK) + br(362, 552, 'file name / path', MUTE);
    const lx = [105, 362, 632];
    s += laptop(65, 130, 80) + server(330, 122, 64, 60) + server(600, 122, 64, 60);
    s += t(105, 206, 'Browser', {w: 700, a: 'middle'}) + t(362, 206, 'DNS server', {w: 700, a: 'middle'}) + t(632, 206, 'Web server', {w: 700, a: 'middle'});
    lx.forEach(x => { s += Ln(x, 214, x, 336, '#c9d6d2', 2, '4 5'); });
    const msg = (y, a, b, n, lbl, c, isMono) => Ar(lx[a], y, lx[b], y, c, 2.2) + num(lx[a] + (b > a ? 18 : -18), y - 14, n, c) + t((lx[a] + lx[b]) / 2 + (b > a ? 10 : -10), y - 8, lbl, {a: 'middle', z: 13, w: 600, c, m: isMono});
    s += msg(238, 0, 1, 1, 'IP for www.gisfresh.me?', BLU, false) + msg(266, 1, 0, 2, '185.199.108.153', K, true);
    s += msg(298, 0, 2, 3, 'HTTPS request for /subjects/index.html', BLU, false) + msg(328, 2, 0, 4, 'HTML, CSS and images', K, false);
    s += note(116, 346, 'renders the page', 'start', KD);
    return s;
  });

add('5.2', 'How a blockchain links blocks', 'Each block stores its data (transactions), a timestamp, its own hash and the hash of the previous block. Changing the data in an old block changes its hash, so the next block’s “previous hash” no longer matches and the chain is broken: tampering is easy to spot.', 330,
  'Three blocks, each with the previous block’s hash, transactions and its own hash; block 2 has been edited, so its hash changed and the link to block 3 is broken', p => {
    const B = [['Block 1', '09:14', '000000', '00a7f3', ['Ana → Ben  0.5', 'Cai → Dev  1.2']], ['Block 2', '09:24', '00a7f3', '9d04e1', ['Ben → Cai  20.0', 'Eve → Ana  0.3']], ['Block 3', '09:34', '3f9c21', 'b21e88', ['Dev → Eve  0.8', 'Ana → Cai  4.1']]];
    let s = '';
    B.forEach(([n, ts, prev, hash, tx], i) => {
      const x = 24 + i * 236, bad = i === 1;
      s += R(x + 4, 40, 200, 206, 'rgba(16,48,42,.08)', 'none', {r: 12}) + R(x, 36, 200, 206, '#fff', bad ? RED : EDGE, {r: 12, sw: bad ? 2 : 1.5});
      s += Pa(`M${x} 48q0 -12 12 -12h176q12 0 12 12v24h-200z`, bad ? RED : K) + t(x + 14, 60, n, {w: 700, c: '#fff'}) + mono(x + 186, 59, ts, {z: 12.5, c: 'rgba(255,255,255,.85)', a: 'end'});
      s += t(x + 14, 92, 'previous hash', {z: 12.5, c: MUTE}) + R(x + 104, 78, 84, 22, AMBS, AMB, {r: 5, sw: 1.2}) + mono(x + 146, 94, prev, {z: 12.5, a: 'middle', w: 600, c: i === 2 ? RED : '#7a5200'});
      s += t(x + 14, 124, 'transactions', {z: 12.5, c: MUTE});
      tx.forEach((l, j) => {
        s += mono(x + 14, 146 + j * 20, l, {z: 12.5});
        if (bad && j === 0) s += Ln(x + 87, 142, x + 121, 142, RED, 1.8) + note(x + 186, 147, 'edited', 'end', RED);
      });
      s += t(x + 14, 216, 'hash', {z: 12.5, c: MUTE}) + R(x + 104, 202, 84, 22, bad ? REDS : KS, bad ? RED : K2, {r: 5, sw: 1.2}) + mono(x + 146, 218, hash, {z: 12.5, a: 'middle', w: 700, c: bad ? RED : KD});
    });
    s += ArP('M212 213C240 213 236 89 258 89', 260, 89, 0, K, 2.2);
    s += Pa('M448 213C476 213 472 89 494 89', 'none', RED, 2.2, {dash: '5 4'}) + no(471, 151, 10);
    s += note(360, 262, 'its hash was 3f9c21 before the edit', 'middle', RED);
    s += pill(360, 284, 600, 'Edit block 2 → its hash changes → block 3 no longer links to it');
    return s;
  });

add('5.3', 'Threats and defences', 'Match each threat to a specific defence: anti-malware software and updates against malware, checking senders and links against phishing, account lockouts and two-step verification against brute-force attacks, and firewalls or proxy servers against denial of service attacks. Data interception is defeated by encryption.', 352,
  'Four threats, malware, phishing, brute force and DDoS, each with an arrow to its defence: anti-malware, spotting the fake, a strong login with two-step verification, and a firewall', p => {
    let s = head(24, 24, 'Threat') + head(432, 24, 'Defence');
    const lane = (cy, iconT, nT, sT, iconD, nD, sD) => R(24, cy - 26, 56, 52, REDS, '#f2b8b2', {r: 12}) + iconT + t(94, cy - 4, nT, {w: 700}) + note(94, cy + 14, sT)
      + Ar(310, cy, 420, cy, '#e8a39c', 2.5) + R(432, cy - 26, 56, 52, KS, '#9fd9c9', {r: 12}) + iconD + t(502, cy - 4, nD, {w: 700, c: KD}) + note(502, cy + 14, sD);
    // icons
    const bug = (x, y) => [[-12, -6], [-13, 2], [-12, 10]].map(([dx, dy]) => Ln(x - 4, y + dy / 2, x + dx, y + dy, '#8f2a22', 2) + Ln(x + 4, y + dy / 2, x - dx, y + dy, '#8f2a22', 2)).join('') + `<ellipse cx="${x}" cy="${y + 3}" rx="8" ry="11" fill="${RED}"/>` + Ci(x, y - 10, 5.5, '#8f2a22') + Ln(x, y - 6, x, y + 13, '#8f2a22', 1.2);
    const shield = (x, y) => Pa(`M${x} ${y - 16}l14 5v9c0 10 -7 16 -14 19c-7 -3 -14 -9 -14 -19v-9z`, K, KD, 1.5) + Pa(`M${x - 6} ${y + 1}l4 4l8 -9`, 'none', '#fff', 2.4);
    const hook = (x, y) => envelope(x - 15, y - 9, 30, 21, undefined, RED) + Pa(`M${x + 12} ${y - 20}v14a5 5 0 0 1 -10 0`, 'none', '#56676d', 2);
    const glass = (x, y) => envelope(x - 16, y - 10, 26, 19, undefined, K) + Ci(x + 6, y + 2, 8, 'rgba(255,255,255,.6)', KD, 2.4) + Ln(x + 12, y + 8, x + 17, y + 14, KD, 3);
    const pwd = (x, y) => R(x - 20, y - 10, 40, 20, '#fff', RED, {r: 4, sw: 1.5}) + [0, 1, 2, 3].map(i => Ci(x - 12 + i * 7, y, 2.4, '#8f2a22')).join('') + mono(x + 2, y + 23, '?', {z: 12, w: 700, c: RED, a: 'middle'});
    const tfa = (x, y) => phone(x - 13, y - 21, 26, 42, '#fff') + mono(x, y + 4, '482', {z: 12, w: 700, c: KD, a: 'middle'});
    const bots = (x, y) => [[-14, -12], [-16, 4], [-6, 14], [8, -14]].map(([dx, dy]) => R(x + dx - 4, y + dy - 3, 8, 6, '#8f2a22', 'none', {r: 1.5}) + Ln(x + dx, y + dy, x + 12, y, RED, 1.2)).join('') + Ci(x + 13, y, 4, RED);
    const wall = (x, y) => R(x - 17, y - 16, 34, 32, '#c2573f', '#8f3a28', {r: 3, sw: 1}) + [-8, 0, 8].map(dy => Ln(x - 16, y + dy, x + 16, y + dy, '#f6dcd2', 1.5)).join('') + [[-16, -8, -6], [-8, 0, 4], [0, 8, -6], [8, 16, 4]].map(([a, b, dx]) => Ln(x + dx, y + a, x + dx, y + b, '#f6dcd2', 1.5)).join('') + Ln(x + 10, y - 16, x + 10, y - 8, '#f6dcd2', 1.5) + Ln(x - 4, y + 8, x - 4, y + 16, '#f6dcd2', 1.5);
    s += lane(70, bug(52, 70), 'Malware', 'virus, worm, ransomware, spyware', shield(460, 72), 'Anti-malware', 'scans, quarantines, updates');
    s += lane(140, hook(52, 142), 'Phishing', 'fake email links to a fake site', glass(458, 140), 'Spot the fake', 'check the sender and link first');
    s += lane(210, pwd(52, 204), 'Brute force', 'tries password after password', tfa(460, 210), 'Strong login', 'lockout + two-step verification');
    s += lane(280, bots(50, 280), 'DDoS', 'floods a server with requests', wall(460, 280), 'Firewall / proxy', 'blocks suspicious traffic');
    s += pill(360, 314, 520, 'Data interception → encrypt it (HTTPS uses SSL/TLS)');
    return s;
  });

add('6.1', 'An automated greenhouse', 'Sensors measure the conditions. Analogue readings pass through an ADC, and the microprocessor compares them with stored set values. If a value is out of range it sends a signal to an actuator, such as a motor that opens a vent or a pump that waters the plants. The loop repeats continuously.', 350,
  'A greenhouse with a temperature sensor and a soil moisture sensor wired through an ADC to a microprocessor, which controls a motor that opens a roof vent and a pump that waters the plants', p => {
    let s = R(150, 296, 420, 18, '#8a6a4a', 'none', {r: 3});
    s += Pa('M182 300V132L360 54L538 132V300Z', `url(#${p}glass)`, '#7fa6b8', 2.5);
    for (const x of [242, 302, 418, 478]) { const y = x < 360 ? 132 - (x - 182) * 78 / 178 : 132 - (538 - x) * 78 / 178; s += Ln(x, y, x, 300, '#a9c6d3', 1.5); }
    s += Ln(182, 132, 538, 132, '#a9c6d3', 1.5);
    // open vent on the right slope
    s += Pa('M420 105L470 83L480 58L430 80Z', '#d9eef6', '#7fa6b8', 2) + R(462, 92, 16, 12, '#56676d', 'none', {r: 3}) + Ln(470, 92, 474, 72, '#56676d', 2);
    s += R(196, 272, 328, 28, '#a07850', 'none', {r: 3});
    // plants
    for (const x of [262, 342, 412]) {
      s += Ln(x, 272, x, 222, '#3f8f3a', 3);
      for (const [dx, dy, a] of [[-12, 252, -30], [12, 242, 30], [-11, 230, -25], [10, 224, 20]]) s += `<ellipse cx="${x + dx}" cy="${dy}" rx="11" ry="5.5" transform="rotate(${a} ${x + dx} ${dy})" fill="#59b04f"/>`;
    }
    // sprinkler pipe from pump
    s += R(488, 258, 30, 20, '#3d6fd1', '#2a4f9e', {r: 4}) + Ci(503, 268, 5, '#9db5ea') + Pa('M503 258V160H220', 'none', '#7b8b86', 4);
    for (const x of [262, 342, 412]) s += R(x - 4, 160, 8, 6, '#56676d', 'none', {r: 1}) + [[-6, 176], [0, 184], [6, 176]].map(([dx, y]) => Pa(`M${x + dx} ${y - 5}q4 5 0 7q-4 -2 0 -7z`, '#5ab1e8')).join('');
    // sensors
    s += Ln(212, 272, 212, 198, '#7b8b86', 3) + R(202, 182, 20, 24, '#fff', '#56676d', {r: 4}) + Ci(212, 199, 4, RED) + R(210, 186, 4, 12, '#f0b3ad', 'none', {r: 2});
    s += R(452, 236, 20, 16, '#fff', '#56676d', {r: 3}) + Ln(457, 252, 457, 290, '#8a9a95', 2.5) + Ln(467, 252, 467, 290, '#8a9a95', 2.5);
    // ADC + microprocessor in the gable, wired to the sensors and actuators
    s += Pa('M222 192H232V111H286M462 236V146H303V122M320 111H340', 'none', '#2f3e44', 1.5) + Pa('M386 104L462 98M386 118H528V266H518', 'none', '#2f3e44', 1.5);
    s += R(286, 100, 34, 22, '#fff', '#56676d', {r: 4}) + mono(303, 115, 'ADC', {z: 12, w: 700, a: 'middle'}) + chip(340, 92, 46, 36, 'µP', 4);
    s += lab(170, 66, 'microprocessor', 340, 104, 'end', 'compares readings') + lab(170, 132, 'ADC', 292, 121, 'end', 'analogue → digital') + lab(170, 196, 'temperature sensor', 205, 194, 'end');
    s += lab(556, 74, 'motor (actuator)', 476, 96, 'start', 'opens the roof vent') + lab(556, 196, 'moisture sensor', 472, 244, 'start', 'probes in the soil') + lab(556, 262, 'pump (actuator)', 518, 270, 'start', 'waters the plants');
    s += pill(360, 318, 480, 'reading out of range → switch an actuator → repeat');
    return [lg(p + 'glass', '#f3fbfe', '#dcf0f7'), s];
  });

add('6.2', 'What makes a robot', 'A robot has a mechanical structure, electrical components (sensors, a microprocessor and actuators) and is programmable. Sensors such as a camera send data to the microprocessor, which runs the program and drives the actuators: the electric motors at each joint and the gripper.', 340,
  'An industrial robot arm with motors at each joint, a camera and a gripper picking a box from a conveyor belt, connected to a controller running its program', p => {
    let s = '';
    // conveyor
    s += R(420, 252, 276, 16, '#3a4a50', DARK, {r: 8}) + [434, 474, 514, 554, 594, 634, 674].map(x => Ci(x, 260, 5, '#7b8b86')).join('') + Ln(440, 268, 436, 290, '#56676d', 3) + Ln(676, 268, 680, 290, '#56676d', 3);
    s += R(474, 214, 52, 38, `url(#${p}box)`, '#a6773c', {r: 3}) + Ln(500, 214, 500, 252, 'rgba(120,80,30,.35)', 6) + R(600, 222, 40, 30, `url(#${p}box)`, '#a6773c', {r: 3});
    // controller
    s += R(24, 176, 100, 124, '#e1e8e5', '#9fb3ad', {r: 8}) + R(34, 188, 80, 50, '#132a26', 'none', {r: 4});
    ['MOVE 5', 'GRIP', 'TURN 90'].forEach((l, i) => { s += mono(40, 204 + i * 14, l, {z: 12, c: '#6fe3c8'}); });
    s += Ci(48, 258, 7, RED) + Ci(70, 258, 7, '#3ee08f') + R(86, 252, 26, 12, '#b9c6c2', 'none', {r: 3}) + R(34, 276, 80, 14, '#cbd5d2', 'none', {r: 3});
    s += Pa('M124 286C180 286 200 300 250 300', 'none', '#2f3e44', 3);
    s += t(74, 318, 'controller', {w: 700, a: 'middle'}) + note(74, 335, 'runs the program', 'middle');
    // robot
    s += R(244, 288, 120, 18, '#3a4a50', DARK, {r: 4}) + R(266, 262, 76, 28, `url(#${p}base)`, '#9a6012', {r: 6});
    const arm = (x1, y1, x2, y2, w) => Ln(x1, y1, x2, y2, '#9a6012', w + 4) + Ln(x1, y1, x2, y2, `url(#${p}arm)`, w);
    s += arm(304, 250, 366, 122, 26) + arm(366, 122, 498, 150, 22);
    s += Ln(498, 150, 498, 186, '#56676d', 10) + R(484, 184, 28, 10, '#3a4a50', 'none', {r: 3}) + Pa('M486 194v18l4 6M510 194v18l-4 6', 'none', '#3a4a50', 4);
    s += R(508, 140, 22, 16, SLATE, 'none', {r: 4}) + Ci(526, 148, 5, '#9fd8ff', '#1d282c', 1.5);
    for (const [x, y, r] of [[304, 250, 20], [366, 122, 17], [498, 150, 13]]) s += Ci(x, y, r, '#2f3e44', DARK, 1.5) + Ci(x, y, r * .5, K2, KD, 1.5);
    s += lab(236, 80, 'electric motors', 356, 114, 'end', 'actuators at each joint') + lab(236, 160, 'mechanical structure', 330, 190, 'end');
    s += lab(566, 70, 'camera (sensor)', 528, 142, 'start') + lab(566, 128, 'gripper', 510, 204, 'start', 'the end effector');
    s += pill(530, 306, 300, 'sensors → program → actuators', {z: 14});
    return [lg(p + 'arm', '#ffc35a', '#e8891a') + lg(p + 'base', '#f6b445', '#d27d12') + lg(p + 'box', '#e8c28a', '#cf9d5c'), s];
  });

add('6.3', 'Parts of an expert system', 'The user answers questions through the interface. The inference engine applies the IF … THEN rules in the rule base to the facts in the knowledge base, reaches a conclusion and explains how it got there. Expert systems are used for medical diagnosis, car fault finding and mineral prospecting.', 320,
  'A user at an interface asking a yes or no question, connected to an inference engine that uses a knowledge base of facts and a rule base of IF THEN rules', p => {
    let s = person(56, 144, '#7e9690', 1.4) + t(56, 194, 'User', {w: 700, a: 'middle'});
    s += Ar(92, 140, 132, 140, LEAD, 2, {both: true});
    s += monitor(138, 70, 176, 120, '#f4fbf9') + t(226, 106, 'Is the fuel gauge', {z: 14, w: 600, a: 'middle'}) + t(226, 124, 'showing empty?', {z: 14, w: 600, a: 'middle'});
    s += R(178, 140, 40, 24, K, 'none', {r: 6}) + t(198, 157, 'Yes', {z: 13, w: 700, c: '#fff', a: 'middle'}) + R(234, 140, 40, 24, '#fff', '#9fb3ad', {r: 6}) + t(254, 157, 'No', {z: 13, w: 700, a: 'middle'});
    s += t(226, 230, 'User interface', {w: 700, a: 'middle'}) + note(226, 248, 'asks questions, shows answers', 'middle');
    s += Ar(322, 140, 370, 140, LEAD, 2, {both: true});
    s += gear(418, 146, 38, 10, K2) + gear(462, 104, 22, 8, '#8fd8c6');
    s += t(430, 214, 'Inference engine', {w: 700, a: 'middle'}) + note(430, 232, 'applies rules to facts', 'middle');
    s += Ar(470, 128, 552, 86, LEAD, 2, {both: true}) + Ar(470, 168, 552, 196, LEAD, 2, {both: true});
    s += cylinder(560, 32, 128, 84) + t(624, 104, 'facts', {z: 13, w: 600, c: KD, a: 'middle'}) + t(624, 136, 'Knowledge base', {w: 700, a: 'middle'});
    s += doc(560, 154, 136, 74, AMBS, AMB) + mono(570, 182, 'IF fuel empty', {z: 12.5, c: '#6a4400'}) + mono(570, 200, 'THEN fill tank', {z: 12.5, c: '#6a4400'}) + t(628, 248, 'Rule base', {w: 700, a: 'middle'});
    s += pill(360, 276, 620, 'Conclusion and its explanation go back to the user through the interface', {z: 14});
    return s;
  });

/* ======================= Paper 2 ======================= */

add('7.1', 'Program development life cycle', 'Analysis works out what is needed (abstraction and decomposition, requirements). Design plans how it will work with structure diagrams, flowcharts and pseudocode. Coding writes the program, testing each part as it is written (iterative testing). Testing checks the finished program with normal, abnormal, extreme and boundary data.', 346,
  'The four stages analysis, design, coding and testing as a cycle of circles with icons, with a fix and retest loop between testing and coding', p => {
    const cx = 360, cy = 168, r = 112, nodes = [[-90, 'Analysis'], [0, 'Design'], [90, 'Coding'], [180, 'Testing']];
    const P = a => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)];
    let s = Ci(cx, cy, r, 'none', '#e1ebe8', 10);
    nodes.forEach(([a]) => {
      const [x1, y1] = P(a + 24), [x2, y2] = P(a + 66), ang = (a + 66 + 90) * Math.PI / 180;
      s += ArP(`M${f(x1)} ${f(y1)}A${r} ${r} 0 0 1 ${f(x2)} ${f(y2)}`, x2, y2, ang, K, 3);
    });
    nodes.forEach(([a]) => { const [x, y] = P(a); s += Ci(x, y + 3, 36, 'rgba(16,48,42,.12)') + Ci(x, y, 36, `url(#${p}n)`, KD, 2); });
    const [ax, ay] = P(-90), [dx, dy] = P(0), [kx, ky] = P(90), [tx, ty] = P(180);
    s += Ci(ax - 4, ay - 4, 11, 'none', '#fff', 3.5) + Ln(ax + 4, ay + 4, ax + 13, ay + 13, '#fff', 4.5);
    s += R(dx - 22, dy - 20, 22, 14, 'none', '#fff', {r: 2, sw: 2.5}) + Pa(`M${f(dx + 11)} ${f(dy - 4)}l11 10l-11 10l-11 -10z`, 'none', '#fff', 2.5) + Ln(dx - 11, dy - 6, dx - 11, dy + 6, '#fff', 2.5) + Ln(dx - 11, dy + 6, dx, dy + 6, '#fff', 2.5);
    s += mono(kx, ky + 7, '</>', {z: 21, w: 700, c: '#fff', a: 'middle'});
    s += Pa(`M${f(tx - 13)} ${f(ty + 1)}l8 8l17 -18`, 'none', '#fff', 4.5);
    s += t(ax + 82, ay - 22, 'Analysis', {w: 700, z: 16}) + note(ax + 82, ay - 4, 'requirements, abstraction,') + note(ax + 82, ay + 12, 'decomposition');
    s += t(dx + 50, dy - 8, 'Design', {w: 700, z: 16}) + note(dx + 50, dy + 10, 'structure diagrams,') + note(dx + 50, dy + 26, 'flowcharts, pseudocode');
    s += t(kx + 56, ky + 16, 'Coding', {w: 700, z: 16}) + note(kx + 56, ky + 34, 'write the program,') + note(kx + 56, ky + 50, 'iterative testing');
    s += t(tx - 50, ty - 8, 'Testing', {w: 700, z: 16, a: 'end'}) + note(tx - 50, ty + 10, 'normal, abnormal,', 'end') + note(tx - 50, ty + 26, 'extreme, boundary data', 'end');
    s += t(cx, cy - 4, 'Program development', {z: 14, w: 700, a: 'middle', c: KD}) + t(cx, cy + 14, 'life cycle', {z: 14, w: 700, a: 'middle', c: KD});
    s += ArP(`M${f(tx + 30)} ${f(ty + 34)}Q${cx - 70} ${cy + 70} ${f(kx - 34)} ${f(ky - 26)}`, kx - 34, ky - 26, .55, AMB, 2, {dash: '5 4'}) + t(cx - 42, cy + 48, 'fix, retest', {z: 13, w: 600, c: '#8a5a00'});
    return [rg(p + 'n', '#3cc9ab', '#0b7d69'), s];
  });

add('7.2', 'Decomposition and flowchart symbols', 'Decomposition breaks a system into sub-systems until each part is simple enough to design, code and test on its own. A structure diagram shows this as a hierarchy. Every sub-system has inputs, processes, outputs and storage. Flowcharts use standard symbols joined by flow lines.', 360,
  'A structure diagram splitting an online shop into accounts, catalogue, payment and delivery, with payment split again, an input-process-output strip, and the six flowchart symbols', p => {
    let s = head(24, 22, 'Structure diagram');
    const bx = (x, y, w, h, lbl, lvl) => R(x, y, w, h, lvl === 0 ? K : lvl === 1 ? KS : '#fff', lvl === 0 ? KD : lvl === 1 ? K2 : '#9fb3ad', {r: 7}) + t(x + w / 2, y + h / 2 + 5, lbl, {a: 'middle', z: lvl === 2 ? 13.5 : 14.5, w: lvl < 2 ? 700 : 500, c: lvl === 0 ? '#fff' : INK});
    s += Pa('M230 74V90M72 90H390M72 90V106M178 90V106M284 90V106M390 90V106', 'none', '#7b8b86', 1.8);
    s += Pa('M284 144V160M184 160H384M184 160V176M284 160V176M384 160V176', 'none', '#7b8b86', 1.8);
    s += bx(150, 34, 160, 40, 'Online shop', 0);
    ['Accounts', 'Catalogue', 'Payment', 'Delivery'].forEach((n, i) => { s += bx(24 + i * 106, 106, 96, 38, n, 1); });
    ['Check card', 'Contact bank', 'Record sale'].forEach((n, i) => { s += bx(138 + i * 100, 176, 92, 34, n, 2); });
    s += head(24, 252, 'Every sub-system');
    [['Input', 'test scores'], ['Process', 'add, divide'], ['Output', 'the average']].forEach(([n, e], i) => {
      s += R(24 + i * 132, 264, 108, 44, '#fff', '#9fb3ad', {r: 8}) + t(78 + i * 132, 283, n, {a: 'middle', w: 700, z: 14}) + note(78 + i * 132, 300, e, 'middle');
      if (i < 2) s += Ar(134 + i * 132, 286, 154 + i * 132, 286, K, 2);
    });
    s += Ar(210, 311, 210, 327, K, 2, {both: true, s: 8}) + R(162, 328, 96, 26, AMBS, AMB, {r: 6}) + t(210, 346, 'Storage', {a: 'middle', w: 700, z: 13.5, c: '#8a5a00'});
    // flowchart symbols
    s += head(476, 22, 'Flowchart symbols') + Ln(458, 34, 458, 346, '#e1e9e6', 1.5);
    const sym = [
      [R(476, 38, 92, 32, '#fff', K, {r: 16, sw: 2}), 'START', 'Start / Stop'],
      [R(476, 90, 92, 32, '#fff', K, {r: 2, sw: 2}), 'x ← x + 1', 'Process'],
      [Pa('M486 142h86l-10 32h-86z', '#fff', K, 2), 'INPUT x', 'Input / Output'],
      [Pa('M522 190l46 20l-46 20l-46 -20z', '#fff', K, 2), 'x > 5?', 'Decision'],
      [R(476, 246, 92, 32, '#fff', K, {r: 2, sw: 2}) + Ln(484, 246, 484, 278, K, 2) + Ln(560, 246, 560, 278, K, 2), 'Total()', 'Subroutine'],
      [Ar(482, 314, 562, 314, K, 2.2), '', 'Flow line'],
    ];
    const cyS = [54, 106, 158, 210, 262, 314];
    sym.forEach(([g, inner, name], i) => { s += g + (inner ? mono(522, cyS[i] + 4.5, inner, {z: 12, a: 'middle', w: 600}) : '') + t(584, cyS[i] + 5, name, {z: 14.5}); });
    return s;
  });

add('7.3', 'Linear search and bubble sort', 'A linear search checks each item in turn, from the first, until it finds the value or reaches the end of the list; it works on unsorted lists. A bubble sort compares neighbouring pairs and swaps them if they are in the wrong order. After each pass the largest unsorted value has reached its place; a pass with no swaps means the list is sorted.', 350,
  'A list searched from the top until 9 is found at index 5, beside the first pass of a bubble sort on 5, 1, 4, 2, 8 with each comparison marked swap or no swap', p => {
    const L = [4, 7, 1, 8, 9, 3, 6, 2];
    let s = head(24, 24, 'Linear search · find 9');
    L.forEach((v, i) => {
      const y = 40 + i * 31, found = i === 4, done = i < 4;
      s += mono(80, y + 20, `[${i + 1}]`, {z: 12.5, c: MUTE, a: 'end'}) + R(90, y, 80, 28, found ? K : done ? '#eef2f1' : '#fff', found ? KD : '#c9d6d2', {r: 6}) + mono(130, y + 19.5, v, {z: 15, w: 700, a: 'middle', c: found ? '#fff' : done ? '#94a6a1' : INK});
      if (done) s += no(186, y + 14, 7);
      if (found) s += ok(186, y + 14, 8);
    });
    s += note(204, 58, 'start at item 1') + t(204, 182, 'found at index 5', {z: 13.5, w: 700, c: K}) + note(204, 200, 'so stop') + note(204, 266, 'or reach the end:') + note(204, 282, '“not found”');
    s += note(24, 326, 'works on unsorted lists, but can be slow');
    s += Ln(342, 30, 342, 336, '#e1e9e6', 1.5);
    s += head(362, 24, 'Bubble sort · first pass');
    const rows = [[[5, 1, 4, 2, 8], 0, true], [[1, 5, 4, 2, 8], 1, true], [[1, 4, 5, 2, 8], 2, true], [[1, 4, 2, 5, 8], 3, false]];
    rows.forEach(([a, k, sw], r) => {
      const y = 40 + r * 50;
      a.forEach((v, i) => {
        const on = i === k || i === k + 1;
        s += R(372 + i * 50, y, 44, 34, on ? (sw ? AMBS : KS) : '#fff', on ? (sw ? AMB : K2) : '#c9d6d2', {r: 7, sw: on ? 2 : 1.5}) + mono(394 + i * 50, y + 23, v, {z: 16, w: 700, a: 'middle'});
      });
      if (sw) s += ArP(`M${386 + k * 50} ${y + 37}q16 8 32 0`, 420 + k * 50, y + 36, -.5, AMB, 1.6, {s: 7}) + tip(384 + k * 50, y + 36, Math.PI + .5, AMB, 7);
      s += t(632, y + 22, sw ? 'swap' : 'no swap', {z: 14, w: 700, c: sw ? '#a26f00' : K});
    });
    [1, 4, 2, 5, 8].forEach((v, i) => { s += R(372 + i * 50, 248, 44, 34, i === 4 ? K : '#fff', i === 4 ? KD : '#c9d6d2', {r: 7}) + mono(394 + i * 50, 271, v, {z: 16, w: 700, a: 'middle', c: i === 4 ? '#fff' : INK}); });
    s += t(632, 262, 'end of', {z: 13.5, w: 600, c: KD}) + t(632, 278, 'pass 1', {z: 13.5, w: 600, c: KD});
    s += pill(520, 302, 330, 'repeat until a pass makes no swaps', {z: 14});
    return s;
  });

add('7.4', 'Validation and verification', 'Validation is an automatic check that data is sensible and follows rules: range, presence, format, length, type and check digit checks. Verification checks that data has been copied or entered accurately, by double entry or a visual check against the source. Neither proves the data is actually correct.', 340,
  'A data entry form where each field fails or passes a different validation check, beside a double entry check that finds two emails do not match and a visual check comparing a paper form with the screen', p => {
    let s = R(20, 14, 412, 316, '#fff', '#b9cbc5', {r: 12}) + Pa('M20 26q0 -12 12 -12h388q12 0 12 12v18h-412z', '#e9efed') + Ln(20, 44, 432, 44, '#c9d6d2', 1) + t(36, 34, 'New student', {z: 14, w: 700});
    const rows = [['Age', '150', 0, 'Range: 11 to 18'], ['Name', '', 0, 'Presence: required'], ['ID', 'S12A', 0, 'Format: S + 3 digits'], ['Phone', '0123', 0, 'Length: 11 digits'], ['Year', 'ten', 0, 'Type: whole number'], ['ISBN', '9780141036144', 1, 'Check digit correct']];
    rows.forEach(([n, v, good, msg], i) => {
      const y = 58 + i * 45;
      s += t(36, y + 20, n, {z: 14, w: 600}) + R(96, y, 132, 30, good ? '#fff' : '#fffafa', good ? K2 : RED, {r: 6, sw: 1.5}) + mono(104, y + 20, v, {z: 13, c: INK});
      if (!v) s += Ln(105, y + 7, 105, y + 23, INK, 1.5);
      s += (good ? ok(244, y + 15, 9) : no(244, y + 15, 9)) + t(260, y + 20, msg, {z: 13.5, w: 600, c: good ? K : '#b8352a'});
    });
    s += head(452, 24, 'Verification') + t(452, 52, 'Double entry', {w: 700});
    s += note(452, 82, 'Email') + R(512, 64, 188, 28, '#fff', '#9fb3ad', {r: 6}) + mono(520, 83, 'sam@mail.com', {z: 13});
    s += note(452, 118, 'Confirm') + R(512, 100, 188, 28, '#fffafa', RED, {r: 6}) + mono(520, 119, 'sam@mial.com', {z: 13}) + Ln(567, 123, 584, 123, RED, 1.6);
    s += no(462, 146, 8) + t(476, 151, 'entries do not match', {z: 13.5, w: 600, c: '#b8352a'});
    s += t(452, 192, 'Visual check', {w: 700});
    s += doc(458, 206, 66, 84, '#fffdf5', '#c8b58a') + [0, 1, 2, 3].map(i => Ln(468, 228 + i * 14, 512 - (i % 2) * 12, 228 + i * 14, '#b9a77c', 2.5)).join('');
    s += monitor(600, 210, 96, 64, '#f4fbf9') + [0, 1, 2].map(i => Ln(616, 226 + i * 12, 676 - (i % 2) * 14, 226 + i * 12, '#9fb3ad', 2.5)).join('');
    s += `<ellipse cx="562" cy="236" rx="16" ry="10" fill="#fff" stroke="${INK}" stroke-width="1.8"/>` + Ci(562, 236, 5, KD) + Ar(548, 256, 530, 256, LEAD, 1.5, {s: 7}) + Ar(576, 256, 594, 256, LEAD, 1.5, {s: 7});
    s += note(452, 318, 'compare the screen with the source');
    return s;
  });

add('7.5', 'Choosing test data', 'For a whole number from 1 to 100: normal data (50) is accepted; abnormal data (−5, “ten”) is rejected; extreme data is the largest and smallest values accepted (1 and 100); boundary data tests each limit from both sides (0 and 1, 100 and 101). Decide the expected outcome before running each test.', 340,
  'A number line for the rule 1 to 100 with pins for abnormal, boundary, extreme and normal test values, and a test plan table giving each one’s type and expected outcome', p => {
    let s = head(24, 24, 'Rule: a whole number from 1 to 100');
    s += R(30, 112, 150, 14, REDS, 'none', {r: 0}) + R(180, 112, 360, 14, KS, 'none', {r: 0}) + R(540, 112, 80, 14, REDS, 'none', {r: 0});
    s += Ln(30, 119, 620, 119, '#7b8b86', 2);
    for (const x of [285, 435]) s += R(x - 9, 108, 18, 22, '#fff', 'none', {r: 0}) + Ln(x - 9, 128, x - 1, 110, '#7b8b86', 1.8) + Ln(x + 1, 128, x + 9, 110, '#7b8b86', 1.8);
    const pins = [[60, '−5', RED], [150, '0', AMB], [210, '1', BLU], [360, '50', K], [510, '100', BLU], [570, '101', AMB]];
    pins.forEach(([x, v, c]) => { s += Ln(x, 112, x, 126, '#7b8b86', 2) + Pa(`M${x} 108l-9 -14a17 17 0 1 1 18 0z`, c, 'rgba(0,0,0,.2)', 1) + mono(x, 87, v, {z: 13, w: 700, c: '#fff', a: 'middle'}); });
    const brace = (x1, x2, lbl) => Pa(`M${x1} 134q0 6 6 6H${(x1 + x2) / 2 - 5}q5 0 5 6q0 -6 5 -6H${x2 - 6}q6 0 6 -6`, 'none', AMB, 1.6) + t((x1 + x2) / 2, 164, lbl, {z: 13, w: 600, c: '#8a5a00', a: 'middle'});
    s += brace(140, 220, 'lower boundary') + brace(500, 580, 'upper boundary') + t(360, 152, 'accepted', {z: 13.5, w: 700, c: K, a: 'middle'}) + t(70, 152, 'rejected', {z: 13, w: 600, c: '#b8352a', a: 'middle'});
    s += R(636, 66, 64, 30, '#fff', RED, {r: 6, sw: 1.8}) + mono(668, 86, '"ten"', {z: 13, w: 700, c: RED, a: 'middle'}) + note(668, 116, 'not a', 'middle') + note(668, 132, 'number', 'middle');
    const T = [['Test data', 'Type', 'Expected outcome'], ['50', 'normal', 'accepted'], ['1, 100', 'extreme', 'accepted'], ['0 and 1', 'boundary', '0 rejected, 1 accepted'], ['100 and 101', 'boundary', '100 accepted, 101 rejected'], ['−5, "ten"', 'abnormal', 'rejected with an error message']];
    const TC = {normal: K, extreme: BLU, boundary: '#a26f00', abnormal: '#b8352a'};
    s += table(24, 184, [150, 130, 392], 25, T, {left: [0, 1, 2], z: 13.5, cell: (r, c) => r > 0 && c === 0 ? {m: true} : r > 0 && c === 1 ? {c: TC[T[r][1]], w: 700} : null});
    return s;
  });

add('7.6', 'Reading a trace table', 'A trace table records the value of each variable, step by step, during a dry run. Write a value only when it changes and start a new row each time round the loop. Here the comparison is “greater than”, so at Index 4 (45 > 45 is FALSE) Pos stays at 2 and the output is 2.', 300,
  'An algorithm that finds the position of the largest value in an array, beside its trace table showing Index, Values[Index], Max, Pos and the output 2', p => {
    const lines = ['Max ← Values[1]', 'Pos ← 1', 'FOR Index ← 2 TO 5', '    IF Values[Index] > Max THEN', '        Max ← Values[Index]', '        Pos ← Index', '    ENDIF', 'NEXT Index', 'OUTPUT Pos'];
    let s = code(24, 20, 306, lines, {title: 'find the largest', z: 13});
    s += t(24, 288, 'Values:', {z: 13.5, w: 600, c: MUTE}) + mono(80, 288, '12  45  7  45  30'.replace(/  /g, ' · '), {z: 13.5});
    const T = [['Index', 'Values[Index]', 'Max', 'Pos', 'OUTPUT'], ['', '', '12', '1', ''], ['2', '45', '45', '2', ''], ['3', '7', '', '', ''], ['4', '45', '', '', ''], ['5', '30', '', '', ''], ['', '', '', '', '2']];
    s += table(346, 20, [56, 112, 56, 56, 74], 30, T, {mono: true, cell: (r, c) => r === 4 ? {f: AMBS} : r === 6 && c === 4 ? {f: KS, w: 700, c: KD} : null});
    s += t(346, 252, 'Index 4: 45 > 45 is FALSE,', {z: 14, w: 700, c: '#8a5a00'}) + note(346, 270, 'so Max and Pos do not change') + note(346, 288, 'one row for each time round the loop');
    return s;
  });

add('7.7', 'Spot the logic error', 'Logic errors let a program run but give the wrong result. Common ones are a wrong starting value, a wrong loop limit, a wrong operator (such as < instead of <=) and a statement in the wrong place. Dry-run the algorithm with a trace table to find the line, then give the corrected line in full.', 300,
  'Pseudocode that should average ten numbers with the loop limit 9 underlined as the error and corrected to 10, and a list of other common errors', p => {
    const lines = ['Total ← 0', 'FOR Count ← 1 TO 9', '    INPUT Number', '    Total ← Total + Number', 'NEXT Count', 'Average ← Total / 10', 'OUTPUT Average'];
    let s = code(24, 20, 320, lines, {title: 'average of 10 numbers', mark: {1: 'rgba(229,72,77,.22)'}});
    let w = 'M196 94';
    for (let i = 0; i < 6; i++) w += `q2 ${i % 2 ? 3 : -3} 4 0`;
    s += Pa(w, 'none', '#ff6b5e', 1.6);
    s += Ar(330, 87, 372, 72, RED, 2);
    s += R(376, 30, 324, 82, REDS, RED, {r: 10}) + t(392, 56, 'Line 2: logic error', {w: 700, c: '#b8352a'}) + note(392, 76, 'the loop runs 9 times, so only 9') + note(392, 94, 'numbers are added before ÷ 10');
    s += Ar(538, 116, 538, 136, K, 2) + R(376, 140, 324, 56, KS, K2, {r: 10}) + t(392, 162, 'Corrected line', {z: 13.5, w: 700, c: KD}) + mono(392, 184, 'FOR Count ← 1 TO 10', {z: 14, w: 700, c: KD});
    s += head(24, 248, 'Also look for');
    ['a wrong starting value', 'a wrong operator: < or <=', 'a statement in the wrong place', 'a variable not reset or not used'].forEach((x, i) => { s += Ci(32 + (i % 2) * 340, 266 + Math.floor(i / 2) * 22, 3, K) + t(42 + (i % 2) * 340, 271 + Math.floor(i / 2) * 22, x, {z: 14}); });
    return s;
  });

add('8.1a', 'Variables, data types and DIV / MOD', 'A variable is a named store whose value can change; a constant keeps the same value. Choose the data type that fits: INTEGER for whole numbers, REAL for decimals, CHAR for one character, STRING for text and BOOLEAN for TRUE or FALSE. DIV gives the whole number part of a division and MOD gives the remainder.', 330,
  'Six labelled boxes holding values of each data type, one of them a locked constant, and 17 dots grouped in fives to show 17 DIV 5 = 3 and 17 MOD 5 = 2', p => {
    let s = head(24, 24, 'Each store has a name, a data type and a value');
    const V = [['Age', '15', 'INTEGER'], ['Price', '3.75', 'REAL'], ['Initial', "'S'", 'CHAR'], ['Name', '"Fresh"', 'STRING'], ['Paid', 'TRUE', 'BOOLEAN'], ['Pi', '3.142', 'CONSTANT']];
    V.forEach(([n, v, ty], i) => {
      const x = 24 + i * 113, c = i === 5;
      s += R(x, 58, 105, 64, '#fff', c ? '#a998e0' : K2, {r: 8, sw: 2}) + R(x + 6, 66, 93, 50, c ? '#f3f0fc' : '#f2faf8', 'none', {r: 5}) + mono(x + 52, 99, v, {z: 18, w: 700, a: 'middle', c: c ? '#4a3a96' : KD});
      s += R(x + 8, 42, 74, 24, c ? '#6b5bb5' : K, 'none', {r: 6}) + mono(x + 18, 59, n, {z: 13, w: 700, c: '#fff'});
      s += t(x + 52, 142, ty, {z: 12.5, w: 700, a: 'middle', c: c ? '#6b5bb5' : K, ls: .06});
      if (c) s += padlock(x + 86, 47, .6, '#6b5bb5');
    });
    s += note(24 + 5 * 113 + 52, 160, 'REAL, cannot change', 'middle', '#6b5bb5');
    s += head(24, 196, '17 DIV 5 and 17 MOD 5');
    for (let g = 0; g < 3; g++) { s += R(24 + g * 108, 210, 100, 34, KS, K2, {r: 17}); for (let j = 0; j < 5; j++) s += Ci(42 + g * 108 + j * 16, 227, 6.5, K); }
    s += R(348, 210, 52, 34, AMBS, AMB, {r: 17, dash: '4 3'}) + Ci(366, 227, 6.5, AMB) + Ci(382, 227, 6.5, AMB);
    s += note(170, 264, 'three whole groups of 5', 'middle', KD) + note(374, 264, 'left over', 'middle', '#8a5a00');
    s += mono(430, 224, '17 DIV 5 = 3', {z: 16, w: 700, c: K}) + note(430, 244, 'how many whole 5s');
    s += mono(584, 224, '17 MOD 5 = 2', {z: 16, w: 700, c: '#a26f00'}) + note(584, 244, 'the remainder');
    s += R(24, 284, 672, 34, '#f4f8f7', '#d3e0dc', {r: 8}) + t(38, 306, 'Operators', {z: 13.5, w: 700, c: MUTE}) + mono(120, 306, '+  −  *  /  ^  DIV  MOD'.replace(/  /g, ' '), {z: 14, w: 600}) + mono(420, 306, '=  <>  <  <=  >  >='.replace(/  /g, ' '), {z: 14, w: 600});
    return s;
  });

add('8.1b', 'Sequence, selection, iteration', 'Every algorithm is built from three constructs: steps in order (sequence), a choice of path (selection, using IF or CASE) and repetition (iteration, using a FOR, WHILE or REPEAT loop). In a flowchart a decision has exactly two exits, and a loop is a flow line back to an earlier step.', 350,
  'Three flowcharts: a sequence of input, process and output; a selection that outputs Pass or Fail; and a loop that outputs Count while Count is at most 3', p => {
    const F = '#fff', S = K, sw = 2;
    const term = (cx, y, txt) => R(cx - 50, y, 100, 30, KS, S, {r: 15, sw}) + mono(cx, y + 20, txt, {z: 12.5, w: 700, a: 'middle', c: KD});
    const proc = (cx, y, txt, w = 132) => R(cx - w / 2, y, w, 32, F, S, {r: 2, sw}) + mono(cx, y + 21, txt, {z: 12.5, a: 'middle', w: 600});
    const io = (cx, y, txt, w = 132, z = 12.5) => Pa(`M${cx - w / 2 + 10} ${y}h${w}l-20 32h${-w}z`, F, S, sw) + mono(cx, y + 21, txt, {z, a: 'middle', w: 600});
    const dec = (cx, y, txt) => Pa(`M${cx} ${y}l64 28l-64 28l-64 -28z`, AMBS, AMB, sw) + mono(cx, y + 32, txt, {z: 12.5, a: 'middle', w: 700});
    const dn = (x, y1, y2) => Ar(x, y1, x, y2, LEAD, 1.8, {s: 8});
    let s = '';
    [[120, 'Sequence', 'one step after another'], [360, 'Selection', 'IF … THEN … ELSE'], [600, 'Iteration', 'FOR · WHILE · REPEAT']].forEach(([x, h, n]) => { s += t(x, 24, h, {z: 16, w: 700, a: 'middle'}) + note(x, 42, n, 'middle'); });
    s += Ln(222, 14, 222, 336, '#e1e9e6', 1.5) + Ln(494, 14, 494, 336, '#e1e9e6', 1.5);
    // sequence
    s += term(120, 58, 'START') + dn(120, 88, 108) + io(120, 108, 'INPUT A, B') + dn(120, 140, 160) + proc(120, 160, 'Total ← A + B') + dn(120, 192, 212) + io(120, 212, 'OUTPUT Total') + dn(120, 244, 264) + term(120, 264, 'STOP');
    // selection
    s += io(360, 58, 'INPUT Mark') + dn(360, 90, 108) + dec(360, 108, 'Mark >= 50?');
    s += Pa('M296 136H290V176', 'none', LEAD, 1.8) + tip(290, 182, Math.PI / 2, LEAD, 8) + Pa('M424 136H430V176', 'none', LEAD, 1.8) + tip(430, 182, Math.PI / 2, LEAD, 8);
    s += t(282, 128, 'Yes', {z: 13, w: 700, c: K, a: 'end'}) + t(438, 128, 'No', {z: 13, w: 700, c: RED});
    s += io(290, 182, 'OUTPUT "Pass"', 104, 12) + io(430, 182, 'OUTPUT "Fail"', 104, 12);
    s += Pa('M290 214V240H430V214M360 240V256', 'none', LEAD, 1.8) + tip(360, 264, Math.PI / 2, LEAD, 8) + term(360, 264, 'STOP');
    // iteration
    s += proc(600, 58, 'Count ← 1', 120) + dn(600, 90, 108) + dec(600, 108, 'Count <= 3?');
    s += dn(600, 164, 180) + t(608, 176, 'Yes', {z: 13, w: 700, c: K});
    s += io(600, 180, 'OUTPUT Count', 124) + dn(600, 212, 228) + proc(600, 228, 'Count ← Count + 1', 142);
    s += Pa('M529 244H508V99H600', 'none', LEAD, 1.8) + tip(600, 100, 0, LEAD, 8);
    s += Pa('M664 136H686V318H652', 'none', LEAD, 1.8) + tip(650, 318, Math.PI, LEAD, 8) + t(670, 128, 'No', {z: 13, w: 700, c: RED}) + term(600, 304, 'STOP');
    return s;
  });

add('8.1c', 'String handling', 'Cambridge pseudocode numbers the characters of a string from position 1 (Python counts from 0). LENGTH counts the characters, SUBSTRING takes the string, a start position and a number of characters, and UCASE and LCASE change the case. Library routines such as ROUND, RANDOM, DIV and MOD are ready-made.', 330,
  'The word COMPUTER in eight boxes numbered 1 to 8, with Python indexes 0 to 7, the letters PUT picked out by SUBSTRING, and a list of string functions and library routines with their results', p => {
    let s = mono(24, 28, 'Word ← "COMPUTER"', {z: 15, w: 700, c: KD});
    s += t(110, 62, 'position', {z: 13, c: K, a: 'end', w: 600}) + t(110, 146, 'Python index', {z: 13, c: MUTE, a: 'end'});
    [...'COMPUTER'].forEach((ch, i) => {
      const x = 124 + i * 60, on = i >= 3 && i < 6;
      s += mono(x + 27, 62, i + 1, {z: 14, w: 700, a: 'middle', c: K}) + R(x, 72, 54, 56, on ? AMBS : '#fff', on ? AMB : '#b9cbc5', {r: 8, sw: on ? 2 : 1.5}) + mono(x + 27, 110, ch, {z: 24, w: 700, a: 'middle', c: on ? '#8a5a00' : INK}) + mono(x + 27, 146, i, {z: 12.5, a: 'middle', c: '#8fa29d'});
    });
    s += Pa('M304 156q0 8 8 8H382q6 0 6 8q0 -8 6 -8H466q8 0 8 -8', 'none', AMB, 1.6) + mono(388, 192, 'SUBSTRING(Word, 4, 3) → "PUT"', {z: 13.5, w: 700, a: 'middle', c: '#8a5a00'});
    s += R(24, 206, 672, 112, '#f6faf9', '#dbe6e2', {r: 12});
    s += head(40, 230, 'String functions') + head(380, 230, 'Library routines');
    [['LENGTH(Word)', '8'], ['LCASE(Word)', '"computer"'], ['UCASE("fresh")', '"FRESH"']].forEach(([a, b], i) => { s += mono(40, 256 + i * 22, a, {z: 13.5}) + mono(210, 256 + i * 22, '→ ' + b, {z: 13.5, w: 700, c: K}); });
    [['ROUND(3.756, 2)', '3.76'], ['RANDOM()', '0 to 1'], ['17 MOD 5', '2']].forEach(([a, b], i) => { s += mono(380, 256 + i * 22, a, {z: 13.5}) + mono(540, 256 + i * 22, '→ ' + b, {z: 13.5, w: 700, c: K}); });
    return s;
  });

add('8.1d', 'Procedures and functions', 'Both are named blocks of code called by name, often with parameters that pass values in. A procedure carries out a task and returns nothing; a function returns a single value to the line that called it, so it is used in an expression. Variables declared inside a subroutine are local to it.', 320,
  'A main program that calls a Greet procedure with the argument Sam and a Square function with 5, and the function returning 25 back to the main program', p => {
    let s = code(24, 112, 240, ['CALL Greet("Sam")', 'Area ← Square(5)', 'OUTPUT Area'], {title: 'main program', h: 110});
    s += code(348, 16, 348, ['PROCEDURE Greet(Name : STRING)', '    OUTPUT "Hi ", Name', 'ENDPROCEDURE'], {title: 'procedure · returns nothing', h: 110});
    s += code(348, 160, 348, ['FUNCTION Square(N : INTEGER)', '         RETURNS INTEGER', '    RETURN N * N', 'ENDFUNCTION'], {title: 'function · returns a value'});
    s += ArP('M264 157C306 157 302 61 344 61', 346, 61, 0, K2, 2.5) + t(292, 92, '"Sam" → Name', {z: 13, w: 700, c: K, a: 'end', m: true});
    s += ArP('M264 176C300 176 306 205 344 205', 346, 205, 0, K2, 2.5) + t(312, 176, '5 → N', {z: 13, w: 700, c: K, a: 'middle', m: true});
    s += ArP('M348 254C300 254 300 192 270 190', 266, 190, Math.PI + .1, AMB, 2.5) + t(296, 278, 'returns 25', {z: 13.5, w: 700, c: '#a26f00', a: 'middle'});
    s += note(24, 252, 'Name and N are parameters:') + note(24, 270, 'they are local to their subroutine') + note(24, 296, 'Area now holds 25', 'start', KD);
    return s;
  });

add('8.2', 'One- and two-dimensional arrays', 'An array stores many values of one data type under one name, each found by its index. A 2D array is a table: each element is found by its row index and column index, for example Scores[2, 3]. Nested FOR loops visit every element of a 2D array.', 330,
  'A 1D array Names with five elements and indexes 1 to 5, and a 2D array Scores with 3 rows and 4 columns where row 2, column 3 is highlighted, beside nested loops', p => {
    let s = head(24, 24, '1D array') + mono(24, 74, 'Names', {z: 15, w: 700});
    ['Ali', 'Bea', 'Cal', 'Dee', 'Eve'].forEach((v, i) => { s += mono(122 + i * 92 + 43, 44, `[${i + 1}]`, {z: 12.5, c: MUTE, a: 'middle'}) + R(122 + i * 92, 52, 86, 34, i === 2 ? KS : '#fff', i === 2 ? K2 : '#b9cbc5', {r: 6, sw: i === 2 ? 2 : 1.5}) + mono(165 + i * 92, 74, `"${v}"`, {z: 14, a: 'middle'}); });
    s += note(590, 74, 'Names[3] = "Cal"', 'start', KD);
    s += head(24, 124, '2D array') + mono(24, 228, 'Scores', {z: 15, w: 700});
    const D = [[12, 7, 15, 9], [4, 18, 11, 6], [10, 3, 14, 20]];
    s += R(110 + 2 * 68, 144, 68, 132, '#fff6e0', 'none', {r: 0}) + R(110, 188, 272, 44, '#fff6e0', 'none', {r: 0});
    D.forEach((r, i) => r.forEach((v, j) => { const hit = i === 1 && j === 2; s += R(112 + j * 68, 146 + i * 44, 64, 40, hit ? K : '#fff', hit ? KD : '#b9cbc5', {r: 6}) + mono(144 + j * 68, 172 + i * 44, v, {z: 15, w: 700, a: 'middle', c: hit ? '#fff' : INK}); }));
    [1, 2, 3, 4].forEach((c, j) => { s += mono(144 + j * 68, 138, c, {z: 12.5, a: 'middle', c: j === 2 ? '#a26f00' : MUTE, w: 700}); });
    [1, 2, 3].forEach((r, i) => { s += mono(100, 172 + i * 44, r, {z: 12.5, a: 'end', c: i === 1 ? '#a26f00' : MUTE, w: 700}); });
    s += pill(246, 290, 300, 'Scores[2, 3] = 11  (row 2, column 3)', {z: 14});
    s += code(412, 140, 284, ['FOR Row ← 1 TO 3', '    FOR Col ← 1 TO 4', '        OUTPUT Scores[Row, Col]', '    NEXT Col', 'NEXT Row'], {title: 'nested loops', z: 12.5});
    return s;
  });

add('8.3', 'Working with a file', 'Data stored in a file is kept after the program ends. Open the file in the right mode, read or write one line at a time, then close it. Opening a file FOR WRITE replaces anything already in it.', 300,
  'Pseudocode that writes a high score to scores.txt and reads it back, with arrows showing data going out to the file on a drive and coming back in', p => {
    const lines = ['OPENFILE "scores.txt" FOR WRITE', 'WRITEFILE "scores.txt", HighScore', 'CLOSEFILE "scores.txt"', 'OPENFILE "scores.txt" FOR READ', 'READFILE "scores.txt", HighScore', 'CLOSEFILE "scores.txt"'];
    let s = code(24, 20, 330, lines, {title: 'save and reload a high score', z: 13, mark: {1: 'rgba(37,181,155,.25)', 4: 'rgba(61,111,209,.3)'}});
    s += doc(560, 30, 96, 112, '#fff', '#9fb3ad') + mono(574, 70, 'scores.txt', {z: 12, c: MUTE}) + mono(608, 104, '9420', {z: 20, w: 700, a: 'middle'});
    s += R(548, 158, 120, 38, SLATE, DARK, {r: 6}) + R(556, 166, 60, 22, '#1d2326', 'none', {r: 3}) + Ci(650, 177, 4, '#3ee08f') + note(608, 214, 'stored on a drive', 'middle');
    s += ArP('M358 87C430 87 470 70 550 70', 552, 70, 0, K, 2.5) + t(454, 64, 'WRITEFILE: data out', {z: 13, w: 700, c: K, a: 'middle'});
    s += ArP('M552 120C470 120 430 153 362 153', 358, 153, Math.PI, BLU, 2.5) + t(454, 160, 'READFILE: data in', {z: 13, w: 700, c: BLU, a: 'middle'});
    const st = (x, w, lbl, c) => R(x, 238, w, 30, '#fff', c, {r: 15, sw: 1.8}) + mono(x + w / 2, 258, lbl, {z: 12.5, w: 700, a: 'middle', c});
    s += st(24, 104, 'OPENFILE', KD) + Ar(132, 253, 150, 253, LEAD, 1.6, {s: 7}) + st(154, 196, 'READFILE / WRITEFILE', KD) + Ar(354, 253, 372, 253, LEAD, 1.6, {s: 7}) + st(376, 108, 'CLOSEFILE', KD);
    s += t(500, 258, 'FOR WRITE wipes the file first', {z: 13.5, w: 600, c: '#b8352a'});
    s += note(24, 290, 'read or write one line at a time, then always close the file');
    return s;
  });

add('9.1', 'Fields and records', 'A single-table database holds data about one kind of thing. Each column is a field with a name and a data type; each row is a record about one item. The primary key field holds a unique value for every record.', 300,
  'A Students table with field names and data types along the top, one record highlighted as a row, the Year field highlighted as a column, and StudentID marked as the primary key', p => {
    let s = R(18, 14, 508, 230, '#fff', '#b9cbc5', {r: 10}) + Pa('M18 24q0 -10 10 -10h488q10 0 10 10v14h-508z', '#e9efed') + t(34, 32, 'Students', {z: 13.5, w: 700});
    const cols = [118, 132, 110, 128], xs = [24, 142, 274, 384];
    const head1 = ['StudentID', 'Name', 'Year', 'Boarder'], types = ['TEXT', 'TEXT', 'INTEGER', 'BOOLEAN'];
    const rows = [['S001', 'Aisha', '10', 'TRUE'], ['S002', 'Ben', '11', 'FALSE'], ['S003', 'Chen', '10', 'FALSE'], ['S004', 'Dina', '11', 'TRUE']];
    s += R(274, 44, 110, 194, '#fff6e0', 'none', {r: 0});
    head1.forEach((h, i) => {
      s += R(xs[i], 44, cols[i], 30, i === 0 ? KD : K, 'none', {r: 0}) + t(xs[i] + (i === 0 ? 30 : 12), 64, h, {z: 14, w: 700, c: '#fff'});
      s += R(xs[i] + 8, 80, 70, 18, i === 2 ? AMB : '#e7eeec', 'none', {r: 9}) + mono(xs[i] + 43, 93, types[i], {z: 12, w: 700, a: 'middle', c: i === 2 ? '#fff' : MUTE});
    });
    s += key(32, 59, '#ffd27a', .5);
    rows.forEach((r, j) => r.forEach((v, i) => { const y = 104 + j * 32; s += Ln(24, y, 512, y, '#e1e9e6', 1) + t(xs[i] + 12, y + 21, v, {z: 14, m: i === 0 || i === 3 || i === 2, w: i === 0 ? 700 : 500}); }));
    s += R(22, 134, 492, 32, 'none', BLU, {r: 6, sw: 2.2}) + R(274, 42, 110, 198, 'none', AMB, {r: 6, sw: 2.2, dash: '6 4'});
    s += lab(546, 64, 'field name', 512, 60, 'start') + lab(546, 96, 'data type', 512, 89, 'start') + lab(546, 154, 'record', 516, 150, 'start', 'one row = one student');
    s += lab(329, 274, 'field', 329, 240, 'middle', 'one column, one data type') + lab(83, 274, 'primary key', 83, 236, 'middle', 'unique for every record');
    return s;
  });

add('9.2', 'Choosing a primary key', 'A primary key holds a unique value for every record, so each record can be found exactly. Names, prices and dates make poor keys because two records can share the same value; an ID number is unique by design.', 290,
  'A table where StudentID is unique for every record but the Name Chen appears twice, so searching by StudentID finds one record and searching by Name finds two', p => {
    const T = [['StudentID', 'Name', 'Form'], ['S001', 'Aisha', '10A'], ['S002', 'Chen', '10B'], ['S003', 'Chen', '10A'], ['S004', 'Dina', '11C']];
    let s = table(24, 30, [140, 140, 120], 36, T, {mono: false, cell: (r, c) => r === 0 && c === 0 ? {f: KD} : c === 0 && r > 0 ? {f: KS, m: true, w: 700, c: KD} : c === 1 && (r === 2 || r === 3) ? {f: REDS, c: '#b8352a', w: 700} : null});
    s += key(40, 48, '#ffd27a', .5);
    s += ok(94, 226, 9) + t(108, 231, 'all different', {z: 13.5, w: 600, c: K}) + no(234, 226, 9) + t(248, 231, 'Chen twice', {z: 13.5, w: 600, c: '#b8352a'});
    s += R(450, 30, 246, 86, KS, K2, {r: 12}) + mono(466, 58, 'StudentID = "S003"', {z: 13.5, w: 700, c: KD}) + ok(472, 88, 9) + t(488, 93, 'exactly one record', {z: 14, w: 600, c: KD});
    s += R(450, 132, 246, 86, REDS, '#f2b8b2', {r: 12}) + mono(466, 160, 'Name = "Chen"', {z: 13.5, w: 700, c: '#b8352a'}) + no(472, 190, 9) + t(488, 195, 'two records: which one?', {z: 14, w: 600, c: '#b8352a'});
    s += Ar(428, 112, 446, 80, K, 2) + Ar(428, 130, 446, 166, RED, 2);
    s += pill(360, 248, 480, 'Primary key: a field that is unique for every record', {z: 14});
    return s;
  });

add('9.3', 'Anatomy of an SQL query', 'SELECT chooses the fields to show, FROM names the table, WHERE keeps only the records that meet the condition and ORDER BY sorts the results, ASC (A to Z, smallest first) or DESC.', 350,
  'An SQL query beside notes on each clause, a Students table with the Year 10 records kept and the Name and Year fields chosen, and the sorted result', p => {
    let s = code(24, 16, 250, ['SELECT Name, Year', 'FROM Students', 'WHERE Year = 10', 'ORDER BY Name ASC;'], {nums: false, z: 14});
    [['which fields to show', K], ['which table', MUTE], ['which records to keep', '#a26f00'], ['how to sort them', BLU]].forEach(([n, c], i) => { s += Ln(280, 39 + i * 22, 296, 39 + i * 22, '#c9d6d2', 1.5) + t(302, 44 + i * 22, n, {z: 13.5, w: 600, c}); });
    s += head(24, 152, 'Table: Students');
    const T = [['Name', 'Year', 'Form', 'Score'], ['Chen', '10', 'A', '72'], ['Ben', '11', 'B', '64'], ['Aisha', '10', 'B', '81'], ['Dina', '11', 'A', '58'], ['Eli', '10', 'A', '90']];
    const keep = r => T[r][1] === '10';
    s += table(24, 164, [100, 80, 80, 80], 30, T, {cell: (r, c) => r === 0 ? (c < 2 ? null : {f: '#9fb3ad'}) : !keep(r) ? {f: '#f1f3f2', c: '#a6b2ae'} : c < 2 ? {f: '#fff6e0', w: 700} : {c: '#8fa29d'}});
    [2, 4].forEach(r => { s += Ln(30, 164 + r * 30 + 15, 358, 164 + r * 30 + 15, '#b9c4c0', 1.2); });
    s += Ar(374, 250, 432, 250, K, 2.5) + note(403, 238, 'filter,', 'middle') + note(403, 274, 'then sort', 'middle');
    s += head(446, 152, 'Result');
    s += table(446, 194, [130, 100], 30, [['Name', 'Year'], ['Aisha', '10'], ['Chen', '10'], ['Eli', '10']], {cell: (r) => r > 0 ? {f: '#fff', w: 600} : null});
    s += note(446, 334, 'sorted A to Z by Name');
    return s;
  });

add('9.4', 'AND, OR, SUM and COUNT', 'WHERE Form = \'10A\' AND Score > 50 keeps only records where both conditions are TRUE; with OR, a record is kept if either is TRUE. SUM adds up a numeric field for the records kept; COUNT counts them. Use brackets when mixing AND with OR.', 330,
  'A query with AND and SUM, a table where each row is checked against both conditions, the two matching rows kept, and the results SUM 150 and COUNT 2', p => {
    let s = code(24, 14, 672, ['SELECT SUM(Score) FROM Results', "WHERE Form = '10A' AND Score > 50;"], {nums: false, z: 14});
    const T = [['Name', 'Form', 'Score', "Form = '10A'", 'Score > 50', 'kept'], ['Aisha', '10A', '72', '', '', ''], ['Ben', '10B', '64', '', '', ''], ['Chen', '10A', '45', '', '', ''], ['Dina', '10A', '78', '', '', '']];
    const ck = [[1, 1], [0, 1], [1, 0], [1, 1]];
    s += table(24, 96, [96, 72, 72, 120, 110, 70], 34, T, {cell: (r, c) => r === 0 && c >= 3 ? {f: '#5f7a73', z: 13} : r > 0 && ck[r - 1][0] && ck[r - 1][1] ? {f: '#e3f6f1', w: c < 3 ? 700 : 500} : null});
    ck.forEach(([a, b], i) => { const y = 96 + (i + 1) * 34 + 17; s += (a ? ok(324, y, 9) : no(324, y, 9)) + (b ? ok(439, y, 9) : no(439, y, 9)) + (a && b ? ok(529, y, 10) : no(529, y, 10)); });
    s += R(580, 96, 116, 88, KD, 'none', {r: 12}) + mono(638, 118, 'SUM(Score)', {z: 12.5, a: 'middle', c: '#bfeee2'}) + t(638, 152, '150', {z: 30, w: 700, a: 'middle', c: '#fff'}) + t(638, 174, '72 + 78', {z: 12.5, a: 'middle', c: '#bfeee2'});
    s += R(580, 196, 116, 76, '#fff', K2, {r: 12, sw: 2}) + mono(638, 220, 'COUNT(*)', {z: 12.5, a: 'middle', c: MUTE}) + t(638, 256, '2', {z: 30, w: 700, a: 'middle', c: KD});
    s += t(24, 296, 'With OR', {z: 13.5, w: 700, c: PUR}) + note(90, 296, 'Aisha, Ben, Chen and Dina would all be kept (either is TRUE).') + note(24, 318, 'Mixing AND with OR? Use brackets: WHERE (A OR B) AND C');
    return s;
  });

// ANSI logic gate: body in x..x+70, y..y+56; returns the drawing and its input and output points
function gate(kind, x, y) {
  let s = '', inX = x, outX;
  if (kind === 'NOT') return {s: Pa(`M${x} ${y + 4}L${x + 56} ${y + 28}L${x} ${y + 52}Z`, KS, KD, 2.5) + Ci(x + 62, y + 28, 6, '#fff', KD, 2.5), ins: [[x, y + 28]], out: [x + 68, y + 28]};
  if (kind === 'AND' || kind === 'NAND') { s = Pa(`M${x} ${y}H${x + 38}A28 28 0 0 1 ${x + 38} ${y + 56}H${x}Z`, KS, KD, 2.5); outX = x + 66; }
  else {
    if (kind === 'XOR') s = Pa(`M${x - 14} ${y}Q${x + 4} ${y + 28} ${x - 14} ${y + 56}`, 'none', KD, 2.5);
    s += Pa(`M${x - 4} ${y}Q${x + 30} ${y} ${x + 70} ${y + 28}Q${x + 30} ${y + 56} ${x - 4} ${y + 56}Q${x + 14} ${y + 28} ${x - 4} ${y}Z`, KS, KD, 2.5);
    outX = x + 70; inX = kind === 'XOR' ? x - 7 : x + 3;
  }
  if (kind === 'NAND' || kind === 'NOR') { s += Ci(outX + 6, y + 28, 6, '#fff', KD, 2.5); outX += 12; }
  return {s, ins: [[inX, y + 16], [inX, y + 40]], out: [outX, y + 28]};
}
const WIRE = '#2f3e44';
const bit = (x, y, v) => Ci(x, y, 9, v ? K : '#fff', v ? KD : '#9fb3ad', 1.5) + mono(x, y + 4.5, v, {z: 12.5, w: 700, a: 'middle', c: v ? '#fff' : MUTE});
function gatePanels(kinds) {
  const info = {NOT: ['X = NOT A', 'output is the opposite', a => 1 - a], AND: ['X = A AND B', '1 only if both are 1', (a, b) => a & b], OR: ['X = A OR B', '1 if either is 1', (a, b) => a | b],
    NAND: ['X = NOT (A AND B)', '0 only if both are 1', (a, b) => 1 - (a & b)], NOR: ['X = NOT (A OR B)', '1 only if both are 0', (a, b) => 1 - (a | b)], XOR: ['X = A XOR B', '1 if the inputs differ', (a, b) => a ^ b]};
  return kinds.map((k, i) => {
    const x0 = 24 + i * 232, cx = x0 + 110, [ex, mean, fn] = info[k], g = gate(k, x0 + 76, 34);
    let s = R(x0, 12, 220, 312, '#f8fbfa', '#e1e9e6', {r: 12}) + g.s;
    g.ins.forEach(([x, y], j) => { s += Ln(x0 + 30, y, x, y, WIRE, 2.5) + t(x0 + 22, y + 5.5, 'AB'[j], {z: 16, w: 700, a: 'end'}); });
    s += Ln(g.out[0], g.out[1], x0 + 194, g.out[1], WIRE, 2.5) + t(x0 + 200, g.out[1] + 5.5, 'X', {z: 16, w: 700});
    s += t(cx, 118, k, {z: 18, w: 700, a: 'middle', c: KD, ls: .04}) + mono(cx, 140, ex, {z: 13, a: 'middle'});
    const rows = k === 'NOT' ? [['A', 'X'], [0, fn(0)], [1, fn(1)]] : [['A', 'B', 'X'], ...[[0, 0], [0, 1], [1, 0], [1, 1]].map(([a, b]) => [a, b, fn(a, b)])];
    const cw = k === 'NOT' ? [52, 52] : [44, 44, 52], tw = cw.reduce((a, b) => a + b, 0), last = cw.length - 1;
    s += table(cx - tw / 2, 156, cw, 26, rows, {mono: true, cell: (r, c) => r > 0 && c === last && rows[r][c] ? {f: KS, w: 700, c: KD} : r === 0 && c === last ? {f: KD} : null});
    s += note(cx, 312, mean, 'middle', KD);
    return s;
  }).join('');
}

add('10.1', 'NOT, AND, OR', 'NOT outputs the opposite of its single input. AND outputs 1 only when both inputs are 1. OR outputs 1 when at least one input is 1. Learn the symbols exactly: you will have to draw them.', 336,
  'The NOT, AND and OR gate symbols with inputs A and B, output X, and the truth table under each', () => gatePanels(['NOT', 'AND', 'OR']));

add('10.2', 'NAND, NOR, XOR', 'NAND and NOR are AND and OR followed by NOT: note the small circle on the output. NAND outputs 0 only when both inputs are 1; NOR outputs 1 only when both inputs are 0. XOR outputs 1 when the inputs are different.', 336,
  'The NAND, NOR and XOR gate symbols with inputs A and B, output X, and the truth table under each', () => gatePanels(['NAND', 'NOR', 'XOR']));

add('10.3', 'From expression to circuit', 'For X = (A AND B) OR NOT C, draw a gate for each operator: the AND gate takes A and B, the NOT gate takes C, and the OR gate combines their outputs. Brackets show which gates come first. With A = 1, B = 0 and C = 0, NOT C is 1, so X is 1.', 300,
  'A logic circuit for X = (A AND B) OR NOT C with an AND gate, a NOT gate and an OR gate, and the example inputs 1, 0, 0 giving X = 1', p => {
    const and = gate('AND', 230, 40), not = gate('NOT', 230, 160), or = gate('OR', 450, 90);
    let s = Pa('M100 56H230M100 80H230M100 188H230', 'none', WIRE, 2.5) + Pa('M296 68H380V106H453M298 188H400V130H453M520 118H624', 'none', WIRE, 2.5);
    s += and.s + not.s + or.s;
    [['A', 56], ['B', 80], ['C', 188]].forEach(([n, y]) => { s += Ci(100, y, 4, '#fff', WIRE, 2) + t(86, y + 6, n, {z: 18, w: 700, a: 'end'}); });
    s += Ci(624, 118, 4, '#fff', WIRE, 2) + t(636, 124, 'X', {z: 18, w: 700});
    s += t(263, 116, 'AND', {z: 13, w: 700, c: MUTE, a: 'middle'}) + t(262, 232, 'NOT', {z: 13, w: 700, c: MUTE, a: 'middle'}) + t(486, 166, 'OR', {z: 13, w: 700, c: MUTE, a: 'middle'});
    s += mono(306, 58, 'A AND B', {z: 13, w: 600, c: K}) + mono(308, 178, 'NOT C', {z: 13, w: 600, c: K});
    s += bit(150, 56, 1) + bit(150, 80, 0) + bit(150, 188, 0) + bit(380, 88, 0) + bit(400, 160, 1) + bit(580, 118, 1);
    s += pill(360, 250, 330, 'X = (A AND B) OR NOT C', {m: true});
    return s;
  });

add('10.4', 'Truth table for a circuit', 'List every input combination in binary order, 000 to 111. Add a working column for each gate, then work out X from them. For X = (A AND B) OR NOT C, X is 1 whenever C is 0, or when A and B are both 1.', 330,
  'A truth table with input columns A, B and C, working columns A AND B and NOT C, and the output X, beside notes on how to set out the inputs', p => {
    const rows = [['A', 'B', 'C', 'A AND B', 'NOT C', 'X']];
    for (let r = 0; r < 8; r++) { const A = r >> 2 & 1, B = r >> 1 & 1, C = r & 1; rows.push([A, B, C, A & B, 1 - C, (A & B) | (1 - C)]); }
    let s = table(24, 18, [56, 56, 56, 104, 90, 70], 32, rows, {mono: true, cell: (r, c) => r === 0 ? (c === 3 || c === 4 ? {f: '#b07a12'} : c === 5 ? {f: KD} : null) : c === 5 && rows[r][5] ? {f: KS, w: 700, c: KD} : (c === 3 || c === 4) ? {f: r % 2 ? '#fffbf0' : '#fdf5e2'} : null});
    s += head(484, 36, 'Set out the inputs');
    [['A', '0 0 0 0 1 1 1 1'], ['B', '0 0 1 1 0 0 1 1'], ['C', '0 1 0 1 0 1 0 1']].forEach(([n, v], i) => { s += mono(484, 62 + i * 22, n + ':', {z: 13.5, w: 700}) + mono(510, 62 + i * 22, v, {z: 13.5}); });
    s += note(484, 134, 'count from 000 to 111 in binary');
    s += head(484, 176, 'Working columns') + note(484, 200, 'one column for each gate,') + note(484, 218, 'then combine them for X');
    s += pill(592, 248, 216, 'X = 1 if C = 0, or A = B = 1', {z: 13.5});
    return s;
  });

add('10.5', 'From words to a logic circuit', 'Pick out each input and what 1 means for it, then turn the linking words into gates: “and” → AND, “or” → OR, “not” → NOT. Here the alarm X sounds if the door is open AND the system is armed, OR the panic button is pressed: X = (A AND B) OR C.', 340,
  'A sentence about an alarm with its phrases coloured, the inputs door open, system armed and panic button as A, B and C, and the circuit (A AND B) OR C driving an alarm bell', p => {
    const tp = (c, s) => `<tspan fill="${c}" font-weight="700">${esc(s)}</tspan>`;
    let s = R(24, 12, 672, 66, '#f6faf9', '#dbe6e2', {r: 12});
    s += `<text x="360" y="39" text-anchor="middle" style="font:500 15.5px ${SANS};fill:${INK}">The alarm X sounds if ${tp(BLU, 'the door is open')} ${tp(PUR, 'AND')} ${tp(K, 'the system is armed')},</text>`;
    s += `<text x="360" y="63" text-anchor="middle" style="font:500 15.5px ${SANS};fill:${INK}">${tp(PUR, 'OR')} ${tp('#b8352a', 'the panic button is pressed')}.</text>`;
    // inputs
    const door = (x, y) => R(x - 16, y - 22, 32, 44, '#f4f1ea', '#56676d', {r: 2, sw: 2}) + Pa(`M${x - 16} ${y - 22}L${x + 4} ${y - 16}V${y + 28}L${x - 16} ${y + 22}Z`, '#c98b4f', '#8a5a2b', 1.5) + Ci(x, y + 4, 2.2, '#3a2a14');
    const button = (x, y) => R(x - 18, y + 2, 36, 14, '#2f3e44', 'none', {r: 3}) + Pa(`M${x - 13} ${y + 3}a13 12 0 0 1 26 0z`, RED, '#a5281e', 1.5);
    const inputs = [[120, 'A', 'door open', '1 = open', BLU, door(46, 120)], [190, 'B', 'system armed', '1 = armed', K, padlock(34, 186, 1, K)], [260, 'C', 'panic button', '1 = pressed', '#b8352a', button(46, 254)]];
    inputs.forEach(([y, n, lbl, sub, c, icon]) => { s += icon + t(84, y, n, {z: 18, w: 700, c}) + t(104, y, lbl, {z: 15, w: 600}) + note(104, y + 18, sub); });
    const and = gate('AND', 330, 112), or = gate('OR', 470, 180);
    s += Pa('M226 115H300V128H330M226 185H310V152H330M226 255H440V220H473M396 140H430V196H473M540 208H588', 'none', WIRE, 2.5) + and.s + or.s;
    s += t(363, 188, 'AND', {z: 13, w: 700, c: MUTE, a: 'middle'}) + t(506, 256, 'OR', {z: 13, w: 700, c: MUTE, a: 'middle'});
    // bell
    s += Pa('M618 216h40c-7 -6 -7 -14 -7 -26a13 13 0 0 0 -26 0c0 12 0 20 -7 26z', '#f2b84b', '#a26f00', 2) + Ci(638, 221, 5, '#a26f00') + Ln(638, 164, 638, 170, '#a26f00', 3) + Pa('M670 178a22 22 0 0 1 0 30M680 170a34 34 0 0 1 0 46', 'none', AMB, 2.2);
    s += t(616, 252, 'X', {z: 18, w: 700, a: 'middle', c: '#a26f00'}) + t(630, 252, 'alarm', {z: 15, w: 600});
    s += pill(470, 290, 300, 'X = (A AND B) OR C', {m: true});
    return s;
  });

export function diagramFor(subId) {
  const d = DIAGRAMS[subId];
  return d ? `<figure class="picture"><figcaption><span>Picture it</span>${esc(d.title)}</figcaption>${d.svg.includes('dg2') ? `<div class="dg-scroll">${d.svg}</div><small class="dg-hint" aria-hidden="true">Swipe sideways to see the whole picture</small>` : d.svg}<p>${esc(d.caption)}</p></figure>` : '';
}
