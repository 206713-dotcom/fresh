// Fresh Biology · Topic 6 Plant nutrition: drawn, labelled diagrams (see index.js and kit.js).
import {T, N, H, L, A, AQ, BA, pill, rad, lin, svg, rng, chlG, orgDefs, f, INK, LEAD, NOTE, ACC} from './kit.js?v=1';

// a simple leaf blade centred on (0,0), pointing along +x
const blade = (l, w) => `M${f(-l / 2)} 0C${f(-l / 4)} ${f(-w)} ${f(l / 4)} ${f(-w)} ${f(l / 2)} 0C${f(l / 4)} ${f(w)} ${f(-l / 4)} ${f(w)} ${f(-l / 2)} 0Z`;
// small graph frame: origin (x, y), width w, height h, axis names
const axes = (x, y, w, h, xl, yl) => `<path d="M${x} ${y - h}V${y}H${x + w}" fill="none" stroke="${INK}" stroke-width="1.6"/>` + A(x, y - h + 8, x, y - h - 4, INK, 1.6, 8) + A(x + w - 8, y, x + w + 4, y, INK, 1.6, 8)
  + N(x + w / 2, y + 20, xl, 'middle', {fill: INK}) + `<text x="${x - 12}" y="${y - h / 2}" text-anchor="middle" font-size="13" style="fill:${INK}" transform="rotate(-90 ${x - 12} ${y - h / 2})">${yl}</text>`;
const curve = (d, c = ACC, w = 3) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

export const ART = {};

