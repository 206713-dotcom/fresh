// Fresh Biology · drawn diagrams for topic 21, Biotechnology and genetic modification (Cambridge IGCSE Biology 0610).
// Built with the kit in kit.js, in the look of Coordinated Science's redrawn biology diagrams.
import {T, N, H, L, A, AQ, BA, pill, rad, lin, svg, rng, f, INK, LEAD, NOTE, ACC} from './kit.js?v=2';

const card = (x, y, w, h, fill = '#f4faf5', stroke = '#cfe5d6', r = 14) => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="1.2"/>`;
const num = (x, y, n) => `<circle cx="${x}" cy="${y}" r="11" fill="${ACC}"/>` + T(x, y + 5, String(n), 'middle', {size: 13, w: 700, fill: '#fff'});

/* ---------- an industrial fermenter (Extended) ---------- */
function fermenter() {
  const p = 't21-ferm-';
  const cx = 330, top = 96, bot = 380, R = 92, J = 16;
  let b = '';
  // water jacket (outer) and vessel (inner)
  b += `<path d="M${cx - R - J} ${top}V${bot - 30}Q${cx - R - J} ${bot + J} ${cx} ${bot + J}Q${cx + R + J} ${bot + J} ${cx + R + J} ${bot - 30}V${top}Z" fill="url(#${p}jk)" stroke="#5f8aa6" stroke-width="2"/>`;
  b += `<path d="M${cx - R} ${top}V${bot - 30}Q${cx - R} ${bot} ${cx} ${bot}Q${cx + R} ${bot} ${cx + R} ${bot - 30}V${top}Z" fill="url(#${p}cu)" stroke="#6f7a82" stroke-width="2"/>`;
  b += `<path d="M${cx - R} ${top + 40}H${cx + R}" stroke="#c9b77a" stroke-width="1.4" stroke-dasharray="4 3"/>`;
  // lid
  b += `<path d="M${cx - R - J - 6} ${top}H${cx + R + J + 6}V${top - 12}Q${cx} ${top - 40} ${cx - R - J - 6} ${top - 12}Z" fill="#cfd6db" stroke="#6f7a82" stroke-width="1.8"/>`;
  // motor and stirrer
  b += `<rect x="${cx - 24}" y="${top - 70}" width="48" height="34" rx="6" fill="url(#${p}mo)" stroke="#4a545b" stroke-width="1.6"/>` + T(cx, top - 48, 'M', 'middle', {size: 14, w: 700, fill: '#fff'});
  b += `<path d="M${cx} ${top - 36}V${bot - 26}" stroke="#4a545b" stroke-width="5"/>`;
  b += [top + 110, bot - 60].map(y => `<rect x="${cx - 52}" y="${y - 6}" width="104" height="12" rx="3" fill="#9aa4ab" stroke="#4a545b" stroke-width="1.4"/>`).join('');
  // microorganisms in the culture
  const r = rng(21);
  b += Array.from({length: 46}, () => { const x = cx - R + 10 + r() * (2 * R - 20), y = top + 48 + r() * (bot - top - 80); return Math.abs(x - cx) < 8 ? '' : `<ellipse cx="${f(x)}" cy="${f(y)}" rx="3.4" ry="2.2" fill="#b4891a" opacity=".55" transform="rotate(${f(r() * 180)} ${f(x)} ${f(y)})"/>`; }).join('');
  // sterile air in through a sparger at the bottom, bubbles rising
  b += `<path d="M40 ${bot - 20}H${cx - 60}" stroke="#5f8aa6" stroke-width="6"/><path d="M${cx - 60} ${bot - 20}H${cx + 50}" stroke="#5f8aa6" stroke-width="4"/>`;
  b += Array.from({length: 18}, (_, i) => { const x = cx - 54 + (i % 9) * 12 + r() * 4, y = bot - 34 - Math.floor(i / 9) * 70 - r() * 50; return `<circle cx="${f(x)}" cy="${f(y)}" r="${f(2.6 + r() * 1.8)}" fill="#fff" stroke="#9cc3e0" stroke-width="1"/>`; }).join('');
  b += A(46, bot - 34, 92, bot - 34, '#3f6fb0', 2, 8);
  // nutrients in, waste gases out, product out
  b += `<path d="M${cx - 60} ${top - 18}V${top - 52}H${cx - 160}" fill="none" stroke="#8a9aa4" stroke-width="6"/>` + A(cx - 150, top - 64, cx - 110, top - 64, '#2f8f4e', 2, 8);
  b += `<path d="M${cx + 60} ${top - 18}V${top - 52}H${cx + 160}" fill="none" stroke="#8a9aa4" stroke-width="6"/>` + A(cx + 110, top - 64, cx + 150, top - 64, '#8a9aa4', 2, 8);
  b += `<path d="M${cx} ${bot + J}V${bot + 40}H${cx + 150}" fill="none" stroke="#8a9aa4" stroke-width="6"/><rect x="${cx + 60}" y="${bot + 32}" width="14" height="16" rx="3" fill="#cf8a3a" stroke="#7a4a1a"/>` + A(cx + 120, bot + 54, cx + 160, bot + 54, '#cf8a3a', 2, 8);
  // water jacket pipes
  b += `<path d="M${cx + R + J} ${bot - 50}H${cx + 160}" stroke="#5f8aa6" stroke-width="6"/><path d="M${cx + R + J} ${top + 20}H${cx + 160}" stroke="#5f8aa6" stroke-width="6"/>`;
  b += A(cx + 170, bot - 62, cx + 130, bot - 62, '#3f6fb0', 2, 8) + A(cx + 130, top + 8, cx + 170, top + 8, '#c0603a', 2, 8);
  // probes
  b += `<path d="M${cx - R - J - 30} ${top + 70}H${cx - 50}" stroke="#4a545b" stroke-width="4"/><circle cx="${cx - 50}" cy="${top + 70}" r="5" fill="#c0392b"/><path d="M${cx - R - J - 30} ${top + 150}H${cx - 44}" stroke="#4a545b" stroke-width="4"/><circle cx="${cx - 44}" cy="${top + 150}" r="5" fill="#3f6fb0"/>`;
  // labels left
  b += T(cx - 172, top - 58, 'nutrients in', 'end', {w: 600}) + N(cx - 172, top - 42, 'e.g. glucose', 'end');
  b += L(170, top + 46, 'end', cx - R - J - 30, top + 70, 'pH probe') + N(170, top + 62, 'keeps the optimum pH', 'end');
  b += L(170, top + 126, 'end', cx - R - J - 30, top + 150, 'temperature probe') + N(170, top + 142, 'monitors the culture', 'end');
  b += T(40, bot - 44, 'sterile air in', 'start', {w: 600}) + N(40, bot - 2, 'oxygen for aerobic', 'start') + N(40, bot + 14, 'respiration', 'start');
  b += L(160, bot + 54, 'end', cx - 30, bot - 76, 'microorganisms', {via: [210, bot + 54]}) + N(160, bot + 70, 'bacteria or fungi', 'end');
  // labels right
  b += T(cx + 172, top - 58, 'waste gases out', 'start', {w: 600});
  b += L(cx + 190, top + 50, 'start', cx + 40, top + 110, 'stirrer (paddles)', {via: [cx + 150, top + 50]}) + N(cx + 190, top + 66, 'spreads heat, oxygen', 'start') + N(cx + 190, top + 82, 'and nutrients evenly', 'start');
  b += L(cx + 190, top + 140, 'start', cx + R + 8, top + 150, 'water jacket') + N(cx + 190, top + 156, 'cold water removes heat', 'start') + N(cx + 190, top + 172, 'from respiration: keeps', 'start') + N(cx + 190, top + 188, 'the optimum temperature', 'start');
  b += T(cx + 176, top + 13, 'warm water out', 'start', {size: 13, w: 600}) + T(cx + 176, bot - 57, 'cold water in', 'start', {size: 13, w: 600});
  b += T(cx + 166, bot + 59, 'product out', 'start', {w: 600}) + N(cx + 166, bot + 75, 'then purified', 'start');
  b += L(cx + 34, top - 76, 'start', cx + 24, top - 62, 'motor');
  const defs = lin(p + 'jk', '#cfe6f6', '#9cc3e0', false) + lin(p + 'cu', '#fbf4dc', '#efe0b2') + lin(p + 'mo', '#7a858c', '#4a545b');
  return {title: 'An industrial fermenter (Extended)',
    caption: 'In a fermenter, bacteria or fungi grow in controlled conditions to make products such as insulin, penicillin and mycoprotein. Sterile air gives oxygen for aerobic respiration, nutrients such as glucose give energy, a stirrer mixes everything evenly, a water jacket removes heat to keep the optimum temperature, and probes monitor pH and temperature. The product is drained off and purified.',
    svg: svg(474, 'A fermenter: a motor turns a stirrer with paddles in a culture of microorganisms; sterile air bubbles in at the bottom; nutrients go in and waste gases out at the top; a water jacket with cold water in and warm water out; pH and temperature probes; the product is drained out', defs, b),
    lessons: ['lesson-gis-y10-fermenters', 'lesson-t21-detail-industrial'], replaces: ['fermenter']};
}

/* ---------- genetic modification: human insulin from bacteria (Extended) ---------- */
function insulin() {
  const p = 't21-gm-';
  const HU = '#d0508a', BA2 = '#3f6fb0';
  // a length of double-stranded DNA from x1 to x2, with an optional gene region and sticky ends
  const dna = (x1, x2, y, c, gene) => { let s = `<rect x="${x1}" y="${y - 7}" width="${x2 - x1}" height="5" rx="2" fill="${c}"/><rect x="${x1}" y="${y + 2}" width="${x2 - x1}" height="5" rx="2" fill="${c}" opacity=".75"/>`; for (let x = x1 + 4; x < x2 - 2; x += 7) s += `<line x1="${x}" y1="${y - 2}" x2="${x}" y2="${y + 2}" stroke="${c}" stroke-width="1.4" opacity=".6"/>`; if (gene) s += `<rect x="${gene[0]}" y="${y - 10}" width="${gene[1] - gene[0]}" height="20" rx="4" fill="#fff3c4" fill-opacity=".55" stroke="#e0b84a" stroke-width="1.4"/>`; return s; };
  // the gene with staggered (sticky) ends
  const geneP = (x, y, w) => `<path d="M${x} ${y - 7}h${w}v5h-${w}Z" fill="${HU}"/><path d="M${x + 8} ${y + 2}h${w}v5h-${w}Z" fill="${HU}" opacity=".75"/>` + Array.from({length: Math.floor(w / 7)}, (_, i) => `<line x1="${x + 10 + i * 7}" y1="${y - 2}" x2="${x + 10 + i * 7}" y2="${y + 2}" stroke="${HU}" stroke-width="1.4" opacity=".6"/>`).join('');
  const scis = (x, y) => `<g transform="translate(${x} ${y}) rotate(90)"><circle cx="-10" cy="-5" r="4" fill="none" stroke="#4a545b" stroke-width="1.8"/><circle cx="-10" cy="5" r="4" fill="none" stroke="#4a545b" stroke-width="1.8"/><path d="M-6 -3L10 4M-6 3L10 -4" stroke="#4a545b" stroke-width="1.8" stroke-linecap="round"/></g>`;
  const bact = (x, y, rx, ry, inner) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#${p}bc)" stroke="#3f7a5a" stroke-width="1.8"/>` + inner;
  let b = '';
  // 1 human gene cut out
  b += num(28, 34, 1) + T(46, 39, 'Cut the human insulin gene out', 'start', {w: 700, size: 14.5});
  b += dna(30, 300, 84, HU, [118, 210]) + scis(118, 64) + scis(210, 64) + N(164, 112, 'insulin gene', 'middle', {fill: INK, w: 600}) + N(40, 112, 'human DNA', 'start');
  b += A(164, 124, 164, 146, LEAD, 2, 8) + geneP(124, 162, 74) + N(164, 188, 'sticky ends', 'middle');
  // 2 plasmid cut open
  b += num(376, 34, 2) + T(394, 39, 'Cut a plasmid open', 'start', {w: 700, size: 14.5});
  b += bact(470, 110, 74, 46, `<path d="M440 98c10 -18 30 -10 26 6s20 22 6 30" fill="none" stroke="#2f5f9e" stroke-width="2" opacity=".6"/><circle cx="500" cy="104" r="16" fill="none" stroke="${BA2}" stroke-width="4"/>`);
  b += L(470, 180, 'middle', 500, 120, 'plasmid', {note: ''}) + N(470, 196, 'small ring of DNA', 'middle') + L(406, 168, 'end', 442, 114, 'bacterial', {via: [418, 168]}) + N(406, 184, 'chromosome', 'end');
  b += A(552, 110, 590, 110, LEAD, 2, 8);
  b += `<path d="M640 90A26 26 0 1 0 662 118" fill="none" stroke="${BA2}" stroke-width="4"/>` + scis(660, 88) + N(640, 160, 'same restriction', 'middle') + N(640, 176, 'enzyme: matching', 'middle') + N(640, 192, 'sticky ends', 'middle');
  b += T(234, 62, 'restriction enzyme', 'start', {size: 13, w: 700, fill: '#4a545b'});
  // 3 ligase joins → recombinant plasmid
  b += `<line x1="16" y1="214" x2="704" y2="214" stroke="#e3ece6"/>`;
  b += num(28, 242, 3) + T(46, 247, 'DNA ligase joins them; into a bacterium', 'start', {w: 700, size: 14.5});
  b += `<circle cx="120" cy="312" r="40" fill="none" stroke="${BA2}" stroke-width="5"/><path d="M146 282A40 40 0 0 1 158 320" fill="none" stroke="${HU}" stroke-width="7"/>`;
  b += N(120, 372, 'recombinant plasmid', 'middle', {fill: INK, w: 600});
  // 4 back into bacteria
  b += A(176, 312, 222, 312, LEAD, 2, 8);
  b += num(258, 242 + 0, 4) .replace('cx="258"', 'cx="380"').replace('x="258"', 'x="380"');
  b += bact(300, 312, 64, 38, `<circle cx="318" cy="306" r="13" fill="none" stroke="${BA2}" stroke-width="3"/><path d="M327 297A13 13 0 0 1 331 309" fill="none" stroke="${HU}" stroke-width="4"/>`);
  b += N(300, 372, 'put back into a bacterium', 'middle', {fill: INK, w: 600});
  // 5 bacteria multiply and make insulin
  b += A(372, 312, 418, 312, LEAD, 2, 8);
  const small = (x, y) => bact(x, y, 22, 13, `<circle cx="${x + 6}" cy="${y - 2}" r="5" fill="none" stroke="${BA2}" stroke-width="2"/><path d="M${x + 9} ${y - 6}a5 5 0 0 1 2 5" fill="none" stroke="${HU}" stroke-width="2.4"/>`);
  b += [[452, 286], [500, 280], [548, 290], [462, 324], [512, 318], [560, 330], [486, 354], [538, 358]].map(([x, y]) => small(x, y)).join('');
  b += A(590, 318, 616, 318, LEAD, 2, 8);
  b += [[640, 296], [662, 312], [646, 330], [672, 290], [676, 336]].map(([x, y]) => `<path d="M${x - 6} ${y}l4 -6l6 2l2 6l-5 4Z" fill="#e6a2c4" stroke="#a0466e" stroke-width="1"/>`).join('');
  b += N(510, 392, 'they multiply in a fermenter,', 'middle', {fill: INK, w: 600}) + N(510, 408, 'copying the plasmid', 'middle') + N(660, 372, 'insulin', 'middle', {fill: INK, w: 600}) + N(660, 388, 'collected and', 'middle') + N(660, 404, 'purified', 'middle');
  b += T(398, 247, '', 'start') + T(394, 247, 'Bacteria make human insulin', 'start', {w: 700, size: 14.5});
  const defs = rad(p + 'bc', '#e4f5ea', '#b8dcc6', .45, .4, .8);
  return {title: 'Making human insulin with bacteria (Extended)',
    caption: 'A restriction enzyme cuts the human insulin gene out of its DNA, leaving sticky ends. The same restriction enzyme cuts a bacterial plasmid open, giving matching sticky ends. DNA ligase joins the gene into the plasmid to make a recombinant plasmid, which is put into a bacterium. The bacteria multiply, copying the plasmid, and make human insulin, which is collected and purified.',
    svg: svg(420, 'Genetic modification: a restriction enzyme cuts the insulin gene out of human DNA and cuts open a bacterial plasmid; DNA ligase joins them into a recombinant plasmid; this goes into a bacterium, which multiplies and makes human insulin', defs, b),
    lessons: ['lesson-gis-y10-genetic-modification', 'lesson-t21-detail-gm', 'lesson-t21-detail-biotechnology', 'lesson-t21']};
}

