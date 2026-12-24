// Fresh Biology · drawn diagrams for topic 2, Organisation of the organism.
import {T, N, H, L, A, BA, pill, rad, lin, svg, rng, f, nucG, mitoG, chlG, orgDefs, INK, LEAD, NOTE, ACC} from './kit.js?v=2';

const ART = {};

/* ---------- a bacterial cell ---------- */
ART['t02-bacterium'] = (() => {
  const p = 't02-bac-';
  const r = rng(202);
  let b = `<rect x="150" y="70" width="420" height="190" rx="95" fill="url(#${p}wall)" stroke="#5f8a4a" stroke-width="2.6"/><rect x="162" y="82" width="396" height="166" rx="83" fill="url(#${p}cyto)" stroke="#8fb07a" stroke-width="1.8"/>`;
  // circular DNA: one long loop folded on itself
  let d = "", n = 120;
  for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2, rr = 1 + .16 * Math.sin(a * 7) + .1 * Math.sin(a * 12 + 1); d += (i ? 'L' : 'M') + f(340 + 84 * rr * Math.cos(a)) + ' ' + f(165 + 44 * rr * Math.sin(a)); }
  b += `<path d="${d}Z" fill="none" stroke="#3a6fb0" stroke-width="2.4" stroke-linejoin="round"/>`;
  b += [[472, 120, 11], [492, 200, 9], [214, 206, 8]].map(([x, y, q]) => `<circle cx="${x}" cy="${y}" r="${q}" fill="none" stroke="#c94a6a" stroke-width="2"/>`).join('');
  const rib = [];
  while (rib.length < 40) { const x = 180 + r() * 360, y = 92 + r() * 146; const inCell = ((x - 360) / 190) ** 2 + ((y - 165) / 72) ** 2 < 1 && x > 190 && x < 530; const offDNA = ((x - 340) / 118) ** 2 + ((y - 165) / 62) ** 2 > 1; const offP = [[472, 120], [492, 200], [214, 206]].every(([a, c]) => (a - x) ** 2 + (c - y) ** 2 > 380); if (inCell && offDNA && offP && rib.every(([a, c]) => (a - x) ** 2 + (c - y) ** 2 > 140)) rib.push([x, y]); }
  b += rib.map(([x, y]) => `<circle cx="${f(x)}" cy="${f(y)}" r="2.8" fill="#6b5b4a"/>`).join('');
  b += L(130, 62, 'end', 196, 84, 'cell wall', {note: 'not cellulose'}) + L(130, 132, 'end', 166, 150, 'cell membrane') + L(130, 196, 'end', 204, 186, 'cytoplasm') + L(130, 260, 'end', 214, 214, 'plasmid', {note: 'small ring of DNA'});
  b += L(592, 100, 'start', 423, 165, 'circular DNA', {note: 'not in a nucleus'}) + L(592, 166, 'start', 520, 160, 'ribosomes', {note: 'make proteins'}) + L(592, 234, 'start', 492, 209, 'plasmid');
  b += pill(360, 298, 'no nucleus, no mitochondria, no chloroplasts', 400, {size: 14});
  const defs = lin(p + 'wall', '#d8e8c8', '#b9d4a2') + rad(p + 'cyto', '#f6fbf0', '#e0eed2', .5, .45, .75);
  return {title: 'A bacterial cell', svg: svg(326, 'A rod-shaped bacterium: cell wall, cell membrane, cytoplasm, ribosomes, one loop of circular DNA and small plasmids, with no nucleus', defs, b),
    caption: 'A bacterial cell has a cell wall (not made of cellulose), a cell membrane, cytoplasm and ribosomes. It has no nucleus: its DNA is one circular chromosome lying free in the cytoplasm, often with small extra rings of DNA called plasmids.',
    lessons: ['lesson-gis-y10-cell-structure', 'lesson-t02-detail-cells', 'lesson-t02'], replaces: ['bacterial-cell']};
})();

