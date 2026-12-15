// Fresh Biology · Topic 8 Transport in plants: drawn, labelled diagrams (see index.js and kit.js).
import {T, N, H, L, A, AQ, BA, pill, rad, lin, svg, rng, chlG, orgDefs, ball, f, INK, LEAD, NOTE, ACC} from './kit.js?v=1';

export const ART = {};
const W = '#2f7fc4';
const blade = (l, w) => `M${f(-l / 2)} 0C${f(-l / 4)} ${f(-w)} ${f(l / 4)} ${f(-w)} ${f(l / 2)} 0C${f(l / 4)} ${f(w)} ${f(-l / 4)} ${f(w)} ${f(-l / 2)} 0Z`;
const leafAt = (x, y, l, w, rot, fill) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot})"><path d="${blade(l, w)}" transform="translate(${f(l / 2)} 0)" fill="${fill}" stroke="#2f6b28" stroke-width="1.4"/><path d="M0 0H${f(l * .9)}" stroke="#2f6b28" stroke-width="1" opacity=".6"/></g>`;

/* ---------- a potometer ---------- */
ART['t08-potometer'] = (() => {
  const p = 't08-po-';
  let b = '';
  const wat = '#d4e9f7', gl = '#8fa6b4';
  // leafy shoot above the bung
  b += `<path d="M150 176C148 140 154 100 150 44" fill="none" stroke="#4d8a3a" stroke-width="5" stroke-linecap="round"/>`;
  b += leafAt(150, 150, 70, 16, 200, `url(#${p}leaf)`) + leafAt(151, 126, 74, 17, -24, `url(#${p}leaf)`) + leafAt(151, 96, 66, 15, 196, `url(#${p}leaf)`) + leafAt(150, 70, 60, 14, -36, `url(#${p}leaf)`) + leafAt(150, 50, 40, 10, 240, `url(#${p}leaf)`);
  // bung, vertical tube, horizontal tube, capillary, down into the beaker
  b += `<path d="M142 192V306Q142 316 152 316H344V306H160V192Z" fill="${wat}"/>`;
  b += `<path d="M140 190V308Q140 318 150 318H346M160 190V298H346" fill="none" stroke="${gl}" stroke-width="2.4" stroke-linejoin="round"/>`;
  b += `<rect x="346" y="302" width="282" height="12" fill="${wat}"/><path d="M346 302H632Q646 302 646 316V376M346 314H626Q634 314 634 322V376" fill="none" stroke="${gl}" stroke-width="2" stroke-linejoin="round"/><rect x="636" y="316" width="8" height="60" fill="${wat}"/>`;
  b += `<path d="M346 298V302M346 314V318" stroke="${gl}" stroke-width="2.4"/>`;
  b += `<path d="M134 172H166L162 194H138Z" fill="#6b5a4a" stroke="#4a3d32" stroke-width="1.5" stroke-linejoin="round"/>`;
  // reservoir with a tap
  b += `<path d="M232 186V260H248V298H252V260H268V186" fill="${wat}" stroke="${gl}" stroke-width="2.2" stroke-linejoin="round"/><path d="M226 186H274" stroke="${gl}" stroke-width="2.4"/><path d="M232 196H268" stroke="#9cc6e0"/>`;
  b += `<rect x="238" y="270" width="24" height="10" rx="3" fill="#56616a"/><rect x="246" y="262" width="8" height="26" rx="3" fill="#3b444b"/>`;
  // the air bubble in the capillary
  b += `<rect x="470" y="303" width="22" height="10" rx="5" fill="#ffffff" stroke="#7d93a3" stroke-width="1"/>`;
  // scale
  b += `<rect x="360" y="324" width="250" height="20" rx="3" fill="#fbfaf4" stroke="#c4bfa6" stroke-width="1.2"/>`;
  for (let x = 366; x <= 604; x += 6) b += `<line x1="${x}" y1="324" x2="${x}" y2="${(x - 366) % 30 ? 330 : 336}" stroke="#8a8468" stroke-width="1"/>`;
  // beaker of water
  b += `<path d="M596 336V412Q596 422 606 422H676Q686 422 686 412V336" fill="none" stroke="#8fb0c4" stroke-width="2.4"/><path d="M597 356H685V412Q685 421 676 421H606Q597 421 597 412Z" fill="url(#${p}wat)"/>`;
  b += `<rect x="634" y="356" width="12" height="22" fill="${wat}"/><path d="M634 352V378M646 352V378" stroke="${gl}" stroke-width="2"/>`;
  // which way the bubble moves
  b += A(560, 284, 404, 284, W, 2.4, 10) + N(482, 274, 'bubble moves towards the shoot', 'middle', {fill: '#1f6fa8', w: 600});
  b += A(640, 400, 640, 384, W, 2, 8);
  // labels
  b += L(240, 56, 'start', 196, 70, 'leafy shoot', {note: 'cut under water'});
  b += L(118, 186, 'end', 138, 182, 'rubber bung', {note: 'airtight seal'});
  b += L(118, 296, 'end', 150, 290, 'water', {note: 'no air in the tubes'});
  b += L(286, 196, 'start', 268, 214, 'reservoir', {note: 'with tap: opened'}) + N(286, 228, 'to reset the bubble', 'start');
  b += L(380, 382, 'start', 400, 320, 'capillary tube');
  b += L(536, 386, 'start', 484, 314, 'air bubble');
  b += L(410, 414, 'start', 420, 342, 'scale in mm');
  b += L(641, 446, 'middle', 641, 418, 'beaker of water');
  // reading it
  b += `<rect x="420" y="30" width="284" height="196" rx="14" fill="#f4f9fc" stroke="#c6dbe8" stroke-width="1.2"/>`;
  b += T(436, 58, 'Reading it', 'start', {w: 600}) + N(436, 80, 'Time how far the bubble moves.', 'start', {fill: INK});
  b += T(436, 108, 'rate = distance ÷ time', 'start', {size: 14, w: 600, fill: '#1f6fa8'});
  b += N(436, 130, 'e.g. 36 mm in 6 minutes', 'start', {fill: INK}) + N(436, 146, '= 6 mm per minute', 'start', {fill: INK});
  b += N(436, 174, 'It measures water uptake; almost all', 'start') + N(436, 190, 'the water taken up is lost by', 'start') + N(436, 206, 'transpiration.', 'start');
  const defs = lin(p + 'leaf', '#8fd06f', '#4a9a3a') + lin(p + 'wat', '#e3f1fb', '#c6e0f2');
  return {title: 'A potometer', caption: 'A leafy shoot, cut under water, is sealed into a water-filled tube. As the shoot takes up water, an air bubble moves along the capillary tube; the distance it moves in a set time gives the rate. The tap on the reservoir pushes the bubble back to the start.', svg: svg(456, 'A bubble potometer: a leafy shoot in a rubber bung, a water-filled tube with a reservoir and tap, a capillary tube over a millimetre scale with an air bubble moving towards the shoot, its end in a beaker of water, and how to work out the rate', defs, b), lessons: ['lesson-gis-y10-measuring-transpiration', 'lesson-gis-y10-transpiration', 'lesson-t08']};
})();

