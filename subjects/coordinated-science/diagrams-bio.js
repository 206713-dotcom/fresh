// Redrawn "Picture it" diagrams for Coordinated Science bio lessons. Each entry replaces the older one in diagrams.js.
// {title, caption, svg}: svg is a full <svg class="dg dg2" viewBox="0 0 720 H"> string.
// Self-contained: small drawing helpers below, then one entry per lesson. Every id is prefixed with the lesson id.
const D = {};
export const BIO_DG = D;

/* ---------- helpers ---------- */
const INK = '#0c2a1a', LEAD = '#5b7568', NOTE = '#4f6a5c', ACC = '#2f8f4e';
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const f = n => Math.round(n * 10) / 10;
// text: o.size, o.w (weight), o.fill, o.raw (already-escaped markup)
const T = (x, y, s, a = 'start', o = {}) => `<text x="${f(x)}" y="${f(y)}" text-anchor="${a}" font-size="${o.size || 15}" font-weight="${o.w || 500}" style="fill:${o.fill || INK}"${o.it ? ' font-style="italic"' : ''}>${o.raw ? s : esc(s)}</text>`;
const N = (x, y, s, a = 'start', o = {}) => T(x, y, s, a, {size: 13, w: 400, fill: NOTE, ...o});
const H = (x, y, s, a = 'middle', o = {}) => T(x, y, s, a, {size: 16, w: 600, ...o});
// label with a leader line ending in a dot on the part
function L(tx, ty, a, px, py, s, o = {}) {
  const sx = a === 'end' ? tx + 5 : a === 'start' ? tx - 5 : tx;
  const sy = a === 'middle' ? (py < ty ? ty - 17 : ty + 5) : ty - 5;
  const via = o.via ? `L${o.via[0]} ${o.via[1]}` : '';
  return `<path d="M${f(sx)} ${f(sy)}${via}L${f(px)} ${f(py)}" fill="none" stroke="${LEAD}" stroke-width="1.2"/><circle cx="${f(px)}" cy="${f(py)}" r="2.5" fill="${LEAD}"/>` + T(tx, ty, s, a, o) + (o.note ? N(tx, ty + 16, o.note, a) : '');
}
// straight arrow
function A(x1, y1, x2, y2, c = LEAD, w = 2, h = 10) {
  const a = Math.atan2(y2 - y1, x2 - x1), bx = x2 - h * Math.cos(a), by = y2 - h * Math.sin(a), hw = h * .5;
  return `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(bx)}" y2="${f(by)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${f(x2)},${f(y2)} ${f(bx + hw * Math.sin(a))},${f(by - hw * Math.cos(a))} ${f(bx - hw * Math.sin(a))},${f(by + hw * Math.cos(a))}" fill="${c}"/>`;
}
// curved arrow (quadratic Bezier); dash for a dashed line
function AQ(x1, y1, cx, cy, x2, y2, c = LEAD, w = 2, h = 10, dash = '') {
  const a = Math.atan2(y2 - cy, x2 - cx), bx = x2 - h * .8 * Math.cos(a), by = y2 - h * .8 * Math.sin(a), hb = x2 - h * Math.cos(a), hby = y2 - h * Math.sin(a), hw = h * .5;
  return `<path d="M${f(x1)} ${f(y1)}Q${f(cx)} ${f(cy)} ${f(bx)} ${f(by)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/><polygon points="${f(x2)},${f(y2)} ${f(hb + hw * Math.sin(a))},${f(hby - hw * Math.cos(a))} ${f(hb - hw * Math.sin(a))},${f(hby + hw * Math.cos(a))}" fill="${c}"/>`;
}
// block arrow from (x1,y1) to (x2,y2), shaft width w
function BA(x1, y1, x2, y2, w, c, o = {}) {
  const a = Math.atan2(y2 - y1, x2 - x1), ux = Math.cos(a), uy = Math.sin(a), nx = -uy, ny = ux, hl = o.hl || w * 1.1, hw = o.hw || w * .95;
  const bx = x2 - hl * ux, by = y2 - hl * uy;
  const p = [[x1 + nx * w / 2, y1 + ny * w / 2], [bx + nx * w / 2, by + ny * w / 2], [bx + nx * hw, by + ny * hw], [x2, y2], [bx - nx * hw, by - ny * hw], [bx - nx * w / 2, by - ny * w / 2], [x1 - nx * w / 2, y1 - ny * w / 2]];
  return `<polygon points="${p.map(q => q.map(f).join(',')).join(' ')}" fill="${c}"${o.op ? ` fill-opacity="${o.op}"` : ''}${o.stroke ? ` stroke="${o.stroke}" stroke-width="1.5" stroke-linejoin="round"` : ''}/>`;
}
const pill = (cx, cy, s, w, o = {}) => `<rect x="${f(cx - w / 2)}" y="${f(cy - 17)}" width="${f(w)}" height="34" rx="17" fill="${o.fill || '#e8f4ec'}" stroke="${o.stroke || '#9fcdb0'}" stroke-width="1.2"/>` + T(cx, cy + 5, s, 'middle', {w: 600, raw: o.raw, size: o.size});
const rad = (id, c1, c2, fx = .35, fy = .32, r = .75) => `<radialGradient id="${id}" cx="${fx}" cy="${fy}" r="${r}"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></radialGradient>`;
const lin = (id, c1, c2, vert = true, c3) => `<linearGradient id="${id}" x1="0" y1="0" x2="${vert ? 0 : 1}" y2="${vert ? 1 : 0}"><stop offset="0" stop-color="${c1}"/>${c3 ? `<stop offset=".5" stop-color="${c3}"/>` : ''}<stop offset="1" stop-color="${c2}"/></linearGradient>`;
const svg = (h, label, defs, body) => `<svg class="dg dg2" viewBox="0 0 720 ${h}" role="img" aria-label="${esc(label)}" font-family="Jost, system-ui, sans-serif"><defs>${defs}</defs>${body}</svg>`;
// seeded random numbers, so drawings are the same every time
function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const ball = (x, y, r, g) => `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="url(#${g})"/>`;
// organelles
const mitoG = (x, y, rx, ry, rot, p) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot})"><ellipse rx="${rx}" ry="${ry}" fill="url(#${p}mi)" stroke="#b5652e" stroke-width="1.5"/><path d="M${f(-rx * .72)} 0${Array.from({length: 5}, (_, i) => `q${f(rx * .144)} ${f(i % 2 ? ry * 1.1 : -ry * 1.1)} ${f(rx * .288)} 0`).join('')}" fill="none" stroke="#b5652e" stroke-width="1.2"/></g>`;
const chlG = (x, y, rx, ry, rot, p) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot})"><ellipse rx="${rx}" ry="${ry}" fill="url(#${p}ch)" stroke="#2f6b28" stroke-width="1.3"/><path d="M${f(-rx * .55)} ${f(-ry * .3)}h${f(rx * 1.1)}M${f(-rx * .6)} ${f(ry * .25)}h${f(rx * 1.2)}" stroke="#2f6b28" stroke-width="1" opacity=".8"/></g>`;
const orgDefs = p => rad(p + 'mi', '#fde2c8', '#f0b07c') + rad(p + 'ch', '#9ad77f', '#4c9a3c') + rad(p + 'nu', '#ece2f8', '#b49ad9', .4, .35, .8);
const nucG = (x, y, rx, ry, p) => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${rx}" ry="${ry}" fill="url(#${p}nu)" stroke="#7a5bb0" stroke-width="2"/><circle cx="${f(x + rx * .2)}" cy="${f(y - ry * .15)}" r="${f(Math.min(rx, ry) * .28)}" fill="#8f6cc6" opacity=".8"/>`;

/* ---------- B1 characteristics of life ---------- */
D['B1.1'] = (() => {
  const p = 'B1-1-';
  const icons = [
    // movement: a swimming fish
    `<path d="M-27 -8h-7M-29 0h-7M-27 8h-7" stroke="${LEAD}" stroke-width="2" stroke-linecap="round"/><path d="M-12 0L-26 -11L-24 0L-26 11Z" fill="#e8893f" stroke="#b5652e" stroke-width="1.5" stroke-linejoin="round"/><ellipse cx="4" cy="0" rx="20" ry="11" fill="url(#${p}fish)" stroke="#b5652e" stroke-width="1.5"/><path d="M8 -10q-4 10 0 20" fill="none" stroke="#b5652e" stroke-width="1.2"/><circle cx="15" cy="-3" r="2.2" fill="#1b2a22"/>`,
    // respiration: mitochondrion releasing energy
    mitoG(-2, 4, 25, 13, -15, p) + `<path d="M18 -30l-8 12h7l-6 12" fill="none" stroke="#e0a92e" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>`,
    // sensitivity: an eye
    `<path d="M-30 0Q0 -24 30 0Q0 24 -30 0Z" fill="#fff" stroke="#3d5a4c" stroke-width="2"/><circle r="12" fill="url(#${p}iris)"/><circle r="5" fill="#13202a"/><circle cx="3.5" cy="-3.5" r="2" fill="#fff"/>`,
    // growth: seedlings getting bigger
    `<rect x="-34" y="22" width="68" height="7" rx="3" fill="#a0764c"/>` + [[-22, 12], [0, 24], [22, 38]].map(([x, h]) => `<path d="M${x} 22V${22 - h}" stroke="#3f8a3a" stroke-width="2.5"/><ellipse cx="${f(x - h * .18)}" cy="${22 - h}" rx="${f(3 + h * .13)}" ry="${f(2 + h * .06)}" transform="rotate(-30 ${f(x - h * .18)} ${22 - h})" fill="#6cbf55" stroke="#3f8a3a"/><ellipse cx="${f(x + h * .18)}" cy="${f(22 - h * .85)}" rx="${f(3 + h * .13)}" ry="${f(2 + h * .06)}" transform="rotate(30 ${f(x + h * .18)} ${f(22 - h * .85)})" fill="#6cbf55" stroke="#3f8a3a"/>`).join(''),
    // reproduction: a cell dividing into two
    `<path d="M0 -10C-6 -22 -30 -20 -30 0C-30 20 -6 22 0 10C6 22 30 20 30 0C30 -20 6 -22 0 -10Z" fill="url(#${p}cell)" stroke="#c27b70" stroke-width="1.8"/><circle cx="-15" cy="0" r="6.5" fill="url(#${p}nu)" stroke="#7a5bb0" stroke-width="1.4"/><circle cx="15" cy="0" r="6.5" fill="url(#${p}nu)" stroke="#7a5bb0" stroke-width="1.4"/>`,
    // excretion: a kidney and ureter
    `<path d="M2 0Q16 8 13 30" fill="none" stroke="#d9b45a" stroke-width="4" stroke-linecap="round"/><path d="M-4 -27C-30 -27 -31 27 -4 27C9 27 10 12 3 6C-3 2 -3 -2 3 -6C10 -12 9 -27 -4 -27Z" fill="url(#${p}kid)" stroke="#8a3a33" stroke-width="1.6"/>`,
    // nutrition: an apple
    `<path d="M0 -13C-10 -22 -28 -17 -26 2C-24 20 -10 28 0 22C10 28 24 20 26 2C28 -17 10 -22 0 -13Z" fill="url(#${p}apple)" stroke="#9b2a22" stroke-width="1.6"/><path d="M0 -13Q1 -22 4 -27" stroke="#6b4a2a" stroke-width="2.4" fill="none" stroke-linecap="round"/><ellipse cx="12" cy="-24" rx="8" ry="3.8" transform="rotate(-25 12 -24)" fill="#6cbf55" stroke="#3f8a3a"/><ellipse cx="-10" cy="-6" rx="4" ry="7" fill="#fff" opacity=".35"/>`
  ];
  const words = [['M', 'Movement', 'changes', 'position'], ['R', 'Respiration', 'releases', 'energy'], ['S', 'Sensitivity', 'detects and', 'responds'], ['G', 'Growth', 'gains size and', 'dry mass'], ['R', 'Reproduction', 'makes more of', 'the same kind'], ['E', 'Excretion', 'removes waste', 'of metabolism'], ['N', 'Nutrition', 'takes in', 'materials']];
  let b = '';
  words.forEach(([l, w, n1, n2], i) => {
    const cx = 16 + 48 + i * 98;
    b += `<rect x="${cx - 47}" y="16" width="94" height="234" rx="16" fill="#f4faf5" stroke="#cfe5d6" stroke-width="1.2"/>`
      + T(cx, 54, l, 'middle', {size: 30, w: 700, fill: ACC})
      + `<circle cx="${cx}" cy="112" r="38" fill="#fff" stroke="#cfe5d6" stroke-width="1.5"/><g transform="translate(${cx} 112)">${icons[i]}</g>`
      + T(cx, 182, w, 'middle', {size: 15, w: 600}) + N(cx, 206, n1, 'middle') + N(cx, 223, n2, 'middle');
  });
  b += pill(360, 276, 'MRS GREN: a living thing shows all seven', 400);
  const defs = orgDefs(p) + rad(p + 'fish', '#fbc58f', '#e8893f') + rad(p + 'iris', '#8fc3ee', '#2f6fb0', .4, .4, .7) + rad(p + 'cell', '#fdeeea', '#f3c9c0') + rad(p + 'kid', '#d9786d', '#9b3d33') + rad(p + 'apple', '#f26b5b', '#b8281f', .35, .3, .8);
  return {title: 'Seven characteristics of life', caption: 'All living organisms show movement, respiration, sensitivity, growth, reproduction, excretion and nutrition. The first letters spell MRS GREN, a quick way to remember them.', svg: svg(300, 'Seven tiles, one for each characteristic of living organisms: movement, respiration, sensitivity, growth, reproduction, excretion and nutrition', defs, b)};
})();

/* ---------- B2 cells ---------- */
D['B2.1'] = (() => {
  const p = 'B2-1-';
  const r = rng(21);
  let ani = `<path d="M60 80C110 55 200 60 232 100C258 132 252 200 242 250C230 300 170 322 110 312C50 302 20 262 24 200C28 140 20 104 60 80Z" fill="url(#${p}cyto)" stroke="#c27b70" stroke-width="2.2"/>`;
  ani += nucG(118, 176, 36, 33, p);
  ani += mitoG(190, 118, 22, 11, 25, p) + mitoG(196, 252, 22, 11, -30, p) + mitoG(72, 254, 20, 10, 40, p) + mitoG(70, 128, 18, 9, -50, p);
  const ribA = [];
  while (ribA.length < 26) { const x = 40 + r() * 200, y = 80 + r() * 225; const inside = ((x - 135) / 108) ** 2 + ((y - 192) / 118) ** 2 < .82; const nearN = ((x - 118) / 46) ** 2 + ((y - 176) / 43) ** 2 < 1; const nearM = [[190, 118], [196, 252], [72, 254], [70, 128], [205, 268]].some(([a, c]) => (a - x) ** 2 + (c - y) ** 2 < 720); if (inside && !nearN && !nearM) ribA.push([x, y]); }
  ribA.push([205, 268]);
  ani += ribA.map(([x, y]) => `<circle cx="${f(x)}" cy="${f(y)}" r="2.6" fill="#6b5b4a"/>`).join('');
  // plant cell
  let pl = `<rect x="456" y="56" width="148" height="264" rx="10" fill="#c8e2ab" stroke="#4f8a34" stroke-width="2.5"/><rect x="464" y="64" width="132" height="248" rx="6" fill="#eef7e2" stroke="#7fae5f" stroke-width="1.5"/>`;
  pl += `<rect x="489" y="110" width="84" height="180" rx="22" fill="url(#${p}vac)" stroke="#7ea3c9" stroke-width="1.6"/>`;
  pl += nucG(506, 86, 22, 15, p);
  pl += [[477, 140, 90], [477, 188, 90], [477, 292, 90], [585, 124, 90], [585, 172, 90], [585, 220, 90], [585, 268, 90], [530, 301, 0], [562, 80, 0]].map(([x, y, a]) => chlG(x, y, 11, 6, a, p)).join('');
  pl += mitoG(477, 240, 11, 6, 90, p);
  pl += [[474, 270], [472, 214], [540, 74], [586, 300], [500, 302], [585, 75], [476, 116], [586, 246]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.3" fill="#6b5b4a"/>`).join('');
  let lab = H(135, 34, 'Animal cell') + H(530, 34, 'Plant cell');
  const mid = (y, s, ax, ay, px, py) => { const w = s.length * 7.2 / 2 + 6; return `<path d="M${f(352 - w)} ${y - 5}L${ax} ${ay}M${f(352 + w)} ${y - 5}L${px} ${py}" fill="none" stroke="${LEAD}" stroke-width="1.2"/><circle cx="${ax}" cy="${ay}" r="2.5" fill="${LEAD}"/><circle cx="${px}" cy="${py}" r="2.5" fill="${LEAD}"/>` + T(352, y, s, 'middle'); };
  lab += mid(104, 'nucleus', 146, 160, 516, 82) + mid(150, 'cytoplasm', 226, 178, 470, 162) + mid(196, 'cell membrane', 250, 210, 464, 204) + mid(242, 'mitochondrion', 210, 247, 477, 240) + mid(288, 'ribosome', 205, 268, 474, 270);
  lab += L(616, 92, 'start', 603, 100, 'cell wall') + L(616, 182, 'start', 585, 172, 'chloroplast') + L(616, 240, 'start', 560, 236, 'vacuole', {note: 'cell sap'});
  const defs = orgDefs(p) + rad(p + 'cyto', '#fff3f0', '#f6d2cb', .45, .45, .7) + lin(p + 'vac', '#eaf4fc', '#cfe3f4');
  return {title: 'Animal and plant cells', caption: 'Both have a nucleus, cytoplasm, cell membrane, mitochondria and ribosomes. Plant cells also have a cellulose cell wall, chloroplasts and a large permanent vacuole containing cell sap.', svg: svg(340, 'An animal cell and a plant cell side by side; shared parts are labelled in the middle and the parts found only in plant cells on the right', defs, ani + pl + lab)};
})();

D['B2.2'] = (() => {
  const p = 'B2-2-';
  let b = `<path d="M118 34L28 196H208Z" fill="#eaf5ee" stroke="${ACC}" stroke-width="2" stroke-linejoin="round"/><path d="M70 120H166M118 120V196" stroke="${ACC}" stroke-width="2"/>`;
  b += T(118, 104, 'I', 'middle', {size: 30, w: 700, fill: ACC}) + T(85, 172, 'A', 'middle', {size: 30, w: 700, fill: ACC}) + T(151, 172, 'M', 'middle', {size: 30, w: 700, fill: ACC});
  b += N(118, 222, 'I = image size', 'middle') + N(118, 240, 'A = actual size', 'middle') + N(118, 258, 'M = magnification', 'middle') + T(118, 286, 'M = I ÷ A', 'middle', {w: 600});
  // drawing of a cheek cell, 60 mm across on the ruler
  b += `<path d="M300 92C330 52 420 44 470 62C512 76 518 120 504 156C490 190 430 196 380 190C320 184 282 160 276 130C272 112 286 104 300 92Z" fill="url(#${p}cell)" stroke="#c27b70" stroke-width="2"/>` + nucG(400, 122, 26, 21, p);
  b += [[330, 100], [450, 80], [470, 160], [340, 160], [430, 172], [490, 118]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.4" fill="#a7766c"/>`).join('');
  b += N(390, 34, 'image: a drawing of a cheek cell', 'middle');
  b += `<path d="M276 130V206M516 112V206" stroke="${LEAD}" stroke-width="1.2" stroke-dasharray="4 4"/>`;
  let ruler = `<rect x="262" y="206" width="268" height="30" rx="3" fill="url(#${p}rul)" stroke="#c6a95e" stroke-width="1.2"/>`;
  for (let mm = 0; mm <= 64; mm++) { const x = 276 + mm * 4; if (x > 526) break; const h = mm % 10 === 0 ? 12 : mm % 5 === 0 ? 8 : 5; ruler += `<line x1="${f(x)}" y1="206" x2="${f(x)}" y2="${206 + h}" stroke="#6b5530" stroke-width="${mm % 10 ? .8 : 1.2}"/>`; if (mm % 10 === 0) ruler += T(x, 232, String(mm / 10), 'middle', {size: 12, w: 500, fill: '#6b5530'}); }
  b += ruler + N(536, 232, 'cm', 'start', {size: 12});
  b += A(312, 256, 276, 256, ACC, 2, 9) + A(480, 256, 516, 256, ACC, 2, 9) + T(396, 261, 'image size = 60 mm', 'middle', {w: 600});
  // actual size and unit conversion
  b += H(630, 70, 'actual size') + T(630, 98, '0.06 mm', 'middle', {size: 20, w: 600, fill: ACC});
  b += `<rect x="572" y="152" width="44" height="34" rx="10" fill="#fff" stroke="#9fcdb0" stroke-width="1.5"/><rect x="646" y="152" width="44" height="34" rx="10" fill="#fff" stroke="#9fcdb0" stroke-width="1.5"/>` + T(594, 175, 'mm', 'middle', {w: 600}) + T(668, 175, 'µm', 'middle', {w: 600});
  b += AQ(600, 148, 631, 122, 662, 148, LEAD, 1.6, 8) + AQ(662, 190, 631, 216, 600, 190, LEAD, 1.6, 8) + N(631, 130, '× 1000', 'middle', {size: 12}) + N(631, 216, '÷ 1000', 'middle', {size: 12});
  b += N(630, 244, '0.06 mm = 60 µm', 'middle');
  b += pill(486, 296, 'M = 60 mm ÷ 0.06 mm = ×1000', 300);
  const defs = orgDefs(p) + rad(p + 'cell', '#fff3f0', '#f4cbc2', .45, .45, .75) + lin(p + 'rul', '#fdf4d8', '#f3e1a8');
  return {title: 'Magnification', caption: 'Magnification = image size ÷ actual size. Measure both in the same unit (usually mm) before dividing. Magnification has no unit: write it as ×100, for example. Extended: 1 mm = 1000 µm.', svg: svg(320, 'Formula triangle for magnification, a drawing of a cell measured with a ruler, and converting millimetres to micrometres', defs, b)};
})();

/* ---------- B3 movement into and out of cells ---------- */
D['B3.1'] = (() => {
  const p = 'B3-1-';
  const r = rng(31);
  let b = `<rect x="20" y="44" width="452" height="190" rx="14" fill="url(#${p}liq)" stroke="#9cc4da" stroke-width="2"/>`;
  const pts = [];
  for (let gx = 0; gx < 20; gx++) for (let gy = 0; gy < 8; gy++) {
    const x = 38 + gx * 21.6 + (r() - .5) * 12, y = 62 + gy * 22.5 + (r() - .5) * 10;
    const dens = 1 - (x - 38) / 420 * .93;
    if (r() < dens * .95) pts.push([x, y]);
  }
  b += pts.map(([x, y]) => ball(x, y, 6.5, p + 'dye')).join('');
  b += [[150, 98], [260, 170], [356, 120]].map(([x, y]) => `<path d="M${x} ${y}l14 -8l-6 16l16 -4l-4 14" fill="none" stroke="${LEAD}" stroke-width="1.2" stroke-dasharray="3 3"/>`).join('');
  b += T(30, 32, 'higher concentration', 'start') + T(462, 32, 'lower concentration', 'end');
  b += BA(60, 264, 432, 264, 30, ACC) + T(236, 270, 'net movement: down the gradient', 'middle', {w: 600, fill: '#fff'});
  b += N(246, 310, 'particles move randomly; more move from left to right than back', 'middle');
  // a cell: oxygen in, carbon dioxide out
  b += H(604, 32, 'Into and out of a cell');
  b += `<circle cx="604" cy="150" r="78" fill="url(#${p}cell)" stroke="#c27b70" stroke-width="2.2"/>` + nucG(616, 160, 22, 19, p);
  const o2 = (x, y) => `<g transform="translate(${x} ${y})"><circle cx="-3.6" r="5" fill="url(#${p}o)"/><circle cx="3.6" r="5" fill="url(#${p}o)"/></g>`;
  const co2 = (x, y) => `<g transform="translate(${x} ${y})"><circle cx="-7" r="4.2" fill="url(#${p}o)"/><circle cx="7" r="4.2" fill="url(#${p}o)"/><circle r="5" fill="url(#${p}c)"/></g>`;
  b += [[510, 70], [526, 248], [698, 82], [500, 150], [700, 230], [540, 50], [680, 266]].map(([x, y]) => o2(x, y)).join('') + o2(590, 110);
  b += [[566, 200], [648, 108], [558, 140], [640, 206]].map(([x, y]) => co2(x, y)).join('') + co2(700, 150);
  b += A(510, 92, 552, 118, '#d9483b', 2, 9) + A(650, 196, 694, 222, '#55636b', 2, 9);
  b += N(520, 300, 'oxygen diffuses in', 'start', {fill: '#b83a2f'}) + N(520, 318, 'carbon dioxide diffuses out', 'start', {fill: '#3e4a50'});
  const defs = orgDefs(p) + lin(p + 'liq', '#f2f9fd', '#dcedf7') + rad(p + 'dye', '#c9a3ec', '#6b3fa0') + rad(p + 'cell', '#fff3f0', '#f6d2cb', .45, .45, .7) + rad(p + 'o', '#ff8f80', '#c4342a') + rad(p + 'c', '#8a949a', '#2f383d');
  return {title: 'Diffusion', caption: 'Particles move randomly, so there is a net movement from a region of higher concentration to a region of lower concentration, down a concentration gradient. Diffusion needs no energy from respiration.', svg: svg(330, 'Dye particles spreading from a crowded region to a sparse one, and oxygen diffusing into a cell while carbon dioxide diffuses out', defs, b)};
})();

D['B3.2'] = (() => {
  const p = 'B3-2-';
  const r = rng(32);
  let b = `<rect x="20" y="44" width="500" height="160" rx="14" fill="url(#${p}liq)" stroke="#9cc4da" stroke-width="2"/>`;
  for (let y = 46; y < 202; y += 22) b += `<rect x="266" y="${y}" width="8" height="14" rx="3" fill="#8f7d5c"/>`;
  const free = (x, y, rr) => !(x > 205 && x < 335 && y > 102 && y < 146) && Math.abs(x - 270) > rr + 6;
  const place = (n, x0, x1, rr, list, avoid = []) => { let k = 0, tries = 0; while (k < n && tries++ < 5000) { const x = x0 + r() * (x1 - x0), y = 58 + r() * 132; if (free(x, y, rr) && list.concat(avoid).every(([a, c, q]) => (a - x) ** 2 + (c - y) ** 2 > (q + rr + 3) ** 2)) { list.push([x, y, rr]); k++; } } return list; };
  const big = [[494, 120, 11]];
  place(3, 34, 256, 11, big); place(8, 284, 506, 11, big);
  const small = [[500, 74, 4.5]];
  place(46, 32, 258, 4.5, small, big); place(17, 282, 508, 4.5, small, big);
  b += big.map(([x, y]) => ball(x, y, 11, p + 'sol')).join('') + small.map(([x, y]) => ball(x, y, 4.5, p + 'w')).join('');
  b += BA(212, 124, 330, 124, 22, '#2f7fc4', {op: .92}) + T(262, 129, 'water', 'middle', {w: 600, fill: '#fff', size: 13});
  b += L(270, 28, 'middle', 270, 46, 'partially permeable membrane');
  b += T(145, 226, 'dilute solution', 'middle', {w: 600}) + N(145, 244, 'higher water potential', 'middle');
  b += T(395, 226, 'concentrated solution', 'middle', {w: 600}) + N(395, 244, 'lower water potential', 'middle');
  b += L(536, 80, 'start', 504, 74, 'water molecule') + L(536, 126, 'start', 506, 120, 'solute molecule') + N(536, 160, 'too big to pass', 'start') + N(536, 176, 'through the pores', 'start');
  // plant cells in different solutions
  b += `<line x1="20" y1="258" x2="700" y2="258" stroke="#dbe7df" stroke-width="1.2"/>` + N(20, 280, 'Plant cells (Extended)', 'start', {w: 600, fill: INK});
  const cell = (cx, kind) => {
    const y = 290, h = 78, m = y + h / 2;
    let g = `<rect x="${cx - 70}" y="${y}" width="140" height="${h}" rx="8" fill="${kind === 'p' ? '#fbf3d0' : '#eef7e2'}" stroke="#4f8a34" stroke-width="3"/>`;
    if (kind === 't') g += `<rect x="${cx - 65}" y="${y + 5}" width="130" height="${h - 10}" rx="6" fill="#e3f3d4" stroke="#7fae5f" stroke-width="1.4"/><rect x="${cx - 52}" y="${y + 13}" width="104" height="${h - 26}" rx="16" fill="url(#${p}vac)" stroke="#7ea3c9" stroke-width="1.4"/>` + A(cx - 98, m, cx - 56, m, '#2f7fc4', 2, 8) + A(cx + 98, m, cx + 56, m, '#2f7fc4', 2, 8);
    if (kind === 'f') g += `<path d="M${cx - 65} ${y + 5}Q${cx} ${y + 13} ${cx + 65} ${y + 5}Q${cx + 59} ${m} ${cx + 65} ${y + h - 5}Q${cx} ${y + h - 13} ${cx - 65} ${y + h - 5}Q${cx - 59} ${m} ${cx - 65} ${y + 5}Z" fill="#e3f3d4" stroke="#7fae5f" stroke-width="1.4"/><rect x="${cx - 40}" y="${m - 19}" width="80" height="38" rx="13" fill="url(#${p}vac)" stroke="#7ea3c9" stroke-width="1.4"/>`;
    if (kind === 'p') g += `<path d="M${cx - 44} ${m - 26}C${cx - 20} ${m - 34} ${cx + 30} ${m - 32} ${cx + 46} ${m - 22}C${cx + 58} ${m - 12} ${cx + 54} ${m + 20} ${cx + 36} ${m + 25}C${cx + 10} ${m + 31} ${cx - 30} ${m + 30} ${cx - 46} ${m + 20}C${cx - 58} ${m + 8} ${cx - 58} ${m - 16} ${cx - 44} ${m - 26}Z" fill="#e3f3d4" stroke="#7fae5f" stroke-width="1.4"/><ellipse cx="${cx}" cy="${m}" rx="28" ry="14" fill="url(#${p}vac)" stroke="#7ea3c9" stroke-width="1.4"/>` + A(cx + 44, m, cx + 92, m, '#2f7fc4', 2, 8) + A(cx - 46, m, cx - 94, m, '#2f7fc4', 2, 8);
    return g;
  };
  b += cell(110, 't') + cell(360, 'f') + cell(610, 'p');
  b += T(110, 390, 'turgid', 'middle', {w: 600}) + N(110, 406, 'in water: water moves in', 'middle');
  b += T(360, 390, 'flaccid', 'middle', {w: 600}) + N(360, 406, 'has lost water: soft, not firm', 'middle');
  b += T(610, 390, 'plasmolysed', 'middle', {w: 600}) + N(610, 406, 'in strong solution: membrane', 'middle');
  b += N(610, 422, 'pulls away from the cell wall', 'middle');
  const defs = lin(p + 'liq', '#f2f9fd', '#dcedf7') + rad(p + 'w', '#9fd2f5', '#2f7fc4') + rad(p + 'sol', '#ffe08a', '#e0a020') + lin(p + 'vac', '#eaf4fc', '#cfe3f4');
  return {title: 'Osmosis', caption: 'Water molecules move by osmosis from a dilute solution (high water potential) to a more concentrated solution (low water potential) through a partially permeable membrane. The large solute molecules cannot pass through.', svg: svg(432, 'Water molecules crossing a partially permeable membrane from a dilute to a concentrated solution, and plant cells that are turgid, flaccid and plasmolysed', defs, b)};
})();

D['B3.3'] = (() => {
  const p = 'B3-3-';
  const r = rng(33);
  let b = `<rect x="16" y="44" width="282" height="236" rx="12" fill="url(#${p}soil)"/><rect x="332" y="44" width="372" height="236" rx="12" fill="url(#${p}cyto)"/>`;
  for (let y = 50; y <= 276; y += 12) {
    if (y > 140 && y < 222) continue;
    b += `<path d="M300 ${y}h9M300 ${y + 3}h9M330 ${y}h-9M330 ${y + 3}h-9" stroke="#c9a86a" stroke-width="1.3"/><circle cx="300" cy="${y + 1.5}" r="5.5" fill="url(#${p}head)"/><circle cx="330" cy="${y + 1.5}" r="5.5" fill="url(#${p}head)"/>`;
  }
  b += `<path d="M292 146C282 160 284 206 292 218C300 228 330 228 338 218C346 206 348 160 338 146C330 136 300 136 292 146Z" fill="url(#${p}prot)" stroke="#2f5f8e" stroke-width="1.8"/><path d="M308 146V218M322 146V218" stroke="#2f5f8e" stroke-width="1.2" opacity=".6"/>`;
  b += ball(315, 182, 7, p + 'ion');
  const ions = (n, x0, x1, list = []) => { let tries = 0; while (list.length < n && tries++ < 5000) { const x = x0 + r() * (x1 - x0), y = 64 + r() * 200; if (list.every(([a, c]) => (a - x) ** 2 + (c - y) ** 2 > 420) && !(x > 440 && y > 170) && !(x > 380 && y > 205) && !(x > 180 && y > 170 && y < 205)) list.push([x, y]); } return list; };
  b += ions(5, 40, 270).map(([x, y]) => ball(x, y, 7, p + 'ion')).join('');
  b += ions(20, 352, 690).map(([x, y]) => ball(x, y, 7, p + 'ion')).join('');
  b += AQ(210, 196, 262, 182, 300, 182, '#d07a1c', 2.4, 10) + AQ(332, 182, 372, 182, 410, 196, '#d07a1c', 2.4, 10);
  b += mitoG(520, 246, 36, 17, -6, p);
  b += AQ(486, 236, 400, 224, 346, 206, '#e0a92e', 2.4, 10, '5 4');
  b += N(568, 242, 'respiration', 'start') + N(568, 258, 'releases energy', 'start');
  b += T(150, 32, 'soil water: low concentration', 'middle') + T(315, 32, 'membrane', 'middle', {size: 13, w: 500, fill: NOTE}) + T(518, 32, 'cytoplasm: high concentration', 'middle');
  b += L(170, 256, 'end', 290, 206, 'carrier protein');
  b += L(560, 200, 'start', 524, 232, 'mitochondrion');
  b += pill(360, 304, 'low → high: against the concentration gradient', 410);
  const defs = orgDefs(p) + lin(p + 'soil', '#f7f1e3', '#ece0c4') + lin(p + 'cyto', '#f2f9ea', '#e1f0d2') + rad(p + 'head', '#f8e6bf', '#d2a95a') + rad(p + 'prot', '#b8d8f3', '#5d94c8', .4, .35, .8) + rad(p + 'ion', '#ffd08a', '#d07a1c');
  return {title: 'Active transport', caption: 'Active transport moves particles across a membrane from a lower to a higher concentration, against the concentration gradient. Carrier proteins in the membrane do this using energy from respiration. Root hair cells take up mineral ions this way.', svg: svg(326, 'A carrier protein in a cell membrane moving mineral ions from soil water, where they are few, into the cytoplasm, where there are many, using energy from respiration', defs, b)};
})();

/* ---------- B4 biological molecules ---------- */
D['B4.1'] = (() => {
  const p = 'B4-1-';
  const tube = (x, top, bot, liq, g, o = {}) => {
    const r = 15, yl = liq;
    return `<path d="M${x - r} ${top}V${bot - r}A${r} ${r} 0 0 0 ${x + r} ${bot - r}V${top}" fill="#f4fafd" fill-opacity=".7" stroke="none"/>`
      + `<path d="M${x - r + 2} ${yl + 3}Q${x} ${yl - 2} ${x + r - 2} ${yl + 3}V${bot - r}A${r - 2} ${r - 2} 0 0 1 ${x - r + 2} ${bot - r}Z" fill="url(#${g})"/>`
      + (o.speck ? (() => { const q = rng(41); return Array.from({length: 34}, () => `<circle cx="${f(x - 10 + q() * 20)}" cy="${f(yl + 8 + q() * (bot - yl - 22))}" r="${f(1 + q() * 1.4)}" fill="#fff" opacity=".9"/>`).join(''); })() : '')
      + `<path d="M${x - r} ${top}V${bot - r}A${r} ${r} 0 0 0 ${x + r} ${bot - r}V${top}" fill="none" stroke="#8fb7cf" stroke-width="1.8"/><path d="M${x - r - 3} ${top}h${2 * r + 6}" stroke="#8fb7cf" stroke-width="2.5" stroke-linecap="round"/><path d="M${x - 9} ${top + 10}V${bot - 22}" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>`;
  };
  const tests = [
    ['Starch', 'add iodine solution', 'pi', 'ni', 'blue-black', '#2a2f5a'],
    ['Reducing sugar', 'Benedict’s, then heat', 'pb', 'nb', 'brick-red', '#c4502a'],
    ['Protein', 'add biuret solution', 'pp', 'np', 'purple', '#7b3fae'],
    ['Fats and oils', 'ethanol, then water', 'pe', 'ne', 'cloudy white', '#6f7a76']
  ];
  let b = '';
  tests.forEach(([name, how, g1, g2, res, rc], i) => {
    const gx = 16 + 86 + i * 172;
    if (i) b += `<line x1="${gx - 86}" y1="20" x2="${gx - 86}" y2="300" stroke="#e3ece6" stroke-width="1.2"/>`;
    b += T(gx, 34, name, 'middle', {w: 600, size: 16}) + N(gx, 54, how, 'middle');
    if (i === 1) b += `<path d="M${gx + 2} 150V236Q${gx + 2} 244 ${gx + 10} 244H${gx + 66}Q${gx + 74} 244 ${gx + 74} 236V150" fill="url(#${p}bath)" stroke="#8fb7cf" stroke-width="1.8"/><path d="M${gx + 4} 166H${gx + 72}" stroke="#7fb3d6" stroke-width="1.2"/>`;
    b += tube(gx - 38, 76, 232, 140, p + g1) + tube(gx + 38, 76, 232, 140, p + g2, {speck: i === 3});
    if (i === 1) b += `<path d="M${gx + 2} 166V236Q${gx + 2} 244 ${gx + 10} 244H${gx + 66}Q${gx + 74} 244 ${gx + 74} 236V166Z" fill="#cfe6f5" fill-opacity=".45"/>` + [gx + 16, gx + 60].map(x => `<path d="M${x} 158q-5 -8 0 -14t0 -14" fill="none" stroke="#9fb9c9" stroke-width="1.5" stroke-linecap="round"/>`).join('');
    b += A(gx - 18, 160, gx + 16, 160, LEAD, 2, 8);
    b += N(gx - 38, 262, 'before', 'middle') + N(gx + 38, 262, i === 1 ? 'after (hot)' : 'after', 'middle');
    b += T(gx, 290, res, 'middle', {w: 600, fill: rc});
  });
  // Benedict's colour range
  b += ['#3d7fd6', '#4aa35a', '#e2c434', '#e9892e', '#c4502a'].map((c, k) => `<rect x="${206 + k * 28}" y="304" width="24" height="12" rx="3" fill="${c}"/>`).join('') + N(274, 334, 'more sugar →', 'middle');
  const defs = lin(p + 'pi', '#e7a75a', '#b8711f', false) + lin(p + 'ni', '#3e4478', '#1b1e3c', false) + lin(p + 'pb', '#7fb2ee', '#2f6fc4', false) + lin(p + 'nb', '#e2774c', '#ab3e1c', false)
    + lin(p + 'pp', '#a7c6f2', '#5b8fd9', false) + lin(p + 'np', '#b685dc', '#6e35a3', false) + lin(p + 'pe', '#fbfdfe', '#e4eef4', false) + lin(p + 'ne', '#efeee6', '#cfcdc2', false) + lin(p + 'bath', '#f4fafd', '#e1eff8');
  return {title: 'Food tests', caption: 'Starch: iodine solution turns from orange-brown to blue-black. Reducing sugar: heat with Benedict’s solution; blue turns green, yellow, orange or brick-red. Protein: biuret solution turns from blue to purple. Fats and oils: shake with ethanol, then add water; a cloudy white emulsion forms.', svg: svg(344, 'Four food tests shown as test tubes before and after a positive result: iodine, Benedict’s, biuret and the ethanol emulsion test', defs, b)};
})();

/* ---------- B5 enzymes ---------- */
D['B5.1'] = (() => {
  const p = 'B5-1-';
  const enz = (x, y, s = .78, warped = false) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="${warped ? 'M-50 -40H-24C-30 -30 -8 -26 -10 -14C-4 -24 14 -14 22 -32C26 -38 30 -40 50 -40' : 'M-50 -40H-16V-22L0 -6L16 -22V-40H50'}C62 -40 64 -30 62 -10C60 20 40 40 0 42C-40 40 -60 20 -62 -10C-64 -30 -62 -40 -50 -40Z" fill="url(#${p}enz)" stroke="#2b6e3f" stroke-width="2.2" stroke-linejoin="round"/></g>`;
  const sub = (x, y, s = .78, part = 0, rot = 0) => { const pts = part === 1 ? '-14,-36 -1,-36 -1,-9 -14,-22' : part === 2 ? '1,-36 14,-36 14,-22 1,-9' : '-14,-36 14,-36 14,-22 0,-8 -14,-22'; return `<g transform="translate(${x} ${y}) scale(${s}) rotate(${rot})"><polygon points="${pts}" fill="url(#${p}sub)" stroke="#a8600e" stroke-width="2.2" stroke-linejoin="round"/></g>`; };
  let b = enz(76, 150) + sub(76, 100) + A(76, 88, 76, 104, LEAD, 1.6, 7);
  b += enz(206, 150) + sub(206, 150);
  b += enz(336, 150) + sub(318, 112, .78, 1, -25) + sub(356, 112, .78, 2, 25);
  b += A(128, 150, 152, 150, LEAD, 2, 9) + A(258, 150, 282, 150, LEAD, 2, 9);
  b += T(76, 54, 'substrate', 'middle');
  b += T(336, 54, 'products', 'middle');
  b += T(76, 204, 'enzyme', 'middle') + T(206, 204, 'enzyme–substrate', 'middle') + T(206, 221, 'complex', 'middle') + T(336, 204, 'enzyme', 'middle') + N(336, 221, 'unchanged, reused', 'middle');
  b += L(150, 104, 'start', 88, 136, 'active site');
  // denatured
  b += `<line x1="20" y1="244" x2="396" y2="244" stroke="#e3ece6" stroke-width="1.2"/>`;
  b += enz(76, 320, .74, true) + sub(76, 262, .74) + `<path d="M98 268l12 12M110 268l-12 12" stroke="#d9483b" stroke-width="2.6" stroke-linecap="round"/>`;
  b += T(150, 276, 'denatured', 'start', {w: 600}) + N(150, 296, 'too hot, or the wrong pH: the', 'start') + N(150, 312, 'active site changes shape, so', 'start') + N(150, 328, 'the substrate no longer fits', 'start');
  // graph
  const ox = 452, oy = 296, gw = 240, gh = 216;
  b += `<path d="M${ox} ${oy - gh}V${oy}H${ox + gw}" fill="none" stroke="#3d5248" stroke-width="1.8"/>`;
  for (let t = 0; t <= 60; t += 10) { const x = ox + t * 4; b += `<line x1="${x}" y1="${oy}" x2="${x}" y2="${oy + 5}" stroke="#3d5248" stroke-width="1.4"/>` + T(x, oy + 20, String(t), 'middle', {size: 12, w: 400, fill: NOTE}); }
  b += `<path d="M${ox} ${oy - 6}C522 ${oy - 22} 566 168 588 110Q598 84 609 110C622 146 638 238 650 ${oy}" fill="none" stroke="${ACC}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`;
  b += `<path d="M600 ${oy}V96" stroke="${LEAD}" stroke-width="1.2" stroke-dasharray="4 4"/>` + T(600, 84, 'optimum ≈ 37 °C', 'middle', {w: 600, size: 14});
  b += N(466, 120, 'warmer: more', 'start') + N(466, 136, 'kinetic energy,', 'start') + N(466, 152, 'more collisions', 'start') + N(634, 176, 'denatured', 'start');
  b += T(ox + gw / 2, oy + 42, 'temperature / °C', 'middle', {size: 14}) + `<text transform="translate(${ox - 14} ${oy - gh / 2}) rotate(-90)" text-anchor="middle" font-size="14" font-weight="500" style="fill:${INK}">rate of reaction</text>`;
  const defs = rad(p + 'enz', '#a6dcb2', '#4a9e62', .4, .35, .8) + rad(p + 'sub', '#ffd690', '#e08a1c', .4, .35, .8);
  return {title: 'Enzymes and temperature', caption: 'The substrate fits the active site like a key in a lock. Rate rises with temperature to the optimum (about 37 °C for human enzymes); above it the active site changes shape, the enzyme is denatured and the rate falls.', svg: svg(352, 'Lock and key model: substrate, enzyme–substrate complex and products, a denatured enzyme, and a graph of rate against temperature with an optimum near 37 °C', defs, b)};
})();

/* ---------- B6 plant nutrition ---------- */
const leafPath = (x, y, len, wid, ang) => `<g transform="translate(${x} ${y}) rotate(${ang})"><path d="M0 0C${len * .25} ${-wid} ${len * .7} ${-wid} ${len} 0C${len * .7} ${wid} ${len * .25} ${wid} 0 0Z"/><path d="M0 0L${len * .92} 0" fill="none" stroke-width="1.2"/></g>`;
D['B6.1'] = (() => {
  const p = 'B6-1-';
  let b = `<rect x="16" y="16" width="456" height="330" rx="16" fill="url(#${p}sky)"/><path d="M16 286H472V330Q472 346 456 346H32Q16 346 16 330Z" fill="url(#${p}soil)"/>`;
  // sun
  b += Array.from({length: 12}, (_, i) => { const a = i * Math.PI / 6; return `<line x1="${f(70 + 38 * Math.cos(a))}" y1="${f(70 + 38 * Math.sin(a))}" x2="${f(70 + 50 * Math.cos(a))}" y2="${f(70 + 50 * Math.sin(a))}" stroke="#f0b429" stroke-width="3" stroke-linecap="round"/>`; }).join('') + `<circle cx="70" cy="70" r="30" fill="url(#${p}sun)"/>`;
  // roots
  b += `<g stroke="#b9925e" stroke-width="2.2" fill="none" stroke-linecap="round"><path d="M262 286C260 300 256 312 246 332M262 290C268 304 280 312 296 322M258 296C248 300 232 306 214 310M264 300C266 314 270 324 272 340M246 332l-10 6M296 322l12 2M214 310l-8 8"/></g>`;
  // stem and leaves
  b += `<path d="M262 288C258 230 268 170 262 96" fill="none" stroke="#4d8a3a" stroke-width="6" stroke-linecap="round"/>`;
  b += `<g fill="url(#${p}leaf)" stroke="#2f6b28" stroke-width="1.6">${leafPath(262, 230, 110, 34, 200)}${leafPath(262, 190, 120, 36, -18)}${leafPath(263, 140, 110, 32, 196)}${leafPath(263, 110, 96, 28, -40)}</g>`;
  // light, carbon dioxide, oxygen, water
  b += [[100, 92, 170, 140], [108, 72, 196, 104], [92, 110, 150, 184]].map(([a, c, d, e]) => A(a, c, d, e, '#e9a91c', 2.6, 11)).join('') + T(30, 150, 'light', 'start', {w: 600, fill: '#b9800f'});
  b += A(444, 74, 352, 100, '#55636b', 2.6, 11) + T(456, 44, 'carbon dioxide', 'end', {w: 600}) + N(456, 60, 'from the air', 'end');
  b += A(360, 226, 430, 254, '#2f8fd0', 2.6, 11) + T(456, 280, 'oxygen out', 'end', {w: 600, fill: '#1f6fa8'});
  b += A(250, 330, 250, 252, '#2f7fc4', 3, 11) + T(204, 314, 'water', 'end', {w: 600, fill: '#1f6fa8'}) + N(204, 330, 'from soil, up xylem', 'end');
  // zoom into a cell
  b += `<path d="M330 186L494 140M330 196L500 214" stroke="${LEAD}" stroke-width="1" stroke-dasharray="4 4"/><circle cx="330" cy="191" r="7" fill="none" stroke="${LEAD}" stroke-width="1.2"/>`;
  b += `<circle cx="596" cy="166" r="104" fill="#f4fbef" stroke="${LEAD}" stroke-width="1.5"/>`;
  b += `<rect x="540" y="78" width="112" height="176" rx="22" fill="#d6edc4" stroke="#4f8a34" stroke-width="2.5"/><rect x="560" y="104" width="72" height="124" rx="16" fill="url(#${p}vac)" stroke="#7ea3c9" stroke-width="1.3"/>`;
  b += [[550, 100], [550, 136], [550, 172], [550, 208], [550, 240], [642, 96], [642, 132], [642, 168], [642, 204], [642, 238], [596, 90], [596, 242]].map(([x, y], i) => chlG(x, y, 9, 5, i > 9 ? 0 : 90, p)).join('');
  b += T(596, 300, 'chloroplasts', 'middle', {w: 600}) + N(596, 318, 'chlorophyll absorbs light;', 'middle') + N(596, 334, 'glucose is made here', 'middle');
  // word equation
  b += `<rect x="40" y="358" width="640" height="46" rx="23" fill="#e8f4ec" stroke="#9fcdb0" stroke-width="1.2"/>` + T(290, 387, 'carbon dioxide + water', 'end', {w: 600}) + A(304, 382, 418, 382, ACC, 2.2, 10) + N(361, 375, 'light', 'middle', {size: 12}) + N(361, 398, 'chlorophyll', 'middle', {size: 12}) + T(432, 387, 'glucose + oxygen', 'start', {w: 600});
  const defs = orgDefs(p) + lin(p + 'sky', '#e3f1fb', '#f6fbf2') + lin(p + 'soil', '#c9a477', '#a47a4c') + rad(p + 'sun', '#fff3b0', '#f4b81f', .4, .4, .7) + lin(p + 'leaf', '#8fd06f', '#4a9a3a') + lin(p + 'vac', '#eaf4fc', '#cfe3f4');
  return {title: 'Photosynthesis', caption: 'Plants make glucose from carbon dioxide and water using light energy absorbed by chlorophyll. Oxygen is released as a by-product.', svg: svg(414, 'A plant in sunlight taking in carbon dioxide and water and giving out oxygen, with a close-up of a leaf cell full of chloroplasts and the word equation', defs, b)};
})();

D['B6.2'] = (() => {
  const p = 'B6-2-';
  const r = rng(62);
  const X0 = 16, X1 = 520;
  let b = `<defs><clipPath id="${p}clip"><rect x="${X0}" y="40" width="${X1 - X0}" height="290"/></clipPath></defs>`;
  b += `<rect x="${X0}" y="40" width="${X1 - X0}" height="290" fill="#f7fbf3"/>`;
  let g = '';
  // spongy mesophyll
  for (let row = 0; row < 4; row++) for (let col = 0; col < 14; col++) {
    const x = X0 + 14 + col * 38 + (row % 2) * 18 + (r() - .5) * 8, y = 196 + row * 30 + (r() - .5) * 6;
    if ((x - 400) ** 2 + (y - 238) ** 2 < 52 ** 2) continue;
    if (Math.abs(x - 474) < 18 && Math.abs(y - 250) < 16) continue;
    if (Math.abs(x - 230) < 26 && y > 270) continue;
    g += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(15 + r() * 4)}" ry="${f(11 + r() * 3)}" transform="rotate(${f((r() - .5) * 40)} ${f(x)} ${f(y)})" fill="#e3f2d3" stroke="#6a9b52" stroke-width="1.3"/>` + chlG(x - 6, y - 3, 4.5, 2.6, 20, p) + chlG(x + 6, y + 4, 4.5, 2.6, -20, p);
  }
  // palisade mesophyll
  for (let i = 0; i < 17; i++) {
    const x = X0 + 2 + i * 30;
    g += `<rect x="${x}" y="76" width="27" height="104" rx="12" fill="#d6edc4" stroke="#5e914a" stroke-width="1.3"/>`;
    for (let k = 0; k < 6; k++) g += chlG(x + 6, 88 + k * 15, 4.5, 2.7, 90, p) + chlG(x + 21, 95 + k * 15, 4.5, 2.7, 90, p);
  }
  // epidermis
  const epi = (y, h) => { let s = ''; for (let x = X0 - 10; x < X1; x += 34) s += `<rect x="${x}" y="${y}" width="33" height="${h}" rx="5" fill="#f2f8ee" stroke="#8ab07a" stroke-width="1.2"/>`; return s; };
  g += epi(46, 28);
  g += `<rect x="${X0}" y="40" width="${X1 - X0}" height="6" fill="#efe39a"/>`;
  // lower epidermis with a stoma
  let lo = '';
  for (let x = X0 - 10; x < X1; x += 34) { if (x > 200 && x < 250) continue; lo += `<rect x="${x}" y="298" width="33" height="26" rx="5" fill="#f2f8ee" stroke="#8ab07a" stroke-width="1.2"/>`; }
  g += lo + `<rect x="${X0}" y="324" width="${X1 - X0}" height="5" fill="#efe39a"/>`;
  g += `<path d="M206 300C214 296 224 298 226 304C228 312 226 320 222 326C214 330 206 326 204 318Z" fill="#a9d98b" stroke="#3f7a2c" stroke-width="1.5"/><path d="M254 300C246 296 236 298 234 304C232 312 234 320 238 326C246 330 254 326 256 318Z" fill="#a9d98b" stroke="#3f7a2c" stroke-width="1.5"/>`;
  g += chlG(214, 312, 4, 2.4, 70, p) + chlG(246, 312, 4, 2.4, -70, p);
  // vascular bundle
  g += `<circle cx="400" cy="238" r="44" fill="#f6f1df" stroke="#a3a56a" stroke-width="1.5"/>`;
  g += [[384, 212, 8], [402, 206, 9], [420, 214, 8], [392, 230, 7], [412, 228, 7.5], [376, 228, 6]].map(([x, y, rr]) => `<circle cx="${x}" cy="${y}" r="${rr}" fill="#eaf2fb" stroke="#3f6f9e" stroke-width="2.4"/>`).join('');
  g += [[380, 252], [392, 258], [404, 260], [416, 254], [426, 246], [386, 266], [398, 270], [410, 268], [420, 262], [372, 244]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.6" fill="#f7dfbf" stroke="#b07a3a" stroke-width="1.2"/>`).join('');
  b += `<g clip-path="url(#${p}clip)">${g}</g><rect x="${X0}" y="40" width="${X1 - X0}" height="290" fill="none" stroke="#5e914a" stroke-width="1.2"/>`;
  // light and carbon dioxide
  b += [70, 130, 190].map(x => A(x, 6, x, 34, '#e9a91c', 2.4, 9)).join('') + T(200, 24, 'light', 'start', {w: 600, fill: '#b9800f', size: 14});
  b += A(230, 372, 230, 326, '#55636b', 2.4, 10) + N(244, 368, 'carbon dioxide in, oxygen and water vapour out', 'start');
  // labels
  const lx = 540;
  b += L(lx, 38, 'start', 505, 43, 'waxy cuticle') + L(lx, 66, 'start', 505, 60, 'upper epidermis') + L(lx, 122, 'start', 505, 120, 'palisade mesophyll', {note: 'most chloroplasts'}) + L(lx, 178, 'start', 500, 202, 'spongy mesophyll');
  b += L(lx, 206, 'start', 474, 250, 'air space') + L(lx, 234, 'start', 418, 214, 'xylem') + L(lx, 262, 'start', 418, 258, 'phloem') + L(lx, 314, 'start', 505, 311, 'lower epidermis');
  b += L(150, 350, 'end', 210, 318, 'guard cell') + L(150, 386, 'end', 230, 320, 'stoma');
  const defs = orgDefs(p);
  return {title: 'Inside a leaf', caption: 'Light passes through the transparent upper epidermis to the palisade mesophyll, where most chloroplasts are. Air spaces in the spongy mesophyll let carbon dioxide reach the cells; stomata, opened and closed by guard cells, let gases in and out.', svg: svg(400, 'Cross-section of a leaf: cuticle, upper epidermis, palisade and spongy mesophyll, air spaces, a vascular bundle with xylem and phloem, lower epidermis, guard cells and a stoma', defs, b)};
})();

/* ---------- B7 human nutrition ---------- */
D['B7.1'] = (() => {
  const p = 'B7-1-';
  const cx = 172, cy = 186, R = 140;
  const pt = (a, r) => [cx + r * Math.sin(a * Math.PI / 180), cy - r * Math.cos(a * Math.PI / 180)];
  const sector = (a1, a2, fill) => { const [x1, y1] = pt(a1, R - 14), [x2, y2] = pt(a2, R - 14); return `<path d="M${cx} ${cy}L${f(x1)} ${f(y1)}A${R - 14} ${R - 14} 0 ${a2 - a1 > 180 ? 1 : 0} 1 ${f(x2)} ${f(y2)}Z" fill="${fill}" stroke="#fff" stroke-width="3"/>`; };
  let b = `<circle cx="${cx}" cy="${cy + 4}" r="${R}" fill="#dfe6e2"/><circle cx="${cx}" cy="${cy}" r="${R}" fill="url(#${p}plate)" stroke="#c9d3ce" stroke-width="1.5"/>`;
  b += sector(0, 110, '#f6e3b6') + sector(110, 230, '#d4ecc0') + sector(230, 296, '#f6d0c6') + sector(296, 338, '#dbe8f6') + sector(338, 360, '#fbefb4');
  const ic = (a, r) => pt(a, r).map(f);
  // carbohydrate: bread slice
  let [x, y] = ic(52, 74);
  b += `<g transform="translate(${x} ${y}) rotate(12)"><path d="M-24 22V-6C-34 -10 -32 -30 -14 -30C-6 -36 6 -36 14 -30C32 -30 34 -10 24 -6V22Z" fill="#f0c27a" stroke="#b07a32" stroke-width="2"/><path d="M-18 18V-4C-26 -8 -24 -24 -12 -24C-4 -29 4 -29 12 -24C24 -24 26 -8 18 -4V18Z" fill="#fbe7bf"/></g>`;
  // fruit and vegetables
  [x, y] = ic(168, 76);
  b += `<g transform="translate(${x} ${y})"><circle cx="-14" cy="6" r="17" fill="url(#${p}orange)" stroke="#c46a12" stroke-width="1.5"/><path d="M-14 -11v-4" stroke="#4d8a3a" stroke-width="2"/><g fill="#5fae4a" stroke="#2f6b28" stroke-width="1.3"><circle cx="16" cy="-6" r="9"/><circle cx="26" cy="0" r="9"/><circle cx="10" cy="4" r="9"/><circle cx="21" cy="8" r="8"/></g><path d="M18 12L16 30M20 12L24 30" stroke="#6f9a4a" stroke-width="4" stroke-linecap="round"/></g>`;
  // protein: fish and an egg
  [x, y] = ic(263, 78);
  b += `<g transform="translate(${x} ${y})"><path d="M-22 -8C-10 -20 14 -18 22 -8L32 -18V2L22 -8" fill="#f2a08a" stroke="#c0604a" stroke-width="1.6" stroke-linejoin="round"/><path d="M-22 -8C-10 4 14 2 22 -8" fill="#f2a08a" stroke="#c0604a" stroke-width="1.6"/><circle cx="-12" cy="-10" r="2" fill="#40302a"/><ellipse cx="2" cy="18" rx="14" ry="10" fill="#fff" stroke="#d8cdb8" stroke-width="1.4"/><circle cx="4" cy="18" r="5.5" fill="#f6c33c"/></g>`;
  // dairy: glass of milk
  [x, y] = ic(317, 90);
  b += `<g transform="translate(${x} ${y})"><path d="M-11 -18H11L8 18H-8Z" fill="#fff" stroke="#9cb4c4" stroke-width="1.6"/><path d="M-10 -10H10L8 18H-8Z" fill="#f7f9fb"/></g>`;
  // fats and oils: an oil drop
  [x, y] = ic(349, 100);
  b += `<g transform="translate(${x} ${y})"><path d="M0 -14C6 -4 10 2 10 7A10 10 0 0 1 -10 7C-10 2 -6 -4 0 -14Z" fill="url(#${p}oil)" stroke="#c99a12" stroke-width="1.4"/></g>`;
  // water
  b += `<g transform="translate(296 312)"><path d="M-13 -24H13L9 24H-9Z" fill="#e3f1fb" stroke="#8fb7cf" stroke-width="1.6"/><path d="M-11 -10H11L9 24H-9Z" fill="#b9dcf3"/></g>`;
  const lx = 340;
  const key = (y, fill, stroke, name, note) => `<circle cx="${lx + 8}" cy="${y - 5}" r="9" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>` + T(lx + 26, y, name, 'start') + N(lx + 26, y + 17, note, 'start');
  b += key(60, '#f6e3b6', '#c9a75e', 'carbohydrates', 'energy: bread, rice, pasta') + key(112, '#d4ecc0', '#7fae5f', 'fruit and vegetables', 'vitamin C and fibre') + key(164, '#f6d0c6', '#d08a7a', 'proteins', 'growth, repair; iron')
    + key(216, '#dbe8f6', '#8fb0d4', 'dairy', 'calcium, vitamin D') + key(268, '#fbefb4', '#d6b53a', 'fats and oils', 'energy store, insulation') + key(320, '#b9dcf3', '#7fb3d6', 'water', 'solvent; needed by all cells');
  // deficiency cards
  const card = (y, title, l1, l2, l3) => `<rect x="548" y="${y}" width="156" height="104" rx="14" fill="#fff6f2" stroke="#efc3b4" stroke-width="1.2"/><rect x="548" y="${y}" width="156" height="30" rx="14" fill="#f6d6cb"/><rect x="548" y="${y + 16}" width="156" height="14" fill="#f6d6cb"/>` + T(626, y + 21, title, 'middle', {w: 600}) + N(626, y + 52, l1, 'middle', {fill: INK}) + N(626, y + 70, l2, 'middle') + N(626, y + 88, l3, 'middle');
  b += T(626, 40, 'Deficiency diseases', 'middle', {w: 600, size: 14, fill: NOTE});
  b += card(56, 'Scurvy', 'lack of vitamin C', 'bleeding gums,', 'slow wound healing') + card(178, 'Rickets', 'lack of vitamin D', 'or calcium: soft,', 'weak, bent bones');
  b += pill(360, 362, 'Balanced diet: every nutrient, in the right amounts', 430);
  const defs = rad(p + 'plate', '#ffffff', '#eef2f0', .45, .4, .7) + rad(p + 'orange', '#ffc46b', '#ee8a1c') + rad(p + 'oil', '#fff2a6', '#f0c21f');
  return {title: 'A balanced diet', caption: 'A balanced diet has all the nutrients in the right amounts. Lack of vitamin C causes scurvy; lack of vitamin D (or calcium) causes rickets.', svg: svg(388, 'A plate divided into food groups with what each provides, a glass of water, and cards for scurvy and rickets', defs, b)};
})();

D['B7.2'] = (() => {
  const p = 'B7-2-';
  let b = '';
  // body outline
  b += `<path d="M330 92Q332 104 312 108C270 114 236 124 228 150C220 180 226 260 232 330C236 380 246 420 250 440H470C474 420 484 380 488 330C494 260 500 180 492 150C484 124 450 114 408 108Q388 104 390 92Z" fill="#fdf4ef" stroke="#e8d3c8" stroke-width="2"/><circle cx="360" cy="52" r="40" fill="#fdf4ef" stroke="#e8d3c8" stroke-width="2"/>`;
  // salivary glands and mouth
  b += `<ellipse cx="331" cy="78" rx="9" ry="6" fill="#f0b8a8" stroke="#c27b70" stroke-width="1.4"/><ellipse cx="389" cy="78" rx="9" ry="6" fill="#f0b8a8" stroke="#c27b70" stroke-width="1.4"/><path d="M348 70Q360 78 372 70Q360 74 348 70Z" fill="#c9584c" stroke="#9b3a30" stroke-width="1.4"/>`;
  // large intestine
  const colon = 'M318 384C300 384 290 372 290 352V262C290 250 298 244 312 244H408C422 244 430 250 430 262V356C430 376 414 386 396 386C380 386 368 380 362 394V428';
  b += `<path d="${colon}" fill="none" stroke="#b5865a" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/><path d="${colon}" fill="none" stroke="url(#${p}col)" stroke-width="19" stroke-linecap="round" stroke-linejoin="round"/><path d="${colon}" fill="none" stroke="#c89a6e" stroke-width="19" stroke-dasharray="2 12" stroke-linejoin="round"/>`;
  // small intestine (coiled)
  const si = 'M384 226C372 238 378 256 392 262C404 268 410 280 398 286C382 292 330 282 320 292C310 302 330 310 352 308C374 306 408 304 410 318C412 332 380 330 352 330C324 330 312 336 316 348C320 360 352 356 378 354C398 352 408 360 400 370C392 378 370 374 356 380C342 386 328 388 312 382';
  b += `<path d="${si}" fill="none" stroke="#c9706a" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/><path d="${si}" fill="none" stroke="url(#${p}si)" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>`;
  // pancreas (behind stomach)
  b += `<path d="M352 238C370 226 404 228 428 222C440 220 446 228 440 236C430 246 398 244 376 248C360 251 344 248 352 238Z" fill="url(#${p}pan)" stroke="#b98a4a" stroke-width="1.6"/>`;
  // oesophagus
  b += `<path d="M360 92V140C360 160 366 170 382 178" fill="none" stroke="#c9706a" stroke-width="12" stroke-linecap="round"/><path d="M360 92V140C360 160 366 170 382 178" fill="none" stroke="#f3b3a6" stroke-width="7" stroke-linecap="round"/>`;
  // stomach
  b += `<path d="M376 172C386 160 410 158 428 166C450 176 458 200 450 218C440 238 404 240 384 230C372 224 366 214 372 206C380 196 398 204 406 196C412 188 400 182 388 186C380 188 372 182 376 172Z" fill="url(#${p}sto)" stroke="#b5524a" stroke-width="2"/>`;
  // liver and gall bladder
  b += `<path d="M262 170C280 152 330 150 372 158C392 162 398 176 384 190C362 212 318 226 286 226C262 226 250 200 262 170Z" fill="url(#${p}liv)" stroke="#7a3328" stroke-width="2"/><path d="M314 214C306 222 306 234 316 238C326 240 332 230 328 220Z" fill="url(#${p}gb)" stroke="#3f7a2c" stroke-width="1.5"/>`;
  // labels
  const lx = 214, rx = 506;
  b += L(lx, 70, 'end', 328, 80, 'salivary glands') + L(lx, 124, 'end', 358, 128, 'oesophagus') + L(lx, 178, 'end', 290, 182, 'liver') + L(lx, 232, 'end', 314, 232, 'gall bladder') + L(lx, 300, 'end', 290, 304, 'large intestine', {note: 'colon: absorbs water'}) + L(lx, 400, 'end', 362, 408, 'rectum');
  b += L(rx, 70, 'start', 372, 72, 'mouth') + L(rx, 190, 'start', 448, 196, 'stomach') + L(rx, 244, 'start', 436, 232, 'pancreas') + L(rx, 318, 'start', 408, 318, 'small intestine', {note: 'duodenum and ileum'}) + L(rx, 428, 'start', 362, 432, 'anus');
  const defs = lin(p + 'col', '#e7c39a', '#d4a374', false) + lin(p + 'si', '#f6b8ae', '#e9958b', false) + rad(p + 'pan', '#f8dfae', '#e2b566') + rad(p + 'sto', '#f8c4ba', '#e0857a') + rad(p + 'liv', '#c9675a', '#8e3a2e', .35, .3, .8) + rad(p + 'gb', '#a7dc85', '#5fa63f');
  return {title: 'The digestive system in order', caption: 'Food passes mouth → oesophagus → stomach → small intestine → large intestine → anus. Digestion is completed and soluble products are absorbed in the small intestine; water is absorbed in both the small and large intestine.', svg: svg(440, 'The human digestive system inside a body outline: mouth, salivary glands, oesophagus, liver, gall bladder, stomach, pancreas, small intestine, large intestine, rectum and anus', defs, b)};
})();

D['B7.3'] = (() => {
  const p = 'B7-3-';
  const hex = (x, y, r = 12) => `<path d="M${Array.from({length: 6}, (_, i) => { const a = Math.PI / 6 + i * Math.PI / 3; return `${f(x + r * Math.cos(a))} ${f(y + r * Math.sin(a))}`; }).join('L')}Z" fill="url(#${p}glu)" stroke="#b8901c" stroke-width="1.6"/>`;
  const bond = (x1, y1, x2, y2) => `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="#8a7a5a" stroke-width="2.4"/>`;
  const AA = ['#e86f5a', '#5a9be8', '#6cc06a', '#e8b23a', '#a36fd8', '#4cc2c0', '#e87fb8'];
  const bead = (x, y, c) => `<circle cx="${f(x)}" cy="${f(y)}" r="10" fill="${c}" stroke="#00000033" stroke-width="1.2"/><circle cx="${f(x - 3)}" cy="${f(y - 3)}" r="3" fill="#fff" opacity=".45"/>`;
  const glyc = (x, y) => `<rect x="${x - 7}" y="${y - 24}" width="14" height="48" rx="5" fill="#c9b3ea" stroke="#7a5bb0" stroke-width="1.5"/>`;
  const fa = (x, y, n = 6) => `<path d="M${x} ${y}${Array.from({length: n}, (_, i) => `l12 ${i % 2 ? 6 : -6}`).join('')}" fill="none" stroke="#d08a1c" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
  const rows = [70, 182, 294];
  let b = '';
  // starch
  let y = rows[0];
  b += T(20, y - 34, 'starch', 'start', {w: 600});
  for (let i = 0; i < 7; i++) { const x = 30 + i * 27, yy = y + (i % 2 ? 6 : -6); if (i) b += bond(30 + (i - 1) * 27, y + (i % 2 ? -6 : 6), x, yy); }
  for (let i = 0; i < 7; i++) b += hex(30 + i * 27, y + (i % 2 ? 6 : -6));
  [440, 530, 620].forEach(x0 => { b += bond(x0, y - 6, x0 + 27, y + 6) + hex(x0, y - 6) + hex(x0 + 27, y + 6); });
  b += N(560, y + 40, 'simple reducing sugars (maltose)', 'middle');
  // protein
  y = rows[1];
  b += T(20, y - 34, 'protein', 'start', {w: 600});
  const py = i => y + Math.sin(i * 1.1) * 8;
  b += `<path d="M${Array.from({length: 9}, (_, i) => `${f(30 + i * 22)} ${f(py(i))}`).join('L')}" fill="none" stroke="#8a7a5a" stroke-width="2.4"/>`;
  for (let i = 0; i < 9; i++) b += bead(30 + i * 22, py(i), AA[i % 7]);
  [[436, -10], [470, 10], [506, -6], [544, 8], [582, -10], [618, 6], [656, -6], [690, 10]].forEach(([x, d], i) => { b += bead(x, y + d, AA[(i + 2) % 7]); });
  b += N(560, y + 40, 'amino acids', 'middle');
  // fat
  y = rows[2];
  b += T(20, y - 38, 'fat or oil', 'start', {w: 600});
  b += glyc(40, y) + [-16, 0, 16].map(d => `<line x1="47" y1="${y + d}" x2="58" y2="${y + d}" stroke="#8a7a5a" stroke-width="2.4"/>` + fa(58, y + d, 11)).join('');
  b += glyc(450, y) + [-18, 0, 18].map(d => fa(500 + (d + 18) * 1.2, y + d * 1.4, 7)).join('');
  b += N(450, y + 44, 'glycerol', 'middle') + N(610, y + 44, 'fatty acids', 'middle');
  // enzyme arrows
  const enzA = (yy, name, l1, l2) => A(236, yy, 408, yy, LEAD, 2.2, 11) + `<rect x="${322 - name.length * 4.6 - 14}" y="${yy - 15}" width="${name.length * 9.2 + 28}" height="30" rx="15" fill="${ACC}"/>` + T(322, yy + 5, name, 'middle', {w: 600, fill: '#fff'}) + N(322, yy + 36, l1, 'middle') + N(322, yy + 52, l2, 'middle');
  b += enzA(rows[0], 'amylase', 'made by salivary glands', 'and pancreas');
  b += enzA(rows[1], 'protease', 'made by stomach', 'and pancreas');
  b += enzA(rows[2], 'lipase', 'made by pancreas', 'acts in duodenum');
  b += pill(360, 382, 'Bile (from the liver) emulsifies fats and neutralises stomach acid', 560, {size: 14});
  const defs = rad(p + 'glu', '#fff6cf', '#f1cf5a');
  return {title: 'Digestive enzymes (Extended)', caption: 'Chemical digestion breaks large insoluble molecules into small soluble ones that can be absorbed. Amylase breaks starch into simple reducing sugars; proteases break proteins into amino acids; lipase breaks fats and oils into fatty acids and glycerol.', svg: svg(406, 'Amylase breaking starch into simple sugars, protease breaking a protein into amino acids, and lipase breaking a fat into glycerol and fatty acids', defs, b)};
})();

/* ---------- B8 transport in plants ---------- */
D['B8.1'] = (() => {
  const p = 'B8-1-';
  const cx = 172, cy = 198, R = 148;
  let b = H(cx, 34, 'Stem') + H(562, 56, 'Root');
  b += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="#cfe6b4" stroke="#4f8a34" stroke-width="2.5"/><circle cx="${cx}" cy="${cy}" r="${R - 7}" fill="url(#${p}cor)"/>`;
  const bundle = a => {
    const r = a * Math.PI / 180, x = cx + 100 * Math.sin(r), y = cy - 100 * Math.cos(r);
    return `<g transform="translate(${f(x)} ${f(y)}) rotate(${a})"><path d="M0 -34C14 -30 20 -10 18 6C16 24 8 32 0 32C-8 32 -16 24 -18 6C-20 -10 -14 -30 0 -34Z" fill="#f4f1dc" stroke="#a3a56a" stroke-width="1.3"/><path d="M-15 -8C-12 -24 12 -24 15 -8Z" fill="url(#${p}phl)" stroke="#b07a3a" stroke-width="1.3"/><path d="M-15 0C-15 22 15 22 15 0Z" fill="url(#${p}xyl)" stroke="#3f6f9e" stroke-width="1.3"/>${[[-7, 6], [0, 11], [7, 6], [0, 3]].map(([u, v]) => `<circle cx="${u}" cy="${v}" r="2.6" fill="#fff" stroke="#3f6f9e" stroke-width="1"/>`).join('')}</g>`;
  };
  b += [0, 45, 90, 135, 180, 225, 270, 315].map(bundle).join('');
  // root
  const rx = 562, ry = 206, RR = 120;
  b += `<g stroke="#6a9b52" stroke-width="2" fill="#e8f3db">${[200, 230, 160, 320, 290, 120].map(a => { const t = a * Math.PI / 180; return `<path d="M${f(rx + RR * Math.cos(t))} ${f(ry + RR * Math.sin(t))}l${f(28 * Math.cos(t))} ${f(28 * Math.sin(t))}" fill="none" stroke-linecap="round" stroke-width="5"/>`; }).join('')}</g>`;
  b += `<circle cx="${rx}" cy="${ry}" r="${RR}" fill="#cfe6b4" stroke="#4f8a34" stroke-width="2.5"/><circle cx="${rx}" cy="${ry}" r="${RR - 7}" fill="url(#${p}cor)"/><circle cx="${rx}" cy="${ry}" r="46" fill="#f4f1dc" stroke="#a3a56a" stroke-width="1.5"/>`;
  b += `<path d="M${rx} ${ry - 38}L${rx + 9} ${ry - 9}L${rx + 38} ${ry}L${rx + 9} ${ry + 9}L${rx} ${ry + 38}L${rx - 9} ${ry + 9}L${rx - 38} ${ry}L${rx - 9} ${ry - 9}Z" fill="url(#${p}xyl)" stroke="#3f6f9e" stroke-width="1.5" stroke-linejoin="round"/>`;
  b += [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([u, v]) => `<ellipse cx="${rx + u * 24}" cy="${ry + v * 24}" rx="10" ry="10" fill="url(#${p}phl)" stroke="#b07a3a" stroke-width="1.3"/>`).join('');
  // labels shared in the middle
  const mid = (y, s, ax, ay, bx, by) => { const w = s.length * 7.4 / 2 + 6; return `<path d="M${f(372 - w)} ${y - 5}L${ax} ${ay}M${f(372 + w)} ${y - 5}L${bx} ${by}" fill="none" stroke="${LEAD}" stroke-width="1.2"/><circle cx="${ax}" cy="${ay}" r="2.5" fill="${LEAD}"/><circle cx="${bx}" cy="${by}" r="2.5" fill="${LEAD}"/>` + T(372, y, s, 'middle', {w: 600}); };
  b += mid(156, 'phloem', 254, 116, 538, 182) + mid(256, 'xylem', 236, 262, 534, 210);
  b += L(372, 76, 'middle', 190, 96, 'vascular bundle') + L(372, 330, 'middle', 322, 214, 'epidermis');
  b += L(636, 40, 'start', 609, 72, 'root hair');
  // key
  b += `<circle cx="40" cy="376" r="8" fill="url(#${p}xyl)" stroke="#3f6f9e" stroke-width="1.3"/>` + T(56, 381, 'xylem:', 'start', {w: 600}) + N(108, 381, 'water and mineral ions; support', 'start');
  b += `<circle cx="340" cy="376" r="8" fill="url(#${p}phl)" stroke="#b07a3a" stroke-width="1.3"/>` + T(356, 381, 'phloem:', 'start', {w: 600}) + N(416, 381, 'sucrose and amino acids', 'start');
  const defs = rad(p + 'cor', '#f6fbef', '#e4f1d4', .5, .5, .6) + rad(p + 'xyl', '#cfe2f7', '#7fa9d8', .4, .4, .8) + rad(p + 'phl', '#fde3bf', '#eeb06a', .4, .4, .8);
  return {title: 'Xylem and phloem', caption: 'In a stem the vascular bundles form a ring near the outside. Xylem, on the inside of each bundle, carries water and mineral ions and helps support the plant; phloem, on the outside, carries sucrose and amino acids.', svg: svg(398, 'Transverse sections of a stem, with vascular bundles in a ring, and of a root, with xylem in a central star and phloem between its arms', defs, b)};
})();

D['B8.2'] = (() => {
  const p = 'B8-2-';
  const r = rng(82);
  let b = `<rect x="16" y="40" width="232" height="290" rx="12" fill="#f5ecda"/>`;
  // soil particles with water films
  const parts = [[52, 82, 22], [120, 70, 18], [196, 92, 24], [66, 140, 16], [150, 126, 15], [40, 222, 20], [104, 228, 24], [178, 218, 19], [216, 270, 18], [60, 290, 22], [140, 290, 20], [210, 140, 14]];
  b += parts.map(([x, y, s]) => { const pts = Array.from({length: 7}, (_, i) => { const a = i / 7 * Math.PI * 2, rr = s * (.8 + r() * .35); return `${f(x + rr * Math.cos(a))} ${f(y + rr * Math.sin(a))}`; }); return `<path d="M${pts.join('L')}Z" fill="#cfe6f6" stroke="#cfe6f6" stroke-width="10" stroke-linejoin="round"/><path d="M${pts.join('L')}Z" fill="url(#${p}soil)" stroke="#8a6a44" stroke-width="1.4" stroke-linejoin="round"/>`; }).join('');
  // epidermis column
  let g = '';
  for (let y = 40; y < 330; y += 48) { if (y === 136) continue; g += `<rect x="248" y="${y}" width="44" height="47" rx="6" fill="#f2f8ee" stroke="#8ab07a" stroke-width="1.3"/>`; }
  // root hair cell
  g += `<path d="M248 142H286Q292 142 292 148V176Q292 182 286 182H248V172H58Q44 172 44 165Q44 158 58 158H248Z" fill="#eaf5e0" stroke="#5e914a" stroke-width="1.8"/><path d="M252 166H92" stroke="#cfe3f4" stroke-width="5" stroke-linecap="round"/>` + nucG(266, 162, 9, 7, p);
  // cortex
  for (let row = 0; row < 7; row++) for (let col = 0; col < 3; col++) { const x = 296 + col * 88, y = 40 + row * 48 + (col % 2 ? 24 : 0) - (col % 2 ? 48 : 0); g += `<rect x="${x}" y="${y}" width="84" height="44" rx="10" fill="#f3f8ec" stroke="#8ab07a" stroke-width="1.3"/>`; }
  b += `<defs><clipPath id="${p}clip"><rect x="16" y="40" width="688" height="290" rx="12"/></clipPath></defs><g clip-path="url(#${p}clip)">${g}`;
  // xylem vessels
  b += [570, 632].map(x => `<rect x="${x}" y="30" width="54" height="310" fill="#eaf2fb" stroke="#3f6f9e" stroke-width="3"/>` + Array.from({length: 13}, (_, i) => `<path d="M${x + 2} ${46 + i * 24}h50" stroke="#7fa9d8" stroke-width="3"/>`).join('')).join('') + `</g>`;
  // water path
  const W = '#2f7fc4';
  b += A(30, 165, 54, 165, W, 2.6, 9) + A(120, 150, 230, 150, W, 2.2, 9) + AQ(296, 162, 330, 150, 380, 136, W, 2.6, 10) + AQ(390, 136, 430, 124, 470, 132, W, 2.6, 10) + AQ(478, 134, 520, 140, 566, 130, W, 2.6, 10) + A(624, 300, 624, 60, W, 3.4, 13);
  b += T(16, 30, 'soil', 'start', {w: 600}) + T(270, 30, 'root hair cell', 'middle', {w: 600}) + T(428, 30, 'cortex cells', 'middle', {w: 600}) + T(624, 22, 'xylem', 'middle', {w: 600});
  b += L(120, 360, 'end', 104, 228, 'soil particle') + L(196, 360, 'start', 174, 172, 'root hair') + N(196, 376, 'large surface area', 'start') + L(470, 360, 'start', 433, 228, 'cortex cell');
  b += N(92, 194, 'water and mineral ions', 'start', {fill: '#1f6fa8', w: 600}) + N(624, 360, 'up to the leaves', 'middle', {fill: '#1f6fa8'});
  const defs = orgDefs(p) + rad(p + 'soil', '#d9b88c', '#a47a4c');
  return {title: 'A root hair cell', caption: 'Root hair cells have a long, thin extension that gives a large surface area for taking up water and mineral ions. Water then passes through the root cortex cells to the xylem, up the stem and into the mesophyll cells of the leaf.', svg: svg(388, 'A root hair cell reaching between soil particles; water passes from the soil into the root hair, across the cortex cells and into a xylem vessel', defs, b)};
})();

D['B8.3'] = (() => {
  const p = 'B8-3-';
  const W = '#2f7fc4';
  let b = `<path d="M16 330H262V380Q262 396 246 396H32Q16 396 16 380Z" fill="url(#${p}soil)"/>`;
  b += `<g stroke="#b9925e" stroke-width="2.2" fill="none" stroke-linecap="round"><path d="M140 330C138 346 132 360 120 380M140 334C150 348 164 356 182 364M136 338C122 344 104 350 84 352"/></g>`;
  b += `<path d="M140 332C136 270 146 200 140 82" fill="none" stroke="#4d8a3a" stroke-width="6" stroke-linecap="round"/>`;
  b += `<g fill="url(#${p}leaf)" stroke="#2f6b28" stroke-width="1.6">${leafPath(140, 270, 100, 30, 200)}${leafPath(141, 230, 104, 32, -16)}${leafPath(141, 170, 96, 28, 198)}${leafPath(140, 120, 90, 26, -34)}</g>`;
  b += `<path d="M146 326C143 270 151 200 146 100" fill="none" stroke="${W}" stroke-width="2" stroke-dasharray="6 5"/>` + A(152, 210, 152, 168, W, 2.6, 10);
  // vapour leaving leaves
  b += [[60, 156], [70, 248], [236, 202], [214, 92]].map(([x, y]) => `<path d="M${x} ${y}q-6 -7 0 -14t0 -14" fill="none" stroke="#7fb3d6" stroke-width="2" stroke-linecap="round"/><circle cx="${x}" cy="${y - 34}" r="3" fill="#7fb3d6"/>`).join('');
  b += N(32, 40, 'water vapour out', 'start', {fill: '#1f6fa8', w: 600}) + N(32, 56, 'through stomata', 'start', {fill: '#1f6fa8'});
  b += N(168, 300, 'up the xylem', 'start', {fill: '#1f6fa8', w: 600}) + N(232, 388, 'into root hairs', 'end', {fill: '#fff', w: 600}) + A(62, 352, 96, 352, '#2f7fc4', 2.4, 9) + A(214, 350, 186, 362, '#2f7fc4', 2.4, 9);
  // zoom into the leaf
  const zx = 424, zy = 196, zr = 142;
  b += `<path d="M206 222L${zx - 120} ${zy - 76}M206 236L${zx - 112} ${zy + 92}" stroke="${LEAD}" stroke-width="1" stroke-dasharray="4 4"/><circle cx="206" cy="229" r="8" fill="none" stroke="${LEAD}" stroke-width="1.2"/>`;
  let z = `<rect x="${zx - zr}" y="${zy - zr}" width="${2 * zr}" height="${2 * zr}" fill="#f8fcf5"/>`;
  const cells = [[330, 90], [392, 76], [456, 84], [520, 96], [300, 156], [362, 148], [488, 160], [546, 150], [322, 222], [394, 214], [458, 226], [528, 216]];
  z += cells.map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="30" ry="24" fill="#cfe6f6"/><ellipse cx="${x}" cy="${y}" rx="26" ry="20" fill="#e3f2d3" stroke="#6a9b52" stroke-width="1.5"/>` + chlG(x - 8, y - 4, 5, 3, 20, p) + chlG(x + 8, y + 6, 5, 3, -20, p)).join('');
  for (let x = zx - zr; x < zx + zr; x += 40) if (Math.abs(x + 20 - zx) > 40) z += `<rect x="${x}" y="268" width="39" height="30" rx="6" fill="#f2f8ee" stroke="#8ab07a" stroke-width="1.3"/>`;
  z += `<path d="M${zx - 38} 270C${zx - 28} 264 ${zx - 12} 266 ${zx - 9} 276C${zx - 6} 286 ${zx - 9} 294 ${zx - 14} 300C${zx - 26} 304 ${zx - 36} 298 ${zx - 38} 288Z" fill="#a9d98b" stroke="#3f7a2c" stroke-width="1.5"/><path d="M${zx + 38} 270C${zx + 28} 264 ${zx + 12} 266 ${zx + 9} 276C${zx + 6} 286 ${zx + 9} 294 ${zx + 14} 300C${zx + 26} 304 ${zx + 36} 298 ${zx + 38} 288Z" fill="#a9d98b" stroke="#3f7a2c" stroke-width="1.5"/>`;
  const vap = [[426, 120], [440, 186], [412, 190], [356, 184], [470, 120], [430, 250], [418, 236], [512, 186], [364, 114]];
  z += vap.map(([x, y]) => ball(x, y, 4, p + 'w')).join('');
  z += AQ(400, 196, 412, 214, 420, 246, W, 2.4, 9) + A(424, 258, 424, 330, W, 3, 11) + AQ(462, 102, 450, 112, 444, 128, W, 2, 8) + AQ(372, 170, 384, 178, 398, 184, W, 2, 8);
  b += `<defs><clipPath id="${p}clip"><circle cx="${zx}" cy="${zy}" r="${zr}"/></clipPath></defs><g clip-path="url(#${p}clip)">${z}</g><circle cx="${zx}" cy="${zy}" r="${zr}" fill="none" stroke="${LEAD}" stroke-width="1.5"/>`;
  b += L(zx, 372, 'middle', zx, 318, 'water vapour diffuses out of the stoma');
  b += `<path d="M586 28L514 100" fill="none" stroke="${LEAD}" stroke-width="1.2"/><circle cx="514" cy="100" r="2.5" fill="${LEAD}"/>`;
  b += T(592, 32, 'mesophyll cell', 'start', {size: 14}) + N(592, 48, 'water evaporates', 'start') + N(592, 64, 'from its surface', 'start');
  b += L(592, 108, 'start', 480, 134, 'air space', {size: 14});
  // factors
  b += `<line x1="580" y1="138" x2="704" y2="138" stroke="#dbe7df" stroke-width="1.2"/>` + T(580, 164, 'Faster when:', 'start', {w: 600});
  b += `<g transform="translate(596 196)"><rect x="-4" y="-18" width="8" height="26" rx="4" fill="#fff" stroke="#c0504a" stroke-width="1.5"/><circle cy="12" r="7" fill="#d9483b"/><rect x="-1.5" y="-8" width="3" height="18" fill="#d9483b"/></g>` + T(616, 202, 'hotter', 'start');
  b += `<g transform="translate(596 244)" stroke="#7fa0b4" stroke-width="2.4" fill="none" stroke-linecap="round"><path d="M-14 -8H6Q12 -8 12 -14Q12 -20 6 -18"/><path d="M-14 0H12"/><path d="M-14 8H4Q10 8 10 14Q10 20 4 18"/></g>` + T(616, 250, 'windier', 'start');
  b += `<g transform="translate(596 292)"><path d="M0 -14C6 -4 9 1 9 6A9 9 0 0 1 -9 6C-9 1 -6 -4 0 -14Z" fill="#cfe6f6" stroke="#7fb3d6" stroke-width="1.5"/><path d="M-12 12L12 -12" stroke="#d9483b" stroke-width="2.2"/></g>` + T(616, 298, 'less humid', 'start');
  b += N(580, 330, 'steeper water vapour', 'start') + N(580, 346, 'gradient, so faster', 'start') + N(580, 362, 'diffusion', 'start');
  const defs = orgDefs(p) + lin(p + 'soil', '#c9a477', '#a47a4c') + lin(p + 'leaf', '#8fd06f', '#4a9a3a') + rad(p + 'w', '#9fd2f5', '#2f7fc4');
  return {title: 'The transpiration stream', caption: 'Water enters root hair cells by osmosis, moves up the xylem, evaporates from the surfaces of mesophyll cells into the air spaces and diffuses out through the stomata. Transpiration is faster when it is hotter, windier or less humid.', svg: svg(404, 'A plant with water moving up from the roots through the xylem, a close-up of a leaf where water evaporates into air spaces and diffuses out of a stoma, and the conditions that speed transpiration', defs, b)};
})();

D['B8.4'] = (() => {
  const p = 'B8-4-';
  const O = '#e07b1a';
  let b = `<path d="M16 312H400V382Q400 396 386 396H30Q16 396 16 382Z" fill="url(#${p}soil)"/>`;
  // storage root
  b += `<path d="M196 312C188 332 196 360 206 384C216 360 224 332 216 312Z" fill="url(#${p}root)" stroke="#b8651e" stroke-width="1.6"/><g stroke="#b9925e" stroke-width="2" fill="none" stroke-linecap="round"><path d="M200 340l-24 10M212 352l22 8M204 370l-16 14"/></g>`;
  // stem, side branch with fruit, leaves
  b += `<path d="M206 314C202 250 212 160 206 64" fill="none" stroke="#4d8a3a" stroke-width="7" stroke-linecap="round"/><path d="M207 126C240 124 272 130 290 144" fill="none" stroke="#4d8a3a" stroke-width="4" stroke-linecap="round"/>`;
  b += `<g fill="url(#${p}leaf)" stroke="#2f6b28" stroke-width="1.6">${leafPath(206, 272, 112, 32, 196)}${leafPath(207, 236, 108, 30, -14)}${leafPath(206, 160, 92, 26, 200)}</g>`;
  b += `<path d="M290 144V152" stroke="#4d8a3a" stroke-width="3"/><circle cx="290" cy="172" r="22" fill="url(#${p}fruit)" stroke="#a8321f" stroke-width="1.6"/><path d="M282 151l8 6l8 -6" fill="none" stroke="#3f8a3a" stroke-width="2.5" stroke-linejoin="round"/>`;
  // growing tip (bud)
  b += `<path d="M206 66C196 56 198 38 206 28C214 38 216 56 206 66Z" fill="#a9db86" stroke="#3f7a2c" stroke-width="1.5"/><path d="M206 62C192 60 184 50 182 42C194 42 202 50 206 58M206 62C220 60 228 50 230 42C218 42 210 50 206 58" fill="#bfe69f" stroke="#3f7a2c" stroke-width="1.3"/>`;
  // phloem flow
  b += `<path d="M196 300C192 250 200 170 196 82" fill="none" stroke="${O}" stroke-width="3" stroke-linecap="round" opacity=".85"/><path d="M210 138C240 138 266 144 282 154" fill="none" stroke="${O}" stroke-width="3" stroke-linecap="round" opacity=".85"/>`;
  b += A(196, 220, 196, 96, O, 3, 11) + A(196, 240, 196, 330, O, 3, 11) + A(238, 139, 278, 152, O, 3, 10);
  b += A(116, 262, 186, 250, O, 2.4, 10) + A(288, 220, 216, 232, O, 2.4, 10);
  // labels
  const lx = 420;
  b += L(lx, 44, 'start', 214, 44, 'sink: growing tip', {note: 'uses sucrose to grow'}) + L(lx, 120, 'start', 312, 168, 'sink: fruit', {note: 'stores sugars', via: [380, 115]});
  b += L(lx, 196, 'start', 290, 226, 'source: leaf', {note: 'makes sugars by photosynthesis', via: [380, 191]}) + L(lx, 272, 'start', 197, 290, 'phloem', {note: 'sucrose and amino acids', via: [380, 267]});
  b += L(lx, 346, 'start', 216, 344, 'sink: root', {note: 'stores starch'});
  b += pill(580, 386, 'source → sink, in the phloem', 260);
  const defs = lin(p + 'soil', '#c9a477', '#a47a4c') + lin(p + 'leaf', '#8fd06f', '#4a9a3a') + rad(p + 'fruit', '#ff8a6b', '#c43a22') + lin(p + 'root', '#f7b867', '#e08a2e', false);
  return {title: 'Translocation (Extended)', caption: 'Translocation is the movement of sucrose and amino acids in the phloem from sources (where they are made or released, such as leaves) to sinks (where they are used or stored, such as roots, fruits and growing tips).', svg: svg(410, 'A plant with phloem carrying sucrose from a leaf (the source) up to the growing tip and a fruit and down to a storage root (the sinks)', defs, b)};
})();

/* ---------- B9 transport in animals ---------- */
const BLUE = '#4a74c9', RED = '#d0433a';
// a vessel drawn as a tube: darker outline, lighter core
const tube = (d, c, w, dark) => `<path d="${d}" fill="none" stroke="${dark}" stroke-width="${w + 4}" stroke-linecap="butt" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="butt" stroke-linejoin="round"/>`;
D['B9.1'] = (() => {
  const p = 'B9-1-';
  const bed = (cx, cy, g, label) => `<rect x="${cx - 62}" y="${cy - 22}" width="124" height="44" rx="14" fill="url(#${g})" stroke="#b77a86" stroke-width="1.3"/><path d="M${cx - 52} ${cy - 14}q13 -6 26 0t26 0t26 0t26 0M${cx - 52} ${cy + 16}q13 -6 26 0t26 0t26 0t26 0" fill="none" stroke="#fff" stroke-width="1.6" opacity=".6"/>` + T(cx, cy + 5, label, 'middle', {w: 600, fill: '#fff'});
  const seg = (d, c) => tube(d, c, 9, c === RED ? '#9b2a22' : '#2f4f94');
  const mid = (x, y, a, c) => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M-7 -7L5 0L-7 7Z" fill="#fff" stroke="${c}" stroke-width="1"/></g>`;
  let b = H(180, 30, 'Fish: single circulation') + H(540, 30, 'Mammal: double circulation');
  // fish
  b += seg('M80 214V100Q80 84 96 84H118', BLUE) + seg('M242 84H264Q280 84 280 100V300Q280 316 264 316H242', RED) + seg('M118 316H96Q80 316 80 300V262', BLUE);
  b += bed(180, 84, p + 'gil', 'gills') + bed(180, 316, p + 'bod', 'body');
  b += mid(80, 150, -90, BLUE) + mid(280, 200, 90, RED) + mid(80, 286, -90, BLUE);
  b += `<g transform="translate(80 238)"><path d="M0 22C-26 6 -30 -14 -18 -22C-10 -26 -3 -22 0 -16C3 -22 10 -26 18 -22C30 -14 26 6 0 22Z" fill="url(#${p}heart)" stroke="#8e2a24" stroke-width="1.8"/></g>` + T(110, 236, 'heart', 'start', {w: 600}) + N(110, 252, '2 chambers', 'start');
  b += N(180, 168, 'oxygenated', 'middle', {fill: '#b83a2f'}) + N(180, 184, 'at low pressure', 'middle', {fill: '#b83a2f'});
  b += N(180, 362, 'Blood goes through the heart', 'middle', {fill: INK}) + N(180, 378, 'once per circuit', 'middle', {fill: INK});
  // mammal
  b += seg('M520 176H456Q440 176 440 160V100Q440 84 456 84H478', BLUE) + seg('M602 84H624Q640 84 640 100V160Q640 176 624 176H560', RED);
  b += seg('M560 206H624Q640 206 640 222V300Q640 316 624 316H602', RED) + seg('M478 316H456Q440 316 440 300V222Q440 206 456 206H520', BLUE);
  b += bed(540, 84, p + 'lun', 'lungs') + bed(540, 316, p + 'bod2', 'body');
  b += mid(440, 128, -90, BLUE) + mid(640, 128, 90, RED) + mid(640, 262, 90, RED) + mid(440, 262, -90, BLUE);
  b += `<g transform="translate(540 192)"><path d="M0 34C-40 12 -46 -18 -28 -32C-14 -40 -4 -34 0 -24C4 -34 14 -40 28 -32C46 -18 40 12 0 34Z" fill="url(#${p}heart)" stroke="#8e2a24" stroke-width="1.8"/><path d="M0 -24V32" stroke="#8e2a24" stroke-width="1.6"/><path d="M-30 -4H30" stroke="#8e2a24" stroke-width="1.2" opacity=".6"/></g>` + T(522, 230, 'R', 'middle', {w: 700, size: 13, fill: '#fff'}) + T(558, 230, 'L', 'middle', {w: 700, size: 13, fill: '#fff'});
  b += N(540, 140, 'to lungs at low pressure', 'middle') + N(540, 262, 'to body at high pressure', 'middle');
  b += N(540, 362, 'Blood goes through the heart', 'middle', {fill: INK}) + N(540, 378, 'twice per circuit', 'middle', {fill: INK});
  b += `<line x1="360" y1="20" x2="360" y2="380" stroke="#e3ece6" stroke-width="1.2"/>`;
  const defs = lin(p + 'gil', '#5f86d6', '#d9574c', false) + lin(p + 'bod', '#d9574c', '#5f86d6', false) + lin(p + 'lun', '#5f86d6', '#d9574c', false) + lin(p + 'bod2', '#5f86d6', '#d9574c', false) + rad(p + 'heart', '#ee8a80', '#b8382f');
  return {title: 'Single and double circulation (Extended)', caption: 'A circulatory system is blood vessels with a pump (the heart) and valves for one-way flow. A fish has a single circulation: blood passes through the heart once per circuit. A mammal has a double circulation: twice per circuit, so blood reaches the body at a higher pressure.', svg: svg(392, 'A fish circulation with one loop through the heart, gills and body, and a mammal circulation with two loops: heart to lungs and heart to body', defs, b)};
})();

D['B9.2'] = (() => {
  const p = 'B9-2-';
  const DB = '#2f4f94', DR = '#9b2a22';
  let b = '';
  // vessels outside the heart
  b += tube('M390 126V84C390 34 270 30 264 84V132', RED, 28, DR); // aortic arch
  b += `<path d="M318 46V22M344 36V12M368 40V18" stroke="${DR}" stroke-width="12" stroke-linecap="round"/><path d="M318 46V22M344 36V12M368 40V18" stroke="${RED}" stroke-width="8" stroke-linecap="round"/>`;
  b += tube('M292 18V150', BLUE, 30, DB); // vena cava
  b += tube('M337 112C337 96 322 90 304 90H222', BLUE, 18, DB) + tube('M337 112C337 96 352 92 372 92H516', BLUE, 18, DB); // pulmonary artery branches
  b += tube('M562 144H470M562 184H470', RED, 16, DR); // pulmonary veins
  b += tube('M337 124V100', BLUE, 30, DB) + tube('M390 128V84', RED, 28, DR);
  // heart wall
  b += `<path d="M244 142C236 112 284 104 316 116H420C462 106 500 120 494 162C504 238 468 334 384 424C330 384 272 322 256 254C246 214 236 174 244 142Z" fill="url(#${p}wall)" stroke="#7d2420" stroke-width="2.4"/>`;
  b += `<path d="M306 150C318 230 346 306 386 404" fill="none" stroke="#e8a35a" stroke-width="2.6" opacity=".6"/><path d="M462 140C470 210 452 300 420 360" fill="none" stroke="#e8a35a" stroke-width="2.6" opacity=".5"/>`;
  // chambers and the openings into the arteries
  b += `<path d="M262 132H318V214Q318 222 310 222H272Q256 222 256 206V146Q256 132 262 132Z" fill="url(#${p}db)"/>`;
  b += `<path d="M268 236H312V200H318V236H350V336C338 356 316 348 300 324C284 300 272 268 268 236Z" fill="url(#${p}db)"/><path d="M323 110H351V236H323Z" fill="url(#${p}db2)"/>`;
  b += `<path d="M420 132H476Q486 132 486 144V196Q486 212 470 212H430Q420 212 420 200Z" fill="url(#${p}ob)"/>`;
  b += `<path d="M374 228H468C470 290 440 346 392 384C380 364 374 330 374 300Z" fill="url(#${p}ob)"/><path d="M376 112H404V230H376Z" fill="url(#${p}ob2)"/>`;
  // valves
  const flap = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/>`;
  b += flap(262, 226, 278, 246) + flap(312, 226, 298, 246) + flap(426, 218, 442, 238) + flap(482, 214, 462, 238);
  b += `<path d="M${298} 246L292 280M278 246L284 280M442 238L436 276M462 238L456 276" stroke="#f6e6c8" stroke-width="1.4"/>`;
  b += `<path d="M324 176q6 8 13 0q7 8 13 0M377 178q6 8 13 0q7 8 13 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`;
  // blood flow
  const W = '#ffffffd9';
  b += A(286, 150, 288, 268, W, 3, 10) + A(318, 320, 336, 200, W, 3, 10) + A(336, 150, 337, 108, W, 3, 10) + A(452, 150, 432, 270, W, 3, 10) + A(408, 346, 390, 196, W, 3, 10) + A(390, 156, 390, 100, W, 3, 10);
  b += A(292, 30, 292, 76, '#fff', 2.6, 9) + A(548, 144, 506, 144, '#fff', 2.4, 8) + A(548, 184, 506, 184, '#fff', 2.4, 8);
  // labels
  b += L(200, 44, 'end', 278, 50, 'vena cava') + L(200, 96, 'end', 228, 90, 'pulmonary artery') + L(200, 168, 'end', 266, 168, 'right atrium') + L(200, 238, 'end', 268, 234, 'valve', {note: 'stops backflow'}) + L(200, 312, 'end', 288, 300, 'right ventricle');
  b += L(540, 40, 'start', 404, 56, 'aorta') + L(578, 120, 'start', 556, 144, 'pulmonary vein') + L(540, 228, 'start', 478, 196, 'left atrium') + L(540, 296, 'start', 456, 290, 'left ventricle', {note: 'thickest muscular wall'}) + L(540, 372, 'start', 362, 330, 'septum');
  const defs = rad(p + 'wall', '#e48a80', '#b5463d', .4, .35, .8) + rad(p + 'db', '#8fa9e6', '#3f63b8', .45, .4, .8) + rad(p + 'ob', '#f2948a', '#c7352c', .45, .4, .8) + lin(p + 'db2', '#6f8fd8', '#4a6fc6', false) + lin(p + 'ob2', '#e5685e', '#cc3e34', false);
  return {title: 'Double circulation', caption: 'Blood passes through the heart twice per circuit. The right side pumps deoxygenated blood to the lungs; the left side pumps oxygenated blood to the body at higher pressure, so its wall is thicker.', svg: svg(436, 'Section through the mammalian heart from the front: right side with deoxygenated blood in blue, left side with oxygenated blood in red, valves, septum, vena cava, pulmonary artery, pulmonary vein and aorta', defs, b)};
})();

D['B9.3'] = (() => {
  const p = 'B9-3-';
  let b = H(120, 26, 'Artery') + H(360, 26, 'Vein') + H(600, 26, 'Capillary');
  // artery
  b += `<circle cx="120" cy="120" r="80" fill="#f3d3c4" stroke="#b5614f" stroke-width="1.8"/><circle cx="120" cy="120" r="72" fill="url(#${p}mus)"/>`;
  b += [62, 52, 42].map(r => `<circle cx="120" cy="120" r="${r}" fill="none" stroke="#f7e0b4" stroke-width="2" stroke-dasharray="10 5"/>`).join('');
  b += `<circle cx="120" cy="120" r="30" fill="#fbe6de" stroke="#d68a7c" stroke-width="1.2"/><circle cx="120" cy="120" r="26" fill="url(#${p}ox)"/>` + T(120, 125, 'lumen', 'middle', {size: 13, w: 600, fill: '#fff'});
  // vein
  b += `<path d="M290 112C292 64 340 48 372 52C418 56 440 84 436 124C432 166 400 190 356 188C312 186 288 160 290 112Z" fill="#e9c7cf" stroke="#9c5466" stroke-width="1.8"/><path d="M302 114C304 72 342 62 370 64C408 68 426 90 424 124C422 158 396 176 358 176C320 176 300 152 302 114Z" fill="url(#${p}de)"/>` + T(362, 125, 'lumen', 'middle', {size: 13, w: 600, fill: '#fff'});
  // capillary
  b += `<circle cx="600" cy="120" r="34" fill="#fbe6de" stroke="#d68a7c" stroke-width="5"/><ellipse cx="600" cy="87" rx="9" ry="4" fill="#9b78c9"/><circle cx="600" cy="120" r="29" fill="#fbeec8"/><circle cx="600" cy="120" r="20" fill="url(#${p}rbc)"/>`;
  b += N(600, 178, '(drawn much larger)', 'middle');
  // longitudinal views
  const ly = 238;
  b += `<rect x="30" y="${ly - 26}" width="180" height="52" rx="6" fill="#e58f80"/><rect x="30" y="${ly - 9}" width="180" height="18" fill="url(#${p}ox2)"/>` + A(70, ly, 170, ly, '#fff', 2.4, 9);
  b += `<rect x="270" y="${ly - 26}" width="180" height="52" rx="6" fill="#d9a4b1"/><rect x="270" y="${ly - 21}" width="180" height="42" fill="url(#${p}de2)"/>`;
  b += `<path d="M330 ${ly - 21}Q348 ${ly - 6} 356 ${ly - 2}M330 ${ly + 21}Q348 ${ly + 6} 356 ${ly + 2}" fill="none" stroke="#f3dce2" stroke-width="4" stroke-linecap="round"/>` + A(282, ly, 322, ly, '#fff', 2.4, 9) + A(380, ly, 430, ly, '#fff', 2.4, 9);
  b += `<rect x="510" y="${ly - 12}" width="180" height="24" rx="4" fill="#fbeec8" stroke="#d68a7c" stroke-width="3"/>` + [530, 556, 582, 608, 634, 660].map(x => `<ellipse cx="${x}" cy="${ly}" rx="10" ry="8" fill="url(#${p}rbc)"/>`).join('');
  b += A(580, ly - 16, 580, ly - 40, '#d0433a', 2, 8) + A(630, ly + 16, 630, ly + 40, '#d0433a', 2, 8) + N(588, ly - 30, 'oxygen, glucose out', 'start', {size: 12}) + N(638, ly + 36, 'CO₂ in', 'start', {size: 12});
  b += L(350, 300, 'start', 343, ly + 8, 'valve', {size: 14});
  // notes
  const notes = [[120, ['thick wall: muscle and', 'elastic fibres', 'narrow lumen', 'blood at high pressure']], [360, ['thin wall', 'wide lumen', 'valves stop backflow', 'blood at low pressure']], [600, ['wall one cell thick', 'short diffusion distance', 'exchange with tissues', 'blood under low pressure']]];
  b += notes.map(([x, ls]) => ls.map((s, i) => N(x, 300 + (x === 360 ? 22 : 0) + i * 17, s, 'middle', {fill: i ? NOTE : INK})).join('')).join('');
  b += `<line x1="240" y1="20" x2="240" y2="370" stroke="#e3ece6" stroke-width="1.2"/><line x1="480" y1="20" x2="480" y2="370" stroke="#e3ece6" stroke-width="1.2"/>`;
  const defs = rad(p + 'mus', '#f0a596', '#d9786a', .5, .5, .6) + rad(p + 'ox', '#e7655a', '#b52c24', .45, .4, .7) + rad(p + 'de', '#9b4a68', '#6a2440', .45, .4, .8) + rad(p + 'rbc', '#e2564b', '#c1312a', .5, .5, .5) + lin(p + 'ox2', '#d8463c', '#b52c24') + lin(p + 'de2', '#8f3d5c', '#6a2440');
  return {title: 'Arteries, veins and capillaries', caption: 'Arteries carry blood at high pressure, so they have thick, muscular, elastic walls and a narrow lumen. Veins carry blood at low pressure: thin walls, a wide lumen and valves to stop backflow. Capillary walls are one cell thick, so substances diffuse in and out quickly.', svg: svg(378, 'Cross-sections and side views of an artery, a vein with a valve and a capillary, with how each structure suits its job', defs, b)};
})();

D['B9.4'] = (() => {
  const p = 'B9-4-';
  const r = rng(94);
  // centrifuged sample
  let b = `<path d="M34 46V300Q34 318 52 318Q70 318 70 300V46" fill="#f4fafd" stroke="none"/><path d="M36 62H68V176H36Z" fill="#f6d77a"/><path d="M36 176H68V182H36Z" fill="#fbfaf2"/><path d="M36 182H68V300Q68 316 52 316Q36 316 36 300Z" fill="url(#${p}rc)"/><path d="M34 46V300Q34 318 52 318Q70 318 70 300V46" fill="none" stroke="#8fb7cf" stroke-width="1.8"/><path d="M30 46H74" stroke="#8fb7cf" stroke-width="2.5" stroke-linecap="round"/>`;
  b += N(80, 118, 'plasma', 'start', {fill: INK}) + N(80, 134, 'about 55%', 'start') + N(80, 184, 'white cells,', 'start', {fill: INK}) + N(80, 200, 'platelets', 'start') + N(80, 252, 'red cells', 'start', {fill: INK}) + N(80, 268, 'about 45%', 'start');
  b += N(52, 346, 'spun blood', 'middle');
  // microscope field
  const cx = 360, cy = 190, R = 164;
  let g = `<circle cx="${cx}" cy="${cy}" r="${R}" fill="url(#${p}pl)"/>`;
  const wbc = [[300, 130, 30], [436, 250, 24]];
  const cells = [];
  let tries = 0;
  while (cells.length < 62 && tries++ < 6000) { const x = cx - R + r() * 2 * R, y = cy - R + r() * 2 * R; if ((x - cx) ** 2 + (y - cy) ** 2 > (R + 8) ** 2) continue; if (wbc.some(([a, c, q]) => (a - x) ** 2 + (c - y) ** 2 < (q + 18) ** 2)) continue; if (cells.every(([a, c]) => (a - x) ** 2 + (c - y) ** 2 > 33 ** 2)) cells.push([x, y]); }
  g += cells.map(([x, y]) => `<circle cx="${f(x)}" cy="${f(y)}" r="15" fill="url(#${p}rbc)" stroke="#a8261f" stroke-width="1"/>`).join('');
  // phagocyte with lobed nucleus
  g += `<circle cx="300" cy="130" r="30" fill="url(#${p}wc)" stroke="#9c86c4" stroke-width="1.5"/><path d="M284 124C280 112 292 106 298 116C302 106 316 108 314 120C324 124 320 140 308 138C304 148 290 146 290 138C278 140 276 128 284 124Z" fill="url(#${p}nu)" stroke="#5d3f93" stroke-width="1.3"/>`;
  // lymphocyte with a large round nucleus
  g += `<circle cx="436" cy="250" r="24" fill="url(#${p}wc)" stroke="#9c86c4" stroke-width="1.5"/><circle cx="438" cy="249" r="18" fill="url(#${p}nu)" stroke="#5d3f93" stroke-width="1.3"/>`;
  // platelets
  const plt = [[250, 250], [400, 92], [470, 168], [330, 300], [236, 160]];
  g += plt.map(([x, y], i) => `<path d="M${x - 5} ${y}l3 -4l5 1l3 4l-3 4l-6 0Z" transform="rotate(${i * 40} ${x} ${y})" fill="#b779c4" stroke="#7d4a8a" stroke-width=".8"/>`).join('');
  b += `<defs><clipPath id="${p}clip"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath></defs><g clip-path="url(#${p}clip)">${g}</g><circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#5b6b63" stroke-width="3"/>`;
  // labels
  const lx = 548, near = (tx, ty) => cells.reduce((a, c) => ((c[0] - tx) ** 2 + (c[1] - ty) ** 2 < (a[0] - tx) ** 2 + (a[1] - ty) ** 2 ? c : a));
  const rb = near(500, 110);
  b += L(lx, 52, 'start', f(rb[0]), f(rb[1]), 'red blood cell', {note: 'haemoglobin carries O₂'});
  b += L(lx, 122, 'start', 326, 122, 'phagocyte', {note: 'engulfs pathogens'});
  b += L(lx, 192, 'start', 456, 238, 'lymphocyte', {note: 'makes antibodies'});
  b += L(lx, 262, 'start', 470, 168, 'platelets', {note: 'help blood to clot', via: [530, 257]});
  const pz = [[480, 300]].find(([x, y]) => cells.every(([a, c]) => (a - x) ** 2 + (c - y) ** 2 > 18 ** 2)) || [488, 286];
  b += L(lx, 332, 'start', pz[0], pz[1], 'plasma', {note: 'carries CO₂, urea,'}) + N(lx, 364, 'nutrients and hormones', 'start');
  const defs = orgDefs(p) + lin(p + 'rc', '#c93a32', '#8e2018') + rad(p + 'pl', '#fff6d8', '#f6e1a2', .5, .5, .7) + `<radialGradient id="${p}rbc" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ee968c"/><stop offset=".45" stop-color="#e06156"/><stop offset="1" stop-color="#c33a30"/></radialGradient>` + rad(p + 'wc', '#f6f1fb', '#ddd2ef');
  return {title: 'What blood is made of', caption: 'Red blood cells carry oxygen using haemoglobin. White blood cells defend the body: phagocytes engulf pathogens and lymphocytes make antibodies. Platelets help blood clot. Plasma carries dissolved substances such as carbon dioxide, urea, nutrients and hormones.', svg: svg(376, 'A spun blood sample showing plasma above red cells, and a microscope view of red blood cells, a phagocyte, a lymphocyte and platelets in plasma', defs, b)};
})();

/* ---------- B10 diseases and immunity ---------- */
const bacterium = (x, y, rot, s = 1, fill = '#7cc36a', stroke = '#3f7a2c') => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><rect x="-13" y="-6" width="26" height="12" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="1.4"/><path d="M-6 -1h12M-4 3h8" stroke="${stroke}" stroke-width="1" opacity=".6"/></g>`;
const person = (fill, stroke) => `<circle cx="120" cy="64" r="36" fill="${fill}" stroke="${stroke}" stroke-width="2"/><path d="M96 102C112 112 128 112 144 102C176 108 196 122 202 150L216 268Q218 282 206 282H196L184 172L182 384H58L56 172L44 282H34Q22 282 24 268L38 150C44 122 64 108 96 102Z" fill="${fill}" stroke="${stroke}" stroke-width="2" stroke-linejoin="round"/>`;
D['B10.1'] = (() => {
  const p = 'B10-1-';
  let b = person('url(#' + p + 'skin)', '#d9a98e');
  b += `<path d="M120 70Q124 80 120 84Q116 86 114 82" fill="none" stroke="#c58f74" stroke-width="2" stroke-linecap="round"/><path d="M108 50a4 3 0 1 0 0.1 0M132 50a4 3 0 1 0 0.1 0" fill="#5a4636"/>`;
  b += `<path d="M120 102V150" stroke="#e6b3a6" stroke-width="8" stroke-linecap="round"/><path d="M128 176C138 164 158 164 168 176C176 188 170 206 156 210C142 214 128 206 126 196C124 188 134 186 138 192" fill="#f4b3a7" stroke="#b5524a" stroke-width="2" stroke-linejoin="round"/>`;
  b += `<path d="M206 266C202 230 196 190 188 150" fill="none" stroke="#d0433a" stroke-width="3" opacity=".75"/>`;
  b += L(236, 64, 'start', 122, 80, 'hairs and mucus in the nose', {note: 'trap pathogens'}) + L(236, 128, 'start', 124, 132, 'mucus in the airways', {note: 'traps pathogens'}) + L(236, 192, 'start', 162, 196, 'stomach acid', {note: 'kills pathogens in food'});
  b += L(236, 256, 'start', 214, 266, 'skin', {note: 'a barrier; clots seal cuts'}) + L(236, 320, 'start', 198, 220, 'white blood cells', {note: 'in the blood', via: [226, 315]});
  // phagocytosis
  const c1x = 592, c1y = 100, R = 74;
  let g1 = `<rect x="${c1x - R}" y="${c1y - R}" width="${2 * R}" height="${2 * R}" fill="#fff8e8"/><path d="M${c1x - 50} ${c1y + 10}C${c1x - 60} ${c1y - 30} ${c1x - 20} ${c1y - 56} ${c1x + 14} ${c1y - 44}C${c1x + 30} ${c1y - 38} ${c1x + 34} ${c1y - 20} ${c1x + 22} ${c1y - 16}C${c1x + 40} ${c1y - 26} ${c1x + 60} ${c1y - 6} ${c1x + 50} ${c1y + 12}C${c1x + 42} ${c1y + 26} ${c1x + 30} ${c1y + 16} ${c1x + 24} ${c1y + 10}C${c1x + 34} ${c1y + 34} ${c1x + 10} ${c1y + 56} ${c1x - 16} ${c1y + 48}C${c1x - 40} ${c1y + 42} ${c1x - 46} ${c1y + 26} ${c1x - 50} ${c1y + 10}Z" fill="url(#${p}wbc)" stroke="#8f78bb" stroke-width="1.8"/>`;
  g1 += `<path d="M${c1x - 30} ${c1y + 6}C${c1x - 36} ${c1y - 6} ${c1x - 24} ${c1y - 16} ${c1x - 16} ${c1y - 8}C${c1x - 10} ${c1y - 18} ${c1x + 4} ${c1y - 12} ${c1x} ${c1y}C${c1x + 6} ${c1y + 10} ${c1x - 6} ${c1y + 20} ${c1x - 14} ${c1y + 12}C${c1x - 22} ${c1y + 22} ${c1x - 34} ${c1y + 16} ${c1x - 30} ${c1y + 6}Z" fill="#7a5bb0" opacity=".85"/>`;
  g1 += `<circle cx="${c1x + 4}" cy="${c1y + 28}" r="12" fill="#f6eecb" stroke="#b8a46a" stroke-width="1.2"/>` + bacterium(c1x + 4, c1y + 28, 20, .6, '#b6c98a', '#7c8a52') + bacterium(c1x + 44, c1y - 2, -30) + bacterium(c1x + 50, c1y - 46, 40) + bacterium(c1x - 56, c1y - 44, 10);
  b += `<g clip-path="url(#${p}c1)">${g1}</g><circle cx="${c1x}" cy="${c1y}" r="${R}" fill="none" stroke="${LEAD}" stroke-width="1.6"/>`;
  b += T(c1x, 196, 'phagocyte engulfs', 'middle', {w: 600}) + N(c1x, 212, 'and digests pathogens', 'middle');
  // antibodies
  const c2x = 592, c2y = 300;
  const Y = (x, y, rot, c = '#2f6fb0') => `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M0 12V0L-8 -10M0 0L8 -10" fill="none" stroke="${c}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  let g2 = `<rect x="${c2x - R}" y="${c2y - R}" width="${2 * R}" height="${2 * R}" fill="#fff8e8"/><circle cx="${c2x - 38}" cy="${c2y + 6}" r="30" fill="url(#${p}wbc)" stroke="#8f78bb" stroke-width="1.8"/><circle cx="${c2x - 36}" cy="${c2y + 6}" r="22" fill="#7a5bb0" opacity=".85"/>`;
  g2 += `<g transform="translate(${c2x + 34} ${c2y - 6})"><rect x="-24" y="-12" width="48" height="24" rx="12" fill="#7cc36a" stroke="#3f7a2c" stroke-width="1.5"/>${[[-14, -12, 0], [10, -12, 0], [-14, 12, 180], [10, 12, 180], [24, 0, 90]].map(([x, y, a]) => `<path d="M${x - 4} ${y}l4 ${a === 180 ? 6 : a === 90 ? 0 : -6}l4 ${a === 180 ? -6 : a === 90 ? 0 : 6}" transform="rotate(${a === 90 ? 90 : 0} ${x} ${y})" fill="#e0a92e" stroke="#a87a10" stroke-width="1"/>`).join('')}</g>`;
  g2 += Y(c2x + 20, c2y - 30, 180) + Y(c2x + 44, c2y - 30, 180) + Y(c2x + 20, c2y + 18, 0) + Y(c2x + 44, c2y + 18, 0) + Y(c2x - 2, c2y - 40, 140) + Y(c2x + 2, c2y + 44, 40) + Y(c2x - 4, c2y - 6, 100);
  b += `<g clip-path="url(#${p}c2)">${g2}</g><circle cx="${c2x}" cy="${c2y}" r="${R}" fill="none" stroke="${LEAD}" stroke-width="1.6"/>`;
  b += T(c2x, 396, 'lymphocytes make antibodies', 'middle', {w: 600}) + N(c2x, 412, 'that fit antigens on the pathogen', 'middle');
  const defs = `<clipPath id="${p}c1"><circle cx="${c1x}" cy="${c1y}" r="${R}"/></clipPath><clipPath id="${p}c2"><circle cx="${c2x}" cy="${c2y}" r="${R}"/></clipPath>` + lin(p + 'skin', '#fdeee4', '#f8dccb') + rad(p + 'wbc', '#f7f2fc', '#ddd0ef');
  return {title: 'How the body keeps pathogens out', caption: 'Skin, hairs in the nose, mucus and stomach acid stop most pathogens getting in. If they do get in, white blood cells destroy them by phagocytosis and by making antibodies.', svg: svg(422, 'A body outline showing defences against pathogens, a phagocyte engulfing bacteria and a lymphocyte making antibodies that bind to a pathogen', defs, b)};
})();

/* ---------- B11 gas exchange ---------- */
D['B11.1'] = (() => {
  const p = 'B11-1-';
  let b = '';
  // ribs and intercostal muscles behind the lungs
  // chest wall: ribs in section with intercostal muscles between them
  for (const x of [28, 292]) { b += `<path d="M${x} 136V336" stroke="#c9645a" stroke-width="7" stroke-linecap="round" opacity=".8"/>`; for (let i = 0; i < 6; i++) b += `<ellipse cx="${x}" cy="${146 + i * 36}" rx="9" ry="12" fill="url(#${p}bone)" stroke="#b8a888" stroke-width="1.4"/>`; }
  // lungs
  b += `<path d="M146 136C116 128 72 150 56 196C40 246 44 302 60 330C92 346 130 334 146 318C152 270 152 190 146 136Z" fill="url(#${p}lung)" stroke="#b4625c" stroke-width="2"/>`;
  b += `<path d="M174 136C204 128 248 150 262 196C276 246 272 302 256 330C226 344 196 336 180 322C190 304 188 290 174 280C178 240 176 180 174 136Z" fill="url(#${p}lung)" stroke="#b4625c" stroke-width="2"/>`;
  // trachea, bronchi, bronchioles
  const tr = 'M160 50V140M160 140C150 150 130 160 112 176M160 140C170 150 190 160 208 176';
  b += `<path d="${tr}" fill="none" stroke="#c7a99a" stroke-width="22" stroke-linecap="round"/><path d="${tr}" fill="none" stroke="#f3e3d8" stroke-width="16" stroke-linecap="round"/>`;
  for (let y = 58; y < 136; y += 9) b += `<path d="M152 ${y}h16" stroke="#c7a99a" stroke-width="2.4" stroke-linecap="round"/>`;
  const br = (x, y, a, l, d) => { if (d === 0) return `<circle cx="${f(x)}" cy="${f(y)}" r="3.6" fill="#f7d4cf" stroke="#b4625c" stroke-width="1"/>`; const x2 = x + l * Math.cos(a), y2 = y + l * Math.sin(a); return `<path d="M${f(x)} ${f(y)}L${f(x2)} ${f(y2)}" stroke="#e8c9bd" stroke-width="${d * 1.3 + .6}" stroke-linecap="round"/>` + br(x2, y2, a - .45, l * .7, d - 1) + br(x2, y2, a + .45, l * .7, d - 1); };
  b += br(112, 176, 1.9, 40, 4) + br(112, 176, 2.6, 30, 3) + br(208, 176, 1.25, 40, 4) + br(208, 176, .55, 30, 3);
  b += `<path d="M146 36H174V56H146Z" fill="#e8c9bd" stroke="#b49484" stroke-width="1.6" rx="4"/>`;
  // diaphragm
  b += `<path d="M20 352Q160 268 300 352" fill="none" stroke="#a5453c" stroke-width="10" stroke-linecap="round"/><path d="M20 352Q160 268 300 352" fill="none" stroke="#d9786d" stroke-width="5" stroke-linecap="round"/>`;
  const lx = 306;
  b += L(lx, 38, 'start', 174, 46, 'larynx') + L(lx, 90, 'start', 168, 96, 'trachea') + L(lx, 140, 'start', 200, 166, 'bronchus') + L(lx, 192, 'start', 232, 218, 'bronchiole') + L(lx, 236, 'start', 298, 254, 'rib') + L(lx, 282, 'start', 292, 272, 'intercostal', {note: 'muscles'}) + L(lx, 346, 'start', 270, 334, 'diaphragm');
  // zoom into an alveolus
  const zx = 578, zy = 178, zr = 122;
  b += `<path d="M232 226L${zx - 106} ${zy - 60}M236 234L${zx - 100} ${zy + 72}" stroke="${LEAD}" stroke-width="1" stroke-dasharray="4 4"/><circle cx="233" cy="230" r="7" fill="none" stroke="${LEAD}" stroke-width="1.2"/>`;
  let z = `<rect x="${zx - zr}" y="${zy - zr}" width="${2 * zr}" height="${2 * zr}" fill="#fdf3f1"/>`;
  z += `<path d="M${zx - 130} ${zy + 20}C${zx - 90} ${zy + 20} ${zx - 80} ${zy - 90} ${zx} ${zy - 90}C${zx + 80} ${zy - 90} ${zx + 90} ${zy + 20} ${zx + 130} ${zy + 20}" fill="#eaf5fc" stroke="#d99a92" stroke-width="5"/>`;
  z += `<path d="M${zx - 130} ${zy + 44}C${zx - 70} ${zy + 44} ${zx - 60} ${zy + 32} ${zx} ${zy + 32}C${zx + 60} ${zy + 32} ${zx + 70} ${zy + 44} ${zx + 130} ${zy + 44}" fill="none" stroke="#b8372e" stroke-width="34"/><path d="M${zx - 130} ${zy + 44}C${zx - 70} ${zy + 44} ${zx - 60} ${zy + 32} ${zx} ${zy + 32}C${zx + 60} ${zy + 32} ${zx + 70} ${zy + 44} ${zx + 130} ${zy + 44}" fill="none" stroke="#f1c6c0" stroke-width="28"/>`;
  z += [-80, -40, 0, 40, 80].map(d => `<ellipse cx="${zx + d}" cy="${zy + 38 + Math.abs(d) * .12}" rx="12" ry="8" fill="url(#${p}rbc)"/>`).join('');
  z += A(zx - 30, zy - 34, zx - 30, zy + 26, '#d0433a', 3, 11) + A(zx + 30, zy + 26, zx + 30, zy - 34, '#4a5a62', 3, 11);
  z += T(zx - 40, zy - 16, 'O₂', 'end', {w: 700, fill: '#b83a2f'}) + T(zx + 40, zy - 16, 'CO₂', 'start', {w: 700, fill: '#3e4a50'});
  z += T(zx, zy - 56, 'air in alveolus', 'middle', {size: 14}) + T(zx, zy + 94, 'blood in capillary', 'middle', {size: 14});
  b += `<defs><clipPath id="${p}clip"><circle cx="${zx}" cy="${zy}" r="${zr}"/></clipPath></defs><g clip-path="url(#${p}clip)">${z}</g><circle cx="${zx}" cy="${zy}" r="${zr}" fill="none" stroke="${LEAD}" stroke-width="1.5"/>`;
  b += L(zx + 92, zy - 112, 'start', zx + 72, zy - 66, 'alveolus wall', {size: 14}).replace('text-anchor="start"', 'text-anchor="middle"');
  b += N(zx, 330, 'large surface area · thin walls', 'middle', {fill: INK}) + N(zx, 348, 'good blood supply · ventilation', 'middle', {fill: INK});
  const defs = rad(p + 'lung', '#f8cbc6', '#de8f88', .5, .4, .8) + rad(p + 'bone', '#fffaf0', '#e6d8bb') + rad(p + 'rbc', '#e6665b', '#b8322a', .5, .5, .6);
  return {title: 'Gas exchange in an alveolus', caption: 'Oxygen diffuses from the air in the alveolus into the blood; carbon dioxide diffuses from the blood into the alveolus. Many alveoli give a large surface area; thin walls give a short diffusion distance; a good blood supply and ventilation keep the concentration gradients steep.', svg: svg(370, 'The breathing system with larynx, trachea, bronchi, bronchioles, ribs, intercostal muscles and diaphragm, and a close-up of an alveolus next to a capillary with oxygen and carbon dioxide diffusing', defs, b)};
})();

/* ---------- B12 respiration ---------- */
D['B12.1'] = (() => {
  const p = 'B12-1-';
  const cx = 215, cy = 132;
  let b = H(215, 30, 'Aerobic respiration') + H(578, 30, 'Anaerobic (Extended)');
  b += `<ellipse cx="${cx}" cy="${cy}" rx="104" ry="62" fill="url(#${p}out)" stroke="#b5652e" stroke-width="2.2"/><ellipse cx="${cx}" cy="${cy}" rx="94" ry="53" fill="url(#${p}mat)" stroke="#c97a3e" stroke-width="1.5"/>`;
  b += `<path d="M${Array.from({length: 17}, (_, i) => { const x = cx - 84 + i * 10.5, h = 53 * Math.sqrt(Math.max(0, 1 - ((x - cx) / 94) ** 2)) * .78; return `${f(x)} ${f(cy + (i % 2 ? h : -h))}`; }).join('L')}" fill="none" stroke="#c97a3e" stroke-width="5" stroke-linejoin="round" opacity=".85"/>`;
  b += T(20, 104, 'glucose', 'start', {w: 600}) + A(78, 112, 112, 122, LEAD, 2.4, 10) + T(20, 176, 'oxygen', 'start', {w: 600, fill: '#b83a2f'}) + A(72, 166, 114, 150, '#d0433a', 2.4, 10);
  b += A(318, 118, 350, 106, '#4a5a62', 2.4, 10) + T(354, 106, 'carbon', 'start', {w: 600}) + T(354, 122, 'dioxide', 'start', {w: 600}) + A(318, 150, 350, 164, '#2f7fc4', 2.4, 10) + T(354, 172, 'water', 'start', {w: 600, fill: '#1f6fa8'});
  b += BA(cx, 198, cx, 232, 16, '#e9a91c') + T(cx + 22, 222, 'energy released', 'start', {w: 600, fill: '#9a6a08'});
  b += N(cx, 254, 'used for muscle contraction, protein synthesis,', 'middle') + N(cx, 270, 'cell division, growth, nerve impulses, body heat', 'middle');
  b += pill(cx, 306, 'glucose + oxygen → carbon dioxide + water', 384);
  b += N(cx, 344, 'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O', 'middle', {fill: INK});
  // anaerobic
  b += `<line x1="430" y1="20" x2="430" y2="360" stroke="#e3ece6" stroke-width="1.2"/>`;
  b += N(450, 62, 'energy released from one glucose', 'start');
  b += `<rect x="450" y="74" width="250" height="24" rx="6" fill="url(#${p}bar)"/>` + T(460, 91, 'aerobic', 'start', {w: 600, fill: '#fff', size: 14});
  b += `<rect x="450" y="106" width="22" height="24" rx="6" fill="#e9a91c"/>` + T(480, 123, 'anaerobic: much less', 'start', {size: 14});
  b += T(450, 170, 'In muscles during', 'start', {w: 600}) + T(450, 188, 'vigorous exercise:', 'start', {w: 600});
  b += `<rect x="450" y="200" width="250" height="40" rx="12" fill="#fff4dc" stroke="#e5c37a" stroke-width="1.2"/>` + T(575, 226, 'glucose → lactic acid', 'middle', {w: 600});
  b += N(450, 266, 'Lactic acid builds up: an oxygen debt.', 'start', {fill: INK}) + N(450, 286, 'Afterwards a fast heart rate carries it', 'start') + N(450, 302, 'to the liver, and deep, fast breathing', 'start') + N(450, 318, 'supplies oxygen to break it down.', 'start');
  const defs = rad(p + 'out', '#fde2c8', '#f2b484', .45, .4, .8) + rad(p + 'mat', '#fff3e6', '#fbd9b8', .5, .45, .8) + lin(p + 'bar', '#3fa45f', ACC, false);
  return {title: 'Respiration', caption: 'Respiration releases energy from glucose in every living cell. Aerobic respiration needs oxygen and releases much more energy than anaerobic respiration.', svg: svg(360, 'A mitochondrion taking in glucose and oxygen and giving out carbon dioxide and water while releasing energy, and a comparison with anaerobic respiration in muscles', defs, b)};
})();

/* ---------- B13 coordination and response ---------- */
D['B13.1'] = (() => {
  const p = 'B13-1-';
  const SN = '#2f72c4', RN = '#8a5bb5', MN = '#d0603a';
  let b = '';
  // spinal cord section
  const sx = 586, sy = 196;
  b += `<ellipse cx="${sx}" cy="${sy}" rx="108" ry="88" fill="url(#${p}wm)" stroke="#b9ad97" stroke-width="2"/>`;
  b += `<path d="M${sx} ${sy - 26}C${sx - 18} ${sy - 56} ${sx - 54} ${sy - 76} ${sx - 66} ${sy - 62}C${sx - 76} ${sy - 48} ${sx - 40} ${sy - 22} ${sx - 26} ${sy - 4}C${sx - 46} ${sy + 12} ${sx - 80} ${sy + 50} ${sx - 66} ${sy + 66}C${sx - 52} ${sy + 80} ${sx - 22} ${sy + 42} ${sx} ${sy + 24}C${sx + 22} ${sy + 42} ${sx + 52} ${sy + 80} ${sx + 66} ${sy + 66}C${sx + 80} ${sy + 50} ${sx + 46} ${sy + 12} ${sx + 26} ${sy - 4}C${sx + 40} ${sy - 22} ${sx + 76} ${sy - 48} ${sx + 66} ${sy - 62}C${sx + 54} ${sy - 76} ${sx + 18} ${sy - 56} ${sx} ${sy - 26}Z" fill="url(#${p}gm)" stroke="#8f8279" stroke-width="1.5"/><circle cx="${sx}" cy="${sy}" r="5" fill="#fff" stroke="#8f8279"/>`;
  // finger and pin (stimulus)
  b += `<path d="M16 92H96C112 92 120 100 120 108C120 116 112 124 96 124H16Z" fill="url(#${p}skin)" stroke="#c58f74" stroke-width="2"/><path d="M102 96C110 98 114 102 114 108" fill="none" stroke="#e8c2ae" stroke-width="3"/>`;
  b += `<path d="M110 30L108 88" stroke="#7b8a92" stroke-width="2.4" stroke-linecap="round"/><circle cx="110" cy="28" r="6" fill="#d9483b"/>`;
  // muscle (effector)
  b += `<path d="M30 318C60 290 160 286 196 314C160 344 60 342 30 318Z" fill="url(#${p}mus)" stroke="#9b3a30" stroke-width="2"/>` + Array.from({length: 7}, (_, i) => `<path d="M${62 + i * 18} ${300 + Math.abs(i - 3)}V${336 - Math.abs(i - 3)}" stroke="#a8453a" stroke-width="1" opacity=".5"/>`).join('') + `<path d="M30 318H16M196 314H212" stroke="#e8dcc4" stroke-width="6" stroke-linecap="round"/>`;
  // sensory neurone with cell body in the ganglion
  b += `<path d="M106 104C220 104 330 92 420 118L508 140" fill="none" stroke="${SN}" stroke-width="3.2" stroke-linecap="round"/><path d="M98 98l8 6l-8 6M100 104h6" stroke="${SN}" stroke-width="2" fill="none"/>`;
  b += `<ellipse cx="430" cy="118" rx="22" ry="14" fill="#e6eef9" stroke="#a9bfdc" stroke-width="1.2"/><path d="M430 118V104" stroke="${SN}" stroke-width="2.6"/><circle cx="430" cy="100" r="7" fill="${SN}"/>`;
  b += `<path d="M508 140l12 -4M508 140l12 6" stroke="${SN}" stroke-width="2" stroke-linecap="round"/>`;
  // relay neurone
  b += `<path d="M528 144C546 156 556 170 560 188C562 204 560 220 552 236" fill="none" stroke="${RN}" stroke-width="3" stroke-linecap="round"/><circle cx="558" cy="180" r="7" fill="${RN}"/><path d="M552 236l-8 6M552 236l4 9" stroke="${RN}" stroke-width="2" stroke-linecap="round"/>`;
  // motor neurone
  b += `<circle cx="538" cy="256" r="9" fill="${MN}"/><path d="M538 256C500 262 470 266 430 272C320 290 260 318 190 318" fill="none" stroke="${MN}" stroke-width="3.2" stroke-linecap="round"/>` + [[-12, -10], [-14, 0], [-12, 10]].map(([dx, dy]) => `<path d="M190 318l${dx} ${dy}" stroke="${MN}" stroke-width="2" stroke-linecap="round"/><circle cx="${190 + dx}" cy="${318 + dy}" r="2.6" fill="${MN}"/>`).join('');
  // impulse direction
  const tri = (x, y, a, c) => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M-6 -6L6 0L-6 6Z" fill="${c}"/></g>`;
  b += tri(250, 101, 0, SN) + tri(330, 290, 166, MN) + tri(460, 268, 172, MN);
  // labels
  b += T(124, 30, 'stimulus', 'start', {w: 600}) + N(124, 46, 'a pin pricks the skin', 'start');
  b += L(80, 152, 'middle', 100, 112, 'receptor', {});
  b += T(280, 86, 'sensory neurone', 'middle', {w: 600, fill: SN}) + T(330, 324, 'motor neurone', 'middle', {w: 600, fill: MN});
  b += L(620, 50, 'start', 562, 176, 'relay neurone', {via: [600, 50]}).replace(`style="fill:${INK}"`, `style="fill:${RN}"`);
  b += L(586, 312, 'middle', 586, 284, 'spinal cord') + N(586, 328, 'central nervous system', 'middle');
  b += L(112, 376, 'middle', 112, 340, 'effector: muscle', {}) + N(112, 392, 'contracts: the response', 'middle');
  b += pill(470, 380, 'automatic and fast', 200);
  const defs = rad(p + 'wm', '#fbf9f3', '#ece4d4', .5, .5, .7) + rad(p + 'gm', '#d8d0c7', '#b5aa9f', .5, .5, .7) + lin(p + 'skin', '#fdeee4', '#f6d6c2') + rad(p + 'mus', '#ee8b80', '#c2473c', .5, .4, .8);
  return {title: 'A reflex arc', caption: 'A reflex action is automatic and fast. Receptors detect the stimulus; the impulse travels along a sensory neurone to a relay neurone in the spinal cord, then along a motor neurone to an effector (a muscle or gland), which brings about the response.', svg: svg(404, 'A reflex arc: a pin pricks a finger, a sensory neurone carries the impulse to a relay neurone in the spinal cord, and a motor neurone carries it to a muscle', defs, b)};
})();

D['B13.2'] = (() => {
  const p = 'B13-2-';
  let b = person('url(#' + p + 'skin)', '#d9a98e');
  b += `<path d="M108 50a4 3 0 1 0 0.1 0M132 50a4 3 0 1 0 0.1 0" fill="#5a4636"/>`;
  // heart and blood carrying a hormone
  b += `<path d="M128 166C110 154 108 140 116 134C122 130 127 134 128 138C130 134 135 130 141 134C149 140 146 154 128 166Z" fill="#d9574c" stroke="#9b2a22" stroke-width="1.4"/>`;
  b += `<path d="M94 220C80 200 92 170 116 156" fill="none" stroke="#d0433a" stroke-width="3" opacity=".7"/>` + [[88, 206], [88, 186], [100, 168]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.4" fill="#f0b429" stroke="#a87a10" stroke-width=".8"/>`).join('');
  // pancreas, kidneys with adrenal glands, ovaries
  b += `<path d="M104 204C120 194 150 198 166 192C174 190 176 198 170 202C158 210 132 208 118 212C104 216 96 210 104 204Z" fill="url(#${p}pan)" stroke="#b98a4a" stroke-width="1.5"/>`;
  b += [[96, 1], [148, -1]].map(([x, s]) => `<path d="M${x} 228C${x - 14 * s} 228 ${x - 16 * s} 262 ${x} 262C${x + 8 * s} 262 ${x + 8 * s} 252 ${x + 4 * s} 246C${x + 2 * s} 244 ${x + 2 * s} 242 ${x + 4 * s} 240C${x + 8 * s} 236 ${x + 8 * s} 228 ${x} 228Z" fill="url(#${p}kid)" stroke="#7a2d26" stroke-width="1.3"/><path d="M${x - 9} 230Q${x - 2} 218 ${x + 7} 228Z" fill="#f2c94c" stroke="#b8901c" stroke-width="1.3"/>`).join('');
  b += `<path d="M108 334Q120 312 132 334Q132 352 120 356Q108 352 108 334Z" fill="#f2b8c6" stroke="#b5647a" stroke-width="1.3"/><path d="M108 330Q98 324 90 330M132 330Q142 324 150 330" fill="none" stroke="#b5647a" stroke-width="2"/><ellipse cx="88" cy="336" rx="7" ry="5" fill="#f6d36b" stroke="#b8901c"/><ellipse cx="152" cy="336" rx="7" ry="5" fill="#f6d36b" stroke="#b8901c"/>`;
  const lx = 236;
  b += L(lx, 150, 'start', 128, 150, 'target organ, e.g. heart') + N(lx, 166, 'hormones travel in the blood', 'start');
  b += L(lx, 212, 'start', 166, 198, 'pancreas', {note: 'insulin and glucagon'}) + L(lx, 266, 'start', 151, 228, 'adrenal glands', {note: 'adrenaline'});
  b += L(lx, 330, 'start', 156, 336, 'ovaries', {note: 'oestrogen'}) + N(lx, 370, 'In males, testes make testosterone.', 'start', {fill: INK});
  // adrenaline effects
  b += `<line x1="456" y1="24" x2="456" y2="380" stroke="#e3ece6" stroke-width="1.2"/>` + H(582, 40, 'Adrenaline: fight or flight');
  b += `<g transform="translate(496 100)"><path d="M0 22C-26 6 -30 -14 -18 -22C-10 -26 -3 -22 0 -16C3 -22 10 -26 18 -22C30 -14 26 6 0 22Z" fill="url(#${p}heart)" stroke="#8e2a24" stroke-width="1.8"/><path d="M-12 -2h6l3 -8l5 16l3 -8h7" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></g>` + T(536, 98, 'heart rate up', 'start', {w: 600}) + N(536, 114, 'more blood to muscles', 'start');
  b += `<g transform="translate(496 196)"><path d="M-3 -24V-6M3 -24V-6" stroke="#c7a99a" stroke-width="4"/><path d="M-4 -8C-16 -16 -28 -2 -28 14C-28 26 -16 26 -6 20C-4 10 -4 0 -4 -8Z" fill="#eea29b" stroke="#b4625c" stroke-width="1.5"/><path d="M4 -8C16 -16 28 -2 28 14C28 26 16 26 6 20C4 10 4 0 4 -8Z" fill="#eea29b" stroke="#b4625c" stroke-width="1.5"/></g>` + T(536, 194, 'breathing rate up', 'start', {w: 600}) + N(536, 210, 'more oxygen taken in', 'start');
  const eye = (x, y, pr) => `<path d="M${x - 22} ${y}Q${x} ${y - 18} ${x + 22} ${y}Q${x} ${y + 18} ${x - 22} ${y}Z" fill="#fff" stroke="#3d5a4c" stroke-width="1.6"/><circle cx="${x}" cy="${y}" r="9" fill="#5a8fd0"/><circle cx="${x}" cy="${y}" r="${pr}" fill="#13202a"/>`;
  b += eye(490, 290, 2.5) + A(516, 290, 532, 290, LEAD, 1.6, 7) + eye(558, 290, 7) + T(590, 286, 'pupils', 'start', {w: 600}) + T(590, 302, 'widen', 'start', {w: 600}) + N(482, 330, 'more light enters the eyes', 'start');
  const defs = lin(p + 'skin', '#fdeee4', '#f8dccb') + rad(p + 'pan', '#f8dfae', '#e2b566') + rad(p + 'kid', '#d9786d', '#9b3d33') + rad(p + 'heart', '#ee8a80', '#b8382f');
  return {title: 'Glands and their hormones', caption: 'A hormone is a chemical made by a gland and carried by the blood to target organs, where it changes their activity. Adrenaline prepares the body for action: it increases heart rate, breathing rate and pupil size.', svg: svg(392, 'A body outline with the pancreas, adrenal glands and ovaries, a hormone carried in the blood to the heart, and the effects of adrenaline on heart rate, breathing rate and pupils', defs, b)};
})();

D['B13.3'] = (() => {
  const p = 'B13-3-';
  const hx = (x, y, r = 6) => `<path d="M${Array.from({length: 6}, (_, i) => { const a = Math.PI / 6 + i * Math.PI / 3; return `${f(x + r * Math.cos(a))} ${f(y + r * Math.sin(a))}`; }).join('L')}Z" fill="#fff3c4" stroke="#b8901c" stroke-width="1.2"/>`;
  const vessel = (x, y, n) => { const q = rng(n); let g = `<rect x="${x - 34}" y="${y - 16}" width="68" height="32" rx="16" fill="#f3c0b8" stroke="#b8372e" stroke-width="2"/>`; for (let i = 0; i < n; i++) g += hx(x - 22 + (i % 5) * 11 + (i >= 5 ? 5 : 0), y - 6 + (i >= 5 ? 12 : 0)); return g; };
  const pancreas = (x, y, dots) => `<path d="M${x - 32} ${y + 4}C${x - 14} ${y - 12} ${x + 12} ${y - 4} ${x + 28} ${y - 12}C${x + 38} ${y - 14} ${x + 40} ${y - 2} ${x + 32} ${y + 2}C${x + 18} ${y + 10} ${x - 4} ${y + 8} ${x - 20} ${y + 14}C${x - 34} ${y + 18} ${x - 40} ${y + 10} ${x - 32} ${y + 4}Z" fill="url(#${p}pan)" stroke="#b98a4a" stroke-width="1.5"/>` + dots.map(([dx, dy]) => `<circle cx="${x + dx}" cy="${y + dy}" r="3" fill="${ACC}"/>`).join('');
  const liver = (x, y) => `<path d="M${x - 34} ${y - 6}C${x - 20} ${y - 20} ${x + 14} ${y - 20} ${x + 34} ${y - 12}C${x + 40} ${y - 8} ${x + 36} ${y} ${x + 28} ${y + 6}C${x + 12} ${y + 18} ${x - 14} ${y + 20} ${x - 28} ${y + 14}C${x - 38} ${y + 8} ${x - 40} ${y} ${x - 34} ${y - 6}Z" fill="url(#${p}liv)" stroke="#6e2a20" stroke-width="1.5"/>`;
  const card = (cx, cy, icon, title, note) => `<rect x="${cx - 78}" y="${cy - 50}" width="156" height="100" rx="16" fill="#fff" stroke="#cfe0d6" stroke-width="1.5"/>` + icon + T(cx, cy + 24, title, 'middle', {w: 600}) + N(cx, cy + 41, note, 'middle', {fill: INK});
  let b = `<rect x="16" y="168" width="128" height="84" rx="18" fill="#e8f4ec" stroke="#9fcdb0" stroke-width="1.5"/>` + T(80, 202, 'normal blood', 'middle', {w: 600}) + T(80, 220, 'glucose', 'middle', {w: 600}) + N(80, 238, '(set point)', 'middle');
  b += card(268, 82, vessel(268, 66, 10), 'too high', 'e.g. after a meal') + card(450, 82, pancreas(450, 64, [[-14, -8], [0, -14], [14, -14], [26, -20]]), 'pancreas', 'releases insulin') + card(632, 82, liver(632, 64), 'liver', 'glucose → glycogen');
  b += card(268, 338, vessel(268, 322, 3), 'too low', 'e.g. exercise, fasting') + card(450, 338, pancreas(450, 320, [[-14, -8], [0, -14], [14, -14]]).replace(new RegExp(ACC, 'g'), '#d07a1c'), 'pancreas', 'releases glucagon') + card(632, 338, liver(632, 320), 'liver', 'glycogen → glucose');
  b += AQ(80, 166, 90, 82, 186, 82, LEAD, 2.2, 10) + AQ(80, 254, 90, 338, 186, 338, LEAD, 2.2, 10);
  b += A(348, 82, 370, 82, LEAD, 2.2, 10) + A(530, 82, 552, 82, LEAD, 2.2, 10) + A(348, 338, 370, 338, LEAD, 2.2, 10) + A(530, 338, 552, 338, LEAD, 2.2, 10);
  b += AQ(632, 134, 640, 182, 590, 182, ACC, 2.4, 10) + A(590, 182, 150, 182, ACC, 2.4, 11) + AQ(632, 286, 640, 238, 590, 238, ACC, 2.4, 10) + A(590, 238, 150, 238, ACC, 2.4, 11);
  b += pill(390, 210, 'negative feedback', 200);
  b += N(250, 176, 'glucose falls back to normal', 'middle') + N(250, 254, 'glucose rises back to normal', 'middle');
  const defs = rad(p + 'pan', '#f8dfae', '#e2b566') + rad(p + 'liv', '#c9675a', '#8e3a2e', .35, .3, .8);
  return {title: 'Controlling blood glucose (Extended)', caption: 'Homeostasis keeps the internal environment constant by negative feedback. If blood glucose rises above the set point, the pancreas releases insulin and the liver stores glucose as glycogen. If it falls, the pancreas releases glucagon and the liver turns glycogen back into glucose.', svg: svg(400, 'Negative feedback control of blood glucose: when it is too high the pancreas releases insulin and the liver stores glycogen; when it is too low the pancreas releases glucagon and the liver releases glucose', defs, b)};
})();

/* ---------- B14 drugs ---------- */
D['B14.1'] = (() => {
  const p = 'B14-1-';
  const pillM = (x, y, a) => `<g transform="translate(${x} ${y}) rotate(${a})"><rect x="-9" y="-4.5" width="18" height="9" rx="4.5" fill="#fff" stroke="#c0504a" stroke-width="1.3"/><path d="M-9 -4.5H0V4.5H-9Z" fill="#e8746a" clip-path="url(#${p}pc)"/><rect x="-9" y="-4.5" width="18" height="9" rx="4.5" fill="none" stroke="#c0504a" stroke-width="1.3"/></g>`;
  let b = H(128, 30, 'Bacteria: killed') + H(360, 30, 'Viruses: no effect') + H(592, 30, 'Resistance (Extended)');
  b += `<line x1="244" y1="20" x2="244" y2="340" stroke="#e3ece6" stroke-width="1.2"/><line x1="476" y1="20" x2="476" y2="340" stroke="#e3ece6" stroke-width="1.2"/>`;
  // a bacterial cell
  b += `<path d="M196 120q14 -10 22 4t20 2" fill="none" stroke="#3f7a2c" stroke-width="2"/><rect x="40" y="82" width="158" height="76" rx="38" fill="#cfe7b8" stroke="#3f7a2c" stroke-width="4"/><rect x="47" y="89" width="144" height="62" rx="31" fill="url(#${p}cyt)" stroke="#7fae5f" stroke-width="1.3"/>`;
  b += `<path d="M90 112C100 98 130 102 128 118C126 134 96 136 88 124C84 118 98 110 110 116C120 122 108 130 100 124" fill="none" stroke="#7a5bb0" stroke-width="2.4"/><circle cx="160" cy="104" r="7" fill="none" stroke="#c46a8a" stroke-width="2"/><circle cx="168" cy="134" r="5" fill="none" stroke="#c46a8a" stroke-width="2"/>` + [[66, 104], [72, 136], [142, 140], [150, 118], [62, 120], [120, 142]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.4" fill="#5b4a3a"/>`).join('');
  b += pillM(60, 186, 20) + pillM(118, 192, -10) + pillM(176, 182, 30);
  b += L(52, 62, 'middle', 58, 86, 'cell wall', {size: 14}) + L(176, 62, 'middle', 162, 98, 'plasmid', {size: 14}) + L(118, 234, 'middle', 110, 116, 'circular DNA', {size: 14});
  b += N(128, 270, 'Antibiotics kill bacteria', 'middle', {fill: INK}) + N(128, 286, 'or stop them growing.', 'middle', {fill: INK});
  // viruses
  const virus = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${Array.from({length: 10}, (_, i) => { const a = i * Math.PI / 5; return `<path d="M${f(14 * Math.cos(a))} ${f(14 * Math.sin(a))}L${f(20 * Math.cos(a))} ${f(20 * Math.sin(a))}" stroke="#8a5bb5" stroke-width="2"/><circle cx="${f(21 * Math.cos(a))}" cy="${f(21 * Math.sin(a))}" r="2.4" fill="#8a5bb5"/>`; }).join('')}<circle r="14" fill="url(#${p}vir)" stroke="#6e3f9a" stroke-width="1.6"/><path d="M-6 -4q3 -6 6 0t6 0M-6 4q3 -6 6 0t6 0" fill="none" stroke="#f3e9ff" stroke-width="1.8"/></g>`;
  b += virus(310, 120, 1.5) + virus(410, 104) + virus(396, 156, .9);
  b += pillM(292, 196, 15) + pillM(352, 190, -20) + pillM(420, 200, 10);
  b += AQ(292, 186, 300, 160, 286, 150, LEAD, 1.4, 7, '3 3');
  b += L(304, 234, 'middle', 310, 124, 'genetic material', {size: 14}) + L(420, 234, 'middle', 424, 112, 'protein coat', {size: 14});
  b += N(360, 270, 'Antibiotics do not affect', 'middle', {fill: INK}) + N(360, 286, 'viruses (colds, flu, HIV).', 'middle', {fill: INK});
  // resistance as natural selection
  const pop = (x0, y0, res) => res.map((r, i) => bacterium(x0 + (i % 4) * 30, y0 + Math.floor(i / 4) * 24, (i * 37) % 60 - 30, .9, r ? '#f0a24a' : '#7cc36a', r ? '#a8600e' : '#3f7a2c')).join('');
  b += pop(508, 72, [0, 0, 1, 0, 0, 0, 0, 0]) + BA(568, 124, 568, 152, 12, '#e8746a') + N(586, 142, 'antibiotic', 'start', {fill: '#c0504a'});
  b += pop(508, 176, [0, 0, 1, 0, 0, 0, 0, 0]).replace(/#7cc36a/g, '#e3eedb').replace(/#3f7a2c/g, '#b9c9b0') + BA(568, 226, 568, 254, 12, LEAD) + N(586, 244, 'survivors divide', 'start');
  b += pop(508, 270, [1, 1, 1, 1, 1, 1, 1, 1]);
  b += `<g transform="translate(656 96)">${bacterium(0, 0, 0, .9, '#f0a24a', '#a8600e')}</g>` + N(640, 118, 'resistant', 'start', {size: 12});
  b += N(592, 332, 'Use antibiotics only when essential.', 'middle', {fill: INK});
  const defs = `<clipPath id="${p}pc"><rect x="-9" y="-4.5" width="18" height="9" rx="4.5"/></clipPath>` + lin(p + 'cyt', '#eef7e2', '#dcedc8') + rad(p + 'vir', '#c9a6ec', '#8a5bb5');
  return {title: 'Antibiotics: bacteria yes, viruses no', caption: 'Antibiotics kill bacteria but do not affect viruses, so they do not treat colds or flu. Some bacteria are resistant to antibiotics, which makes the antibiotics less effective.', svg: svg(346, 'A bacterium attacked by antibiotics, viruses that antibiotics do not affect, and a population where only resistant bacteria survive an antibiotic and multiply', defs, b)};
})();

/* ---------- B15 reproduction ---------- */
D['B15.1'] = (() => {
  const p = 'B15-1-';
  let b = H(120, 30, 'Bacteria') + H(360, 30, 'Potato') + H(596, 30, 'Strawberry');
  b += `<line x1="236" y1="20" x2="236" y2="300" stroke="#e3ece6" stroke-width="1.2"/><line x1="484" y1="20" x2="484" y2="300" stroke="#e3ece6" stroke-width="1.2"/>`;
  // binary fission
  const bac = (x, y, w) => `<rect x="${x - w / 2}" y="${y - 12}" width="${w}" height="24" rx="12" fill="url(#${p}bac)" stroke="#3f7a2c" stroke-width="1.8"/><circle cx="${x}" cy="${y}" r="5" fill="none" stroke="#7a5bb0" stroke-width="1.8"/>`;
  b += bac(120, 76, 70) + A(120, 94, 120, 116, LEAD, 2, 8);
  b += `<path d="M84 130H156V154H84Z" fill="none"/>` + `<path d="M86 142C86 134 92 130 100 130H140C148 130 154 134 154 142C154 150 148 154 140 154H100C92 154 86 150 86 142Z" fill="url(#${p}bac)" stroke="#3f7a2c" stroke-width="1.8"/><path d="M120 130V154" stroke="#3f7a2c" stroke-width="2.4"/><circle cx="104" cy="142" r="4.5" fill="none" stroke="#7a5bb0" stroke-width="1.8"/><circle cx="136" cy="142" r="4.5" fill="none" stroke="#7a5bb0" stroke-width="1.8"/>` + A(120, 162, 120, 184, LEAD, 2, 8);
  b += bac(80, 204, 54) + bac(160, 204, 54) + A(80, 222, 66, 240, LEAD, 1.6, 7) + A(80, 222, 94, 240, LEAD, 1.6, 7) + A(160, 222, 146, 240, LEAD, 1.6, 7) + A(160, 222, 174, 240, LEAD, 1.6, 7);
  b += [50, 98, 136, 184].map(x => bac(x + 4, 256, 38)).join('');
  b += T(120, 292, 'binary fission', 'middle', {w: 600});
  // potato
  b += `<rect x="248" y="150" width="224" height="150" rx="10" fill="url(#${p}soil)"/>`;
  b += `<g fill="url(#${p}leaf)" stroke="#2f6b28" stroke-width="1.4">${leafPath(354, 112, 52, 16, 200)}${leafPath(356, 96, 50, 15, -20)}${leafPath(354, 70, 44, 13, 210)}${leafPath(356, 60, 40, 12, -40)}${leafPath(380, 128, 40, 12, -10)}</g><path d="M356 150V56" stroke="#4d8a3a" stroke-width="4" stroke-linecap="round"/>`;
  b += `<g stroke="#b9925e" stroke-width="2" fill="none" stroke-linecap="round"><path d="M356 150v24M356 160C330 170 310 190 296 214M356 162C384 176 410 196 424 228M356 170C352 200 346 230 340 250"/></g>`;
  b += [[296, 226, 24, 15], [430, 242, 26, 16], [342, 262, 22, 14]].map(([x, y, rx, ry]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#${p}tub)" stroke="#8a5f30" stroke-width="1.5"/><circle cx="${x - 8}" cy="${y - 4}" r="1.8" fill="#8a5f30"/><circle cx="${x + 9}" cy="${y + 3}" r="1.8" fill="#8a5f30"/>`).join('');
  b += L(396, 186, 'start', 422, 230, 'tubers', {size: 15}).replace('text-anchor="start"', 'text-anchor="start"');
  b += N(360, 318, 'each tuber grows a new plant', 'middle');
  // strawberry
  b += `<rect x="496" y="230" width="208" height="70" rx="10" fill="url(#${p}soil)"/>`;
  const rosette = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" fill="url(#${p}leaf)" stroke="#2f6b28" stroke-width="1.4">${[-40, 0, 40].map(a => `<g transform="rotate(${a})"><path d="M0 0V-40" stroke="#4d8a3a" stroke-width="2.4"/><ellipse cx="0" cy="-54" rx="14" ry="17"/><ellipse cx="-14" cy="-44" rx="11" ry="13" transform="rotate(-30 -14 -44)"/><ellipse cx="14" cy="-44" rx="11" ry="13" transform="rotate(30 14 -44)"/></g>`).join('')}</g>`;
  b += rosette(540, 230, 1) + rosette(664, 230, .62);
  b += `<path d="M544 228C580 196 630 196 662 228" fill="none" stroke="#8a5f30" stroke-width="2.6"/><g stroke="#b9925e" stroke-width="2" fill="none"><path d="M540 232l-8 24M540 232l10 22M664 232l-6 18M664 232l8 16"/></g>`;
  b += `<path d="M516 228C510 212 520 200 530 208C536 214 530 228 516 228Z" fill="#e2453a" stroke="#a8261f" stroke-width="1.2"/>`;
  b += L(604, 168, 'middle', 604, 205, 'runner', {size: 15}) + L(664, 272, 'middle', 664, 236, 'new plant', {size: 15}).replace('fill:#0c2a1a', 'fill:#fff');
  b += N(596, 318, 'plantlets root along the runner', 'middle');
  b += pill(360, 352, 'one parent → genetically identical offspring', 380);
  const defs = rad(p + 'bac', '#bfe5a6', '#7cc36a') + lin(p + 'soil', '#d3b287', '#a47a4c') + lin(p + 'leaf', '#8fd06f', '#4a9a3a') + rad(p + 'tub', '#ecc48c', '#c18f52');
  return {title: 'Asexual reproduction', caption: 'Asexual reproduction needs only one parent and produces offspring that are genetically identical to the parent and to each other. Examples include bacteria dividing, potato tubers and strawberry runners.', svg: svg(376, 'Three examples of asexual reproduction: a bacterium dividing by binary fission, a potato plant with tubers and a strawberry plant with a runner and a new plantlet', defs, b)};
})();

D['B15.2'] = (() => {
  const p = 'B15-2-';
  const chrom = (x, y, a, c, l = 12) => `<rect x="${f(x - 2.4)}" y="${f(y - l / 2)}" width="4.8" height="${l}" rx="2.4" transform="rotate(${a} ${x} ${y})" fill="${c}"/>`;
  const MB = '#2f6fb0', FP = '#c2477a';
  let b = '';
  // sperm
  b += `<path d="M16 160q10 -14 20 0t20 0t20 0" fill="none" stroke="#7f95a6" stroke-width="2.4" stroke-linecap="round"/><path d="M76 160L92 156" stroke="#9aa9b6" stroke-width="5" stroke-linecap="round"/>`;
  b += `<ellipse cx="108" cy="154" rx="18" ry="12" transform="rotate(-12 108 154)" fill="url(#${p}sp)" stroke="#4f6a80" stroke-width="1.6"/><path d="M116 143Q130 148 124 160" fill="none" stroke="#a7c7e6" stroke-width="4" stroke-linecap="round"/>` + chrom(102, 152, 30, MB, 9) + chrom(108, 154, -10, MB, 9) + chrom(114, 152, 60, MB, 9);
  // egg
  b += `<circle cx="230" cy="154" r="72" fill="#fdf6e6" stroke="#e8d9b0" stroke-width="8" opacity=".9"/><circle cx="230" cy="154" r="62" fill="url(#${p}egg)" stroke="#d6b77a" stroke-width="1.5"/>`;
  b += [[200, 120], [262, 130], [256, 190], [204, 192], [190, 156], [270, 160], [232, 206], [230, 106]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#e9c98a"/>`).join('');
  b += `<circle cx="232" cy="154" r="24" fill="#f6e3ef" stroke="#b0608a" stroke-width="1.6"/>` + chrom(222, 152, 20, FP) + chrom(232, 156, -15, FP) + chrom(242, 150, 40, FP);
  b += A(130, 150, 158, 152, LEAD, 2, 8);
  // fertilisation arrow
  b += BA(316, 154, 372, 154, 18, ACC) + N(344, 130, 'nuclei fuse', 'middle', {fill: INK, w: 600});
  // zygote
  b += `<circle cx="448" cy="154" r="58" fill="url(#${p}egg)" stroke="#d6b77a" stroke-width="1.5"/><circle cx="448" cy="154" r="28" fill="#efe6f6" stroke="#8a5bb5" stroke-width="1.6"/>` + chrom(434, 148, 20, MB) + chrom(442, 160, -15, MB) + chrom(452, 146, 40, MB) + chrom(438, 162, 60, FP) + chrom(456, 160, -30, FP) + chrom(462, 150, 10, FP);
  b += A(514, 154, 548, 154, LEAD, 2, 9) + N(531, 140, 'mitosis', 'middle', {size: 12});
  // embryo (ball of cells)
  const emb = [[612, 130], [640, 138], [584, 146], [626, 160], [600, 170], [652, 166], [612, 188], [638, 186]];
  b += `<circle cx="618" cy="158" r="54" fill="#fdf6e6" stroke="#e8d9b0" stroke-width="2"/>` + emb.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="18" fill="url(#${p}egg)" stroke="#c9a45e" stroke-width="1.4"/><circle cx="${x}" cy="${y}" r="5" fill="#c9b2e6"/>`).join('');
  // labels
  b += T(80, 244, 'sperm', 'middle', {w: 600}) + N(80, 260, 'male gamete', 'middle') + N(80, 276, 'haploid: 23', 'middle');
  b += T(230, 256, 'egg cell', 'middle', {w: 600}) + N(230, 272, 'female gamete', 'middle') + N(230, 288, 'haploid: 23', 'middle');
  b += T(448, 244, 'zygote', 'middle', {w: 600}) + N(448, 260, 'diploid: 46', 'middle') + N(448, 276, '(23 pairs)', 'middle');
  b += T(618, 244, 'embryo', 'middle', {w: 600}) + N(618, 260, 'genes from', 'middle') + N(618, 276, 'both parents', 'middle');
  b += `<circle cx="196" cy="40" r="5" fill="${MB}"/>` + N(206, 45, 'chromosome from father', 'start') + `<circle cx="396" cy="40" r="5" fill="${FP}"/>` + N(406, 45, 'chromosome from mother', 'start');
  b += pill(360, 318, 'offspring are genetically different from each other', 430);
  const defs = rad(p + 'sp', '#e5eff8', '#a9c3dc') + rad(p + 'egg', '#fffaf0', '#f6e3bd', .45, .4, .8);
  return {title: 'Sexual reproduction', caption: 'In sexual reproduction the nuclei of two gametes fuse (fertilisation) to form a zygote. Offspring get genes from both parents, so they are genetically different from each other. Extended: gametes are haploid and the zygote is diploid.', svg: svg(344, 'A sperm reaching an egg cell, their haploid nuclei fusing at fertilisation to give a diploid zygote, which divides into an embryo', defs, b)};
})();

D['B15.3'] = (() => {
  const p = 'B15-3-';
  const cx = 340;
  let b = '';
  // stalk, sepals
  b += `<path d="M${cx} 412V332" stroke="#4d8a3a" stroke-width="12" stroke-linecap="round"/>`;
  b += `<path d="M${cx - 26} 322C${cx - 60} 318 ${cx - 92} 332 ${cx - 104} 356C${cx - 74} 356 ${cx - 46} 348 ${cx - 22} 334Z" fill="url(#${p}sep)" stroke="#2f6b28" stroke-width="1.5"/><path d="M${cx + 26} 322C${cx + 60} 318 ${cx + 92} 332 ${cx + 104} 356C${cx + 74} 356 ${cx + 46} 348 ${cx + 22} 334Z" fill="url(#${p}sep)" stroke="#2f6b28" stroke-width="1.5"/>`;
  // back petal and front petals (cut)
  b += `<path d="M${cx - 16} 312C${cx - 46} 230 ${cx - 40} 140 ${cx} 96C${cx + 40} 140 ${cx + 46} 230 ${cx + 16} 312Z" fill="url(#${p}pb)" stroke="#d07aa0" stroke-width="1.4"/>`;
  b += `<path d="M${cx - 22} 318C${cx - 84} 302 ${cx - 150} 246 ${cx - 150} 150C${cx - 120} 160 ${cx - 80} 200 ${cx - 50} 250C${cx - 40} 270 ${cx - 30} 296 ${cx - 22} 318Z" fill="url(#${p}pl)" stroke="#b84a7a" stroke-width="1.6"/><path d="M${cx + 22} 318C${cx + 84} 302 ${cx + 150} 246 ${cx + 150} 150C${cx + 120} 160 ${cx + 80} 200 ${cx + 50} 250C${cx + 40} 270 ${cx + 30} 296 ${cx + 22} 318Z" fill="url(#${p}pr)" stroke="#b84a7a" stroke-width="1.6"/>`;
  // receptacle and nectaries
  b += `<path d="M${cx - 36} 318Q${cx} 346 ${cx + 36} 318Q${cx + 30} 340 ${cx} 344Q${cx - 30} 340 ${cx - 36} 318Z" fill="#7fbf5e" stroke="#2f6b28" stroke-width="1.5"/>`;
  // stamens
  const stamen = (x2, y2, s) => `<path d="M${cx + s * 18} 316C${cx + s * 30} 270 ${x2 - s * 4} 230 ${x2} ${y2 + 18}" fill="none" stroke="#e7d58a" stroke-width="3.6" stroke-linecap="round"/><ellipse cx="${x2}" cy="${y2}" rx="8" ry="19" transform="rotate(${s * 12} ${x2} ${y2})" fill="url(#${p}an)" stroke="#b4791a" stroke-width="1.5"/>` + [[-3, -8], [3, -2], [-2, 6], [3, 10]].map(([dx, dy]) => `<circle cx="${x2 + dx}" cy="${y2 + dy}" r="1.6" fill="#fff3b0"/>`).join('');
  b += stamen(cx - 70, 170, -1) + stamen(cx + 70, 170, 1) + stamen(cx - 40, 196, -1) + stamen(cx + 40, 196, 1);
  b += [[cx - 86, 136], [cx - 96, 150], [cx + 88, 140], [cx + 98, 128]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.2" fill="#f0c43c" stroke="#b4791a" stroke-width=".8"/>`).join('');
  // carpel: ovary, style, stigma
  b += `<path d="M${cx - 24} 320C${cx - 40} 292 ${cx - 34} 258 ${cx - 12} 250H${cx + 12}C${cx + 34} 258 ${cx + 40} 292 ${cx + 24} 320Z" fill="url(#${p}ov)" stroke="#2f6b28" stroke-width="1.8"/><path d="M${cx - 16} 312C${cx - 28} 292 ${cx - 24} 266 ${cx - 8} 260H${cx + 8}C${cx + 24} 266 ${cx + 28} 292 ${cx + 16} 312Z" fill="#eaf6dd"/>`;
  b += [[-9, 272], [9, 280], [-9, 292], [9, 300]].map(([dx, y]) => `<path d="M${cx} ${y}H${cx + dx * .4}" stroke="#7fbf5e" stroke-width="1.5"/><ellipse cx="${cx + dx}" cy="${y}" rx="6" ry="4.5" fill="#fff7d6" stroke="#b9a35c" stroke-width="1.2"/>`).join('') + `<path d="M${cx} 264V308" stroke="#7fbf5e" stroke-width="2"/>`;
  b += `<path d="M${cx} 252V134" stroke="#9ccd6e" stroke-width="7" stroke-linecap="round"/><path d="M${cx} 252V134" stroke="#c6e6a3" stroke-width="3" stroke-linecap="round"/>`;
  b += `<path d="M${cx - 16} 128C${cx - 20} 112 ${cx - 6} 106 ${cx} 116C${cx + 6} 106 ${cx + 20} 112 ${cx + 16} 128C${cx + 10} 138 ${cx - 10} 138 ${cx - 16} 128Z" fill="#b6d84e" stroke="#6f8a1e" stroke-width="1.6"/>`;
  // labels
  const rx = 520, lx = 160;
  b += L(rx, 112, 'start', cx + 14, 122, 'stigma', {note: 'catches pollen'}) + L(rx, 170, 'start', cx + 74, 162, 'anther', {note: 'makes pollen'}) + L(rx, 226, 'start', cx + 4, 214, 'style') + L(rx, 262, 'start', cx + 50, 262, 'filament');
  b += L(rx, 302, 'start', cx + 28, 296, 'ovary') + L(rx, 344, 'start', cx + 11, 300, 'ovule', {note: 'becomes a seed'});
  b += L(lx, 136, 'end', cx - 94, 150, 'pollen grains') + L(lx, 220, 'end', cx - 132, 210, 'petal', {note: 'attracts insects'}) + L(lx, 312, 'end', cx - 30, 330, 'receptacle') + L(lx, 362, 'end', cx - 84, 352, 'sepal', {note: 'protects the bud'});
  b += N(520, 386, 'stamen = anther + filament', 'start', {fill: ACC, w: 600}) + N(520, 404, 'carpel = stigma + style + ovary', 'start', {fill: ACC, w: 600});
  const defs = lin(p + 'sep', '#8fd06f', '#4a9a3a') + lin(p + 'pb', '#fbe0ec', '#f2bcd3') + lin(p + 'pl', '#f7a8c8', '#e0679a', false) + lin(p + 'pr', '#e0679a', '#f7a8c8', false) + rad(p + 'an', '#ffd76a', '#e59a1c') + rad(p + 'ov', '#bfe69f', '#6fb24e');
  return {title: 'Parts of an insect-pollinated flower', caption: 'Stamens (anther and filament) make pollen; the carpel (stigma, style and ovary) receives it. Large, brightly coloured petals attract insects; sepals protect the bud. Pollination is the transfer of pollen from an anther to a stigma; ovules in the ovary become seeds.', svg: svg(350, 'Half-flower of an insect-pollinated flower: stigma, style, ovary and ovules, anthers on filaments, petals, sepals and receptacle', defs, `<g transform="translate(0 -70)">${b}</g>`)};
})();

D['B15.4'] = (() => {
  const p = 'B15-4-';
  let b = H(232, 28, 'Male') + H(506, 28, 'Female');
  b += `<line x1="372" y1="20" x2="372" y2="390" stroke="#e3ece6" stroke-width="1.2"/>`;
  const mx = 232;
  // sperm ducts behind the bladder
  b += `<path d="M${mx - 44} 302C${mx - 74} 260 ${mx - 82} 150 ${mx - 62} 96C${mx - 46} 62 ${mx - 6} 76 ${mx - 8} 112C${mx - 10} 132 ${mx - 8} 150 ${mx - 6} 160M${mx + 44} 302C${mx + 74} 260 ${mx + 82} 150 ${mx + 62} 96C${mx + 46} 62 ${mx + 6} 76 ${mx + 8} 112C${mx + 10} 132 ${mx + 8} 150 ${mx + 6} 160" fill="none" stroke="#5b8fd0" stroke-width="4.5" stroke-linecap="round"/>`;
  b += `<path d="M${mx - 40} 90C${mx - 40} 62 ${mx + 40} 62 ${mx + 40} 90C${mx + 40} 124 ${mx + 22} 142 ${mx} 142C${mx - 22} 142 ${mx - 40} 124 ${mx - 40} 90Z" fill="url(#${p}bl)" stroke="#c2a24a" stroke-width="1.8"/>` + N(mx, 104, 'bladder', 'middle', {size: 12});
  b += `<ellipse cx="${mx}" cy="164" rx="24" ry="18" fill="url(#${p}pr)" stroke="#9b6a3a" stroke-width="1.6"/>`;
  // scrotum and testes
  b += `<path d="M${mx - 74} 290C${mx - 84} 330 ${mx - 50} 362 ${mx} 352C${mx + 50} 362 ${mx + 84} 330 ${mx + 74} 290C${mx + 54} 268 ${mx - 54} 268 ${mx - 74} 290Z" fill="url(#${p}sc)" stroke="#c99a84" stroke-width="1.8"/>`;
  b += [-44, 44].map(dx => `<ellipse cx="${mx + dx}" cy="314" rx="22" ry="28" fill="url(#${p}te)" stroke="#a0566a" stroke-width="1.6"/><path d="M${mx + dx + (dx < 0 ? 14 : -14)} 292q8 10 2 24t4 22" fill="none" stroke="#a0566a" stroke-width="3" opacity=".6"/>`).join('');
  // penis with urethra
  b += `<path d="M${mx - 18} 182V328Q${mx - 18} 352 ${mx} 352Q${mx + 18} 352 ${mx + 18} 328V182Z" fill="url(#${p}pe)" stroke="#c99a84" stroke-width="1.8"/><path d="M${mx} 142V344" stroke="#e2b36a" stroke-width="4" stroke-linecap="round"/>`;
  b += L(130, 60, 'end', mx - 68, 104, 'sperm duct') + L(130, 160, 'end', mx - 22, 164, 'prostate gland') + L(130, 230, 'end', mx, 230, 'urethra', {via: [182, 225]});
  b += L(130, 286, 'end', mx - 44, 300, 'testis') + L(130, 350, 'end', mx - 66, 332, 'scrotum') + L(334, 360, 'middle', mx + 14, 336, 'penis');
  // female
  const fx = 506;
  b += `<path d="M${fx - 52} 96C${fx - 86} 82 ${fx - 120} 96 ${fx - 114} 132M${fx + 52} 96C${fx + 86} 82 ${fx + 120} 96 ${fx + 114} 132" fill="none" stroke="#d27c94" stroke-width="7" stroke-linecap="round"/>`;
  b += [-1, 1].map(s => `<path d="M${fx + s * 114} 132l${s * 10} 6M${fx + s * 114} 132l${s * 4} 12M${fx + s * 114} 132l${s * -4} 12" stroke="#d27c94" stroke-width="3" stroke-linecap="round"/><ellipse cx="${fx + s * 104}" cy="164" rx="20" ry="14" fill="url(#${p}ova)" stroke="#b8901c" stroke-width="1.5"/><circle cx="${fx + s * 98}" cy="160" r="4" fill="#fffbe6" stroke="#d6b04a"/>`).join('');
  b += `<path d="M${fx - 60} 90C${fx - 60} 76 ${fx + 60} 76 ${fx + 60} 90C${fx + 60} 150 ${fx + 30} 200 ${fx + 18} 226H${fx - 18}C${fx - 30} 200 ${fx - 60} 150 ${fx - 60} 90Z" fill="url(#${p}ut)" stroke="#a8445e" stroke-width="2"/><path d="M${fx - 36} 98H${fx + 36}L${fx + 4} 196H${fx - 4}Z" fill="#fbe4ea" stroke="#d27c94" stroke-width="1.4" stroke-linejoin="round"/>`;
  b += `<path d="M${fx - 18} 226H${fx + 18}V246H${fx - 18}Z" fill="#c95f7a" stroke="#a8445e" stroke-width="1.6"/><path d="M${fx - 22} 246H${fx + 22}V350Q${fx + 22} 360 ${fx + 12} 360H${fx - 12}Q${fx - 22} 360 ${fx - 22} 350Z" fill="url(#${p}va)" stroke="#a8445e" stroke-width="1.8"/><path d="M${fx} 232V356" stroke="#fbe4ea" stroke-width="5" stroke-linecap="round"/>`;
  b += L(644, 64, 'start', fx + 90, 92, 'oviduct') + L(644, 170, 'start', fx + 116, 168, 'ovary') + L(644, 230, 'start', fx + 30, 150, 'uterus', {via: [600, 225]}) + L(644, 282, 'start', fx + 18, 236, 'cervix', {via: [604, 277]}) + L(644, 340, 'start', fx + 22, 320, 'vagina');
  b += N(fx, 384, 'fertilisation happens in an oviduct', 'middle');
  const defs = rad(p + 'bl', '#fff6d8', '#f3df9a') + rad(p + 'pr', '#e8c39a', '#c49565') + rad(p + 'sc', '#fbe3d6', '#efc3ad') + rad(p + 'te', '#f6c6d2', '#d9869c') + lin(p + 'pe', '#f6d2c2', '#fbe6dc', false) + rad(p + 'ova', '#fff1b8', '#f0c84a') + rad(p + 'ut', '#f2a6ba', '#d0607e', .5, .35, .8) + lin(p + 'va', '#f4bccb', '#e595ab', false);
  return {title: 'Human reproductive organs', caption: 'Male: testes make sperm and testosterone; the scrotum holds the testes; sperm ducts carry sperm to the urethra; the prostate gland adds fluid; the penis passes sperm into the vagina. Female: ovaries release eggs; oviducts carry eggs and are where fertilisation happens; the uterus is where the fetus develops; the cervix is its opening.', svg: svg(396, 'Front views of the male reproductive system (testes, scrotum, sperm ducts, prostate gland, urethra, penis) and the female reproductive system (ovaries, oviducts, uterus, cervix, vagina)', defs, b)};
})();

D['B15.5'] = (() => {
  const p = 'B15-5-';
  const vx = 124, vy = 150;
  let b = Array.from({length: 14}, (_, i) => { const a = i * Math.PI / 7; return `<path d="M${f(vx + 72 * Math.cos(a))} ${f(vy + 72 * Math.sin(a))}L${f(vx + 86 * Math.cos(a))} ${f(vy + 86 * Math.sin(a))}" stroke="#8a5bb5" stroke-width="3"/><circle cx="${f(vx + 89 * Math.cos(a))}" cy="${f(vy + 89 * Math.sin(a))}" r="6" fill="url(#${p}knob)"/>`; }).join('');
  b += `<circle cx="${vx}" cy="${vy}" r="74" fill="url(#${p}env)" stroke="#8a5bb5" stroke-width="3"/><path d="M${vx - 22} ${vy - 44}L${vx + 22} ${vy - 44}L${vx + 34} ${vy + 44}L${vx - 34} ${vy + 44}Z" fill="#f3c86a" stroke="#b4791a" stroke-width="2" stroke-linejoin="round"/>`;
  b += `<path d="M${vx - 14} ${vy - 30}q8 8 0 16t0 16t0 16t2 14M${vx + 8} ${vy - 30}q8 8 0 16t0 16t0 16t2 14" fill="none" stroke="#c2477a" stroke-width="2.6"/>`;
  b += L(vx, 270, 'middle', vx - 10, vy + 10, 'genetic material', {}) + L(vx + 40, 26, 'middle', vx + 26, vy - 30, 'protein coat');
  b += T(vx, 304, 'HIV, a virus', 'middle', {w: 600}) + N(vx, 322, 'infection may lead to AIDS', 'middle');
  // spread by
  b += `<line x1="256" y1="20" x2="256" y2="350" stroke="#e3ece6" stroke-width="1.2"/><line x1="484" y1="20" x2="484" y2="350" stroke="#e3ece6" stroke-width="1.2"/>`;
  b += H(370, 36, 'Spread by') + H(594, 36, 'Limit spread by');
  const syringe = (x, y) => `<g transform="translate(${x} ${y}) rotate(-35)"><rect x="-18" y="-6" width="34" height="12" rx="2" fill="#eaf4fb" stroke="#6f8a9c" stroke-width="1.5"/><rect x="-14" y="-4" width="18" height="8" fill="#e06156"/><path d="M16 0H30M-18 0H-26M-26 -7V7" stroke="#6f8a9c" stroke-width="2"/></g>`;
  const people = (x, y) => `<circle cx="${x - 10}" cy="${y - 12}" r="7" fill="#f3c9b4" stroke="#c58f74" stroke-width="1.3"/><path d="M${x - 22} ${y + 12}Q${x - 10} ${y - 6} ${x + 2} ${y + 12}Z" fill="#9fc3e6" stroke="#5f8ab8" stroke-width="1.3"/><circle cx="${x + 10}" cy="${y - 12}" r="7" fill="#f3c9b4" stroke="#c58f74" stroke-width="1.3"/><path d="M${x - 2} ${y + 12}Q${x + 10} ${y - 6} ${x + 22} ${y + 12}Z" fill="#f2a9c3" stroke="#c26a8e" stroke-width="1.3"/>`;
  const drop = (x, y) => `<path d="M${x} ${y - 14}C${x + 6} ${y - 4} ${x + 10} ${y + 1} ${x + 10} ${y + 6}A10 10 0 0 1 ${x - 10} ${y + 6}C${x - 10} ${y + 1} ${x - 6} ${y - 4} ${x} ${y - 14}Z" fill="#d9483b" stroke="#9b2a22" stroke-width="1.2"/>`;
  const mother = (x, y) => `<circle cx="${x}" cy="${y - 14}" r="7" fill="#f3c9b4" stroke="#c58f74" stroke-width="1.3"/><path d="M${x - 10} ${y + 14}Q${x - 12} ${y - 6} ${x} ${y - 6}Q${x + 16} ${y - 4} ${x + 12} ${y + 14}Z" fill="#f2a9c3" stroke="#c26a8e" stroke-width="1.3"/><circle cx="${x + 6}" cy="${y + 4}" r="4" fill="#f3c9b4" stroke="#c58f74"/>`;
  const row = (y, icon, t1, t2, x0) => icon + T(x0 + 42, y - 2, t1, 'start', {w: 600, size: 14}) + N(x0 + 42, y + 14, t2, 'start');
  b += row(90, people(288, 90), 'sexual contact', 'unprotected sex', 276) + row(166, syringe(286, 166), 'blood', 'shared needles', 276) + row(242, mother(286, 242), 'mother to baby', 'in pregnancy, birth,', 276) + N(318, 272, 'breastfeeding', 'start');
  const shield = (x, y) => `<path d="M${x} ${y - 16}L${x + 14} ${y - 10}V${y + 2}C${x + 14} ${y + 10} ${x + 6} ${y + 16} ${x} ${y + 18}C${x - 6} ${y + 16} ${x - 14} ${y + 10} ${x - 14} ${y + 2}V${y - 10}Z" fill="#cfe9d8" stroke="${ACC}" stroke-width="1.6"/><path d="M${x - 6} ${y}l4 5l8 -9" fill="none" stroke="${ACC}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`;
  const cross = (x, y) => `<path d="M${x - 18} ${y - 18}L${x + 18} ${y + 18}" stroke="#d9483b" stroke-width="3" stroke-linecap="round"/>`;
  const tube = (x, y) => `<rect x="${x - 6}" y="${y - 18}" width="12" height="34" rx="6" fill="#eaf4fb" stroke="#6f8a9c" stroke-width="1.5"/><rect x="${x - 4}" y="${y}" width="8" height="14" rx="4" fill="#e06156"/><path d="M${x + 10} ${y + 2}l4 5l8 -9" fill="none" stroke="${ACC}" stroke-width="2.4" stroke-linecap="round"/>`;
  b += row(90, shield(512, 90), 'using condoms', 'a barrier in sex', 500) + row(166, syringe(510, 166) + cross(510, 166), 'not sharing', 'needles', 500) + row(242, tube(510, 242), 'testing and', 'treatment', 500);
  b += pill(480, 324, 'HIV is passed on in body fluids', 300);
  const defs = rad(p + 'env', '#f4ecfb', '#d9c6ef', .4, .35, .8) + rad(p + 'knob', '#c9a6ec', '#7a4aa8');
  return {title: 'HIV and how to limit its spread', caption: 'HIV is a virus that is passed on by sexual contact, by blood (for example shared needles) and from mother to baby. HIV infection may lead to AIDS. Its spread is limited by using condoms, not sharing needles, and testing and treatment.', svg: svg(352, 'An HIV particle with its protein coat and genetic material, the ways HIV is spread and the ways its spread is limited', defs, b)};
})();

/* ---------- B16 inheritance ---------- */
// an X-shaped (copied) chromosome: two chromatids joined at the centromere
const xChrom = (x, y, h, c, dark, band) => { const arm = (dx, a) => `<rect x="${f(x + dx - 6)}" y="${f(y - h / 2)}" width="12" height="${h}" rx="6" transform="rotate(${a} ${x + dx} ${y})" fill="${c}" stroke="${dark}" stroke-width="1.4"/>`; return arm(-5, -13) + arm(5, 13) + (band ? `<rect x="${f(x - 18)}" y="${f(y - h * .34)}" width="36" height="8" fill="#f6d34a" opacity=".9" transform="rotate(0)"/>` : '') + `<circle cx="${x}" cy="${y}" r="4" fill="${dark}"/>`; };
D['B16.1'] = (() => {
  const p = 'B16-1-';
  let b = `<circle cx="92" cy="150" r="70" fill="url(#${p}cell)" stroke="#c27b70" stroke-width="2"/><circle cx="102" cy="150" r="30" fill="url(#${p}nu)" stroke="#7a5bb0" stroke-width="2"/>`;
  b += `<path d="M88 142q6 -8 12 0t12 0M90 156q6 -8 12 0t10 2M96 136q4 6 0 12" fill="none" stroke="#5d3f93" stroke-width="2"/>`;
  b += `<path d="M120 128L232 58M120 172L232 252" stroke="${LEAD}" stroke-width="1" stroke-dasharray="4 4"/><rect x="232" y="50" width="160" height="210" rx="16" fill="#f8f5fc" stroke="#d6cbe8" stroke-width="1.4"/>`;
  // homologous pair with a gene locus
  b += xChrom(286, 160, 120, 'url(#' + p + 'cb)', '#2f5f9e') + xChrom(338, 160, 120, 'url(#' + p + 'cp)', '#9b3a68');
  b += `<rect x="266" y="122" width="40" height="9" rx="2" fill="#f6d34a" stroke="#b8901c"/><rect x="318" y="122" width="40" height="9" rx="2" fill="#f6d34a" stroke="#b8901c"/>`;
  b += T(286, 96, 'B', 'middle', {w: 700}) + T(338, 96, 'b', 'middle', {w: 700});
  // DNA double helix
  const x0 = 446, x1 = 700, cy = 150, A0 = 34, wl = 84;
  let rungs = '', s1 = '', s2 = '';
  for (let x = x0; x <= x1; x += 2) { const t = (x - x0) / wl * 2 * Math.PI; s1 += `${x === x0 ? 'M' : 'L'}${x} ${f(cy + A0 * Math.sin(t))}`; s2 += `${x === x0 ? 'M' : 'L'}${x} ${f(cy - A0 * Math.sin(t))}`; }
  const BASES = ['#e86f5a', '#5a9be8', '#6cc06a', '#e8b23a'];
  for (let x = x0 + 6, i = 0; x < x1; x += 10.5, i++) { const t = (x - x0) / wl * 2 * Math.PI, y1 = cy + A0 * Math.sin(t), y2 = cy - A0 * Math.sin(t); rungs += `<line x1="${f(x)}" y1="${f(y1)}" x2="${f(x)}" y2="${f(cy)}" stroke="${BASES[i % 4]}" stroke-width="3.4"/><line x1="${f(x)}" y1="${f(cy)}" x2="${f(x)}" y2="${f(y2)}" stroke="${BASES[(i + 2) % 4]}" stroke-width="3.4"/>`; }
  b += `<rect x="530" y="104" width="100" height="92" rx="10" fill="#fff3c4" stroke="#e0b93a" stroke-width="1.4"/>` + rungs + `<path d="${s1}" fill="none" stroke="#3d5a4c" stroke-width="4" stroke-linecap="round"/><path d="${s2}" fill="none" stroke="#7a8f84" stroke-width="4" stroke-linecap="round"/>`;
  b += `<path d="M358 122L530 104M358 131L530 196" stroke="${LEAD}" stroke-width="1" stroke-dasharray="4 4"/>`;
  // labels
  b += T(92, 246, 'cell', 'middle', {w: 600}) + L(160, 72, 'middle', 112, 128, 'nucleus');
  b += T(312, 282, 'a pair of chromosomes', 'middle', {w: 600}) + N(312, 298, 'made of DNA', 'middle');
  b += T(580, 92, 'gene', 'middle', {w: 600}) + N(580, 220, 'a length of DNA that', 'middle') + N(580, 236, 'codes for a protein', 'middle') + T(580, 270, 'DNA double helix', 'middle', {w: 600});
  b += L(404, 40, 'start', 352, 122, 'alleles: B and b', {note: 'different forms of a gene'});
  // sex chromosomes
  const sx = (x, y, c, d) => xChrom(x, y, 34, c, d);
  const yC = (x, y) => `<rect x="${x - 5}" y="${y - 11}" width="10" height="22" rx="5" fill="#9fc3e6" stroke="#2f5f9e" stroke-width="1.4"/>`;
  b += `<rect x="16" y="318" width="688" height="56" rx="16" fill="#f4faf5" stroke="#cfe5d6" stroke-width="1.2"/>` + T(32, 351, 'Human body cells: 23 pairs (diploid)', 'start', {w: 600});
  b += sx(406, 346, '#f2a9c3', '#9b3a68') + sx(432, 346, '#f2a9c3', '#9b3a68') + T(456, 351, 'XX female', 'start') + sx(578, 346, '#f2a9c3', '#9b3a68') + yC(600, 350) + T(616, 351, 'XY male', 'start');
  const defs = rad(p + 'cell', '#fff3f0', '#f6d2cb', .45, .45, .7) + rad(p + 'nu', '#ece2f8', '#b49ad9', .4, .35, .8) + lin(p + 'cb', '#8fb7ec', '#4a7fc8', false) + lin(p + 'cp', '#f0a6c4', '#c9578a', false);
  return {title: 'Chromosomes, genes and DNA', caption: 'The nucleus contains chromosomes. Chromosomes are made of DNA, which carries genetic information. A gene is a length of DNA that codes for a protein; different versions of a gene are called alleles.', svg: svg(388, 'Zooming in from a cell to its nucleus, a pair of chromosomes carrying alleles B and b of a gene, and the DNA double helix; human sex chromosomes XX and XY', defs, b)};
})();

D['B16.2'] = (() => {
  const p = 'B16-2-';
  const BL = ['#6f9be0', '#2f5f9e'], PK = ['#ee93b6', '#9b3a68'];
  const ch = (x, y, h, c) => `<rect x="${x - 4}" y="${y - h / 2}" width="8" height="${h}" rx="4" fill="${c[0]}" stroke="${c[1]}" stroke-width="1.2"/>`;
  const cell = (x, y, r, list) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${p}cy)" stroke="#c27b70" stroke-width="2"/><circle cx="${x}" cy="${y}" r="${r * .7}" fill="#f1eaf9" stroke="#b49ad9" stroke-width="1.2"/>` + list.map(([dx, h, c], i) => ch(x + dx, y, h, c)).join('');
  const full = [[-18, 30, BL], [-6, 30, PK], [6, 16, BL], [18, 16, PK]];
  let b = H(180, 30, 'Mitosis') + H(540, 30, 'Meiosis');
  b += `<line x1="360" y1="20" x2="360" y2="384" stroke="#e3ece6" stroke-width="1.2"/>`;
  // mitosis
  b += cell(180, 96, 44, full) + N(180, 160, 'diploid parent cell', 'middle');
  b += A(160, 172, 110, 214, LEAD, 2, 9) + A(200, 172, 250, 214, LEAD, 2, 9);
  b += cell(100, 256, 40, full) + cell(260, 256, 40, full);
  b += T(180, 322, 'two identical diploid cells', 'middle', {w: 600}) + N(180, 340, 'growth, repair, replacing cells,', 'middle') + N(180, 356, 'asexual reproduction', 'middle');
  // meiosis
  b += cell(540, 96, 44, full) + N(540, 160, 'diploid parent cell', 'middle');
  b += [408, 496, 584, 672].map(x => A(540 + (x - 540) * .18, 172, x, 218, LEAD, 2, 9)).join('');
  const g = [[[-6, 30, BL], [6, 16, PK]], [[-6, 30, PK], [6, 16, BL]], [[-6, 30, BL], [6, 16, BL]], [[-6, 30, PK], [6, 16, PK]]];
  b += [408, 496, 584, 672].map((x, i) => cell(x, 256, 32, g[i])).join('');
  b += T(540, 322, 'four different haploid cells', 'middle', {w: 600}) + N(540, 340, 'chromosome number halved:', 'middle') + N(540, 356, 'these become gametes', 'middle');
  b += N(180, 380, 'chromosomes are copied before division', 'middle', {fill: INK});
  b += N(540, 380, 'reduction division', 'middle', {fill: INK});
  const defs = rad(p + 'cy', '#fff3f0', '#f6d2cb', .45, .45, .7);
  return {title: 'Mitosis and meiosis (Extended)', caption: 'Mitosis gives two genetically identical cells with the same chromosome number: it is used for growth, repair, replacing cells and asexual reproduction. Meiosis is reduction division: it halves the chromosome number from diploid to haploid and gives genetically different gametes.', svg: svg(392, 'Mitosis turns one diploid cell into two identical diploid cells; meiosis turns one diploid cell into four genetically different haploid cells', defs, b)};
})();

D['B16.3'] = (() => {
  const p = 'B16-3-';
  const mouse = (x, y, s, c, d) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-22 4C-34 8 -42 2 -46 -8" fill="none" stroke="${d}" stroke-width="2.2" stroke-linecap="round"/><ellipse cx="0" cy="0" rx="24" ry="14" fill="${c}" stroke="${d}" stroke-width="1.6"/><circle cx="20" cy="-6" r="10" fill="${c}" stroke="${d}" stroke-width="1.6"/><circle cx="16" cy="-16" r="6.5" fill="${c}" stroke="${d}" stroke-width="1.4"/><circle cx="16" cy="-16" r="3.4" fill="#f2b8c6"/><circle cx="24" cy="-8" r="1.8" fill="#1b2a22"/><circle cx="30" cy="-4" r="2" fill="#e88aa0"/><path d="M-12 13v5M10 13v5" stroke="${d}" stroke-width="2" stroke-linecap="round"/></g>`;
  const brown = (x, y, s = 1) => mouse(x, y, s, 'url(#' + p + 'br)', '#5e3c20'), white = (x, y, s = 1) => mouse(x, y, s, '#fbf8f1', '#9a9488');
  const gam = (x, y, s) => `<circle cx="${x}" cy="${y}" r="17" fill="#fff" stroke="${ACC}" stroke-width="2"/>` + T(x, y + 6, s, 'middle', {w: 700, size: 17});
  let b = H(170, 30, 'Parents');
  b += brown(84, 76) + brown(236, 76) + T(160, 84, '×', 'middle', {size: 24, w: 600});
  b += T(84, 118, 'Bb', 'middle', {w: 700, size: 17}) + T(236, 118, 'Bb', 'middle', {w: 700, size: 17}) + N(84, 134, 'brown', 'middle') + N(236, 134, 'brown', 'middle');
  b += N(160, 199, 'gametes', 'middle', {fill: INK, w: 600}) + gam(66, 194, 'B') + gam(104, 194, 'b') + gam(218, 194, 'B') + gam(256, 194, 'b');
  b += A(78, 142, 70, 172, LEAD, 1.4, 7) + A(90, 142, 100, 172, LEAD, 1.4, 7) + A(230, 142, 222, 172, LEAD, 1.4, 7) + A(242, 142, 252, 172, LEAD, 1.4, 7);
  b += `<rect x="16" y="236" width="300" height="70" rx="14" fill="#f4faf5" stroke="#cfe5d6" stroke-width="1.2"/>` + T(32, 262, 'B = brown fur (dominant)', 'start') + T(32, 288, 'b = white fur (recessive)', 'start');
  b += pill(166, 348, 'brown : white = 3 : 1', 250);
  // Punnett square
  const gx = 430, gy = 110, c = 122;
  b += gam(gx + c / 2, gy - 26, 'B') + gam(gx + c * 1.5, gy - 26, 'b') + gam(gx - 26, gy + c / 2, 'B') + gam(gx - 26, gy + c * 1.5, 'b');
  b += N(gx + c, gy - 56, 'gametes from one parent', 'middle') + `<text transform="translate(${gx - 56} ${gy + c}) rotate(-90)" text-anchor="middle" font-size="13" font-weight="400" style="fill:${NOTE}">from the other parent</text>`;
  const cells = [['BB', 0], ['Bb', 0], ['Bb', 0], ['bb', 1]];
  cells.forEach(([g, w], i) => { const x = gx + (i % 2) * c, y = gy + Math.floor(i / 2) * c; b += `<rect x="${x}" y="${y}" width="${c}" height="${c}" fill="${w ? '#fbfaf6' : '#f6ede4'}" stroke="#b9c9bf" stroke-width="1.5"/>` + (w ? white(x + c / 2 - 4, y + 52, .9) : brown(x + c / 2 - 4, y + 52, .9)) + T(x + c / 2, y + 100, g, 'middle', {w: 700, size: 17}); });
  b += `<rect x="${gx}" y="${gy}" width="${2 * c}" height="${2 * c}" fill="none" stroke="#6f8a7c" stroke-width="2"/>`;
  b += N(gx + c, gy + 2 * c + 24, '1 BB : 2 Bb : 1 bb', 'middle', {fill: INK, w: 600});
  const defs = rad(p + 'br', '#b98a62', '#7a5232', .4, .3, .8);
  return {title: 'A monohybrid cross', caption: 'Two heterozygous parents (Bb × Bb) each pass on one allele. The offspring genotypes are BB, Bb, Bb and bb: a 3 : 1 ratio of dominant to recessive phenotype.', svg: svg(392, 'Two heterozygous brown mice, Bb × Bb, their gametes, and a Punnett square giving BB, Bb, Bb and bb offspring: three brown to one white', defs, b)};
})();

/* ---------- B17 variation and selection ---------- */
D['B17.1'] = (() => {
  const p = 'B17-1-';
  let b = H(190, 30, 'Continuous variation') + H(540, 30, 'Discontinuous variation');
  // histogram
  const ox = 64, oy = 264, bw = 30, hs = [14, 34, 66, 108, 150, 172, 146, 104, 62, 30, 12];
  b += hs.map((h, i) => `<rect x="${ox + 4 + i * bw}" y="${oy - h}" width="${bw}" height="${h}" fill="url(#${p}h)" stroke="#2b6e3f" stroke-width="1.2"/>`).join('');
  const curve = hs.map((h, i) => `${ox + 4 + i * bw + bw / 2} ${oy - h}`);
  b += `<path d="M${curve.join('L')}" fill="none" stroke="#e0a92e" stroke-width="2.4" stroke-dasharray="6 4"/>`;
  b += `<path d="M${ox} 60V${oy}H${ox + 14 + hs.length * bw}" fill="none" stroke="#3d5248" stroke-width="1.8"/>`;
  b += T(ox + 4, oy + 20, 'short', 'start', {size: 13, w: 400, fill: NOTE}) + T(ox + 4 + hs.length * bw, oy + 20, 'long', 'end', {size: 13, w: 400, fill: NOTE});
  b += T(ox + 4 + hs.length * bw / 2, oy + 40, 'body length', 'middle', {size: 14}) + `<text transform="translate(${ox - 16} ${oy - 100}) rotate(-90)" text-anchor="middle" font-size="14" font-weight="500" style="fill:${INK}">number of individuals</text>`;
  b += N(190, 330, 'a range between two extremes;', 'middle', {fill: INK}) + N(190, 346, 'histogram: bars touch', 'middle');
  // bar chart
  const bx = 430, groups = [['A', 150], ['B', 64], ['AB', 30], ['O', 170]];
  b += groups.map(([g, h], i) => { const x = bx + 18 + i * 66; return `<rect x="${x}" y="${oy - h}" width="40" height="${h}" rx="3" fill="url(#${p}b${i})" stroke="#00000033" stroke-width="1"/>` + T(x + 20, oy + 20, g, 'middle', {w: 600}); }).join('');
  b += `<path d="M${bx} 60V${oy}H${bx + 280}" fill="none" stroke="#3d5248" stroke-width="1.8"/>`;
  b += T(bx + 140, oy + 40, 'ABO blood group', 'middle', {size: 14}) + `<text transform="translate(${bx - 16} ${oy - 100}) rotate(-90)" text-anchor="middle" font-size="14" font-weight="500" style="fill:${INK}">number of people</text>`;
  b += N(560, 330, 'a few distinct groups, no in-betweens;', 'middle', {fill: INK}) + N(560, 346, 'bar chart: gaps between bars', 'middle');
  const defs = lin(p + 'h', '#7fcf95', '#3f9a5a') + ['#e86f5a', '#5a9be8', '#a36fd8', '#e8b23a'].map((c, i) => lin(p + 'b' + i, c, c + 'b0')).join('');
  return {title: 'Continuous and discontinuous variation', caption: 'Continuous variation gives a range of values between two extremes, such as body length: plot it as a histogram. Discontinuous variation gives a few distinct groups with nothing in between, such as ABO blood groups: plot it as a bar chart with gaps.', svg: svg(360, 'A histogram of body length with touching bars and a bell shape, and a bar chart of ABO blood groups with gaps between the bars', defs, b)};
})();

D['B17.2'] = (() => {
  const p = 'B17-2-';
  const moth = (x, y, dark, s = 1, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M0 -2C-6 -10 -20 -14 -22 -6C-24 2 -14 8 0 4C14 8 24 2 22 -6C20 -14 6 -10 0 -2Z" fill="${dark ? '#2f2b28' : '#ece6d8'}" stroke="${dark ? '#111' : '#9a917c'}" stroke-width="1"/>${dark ? '' : '<circle cx="-12" cy="-4" r="1.4" fill="#6b6455"/><circle cx="10" cy="-6" r="1.2" fill="#6b6455"/><circle cx="-6" cy="2" r="1" fill="#6b6455"/><circle cx="14" cy="0" r="1.2" fill="#6b6455"/>'}<ellipse cx="0" cy="0" rx="2.4" ry="8" fill="${dark ? '#151210' : '#8a7f66'}"/></g>`;
  const bird = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-30 -4C-20 -14 -6 -12 0 -4C6 -16 22 -20 34 -12C20 -10 12 -4 8 2C4 10 -10 12 -18 6C-24 4 -28 0 -30 -4Z" fill="#5a6b78" stroke="#34424d" stroke-width="1.2"/><circle cx="-22" cy="-6" r="1.6" fill="#fff"/><path d="M-30 -4l-8 3l8 2" fill="#e0a92e"/></g>`;
  const panels = [
    ['1. Variation', [[0, 1], [1, 0], [0, 0], [0, 1], [0, 0], [0, 0], [1, 0], [0, 0]], 'moths vary in colour;', 'more are born than survive'],
    ['2. Struggle to survive', [[0, 1], [1, 0], [0, 0], [0, 1], [0, 0], [0, 0], [1, 0], [0, 0]], 'birds see and eat the', 'pale moths on dark bark'],
    ['3. Survivors reproduce', [[1, 0], [1, 0], [1, 0], [1, 0], [0, 0]], 'dark moths pass on', 'their alleles'],
    ['4. Many generations later', [[1, 0], [1, 0], [1, 0], [1, 0], [1, 0], [0, 0], [1, 0], [1, 0]], 'most of the population', 'is now dark']
  ];
  const spots = [[40, 56], [112, 48], [76, 98], [30, 132], [128, 120], [64, 160], [116, 168], [92, 30]];
  let b = '';
  panels.forEach(([t, ms, n1, n2], i) => {
    const x = 16 + i * 176;
    b += T(x + 80, 30, t, 'middle', {w: 600, size: 14});
    b += `<rect x="${x}" y="42" width="160" height="186" rx="12" fill="url(#${p}bark)"/>` + [26, 62, 98, 134].map(dx => `<path d="M${x + dx} 46C${x + dx + 6} 100 ${x + dx - 6} 160 ${x + dx + 4} 224" fill="none" stroke="#1d1a18" stroke-width="2" opacity=".35"/>`).join('');
    ms.forEach(([d], k) => { const [sx, sy] = spots[k]; if (i === 1 && k === 2) return; b += moth(x + sx, 42 + sy, d, .9, (k * 23) % 40 - 20); });
    if (i === 1) b += bird(x + 92, 42 + 92) + moth(x + 60, 42 + 96, false, .7, 30);
    if (i === 2) b += [[40, 140], [64, 156], [52, 176]].map(([sx, sy]) => moth(x + sx + 50, 42 + sy - 10, true, .55)).join('');
    b += N(x + 80, 250, n1, 'middle', {fill: INK}) + N(x + 80, 266, n2, 'middle');
    if (i < 3) b += A(x + 162, 136, x + 174, 136, LEAD, 2, 7);
  });
  b += pill(360, 310, 'better adapted → more likely to survive, reproduce and pass on alleles', 600, {size: 14});
  const defs = lin(p + 'bark', '#4a4540', '#2c2926', false, '#3a3632');
  return {title: 'Natural selection', caption: 'Individuals in a population vary. More offspring are produced than can survive, so they compete. Those better adapted are more likely to survive and reproduce, passing on their alleles; over many generations the population changes.', svg: svg(336, 'Peppered moths on dark tree bark: birds eat the pale moths, dark moths survive and reproduce, and after many generations most moths are dark', defs, b)};
})();

/* ---------- B18 organisms and their environment ---------- */
const rabbitG = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="-4" cy="6" rx="30" ry="20" fill="url(#RABBIT)" stroke="#7a6550" stroke-width="1.6"/><circle cx="-34" cy="4" r="7" fill="#fff" stroke="#bdb2a4"/><circle cx="24" cy="-10" r="14" fill="url(#RABBIT)" stroke="#7a6550" stroke-width="1.6"/><ellipse cx="18" cy="-34" rx="5" ry="16" transform="rotate(-12 18 -34)" fill="url(#RABBIT)" stroke="#7a6550" stroke-width="1.4"/><ellipse cx="28" cy="-34" rx="5" ry="16" transform="rotate(10 28 -34)" fill="url(#RABBIT)" stroke="#7a6550" stroke-width="1.4"/><circle cx="30" cy="-12" r="2" fill="#1b2a22"/><path d="M-20 24h10M6 24h10" stroke="#7a6550" stroke-width="3" stroke-linecap="round"/></g>`;
const foxG = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-34 2C-56 -6 -70 10 -64 22C-56 30 -40 20 -32 12Z" fill="url(#FOX)" stroke="#9a4a16" stroke-width="1.4"/><path d="M-62 20l-6 4l6 2" fill="#fff"/><ellipse cx="-4" cy="6" rx="34" ry="17" fill="url(#FOX)" stroke="#9a4a16" stroke-width="1.6"/><path d="M22 -2L44 -10L60 0L44 8L28 10Z" fill="url(#FOX)" stroke="#9a4a16" stroke-width="1.5" stroke-linejoin="round"/><path d="M32 -6L34 -24L42 -9ZM40 -8L46 -24L50 -6Z" fill="#c9601e" stroke="#9a4a16" stroke-width="1.2"/><circle cx="46" cy="-3" r="1.8" fill="#1b2a22"/><circle cx="60" cy="0" r="2.2" fill="#1b2a22"/><path d="M-22 22v12M-8 22v12M10 22v12M20 20v12" stroke="#5b2d10" stroke-width="3.4" stroke-linecap="round"/></g>`;
const animalDefs = p => rad(p + 'rab', '#d9cbb8', '#a8927a').replace(`id="${p}rab"`, `id="${p}rab"`) + rad(p + 'fox', '#f2a05a', '#d0681e');
const useAnimals = (s, p) => s.replace(/url\(#RABBIT\)/g, `url(#${p}rab)`).replace(/url\(#FOX\)/g, `url(#${p}fox)`);
const wavy = (x, y, h, c = '#d9483b') => `<path d="M${x} ${y}q-6 ${-h / 6} 0 ${-h / 3}t0 ${-h / 3}t0 ${-h / 3}" fill="none" stroke="${c}" stroke-width="2.4" stroke-linecap="round"/><path d="M${x - 6} ${y - h + 8}L${x} ${y - h - 2}L${x + 6} ${y - h + 8}" fill="none" stroke="${c}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`;
const grassG = (x, y, w = 60) => `<g stroke="#3f8a3a" stroke-width="3" stroke-linecap="round" fill="none">${Array.from({length: 9}, (_, i) => { const dx = -w / 2 + i * w / 8; return `<path d="M${x + dx} ${y}Q${x + dx + (i % 2 ? 6 : -6)} ${y - 22} ${x + dx + (i % 2 ? 10 : -10)} ${y - 38 - (i % 3) * 6}"/>`; }).join('')}</g>`;
const shroom = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-5 0V-18H5V0Z" fill="#f3ead8" stroke="#a8936e" stroke-width="1.2"/><path d="M-20 -16C-20 -34 20 -34 20 -16Z" fill="#c9784a" stroke="#8a4a26" stroke-width="1.4"/><circle cx="-7" cy="-24" r="2.4" fill="#f6e3cf"/><circle cx="6" cy="-27" r="2" fill="#f6e3cf"/></g>`;
D['B18.1'] = (() => {
  const p = 'B18-1-';
  let b = Array.from({length: 12}, (_, i) => { const a = i * Math.PI / 6; return `<line x1="${f(58 + 36 * Math.cos(a))}" y1="${f(130 + 36 * Math.sin(a))}" x2="${f(58 + 46 * Math.cos(a))}" y2="${f(130 + 46 * Math.sin(a))}" stroke="#f0b429" stroke-width="3" stroke-linecap="round"/>`; }).join('') + `<circle cx="58" cy="130" r="28" fill="url(#${p}sun)"/>`;
  b += `<path d="M150 176H680" stroke="#b9925e" stroke-width="2"/>`;
  b += grassG(196, 176, 70) + `<g fill="url(#${p}leaf)" stroke="#2f6b28" stroke-width="1.2">${leafPath(196, 150, 34, 10, -60)}${leafPath(196, 150, 34, 10, 240)}</g>`;
  b += useAnimals(rabbitG(380, 150, 1.05), p) + useAnimals(foxG(580, 152, 1.05), p);
  // energy transfer arrows, getting thinner
  b += BA(96, 130, 152, 140, 26, '#f0b429') + BA(240, 150, 318, 150, 18, ACC) + BA(436, 152, 494, 152, 11, ACC);
  // heat losses
  b += wavy(196, 104, 50) + wavy(370, 98, 44) + wavy(586, 104, 50) + wavy(456, 300, 40);
  b += T(196, 40, 'heat', 'middle', {w: 600, fill: '#c0392b'}) + T(370, 40, 'heat', 'middle', {w: 600, fill: '#c0392b'}) + T(586, 40, 'heat', 'middle', {w: 600, fill: '#c0392b'}) + T(470, 250, 'heat', 'start', {w: 600, fill: '#c0392b'});
  b += T(196, 206, 'producer', 'middle', {w: 600}) + N(196, 222, 'traps light energy', 'middle') + T(380, 206, 'primary consumer', 'middle', {w: 600}) + N(380, 222, 'herbivore', 'middle') + T(586, 206, 'secondary consumer', 'middle', {w: 600}) + N(586, 222, 'carnivore', 'middle');
  b += T(58, 196, 'Sun', 'middle', {w: 600}) + N(58, 212, 'light energy', 'middle');
  // decomposers
  b += `<rect x="330" y="300" width="110" height="30" rx="10" fill="#d9c3a0" opacity=".6"/>` + shroom(362, 304) + shroom(398, 306, .8) + shroom(424, 304, .65);
  b += AQ(210, 232, 220, 300, 320, 304, '#8a6a44', 2, 9, '5 4') + AQ(392, 232, 392, 262, 392, 282, '#8a6a44', 2, 9, '5 4') + AQ(570, 232, 560, 300, 448, 306, '#8a6a44', 2, 9, '5 4');
  b += T(385, 352, 'decomposers', 'middle', {w: 600}) + N(385, 368, 'feed on dead remains and waste', 'middle');
  b += N(284, 132, 'chemical energy', 'middle', {fill: '#2b6e3f'}) + N(238, 256, 'dead remains, waste', 'start', {fill: '#7a5a34'});
  b += pill(590, 352, 'energy is not recycled', 210);
  const defs = rad(p + 'sun', '#fff3b0', '#f4b81f', .4, .4, .7) + lin(p + 'leaf', '#8fd06f', '#4a9a3a') + animalDefs(p);
  return {title: 'Energy flow', caption: 'The Sun is the main source of energy for living things. Producers trap light energy and store it as chemical energy. It passes along food chains to consumers and decomposers, and at every stage some is transferred to the environment, mostly as heat.', svg: svg(382, 'Light energy from the Sun passing to grass, a rabbit and a fox, with heat lost at every stage and dead remains passing to decomposers', defs, b)};
})();

D['B18.2'] = (() => {
  const p = 'B18-2-';
  let b = T(360, 34, 'grass  →  grasshopper  →  frog  →  hawk', 'middle', {w: 600, size: 16}) + N(360, 54, 'arrows show the direction of energy transfer', 'middle');
  const cx = 196, levels = [[272, 320, 'grass', '#7fc66a', '#3f8a3a'], [210, 210, 'grasshopper', '#b9d86a', '#7a9a2a'], [148, 118, 'frog', '#e8b23a', '#a87a10'], [86, 56, 'hawk', '#e0765a', '#9b3a22']];
  levels.forEach(([y, w, name, c, d]) => { b += `<rect x="${cx - w / 2}" y="${y}" width="${w}" height="54" rx="6" fill="${c}" stroke="${d}" stroke-width="1.6"/>` + T(cx, y + 32, name, 'middle', {w: 600, fill: '#16301f', size: w < 80 ? 13 : 15}); });
  const names = [['producer', 'trophic level 1'], ['primary consumer', 'herbivore'], ['secondary consumer', 'carnivore'], ['tertiary consumer', 'carnivore']];
  names.forEach(([n, note], i) => { const y = levels[i][0] + 24; b += `<path d="M${cx + levels[i][1] / 2 + 6} ${y}H364" stroke="#c9d6cd" stroke-width="1.2" stroke-dasharray="3 3"/>` + T(370, y + 2, n, 'start', {w: 600}) + N(370, y + 18, note, 'start'); });
  levels.forEach(([y, w]) => { b += wavy(cx - w / 2 - 14, y + 44, 34); });
  b += T(16, 100, 'heat', 'start', {w: 600, fill: '#c0392b'}) + N(16, 116, 'lost at', 'start') + N(16, 132, 'every level', 'start');
  // why so little passes on
  b += `<rect x="540" y="104" width="164" height="190" rx="16" fill="#fff6f2" stroke="#efc3b4" stroke-width="1.2"/>` + T(622, 132, 'Energy not passed on', 'middle', {w: 600, size: 14});
  b += ['respiration: heat', 'movement', 'waste: faeces, urine', 'parts not eaten', '(bones, roots)'].map((s, i) => N(556, 158 + i * 24 - (i === 4 ? 8 : 0), (i < 4 ? '• ' : '  ') + s, 'start', {fill: i < 4 ? INK : NOTE})).join('');
  b += pill(360, 360, 'only a small fraction reaches the next level, so chains are short', 560, {size: 14});
  return {title: 'Food chains and energy', caption: 'Arrows show the direction of energy transfer. Only a small fraction of the energy at one trophic level reaches the next: the rest is lost, mostly as heat from respiration, so food chains are short.', svg: svg(392, 'A food chain grass to grasshopper to frog to hawk drawn as a pyramid of energy with trophic levels, heat lost at every level and the reasons energy is not passed on', '', b)};
})();

D['B18.3'] = (() => {
  const p = 'B18-3-';
  let b = `<rect x="16" y="16" width="688" height="296" rx="14" fill="url(#${p}sky)"/><path d="M16 300H704V348H16Z" fill="url(#${p}soil)"/><path d="M16 348H704V412Q704 424 692 424H28Q16 424 16 412Z" fill="url(#${p}fos)"/>`;
  // air
  b += `<rect x="236" y="26" width="248" height="44" rx="22" fill="#fff" stroke="#9cb6c6" stroke-width="1.5"/>` + T(360, 54, 'carbon dioxide in the air', 'middle', {w: 600});
  // tree
  b += `<path d="M94 300V200H110V300Z" fill="#8a5f30"/><g fill="url(#${p}leaf)" stroke="#2f6b28" stroke-width="1.4"><circle cx="78" cy="178" r="34"/><circle cx="126" cy="174" r="34"/><circle cx="102" cy="140" r="38"/></g>`;
  // animal (rabbit), decomposers, factory
  b += useAnimals(rabbitG(292, 274, .95), p);
  b += shroom(440, 302) + shroom(470, 304, .8) + [[420, 322], [452, 330], [484, 318], [430, 340]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="2.6" fill="#7a5a34"/>`).join('');
  b += `<path d="M560 300V226L590 210V226L620 210V226L650 210V300Z" fill="#b9c2c9" stroke="#6f7a82" stroke-width="1.6"/><rect x="632" y="150" width="18" height="76" fill="#9aa4ab" stroke="#6f7a82" stroke-width="1.4"/><rect x="574" y="250" width="18" height="16" fill="#f6e3a2"/><rect x="606" y="250" width="18" height="16" fill="#f6e3a2"/>`;
  b += `<circle cx="644" cy="132" r="12" fill="#cfd6db"/><circle cx="632" cy="114" r="14" fill="#dde3e7"/><circle cx="618" cy="94" r="12" fill="#e7ecef"/>`;
  b += `<g fill="#1f1a16"><path d="M40 372l8 -6l10 3l4 8l-9 5l-11 -3Z"/><path d="M76 392l9.6 -6l12.0 3l4.8 8l-10.799999999999999 5l-13.2 -3Z"/><path d="M120 368l7.2 -6l9.0 3l3.6 8l-8.1 5l-9.9 -3Z"/><path d="M160 396l8 -6l10 3l4 8l-9 5l-11 -3Z"/><path d="M200 378l6.4 -6l8.0 3l3.2 8l-7.2 5l-8.8 -3Z"/><path d="M536 372l8 -6l10 3l4 8l-9 5l-11 -3Z"/><path d="M574 394l8.8 -6l11.0 3l4.4 8l-9.9 5l-12.100000000000001 -3Z"/><path d="M612 370l7.2 -6l9.0 3l3.6 8l-8.1 5l-9.9 -3Z"/><path d="M650 396l8 -6l10 3l4 8l-9 5l-11 -3Z"/><path d="M676 376l6.4 -6l8.0 3l3.2 8l-7.2 5l-8.8 -3Z"/></g><g fill="#0f0c0a" opacity=".8"><ellipse cx="236" cy="404" rx="22" ry="7"/><ellipse cx="500" cy="406" rx="26" ry="7"/></g>`;
  b += T(360, 392, 'fossil fuels: coal, oil and gas', 'middle', {w: 600, fill: '#fff'});
  // arrows
  const G = '#2f8f4e', R = '#c0392b', Bn = '#8a6a44', K = '#55636b';
  b += A(246, 66, 150, 120, G, 2.8, 11) + T(206, 108, 'photosynthesis', 'start', {w: 600, size: 14, fill: G});
  b += AQ(66, 120, 70, 50, 228, 40, R, 2.4, 10) + T(92, 90, 'respiration', 'start', {w: 600, size: 14, fill: R});
  b += A(150, 262, 250, 270, Bn, 2.4, 10) + T(200, 254, 'feeding', 'middle', {w: 600, size: 14, fill: Bn});
  b += A(300, 236, 330, 76, R, 2.4, 10) + T(326, 160, 'respiration', 'start', {w: 600, size: 14, fill: R});
  b += A(456, 268, 430, 76, R, 2.4, 10) + T(452, 150, 'respiration of', 'start', {w: 600, size: 14, fill: R}) + T(452, 166, 'decomposers', 'start', {w: 600, size: 14, fill: R});
  b += AQ(320, 300, 370, 330, 414, 324, '#5a3d1e', 2.4, 9, '5 4') + AQ(126, 306, 260, 346, 410, 332, '#5a3d1e', 2.4, 9, '5 4') + T(186, 292, 'death and decay', 'middle', {w: 600, size: 14, fill: '#6b4a26'});
  b += A(560, 318, 560, 368, K, 2.4, 10) + T(568, 340, 'fossilisation', 'start', {w: 600, size: 14, fill: '#fff'});
  b += AQ(640, 380, 690, 330, 664, 304, K, 2.4, 10) + AQ(624, 84, 590, 40, 490, 46, R, 2.6, 11) + T(600, 118, 'combustion', 'end', {w: 600, size: 14, fill: R});
  const defs = lin(p + 'sky', '#e3f1fb', '#f6fbf2') + lin(p + 'soil', '#c9a477', '#a47a4c') + lin(p + 'fos', '#5a4a3c', '#2e2620') + lin(p + 'leaf', '#8fd06f', '#4a9a3a') + animalDefs(p);
  return {title: 'The carbon cycle', caption: 'Photosynthesis removes carbon dioxide from the air; respiration, decomposition and combustion return it. Burning fossil fuels and cutting down forests increase the carbon dioxide in the atmosphere.', svg: svg(436, 'The carbon cycle: photosynthesis takes carbon dioxide from the air into plants; feeding passes carbon to animals; respiration by plants, animals and decomposers and combustion of fossil fuels return it to the air', defs, b)};
})();

/* ---------- B19 human influences on ecosystems ---------- */
const treeG = (x, y, s = 1, p) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-5 0V-40H5V0Z" fill="#7a5230"/><g fill="url(#${p}leaf)" stroke="#2f6b28" stroke-width="1.3"><circle cx="-16" cy="-52" r="20"/><circle cx="16" cy="-54" r="20"/><circle cx="0" cy="-76" r="22"/></g></g>`;
D['B19.1'] = (() => {
  const p = 'B19-1-';
  let b = `<rect x="16" y="16" width="688" height="250" rx="14" fill="url(#${p}sky)"/><path d="M16 214H704V252Q704 266 690 266H30Q16 266 16 252Z" fill="url(#${p}soil)"/><path d="M16 214H330V266H30Q16 266 16 252Z" fill="#6fa64e"/>`;
  // forest
  b += [[44, 214, 1], [92, 214, 1.2], [148, 214, .95], [200, 214, 1.15], [254, 214, 1], [300, 214, .9], [70, 230, .8], [176, 234, .85], [276, 236, .8]].map(([x, y, s]) => treeG(x, y, s, p)).join('');
  b += `<path d="M126 76q6 -6 12 0q6 -6 12 0M226 66q5 -5 10 0q5 -5 10 0" fill="none" stroke="#3d4b45" stroke-width="2" stroke-linecap="round"/>`;
  b += T(176, 40, 'Forest: many species', 'middle', {w: 600, size: 14}).replace('y="40"', 'y="36"');
  // cleared land
  b += [[352, 216], [384, 222], [416, 214]].map(([x, y]) => `<path d="M${x - 8} ${y}V${y - 10}H${x + 8}V${y}Z" fill="#9a6a3c" stroke="#6b4422" stroke-width="1.2"/><ellipse cx="${x}" cy="${y - 10}" rx="8" ry="3" fill="#e6c79a" stroke="#6b4422" stroke-width="1"/>`).join('');
  b += `<path d="M448 214L484 182L520 214Z" fill="#c9584c" stroke="#8a3a30" stroke-width="1.5"/><rect x="456" y="214" width="56" height="0" fill="none"/><path d="M456 214V242H512V214" fill="#f3e7d2" stroke="#8a7a62" stroke-width="1.5"/><rect x="478" y="224" width="12" height="18" fill="#8a5f30"/>`;
  b += `<path d="M536 242H624L616 220H544Z" fill="#e8d27a" stroke="#b8a046" stroke-width="1.2"/>` + Array.from({length: 6}, (_, i) => `<path d="M${548 + i * 13} 240V226" stroke="#a8902e" stroke-width="2"/>`).join('');
  b += `<g transform="translate(662 230)"><ellipse cx="0" cy="0" rx="20" ry="11" fill="#fff" stroke="#5b5048" stroke-width="1.3"/><circle cx="-6" cy="-2" r="5" fill="#3a332e"/><circle cx="8" cy="3" r="4" fill="#3a332e"/><path d="M18 -4l10 -4v10l-8 2Z" fill="#fff" stroke="#5b5048" stroke-width="1.2"/><path d="M-12 10v8M12 10v8" stroke="#5b5048" stroke-width="2.4"/></g>`;
  b += `<path d="M566 214V180L590 166V180L614 166V180L640 166V214Z" fill="#b9c2c9" stroke="#6f7a82" stroke-width="1.5" stroke-linejoin="round"/><rect x="622" y="118" width="12" height="52" fill="#9aa4ab" stroke="#6f7a82" stroke-width="1.3"/><rect x="576" y="190" width="14" height="12" fill="#f6e3a2"/><rect x="600" y="190" width="14" height="12" fill="#f6e3a2"/><circle cx="630" cy="104" r="11" fill="#cfd6db"/><circle cx="620" cy="88" r="12" fill="#dde3e7"/>`;
  b += T(384, 180, 'cleared land', 'middle', {w: 600, size: 14}) + N(384, 196, '(deforestation)', 'middle');
  b += T(484, 168, 'housing', 'middle', {w: 600, size: 14}) + T(580, 261, 'crops', 'middle', {w: 600, size: 14}) + T(662, 261, 'livestock', 'middle', {w: 600, size: 14}) + T(596, 52, 'extraction,', 'middle', {w: 600, size: 14}) + T(596, 68, 'pollution', 'middle', {w: 600, size: 14});
  // effects
  const fx = [['fewer species', 'biodiversity falls'], ['extinction', 'species lost for ever'], ['loss of soil', 'no roots to hold it'], ['flooding', 'less water taken up'], ['more CO₂', 'fewer trees, burning']];
  b += T(16, 296, 'Effects of deforestation', 'start', {w: 600});
  fx.forEach(([a, c], i) => { const x = 16 + i * 139; b += `<rect x="${x}" y="308" width="131" height="66" rx="12" fill="#fff6f2" stroke="#efc3b4" stroke-width="1.2"/>` + T(x + 65.5, 334, a, 'middle', {w: 600, size: 14}) + N(x + 65.5, 354, c, 'middle', {size: 12}); });
  const defs = lin(p + 'sky', '#e3f1fb', '#f6fbf2') + lin(p + 'soil', '#c9a477', '#a47a4c') + lin(p + 'leaf', '#8fd06f', '#3f8a3a');
  return {title: 'Why habitats are destroyed', caption: 'Habitats are destroyed to make space for housing, crops, livestock and extraction of natural resources, and by pollution. This lowers biodiversity, the number of different species in an area. Extended: deforestation also causes extinction, soil loss, flooding and more carbon dioxide in the air.', svg: svg(388, 'A forest next to cleared land used for housing, crops, livestock and extraction, and the effects of deforestation', defs, b)};
})();

D['B19.2'] = (() => {
  const p = 'B19-2-';
  const cx = 360, cy = 196;
  let b = `<circle cx="${cx}" cy="${cy}" r="96" fill="url(#${p}sea)" stroke="#6fa8c8" stroke-width="2"/>`;
  // sea turtle
  b += `<g transform="translate(${cx} ${cy + 6}) rotate(-20)"><path d="M30 -30C54 -50 70 -40 62 -26C56 -16 40 -16 30 -18Z M-30 -30C-54 -50 -70 -40 -62 -26C-56 -16 -40 -16 -30 -18Z M24 30C40 44 46 56 36 58C26 58 20 46 18 36Z M-24 30C-40 44 -46 56 -36 58C-26 58 -20 46 -18 36Z" fill="#8fbf7a" stroke="#4f7a3c" stroke-width="1.5"/><ellipse cx="0" cy="-48" rx="14" ry="16" fill="#8fbf7a" stroke="#4f7a3c" stroke-width="1.5"/><circle cx="-6" cy="-52" r="2" fill="#1b2a22"/><circle cx="6" cy="-52" r="2" fill="#1b2a22"/><ellipse cx="0" cy="0" rx="40" ry="46" fill="url(#${p}shell)" stroke="#6b4a22" stroke-width="2"/><path d="M0 -28L14 -16V4L0 14L-14 4V-16Z M0 14V40M14 4L36 14M-14 4L-36 14M14 -16L34 -24M-14 -16L-34 -24M0 -28V-44" fill="none" stroke="#6b4a22" stroke-width="1.6"/></g>`;
  b += T(cx, cy + 122, 'an endangered species', 'middle', {w: 600}) + N(cx, cy + 138, 'e.g. a sea turtle', 'middle');
  const badge = (x, y, c, inner) => `<circle cx="${x}" cy="${y}" r="17" fill="${c}"/><g transform="translate(${x} ${y})" stroke="#fff" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${inner}</g>`;
  const icons = {
    heat: '<path d="M0 -9V4"/><circle cx="0" cy="7" r="3.5" fill="#fff"/><path d="M4 -8h3M4 -4h3"/>',
    stump: '<path d="M-6 8V-2H6V8M-9 8H9"/><ellipse cx="0" cy="-2" rx="6" ry="2.5"/>',
    target: '<circle r="8"/><circle r="3"/><path d="M0 -12V-6M0 6V12M-12 0H-6M6 0H12"/>',
    net: '<path d="M-9 -9H9V9H-9Z M-9 -3H9M-9 3H9M-3 -9V9M3 -9V9"/>',
    smoke: '<path d="M-8 9V-1H-2V9M-2 9V-5H4V9"/><path d="M6 -6q3 -3 0 -6"/>',
    rat: '<ellipse cx="-1" cy="2" rx="7" ry="5"/><circle cx="6" cy="-2" r="3"/><path d="M-8 3q-4 2 -6 -2"/>',
    eye: '<path d="M-10 0Q0 -9 10 0Q0 9 -10 0Z"/><circle r="3" fill="#fff"/>',
    shield: '<path d="M0 -10L8 -6V1C8 6 4 9 0 11C-4 9 -8 6 -8 1V-6Z"/>',
    book: '<path d="M0 -6C-4 -9 -8 -9 -10 -8V8C-8 7 -4 7 0 9C4 7 8 7 10 8V-8C8 -9 4 -9 0 -6ZM0 -6V9"/>',
    egg: '<path d="M0 -10C6 -10 8 2 8 4C8 9 4 11 0 11C-4 11 -8 9 -8 4C-8 2 -6 -10 0 -10Z"/><path d="M-8 2L-4 -1L0 3L4 -1L8 2"/>',
    seed: '<path d="M-7 -6H7V9H-7Z M-8 -9H8"/><circle cx="-2" cy="2" r="1.6" fill="#fff"/><circle cx="3" cy="5" r="1.6" fill="#fff"/><circle cx="2" cy="-1" r="1.6" fill="#fff"/>'
  };
  const threats = [['heat', 'climate change'], ['stump', 'habitat destruction'], ['target', 'hunting'], ['net', 'overharvesting'], ['smoke', 'pollution'], ['rat', 'introduced species']];
  const helps = [['eye', 'monitoring species'], ['shield', 'protecting habitats'], ['book', 'education'], ['egg', 'captive breeding'], ['seed', 'seed banks']];
  b += H(130, 36, 'Threats', 'middle', {fill: '#b83a2f'}) + H(590, 36, 'Conservation', 'middle', {fill: ACC});
  threats.forEach(([ic, t], i) => { const y = 74 + i * 50; b += badge(36, y, '#d9655a', icons[ic]) + T(62, y + 5, t, 'start'); });
  helps.forEach(([ic, t], i) => { const y = 84 + i * 56; b += badge(500, y, ACC, icons[ic]) + T(526, y + 5, t, 'start'); });
  b += A(222, 196, 256, 196, '#d9655a', 3, 11) + A(480, 196, 460, 196, ACC, 3, 10);
  b += pill(360, 388, 'extinct: gone for ever, so act before numbers fall too low', 520, {size: 14});
  const defs = rad(p + 'sea', '#e6f4fb', '#a9d3ea', .5, .4, .8) + rad(p + 'shell', '#c99a5a', '#8a5f30', .45, .35, .8);
  return {title: 'Threats and conservation', caption: 'Species become endangered or extinct through climate change, habitat destruction, hunting, overharvesting, pollution and introduced species. They can be conserved by monitoring and protecting species and habitats, education and captive breeding programmes.', svg: svg(412, 'An endangered sea turtle with the threats to species on the left and ways of conserving them on the right', defs, b)};
})();