/* ---------- pondweed and a lamp ---------- */
ART['t06-pondweed'] = (() => {
  const p = 't06-pw-';
  let b = '';
  // bench
  b += `<rect x="16" y="284" width="688" height="10" rx="4" fill="#e7ddd0"/>`;
  // lamp: base, arm, shade, bulb
  b += `<rect x="40" y="270" width="80" height="14" rx="6" fill="#56616a"/><path d="M80 272L64 180L96 112" fill="none" stroke="#56616a" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;
  b += `<g transform="translate(110 126) rotate(28)"><path d="M-30 -22L30 -22L44 26L-44 26Z" fill="url(#${p}shade)" stroke="#3b444b" stroke-width="2" stroke-linejoin="round"/><ellipse cx="0" cy="26" rx="28" ry="9" fill="url(#${p}bulb)"/></g>`;
  // light rays toward the tube
  b += [[132, 150, 284, 166], [128, 166, 282, 196], [120, 180, 282, 226]].map(([a, c, d, e]) => A(a, c, d, e, '#e9a91c', 2.4, 10)).join('');
  b += T(150, 116, 'light', 'start', {w: 600, fill: '#b9800f'});
  // beaker of water
  b += `<path d="M300 120V272Q300 282 310 282H430Q440 282 440 272V120" fill="url(#${p}water)" stroke="#8fb0c4" stroke-width="2.4"/><path d="M300 140H440" stroke="#9cc6e0" stroke-width="1.5"/><path d="M294 118H306M434 118H446" stroke="#8fb0c4" stroke-width="2.4" stroke-linecap="round"/>`;
  // boiling tube with solution
  b += `<path d="M352 78V246A18 18 0 0 0 388 246V78" fill="url(#${p}sol)" stroke="#7d93a3" stroke-width="2.2"/><path d="M352 96H388" stroke="#a9cbe0" stroke-width="1.4"/><path d="M346 76H358M382 76H394" stroke="#7d93a3" stroke-width="2.2" stroke-linecap="round"/>`;
  // pondweed: stem upside down, cut end at the top, whorls of small leaves
  let w = `<path d="M370 252C366 220 374 186 369 140" fill="none" stroke="#3f7a2c" stroke-width="3.4" stroke-linecap="round"/>`;
  [244, 226, 208, 190, 172, 154].forEach((y, i) => {
    const x = 370 + Math.sin(i * 1.3) * 2.5;
    [-60, -25, 25, 60].forEach((a, k) => { w += `<g transform="translate(${f(x)} ${y}) rotate(${a + (k < 2 ? 180 : 0) + (i % 2 ? 8 : -8)})"><path d="${blade(20, 4)}" transform="translate(10 0)" fill="url(#${p}weed)" stroke="#2f6b28" stroke-width="1"/></g>`; });
  });
  b += w + `<path d="M366 140H373" stroke="#2f6b28" stroke-width="2.4"/>`;
  // bubbles rising from the cut end
  b += [[370, 128, 3.6], [368, 114, 3], [371, 102, 3.4], [369, 88, 2.8]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#ffffff" stroke="#5f8fb4" stroke-width="1.3"/>`).join('');
  // metre rule
  b += `<rect x="96" y="296" width="276" height="18" rx="3" fill="#f4e6b8" stroke="#c4a656" stroke-width="1.3"/>`;
  for (let x = 100; x <= 368; x += 8) b += `<line x1="${x}" y1="296" x2="${x}" y2="${(x - 100) % 40 ? 302 : 307}" stroke="#a08440" stroke-width="1"/>`;
  b += `<path d="M110 324V336M370 324V336M110 330H370" stroke="${LEAD}" stroke-width="1.4"/>` + N(240, 350, 'distance from lamp to pondweed', 'middle', {fill: INK});
  // labels
  const lx = 470;
  b += L(lx, 70, 'start', 372, 106, 'bubbles of oxygen', {note: 'count them for 1 minute'});
  b += L(lx, 132, 'start', 380, 200, 'pondweed', {note: 'cut end of the stem upwards'});
  b += L(lx, 194, 'start', 386, 238, 'sodium hydrogencarbonate', {note: 'solution: supplies carbon dioxide'});
  b += L(lx, 256, 'start', 434, 262, 'beaker of water', {note: 'keeps the temperature steady'});
  b += L(168, 262, 'start', 118, 272, 'lamp');
  // results: illustrative graph
  const gx = 470, gy = 446, gw = 210, gh = 104;
  b += axes(gx, gy, gw, gh, 'distance from lamp', 'bubbles per minute');
  b += curve(`M${gx + 14} ${gy - 94}C${gx + 54} ${gy - 52} ${gx + 100} ${gy - 22} ${gx + 196} ${gy - 12}`);
  [[gx + 14, gy - 94], [gx + 46, gy - 62], [gx + 86, gy - 36], [gx + 136, gy - 20], [gx + 190, gy - 13]].forEach(([x, y]) => { b += `<circle cx="${x}" cy="${y}" r="4" fill="#fff" stroke="${ACC}" stroke-width="2"/>`; });
  b += N(gx + 96, gy - 80, 'closer lamp: more', 'start') + N(gx + 96, gy - 64, 'light, more bubbles', 'start');
  // method
  const step = (y, n, s1, s2) => `<circle cx="40" cy="${y - 5}" r="12" fill="${ACC}"/>` + T(40, y, String(n), 'middle', {w: 600, size: 13, fill: '#fff'}) + T(62, y, s1, 'start', {size: 14}) + N(62, y + 16, s2, 'start');
  b += step(388, 1, 'Leave the pondweed a few minutes to adjust,', 'then count bubbles for 1 minute; repeat and find a mean') + step(432, 2, 'Move the lamp to a new distance and repeat.', 'Keep temperature and carbon dioxide the same');
  const defs = lin(p + 'shade', '#7b8790', '#4a545b') + rad(p + 'bulb', '#fffbe0', '#f6d36a', .5, .3, .8) + lin(p + 'water', '#f1f8fd', '#d6eaf6') + lin(p + 'sol', '#eaf6fb', '#cfe7f3') + lin(p + 'weed', '#8fd06f', '#4a9a3a');
  return {title: 'Pondweed and a lamp', caption: 'The rate of photosynthesis can be measured by counting the bubbles of oxygen given off by pondweed in a set time. Moving the lamp closer increases the light intensity, so more bubbles are given off; the graph shows illustrative values.', svg: svg(480, 'A lamp shining on pondweed in a boiling tube of sodium hydrogencarbonate solution, standing in a beaker of water, with a metre rule for the distance, bubbles of oxygen rising, a graph of bubbles per minute falling with distance, and the method', defs, b), lessons: ['lesson-t06-detail-investigations', 'lesson-gis-y10-limiting-factors', 'lesson-t06-detail-limiting']};
})();

