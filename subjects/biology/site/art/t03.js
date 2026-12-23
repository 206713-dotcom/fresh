// Fresh Biology · drawn diagrams for topic 3, Movement into and out of cells.
import {T, N, H, L, A, AQ, pill, rad, lin, svg, rng, ball, f, mitoG, orgDefs, INK, LEAD, NOTE, ACC} from './kit.js?v=2';

const ART = {};
const W = '#2f7fc4';

/* ---------- animal and plant cells in three solutions ---------- */
ART['t03-cells-solutions'] = (() => {
  const p = 't03-sol-';
  const cx = [220, 420, 620];
  let b = '';
  const heads = [['dilute solution', 'or pure water'], ['same water potential', 'as the cell'], ['concentrated', 'solution']];
  const ext = [['higher water potential', 'outside the cell'], ['no net movement', 'of water'], ['lower water potential', 'outside the cell']];
  cx.forEach((x, i) => {
    b += `<rect x="${x - 92}" y="14" width="184" height="424" rx="14" fill="url(#${p}bg${i})"/>`;
    b += T(x, 38, heads[i][0], 'middle', {w: 600}) + T(x, 56, heads[i][1], 'middle', {w: 600}) + N(x, 76, ext[i][0], 'middle') + N(x, 92, ext[i][1], 'middle');
  });
  b += T(96, 168, 'red blood', 'end', {w: 600, size: 14, fill: ACC}) + T(96, 185, 'cell', 'end', {w: 600, size: 14, fill: ACC}) + T(96, 357, 'plant cell', 'end', {w: 600, size: 14, fill: ACC});
  // red blood cells (side view: biconcave, swollen, shrunken)
  const y1 = 168;
  b += `<ellipse cx="${cx[0]}" cy="${y1}" rx="46" ry="40" fill="url(#${p}rbc)" stroke="#a5302a" stroke-width="2"/><path d="M${cx[0] + 26} ${y1 - 30}l8 -8M${cx[0] + 36} ${y1 - 20}l10 -4M${cx[0] + 30} ${y1 - 36}l2 -10" stroke="#a5302a" stroke-width="1.8" stroke-linecap="round"/>`;
  b += A(cx[0] - 86, y1, cx[0] - 52, y1, W, 2.2, 9) + A(cx[0] + 86, y1 + 10, cx[0] + 50, y1 + 10, W, 2.2, 9);
  b += `<path d="M${cx[1] - 50} ${y1 - 16}C${cx[1] - 30} ${y1 - 30} ${cx[1] + 30} ${y1 - 30} ${cx[1] + 50} ${y1 - 16}C${cx[1] + 60} ${y1 - 8} ${cx[1] + 60} ${y1 + 8} ${cx[1] + 50} ${y1 + 16}C${cx[1] + 30} ${y1 + 30} ${cx[1] - 30} ${y1 + 30} ${cx[1] - 50} ${y1 + 16}C${cx[1] - 60} ${y1 + 8} ${cx[1] - 60} ${y1 - 8} ${cx[1] - 50} ${y1 - 16}Z" fill="url(#${p}rbc)" stroke="#a5302a" stroke-width="2"/><ellipse cx="${cx[1]}" cy="${y1}" rx="22" ry="9" fill="#e88a7e" opacity=".6"/>`;
  b += A(cx[1] - 86, y1 - 6, cx[1] - 62, y1 - 6, W, 1.6, 7) + A(cx[1] - 62, y1 + 6, cx[1] - 86, y1 + 6, W, 1.6, 7);
  const sh = 'M-34 -10C-26 -24 -14 -10 -6 -22C2 -30 10 -14 20 -22C30 -26 36 -10 30 -2C40 8 28 18 20 14C12 26 0 14 -8 22C-18 28 -24 12 -32 16C-42 12 -40 0 -34 -10Z';
  b += `<path d="${sh}" transform="translate(${cx[2]} ${y1})" fill="url(#${p}rbc)" stroke="#a5302a" stroke-width="2"/>`;
  b += A(cx[2] - 44, y1, cx[2] - 82, y1, W, 2.2, 9) + A(cx[2] + 42, y1, cx[2] + 80, y1, W, 2.2, 9);
  [['swells and may burst', 'no wall to resist'], ['keeps its shape', ''], ['shrinks', '']].forEach(([a, c], i) => { b += T(cx[i], 266, a, 'middle', {w: 600, size: 14}) + (c ? N(cx[i], 282, c, 'middle') : ''); });
  // plant cells
  const y2 = 352, cell = (x, kind) => {
    const h = 84, t = y2 - h / 2;
    let g = `<rect x="${x - 70}" y="${t}" width="140" height="${h}" rx="8" fill="${kind === 'p' ? '#fbf3d0' : '#eef7e2'}" stroke="#4f8a34" stroke-width="3"/>`;
    if (kind === 't') g += `<rect x="${x - 65}" y="${t + 5}" width="130" height="${h - 10}" rx="6" fill="#e3f3d4" stroke="#7fae5f" stroke-width="1.4"/><rect x="${x - 52}" y="${t + 13}" width="104" height="${h - 26}" rx="16" fill="url(#${p}vac)" stroke="#7ea3c9" stroke-width="1.4"/>` + A(x - 88, y2, x - 58, y2, W, 2.2, 8) + A(x + 88, y2, x + 58, y2, W, 2.2, 8);
    if (kind === 'f') g += `<path d="M${x - 65} ${t + 5}Q${x} ${t + 13} ${x + 65} ${t + 5}Q${x + 59} ${y2} ${x + 65} ${t + h - 5}Q${x} ${t + h - 13} ${x - 65} ${t + h - 5}Q${x - 59} ${y2} ${x - 65} ${t + 5}Z" fill="#e3f3d4" stroke="#7fae5f" stroke-width="1.4"/><rect x="${x - 40}" y="${y2 - 20}" width="80" height="40" rx="13" fill="url(#${p}vac)" stroke="#7ea3c9" stroke-width="1.4"/>`;
    if (kind === 'p') g += `<path d="M${x - 44} ${y2 - 26}C${x - 20} ${y2 - 34} ${x + 30} ${y2 - 32} ${x + 46} ${y2 - 22}C${x + 58} ${y2 - 12} ${x + 54} ${y2 + 20} ${x + 36} ${y2 + 25}C${x + 10} ${y2 + 31} ${x - 30} ${y2 + 30} ${x - 46} ${y2 + 20}C${x - 58} ${y2 + 8} ${x - 58} ${y2 - 16} ${x - 44} ${y2 - 26}Z" fill="#e3f3d4" stroke="#7fae5f" stroke-width="1.4"/><ellipse cx="${x}" cy="${y2}" rx="26" ry="13" fill="url(#${p}vac)" stroke="#7ea3c9" stroke-width="1.4"/>` + A(x + 40, y2 - 2, x + 86, y2 - 2, W, 2, 8);
    return g;
  };
  b += cell(cx[0], 't') + cell(cx[1], 'f') + cell(cx[2], 'p');
  b += L(cx[2], 300, 'middle', cx[2] - 44, y2 - 24, 'membrane pulls away', {size: 13});
  [['turgid', 'wall stops it bursting'], ['flaccid', 'soft, not firm'], ['plasmolysed', 'solution fills the gap']].forEach(([a, c], i) => { b += T(cx[i], 418, a, 'middle', {w: 600, size: 14}) + N(cx[i], 434, c, 'middle'); });
  const defs = lin(p + 'bg0', '#eef6fc', '#f6fafd') + lin(p + 'bg1', '#f2f6f4', '#f8faf9') + lin(p + 'bg2', '#fbf6e6', '#fdfaf0') + rad(p + 'rbc', '#f7a69a', '#cf4a3e', .4, .35, .75) + lin(p + 'vac', '#eaf4fc', '#cfe3f4');
  return {title: 'Cells in different solutions (Extended)', svg: svg(446, 'Red blood cells and plant cells in a dilute solution, a solution with the same water potential, and a concentrated solution: the red cell swells and may burst, keeps its shape, or shrinks; the plant cell is turgid, flaccid or plasmolysed', defs, b),
    caption: 'Water moves by osmosis from a higher to a lower water potential. In a dilute solution water enters: a red blood cell, with no cell wall, swells and may burst, while a plant cell becomes turgid. In a concentrated solution water leaves: the red cell shrinks and the plant cell becomes flaccid, then plasmolysed as the membrane pulls away from the wall.',
    lessons: ['lesson-t03-detail-water-potential', 'lesson-osmosis', 'lesson-gis-y10-osmosis', 'lesson-t03-detail-osmosis-core']};
})();

