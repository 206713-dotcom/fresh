// Fresh Biology · drawn diagrams for topic 16, Reproduction (Cambridge IGCSE Biology 0610).
// Built with the kit in kit.js, in the look of Coordinated Science's redrawn biology diagrams.
import {T, N, H, L, A, AQ, BA, pill, rad, lin, svg, rng, f, INK, LEAD, NOTE, ACC} from './kit.js';

const card = (x, y, w, h, fill = '#f4faf5', stroke = '#cfe5d6', r = 14) => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="1.2"/>`;
const gauss = (d, m, s) => Math.exp(-((d - m) ** 2) / (2 * s * s));

/* ---------- the menstrual cycle over 28 days ---------- */
function cycle() {
  const p = 't16-cycle-';
  const X = d => 130 + d * 20.4;
  let b = '';
  // row titles
  b += T(16, 58, 'ovary', 'start', {w: 600}) + T(16, 176, 'hormones', 'start', {w: 600}) + N(16, 194, 'in the blood') + N(16, 212, '(Extended)', 'start', {fill: ACC, w: 600}) + T(16, 352, 'uterus', 'start', {w: 600}) + T(16, 370, 'lining', 'start', {w: 600});
  // ovulation guide line
  b += `<line x1="${X(14)}" y1="28" x2="${X(14)}" y2="404" stroke="#c7b6dd" stroke-width="1.4" stroke-dasharray="5 5"/>`;
  // ovary row: follicle grows, ovulation, corpus luteum
  const fol = (x, r) => `<circle cx="${f(x)}" cy="58" r="${r}" fill="url(#${p}fo)" stroke="#c99a3a" stroke-width="1.4"/><circle cx="${f(x + r * .25)}" cy="${f(58 - r * .2)}" r="${f(Math.max(2.5, r * .3))}" fill="#fffbe9" stroke="#d6b04a" stroke-width="1"/>`;
  b += fol(X(1.5), 6) + fol(X(4.5), 9) + fol(X(8), 12) + fol(X(11.5), 16);
  b += `<path d="M${X(14) - 14} 46A17 17 0 1 0 ${X(14) + 6} 42" fill="url(#${p}fo)" stroke="#c99a3a" stroke-width="1.4"/>` + `<circle cx="${X(14) + 18}" cy="34" r="5" fill="#fffbe9" stroke="#d6b04a" stroke-width="1.2"/>` + A(X(14) + 4, 44, X(14) + 13, 37, '#b8901c', 1.4, 6);
  const cl = (x, r, o = 1) => `<circle cx="${f(x)}" cy="58" r="${r}" fill="url(#${p}cl)" stroke="#c98a1c" stroke-width="1.4" opacity="${o}"/>`;
  b += cl(X(17.5), 15) + cl(X(21.5), 15) + cl(X(25), 11) + cl(X(27.5), 6, .6);
  b += N(X(6.5), 96, 'a follicle with an egg grows', 'middle') + N(X(14), 96, 'ovulation', 'middle', {fill: INK, w: 600}) + N(X(22.5), 96, 'corpus luteum, then breaks down', 'middle');
  // hormone panel
  b += card(X(0), 112, X(28) - X(0), 178, '#fbfaff', '#e2dcef', 10);
  const Y = v => 282 - v * 140;
  const curve = fn => { let d = ''; for (let i = 0; i <= 112; i++) { const day = i / 4; d += (i ? 'L' : 'M') + f(X(day)) + ' ' + f(Y(fn(day))); } return d; };
  const H4 = [
    ['FSH', '#3f7fd0', d => .1 + .32 * gauss(d, 3, 3) + .4 * gauss(d, 13.4, 1.1) - .04 * (d > 16 ? 1 : 0)],
    ['LH', '#8a4fc0', d => .06 + .96 * gauss(d, 14, .9)],
    ['oestrogen', '#d0508a', d => .1 + .72 * gauss(d, 12, 2.4) + .28 * gauss(d, 21, 3.2)],
    ['progesterone', '#d98a1c', d => .05 + .68 * gauss(d, 21, 3.4)]];
  b += H4.map(([, c, fn]) => `<path d="${curve(fn)}" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
  b += T(X(3), Y(.42) - 8, 'FSH', 'middle', {w: 700, fill: '#3f7fd0', size: 14}) + T(X(14) + 12, Y(1.0) + 4, 'LH surge', 'start', {w: 700, fill: '#8a4fc0', size: 14});
  b += T(X(11) - 4, Y(.78), 'oestrogen', 'end', {w: 700, fill: '#d0508a', size: 14}) + T(X(21), Y(.73) - 8, 'progesterone', 'middle', {w: 700, fill: '#d98a1c', size: 14});
  b += N(X(0) + 12, 134, 'pituitary gland: FSH, LH') + N(X(0) + 12, 152, 'ovary: oestrogen, progesterone');
  b += N(X(28) - 8, 134, 'illustrative levels', 'end', {it: true});
  // uterus lining
  const th = d => d <= 5 ? 20 - d * 2.6 : d <= 14 ? 7 + (d - 5) * 2.5 : d <= 26 ? 29.5 + (d - 14) * .55 : 36 - (d - 26) * 6;
  let top = '';
  for (let i = 0; i <= 112; i++) { const d = i / 4; top += 'L' + f(X(d)) + ' ' + f(384 - th(d) * 1.5); }
  b += `<rect x="${X(0)}" y="384" width="${X(28) - X(0)}" height="16" rx="3" fill="url(#${p}mu)"/>`;
  b += `<path d="M${X(0)} 384${top}L${X(28)} 384Z" fill="url(#${p}li)" stroke="#b8506a" stroke-width="1.5" stroke-linejoin="round"/>`;
  b += `<path d="M${X(0)} 384${top.split('L').slice(1, 22).map(s => 'L' + s).join('')}L${X(5)} 384Z" fill="#b8324e" opacity=".55"/>`;
  b += [[.6, 340], [1.6, 332], [2.6, 344], [3.6, 336]].map(([d, y]) => `<path d="M${f(X(d))} ${y - 7}q4 6 0 9q-4 -3 0 -9Z" fill="#b8324e"/>`).join('');
  // spiral arteries in the thick lining
  b += [9, 12, 16, 19, 22, 25].map(d => { const h = th(d) * 1.5 - 6, x = X(d); return `<path d="M${f(x)} 384q-4 ${f(-h / 4)} 0 ${f(-h / 2)}t0 ${f(-h / 2)}" fill="none" stroke="#a8324e" stroke-width="1.3" opacity=".7"/>`; }).join('');
  b += N(X(2.6), 318, 'lining lost', 'middle', {fill: '#a8324e', w: 600});
  b += N(X(9.5), 342, 'lining thickens', 'middle') + N(X(21), 318, 'lining kept thick', 'middle');
  // axis
  b += `<line x1="${X(0)}" y1="408" x2="${X(28)}" y2="408" stroke="${LEAD}" stroke-width="1.4"/>` + [0, 7, 14, 21, 28].map(d => `<line x1="${X(d)}" y1="408" x2="${X(d)}" y2="414" stroke="${LEAD}" stroke-width="1.4"/>` + N(X(d), 430, String(d), 'middle')).join('') + N(X(14), 452, 'day of the cycle', 'middle', {fill: INK, w: 600});
  b += N(X(2.6), 452, 'menstruation', 'middle', {fill: '#a8324e', w: 600}) + N(X(28), 452, 'no pregnancy: lining breaks down', 'end');
  const defs = rad(p + 'fo', '#fff6d6', '#f1cf72') + rad(p + 'cl', '#ffe08a', '#e7a42a') + lin(p + 'li', '#f7b9c8', '#e27a95') + lin(p + 'mu', '#d88aa0', '#b85f78');
  return {title: 'The menstrual cycle',
    caption: 'The cycle lasts about 28 days. It starts with menstruation, the loss of the uterus lining; then an egg matures in a follicle while the lining thickens again. Ovulation is about day 14, and the lining stays thick for implantation, then breaks down if there is no pregnancy. Extended: FSH and LH come from the pituitary gland, oestrogen from the follicle and progesterone from the corpus luteum (hormone levels are illustrative).',
    svg: svg(462, 'Twenty-eight days of the menstrual cycle in three rows: a follicle growing in the ovary, ovulation at day 14 and the corpus luteum; graphs of FSH, LH, oestrogen and progesterone; and the uterus lining lost, thickening and kept thick', defs, b),
    lessons: ['lesson-t16-detail-cycle', 'lesson-gis-y11-menstrual-cycle', 'lesson-t16-detail-human', 'lesson-t16']};
}