/* ---------- limiting factors ---------- */
ART['t06-limiting'] = (() => {
  const p = 't06-lf-';
  let b = '';
  const gy = 220, gh = 160, gw = 180, X = [56, 296, 536];
  // light intensity, two carbon dioxide concentrations
  let x = X[0];
  b += H(x + gw / 2, 30, 'Light intensity');
  b += axes(x, gy, gw, gh, 'light intensity', 'rate of photosynthesis');
  b += curve(`M${x} ${gy - 4}C${x + 50} ${gy - 110} ${x + 80} ${gy - 128} ${x + 176} ${gy - 130}`, '#2f8f4e');
  b += curve(`M${x} ${gy - 4}C${x + 34} ${gy - 74} ${x + 56} ${gy - 82} ${x + 176} ${gy - 84}`, '#7fae5f');
  b += N(x + 176, gy - 140, '0.1% CO₂', 'end', {fill: '#2f8f4e', w: 600}) + N(x + 176, gy - 94, '0.04% CO₂', 'end', {fill: '#5f8f3f', w: 600});
  b += A(x + 52, gy - 30, x + 22, gy - 50, LEAD, 1.4, 7) + N(x + 56, gy - 30, 'light limiting', 'start', {size: 12});
  b += A(x + 140, gy - 56, x + 140, gy - 80, LEAD, 1.4, 7) + N(x + 140, gy - 42, 'CO₂ limiting', 'middle', {size: 12});
  // carbon dioxide
  x = X[1];
  b += H(x + gw / 2, 30, 'Carbon dioxide');
  b += axes(x, gy, gw, gh, 'carbon dioxide concentration', 'rate of photosynthesis');
  b += curve(`M${x} ${gy - 10}C${x + 50} ${gy - 100} ${x + 80} ${gy - 116} ${x + 176} ${gy - 118}`);
  b += N(x + 34, gy - 136, 'rises', 'start') + N(x + 110, gy - 136, 'levels off', 'start');
  b += N(x + 96, gy - 60, 'another factor,', 'start', {size: 12}) + N(x + 96, gy - 46, 'such as light or', 'start', {size: 12}) + N(x + 96, gy - 32, 'temperature, limits', 'start', {size: 12});
  // temperature
  x = X[2];
  b += H(x + gw / 2, 30, 'Temperature');
  b += axes(x, gy, gw, gh, 'temperature', 'rate of photosynthesis');
  b += curve(`M${x + 6} ${gy - 14}C${x + 60} ${gy - 40} ${x + 92} ${gy - 140} ${x + 118} ${gy - 136}C${x + 138} ${gy - 132} ${x + 150} ${gy - 60} ${x + 170} ${gy - 8}`);
  b += `<path d="M${x + 116} ${gy - 136}V${gy}" stroke="${LEAD}" stroke-width="1.2" stroke-dasharray="4 4"/>` + N(x + 110, gy - 24, 'optimum', 'end');
  b += N(x + 8, gy - 110, 'enzymes', 'start', {size: 12}) + N(x + 8, gy - 96, 'work faster', 'start', {size: 12}) + N(x + gw, gy - 164, 'then enzymes', 'end', {size: 12}) + N(x + gw, gy - 150, 'are denatured', 'end', {size: 12});
  b += pill(360, 286, 'The limiting factor is the one in shortest supply', 470);
  b += N(360, 326, 'Dawn or shade: light.  A cold, sunny day: temperature.  A warm, bright day: carbon dioxide.', 'middle', {fill: INK});
  return {title: 'What limits the rate of photosynthesis', caption: 'The rate rises with light intensity and with carbon dioxide concentration until it levels off, when another factor is limiting; it rises with temperature to an optimum, then falls as enzymes are denatured. Curves show illustrative values. A limiting factor is the one in shortest supply (Extended).', svg: svg(344, 'Three graphs of the rate of photosynthesis: against light intensity at 0.04% and 0.1% carbon dioxide, against carbon dioxide concentration, and against temperature with an optimum', '', b), lessons: ['lesson-t06-detail-limiting', 'lesson-gis-y10-limiting-factors', 'lesson-t06']};
})();

