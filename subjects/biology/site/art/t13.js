// Fresh Biology · Topic 13 Excretion in humans: drawn, labelled diagrams (kit.js; see index.js).
import {T, N, H, L, A, AQ, BA, pill, rad, lin, svg, rng, f, INK, LEAD, NOTE, ACC} from './kit.js?v=2';

const ART = {};
const RED = '#d0433a', DRED = '#9b2a22', BLUE = '#4a74c9', DBLUE = '#2f4f94', URINE = '#e9c84a', DURINE = '#b8962a';
const tube = (d, c, w, dark) => `<path d="${d}" fill="none" stroke="${dark}" stroke-width="${w + 3}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
// a kidney (bean) centred at x,y; s = 1 for the left of the drawing (hilum faces right), -1 for the right
const bean = (x, y, s, rx, ry, fill, st) => `<path d="M${x} ${y - ry}C${x - s * rx * 1.25} ${y - ry} ${x - s * rx * 1.25} ${y + ry} ${x} ${y + ry}C${x + s * rx * .55} ${y + ry} ${x + s * rx * .7} ${y + ry * .45} ${x + s * rx * .38} ${y + ry * .18}Q${x + s * rx * .22} ${y} ${x + s * rx * .38} ${y - ry * .18}C${x + s * rx * .7} ${y - ry * .45} ${x + s * rx * .55} ${y - ry} ${x} ${y - ry}Z" fill="${fill}" stroke="${st}" stroke-width="2"/>`;

/* ---------- the urinary system ---------- */
ART['t13-urinary'] = (() => {
  const p = 't13-ur-';
  let b = '';
  const cx = 254;
  // trunk outline
  b += `<path d="M${cx - 150} 0C${cx - 150} 80 ${cx - 128} 170 ${cx - 130} 220C${cx - 132} 280 ${cx - 152} 330 ${cx - 148} 380V432H${cx + 148}V380C${cx + 152} 330 ${cx + 132} 280 ${cx + 130} 220C${cx + 128} 170 ${cx + 150} 80 ${cx + 150} 0Z" fill="url(#${p}skin)"/>`;
  b += `<path d="M${cx - 150} 0C${cx - 150} 80 ${cx - 128} 170 ${cx - 130} 220C${cx - 132} 280 ${cx - 152} 330 ${cx - 148} 380V432M${cx + 148} 432V380C${cx + 152} 330 ${cx + 132} 280 ${cx + 130} 220C${cx + 128} 170 ${cx + 150} 80 ${cx + 150} 0" fill="none" stroke="#e2c2b0" stroke-width="2"/>`;
  const vc = cx - 16, ao = cx + 14;
  const kL = [cx - 90, 170], kR = [cx + 90, 156];
  // renal arteries (behind the big vessels)
  b += tube(`M${ao} ${kL[1] - 14}C${ao - 30} ${kL[1] - 16} ${kL[0] + 40} ${kL[1] - 16} ${kL[0] + 16} ${kL[1] - 10}`, RED, 7, DRED);
  b += tube(`M${ao} ${kR[1] - 10}C${ao + 20} ${kR[1] - 12} ${kR[0] - 40} ${kR[1] - 12} ${kR[0] - 16} ${kR[1] - 6}`, RED, 7, DRED);
  // vena cava and aorta
  b += tube(`M${vc} 0V330`, BLUE, 16, DBLUE) + tube(`M${ao} 0V320`, RED, 14, DRED);
  // kidneys: the left one (on the right of the drawing) a little higher
  b += bean(kL[0], kL[1], 1, 36, 58, `url(#${p}kid)`, '#7d2a22') + bean(kR[0], kR[1], -1, 36, 58, `url(#${p}kid)`, '#7d2a22');
  // renal veins (in front)
  b += tube(`M${vc} ${kL[1] + 4}C${vc - 20} ${kL[1] + 4} ${kL[0] + 40} ${kL[1] + 4} ${kL[0] + 16} ${kL[1] + 4}`, BLUE, 8, DBLUE);
  b += tube(`M${vc} ${kR[1] + 10}C${vc + 40} ${kR[1] + 10} ${kR[0] - 40} ${kR[1] + 10} ${kR[0] - 16} ${kR[1] + 8}`, BLUE, 8, DBLUE);
  // ureters to the bladder
  const bl = [cx, 352];
  b += tube(`M${kL[0] + 14} ${kL[1] + 22}C${kL[0] + 30} ${kL[1] + 90} ${bl[0] - 50} ${bl[1] - 80} ${bl[0] - 26} ${bl[1] - 22}`, URINE, 5, DURINE);
  b += tube(`M${kR[0] - 14} ${kR[1] + 22}C${kR[0] - 30} ${kR[1] + 90} ${bl[0] + 50} ${bl[1] - 80} ${bl[0] + 26} ${bl[1] - 22}`, URINE, 5, DURINE);
  // bladder and urethra
  b += `<path d="M${bl[0] - 40} ${bl[1] - 10}C${bl[0] - 44} ${bl[1] - 44} ${bl[0] + 44} ${bl[1] - 44} ${bl[0] + 40} ${bl[1] - 10}C${bl[0] + 36} ${bl[1] + 22} ${bl[0] + 12} ${bl[1] + 30} ${bl[0]} ${bl[1] + 30}C${bl[0] - 12} ${bl[1] + 30} ${bl[0] - 36} ${bl[1] + 22} ${bl[0] - 40} ${bl[1] - 10}Z" fill="url(#${p}bl)" stroke="${DURINE}" stroke-width="2"/>`;
  b += tube(`M${bl[0]} ${bl[1] + 30}V${bl[1] + 62}`, URINE, 6, DURINE);
  b += `<path d="M${bl[0] - 8} ${bl[1] + 34}h16" stroke="#a5453c" stroke-width="4" stroke-linecap="round"/>`;
  // labels
  b += L(96, 40, 'end', vc - 6, 50, 'vena cava', {size: 14});
  b += L(96, 262, 'end', kL[0] - 22, kL[1] + 36, 'kidney', {size: 14, note: 'removes urea'});
  b += L(434, 40, 'start', ao + 6, 50, 'aorta', {size: 14});
  b += L(434, 112, 'start', kR[0] - 34, kR[1] - 12, 'renal artery', {size: 14, note: 'blood in, with urea'});
  b += L(434, 190, 'start', kR[0] - 34, kR[1] + 10, 'renal vein', {size: 14, note: 'blood out, less urea'});
  b += L(434, 260, 'start', kR[0] - 30, kR[1] + 92, 'ureter', {size: 14, note: 'carries urine'});
  b += L(434, 328, 'start', bl[0] + 36, bl[1] - 6, 'bladder', {size: 14, note: 'stores urine'});
  b += L(434, 396, 'start', bl[0] + 4, bl[1] + 50, 'urethra', {size: 14, note: 'urine leaves the body'});
  // the order
  b += `<rect x="586" y="40" width="118" height="262" rx="16" fill="#fffaf0" stroke="#efd9a0" stroke-width="1.2"/>`;
  b += N(645, 64, 'urine flows', 'middle');
  ['kidney', 'ureter', 'bladder', 'urethra'].forEach((t, i) => { const y = 96 + i * 56; b += T(645, y, t, 'middle', {w: 600, size: 14.5}); if (i < 3) b += A(645, y + 10, 645, y + 36, DURINE, 2, 8); });
  b += N(645, 324, 'two ureters,', 'middle') + N(645, 340, 'one bladder,', 'middle') + N(645, 356, 'one urethra', 'middle');
  const defs = lin(p + 'skin', '#fdf3ec', '#f8e4d6') + rad(p + 'kid', '#d9786d', '#9b3d33', .4, .35, .8) + rad(p + 'bl', '#fbeaa8', '#eccb5c', .45, .35, .8);
  return {title: 'The urinary system', caption: 'Each kidney receives blood in a renal artery and returns it, with less urea, in a renal vein. The kidneys remove urea, excess water and excess ions as urine, which passes down the ureters to the bladder, where it is stored, and leaves the body through the urethra.',
    svg: svg(432, 'Front view of the abdomen: the aorta and vena cava, two kidneys with renal arteries and renal veins, two ureters leading to the bladder, and the urethra; beside it, the order in which urine flows', defs, b),
    lessons: ['lesson-t13-detail-urinary', 'lesson-t13', 'lesson-gis-y11-kidney', 'lesson-gis-y11-excretion-liver'], replaces: ['urinary']};
})();