/* ---------- specialised animal cells ---------- */
ART['t02-animal-cells'] = (() => {
  const p = 't02-ani-';
  let b = H(130, 28, 'Ciliated cell') + H(486, 28, 'Red blood cell') + H(360, 262, 'Neurone (nerve cell)');
  // ciliated cells: two neighbours drawn faint, one full
  const col = (x, op) => `<path d="M${x} 82H${x + 60}V214Q${x + 60} 222 ${x + 52} 222H${x + 8}Q${x} 222 ${x} 214Z" fill="url(#${p}cyto)" stroke="#c27b70" stroke-width="1.8" opacity="${op}"/>`;
  b += col(40, .5) + col(160, .5) + col(100, 1);
  for (let x = 44; x <= 216; x += 7) { const lean = (x - 40) % 14 < 7 ? 6 : 3; b += `<path d="M${x} 82q${f(lean / 2)} -10 ${lean} -20" fill="none" stroke="#c27b70" stroke-width="1.6" stroke-linecap="round" opacity="${x > 98 && x < 162 ? 1 : .5}"/>`; }
  b += `<path d="M34 52C70 48 120 54 150 50C180 46 210 52 226 50" fill="none" stroke="#c9d39a" stroke-width="9" stroke-linecap="round" opacity=".8"/>` + A(80, 51, 180, 49, '#6f7d2a', 1.6, 8);
  b += nucG(130, 176, 15, 13, p) + mitoG(122, 116, 11, 5, 80, p) + mitoG(140, 132, 11, 5, 100, p);
  b += L(250, 56, 'start', 224, 50, 'mucus', {size: 14}) + L(250, 92, 'start', 200, 68, 'cilia', {size: 14, note: 'beat to sweep mucus'});
  b += N(130, 244, 'lines the trachea and bronchi', 'middle');
  // red blood cells: face view and section
  b += `<circle cx="430" cy="130" r="50" fill="url(#${p}rbc)" stroke="#a5302a" stroke-width="2"/><circle cx="430" cy="130" r="22" fill="#e88a7e" opacity=".6"/>`;
  b += `<path d="M528 104C544 96 560 98 576 104C584 108 584 118 576 120C566 124 562 128 562 130C562 132 566 136 576 140C584 142 584 152 576 156C560 162 544 164 528 156C520 152 520 142 528 140C538 136 542 132 542 130C542 128 538 124 528 120C520 118 520 108 528 104Z" fill="url(#${p}rbc)" stroke="#a5302a" stroke-width="2" transform="translate(-30 0) rotate(90 552 130)"/>`;
  b += N(430, 196, 'from above', 'middle') + N(522, 196, 'cut in half', 'middle');
  b += L(580, 96, 'start', 543, 110, 'biconcave disc', {size: 14, note: 'large surface area'}) + L(580, 152, 'start', 522, 132, 'no nucleus', {size: 14, note: 'more room for'}) + N(580, 184, 'haemoglobin', 'start');
  b += N(480, 228, 'haemoglobin carries oxygen', 'middle');
  // neurone
  let ne = '';
  const den = [[-40, -36], [-56, -6], [-46, 28], [-10, -48], [-14, 44]];
  ne += den.map(([dx, dy]) => `<path d="M110 340L${110 + dx} ${340 + dy}M${110 + dx * .6} ${340 + dy * .6}l${f(dy * .25)} ${f(-dx * .25)}M${110 + dx} ${340 + dy}l${f(-8 + dy * .1)} ${f(-6)}M${110 + dx} ${340 + dy}l${f(-6)} ${f(8)}" fill="none" stroke="#7a5bb0" stroke-width="2.6" stroke-linecap="round"/>`).join('');
  ne += `<path d="M136 340H560" stroke="#7a5bb0" stroke-width="5" stroke-linecap="round"/>`;
  ne += [[560, 340, 600, 312], [560, 340, 610, 340], [560, 340, 600, 368]].map(([a, c, x, y]) => `<path d="M${a} ${c}Q${(a + x) / 2} ${c} ${x} ${y}" fill="none" stroke="#7a5bb0" stroke-width="2.6" stroke-linecap="round"/><ellipse cx="${x + 3}" cy="${y}" rx="5" ry="4" fill="#b49ad9" stroke="#7a5bb0" stroke-width="1.4"/>`).join('');
  ne += `<path d="M92 320C112 306 140 314 144 334C148 356 126 366 108 360C88 354 80 332 92 320Z" fill="url(#${p}neu)" stroke="#7a5bb0" stroke-width="2"/>` + nucG(114, 338, 10, 9, p);
  b += ne + A(250, 362, 420, 362, '#e0a92e', 2.2, 10) + N(335, 384, 'impulse', 'middle');
  b += L(60, 404, 'middle', 112, 354, 'cell body', {size: 14}) + L(230, 306, 'start', 214, 339, 'long axon', {size: 14, note: 'carries impulses a long way'}) + L(620, 300, 'middle', 600, 312, 'nerve endings', {size: 14});
  b += N(560, 404, 'conducts electrical impulses', 'middle');
  const defs = orgDefs(p) + rad(p + 'cyto', '#fff3f0', '#f6d2cb', .45, .45, .7) + rad(p + 'rbc', '#f7a69a', '#cf4a3e', .4, .35, .75) + rad(p + 'neu', '#f1ebfa', '#cdb9ea');
  return {title: 'Specialised animal cells', svg: svg(418, 'A ciliated cell with cilia sweeping mucus, a red blood cell seen from above and cut in half showing its biconcave shape and no nucleus, and a neurone with a cell body, a long axon and nerve endings', defs, b),
    caption: 'Specialised cells have features that suit their function. Ciliated cells have cilia that beat to move mucus out of the airways. Red blood cells have no nucleus and a biconcave shape, and are full of haemoglobin to transport oxygen. Neurones have long axons that conduct electrical impulses.',
    lessons: ['lesson-gis-y10-specialised-cells', 'lesson-t02-detail-organisation']};
})();

