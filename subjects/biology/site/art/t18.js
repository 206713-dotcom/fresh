// Fresh Biology · drawn diagrams for topic 18, Variation and selection (Cambridge IGCSE Biology 0610).
// Built with the kit in kit.js, in the look of Coordinated Science's redrawn biology diagrams.
import {T, N, H, L, A, AQ, BA, pill, rad, lin, svg, rng, f, INK, LEAD, NOTE, ACC} from './kit.js?v=2';

const card = (x, y, w, h, fill = '#f4faf5', stroke = '#cfe5d6', r = 14) => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="1.2"/>`;
const num = (x, y, n) => `<circle cx="${x}" cy="${y}" r="11" fill="${ACC}"/>` + T(x, y + 5, String(n), 'middle', {size: 13, w: 700, fill: '#fff'});

/* ---------- antibiotic resistance spreading (Extended) ---------- */
function resistance() {
  const p = 't18-res-';
  // a rod bacterium; kind 'n' normal, 'r' resistant, 'd' dead
  const bac = (x, y, rot, k) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)})"><rect x="-13" y="-6" width="26" height="12" rx="6" fill="${k === 'r' ? `url(#${p}r)` : k === 'd' ? '#eceae6' : `url(#${p}n)`}" stroke="${k === 'r' ? '#a05a1a' : k === 'd' ? '#c2bdb4' : '#3f7a5a'}" stroke-width="1.4"${k === 'd' ? ' stroke-dasharray="3 2"' : ''}/>${k === 'd' ? '' : `<path d="M-6 0h12" stroke="${k === 'r' ? '#a05a1a' : '#3f7a5a'}" stroke-width="1.2" opacity=".5"/>`}</g>`;
  let one = [0, 0]; // where the first resistant bacterium is
  const dish = (x, y, kinds, seed, drug) => {
    const r = rng(seed);
    let s = `<circle cx="${x}" cy="${y}" r="74" fill="${drug ? `url(#${p}ab)` : `url(#${p}d)`}" stroke="#9cb6c6" stroke-width="2"/>`;
    const pts = [];
    kinds.forEach(k => { let px, py, ok, t = 0; do { const a = r() * 6.283, d = Math.sqrt(r()) * 56; px = x + Math.cos(a) * d; py = y + Math.sin(a) * d; ok = pts.every(([qx, qy]) => (qx - px) ** 2 + (qy - py) ** 2 > 640); t++; } while (!ok && t < 80); pts.push([px, py]); if (k === 'r' && seed === 4) one = [px, py]; s += bac(px, py, r() * 180, k); });
    return s;
  };
  const xs = [96, 272, 448, 624], y = 150;
  let b = '';
  b += dish(xs[0], y, [...'nnnnnnnnnnnrnnn'], 4) + dish(xs[1], y, [...'dddddddrdddddrd'].map((k, i) => i === 7 ? 'r' : k), 9, true) + dish(xs[2], y, [...'rrrrrrrrrrrrrr'], 12) + dish(xs[3], y, [...'rrrrrrrrrrrrrrr'], 17, true);
  b += num(xs[0] - 62, 64, 1) + num(xs[1] - 62, 64, 2) + num(xs[2] - 62, 64, 3) + num(xs[3] - 62, 64, 4);
  b += A(xs[0] + 80, y, xs[1] - 80, y, LEAD, 2.4, 10) + A(xs[1] + 80, y, xs[2] - 80, y, LEAD, 2.4, 10) + A(xs[2] + 80, y, xs[3] - 80, y, LEAD, 2.4, 10);
  b += T(xs[0], 50, 'Variation', 'middle', {w: 700}) + T(xs[1], 50, 'Antibiotic used', 'middle', {w: 700}) + T(xs[2], 50, 'Survivors multiply', 'middle', {w: 700}) + T(xs[3], 50, 'Resistant strain', 'middle', {w: 700});
  const notes = [['a random mutation', 'makes one bacterium', 'resistant'], ['bacteria without the', 'mutation are killed;', 'resistant ones survive'], ['they reproduce and', 'pass on the allele', 'for resistance'], ['the antibiotic no', 'longer works; the', 'strain spreads']];
  notes.forEach((ls, i) => ls.forEach((s, j) => { b += N(xs[i], 248 + j * 17, s, 'middle'); }));
  b += `<path d="M172 313L184 306V236L${f(one[0])} ${f(one[1])}" fill="none" stroke="${LEAD}" stroke-width="1.2"/><circle cx="${f(one[0])}" cy="${f(one[1])}" r="2.5" fill="${LEAD}"/>` + T(100, 318, 'resistant bacterium', 'middle');
  // key
  b += bac(300, 316, 0, 'n') + N(320, 321, 'not resistant') + bac(430, 316, 0, 'r') + N(450, 321, 'resistant') + bac(540, 316, 0, 'd') + N(560, 321, 'killed');
  b += `<circle cx="300" cy="346" r="8" fill="url(#${p}ab)" stroke="#9cb6c6"/>` + N(316, 351, 'blue tint: antibiotic present');
  b += pill(360, 386, 'natural selection over many generations', 330);
  b += N(360, 418, 'So use antibiotics only when needed, and finish the course.', 'middle', {fill: INK});
  const defs = rad(p + 'd', '#fdfcf6', '#efeadb', .5, .45, .7) + rad(p + 'ab', '#eef6fd', '#cde3f4', .5, .45, .7) + rad(p + 'n', '#cfeedd', '#79bd96') + rad(p + 'r', '#ffd9a8', '#e8923a');
  return {title: 'How antibiotic resistance spreads (Extended)',
    caption: 'A random mutation makes a bacterium resistant to an antibiotic. When the antibiotic is used, the other bacteria are killed but the resistant ones survive, reproduce and pass on the resistance allele. Over many generations a resistant strain spreads: this is natural selection.',
    svg: svg(432, 'Four dishes of bacteria: one resistant bacterium among many; the antibiotic kills all but the resistant ones; they multiply; the whole population is resistant and the antibiotic no longer works', defs, b),
    lessons: ['lesson-t18-detail-resistance', 'lesson-gis-y11-natural-selection', 'lesson-t18-detail-selection']};
}

/* ---------- selective breeding ---------- */
function breeding() {
  const p = 't18-sb-';
  // a wheat plant with an ear of size s (0..1)
  const wheat = (x, base, s, pick) => {
    const h = 70 + s * 30, ey = base - h, el = 18 + s * 26, gw = 4.2 + s * 2.2;
    let g = `<path d="M${x} ${base}C${x - 2} ${base - h * .5} ${x + 2} ${ey + 20} ${x} ${ey + el * .4}" fill="none" stroke="#9a8a3a" stroke-width="2.4"/><path d="M${x} ${base - 16}q-18 -10 -22 -32q14 8 22 26M${x} ${base - 30}q18 -10 20 -30q-12 8 -20 24" fill="#a8c46a" stroke="#6f8a3a" stroke-width="1"/>`;
    const n = Math.round(4 + s * 4);
    for (let i = 0; i < n; i++) { const yy = ey + el * .4 - i * (el / n) - 2; g += `<ellipse cx="${f(x - gw * .7)}" cy="${f(yy)}" rx="${f(gw)}" ry="${f(gw * 1.4)}" transform="rotate(-20 ${f(x - gw * .7)} ${f(yy)})" fill="url(#${p}g)" stroke="#a87a28" stroke-width=".9"/><ellipse cx="${f(x + gw * .7)}" cy="${f(yy)}" rx="${f(gw)}" ry="${f(gw * 1.4)}" transform="rotate(20 ${f(x + gw * .7)} ${f(yy)})" fill="url(#${p}g)" stroke="#a87a28" stroke-width=".9"/>`; }
    if (pick) g += `<ellipse cx="${x}" cy="${f(ey + 4)}" rx="${f(gw * 2.6 + 6)}" ry="${f(el * .65 + 10)}" fill="none" stroke="${ACC}" stroke-width="2.4" stroke-dasharray="5 4"/>`;
    return g;
  };
  let b = '';
  const base = 230;
  const groups = [[30, [.15, .7, .3, .85, .2], [1, 3]], [270, [.55, .85, .4, .95, .6], [1, 3]], [510, [.9, 1, .95, .92, 1], []]];
  groups.forEach(([x0, sizes, picks]) => { b += `<path d="M${x0} ${base}H${x0 + 180}" stroke="#a47a4c" stroke-width="6" stroke-linecap="round"/>`; sizes.forEach((s, i) => { b += wheat(x0 + 18 + i * 36, base, s, picks.includes(i)); }); });
  b += H(120, 40, 'Generation 1') + H(360, 40, 'Generation 2') + H(600, 40, 'Many generations later');
  b += N(120, 258, 'plants vary in grain yield;', 'middle') + N(120, 274, 'pick the best two', 'middle', {fill: ACC, w: 600});
  b += N(360, 258, 'cross them; the offspring', 'middle') + N(360, 274, 'still vary: pick the best', 'middle', {fill: ACC, w: 600});
  b += N(600, 258, 'nearly all plants have', 'middle') + N(600, 274, 'high yield', 'middle', {fill: ACC, w: 600});
  b += AQ(196, 120, 220, 86, 252, 110, LEAD, 2.2, 9) + T(224, 78, 'cross', 'middle', {size: 13, w: 600, fill: NOTE});
  b += AQ(436, 120, 460, 86, 492, 110, LEAD, 2.2, 9) + T(464, 78, 'repeat', 'middle', {size: 13, w: 600, fill: NOTE});
  // steps
  b += card(16, 296, 688, 120, '#f7fbf8', '#d9e8de', 14);
  const st = ['Choose parents that show the feature you want (here, high grain yield).', 'Cross them to produce the next generation.', 'Select the offspring that show the feature best, and cross those.', 'Repeat over many generations until all offspring show the feature.'];
  st.forEach((s, i) => { b += num(38, 324 + i * 26 - 5, i + 1) + T(58, 324 + i * 26, s, 'start', {size: 14, w: 400}); });
  b += N(360, 438, 'Other examples: disease-resistant crops, cattle that give more milk.', 'middle', {fill: INK});
  const defs = rad(p + 'g', '#f7dc8a', '#d9a440');
  return {title: 'Selective breeding',
    caption: 'In selective breeding (artificial selection) people choose individuals with a feature they want, cross them, and select the best offspring to breed from. Repeated over many generations, this gives crops with higher yields or disease resistance and animals such as cattle that give more milk.',
    svg: svg(452, 'Three rows of wheat plants: in generation 1 the plants vary and the two with the biggest ears are chosen; they are crossed and the best of generation 2 are chosen again; many generations later nearly all plants have large ears', defs, b),
    lessons: ['lesson-gis-y11-selective-breeding', 'lesson-t18-detail-selection', 'lesson-t18']};
}

/* ---------- xerophytes (Extended) ---------- */
function xerophyte() {
  const p = 't18-xero-';
  let b = H(190, 26, 'Cactus') + H(548, 26, 'Marram grass: rolled leaf in section');
  // sand
  b += `<path d="M16 232H372V282Q372 292 362 292H26Q16 292 16 282Z" fill="url(#${p}sand)"/>`;
  const cx = 190;
  b += `<path d="M${cx - 36} 234V86C${cx - 36} 46 ${cx + 36} 46 ${cx + 36} 86V234Z" fill="url(#${p}st)" stroke="#2f6b28" stroke-width="2.4"/>`;
  b += `<path d="M${cx + 36} 170H${cx + 58}C${cx + 76} 170 ${cx + 80} 154 ${cx + 80} 138V112C${cx + 80} 96 ${cx + 58} 96 ${cx + 58} 112V146H${cx + 36}Z" fill="url(#${p}st)" stroke="#2f6b28" stroke-width="2.2"/>`;
  b += `<path d="M${cx - 37} 230V86C${cx - 37} 44 ${cx + 37} 44 ${cx + 37} 86V230" fill="none" stroke="#e8c45a" stroke-width="2"/>`;
  b += [cx - 17, cx, cx + 17].map(x => `<path d="M${x} 60V230" stroke="#3f8a34" stroke-width="1.4" opacity=".5"/>`).join('');
  let sp = '';
  for (let y = 72; y < 226; y += 22) for (const x of [cx - 26, cx - 8, cx + 9, cx + 26]) sp += `<path d="M${x} ${y}l-6 -5M${x} ${y}l6 -5M${x} ${y}l0 -7" stroke="#e2d3a6" stroke-width="1.3" stroke-linecap="round"/>`;
  b += sp;
  b += `<ellipse cx="${cx - 18}" cy="200" rx="3" ry="4.5" fill="#1f3f20"/>`;
  b += `<path d="M${cx - 30} 234C${cx - 90} 244 ${cx - 140} 248 ${cx - 166} 262M${cx + 30} 234C${cx + 90} 246 ${cx + 130} 250 ${cx + 170} 262M${cx - 10} 234C${cx - 40} 254 ${cx - 70} 262 ${cx - 96} 276M${cx + 4} 234C${cx + 2} 254 ${cx + 8} 272 ${cx + 4} 290" fill="none" stroke="#a47a4c" stroke-width="3" stroke-linecap="round"/>`;
  b += L(130, 66, 'end', cx - 26, 72, 'spines') + L(130, 120, 'end', cx - 37, 130, 'waxy cuticle') + L(130, 196, 'end', cx - 18, 200, 'few stomata');
  b += L(262, 64, 'start', cx + 30, 80, 'swollen stem') + L(306, 280, 'start', cx + 110, 249, 'roots');
  b += `<line x1="384" y1="16" x2="384" y2="226" stroke="#e3ece6" stroke-width="1.2"/>`;
  // marram leaf
  const mx = 520, my = 152, R = 78;
  const arc = `M${mx + 6} ${my - R}A${R} ${R} 0 1 0 ${mx + 56} ${my - R + 20}`;
  b += `<path d="${arc}" fill="none" stroke="#2f6b28" stroke-width="32" stroke-linecap="round"/><path d="${arc}" fill="none" stroke="url(#${p}lf)" stroke-width="28" stroke-linecap="round"/>`;
  b += `<path d="M${mx + 6} ${my - R - 15}A${R + 15} ${R + 15} 0 1 0 ${mx + 66} ${my - R + 6}" fill="none" stroke="#e8c45a" stroke-width="4"/>`;
  for (let i = 0; i < 14; i++) {
    const a = -1.35 - i * .38, ix = mx + Math.cos(a) * (R - 14), iy = my + Math.sin(a) * (R - 14), hx = mx + Math.cos(a) * (R - 28), hy = my + Math.sin(a) * (R - 28);
    b += `<path d="M${f(ix)} ${f(iy)}L${f(hx)} ${f(hy)}" stroke="#9ab86a" stroke-width="1.3"/>`;
    if (i % 3 === 1) b += `<circle cx="${f(ix + Math.cos(a) * 3)}" cy="${f(iy + Math.sin(a) * 3)}" r="3.2" fill="#1f3f20"/>`;
  }
  b += `<circle cx="${mx}" cy="${my}" r="${R - 36}" fill="url(#${p}air)"/>` + T(mx, my - 2, 'moist air', 'middle', {size: 13, w: 600, fill: '#3f6fb0'}) + T(mx, my + 14, 'trapped', 'middle', {size: 13, w: 600, fill: '#3f6fb0'});
  const sa = -1.35 - 10 * .38, sx = mx + Math.cos(sa) * (R - 11), sy = my + Math.sin(sa) * (R - 11);
  const ha = -1.35 - 12 * .38;
  b += L(628, 52, 'start', mx + 62, my - R - 4, 'thick cuticle');
  b += L(628, 116, 'start', f(mx + Math.cos(ha) * (R - 26)), f(my + Math.sin(ha) * (R - 26)), 'hairs');
  b += L(628, 214, 'start', f(sx), f(sy), 'stomata') + N(628, 230, 'sunken in pits');
  b += L(440, 272, 'start', mx - 50, my + 72, 'rolled leaf');
  // table of how each feature reduces water loss
  const ty = 304, rows = [['spines instead of leaves', 'smaller surface area for water loss'], ['thick waxy cuticle', 'less water evaporates from the surface'], ['few stomata, sunken in pits', 'less water vapour diffuses out'], ['rolled leaves, hairs', 'trap moist air, so less diffusion'], ['swollen stem', 'stores water'], ['deep or widespread roots', 'reach more water']];
  b += card(16, ty, 688, 30 + rows.length * 25, '#f7fbf8', '#d9e8de', 12) + T(32, ty + 22, 'feature', 'start', {size: 13, w: 700, fill: NOTE}) + T(300, ty + 22, 'how it helps', 'start', {size: 13, w: 700, fill: NOTE});
  rows.forEach(([a, c], i) => { const y = ty + 46 + i * 25; b += T(32, y, a, 'start', {size: 14, w: 600}) + T(300, y, c, 'start', {size: 14, w: 400}); if (i) b += `<line x1="28" y1="${y - 17}" x2="692" y2="${y - 17}" stroke="#e3ece6"/>`; });
  const defs = lin(p + 'sand', '#f3dfae', '#ddbd7c') + lin(p + 'st', '#7fc65e', '#4f9a3c', false, '#9ad77f') + lin(p + 'lf', '#a8d483', '#6fae4e') + rad(p + 'air', '#eef7fe', '#d4e8f7', .5, .5, .7);
  return {title: 'Xerophytes: plants of dry places (Extended)',
    caption: 'Xerophytes are adapted to dry habitats. A cactus has spines instead of leaves, a thick waxy cuticle, few stomata, a swollen stem that stores water, and deep or widespread roots. Marram grass rolls its leaves, with sunken stomata and hairs on the inside that trap moist air; all of these reduce water loss.',
    svg: svg(482, 'A cactus with spines, a waxy cuticle, few stomata, a swollen stem and roots; a section of a rolled marram grass leaf with a thick cuticle outside and sunken stomata and hairs inside, trapping moist air; and a table of how each feature reduces water loss', defs, b),
    lessons: ['lesson-gis-y11-adaptive-features', 'lesson-t18-detail-variation']};
}

/* ---------- hydrophytes (Extended) ---------- */
function hydrophyte() {
  const p = 't18-hydro-';
  let b = H(190, 28, 'Water lily');
  const W = 120;
  b += `<path d="M16 ${W}H380V414Q380 424 370 424H26Q16 424 16 414Z" fill="url(#${p}w)"/><path d="M16 388H380V414Q380 424 370 424H26Q16 424 16 414Z" fill="url(#${p}mud)"/><path d="M16 ${W}H380" stroke="#6fa8d0" stroke-width="2"/>`;
  // long flexible stems to roots in the mud
  b += `<path d="M96 ${W + 4}C76 200 120 300 100 390M262 ${W + 4}C292 210 236 300 254 390M184 ${W - 26}C190 200 168 300 182 390" fill="none" stroke="#6f9a3a" stroke-width="5" stroke-linecap="round"/>`;
  b += [100, 182, 254].map(x => `<path d="M${x} 390l-14 18M${x} 390l10 20M${x} 390l-2 24" stroke="#c9a77a" stroke-width="2" stroke-linecap="round"/>`).join('');
  // floating leaves, seen from the side, and a flower
  b += `<ellipse cx="96" cy="${W}" rx="66" ry="8" fill="url(#${p}pad)" stroke="#2f6b28" stroke-width="1.8"/><ellipse cx="268" cy="${W}" rx="58" ry="7" fill="url(#${p}pad)" stroke="#2f6b28" stroke-width="1.8"/>`;
  b += `<path d="M184 ${W - 4}V${W - 30}" stroke="#6f9a3a" stroke-width="4"/>` + [[-18, -6], [18, -6], [-10, -22], [10, -22], [0, -30]].map(([dx, dy]) => `<path d="M184 ${W - 30}Q${184 + dx * 1.6} ${W - 30 + dy} ${184 + dx * .5} ${W - 30 + dy * 1.6}Q${184 + dx * .2} ${W - 30 + dy * .8} 184 ${W - 30}Z" fill="#fbe6ef" stroke="#d07aa0" stroke-width="1.3"/>`).join('') + `<circle cx="184" cy="${W - 36}" r="4" fill="#f6d55c"/>`;
  b += L(60, 72, 'middle', 70, W - 4, 'floating leaf') + L(296, 214, 'start', 268, 226, 'flexible stem') + L(296, 368, 'start', 262, 400, 'roots in mud');
  b += N(40, 170, 'water', 'start', {fill: '#2f5f8e', w: 600});
  // close-up of a floating leaf
  const x0 = 412, w = 276;
  b += card(396, 20, 308, 404, '#f7fbfd', '#d6e6f0', 14) + T(550, 44, 'Floating leaf in section', 'middle', {w: 700});
  b += AQ(150, W - 14, 300, 40, 392, 64, '#9cb6c6', 1.6, 8, '4 4');
  const ly = 92;
  b += N(x0, ly - 6, 'air', 'start', {fill: '#3f6fb0', w: 600});
  b += `<rect x="${x0}" y="${ly}" width="${w}" height="16" fill="#e6f4dc" stroke="#7fae5e" stroke-width="1.2"/>`;
  for (let x = x0 + 16; x < x0 + w; x += 20) b += `<line x1="${x}" y1="${ly}" x2="${x}" y2="${ly + 16}" stroke="#a8cc8a" stroke-width="1"/>`;
  const stom = x => `<ellipse cx="${x - 5}" cy="${ly + 8}" rx="5" ry="7" fill="#7fc65e" stroke="#2f6b28"/><ellipse cx="${x + 5}" cy="${ly + 8}" rx="5" ry="7" fill="#7fc65e" stroke="#2f6b28"/><rect x="${x - 1.5}" y="${ly + 2}" width="3" height="12" fill="#eef7fe"/>`;
  b += stom(x0 + 70) + stom(x0 + 170) + stom(x0 + 248);
  b += L(x0 + 150, ly - 8, 'end', x0 + 165, ly + 2, 'stomata', {via: [x0 + 155, ly - 8]});
  b += `<rect x="${x0}" y="${ly + 16}" width="${w}" height="38" fill="#cfeab9"/>`;
  for (let x = x0 + 4; x < x0 + w - 6; x += 14) b += `<rect x="${x}" y="${ly + 18}" width="12" height="34" rx="5" fill="url(#${p}pal)" stroke="#4f8a3a" stroke-width=".9"/>`;
  b += `<rect x="${x0}" y="${ly + 54}" width="${w}" height="96" fill="#e2f1d6" stroke="#9cc47c" stroke-width="1"/>`;
  [[44, 100, 34, 28], [128, 104, 40, 32], [212, 98, 36, 28], [258, 124, 16, 22], [80, 132, 24, 12], [178, 136, 22, 11]].forEach(([dx, dy, rx, ry]) => { b += `<ellipse cx="${x0 + dx}" cy="${ly + dy}" rx="${rx}" ry="${ry}" fill="#f7fbff" stroke="#9cc47c" stroke-width="1.6"/>`; });
  b += T(x0 + 128, ly + 102, 'large air', 'middle', {size: 12.5, w: 600, fill: '#3f6fb0'}) + T(x0 + 128, ly + 116, 'spaces', 'middle', {size: 12.5, w: 600, fill: '#3f6fb0'});
  b += `<rect x="${x0}" y="${ly + 150}" width="${w}" height="12" fill="#e6f4dc" stroke="#7fae5e" stroke-width="1.2"/><rect x="${x0}" y="${ly + 162}" width="${w}" height="26" fill="url(#${p}w)"/>` + N(x0 + 6, ly + 180, 'water: no stomata on this side', 'start', {fill: '#2f5f8e', w: 600});
  const it = [['Stomata on the upper surface', 'gas exchange with the air'], ['Large air spaces', 'keep the leaf floating'], ['Little or no cuticle', 'water loss is no problem'], ['Little xylem or support', 'the water holds the plant up']];
  it.forEach(([a, c], i) => { const y = ly + 214 + i * 30; b += T(x0, y, a, 'start', {size: 14, w: 600}) + N(x0 + w, y, '', 'end') + N(x0, y + 15, c, 'start', {size: 12.5}); });
  const defs = lin(p + 'w', '#d8ecf9', '#a9d0ec') + lin(p + 'mud', '#8a6a44', '#6a4f30') + lin(p + 'pad', '#7fc65e', '#3f8a34') + lin(p + 'pal', '#8fd06f', '#5aa042');
  return {title: 'Hydrophytes: plants of water (Extended)',
    caption: 'Hydrophytes such as the water lily are adapted to living in water. Large air spaces keep the leaves floating, and the stomata are on the upper surface, in contact with the air. There is little or no cuticle, and little xylem or supporting tissue, because the surrounding water supports the plant.',
    svg: svg(440, 'A water lily in a pond with floating leaves, a flower, long flexible stems and roots in the mud, and a section of a floating leaf with stomata on its upper surface and large air spaces', defs, b),
    lessons: ['lesson-gis-y11-adaptive-features', 'lesson-t18-detail-variation']};
}

/* ---------- mutation and sources of variation ---------- */
function mutation() {
  const p = 't18-mut-';
  const COL = {A: '#e07a5f', T: '#f2b632', G: '#3d9a6a', C: '#5b7fd0'};
  const seq = (x, y, s, hi) => s.split('').map((c, i) => `<rect x="${x + i * 26}" y="${y}" width="24" height="28" rx="5" fill="${COL[c]}" stroke="${i === hi ? '#c0392b' : '#fff'}" stroke-width="${i === hi ? 3 : 1}"/>` + T(x + i * 26 + 12, y + 19, c, 'middle', {size: 14, w: 700, fill: '#fff'})).join('');
  let b = H(360, 28, 'Extended: a gene mutation changes the base sequence of DNA');
  b += T(30, 76, 'original gene', 'start', {w: 600}) + seq(150, 56, 'ATGCCAGTA');
  b += T(30, 132, 'after mutation', 'start', {w: 600}) + seq(150, 112, 'ATGCTAGTA', 4);
  b += L(282, 166, 'middle', 266, 142, 'one base changed');
  // protein outcome
  const chain = (x, y, cols, odd) => cols.map((c, i) => `<circle cx="${x + i * 26}" cy="${y}" r="11" fill="${c}" stroke="${i === odd ? '#c0392b' : '#2a3a30'}" stroke-width="${i === odd ? 3 : 1}"/>`).join('');
  const aa = ['#b06ad0', '#4fb0a8', '#e8a33c'];
  b += A(398, 70, 440, 70, LEAD, 2, 8) + chain(456, 70, aa) + T(540, 76, 'usual protein', 'start', {size: 14});
  b += A(398, 126, 440, 126, LEAD, 2, 8) + chain(456, 126, [aa[0], '#d04a4a', aa[2]], 1) + T(540, 122, 'a different amino', 'start', {size: 14}) + T(540, 140, 'acid: protein may', 'start', {size: 14}) + T(540, 158, 'change shape', 'start', {size: 14});
  b += N(30, 196, 'The base sequence sets the amino acid sequence, so a mutation may change the protein.', 'start', {fill: ACC, w: 600});
  // causes
  b += card(16, 218, 340, 200, '#fff6f0', '#f0cdb8', 14) + T(32, 244, 'Mutation forms new alleles', 'start', {w: 700});
  b += N(32, 266, 'It happens at random, but its rate is increased by:');
  // radiation symbol
  const rx = 62, ry = 310;
  b += `<circle cx="${rx}" cy="${ry}" r="22" fill="#f6d55c" stroke="#b4791a" stroke-width="1.4"/>` + [0, 120, 240].map(a => `<path d="M${rx} ${ry}L${f(rx + 18 * Math.cos((a - 90 - 30) * Math.PI / 180))} ${f(ry + 18 * Math.sin((a - 90 - 30) * Math.PI / 180))}A18 18 0 0 1 ${f(rx + 18 * Math.cos((a - 90 + 30) * Math.PI / 180))} ${f(ry + 18 * Math.sin((a - 90 + 30) * Math.PI / 180))}Z" fill="#2a2a2a"/>`).join('') + `<circle cx="${rx}" cy="${ry}" r="4" fill="#f6d55c" stroke="#2a2a2a" stroke-width="1.4"/>`;
  b += T(96, 306, 'ionising radiation', 'start', {size: 14, w: 600}) + N(96, 322, 'X-rays, gamma rays');
  // cigarette
  const cy = 372;
  b += `<rect x="40" y="${cy - 6}" width="34" height="12" rx="2" fill="#fbf8f1" stroke="#9a9488"/><rect x="74" y="${cy - 6}" width="12" height="12" rx="2" fill="#e8a560" stroke="#a8703a"/><path d="M38 ${cy - 10}q-6 -8 0 -14t0 -12" fill="none" stroke="#b9c2c9" stroke-width="2" stroke-linecap="round"/>`;
  b += T(96, cy - 2, 'some chemicals', 'start', {size: 14, w: 600}) + N(96, cy + 14, 'e.g. in tobacco smoke');
  // sources of variation
  b += card(372, 218, 332, 200, '#f4faf5', '#cfe5d6', 14) + T(388, 244, 'Sources of genetic variation', 'start', {w: 700}) + N(388, 262, '(Extended)', 'start', {fill: ACC, w: 600});
  [['mutation', 'new alleles'], ['meiosis', 'gametes all different'], ['random mating', 'any two parents'], ['random fertilisation', 'any sperm with any egg']].forEach(([a, c], i) => { b += `<circle cx="396" cy="${290 + i * 30 - 5}" r="4" fill="${ACC}"/>` + T(410, 290 + i * 30, a, 'start', {size: 14, w: 600}) + N(560, 290 + i * 30, c, 'start', {size: 12.5}); });
  b += N(388, 406, 'Variation can also come from the environment.', 'start', {size: 12.5});
  return {title: 'Mutation and variation',
    caption: 'Mutation is a genetic change, and it is the way new alleles form. Ionising radiation and some chemicals, such as those in tobacco smoke, increase the rate of mutation. Extended: a gene mutation is a random change in the base sequence of DNA, which may change the protein; mutation, meiosis, random mating and random fertilisation are the sources of genetic variation.',
    svg: svg(432, 'A DNA base sequence with one base changed, giving a different amino acid in the protein; causes of mutation (ionising radiation, chemicals in tobacco smoke); and the four sources of genetic variation', '', b),
    lessons: ['lesson-gis-y11-variation', 'lesson-t18-detail-variation', 'lesson-t18']};
}

export const ART = {
  't18-resistance': resistance(),
  't18-breeding': breeding(),
  't18-xerophyte': xerophyte(),
  't18-hydrophyte': hydrophyte(),
  't18-mutation': mutation(),
};
