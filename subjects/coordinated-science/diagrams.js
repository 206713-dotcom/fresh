// "Picture it" diagrams for Coordinated Science lessons: labelled SVG, no images or scripts.
// Colours come from CSS (sci.css) so each diagram picks up its strand colour.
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
};

export function diagramFor(subId) {
  const d = DIAGRAMS[subId];
  return d ? `<figure class="picture"><figcaption><span>Picture it</span>${esc(d.title)}</figcaption>${d.svg}<p>${esc(d.caption)}</p></figure>` : '';
}