/* ---------- how the four hormones control each other (Extended) ---------- */
function control() {
  const p = 't16-ctrl-';
  const BL = '#3f7fd0', PU = '#8a4fc0', PK = '#d0508a', OR = '#d98a1c';
  let b = '';
  // pituitary under the brain
  const px = 110, py = 150;
  b += `<path d="M${px - 86} ${py + 6}C${px - 92} ${py - 70} ${px + 84} ${py - 82} ${px + 88} ${py - 4}C${px + 70} ${py + 8} ${px + 30} ${py + 2} ${px + 10} ${py + 4}C${px - 20} ${py + 10} ${px - 60} ${py + 14} ${px - 86} ${py + 6}Z" fill="url(#${p}br)" stroke="#b58aa6" stroke-width="1.6"/>`;
  b += `<path d="M${px - 60} ${py - 30}q20 -16 40 0t40 0M${px - 50} ${py - 8}q16 -12 34 0t34 0" fill="none" stroke="#c99bb8" stroke-width="1.4"/>`;
  b += `<path d="M${px + 6} ${py + 4}V${py + 18}" stroke="#b58aa6" stroke-width="4"/><ellipse cx="${px + 6}" cy="${py + 28}" rx="12" ry="10" fill="url(#${p}pi)" stroke="#8a4f78" stroke-width="1.5"/>`;
  b += L(76, py + 92, 'middle', px + 2, py + 38, 'pituitary gland') + N(76, py + 110, 'makes FSH and LH', 'middle');
  // ovary with a follicle and a corpus luteum
  const ox = 362, oy = 166;
  b += `<ellipse cx="${ox}" cy="${oy}" rx="58" ry="38" fill="url(#${p}ov)" stroke="#b8901c" stroke-width="1.8"/>`;
  b += `<circle cx="${ox - 22}" cy="${oy - 2}" r="16" fill="#fff6d6" stroke="#c99a3a" stroke-width="1.4"/><circle cx="${ox - 18}" cy="${oy - 6}" r="5" fill="#fffbe9" stroke="#d6b04a"/><circle cx="${ox + 24}" cy="${oy + 4}" r="15" fill="url(#${p}cl)" stroke="#c98a1c" stroke-width="1.4"/>`;
  b += H(ox, oy + 64, 'ovary') + N(ox, oy + 82, 'follicle makes oestrogen;', 'middle') + N(ox, oy + 98, 'corpus luteum makes progesterone', 'middle');
  // uterus with lining
  const ux = 610, uy = 150;
  b += `<path d="M${ux - 62} ${uy - 40}C${ux - 62} ${uy - 56} ${ux + 62} ${uy - 56} ${ux + 62} ${uy - 40}C${ux + 62} ${uy + 14} ${ux + 30} ${uy + 54} ${ux + 16} ${uy + 70}H${ux - 16}C${ux - 30} ${uy + 54} ${ux - 62} ${uy + 14} ${ux - 62} ${uy - 40}Z" fill="url(#${p}ut)" stroke="#a8445e" stroke-width="2"/>`;
  b += `<path d="M${ux - 40} ${uy - 34}H${ux + 40}L${ux + 6} ${uy + 56}H${ux - 6}Z" fill="#f7b9c8" stroke="#c95f7a" stroke-width="1.4" stroke-linejoin="round"/><path d="M${ux - 26} ${uy - 26}H${ux + 26}L${ux + 3} ${uy + 40}H${ux - 3}Z" fill="#fde9ee"/>`;
  b += H(ux, uy + 96, 'uterus') + N(ux, uy + 114, 'lining thickens and is kept', 'middle');
  // arrows
  b += AQ(px + 24, py - 8, 236, 56, ox - 38, oy - 36, BL, 3, 11) + T(236, 76, 'FSH', 'middle', {w: 700, fill: BL}) + N(236, 94, 'a follicle develops', 'middle');
  b += AQ(px + 30, py + 30, 240, 108, ox - 60, oy - 6, PU, 3, 11) + T(236, 126, 'LH', 'middle', {w: 700, fill: PU}) + N(236, 168, 'surge: ovulation', 'middle');
  b += AQ(ox + 50, oy - 28, 480, 84, ux - 66, uy - 30, PK, 3, 11) + T(486, 82, 'oestrogen', 'middle', {w: 700, fill: PK}) + N(486, 64, 'thickens the lining', 'middle');
  b += AQ(ox + 58, oy + 8, 490, 196, ux - 46, uy + 30, OR, 3, 11) + T(492, 218, 'progesterone', 'middle', {w: 700, fill: OR}) + N(492, 236, 'keeps the lining thick', 'middle');
  // feedback to the pituitary
  b += AQ(ox - 46, oy + 26, 250, 224, px + 22, py + 36, PK, 2.4, 10, '6 5') + AQ(ox - 30, oy + 34, 240, 262, px + 14, py + 42, OR, 2.4, 10, '6 5');
  b += card(150, 300, 230, 82, '#fff', '#e2dcef', 12) + T(164, 322, 'back to the pituitary gland:', 'start', {size: 13.5, w: 700}) + T(164, 342, 'oestrogen inhibits FSH; high', 'start', {size: 13.5, w: 600, fill: PK}) + T(164, 358, 'oestrogen sets off the LH surge', 'start', {size: 13.5, w: 600, fill: PK}) + T(164, 374, 'progesterone inhibits both', 'start', {size: 13.5, w: 600, fill: OR});
  b += card(424, 318, 280, 76, '#f4faf5', '#cfe5d6', 12) + T(440, 340, 'No pregnancy:', 'start', {size: 14, w: 700}) + N(440, 358, 'corpus luteum breaks down, progesterone') + N(440, 374, 'falls, the lining is lost and FSH is no') + N(440, 390, 'longer inhibited, so a new cycle starts');
  const defs = rad(p + 'br', '#fbe9f2', '#ecc3d9') + rad(p + 'pi', '#e4b2d0', '#b06d98') + rad(p + 'ov', '#fff1b8', '#ebc35a') + rad(p + 'cl', '#ffe08a', '#e7a42a') + rad(p + 'ut', '#f2a6ba', '#d0607e', .5, .35, .8);
  return {title: 'Hormones that control the cycle (Extended)',
    caption: 'FSH from the pituitary gland makes a follicle develop, and the ovary makes oestrogen, which thickens the uterus lining. Rising oestrogen inhibits FSH and sets off a surge of LH, which causes ovulation. The corpus luteum then makes progesterone, which keeps the lining thick and, with oestrogen, inhibits FSH and LH.',
    svg: svg(410, 'The pituitary gland sends FSH and LH to the ovary; the ovary sends oestrogen and progesterone to the uterus, and back to the pituitary gland, where they inhibit FSH and LH', defs, b),
    lessons: ['lesson-t16-detail-cycle', 'lesson-gis-y11-menstrual-cycle']};
}

