// Fresh Biology · drawn diagrams for topic 19, Organisms and their environment (Cambridge IGCSE Biology 0610).
// Built with the kit in kit.js, in the look of Coordinated Science's redrawn biology diagrams.
import {T, N, H, L, A, AQ, BA, pill, rad, lin, svg, rng, f, INK, LEAD, NOTE, ACC, halo} from './kit.js?v=2';

const card = (x, y, w, h, fill = '#f4faf5', stroke = '#cfe5d6', r = 14) => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="1.2"/>`;

/* small organisms, drawn about 60 px across, centred on (x, y) */
const ORG = {
  grass: (x, y) => [-22, -14, -6, 2, 10, 18, 24].map((dx, i) => `<path d="M${x + dx} ${y + 22}Q${x + dx + (i % 2 ? 6 : -6)} ${y - 4} ${x + dx + (i % 2 ? 10 : -8)} ${y - 22 + (i % 3) * 6}" fill="none" stroke="${i % 2 ? '#4f9a3c' : '#6fb24e'}" stroke-width="3.4" stroke-linecap="round"/>`).join(''),
  oak: (x, y) => `<path d="M${x - 5} ${y + 26}V${y}H${x + 5}V${y + 26}Z" fill="#8a5f30"/><g fill="#5aa042" stroke="#2f6b28" stroke-width="1.2"><circle cx="${x - 14}" cy="${y - 6}" r="15"/><circle cx="${x + 14}" cy="${y - 6}" r="15"/><circle cx="${x}" cy="${y - 20}" r="17"/></g>`,
  rabbit: (x, y) => `<g transform="translate(${x} ${y})"><ellipse cx="-2" cy="8" rx="20" ry="13" fill="#c8ab8a" stroke="#7a5f44" stroke-width="1.4"/><circle cx="-22" cy="10" r="5" fill="#f4ede4" stroke="#7a5f44"/><circle cx="16" cy="-4" r="10" fill="#c8ab8a" stroke="#7a5f44" stroke-width="1.4"/><path d="M12 -12C8 -32 14 -36 16 -14M18 -12C20 -32 27 -34 22 -12" fill="#c8ab8a" stroke="#7a5f44" stroke-width="1.4"/><circle cx="20" cy="-6" r="1.6" fill="#222"/></g>`,
  mouse: (x, y) => `<g transform="translate(${x} ${y})"><path d="M-16 10C-28 14 -34 8 -36 -2" fill="none" stroke="#7a6a5a" stroke-width="1.8" stroke-linecap="round"/><ellipse cx="0" cy="6" rx="17" ry="10" fill="#b9aa98" stroke="#6a5a4a" stroke-width="1.4"/><circle cx="15" cy="0" r="7.5" fill="#b9aa98" stroke="#6a5a4a" stroke-width="1.3"/><circle cx="12" cy="-7" r="5" fill="#d8c8b8" stroke="#6a5a4a"/><circle cx="19" cy="-1" r="1.4" fill="#222"/></g>`,
  grasshopper: (x, y) => `<g transform="translate(${x} ${y})"><path d="M-6 4L-16 18M2 4L-2 18M8 2L24 -12L30 16" fill="none" stroke="#4f8a2a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="0" cy="0" rx="22" ry="7" fill="#8fc65a" stroke="#4f8a2a" stroke-width="1.4"/><circle cx="22" cy="-3" r="6" fill="#8fc65a" stroke="#4f8a2a" stroke-width="1.3"/><path d="M25 -8Q34 -22 40 -24" fill="none" stroke="#4f8a2a" stroke-width="1.3"/><circle cx="24" cy="-4" r="1.4" fill="#222"/></g>`,
  caterpillar: (x, y) => `<g transform="translate(${x} ${y})">${[-24, -14, -4, 6, 16].map((dx, i) => `<circle cx="${dx}" cy="${4 - (i === 2 ? 6 : 0)}" r="7" fill="#9ccd5a" stroke="#4f7a2a" stroke-width="1.2"/>`).join('')}<circle cx="25" cy="0" r="8" fill="#7fb04a" stroke="#4f7a2a" stroke-width="1.2"/><circle cx="28" cy="-2" r="1.4" fill="#222"/></g>`,
  frog: (x, y) => `<g transform="translate(${x} ${y})"><path d="M-14 8C-28 10 -30 18 -20 20M14 8C28 10 30 18 20 20" fill="none" stroke="#3f7a3a" stroke-width="4" stroke-linecap="round"/><ellipse cx="0" cy="4" rx="18" ry="13" fill="#6fb24e" stroke="#2f6b28" stroke-width="1.4"/><circle cx="-8" cy="-9" r="6" fill="#6fb24e" stroke="#2f6b28" stroke-width="1.3"/><circle cx="8" cy="-9" r="6" fill="#6fb24e" stroke="#2f6b28" stroke-width="1.3"/><circle cx="-8" cy="-9" r="2.4" fill="#222"/><circle cx="8" cy="-9" r="2.4" fill="#222"/></g>`,
  bluetit: (x, y) => `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="4" rx="16" ry="13" fill="#f2d24a" stroke="#8a7a2a" stroke-width="1.3"/><path d="M-14 0C-8 -8 8 -6 10 4C4 10 -8 10 -14 0Z" fill="#6f9ad0" stroke="#3f6fb0" stroke-width="1.2"/><circle cx="12" cy="-8" r="8" fill="#6f9ad0" stroke="#3f6fb0" stroke-width="1.3"/><path d="M8 -8h10" stroke="#fff" stroke-width="3"/><path d="M19 -7l6 2l-6 2Z" fill="#444"/><circle cx="14" cy="-9" r="1.3" fill="#222"/><path d="M-14 6l-10 -2l2 6Z" fill="#3f6fb0"/></g>`,
  fox: (x, y) => `<g transform="translate(${x} ${y})"><path d="M-20 4C-36 0 -42 14 -32 18C-26 20 -20 14 -18 10" fill="#e07a3a" stroke="#9a4a1a" stroke-width="1.3"/><path d="M-36 14l4 4l2 -5Z" fill="#fff"/><ellipse cx="-2" cy="6" rx="20" ry="11" fill="#e8843f" stroke="#9a4a1a" stroke-width="1.4"/><path d="M-12 15v8M8 15v8" stroke="#5a2a10" stroke-width="3" stroke-linecap="round"/><path d="M14 -2L22 -16L24 -4L34 2L22 8L12 4Z" fill="#e8843f" stroke="#9a4a1a" stroke-width="1.3" stroke-linejoin="round"/><path d="M26 4l8 -2l-6 5Z" fill="#fff"/><circle cx="23" cy="-1" r="1.4" fill="#222"/></g>`,
  hawk: (x, y) => `<g transform="translate(${x} ${y})"><path d="M0 0C-14 -16 -30 -18 -42 -8C-30 -6 -18 -2 -8 6ZM0 0C14 -16 30 -18 42 -8C30 -6 18 -2 8 6Z" fill="#a07a50" stroke="#5e4428" stroke-width="1.3"/><ellipse cx="0" cy="6" rx="9" ry="14" fill="#c8a47a" stroke="#5e4428" stroke-width="1.3"/><circle cx="0" cy="-8" r="7" fill="#a07a50" stroke="#5e4428" stroke-width="1.3"/><path d="M-2 -4l2 5l2 -5Z" fill="#e8b84a"/><path d="M-6 18l6 6l6 -6Z" fill="#a07a50" stroke="#5e4428"/></g>`,
};

