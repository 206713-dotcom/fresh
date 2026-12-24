// Fresh Biology · Topic 9 Transport in animals: drawn, labelled diagrams (see index.js and kit.js).
import {T, N, H, L, A, AQ, BA, pill, rad, lin, svg, rng, f, INK, LEAD, NOTE, ACC} from './kit.js?v=1';

export const ART = {};
const BL = '#5d7fd0', RD = '#d9534a', WALL = '#c9675e', DB = '#2f4f94', DR = '#9b2a22';

/* ---------- the cardiac cycle (Extended) ---------- */
ART['t09-cardiac'] = (() => {
  const p = 't09-cc-';
  // one heart, drawn in a 200-wide box from the front (its right side on the viewer's left)
  const heart = (state) => {
    const atr = state === 'atria', ven = state === 'vent', rel = state === 'relax';
    let s = '';
    // veins in, arteries out
    s += `<path d="M30 10V72" stroke="${DB}" stroke-width="20" stroke-linecap="round"/><path d="M30 10V72" stroke="${BL}" stroke-width="15" stroke-linecap="round"/>`;
    s += `<path d="M222 100H180" stroke="${DR}" stroke-width="18" stroke-linecap="round"/><path d="M222 100H180" stroke="${RD}" stroke-width="13" stroke-linecap="round"/>`;
    s += `<path d="M86 152V20" stroke="${DB}" stroke-width="24"/><path d="M86 152V20" stroke="${BL}" stroke-width="19"/><path d="M114 152V8" stroke="${DR}" stroke-width="24"/><path d="M114 152V8" stroke="${RD}" stroke-width="19"/>`;
    // heart wall
    s += `<path d="M2 78Q2 62 18 62H72V58H128V62H184Q198 62 198 78V150C198 236 160 300 104 338C44 300 2 236 2 150Z" fill="url(#${p}wall)" stroke="#7d2420" stroke-width="2"/>`;
    // chambers: contracting ones are smaller and darker
    const sq = (on) => on ? 5 : 0;
    const a = sq(atr), v = sq(ven);
    s += `<rect x="${10 + a}" y="${70 + a}" width="${60 - 2 * a}" height="${68 - 2 * a}" rx="10" fill="${atr ? '#4a6cc0' : BL}"/><rect x="${130 + a}" y="${70 + a}" width="${60 - 2 * a}" height="${68 - 2 * a}" rx="10" fill="${atr ? '#c8433a' : RD}"/>`;
    s += `<path d="M${10 + v} 152H${94 - v}V${314 - v * 2}C${62 - v} ${296 - v} ${16 + v} ${240 - v} ${10 + v} 152Z" fill="${ven ? '#4a6cc0' : BL}"/><path d="M${106 + v} 152H${190 - v}C${184 - v} ${240 - v} ${142 + v} ${296 - v} ${106 + v} ${314 - v * 2}Z" fill="${ven ? '#c8433a' : RD}"/>`;
    // openings: atrium to ventricle, ventricle to artery
    s += `<rect x="22" y="134" width="36" height="22" fill="${BL}"/><rect x="142" y="134" width="36" height="22" fill="${RD}"/><rect x="77" y="56" width="18" height="100" fill="${BL}"/><rect x="105" y="56" width="18" height="100" fill="${RD}"/>`;
    // valves
    const fl = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`;
    const avOpen = !ven;
    [[22, 58], [142, 178]].forEach(([l, r]) => { const m = (l + r) / 2; s += avOpen ? fl(l, 146, l + 6, 176) + fl(r, 146, r - 6, 176) : fl(l, 146, m - 1, 152) + fl(r, 146, m + 1, 152); });
    [[77, 95], [105, 123]].forEach(([l, r]) => { const m = (l + r) / 2; s += ven ? fl(l + 1, 140, l + 2, 116) + fl(r - 1, 140, r - 2, 116) : `<path d="M${l} 128Q${l + 4} 140 ${m} 132Q${r - 4} 140 ${r} 128" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round"/>`; });
    // squeeze marks on the contracting chambers
    const sqz = (x, y, dx, dy) => A(x, y, x + dx, y + dy, '#ffe3a0', 2.4, 8);
    if (atr) s += sqz(-14, 104, 14, 0) + sqz(214, 104, -14, 0) + sqz(40, 46, 0, 14) + sqz(160, 46, 0, 14);
    if (ven) s += sqz(-16, 220, 16, 0) + sqz(216, 220, -16, 0) + sqz(60, 336, 10, -14) + sqz(148, 336, -10, -14);
    // blood flow
    const Wt = '#ffffffe0';
    if (atr) s += A(40, 100, 40, 200, Wt, 3, 10) + A(160, 100, 160, 200, Wt, 3, 10);
    if (ven) s += A(60, 270, 84, 168, Wt, 3, 10) + A(140, 270, 116, 168, Wt, 3, 10) + A(86, 120, 86, 40, Wt, 3, 10) + A(114, 120, 114, 30, Wt, 3, 10);
    if (rel) s += A(30, 20, 30, 92, Wt, 3, 10) + A(214, 100, 176, 100, Wt, 3, 10) + A(40, 140, 40, 200, Wt, 2.4, 9) + A(160, 140, 160, 200, Wt, 2.4, 9);
    // chamber names
    const nm = (x, y, t) => T(x, y, t, 'middle', {size: 12, w: 600, fill: '#fff'});
    s += nm(40, 122, 'RA') + nm(160, 122, 'LA') + nm(46, 240, 'RV') + nm(154, 240, 'LV');
    return s;
  };
  let b = '';
  const sc = .82, cols = [246, 434, 622];
  const panels = [['atria', '1  Atria contract', ['AV valves open', 'semilunar valves shut'], 'blood into the ventricles'], ['vent', '2  Ventricles contract', ['AV valves shut ("lub")', 'semilunar valves open'], 'blood into the arteries'], ['relax', '3  Heart relaxes', ['semilunar valves shut ("dub")', 'AV valves open'], 'blood in from the veins']];
  panels.forEach(([st, t, v, n], i) => {
    const x = cols[i];
    b += `<g transform="translate(${f(x - 100 * sc)} 34) scale(${sc})">${heart(st)}</g>`;
    b += T(x, 334, t, 'middle', {w: 600, size: 14});
    b += N(x, 354, v[0], 'middle', {fill: INK}) + N(x, 370, v[1], 'middle', {fill: INK}) + N(x, 390, n, 'middle');
  });
  // key
  const kx = 16;
  b += T(kx, 40, 'Key', 'start', {w: 600, size: 14});
  b += `<rect x="${kx}" y="54" width="16" height="12" rx="3" fill="${BL}"/>` + N(kx + 22, 64, 'deoxygenated', 'start', {fill: INK});
  b += `<rect x="${kx}" y="76" width="16" height="12" rx="3" fill="${RD}"/>` + N(kx + 22, 86, 'oxygenated', 'start', {fill: INK});
  b += `<rect x="${kx}" y="98" width="16" height="12" rx="3" fill="${WALL}"/>` + A(kx - 2, 104, kx + 6, 104, '#ffe3a0', 2, 6) + N(kx + 22, 108, 'contracting', 'start', {fill: INK});
  b += N(kx, 136, 'RA, LA: right and', 'start') + N(kx, 152, 'left atrium', 'start') + N(kx, 174, 'RV, LV: right and', 'start') + N(kx, 190, 'left ventricle', 'start');
  b += N(kx, 212, 'AV: atrioventricular', 'start') + N(kx, 228, 'valves, between', 'start') + N(kx, 244, 'atria and ventricles', 'start');
  b += N(kx, 266, 'Semilunar valves:', 'start') + N(kx, 282, 'at the bases of the', 'start') + N(kx, 298, 'aorta and pulmonary', 'start') + N(kx, 314, 'artery', 'start');
  b += pill(434, 424, 'Valves open and close because of differences in blood pressure', 500, {size: 13});
  const defs = rad(p + 'wall', '#e48a80', '#b5463d', .4, .35, .8);
  return {title: 'The cardiac cycle (Extended)', caption: 'The atria contract, pushing blood through the open atrioventricular valves into the ventricles. The ventricles contract: the atrioventricular valves shut and the semilunar valves open, so blood is forced into the aorta and pulmonary artery. As the ventricles relax the semilunar valves shut, stopping backflow.', svg: svg(446, 'Three diagrams of the heart from the front: the atria contracting with atrioventricular valves open, the ventricles contracting with atrioventricular valves shut and semilunar valves open, and the heart relaxing as blood flows in from the veins', defs, b), lessons: ['lesson-gis-y11-cardiac-cycle', 'lesson-gis-y11-heart', 'lesson-t09-detail-circulation']};
})();