/* ---------- a kidney in section ---------- */
ART['t13-kidney'] = (() => {
  const p = 't13-ks-';
  let b = '';
  const x = 210, y = 214, rx = 150, ry = 180;
  // outer shape and cortex
  const out = `M${x} ${y - ry}C${x - rx * 1.25} ${y - ry} ${x - rx * 1.25} ${y + ry} ${x} ${y + ry}C${x + rx * .55} ${y + ry} ${x + rx * .66} ${y + ry * .42} ${x + rx * .34} ${y + ry * .2}Q${x + rx * .2} ${y} ${x + rx * .34} ${y - ry * .2}C${x + rx * .66} ${y - ry * .42} ${x + rx * .55} ${y - ry} ${x} ${y - ry}Z`;
  b += `<path d="${out}" fill="url(#${p}cor)" stroke="#7d2a22" stroke-width="2.4"/>`;
  // medulla: pyramids round the pelvis, tips pointing into it
  const pc = [x + 14, y], pol = (deg, ax, ay) => { const a = deg * Math.PI / 180; return [pc[0] + ax * Math.cos(a), pc[1] + ay * Math.sin(a)]; };
  const angs = [98, 121, 144, 167, 190, 213, 236, 259];
  for (const d of angs) {
    const [b1x, b1y] = pol(d - 9.5, 132, 154), [b2x, b2y] = pol(d + 9.5, 132, 154), [mx, my] = pol(d, 144, 168), [t1x, t1y] = pol(d - 4, 62, 74), [t2x, t2y] = pol(d + 4, 62, 74), [tx, ty] = pol(d, 54, 64);
    b += `<path d="M${f(b1x)} ${f(b1y)}Q${f(mx)} ${f(my)} ${f(b2x)} ${f(b2y)}L${f(t2x)} ${f(t2y)}Q${f(tx)} ${f(ty)} ${f(t1x)} ${f(t1y)}Z" fill="url(#${p}med)" stroke="#8f3a31" stroke-width="1.2"/>`;
    for (const k of [-5, 0, 5]) { const [ax0, ay0] = pol(d + k, 126, 148), [ax1, ay1] = pol(d + k * .4, 66, 78); b += `<path d="M${f(ax0)} ${f(ay0)}L${f(ax1)} ${f(ay1)}" stroke="#a84a40" stroke-width=".8" opacity=".55"/>`; }
  }
  // pelvis and ureter
  const [q1x, q1y] = pol(96, 60, 76), [q2x, q2y] = pol(262, 60, 76);
  b += `<path d="M${f(q1x)} ${f(q1y)}C${f(q1x - 72)} ${f(q1y - 24)} ${f(q2x - 72)} ${f(q2y + 24)} ${f(q2x)} ${f(q2y)}C${x + 40} ${y - 52} ${x + 60} ${y - 20} ${x + 62} ${y + 10}C${x + 60} ${y + 30} ${x + 40} ${y + 56} ${f(q1x)} ${f(q1y)}Z" fill="url(#${p}pel)" stroke="${DURINE}" stroke-width="1.8"/>`;
  b += tube(`M${x + 56} ${y + 14}C${x + 90} ${y + 30} ${x + 110} ${y + 80} ${x + 120} ${y + 196}`, URINE, 14, DURINE);
  // renal artery and vein
  b += tube(`M${x + 50} ${y - 34}C${x + 90} ${y - 44} ${x + 130} ${y - 44} ${x + 200} ${y - 44}`, RED, 12, DRED);
  b += tube(`M${x + 54} ${y - 8}C${x + 100} ${y - 12} ${x + 140} ${y - 12} ${x + 200} ${y - 12}`, BLUE, 14, DBLUE);
  // one nephron in white: glomerulus in the cortex, loop into a pyramid, collecting duct to its tip
  const nd = 214, [gx, gy] = pol(nd - 12, 146, 168), [l1x, l1y] = pol(nd - 3, 128, 150), [l2x, l2y] = pol(nd - 3, 84, 99), [l3x, l3y] = pol(nd + 1, 84, 99), [l4x, l4y] = pol(nd + 1, 130, 152), [c1x, c1y] = pol(nd + 5, 136, 158), [c2x, c2y] = pol(nd + 4, 64, 76);
  b += `<path d="M${f(gx)} ${f(gy)}Q${f(gx + 8)} ${f(gy - 8)} ${f(l1x)} ${f(l1y)}L${f(l2x)} ${f(l2y)}Q${f((l2x + l3x) / 2 + 4)} ${f((l2y + l3y) / 2 + 6)} ${f(l3x)} ${f(l3y)}L${f(l4x)} ${f(l4y)}Q${f(c1x - 4)} ${f(c1y)} ${f(c1x)} ${f(c1y)}L${f(c2x)} ${f(c2y)}" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`;
  b += `<circle cx="${f(gx)}" cy="${f(gy)}" r="6" fill="#fff"/><circle cx="${f(gx)}" cy="${f(gy)}" r="3.4" fill="${RED}"/>`;
  // labels
  b += L(410, 30, 'start', x - 2, y - ry + 12, 'cortex', {size: 14, note: 'outer region: glomeruli', via: [380, 30]});
  b += L(410, 96, 'start', x - 6, y - 128, 'medulla', {size: 14, note: 'inner region', via: [380, 96]});
  b += L(410, 160, 'start', x + 120, y - 44, 'renal artery', {size: 14});
  b += L(410, 222, 'start', x + 140, y - 12, 'renal vein', {size: 14});
  b += L(410, 278, 'start', x + 30, y + 30, 'pelvis', {size: 14, note: 'collects urine', via: [380, 278]});
  b += L(410, 356, 'start', x + 118, y + 150, 'ureter', {size: 14, note: 'to the bladder'});
  b += L(14, 24, 'start', gx - 4, gy + 2, 'one nephron', {size: 14, note: 'shown in white', via: [9, 158]});
  const defs = rad(p + 'cor', '#d6776c', '#a8453b', .4, .4, .8) + lin(p + 'med', '#c45a50', '#8f3a31') + rad(p + 'pel', '#fbeaa8', '#e6c35a', .45, .4, .8);
  return {title: 'Inside a kidney (Extended)', caption: 'A kidney cut lengthways has an outer cortex and an inner medulla. The kidney is made of many nephrons: the glomerulus and Bowman’s capsule of each lie in the cortex, and the loop of Henle reaches into the medulla. Urine collects in the pelvis and leaves through the ureter.',
    svg: svg(432, 'A kidney cut lengthways: the outer cortex, the inner medulla in cone-shaped pyramids, the pelvis leading into the ureter, the renal artery and renal vein, and one nephron drawn in white running from the cortex into the medulla', defs, b),
    lessons: ['lesson-gis-y11-kidney', 'lesson-t13-detail-nephron', 'lesson-t13-detail-urinary']};
})();