/* ---------- a food web ---------- */
function foodWeb() {
  const p = 't19-web-';
  const pos = {grass: [190, 392], oak: [470, 388], rabbit: [70, 282], mouse: [200, 282], grasshopper: [330, 282], caterpillar: [480, 282], fox: [110, 172], frog: [320, 172], bluetit: [480, 172], hawk: [320, 64]};
  const name = {grass: 'grass', oak: 'oak tree', rabbit: 'rabbit', mouse: 'mouse', grasshopper: 'grasshopper', caterpillar: 'caterpillar', fox: 'fox', frog: 'frog', bluetit: 'blue tit', hawk: 'hawk'};
  let b = '';
  // trophic bands
  const bands = [[340, 'producers'], [232, 'primary consumers', 'herbivores'], [122, 'secondary consumers', 'carnivores'], [16, 'tertiary consumers', 'carnivores']];
  bands.forEach(([y, a, c], i) => { b += `<rect x="16" y="${y}" width="688" height="${i ? 100 : 106}" rx="12" fill="${['#eef7e8', '#f6f9ee', '#fbf6ee', '#fbf1ef'][i]}"/>` + T(704 - 12, y + 30, a, 'end', {size: 14, w: 700, fill: ['#3f7a3a', '#6a7a2a', '#9a6a2a', '#9a4a3a'][i]}) + (c ? N(704 - 12, y + 48, c, 'end') : N(704 - 12, y + 48, 'make food by', 'end') + N(704 - 12, y + 64, 'photosynthesis', 'end')); });
  // arrows: from food to feeder (direction of energy flow)
  const links = [['grass', 'rabbit'], ['grass', 'mouse'], ['grass', 'grasshopper'], ['oak', 'caterpillar'], ['rabbit', 'fox'], ['mouse', 'fox'], ['grasshopper', 'frog'], ['caterpillar', 'bluetit'], ['grasshopper', 'bluetit'], ['frog', 'hawk'], ['bluetit', 'hawk'], ['mouse', 'hawk']];
  b += links.map(([a, c]) => { const [x1, y1] = pos[a], [x2, y2] = pos[c], d = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / d, uy = (y2 - y1) / d; return A(x1 + ux * 30, y1 + uy * 30 - 6, x2 - ux * 34, y2 - uy * 34 + 4, '#7d8a80', 1.8, 9); }).join('');
  b += Object.entries(pos).map(([k, [x, y]]) => ORG[k](x, y) + halo(T(x, y + (k === 'oak' || k === 'grass' ? 44 : 40), name[k], 'middle', {size: 13.5, w: 600}), y > 340 ? '#eef7e8' : y > 230 ? '#f6f9ee' : y > 120 ? '#fbf6ee' : '#fbf1ef')).join('');
  b += N(360, 466, 'Arrows show the direction energy flows: from the organism eaten to the one that eats it.', 'middle', {fill: INK});
  b += N(360, 484, 'The hawk is a secondary consumer when it eats a mouse and a tertiary consumer when it eats a frog.', 'middle');
  return {title: 'A food web',
    caption: 'A food web is a network of food chains; most animals eat, and are eaten by, more than one species. Arrows point in the direction energy flows. An animal can be at more than one trophic level: here the hawk is a secondary or a tertiary consumer, depending on what it eats.',
    svg: svg(494, 'A woodland food web: grass and an oak tree are eaten by a rabbit, mouse, grasshopper and caterpillar; these are eaten by a fox, frog and blue tit; and a hawk eats the frog, blue tit and mouse', '', b),
    lessons: ['lesson-t19-detail-energy', 'lesson-gis-y10-food-chains', 'lesson-t19']};
}