/* ---------- useful enzymes ---------- */
function enzymes() {
  const p = 't21-enz-';
  let b = '';
  const W = 224, Y0 = 20, Hc = 312;
  const xs = [16, 248, 480];
  // pectinase
  b += card(xs[0], Y0, W, Hc, '#fbf7ee', '#ecd9b0');
  b += T(xs[0] + 16, Y0 + 28, 'Pectinase', 'start', {w: 700, size: 16}) + N(xs[0] + 16, Y0 + 46, 'making fruit juice');
  const ax = xs[0] + 70, ay = Y0 + 110;
  b += `<path d="M${ax} ${ay - 30}C${ax - 40} ${ay - 40} ${ax - 44} ${ay + 20} ${ax} ${ay + 30}C${ax + 44} ${ay + 20} ${ax + 40} ${ay - 40} ${ax} ${ay - 30}Z" fill="url(#${p}ap)" stroke="#9a3a2a" stroke-width="1.6"/><path d="M${ax} ${ay - 30}q2 -12 8 -16" stroke="#6a4a2a" stroke-width="2.4" fill="none"/>`;
  b += A(ax + 50, ay, ax + 80, ay, LEAD, 2, 8);
  b += `<path d="M${ax + 92} ${ay - 34}h40l-6 66h-28Z" fill="url(#${p}ju)" stroke="#9a8a5a" stroke-width="1.6"/>`;
  b += N(xs[0] + 16, Y0 + 176, 'breaks down pectin in', 'start', {fill: INK}) + N(xs[0] + 16, Y0 + 194, 'fruit cell walls, so', 'start', {fill: INK}) + N(xs[0] + 16, Y0 + 212, 'more juice is released', 'start', {fill: INK}) + N(xs[0] + 16, Y0 + 230, 'and the juice is clearer', 'start', {fill: INK});
  // washing powder
  b += card(xs[1], Y0, W, Hc, '#f2f7fc', '#c9dbee');
  b += T(xs[1] + 16, Y0 + 28, 'Biological washing', 'start', {w: 700, size: 16}) + T(xs[1] + 16, Y0 + 48, 'powder', 'start', {w: 700, size: 16});
  const sx = xs[1] + 112, sy = Y0 + 112;
  b += `<path d="M${sx - 60} ${sy - 36}h120v76h-120Z" fill="#fff" stroke="#9cb6c6" stroke-width="1.6" rx="6"/><path d="M${sx - 60} ${sy - 36}l-12 18l12 6M${sx + 60} ${sy - 36}l12 18l-12 6" fill="#fff" stroke="#9cb6c6" stroke-width="1.6"/>`;
  b += `<ellipse cx="${sx - 22}" cy="${sy}" rx="20" ry="13" fill="#c96a4a" opacity=".6"/><ellipse cx="${sx + 24}" cy="${sy + 12}" rx="17" ry="11" fill="#e8c44a" opacity=".6"/>`;
  b += T(sx - 22, sy + 34, 'protein', 'middle', {size: 11.5, w: 600, fill: '#8a3a2a'}) + T(sx + 24, sy - 8, 'fat', 'middle', {size: 11.5, w: 600, fill: '#8a6a1a'});
  b += N(xs[1] + 16, Y0 + 176, 'proteases and lipases', 'start', {fill: INK, w: 600}) + N(xs[1] + 16, Y0 + 194, 'digest protein and fat', 'start', {fill: INK}) + N(xs[1] + 16, Y0 + 212, 'stains into small soluble', 'start', {fill: INK}) + N(xs[1] + 16, Y0 + 230, 'molecules that wash away', 'start', {fill: INK});
  b += N(xs[1] + 16, Y0 + 256, 'works at low temperatures,', 'start') + N(xs[1] + 16, Y0 + 274, 'saving energy; very hot', 'start') + N(xs[1] + 16, Y0 + 292, 'washes denature it', 'start');
  // lactase
  b += card(xs[2], Y0, W, Hc, '#f4faf5', '#cfe5d6');
  b += T(xs[2] + 16, Y0 + 28, 'Lactase', 'start', {w: 700, size: 16}) + N(xs[2] + 16, Y0 + 46, 'lactose-free milk (Extended)', 'start', {fill: ACC, w: 600});
  const lx = xs[2] + 30, ly = Y0 + 96;
  b += `<path d="M${lx} ${ly}h10M${lx + 30} ${ly}h10" stroke="#5b7568" stroke-width="2"/><polygon points="${lx + 10},${ly} ${lx + 20},${ly - 9} ${lx + 30},${ly}" fill="none"/>`;
  b += `<rect x="${lx}" y="${ly - 12}" width="28" height="24" rx="6" fill="#f2c46a" stroke="#a47a1a"/><rect x="${lx + 34}" y="${ly - 12}" width="28" height="24" rx="12" fill="#8fd0e0" stroke="#3a7a8a"/>` + T(lx + 74, ly + 5, 'lactose', 'start', {size: 13, w: 600});
  b += A(lx + 30, ly + 22, lx + 30, ly + 50, LEAD, 2, 8) + T(lx + 44, ly + 40, 'lactase', 'start', {size: 13, w: 700, fill: ACC});
  b += `<rect x="${lx - 4}" y="${ly + 60}" width="28" height="24" rx="6" fill="#f2c46a" stroke="#a47a1a"/><rect x="${lx + 66}" y="${ly + 60}" width="28" height="24" rx="12" fill="#8fd0e0" stroke="#3a7a8a"/>` + N(lx + 10, ly + 100, 'glucose', 'middle', {fill: INK, w: 600}) + N(lx + 80, ly + 100, 'galactose', 'middle', {fill: INK, w: 600});
  b += N(xs[2] + 16, Y0 + 230, 'milk treated with lactase', 'start', {fill: INK}) + N(xs[2] + 16, Y0 + 248, 'is lactose-free: suitable', 'start', {fill: INK}) + N(xs[2] + 16, Y0 + 266, 'for people who are', 'start', {fill: INK}) + N(xs[2] + 16, Y0 + 284, 'lactose intolerant', 'start', {fill: INK});
  b += pill(360, 364, 'enzymes are proteins: each works best at its optimum temperature and pH', 600, {size: 14});
  const defs = rad(p + 'ap', '#f08a6a', '#c0392b') + lin(p + 'ju', '#fff1c4', '#f2c46a');
  return {title: 'Enzymes in biotechnology',
    caption: 'Pectinase breaks down pectin in fruit cell walls, so more juice is released and it is clearer. Biological washing powders contain proteases and lipases that digest protein and fat stains into small soluble molecules; they work at lower temperatures, saving energy. Extended: lactase breaks lactose into glucose and galactose to make lactose-free milk.',
    svg: svg(388, 'Three uses of enzymes: pectinase releasing juice from fruit, proteases and lipases in washing powder digesting protein and fat stains on a shirt, and lactase breaking lactose into glucose and galactose', defs, b),
    lessons: ['lesson-gis-y10-biotech-intro', 'lesson-t21-detail-biotechnology', 'lesson-t21']};
}