/* ---------- the nephron ---------- */
ART['t13-nephron'] = (() => {
  const p = 't13-ne-';
  let b = '';
  const TUB = '#f4d58a', TS = '#b8962a';
  // cortex and medulla
  b += `<rect x="20" y="16" width="450" height="190" rx="12" fill="#fbeeea"/><rect x="20" y="206" width="450" height="200" rx="12" fill="#f6e1dc"/>`;
  b += T(30, 198, 'cortex', 'start', {size: 12.5, fill: NOTE, w: 600}) + T(30, 224, 'medulla', 'start', {size: 12.5, fill: NOTE, w: 600});
  // capillaries beside the tubule (drawn first, behind)
  b += `<path d="M198 80C210 54 226 44 246 46C262 48 270 58 280 66C288 74 286 90 286 110V380" fill="none" stroke="${RED}" stroke-width="3" stroke-linecap="round"/><path d="M286 380V404" fill="none" stroke="${BLUE}" stroke-width="3.4" stroke-linecap="round"/>`;
  b += `<path d="M286 300V404" fill="none" stroke="url(#${p}rb)" stroke-width="3.4"/>`;
  // tubule
  const tub = `M206 108C232 80 262 84 262 108C262 130 232 132 238 152C244 172 286 168 304 148V370Q304 390 324 390Q344 390 344 370V170C344 146 372 138 384 154C394 168 404 176 420 172`;
  b += tube(tub, TUB, 14, TS) + tube('M432 24V410', TUB, 18, TS);
  // Bowman's capsule and glomerulus
  const gx = 172, gy = 108;
  b += `<path d="M${gx + 30} ${gy - 14}A34 34 0 1 0 ${gx + 30} ${gy + 14}" fill="url(#${p}cap)" stroke="${TS}" stroke-width="7"/><path d="M${gx + 30} ${gy - 14}A34 34 0 1 0 ${gx + 30} ${gy + 14}" fill="none" stroke="${TUB}" stroke-width="3.5"/>`;
  const R = rng(2); let gl = '';
  for (let i = 0; i < 10; i++) { const a = i / 10 * 6.28; gl += `M${f(gx + 15 * Math.cos(a))} ${f(gy + 15 * Math.sin(a))}q${f((R() - .5) * 16)} ${f((R() - .5) * 16)} ${f(-13 * Math.cos(a) + (R() - .5) * 8)} ${f(-13 * Math.sin(a) + (R() - .5) * 8)}`; }
  b += `<circle cx="${gx}" cy="${gy}" r="21" fill="#f3b4ac" opacity=".6"/><path d="${gl}" fill="none" stroke="${RED}" stroke-width="3.6" stroke-linecap="round"/>`;
  // arterioles: wide one in, narrow one out
  b += tube(`M150 16Q156 60 ${gx - 6} ${gy - 12}`, RED, 8, DRED) + tube(`M${gx + 8} ${gy - 14}Q190 70 198 80`, RED, 4.5, DRED);
  b += A(142, 26, 150, 52, DRED, 1.8, 7) + N(138, 34, 'blood in', 'end');
  // filtration
  b += A(gx + 14, gy, gx + 28, gy, '#2f7fc4', 2.4, 8);
  // reabsorption into the blood
  b += A(250, 82, 262, 64, ACC, 2.6, 9);
  b += A(296, 230, 272, 230, ACC, 2.4, 9) + A(296, 270, 272, 270, ACC, 2.4, 9);
  b += A(442, 280, 464, 280, ACC, 2.4, 9) + A(442, 320, 464, 320, ACC, 2.4, 9) + N(445, 305, 'water', 'start', {size: 12.5});
  b += A(432, 380, 432, 404, '#7a5f14', 2.4, 9);
  // labels
  b += L(128, 70, 'end', gx - 6, gy + 2, 'glomerulus', {size: 13.5, note: 'knot of capillaries'});
  b += L(128, 150, 'end', gx - 26, gy + 24, 'Bowman’s capsule', {size: 13.5});
  b += L(214, 262, 'end', 244, 158, 'first part of tubule', {size: 13.5, note: 'glucose reabsorbed here'});
  b += L(262, 340, 'end', 286, 340, 'capillary', {size: 13.5, note: 'takes back what is reabsorbed'});
  b += T(278, 402, 'to renal vein', 'end', {size: 12.5, fill: NOTE});
  b += T(324, 424, 'loop of Henle', 'middle', {size: 13.5}) + `<path d="M324 412V396" stroke="${LEAD}" stroke-width="1.2"/>`;
  b += `<g transform="translate(446 34) rotate(90)">${T(0, 0, 'collecting duct', 'start', {size: 13, w: 600, fill: '#7a5f14'})}</g>`;
  b += T(446, 420, 'urine out', 'start', {size: 12.5, fill: '#7a5f14', w: 600});
  // key
  const kx = 486;
  const box = (y, h, n, head, c, lines) => `<rect x="${kx}" y="${y}" width="218" height="${h}" rx="14" fill="#fff" stroke="${c}" stroke-width="1.4"/><circle cx="${kx + 22}" cy="${y + 20}" r="10" fill="${c}"/>` + T(kx + 22, y + 25, n, 'middle', {w: 700, fill: '#fff', size: 13}) + T(kx + 40, y + 25, head, 'start', {w: 600, size: 14}) + lines.map((t, i) => N(kx + 14, y + 46 + i * 16, t, 'start', {fill: INK, size: 12.5})).join('');
  b += box(16, 124, '1', 'Filtration', '#5e9ad6', ['In the glomerulus, high pressure', 'forces water, glucose, urea and', 'salts into the capsule. Blood', 'cells and proteins stay in blood.']);
  b += box(152, 124, '2', 'Selective reabsorption', '#3f9a5c', ['All the glucose, some salts and', 'much of the water go back into', 'the blood. More water is taken', 'back in the loop and duct.']);
  b += box(288, 108, '3', 'Urine', '#c9a23a', ['What is left: water, urea and', 'excess salts. In a healthy', 'person there is no glucose.']);
  const defs = rad(p + 'cap', '#fffaf0', '#f8e8bc', .45, .4, .8) + lin(p + 'rb', RED, BLUE);
  return {title: 'The nephron: filtration and reabsorption (Extended)', caption: 'In the glomerulus, blood under high pressure is filtered: water, glucose, urea and salts pass into Bowman’s capsule, while blood cells and proteins stay in the blood. Along the tubule all the glucose, some salts and much of the water are reabsorbed into the blood. What remains is urine.',
    svg: svg(432, 'A nephron spanning the cortex and medulla: a wide arteriole bringing blood into the glomerulus inside Bowman’s capsule, the tubule running down into the loop of Henle and back up to the collecting duct, a capillary beside the tubule, and arrows for filtration and reabsorption; a key explains each stage', defs, b),
    lessons: ['lesson-t13-detail-nephron', 'lesson-gis-y11-kidney'], replaces: ['nephron']};
})();