/* ---------- coronary arteries and coronary heart disease ---------- */
ART['t09-coronary'] = (() => {
  const p = 't09-co-';
  let g = '';
  // drawn in the same frame as the Coordinated Science heart, then scaled down
  g += `<path d="M390 132V86C390 30 280 26 274 84V112" fill="none" stroke="${DR}" stroke-width="32" stroke-linecap="round"/><path d="M390 132V86C390 30 280 26 274 84V112" fill="none" stroke="${RD}" stroke-width="26" stroke-linecap="round"/>`;
  g += `<path d="M322 18V54M346 10V46M368 16V52" stroke="${DR}" stroke-width="14" stroke-linecap="round"/><path d="M322 18V54M346 10V46M368 16V52" stroke="${RD}" stroke-width="9" stroke-linecap="round"/>`;
  g += `<path d="M340 140V98C340 84 326 76 300 76H230" fill="none" stroke="${DB}" stroke-width="28" stroke-linecap="round"/><path d="M340 140V98C340 84 326 76 300 76H230" fill="none" stroke="${BL}" stroke-width="22" stroke-linecap="round"/>`;
  const outline = 'M244 142C236 112 284 104 316 116H420C462 106 500 120 494 162C504 238 468 334 384 424C330 384 272 322 256 254C246 214 236 174 244 142Z';
  g += `<path d="${outline}" fill="url(#${p}wall)" stroke="#7d2420" stroke-width="2.6"/>`;
  g += `<path d="M300 150C330 250 352 330 384 420M460 140C470 220 452 300 420 370" fill="none" stroke="#a8433a" stroke-width="2" opacity=".35"/>`;
  // muscle short of oxygen beyond the blockage
  g += `<defs><clipPath id="${p}hc"><path d="${outline}"/></clipPath></defs><ellipse cx="452" cy="318" rx="58" ry="74" fill="#6b5a6e" opacity=".42" clip-path="url(#${p}hc)"/>`;
  // coronary arteries over the surface
  const cor = 'M398 132C424 146 444 168 450 200C456 240 446 300 414 362M446 186C472 196 488 214 492 240M452 254C474 266 482 292 478 318M440 304C424 322 404 334 392 348M386 134C352 146 304 148 266 168C254 200 260 240 274 270M306 154C306 196 314 250 334 300M268 222C286 232 300 250 306 270';
  g += `<path d="${cor}" fill="none" stroke="${DR}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="${cor}" fill="none" stroke="#e8675c" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>`;
  // the blockage
  g += `<circle cx="452" cy="236" r="10" fill="#f2cf4a" stroke="#8a6a1a" stroke-width="2"/>`;
  let b = `<g transform="translate(2 64) scale(.58)">${g}</g>`;
  const P = (x, y) => [f(x * .58 + 2), f(y * .58 + 64)];
  b += L(128, 84, 'end', ...P(318, 46), 'aorta', {size: 14});
  b += L(128, 160, 'end', ...P(290, 166), 'coronary arteries', {note: 'from the aorta;', size: 14}) + N(128, 192, 'supply heart muscle', 'end');
  b += L(338, 118, 'middle', ...P(452, 236), 'blockage', {size: 13});
  b += L(262, 352, 'middle', ...P(444, 348), 'heart muscle beyond', {note: 'gets less oxygen;', size: 14}) + N(262, 384, 'its cells can die', 'end').replace('text-anchor="end"', 'text-anchor="middle"');
  // inside a coronary artery
  b += `<path d="M378 20V450" stroke="#dbe7df" stroke-width="1.2"/>`;
  b += H(542, 34, 'Inside a coronary artery', 'middle', {size: 15});
  const art = (cx, cy, k) => {
    let s = `<circle cx="${cx}" cy="${cy}" r="48" fill="url(#${p}aw)" stroke="#a8433a" stroke-width="2"/><circle cx="${cx}" cy="${cy}" r="36" fill="#f6e2dc" stroke="#c9837a" stroke-width="1.2"/>`;
    if (k === 0) s += `<circle cx="${cx}" cy="${cy}" r="30" fill="url(#${p}bl)"/>`;
    if (k === 1) s += `<circle cx="${cx}" cy="${cy}" r="30" fill="url(#${p}bl)"/><path d="M${cx - 30} ${cy + 2}A30 30 0 0 0 ${cx + 30} ${cy + 2}C${cx + 18} ${cy - 18} ${cx - 18} ${cy - 18} ${cx - 30} ${cy + 2}Z" fill="url(#${p}fat)" stroke="#b8901c" stroke-width="1.4"/>`;
    if (k === 2) s += `<circle cx="${cx}" cy="${cy}" r="30" fill="url(#${p}fat)" stroke="#b8901c" stroke-width="1.4"/><path d="M${cx - 18} ${cy - 18}C${cx - 4} ${cy - 30} ${cx + 18} ${cy - 24} ${cx + 22} ${cy - 10}C${cx + 14} ${cy - 2} ${cx - 10} ${cy - 2} ${cx - 18} ${cy - 18}Z" fill="#8e2a22" stroke="#5e1a14" stroke-width="1.2"/>`;
    return s;
  };
  const ac = [436, 546, 656], ay = 112;
  b += art(ac[0], ay, 0) + art(ac[1], ay, 1) + art(ac[2], ay, 2);
  b += T(ac[0], 186, 'healthy', 'middle', {w: 600, size: 14}) + N(ac[0], 204, 'wide lumen', 'middle');
  b += T(ac[1], 186, 'narrowed', 'middle', {w: 600, size: 14}) + N(ac[1], 204, 'fatty deposits', 'middle') + N(ac[1], 220, 'build up in the wall', 'middle');
  b += T(ac[2], 186, 'blocked', 'middle', {w: 600, size: 14}) + N(ac[2], 204, 'a clot forms on', 'middle') + N(ac[2], 220, 'the deposit', 'middle');
  b += A(ac[0] + 56, ay, ac[1] - 56, ay, LEAD, 1.8, 8) + A(ac[1] + 56, ay, ac[2] - 56, ay, LEAD, 1.8, 8);
  // risk factors
  const box = (x, y, w, h, t, items, c1, c2) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${c1}" stroke="${c2}" stroke-width="1.2"/>` + T(x + 14, y + 26, t, 'start', {w: 600, size: 14}) + items.map((s, i) => (s[0] === ' ' ? '' : `<circle cx="${x + 20}" cy="${y + 47 + i * 20}" r="3" fill="${LEAD}"/>`) + N(x + 30, y + 52 + i * 20, s.trim(), 'start', {fill: INK})).join('');
  b += T(390, 262, 'Risk factors for coronary heart disease', 'start', {w: 600, size: 15});
  b += box(390, 276, 128, 128, 'Cannot change', ['age', 'sex', 'genetic', ' predisposition'], '#f4f6f8', '#cfd7dd');
  b += box(528, 276, 176, 148, 'Can change', ['diet high in saturated', ' fat and salt', 'lack of exercise', 'stress', 'smoking'], '#fff6f2', '#efc3b4');
  b += N(390, 424, 'Less saturated fat', 'start') + N(390, 440, 'and salt, and more', 'start') + N(390, 456, 'exercise, lower it.', 'start');
  const defs = rad(p + 'wall', '#e48a80', '#b5463d', .4, .35, .8) + rad(p + 'aw', '#e7a49a', '#c46a60', .5, .5, .7) + rad(p + 'bl', '#e0675c', '#b8342a', .45, .4, .7) + rad(p + 'fat', '#fff2b0', '#f0c84a', .45, .4, .8);
  return {title: 'Coronary heart disease', caption: 'Coronary arteries branch from the aorta and supply the heart muscle with oxygen and glucose. Fatty deposits can narrow them, and a blockage means the muscle beyond gets less oxygen. Diet, lack of exercise, stress, smoking, genetic predisposition, age and sex all affect the risk.', svg: svg(466, 'The heart from the front with coronary arteries branching from the aorta, one blocked, and the muscle beyond it shaded; cross-sections of a healthy, a narrowed and a blocked coronary artery; and the risk factors that can and cannot be changed', defs, b), lessons: ['lesson-gis-y11-chd', 'lesson-gis-y11-heart', 'lesson-t09-detail-circulation']};
})();