/* ---------- the pathway of water ---------- */
ART['t08-water-path'] = (() => {
  const p = 't08-wp-';
  let b = '';
  const num = (x, y, n) => `<circle cx="${x}" cy="${y}" r="10" fill="${W}" stroke="#fff" stroke-width="1.5"/>` + T(x, y + 4.5, String(n), 'middle', {w: 600, size: 12, fill: '#fff'});
  // the plant
  const px = 330;
  b += `<path d="M${px - 70} 300H${px + 70}V352Q${px + 70} 364 ${px + 58} 364H${px - 58}Q${px - 70} 364 ${px - 70} 352Z" fill="url(#${p}soil)"/>`;
  b += `<g stroke="#b9925e" stroke-width="2" fill="none" stroke-linecap="round"><path d="M${px} 300C${px - 2} 320 ${px - 10} 336 ${px - 30} 352M${px} 304C${px + 8} 320 ${px + 24} 334 ${px + 44} 344M${px - 2} 312C${px - 18} 318 ${px - 34} 322 ${px - 52} 324"/></g>`;
  b += `<path d="M${px} 302C${px - 4} 240 ${px + 4} 160 ${px} 60" fill="none" stroke="#4d8a3a" stroke-width="6" stroke-linecap="round"/>`;
  b += leafAt(px, 250, 64, 16, 200, `url(#${p}leaf)`) + leafAt(px + 1, 206, 70, 17, -20, `url(#${p}leaf)`) + leafAt(px + 1, 150, 64, 15, 200, `url(#${p}leaf)`) + leafAt(px, 104, 66, 15, -30, `url(#${p}leaf)`);
  b += `<path d="M${px + 5} 296C${px + 2} 240 ${px + 9} 160 ${px + 5} 110" fill="none" stroke="${W}" stroke-width="2" stroke-dasharray="6 5"/>` + A(px + 12, 222, px + 12, 176, W, 2.6, 10) + num(px + 30, 200, 4);
  // root inset: transverse section
  const rx = 132, ry = 300, rr = 118;
  b += `<path d="M${px - 30} 350L${rx + 96} ${ry - 68}M${px - 28} 356L${rx + 104} ${ry + 56}" stroke="${LEAD}" stroke-width="1" stroke-dasharray="4 4"/><circle cx="${px - 30}" cy="353" r="7" fill="none" stroke="${LEAD}" stroke-width="1.2"/>`;
  let z = `<rect x="${rx - rr}" y="${ry - rr}" width="${2 * rr}" height="${2 * rr}" fill="#f4e8d4"/>`;
  const R0 = 64, rg = rng(8), HA = [205, 160, 250, 115, 295, 340, 70], ang = d => d * Math.PI / 180, pt = (d, r) => [rx + r * Math.cos(ang(d)), ry + r * Math.sin(ang(d))];
  // soil particles between the root hairs
  for (let i = 0; i < 46; i++) { const d = rg() * 360, r = 76 + rg() * 44; if (HA.some(h => Math.abs(((d - h + 540) % 360) - 180) < 9)) continue; const [x, y] = pt(d, r), s0 = 5 + rg() * 5; z += `<path d="M${Array.from({length: 6}, (_, k) => { const t = k / 6 * 2 * Math.PI + rg(); return `${f(x + s0 * Math.cos(t))} ${f(y + s0 * .8 * Math.sin(t))}`; }).join('L')}Z" fill="#c9a477" stroke="#a47a4c" stroke-width="1"/>`; }
  z += `<circle cx="${rx}" cy="${ry}" r="${R0}" fill="#eef6e6"/>`;
  // cortex cells in rings
  for (let ring = 0; ring < 3; ring++) { const r0 = 52 - ring * 11, n = Math.round(2 * Math.PI * r0 / 11.5); for (let i = 0; i < n; i++) { const t = (i + ring * .5) / n * 2 * Math.PI; z += `<circle cx="${f(rx + r0 * Math.cos(t))}" cy="${f(ry + r0 * Math.sin(t))}" r="5.4" fill="#f6fbf1" stroke="#9cbf88" stroke-width="1"/>`; } }
  // epidermis and root hairs
  HA.forEach((d, i) => { const L0 = 40 + (i % 3) * 7, [x0, y0] = pt(d, R0 - 2), [x1, y1] = pt(d, R0 + L0); z += `<path d="M${f(x0)} ${f(y0)}L${f(x1)} ${f(y1)}" stroke="#7aa064" stroke-width="8" stroke-linecap="round"/><path d="M${f(x0)} ${f(y0)}L${f(x1)} ${f(y1)}" stroke="#eef6e6" stroke-width="4.6" stroke-linecap="round"/>`; });
  z += `<circle cx="${rx}" cy="${ry}" r="${R0}" fill="none" stroke="#7aa064" stroke-width="4"/>`;
  // central xylem star with phloem between the arms
  z += `<circle cx="${rx}" cy="${ry}" r="22" fill="#f7f1df" stroke="#a3a56a" stroke-width="1.4"/>`;
  [45, 135, 225, 315].forEach(d => { const [x, y] = pt(d, 14); z += `<circle cx="${f(x)}" cy="${f(y)}" r="4.4" fill="#f7dfbf" stroke="#b07a3a" stroke-width="1.1"/>`; });
  z += `<path d="M${rx - 18} ${ry}H${rx + 18}M${rx} ${ry - 18}V${ry + 18}" stroke="#3f6f9e" stroke-width="8" stroke-linecap="round"/><path d="M${rx - 18} ${ry}H${rx + 18}M${rx} ${ry - 18}V${ry + 18}" stroke="#eaf2fb" stroke-width="3.4" stroke-linecap="round"/>`;
  // water from the soil, into a root hair, across the cortex to the xylem
  const [a1, b1] = pt(205, 116), [a2, b2] = pt(205, 66), [a3, b3] = pt(214, 40), [a4, b4] = pt(205, 22);
  z += A(a1, b1, a2, b2, W, 2.8, 10) + AQ(a2, b2, a3, b3, a4, b4, W, 2.8, 10);
  b += `<defs><clipPath id="${p}rc"><circle cx="${rx}" cy="${ry}" r="${rr}"/></clipPath></defs><g clip-path="url(#${p}rc)">${z}</g><circle cx="${rx}" cy="${ry}" r="${rr}" fill="none" stroke="${LEAD}" stroke-width="1.5"/>`;
  { const [x, y] = pt(222, 92); b += num(f(x), f(y), 1); } { const [x, y] = pt(232, 48); b += num(f(x), f(y), 2); } b += num(rx + 26, ry - 28, 3);
  b += L(rx - 40, ry + rr + 26, 'middle', rx + 18, ry + 4, 'xylem', {size: 13});
  b += L(rx + 70, ry + rr + 26, 'middle', ...pt(70, 92), 'root hair', {size: 13});
  // leaf inset
  const lx0 = 572, ly0 = 156, lr = 124;
  b += `<path d="M${px + 50} 104L${lx0 - 120} ${ly0 - 30}M${px + 50} 118L${lx0 - 110} ${ly0 + 54}" stroke="${LEAD}" stroke-width="1" stroke-dasharray="4 4"/><circle cx="${px + 50}" cy="111" r="7" fill="none" stroke="${LEAD}" stroke-width="1.2"/>`;
  let q = `<rect x="${lx0 - lr}" y="${ly0 - lr}" width="${2 * lr}" height="${2 * lr}" fill="#f8fcf5"/>`;
  // xylem vessel in a vein on the left
  q += `<rect x="${lx0 - lr}" y="${ly0 - 40}" width="80" height="30" fill="#eaf2fb" stroke="#3f6f9e" stroke-width="2.4"/>` + [0, 1, 2, 3, 4].map(i => `<path d="M${lx0 - lr + 6 + i * 16} ${ly0 - 40}v30" stroke="#3f6f9e" stroke-width="1" opacity=".35"/>`).join('');
  const cells = [[lx0 - 6, ly0 - 74], [lx0 + 54, ly0 - 82], [lx0 - 14, ly0 - 6], [lx0 + 60, ly0 - 14], [lx0 + 104, ly0 - 50], [lx0 - 70, ly0 + 46], [lx0 + 20, ly0 + 54], [lx0 + 96, ly0 + 40]];
  q += cells.map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="27" ry="21" fill="#cfe6f6"/><ellipse cx="${x}" cy="${y}" rx="24" ry="18" fill="#e3f2d3" stroke="#6a9b52" stroke-width="1.4"/>` + chlG(x - 8, y - 3, 5, 3, 20, p) + chlG(x + 8, y + 5, 5, 3, -20, p)).join('');
  for (let x = lx0 - lr; x < lx0 + lr; x += 38) if (Math.abs(x + 19 - lx0 - 30) > 36) q += `<rect x="${x}" y="${ly0 + 84}" width="37" height="28" rx="6" fill="#f2f8ee" stroke="#8ab07a" stroke-width="1.3"/>`;
  const sx = lx0 + 30;
  q += `<path d="M${sx - 34} ${ly0 + 86}C${sx - 24} ${ly0 + 80} ${sx - 9} ${ly0 + 82} ${sx - 7} ${ly0 + 92}C${sx - 5} ${ly0 + 102} ${sx - 8} ${ly0 + 108} ${sx - 12} ${ly0 + 114}C${sx - 24} ${ly0 + 118} ${sx - 32} ${ly0 + 112} ${sx - 34} ${ly0 + 102}Z" fill="#a9d98b" stroke="#3f7a2c" stroke-width="1.4"/><path d="M${sx + 34} ${ly0 + 86}C${sx + 24} ${ly0 + 80} ${sx + 9} ${ly0 + 82} ${sx + 7} ${ly0 + 92}C${sx + 5} ${ly0 + 102} ${sx + 8} ${ly0 + 108} ${sx + 12} ${ly0 + 114}C${sx + 24} ${ly0 + 118} ${sx + 32} ${ly0 + 112} ${sx + 34} ${ly0 + 102}Z" fill="#a9d98b" stroke="#3f7a2c" stroke-width="1.4"/>`;
  q += [[sx - 6, ly0 + 40], [sx + 10, ly0 + 24], [sx - 30, ly0 + 22], [sx + 26, ly0 + 60]].map(([x, y]) => ball(x, y, 4, p + 'w')).join('');
  q += A(lx0 - lr + 60, ly0 - 25, lx0 - 34, ly0 - 12, W, 2.6, 9) + AQ(lx0 + 6, ly0 + 10, sx - 10, ly0 + 26, sx, ly0 + 70, W, 2.4, 9) + A(sx, ly0 + 92, sx, ly0 + 136, W, 2.8, 10);
  b += `<defs><clipPath id="${p}lc"><circle cx="${lx0}" cy="${ly0}" r="${lr}"/></clipPath></defs><g clip-path="url(#${p}lc)">${q}</g><circle cx="${lx0}" cy="${ly0}" r="${lr}" fill="none" stroke="${LEAD}" stroke-width="1.5"/>`;
  b += num(lx0 - 50, ly0 - 50, 5) + num(sx - 32, ly0 + 46, 6) + num(sx + 30, ly0 + 72, 7);
  b += L(448, 292, 'end', lx0 - 100, ly0 - 26, 'xylem in a vein', {size: 13});
  // the steps
  const st = [['root hair cell', 'by osmosis'], ['root cortex cells', 'across the root'], ['xylem', 'in the centre of the root'], ['up the stem', 'in the xylem'], ['mesophyll cells', 'out of the xylem'], ['air spaces', 'water evaporates'], ['stomata', 'water vapour diffuses out']];
  st.forEach(([t, n], i) => { const y = 316 + i * 22; b += num(464, y - 4, i + 1) + T(482, y, `<tspan font-weight="600">${t}</tspan><tspan style="fill:${NOTE}" font-weight="400" font-size="12">  ${n}</tspan>`, 'start', {size: 13, raw: true}); });
  const defs = orgDefs(p) + lin(p + 'soil', '#c9a477', '#a47a4c') + lin(p + 'leaf', '#8fd06f', '#4a9a3a') + rad(p + 'w', '#9fd2f5', '#2f7fc4');
  return {title: 'The pathway of water through a plant', caption: 'Water enters root hair cells by osmosis, crosses the root cortex cells to the xylem, and travels up the stem in the xylem. In the leaf it passes into the mesophyll cells, evaporates from their surfaces into the air spaces and diffuses out through the stomata as water vapour.', svg: svg(476, 'A plant with a close-up of a root in section, showing water passing from a root hair across the cortex to the central xylem, and a close-up of a leaf, showing water leaving a xylem vessel to mesophyll cells, evaporating into an air space and diffusing out of a stoma, with the seven steps listed', defs, b), lessons: ['lesson-t08-detail-vascular', 'lesson-gis-y10-xylem-phloem', 'lesson-gis-y10-transpiration']};
})();

/* ---------- what changes the rate of transpiration ---------- */
ART['t08-factors'] = (() => {
  const p = 't08-fa-';
  let b = '';
  const cell = (cx, cy, title, xl, d, lines, ext) => {
    const x0 = cx + 30, y0 = cy + 150, w = 132, h = 104;
    let s = T(cx + 8, cy + 24, title, 'start', {w: 600}) + (ext ? N(cx + 8 + title.length * 8.4 + 6, cy + 24, '(Extended)', 'start') : '');
    s += `<path d="M${x0} ${y0 - h}V${y0}H${x0 + w}" fill="none" stroke="${INK}" stroke-width="1.5"/>` + A(x0, y0 - h + 8, x0, y0 - h - 4, INK, 1.5, 7) + A(x0 + w - 8, y0, x0 + w + 4, y0, INK, 1.5, 7);
    s += N(x0 + w / 2, y0 + 18, xl, 'middle', {fill: INK, size: 12}) + `<text x="${x0 - 10}" y="${y0 - h / 2}" text-anchor="middle" font-size="12" style="fill:${INK}" transform="rotate(-90 ${x0 - 10} ${y0 - h / 2})">rate of transpiration</text>`;
    s += `<path d="${d(x0, y0)}" fill="none" stroke="${W}" stroke-width="3" stroke-linecap="round"/>`;
    s += lines.map((l, i) => N(cx + 186, cy + 62 + i * 17, l, 'start', {fill: i ? NOTE : INK})).join('');
    return s;
  };
  b += cell(16, 6, 'Light intensity', 'light intensity', (x, y) => `M${x + 4} ${y - 18}C${x + 40} ${y - 80} ${x + 70} ${y - 90} ${x + 126} ${y - 92}`, ['Faster in light,', 'then levels off.', 'Stomata open', 'in the light, so', 'more water vapour', 'diffuses out.']);
  b += cell(368, 6, 'Temperature', 'temperature', (x, y) => `M${x + 4} ${y - 14}C${x + 50} ${y - 24} ${x + 90} ${y - 52} ${x + 126} ${y - 96}`, ['Faster when hotter.', 'Water molecules have', 'more kinetic energy:', 'faster evaporation', 'and diffusion.']);
  b += cell(16, 206, 'Wind speed', 'wind speed', (x, y) => `M${x + 4} ${y - 22}C${x + 40} ${y - 70} ${x + 80} ${y - 86} ${x + 126} ${y - 90}`, ['Faster when windier.', 'Wind blows water', 'vapour away from the', 'leaf, keeping a steep', 'concentration gradient.']);
  b += cell(368, 206, 'Humidity', 'humidity', (x, y) => `M${x + 4} ${y - 94}C${x + 50} ${y - 80} ${x + 90} ${y - 44} ${x + 126} ${y - 14}`, ['Slower when humid.', 'Moist air outside', 'means a smaller', 'water vapour', 'concentration gradient.'], true);
  b += `<path d="M360 16V388M16 200H704" stroke="#dbe7df" stroke-width="1.2"/>`;
  return {title: 'What changes the rate of transpiration', caption: 'Transpiration is faster in brighter light (stomata open), at higher temperature and at higher wind speed, and slower in humid air. The curves show the general shapes with illustrative values; the explanations in terms of evaporation and concentration gradients are Extended.', svg: svg(410, 'Four graphs of the rate of transpiration: rising then levelling with light intensity, rising with temperature, rising then levelling with wind speed, and falling with humidity, each with its explanation', '', b), lessons: ['lesson-gis-y10-measuring-transpiration', 'lesson-gis-y10-transpiration', 'lesson-t08']};
})();

/* ---------- xylem vessels (Extended) ---------- */
ART['t08-xylem'] = (() => {
  const p = 't08-xy-';
  let b = '';
  // young cells: living, with end walls
  b += H(154, 30, 'Young xylem cells', 'middle', {size: 14});
  [0, 1, 2].forEach(i => { const y = 50 + i * 104; b += `<rect x="120" y="${y}" width="68" height="100" rx="6" fill="url(#${p}cyt)" stroke="#6a9b52" stroke-width="1.8"/><ellipse cx="${152 + (i % 2 ? 10 : -6)}" cy="${y + 50}" rx="11" ry="14" fill="url(#${p}nu)" stroke="#7a5bb0" stroke-width="1.4"/>`; });
  b += L(104, 106, 'end', 140, 152, 'end wall');
  b += L(104, 196, 'end', 146, 206, 'nucleus', {note: 'a living cell'});
  b += BA(200, 200, 258, 200, 18, '#c9d8cf') + N(230, 236, 'cells die;', 'middle') + N(230, 252, 'lignin', 'middle') + N(230, 268, 'builds up', 'middle');
  // a mature vessel: a hollow tube with lignin, no end walls
  const x1 = 276, x2 = 372, top = 50, bot = 360;
  b += H((x1 + x2) / 2, 30, 'Xylem vessel', 'middle', {size: 14});
  b += `<rect x="${x1}" y="${top}" width="${x2 - x1}" height="${bot - top}" fill="url(#${p}lum)"/>`;
  // lignin: spirals and rings on the inside of the wall
  for (let y = top + 10; y < bot - 6; y += 15) b += `<path d="M${x1 + 4} ${y}Q${(x1 + x2) / 2} ${y + 14} ${x2 - 4} ${y + 6}" fill="none" stroke="url(#${p}lig)" stroke-width="5" stroke-linecap="round"/>`;
  b += `<path d="M${x1} ${top}V${bot}M${x2} ${top}V${bot}" stroke="#7a5a2a" stroke-width="7"/>`;
  // remains of old end walls
  [154, 258].forEach(y => { b += `<path d="M${x1 + 2} ${y}h12M${x2 - 2} ${y}h-12" stroke="#7a5a2a" stroke-width="4" stroke-linecap="round"/>`; });
  b += `<ellipse cx="${(x1 + x2) / 2}" cy="${top}" rx="${(x2 - x1) / 2}" ry="9" fill="#eaf4fb" stroke="#7a5a2a" stroke-width="3"/>`;
  // water moving up
  b += BA(324, 330, 324, 80, 16, W, {op: .55});
  b += N(324, bot + 22, 'water and', 'middle', {fill: '#1f6fa8', w: 600}) + N(324, bot + 38, 'mineral ions', 'middle', {fill: '#1f6fa8', w: 600});
  const lx = 398;
  b += L(lx, 74, 'start', x2 - 6, 86, 'lignin thickening', {note: 'strong: does not collapse;'}) + N(lx, 106, 'supports the plant', 'start');
  b += L(lx, 160, 'start', x2 - 12, 154, 'no end walls', {note: 'one continuous tube'}) + N(lx, 192, 'from root to leaf', 'start');
  b += L(lx, 244, 'start', 346, 236, 'no cell contents', {note: 'dead and hollow: water'}) + N(lx, 276, 'flows freely', 'start');
  // cross-section
  const cx = 628, cy = 300;
  b += H(cx, 192, 'In section', 'middle', {size: 14});
  const rg = rng(5);
  let s = `<circle cx="${cx}" cy="${cy}" r="76" fill="#f3f7ee"/>`;
  for (let i = 0; i < 40; i++) { const a = rg() * 2 * Math.PI, r = 20 + rg() * 54; s += `<circle cx="${f(cx + r * Math.cos(a))}" cy="${f(cy + r * Math.sin(a))}" r="${f(5 + rg() * 3)}" fill="#f9fcf5" stroke="#a9c49a" stroke-width="1"/>`; }
  [[-30, -26, 19], [16, -36, 15], [32, 4, 21], [-12, 16, 17], [-44, 22, 12], [8, 46, 13]].forEach(([dx, dy, r]) => { s += `<circle cx="${cx + dx}" cy="${cy + dy}" r="${r}" fill="#eaf4fb" stroke="#7a5a2a" stroke-width="5"/>`; });
  b += `<defs><clipPath id="${p}cl"><circle cx="${cx}" cy="${cy}" r="76"/></clipPath></defs><g clip-path="url(#${p}cl)">${s}</g><circle cx="${cx}" cy="${cy}" r="76" fill="none" stroke="${LEAD}" stroke-width="1.4"/>`;
  b += L(cx, 408, 'middle', cx + 32, cy + 22, 'thick, lignified walls;', {size: 13}) + N(cx, 424, 'empty lumen', 'middle');
  const defs = lin(p + 'cyt', '#eef8e6', '#d8edc8') + rad(p + 'nu', '#ece2f8', '#b49ad9', .4, .35, .8) + lin(p + 'lum', '#f3f9fd', '#e3f0f9', false) + lin(p + 'lig', '#b48a4e', '#8a6430', false);
  return {title: 'Xylem vessels (Extended)', caption: 'Xylem vessels are dead cells joined end to end with no end walls and no contents, forming a continuous hollow tube from root to leaf, so water and mineral ions flow without obstruction. Their thick walls are strengthened with lignin, so they do not collapse and they help support the plant.', svg: svg(436, 'Young living xylem cells with end walls and nuclei becoming a xylem vessel: a hollow tube with lignin thickening and no end walls carrying water upwards; and a cross-section of vessels with thick walls', defs, b), lessons: ['lesson-t08-detail-translocation', 'lesson-t08-detail-vascular', 'lesson-gis-y10-xylem-phloem']};
})();