/* ---------- potato cylinders: percentage change in mass ---------- */
ART['t03-potato'] = (() => {
  const p = 't03-pot-';
  const data = [[0, 12], [.2, 5], [.4, -2], [.6, -9]];
  const ox = 120, oy = 150, X = c => ox + c * 400 / .7, Y = m => oy - m * 8, xr = X(.7);
  let b = `<rect x="${ox}" y="${Y(15)}" width="${xr - ox}" height="${oy - Y(15)}" fill="#2f7fc4" opacity=".06"/><rect x="${ox}" y="${oy}" width="${xr - ox}" height="${Y(-11) - oy}" fill="#e0a92e" opacity=".08"/>`;
  b += `<path d="M${ox} ${Y(15)}V${Y(-11)}" stroke="#3d5248" stroke-width="1.8"/><path d="M${ox} ${oy}H${xr}" stroke="#3d5248" stroke-width="1.8"/>`;
  for (let m = -10; m <= 15; m += 5) b += `<line x1="${ox - 5}" y1="${Y(m)}" x2="${ox}" y2="${Y(m)}" stroke="#3d5248" stroke-width="1.4"/>` + T(ox - 10, Y(m) + 4, (m > 0 ? '+' : m < 0 ? '−' : '') + Math.abs(m), 'end', {size: 12, w: 400, fill: NOTE});
  b += `<path d="M${ox} ${Y(-11)}H${xr}" stroke="#c9d6cd" stroke-width="1.2"/>`;
  for (let c = 0; c <= 6; c += 2) b += `<line x1="${X(c / 10)}" y1="${Y(-11)}" x2="${X(c / 10)}" y2="${Y(-11) + 5}" stroke="#3d5248" stroke-width="1.4"/>` + T(X(c / 10), Y(-11) + 19, (c / 10).toFixed(1), 'middle', {size: 12, w: 400, fill: NOTE});
  b += `<polyline points="${data.map(([c, m]) => `${f(X(c))},${f(Y(m))}`).join(' ')}" fill="none" stroke="${ACC}" stroke-width="3" stroke-linejoin="round"/>` + data.map(([c, m]) => `<circle cx="${f(X(c))}" cy="${f(Y(m))}" r="4.5" fill="#fff" stroke="${ACC}" stroke-width="2.2"/>`).join('');
  const xi = .2 + 5 / 7 * .2;
  b += `<circle cx="${f(X(xi))}" cy="${oy}" r="5" fill="${INK}"/>` + L(548, 112, 'start', X(xi) + 4, oy - 4, 'no change in mass', {size: 14, w: 600}) + N(548, 128, 'at about 0.34 mol/dm³:', 'start') + N(548, 144, 'same water potential', 'start') + N(548, 160, 'as the potato cells', 'start');
  b += N(X(.28), Y(11), 'gains mass: water enters by osmosis', 'start', {fill: '#2563a8'}) + N(ox + 12, Y(-7), 'loses mass: water leaves by osmosis', 'start', {fill: '#8a5a06'});
  b += T((ox + xr) / 2, Y(-11) + 42, 'sucrose concentration / mol per dm³', 'middle', {size: 14});
  b += `<text transform="translate(${ox - 48} ${(Y(15) + Y(-11)) / 2}) rotate(-90)" text-anchor="middle" font-size="14" font-weight="500" style="fill:${INK}">change in mass / %</text>`;
  const cyl = (x, y, l, firm) => `<g transform="translate(${x} ${y})"><rect x="0" y="-9" width="${l}" height="18" rx="${firm ? 4 : 6}" fill="url(#${p}pot)" stroke="#b8963c" stroke-width="1.4"/><ellipse cx="${l}" cy="0" rx="4" ry="9" fill="#f6e7b4" stroke="#b8963c" stroke-width="1.2"/></g>`;
  b += cyl(560, 40, 72, true) + N(560, 70, 'in water: firm, longer', 'start');
  b += `<g transform="rotate(5 590 214)">${cyl(560, 214, 58, false)}</g>` + N(560, 246, 'in strong sucrose:', 'start') + N(560, 262, 'soft, shorter', 'start');
  const defs = lin(p + 'pot', '#fbf0c6', '#e8cf86');
  return {title: 'Osmosis in potato tissue', svg: svg(304, 'A graph of percentage change in mass of potato cylinders against sucrose concentration: gains of 12 and 5 per cent at 0 and 0.2, losses of 2 and 9 per cent at 0.4 and 0.6, crossing zero near 0.34 mol per dm³', defs, b),
    caption: 'Potato cylinders gain mass in water and dilute solutions and lose mass in concentrated ones. Where the line crosses zero, there is no net movement of water: that concentration has the same water potential as the potato cells. Values are illustrative.',
    lessons: ['lesson-t03-detail-osmosis-core', 'lesson-t03-detail-water-potential', 'lesson-osmosis', 'lesson-gis-y10-osmosis']};
})();