/* ---------- exchange at a capillary bed ---------- */
ART['t09-capillary'] = (() => {
  const p = 't09-ca-';
  let b = '';
  const Y0 = 206, ys = [110, 158, 206, 254, 302];
  // tissue cells between the capillaries
  const r = rng(19);
  const cellAt = (x, y) => { const w = 44 + r() * 10, h = 30 + r() * 6; return `<rect x="${f(x - w / 2)}" y="${f(y - h / 2)}" width="${f(w)}" height="${f(h)}" rx="12" fill="url(#${p}cell)" stroke="#c2a07a" stroke-width="1.3" transform="rotate(${f((r() - .5) * 14)} ${x} ${y})"/><circle cx="${f(x + (r() - .5) * 10)}" cy="${f(y)}" r="5" fill="#a888cf"/>`; };
  [86, 134, 182, 230, 278, 326].forEach(y => { for (let x = 220; x <= 500; x += 70) b += cellAt(x + (y % 96 ? 0 : 35), y); });
  // capillaries: from the arteriole on the left to the venule on the right
  const caps = ys.map(y => `M150 ${Y0}C176 ${Y0} 182 ${y} 206 ${y}C260 ${y + 10} 290 ${y - 10} 340 ${y}S430 ${y + 10} 494 ${y}C518 ${y} 524 ${Y0} 550 ${Y0}`).join('');
  b += `<path d="${caps}" fill="none" stroke="#8e2a2a" stroke-width="11" stroke-linecap="round" opacity=".28"/><path d="${caps}" fill="none" stroke="url(#${p}grad)" stroke-width="8" stroke-linecap="round"/>`;
  b += `<path d="M20 ${Y0}H156" stroke="${DR}" stroke-width="30" stroke-linecap="round"/><path d="M20 ${Y0}H156" stroke="${RD}" stroke-width="24" stroke-linecap="round"/><path d="M544 ${Y0}H700" stroke="#3d3a86" stroke-width="30" stroke-linecap="round"/><path d="M544 ${Y0}H700" stroke="#6a5bb5" stroke-width="24" stroke-linecap="round"/>`;
  b += A(40, Y0, 100, Y0, '#fff', 2.6, 9) + A(600, Y0, 664, Y0, '#fff', 2.6, 9);
  // exchange arrows at a few places
  const out = (x, y1, y2) => A(x, y1, x, y2, '#c0392b', 2.4, 8), inn = (x, y1, y2) => A(x, y1, x, y2, '#4b5b66', 2.4, 8);
  [[250, 110], [380, 158], [300, 254], [430, 302]].forEach(([x, y]) => { b += out(x, y - 6, y - 26) + inn(x + 14, y - 26, y - 6); });
  [[330, 206], [460, 206]].forEach(([x, y]) => { b += out(x, y + 6, y + 26) + inn(x + 14, y + 26, y + 6); });
  // labels
  b += N(85, Y0 - 26, 'from an artery', 'middle', {fill: DR, w: 600}) + N(622, Y0 - 26, 'to a vein', 'middle', {fill: '#3d3a86', w: 600});
  b += L(85, 300, 'middle', 186, 266, 'capillary', {note: 'wall one cell thick:'}) + N(85, 332, 'short diffusion distance', 'middle');
  b += L(640, 340, 'middle', 512, 330, 'body cells', {note: 'respiring'});
  b += `<rect x="150" y="356" width="420" height="58" rx="14" fill="#fbfcfd" stroke="#d3dde3" stroke-width="1.2"/>`;
  b += A(170, 380, 170, 368, '#c0392b', 2.2, 7) + N(184, 380, 'oxygen and glucose diffuse out to the cells', 'start', {fill: INK});
  b += A(170, 392, 170, 404, '#4b5b66', 2.2, 7) + N(184, 404, 'carbon dioxide and other wastes diffuse into the blood', 'start', {fill: INK});
  b += N(360, 30, 'Capillaries are narrow and numerous: every cell is close to one.', 'middle', {fill: INK});
  const defs = rad(p + 'cell', '#fbeee0', '#f1d9be', .45, .4, .8) + `<linearGradient id="${p}grad" x1="150" y1="0" x2="550" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${RD}"/><stop offset="1" stop-color="#6a5bb5"/></linearGradient>`;
  return {title: 'Exchange at a capillary bed', caption: 'Blood from an artery flows through a network of capillaries between the body cells, then on to a vein. Oxygen and glucose diffuse out of the capillaries to the cells, and carbon dioxide and other wastes diffuse in. Walls one cell thick and a large surface area make diffusion fast (Extended).', svg: svg(426, 'A capillary bed: an artery branching into many narrow capillaries between body cells and joining into a vein, with oxygen and glucose diffusing out to the cells and carbon dioxide diffusing into the blood', defs, b), lessons: ['lesson-gis-y11-blood-vessels', 'lesson-t09-detail-double', 'lesson-t09-detail-circulation']};
})();

