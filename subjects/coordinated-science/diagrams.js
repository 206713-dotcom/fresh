// "Picture it" diagrams for Coordinated Science lessons: labelled SVG, no images or scripts.
// Colours come from CSS (sci.css) so each diagram picks up its strand colour.
import {BIO_DG} from './diagrams-bio.js?v=2';
import {CHEM_DG} from './diagrams-chem.js?v=2';
import {PHYS_DG} from './diagrams-phys.js?v=2';
const W = 640;
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const box = (x, y, w, h, label, cls = 'b', sub = '') => `<g class="${cls}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10"/><text x="${x + w / 2}" y="${y + h / 2 + (sub ? -3 : 5)}" text-anchor="middle">${esc(label)}</text>${sub ? `<text class="s" x="${x + w / 2}" y="${y + h / 2 + 14}" text-anchor="middle">${esc(sub)}</text>` : ''}</g>`;
const txt = (x, y, s, cls = '', anchor = 'middle') => `<text class="${cls}" x="${x}" y="${y}" text-anchor="${anchor}">${esc(s)}</text>`;
function arr(x1, y1, x2, y2, cls = 'l') {
  const a = Math.atan2(y2 - y1, x2 - x1), h = 9, s = .45;
  const p = [[x2, y2], [x2 - h * Math.cos(a - s), y2 - h * Math.sin(a - s)], [x2 - h * Math.cos(a + s), y2 - h * Math.sin(a + s)]].map(q => q.map(n => n.toFixed(1)).join(',')).join(' ');
  return `<g class="${cls}"><line x1="${x1}" y1="${y1}" x2="${(x2 - 6 * Math.cos(a)).toFixed(1)}" y2="${(y2 - 6 * Math.sin(a)).toFixed(1)}"/><polygon points="${p}"/></g>`;
}
const svg = (h, body, label) => `<svg class="dg" viewBox="0 0 ${W} ${h}" role="img" aria-label="${esc(label)}">${body}</svg>`;
const dot = (x, y, r, cls = 'p') => `<circle class="${cls}" cx="${x}" cy="${y}" r="${r}"/>`;
const axes = (x, y, w, h, xl, yl) => `<g class="axis"><line x1="${x}" y1="${y}" x2="${x}" y2="${y + h}"/><line x1="${x}" y1="${y + h}" x2="${x + w}" y2="${y + h}"/></g>${txt(x + w / 2, y + h + 22, xl, 'k')}<text class="k" transform="translate(${x - 14} ${y + h / 2}) rotate(-90)" text-anchor="middle">${esc(yl)}</text>`;
// a Bohr-style atom: nucleus and electron shells
function atom(cx, cy, shells, label, charge = '') {
  let g = dot(cx, cy, 14, 'nuc') + txt(cx, cy + 5, label, 'w');
  shells.forEach((n, i) => {
    const r = 30 + i * 20;
    g += `<circle class="shell" cx="${cx}" cy="${cy}" r="${r}"/>`;
    for (let k = 0; k < n; k++) { const a = -Math.PI / 2 + k * 2 * Math.PI / n; g += dot((cx + r * Math.cos(a)).toFixed(1), (cy + r * Math.sin(a)).toFixed(1), 4.5, 'e'); }
  });
  const R = 10 + shells.length * 20;
  return g + (charge ? txt(cx + R * .8, cy - R - 2, charge, 'big') : '');
}