/* ---------- what plants do with glucose ---------- */
ART['t06-glucose'] = (() => {
  const p = 't06-gl-';
  let b = '';
  const cx = 360, cy = 200;
  // glucose made in a chloroplast
  b += `<ellipse cx="${cx}" cy="${cy}" rx="104" ry="68" fill="url(#${p}ch)" stroke="#2f6b28" stroke-width="2"/>`;
  b += [-36, -12, 12, 36].map(dy => `<path d="M${cx - 80} ${cy + dy}H${cx + 80}" stroke="#2f6b28" stroke-width="1.2" opacity=".35"/>`).join('');
  const hex = (x, y, r) => `<path d="M${Array.from({length: 6}, (_, i) => { const a = Math.PI / 6 + i * Math.PI / 3; return `${f(x + r * Math.cos(a))} ${f(y + r * Math.sin(a))}`; }).join('L')}Z" fill="url(#${p}glu)" stroke="#b8901c" stroke-width="1.8"/>`;
  b += hex(cx, cy - 8, 26) + T(cx, cy + 40, 'glucose', 'middle', {w: 600, size: 16}) + N(cx, cy - 76, 'made in chloroplasts', 'middle');
  // cards
  const card = (x, y, title, l1, l2, icon) => `<rect x="${x - 100}" y="${y - 38}" width="200" height="76" rx="14" fill="#fbfdf9" stroke="#bcd8c4" stroke-width="1.3"/>${icon}` + T(x - 40, y - 10, title, 'start', {w: 600}) + N(x - 40, y + 8, l1, 'start') + N(x - 40, y + 24, l2, 'start');
  const L1 = 116, R1 = 604;
  const ic = {
    resp: (x, y) => `<g transform="translate(${x} ${y})"><ellipse rx="22" ry="13" fill="url(#${p}mi)" stroke="#b5652e" stroke-width="1.5"/><path d="M-16 0q3 -12 6 0t6 0t6 0t6 0t6 0" fill="none" stroke="#b5652e" stroke-width="1.2"/></g>`,
    starch: (x, y) => `<g transform="translate(${x} ${y})">${[[-9, -7, 10], [8, -4, 8], [-3, 10, 9], [13, 11, 6]].map(([a, c, r]) => `<ellipse cx="${a}" cy="${c}" rx="${r}" ry="${r * .8}" fill="#f4f1ea" stroke="#9a8f78" stroke-width="1.3"/><ellipse cx="${a}" cy="${c}" rx="${r * .5}" ry="${r * .4}" fill="none" stroke="#c2b79e" stroke-width="1"/>`).join('')}</g>`,
    cell: (x, y) => `<g transform="translate(${x} ${y})"><rect x="-22" y="-17" width="44" height="34" rx="4" fill="#e3f2d3" stroke="#4f8a34" stroke-width="3.4"/><path d="M-22 -6H22M-22 6H22M-10 -17V17M2 -17V17M14 -17V17" stroke="#6a9b52" stroke-width=".8" opacity=".6"/></g>`,
    sucrose: (x, y) => `<g transform="translate(${x} ${y})"><rect x="-10" y="-22" width="20" height="44" rx="4" fill="#f7e7c8" stroke="#b07a3a" stroke-width="1.5"/><path d="M-10 -6H10M-10 10H10" stroke="#b07a3a" stroke-width="1.4"/>${[-14, 2, 16].map(c => `<circle cy="${c}" r="2.6" fill="#d9a441"/>`).join('')}</g>`,
    nectar: (x, y) => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-11" rx="7" ry="11" transform="rotate(${a})" fill="#f6b6c9" stroke="#c8668a" stroke-width="1.2"/>`).join('')}<circle r="6" fill="#f4c542" stroke="#c99a12" stroke-width="1.2"/></g>`,
    amino: (x, y) => `<g transform="translate(${x} ${y})">${[[-16, 4, '#e86f5a'], [-5, -6, '#5a9be8'], [6, 4, '#6cc06a'], [17, -6, '#e8b23a']].map(([a, c, col], i, arr) => (i ? `<line x1="${arr[i - 1][0]}" y1="${arr[i - 1][1]}" x2="${a}" y2="${c}" stroke="#8a7a5a" stroke-width="2"/>` : '')).join('')}${[[-16, 4, '#e86f5a'], [-5, -6, '#5a9be8'], [6, 4, '#6cc06a'], [17, -6, '#e8b23a']].map(([a, c, col]) => `<circle cx="${a}" cy="${c}" r="6.5" fill="${col}" stroke="#00000033"/>`).join('')}</g>`,
  };
  const ys = [76, 200, 324];
  b += card(L1, ys[0], 'respiration', 'releases energy', 'for the cell', ic.resp(L1 - 70, ys[0]));
  b += card(L1, ys[1], 'starch', 'an insoluble', 'energy store', ic.starch(L1 - 70, ys[1]));
  b += card(L1, ys[2], 'cellulose', 'builds the', 'cell walls', ic.cell(L1 - 70, ys[2]));
  b += card(R1, ys[0], 'sucrose', 'carried round the', 'plant in the phloem', ic.sucrose(R1 - 70, ys[0]));
  b += card(R1, ys[1], 'nectar', 'attracts insects', 'for pollination', ic.nectar(R1 - 70, ys[1]));
  b += card(R1, ys[2], 'amino acids', 'with nitrate ions,', 'then into proteins', ic.amino(R1 - 70, ys[2]));
  // arrows from the glucose
  b += [[cx - 92, cy - 36, L1 + 104, ys[0] + 10], [cx - 106, cy, L1 + 104, ys[1]], [cx - 92, cy + 36, L1 + 104, ys[2] - 10], [cx + 92, cy - 36, R1 - 104, ys[0] + 10], [cx + 106, cy, R1 - 104, ys[1]], [cx + 92, cy + 36, R1 - 104, ys[2] - 10]].map(([a, c, d, e]) => A(a, c, d, e, ACC, 2.4, 10)).join('');
  // nitrate ions joining
  b += AQ(R1 - 150, ys[2] + 66, R1 - 70, ys[2] + 70, R1 - 60, ys[2] + 42, '#7a5bb0', 2.2, 9) + N(R1 - 158, ys[2] + 70, 'nitrate ions from the soil', 'end', {fill: '#6a4ba0', w: 600});
  b += pill(cx, 436, 'Magnesium ions are needed to make chlorophyll', 340, {size: 13});
  const defs = rad(p + 'ch', '#c4e7ad', '#7cbc5e', .45, .4, .8) + rad(p + 'glu', '#fff2a6', '#f0c21f') + rad(p + 'mi', '#fde2c8', '#f0b07c');
  return {title: 'What a plant does with glucose', caption: 'Glucose made in photosynthesis is respired for energy, stored as starch, built into cellulose cell walls, changed to sucrose for transport in the phloem, and used in nectar to attract insects. With nitrate ions from the soil it is made into amino acids, and so proteins.', svg: svg(462, 'Glucose in a chloroplast with arrows to six uses: respiration, starch, cellulose, sucrose, nectar and amino acids made with nitrate ions; magnesium ions are needed for chlorophyll', defs, b), lessons: ['lesson-t06-detail-photosynthesis', 'lesson-gis-y10-photosynthesis', 'lesson-t06']};
})();