/* ---------- blood clotting (Extended) ---------- */
ART['t09-clotting'] = (() => {
  const p = 't09-cl-';
  let b = '';
  const panel = (ox, k) => {
    const r = rng(40 + k), x0 = ox, x1 = ox + 210, mid = ox + 105;
    let s = '';
    // skin and tissue above, the vessel below
    s += `<rect x="${x0}" y="60" width="210" height="14" fill="#e9c6a8"/><rect x="${x0}" y="74" width="210" height="76" fill="url(#${p}tis)"/>`;
    s += `<rect x="${x0}" y="150" width="210" height="12" fill="${WALL}"/><rect x="${x0}" y="162" width="210" height="78" fill="url(#${p}pl)"/><rect x="${x0}" y="240" width="210" height="12" fill="${WALL}"/>`;
    // the cut
    s += `<path d="M${mid - 26} 60L${mid - 11} 162H${mid + 11}L${mid + 26} 60Z" fill="${k === 0 ? '#c8433a' : '#f6e8e2'}"/>`;
    // red blood cells in the plasma
    for (let i = 0; i < 12; i++) { const x = x0 + 14 + r() * 182, y = 174 + r() * 56; s += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="9" ry="6" fill="url(#${p}rbc)" stroke="#a52a22" stroke-width="1"/>`; }
    // platelets
    const plt = (x, y) => `<path d="M${f(x - 5)} ${f(y)}Q${f(x - 4)} ${f(y - 5)} ${f(x + 1)} ${f(y - 4)}Q${f(x + 6)} ${f(y - 2)} ${f(x + 4)} ${f(y + 3)}Q${f(x)} ${f(y + 6)} ${f(x - 5)} ${f(y)}Z" fill="#c8b0e6" stroke="#7a5bb0" stroke-width="1"/>`;
    if (k === 0) { for (let i = 0; i < 6; i++) s += plt(x0 + 20 + r() * 170, 178 + r() * 52); s += A(mid, 150, mid, 76, '#fff', 2.6, 9) + `<circle cx="${mid - 4}" cy="54" r="4" fill="#c8433a"/><circle cx="${mid + 8}" cy="46" r="3" fill="#c8433a"/>`; }
    if (k === 1) { [[-6, 156], [6, 154], [0, 146], [-4, 136], [5, 128], [-2, 118], [3, 166], [-8, 166], [9, 166]].forEach(([dx, y]) => { s += plt(mid + dx, y); }); for (let i = 0; i < 4; i++) s += plt(x0 + 20 + r() * 170, 186 + r() * 44); s += `<path d="M${mid - 10} 150L${mid + 10} 120M${mid - 12} 128L${mid + 12} 156M${mid - 14} 140L${mid + 14} 138" stroke="#e7c13a" stroke-width="1.5"/>`; }
    if (k === 2) {
      s += `<path d="M${mid - 26} 60L${mid - 11} 162H${mid + 11}L${mid + 26} 60Z" fill="#f0c9bf"/>`;
      const hw = y => 24 - (y - 60) * 13 / 102, rp = () => { const y = 64 + r() * 96, w = hw(y); return [mid - w + r() * 2 * w, y]; };
      [[0, 152], [-8, 134], [7, 128], [-4, 110], [10, 96], [-12, 86], [4, 74], [12, 70]].forEach(([dx, y]) => { s += `<ellipse cx="${mid + dx}" cy="${y}" rx="7" ry="5" fill="#c8433a" stroke="#8e2a22" stroke-width="1"/>`; });
      [[-8, 160], [8, 158], [-4, 122], [6, 140], [-14, 100], [12, 84]].forEach(([dx, y]) => { s += plt(mid + dx, y); });
      let m = ''; for (let i = 0; i < 26; i++) { const [a1, b1] = rp(), d1 = Math.min(160, Math.max(64, b1 + (r() - .5) * 40)), w = hw(d1), c1 = Math.min(mid + w, Math.max(mid - w, a1 + (r() - .5) * 40)); m += `M${f(a1)} ${f(b1)}L${f(c1)} ${f(d1)}`; }
      s += `<path d="${m}" stroke="#d9a520" stroke-width="1.6" fill="none"/>`;
      s += `<path d="M${mid - 30} 61Q${mid} 44 ${mid + 30} 61Z" fill="#7a2a22"/>`;
    }
    return s;
  };
  const X = [20, 255, 490];
  b += panel(X[0], 0) + panel(X[1], 1) + panel(X[2], 2);
  b += T(X[0] + 105, 30, '1  A cut', 'middle', {w: 600, size: 14}) + T(X[1] + 105, 30, '2  Platelets gather', 'middle', {w: 600, size: 14}) + T(X[2] + 105, 30, '3  A clot seals the cut', 'middle', {w: 600, size: 14});
  b += N(X[0] + 105, 274, 'blood is lost and', 'middle') + N(X[0] + 105, 290, 'pathogens could get in', 'middle');
  b += N(X[1] + 105, 274, 'fibrinogen starts to be', 'middle') + N(X[1] + 105, 290, 'changed to fibrin', 'middle');
  b += N(X[2] + 105, 274, 'a mesh of fibrin threads', 'middle') + N(X[2] + 105, 290, 'traps blood cells', 'middle');
  b += L(X[0] + 66, 112, 'end', X[0] + 74, 156, 'vessel wall', {size: 12});
  b += L(X[2] + 160, 42, 'start', X[2] + 124, 54, 'scab', {size: 12});
  b += L(X[1] + 150, 106, 'start', X[1] + 112, 140, 'platelets', {size: 12});
  b += L(X[2] + 160, 106, 'start', X[2] + 116, 120, 'fibrin', {size: 12});
  // the change
  b += `<rect x="110" y="314" width="500" height="54" rx="27" fill="#fbf6e6" stroke="#e5d39a" stroke-width="1.2"/>`;
  b += T(300, 340, 'fibrinogen', 'end', {w: 600}) + N(300, 356, 'soluble, in plasma', 'end') + A(318, 336, 402, 336, ACC, 2.2, 10) + T(420, 340, 'fibrin', 'start', {w: 600}) + N(420, 356, 'insoluble threads', 'start');
  const defs = lin(p + 'tis', '#f8e6da', '#f3d6c8') + lin(p + 'pl', '#fff4d8', '#fbe8b8') + `<radialGradient id="${p}rbc" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ee968c"/><stop offset=".5" stop-color="#e06156"/><stop offset="1" stop-color="#c33a30"/></radialGradient>`;
  return {title: 'Blood clotting (Extended)', caption: 'At a cut, platelets help blood to clot. The soluble plasma protein fibrinogen is converted to insoluble fibrin, which forms a mesh that traps blood cells and seals the wound. Clotting stops blood loss and stops pathogens getting in.', svg: svg(382, 'Three stages at a cut through the skin into a blood vessel: blood escaping, platelets gathering as fibrinogen changes to fibrin, and a clot of fibrin threads and trapped blood cells sealing the cut under a scab', defs, b), lessons: ['lesson-gis-y11-blood', 'lesson-t09-detail-double']};
})();
