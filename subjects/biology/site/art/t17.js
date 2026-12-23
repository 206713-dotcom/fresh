// Fresh Biology · drawn diagrams for topic 17, Inheritance (Cambridge IGCSE Biology 0610).
// Built with the kit in kit.js, in the look of Coordinated Science's redrawn biology diagrams.
import {T, N, H, L, A, AQ, pill, rad, lin, svg, rng, f, INK, LEAD, NOTE, ACC} from './kit.js?v=2';

const card = (x, y, w, h, fill = '#f4faf5', stroke = '#cfe5d6', r = 14) => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="1.2"/>`;
// allele symbols with a superscript, e.g. sup('I', 'A') or sup('X', 'n')
const sup = (b, s) => `${b}<tspan baseline-shift="super" font-size="68%">${s}</tspan>`;
const gam = (x, y, s, o = {}) => `<circle cx="${f(x)}" cy="${f(y)}" r="${o.r || 19}" fill="${o.fill || '#fff'}" stroke="${o.stroke || ACC}" stroke-width="2"/>` + T(x, y + 6, s, 'middle', {w: 700, size: o.size || 16, raw: true});
// Punnett square: top and left are gamete labels (raw), cells[i][j] = {g, ph, fill}
function punnett(gx, gy, c, top, left, cells, o = {}) {
  let s = top.map((t, i) => gam(gx + c * (i + .5), gy - 28, t, o)).join('') + left.map((t, i) => gam(gx - 28, gy + c * (i + .5), t, o)).join('');
  cells.forEach((row, i) => row.forEach((cl, j) => {
    const x = gx + j * c, y = gy + i * c;
    s += `<rect x="${x}" y="${y}" width="${c}" height="${c}" fill="${cl.fill || '#fbfaf6'}" stroke="#b9c9bf" stroke-width="1.5"/>` + T(x + c / 2, y + c / 2 - (cl.ph ? 2 : -6), cl.g, 'middle', {w: 700, size: 17, raw: true}) + (cl.ph ? N(x + c / 2, y + c / 2 + 18, cl.ph, 'middle', {fill: cl.phc || NOTE, w: cl.phc ? 600 : 400}) : '');
  }));
  return s + `<rect x="${gx}" y="${gy}" width="${c * top.length}" height="${c * left.length}" fill="none" stroke="#6f8a7c" stroke-width="2"/>`;
}

/* ---------- protein synthesis (Extended) ---------- */
function protein() {
  const p = 't17-prot-';
  let b = '';
  // cell
  b += `<path d="M40 70C80 24 640 18 690 70C720 110 716 270 680 304C630 340 90 344 44 304C14 270 12 110 40 70Z" fill="url(#${p}cy)" stroke="#c27b70" stroke-width="2"/>`;
  // nucleus
  const nx = 186, ny = 180;
  b += `<ellipse cx="${nx}" cy="${ny}" rx="132" ry="112" fill="url(#${p}nu)" stroke="#7a5bb0" stroke-width="2.4"/>`;
  b += `<path d="M${nx + 126} ${ny - 18}v36" stroke="#fbeee9" stroke-width="7"/>`;
  // DNA double strand with a highlighted gene
  const x0 = 82, x1 = 268, y0 = 120;
  const strand = (off, c) => { let d = ''; for (let x = x0; x <= x1; x += 4) { const y = y0 + off + 8 * Math.sin((x - x0) / 15); d += (x === x0 ? 'M' : 'L') + f(x) + ' ' + f(y); } return `<path d="${d}" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`; };
  b += `<rect x="134" y="${y0 - 16}" width="84" height="60" rx="8" fill="#fff3c4" stroke="#e0b84a" stroke-width="1.4" stroke-dasharray="4 3"/>`;
  for (let x = x0 + 4; x < x1; x += 8) b += `<line x1="${x}" y1="${f(y0 + 8 * Math.sin((x - x0) / 15))}" x2="${x}" y2="${f(y0 + 26 + 8 * Math.sin((x - x0) / 15))}" stroke="${x > 134 && x < 218 ? '#d39a2a' : '#c8b6e2'}" stroke-width="2"/>`;
  b += strand(0, '#5a3f96') + strand(26, '#5a3f96');
  // mRNA copy made from the gene, then leaving the nucleus
  const bases = 'AUGGCAUUC';
  const mr = (x, y, n = 9, sc = 1) => { let s = `<path d="M${x} ${y}H${x + n * 14 * sc}" stroke="#d0508a" stroke-width="3.4" stroke-linecap="round"/>`; for (let i = 0; i < n; i++) s += `<path d="M${f(x + (i + .5) * 14 * sc)} ${y}v${f(10 * sc)}" stroke="#d0508a" stroke-width="2.4"/>`; return s; };
  b += mr(142, 196, 5) + AQ(214, 204, 260, 226, 300, 200, '#d0508a', 2, 9, '5 4');
  b += mr(330, 196, 9);
  b += bases.split('').map((c, i) => T(330 + (i + .5) * 14, 222, c, 'middle', {size: 11, w: 700, fill: '#b03c72'})).join('');
  // ribosome on the mRNA
  const rx = 496, ry = 196;
  b += `<path d="M380 ${ry}H612" stroke="#d0508a" stroke-width="3.4" stroke-linecap="round"/>`;
  for (let i = 0; i < 16; i++) b += `<path d="M${388 + i * 14} ${ry}v10" stroke="#d0508a" stroke-width="2.4"/>`;
  b += `<ellipse cx="${rx}" cy="${ry - 24}" rx="46" ry="32" fill="url(#${p}rl)" stroke="#4f7a96" stroke-width="1.8"/><ellipse cx="${rx}" cy="${ry + 20}" rx="38" ry="20" fill="url(#${p}rs)" stroke="#4f7a96" stroke-width="1.8"/>`;
  b += `<path d="M380 ${ry}H612" stroke="#d0508a" stroke-width="3.4" stroke-linecap="round" opacity=".9"/>`;
  // growing amino acid chain, folding into a protein
  const AA = ['#e07a5f', '#3d9a6a', '#f2b632', '#5b7fd0', '#b06ad0', '#e07a5f', '#3d9a6a'];
  const pts = [[rx - 10, ry - 52], [rx - 4, ry - 74], [rx + 12, ry - 92], [rx + 34, ry - 102], [rx + 58, ry - 104], [rx + 80, ry - 96], [rx + 98, ry - 82]];
  b += `<path d="M${pts.map(q => q.join(' ')).join('L')}" fill="none" stroke="#7d8a80" stroke-width="2"/>` + pts.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="9" fill="${AA[i]}" stroke="#2a3a30" stroke-width="1"/>`).join('');
  b += A(rx + 116, ry - 74, rx + 140, ry - 60, LEAD, 2, 9);
  // folded protein
  const fx = 652, fy = 160, r = rng(5);
  let fd = `M${fx - 30} ${fy - 20}`;
  for (let i = 0; i < 11; i++) fd += `Q${f(fx - 30 + r() * 64)} ${f(fy - 34 + r() * 76)} ${f(fx - 26 + r() * 56)} ${f(fy - 28 + r() * 66)}`;
  b += `<path d="${fd}" fill="none" stroke="#5b7fd0" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/>`;
  // labels
  b += L(66, -2, 'middle', 92, 92, 'nucleus') + L(250, -2, 'middle', 200, 108, 'gene', {note: ''}) + N(282, -2, '(a length of DNA)', 'start');
  b += L(96, 196, 'middle', 96, 140, 'DNA');
  b += L(214, 262, 'middle', 186, 202, 'mRNA copy');
  b += L(380, 146, 'middle', 360, 192, 'mRNA');
  b += L(424, 70, 'end', rx - 6, ry - 74, 'amino acids') + N(424, 86, 'joined in order', 'end');
  b += L(420, 282, 'middle', rx - 24, ry + 32, 'ribosome') + N(420, 298, 'in the cytoplasm', 'middle');
  b += T(652, 232, 'protein', 'middle', {w: 600}) + N(652, 248, 'folds into a', 'middle') + N(652, 264, 'specific shape', 'middle');
  b = `<g transform="translate(0 28)">${b}</g>`;
  // steps
  const st = ['The gene stays in the nucleus; an mRNA copy of it is made.', 'The mRNA moves out into the cytoplasm, to a ribosome.', 'The ribosome joins amino acids in the order set by the mRNA bases.', 'The chain of amino acids folds into a protein, e.g. an enzyme.'];
  b += st.map((s, i) => `<circle cx="${30}" cy="${392 + i * 24 - 5}" r="9" fill="${ACC}"/>` + T(30, 392 + i * 24, String(i + 1), 'middle', {size: 12, w: 700, fill: '#fff'}) + T(48, 392 + i * 24, s, 'start', {size: 14, w: 400})).join('');
  const defs = rad(p + 'cy', '#fff7f3', '#f8ddd5', .5, .45, .75) + rad(p + 'nu', '#f6f0fc', '#dccdf0', .4, .35, .8) + rad(p + 'rl', '#d6ecf8', '#8fbcd8') + rad(p + 'rs', '#e6f3fa', '#a8cde2');
  return {title: 'How a gene makes a protein (Extended)',
    caption: 'A gene stays in the nucleus. An mRNA copy of it is made and moves to a ribosome in the cytoplasm. The ribosome joins amino acids in the order set by the sequence of bases, so the base sequence of the gene decides the amino acid sequence, and so the shape and job of the protein.',
    svg: svg(470, 'A cell: in the nucleus an mRNA copy is made of a gene on the DNA; the mRNA moves to a ribosome in the cytoplasm, which joins amino acids in order into a chain that folds into a protein', defs, b),
    lessons: ['lesson-gis-y11-dna-protein', 'lesson-t17-detail-extended-genetics']};
}