/* ---------- the fetus in the uterus ---------- */
function fetus() {
  const p = 't16-fetus-';
  let b = '';
  const cx = 300;
  // uterus wall (muscle)
  b += `<path d="M${cx - 150} 110C${cx - 168} 20 ${cx + 168} 20 ${cx + 150} 110C${cx + 170} 230 ${cx + 110} 330 ${cx + 40} 362H${cx - 40}C${cx - 110} 330 ${cx - 170} 230 ${cx - 150} 110Z" fill="url(#${p}wall)" stroke="#a8445e" stroke-width="2"/>`;
  // cervix and vagina
  b += `<path d="M${cx - 40} 360H${cx + 40}V384H${cx - 40}Z" fill="#c95f7a" stroke="#a8445e" stroke-width="1.6"/><rect x="${cx - 7}" y="358" width="14" height="28" rx="5" fill="#f4e3c4" stroke="#c9a56a" stroke-width="1.2"/>`;
  b += `<path d="M${cx - 34} 384H${cx + 34}V420H${cx - 34}Z" fill="url(#${p}va)" stroke="#a8445e" stroke-width="1.6"/>`;
  // amniotic sac (membrane) and fluid
  b += `<path d="M${cx - 126} 116C${cx - 140} 40 ${cx + 140} 40 ${cx + 126} 116C${cx + 142} 222 ${cx + 92} 312 ${cx + 30} 342H${cx - 30}C${cx - 92} 312 ${cx - 142} 222 ${cx - 126} 116Z" fill="url(#${p}fl)" stroke="#7aa6c8" stroke-width="2.2"/>`;
  // placenta on the upper right wall
  const plP = `M${cx + 36} 56C${cx + 96} 58 ${cx + 140} 90 ${cx + 146} 150C${cx + 124} 150 ${cx + 116} 134 ${cx + 108} 118C${cx + 94} 92 ${cx + 66} 80 ${cx + 30} 78C${cx + 26} 70 ${cx + 28} 60 ${cx + 36} 56Z`;
  b += `<clipPath id="${p}pc"><path d="${plP}"/></clipPath>`;
  b += `<path d="M${cx + 36} 56C${cx + 96} 58 ${cx + 140} 90 ${cx + 146} 150C${cx + 124} 150 ${cx + 116} 134 ${cx + 108} 118C${cx + 94} 92 ${cx + 66} 80 ${cx + 30} 78C${cx + 26} 70 ${cx + 28} 60 ${cx + 36} 56Z" fill="url(#${p}pl)" stroke="#7d2238" stroke-width="1.8"/>`;
  const r = rng(16);
  b += `<g clip-path="url(#${p}pc)">` + Array.from({length: 30}, () => `<circle cx="${f(cx + 30 + r() * 120)}" cy="${f(54 + r() * 100)}" r="${f(2 + r() * 2.4)}" fill="#6a1a30" opacity=".4"/>`).join('') + `</g>`;
  // fetus, head down
  b += `<g transform="translate(${cx - 6} 196)">`;
  const limb = (d, w) => `<path d="${d}" fill="none" stroke="#c07a5a" stroke-width="${w + 3}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="url(#${p}sk)" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  b += `<path d="M-40 -96C-6 -122 52 -106 58 -56C66 0 46 46 14 60C-18 72 -52 56 -60 22C-68 -18 -70 -72 -40 -96Z" fill="url(#${p}sk)" stroke="#c07a5a" stroke-width="1.8"/>`;
  b += limb('M64 -88Q90 -40 82 4', 16) + `<ellipse cx="58" cy="-96" rx="11" ry="7" transform="rotate(-30 58 -96)" fill="#f4c2a6" stroke="#c07a5a" stroke-width="1.6"/>`;
  b += limb('M26 -72Q78 -56 82 4', 22);
  b += `<circle cx="-4" cy="96" r="50" fill="url(#${p}hd)" stroke="#c07a5a" stroke-width="1.8"/>`;
  b += `<path d="M30 118q8 4 12 -2" fill="none" stroke="#b06a4a" stroke-width="1.6" stroke-linecap="round"/><path d="M14 104q6 -3 10 0" fill="none" stroke="#8a4a30" stroke-width="1.6" stroke-linecap="round"/><path d="M-30 96q6 -8 12 0" fill="none" stroke="#d59a7c" stroke-width="2"/>`;
  b += limb('M24 30Q62 40 52 74', 12) + `<circle cx="50" cy="80" r="7" fill="#f4c2a6" stroke="#c07a5a" stroke-width="1.4"/>`;
  b += `</g>`;
  // umbilical cord from the fetus belly to the placenta
  const cord = `M${cx + 40} 176C${cx + 140} 190 ${cx + 66} 130 ${cx + 104} 116`;
  b += `<path d="${cord}" fill="none" stroke="#c9ad84" stroke-width="11" stroke-linecap="round"/><path d="${cord}" fill="none" stroke="#efdcbc" stroke-width="8" stroke-linecap="round"/><path d="${cord}" fill="none" stroke="#b8324e" stroke-width="2" stroke-dasharray="5 4"/><path d="${cord}" fill="none" stroke="#3f6fb0" stroke-width="2" stroke-dasharray="5 4" stroke-dashoffset="4.5"/>`;
  // labels
  const rx = 520;
  b += L(rx, 56, 'start', cx + 120, 106, 'placenta', {note: 'exchange of substances'}) + L(rx, 124, 'start', cx + 90, 152, 'umbilical cord', {note: 'carries the fetus’s blood'}) + N(rx, 156, 'to and from the placenta');
  b += L(rx, 206, 'start', cx + 133, 214, 'amniotic sac') + L(rx, 256, 'start', cx + 96, 256, 'amniotic fluid', {note: 'cushions the fetus'}) + L(rx, 318, 'start', cx + 120, 282, 'uterus wall', {note: 'muscle: contracts at birth'});
  b += L(rx, 376, 'start', cx + 40, 372, 'cervix', {note: 'keeps the fetus in place'}) + L(rx, 420, 'start', cx + 34, 410, 'vagina', {note: 'birth canal'});
  b += L(100, 236, 'end', cx - 60, 220, 'fetus');
  const defs = rad(p + 'wall', '#f2a6ba', '#cf6683', .5, .4, .8) + lin(p + 'va', '#f4bccb', '#e595ab') + rad(p + 'fl', '#f3f9fe', '#cfe4f4', .5, .45, .75) + rad(p + 'pl', '#c8566e', '#8a2a40', .4, .4, .8) + rad(p + 'sk', '#fbd9c4', '#eaa98a', .4, .35, .8) + rad(p + 'hd', '#fde0cd', '#ecae8e', .4, .35, .8);
  return {title: 'The fetus in the uterus',
    caption: 'The fetus develops in the uterus inside the amniotic sac, cushioned by amniotic fluid. The placenta is where substances are exchanged between the mother’s blood and the fetus’s blood, which do not mix; the umbilical cord carries the fetus’s blood to and from the placenta. The cervix keeps the fetus in place until birth.',
    svg: svg(440, 'A fetus, head down, in the uterus: the placenta on the uterus wall, the umbilical cord, the amniotic sac and fluid, the uterus wall, cervix and vagina', defs, b),
    lessons: ['lesson-gis-y11-pregnancy', 'lesson-t16-detail-human', 'lesson-t16'], replaces: ['fetus']};
}

/* ---------- exchange across the placenta (Extended) ---------- */
function placenta() {
  const p = 't16-plac-';
  let b = '';
  // uterus wall at the bottom with the mother's vessels
  b += `<path d="M140 300H470V350Q470 362 458 362H152Q140 362 140 350Z" fill="url(#${p}wall)"/>`;
  b += `<path d="M140 132H470V300H140Z" fill="url(#${p}pool)"/>`;
  b += `<path d="M222 362V300" stroke="#c0392b" stroke-width="10"/><path d="M402 300V362" stroke="#8a3a7a" stroke-width="10"/>`;
  b += A(222, 354, 222, 306, '#fff', 2, 8) + A(402, 304, 402, 354, '#fff', 2, 8);
  // fetal plate and villi with capillary loops
  b += `<path d="M152 100H458Q470 100 470 112V132H140V112Q140 100 152 100Z" fill="url(#${p}plate)"/>`;
  const vill = (x, w, h) => `<path d="M${x - w / 2} 130C${x - w / 2} ${130 + h * .7} ${x - w * .3} ${130 + h} ${x} ${130 + h}C${x + w * .3} ${130 + h} ${x + w / 2} ${130 + h * .7} ${x + w / 2} 130Z" fill="url(#${p}vi)" stroke="#c98a7a" stroke-width="1.5"/><path d="M${x - w * .22} 118V${130 + h * .8}Q${x} ${130 + h * .96} ${x}  ${130 + h * .9}" fill="none" stroke="#3f6fb0" stroke-width="3"/><path d="M${x} ${130 + h * .9}Q${x} ${130 + h * .96} ${x + w * .22} ${130 + h * .8}V118" fill="none" stroke="#c0392b" stroke-width="3"/>`;
  b += vill(180, 42, 132) + vill(260, 42, 150) + vill(362, 42, 140) + vill(440, 40, 120);
  // umbilical cord to the fetus
  b += `<path d="M290 100C290 64 306 40 310 14" fill="none" stroke="#c9ad84" stroke-width="22"/><path d="M290 100C290 64 306 40 310 14" fill="none" stroke="#efdcbc" stroke-width="19"/><path d="M284 100C284 64 300 40 304 14" fill="none" stroke="#3f6fb0" stroke-width="3"/><path d="M296 100C296 64 312 40 316 14" fill="none" stroke="#c0392b" stroke-width="3"/>`;
  // exchange arrows between two villi
  b += A(286, 186, 336, 186, '#c0392b', 2.6, 10) + T(311, 176, 'O₂', 'middle', {size: 14, w: 700, fill: '#8a1f16'});
  b += A(338, 232, 288, 232, '#3f6fb0', 2.6, 10) + T(313, 252, 'CO₂', 'middle', {size: 14, w: 700, fill: '#1f3f78'});
  b += L(128, 40, 'end', 286, 56, 'umbilical cord') + N(128, 56, 'to and from the fetus', 'end');
  b += L(128, 112, 'end', 152, 116, 'placenta') + L(128, 166, 'end', 162, 170, 'villus', {note: 'large surface'});
  b += L(128, 230, 'end', 171, 236, 'fetal capillary') + L(128, 284, 'end', 150, 282, 'mother’s blood') + L(128, 336, 'end', 152, 336, 'uterus wall');
  // right panel
  const x0 = 494;
  b += card(x0, 20, 210, 154, '#fdf1ef', '#efc6bf', 12) + A(x0 + 18, 158, x0 + 18, 44, '#c0392b', 3, 11) + T(x0 + 36, 46, 'mother → fetus', 'start', {w: 700, size: 14.5}) + ['oxygen', 'glucose', 'amino acids', 'water and ions', 'antibodies'].map((s, i) => N(x0 + 36, 70 + i * 20, s)).join('');
  b += card(x0, 186, 210, 92, '#eef4fb', '#bfd3ea', 12) + A(x0 + 18, 202, x0 + 18, 266, '#3f6fb0', 3, 11) + T(x0 + 36, 210, 'fetus → mother', 'start', {w: 700, size: 14.5}) + N(x0 + 36, 234, 'carbon dioxide') + N(x0 + 36, 254, 'urea');
  b += card(x0, 290, 210, 72, '#fff8e6', '#ecd59a', 12) + T(x0 + 14, 312, 'can also cross:', 'start', {w: 700, size: 14}) + N(x0 + 14, 332, 'some pathogens (rubella virus)') + N(x0 + 14, 350, 'and toxins (nicotine, alcohol)');
  b += pill(305, 392, 'the two bloods never mix', 260);
  const defs = lin(p + 'wall', '#e08ea2', '#c0607a') + lin(p + 'pool', '#f8ccd3', '#efa9b5') + lin(p + 'plate', '#efd2c0', '#e2b9a0') + lin(p + 'vi', '#fff4ea', '#f8dcc8', false);
  return {title: 'Exchange at the placenta (Extended)',
    caption: 'Villi of the placenta reach into spaces filled with the mother’s blood, giving a large surface area. Oxygen, glucose, amino acids and antibodies diffuse into the fetus’s blood; carbon dioxide and urea pass back to the mother. The bloods do not mix, but some pathogens and toxins can still cross.',
    svg: svg(414, 'A section through the placenta: villi containing fetal capillaries hang in spaces of the mother’s blood; oxygen and glucose pass into the fetal blood and carbon dioxide and urea pass back; lists of what crosses each way', defs, b),
    lessons: ['lesson-gis-y11-pregnancy', 'lesson-t16-detail-human']};
}

/* ---------- insect- and wind-pollinated flowers ---------- */
function pollination() {
  const p = 't16-poll-';
  let b = H(170, 26, 'Insect-pollinated') + H(530, 26, 'Wind-pollinated');
  b += `<line x1="360" y1="16" x2="360" y2="256" stroke="#e3ece6" stroke-width="1.2"/>`;
  // insect flower (half flower)
  const cx = 150;
  b += `<path d="M${cx} 258V214" stroke="#4d8a3a" stroke-width="9" stroke-linecap="round"/>`;
  b += `<path d="M${cx - 18} 208C${cx - 70} 196 ${cx - 112} 150 ${cx - 112} 84C${cx - 86} 94 ${cx - 58} 124 ${cx - 38} 160C${cx - 30} 176 ${cx - 24} 192 ${cx - 18} 208Z" fill="url(#${p}pl)" stroke="#b84a7a" stroke-width="1.6"/><path d="M${cx + 18} 208C${cx + 70} 196 ${cx + 112} 150 ${cx + 112} 84C${cx + 86} 94 ${cx + 58} 124 ${cx + 38} 160C${cx + 30} 176 ${cx + 24} 192 ${cx + 18} 208Z" fill="url(#${p}pr)" stroke="#b84a7a" stroke-width="1.6"/>`;
  b += `<path d="M${cx - 26} 210Q${cx} 230 ${cx + 26} 210Q${cx + 20} 224 ${cx} 226Q${cx - 20} 224 ${cx - 26} 210Z" fill="#7fbf5e" stroke="#2f6b28" stroke-width="1.4"/><ellipse cx="${cx - 18}" cy="204" rx="6" ry="4" fill="#f6d55c" stroke="#c49a1c"/><ellipse cx="${cx + 18}" cy="204" rx="6" ry="4" fill="#f6d55c" stroke="#c49a1c"/>`;
  b += `<path d="M${cx - 16} 210C${cx - 26} 190 ${cx - 22} 168 ${cx - 8} 162H${cx + 8}C${cx + 22} 168 ${cx + 26} 190 ${cx + 16} 210Z" fill="url(#${p}ov)" stroke="#2f6b28" stroke-width="1.6"/><path d="M${cx} 164V104" stroke="#9ccd6e" stroke-width="5" stroke-linecap="round"/><ellipse cx="${cx}" cy="100" rx="11" ry="7" fill="#b6d84e" stroke="#6f8a1e" stroke-width="1.5"/>`;
  b += [[-34, 116], [34, 116]].map(([dx, y]) => `<path d="M${cx + dx * .4} 206C${cx + dx * .6} 170 ${cx + dx} 150 ${cx + dx} ${y + 14}" fill="none" stroke="#e7d58a" stroke-width="3" stroke-linecap="round"/><ellipse cx="${cx + dx}" cy="${y}" rx="6" ry="14" fill="url(#${p}an)" stroke="#b4791a" stroke-width="1.4"/>`).join('');
  // bee
  b += `<g transform="translate(${cx + 108} 66) rotate(-18)"><ellipse cx="-6" cy="-12" rx="11" ry="7" fill="#e8f2fa" stroke="#9cb6c6" stroke-width="1" opacity=".9"/><ellipse cx="0" cy="0" rx="17" ry="10" fill="#f3c33c" stroke="#6b4a10" stroke-width="1.4"/><path d="M-6 -9v18M4 -10v20" stroke="#3a2a10" stroke-width="3"/><circle cx="18" cy="-1" r="7" fill="#3a2a10"/></g>`;
  b += L(40, 60, 'middle', cx - 92, 104, 'petal') + L(214, 178, 'start', cx + 18, 204, 'nectary') + L(218, 128, 'start', cx + 37, 120, 'anther');
  b += L(54, 128, 'end', cx - 9, 100, 'stigma', {via: [70, 100]}) + N(54, 144, 'inside', 'end');
  // wind flower: grass spikelet
  const wx = 520;
  b += `<g transform="translate(0 26)">`;
  b += `<path d="M${wx} 232C${wx - 4} 210 ${wx} 160 ${wx + 4} 118" fill="none" stroke="#7a9a4a" stroke-width="5" stroke-linecap="round"/>`;
  b += `<path d="M${wx + 2} 130C${wx - 30} 116 ${wx - 30} 74 ${wx + 2} 56C${wx + 10} 80 ${wx + 10} 108 ${wx + 2} 130Z" fill="url(#${p}br)" stroke="#5f7a34" stroke-width="1.4"/><path d="M${wx + 4} 132C${wx + 34} 118 ${wx + 36} 80 ${wx + 10} 60C${wx + 2} 86 ${wx + 2} 110 ${wx + 4} 132Z" fill="url(#${p}br2)" stroke="#5f7a34" stroke-width="1.4"/>`;
  // feathery stigmas
  const feather = (x1, y1, x2, y2) => { let s = `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="#b9a7c9" stroke-width="2"/>`; for (let i = 1; i < 9; i++) { const t = i / 9, x = x1 + (x2 - x1) * t, y = y1 + (y2 - y1) * t, a = Math.atan2(y2 - y1, x2 - x1); s += `<path d="M${f(x)} ${f(y)}l${f(9 * Math.cos(a - 1.1))} ${f(9 * Math.sin(a - 1.1))}M${f(x)} ${f(y)}l${f(9 * Math.cos(a + 1.1))} ${f(9 * Math.sin(a + 1.1))}" stroke="#c9b6da" stroke-width="1.3"/>`; } return s; };
  b += feather(wx - 2, 64, wx - 56, 34) + feather(wx + 8, 64, wx + 62, 36);
  // dangling anthers on long filaments
  b += [[-44, 176], [0, 196], [44, 180]].map(([dx, y]) => `<path d="M${wx + 2} 110C${wx + dx * .4} 130 ${wx + dx} 140 ${wx + dx} ${y - 16}" fill="none" stroke="#d9cf9a" stroke-width="1.6"/><ellipse cx="${wx + dx}" cy="${y}" rx="5" ry="15" fill="url(#${p}wa)" stroke="#9a8a3a" stroke-width="1.2"/>`).join('');
  // pollen blowing away
  const r = rng(7);
  b += Array.from({length: 26}, () => `<circle cx="${f(wx + 60 + r() * 120)}" cy="${f(146 + r() * 60)}" r="1.6" fill="#d6c34a"/>`).join('');
  b += AQ(wx + 70, 222, wx + 120, 212, wx + 176, 226, '#9cb6c6', 1.8, 8) + AQ(wx + 70, 140, wx + 120, 128, wx + 176, 142, '#9cb6c6', 1.8, 8);
  b += L(596, 24, 'start', wx + 50, 40, 'stigma', {note: 'feathery, outside'}) + L(420, 90, 'end', wx - 14, 96, 'small, dull', {via: [440, 90]}) + N(420, 106, 'petals', 'end') + L(430, 200, 'end', wx - 44, 190, 'anther', {via: [460, 200]}) + N(430, 216, 'hangs outside', 'end');
  b += N(wx + 120, 112, 'pollen carried by wind', 'middle') + `</g>`;
  // comparison table
  const ty = 276, rows = [['petals', 'large, brightly coloured, scented', 'small and dull, or none'], ['nectar', 'made by nectaries', 'none'], ['anthers', 'inside the flower', 'hang outside on long filaments'], ['stigma', 'inside the flower, sticky', 'large, feathery, outside'], ['pollen', 'fewer, larger, sticky or spiky', 'lots, small, light and smooth']];
  b += card(16, ty, 688, 30 + rows.length * 26, '#f7fbf8', '#d9e8de', 12);
  rows.forEach(([a, c1, c2], i) => { const y = ty + 46 + i * 26; b += T(32, y, a, 'start', {size: 14, w: 700}) + T(130, y, c1, 'start', {size: 14, w: 400}) + T(420, y, c2, 'start', {size: 14, w: 400}); if (i) b += `<line x1="28" y1="${y - 18}" x2="692" y2="${y - 18}" stroke="#e3ece6"/>`; });
  b += T(130, ty + 22, 'insect', 'start', {size: 13, w: 700, fill: '#b84a7a'}) + T(420, ty + 22, 'wind', 'start', {size: 13, w: 700, fill: '#5f7a34'});
  // pollen grains drawn small
  b += `<g transform="translate(392 ${ty + 150})">${Array.from({length: 12}, (_, i) => { const a = i * Math.PI / 6; return `<path d="M${f(9 * Math.cos(a))} ${f(9 * Math.sin(a))}l${f(4 * Math.cos(a))} ${f(4 * Math.sin(a))}" stroke="#b4791a" stroke-width="1.5"/>`; }).join('')}<circle r="9" fill="#f6c94c" stroke="#b4791a" stroke-width="1.2"/></g><circle cx="654" cy="${ty + 150}" r="4" fill="#e8dc8a" stroke="#9a8a3a"/><circle cx="666" cy="${ty + 146}" r="4" fill="#e8dc8a" stroke="#9a8a3a"/><circle cx="662" cy="${ty + 158}" r="4" fill="#e8dc8a" stroke="#9a8a3a"/>`;
  const defs = lin(p + 'pl', '#f7a8c8', '#e0679a', false) + lin(p + 'pr', '#e0679a', '#f7a8c8', false) + rad(p + 'an', '#ffd76a', '#e59a1c') + rad(p + 'ov', '#bfe69f', '#6fb24e') + lin(p + 'br', '#c3d39a', '#8fa35a', false) + lin(p + 'br2', '#8fa35a', '#c3d39a', false) + rad(p + 'wa', '#f3ecb4', '#c9b65a');
  return {title: 'Insect- and wind-pollinated flowers',
    caption: 'Pollination is the transfer of pollen from an anther to a stigma. Insect-pollinated flowers have large, bright, scented petals and nectar, with the anthers and stigma inside the flower. Wind-pollinated flowers have small dull petals or none, anthers hanging outside on long filaments, feathery stigmas to catch pollen, and lots of small, light, smooth pollen.',
    svg: svg(442, 'A half-flower visited by a bee, with petals, nectaries, anthers and stigma inside, beside a grass flower with feathery stigmas and anthers hanging outside, releasing pollen into the wind; and a table comparing the two', defs, b),
    lessons: ['lesson-gis-y10-pollination', 'lesson-t16-detail-flower', 'lesson-gis-y10-plant-reproduction'], replaces: ['wind-flower']};
}

/* ---------- fertilisation in a flower (Extended) ---------- */
function pollenTube() {
  const p = 't16-tube-';
  const cx = 230;
  let b = '';
  // carpel in section: stigma, style, ovary with one large ovule
  b += `<path d="M${cx - 90} 380C${cx - 130} 330 ${cx - 120} 250 ${cx - 40} 230C${cx - 22} 226 ${cx - 16} 190 ${cx - 14} 120H${cx + 14}C${cx + 16} 190 ${cx + 22} 226 ${cx + 40} 230C${cx + 120} 250 ${cx + 130} 330 ${cx + 90} 380Z" fill="url(#${p}ca)" stroke="#2f6b28" stroke-width="2"/>`;
  b += `<path d="M${cx - 70} 368C${cx - 100} 330 ${cx - 92} 268 ${cx - 34} 254H${cx + 34}C${cx + 92} 268 ${cx + 100} 330 ${cx + 70} 368Z" fill="#eef8e4" stroke="#7fbf5e" stroke-width="1.4"/>`;
  b += `<path d="M${cx - 44} 108C${cx - 52} 80 ${cx - 20} 70 ${cx} 86C${cx + 20} 70 ${cx + 52} 80 ${cx + 44} 108C${cx + 30} 124 ${cx - 30} 124 ${cx - 44} 108Z" fill="#b6d84e" stroke="#6f8a1e" stroke-width="1.8"/>`;
  // ovule: integument with micropyle at the top left, female nucleus inside
  b += `<path d="M${cx + 64} 316C${cx + 64} 270 ${cx - 6} 262 ${cx - 30} 286" fill="none" stroke="#b9a35c" stroke-width="7" stroke-linecap="round"/><path d="M${cx - 44} 300C${cx - 64} 340 ${cx + 2} 380 ${cx + 44} 354C${cx + 64} 342 ${cx + 66} 328 ${cx + 64} 316" fill="none" stroke="#b9a35c" stroke-width="7" stroke-linecap="round"/>`;
  b += `<ellipse cx="${cx + 10}" cy="318" rx="44" ry="34" fill="url(#${p}ov)" stroke="#c9b56a" stroke-width="1.2"/><path d="M${cx + 10} 352V372" stroke="#7fbf5e" stroke-width="5"/>`;
  b += `<circle cx="${cx - 10}" cy="306" r="10" fill="url(#${p}fn)" stroke="#7a5bb0" stroke-width="1.6"/>`;
  // pollen grains on the stigma, one with a tube
  b += [[cx - 28, 86], [cx + 30, 88], [cx + 8, 80]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="url(#${p}po)" stroke="#b4791a" stroke-width="1.4"/>`).join('');
  b += `<path d="M${cx - 26} 94C${cx - 10} 130 ${cx - 4} 180 ${cx - 2} 230C${cx} 256 ${cx - 30} 262 ${cx - 36} 292" fill="none" stroke="#e7a43c" stroke-width="5" stroke-linecap="round"/><path d="M${cx - 26} 94C${cx - 10} 130 ${cx - 4} 180 ${cx - 2} 230C${cx} 256 ${cx - 30} 262 ${cx - 36} 292" fill="none" stroke="#ffe2a0" stroke-width="2" stroke-linecap="round"/>`;
  b += `<circle cx="${cx - 34}" cy="286" r="5.5" fill="#c0392b" stroke="#7d1f16" stroke-width="1.2"/>`;
  // labels left and right
  b += L(100, 70, 'end', cx - 34, 84, 'pollen grain') + L(400, 74, 'start', cx + 40, 98, 'stigma') + L(400, 150, 'start', cx + 12, 160, 'style') + L(140, 168, 'end', cx - 8, 170, 'pollen tube', {note: 'grows down the style'});
  b += L(100, 252, 'end', cx - 36, 286, 'male nucleus', {via: [112, 252]}) + L(100, 330, 'end', cx - 40, 294, 'micropyle', {via: [118, 330]}) + L(400, 240, 'start', cx + 92, 262, 'ovary', {via: [380, 240]});
  b += L(400, 300, 'start', cx + 50, 330, 'ovule') + L(400, 356, 'start', cx - 4, 310, 'female nucleus', {via: [330, 356]}) + N(400, 372, 'in the ovule', 'start');
  // steps
  const x0 = 520;
  b += card(x0, 24, 184, 382, '#f7fbf8', '#d9e8de', 14);
  const steps = [['1', 'Pollen lands on', 'the stigma'], ['2', 'A pollen tube grows', 'down the style'], ['3', 'It enters the ovule', 'by the micropyle'], ['4', 'The male nucleus', 'fuses with the', 'female nucleus']];
  let y = 56;
  steps.forEach(([n, ...ls]) => { b += `<circle cx="${x0 + 22}" cy="${y - 5}" r="11" fill="${ACC}"/>` + T(x0 + 22, y, n, 'middle', {size: 13, w: 700, fill: '#fff'}) + ls.map((s, i) => T(x0 + 42, y + i * 19, s, 'start', {size: 14, w: i ? 400 : 600})).join(''); y += ls.length * 19 + 22; });
  b += T(x0 + 92, y + 6, 'fertilisation', 'middle', {w: 700, fill: ACC}) + N(x0 + 92, y + 30, 'the zygote grows into an', 'middle') + N(x0 + 92, y + 48, 'embryo; the ovule', 'middle') + N(x0 + 92, y + 66, 'becomes a seed', 'middle');
  const defs = lin(p + 'ca', '#bfe69f', '#7fbf5e') + rad(p + 'ov', '#fffbe6', '#f2e3a6') + rad(p + 'fn', '#ece2f8', '#b49ad9') + rad(p + 'po', '#ffe08a', '#e7a42a');
  return {title: 'Fertilisation in a flower (Extended)',
    caption: 'After pollination, a pollen tube grows from the pollen grain down through the style to the ovary. It enters the ovule through the micropyle, and the male nucleus fuses with the female nucleus in the ovule. This fusion is fertilisation; the ovule then develops into a seed.',
    svg: svg(420, 'A carpel cut in half: a pollen tube grows from a pollen grain on the stigma, down the style, into the ovule through the micropyle, carrying the male nucleus to the female nucleus; four numbered steps beside it', defs, b),
    lessons: ['lesson-t16-detail-flower-fertilisation', 'lesson-gis-y10-pollination']};
}