/* ---------- pyramids of numbers and biomass ---------- */
function pyramids() {
  const p = 't19-pyr-';
  const C = [['#8fd06f', '#4f9a3c'], ['#f2c46a', '#b4791a'], ['#f0a28a', '#b4553a'], ['#d0a0d8', '#8a4f98']];
  const bar = (cx, y, w, i, s, sub) => `<rect x="${f(cx - w / 2)}" y="${y}" width="${f(w)}" height="34" rx="4" fill="url(#${p}c${i})" stroke="${C[i][1]}" stroke-width="1.4"/>` + (w > 96 ? T(cx, y + 22, s, 'middle', {size: 13.5, w: 600}) : '');
  const side = (x, y, s, a) => T(x, y + 22, s, a, {size: 13.5, w: 600});
  let b = '';
  const base = 300;
  // pyramid of numbers: grass → rabbits → fox
  const c1 = 120;
  b += H(c1, 30, 'Pyramid of numbers');
  b += bar(c1, base - 102, 40, 2, '') + side(c1 + 26, base - 102, '1 fox', 'start') + bar(c1, base - 68, 110, 1, '20 rabbits') + bar(c1, base - 34, 210, 0, 'thousands of grass plants');
  b += N(c1, base + 24, 'grass → rabbit → fox', 'middle', {fill: INK, w: 600});
  // inverted pyramid of numbers: oak → caterpillars → blue tits → hawk
  const c2 = 360;
  b += H(c2, 30, 'Inverted pyramid of numbers');
  b += bar(c2, base - 136, 30, 3, '') + side(c2 + 20, base - 136, '1 hawk', 'start') + bar(c2, base - 102, 90, 2, '') + side(c2 + 50, base - 102, '30 blue tits', 'start') + bar(c2, base - 68, 210, 1, '5000 caterpillars') + bar(c2, base - 34, 30, 0, '') + side(c2 + 20, base - 34, '1 oak tree', 'start');
  b += N(c2, base + 24, 'oak → caterpillar → blue tit → hawk', 'middle', {fill: INK, w: 600});
  // pyramid of biomass for the same chain
  const c3 = 600;
  b += H(c3, 30, 'Pyramid of biomass');
  b += bar(c3, base - 136, 24, 3, '') + bar(c3, base - 102, 56, 2, '') + bar(c3, base - 68, 100, 1, 'caterpillars') + bar(c3, base - 34, 200, 0, 'oak tree');
  b += side(c3 + 34, base - 102, 'blue tits', 'start') + side(c3 + 18, base - 136, 'hawk', 'start');
  b += N(c3, base + 24, 'the same chain, by mass', 'middle', {fill: INK, w: 600});
  b += `<line x1="240" y1="40" x2="240" y2="330" stroke="#e3ece6" stroke-width="1.2"/><line x1="484" y1="40" x2="484" y2="330" stroke="#e3ece6" stroke-width="1.2"/>`;
  // notes
  b += card(16, 344, 688, 98, '#f7fbf8', '#d9e8de', 12);
  b += T(32, 368, 'Numbers ignore size:', 'start', {size: 14, w: 700}) + N(190, 368, 'one large oak tree feeds thousands of caterpillars, so the pyramid is inverted.');
  b += T(32, 394, 'Biomass allows for size,', 'start', {size: 14, w: 700}) + N(206, 394, 'so it is usually pyramid-shaped. Numbers in these pyramids are illustrative.');
  b += T(32, 420, 'Extended:', 'start', {size: 14, w: 700, fill: ACC}) + N(110, 420, 'a pyramid of energy is never inverted; it shows energy passing through each level over time.');
  const defs = C.map(([a, c], i) => lin(p + 'c' + i, a, c)).join('');
  return {title: 'Pyramids of numbers and biomass',
    caption: 'A pyramid of numbers shows how many organisms there are at each trophic level, but it ignores their size, so a single large tree can make it inverted. A pyramid of biomass allows for size and is usually pyramid-shaped. Extended: a pyramid of energy is never inverted. (Numbers are illustrative.)',
    svg: svg(452, 'Three pyramids: a pyramid of numbers for grass, rabbits and a fox; an inverted pyramid of numbers with one oak tree, many caterpillars, fewer blue tits and one hawk; and an upright pyramid of biomass for the same oak-tree chain', defs, b),
    lessons: ['lesson-gis-y10-pyramids', 'lesson-t19-detail-cycles', 'lesson-t19']};
}