/* ---------- yeast: bread and biofuel ---------- */
function yeast() {
  const p = 't21-yeast-';
  let b = '';
  b += pill(360, 34, 'yeast respires anaerobically:  glucose → ethanol + carbon dioxide', 560, {size: 14.5});
  // yeast cells
  const cell = (x, y, r) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * .82}" fill="url(#${p}y)" stroke="#a47a2a" stroke-width="1.3"/><circle cx="${x + r * .2}" cy="${y - r * .1}" r="${r * .28}" fill="#d9b06a"/>`;
  b += cell(352, 84, 14) + cell(372, 92, 9) + N(392, 92, 'yeast cells', 'start');
  // bread
  b += card(16, 116, 340, 290, '#fbf6ee', '#ecd9b0') + H(186, 142, 'Bread');
  b += `<path d="M60 236C60 196 110 186 130 186C150 186 196 196 196 236Z" fill="url(#${p}dough)" stroke="#c9a46a" stroke-width="1.6"/>` + N(128, 256, 'dough', 'middle');
  b += A(208, 222, 236, 222, LEAD, 2, 8);
  b += `<path d="M246 236C246 170 290 160 300 160C312 160 346 170 346 236Z" fill="url(#${p}dough)" stroke="#c9a46a" stroke-width="1.6"/>`;
  const r = rng(40);
  b += Array.from({length: 16}, () => `<circle cx="${f(262 + r() * 70)}" cy="${f(186 + r() * 44)}" r="${f(2 + r() * 3)}" fill="#fff" stroke="#e0c48a" stroke-width="1"/>`).join('');
  b += N(296, 256, 'risen dough', 'middle');
  b += N(32, 290, 'Yeast respires in the warm dough.', 'start', {fill: INK, w: 600}) + N(32, 310, 'Bubbles of carbon dioxide make') + N(32, 328, 'the dough rise.') + N(32, 352, 'The ethanol evaporates when the') + N(32, 370, 'bread is baked.');
  // biofuel
  b += card(364, 116, 340, 290, '#f4faf5', '#cfe5d6') + H(534, 142, 'Biofuel');
  const mx = 410;
  b += [0, 18, 36].map(dx => `<path d="M${mx + dx} 240V176" stroke="#6f9a3a" stroke-width="3"/><path d="M${mx + dx} 210q-14 -6 -16 -22q12 6 16 18M${mx + dx} 196q14 -6 16 -22q-12 6 -16 18" fill="#8fc65a" stroke="#4f8a2a"/><ellipse cx="${mx + dx + 4}" cy="190" rx="4" ry="11" fill="#f2c43a" stroke="#a47a1a"/>`).join('');
  b += N(mx + 18, 258, 'maize or', 'middle') + N(mx + 18, 274, 'sugar cane', 'middle');
  b += A(470, 214, 494, 214, LEAD, 2, 8);
  b += `<path d="M506 240V176h44v64Z" fill="url(#${p}tank)" stroke="#6f7a82" stroke-width="1.6"/>` + cell(520, 214, 6) + cell(534, 226, 5) + cell(530, 200, 5) + N(528, 258, 'sugars +', 'middle') + N(528, 274, 'yeast', 'middle');
  b += A(560, 214, 584, 214, LEAD, 2, 8);
  b += `<path d="M600 240V196l12 -16h20l12 16V240Z" fill="url(#${p}fuel)" stroke="#6f7a82" stroke-width="1.6"/>` + T(622, 224, 'fuel', 'middle', {size: 12, w: 700, fill: '#fff'}) + N(622, 258, 'ethanol', 'middle');
  b += N(380, 310, 'Yeast turns sugars from crops into', 'start', {fill: INK, w: 600}) + N(380, 328, 'ethanol by anaerobic respiration.') + N(380, 352, 'The ethanol is separated and used') + N(380, 370, 'as a fuel.');
  const defs = rad(p + 'y', '#fff3d6', '#efcf8a') + rad(p + 'dough', '#fdf3df', '#efd8a8', .45, .3, .8) + lin(p + 'tank', '#eef3f6', '#c9d8e1') + lin(p + 'fuel', '#5aa042', '#2f6b28');
  return {title: 'Yeast: bread and biofuel',
    caption: 'Yeast respires anaerobically, turning sugars into ethanol and carbon dioxide. In bread-making, bubbles of carbon dioxide make the dough rise and the ethanol evaporates during baking. For biofuel, yeast turns sugars from crops such as maize or sugar cane into ethanol, which is used as a fuel.',
    svg: svg(420, 'Yeast respiring anaerobically: in bread dough the carbon dioxide bubbles make it rise; in biofuel production yeast turns sugar from maize or sugar cane into ethanol fuel', defs, b),
    lessons: ['lesson-t21-detail-biotechnology', 'lesson-gis-y10-biotech-intro', 'lesson-t21']};
}

export const ART = {
  't21-fermenter': fermenter(),
  't21-insulin': insulin(),
  't21-enzymes': enzymes(),
  't21-yeast': yeast(),
};