/* ---------- surface area to volume ---------- */
ART['t03-sa-volume'] = (() => {
  const p = 't03-sav-';
  const k = 22, dx = .5, dy = .32;   // isometric-ish: k px per cm, depth skew
  const cube = (x, y, n) => { const s = n * k, ox = s * dx, oy = s * dy;
    return `<path d="M${x} ${y}h${s}v${-s}h${-s}Z" fill="url(#${p}front)" stroke="#b5475e" stroke-width="1.6"/><path d="M${x} ${y - s}l${ox} ${-oy}h${s}l${-ox} ${oy}Z" fill="url(#${p}top)" stroke="#b5475e" stroke-width="1.6"/><path d="M${x + s} ${y}l${ox} ${-oy}v${-s}l${-ox} ${oy}Z" fill="url(#${p}side)" stroke="#b5475e" stroke-width="1.6"/>`
      + Array.from({length: n - 1}, (_, i) => `<path d="M${x + (i + 1) * k} ${y}v${-s}l${ox} ${-oy}M${x} ${y - (i + 1) * k}h${s}l${ox} ${-oy}" fill="none" stroke="#b5475e" stroke-width=".7" opacity=".45"/>`).join(''); };
  const rows = [[1, 6, 1, '6 : 1'], [2, 24, 8, '3 : 1'], [4, 96, 64, '1.5 : 1']];
  const xs = [270, 420, 590];
  let b = '';
  rows.forEach(([n, sa, v, r], i) => {
    const x = xs[i] - n * k * (1 + dx) / 2, y = 168;
    b += cube(x, y, n) + T(xs[i], 24, `${n} cm cube`, 'middle', {w: 600, size: 16});
  });
  // section showing how far a dye reaches in the same time
  b += N(20, 200, 'cut open after the same time in dye (illustrative):', 'start', {fill: INK});
  rows.forEach(([n], i) => { const s = n * k, x = xs[i] - s / 2, y = 214, d = Math.min(s / 2, .7 * k);
    b += `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="#c94a6a" stroke="#b5475e" stroke-width="1.4"/>` + (s / 2 > d ? `<rect x="${x + d}" y="${y + d}" width="${s - 2 * d}" height="${s - 2 * d}" fill="#fbf1e4"/>` : '');
  });
  b += N(xs[0] + 18, 232, 'dye reached', 'start') + N(xs[0] + 18, 248, 'the centre', 'start') + L(536, 280, 'end', xs[2] - 4, 262, 'centre not', {size: 13, note: 'reached yet'});
  // table
  const ty = 330;
  b += `<rect x="20" y="${ty}" width="680" height="118" rx="12" fill="#f4f9f5"/>`;
  [['surface area', i => `${rows[i][1]} cm²`], ['volume', i => `${rows[i][2]} cm³`], ['surface area : volume', i => rows[i][3]]].forEach(([h, fn], r) => {
    const y = ty + 30 + r * 36;
    b += T(36, y, h, 'start', {w: 600, size: 14, fill: ACC});
    rows.forEach((_, i) => { b += T(xs[i], y, fn(i), 'middle', {size: 15, w: r === 2 ? 700 : 500}); });
  });
  b += pill(360, 476, 'smaller cube: more surface for each cm³, so diffusion reaches the centre sooner', 620, {size: 14});
  const defs = lin(p + 'front', '#fde6ec', '#f6bfcd') + lin(p + 'top', '#fff3f6', '#fbd9e2') + lin(p + 'side', '#f4b6c5', '#e48ea4', false);
  return {title: 'Surface area to volume ratio', svg: svg(500, 'Cubes of side 1, 2 and 4 cm, cut open after the same time in dye, with a table: surface area 6, 24 and 96 square centimetres, volume 1, 8 and 64 cubic centimetres, ratio 6 to 1, 3 to 1 and 1.5 to 1', defs, b),
    caption: 'As a cube gets bigger its volume grows faster than its surface area, so the surface area to volume ratio falls. A small cube has more surface for each unit of volume and its centre is closer to the surface, so a substance diffuses all the way through it sooner.',
    lessons: ['lesson-t03-detail-diffusion', 'lesson-gis-y10-diffusion', 'lesson-t03']};
})();