export const DIAGRAMS = {
  /* ---------------- biology ---------------- */
  'B2.1': {title: 'Animal and plant cells', caption: 'Both have a nucleus, cytoplasm, cell membrane, mitochondria and ribosomes. Plant cells also have a cellulose cell wall, chloroplasts and a large permanent vacuole containing cell sap.', svg: svg(250,
    `<g class="cell"><ellipse cx="160" cy="125" rx="135" ry="95"/></g>` + dot(130, 120, 30, 'nucl') + txt(130, 125, 'nucleus', 's')
    + `<g class="mito"><ellipse cx="215" cy="90" rx="22" ry="10"/><ellipse cx="210" cy="165" rx="20" ry="9"/></g>` + txt(235, 70, 'mitochondria', 's')
    + [[80, 70], [92, 180], [250, 125], [185, 195]].map(([x, y]) => dot(x, y, 3, 'ribo')).join('') + txt(160, 244, 'Animal cell', 'h')
    + `<g class="wall"><rect x="350" y="25" width="270" height="200" rx="14"/></g><g class="cell"><rect x="360" y="35" width="250" height="180" rx="10"/></g>`
    + `<g class="vac"><rect x="430" y="70" width="140" height="110" rx="30"/></g>` + txt(500, 130, 'vacuole', 's') + dot(395, 75, 20, 'nucl')
    + [[392, 160], [400, 195], [590, 60], [595, 190], [455, 200]].map(([x, y]) => `<g class="chloro"><ellipse cx="${x}" cy="${y}" rx="14" ry="8"/></g>`).join('')
    + txt(560, 22, 'cell wall', 's') + txt(472, 204, 'chloroplast', 's', 'start') + txt(485, 244, 'Plant cell', 'h'),
    'An animal cell and a plant cell side by side with their parts labelled')},

  'B3.2': {title: 'Osmosis', caption: 'Water molecules move by osmosis from a dilute solution (high water potential) to a more concentrated solution (low water potential) through a partially permeable membrane. The large solute molecules cannot pass through.', svg: svg(230, (() => {
    let g = `<g class="b"><rect x="20" y="20" width="600" height="170" rx="14"/></g><g class="mem"><line x1="320" y1="20" x2="320" y2="190"/></g>`;
    const water = [[60, 60], [110, 100], [70, 150], [160, 50], [200, 130], [250, 80], [140, 170], [270, 160], [230, 40], [100, 40], [380, 150], [450, 60], [560, 160]];
    const solute = [[400, 80], [480, 140], [540, 70], [580, 120], [420, 170], [500, 40], [200, 80]];
    g += water.map(([x, y]) => dot(x, y, 6, 'w2')).join('') + solute.map(([x, y]) => dot(x, y, 14, 'sol')).join('');
    return g + arr(240, 110, 400, 110, 'l big') + txt(170, 214, 'dilute: more water molecules', 'k') + txt(470, 214, 'concentrated: fewer water molecules', 'k') + txt(320, 14, 'partially permeable membrane', 'k');
  })(), 'Water molecules crossing a partially permeable membrane from a dilute to a concentrated solution')},

  'B5.1': {title: 'Enzymes and temperature', caption: 'The substrate fits the active site like a key in a lock. Rate rises with temperature to the optimum (about 37 °C for human enzymes); above it the active site changes shape, the enzyme is denatured and the rate falls.', svg: svg(240,
    `<g class="a"><path d="M30 120 h70 v-30 h40 v30 h70 v60 h-180z"/></g>` + `<g class="c"><path d="M100 60 h40 v30 h-40z"/></g>` + arr(120, 40, 120, 58) + txt(120, 32, 'substrate', 'k') + txt(120, 160, 'enzyme', '') + txt(120, 205, 'active site: complementary shape', 'k')
    + axes(300, 30, 300, 160, 'temperature / °C', 'rate') + `<path class="curve" d="M300 185 C380 170 420 80 455 50 C470 40 480 60 500 110 C510 140 520 170 530 188"/>` + `<line class="dash" x1="458" y1="48" x2="458" y2="190"/>` + txt(458, 40, 'optimum', 'k') + txt(560, 150, 'denatured', 'k'),
    'Lock and key model and a graph of enzyme activity against temperature')},

  'B6.1': {title: 'Photosynthesis', caption: 'Plants make glucose from carbon dioxide and water using light energy absorbed by chlorophyll. Oxygen is released as a by-product.', svg: svg(200,
    box(20, 60, 140, 60, 'carbon dioxide', 'b', '6CO₂') + txt(175, 96, '+', 'big') + box(190, 60, 100, 60, 'water', 'b', '6H₂O') + arr(300, 90, 380, 90, 'l big') + box(390, 60, 110, 60, 'glucose', 'a', 'C₆H₁₂O₆') + txt(512, 96, '+', 'big') + box(525, 60, 95, 60, 'oxygen', 'a', '6O₂')
    + txt(340, 70, 'light', 'k') + txt(340, 118, 'chlorophyll', 'k') + txt(320, 170, 'balanced symbol equation is Supplement', 'k'),
    'The word and symbol equations for photosynthesis')},

  'B9.2': {title: 'Double circulation', caption: 'Blood passes through the heart twice per circuit. The right side pumps deoxygenated blood to the lungs; the left side pumps oxygenated blood to the body at higher pressure, so its wall is thicker.', svg: svg(260,
    box(220, 15, 200, 44, 'Lungs', 'b') + box(220, 200, 200, 44, 'Body', 'b')
    + box(150, 90, 150, 44, 'Right atrium', 'blue') + box(150, 140, 150, 44, 'Right ventricle', 'blue') + box(340, 90, 150, 44, 'Left atrium', 'red') + box(340, 140, 150, 44, 'Left ventricle', 'red')
    + arr(225, 134, 225, 140) + arr(415, 134, 415, 140)
    + `<g class="l"><path class="open" d="M150 162 H100 V37 H214"/><polygon points="220,37 211,32 211,42"/></g>` + txt(106, 76, 'pulmonary artery', 'k', 'start')
    + `<g class="l"><path class="open" d="M426 37 H540 V112 H496"/><polygon points="490,112 499,107 499,117"/></g>` + txt(556, 70, 'pulmonary vein', 'k', 'start')
    + `<g class="l"><path class="open" d="M490 162 H560 V222 H426"/><polygon points="420,222 429,217 429,227"/></g>` + txt(570, 200, 'aorta', 'k', 'start')
    + `<g class="l"><path class="open" d="M214 222 H70 V112 H144"/><polygon points="150,112 141,107 141,117"/></g>` + txt(76, 196, 'vena cava', 'k', 'start'),
    'The heart with right and left sides, and blood flow to the lungs and body')},

  'B12.1': {title: 'Respiration', caption: 'Respiration releases energy from glucose in every living cell. Aerobic respiration needs oxygen and releases much more energy than anaerobic respiration.', svg: svg(210,
    txt(20, 30, 'Aerobic', 'h', 'start') + box(20, 42, 110, 44, 'glucose') + txt(142, 70, '+', 'big') + box(155, 42, 100, 44, 'oxygen') + arr(262, 64, 330, 64) + box(335, 42, 160, 44, 'carbon dioxide', 'a') + txt(507, 70, '+', 'big') + box(520, 42, 100, 44, 'water', 'a')
    + txt(20, 122, 'Anaerobic', 'h', 'start') + txt(20, 144, 'muscles', 'k', 'start') + box(90, 128, 110, 34, 'glucose') + arr(205, 145, 260, 145) + box(265, 128, 130, 34, 'lactic acid', 'c')
    + txt(20, 190, 'yeast', 'k', 'start') + box(90, 172, 110, 34, 'glucose') + arr(205, 189, 260, 189) + box(265, 172, 130, 34, 'ethanol', 'c') + txt(410, 195, '+', 'big') + box(425, 172, 160, 34, 'carbon dioxide', 'c'),
    'Word equations for aerobic respiration and anaerobic respiration in muscles and yeast')},

  'B16.3': {title: 'A monohybrid cross', caption: 'Two heterozygous parents (Bb × Bb) each pass on one allele. The offspring genotypes are BB, Bb, Bb and bb: a 3 : 1 ratio of dominant to recessive phenotype.', svg: svg(240,
    box(240, 20, 90, 44, 'B', 'a') + box(330, 20, 90, 44, 'b', 'c') + box(150, 64, 90, 60, 'B', 'a') + box(150, 124, 90, 60, 'b', 'c')
    + box(240, 64, 90, 60, 'BB', 'b') + box(330, 64, 90, 60, 'Bb', 'b') + box(240, 124, 90, 60, 'Bb', 'b') + box(330, 124, 90, 60, 'bb', 'hl')
    + txt(330, 14, 'gametes from parent 1', 'k') + txt(140, 50, 'gametes from parent 2', 'k', 'end') + txt(320, 214, 'BB : Bb : bb = 1 : 2 : 1  →  3 dominant : 1 recessive', 'k') + txt(540, 100, 'probability of bb', 'k') + txt(540, 124, '= 1/4 = 25%', 'm'),
    'A Punnett square for a cross between two heterozygous parents')},

  'B18.2': {title: 'Food chains and energy', caption: 'Arrows show the direction of energy transfer. Only a small fraction of the energy at one trophic level reaches the next: the rest is lost, mostly as heat from respiration, so food chains are short.', svg: svg(250,
    box(20, 30, 130, 50, 'Grass', 'a', 'producer') + arr(150, 55, 190, 55) + box(190, 30, 130, 50, 'Rabbit', 'b', 'primary consumer') + arr(320, 55, 360, 55) + box(360, 30, 130, 50, 'Fox', 'b', 'secondary consumer') + arr(490, 55, 510, 55) + txt(565, 60, '…', 'big')
    + `<g class="pyr"><rect x="270" y="180" width="100" height="30" rx="4"/><rect x="220" y="145" width="200" height="30" rx="4"/><rect x="170" y="110" width="300" height="30" rx="4"/></g>`
    + txt(320, 130, 'producers', 's') + txt(320, 165, 'primary consumers', 's') + txt(320, 200, 'secondary', 's') + txt(320, 238, 'energy is lost, mostly as heat, at each level', 'k'),
    'A food chain and a pyramid of energy narrowing at each trophic level')},

  'B18.3': {title: 'The carbon cycle', caption: 'Photosynthesis removes carbon dioxide from the air; respiration, decomposition and combustion return it. Burning fossil fuels and cutting down forests increase the carbon dioxide in the atmosphere.', svg: svg(260,
    box(220, 15, 200, 50, 'CO₂ in the air', 'a') + box(40, 150, 150, 50, 'Plants') + box(245, 150, 150, 50, 'Animals') + box(450, 150, 150, 50, 'Fossil fuels', 'c') + box(245, 215, 150, 40, 'Decomposers', 'b')
    + arr(240, 65, 130, 148) + txt(130, 100, 'photosynthesis', 'k', 'end') + arr(190, 175, 243, 175) + txt(217, 168, 'feeding', 'k')
    + arr(320, 148, 320, 67) + txt(326, 112, 'respiration', 'k', 'start') + arr(520, 148, 410, 67) + txt(500, 100, 'combustion', 'k', 'start')
    + arr(120, 200, 243, 232) + arr(320, 200, 320, 213),
    'Carbon moving between the air, plants, animals, decomposers and fossil fuels')},

  /* ---------------- chemistry ---------------- */
  'C1.1': {title: 'Solids, liquids and gases', caption: 'Solid: particles close together in a regular arrangement, vibrating. Liquid: close together, random, moving around each other. Gas: far apart, random, moving quickly in all directions.', svg: svg(220, (() => {
    let s = '', l = '', gas = '';
    for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) s += dot(45 + c * 22, 70 + r * 22, 10);
    [[230, 170], [252, 165], [276, 172], [298, 168], [320, 172], [342, 166], [238, 148], [262, 144], [286, 150], [312, 146], [334, 146], [250, 126], [274, 122], [298, 128], [322, 124], [240, 104], [306, 104]].forEach(([x, y]) => { l += dot(x, y, 10); });
    [[440, 60], [520, 90], [590, 50], [470, 140], [560, 160], [610, 120], [500, 180]].forEach(([x, y]) => { gas += dot(x, y, 10); });
    return `<g class="b"><rect x="20" y="40" width="180" height="150" rx="10"/><rect x="220" y="40" width="180" height="150" rx="10"/><rect x="420" y="40" width="200" height="150" rx="10"/></g>` + s + l + gas
      + txt(110, 28, 'Solid', 'h') + txt(310, 28, 'Liquid', 'h') + txt(520, 28, 'Gas', 'h') + txt(110, 210, 'regular, touching, vibrate', 'k') + txt(310, 210, 'random, touching, slide', 'k') + txt(520, 210, 'random, far apart, fast', 'k');
  })(), 'Particle diagrams for a solid, a liquid and a gas')},

  'C2.2': {title: 'Inside an atom', caption: 'A sodium atom has 11 protons and 12 neutrons in its nucleus, and 11 electrons in shells: 2, 8, 1. The proton number is 11; the nucleon number is 23. Group I has 1 outer electron; Period 3 has 3 shells.', svg: svg(240,
    atom(140, 120, [2, 8, 1], 'Na')
    + box(330, 30, 290, 40, 'proton: charge +1, mass 1', 'red') + box(330, 80, 290, 40, 'neutron: charge 0, mass 1', 'b') + box(330, 130, 290, 40, 'electron: charge −1, mass ≈ 1/1836', 'blue') + txt(475, 205, '²³₁₁Na · electronic configuration 2,8,1', 'm'),
    'A sodium atom with a nucleus and three electron shells, and the charges and masses of subatomic particles')},

  'C2.4': {title: 'Forming an ionic bond', caption: 'Sodium loses its single outer electron to become Na⁺ (2,8). Chlorine gains one electron to become Cl⁻ (2,8,8). The oppositely charged ions attract strongly: this electrostatic attraction is the ionic bond.', svg: svg(230,
    atom(80, 120, [2, 8, 1], 'Na') + atom(240, 120, [2, 8, 7], 'Cl') + arr(125, 32, 195, 32, 'l big') + txt(160, 22, 'one electron', 'k')
    + arr(322, 120, 362, 120, 'l big') + atom(428, 120, [2, 8], 'Na', '+') + atom(560, 120, [2, 8, 8], 'Cl', '−')
    + txt(160, 222, 'Na (2,8,1) and Cl (2,8,7)', 'k') + txt(494, 222, 'Na⁺ (2,8) and Cl⁻ (2,8,8)', 'k'),
    'Sodium transferring an electron to chlorine to form sodium and chloride ions')},

  'C3.3': {title: 'Moles, mass and Mr', caption: 'Number of moles = mass ÷ Mr. Cover the quantity you want: mass = moles × Mr, and Mr = mass ÷ moles. One mole of any substance contains 6.02 × 10²³ particles (the Avogadro constant).', svg: svg(220,
    `<g class="a"><path d="M200 190 L320 20 L440 190 Z"/></g><g class="l"><line x1="245" y1="120" x2="395" y2="120"/><line x1="320" y1="120" x2="320" y2="190"/></g>`
    + txt(320, 100, 'mass (g)', 'h') + txt(275, 165, 'moles', 'h') + txt(365, 165, 'Mr', 'h')
    + txt(530, 60, 'Example', 'h') + txt(530, 90, '36 g of water, Mr = 18', '') + txt(530, 116, 'moles = 36 ÷ 18', 'm') + txt(530, 142, '= 2 mol', 'm') + txt(110, 90, 'n = m ÷ Mr', 'big'),
    'A formula triangle for mass, moles and relative formula mass')},

  'C4.1': {title: 'Electrolysis of a molten salt', caption: 'In molten lead(II) bromide the ions are free to move. Positive lead ions move to the cathode (negative) and gain electrons to form lead; negative bromide ions move to the anode (positive) and lose electrons to form bromine.', svg: svg(240,
    `<g class="b"><path d="M150 70 v140 h340 v-140"/></g><g class="liq"><rect x="152" y="110" width="336" height="98"/></g>`
    + `<g class="elec"><rect x="210" y="40" width="22" height="140"/><rect x="408" y="40" width="22" height="140"/></g>` + `<g class="l"><path class="open" d="M221 40 V20 H419 V40"/></g>` + box(290, 6, 60, 28, 'd.c.', 'c')
    + txt(221, 200, 'cathode −', 'k') + txt(419, 200, 'anode +', 'k') + txt(320, 230, 'molten lead(II) bromide', 'k')
    + dot(280, 140, 11, 'cat') + txt(280, 144, 'Pb²⁺', 's') + arr(266, 140, 240, 140) + dot(360, 160, 11, 'an') + txt(360, 164, 'Br⁻', 's') + arr(374, 160, 402, 160)
    + txt(110, 120, 'lead forms', 'k', 'end') + txt(530, 120, 'bromine forms', 'k', 'start'),
    'An electrolysis cell with lead ions moving to the cathode and bromide ions to the anode')},

  'C5.1': {title: 'Energy level diagrams', caption: 'Exothermic: products have less energy than reactants, energy is transferred to the surroundings and the temperature rises. Endothermic: products have more energy, energy is taken in and the temperature falls.', svg: svg(230,
    axes(40, 20, 250, 170, 'progress of reaction', 'energy') + `<g class="lvl"><line x1="60" y1="60" x2="140" y2="60"/><line x1="190" y1="150" x2="280" y2="150"/></g>` + `<path class="curve" d="M140 60 Q165 20 190 150"/>`
    + txt(100, 52, 'reactants', 's') + txt(235, 142, 'products', 's') + arr(230, 64, 230, 146) + txt(240, 108, 'energy out', 'k', 'start') + txt(165, 14, 'Exothermic', 'h')
    + axes(370, 20, 250, 170, 'progress of reaction', 'energy') + `<g class="lvl"><line x1="390" y1="150" x2="470" y2="150"/><line x1="520" y1="60" x2="610" y2="60"/></g>` + `<path class="curve" d="M470 150 Q495 10 520 60"/>`
    + txt(430, 142, 'reactants', 's') + txt(565, 52, 'products', 's') + arr(560, 146, 560, 64) + txt(570, 108, 'energy in', 'k', 'start') + txt(495, 14, 'Endothermic', 'h'),
    'Energy level diagrams for an exothermic and an endothermic reaction')},

  'C6.2': {title: 'Following a rate of reaction', caption: 'The gradient of the graph is the rate. It is steepest at the start, when the reactant particles are most crowded, and levels off when one reactant is used up. A higher concentration or temperature gives a steeper start.', svg: svg(230,
    axes(70, 20, 480, 170, 'time / s', 'volume of gas / cm³') + `<path class="curve" d="M70 190 C120 80 190 50 300 45 L540 45"/>` + `<path class="curve2" d="M70 190 C160 120 260 70 400 60 L540 58"/>`
    + txt(250, 35, 'higher concentration', 'k') + txt(450, 80, 'lower concentration', 'k') + txt(560, 30, 'reaction finished', 'k', 'end'),
    'Volume of gas against time for two concentrations')},

  'C7.1': {title: 'The pH scale', caption: 'Acids have pH below 7, neutral solutions pH 7 and alkalis above 7. Universal indicator turns red for strong acids, green for neutral and purple for strong alkalis.', svg: svg(160, (() => {
    const cols = ['#d7263d', '#e5432f', '#ef6a2e', '#f29f2f', '#f6c638', '#d9d23b', '#9ccc3c', '#3aa856', '#2f9d8f', '#2f7fb6', '#3466b8', '#4d4fae', '#6544a8', '#6f3aa0', '#5a2d86'];
    return cols.map((c, i) => `<rect x="${20 + i * 40}" y="40" width="40" height="50" fill="${c}"/>${txt(40 + i * 40, 112, i, 'm')}`).join('')
      + txt(120, 28, '← stronger acid', 'k') + txt(320, 28, 'neutral', 'k') + txt(520, 28, 'stronger alkali →', 'k') + txt(320, 145, 'H⁺ ions make a solution acidic; OH⁻ ions make it alkaline', 'k');
  })(), 'The pH scale from 0 to 14 with universal indicator colours')},

  'C8.1': {title: 'The Periodic Table at a glance', caption: 'Elements are in order of proton number. Elements in the same group have the same number of outer electrons and similar reactions; metals are on the left and non-metals on the right.', svg: svg(230, (() => {
    let g = '';
    const cell = (c, r, cls, t = '') => box(20 + c * 33, 30 + r * 34, 31, 32, t, cls);
    g += cell(0, 0, 'g1', 'H') + cell(17, 0, 'g0', 'He');
    for (let r = 1; r < 5; r++) { g += cell(0, r, 'g1', ['Li', 'Na', 'K', 'Rb'][r - 1]) + cell(1, r, 'met'); for (let c = 12; c < 16; c++) g += cell(c, r, c < 13 ? 'met' : 'non'); g += cell(16, r, 'g7', ['F', 'Cl', 'Br', 'I'][r - 1]) + cell(17, r, 'g0', ['Ne', 'Ar', 'Kr', 'Xe'][r - 1]); }
    for (let r = 3; r < 5; r++) for (let c = 2; c < 12; c++) g += cell(c, r, 'tr');
    return g + txt(36, 22, 'I', 'k') + txt(597, 22, 'VIII', 'k') + txt(563, 22, 'VII', 'k') + txt(220, 120, 'transition elements', 'k') + txt(20, 218, 'Group I: alkali metals · Group VII: halogens · Group VIII: noble gases', 'k', 'start');
  })(), 'An outline of the Periodic Table showing Group I, the transition elements, Group VII and the noble gases')},

  'C9.4': {title: 'The reactivity series', caption: 'More reactive metals displace less reactive metals from their compounds. Metals below carbon can be extracted by heating their oxides with carbon; metals above carbon need electrolysis.', svg: svg(230, (() => {
    const m = ['potassium', 'sodium', 'calcium', 'magnesium', 'aluminium', 'carbon', 'zinc', 'iron', 'hydrogen', 'copper', 'silver', 'gold'];
    return m.map((x, i) => box(20 + (i % 6) * 103, 40 + Math.floor(i / 6) * 70, 96, 48, x, x === 'carbon' || x === 'hydrogen' ? 'c' : i < 5 ? 'a' : 'b')).join('')
      + txt(20, 28, 'most reactive', 'k', 'start') + txt(620, 210, 'least reactive', 'k', 'end') + arr(30, 205, 520, 205);
  })(), 'The reactivity series from potassium to gold with carbon and hydrogen placed in it')},

  'C12.3': {title: 'Paper chromatography', caption: 'Spots on a pencil start line separate as the solvent moves up. Rf = distance moved by the substance ÷ distance moved by the solvent, both measured from the start line. A pure substance gives one spot.', svg: svg(250,
    `<g class="b"><rect x="60" y="20" width="200" height="200" rx="4"/></g><line class="dash" x1="60" y1="190" x2="260" y2="190"/><line class="front" x1="60" y1="40" x2="260" y2="40"/>`
    + dot(110, 190, 7, 'sp1') + dot(110, 110, 8, 'sp1') + dot(210, 190, 7, 'sp2') + dot(210, 150, 8, 'sp2') + dot(210, 70, 8, 'sp3')
    + txt(275, 44, 'solvent front', 'k', 'start') + txt(275, 194, 'start line (pencil)', 'k', 'start') + arr(140, 188, 140, 114) + arr(40, 188, 40, 44)
    + txt(450, 90, 'Rf = a ÷ b', 'big') + txt(450, 124, 'e.g. 80 mm ÷ 150 mm', 'm') + txt(450, 150, '= 0.53', 'm') + txt(152, 150, 'a', 'k') + txt(28, 120, 'b', 'k'),
    'A chromatogram with a start line, a solvent front and separated spots, and the Rf formula')},

  /* ---------------- physics ---------------- */
  'P1.2': {title: 'Motion graphs', caption: 'Distance–time: the gradient is the speed; a flat line means stationary. Speed–time: the gradient is the acceleration and the area under the line is the distance travelled.', svg: svg(230,
    axes(50, 20, 230, 160, 'time', 'distance') + `<path class="curve" d="M50 180 L150 90 L210 90 L280 30"/>` + txt(112, 160, 'steady speed', 'k', 'start') + txt(180, 84, 'stopped', 'k') + txt(165, 14, 'Distance–time', 'h')
    + axes(380, 20, 230, 160, 'time', 'speed') + `<path class="area" d="M380 180 L460 80 L610 80 L610 180 Z"/><path class="curve" d="M380 180 L460 80 L610 80"/>` + txt(436, 166, 'accelerating', 'k', 'start') + txt(535, 72, 'constant speed', 'k') + txt(545, 130, 'area = distance', 's') + txt(495, 14, 'Speed–time', 'h'),
    'A distance–time graph and a speed–time graph with the gradient and area labelled')},

  'P1.4': {title: 'Density', caption: 'Density = mass ÷ volume. Find the volume of an irregular object by displacement: the rise in water level in a measuring cylinder equals the volume of the object. An object floats if it is less dense than the liquid.', svg: svg(220,
    txt(150, 90, 'ρ = m ÷ V', 'big') + txt(150, 125, 'g/cm³ = g ÷ cm³', 'm') + txt(150, 160, 'e.g. 54 g ÷ 20 cm³ = 2.7 g/cm³', 'k')
    + `<g class="b"><path d="M380 20 v180 h80 v-180"/><path d="M500 20 v180 h80 v-180"/></g><g class="liq"><rect x="382" y="110" width="76" height="88"/><rect x="502" y="90" width="76" height="108"/></g><g class="c"><rect x="520" y="150" width="40" height="34" rx="6"/></g>`
    + txt(470, 114, '60 cm³', 'k', 'start') + txt(590, 94, '80 cm³', 'k', 'start') + txt(480, 216, 'volume = 80 − 60 = 20 cm³', 'k'),
    'The density formula and a measuring cylinder showing volume by displacement')},

  'P3.1': {title: 'Parts of a wave', caption: 'Wavelength is the distance from one crest to the next; amplitude is the height of a crest from the rest position. Wave speed = frequency × wavelength (v = fλ).', svg: svg(220, (() => {
    let p = 'M30 110';
    for (let x = 30; x <= 610; x += 4) p += `L${x} ${(110 - 60 * Math.sin((x - 30) / 230 * 2 * Math.PI)).toFixed(1)}`;
    return `<line class="axis" x1="30" y1="110" x2="615" y2="110"/><path class="wave" d="${p}"/>`
      + `<g class="l"><line x1="87" y1="38" x2="317" y2="38"/><polygon points="87,38 96,33 96,43"/><polygon points="317,38 308,33 308,43"/></g>` + txt(202, 30, 'wavelength λ', 'k')
      + arr(372, 110, 372, 54) + txt(380, 84, 'amplitude', 'k', 'start') + txt(87, 70, 'crest', 'k') + txt(202, 192, 'trough', 'k') + txt(520, 200, 'v = f × λ', 'big');
  })(), 'A transverse wave with wavelength, amplitude, crest and trough labelled')},

  'P3.3': {title: 'The electromagnetic spectrum', caption: 'All electromagnetic waves travel at the same speed in a vacuum. From radio waves to gamma rays, wavelength decreases and frequency increases.', svg: svg(190,
    ['radio', 'microwaves', 'infrared', 'visible', 'ultraviolet', 'X-rays', 'gamma'].map((x, i) => box(20 + i * 86, 50, 82, 54, x, ['em0', 'em1', 'em2', 'em3', 'em4', 'em5', 'em6'][i])).join('')
    + arr(40, 140, 600, 140) + txt(320, 132, 'frequency increases, wavelength decreases', 'k') + txt(320, 30, 'all travel at 3 × 10⁸ m/s in a vacuum', 'k') + txt(30, 172, 'longest wavelength', 's', 'start') + txt(610, 172, 'shortest wavelength', 's', 'end'),
    'The seven regions of the electromagnetic spectrum in order')},

  'P4.2': {title: 'Voltage, current and resistance', caption: 'Resistance = potential difference ÷ current (R = V ÷ I). Current is measured with an ammeter in series; potential difference with a voltmeter in parallel across the component.', svg: svg(220,
    `<g class="a"><path d="M200 190 L320 20 L440 190 Z"/></g><g class="l"><line x1="245" y1="120" x2="395" y2="120"/><line x1="320" y1="120" x2="320" y2="190"/></g>` + txt(320, 100, 'V', 'big') + txt(275, 165, 'I', 'big') + txt(365, 165, 'R', 'big')
    + txt(100, 80, 'V in volts', 'k') + txt(100, 104, 'I in amps', 'k') + txt(100, 128, 'R in ohms (Ω)', 'k') + txt(540, 80, '12 V, 3 A', '') + txt(540, 106, 'R = 12 ÷ 3', 'm') + txt(540, 132, '= 4 Ω', 'm'),
    'A formula triangle for voltage, current and resistance')},

  'P4.3': {title: 'Series and parallel circuits', caption: 'Series: one loop, the same current everywhere and the supply voltage shared between components. Parallel: branches; the currents in the branches add up to the current from the supply, and each branch gets the full voltage.', svg: svg(230,
    `<g class="wire"><rect x="40" y="40" width="220" height="140" rx="4"/><rect x="380" y="40" width="220" height="140" rx="4"/><line x1="430" y1="40" x2="430" y2="180"/><line x1="550" y1="40" x2="550" y2="180"/></g>`
    + `<g class="cellsym"><line x1="140" y1="168" x2="140" y2="192"/><line x1="152" y1="174" x2="152" y2="186"/><line x1="480" y1="168" x2="480" y2="192"/><line x1="492" y1="174" x2="492" y2="186"/></g>`
    + [[90, 40], [210, 40]].map(([x, y]) => `<g class="lamp"><circle cx="${x}" cy="${y}" r="12"/><line x1="${x - 8}" y1="${y - 8}" x2="${x + 8}" y2="${y + 8}"/><line x1="${x + 8}" y1="${y - 8}" x2="${x - 8}" y2="${y + 8}"/></g>`).join('')
    + [[430, 100], [550, 100]].map(([x, y]) => `<g class="lamp"><circle cx="${x}" cy="${y}" r="12"/><line x1="${x - 8}" y1="${y - 8}" x2="${x + 8}" y2="${y + 8}"/><line x1="${x + 8}" y1="${y - 8}" x2="${x - 8}" y2="${y + 8}"/></g>`).join('')
    + txt(150, 24, 'Series', 'h') + txt(490, 24, 'Parallel', 'h') + txt(150, 216, 'same current through each lamp', 'k') + txt(490, 216, 'branch currents add up', 'k'),
    'Two lamps in series and two lamps in parallel with a cell')},

  'P5.2': {title: 'Alpha, beta and gamma', caption: 'Alpha particles are stopped by a sheet of paper, beta particles by a few millimetres of aluminium, and gamma rays are only reduced by thick lead. Alpha is the most ionising; gamma the least.', svg: svg(210,
    box(20, 70, 80, 60, 'source', 'c') + `<g class="pap"><rect x="230" y="30" width="10" height="150"/></g><g class="alu"><rect x="370" y="30" width="22" height="150"/></g><g class="lead"><rect x="510" y="30" width="44" height="150"/></g>`
    + arr(100, 70, 226, 70, 'l ra') + arr(100, 100, 366, 100, 'l rb') + arr(100, 130, 600, 130, 'l rg')
    + txt(160, 62, 'α', 'h') + txt(300, 92, 'β', 'h') + txt(460, 122, 'γ', 'h') + txt(235, 200, 'paper', 'k') + txt(381, 200, 'aluminium', 'k') + txt(532, 200, 'thick lead', 'k') + txt(580, 150, 'reduced', 's'),
    'Alpha stopped by paper, beta stopped by aluminium and gamma passing through but reduced by lead')},

  'P6.1': {title: 'The Solar System', caption: 'Eight planets orbit the Sun in elliptical orbits. The four inner planets are small and rocky; the four outer planets are large gas giants. The Sun’s gravity keeps them in orbit.', svg: svg(170, (() => {
    const pl = [['Mercury', 5], ['Venus', 8], ['Earth', 8.5], ['Mars', 6], ['Jupiter', 22], ['Saturn', 19], ['Uranus', 13], ['Neptune', 13]];
    let x = 110, g = `<circle class="sun" cx="20" cy="80" r="60"/>`;
    pl.forEach(([n, r], i) => { x += i === 4 ? 70 : i > 4 ? 64 : 36; g += `<circle class="${i < 4 ? 'rock' : 'giant'}" cx="${x}" cy="80" r="${r}"/>` + txt(x, i % 2 ? 140 : 40, n, 'k'); });
    return g + txt(200, 165, 'rocky', 's') + txt(470, 165, 'gas giants', 's');
  })(), 'The Sun and the eight planets in order from Mercury to Neptune')},

  /* ---------------- more biology ---------------- */
  'B3.1': {title: 'Diffusion', caption: 'Particles move randomly, so there is a net movement from a region of higher concentration to a region of lower concentration, down a concentration gradient. Diffusion needs no energy from respiration.', svg: svg(215, (() => {
    let g = `<g class="b"><rect x="20" y="36" width="600" height="120" rx="14"/></g><line class="dash" x1="320" y1="40" x2="320" y2="152"/>`;
    for (let k = 0; k < 22; k++) g += dot(45 + (k * 47) % 250, 52 + (k * 29) % 90, 6);
    for (let k = 0; k < 5; k++) g += dot(360 + (k * 61) % 230, 60 + (k * 37) % 80, 6);
    return g + txt(170, 26, 'higher concentration', 'h') + txt(470, 26, 'lower concentration', 'h') + arr(230, 180, 410, 180, 'l big') + txt(320, 206, 'net movement down the concentration gradient', 'k');
  })(), 'Many particles on the left, few on the right, with an arrow showing net movement to the right')},

  'B6.2': {title: 'Inside a leaf', caption: 'Light passes through the transparent upper epidermis to the palisade mesophyll, where most chloroplasts are. Air spaces in the spongy mesophyll let carbon dioxide reach the cells; stomata, opened and closed by guard cells, let gases in and out.', svg: svg(265, (() => {
    let g = `<g class="c"><rect x="30" y="18" width="400" height="7" rx="3"/></g>`;
    for (let k = 0; k < 10; k++) g += `<g class="b"><rect x="${30 + k * 40}" y="27" width="40" height="22" rx="4"/></g>`;
    for (let k = 0; k < 13; k++) g += `<g class="cell"><rect x="${32 + k * 30.5}" y="52" width="28" height="70" rx="9"/></g>` + [66, 86, 106].map(y => `<g class="chloro"><ellipse cx="${46 + k * 30.5}" cy="${y}" rx="7" ry="4"/></g>`).join('');
    [[60, 145], [110, 170], [165, 140], [215, 182], [280, 150], [330, 178], [390, 148], [410, 185], [70, 188], [140, 196], [365, 196]].forEach(([x, y]) => { g += `<g class="cell"><ellipse cx="${x}" cy="${y}" rx="22" ry="15"/></g>`; });
    g += `<g class="b"><rect x="30" y="210" width="190" height="22" rx="4"/><rect x="270" y="210" width="160" height="22" rx="4"/></g>`;
    g += `<g class="chloro"><ellipse cx="232" cy="221" rx="11" ry="12"/><ellipse cx="258" cy="221" rx="11" ry="12"/></g>`;
    const lab = (y, ty, s) => `<g class="l"><line x1="436" y1="${y}" x2="462" y2="${ty - 4}"/></g>` + txt(468, ty, s, 'k', 'start');
    return g + lab(21, 22, 'waxy cuticle') + lab(38, 46, 'upper epidermis') + lab(86, 90, 'palisade mesophyll') + lab(165, 160, 'spongy mesophyll') + lab(221, 214, 'lower epidermis')
      + `<g class="l"><line x1="245" y1="236" x2="245" y2="248"/></g>` + txt(245, 260, 'stoma between two guard cells', 'k');
  })(), 'Cross-section of a leaf showing cuticle, epidermis, palisade and spongy mesophyll and a stoma')},

  'B7.2': {title: 'The digestive system in order', caption: 'Food passes mouth → oesophagus → stomach → small intestine → large intestine → anus. Digestion is completed and soluble products are absorbed in the small intestine; water is absorbed in both the small and large intestine.', svg: svg(245,
    box(20, 30, 170, 56, 'Mouth', 'a', 'chewing; amylase') + box(235, 30, 170, 56, 'Oesophagus', 'a', 'peristalsis') + box(450, 30, 170, 56, 'Stomach', 'a', 'protease; acid')
    + box(450, 140, 170, 56, 'Small intestine', 'hl', 'digestion and absorption') + box(235, 140, 170, 56, 'Large intestine', 'a', 'water absorbed') + box(20, 140, 170, 56, 'Anus', 'a', 'egestion of faeces')
    + arr(190, 58, 233, 58) + arr(405, 58, 448, 58) + arr(535, 86, 535, 138) + arr(450, 168, 407, 168) + arr(235, 168, 192, 168)
    + txt(320, 230, 'The liver (bile) and the pancreas (enzymes) both feed into the first part of the small intestine.', 'k'),
    'Flow from mouth to oesophagus, stomach, small intestine, large intestine and anus')},

  'B8.3': {title: 'The transpiration stream', caption: 'Water enters root hair cells by osmosis, moves up the xylem, evaporates from the surfaces of mesophyll cells into the air spaces and diffuses out through the stomata. Transpiration is faster when it is hotter, windier or less humid.', svg: svg(190,
    [['soil water', 'in the soil'], ['root hair', 'by osmosis'], ['xylem', 'up root and stem'], ['mesophyll', 'water evaporates'], ['stomata', 'vapour diffuses out']].map(([a, b], i) => box(8 + i * 128, 50, 112, 62, a, i === 2 ? 'hl' : 'a', b)).join('')
    + [0, 1, 2, 3].map(i => arr(120 + i * 128, 81, 134 + i * 128, 81)).join('')
    + txt(320, 30, 'water moves one way: from the soil, through the plant, into the air', 'k') + txt(320, 160, 'Faster when it is hotter, windier or less humid.', 'h'),
    'Water path from soil to root hair, xylem, mesophyll and out through stomata')},

  'B9.3': {title: 'Arteries, veins and capillaries', caption: 'Arteries carry blood at high pressure, so they have thick, muscular, elastic walls and a narrow lumen. Veins carry blood at low pressure: thin walls, a wide lumen and valves to stop backflow. Capillary walls are one cell thick, so substances diffuse in and out quickly.', svg: svg(225,
    `<circle class="art" cx="110" cy="95" r="62"/><circle class="lumen" cx="110" cy="95" r="20"/>`
    + `<circle class="vein" cx="320" cy="95" r="62"/><circle class="lumen" cx="320" cy="95" r="48"/><path class="valve" d="M285 70 Q320 100 320 112 M355 70 Q320 100 320 112"/>`
    + `<circle class="art" cx="530" cy="95" r="18"/><circle class="lumen" cx="530" cy="95" r="14"/>`
    + txt(110, 186, 'Artery', 'h') + txt(110, 206, 'thick muscular wall, narrow lumen', 's')
    + txt(320, 186, 'Vein', 'h') + txt(320, 206, 'thin wall, wide lumen, valves', 's')
    + txt(530, 186, 'Capillary', 'h') + txt(530, 206, 'wall one cell thick', 's'),
    'Cross-sections of an artery, a vein with a valve and a capillary')},

  'B11.1': {title: 'Gas exchange in an alveolus', caption: 'Oxygen diffuses from the air in the alveolus into the blood; carbon dioxide diffuses from the blood into the alveolus. Many alveoli give a large surface area; thin walls give a short diffusion distance; a good blood supply and ventilation keep the concentration gradients steep.', svg: svg(230,
    `<circle class="alv" cx="200" cy="115" r="85"/>` + txt(200, 112, 'air in the', 'k') + txt(200, 128, 'alveolus', 'k')
    + `<g class="red"><rect x="310" y="15" width="56" height="200" rx="28"/></g>` + txt(338, 226, 'capillary', 's')
    + arr(255, 85, 330, 85, 'l big') + txt(292, 74, 'O₂', 'h') + arr(330, 150, 255, 150) + txt(292, 172, 'CO₂', 'h')
    + ['many alveoli: large surface area', 'thin walls: short distance', 'good blood supply', 'ventilation keeps air fresh'].map((s, i) => txt(392, 62 + i * 36, '• ' + s, 'k', 'start')).join(''),
    'An alveolus next to a capillary with oxygen moving into the blood and carbon dioxide moving out')},

  'B13.1': {title: 'A reflex arc', caption: 'A reflex action is automatic and fast. Receptors detect the stimulus; the impulse travels along a sensory neurone to a relay neurone in the spinal cord, then along a motor neurone to an effector (a muscle or gland), which brings about the response.', svg: svg(225,
    box(20, 28, 180, 56, 'Stimulus', 'c', 'e.g. a hot object') + box(230, 28, 180, 56, 'Receptor', 'a', 'in the skin') + box(440, 28, 180, 56, 'Sensory neurone', 'a', 'impulse to the CNS')
    + box(440, 130, 180, 56, 'Relay neurone', 'hl', 'in the spinal cord') + box(230, 130, 180, 56, 'Motor neurone', 'a', 'impulse to the muscle') + box(20, 130, 180, 56, 'Effector', 'a', 'muscle contracts')
    + arr(200, 56, 228, 56) + arr(410, 56, 438, 56) + arr(530, 84, 530, 128) + arr(440, 158, 412, 158) + arr(230, 158, 202, 158)
    + txt(110, 212, 'Response: hand pulled away', 'h'),
    'Stimulus to receptor, sensory neurone, relay neurone, motor neurone and effector')},

  'B17.2': {title: 'Natural selection', caption: 'Individuals in a population vary. More offspring are produced than can survive, so they compete. Those better adapted are more likely to survive and reproduce, passing on their alleles; over many generations the population changes.', svg: svg(140,
    [['Variation', 'in the population'], ['Competition', 'for food, mates'], ['Survival', 'best adapted live'], ['Reproduction', 'pass on alleles'], ['Change', 'over generations']].map(([a, b], i) => box(4 + i * 128, 28, 112, 66, a, i === 2 ? 'hl' : 'a', b)).join('')
    + [0, 1, 2, 3].map(i => arr(116 + i * 128, 61, 130 + i * 128, 61)).join('')
    + txt(320, 126, 'Extended: antibiotic-resistant bacteria arise this way.', 'k'),
    'Five steps of natural selection from variation to the next generation')},

  /* ---------------- more chemistry ---------------- */
  'C2.3': {title: 'Isotopes of chlorine', caption: 'Isotopes are atoms of the same element with the same number of protons but different numbers of neutrons. They have the same electronic configuration, so they react in the same way.', svg: svg(200,
    [[40, '35', '18'], [340, '37', '20']].map(([x, A, n]) => `<g class="a"><rect x="${x}" y="20" width="260" height="130" rx="14"/></g>` + txt(x + 70, 70, A, 'm', 'end') + txt(x + 70, 110, '17', 'm', 'end') + txt(x + 76, 100, 'Cl', 'huge', 'start')
      + txt(x + 185, 58, `chlorine-${A}`, 'h') + txt(x + 185, 84, '17 protons', 'k') + txt(x + 185, 104, `${n} neutrons`, 'k') + txt(x + 185, 124, '17 electrons', 'k')).join('')
    + txt(320, 182, 'Same proton number (17), different nucleon number (35 and 37).', 'k'),
    'Chlorine-35 and chlorine-37 with their protons, neutrons and electrons')},

  'C2.5': {title: 'A covalent bond: water', caption: 'In a covalent bond two atoms share a pair of electrons. In water the oxygen atom shares one pair with each hydrogen atom, so oxygen has 8 outer electrons and each hydrogen has 2. Only the outer shells are drawn.', svg: svg(230, (() => {
    const x = (cx, cy) => `<g class="xx"><line x1="${cx - 5}" y1="${cy - 5}" x2="${cx + 5}" y2="${cy + 5}"/><line x1="${cx + 5}" y1="${cy - 5}" x2="${cx - 5}" y2="${cy + 5}"/></g>`;
    let g = `<circle class="shell" cx="320" cy="115" r="60"/><circle class="shell" cx="228" cy="115" r="46"/><circle class="shell" cx="412" cy="115" r="46"/>`;
    g += txt(320, 124, 'O', 'big') + txt(220, 124, 'H', 'big') + txt(420, 124, 'H', 'big');
    g += [[268, 104], [372, 104], [310, 58], [330, 58], [310, 172], [330, 172]].map(([a, b]) => dot(a, b, 5, 'e')).join('');
    g += x(268, 128) + x(372, 128);
    return g + txt(320, 218, '● oxygen electrons   × hydrogen electrons', 'k');
  })(), 'Dot-and-cross diagram of a water molecule')},

  'C7.3': {title: 'Making a soluble salt', caption: 'Add an excess of an insoluble base (or metal or carbonate) to warm acid so all the acid reacts. Filter off the excess solid, heat the filtrate until crystals start to form, then leave it to cool and crystallise. Filter, wash and dry the crystals.', svg: svg(185,
    [['1. React', 'excess base + warm acid'], ['2. Filter', 'remove excess solid'], ['3. Heat', 'until crystals start'], ['4. Cool', 'filter, wash, dry']].map(([a, b], i) => box(8 + i * 157, 30, 140, 70, a, i === 3 ? 'hl' : 'a', b)).join('')
    + [0, 1, 2].map(i => arr(148 + i * 157, 65, 163 + i * 157, 65)).join('')
    + txt(320, 140, 'copper(II) oxide + sulfuric acid → copper(II) sulfate + water', 'm'),
    'Four steps to make a soluble salt from an insoluble base and an acid')},

  'C11.5': {title: 'Alkane and alkene', caption: 'Alkanes such as ethane have only single C–C bonds: they are saturated. Alkenes such as ethene have a C=C double bond: they are unsaturated and turn bromine water from orange to colourless.', svg: svg(215, (() => {
    const b = (x1, y1, x2, y2, o = 0) => { const d = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / d, uy = (y2 - y1) / d; return `<g class="l"><line x1="${(x1 + ux * 13).toFixed(1)}" y1="${(y1 + uy * 13 + o).toFixed(1)}" x2="${(x2 - ux * 13).toFixed(1)}" y2="${(y2 - uy * 13 + o).toFixed(1)}"/></g>`; };
    const at = (x, y, s) => txt(x, y + 6, s, 'big');
    let g = at(130, 100, 'C') + at(200, 100, 'C') + at(70, 100, 'H') + at(260, 100, 'H') + at(130, 45, 'H') + at(130, 155, 'H') + at(200, 45, 'H') + at(200, 155, 'H');
    g += b(130, 100, 200, 100) + b(70, 100, 130, 100) + b(200, 100, 260, 100) + b(130, 45, 130, 100) + b(130, 100, 130, 155) + b(200, 45, 200, 100) + b(200, 100, 200, 155);
    g += at(450, 100, 'C') + at(520, 100, 'C') + at(400, 55, 'H') + at(400, 145, 'H') + at(570, 55, 'H') + at(570, 145, 'H');
    g += b(450, 100, 520, 100, -5) + b(450, 100, 520, 100, 5) + b(400, 55, 450, 100) + b(400, 145, 450, 100) + b(520, 100, 570, 55) + b(520, 100, 570, 145);
    return g + txt(165, 190, 'ethane, C₂H₆: single bonds only', 'k') + txt(485, 190, 'ethene, C₂H₄: one C=C double bond', 'k');
  })(), 'Displayed formulas of ethane and ethene')},

  'C12.4': {title: 'Choosing a separation method', caption: 'Pick the method from what you need to separate: an insoluble solid from a liquid by filtration; a dissolved solid by crystallisation; the solvent by simple distillation; liquids that mix by fractional distillation; coloured substances by chromatography.', svg: svg(250,
    [['insoluble solid from a liquid', 'filtration'], ['dissolved solid from a solution', 'crystallisation'], ['solvent from a solution', 'simple distillation'], ['liquids that mix (miscible)', 'fractional distillation'], ['coloured substances, e.g. dyes', 'chromatography']]
      .map(([a, m], i) => box(20, 12 + i * 47, 330, 38, a, 'b') + arr(352, 31 + i * 47, 396, 31 + i * 47) + box(400, 12 + i * 47, 220, 38, m, 'a')).join(''),
    'Five kinds of mixture matched to filtration, crystallisation, simple and fractional distillation and chromatography')},

  /* ---------------- more physics ---------------- */
  'P1.5': {title: 'Load–extension graph (Extended)', caption: 'For a spring, extension is proportional to load up to the limit of proportionality: the graph is a straight line through the origin. The spring constant k = F ÷ x. Beyond the limit the line curves.', svg: svg(230,
    axes(80, 20, 480, 170, 'extension / m', 'load / N') + `<path class="curve" d="M80 190 L380 74 Q450 50 550 42"/>` + dot(380, 74, 6)
    + `<g class="l"><line x1="330" y1="46" x2="372" y2="68"/></g>` + txt(300, 40, 'limit of proportionality', 'k') + txt(300, 160, 'straight line: load ∝ extension', 'k'),
    'A straight line through the origin that curves after the limit of proportionality')},

  'P1.6': {title: 'Where the energy goes: a filament lamp', caption: 'Energy is conserved: 100 J in means 100 J out. Only 10 J is transferred usefully as light; 90 J is wasted heating the surroundings. Efficiency = useful energy output ÷ total energy input × 100% = 10%.', svg: svg(225,
    `<g class="a"><rect x="30" y="60" width="262" height="100"/><rect x="290" y="60" width="300" height="10"/></g><g class="c"><path d="M290 70 H370 A90 90 0 0 1 460 160 V215 H370 V160 H290 Z"/></g>`
    + txt(160, 106, 'electrical energy in', 'h') + txt(160, 126, '100 J', 'big') + txt(450, 50, 'light (useful) 10 J', 'k') + txt(470, 196, 'thermal (wasted) 90 J', 'k', 'start'),
    'An energy flow diagram: 100 J in, 10 J light out and 90 J wasted as heat')},

  'P2.3': {title: 'Conduction, convection and radiation', caption: 'Conduction: energy passes through a solid as particles vibrate (and, in metals, free electrons move). Convection: in liquids and gases, warmer fluid expands, becomes less dense and rises; cooler fluid sinks. Radiation: infrared waves need no medium.', svg: svg(220,
    `<g class="b"><rect x="10" y="10" width="200" height="170" rx="12"/><rect x="220" y="10" width="200" height="170" rx="12"/><rect x="430" y="10" width="200" height="170" rx="12"/></g>`
    + `<g class="c"><rect x="30" y="75" width="160" height="34" rx="6"/></g>` + [0, 1, 2, 3, 4, 5, 6, 7].map(k => dot(45 + k * 19, 92, 6)).join('') + arr(40, 132, 180, 132, 'l big') + txt(110, 156, 'vibrations passed along', 's')
    + `<g class="vac"><rect x="250" y="45" width="140" height="115" rx="10"/></g>` + arr(320, 145, 320, 62, 'l big') + arr(270, 62, 270, 145) + arr(370, 62, 370, 145) + txt(320, 30, 'hot rises, cool sinks', 's') + txt(320, 172, 'heat', 'k')
    + `<circle class="sun" cx="470" cy="95" r="24"/>` + [72, 95, 118].map(y => `<path class="wave" d="M505 ${y} q 8 -8 16 0 t 16 0 t 16 0 t 16 0 t 16 0 t 16 0"/>`).join('') + txt(530, 160, 'infrared: no medium needed', 's')
    + txt(110, 208, 'Conduction', 'h') + txt(320, 208, 'Convection', 'h') + txt(530, 208, 'Radiation', 'h'),
    'Three panels: a heated rod, a convection current in water and the Sun radiating infrared')},

  'P3.2': {title: 'Refraction through a glass block', caption: 'Light slows down as it enters glass and bends towards the normal; it speeds up as it leaves and bends away from the normal. The angle of incidence i and angle of refraction r are measured from the normal. Refractive index n = sin i ÷ sin r (Extended).', svg: svg(240,
    `<g class="glass"><rect x="200" y="70" width="240" height="100"/></g><line class="dash" x1="280" y1="30" x2="280" y2="110"/><line class="dash" x1="340" y1="130" x2="340" y2="210"/>`
    + arr(200, 10, 279, 69, 'l ra') + arr(280, 70, 339, 169, 'l ra') + arr(340, 170, 420, 230, 'l ra')
    + txt(266, 52, 'i', 'h') + txt(290, 106, 'r', 'h') + txt(292, 30, 'normal', 'k', 'start') + txt(560, 50, 'air', 'k') + txt(400, 150, 'glass', 'k')
    + txt(452, 110, 'bends towards the normal', 'k', 'start') + txt(452, 200, 'bends away as it leaves', 'k', 'start'),
    'A ray bending towards the normal entering a glass block and away from it leaving')},

  'P4.5': {title: 'A transformer (Extended)', caption: 'An alternating current in the primary coil makes a changing magnetic field in the soft iron core, which induces an alternating e.m.f. in the secondary coil. Vp ÷ Vs = Np ÷ Ns: more turns on the secondary gives a step-up transformer.', svg: svg(235, (() => {
    let g = `<path class="core" fill-rule="evenodd" d="M200 30h240v170H200z M240 70h160v90H240z"/>` + txt(320, 120, 'soft iron core', 'k');
    for (let k = 0; k < 5; k++) g += `<line class="coil" x1="188" y1="${52 + k * 30}" x2="252" y2="${64 + k * 30}"/>`;
    for (let k = 0; k < 10; k++) g += `<line class="coil" x1="388" y1="${42 + k * 15.5}" x2="452" y2="${52 + k * 15.5}"/>`;
    return g + txt(100, 96, 'primary coil', 'h') + txt(100, 118, 'Np turns, Vp', 'k') + txt(100, 140, 'a.c. in', 'k')
      + txt(545, 96, 'secondary coil', 'h') + txt(545, 118, 'Ns turns, Vs', 'k') + txt(545, 140, 'more turns: step-up', 'k') + txt(320, 226, 'Vp ÷ Vs = Np ÷ Ns', 'm');
  })(), 'A transformer with few turns on the primary coil and more on the secondary coil')},

  'P5.1': {title: 'Nuclide notation', caption: 'The nucleon number A (top) is the number of protons plus neutrons; the proton number Z (bottom) is the number of protons. Neutrons = A − Z, so carbon-14 has 6 protons and 8 neutrons.', svg: svg(190,
    txt(330, 70, '14', 'big', 'end') + txt(330, 128, '6', 'big', 'end') + txt(338, 118, 'C', 'huge', 'start')
    + arr(440, 58, 336, 62) + txt(446, 54, 'nucleon number A', 'h', 'start') + txt(446, 74, 'protons + neutrons', 'k', 'start')
    + arr(196, 122, 304, 122) + txt(190, 118, 'proton number Z', 'h', 'end') + txt(190, 138, 'number of protons', 'k', 'end')
    + txt(320, 176, 'carbon-14: 6 protons, 14 − 6 = 8 neutrons', 'k'),
    'Carbon-14 written in nuclide notation with the nucleon and proton numbers labelled')},
  /* ---------------- batch 2 ---------------- */
  'B1.1': {title: 'Seven characteristics of life', caption: 'All living organisms show movement, respiration, sensitivity, growth, reproduction, excretion and nutrition. The first letters spell MRS GREN, a quick way to remember them.', svg: svg(225, (() => {
    const L = ['Movement', 'Respiration', 'Sensitivity', 'Growth', 'Reproduction', 'Excretion', 'Nutrition'];
    const P = L.map((s, k) => { const a = -Math.PI / 2 + k * 2 * Math.PI / 7; return [Math.round(320 + 240 * Math.cos(a)), Math.round(112 + 86 * Math.sin(a)), s]; });
    return P.map(([x, y]) => `<g class="l"><line x1="320" y1="112" x2="${x}" y2="${y}"/></g>`).join('') + box(245, 90, 150, 44, 'Living things', 'hl') + P.map(([x, y, s]) => box(x - 64, y - 18, 128, 36, s, 'a')).join('');
  })(), 'Seven boxes around Living things: movement, respiration, sensitivity, growth, reproduction, excretion, nutrition')},

  'B4.1': {title: 'Food tests', caption: 'Starch: iodine solution turns from orange-brown to blue-black. Reducing sugar: heat with Benedict’s solution; blue turns green, yellow, orange or brick-red. Protein: biuret solution turns from blue to purple. Fats and oils: shake with ethanol, then add water; a cloudy white emulsion forms.', svg: svg(230,
    txt(100, 22, 'Food', 'k') + txt(290, 22, 'Test', 'k') + txt(500, 22, 'Positive result', 'k')
    + [['Starch', 'iodine solution', '#e8a33d', '#1f2340', 'blue-black'], ['Reducing sugar', 'Benedict’s, then heat', '#3b7dd8', '#b5482a', 'brick-red'], ['Protein', 'biuret solution', '#3b7dd8', '#7b3fa0', 'purple'], ['Fats and oils', 'ethanol, then water', '#eef6fa', '#fbfbf7', 'cloudy white']]
      .map(([f, t, c1, c2, r], i) => { const y = 34 + i * 48; return box(20, y, 160, 38, f, 'a') + box(190, y, 200, 38, t, 'b') + `<rect x="410" y="${y + 4}" width="36" height="30" rx="8" fill="${c1}" stroke="#c9d3c4"/>` + arr(450, y + 19, 476, y + 19) + `<rect x="480" y="${y + 4}" width="36" height="30" rx="8" fill="${c2}" stroke="#c9d3c4"/>` + txt(526, y + 24, r, 'k', 'start'); }).join(''),
    'A table of the four food tests with the colour change for a positive result')},

  'B8.1': {title: 'Xylem and phloem', caption: 'In a stem the vascular bundles form a ring near the outside. Xylem, on the inside of each bundle, carries water and mineral ions and helps support the plant; phloem, on the outside, carries sucrose and amino acids.', svg: svg(235, (() => {
    let g = `<g class="cell"><ellipse cx="170" cy="112" rx="98" ry="98"/></g>`;
    for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, c = Math.cos(a), s = Math.sin(a); g += `<ellipse class="xyl" cx="${(170 + 52 * c).toFixed(1)}" cy="${(112 + 52 * s).toFixed(1)}" rx="11" ry="11"/><ellipse class="phl" cx="${(170 + 74 * c).toFixed(1)}" cy="${(112 + 74 * s).toFixed(1)}" rx="9" ry="9"/>`; }
    return g + `<g class="l"><line x1="224" y1="108" x2="300" y2="74"/><line x1="245" y1="118" x2="300" y2="156"/></g>`
      + box(302, 46, 318, 56, 'Xylem (inside)', 'blue', 'water and mineral ions; support') + box(302, 128, 318, 56, 'Phloem (outside)', 'c', 'sucrose and amino acids')
      + txt(170, 228, 'stem cross-section', 'k');
  })(), 'A stem cross-section with a ring of vascular bundles, xylem inside and phloem outside')},

  'B9.4': {title: 'What blood is made of', caption: 'Red blood cells carry oxygen using haemoglobin. White blood cells defend the body: phagocytes engulf pathogens and lymphocytes make antibodies. Platelets help blood clot. Plasma carries dissolved substances such as carbon dioxide, urea, nutrients and hormones.', svg: svg(195,
    `<ellipse class="rbc" cx="85" cy="68" rx="44" ry="30"/><ellipse class="rbc2" cx="85" cy="68" rx="18" ry="11"/>`
    + `<circle class="wbc" cx="245" cy="68" r="34"/>` + [[232, 60], [250, 56], [258, 74], [240, 78]].map(([x, y]) => `<circle class="nucl" cx="${x}" cy="${y}" r="9"/>`).join('')
    + [[390, 55], [418, 70], [400, 88], [428, 48]].map(([x, y]) => `<ellipse class="plt" cx="${x}" cy="${y}" rx="8" ry="5"/>`).join('')
    + `<rect class="plasma" x="520" y="38" width="90" height="60" rx="10"/>`
    + [[85, 'Red blood cells', 'carry oxygen', '(haemoglobin)'], [245, 'White blood cells', 'phagocytosis and', 'antibodies'], [405, 'Platelets', 'blood clotting', ''], [565, 'Plasma', 'carries CO₂, urea,', 'nutrients, hormones']]
      .map(([x, a, b, c]) => txt(x, 130, a, 'h') + txt(x, 152, b, 's') + (c ? txt(x, 168, c, 's') : '')).join(''),
    'Red blood cells, a white blood cell, platelets and plasma with their jobs')},

  'B10.1': {title: 'How the body keeps pathogens out', caption: 'Skin, hairs in the nose, mucus and stomach acid stop most pathogens getting in. If they do get in, white blood cells destroy them by phagocytosis and by making antibodies.', svg: svg(200,
    txt(320, 24, 'Barriers stop most pathogens getting in', 'k')
    + [['Skin', 'physical barrier'], ['Nose hairs', 'trap particles'], ['Mucus', 'traps pathogens'], ['Stomach acid', 'kills pathogens']].map(([a, b], i) => box(15 + i * 155, 36, 140, 56, a, 'a', b)).join('')
    + arr(320, 96, 320, 126) + txt(332, 116, 'if pathogens get in', 'k', 'start') + box(160, 130, 320, 56, 'White blood cells', 'hl', 'phagocytosis and antibody production'),
    'Four barriers to pathogens, then white blood cells as the second line of defence')},

  'B16.2': {title: 'Mitosis and meiosis (Extended)', caption: 'Mitosis gives two genetically identical cells with the same chromosome number: it is used for growth, repair, replacing cells and asexual reproduction. Meiosis is reduction division: it halves the chromosome number from diploid to haploid and gives genetically different gametes.', svg: svg(220,
    `<g class="cell"><ellipse cx="160" cy="44" rx="30" ry="30"/><ellipse cx="105" cy="140" rx="26" ry="26"/><ellipse cx="215" cy="140" rx="26" ry="26"/></g>` + txt(160, 49, 'diploid', 's') + txt(105, 145, 'diploid', 's') + txt(215, 145, 'diploid', 's')
    + arr(145, 74, 115, 112) + arr(175, 74, 205, 112)
    + `<g class="cell"><ellipse cx="480" cy="44" rx="30" ry="30"/>${[405, 455, 505, 555].map(x => `<ellipse cx="${x}" cy="140" rx="21" ry="21"/>`).join('')}</g>` + txt(480, 49, 'diploid', 's') + [405, 455, 505, 555].map(x => txt(x, 144, 'n', 'h')).join('')
    + [405, 455, 505, 555].map(x => arr(480 + (x - 480) * .25, 76, x, 117)).join('')
    + txt(160, 190, 'Mitosis', 'h') + txt(160, 210, 'two identical cells', 's') + txt(480, 190, 'Meiosis', 'h') + txt(480, 210, 'four haploid gametes, all different', 's'),
    'Mitosis makes two identical diploid cells; meiosis makes four different haploid gametes')},

  'C2.1': {title: 'Elements, compounds and mixtures', caption: 'An element contains only one type of atom. A compound contains two or more elements chemically bonded in fixed proportions. A mixture contains substances that are not chemically joined, so it can be separated by physical methods.', svg: svg(215, (() => {
    let g = `<g class="b"><rect x="15" y="15" width="190" height="140" rx="12"/><rect x="225" y="15" width="190" height="140" rx="12"/><rect x="435" y="15" width="190" height="140" rx="12"/></g>`;
    const spots = [[45, 45], [100, 40], [160, 50], [60, 100], [120, 95], [170, 120], [80, 135]];
    g += spots.map(([x, y]) => dot(x, y, 11, 'sp1')).join('');
    g += spots.slice(0, 6).map(([x, y]) => dot(x + 210, y, 11, 'sp1') + dot(x + 228, y, 8, 'sp2')).join('');
    g += [[45, 45], [160, 50], [120, 95], [80, 135]].map(([x, y]) => dot(x + 420, y, 11, 'sp1')).join('') + [[100, 40], [60, 100], [170, 120]].map(([x, y]) => dot(x + 412, y, 10, 'sp3') + dot(x + 432, y, 10, 'sp3')).join('');
    return g + txt(110, 182, 'Element', 'h') + txt(110, 202, 'one type of atom', 's') + txt(320, 182, 'Compound', 'h') + txt(320, 202, 'elements chemically joined', 's') + txt(530, 182, 'Mixture', 'h') + txt(530, 202, 'not chemically joined', 's');
  })(), 'Particle pictures of an element, a compound and a mixture')},

  'C6.3': {title: 'Redox: oxidation and reduction together', caption: 'When hydrogen is passed over heated copper(II) oxide, the copper(II) oxide loses oxygen (it is reduced) and the hydrogen gains oxygen (it is oxidised). Both happen at once, so it is a redox reaction.', svg: svg(190,
    txt(170, 98, 'CuO', 'big') + txt(222, 98, '+', 'big') + txt(270, 98, 'H₂', 'big') + txt(322, 98, '→', 'big') + txt(375, 98, 'Cu', 'big') + txt(424, 98, '+', 'big') + txt(470, 98, 'H₂O', 'big')
    + `<g class="l"><path class="open" d="M170 70 V44 H375"/></g>` + arr(375, 44, 375, 70) + txt(272, 34, 'loses oxygen: reduced', 'k')
    + `<g class="l"><path class="open" d="M270 108 V134 H470"/></g>` + arr(470, 134, 470, 109) + txt(370, 154, 'gains oxygen: oxidised', 'k')
    + txt(320, 180, 'Extended: oxidation is loss of electrons; reduction is gain of electrons.', 's'),
    'Copper oxide plus hydrogen gives copper plus water, with copper oxide reduced and hydrogen oxidised')},

  'C8.3': {title: 'The halogens', caption: 'Chlorine is a pale yellow-green gas, bromine a red-brown liquid and iodine a grey-black solid at room temperature. Down Group VII the density increases and the reactivity decreases. All exist as diatomic molecules.', svg: svg(200,
    [[90, 'Chlorine, Cl₂', 'pale yellow-green gas', '#dbe98f'], [240, 'Bromine, Br₂', 'red-brown liquid', '#8b2a12'], [390, 'Iodine, I₂', 'grey-black solid', '#34343e']]
      .map(([x, n, s, c]) => `<rect x="${x - 38}" y="20" width="76" height="76" rx="16" fill="${c}" stroke="#c9d3c4"/>` + txt(x, 126, n, 'h') + txt(x, 146, s, 's')).join('')
    + arr(480, 24, 480, 170, 'l big') + txt(496, 60, 'down the group:', 'k', 'start') + txt(496, 86, 'density increases', 'h', 'start') + txt(496, 110, 'reactivity', 'h', 'start') + txt(496, 128, 'decreases', 'h', 'start'),
    'Chlorine, bromine and iodine with their colours and states, and the trends down the group')},

  'C10.2': {title: 'Clean air and pollutants', caption: 'Clean, dry air is about 78% nitrogen and 21% oxygen; the rest is noble gases and carbon dioxide. Pollutants from burning fuels, farming and car engines cause global warming, acid rain and health problems.', svg: svg(200,
    `<g class="a"><rect x="20" y="56" width="468" height="54"/></g><g class="blue"><rect x="488" y="56" width="126" height="54"/></g><g class="c"><rect x="614" y="56" width="8" height="54"/></g>`
    + txt(254, 89, 'nitrogen 78%', 'h') + txt(551, 89, 'oxygen 21%', 'h') + `<g class="l"><line x1="618" y1="52" x2="612" y2="38"/></g>` + txt(618, 30, 'noble gases and carbon dioxide, about 1%', 'k', 'end')
    + txt(320, 148, 'Carbon dioxide and methane: global warming.   Carbon monoxide: toxic.', 'k') + txt(320, 172, 'Sulfur dioxide and oxides of nitrogen: acid rain.   Particulates: lung problems.', 'k'),
    'A bar showing air as 78% nitrogen, 21% oxygen and about 1% other gases, with pollutant effects')},

  'C11.3': {title: 'Fractional distillation of petroleum', caption: 'Heated petroleum enters near the bottom of the column. The column is hotter at the bottom and cooler at the top, so each fraction condenses at a different height. Going up, the molecules have shorter chains and lower boiling points (Extended).', svg: svg(260,
    `<g class="b"><rect x="250" y="20" width="90" height="222" rx="10"/></g><g class="l">${[62, 104, 146, 188].map(y => `<line x1="250" y1="${y}" x2="340" y2="${y}"/>`).join('')}</g>`
    + [[42, 'refinery gas', 'heating and cooking'], [84, 'gasoline (petrol)', 'fuel for cars'], [126, 'naphtha', 'chemical feedstock'], [168, 'diesel oil (gas oil)', 'fuel for diesel engines'], [216, 'bitumen', 'making roads']]
      .map(([y, n, u]) => arr(340, y, 382, y) + txt(390, y - 1, n, 'h', 'start') + txt(390, y + 15, u, 's', 'start')).join('')
    + arr(130, 228, 248, 228) + txt(130, 218, 'heated petroleum', 'k') + txt(240, 38, 'cooler', 'k', 'end') + txt(240, 200, 'hotter', 'k', 'end')
    + txt(120, 100, 'Going up:', 'k') + txt(120, 120, 'shorter chains,', 'k') + txt(120, 140, 'lower boiling points', 'k'),
    'A fractionating column with refinery gas at the top and bitumen at the bottom')},

  'C12.5': {title: 'Tests for gases', caption: 'Hydrogen gives a squeaky pop with a lighted splint. Oxygen relights a glowing splint. Carbon dioxide turns limewater milky. Ammonia turns damp red litmus paper blue. Chlorine bleaches damp litmus paper.', svg: svg(250,
    [['hydrogen', 'lighted splint', 'squeaky pop'], ['oxygen', 'glowing splint', 'splint relights'], ['carbon dioxide', 'bubble through limewater', 'limewater turns milky'], ['ammonia', 'damp red litmus paper', 'turns blue'], ['chlorine', 'damp litmus paper', 'bleached white']]
      .map(([g, t, r], i) => { const y = 12 + i * 47; return box(20, y, 150, 38, g, 'a') + txt(184, y + 24, t, 'k', 'start') + arr(362, y + 19, 396, y + 19) + box(400, y, 220, 38, r, 'hl'); }).join(''),
    'Five gases with their test and positive result')},

  'P1.7': {title: 'Pressure, force and area', caption: 'Pressure = force ÷ area (p = F ÷ A). The same force on a small area gives a high pressure, which is why knives and pins are sharp. Spreading a force over a large area gives a low pressure, as with snowshoes and wide tyres.', svg: svg(215,
    arr(120, 18, 120, 64, 'l big') + txt(134, 36, 'F', 'h', 'start') + `<g class="a"><rect x="95" y="68" width="50" height="82" rx="4"/></g>`
    + arr(480, 58, 480, 104, 'l big') + txt(494, 76, 'F', 'h', 'start') + `<g class="a"><rect x="380" y="108" width="200" height="42" rx="4"/></g>`
    + `<g class="l"><line x1="40" y1="151" x2="600" y2="151"/></g>`
    + txt(120, 176, 'small area: high pressure', 'h') + txt(120, 196, 'e.g. knife edge, drawing pin', 's') + txt(480, 176, 'large area: low pressure', 'h') + txt(480, 196, 'e.g. snowshoes, tractor tyres', 's')
    + txt(320, 110, 'p = F ÷ A', 'm'),
    'The same force on a small area and on a large area')},

  'P3.4': {title: 'Sound waves', caption: 'Sound is made by vibrating objects and needs a medium to travel through. In air, sound is a longitudinal wave of compressions and rarefactions (Extended). Humans hear about 20 Hz to 20 kHz; a larger amplitude is louder and a higher frequency is higher pitched.', svg: svg(205, (() => {
    let g = `<g class="b"><rect x="22" y="72" width="22" height="46" rx="3"/><path d="M44 82 L70 56 V134 L44 108 Z"/></g>`;
    g += '<g class="snd">'; for (let k = 0; k < 66; k++) { const x = 92 + k * 8 + 14 * Math.sin(2 * Math.PI * k * 8 / 120); if (x < 615) g += `<line x1="${x.toFixed(1)}" y1="64" x2="${x.toFixed(1)}" y2="128"/>`; } g += '</g>';
    return g + txt(150, 50, 'compression', 's') + txt(390, 50, 'compression', 's') + txt(210, 150, 'rarefaction', 's') + txt(450, 150, 'rarefaction', 's')
      + arr(470, 176, 600, 176, 'l big') + txt(462, 180, 'wave travels', 'k', 'end') + txt(320, 200, 'Air particles vibrate back and forth along the direction the wave travels.', 's');
  })(), 'A loudspeaker sending out bands of compressions and rarefactions in air')},

  'P4.1': {title: 'Magnetic poles', caption: 'Unlike poles (N and S) attract; like poles (N and N, or S and S) repel. A magnet attracts magnetic materials such as iron, steel, nickel and cobalt, but not non-magnetic materials such as copper or plastic.', svg: svg(200, (() => {
    const mag = (x, y, left, right) => [[x, left], [x + 60, right]].map(([xx, p]) => `<rect x="${xx}" y="${y}" width="60" height="32" rx="${0}" fill="${p === 'N' ? '#e5484d' : '#4a6fd1'}"/>` + txt(xx + 30, y + 22, p, 'w')).join('');
    return mag(40, 40, 'N', 'S') + mag(220, 40, 'N', 'S') + arr(150, 26, 185, 26) + arr(260, 26, 225, 26) + txt(380, 62, 'unlike poles attract', 'h', 'start')
      + mag(40, 120, 'N', 'S') + mag(220, 120, 'S', 'N') + arr(185, 106, 150, 106) + arr(225, 106, 260, 106) + txt(380, 142, 'like poles repel', 'h', 'start')
      + txt(320, 190, 'Magnets attract iron, steel, nickel and cobalt, but not copper, aluminium or plastic.', 'k');
  })(), 'Two bar magnets attracting with unlike poles facing and two repelling with like poles facing')},
  /* ---------------- batch 3 ---------------- */
  'B2.2': {title: 'Magnification', caption: 'Magnification = image size ÷ actual size. Measure both in the same unit (usually mm) before dividing. Magnification has no unit: write it as ×100, for example. Extended: 1 mm = 1000 µm.', svg: svg(190,
    `<g class="a"><path d="M170 18 L292 172 L48 172 Z"/></g><g class="l"><line x1="109" y1="96" x2="231" y2="96"/><line x1="170" y1="96" x2="170" y2="172"/></g>`
    + txt(170, 78, 'I', 'big') + txt(130, 148, 'M', 'big') + txt(210, 148, 'A', 'big')
    + txt(340, 40, 'I = image size   M = magnification   A = actual size', 'k', 'start') + txt(340, 74, 'M = I ÷ A', 'm', 'start')
    + txt(340, 106, 'Example: image 50 mm, actual size 0.5 mm', 'k', 'start') + txt(340, 134, 'M = 50 ÷ 0.5 = ×100', 'm', 'start') + txt(340, 166, 'Cover the one you want to find.', 'k', 'start'),
    'A formula triangle with image size on top and magnification and actual size below')},

  'B3.3': {title: 'Active transport', caption: 'Active transport moves particles across a membrane from a lower to a higher concentration, against the concentration gradient. Carrier proteins in the membrane do this using energy from respiration. Root hair cells take up mineral ions this way.', svg: svg(215, (() => {
    let g = `<g class="b"><rect x="20" y="24" width="600" height="160" rx="14"/></g><g class="mem"><line x1="320" y1="24" x2="320" y2="184"/></g><g class="c"><rect x="302" y="80" width="36" height="52" rx="12"/></g>`;
    for (let k = 0; k < 5; k++) g += dot(60 + (k * 53) % 220, 50 + (k * 41) % 120, 6);
    for (let k = 0; k < 20; k++) g += dot(360 + (k * 47) % 240, 44 + (k * 31) % 130, 6);
    return g + txt(170, 16, 'lower concentration', 'h') + txt(470, 16, 'higher concentration', 'h') + arr(230, 106, 420, 106, 'l big') + txt(320, 72, 'carrier protein', 'k') + txt(320, 206, 'uses energy from respiration', 'k');
  })(), 'Particles carried through a membrane protein from low to high concentration')},

  'B7.3': {title: 'Digestive enzymes (Extended)', caption: 'Chemical digestion breaks large insoluble molecules into small soluble ones that can be absorbed. Amylase breaks starch into simple reducing sugars; proteases break proteins into amino acids; lipase breaks fats and oils into fatty acids and glycerol.', svg: svg(190,
    txt(85, 18, 'enzyme', 'k') + txt(255, 18, 'breaks down', 'k') + txt(495, 18, 'into', 'k')
    + [['Amylase', 'starch', 'simple reducing sugars'], ['Protease', 'protein', 'amino acids'], ['Lipase', 'fats and oils', 'fatty acids and glycerol']]
      .map(([e, s, p], i) => { const y = 30 + i * 54; return box(20, y, 130, 42, e, 'a') + box(180, y, 150, 42, s, 'b') + arr(332, y + 21, 366, y + 21) + box(370, y, 250, 42, p, 'hl'); }).join(''),
    'Amylase, protease and lipase with the molecules they break down and the products')},

  'B18.1': {title: 'Energy flow', caption: 'The Sun is the main source of energy for living things. Producers trap light energy and store it as chemical energy. It passes along food chains to consumers and decomposers, and at every stage some is transferred to the environment, mostly as heat.', svg: svg(200,
    `<circle class="sun" cx="62" cy="82" r="40"/>` + txt(62, 87, 'Sun', 'h') + arr(104, 82, 146, 82) + txt(125, 70, 'light', 's')
    + box(150, 58, 130, 48, 'Producers', 'a') + arr(282, 82, 326, 82) + txt(304, 70, 'food', 's') + box(330, 58, 130, 48, 'Consumers', 'a') + arr(462, 82, 496, 82) + txt(479, 70, 'dead', 's') + box(500, 58, 120, 48, 'Decomposers', 'a')
    + [215, 395, 560].map(x => arr(x, 108, x, 146, 'l')).join('') + `<g class="c"><rect x="150" y="150" width="470" height="32" rx="10"/></g>` + txt(385, 171, 'energy transferred to the environment as heat', 'k'),
    'Energy from the Sun to producers, consumers and decomposers, with heat lost at every stage')},

  'C1.2': {title: 'Gases diffuse at different rates (Extended)', caption: 'Ammonia and hydrogen chloride diffuse along the tube and react where they meet, forming a white ring of ammonium chloride. The ring forms nearer the hydrochloric acid end because ammonia has a lower relative molecular mass (17) than hydrogen chloride (36.5), so it diffuses faster.', svg: svg(200,
    `<g class="b"><rect x="60" y="80" width="520" height="40" rx="8"/></g><g class="c"><rect x="60" y="80" width="26" height="40" rx="6"/><rect x="554" y="80" width="26" height="40" rx="6"/></g><rect class="nh4" x="364" y="81" width="14" height="38"/>`
    + arr(90, 62, 350, 62) + txt(220, 52, 'ammonia, NH₃ (Mr 17): faster', 'k') + arr(550, 62, 392, 62) + txt(471, 52, 'HCl (Mr 36.5): slower', 'k')
    + txt(73, 140, 'ammonia', 's') + txt(567, 140, 'hydrochloric acid', 's') + txt(371, 148, 'white ring forms here', 'k') + txt(320, 186, 'Lower Mr means faster diffusion.', 'h'),
    'A tube with ammonia at one end and hydrochloric acid at the other and a white ring nearer the acid end')},

  'C2.7': {title: 'Metallic bonding (Extended)', caption: 'A metal is a giant lattice of positive ions in a “sea” of delocalised electrons. The attraction between the ions and the electrons is the metallic bond. The electrons can move, so metals conduct electricity; the layers of ions can slide, so metals are malleable and ductile.', svg: svg(200, (() => {
    let g = '';
    for (let j = 0; j < 3; j++) for (let i = 0; i < 6; i++) { const x = 60 + i * 72, y = 42 + j * 58; g += `<circle class="cat" cx="${x}" cy="${y}" r="21"/>` + txt(x, y + 6, '+', 'h'); if (i < 5) g += dot(x + 36 + (j % 2 ? 6 : -6), y + (i % 2 ? 22 : -18), 4.5, 'e'); }
    return g + txt(470, 60, 'positive metal ions', 'k', 'start') + txt(470, 102, 'sea of delocalised', 'k', 'start') + txt(470, 120, 'electrons (blue)', 'k', 'start') + txt(470, 162, 'electrons move:', 'k', 'start') + txt(470, 180, 'metals conduct', 'k', 'start');
  })(), 'Rows of positive ions with delocalised electrons between them')},

  'C8.2': {title: 'The alkali metals', caption: 'Lithium, sodium and potassium are soft metals that react with water to form an alkaline hydroxide and hydrogen. Down Group I the melting point decreases, the density increases and the reactivity with water increases.', svg: svg(200,
    [[90, 'Li', 'lithium'], [240, 'Na', 'sodium'], [390, 'K', 'potassium']].map(([x, s, n]) => `<rect x="${x - 38}" y="20" width="76" height="76" rx="16" fill="#d8dee3" stroke="#9aa6b0"/>` + txt(x, 66, s, 'big') + txt(x, 124, n, 'h')).join('')
    + txt(240, 160, 'metal + water → metal hydroxide + hydrogen', 'k')
    + arr(480, 24, 480, 170, 'l big') + txt(496, 50, 'down the group:', 'k', 'start') + txt(496, 78, 'melting point', 'k', 'start') + txt(496, 94, 'decreases', 'h', 'start') + txt(496, 122, 'density increases', 'h', 'start') + txt(496, 150, 'reactivity', 'h', 'start') + txt(496, 168, 'increases', 'h', 'start'),
    'Lithium, sodium and potassium with the trends down Group I')},

  'C9.3': {title: 'Why alloys are harder (Extended)', caption: 'In a pure metal the ions are all the same size, so the layers slide over each other easily. In an alloy, atoms of a different size disrupt the layers so they cannot slide as easily: the alloy is harder and stronger.', svg: svg(215, (() => {
    let g = '';
    for (let j = 0; j < 4; j++) for (let i = 0; i < 7; i++) g += `<circle class="an" cx="${48 + i * 36}" cy="${40 + j * 34}" r="16"/>`;
    const big = [[1, 1], [4, 2], [2, 3], [5, 0]];
    for (let j = 0; j < 4; j++) for (let i = 0; i < 7; i++) { const b = big.some(([a, c]) => a === i && c === j); g += `<circle class="${b ? 'sp1' : 'an'}" cx="${368 + i * 36}" cy="${40 + j * 34}" r="${b ? 22 : 16}"/>`; }
    return g + arr(40, 168, 290, 168, 'l big') + txt(160, 192, 'Pure metal: layers slide easily', 'h') + txt(480, 192, 'Alloy: layers cannot slide easily', 'h');
  })(), 'A regular lattice of identical atoms beside an alloy lattice with larger atoms mixed in')},

  'C9.5': {title: 'What iron needs to rust', caption: 'Iron rusts only when both oxygen (from the air) and water are present. Barrier methods such as painting, greasing and coating with plastic stop rusting by keeping out oxygen and water.', svg: svg(215, (() => {
    const tube = x => `<g class="b"><path d="M${x - 28} 20 V130 a28 28 0 0 0 56 0 V20"/></g>`;
    const water = x => `<path class="water" d="M${x - 26} 88 V130 a26 26 0 0 0 52 0 V88 Z"/>`;
    let g = tube(120) + water(120) + `<line class="nail rust" x1="120" y1="36" x2="120" y2="140"/>`;
    g += tube(320) + water(320) + `<rect class="oil" x="294" y="80" width="52" height="10"/><line class="nail" x1="320" y1="36" x2="320" y2="140"/>`;
    g += tube(520) + `<rect class="bung" x="490" y="12" width="60" height="16" rx="4"/>` + [[506, 148], [520, 152], [534, 147], [512, 138], [528, 139]].map(([a, b]) => dot(a, b, 6, 'sol')).join('') + `<line class="nail" x1="520" y1="30" x2="520" y2="116"/>`;
    return g + txt(120, 185, 'air and water', 'h') + txt(120, 205, 'rusts', 'k') + txt(320, 185, 'water, no air', 'h') + txt(320, 205, 'boiled water, oil layer: no rust', 's')
      + txt(520, 185, 'air, no water', 'h') + txt(520, 205, 'drying agent: no rust', 's');
  })(), 'Three test tubes: a nail in air and water rusts, a nail in water with no air and a nail in dry air do not')},

  'C10.1': {title: 'Treating drinking water', caption: 'Domestic water is treated by sedimentation and filtration to remove solids, by carbon to remove tastes and odours, and by chlorination to kill microbes (pathogens).', svg: svg(150,
    [['Sedimentation', 'solids settle'], ['Filtration', 'removes solids'], ['Carbon', 'removes tastes, odours'], ['Chlorination', 'kills microbes']].map(([a, b], i) => box(8 + i * 157, 30, 140, 64, a, i === 3 ? 'hl' : 'a', b)).join('')
    + [0, 1, 2].map(i => arr(148 + i * 157, 62, 163 + i * 157, 62)).join('') + txt(320, 130, 'river or reservoir water  →  clean water to homes', 'k'),
    'Four steps of water treatment: sedimentation, filtration, carbon and chlorination')},

  'C11.7': {title: 'Making poly(ethene)', caption: 'Polymers are large molecules made from many small monomers. In addition polymerisation the C=C double bond in each ethene molecule opens up and the monomers join into one long chain: poly(ethene).', svg: svg(180, (() => {
    let g = [[50, 50], [130, 80], [70, 115], [170, 40], [190, 110]].map(([x, y]) => dot(x, y, 12, 'sp3') + dot(x + 22, y, 12, 'sp3') + `<g class="l"><line x1="${x + 6}" y1="${y - 4}" x2="${x + 16}" y2="${y - 4}"/><line x1="${x + 6}" y1="${y + 4}" x2="${x + 16}" y2="${y + 4}"/></g>`).join('');
    g += arr(240, 80, 300, 80, 'l big');
    g += `<g class="l"><line x1="320" y1="80" x2="620" y2="80"/></g>` + [...Array(12).keys()].map(k => dot(326 + k * 26, 80, 11, 'sp3')).join('');
    return g + txt(120, 160, 'many ethene monomers', 'h') + txt(470, 160, 'one long chain: poly(ethene)', 'h') + txt(470, 120, 'the C=C bond opens up', 'k');
  })(), 'Separate ethene molecules joining into one long poly(ethene) chain')},

  'P1.3': {title: 'Mass and weight', caption: 'Mass is the amount of matter in an object, in kg; it is the same everywhere. Weight is the gravitational force on it, in N: W = m × g. Near the Earth’s surface g ≈ 9.8 N/kg; on the Moon g is much smaller, so the same mass weighs less.', svg: svg(210,
    `<g class="b"><rect x="20" y="10" width="290" height="160" rx="14"/><rect x="330" y="10" width="290" height="160" rx="14"/></g>`
    + box(115, 40, 100, 44, 'm = 60 kg', 'a') + arr(165, 86, 165, 160, 'l big') + txt(178, 132, 'W = 588 N', 'h', 'start')
    + box(425, 40, 100, 44, 'm = 60 kg', 'a') + arr(475, 86, 475, 108, 'l big') + txt(488, 102, 'W = 96 N', 'h', 'start')
    + txt(165, 194, 'On Earth: g = 9.8 N/kg', 'k') + txt(475, 194, 'On the Moon: g = 1.6 N/kg', 'k'),
    'The same 60 kg mass weighs 588 N on Earth and 96 N on the Moon')},

  'P4.4': {title: 'How a fuse and earth wire keep you safe', caption: 'The fuse is in the live wire. If a fault connects the live wire to the metal case, a large current flows through the earth wire to the ground; the fuse melts and cuts off the supply, so the case does not stay live. Choose a fuse rating just above the normal current.', svg: svg(205,
    `<g class="b"><rect x="20" y="30" width="100" height="140" rx="12"/><rect x="420" y="30" width="200" height="140" rx="12"/></g>` + txt(70, 104, 'plug', 'h') + txt(520, 56, 'metal case', 'h')
    + `<line x1="120" y1="72" x2="470" y2="72" stroke="#8a5a2b" stroke-width="4"/><line x1="120" y1="108" x2="470" y2="108" stroke="#4a6fd1" stroke-width="4"/><line x1="120" y1="144" x2="420" y2="144" stroke="#4f9a4f" stroke-width="4" stroke-dasharray="10 6"/>`
    + `<g class="c"><rect x="210" y="62" width="56" height="20" rx="5"/></g>` + txt(238, 54, 'fuse', 'k') + dot(420, 144, 6) + box(470, 80, 120, 40, 'heater', 'hl')
    + txt(130, 66, 'live', 'k', 'start') + txt(130, 102, 'neutral', 'k', 'start') + txt(130, 138, 'earth', 'k', 'start')
    + txt(320, 196, 'Fault: live touches the case → big current to earth → fuse melts.', 'k'),
    'A plug wired to an appliance with the fuse in the live wire and the earth wire on the metal case')},
  /* ---------------- batch 4 ---------------- */
  'B7.1': {title: 'A balanced diet', caption: 'A balanced diet has all the nutrients in the right amounts. Lack of vitamin C causes scurvy; lack of vitamin D (or calcium) causes rickets.', svg: svg(232,
    [['Carbohydrates', 'energy'], ['Fats and oils', 'energy store, insulation'], ['Proteins', 'growth and repair'], ['Vitamin C', 'prevents scurvy'], ['Vitamin D', 'strong bones; prevents rickets'], ['Calcium', 'bones and teeth'], ['Iron', 'haemoglobin in red cells'], ['Fibre', 'keeps food moving in the gut'], ['Water', 'solvent; transport']]
      .map(([a, b], i) => box(15 + (i % 3) * 206, 14 + Math.floor(i / 3) * 72, 196, 62, a, 'a', b)).join(''),
    'Nine nutrients with what each does in the body')},

  'B8.2': {title: 'A root hair cell', caption: 'Root hair cells have a long, thin extension that gives a large surface area for taking up water and mineral ions. Water then passes through the root cortex cells to the xylem, up the stem and into the mesophyll cells of the leaf.', svg: svg(215,
    [[250, 100, 18], [360, 94, 20], [470, 100, 18], [555, 150, 20], [260, 192, 17], [380, 194, 19], [500, 192, 17]].map(([x, y, r]) => `<circle class="soil" cx="${x}" cy="${y}" r="${r}"/>`).join('')
    + arr(305, 40, 305, 132) + arr(425, 40, 425, 132) + txt(365, 26, 'water and mineral ions enter here', 'k')
    + `<g class="cell"><rect x="40" y="112" width="190" height="76" rx="12"/><rect x="200" y="138" width="330" height="24" rx="12"/></g>` + dot(110, 150, 16, 'nucl')
    + txt(380, 154, 'long, thin root hair: large surface area', 'k') + txt(135, 206, 'root hair cell', 'h'),
    'A root hair cell with its long extension between soil particles')},

  'B15.3': {title: 'Parts of an insect-pollinated flower', caption: 'Stamens (anther and filament) make pollen; the carpel (stigma, style and ovary) receives it. Large, brightly coloured petals attract insects; sepals protect the bud. Pollination is the transfer of pollen from an anther to a stigma; ovules in the ovary become seeds.', svg: svg(260,
    `<path class="petal" d="M300 205 Q200 195 168 105 Q240 118 306 190 Z"/><path class="petal" d="M340 205 Q440 195 472 105 Q400 118 334 190 Z"/>`
    + `<path class="sepal" d="M302 214 Q262 226 236 206 Q270 204 304 206 Z"/><path class="sepal" d="M338 214 Q378 226 404 206 Q370 204 336 206 Z"/>`
    + `<g class="l"><line x1="320" y1="218" x2="320" y2="256"/><line x1="292" y1="200" x2="262" y2="104"/><line x1="348" y1="200" x2="378" y2="104"/><line x1="320" y1="176" x2="320" y2="92"/></g>`
    + `<ellipse class="anther" cx="260" cy="98" rx="14" ry="8"/><ellipse class="anther" cx="380" cy="98" rx="14" ry="8"/><ellipse class="stig" cx="320" cy="86" rx="16" ry="7"/><ellipse class="ovary" cx="320" cy="196" rx="28" ry="24"/>`
    + [[310, 190], [330, 190], [320, 204]].map(([x, y]) => dot(x, y, 5, 'ovule')).join('')
    + `<g class="l">${[[150, 66, 250, 96], [150, 150, 276, 156], [150, 128, 200, 128], [150, 216, 252, 212], [490, 72, 336, 86], [490, 128, 324, 128], [490, 186, 348, 192], [490, 230, 322, 206]].map(([a, b, c, d]) => `<line class="dash" x1="${a}" y1="${b}" x2="${c}" y2="${d}"/>`).join('')}</g>`
    + txt(144, 70, 'anther', 'k', 'end') + txt(144, 154, 'filament', 'k', 'end') + txt(144, 132, 'petal', 'k', 'end') + txt(144, 220, 'sepal', 'k', 'end')
    + txt(496, 76, 'stigma', 'k', 'start') + txt(496, 132, 'style', 'k', 'start') + txt(496, 190, 'ovary', 'k', 'start') + txt(496, 234, 'ovule', 'k', 'start'),
    'A half-flower with petals, sepals, stamens and the carpel labelled')},

  'B16.1': {title: 'Chromosomes, genes and DNA', caption: 'The nucleus contains chromosomes. Chromosomes are made of DNA, which carries genetic information. A gene is a length of DNA that codes for a protein; different versions of a gene are called alleles.', svg: svg(215, (() => {
    let g = `<circle class="nucl" cx="90" cy="92" r="62"/>` + [[70, 70], [110, 80], [85, 115]].map(([x, y]) => `<g class="chr"><line x1="${x - 9}" y1="${y - 13}" x2="${x + 9}" y2="${y + 13}"/><line x1="${x + 9}" y1="${y - 13}" x2="${x - 9}" y2="${y + 13}"/></g>`).join('');
    g += arr(158, 92, 216, 92) + `<g class="chr big"><line x1="255" y1="42" x2="305" y2="142"/><line x1="305" y1="42" x2="255" y2="142"/></g><rect class="gband" x="252" y="56" width="24" height="12" transform="rotate(63 264 62)"/>`;
    g += arr(330, 62, 388, 82);
    const s = (ph) => { let d = ''; for (let x = 390; x <= 620; x += 5) d += `${x === 390 ? 'M' : 'L'}${x} ${(92 + 24 * Math.sin((x - 390) / 80 * 2 * Math.PI + ph)).toFixed(1)}`; return d; };
    for (let x = 395; x <= 615; x += 10) g += `<line class="rung" x1="${x}" y1="${(92 + 24 * Math.sin((x - 390) / 80 * 2 * Math.PI)).toFixed(1)}" x2="${x}" y2="${(92 + 24 * Math.sin((x - 390) / 80 * 2 * Math.PI + Math.PI)).toFixed(1)}"/>`;
    g += `<path class="strand" d="${s(0)}"/><path class="strand" d="${s(Math.PI)}"/>`;
    return g + txt(90, 178, 'nucleus', 'h') + txt(90, 198, 'contains chromosomes', 's') + txt(280, 178, 'chromosome', 'h') + txt(280, 198, 'a gene is one section', 's') + txt(505, 178, 'DNA', 'h') + txt(505, 198, 'carries the genetic code', 's');
  })(), 'A nucleus with chromosomes, one chromosome with a gene marked, and a DNA double helix')},

  'B17.1': {title: 'Continuous and discontinuous variation', caption: 'Continuous variation gives a range of values between two extremes, such as body length: plot it as a histogram. Discontinuous variation gives a few distinct groups with nothing in between, such as ABO blood groups: plot it as a bar chart with gaps.', svg: svg(225,
    axes(60, 18, 240, 140, '', 'number') + [10, 30, 62, 92, 112, 92, 62, 30, 10].map((h, i) => `<g class="pyr"><rect x="${66 + i * 25}" y="${158 - h}" width="25" height="${h}"/></g>`).join('') + txt(180, 178, 'body length', 'k')
    + axes(380, 18, 240, 140, '', 'number') + [['A', 82], ['B', 32], ['AB', 16], ['O', 112]].map(([l, h], i) => `<g class="pyr"><rect x="${398 + i * 56}" y="${158 - h}" width="36" height="${h}"/></g>` + txt(416 + i * 56, 174, l, 'k')).join('')
    + txt(180, 210, 'Continuous: a range', 'h') + txt(500, 210, 'Discontinuous: distinct groups', 'h'),
    'A histogram of body length beside a bar chart of blood groups A, B, AB and O')},

  'C2.6': {title: 'Diamond and graphite', caption: 'Both are giant covalent structures of carbon. In diamond each carbon atom is bonded to four others, so it is very hard: used in cutting tools. In graphite each carbon is bonded to three others in layers that slide over each other, and there are free electrons: used as a lubricant and for electrodes (Extended).', svg: svg(230, (() => {
    let g = '<g class="l">';
    for (let j = 0; j < 4; j++) for (let i = 0; i < 5; i++) { const x = 60 + i * 50, y = 34 + j * 42; if (i < 4) g += `<line x1="${x}" y1="${y}" x2="${x + 50}" y2="${y}"/>`; if (j < 3) g += `<line x1="${x}" y1="${y}" x2="${x}" y2="${y + 42}"/>`; }
    g += '</g>';
    for (let j = 0; j < 4; j++) for (let i = 0; i < 5; i++) g += dot(60 + i * 50, 34 + j * 42, 9, 'carb');
    [44, 99, 154].forEach(y => { const pts = [...Array(13).keys()].map(k => [360 + k * 20, y + (k % 2 ? 9 : -9)]); g += `<polyline class="layer" points="${pts.map(p => p.join(',')).join(' ')}"/>` + pts.map(([x, yy]) => dot(x, yy, 6, 'carb')).join(''); });
    g += txt(480, 76, 'weak forces between layers', 's') + txt(480, 131, 'weak forces between layers', 's');
    return g + txt(160, 200, 'Diamond: very hard', 'h') + txt(160, 220, 'each C bonded to 4 others', 's') + txt(480, 200, 'Graphite: layers slide', 'h') + txt(480, 220, 'each C bonded to 3; free electrons', 's');
  })(), 'A diamond lattice where each carbon has four bonds beside layers of graphite')},

  'C3.1': {title: 'Balancing an equation', caption: 'Atoms are not made or destroyed in a reaction, so a balanced equation has the same number of each type of atom on both sides. Change only the big numbers in front of formulas, never the small ones inside them.', svg: svg(225,
    [60, 120].map(y => dot(58, y, 14, 'sp2') + dot(84, y, 14, 'sp2')).join('') + txt(140, 98, '+', 'big') + dot(180, 90, 18, 'sp1') + dot(212, 90, 18, 'sp1')
    + arr(256, 90, 316, 90, 'l big')
    + [60, 120].map(y => dot(400, y, 18, 'sp1') + dot(374, y + 14, 12, 'sp2') + dot(426, y + 14, 12, 'sp2')).join('')
    + txt(320, 184, '2H₂  +  O₂  →  2H₂O', 'big') + txt(320, 212, 'Left: 4 H, 2 O.   Right: 4 H, 2 O.   Balanced.', 'k')
    + dot(530, 66, 8, 'sp1') + txt(544, 70, 'oxygen', 'k', 'start') + dot(530, 90, 7, 'sp2') + txt(544, 94, 'hydrogen', 'k', 'start'),
    'Two hydrogen molecules and one oxygen molecule make two water molecules')},

  'C8.5': {title: 'The noble gases', caption: 'The noble gases (Group VIII) are unreactive, monatomic gases. Their atoms have a full outer shell of electrons, so they do not need to gain, lose or share electrons.', svg: svg(205,
    atom(100, 95, [2], 'He') + atom(290, 95, [2, 8], 'Ne') + atom(505, 95, [2, 8, 8], 'Ar')
    + txt(100, 192, 'helium 2', 'h') + txt(290, 192, 'neon 2,8', 'h') + txt(505, 192, 'argon 2,8,8', 'h'),
    'Electron shells of helium, neon and argon, each with a full outer shell')},

  'C11.2': {title: 'Naming organic compounds', caption: 'The start of the name gives the number of carbon atoms in the chain; the ending gives the type of compound: -ane for alkanes, -ene for alkenes and -ol for alcohols. Core needs methane, ethane, ethene and ethanol; Extended goes up to four carbons.', svg: svg(210,
    [['meth-', '1 carbon'], ['eth-', '2 carbons'], ['prop-', '3 carbons (Ext.)'], ['but-', '4 carbons (Ext.)']].map(([a, b], i) => box(30, 10 + i * 44, 210, 38, '', 'a') + txt(48, 34 + i * 44, a, 'h', 'start') + txt(222, 34 + i * 44, b, 'k', 'end')).join('')
    + txt(285, 98, '+', 'big')
    + [['-ane', 'alkane: single bonds only'], ['-ene', 'alkene: a C=C double bond'], ['-ol', 'alcohol: an –OH group']].map(([a, b], i) => box(330, 14 + i * 56, 290, 46, '', 'hl') + txt(348, 42 + i * 56, a, 'h', 'start') + txt(604, 42 + i * 56, b, 'k', 'end')).join('')
    + txt(320, 200, 'eth- + -ene = ethene, C₂H₄', 'h'),
    'Name stems for one to four carbons and the endings -ane, -ene and -ol')},

  'P1.1': {title: 'Timing a pendulum', caption: 'To time something short, time many of them and divide. Time 10 complete oscillations (there and back), then divide by 10 to get the period. This reduces the effect of your reaction time.', svg: svg(225,
    `<g class="l"><line x1="140" y1="20" x2="260" y2="20"/><line x1="200" y1="20" x2="252" y2="168"/></g><line class="dash" x1="200" y1="20" x2="200" y2="196"/><line class="dash" x1="200" y1="20" x2="148" y2="168"/>`
    + `<path class="curve2" d="M148 172 Q200 200 252 172"/>` + dot(252, 168, 14) + `<circle cx="148" cy="168" r="14" class="pghost"/>`
    + txt(360, 60, 'Time 10 oscillations: 16.0 s', 'h', 'start') + txt(360, 92, 'period = 16.0 ÷ 10 = 1.6 s', 'm', 'start')
    + txt(360, 132, 'One oscillation is there and back again.', 'k', 'start') + txt(360, 156, 'Timing many cuts the reaction-time error.', 'k', 'start'),
    'A swinging pendulum and the working for its period')},

  'P2.1': {title: 'Changes of state', caption: 'Melting and boiling (or evaporation) need energy to be transferred to the substance; freezing and condensation transfer energy away. The particles themselves do not change, only their arrangement, separation and motion.', svg: svg(200,
    box(30, 70, 150, 64, 'Solid', 'a', 'fixed shape') + box(245, 70, 150, 64, 'Liquid', 'a', 'flows, fixed volume') + box(460, 70, 150, 64, 'Gas', 'a', 'fills its container')
    + arr(182, 86, 243, 86) + arr(243, 120, 182, 120) + arr(397, 86, 458, 86) + arr(458, 120, 397, 120)
    + txt(212, 60, 'melting', 'k') + txt(212, 152, 'freezing', 'k') + txt(427, 60, 'boiling / evaporation', 'k') + txt(427, 152, 'condensation', 'k')
    + txt(320, 186, 'Heating gives the particles more kinetic energy.', 'k'),
    'Solid, liquid and gas with melting, freezing, boiling and condensation between them')},

  'P2.2': {title: 'Heating ice to steam', caption: 'Water melts at 0 °C and boils at 100 °C at standard atmospheric pressure. While it melts or boils the temperature stays the same: the energy is used to separate the particles, not to raise the temperature.', svg: svg(230,
    axes(70, 20, 530, 170, 'time (heating)', 'temperature') + `<path class="curve" d="M72 178 L160 150 L250 150 L400 60 L530 60 L590 30"/>`
    + `<line class="dash" x1="70" y1="150" x2="160" y2="150"/><line class="dash" x1="70" y1="60" x2="400" y2="60"/>` + txt(62, 154, '0 °C', 'k', 'end') + txt(62, 64, '100 °C', 'k', 'end')
    + txt(205, 140, 'melting', 'k') + txt(465, 50, 'boiling', 'k') + txt(112, 182, 'solid', 's') + txt(340, 125, 'liquid', 's') + txt(575, 64, 'gas', 's'),
    'A heating curve for water with flat sections at 0 °C and 100 °C')},
  /* ---------------- batch 5 ---------------- */
  'B9.1': {title: 'Single and double circulation (Extended)', caption: 'A circulatory system is blood vessels with a pump (the heart) and valves for one-way flow. A fish has a single circulation: blood passes through the heart once per circuit. A mammal has a double circulation: twice per circuit, so blood reaches the body at a higher pressure.', svg: svg(225,
    box(20, 30, 100, 40, 'heart', 'red') + arr(120, 50, 158, 50) + box(160, 30, 100, 40, 'gills', 'blue') + arr(260, 50, 298, 50) + box(300, 30, 100, 40, 'body', 'b')
    + `<g class="l"><path class="open" d="M350 70 V90 H70"/></g>` + arr(70, 90, 70, 72) + txt(420, 46, 'Fish: single', 'h', 'start') + txt(420, 66, 'once per circuit', 'k', 'start')
    + box(20, 128, 96, 40, 'right side', 'red') + arr(116, 148, 138, 148) + box(140, 128, 90, 40, 'lungs', 'blue') + arr(230, 148, 252, 148) + box(254, 128, 96, 40, 'left side', 'red') + arr(350, 148, 372, 148) + box(374, 128, 90, 40, 'body', 'b')
    + `<g class="l"><path class="open" d="M419 168 V190 H68"/></g>` + arr(68, 190, 68, 170) + txt(480, 144, 'Mammal: double', 'h', 'start') + txt(480, 164, 'twice per circuit', 'k', 'start'),
    'A fish heart pumping blood to the gills then the body, and a mammal heart pumping to the lungs and back before the body')},

  'B13.2': {title: 'Glands and their hormones', caption: 'A hormone is a chemical made by a gland and carried by the blood to target organs, where it changes their activity. Adrenaline prepares the body for action: it increases heart rate, breathing rate and pupil size.', svg: svg(215,
    txt(170, 20, 'gland', 'k') + txt(420, 20, 'hormone', 'k')
    + [['Adrenal glands', 'adrenaline'], ['Pancreas', 'insulin'], ['Testes', 'testosterone'], ['Ovaries', 'oestrogen']].map(([g, h], i) => { const y = 30 + i * 42; return box(70, y, 200, 34, g, 'a') + arr(272, y + 17, 318, y + 17) + box(320, y, 200, 34, h, 'hl'); }).join('')
    + txt(320, 206, 'Hormones travel in the blood to their target organs.', 'k'),
    'Four glands with the hormone each one makes')},

  'B13.3': {title: 'Controlling blood glucose (Extended)', caption: 'Homeostasis keeps the internal environment constant by negative feedback. If blood glucose rises above the set point, the pancreas releases insulin and the liver stores glucose as glycogen. If it falls, the pancreas releases glucagon and the liver turns glycogen back into glucose.', svg: svg(225,
    box(14, 88, 120, 48, 'set point', 'hl')
    + box(170, 12, 140, 48, 'glucose too high', 'c') + arr(310, 36, 328, 36) + box(330, 12, 140, 48, 'insulin', 'a', 'from the pancreas') + arr(470, 36, 488, 36) + box(490, 12, 140, 48, 'liver', 'a', 'glucose → glycogen')
    + box(170, 164, 140, 48, 'glucose too low', 'c') + arr(310, 188, 328, 188) + box(330, 164, 140, 48, 'glucagon', 'a', 'from the pancreas') + arr(470, 188, 488, 188) + box(490, 164, 140, 48, 'liver', 'a', 'glycogen → glucose')
    + arr(110, 86, 168, 48) + arr(110, 138, 168, 176)
    + `<g class="l"><path class="open" d="M560 62 Q420 100 152 104"/><path class="open" d="M560 162 Q420 124 152 120"/></g>` + arr(156, 104, 137, 105) + arr(156, 120, 137, 119)
    + txt(390, 116, 'back to the set point', 'k'),
    'Negative feedback loops for high and low blood glucose using insulin and glucagon')},

  'B14.1': {title: 'Antibiotics: bacteria yes, viruses no', caption: 'Antibiotics kill bacteria but do not affect viruses, so they do not treat colds or flu. Some bacteria are resistant to antibiotics, which makes the antibiotics less effective.', svg: svg(195, (() => {
    let g = `<g class="b"><rect x="20" y="14" width="290" height="130" rx="14"/><rect x="330" y="14" width="290" height="130" rx="14"/></g>`;
    g += [[60, 40], [170, 60], [90, 96], [210, 104]].map(([x, y]) => `<g class="cell"><rect x="${x}" y="${y}" width="64" height="26" rx="13"/></g><g class="xx"><line x1="${x + 20}" y1="${y + 3}" x2="${x + 44}" y2="${y + 23}"/><line x1="${x + 44}" y1="${y + 3}" x2="${x + 20}" y2="${y + 23}"/></g>`).join('');
    g += [[400, 52], [500, 44], [450, 100], [560, 104]].map(([x, y]) => { let s = `<circle class="vir" cx="${x}" cy="${y}" r="14"/>`; for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; s += `<line class="spike" x1="${(x + 14 * Math.cos(a)).toFixed(1)}" y1="${(y + 14 * Math.sin(a)).toFixed(1)}" x2="${(x + 21 * Math.cos(a)).toFixed(1)}" y2="${(y + 21 * Math.sin(a)).toFixed(1)}"/>`; } return s; }).join('');
    return g + txt(165, 170, 'Bacteria: killed by antibiotics', 'h') + txt(475, 170, 'Viruses: not affected', 'h') + txt(320, 190, 'Use antibiotics only when needed: some bacteria are resistant.', 's');
  })(), 'Bacteria crossed out by antibiotics beside viruses that are unaffected')},

  'B15.1': {title: 'Asexual reproduction', caption: 'Asexual reproduction needs only one parent and produces offspring that are genetically identical to the parent and to each other. Examples include bacteria dividing, potato tubers and strawberry runners.', svg: svg(185,
    `<circle cx="110" cy="85" r="44" fill="#8fc79e" stroke="#3d7d32" stroke-width="2"/>` + txt(110, 90, 'parent', 'h')
    + [35, 85, 135].map(y => arr(158, 85, 386, y) + `<circle cx="410" cy="${y}" r="22" fill="#8fc79e" stroke="#3d7d32" stroke-width="2"/>`).join('')
    + txt(450, 80, 'offspring are', 'k', 'start') + txt(450, 98, 'genetically identical', 'h', 'start') + txt(320, 176, 'One parent, no gametes, no fertilisation.', 'k'),
    'One parent producing three identical offspring')},

  'B15.2': {title: 'Sexual reproduction', caption: 'In sexual reproduction the nuclei of two gametes fuse (fertilisation) to form a zygote. Offspring get genes from both parents, so they are genetically different from each other. Extended: gametes are haploid and the zygote is diploid.', svg: svg(210,
    `<circle cx="60" cy="50" r="30" fill="#9db7ea" stroke="#4a6fd1" stroke-width="2"/><circle cx="60" cy="150" r="30" fill="#f3b6c8" stroke="#d0679a" stroke-width="2"/>`
    + arr(92, 50, 166, 70) + arr(92, 150, 166, 130) + `<circle cx="182" cy="74" r="12" fill="#9db7ea" stroke="#4a6fd1" stroke-width="2"/><circle cx="182" cy="126" r="12" fill="#f3b6c8" stroke="#d0679a" stroke-width="2"/>`
    + arr(196, 80, 290, 96) + arr(196, 120, 290, 104) + `<circle cx="314" cy="100" r="24" fill="#c9b6e6" stroke="#7a5bb0" stroke-width="2"/>`
    + [[40, '#b4c6ee'], [100, '#d7b7dd'], [160, '#eebccb']].map(([y, c]) => arr(340, 100, 486, y) + `<circle cx="508" cy="${y}" r="20" fill="${c}" stroke="#7a5bb0" stroke-width="1.5"/>`).join('')
    + txt(60, 104, 'parents', 'k') + txt(182, 46, 'gametes', 'k') + txt(314, 144, 'zygote', 'k') + txt(560, 104, 'all', 'k', 'start') + txt(560, 120, 'different', 'k', 'start') + txt(250, 200, 'fertilisation: the nuclei of two gametes fuse', 'k'),
    'Two parents make gametes that fuse into a zygote, giving offspring that differ')},

  'C4.2': {title: 'A hydrogen–oxygen fuel cell', caption: 'A fuel cell uses hydrogen and oxygen to produce electricity. Water is the only chemical product, so there is no carbon dioxide from the vehicle itself. Extended: compare this with petrol engines, including how the hydrogen is made and stored.', svg: svg(200,
    box(230, 40, 180, 110, 'fuel cell', 'a') + arr(80, 70, 228, 70) + txt(70, 74, 'hydrogen', 'h', 'end') + arr(80, 120, 228, 120) + txt(70, 124, 'oxygen', 'h', 'end')
    + arr(412, 80, 540, 80, 'l big') + txt(476, 70, 'electricity', 'h') + arr(320, 152, 320, 180) + txt(334, 176, 'water (the only product)', 'k', 'start'),
    'Hydrogen and oxygen going into a fuel cell, with electricity and water coming out')},

  'C6.1': {title: 'Physical or chemical change?', caption: 'In a physical change no new substance is made and the change is usually easy to reverse, such as melting or dissolving. In a chemical change a new substance is made, there is usually an energy change, and it is hard to reverse, such as burning or rusting.', svg: svg(200,
    box(20, 14, 290, 40, 'Physical change', 'a') + box(330, 14, 290, 40, 'Chemical change', 'hl')
    + ['no new substance', 'usually easy to reverse', 'e.g. melting, boiling, dissolving'].map((s, i) => txt(40, 84 + i * 30, '• ' + s, 'k', 'start')).join('')
    + ['a new substance is made', 'usually an energy change', 'hard to reverse', 'e.g. burning, rusting, neutralising'].map((s, i) => txt(350, 84 + i * 30, '• ' + s, 'k', 'start')).join(''),
    'Two columns comparing physical and chemical changes')},

  'C7.2': {title: 'Acidic, basic and amphoteric oxides', caption: 'Non-metal oxides such as carbon dioxide and sulfur dioxide are acidic: they react with bases. Metal oxides such as copper(II) oxide and calcium oxide are basic: they react with acids. Extended: aluminium oxide and zinc oxide are amphoteric, reacting with both.', svg: svg(175,
    [[20, 'Acidic oxides', 'non-metals', 'CO₂, SO₂', 'react with bases', 'a'], [230, 'Basic oxides', 'metals', 'CuO, CaO', 'react with acids', 'blue'], [440, 'Amphoteric (Ext.)', 'Al₂O₃, ZnO', '', 'react with both', 'c']]
      .map(([x, h, a, b, c, cls]) => `<g class="${cls}"><rect x="${x}" y="14" width="180" height="140" rx="14"/></g>` + txt(x + 90, 44, h, 'h') + txt(x + 90, 72, a, 'k') + (b ? txt(x + 90, 102, b, 'm') : '') + txt(x + 90, 134, c, 'k')).join(''),
    'Three boxes: acidic oxides of non-metals, basic oxides of metals and amphoteric oxides')},

  'C8.4': {title: 'Transition elements', caption: 'The transition elements are metals with high densities and high melting points. They form coloured compounds, and they and their compounds often act as catalysts.', svg: svg(175,
    box(20, 14, 290, 64, 'High density', 'a', 'heavy for their size') + box(330, 14, 290, 64, 'High melting point', 'a', 'solid at room temperature')
    + box(20, 96, 290, 64, 'Coloured compounds', 'a', ' ') + box(330, 96, 290, 64, 'Catalysts', 'a', 'speed up reactions')
    + ['#3b7dd8', '#6fa35a', '#b5482a', '#e8a33d'].map((c, i) => `<rect x="${110 + i * 30}" y="${136}" width="22" height="16" rx="4" fill="${c}"/>`).join(''),
    'Four properties of transition elements, with colour chips for their coloured compounds')},

  'C12.2': {title: 'Doing a titration', caption: 'Use a volumetric pipette to put an exact volume of alkali (such as 25.0 cm³) into a conical flask and add a few drops of indicator. Add acid from the burette, swirling, until the indicator just changes colour: the end-point. Read the burette to the nearest 0.05 cm³ and repeat until results are concordant.', svg: svg(275,
    `<g class="glass"><rect x="300" y="14" width="22" height="160"/></g>` + [40, 70, 100, 130, 160].map(y => `<line class="dash" x1="300" y1="${y}" x2="310" y2="${y}"/>`).join('') + `<g class="c"><rect x="295" y="174" width="32" height="9" rx="3"/></g><g class="l"><line x1="311" y1="183" x2="311" y2="196"/></g>`
    + `<path class="glass2" d="M296 200 V215 L250 260 H372 L326 215 V200 Z"/><path class="ind" d="M265 245 H357 L372 260 H250 Z"/>`
    + `<g class="l"><line x1="70" y1="20" x2="70" y2="96"/><line x1="70" y1="140" x2="70" y2="210"/></g><ellipse class="bulb" cx="70" cy="118" rx="15" ry="22"/>`
    + txt(345, 40, 'burette', 'h', 'start') + txt(345, 60, 'add acid until the end-point', 'k', 'start') + txt(345, 78, 'read to the nearest 0.05 cm³', 'k', 'start')
    + txt(390, 230, 'conical flask', 'h', 'start') + txt(390, 250, 'alkali + a few drops of indicator', 'k', 'start')
    + txt(70, 236, 'volumetric pipette', 'h') + txt(70, 256, 'exactly 25.0 cm³', 'k'),
    'A burette above a conical flask, and a volumetric pipette')},

  'P6.2': {title: 'Light from the Sun', caption: 'The Sun is the closest star to the Earth. Light travels at 3.0 × 10⁸ m/s, so it takes about 500 s (8 minutes) to cover the 1.5 × 10¹¹ m to Earth. A light-year is the distance light travels in one year: a unit for the huge distances between stars.', svg: svg(175,
    `<circle class="sun" cx="58" cy="76" r="44"/>` + txt(58, 81, 'Sun', 'h') + `<circle class="earth" cx="580" cy="76" r="12"/>` + txt(580, 110, 'Earth', 'h')
    + arr(110, 76, 562, 76, 'l big') + txt(336, 64, 'about 8 minutes', 'h')
    + txt(320, 142, 'time = distance ÷ speed = 1.5 × 10¹¹ m ÷ 3.0 × 10⁸ m/s = 500 s', 'k') + txt(320, 166, 'A light-year is the distance light travels in one year.', 'k'),
    'Light travelling from the Sun to the Earth in about 8 minutes')},
  /* ---------------- batch 6 ---------------- */
  'B8.4': {title: 'Translocation (Extended)', caption: 'Translocation is the movement of sucrose and amino acids in the phloem from sources (where they are made or released, such as leaves) to sinks (where they are used or stored, such as roots, fruits and growing tips).', svg: svg(200,
    box(20, 70, 170, 60, 'Source', 'a', 'e.g. a leaf making sugar') + box(240, 70, 160, 60, 'Phloem', 'c', 'sucrose, amino acids')
    + arr(190, 100, 238, 100, 'l big') + box(460, 10, 160, 50, 'Roots', 'hl', 'stored as starch') + box(460, 75, 160, 50, 'Fruits and seeds', 'hl') + box(460, 140, 160, 50, 'Growing tips', 'hl', 'used in growth')
    + arr(400, 88, 458, 40) + arr(400, 100, 458, 100) + arr(400, 112, 458, 160),
    'Sucrose moving in the phloem from a leaf source to sinks in roots, fruits and growing tips')},

  'B15.4': {title: 'Human reproductive organs', caption: 'Male: testes make sperm and testosterone; the scrotum holds the testes; sperm ducts carry sperm to the urethra; the prostate gland adds fluid; the penis passes sperm into the vagina. Female: ovaries release eggs; oviducts carry eggs and are where fertilisation happens; the uterus is where the fetus develops; the cervix is its opening.', svg: svg(230,
    box(20, 10, 290, 36, 'Male', 'blue') + box(330, 10, 290, 36, 'Female', 'red')
    + [['testes', 'make sperm, testosterone'], ['scrotum', 'holds the testes'], ['sperm ducts', 'carry sperm'], ['prostate gland', 'adds fluid'], ['urethra, penis', 'sperm leave the body']].map(([a, b], i) => txt(34, 74 + i * 30, a, 'h', 'start') + txt(296, 74 + i * 30, b, 'k', 'end')).join('')
    + [['ovaries', 'release eggs'], ['oviducts', 'fertilisation here'], ['uterus', 'fetus develops'], ['cervix', 'opening of the uterus'], ['vagina', 'receives sperm']].map(([a, b], i) => txt(344, 74 + i * 30, a, 'h', 'start') + txt(606, 74 + i * 30, b, 'k', 'end')).join(''),
    'Male and female reproductive organs with the job of each')},

  'B15.5': {title: 'HIV and how to limit its spread', caption: 'HIV is a virus that is passed on by sexual contact, by blood (for example shared needles) and from mother to baby. HIV infection may lead to AIDS. Its spread is limited by using condoms, not sharing needles, and testing and treatment.', svg: svg(210,
    box(20, 20, 140, 50, 'HIV', 'red', 'a virus') + arr(160, 45, 218, 45) + box(220, 20, 140, 50, 'AIDS', 'red', 'may develop') + txt(500, 40, 'Spread by:', 'h') + txt(500, 60, 'sexual contact · blood · mother to baby', 'k')
    + txt(320, 108, 'Limit the spread', 'h') + [['condoms', 'a barrier'], ['clean needles', 'never share'], ['testing', 'and treatment']].map(([a, b], i) => box(40 + i * 195, 124, 170, 56, a, 'a', b)).join(''),
    'HIV can lead to AIDS; it spreads by sex, blood and mother to baby; condoms, clean needles and testing limit it')},

  'B19.1': {title: 'Why habitats are destroyed', caption: 'Habitats are destroyed to make space for housing, crops, livestock and extraction of natural resources, and by pollution. This lowers biodiversity, the number of different species in an area. Extended: deforestation also causes extinction, soil loss, flooding and more carbon dioxide in the air.', svg: svg(215,
    [['housing', ''], ['crops', 'and livestock'], ['mining', 'natural resources'], ['pollution', 'land and water']].map(([a, b], i) => box(20 + i * 155, 14, 140, 54, a, 'c', b)).join('')
    + [90, 245, 400, 555].map(x => arr(x, 70, 320 + (x - 320) * .2, 104)).join('') + box(200, 106, 240, 44, 'habitat destroyed', 'red')
    + arr(320, 152, 320, 172) + box(200, 174, 240, 36, 'biodiversity falls', 'hl'),
    'Housing, farming, mining and pollution leading to habitat destruction and lower biodiversity')},

  'B19.2': {title: 'Threats and conservation', caption: 'Species become endangered or extinct through climate change, habitat destruction, hunting, overharvesting, pollution and introduced species. They can be conserved by monitoring and protecting species and habitats, education and captive breeding programmes.', svg: svg(218,
    txt(320, 20, 'Threats', 'h') + ['climate change', 'habitat loss', 'hunting', 'overharvesting', 'pollution', 'introduced species'].map((s, i) => box(14 + (i % 3) * 206, 30 + Math.floor(i / 3) * 44, 196, 38, s, 'red')).join('')
    + txt(320, 140, 'Conservation', 'h') + [['monitor and protect', 'species and habitats'], ['education', 'so people care'], ['captive breeding', 'then release']].map(([a, b], i) => box(30 + i * 200, 152, 180, 56, a, 'a', b)).join(''),
    'Six threats to species and three conservation methods')},

  'C3.2': {title: 'Working out Mr', caption: 'Relative molecular mass Mr is the sum of the relative atomic masses of all the atoms in the formula. For carbon dioxide, CO₂: Mr = 12 + (2 × 16) = 44. For ionic compounds it is called the relative formula mass.', svg: svg(190,
    dot(250, 80, 26, 'sp1') + dot(320, 80, 30, 'sp2') + dot(390, 80, 26, 'sp1') + txt(250, 85, 'O', 'w') + txt(320, 85, 'C', 'w') + txt(390, 85, 'O', 'w')
    + txt(250, 128, '16', 'h') + txt(320, 128, '12', 'h') + txt(390, 128, '16', 'h') + txt(320, 22, 'carbon dioxide, CO₂', 'h')
    + txt(320, 172, 'Mr = 12 + 16 + 16 = 44', 'big'),
    'A carbon dioxide molecule with the relative atomic masses of its atoms adding up to 44')},

  'C9.1': {title: 'Metals and non-metals', caption: 'Metals are good conductors of heat and electricity, malleable and ductile, and usually have high melting and boiling points. Non-metals are usually poor conductors, brittle when solid, and have low melting and boiling points. Many metals react with dilute acids to give a salt and hydrogen.', svg: svg(215,
    box(180, 10, 210, 36, 'Metals', 'blue') + box(410, 10, 210, 36, 'Non-metals', 'c')
    + [['conducting', 'good conductors', 'poor conductors'], ['shape', 'malleable, ductile', 'brittle when solid'], ['melting and boiling', 'usually high', 'usually low'], ['with dilute acid', 'salt + hydrogen', 'no reaction']]
      .map(([a, b, c], i) => { const y = 54 + i * 40; return box(20, y, 150, 34, a, 'b') + txt(285, y + 22, b, 'k') + txt(515, y + 22, c, 'k'); }).join(''),
    'A comparison table of metals and non-metals')},

  'C9.2': {title: 'Choosing a metal for the job', caption: 'Metals are chosen for their properties: aluminium for aircraft (low density), for overhead cables (low density and good electrical conductivity) and for food containers (resists corrosion); copper for electrical wiring (good conductor, ductile).', svg: svg(200,
    [['aircraft', 'aluminium', 'low density'], ['overhead cables', 'aluminium', 'light, conducts well'], ['food containers', 'aluminium', 'resists corrosion'], ['electrical wiring', 'copper', 'conducts, ductile']]
      .map(([a, m, p], i) => box(14 + i * 156, 20, 144, 50, a, 'b') + arr(86 + i * 156, 72, 86 + i * 156, 98) + box(14 + i * 156, 100, 144, 64, m, 'a', p)).join(''),
    'Aluminium for aircraft, cables and food containers; copper for wiring, with the property that matters')},

  'C9.6': {title: 'Extracting metals', caption: 'How a metal is extracted depends on its reactivity. Metals more reactive than carbon, such as aluminium from bauxite, are extracted by electrolysis. Metals less reactive than carbon, such as iron from hematite, are extracted by reduction with carbon in a blast furnace.', svg: svg(215,
    [['potassium', 1], ['sodium', 1], ['calcium', 1], ['magnesium', 1], ['aluminium', 1], ['(carbon)', 0], ['zinc', 2], ['iron', 2], ['copper', 2]].map(([m, k], i) => box(20, 8 + i * 22, 140, 20, m, k === 0 ? 'hl' : k === 1 ? 'red' : 'blue')).join('')
    + `<g class="l"><path class="open" d="M166 18 H186 V110 H166"/><path class="open" d="M166 140 H186 V202 H166"/></g>`
    + arr(188, 64, 236, 64) + box(240, 34, 380, 60, 'Electrolysis', 'red', 'e.g. aluminium from bauxite') + arr(188, 171, 236, 171) + box(240, 141, 380, 60, 'Reduction with carbon', 'blue', 'e.g. iron from hematite in a blast furnace'),
    'The reactivity series split at carbon: electrolysis above, reduction with carbon below')},

  'C11.1': {title: 'Three ways to write ethanol', caption: 'A molecular formula gives the number of each type of atom (C₂H₆O). A displayed formula shows every atom and every bond. A saturated compound has only single C–C bonds; an unsaturated compound has at least one C=C bond.', svg: svg(200, (() => {
    const b = (x1, y1, x2, y2) => { const d = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / d, uy = (y2 - y1) / d; return `<g class="l"><line x1="${(x1 + ux * 12).toFixed(1)}" y1="${(y1 + uy * 12).toFixed(1)}" x2="${(x2 - ux * 12).toFixed(1)}" y2="${(y2 - uy * 12).toFixed(1)}"/></g>`; };
    const at = (x, y, s) => txt(x, y + 6, s, 'h');
    let g = box(20, 60, 170, 60, 'C₂H₆O', 'a', 'molecular formula');
    g += at(300, 90, 'C') + at(360, 90, 'C') + at(420, 90, 'O') + at(470, 90, 'H') + at(250, 90, 'H') + [300, 360].map(x => at(x, 40, 'H') + at(x, 140, 'H')).join('');
    g += b(250, 90, 300, 90) + b(300, 90, 360, 90) + b(360, 90, 420, 90) + b(420, 90, 470, 90) + [300, 360].map(x => b(x, 40, x, 90) + b(x, 90, x, 140)).join('');
    return g + txt(360, 186, 'displayed formula: every atom and every bond', 'k');
  })(), 'The molecular formula and displayed formula of ethanol')},

  'C11.4': {title: 'Alkanes burn', caption: 'Alkanes are saturated hydrocarbons with only single covalent bonds. They are generally unreactive except that they burn. Complete combustion in plenty of oxygen gives carbon dioxide and water; with too little oxygen, poisonous carbon monoxide can form.', svg: svg(185,
    txt(320, 40, 'methane + oxygen → carbon dioxide + water', 'h') + txt(320, 78, 'CH₄  +  2O₂  →  CO₂  +  2H₂O', 'big')
    + box(40, 108, 260, 60, 'Plenty of oxygen', 'a', 'complete: CO₂ and water') + box(340, 108, 260, 60, 'Too little oxygen', 'red', 'incomplete: CO (toxic), soot'),
    'The equation for methane burning, and complete versus incomplete combustion')},

  'C11.6': {title: 'Ethanol', caption: 'Ethanol, C₂H₅OH, is an alcohol: it has an –OH group. It is used as a solvent and as a fuel. Complete combustion of ethanol gives carbon dioxide and water.', svg: svg(185,
    box(40, 16, 260, 56, 'Solvent', 'a', 'e.g. in perfumes, inks') + box(340, 16, 260, 56, 'Fuel', 'a', 'burns cleanly')
    + txt(320, 110, 'ethanol + oxygen → carbon dioxide + water', 'h') + txt(320, 150, 'C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O', 'big'),
    'Uses of ethanol and the equation for its complete combustion')},

  'C12.1': {title: 'Which apparatus measures what?', caption: 'Time: stop-watch. Temperature: thermometer. Mass: balance. Volume: measuring cylinder, burette, volumetric pipette or gas syringe, depending on how accurate you need to be and whether it is a liquid or a gas.', svg: svg(210,
    [['time', 'stop-watch'], ['temperature', 'thermometer'], ['mass', 'balance'], ['volume of a liquid', 'measuring cylinder, burette, volumetric pipette'], ['volume of a gas', 'gas syringe']]
      .map(([q, a], i) => { const y = 10 + i * 40; return box(20, y, 180, 34, q, 'a') + arr(202, y + 17, 236, y + 17) + box(240, y, 380, 34, a, 'b'); }).join(''),
    'Quantities with the apparatus used to measure each')},
};

export function diagramFor(subId) {
  const d = BIO_DG[subId] || CHEM_DG[subId] || PHYS_DG[subId] || DIAGRAMS[subId];
  return d ? `<figure class="picture"><figcaption><span>Picture it</span>${esc(d.title)}</figcaption>${d.svg.includes('dg2') ? `<div class="dg-scroll">${d.svg}</div><small class="dg-hint" aria-hidden="true">Swipe sideways to see the whole picture</small>` : d.svg}<p>${esc(d.caption)}</p></figure>` : '';
}