/* ---------- chromosomes in mitosis and meiosis (Extended) ---------- */
function division() {
  const p = 't17-div-';
  const BL = ['#6f9be0', '#2f5f9e'], PK = ['#ee93b6', '#9b3a68'];
  const one = (x, y, h, c, rot = 0, tip) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot})"><rect x="-3.5" y="${-h / 2}" width="7" height="${h}" rx="3.5" fill="${c[0]}" stroke="${c[1]}" stroke-width="1.1"/>${tip ? `<rect x="-3.5" y="${h / 2 - 8}" width="7" height="8" rx="3" fill="${tip[0]}" stroke="${tip[1]}" stroke-width="1.1"/>` : ''}</g>`;
  // a copied chromosome: two chromatids joined at the centromere, drawn as )(
  const pair = (x, y, h, c, tip) => { const k = (d, col, w) => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`, Lh = `M${x - 5} ${y - h / 2 + 3}Q${x + 2} ${y} ${x - 5} ${y + h / 2 - 3}`, Rh = `M${x + 5} ${y - h / 2 + 3}Q${x - 2} ${y} ${x + 5} ${y + h / 2 - 3}`; return k(Lh, c[1], 7.6) + k(Lh, c[0], 5) + k(Rh, c[1], 7.6) + k(Rh, c[0], 5) + (tip ? k(`M${x - 4} ${y + h / 2 - 9}L${x - 5} ${y + h / 2 - 3}`, tip[0], 5) : '') + `<circle cx="${x}" cy="${y}" r="2.6" fill="${c[1]}"/>`; };
  const cell = (x, y, r, body, rx) => `<ellipse cx="${x}" cy="${y}" rx="${rx || r}" ry="${r}" fill="url(#${p}cy)" stroke="#c27b70" stroke-width="2"/>` + body;
  let b = '';
  b += card(16, 16, 688, 190, '#fbfdfb', '#dfece3', 14) + card(16, 220, 688, 238, '#fbfdfb', '#dfece3', 14);
  b += T(32, 44, 'Mitosis', 'start', {w: 700, size: 17}) + T(32, 248, 'Meiosis', 'start', {w: 700, size: 17});
  // mitosis row, y 116
  const y1 = 118;
  b += cell(80, y1, 36, one(66, y1, 34, BL) + one(76, y1, 34, PK) + one(88, y1, 20, BL) + one(98, y1, 20, PK)) + N(80, y1 + 56, 'diploid parent', 'middle');
  b += A(122, y1, 152, y1, LEAD, 2, 8);
  b += cell(196, y1, 38, pair(176, y1, 32, BL) + pair(194, y1, 32, PK) + pair(210, y1 + 2, 20, BL) + pair(224, y1 + 2, 20, PK)) + N(196, y1 + 56, 'each chromosome', 'middle') + N(196, y1 + 72, 'is copied', 'middle');
  b += A(240, y1, 268, y1, LEAD, 2, 8);
  // copies pulled apart
  const sx = 340;
  b += cell(sx, y1, 40, `<path d="M${sx - 52} ${y1}L${sx + 52} ${y1}" stroke="#d6c4c0" stroke-width="1"/>` + [-1, 1].map(s => one(sx + s * 34, y1 - 14, 22, BL, 90) + one(sx + s * 34, y1 - 4, 22, PK, 90) + one(sx + s * 30, y1 + 8, 14, BL, 90) + one(sx + s * 30, y1 + 17, 14, PK, 90)).join(''), 62) + N(sx, y1 + 56, 'the copies separate,', 'middle') + N(sx, y1 + 72, 'one to each end', 'middle');
  b += A(408, y1 - 12, 444, y1 - 34, LEAD, 2, 8) + A(408, y1 + 12, 444, y1 + 34, LEAD, 2, 8);
  const d1 = (x, y) => cell(x, y, 28, one(x - 14, y, 28, BL) + one(x - 5, y, 28, PK) + one(x + 5, y, 16, BL) + one(x + 14, y, 16, PK));
  b += d1(478, y1 - 40) + d1(478, y1 + 40);
  b += T(530, y1 - 22, 'two cells, identical', 'start', {w: 600, size: 15}) + T(530, y1 - 4, 'to each other and', 'start', {w: 600, size: 15}) + T(530, y1 + 14, 'to the parent', 'start', {w: 600, size: 15}) + N(530, y1 + 38, 'still diploid: in humans') + N(530, y1 + 54, '46 → 46 chromosomes');
  // meiosis row
  const y2 = 338;
  b += cell(80, y2, 36, one(66, y2, 34, BL) + one(76, y2, 34, PK) + one(88, y2, 20, BL) + one(98, y2, 20, PK)) + N(80, y2 + 56, 'diploid parent', 'middle');
  b += A(122, y2, 152, y2, LEAD, 2, 8);
  b += cell(196, y2, 38, pair(176, y2, 32, BL, PK) + pair(194, y2, 32, PK, BL) + pair(210, y2 + 2, 20, BL) + pair(224, y2 + 2, 20, PK)) + N(196, y2 + 56, 'copied; pairs swap', 'middle') + N(196, y2 + 72, 'some pieces', 'middle');
  b += A(240, y2 - 10, 272, y2 - 44, LEAD, 2, 8) + A(240, y2 + 10, 272, y2 + 44, LEAD, 2, 8);
  // first division: the pairs separate
  const m1 = (x, y, a, c) => cell(x, y, 30, pair(x - 9, y, 30, a, a === BL ? PK : BL) + pair(x + 11, y + 2, 18, c));
  b += m1(306, y2 - 58, BL, PK) + m1(306, y2 + 58, PK, BL);
  b += T(306, y2 + 4, '1st division:', 'middle', {size: 13, w: 700, fill: ACC}) + N(306, y2 + 20, 'pairs separate', 'middle');
  b += A(342, y2 - 70, 384, y2 - 90, LEAD, 2, 8) + A(342, y2 - 48, 384, y2 - 32, LEAD, 2, 8) + A(342, y2 + 48, 384, y2 + 32, LEAD, 2, 8) + A(342, y2 + 70, 384, y2 + 90, LEAD, 2, 8);
  // second division: copies separate -> four haploid cells
  const h1 = (x, y, a, at, c) => cell(x, y, 22, one(x - 6, y, 26, a, 0, at) + one(x + 7, y + 2, 15, c));
  b += h1(412, y2 - 96, BL, PK, PK) + h1(412, y2 - 30, BL, null, PK) + h1(412, y2 + 30, PK, null, BL) + h1(412, y2 + 96, PK, BL, BL);
  b += N(470, y2 - 100, '2nd division:', 'start', {fill: ACC, w: 700}) + N(470, y2 - 84, 'copies separate', 'start');
  b += T(530, y2 - 22, 'four haploid cells,', 'start', {w: 600, size: 15}) + T(530, y2 - 4, 'all genetically', 'start', {w: 600, size: 15}) + T(530, y2 + 14, 'different', 'start', {w: 600, size: 15}) + N(530, y2 + 38, 'they become gametes:') + N(530, y2 + 54, 'in humans 46 → 23');
  b += N(708, 452 - 4, 'here the diploid number is 4', 'end', {it: true, size: 12});
  const defs = rad(p + 'cy', '#fff3f0', '#f6d2cb', .45, .45, .7);
  return {title: 'Chromosomes in mitosis and meiosis (Extended)',
    caption: 'Before either division each chromosome is copied. In mitosis the two copies separate, so each of the two new cells has the same chromosomes as the parent: diploid and identical. Meiosis is a reduction division: first the pairs separate, then the copies, giving four haploid cells that are genetically different from each other.',
    svg: svg(470, 'Mitosis: a diploid cell with two pairs of chromosomes copies them, the copies separate and two identical diploid cells form. Meiosis: the chromosomes are copied, the pairs separate in the first division and the copies in the second, giving four different haploid cells', defs, b),
    lessons: ['lesson-gis-y11-mitosis-meiosis', 'lesson-t17-detail-genes']};
}

/* ---------- a family pedigree ---------- */
function pedigree() {
  const p = 't17-ped-';
  const S = 34;
  const male = (x, y, aff) => `<rect x="${x - S / 2}" y="${y - S / 2}" width="${S}" height="${S}" rx="3" fill="${aff ? 'url(#' + p + 'af)' : '#fff'}" stroke="#2f4a3a" stroke-width="2"/>`;
  const fem = (x, y, aff) => `<circle cx="${x}" cy="${y}" r="${S / 2}" fill="${aff ? 'url(#' + p + 'af)' : '#fff'}" stroke="#2f4a3a" stroke-width="2"/>`;
  const ln = d => `<path d="${d}" fill="none" stroke="#2f4a3a" stroke-width="2"/>`;
  const g = (x, y, s, c = INK) => T(x, y, s, 'middle', {size: 14, w: 700, fill: c});
  let b = '';
  const Y1 = 60, Y2 = 170, Y3 = 280;
  b += T(24, Y1 + 5, 'I', 'start', {w: 700, fill: NOTE}) + T(24, Y2 + 5, 'II', 'start', {w: 700, fill: NOTE}) + T(24, Y3 + 5, 'III', 'start', {w: 700, fill: NOTE});
  // generation I
  b += male(150, Y1) + fem(270, Y1) + ln(`M${150 + S / 2} ${Y1}H${270 - S / 2}M210 ${Y1}V${Y1 + 56}`) + N(150, Y1 - 26, '1', 'middle') + N(270, Y1 - 26, '2', 'middle');
  // generation II children
  const kids = [[90, 'm', 0], [170, 'f', 1], [250, 'm', 0], [330, 'f', 0]];
  b += ln(`M90 ${Y1 + 56}H330`) + kids.map(([x]) => ln(`M${x} ${Y1 + 56}V${Y2 - S / 2}`)).join('');
  b += kids.map(([x, s, a], i) => (s === 'm' ? male(x, Y2, a) : fem(x, Y2, a)) + N(x - 24, Y2 - 18, String(i + 3), 'middle')).join('');
  // partner of 6 and their children
  b += male(420, Y2) + ln(`M${330 + S / 2} ${Y2}H${420 - S / 2}M375 ${Y2}V${Y2 + 56}M300 ${Y2 + 56}H450M300 ${Y2 + 56}V${Y3 - S / 2}M375 ${Y2 + 56}V${Y3 - S / 2}M450 ${Y2 + 56}V${Y3 - S / 2}`) + N(444, Y2 - 18, '7', 'middle');
  b += fem(300, Y3) + male(375, Y3, 1) + fem(450, Y3) + N(276, Y3 - 18, '8', 'middle') + N(351, Y3 - 18, '9', 'middle') + N(426, Y3 - 18, '10', 'middle');
  // genotypes
  b += g(150, Y1 + 36, 'Nn') + g(270, Y1 + 36, 'Nn') + g(170, Y2 + 36, 'nn', '#a03a2a') + g(330, Y2 + 36, 'Nn') + g(420, Y2 + 36, 'Nn') + g(375, Y3 + 36, 'nn', '#a03a2a');
  b += g(90, Y2 + 36, 'N_', NOTE) + g(250, Y2 + 36, 'N_', NOTE) + g(300, Y3 + 36, 'N_', NOTE) + g(450, Y3 + 36, 'N_', NOTE);
  // key and reasoning
  const kx = 510;
  b += card(kx, 24, 194, 132, '#f7fbf8', '#d9e8de', 12) + T(kx + 16, 48, 'Key', 'start', {w: 700});
  b += male(kx + 32, 72, 0).replace(`width="${S}" height="${S}"`, 'width="20" height="20"').replace(`x="${kx + 32 - S / 2}" y="${72 - S / 2}"`, `x="${kx + 22}" y="62"`) + N(kx + 52, 77, 'unaffected male');
  b += `<circle cx="${kx + 32}" cy="100" r="10" fill="#fff" stroke="#2f4a3a" stroke-width="2"/>` + N(kx + 52, 105, 'unaffected female');
  b += `<rect x="${kx + 22}" y="118" width="20" height="20" rx="2" fill="url(#${p}af)" stroke="#2f4a3a" stroke-width="2"/>` + N(kx + 52, 133, 'affected (shaded)');
  b += card(kx, 168, 194, 172, '#fff8e6', '#ecd59a', 12) + T(kx + 16, 192, 'How to read it', 'start', {w: 700});
  b += ['1 and 2 are unaffected', 'but child 4 is affected,', 'so the allele is recessive (n).', 'Both parents must be Nn:', 'each passed on n.', 'N_ = NN or Nn, not known.'].map((s, i) => N(kx + 16, 214 + i * 19, s)).join('');
  b += pill(250, 352, 'two unaffected parents + affected child = recessive', 420, {size: 14});
  const defs = rad(p + 'af', '#7ea08b', '#3f6a52', .4, .35, .8);
  return {title: 'A pedigree diagram',
    caption: 'In a pedigree diagram squares are males and circles are females; shaded symbols show the condition. When two unaffected parents have an affected child, the condition is caused by a recessive allele, and both parents must be heterozygous. N is the dominant allele and n the recessive allele here.',
    svg: svg(380, 'A family tree over three generations: two unaffected parents have an affected daughter, so the allele is recessive; genotypes Nn and nn are written under each symbol, with a key and the reasoning', defs, b),
    lessons: ['lesson-t17-detail-crosses', 'lesson-gis-y11-genetic-diagrams']};
}

/* ---------- sex determination ---------- */
function sex() {
  const p = 't17-sex-';
  const person = (x, y, c, d) => `<circle cx="${x}" cy="${y - 34}" r="14" fill="${c}" stroke="${d}" stroke-width="1.6"/><path d="M${x - 22} ${y + 26}C${x - 24} ${y - 4} ${x - 14} ${y - 16} ${x} ${y - 16}C${x + 14} ${y - 16} ${x + 24} ${y - 4} ${x + 22} ${y + 26}Z" fill="${c}" stroke="${d}" stroke-width="1.6"/>`;
  let b = H(170, 30, 'Parents');
  b += person(84, 100, 'url(#' + p + 'f)', '#a8445e') + person(256, 100, 'url(#' + p + 'm)', '#3f6fb0') + T(170, 100, '×', 'middle', {size: 24});
  b += T(84, 150, 'XX', 'middle', {w: 700, size: 18}) + N(84, 168, 'mother', 'middle') + T(256, 150, 'XY', 'middle', {w: 700, size: 18}) + N(256, 168, 'father', 'middle');
  // gametes: eggs and sperm
  const egg = (x, y, s) => `<circle cx="${x}" cy="${y}" r="20" fill="url(#${p}e)" stroke="#c99a5a" stroke-width="1.6"/>` + T(x, y + 6, s, 'middle', {w: 700, size: 16});
  const sperm = (x, y, s) => `<path d="M${x + 14} ${y}c8 -6 14 6 22 0s14 6 20 0" fill="none" stroke="#7a9ab8" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="${x}" cy="${y}" rx="16" ry="12" fill="url(#${p}s)" stroke="#5a7fa8" stroke-width="1.6"/>` + T(x, y + 5, s, 'middle', {w: 700, size: 15});
  b += egg(60, 230, 'X') + egg(108, 230, 'X') + sperm(222, 222, 'X') + sperm(222, 262, 'Y');
  b += A(80, 176, 66, 204, LEAD, 1.4, 7) + A(88, 176, 102, 204, LEAD, 1.4, 7) + A(250, 176, 232, 204, LEAD, 1.4, 7);
  b += N(84, 270, 'every egg carries X', 'middle') + N(250, 296, 'half the sperm carry X,', 'middle') + N(250, 312, 'half carry Y', 'middle');
  b += pill(170, 360, 'girl : boy = 1 : 1 (50% each)', 270);
  // Punnett square
  const gx = 448, gy = 96, c = 112;
  const gl = {fill: '#fde9ee', stroke: '#c95f7a'}, bl = {fill: '#e8f0fb', stroke: '#3f6fb0'};
  b += punnett(gx, gy, c, ['X', 'Y'], ['X', 'X'], [[{g: 'XX', ph: 'girl', fill: '#fdf1f4'}, {g: 'XY', ph: 'boy', fill: '#eef4fc'}], [{g: 'XX', ph: 'girl', fill: '#fdf1f4'}, {g: 'XY', ph: 'boy', fill: '#eef4fc'}]]);
  b += N(gx + c, gy - 56, 'sperm (from the father)', 'middle') + `<text transform="translate(${gx - 58} ${gy + c}) rotate(-90)" text-anchor="middle" font-size="13" font-weight="400" style="fill:${NOTE}">eggs (from the mother)</text>`;
  b += N(gx + c, gy + 2 * c + 26, 'the sperm decides the sex', 'middle', {fill: INK, w: 600});
  const defs = rad(p + 'f', '#fbe1e8', '#eeb3c3') + rad(p + 'm', '#e3edfa', '#b3cbec') + rad(p + 'e', '#fff8ea', '#f6dfb2') + rad(p + 's', '#e6eefa', '#b9cde6');
  return {title: 'Inheriting sex: XX and XY',
    caption: 'Females have two X chromosomes (XX) and males have an X and a Y (XY). Every egg carries an X; half the sperm carry an X and half a Y. So the sperm decides the sex, and each pregnancy has an equal chance of being a boy or a girl.',
    svg: svg(392, 'A mother XX and father XY; every egg carries X, sperm carry X or Y; a Punnett square gives XX, XY, XX, XY: girls and boys in a 1 to 1 ratio', defs, b),
    lessons: ['lesson-t17', 'lesson-t17-detail-genes', 'lesson-t17-detail-crosses', 'lesson-gis-y11-genetic-diagrams']};
}

/* ---------- codominance: ABO blood groups (Extended) ---------- */
function bloodGroups() {
  const p = 't17-abo-';
  const IA = sup('I', 'A'), IB = sup('I', 'B'), IO = sup('I', 'o');
  let b = H(170, 30, 'Parents');
  b += T(84, 72, IA + IO, 'middle', {w: 700, size: 19, raw: true}) + N(84, 92, 'group A', 'middle') + T(170, 76, '×', 'middle', {size: 24}) + T(256, 72, IB + IO, 'middle', {w: 700, size: 19, raw: true}) + N(256, 92, 'group B', 'middle');
  b += N(170, 138, 'gametes', 'middle', {fill: INK, w: 600}) + gam(60, 134, IA) + gam(108, 134, IO) + gam(232, 134, IB) + gam(280, 134, IO);
  b += A(78, 100, 66, 112, LEAD, 1.4, 7) + A(90, 100, 102, 112, LEAD, 1.4, 7) + A(250, 100, 238, 112, LEAD, 1.4, 7) + A(262, 100, 274, 112, LEAD, 1.4, 7);
  // genotype → blood group table
  const rows = [[IA + IA + ' or ' + IA + IO, 'A'], [IB + IB + ' or ' + IB + IO, 'B'], [IA + IB, 'AB'], [IO + IO, 'O']];
  b += card(16, 176, 308, 36 + rows.length * 28, '#f7fbf8', '#d9e8de', 12) + T(32, 198, 'genotype', 'start', {size: 13, w: 700, fill: NOTE}) + T(256, 198, 'group', 'start', {size: 13, w: 700, fill: NOTE});
  rows.forEach(([g, ph], i) => { b += T(32, 226 + i * 28, g, 'start', {size: 16, w: 600, raw: true}) + T(256, 226 + i * 28, ph, 'start', {size: 16, w: 700, fill: ACC}); });
  b += N(170, 340, sup('I', 'A') + ' and ' + sup('I', 'B') + ' are codominant;', 'middle', {raw: true, fill: INK, w: 600}) + N(170, 358, 'both are dominant to ' + IO, 'middle', {raw: true, fill: INK, w: 600});
  // Punnett square
  const gx = 448, gy = 96, c = 112;
  const col = {A: '#fdf1e6', B: '#eaf3fb', AB: '#f3ecfb', O: '#f2f6f3'};
  b += punnett(gx, gy, c, [IB, IO], [IA, IO], [[{g: IA + IB, ph: 'group AB', fill: col.AB, phc: '#6a3fa0'}, {g: IA + IO, ph: 'group A', fill: col.A, phc: '#a0602a'}], [{g: IB + IO, ph: 'group B', fill: col.B, phc: '#2f5f9e'}, {g: IO + IO, ph: 'group O', fill: col.O, phc: '#3f6a52'}]]);
  b += N(gx + c, gy - 56, 'from the group B parent', 'middle') + `<text transform="translate(${gx - 58} ${gy + c}) rotate(-90)" text-anchor="middle" font-size="13" font-weight="400" style="fill:${NOTE}">from the group A parent</text>`;
  b += pill(gx + c, gy + 2 * c + 40, 'A : B : AB : O = 1 : 1 : 1 : 1', 280);
  const defs = '';
  return {title: 'Codominance: ABO blood groups (Extended)',
    caption: 'In codominance both alleles in a heterozygote affect the phenotype. Alleles Iᴬ and Iᴮ are codominant, so IᴬIᴮ gives group AB; both are dominant to Iᵒ. Parents IᴬIᵒ (group A) and IᴮIᵒ (group B) can have children of all four blood groups.',
    svg: svg(392, 'A cross between a group A parent with alleles I A and I o and a group B parent with I B and I o; the Punnett square gives groups AB, A, B and O, one of each; a table of genotypes for each blood group', defs, b),
    lessons: ['lesson-gis-y11-codominance', 'lesson-t17-detail-extended-genetics']};
}

/* ---------- sex linkage: red-green colour blindness (Extended) ---------- */
function sexLinked() {
  const p = 't17-sl-';
  const XN = sup('X', 'N'), Xn = sup('X', 'n');
  let b = H(170, 30, 'Parents');
  b += T(84, 72, XN + Xn, 'middle', {w: 700, size: 19, raw: true}) + N(84, 92, 'carrier mother', 'middle') + N(84, 108, 'normal vision', 'middle') + T(170, 76, '×', 'middle', {size: 24}) + T(256, 72, XN + 'Y', 'middle', {w: 700, size: 19, raw: true}) + N(256, 92, 'father', 'middle') + N(256, 108, 'normal vision', 'middle');
  b += N(170, 156, 'gametes', 'middle', {fill: INK, w: 600}) + gam(60, 152, XN) + gam(108, 152, Xn) + gam(232, 152, XN) + gam(280, 152, 'Y');
  b += A(78, 116, 66, 130, LEAD, 1.4, 7) + A(90, 116, 102, 130, LEAD, 1.4, 7) + A(250, 116, 238, 130, LEAD, 1.4, 7) + A(262, 116, 274, 130, LEAD, 1.4, 7);
  b += card(16, 196, 308, 132, '#f7fbf8', '#d9e8de', 12);
  b += T(32, 222, 'N = normal colour vision', 'start', {size: 14.5}) + T(32, 246, 'n = red-green colour blind', 'start', {size: 14.5}) + N(32, 272, 'The gene is on the X chromosome.') + N(32, 290, 'A male has one X, so one n allele') + N(32, 308, 'makes him colour blind.');
  b += N(170, 356, 'more common in males', 'middle', {fill: INK, w: 600});
  const gx = 448, gy = 96, c = 112;
  b += punnett(gx, gy, c, [XN, 'Y'], [XN, Xn], [[{g: XN + XN, ph: 'normal girl', fill: '#fbfaf6'}, {g: XN + 'Y', ph: 'normal boy', fill: '#fbfaf6'}], [{g: XN + Xn, ph: 'carrier girl', fill: '#fff6dc', phc: '#a0782a'}, {g: Xn + 'Y', ph: 'colour-blind boy', fill: '#fde8e4', phc: '#a03a2a'}]]);
  b += N(gx + c, gy - 56, 'from the father', 'middle') + `<text transform="translate(${gx - 58} ${gy + c}) rotate(-90)" text-anchor="middle" font-size="13" font-weight="400" style="fill:${NOTE}">from the mother</text>`;
  b += pill(gx + c, gy + 2 * c + 40, '1 in 4 chance of a colour-blind son', 290);
  return {title: 'Sex linkage: colour blindness (Extended)',
    caption: 'A sex-linked characteristic is controlled by a gene on a sex chromosome. The allele for red-green colour blindness (n) is recessive and on the X chromosome. A carrier mother XᴺXⁿ and a father XᴺY have a 1 in 4 chance of a colour-blind son; daughters may be carriers.',
    svg: svg(392, 'A carrier mother X N X n crossed with a normal father X N Y; the Punnett square gives a normal girl, a normal boy, a carrier girl and a colour-blind boy', '', b),
    lessons: ['lesson-gis-y11-codominance', 'lesson-t17-detail-extended-genetics']};
}

/* ---------- a test cross (Extended) ---------- */
function testCross() {
  const p = 't17-tc-';
  const mouse = (x, y, s, c, d) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-22 4C-34 8 -42 2 -46 -8" fill="none" stroke="${d}" stroke-width="2.2" stroke-linecap="round"/><ellipse cx="0" cy="0" rx="24" ry="14" fill="${c}" stroke="${d}" stroke-width="1.6"/><circle cx="20" cy="-6" r="10" fill="${c}" stroke="${d}" stroke-width="1.6"/><circle cx="16" cy="-16" r="6.5" fill="${c}" stroke="${d}" stroke-width="1.4"/><circle cx="16" cy="-16" r="3.4" fill="#f2b8c6"/><circle cx="24" cy="-8" r="1.8" fill="${c === '#fbf8f1' ? '#1b2a22' : '#e8e8e8'}"/><circle cx="30" cy="-4" r="2" fill="#e88aa0"/><path d="M-12 13v5M10 13v5" stroke="${d}" stroke-width="2" stroke-linecap="round"/></g>`;
  const black = (x, y, s = 1) => mouse(x, y, s, 'url(#' + p + 'bk)', '#111'), white = (x, y, s = 1) => mouse(x, y, s, '#fbf8f1', '#9a9488');
  let b = '';
  b += black(250, 66) + T(250, 106, 'B?', 'middle', {w: 700, size: 18}) + N(250, 124, 'black: BB or Bb?', 'middle');
  b += T(360, 72, '×', 'middle', {size: 26});
  b += white(470, 66) + T(470, 106, 'bb', 'middle', {w: 700, size: 18}) + N(470, 124, 'white: homozygous recessive', 'middle');
  b += card(70, 140, 580, 30, '#fff', '#fff', 6) + N(360, 156, 'B = black (dominant), b = white (recessive): the bb parent can only give b', 'middle', {fill: INK});
  b += `<line x1="360" y1="184" x2="360" y2="430" stroke="#e3ece6" stroke-width="1.2"/>`;
  // if BB
  b += H(180, 200, 'If the black mouse is BB');
  const sq = (gx, gy, top, left, kids) => { const c = 64; let s = top.map((t, i) => gam(gx + c * (i + .5), gy - 22, t, {r: 15, size: 14})).join('') + left.map((t, i) => gam(gx - 22, gy + c * (i + .5), t, {r: 15, size: 14})).join(''); kids.forEach((k, i) => { const x = gx + (i % 2) * c, y = gy + Math.floor(i / 2) * c; s += `<rect x="${x}" y="${y}" width="${c}" height="${c}" fill="${k === 'Bb' ? '#efe9e2' : '#fbfaf6'}" stroke="#b9c9bf" stroke-width="1.4"/>` + T(x + c / 2, y + c / 2 + 6, k, 'middle', {w: 700, size: 16}); }); return s + `<rect x="${gx}" y="${gy}" width="${2 * c}" height="${2 * c}" fill="none" stroke="#6f8a7c" stroke-width="2"/>`; };
  b += sq(116, 248, ['B', 'B'], ['b', 'b'], ['Bb', 'Bb', 'Bb', 'Bb']);
  b += black(290, 290, .7) + black(290, 330, .7) + T(180, 404, 'all black', 'middle', {w: 700, fill: ACC});
  b += H(540, 200, 'If the black mouse is Bb');
  b += sq(476, 248, ['B', 'b'], ['b', 'b'], ['Bb', 'bb', 'Bb', 'bb']);
  b += black(650, 290, .7) + white(650, 330, .7) + T(540, 404, '1 black : 1 white', 'middle', {w: 700, fill: ACC});
  b += N(180, 424, 'all offspring black: probably BB', 'middle') + N(540, 424, 'any white offspring: it must be Bb', 'middle');
  const defs = rad(p + 'bk', '#555', '#151515', .4, .3, .8);
  return {title: 'A test cross (Extended)',
    caption: 'A test cross finds the genotype of an organism showing the dominant phenotype. Breed it with a homozygous recessive. If any offspring show the recessive phenotype, the parent must be heterozygous; if all show the dominant phenotype, it is probably homozygous dominant.',
    svg: svg(440, 'A black mouse of unknown genotype crossed with a white mouse bb; if it is BB all offspring are black, if it is Bb half are black and half white', defs, b),
    lessons: ['lesson-gis-y11-genetic-diagrams', 'lesson-t17-detail-extended-genetics', 'lesson-t17-detail-crosses']};
}

export const ART = {
  't17-protein': protein(),
  't17-division': division(),
  't17-pedigree': pedigree(),
  't17-sex': sex(),
  't17-blood-groups': bloodGroups(),
  't17-sex-linked': sexLinked(),
  't17-test-cross': testCross(),
};