/* ---------- a carrier protein in active transport ---------- */
ART['t03-carrier'] = (() => {
  const p = 't03-car-';
  const r = rng(303);
  const my = 170, xs = [120, 360, 600];
  let b = `<rect x="10" y="40" width="700" height="${my - 52}" rx="10" fill="url(#${p}soil)"/><rect x="10" y="${my + 12}" width="700" height="156" rx="10" fill="url(#${p}cyto)"/>`;
  b += T(22, 64, 'soil water: few ions (lower concentration)', 'start', {size: 14, w: 600}) + T(20, 364, 'cytoplasm of a root hair cell: many ions (higher concentration)', 'start', {size: 14, w: 600});
  // membrane: phospholipid heads, gaps for the carriers
  for (let x = 14; x <= 706; x += 11) { if (xs.some(c => Math.abs(x - c) < 32)) continue; b += `<path d="M${x} ${my - 6}v5M${x} ${my + 6}v-5" stroke="#c9a86a" stroke-width="1.3"/><circle cx="${x}" cy="${my - 8}" r="4.6" fill="url(#${p}head)"/><circle cx="${x}" cy="${my + 8}" r="4.6" fill="url(#${p}head)"/>`; }
  const carrier = (x, open) => open === 'out'
    ? `<path d="M${x - 30} ${my - 26}C${x - 28} ${my - 6} ${x - 10} ${my - 2} ${x - 10} ${my - 18}V${my - 26}H${x + 10}V${my - 18}C${x + 10} ${my - 2} ${x + 28} ${my - 6} ${x + 30} ${my - 26}C${x + 36} ${my} ${x + 32} ${my + 24} ${x + 20} ${my + 28}H${x - 20}C${x - 32} ${my + 24} ${x - 36} ${my} ${x - 30} ${my - 26}Z" fill="url(#${p}prot)" stroke="#2f5f8e" stroke-width="1.8"/>`
    : `<path d="M${x - 20} ${my - 28}H${x + 20}C${x + 32} ${my - 24} ${x + 36} ${my} ${x + 30} ${my + 26}C${x + 28} ${my + 6} ${x + 10} ${my + 2} ${x + 10} ${my + 18}V${my + 26}H${x - 10}V${my + 18}C${x - 10} ${my + 2} ${x - 28} ${my + 6} ${x - 30} ${my + 26}C${x - 36} ${my} ${x - 32} ${my - 24} ${x - 20} ${my - 28}Z" fill="url(#${p}prot)" stroke="#2f5f8e" stroke-width="1.8"/>`;
  b += carrier(xs[0], 'out') + carrier(xs[1], 'out') + carrier(xs[2], 'in');
  b += ball(xs[0], my - 48, 8, p + 'ion') + A(xs[0], my - 38, xs[0], my - 24, '#d07a1c', 1.8, 7);
  b += ball(xs[1], my - 16, 8, p + 'ion') + ball(xs[2], my + 40, 8, p + 'ion') + A(xs[2], my + 24, xs[2], my + 34, '#d07a1c', 1.8, 7);
  // energy for step 2
  b += mitoG(xs[1] + 96, my + 80, 30, 14, -8, p) + AQ(xs[1] + 64, my + 70, xs[1] + 40, my + 58, xs[1] + 24, my + 30, '#e0a92e', 2.4, 10, '5 4');
  b += N(xs[1] + 96, my + 114, 'respiration releases energy', 'middle');
  // ions scattered
  const few = [[200, 118], [436, 96], [520, 126], [676, 80]];
  b += few.map(([x, y]) => ball(x, y, 7, p + 'ion')).join('');
  const many = [];
  while (many.length < 24) { const x = 26 + r() * 670, y = my + 28 + r() * 120; if (xs.some(c => Math.abs(x - c) < 30 && y < my + 60) || (Math.abs(x - xs[1] - 96) < 48 && Math.abs(y - my - 82) < 40) || (Math.abs(x - xs[1] - 96) < 110 && Math.abs(y - my - 112) < 12)) continue; if (many.every(([a, c]) => (a - x) ** 2 + (c - y) ** 2 > 600)) many.push([x, y]); }
  b += many.map(([x, y]) => ball(x, y, 7, p + 'ion')).join('');
  // step numbers
  [['1', 'an ion fits the carrier', xs[0]], ['2', 'energy changes its shape', xs[1]], ['3', 'ion released inside', xs[2]]].forEach(([n, s, x]) => {
    b += `<circle cx="${x - 82}" cy="22" r="11" fill="${ACC}"/>` + T(x - 82, 27, n, 'middle', {w: 700, size: 13, fill: '#fff'}) + T(x - 66, 27, s, 'start', {size: 14, w: 600});
  });
  b += L(xs[0] + 70, 142, 'start', xs[0] + 30, my - 6, 'carrier protein', {size: 13});
  const defs = orgDefs(p) + lin(p + 'soil', '#f7f1e3', '#ece0c4') + lin(p + 'cyto', '#f2f9ea', '#e1f0d2') + rad(p + 'head', '#f8e6bf', '#d2a95a') + rad(p + 'prot', '#b8d8f3', '#5d94c8', .4, .35, .8) + rad(p + 'ion', '#ffd08a', '#d07a1c');
  return {title: 'How a carrier protein works (Extended)', svg: svg(376, 'Three steps of active transport through a membrane: an ion from the soil water fits into a carrier protein; energy from respiration in a mitochondrion changes the carrier’s shape; the ion is released into the cytoplasm, where ions are already more concentrated', defs, b),
    caption: 'Protein carriers in the membrane move ions across it during active transport. The ion binds to a carrier, energy released by respiration changes the carrier’s shape, and the ion is released on the other side. This moves ions against the concentration gradient, from a lower to a higher concentration.',
    lessons: ['lesson-t03-detail-carriers', 'lesson-t03-detail-active', 'lesson-gis-y10-active-transport']};
})();

export {ART};