/* ---------- conditions for germination ---------- */
function germination() {
  const p = 't16-germ-';
  let b = '';
  const tube = (x, opts) => {
    let s = '';
    if (opts.fridge) s += `<rect x="${x - 58}" y="62" width="116" height="236" rx="12" fill="#e6f2fb" stroke="#9cc3e0" stroke-width="1.6"/>` + N(x, 82, 'fridge, 4 °C', 'middle', {fill: '#3f6fb0', w: 600});
    s += `<path d="M${x - 24} 96V262A24 24 0 0 0 ${x + 24} 262V96" fill="url(#${p}gl)" stroke="#8ea6b4" stroke-width="2"/>`;
    if (opts.water) s += `<path d="M${x - 22} 200V262A22 22 0 0 0 ${x + 22} 262V200Z" fill="#cfe6f8" opacity=".9"/><path d="M${x - 22} 190H${x + 22}V200H${x - 22}Z" fill="#f2d98a"/>`;
    else s += `<path d="M${x - 22} 236V262A22 22 0 0 0 ${x + 22} 262V236Z" fill="${opts.dry ? '#f4f1ea' : '#e4f1f8'}" stroke="#c9c2b2" stroke-width="1"/>` + (opts.dry ? '' : `<path d="M${x - 18} 246h36M${x - 16} 256h32" stroke="#9cc3e0" stroke-width="1.4"/>`);
    // seeds
    const sy = opts.water ? 244 : 230;
    s += [-11, 0, 11].map(dx => `<ellipse cx="${x + dx}" cy="${sy}" rx="5.5" ry="4" fill="#b9874a" stroke="#7a5428" stroke-width="1"/>`).join('');
    if (opts.grow) s += [-11, 0, 11].map((dx, i) => `<path d="M${x + dx} ${sy - 3}C${x + dx - 2} ${sy - 30} ${x + dx + 4} ${sy - 50} ${x + dx} ${sy - 70 + i * 8}" fill="none" stroke="#5aa042" stroke-width="2.2" stroke-linecap="round"/><path d="M${x + dx} ${sy - 70 + i * 8}q-9 -4 -12 -11q9 0 12 8q3 -8 12 -8q-3 7 -12 11" fill="#7fc65e" stroke="#3f7f2e" stroke-width="1"/>`).join('');
    s += `<rect x="${x - 28}" y="88" width="56" height="12" rx="4" fill="#d8dee2" stroke="#8ea6b4" stroke-width="1.4"/>`;
    return s;
  };
  const xs = [100, 270, 440, 610];
  b += tube(xs[0], {grow: true}) + tube(xs[1], {dry: true}) + tube(xs[2], {water: true}) + tube(xs[3], {fridge: true});
  b += H(xs[0], 34, 'Tube 1: control') + H(xs[1], 34, 'Tube 2') + H(xs[2], 34, 'Tube 3') + H(xs[3], 34, 'Tube 4');
  b += N(xs[0], 52, 'moist cotton wool, air, 20 °C', 'middle') + N(xs[1], 52, 'dry cotton wool', 'middle') + N(xs[2], 52, 'boiled water, oil layer', 'middle') + N(xs[3], 52, 'moist cotton wool', 'middle');
  b += L(xs[2] + 92, 178, 'start', xs[2] + 20, 195, 'oil') + N(xs[2] + 92, 194, 'stops O₂', 'start') + N(xs[2] + 92, 210, 'dissolving', 'start');
  const res = [['germinate', ACC, 'water, oxygen, warmth'], ['no germination', '#b0412e', 'no water'], ['no germination', '#b0412e', 'no oxygen'], ['no germination', '#b0412e', 'too cold']];
  res.forEach(([r, c, why], i) => { b += T(xs[i], 316, r, 'middle', {w: 700, fill: c, size: 14.5}) + N(xs[i], 334, why, 'middle'); });
  b += card(16, 354, 688, 104, '#f4faf5', '#cfe5d6', 12) + T(32, 380, 'Seeds need water, oxygen and a suitable temperature.', 'start', {w: 600});
  b += [['water', 'activates enzymes; the seed swells'], ['oxygen', 'for aerobic respiration'], ['warmth', 'enzymes work faster']].map(([a, c], i) => T(32 + i * 228, 406, a, 'start', {size: 14, w: 700, fill: ACC}) + N(32 + i * 228, 424, c)).join('');
  b += N(32, 448, 'Change one condition per tube and keep everything else the same. Light is not needed.', 'start', {fill: INK});
  const defs = lin(p + 'gl', '#f7fbfd', '#e6eff4', false);
  return {title: 'What seeds need to germinate',
    caption: 'Seeds need water, oxygen and a suitable temperature to germinate. In this investigation each tube has the same number of seeds; one condition is removed from each of tubes 2 to 4, and only the control germinates.',
    svg: svg(470, 'Four test tubes of seeds: the control on moist cotton wool germinates; seeds on dry cotton wool, in boiled water under oil, and in a fridge at 4 °C do not', defs, b),
    lessons: ['lesson-gis-y10-germination', 'lesson-t16-detail-flower']};
}

