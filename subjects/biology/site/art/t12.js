// Fresh Biology · Topic 12 Respiration: drawn, labelled diagrams (kit.js; see index.js).
import {T, N, H, L, A, AQ, BA, pill, rad, lin, svg, rng, mitoG, orgDefs, nucG, f, INK, LEAD, NOTE, ACC} from './kit.js';

const ART = {};
const GOLD = '#e9a91c';

/* ---------- aerobic and anaerobic, side by side ---------- */
ART['t12-compare'] = (() => {
  const p = 't12-cm-';
  let b = '';
  const W = 220, cols = [20, 250, 480];
  const head = ['Aerobic respiration', 'Anaerobic: in muscles', 'Anaerobic: in yeast'];
  const sub = ['in most cells, with oxygen', 'during vigorous exercise', 'fermentation'];
  cols.forEach((x, i) => {
    b += `<rect x="${x}" y="20" width="${W}" height="420" rx="18" fill="#fff" stroke="#cfe0d6" stroke-width="1.5"/>`;
    b += T(x + W / 2, 48, head[i], 'middle', {w: 600, size: 15.5}) + N(x + W / 2, 66, sub[i], 'middle');
  });
  // icons
  const c0 = cols[0] + W / 2, c1 = cols[1] + W / 2, c2 = cols[2] + W / 2, iy = 128;
  b += `<ellipse cx="${c0}" cy="${iy}" rx="74" ry="44" fill="url(#${p}cell)" stroke="#c98a76" stroke-width="1.6"/>` + nucG(c0 - 34, iy - 4, 18, 15, p) + mitoG(c0 + 22, iy - 14, 20, 9, -15, p) + mitoG(c0 + 30, iy + 18, 18, 8, 20, p) + mitoG(c0 - 8, iy + 24, 16, 7, -8, p);
  b += N(c0 + 66, iy + 60, 'mitochondria', 'end');
  // muscle fibres
  b += `<path d="M${c1 - 84} ${iy}C${c1 - 60} ${iy - 46} ${c1 + 60} ${iy - 46} ${c1 + 84} ${iy}C${c1 + 60} ${iy + 46} ${c1 - 60} ${iy + 46} ${c1 - 84} ${iy}Z" fill="url(#${p}mus)" stroke="#9b3d33" stroke-width="1.8"/>`;
  for (let k = -3; k <= 3; k++) b += `<path d="M${c1 - 70} ${iy + k * 8}Q${c1} ${iy + k * 8 * 1.25} ${c1 + 70} ${iy + k * 8}" fill="none" stroke="#f3b2a8" stroke-width="1.3" opacity=".8"/>`;
  b += `<path d="M${c1 - 98} ${iy}H${c1 - 84}M${c1 + 84} ${iy}H${c1 + 98}" stroke="#e8dcc4" stroke-width="6" stroke-linecap="round"/>`;
  // yeast cells, budding
  const yc = (x, y, rx, ry, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><ellipse rx="${rx}" ry="${ry}" fill="url(#${p}yeast)" stroke="#a88a4a" stroke-width="1.6"/><circle cx="${f(-rx * .2)}" cy="0" r="${f(ry * .32)}" fill="#c9b0e4" stroke="#7a5bb0" stroke-width="1"/><circle cx="${f(rx * .35)}" cy="${f(ry * .2)}" r="${f(ry * .26)}" fill="#e8f2f8" stroke="#8fb0c0" stroke-width="1"/></g>`;
  b += yc(c2 - 30, iy - 4, 34, 26, -10) + yc(c2 + 22, iy - 30, 16, 13, 20) + yc(c2 + 34, iy + 20, 28, 22, 15);
  // equations
  const eq = (x, y, lines, sym) => lines.map((t, k) => T(x, y + k * 20, t, 'middle', {w: 600, size: 14.5})).join('') + (sym ? N(x, y + lines.length * 20 + 6, sym, 'middle', {fill: INK, size: 13}) : '');
  b += eq(c0, 214, ['glucose + oxygen', '→ carbon dioxide + water'], 'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O');
  b += eq(c1, 214, ['glucose → lactic acid'], '');
  b += eq(c2, 214, ['glucose → alcohol (ethanol)', '+ carbon dioxide'], 'C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂');
  b += N(cols[0] + W / 2, 280, '(symbol equation: Extended)', 'middle', {size: 11.5}) + N(cols[2] + W / 2, 280, '(symbol equation: Extended)', 'middle', {size: 11.5});
  // energy bars
  const bar = (x, w, lab) => N(x + 20, 312, 'energy released per glucose', 'start', {size: 12}) + `<rect x="${x + 20}" y="320" width="${W - 40}" height="18" rx="9" fill="#f1f4f2"/><rect x="${x + 20}" y="320" width="${w}" height="18" rx="9" fill="url(#${p}en)"/>` + T(x + 20, 358, lab, 'start', {size: 13.5, w: 600});
  b += bar(cols[0], W - 40, 'a lot') + bar(cols[1], 22, 'much less') + bar(cols[2], 22, 'much less');
  // notes
  const notes = [['needs oxygen; glucose is broken', 'down completely'], ['no oxygen needed; lactic acid', 'builds up: an oxygen debt'], ['the carbon dioxide makes bread', 'rise; ethanol is used in brewing']];
  cols.forEach((x, i) => notes[i].forEach((t, k) => b += N(x + W / 2, 386 + k * 17, t, 'middle')));
  b += N(cols[1] + W / 2, 424, 'no carbon dioxide is made', 'middle', {size: 12.5});
  const defs = orgDefs(p) + rad(p + 'cell', '#fff6f1', '#f6d8cb', .45, .4, .8) + rad(p + 'mus', '#ee8a80', '#b8463d', .45, .4, .8) + rad(p + 'yeast', '#fbf3dc', '#ead49a', .4, .35, .8) + lin(p + 'en', '#f6c64e', GOLD, false);
  return {title: 'Aerobic and anaerobic respiration', caption: 'Aerobic respiration uses oxygen and releases much more energy per glucose molecule. Anaerobic respiration releases energy without oxygen: muscles make lactic acid; yeast makes alcohol (ethanol) and carbon dioxide. Extended: the balanced symbol equations.',
    svg: svg(456, 'Three cards comparing aerobic respiration in a cell with mitochondria, anaerobic respiration in muscle making lactic acid and anaerobic respiration in yeast making ethanol and carbon dioxide, with word and symbol equations and bars for the energy released', defs, b),
    lessons: ['lesson-t12-detail-respiration', 'lesson-gis-y10-anaerobic-respiration', 'lesson-gis-y11-respiration-recap', 'lesson-t12-detail-oxygen-debt', 'lesson-t12']};
})();

/* ---------- oxygen debt ---------- */
ART['t12-oxygen-debt'] = (() => {
  const p = 't12-od-';
  const X0 = 82, X1 = 420, Y0 = 300, Y1 = 60;
  let b = '';
  const xs = 160, xe = 270;
  b += `<rect x="${xs}" y="${Y1}" width="${xe - xs}" height="${Y0 - Y1}" fill="#fdeee6"/><rect x="${xe}" y="${Y1}" width="${X1 - xe}" height="${Y0 - Y1}" fill="#eef6f0"/>`;
  b += T((X0 + xs) / 2, Y1 + 18, 'rest', 'middle', {size: 13, fill: NOTE}) + T((xs + xe) / 2, Y1 + 18, 'vigorous exercise', 'middle', {size: 13, fill: '#a4532f', w: 600}) + T((xe + X1) / 2, Y1 + 18, 'recovery', 'middle', {size: 13, fill: '#1f6b38', w: 600});
  const curve = `M${X0} 270H${xs}C${xs + 30} 268 ${xs + 60} 160 ${xe} 112C${xe + 30} 106 ${xe + 46} 150 ${xe + 70} 196C${xe + 96} 240 ${xe + 120} 266 ${X1} 270`;
  b += `<path d="${curve}" fill="none" stroke="#c0603a" stroke-width="3.4" stroke-linecap="round"/>`;
  b += `<path d="M${X0} ${Y1 - 6}V${Y0}H${X1 + 8}" fill="none" stroke="${INK}" stroke-width="1.8"/>` + A(X0, Y1 + 2, X0, Y1 - 12, INK, 1.8, 9) + A(X1, Y0, X1 + 14, Y0, INK, 1.8, 9);
  b += `<g transform="translate(36 ${(Y0 + Y1) / 2}) rotate(-90)">${T(0, 0, 'lactic acid in the blood', 'middle', {w: 600})}</g>`;
  b += T((X0 + X1) / 2, Y0 + 30, 'time', 'middle', {w: 600});
  b += L(xe - 70, 150, 'end', xe - 30, 130, 'builds up', {size: 13.5, note: 'anaerobic respiration'}).replace(/text-anchor="end"/g, 'text-anchor="end"');
  b += L(X1 - 8, 124, 'end', xe + 92, 226, 'falls slowly', {size: 13.5, note: 'in the liver'});
  // where it goes
  const fx = 452;
  b += `<rect x="${fx}" y="40" width="252" height="300" rx="18" fill="#f7fbf8" stroke="#cfe0d6" stroke-width="1.2"/>`;
  b += T(fx + 126, 66, 'Paying back the oxygen debt', 'middle', {w: 600, size: 14.5});
  const step = (y, t1, t2, c) => `<rect x="${fx + 16}" y="${y}" width="220" height="50" rx="12" fill="#fff" stroke="${c}" stroke-width="1.3"/>` + T(fx + 126, y + 21, t1, 'middle', {size: 13.5, w: 600}) + N(fx + 126, y + 39, t2, 'middle', {fill: INK});
  b += step(84, 'lactic acid in muscles', 'passes into the blood', '#efc3b4') + A(fx + 126, 136, fx + 126, 152, LEAD, 1.6, 7);
  b += step(154, 'fast heart rate', 'carries it to the liver', '#efc3b4') + A(fx + 126, 206, fx + 126, 222, LEAD, 1.6, 7);
  b += step(224, 'in the liver', 'it is broken down using oxygen', '#bcd9c5');
  b += N(fx + 126, 296, 'Deep, fast breathing supplies', 'middle', {fill: INK}) + N(fx + 126, 313, 'the extra oxygen needed.', 'middle', {fill: INK});
  b += N((X0 + X1) / 2 + 20, 352, 'illustrative curve', 'middle', {size: 12});
  return {title: 'Lactic acid and the oxygen debt (Extended)', caption: 'In vigorous exercise muscles respire anaerobically as well, and lactic acid builds up in the muscles and blood: an oxygen debt. Afterwards the heart rate stays high to carry lactic acid to the liver, and deep, fast breathing supplies oxygen for its aerobic respiration there. The curve shows illustrative values.',
    svg: svg(364, 'Graph of lactic acid in the blood against time: steady at rest, rising during vigorous exercise and falling slowly during recovery; beside it, the steps by which lactic acid is carried to the liver and broken down using oxygen', '', b),
    lessons: ['lesson-t12-detail-oxygen-debt', 'lesson-gis-y10-anaerobic-respiration', 'lesson-gis-y11-respiration-recap', 'lesson-gis-y11-exercise']};
})();

/* ---------- yeast and temperature ---------- */
ART['t12-yeast'] = (() => {
  const p = 't12-ys-';
  let b = '';
  // water bath
  b += `<path d="M30 160V330Q30 344 44 344H226Q240 344 240 330V160" fill="url(#${p}bath)" stroke="#6f8a9c" stroke-width="2"/><path d="M32 186H238" stroke="#8fb6cc" stroke-width="1.5"/>`;
  // boiling tube with yeast suspension
  const bx = 110;
  b += `<path d="M${bx - 22} 100V300a22 22 0 0 0 44 0V100" fill="url(#${p}glass)" stroke="#6f8a9c" stroke-width="2"/><path d="M${bx - 20} 200V300a20 20 0 0 0 40 0V200Z" fill="url(#${p}yeast)"/>`;
  b += `<rect x="${bx - 20}" y="194" width="40" height="7" fill="#f2d27a" opacity=".9"/>`;
  const R = rng(4); for (let i = 0; i < 18; i++) b += `<circle cx="${f(bx - 14 + R() * 28)}" cy="${f(210 + R() * 100)}" r="${f(1.6 + R() * 1.6)}" fill="#c9a85c" opacity=".8"/>`;
  b += `<rect x="${bx - 26}" y="86" width="52" height="22" rx="5" fill="#9b7350" stroke="#6f4f33" stroke-width="1.4"/>`;
  // delivery tube to a tube of limewater
  const gl = d => `<path d="${d}" fill="none" stroke="#6f8a9c" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#eef6fa" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>`;
  const lx = 330;
  b += gl(`M${bx} 112V60H${lx - 6}V300`);
  b += `<path d="M${lx - 24} 150V320a24 24 0 0 0 48 0V150" fill="url(#${p}glass)" stroke="#6f8a9c" stroke-width="2"/><path d="M${lx - 22} 220V320a22 22 0 0 0 44 0V220Z" fill="url(#${p}lime)"/>`;
  b += gl(`M${lx - 6} 120V300`);
  for (let i = 0; i < 7; i++) b += `<circle cx="${f(lx - 6 + (R() - .5) * 12)}" cy="${f(300 - i * 12)}" r="${f(2.4 + R() * 2)}" fill="#fff" stroke="#9fb5bf" stroke-width="1"/>`;
  // thermometer
  b += `<rect x="196" y="90" width="12" height="220" rx="6" fill="#fdfdfd" stroke="#8a9aa4" stroke-width="1.4"/><circle cx="202" cy="312" r="10" fill="#d0433a" stroke="#9b2a22" stroke-width="1.2"/><rect x="199" y="200" width="6" height="110" fill="#d0433a"/>`;
  // labels
  b += L(22, 384, 'start', bx - 10, 270, 'yeast in glucose solution', {size: 14, via: [60, 372]});
  b += L(250, 120, 'start', 208, 150, 'thermometer', {size: 14});
  b += L(250, 384, 'start', 220, 320, 'water bath', {size: 14, note: 'set temperature', via: [250, 372]});
  b += L(388, 250, 'start', lx + 22, 260, 'limewater', {size: 14, note: 'turns milky: CO₂'});
  b += L(388, 120, 'start', lx - 2, 108, 'delivery tube', {size: 14});
  b += L(40, 34, 'start', bx - 16, 197, 'layer of oil', {size: 14, note: 'keeps air out (for anaerobic)', via: [40, 196]});
  // graph: rate against temperature
  const gx0 = 516, gx1 = 700, gy0 = 300, gy1 = 110;
  b += `<path d="M${gx0} ${gy1 - 8}V${gy0}H${gx1 + 4}" fill="none" stroke="${INK}" stroke-width="1.6"/>`;
  b += `<path d="M${gx0 + 6} ${gy0 - 12}C${gx0 + 60} ${gy0 - 40} ${gx0 + 96} ${gy1 + 20} ${gx0 + 124} ${gy1 + 14}C${gx0 + 144} ${gy1 + 10} ${gx0 + 158} ${gy0 - 60} ${gx0 + 178} ${gy0 - 14}" fill="none" stroke="${ACC}" stroke-width="3.2" stroke-linecap="round"/>`;
  b += `<line x1="${gx0 + 124}" y1="${gy1 + 14}" x2="${gx0 + 124}" y2="${gy0}" stroke="${LEAD}" stroke-width="1.2" stroke-dasharray="4 4"/>` + N(gx0 + 124, gy0 + 16, 'optimum', 'middle');
  b += T((gx0 + gx1) / 2, gy0 + 40, 'temperature', 'middle', {w: 600, size: 13.5});
  b += `<g transform="translate(${gx0 - 16} ${(gy0 + gy1) / 2}) rotate(-90)">${T(0, 0, 'bubbles per minute', 'middle', {w: 600, size: 13.5})}</g>`;
  b += T((gx0 + gx1) / 2 + 8, 76, 'Rate of respiration', 'middle', {w: 600, size: 14.5}) + N((gx0 + gx1) / 2 + 8, 94, 'illustrative curve', 'middle', {size: 12});
  b += N(gx0 + 64, gy0 + 76, 'enzymes control respiration,', 'middle', {fill: INK}) + N(gx0 + 64, gy0 + 92, 'so it slows when they denature', 'middle', {fill: INK});
  const defs = lin(p + 'bath', '#eaf4fb', '#cfe4f1') + lin(p + 'glass', '#f7fbfd', '#e2edf3', false) + lin(p + 'yeast', '#f6e7b8', '#e8cf82') + lin(p + 'lime', '#f3f1ec', '#dcd6c8');
  return {title: 'Yeast respiration and temperature', caption: 'Yeast in glucose solution respires and gives off carbon dioxide, which turns limewater milky. Count the bubbles per minute at different water-bath temperatures, keeping the yeast mass, glucose concentration and volume the same; a tube with no yeast is a control. The rate rises to an optimum, then falls.',
    svg: svg(424, 'A boiling tube of yeast in glucose solution, under a layer of oil, standing in a water bath with a thermometer; a delivery tube carries carbon dioxide into limewater; beside it, a graph of bubbles per minute against temperature rising to an optimum and then falling', defs, b),
    lessons: ['lesson-t12-detail-respiration', 'lesson-gis-y10-aerobic-respiration', 'lesson-gis-y10-anaerobic-respiration', 'lesson-t12']};
})();

/* ---------- what the energy is used for ---------- */
ART['t12-energy-uses'] = (() => {
  const p = 't12-eu-';
  let b = '';
  const cx = 360, cy = 214;
  // the cell
  b += `<ellipse cx="${cx}" cy="${cy}" rx="96" ry="72" fill="url(#${p}cell)" stroke="#c98a76" stroke-width="2"/>` + nucG(cx - 44, cy - 10, 22, 18, p);
  b += mitoG(cx + 26, cy - 30, 24, 10, -12, p) + mitoG(cx + 38, cy + 12, 22, 9, 18, p) + mitoG(cx - 14, cy + 34, 20, 8, -6, p);
  b += H(cx, 42, 'Respiration in every living cell releases energy for:');
  b += T(cx, cy + 98, 'glucose + oxygen', 'middle', {size: 13, fill: NOTE}) + T(cx, cy + 114, '→ carbon dioxide + water', 'middle', {size: 13, fill: NOTE});
  // cards
  const icons = {
    muscle: (x, y) => `<path d="M${x - 20} ${y}C${x - 12} ${y - 14} ${x + 12} ${y - 14} ${x + 20} ${y}C${x + 12} ${y + 14} ${x - 12} ${y + 14} ${x - 20} ${y}Z" fill="#e57a70" stroke="#9b3d33" stroke-width="1.4"/>` + A(x - 22, y - 18, x - 10, y - 8, LEAD, 1.4, 5) + A(x + 22, y - 18, x + 10, y - 8, LEAD, 1.4, 5),
    protein: (x, y) => [-15, -5, 5, 15].map((d, i) => `<circle cx="${x + d}" cy="${y + (i % 2 ? 5 : -5)}" r="5.5" fill="${['#7cc36a', '#e9a91c', '#5a8fd0', '#d0603a'][i]}" stroke="#4a5a52" stroke-width="1"/>`).join(''),
    divide: (x, y) => `<path d="M${x - 22} ${y}C${x - 22} ${y - 16} ${x - 4} ${y - 16} ${x} ${y - 6}C${x + 4} ${y - 16} ${x + 22} ${y - 16} ${x + 22} ${y}C${x + 22} ${y + 16} ${x + 4} ${y + 16} ${x} ${y + 6}C${x - 4} ${y + 16} ${x - 22} ${y + 16} ${x - 22} ${y}Z" fill="#fbe4da" stroke="#c98a76" stroke-width="1.4"/><circle cx="${x - 11}" cy="${y}" r="5" fill="#b49ad9"/><circle cx="${x + 11}" cy="${y}" r="5" fill="#b49ad9"/>`,
    active: (x, y) => `<rect x="${x - 22}" y="${y - 4}" width="44" height="8" fill="#f2d27a" stroke="#b8963a" stroke-width="1"/><rect x="${x - 6}" y="${y - 10}" width="12" height="20" rx="4" fill="#7fb0dc" stroke="#3f6fa8" stroke-width="1.1"/>` + A(x, y - 20, x, y + 18, '#2f6fb0', 1.6, 6),
    growth: (x, y) => `<path d="M${x - 12} ${y + 14}V${y + 2}M${x + 10} ${y + 14}V${y - 12}" stroke="#3f7a2c" stroke-width="2" stroke-linecap="round"/><ellipse cx="${x - 16}" cy="${y + 2}" rx="5" ry="3" fill="#7cc36a"/><ellipse cx="${x + 4}" cy="${y - 8}" rx="7" ry="4" fill="#7cc36a" transform="rotate(-20 ${x + 4} ${y - 8})"/><ellipse cx="${x + 16}" cy="${y - 14}" rx="7" ry="4" fill="#7cc36a" transform="rotate(20 ${x + 16} ${y - 14})"/><path d="M${x - 24} ${y + 15}H${x + 24}" stroke="#a5835c" stroke-width="2"/>`,
    nerve: (x, y) => `<circle cx="${x - 16}" cy="${y}" r="7" fill="#c9b0e4" stroke="#7a5bb0" stroke-width="1.2"/><path d="M${x - 9} ${y}H${x + 22}M${x + 22} ${y}l5 -5M${x + 22} ${y}l5 5" fill="none" stroke="#7a5bb0" stroke-width="2" stroke-linecap="round"/><path d="M${x - 2} ${y - 9}l5 5 -4 2 5 5" fill="none" stroke="${GOLD}" stroke-width="1.8" stroke-linejoin="round"/>`,
    temp: (x, y) => `<rect x="${x - 4}" y="${y - 18}" width="8" height="28" rx="4" fill="#fff" stroke="#8a9aa4" stroke-width="1.2"/><circle cx="${x}" cy="${y + 12}" r="6" fill="#d0433a"/><rect x="${x - 2}" y="${y - 4}" width="4" height="14" fill="#d0433a"/>`,
  };
  const items = [['muscle', 'muscle contraction', 'movement'], ['protein', 'protein synthesis', 'joining amino acids'], ['divide', 'cell division', 'new cells'], ['growth', 'growth', 'larger and more cells'],
    ['active', 'active transport', 'against a gradient'], ['nerve', 'nerve impulses', 'passing along neurones'], ['temp', 'body temperature', 'kept constant, about 37 °C']];
  const card = (x, y, k, t, n) => `<rect x="${x}" y="${y - 28}" width="214" height="56" rx="14" fill="#fff" stroke="#cfe0d6" stroke-width="1.4"/>` + icons[k](x + 34, y) + T(x + 66, y - 3, t, 'start', {w: 600, size: 14}) + N(x + 66, y + 14, n, 'start', {size: 12});
  const left = [104, 176, 248, 320], right = [128, 214, 300];
  items.slice(0, 4).forEach(([k, t, n], i) => { b += card(20, left[i], k, t, n); b += `<path d="M234 ${left[i]}L${cx - 92} ${f(cy + (left[i] - cy) * .35)}" stroke="${GOLD}" stroke-width="2" stroke-dasharray="1 5" stroke-linecap="round"/>`; });
  items.slice(4).forEach(([k, t, n], i) => { b += card(486, right[i], k, t, n); b += `<path d="M486 ${right[i]}L${cx + 92} ${f(cy + (right[i] - cy) * .35)}" stroke="${GOLD}" stroke-width="2" stroke-dasharray="1 5" stroke-linecap="round"/>`; });
  b += BA(cx, cy - 74, cx, cy - 112, 14, GOLD) + T(cx + 18, cy - 90, 'energy', 'start', {w: 700, fill: '#9a6a08', size: 14});
  const defs = orgDefs(p) + rad(p + 'cell', '#fff6f1', '#f6d8cb', .45, .4, .8);
  return {title: 'What the energy from respiration is used for', caption: 'Respiration releases energy from nutrient molecules in every living cell. It is used for muscle contraction, protein synthesis, cell division, growth, active transport, the passage of nerve impulses and keeping a constant body temperature. Respiration releases energy; it never makes it.',
    svg: svg(372, 'A cell with mitochondria releasing energy in respiration, surrounded by seven uses: muscle contraction, protein synthesis, cell division, growth, active transport, nerve impulses and keeping a constant body temperature', defs, b),
    lessons: ['lesson-gis-y10-aerobic-respiration', 'lesson-t12-detail-respiration', 'lesson-t12']};
})();

export {ART};