/* ---------- gametes ---------- */
ART['t02-gametes'] = (() => {
  const p = 't02-gam-';
  let b = H(170, 28, 'Sperm cell') + H(530, 28, 'Egg cell');
  // sperm, scaled up much more than the egg
  b += `<path d="M196 130C236 118 260 146 300 132C340 118 360 150 400 136" fill="none" stroke="#7a8fb0" stroke-width="2.6" stroke-linecap="round"/>`;
  b += `<path d="M140 122H196V138H140Z" fill="url(#${p}mid)" stroke="#5a6f94" stroke-width="1.4"/>` + [148, 160, 172, 184].map(x => `<ellipse cx="${x + 4}" cy="130" rx="5" ry="4" fill="#f0b07c" stroke="#b5652e" stroke-width="1"/>`).join('');
  b += `<path d="M140 118C120 106 76 104 62 116C52 124 52 136 62 144C76 156 120 154 140 142Z" fill="url(#${p}head)" stroke="#5a6f94" stroke-width="1.6"/><path d="M62 116C56 122 54 138 62 144C70 136 72 124 62 116Z" fill="#c9e1f6" stroke="#5a6f94" stroke-width="1.2"/>`;
  b += `<ellipse cx="104" cy="130" rx="26" ry="15" fill="url(#${p}nu)" stroke="#7a5bb0" stroke-width="1.6"/>`;
  b += L(60, 206, 'middle', 60, 132, 'acrosome', {size: 14}) + N(60, 222, 'enzymes digest', 'middle') + N(60, 238, 'the jelly coat', 'middle');
  b += L(104, 74, 'middle', 104, 120, 'nucleus', {size: 14}) + N(104, 58, 'haploid', 'middle');
  b += L(170, 206, 'middle', 172, 138, 'mitochondria', {size: 14}) + N(170, 222, 'release energy', 'middle') + N(170, 238, 'for swimming', 'middle');
  b += L(300, 206, 'middle', 300, 133, 'flagellum', {size: 14}) + N(300, 222, 'to swim', 'middle') + N(300, 238, 'to the egg', 'middle');
  b += N(226, 270, 'drawn much larger than the egg', 'middle', {it: true});
  // egg
  b += `<circle cx="530" cy="142" r="98" fill="url(#${p}jelly)" stroke="#d6c38e" stroke-width="1.6" stroke-dasharray="3 3"/><circle cx="530" cy="142" r="80" fill="url(#${p}egg)" stroke="#c27b70" stroke-width="2"/>`;
  b += [[490, 108], [570, 100], [560, 186], [496, 186], [580, 150], [478, 150], [520, 200], [540, 84]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#f4d58a" stroke="#c9a44a" stroke-width="1"/>`).join('');
  b += `<circle cx="530" cy="142" r="24" fill="url(#${p}nu)" stroke="#7a5bb0" stroke-width="2"/>`;
  b += L(626, 50, 'start', 600, 70, 'jelly coat', {size: 14}) + L(604, 236, 'start', 562, 190, 'energy stores', {size: 14}) + N(604, 252, 'for the embryo', 'start');
  b += L(410, 236, 'start', 512, 158, 'nucleus', {size: 14}) + N(410, 252, 'haploid', 'start') + L(456, 52, 'end', 478, 96, 'cytoplasm', {size: 14});
  b += N(530, 270, 'jelly coat changes after fertilisation:', 'middle') + N(530, 286, 'only one sperm gets in', 'middle');
  const defs = rad(p + 'head', '#eef5fc', '#b9d2ec') + lin(p + 'mid', '#dfe8f4', '#b3c5de') + rad(p + 'nu', '#ece2f8', '#b49ad9', .4, .35, .8) + rad(p + 'jelly', '#fffbea', '#f6ecc4', .5, .5, .6) + rad(p + 'egg', '#fff3f0', '#f6d2cb', .45, .45, .7);
  return {title: 'Sperm and egg cells', svg: svg(300, 'A sperm cell with acrosome, haploid nucleus, mitochondria and flagellum, and a much larger egg cell with a jelly coat, cytoplasm, energy stores and a haploid nucleus', defs, b),
    caption: 'Gametes are specialised for reproduction. A sperm has a flagellum to swim, many mitochondria to release energy, and enzymes in the acrosome to digest the egg’s jelly coat. An egg has energy stores in its cytoplasm and a jelly coat that changes after fertilisation so only one sperm enters. Extended: both nuclei are haploid.',
    lessons: ['lesson-gis-y10-specialised-cells', 'lesson-t02-detail-organisation']};
})();

/* ---------- specialised plant cells ---------- */
ART['t02-plant-cells'] = (() => {
  const p = 't02-pla-';
  let b = H(190, 28, 'Root hair cell') + H(548, 28, 'Palisade mesophyll cell');
  // soil particles
  const soil = [[238, 84, 15], [332, 128, 18], [296, 176, 20], [354, 186, 16], [262, 226, 14], [360, 98, 12]];
  b += `<rect x="30" y="44" width="346" height="234" rx="14" fill="url(#${p}soil)"/>`;
  b += soil.map(([x, y, q]) => `<ellipse cx="${x}" cy="${y}" rx="${q}" ry="${f(q * .8)}" fill="#d3b98a" stroke="#a88a58" stroke-width="1.2"/>`).join('');
  b += `<path d="M44 210V94Q44 84 54 84H148Q158 84 158 94V118C200 118 250 128 302 140C318 144 320 156 304 158C250 160 200 158 158 158V210Q158 220 148 220H54Q44 220 44 210Z" fill="#cfe0c0" stroke="#5f8a4a" stroke-width="2.4"/>`;
  b += `<path d="M50 206V98Q50 90 58 90H144Q152 90 152 98V124C200 124 250 132 300 146C308 148 308 152 300 152C250 154 200 152 152 152V206Q152 214 144 214H58Q50 214 50 206Z" fill="#f4faee" stroke="#8fb07a" stroke-width="1.2"/>`;
  b += `<rect x="64" y="112" width="74" height="84" rx="16" fill="url(#${p}vac)" stroke="#7ea3c9" stroke-width="1.3"/>` + nucG(212, 138, 12, 8, p) + mitoG(122, 205, 8, 4, 0, p);
  b += L(232, 252, 'middle', 236, 146, 'root hair', {size: 14}) + N(232, 268, 'large surface area', 'middle');
  b += L(96, 254, 'middle', 96, 188, 'vacuole', {size: 14}) + L(160, 58, 'middle', 158, 90, 'cell wall', {size: 14});
  b += A(330, 100, 296, 132, '#2f7fc4', 2, 8) + N(316, 68, 'water and ions', 'middle', {fill: '#2f7fc4'});
  b += N(210, 306, 'absorbs water and mineral ions;', 'middle') + N(210, 322, 'no chloroplasts underground', 'middle');
  // palisade cell
  b += `<rect x="488" y="48" width="120" height="236" rx="18" fill="#c8e2ab" stroke="#4f8a34" stroke-width="2.4"/><rect x="495" y="55" width="106" height="222" rx="14" fill="#eef7e2" stroke="#7fae5f" stroke-width="1.3"/><rect x="514" y="80" width="68" height="172" rx="20" fill="url(#${p}vac)" stroke="#7ea3c9" stroke-width="1.3"/>`;
  b += [[504, 74], [504, 108], [504, 142], [504, 176], [504, 210], [504, 244], [592, 90], [592, 124], [592, 158], [592, 192], [592, 226], [592, 260], [532, 66], [566, 66], [548, 266]].map(([x, y], k) => chlG(x, y, 10, 5.5, k > 11 ? 0 : 90, p)).join('');
  b += nucG(548, 100, 14, 10, p);
  b += A(664, 30, 616, 56, '#e0a92e', 2.4, 9) + N(668, 30, 'light', 'start', {fill: '#b88414'});
  b += L(470, 120, 'end', 504, 142, 'many', {size: 14}) + N(470, 136, 'chloroplasts', 'end') + L(470, 200, 'end', 548, 210, 'large vacuole', {size: 14}) + N(470, 216, 'pushes them', 'end') + N(470, 232, 'to the edge', 'end');
  b += L(628, 140, 'start', 608, 140, 'tall cell', {size: 14}) + N(628, 156, 'packed in a', 'start') + N(628, 172, 'layer near the', 'start') + N(628, 188, 'top of the leaf', 'start');
  b += N(548, 306, 'photosynthesis: absorbs', 'middle') + N(548, 322, 'as much light as possible', 'middle');
  const defs = orgDefs(p) + lin(p + 'soil', '#f7f1e3', '#ece0c4') + lin(p + 'vac', '#eaf4fc', '#cfe3f4');
  return {title: 'Specialised plant cells', svg: svg(334, 'A root hair cell with a long root hair between soil particles taking in water and mineral ions, and a tall palisade mesophyll cell packed with chloroplasts under the light', defs, b),
    caption: 'A root hair cell has a long, thin extension that gives a large surface area for absorbing water and mineral ions; it has no chloroplasts. A palisade mesophyll cell is tall and packed with chloroplasts, near the top of the leaf, to absorb light for photosynthesis.',
    lessons: ['lesson-gis-y10-specialised-cells', 'lesson-t02-detail-organisation']};
})();

/* ---------- levels of organisation ---------- */
ART['t02-levels'] = (() => {
  const p = 't02-lev-';
  const xs = [76, 216, 356, 496, 636];
  let b = ['cell', 'tissue', 'organ', 'organ system', 'organism'].map((s, i) => H(xs[i], 26, s)).join('');
  for (let i = 0; i < 4; i++) b += A(xs[i] + 48, 108, xs[i + 1] - 48, 108, LEAD, 1.8, 8) + A(xs[i] + 48, 276, xs[i + 1] - 48, 276, LEAD, 1.8, 8);
  // animal row
  const cil = (x, y, s = 1, op = 1) => `<g transform="translate(${x} ${y}) scale(${s})" opacity="${op}"><path d="M-14 -26H14V24Q14 28 10 28H-10Q-14 28 -14 24Z" fill="url(#${p}cyto)" stroke="#c27b70" stroke-width="1.6"/>${[-11, -6, -1, 4, 9].map(x2 => `<path d="M${x2} -26q2 -6 4 -11" fill="none" stroke="#c27b70" stroke-width="1.4" stroke-linecap="round"/>`).join('')}<ellipse cx="0" cy="12" rx="7" ry="6" fill="#c8b2e8" stroke="#7a5bb0" stroke-width="1.2"/></g>`;
  b += cil(xs[0], 112, 1.4);
  b += [-42, -14, 14, 42].map(x => cil(xs[1] + x, 112, 1)).join('') + `<path d="M${xs[1] - 58} 142H${xs[1] + 58}" stroke="#d6b8b0" stroke-width="4"/>`;
  // trachea
  b += `<path d="M${xs[2] - 16} 54H${xs[2] + 16}V150Q${xs[2] + 16} 160 ${xs[2] + 6} 160H${xs[2] - 6}Q${xs[2] - 16} 160 ${xs[2] - 16} 150Z" fill="url(#${p}trach)" stroke="#b56a5e" stroke-width="1.8"/>` + Array.from({length: 9}, (_, k) => `<path d="M${xs[2] - 16} ${64 + k * 10.5}Q${xs[2]} ${68 + k * 10.5} ${xs[2] + 16} ${64 + k * 10.5}" fill="none" stroke="#f4e6e0" stroke-width="3.2"/>`).join('');
  // gas exchange system
  const gx = xs[3];
  b += `<path d="M${gx - 6} 50H${gx + 6}V88L${gx + 22} 104M${gx - 6} 88L${gx - 22} 104" fill="none" stroke="#b56a5e" stroke-width="5" stroke-linejoin="round"/>`;
  b += `<path d="M${gx - 10} 96C${gx - 30} 70 ${gx - 52} 84 ${gx - 54} 116C${gx - 56} 146 ${gx - 48} 166 ${gx - 30} 164C${gx - 14} 162 ${gx - 8} 140 ${gx - 10} 96Z" fill="url(#${p}lung)" stroke="#b56a5e" stroke-width="1.8"/><path d="M${gx + 10} 96C${gx + 30} 70 ${gx + 52} 84 ${gx + 54} 116C${gx + 56} 146 ${gx + 48} 166 ${gx + 30} 164C${gx + 14} 162 ${gx + 8} 140 ${gx + 10} 96Z" fill="url(#${p}lung)" stroke="#b56a5e" stroke-width="1.8"/>`;
  b += `<path d="M${gx - 6} 50H${gx + 6}V92H${gx - 6}Z" fill="#e7c2b8" stroke="#b56a5e" stroke-width="1.4"/>`;
  // human
  const hx = xs[4];
  b += `<circle cx="${hx}" cy="54" r="13" fill="url(#${p}skin)" stroke="#a5765a" stroke-width="1.6"/><path d="M${hx - 20} 72Q${hx} 66 ${hx + 20} 72L${hx + 28} 124L${hx + 20} 126L${hx + 14} 92L${hx + 14} 168L${hx + 4} 168L${hx} 126L${hx - 4} 168L${hx - 14} 168L${hx - 14} 92L${hx - 20} 126L${hx - 28} 124Z" fill="url(#${p}skin)" stroke="#a5765a" stroke-width="1.6" stroke-linejoin="round"/>`;
  b += `<path d="M${hx - 2} 70V84M${hx - 2} 84l-6 8M${hx - 2} 84l6 8" stroke="#b56a5e" stroke-width="2" fill="none"/><ellipse cx="${hx - 9}" cy="98" rx="5" ry="9" fill="#e7a89a" opacity=".85"/><ellipse cx="${hx + 5}" cy="98" rx="5" ry="9" fill="#e7a89a" opacity=".85"/>`;
  [['ciliated cell'], ['ciliated lining'], ['trachea'], ['gas exchange', 'system'], ['human']].forEach((ls, i) => ls.forEach((s, k) => { b += N(xs[i], 186 + k * 15, s, 'middle', {fill: INK}); }));
  // plant row
  const pal = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-10" y="-28" width="20" height="56" rx="7" fill="#eef7e2" stroke="#4f8a34" stroke-width="1.6"/>${[-20, -10, 0, 10, 20].map(y2 => `<ellipse cx="-5" cy="${y2}" rx="2.6" ry="4" fill="#5ea04a"/><ellipse cx="5" cy="${y2 + 4}" rx="2.6" ry="4" fill="#5ea04a"/>`).join('')}</g>`;
  b += pal(xs[0], 276, 1.4);
  b += `<rect x="${xs[1] - 60}" y="236" width="120" height="8" rx="3" fill="#d9edf3" stroke="#9cc4da" stroke-width="1"/>` + [-48, -24, 0, 24, 48].map(x => pal(xs[1] + x, 278, .96)).join('');
  b += `<g transform="translate(${xs[2]} 280) scale(.74) translate(${-xs[2]} -280)"><path d="M${xs[2] - 52} 290C${xs[2] - 30} 236 ${xs[2] + 30} 232 ${xs[2] + 54} 262C${xs[2] + 30} 310 ${xs[2] - 30} 316 ${xs[2] - 52} 290Z" fill="url(#${p}leaf)" stroke="#3f7a2a" stroke-width="1.8"/><path d="M${xs[2] - 62} 296L${xs[2] + 50} 264M${xs[2] - 24} 285L${xs[2] - 18} 262M${xs[2] - 22} 285L${xs[2] - 8} 302M${xs[2] + 6} 277L${xs[2] + 14} 254M${xs[2] + 8} 277L${xs[2] + 22} 290" fill="none" stroke="#2f6020" stroke-width="1.2"/></g>`;
  const shoot = (x, y, s, flower) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 40V-36" stroke="#4f8a34" stroke-width="3.4"/>${[[-1, 14], [1, 0], [-1, -16]].map(([d, yy]) => `<path d="M0 ${yy}C${d * 10} ${yy - 14} ${d * 30} ${yy - 14} ${d * 34} ${yy - 4}C${d * 26} ${yy + 4} ${d * 10} ${yy + 4} 0 ${yy}Z" fill="url(#${p}leaf)" stroke="#3f7a2a" stroke-width="1.2"/>`).join('')}${flower ? `${Array.from({length: 12}, (_, k) => `<ellipse cx="0" cy="-48" rx="3.2" ry="8" fill="#f2c430" transform="rotate(${k * 30} 0 -38)"/>`).join('')}<circle cx="0" cy="-38" r="7" fill="#7a4a1e"/>` : ''}</g>`;
  b += shoot(xs[3], 274, 1.25, false) + `<path d="M${xs[3] - 40} 324H${xs[3] + 40}" stroke="#a88a58" stroke-width="2" stroke-dasharray="4 3"/>`;
  b += shoot(xs[4], 268, 1.05, true) + `<path d="M${xs[4]} 310l-14 18M${xs[4]} 310l12 16M${xs[4]} 314v16" stroke="#a88a58" stroke-width="2"/><path d="M${xs[4] - 40} 310H${xs[4] + 40}" stroke="#a88a58" stroke-width="2" stroke-dasharray="4 3"/>`;
  [['palisade cell'], ['palisade', 'mesophyll'], ['leaf'], ['shoot system'], ['sunflower']].forEach((ls, i) => ls.forEach((s, k) => { b += N(xs[i], 350 + k * 15, s, 'middle', {fill: INK}); }));
  b += `<line x1="20" y1="222" x2="700" y2="222" stroke="#e3ece6" stroke-width="1.2"/>`;
  const defs = rad(p + 'cyto', '#fff3f0', '#f6d2cb', .45, .45, .7) + lin(p + 'trach', '#f0cfc6', '#d99a8c', false) + rad(p + 'lung', '#f8c8c0', '#df8a80', .4, .35, .8) + rad(p + 'skin', '#f6dcc6', '#dcae8e') + rad(p + 'leaf', '#a6d77a', '#4f8f34', .4, .35, .9);
  return {title: 'Levels of organisation', svg: svg(388, 'Two rows from cell to organism. Animal: ciliated cell, ciliated lining tissue, trachea, gas exchange system, human. Plant: palisade cell, palisade mesophyll tissue, leaf, shoot system, sunflower', defs, b),
    caption: 'A tissue is a group of cells with similar structures working together to perform a shared function. An organ is a group of tissues working together to perform specific functions. An organ system is a group of organs with related functions working together. Organ systems make up the organism.',
    lessons: ['lesson-gis-y10-specialised-cells', 'lesson-t02-detail-organisation', 'lesson-t02']};
})();

/* ---------- the light microscope ---------- */
ART['t02-microscope'] = (() => {
  const p = 't02-mic-';
  let b = '';
  b += `<rect x="190" y="372" width="240" height="26" rx="10" fill="url(#${p}body)" stroke="#3d4a56" stroke-width="1.8"/>`;
  b += `<path d="M236 372C230 320 236 280 262 250C276 232 280 200 272 160C268 130 284 104 320 92L340 120C318 130 308 150 312 172C318 214 312 250 296 276C280 300 280 340 290 372Z" fill="url(#${p}arm)" stroke="#3d4a56" stroke-width="1.8"/>`;
  b += `<rect x="326" y="352" width="70" height="20" rx="4" fill="#5a6672" stroke="#3d4a56" stroke-width="1.4"/><path d="M346 352Q361 330 376 352Z" fill="url(#${p}lamp)" stroke="#c9a44a" stroke-width="1.4"/>` + [[-12, 0], [0, -4], [12, 0]].map(([dx, dy]) => `<path d="M${361 + dx * 1.4} ${326 + dy}L${361 + dx * 2.2} ${288}" stroke="#e8c34a" stroke-width="1.6" stroke-dasharray="3 3"/>`).join('');
  b += `<rect x="290" y="270" width="160" height="14" rx="3" fill="url(#${p}body)" stroke="#3d4a56" stroke-width="1.6"/><rect x="356" y="270" width="12" height="14" fill="#fff8d6" opacity=".9"/>`;
  b += `<rect x="314" y="262" width="104" height="8" rx="1.5" fill="#e3f1f8" stroke="#8fb7cf" stroke-width="1.2"/><circle cx="362" cy="266" r="4" fill="#f2a0b4" opacity=".8"/>`;
  b += `<path d="M300 262H338M424 262H442" stroke="#8a96a2" stroke-width="3" stroke-linecap="round"/>`;
  b += `<path d="M340 96L380 96L380 186L340 186Z" fill="url(#${p}tube)" stroke="#3d4a56" stroke-width="1.8" transform="rotate(0)"/>`;
  b += `<rect x="346" y="54" width="28" height="44" rx="3" fill="url(#${p}tube)" stroke="#3d4a56" stroke-width="1.6"/><rect x="342" y="48" width="36" height="10" rx="3" fill="#3d4a56"/>`;
  b += `<path d="M330 186H390L398 204H322Z" fill="url(#${p}body)" stroke="#3d4a56" stroke-width="1.6"/>`;
  b += `<path d="M352 204H372V236H367V248H357V236H352Z" fill="url(#${p}obj)" stroke="#3d4a56" stroke-width="1.4"/>`;
  b += `<path d="M330 202L322 222L330 226L340 206Z" fill="url(#${p}obj)" stroke="#3d4a56" stroke-width="1.4"/><path d="M390 202L398 222L390 226L380 206Z" fill="url(#${p}obj)" stroke="#3d4a56" stroke-width="1.4"/>`;
  b += `<circle cx="270" cy="208" r="18" fill="url(#${p}knob)" stroke="#3d4a56" stroke-width="1.6"/><circle cx="270" cy="208" r="6" fill="#3d4a56"/><circle cx="276" cy="306" r="11" fill="url(#${p}knob)" stroke="#3d4a56" stroke-width="1.6"/><circle cx="276" cy="306" r="3.5" fill="#3d4a56"/>`;
  b += L(150, 56, 'end', 348, 60, 'eyepiece lens', {note: 'often ×10'}) + L(150, 140, 'end', 340, 140, 'tube') + L(150, 204, 'end', 252, 208, 'coarse focus', {note: 'big moves; low power'}) + L(150, 300, 'end', 266, 306, 'fine focus', {note: 'sharpen the image'}) + L(150, 384, 'end', 196, 386, 'base');
  b += L(150, 254, 'end', 284, 252, 'arm') + L(486, 214, 'start', 372, 226, 'objective lenses', {note: 'e.g. ×4, ×10, ×40'}) + L(486, 256, 'start', 418, 264, 'slide', {via: [470, 256]}) + L(486, 296, 'start', 446, 278, 'stage') + L(486, 350, 'start', 376, 352, 'lamp', {note: 'light passes up through'});
  b += pill(360, 424, 'total magnification = eyepiece × objective, e.g. 10 × 40 = ×400', 520, {size: 14});
  const defs = lin(p + 'body', '#eef1f4', '#b9c3cc') + lin(p + 'arm', '#f3f5f7', '#c3ccd4', false) + lin(p + 'tube', '#dfe5ea', '#f7f9fa', false, '#c9d2da') + lin(p + 'obj', '#e6ebef', '#a9b4be', false) + rad(p + 'knob', '#eef1f4', '#8a96a2') + rad(p + 'lamp', '#fffbe0', '#f2cf5a', .5, .7, .7);
  return {title: 'The light microscope', svg: svg(446, 'A light microscope: eyepiece lens, tube, arm, objective lenses, slide on the stage, lamp, coarse and fine focus knobs and base, with total magnification equals eyepiece times objective', defs, b),
    caption: 'Light from the lamp passes up through the specimen on the slide, then through the objective lens and the eyepiece lens. Start with the lowest-power objective and the coarse focus; at high power use only the fine focus. Total magnification = eyepiece magnification × objective magnification.',
    lessons: ['lesson-gis-y10-microscopes', 'lesson-magnification', 'lesson-t02-detail-cells']};
})();

export {ART};