/* ---------- stomata open and closed ---------- */
ART['t06-stomata'] = (() => {
  const p = 't06-st-';
  // guard cell crescent: tips at (cx, cy±h); outer bulge wo, inner bulge wi (side -1 left, +1 right)
  const gc = (cx, cy, h, wo, wi, s) => `<path d="M${cx} ${cy - h}C${f(cx + s * wo * 1.33)} ${f(cy - h * .9)} ${f(cx + s * wo * 1.33)} ${f(cy + h * .9)} ${cx} ${cy + h}C${f(cx + s * wi * 1.33)} ${f(cy + h * .7)} ${f(cx + s * wi * 1.33)} ${f(cy - h * .7)} ${cx} ${cy - h}Z" fill="url(#${p}gc)" stroke="#3f7a2c" stroke-width="2"/>`;
  const view = (cx, cy, open, k) => {
    const r = rng(k ? 81 : 47), R = 118;
    let g = `<rect x="${cx - R}" y="${cy - R}" width="${2 * R}" height="${2 * R}" fill="#f1f8ec"/>`;
    // jigsaw epidermal cell walls: a jittered grid, each wall drawn wavy
    const P = [];
    for (let i = 0; i <= 7; i++) { P[i] = []; for (let j = 0; j <= 8; j++) P[i][j] = [cx - R - 20 + i * 52 + (r() - .5) * 16, cy - R - 16 + j * 36 + (r() - .5) * 12]; }
    const wav = ([x1, y1], [x2, y2]) => { const len = Math.hypot(x2 - x1, y2 - y1), nx = -(y2 - y1) / len, ny = (x2 - x1) / len, a = 4 + r() * 2, s1 = r() < .5 ? 1 : -1; return `M${f(x1)} ${f(y1)}Q${f(x1 + (x2 - x1) * .25 + nx * a * s1)} ${f(y1 + (y2 - y1) * .25 + ny * a * s1)} ${f((x1 + x2) / 2)} ${f((y1 + y2) / 2)}T${f(x2)} ${f(y2)}`; };
    let d = '';
    for (let i = 0; i <= 7; i++) for (let j = 0; j <= 8; j++) { if (i < 7) d += wav(P[i][j], P[i + 1][j]); if (j < 8) d += wav(P[i][j], P[i][j + 1]); }
    g += `<path d="${d}" fill="none" stroke="#8ab07a" stroke-width="1.6" stroke-linejoin="round"/>`;
    // clear space round the guard cells
    g += `<ellipse cx="${cx}" cy="${cy}" rx="70" ry="80" fill="#f1f8ec" stroke="#8ab07a" stroke-width="1.6"/>`;
    const h = 60, wo = open ? 46 : 36, wi = open ? 10 : 1.2;
    g += `<path d="M${cx} ${cy - h}C${f(cx - wi * 1.33)} ${f(cy - h * .7)} ${f(cx - wi * 1.33)} ${f(cy + h * .7)} ${cx} ${cy + h}C${f(cx + wi * 1.33)} ${f(cy + h * .7)} ${f(cx + wi * 1.33)} ${f(cy - h * .7)} ${cx} ${cy - h}Z" fill="#33463b"/>`;
    g += gc(cx, cy, h, wo, wi, -1) + gc(cx, cy, h, wo, wi, 1);
    const mx = (wo + wi) / 2 * .98;
    [-1, 1].forEach(s => {
      g += `<ellipse cx="${f(cx + s * mx)}" cy="${cy + 4}" rx="6" ry="8" fill="url(#${p}nu)" stroke="#7a5bb0" stroke-width="1.2"/>`;
      [[-38, 70], [-22, 80], [22, 100], [38, 110]].forEach(([dy, rot]) => { g += chlG(cx + s * (mx - (Math.abs(dy) > 30 ? 7 : 1)), cy + dy, 5, 3, rot * s, p); });
    });
    return `<defs><clipPath id="${p}clip${k}"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath></defs><g clip-path="url(#${p}clip${k})">${g}</g><circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#5b6b63" stroke-width="3"/>`;
  };
  const c1 = [170, 186], c2 = [550, 186];
  let b = view(c1[0], c1[1], true, 0) + view(c2[0], c2[1], false, 1);
  b += H(c1[0], 32, 'Open: usually in the light') + H(c2[0], 32, 'Closed: in the dark, or short of water');
  // labels between the two views
  const dot = (x, y) => `<circle cx="${f(x)}" cy="${f(y)}" r="2.5" fill="${LEAD}"/>`, ln = (x1, y1, x2, y2) => `<path d="M${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}" stroke="${LEAD}" stroke-width="1.2"/>` + dot(x2, y2);
  b += T(360, 92, 'guard cell', 'middle') + ln(318, 88, c1[0] + 34, c1[1] - 44) + ln(402, 88, c2[0] - 26, c2[1] - 44);
  b += T(360, 182, 'stoma (pore)', 'middle') + ln(312, 178, c1[0] + 2, c1[1] - 10) + ln(408, 178, c2[0], c2[1] - 10);
  b += T(360, 258, 'chloroplast', 'middle') + ln(316, 254, c1[0] + 40, c1[1] + 38);
  b += T(360, 312, 'epidermal cell', 'middle') + ln(422, 308, c2[0] - 90, c2[1] + 40);
  b += N(c1[0], 334, 'carbon dioxide diffuses in;', 'middle', {fill: INK}) + N(c1[0], 350, 'oxygen and water vapour diffuse out', 'middle', {fill: INK});
  b += N(c2[0], 334, 'less water vapour lost,', 'middle', {fill: INK}) + N(c2[0], 350, 'but less carbon dioxide taken in', 'middle', {fill: INK});
  b += N(360, 382, 'Guard cells contain chloroplasts; the other cells of the epidermis do not.', 'middle');
  const defs = orgDefs(p) + rad(p + 'gc', '#c4e7ad', '#86c266', .5, .5, .7);
  return {title: 'Guard cells open and close a stoma', caption: 'Each stoma is a pore between two guard cells, mostly in the lower epidermis. Open stomata let carbon dioxide diffuse in and oxygen out, but water vapour escapes too; closing them saves water but slows photosynthesis.', svg: svg(396, 'Surface view of leaf epidermis under a microscope: an open stoma between two curved guard cells with chloroplasts, and a closed stoma with straighter guard cells, and what each does for gas exchange', defs, b), lessons: ['lesson-gis-y10-leaf-structure', 'lesson-t06-detail-investigations', 'lesson-gis-y10-transpiration']};
})();