/* ---------- sperm and egg cells ---------- */
function gametes() {
  const p = 't16-gam-';
  let b = H(200, 30, 'Sperm cell') + H(540, 30, 'Egg cell');
  // sperm, large, horizontal
  const sy = 150;
  b += `<path d="M196 ${sy}C232 ${sy - 24} 262 ${sy + 24} 298 ${sy}S364 ${sy - 24} 400 ${sy - 4}" fill="none" stroke="#7a9ab8" stroke-width="5" stroke-linecap="round"/>`;
  b += `<path d="M150 ${sy - 9}H200Q206 ${sy} 200 ${sy + 9}H150Z" fill="url(#${p}mid)" stroke="#6f7a82" stroke-width="1.4"/>`;
  b += [156, 168, 180, 192].map(x => `<ellipse cx="${x}" cy="${sy}" rx="5.4" ry="7" fill="#f0b07c" stroke="#b5652e" stroke-width="1"/>`).join('');
  b += `<ellipse cx="104" cy="${sy}" rx="50" ry="25" fill="url(#${p}hd)" stroke="#5a7fa8" stroke-width="1.8"/>`;
  b += `<path d="M78 ${sy - 21}C62 ${sy - 18} 54 ${sy - 10} 54 ${sy}C54 ${sy + 10} 62 ${sy + 18} 78 ${sy + 21}C70 ${sy + 8} 70 ${sy - 8} 78 ${sy - 21}Z" fill="#cbb8ee" stroke="#7a5bb0" stroke-width="1.4"/>`;
  b += `<ellipse cx="112" cy="${sy}" rx="26" ry="15" fill="url(#${p}nu)" stroke="#7a5bb0" stroke-width="1.6"/>`;
  b += L(60, 88, 'middle', 66, sy - 10, 'acrosome', {note: ''}) + N(60, 106, 'enzymes digest', 'middle') + N(60, 120, 'the jelly coat', 'middle');
  b += L(130, 230, 'middle', 112, sy + 6, 'haploid nucleus') + L(196, 88, 'start', 182, sy - 6, 'mitochondria', {note: 'energy for swimming'});
  b += L(330, 220, 'middle', 340, sy - 14, 'flagellum', {note: 'tail to swim'});
  b += N(200, 282, 'tiny, made in huge numbers', 'middle', {fill: INK, w: 600}) + N(200, 300, 'swims to the egg', 'middle');
  b += `<line x1="410" y1="20" x2="410" y2="400" stroke="#e3ece6" stroke-width="1.2"/>`;
  // egg cell
  const ex = 560, ey = 184;
  b += `<circle cx="${ex}" cy="${ey}" r="118" fill="url(#${p}jc)" stroke="#d9c58a" stroke-width="1.6"/>`;
  b += `<circle cx="${ex}" cy="${ey}" r="96" fill="url(#${p}cy)" stroke="#c99a5a" stroke-width="2"/>`;
  const r = rng(3);
  b += Array.from({length: 44}, () => { const a = r() * 6.283, d = 30 + r() * 58; return `<circle cx="${f(ex + Math.cos(a) * d)}" cy="${f(ey + Math.sin(a) * d)}" r="${f(2 + r() * 2.2)}" fill="#e8c47a" opacity=".85"/>`; }).join('');
  b += `<circle cx="${ex - 6}" cy="${ey - 4}" r="26" fill="url(#${p}nu)" stroke="#7a5bb0" stroke-width="1.8"/>`;
  b += L(706, 34, 'end', ex + 82, ey - 80, 'jelly coat', {note: 'changes after fertilisation'});
  b += L(480, 334, 'middle', ex - 6, ey + 10, 'haploid nucleus') + L(700, 324, 'end', ex + 58, ey + 46, 'cytoplasm', {note: 'energy stores for', via: [690, 306]}) + N(700, 356, 'the early embryo', 'end');
  b += L(452, 64, 'start', ex - 66, ey - 66, 'cell membrane');
  b += N(ex, 392, 'much larger; cannot move by itself', 'middle', {fill: INK, w: 600});
  b += pill(200, 362, 'not to scale', 140);
  const defs = rad(p + 'hd', '#e6eefa', '#b9cde6') + lin(p + 'mid', '#dfe5ea', '#b9c3cb') + rad(p + 'nu', '#ece2f8', '#b49ad9', .4, .35, .8) + rad(p + 'jc', '#fffdf3', '#f5ecc8', .5, .5, .55) + rad(p + 'cy', '#fff8ea', '#f6dfb2', .4, .35, .8);
  return {title: 'Sperm and egg cells',
    caption: 'A sperm cell has a flagellum to swim, many mitochondria to release energy for swimming, and an acrosome with enzymes that digest the egg’s jelly coat. An egg cell is much larger and cannot move by itself; its cytoplasm holds energy stores for the early embryo, and its jelly coat changes after fertilisation so no more sperm can enter. Both have a haploid nucleus.',
    svg: svg(406, 'A sperm cell with acrosome, haploid nucleus, mitochondria in the middle piece and a flagellum, beside a much larger egg cell with jelly coat, cell membrane, cytoplasm with energy stores and a haploid nucleus', defs, b),
    lessons: ['lesson-gis-y11-reproductive-systems', 'lesson-t16-detail-human', 'lesson-t16']};
}

export const ART = {
  't16-cycle': cycle(),
  't16-cycle-hormones': control(),
  't16-fetus': fetus(),
  't16-placenta': placenta(),
  't16-pollination': pollination(),
  't16-pollen-tube': pollenTube(),
  't16-germination': germination(),
  't16-gametes': gametes(),
};