/* ---------- the nitrogen cycle (Extended) ---------- */
function nitrogen() {
  const p = 't19-n-';
  let b = '';
  const G = 232;
  b += `<rect x="16" y="16" width="688" height="${G - 16}" rx="14" fill="url(#${p}sky)"/><path d="M16 ${G}H704V446Q704 458 692 458H28Q16 458 16 446Z" fill="url(#${p}soil)"/>`;
  b += `<path d="M16 ${G}H704" stroke="#7a9a4a" stroke-width="4"/>`;
  // atmosphere
  b += `<rect x="190" y="28" width="340" height="44" rx="22" fill="#fff" stroke="#9cb6c6" stroke-width="1.5"/>` + T(360, 56, 'nitrogen gas (N₂) in the air', 'middle', {w: 600});
  // lightning
  b += `<path d="M118 34C104 30 92 42 98 52C84 54 84 72 100 72H150C166 72 166 54 152 52C156 38 138 30 128 38C126 34 122 34 118 34Z" fill="#dfe5ea" stroke="#9aa6b0" stroke-width="1.3"/><path d="M126 74L114 98H126L116 124L140 92H128L138 74Z" fill="#f6d55c" stroke="#b4791a" stroke-width="1.2" stroke-linejoin="round"/>`;
  // legume with root nodules
  const px = 540;
  b += `<path d="M${px} ${G}C${px - 2} 190 ${px + 4} 150 ${px} 110" fill="none" stroke="#4f9a3c" stroke-width="4"/>`;
  b += [[-1, 196], [1, 170], [-1, 144], [1, 122]].map(([s, y]) => `<path d="M${px} ${y}C${px + s * 14} ${y - 18} ${px + s * 34} ${y - 18} ${px + s * 40} ${y - 6}C${px + s * 30} ${y + 4} ${px + s * 12} ${y + 2} ${px} ${y}Z" fill="url(#${p}lf)" stroke="#2f6b28" stroke-width="1.2"/>`).join('');
  b += `<path d="M${px} ${G}C${px - 6} 260 ${px - 26} 280 ${px - 40} 300M${px} ${G}C${px + 6} 264 ${px + 24} 282 ${px + 40} 298M${px} ${G}V312" fill="none" stroke="#c9a77a" stroke-width="2.6" stroke-linecap="round"/>`;
  b += [[px - 18, 268], [px - 34, 290], [px + 16, 268], [px + 32, 286], [px + 4, 296]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5.5" fill="url(#${p}nod)" stroke="#a0566a" stroke-width="1"/>`).join('');
  // animal (cow) eating
  const cx = 340;
  b += `<g transform="translate(${cx} 186)"><ellipse cx="0" cy="0" rx="46" ry="24" fill="#f4efe6" stroke="#6a5a4a" stroke-width="1.6"/><path d="M-20 -14q10 8 0 20q-12 4 -14 -8Z" fill="#3a3028"/><path d="M14 -16q12 6 6 18q-10 2 -12 -10Z" fill="#3a3028"/><path d="M-34 20v26M-18 22v24M18 22v24M34 20v26" stroke="#6a5a4a" stroke-width="5" stroke-linecap="round"/><path d="M40 -12C60 -24 74 -12 70 4C66 14 52 12 46 6Z" fill="#f4efe6" stroke="#6a5a4a" stroke-width="1.6"/><path d="M50 -20l-6 -8M60 -20l4 -9" stroke="#8a7a6a" stroke-width="2.4" stroke-linecap="round"/><circle cx="60" cy="-8" r="2" fill="#222"/><path d="M-46 -4q-8 10 -6 24" fill="none" stroke="#6a5a4a" stroke-width="2"/></g>`;
  // dead remains and waste
  b += `<path d="M76 ${G - 2}C82 ${G - 22} 104 ${G - 26} 120 ${G - 16}C130 ${G - 24} 150 ${G - 20} 152 ${G - 2}Z" fill="#a8865a" stroke="#6a4f30" stroke-width="1.3"/><path d="M90 ${G - 10}q14 -10 30 -4" fill="none" stroke="#6a4f30" stroke-width="1.2"/>`;
  // soil boxes
  const box = (x, y, s, w) => `<rect x="${x - w / 2}" y="${y - 20}" width="${w}" height="40" rx="20" fill="#fff" stroke="#a47a4c" stroke-width="1.5"/>` + T(x, y + 5, s, 'middle', {w: 600, size: 14.5});
  b += box(114, 316, 'ammonium ions', 140) + box(300, 412, 'nitrite ions', 118) + box(486, 380, 'nitrate ions', 120);
  const K = '#3f6fb0', BR = '#8a5a2a', GR = '#2f8f4e', RD = '#b0412e';
  // arrows and labels
  b += AQ(590, 76, 640, 150, px + 30, 270, K, 2.6, 10) + T(546, 50, 'nitrogen-fixing bacteria', 'start', {size: 13, w: 700, fill: K}) + T(546, 66, 'in root nodules', 'start', {size: 13, w: 700, fill: K});
  b += AQ(146, 118, 280, 226, 432, 368, K, 2.4, 10, '6 4') + T(124, 146, 'lightning', 'middle', {size: 13, w: 700, fill: K}) + N(124, 162, 'fixes nitrogen', 'middle');
  b += A(px - 30, 362, px - 30, 300, GR, 2.4, 10) + T(px - 36, 340, 'absorbed', 'end', {size: 13, w: 700, fill: GR}) + N(px - 36, 356, 'by roots', 'end');
  b += A(px - 30, 150, cx + 80, 168, BR, 2.4, 10) + T(462, 136, 'feeding', 'middle', {size: 13, w: 700, fill: BR});
  b += A(cx - 56, 206, 162, 214, BR, 2.4, 10) + T(108, 182, 'death and', 'middle', {size: 13, w: 700, fill: BR}) + T(108, 198, 'waste (urea)', 'middle', {size: 13, w: 700, fill: BR});
  b += A(114, G + 4, 114, 294, BR, 2.4, 10) + T(124, 262, 'decomposers', 'start', {size: 13, w: 700, fill: BR}) + N(124, 278, 'break down protein', 'start');
  b += AQ(130, 338, 160, 410, 238, 412, GR, 2.4, 10) + T(36, 378, 'nitrifying', 'start', {size: 13, w: 700, fill: GR}) + T(36, 394, 'bacteria', 'start', {size: 13, w: 700, fill: GR});
  b += AQ(362, 410, 400, 408, 424, 392, GR, 2.4, 10) + T(410, 446, 'nitrifying bacteria', 'middle', {size: 13, w: 700, fill: GR});
  b += AQ(548, 384, 690, 380, 676, 84, RD, 2.4, 10) + T(600, 410, 'denitrifying', 'start', {size: 13, w: 700, fill: RD}) + T(600, 426, 'bacteria', 'start', {size: 13, w: 700, fill: RD}) + N(600, 442, 'waterlogged soil');
  b += N(512, 100, 'plants make amino acids', 'end', {fill: INK, w: 600}) + N(512, 116, 'and proteins from nitrate', 'end', {fill: INK, w: 600});
  const defs = lin(p + 'sky', '#e3f1fb', '#f4f9ef') + lin(p + 'soil', '#e4cda4', '#c9a477') + lin(p + 'lf', '#8fd06f', '#4f9a3c') + rad(p + 'nod', '#fbd6df', '#e08aa2');
  return {title: 'The nitrogen cycle (Extended)',
    caption: 'Nitrogen-fixing bacteria in soil and root nodules, and lightning, turn nitrogen gas into compounds plants can use. Plants absorb nitrate ions to make amino acids and proteins, which animals get by feeding. Decomposers break down protein in dead organisms and waste to ammonium ions; nitrifying bacteria turn these into nitrite and then nitrate ions. Denitrifying bacteria, in waterlogged soil, turn nitrate back into nitrogen gas.',
    svg: svg(468, 'The nitrogen cycle: nitrogen gas is fixed by lightning and by bacteria in root nodules; plants absorb nitrate; animals eat plants; dead remains and waste are decomposed to ammonium ions; nitrifying bacteria make nitrite then nitrate; denitrifying bacteria return nitrogen gas to the air', defs, b),
    lessons: ['lesson-gis-y10-nitrogen-cycle', 'lesson-t19-detail-cycles'], replaces: ['nitrogen']};
}

/* ---------- population growth curve ---------- */
function growthCurve() {
  const p = 't19-gc-';
  const x0 = 90, x1 = 680, y0 = 330, y1 = 60;
  const X = t => x0 + (x1 - x0) * t, Y = v => y0 - (y0 - y1) * v;
  // phases (t from 0 to 1): lag 0–.16, exponential .16–.42, stationary .52–.78, death .82–1
  const ph = [[0, .16, 'lag', '#eef4fb'], [.16, .44, 'exponential (log)', '#eef7e8'], [.44, .8, 'stationary', '#fbf6e6'], [.8, 1, 'death', '#fbeeee']];
  let b = '';
  b += ph.map(([a, c, s, col]) => `<rect x="${f(X(a))}" y="${y1 - 26}" width="${f(X(c) - X(a))}" height="${y0 - y1 + 26}" fill="${col}"/>` + T((X(a) + X(c)) / 2, y1 - 8, s, 'middle', {size: 14, w: 700})).join('');
  // sigmoid then fall
  const v = t => t < .8 ? .9 / (1 + Math.exp(-(t - .3) * 18)) + .04 : .94 - (t - .8) * (t - .8) * 14;
  let d = ''; for (let i = 0; i <= 200; i++) { const t = i / 200; d += (i ? 'L' : 'M') + f(X(t)) + ' ' + f(Y(Math.max(.05, v(t)))); }
  b += `<path d="${d}" fill="none" stroke="${ACC}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>`;
  // axes
  b += `<path d="M${x0} ${y1 - 26}V${y0}H${x1 + 10}" fill="none" stroke="${INK}" stroke-width="2"/>` + A(x1, y0, x1 + 16, y0, INK, 2, 9);
  b += `<text transform="translate(${x0 - 20} ${(y0 + y1) / 2}) rotate(-90)" text-anchor="middle" font-size="14" font-weight="600" style="fill:${INK}">population size</text>` + T((x0 + x1) / 2, y0 + 26, 'time', 'middle', {size: 14, w: 600});
  // phase notes
  const notes = [[.08, ['few individuals', 'adjusting and', 'starting to breed']], [.3, ['plenty of food,', 'few limiting factors:', 'births ≫ deaths']], [.62, ['limiting factors:', 'food, competition,', 'predation, disease;', 'births = deaths']], [.9, ['food runs out or', 'toxic waste builds', 'up: deaths > births']]];
  notes.forEach(([t, ls]) => ls.forEach((s, j) => { b += N(X(t), y0 + 58 + j * 16, s, 'middle', {size: 12.5}); }));
  b += N(x0 + 8, y0 + 136, 'The shape before the death phase is a sigmoid (S-shaped) curve. Values are illustrative.', 'start', {fill: INK});
  return {title: 'A population growth curve',
    caption: 'With limited resources a population grows in phases: a lag phase, then an exponential (log) phase when resources are plentiful, then a stationary phase when limiting factors make births equal deaths, and finally a death phase when resources run out or toxic waste builds up.',
    svg: svg(480, 'An S-shaped curve of population size against time, divided into lag, exponential, stationary and death phases, with what happens in each', '', b),
    lessons: ['lesson-t19-detail-population', 'lesson-t19-detail-growth-limit', 'lesson-gis-y10-populations'], replaces: ['growth-curve']};
}

/* ---------- energy lost between trophic levels (Extended) ---------- */
function energyLoss() {
  const p = 't19-en-';
  const lv = [['producers', 10000, '#8fd06f'], ['primary consumers', 1000, '#f2c46a'], ['secondary consumers', 100, '#f0a28a'], ['tertiary consumers', 10, '#d0a0d8']];
  let b = '';
  // columns of energy (heights not to scale: each is a tenth of the last)
  const xs = [50, 220, 390, 560], hs = [150, 100, 62, 32], base = 250, w = 90, names = [['producers'], ['primary', 'consumers'], ['secondary', 'consumers'], ['tertiary', 'consumers']];
  lv.forEach(([s, e, c], i) => {
    const x = xs[i], top = base - hs[i];
    b += `<rect x="${x}" y="${top}" width="${w}" height="${hs[i]}" rx="8" fill="${c}" stroke="#5b7568" stroke-width="1.2"/>`;
    b += T(x + w / 2, i < 3 ? base - 12 : top - 8, e.toLocaleString('en-GB') + ' kJ', 'middle', {size: 13.5, w: 700});
    names[i].forEach((n, j) => { b += T(x + w / 2, base + 22 + j * 17, n, 'middle', {size: 13.5, w: 600}); });
    if (i < 3) {
      b += BA(x + w + 4, base - 40, xs[i + 1] - 4, base - 40, 14, '#bfe0c8', {hl: 14, hw: 13});
      b += T(x + w + 40, base - 58, '10%', 'middle', {size: 13.5, w: 700, fill: ACC});
      b += AQ(x + w / 2, top - 4, x + w / 2 - 14, top - 30, x + w / 2 + 6, top - 52, '#c0603a', 2.6, 10) + T(x + w / 2 + 16, top - 30, '90% lost', 'start', {size: 13, w: 700, fill: '#c0603a'});
    }
  });
  b += H(360, 24, 'Only about 10% of the energy passes to the next trophic level');
  // why energy is lost
  b += card(16, 304, 330, 136, '#fff6f0', '#f0cdb8', 14) + T(32, 328, 'Where the 90% goes', 'start', {w: 700});
  ['heat from respiration (the most)', 'parts not eaten (roots, bones)', 'faeces: food not digested', 'excretion, e.g. urea'].forEach((s, i) => { b += `<circle cx="38" cy="${350 + i * 22 - 4}" r="4" fill="#c0603a"/>` + N(50, 350 + i * 22, s, 'start', {fill: INK}); });
  b += card(362, 304, 342, 136, '#f4faf5', '#cfe5d6', 14) + T(378, 328, 'So:', 'start', {w: 700});
  ['food chains rarely have more than five levels', 'it is more energy efficient for people to eat', 'crops than livestock fed on crops: the extra', 'level loses energy, so crops feed more people'].forEach((s, i) => { b += N(378, 350 + i * 20, s, 'start', {fill: INK}); });
  b += N(360, 460, 'Energy values are illustrative: real efficiencies vary, but are always well below 100%.', 'middle');
  return {title: 'Energy lost along a food chain (Extended)',
    caption: 'Energy transfer between trophic levels is only about 10% efficient. Most of the energy is lost as heat from respiration, and some stays in uneaten parts, faeces and excretory products. This is why food chains are short, and why growing crops for people is more energy efficient than feeding them to livestock (values are illustrative).',
    svg: svg(472, 'Energy at four trophic levels, 10000, 1000, 100 and 10 kilojoules; at each step about 10 per cent passes on and 90 per cent is lost; boxes list where the energy goes and what follows', '', b),
    lessons: ['lesson-t19-detail-energy', 'lesson-gis-y10-food-chains', 'lesson-gis-y10-pyramids']};
}

export const ART = {
  't19-food-web': foodWeb(),
  't19-pyramids': pyramids(),
  't19-nitrogen': nitrogen(),
  't19-growth-curve': growthCurve(),
  't19-energy-loss': energyLoss(),
};