/* ---------- the liver makes urea ---------- */
ART['t13-urea'] = (() => {
  const p = 't13-ua-';
  let b = '';
  // amino acid icon
  const aa = (x, y) => `<circle cx="${x}" cy="${y}" r="15" fill="#f6e2c8" stroke="#b8803a" stroke-width="1.4"/><circle cx="${x - 22}" cy="${y}" r="10" fill="#9ccbe8" stroke="#3f7fae" stroke-width="1.4"/>` + T(x - 22, y + 4, 'N', 'middle', {size: 11, w: 700, fill: '#1f5a86'});
  b += H(110, 36, 'Excess amino acids');
  b += N(110, 54, 'from digested protein', 'middle');
  b += aa(92, 92) + aa(140, 114) + aa(96, 140);
  b += BA(176, 118, 222, 118, 14, '#e6d4c4');
  // liver
  b += `<path d="M232 92C256 62 330 60 380 62C420 64 452 68 456 80C460 92 440 102 420 112C380 132 320 160 276 172C246 180 228 162 226 132C224 114 224 102 232 92Z" fill="url(#${p}liv)" stroke="#6b2a1c" stroke-width="2.2"/><path d="M348 64Q334 110 300 162" fill="none" stroke="#5e2416" stroke-width="1.6" opacity=".5"/>`;
  b += T(290, 124, 'liver', 'middle', {w: 700, fill: '#fff', size: 16});
  b += T(340, 30, 'Deamination', 'middle', {w: 600}) + N(340, 48, 'the nitrogen-containing part is removed', 'middle');
  // split
  b += AQ(410, 160, 440, 214, 500, 220, LEAD, 2, 9) + AQ(296, 172, 290, 214, 236, 226, LEAD, 2, 9);
  b += `<circle cx="210" cy="232" r="11" fill="#9ccbe8" stroke="#3f7fae" stroke-width="1.4"/>` + T(210, 236, 'N', 'middle', {size: 11, w: 700, fill: '#1f5a86'});
  b += T(210, 266, 'urea', 'middle', {w: 600}) + N(210, 284, 'made from the nitrogen part', 'middle');
  b += `<circle cx="524" cy="222" r="13" fill="#f6e2c8" stroke="#b8803a" stroke-width="1.4"/>`;
  b += T(560, 216, 'the rest', 'start', {w: 600}) + N(560, 234, 'respired for energy, or', 'start') + N(560, 250, 'stored as glycogen or fat', 'start');
  // useful amino acids
  b += `<rect x="476" y="70" width="228" height="80" rx="14" fill="#eef6f0" stroke="#bcd9c5" stroke-width="1.2"/>`;
  b += T(490, 94, 'Amino acids that are needed', 'start', {w: 600, size: 13.5}) + N(490, 114, 'are used to make proteins, such', 'start', {fill: INK}) + N(490, 130, 'as plasma proteins.', 'start', {fill: INK});
  // blood carries urea to the kidneys
  b += tube('M210 300V350H470', RED, 10, DRED);
  b += [250, 330, 410].map(x => `<circle cx="${x}" cy="350" r="5" fill="#9ccbe8" stroke="#3f7fae" stroke-width="1"/>`).join('');
  b += A(300, 350, 330, 350, '#fff', 2.2, 8);
  b += T(340, 384, 'urea is carried in the blood plasma', 'middle', {size: 13.5, fill: NOTE});
  b += bean(520, 350, 1, 30, 46, `url(#${p}kid)`, '#7d2a22');
  b += T(520, 418, 'kidneys', 'middle', {w: 600}) + BA(566, 350, 610, 350, 12, '#efd29b');
  b += `<path d="M626 322C622 344 622 372 632 384C642 396 666 396 676 384C686 372 686 344 682 322Z" fill="url(#${p}ur)" stroke="${DURINE}" stroke-width="1.8"/>`;
  b += T(654, 418, 'urine', 'middle', {w: 600}) + N(654, 306, 'excreted', 'middle');
  b += N(40, 330, 'Urea is toxic', 'start', {fill: INK}) + N(40, 346, 'if it builds up,', 'start', {fill: INK}) + N(40, 362, 'so it must be', 'start', {fill: INK}) + N(40, 378, 'excreted.', 'start', {fill: INK});
  const defs = rad(p + 'liv', '#b8553e', '#7c2e1e', .4, .35, .85) + rad(p + 'kid', '#d9786d', '#9b3d33', .4, .35, .8) + lin(p + 'ur', '#fbeaa8', '#eccb5c');
  return {title: 'The liver makes urea (Extended)', caption: 'Excess amino acids cannot be stored. In the liver they are deaminated: the nitrogen-containing part is removed and made into urea, and the rest is respired or stored as glycogen or fat. Urea is carried in the blood to the kidneys, which excrete it in urine. The liver makes urea; the kidneys remove it.',
    svg: svg(432, 'Excess amino acids entering the liver, where deamination removes the nitrogen-containing part to form urea while the rest is respired or stored; urea is carried in the blood to the kidneys and excreted in urine', defs, b),
    lessons: ['lesson-gis-y11-excretion-liver', 'lesson-t13-detail-nephron', 'lesson-t13']};
})();

export {ART};