/* ---------- testing a leaf for starch ---------- */
ART['t06-starch-test'] = (() => {
  const p = 't06-sq-';
  let b = '';
  const head = (x, y, n, s) => `<circle cx="${x + 11}" cy="${y - 5}" r="11" fill="${ACC}"/>` + T(x + 11, y, String(n), 'middle', {w: 600, size: 13, fill: '#fff'}) + T(x + 28, y, s, 'start', {w: 600, size: 14});
  const leafAt = (x, y, l, w, rot, fill, stroke = '#2f6b28') => `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="${blade(l, w)}" fill="${fill}" stroke="${stroke}" stroke-width="1.6"/></g>`;
  // variegated leaf: white edge, green middle; ids for clipping
  const vari = (x, y, s, outer, inner, k) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="${blade(110, 30)}" fill="${outer}" stroke="#7d8a6a" stroke-width="1.4"/><path d="M-40 0C-26 -16 2 -20 30 -12C40 -8 44 -2 44 0C44 2 40 8 30 12C2 20 -26 16 -40 0Z" fill="${inner}"/><path d="M-55 0H52" stroke="#00000022" stroke-width="1.2"/><path d="M-55 0H-70" stroke="#5f7a4a" stroke-width="3" stroke-linecap="round"/></g>`;
  const foil = (x, y, s, leafFill, under, k) => `<defs><clipPath id="${p}fc${k}"><path d="${blade(110, 30)}"/></clipPath></defs><g transform="translate(${x} ${y}) scale(${s})"><path d="${blade(110, 30)}" fill="${leafFill}" stroke="#4a6a3a" stroke-width="1.4"/><rect x="-8" y="-34" width="26" height="68" fill="${under}" clip-path="url(#${p}fc${k})"/><path d="M-55 0H52" stroke="#00000022" stroke-width="1.2"/><path d="M-55 0H-70" stroke="#5f7a4a" stroke-width="3" stroke-linecap="round"/></g>`;
  // row 1: set up
  b += head(16, 28, 1, 'De-starch: 48 hours in the dark') + head(376, 28, 2, 'Then light for several hours');
  b += `<rect x="40" y="44" width="120" height="104" rx="8" fill="#2f3640"/><rect x="48" y="52" width="104" height="88" rx="4" fill="#3b4450"/>`;
  b += `<path d="M84 140V128H116V140" fill="#b9733f"/><path d="M80 120H120L114 140H86Z" fill="#c9824c" stroke="#8a5328" stroke-width="1.4"/><path d="M100 120V86" stroke="#5f8a4a" stroke-width="3"/>` + leafAt(88, 96, 28, 7, -30, '#6f9a5a', '#3f5a32') + leafAt(112, 90, 28, 7, 210, '#6f9a5a', '#3f5a32');
  b += N(176, 68, 'starch is used up,', 'start') + N(176, 84, 'so any starch found', 'start') + N(176, 100, 'later was made', 'start') + N(176, 116, 'during the experiment', 'start');
  // light: sun and two leaves
  b += Array.from({length: 10}, (_, i) => { const a = i * Math.PI / 5; return `<line x1="${f(404 + 22 * Math.cos(a))}" y1="${f(86 + 22 * Math.sin(a))}" x2="${f(404 + 30 * Math.cos(a))}" y2="${f(86 + 30 * Math.sin(a))}" stroke="#f0b429" stroke-width="2.6" stroke-linecap="round"/>`; }).join('') + `<circle cx="404" cy="86" r="17" fill="url(#${p}sun)"/>`;
  b += vari(512, 86, .9, '#f2f0dc', '#5ea648', 0) + N(512, 128, 'variegated leaf', 'middle', {fill: INK, w: 600}) + N(512, 143, 'green and white', 'middle');
  b += foil(640, 86, .9, '#5ea648', '#c9ced3', 0) + N(640, 128, 'foil strip', 'middle', {fill: INK, w: 600}) + N(640, 143, 'no light under it', 'middle');
  // row 2: the test
  b += `<line x1="16" y1="170" x2="704" y2="170" stroke="#dbe7df" stroke-width="1.2"/>` + head(16, 198, 3, 'Test the leaf for starch');
  const cols = [96, 272, 448, 624];
  // a: boil in water
  let x = cols[0];
  b += `<path d="M${x - 34} 226V280Q${x - 34} 288 ${x - 26} 288H${x + 26}Q${x + 34} 288 ${x + 34} 280V226" fill="url(#${p}wat)" stroke="#8fb0c4" stroke-width="2"/><path d="M${x - 34} 236H${x + 34}" stroke="#9cc6e0"/>` + [[-12, 258], [6, 270], [14, 248], [-4, 244]].map(([a, c]) => `<circle cx="${x + a}" cy="${c}" r="3" fill="none" stroke="#5f8fb4" stroke-width="1.2"/>`).join('') + leafAt(x, 262, 40, 9, 10, '#5ea648');
  b += `<path d="M${x - 30} 290L${x - 40} 316M${x + 30} 290L${x + 40} 316" stroke="#56616a" stroke-width="3"/><path d="M${x - 42} 290H${x + 42}" stroke="#7a8590" stroke-width="2.4"/><path d="M${x - 8} 312Q${x - 10} 300 ${x} 292Q${x + 10} 300 ${x + 8} 312Z" fill="#5f9ee0"/>`;
  b += T(x, 340, 'boil in water', 'middle', {size: 14}) + N(x, 356, 'kills the cells', 'middle');
  // b: hot ethanol in a water bath, no flame
  x = cols[1];
  b += `<path d="M${x - 46} 244V300Q${x - 46} 308 ${x - 38} 308H${x + 38}Q${x + 46} 308 ${x + 46} 300V244" fill="url(#${p}wat)" stroke="#8fb0c4" stroke-width="2"/><path d="M${x - 46} 252H${x + 46}" stroke="#9cc6e0"/>`;
  b += `<path d="M${x - 10} 206V290A10 10 0 0 0 ${x + 10} 290V206" fill="url(#${p}eth)" stroke="#7d93a3" stroke-width="2"/><path d="M${x - 10} 238H${x + 10}" stroke="#9ccf88"/>` + leafAt(x, 272, 34, 6, 90, '#b9d9a8', '#6a8a5a');
  b += T(x, 340, 'hot ethanol', 'middle', {size: 14}) + N(x, 356, 'removes chlorophyll;', 'middle') + N(x, 372, 'water bath, no flame', 'middle');
  // c: rinse in warm water
  x = cols[2];
  b += `<path d="M${x - 34} 236V292Q${x - 34} 300 ${x - 26} 300H${x + 26}Q${x + 34} 300 ${x + 34} 292V236" fill="url(#${p}wat)" stroke="#8fb0c4" stroke-width="2"/><path d="M${x - 34} 246H${x + 34}" stroke="#9cc6e0"/>` + leafAt(x, 272, 44, 10, -8, '#eef3df', '#9aa88a');
  b += T(x, 340, 'warm water', 'middle', {size: 14}) + N(x, 356, 'softens the', 'middle') + N(x, 372, 'brittle leaf', 'middle');
  // d: iodine on a white tile
  x = cols[3];
  b += `<path d="M${x - 58} 284L${x - 40} 262H${x + 58}L${x + 40} 284Z" fill="#ffffff" stroke="#b9c4c9" stroke-width="1.6"/>` + leafAt(x, 273, 60, 9, 0, '#eef3df', '#9aa88a');
  b += `<path d="M${x + 27} 214H${x + 33}V238L${x + 30} 244L${x + 27} 238Z" fill="#f3e2c4" stroke="#8a9aa4" stroke-width="1.3"/><path d="M${x + 27} 226H${x + 33}V238L${x + 30} 244L${x + 27} 238Z" fill="#c9782c"/><ellipse cx="${x + 30}" cy="206" rx="7" ry="10" fill="#5a6168"/><circle cx="${x + 30}" cy="252" r="3.5" fill="#c06a1c"/>`;
  b += T(x, 340, 'iodine solution', 'middle', {size: 14}) + N(x, 356, 'on a white tile', 'middle');
  b += [cols[0] + 52, cols[1] + 64, cols[2] + 52].map(a => A(a, 260, a + 56, 260, LEAD, 2, 9)).join('');
  // row 3: results
  b += `<line x1="16" y1="392" x2="704" y2="392" stroke="#dbe7df" stroke-width="1.2"/>` + head(16, 420, 4, 'Results');
  b += vari(140, 466, 1, '#e7a55a', '#262a4a', 1) + N(214, 450, 'blue-black where it was green:', 'start', {fill: INK, w: 600}) + N(214, 466, 'starch made, so chlorophyll', 'start') + N(214, 482, 'is needed', 'start');
  b += foil(470, 466, 1, '#262a4a', '#e7a55a', 1) + N(536, 450, 'orange-brown under the foil:', 'start', {fill: INK, w: 600}) + N(536, 466, 'no starch, so light', 'start') + N(536, 482, 'is needed', 'start');
  const defs = rad(p + 'sun', '#fff3b0', '#f4b81f', .4, .4, .7) + lin(p + 'wat', '#f1f8fd', '#cfe5f4') + lin(p + 'eth', '#f2fbe8', '#bfe3a6');
  return {title: 'Testing a leaf for starch', caption: 'The plant is de-starched in the dark, then left in the light. The leaf is boiled, decolourised in hot ethanol, softened and tested with iodine: blue-black shows starch, orange-brown shows none. Only parts that had chlorophyll and light made starch.', svg: svg(500, 'Steps of the starch test: de-starching in the dark, a variegated leaf and a leaf with a foil strip in the light, boiling in water, hot ethanol in a water bath, rinsing in warm water, iodine on a white tile, and the results for each leaf', defs, b), lessons: ['lesson-t06-detail-investigations', 'lesson-gis-y10-photosynthesis', 'lesson-t06-detail-photosynthesis']};
})();
