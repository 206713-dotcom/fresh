// Fresh Biology · drawn diagrams for topic 1, Characteristics and classification of living organisms.
import {T, N, H, L, A, pill, rad, lin, svg, f, nucG, mitoG, chlG, orgDefs, INK, LEAD, NOTE, ACC} from './kit.js?v=2';

/* ---------- organisms, drawn in local coordinates about (0, 0) ---------- */
const g = (x, y, s, body, flip = false) => `<g transform="translate(${f(x)} ${f(y)}) scale(${flip ? -s : s} ${s})">${body}</g>`;
const mirror = s => s + `<g transform="scale(-1 1)">${s}</g>`;
const legs = (list, c, w) => list.map(pts => `<path d="M${pts.map(q => q.join(' ')).join('L')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
const animalDefs = p => rad(p + 'red', '#ff8a6a', '#c8261b') + rad(p + 'blk', '#555', '#151515') + rad(p + 'ant', '#9a6a48', '#3e2414')
  + rad(p + 'spi', '#8a7864', '#2e251c') + rad(p + 'crab', '#f6a77a', '#c2502a') + rad(p + 'cent', '#d39a58', '#7a4a1e')
  + lin(p + 'fish', '#6f8ca4', '#f1e6e8', true, '#c3ced8') + rad(p + 'frog', '#a6d77a', '#4c8f2e') + rad(p + 'liz', '#c7b27a', '#7a6a36')
  + rad(p + 'bird', '#d6dde6', '#8592a3') + rad(p + 'neck', '#7fc5a4', '#7a5aa6') + rad(p + 'mouse', '#cbb9a6', '#8a7562');

const ladybird = p => legs([[[-10, -10], [-24, -16], [-30, -25]], [[-12, 2], [-26, 2], [-33, 10]], [[-10, 12], [-22, 22], [-26, 32]]].flatMap(l => [l, l.map(([x, y]) => [-x, y])]), '#1b1b1b', 2.2)
  + mirror(`<path d="M-3 -29Q-7 -37 -12 -41" fill="none" stroke="#1b1b1b" stroke-width="1.6" stroke-linecap="round"/><circle cx="-12" cy="-41" r="1.8" fill="#1b1b1b"/>`)
  + `<ellipse cx="0" cy="-25" rx="8" ry="6" fill="url(#${p}blk)"/><ellipse cx="0" cy="-16" rx="14" ry="7.5" fill="url(#${p}blk)"/><ellipse cx="-8" cy="-17" rx="4" ry="3" fill="#f4f1ea"/><ellipse cx="8" cy="-17" rx="4" ry="3" fill="#f4f1ea"/>`
  + `<circle cx="0" cy="6" r="22" fill="url(#${p}red)" stroke="#8e1a12" stroke-width="1.4"/><path d="M0 -15V28" stroke="#5a1009" stroke-width="1.4"/>`
  + [[-11, -2, 4.2], [11, -2, 4.2], [-9, 15, 3.6], [9, 15, 3.6], [-17, 8, 2.6], [17, 8, 2.6]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#1b1b1b"/>`).join('')
  + `<ellipse cx="-8" cy="-5" rx="6" ry="3" fill="#fff" opacity=".3" transform="rotate(-30 -8 -5)"/>`;

const spider = p => legs([[[-6, -16], [-24, -34], [-30, -52]], [[-8, -12], [-30, -22], [-46, -28]], [[-8, -7], [-30, -2], [-46, 8]], [[-6, -3], [-24, 12], [-32, 32]]].flatMap(l => [l, l.map(([x, y]) => [-x, y])]), '#3a2e22', 2.6)
  + `<ellipse cx="0" cy="18" rx="15" ry="19" fill="url(#${p}spi)" stroke="#231a12" stroke-width="1.2"/><path d="M0 4V30M-7 12Q0 16 7 12M-8 22Q0 26 8 22" fill="none" stroke="#c9b494" stroke-width="1.2" opacity=".7"/>`
  + `<ellipse cx="0" cy="-10" rx="10" ry="12" fill="url(#${p}spi)" stroke="#231a12" stroke-width="1.2"/>`
  + [[-3, -19], [3, -19], [-6, -16], [6, -16]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.4" fill="#0d0905"/>`).join('');

const ant = p => legs([[[-4, -14], [-16, -22], [-24, -36]], [[-5, -10], [-20, -8], [-31, -1]], [[-4, -6], [-16, 4], [-24, 22]]].flatMap(l => [l, l.map(([x, y]) => [-x, y])]), '#3e2414', 2)
  + mirror(`<path d="M-3 -31L-9 -41L-19 -45" fill="none" stroke="#3e2414" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>`)
  + `<ellipse cx="0" cy="18" rx="11" ry="14" fill="url(#${p}ant)" stroke="#2a170b" stroke-width="1.1"/><path d="M-9 14H9M-10 21H10" stroke="#2a170b" stroke-width=".9" opacity=".6"/><circle cx="0" cy="2" r="2.6" fill="#4e2e1a"/>`
  + `<ellipse cx="0" cy="-10" rx="6" ry="9" fill="url(#${p}ant)" stroke="#2a170b" stroke-width="1.1"/><ellipse cx="0" cy="-27" rx="8" ry="7" fill="url(#${p}ant)" stroke="#2a170b" stroke-width="1.1"/>`
  + `<circle cx="-5" cy="-28" r="1.6" fill="#120804"/><circle cx="5" cy="-28" r="1.6" fill="#120804"/>`;

const crab = p => legs([0, 1, 2, 3].map(i => [[-24, -3 + i * 6], [-42, -10 + i * 9], [-50, 4 + i * 10]]).flatMap(l => [l, l.map(([x, y]) => [-x, y])]), '#b4471f', 3)
  + mirror(`<path d="M-18 -12L-30 -26" stroke="#b4471f" stroke-width="5" stroke-linecap="round"/><path d="M-30 -26C-44 -30 -46 -46 -36 -50C-34 -42 -30 -40 -24 -40C-24 -34 -26 -30 -30 -26Z" fill="url(#${p}crab)" stroke="#8e3414" stroke-width="1.3"/>`
    + `<path d="M-6 -18L-8 -26" stroke="#8e3414" stroke-width="1.6"/><circle cx="-8" cy="-27" r="2.4" fill="#1b1b1b"/><path d="M-3 -18L-4 -28M-4 -18L-12 -34" fill="none" stroke="#8e3414" stroke-width="1" stroke-linecap="round"/>`)
  + `<path d="M-30 0C-30 -14 -16 -20 0 -20C16 -20 30 -14 30 0C30 12 16 18 0 18C-16 18 -30 12 -30 0Z" fill="url(#${p}crab)" stroke="#8e3414" stroke-width="1.5"/><path d="M-14 -6Q0 2 14 -6" fill="none" stroke="#8e3414" stroke-width="1" opacity=".5"/>`;

const centipede = p => {
  let s = '', segs = [];
  for (let i = 0; i < 11; i++) segs.push([-38 + i * 8.6, 3 * Math.sin(i * .7)]);
  s += legs(segs.flatMap(([x, y], i) => [[[x, y - 4], [x + 3, y - 13], [x + 6, y - 15]], [[x, y + 4], [x + 3, y + 13], [x + 6, y + 15]]]), '#7a4a1e', 1.5);
  s += `<path d="M-46 -2Q-56 -10 -62 -20M-46 2Q-56 10 -62 20" fill="none" stroke="#7a4a1e" stroke-width="1.4" stroke-linecap="round"/>`;
  s += segs.slice().reverse().map(([x, y]) => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="5.4" ry="6" fill="url(#${p}cent)" stroke="#5e3612" stroke-width="1"/>`).join('');
  s += `<ellipse cx="-45" cy="0" rx="6" ry="5.5" fill="url(#${p}cent)" stroke="#5e3612" stroke-width="1"/>`;
  return s;
};

const fish = p => `<path d="M34 0L54 -16Q47 0 54 16Z" fill="url(#${p}fish)" stroke="#55708a" stroke-width="1.3"/><path d="M-6 -19Q6 -34 20 -14Z" fill="#8ea6ba" stroke="#55708a" stroke-width="1.2"/><path d="M4 16Q12 26 20 13Z" fill="#8ea6ba" stroke="#55708a" stroke-width="1.1"/>`
  + `<path d="M-48 0C-40 -16 -10 -22 14 -16C26 -13 33 -6 37 -2L37 2C33 6 26 13 14 16C-10 22 -40 16 -48 0Z" fill="url(#${p}fish)" stroke="#55708a" stroke-width="1.5"/>`
  + [-8, 0, 8].map(y => [-18, -11, -4, 3, 10, 17, 24].filter(x => Math.abs(y) < 12 - Math.abs(x) / 5).map(x => `<path d="M${x} ${y - 3}q4 3 0 6" fill="none" stroke="#7e93a8" stroke-width=".9"/>`).join('')).join('')
  + `<path d="M-30 -12Q-23 0 -30 12" fill="none" stroke="#55708a" stroke-width="1.6"/><path d="M-22 4Q-14 13 -9 6Z" fill="#8ea6ba" stroke="#55708a" stroke-width="1"/><circle cx="-38" cy="-4" r="3" fill="#1b2430"/><circle cx="-38.8" cy="-4.8" r="1" fill="#fff"/><path d="M-47 2l5 1" stroke="#55708a" stroke-width="1.2"/>`;

const frog = p => `<path d="M-20 10L-26 24L-36 26M-26 24L-30 28M-26 24L-22 28" fill="none" stroke="#3f7a26" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`
  + `<path d="M-38 -6C-36 -20 -20 -26 -4 -22C14 -18 32 -8 38 8C40 18 30 24 18 24L-14 24C-28 22 -40 10 -38 -6Z" fill="url(#${p}frog)" stroke="#3f7a26" stroke-width="1.5"/>`
  + `<path d="M8 8C22 -8 44 4 38 20C34 28 16 26 8 8Z" fill="url(#${p}frog)" stroke="#3f7a26" stroke-width="1.4"/><path d="M20 24L2 27L-10 25M2 27L-8 30" fill="none" stroke="#3f7a26" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`
  + `<circle cx="-24" cy="-21" r="7.5" fill="url(#${p}frog)" stroke="#3f7a26" stroke-width="1.4"/><circle cx="-24.5" cy="-22" r="4.2" fill="#2a1a0a"/><circle cx="-26" cy="-23.5" r="1.3" fill="#fff"/>`
  + `<path d="M-38 -1Q-28 5 -14 1" fill="none" stroke="#3f7a26" stroke-width="1.3"/>`
  + [[-6, -12, 4, 2.5], [8, -8, 3, 2], [18, 2, 3.5, 2.2], [26, 12, 3, 2]].map(([x, y, a, b]) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="#3f7a26" opacity=".45"/>`).join('')
  + [[-14, -16], [4, -16], [-30, 8]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="3.5" ry="1.4" fill="#fff" opacity=".7"/>`).join('');

const lizard = p => legs([[[-22, 4], [-26, 14], [-34, 17]], [[-20, -4], [-24, -14], [-30, -18]], [[12, 5], [18, 15], [12, 20]], [[14, -3], [20, -13], [14, -18]]], '#6e5e2c', 3)
  + `<path d="M-52 0C-48 -7 -38 -8 -30 -6C-12 -9 8 -8 20 -4C32 -1 46 0 62 2C46 4 32 6 20 7C8 9 -12 9 -30 7C-38 8 -48 7 -52 0Z" fill="url(#${p}liz)" stroke="#6e5e2c" stroke-width="1.4"/>`
  + [-4, 0, 4].map(y => [-24, -17, -10, -3, 4, 11, 18, 25].map(x => `<circle cx="${x + (y ? 3 : 0)}" cy="${y}" r="1.2" fill="#6e5e2c" opacity=".6"/>`).join('')).join('')
  + `<circle cx="-42" cy="-2" r="1.8" fill="#1b1b1b"/><path d="M-52 1l6 0" stroke="#6e5e2c" stroke-width="1"/>`;

const bird = p => `<path d="M2 14L0 28M-3 28h7M10 14L11 28M8 28h7" stroke="#c76a6a" stroke-width="1.8" stroke-linecap="round"/><path d="M22 -2L50 1L48 10L20 8Z" fill="#6f7c8e" stroke="#4d596b" stroke-width="1.2"/>`
  + `<path d="M-20 -6C-12 -22 18 -20 30 -4C34 4 24 14 4 16C-14 16 -24 8 -20 -6Z" fill="url(#${p}bird)" stroke="#4d596b" stroke-width="1.4"/>`
  + `<path d="M-20 -4C-26 -14 -27 -24 -23 -29C-17 -36 -7 -33 -9 -24C-10 -16 -6 -10 0 -8Z" fill="url(#${p}bird)" stroke="#4d596b" stroke-width="1.4"/><ellipse cx="-14" cy="-14" rx="6" ry="7" fill="url(#${p}neck)" opacity=".8"/>`
  + `<path d="M-25 -29L-34 -26L-25 -24Z" fill="#e2b07a" stroke="#a07040" stroke-width="1"/><circle cx="-19" cy="-29" r="2" fill="#c0461e"/><circle cx="-19" cy="-29" r=".9" fill="#111"/>`
  + `<path d="M-4 -8C8 -16 26 -10 34 0C22 3 6 4 -4 -8Z" fill="#a4b0bf" stroke="#4d596b" stroke-width="1.2"/><path d="M8 -6L20 2M16 -8L28 0M2 -4L12 3" stroke="#4d596b" stroke-width="1" opacity=".7"/><path d="M10 -9L14 -3M18 -10L22 -4" stroke="#3a3a3a" stroke-width="2" stroke-linecap="round" opacity=".6"/>`;

const mouse = p => `<path d="M28 8C44 12 48 26 62 22" fill="none" stroke="#b08a7a" stroke-width="2.4" stroke-linecap="round"/><path d="M-12 15L-14 21M14 15L16 21" stroke="#b08a7a" stroke-width="2.4" stroke-linecap="round"/>`
  + `<path d="M-24 -2C-20 -20 10 -24 26 -12C36 -4 34 12 22 16L-12 16C-24 14 -30 8 -24 -2Z" fill="url(#${p}mouse)" stroke="#6e5a48" stroke-width="1.4"/>`
  + `<path d="M-22 -4C-32 -8 -42 -2 -48 4C-44 8 -34 12 -22 12Z" fill="url(#${p}mouse)" stroke="#6e5a48" stroke-width="1.4"/>`
  + `<circle cx="-26" cy="-11" r="9" fill="url(#${p}mouse)" stroke="#6e5a48" stroke-width="1.4"/><circle cx="-26" cy="-11" r="5.5" fill="#e8b4b0"/>`
  + `<circle cx="-36" cy="0" r="2" fill="#1b1b1b"/><circle cx="-48" cy="4" r="1.8" fill="#d77b84"/><path d="M-44 5L-58 0M-44 6L-58 7M-44 7L-56 12" stroke="#6e5a48" stroke-width=".8"/>`
  + [[-6, -14], [2, -16], [10, -14], [-2, -6], [8, -6], [16, -4], [4, 4], [14, 6]].map(([x, y]) => `<path d="M${x} ${y}l4 2" stroke="#6e5a48" stroke-width=".9" opacity=".6"/>`).join('');

const ART = {};

/* ---------- a branching dichotomous key ---------- */
ART['t01-key'] = (() => {
  const p = 't01-key-';
  const branch = (px, py, cx, cy, ym, s) => `<path d="M${px} ${py + 17}V${ym}H${cx}V${cy}" fill="none" stroke="${LEAD}" stroke-width="1.6"/>` + T((px + cx) / 2, ym - 7, s, 'middle', {size: 13, w: 600, fill: ACC});
  let b = '';
  b += branch(360, 40, 150, 123, 86, 'no') + branch(360, 40, 500, 123, 86, 'yes');
  b += branch(150, 140, 80, 284, 196, '8 legs') + branch(150, 140, 220, 284, 196, '6 legs');
  b += branch(500, 140, 390, 284, 190, 'yes') + branch(500, 140, 600, 214, 190, 'no');
  b += branch(600, 231, 520, 284, 262, 'yes') + branch(600, 231, 660, 284, 262, 'no');
  b += pill(360, 40, 'Has a backbone?', 160) + pill(150, 140, 'How many legs?', 150) + pill(500, 140, 'Has feathers?', 136) + pill(600, 231, 'Has fins?', 104);
  b += g(80, 340, .82, spider(p)) + g(220, 342, 1.05, ladybird(p)) + g(390, 342, 1.2, bird(p)) + g(520, 340, 1.05, fish(p)) + g(660, 342, 1.15, frog(p));
  [[80, 'spider', 'arachnid'], [220, 'ladybird', 'insect'], [390, 'pigeon', 'bird'], [520, 'salmon', 'fish'], [660, 'frog', 'amphibian']].forEach(([x, n, gr]) => { b += T(x, 404, n, 'middle', {w: 600}) + N(x, 421, gr, 'middle'); });
  b += N(20, 40, 'Each fork:', 'start') + N(20, 56, 'two choices about', 'start') + N(20, 72, 'one visible feature', 'start');
  return {title: 'Using a dichotomous key', svg: svg(432, 'A branching key: has a backbone? No, then how many legs: 8 legs is a spider, 6 legs a ladybird. Yes, then has feathers? Yes is a pigeon; no, then has fins? Yes is a salmon, no is a frog', animalDefs(p), b),
    caption: 'Start at the top and follow one branch at each fork until you reach a name. Each fork offers two contrasting statements about one feature you can see, such as legs, feathers or fins. The same key can be written as numbered pairs of statements: 1a backbone absent, go to 2; 1b backbone present, go to 3.',
    lessons: ['lesson-t01-batch-keys', 'lesson-t01-detail-classification', 'lesson-gis-y10-classification-animals', 'lesson-t01']};
})();

/* ---------- the five kingdoms and a virus ---------- */
ART['t01-kingdoms'] = (() => {
  const p = 't01-kin-';
  const tile = (i, name, draw, labels, note) => {
    const x = 4 + (i % 3) * 240, y = 10 + Math.floor(i / 3) * 206;
    return `<rect x="${x}" y="${y}" width="232" height="196" rx="14" fill="${i === 5 ? '#f6f3fa' : '#f4f9f5'}" stroke="${i === 5 ? '#cfc2e2' : '#d6e7db'}" stroke-width="1.2"${i === 5 ? ' stroke-dasharray="6 4"' : ''}/>`
      + H(x + 116, y + 26, name) + draw(x + 62, y + 104) + labels(x, y) + N(x + 116, y + 182, note, 'middle');
  };
  const lab = (x, y, px, py, s, o) => L(x + 128, y, 'start', px, py, s, {size: 14, ...o});
  let b = '';
  b += tile(0, 'Animals', (cx, cy) => `<path d="M${cx - 44} ${cy - 20}C${cx - 36} ${cy - 50} ${cx + 20} ${cy - 54} ${cx + 40} ${cy - 30}C${cx + 56} ${cy - 8} ${cx + 44} ${cy + 36} ${cx + 10} ${cy + 46}C${cx - 24} ${cy + 54} ${cx - 54} ${cy + 22} ${cx - 44} ${cy - 20}Z" fill="url(#${p}cyto)" stroke="#c27b70" stroke-width="2"/>` + nucG(cx - 4, cy, 16, 14, p) + mitoG(cx + 26, cy - 24, 11, 5.5, 30, p) + mitoG(cx - 28, cy + 22, 11, 5.5, -30, p),
    (x, y) => lab(x, y + 76, x + 58, y + 104, 'nucleus') + lab(x, y + 124, x + 106, y + 120, 'membrane', {note: 'no cell wall'}), 'many cells; feed on organic food');
  b += tile(1, 'Plants', (cx, cy) => `<rect x="${cx - 38}" y="${cy - 52}" width="76" height="100" rx="7" fill="#c8e2ab" stroke="#4f8a34" stroke-width="2.4"/><rect x="${cx - 32}" y="${cy - 46}" width="64" height="88" rx="4" fill="#eef7e2" stroke="#7fae5f" stroke-width="1.2"/><rect x="${cx - 20}" y="${cy - 22}" width="40" height="56" rx="12" fill="url(#${p}vac)" stroke="#7ea3c9" stroke-width="1.3"/>` + nucG(cx - 10, cy - 34, 11, 8, p) + [[cx - 26, cy - 4], [cx - 26, cy + 24], [cx + 26, cy - 14], [cx + 26, cy + 14], [cx + 12, cy - 36]].map(([a, c], k) => chlG(a, c, 8, 4.5, k === 4 ? 0 : 90, p)).join(''),
    (x, y) => lab(x, y + 70, x + 100, y + 60, 'cellulose wall') + lab(x, y + 124, x + 88, y + 118, 'chloroplast'), 'many cells; photosynthesise');
  b += tile(2, 'Fungi', (cx, cy) => `<path d="M${cx - 50} ${cy + 46}C${cx - 30} ${cy + 30} ${cx - 10} ${cy + 50} ${cx + 4} ${cy + 36}M${cx - 20} ${cy + 40}C${cx - 24} ${cy + 52} ${cx - 34} ${cy + 56} ${cx - 44} ${cy + 58}M${cx + 4} ${cy + 36}C${cx + 18} ${cy + 26} ${cx + 30} ${cy + 46} ${cx + 50} ${cy + 40}M${cx + 26} ${cy + 36}C${cx + 30} ${cy + 48} ${cx + 22} ${cy + 56} ${cx + 30} ${cy + 60}M${cx - 2} ${cy + 38}C${cx - 6} ${cy + 50} ${cx + 4} ${cy + 56} ${cx} ${cy + 62}" fill="none" stroke="#c9b48e" stroke-width="2" stroke-linecap="round"/>`
      + `<path d="M${cx - 8} ${cy + 38}C${cx - 6} ${cy + 10} ${cx - 8} ${cy - 6} ${cx - 6} ${cy - 16}H${cx + 8}C${cx + 9} ${cy - 6} ${cx + 8} ${cy + 10} ${cx + 10} ${cy + 38}Z" fill="url(#${p}stalk)" stroke="#a89068" stroke-width="1.4"/><path d="M${cx - 44} ${cy - 12}C${cx - 42} ${cy - 46} ${cx + 44} ${cy - 46} ${cx + 46} ${cy - 12}C${cx + 30} ${cy - 18} ${cx - 28} ${cy - 18} ${cx - 44} ${cy - 12}Z" fill="url(#${p}cap)" stroke="#8a5a32" stroke-width="1.6"/><path d="M${cx - 30} ${cy - 15}l2 4M${cx - 16} ${cy - 17}l1 4M${cx} ${cy - 17}v4M${cx + 16} ${cy - 17}l-1 4M${cx + 30} ${cy - 15}l-2 4" stroke="#8a5a32" stroke-width="1"/>`,
    (x, y) => lab(x, y + 66, x + 80, y + 76, 'mushroom') + lab(x, y + 122, x + 98, y + 144, 'hyphae', {note: 'walls of chitin'}), 'digest food outside, then absorb');
  b += tile(3, 'Prokaryotes', (cx, cy) => `<rect x="${cx - 50}" y="${cy - 26}" width="100" height="52" rx="26" fill="#cfe0c0" stroke="#5f8a4a" stroke-width="2.4"/><rect x="${cx - 45}" y="${cy - 21}" width="90" height="42" rx="21" fill="url(#${p}bac)" stroke="#8fb07a" stroke-width="1.2"/><path d="M${cx - 22} ${cy - 2}C${cx - 30} ${cy - 16} ${cx - 2} ${cy - 16} ${cx + 4} ${cy - 6}C${cx + 12} ${cy + 6} ${cx + 18} ${cy + 12} ${cx + 2} ${cy + 12}C${cx - 12} ${cy + 12} ${cx - 16} ${cy + 8} ${cx - 22} ${cy - 2}Z" fill="none" stroke="#3a6fb0" stroke-width="2"/><circle cx="${cx + 28}" cy="${cy - 6}" r="5" fill="none" stroke="#3a6fb0" stroke-width="1.6"/>` + [[cx - 36, cy + 8], [cx + 30, cy + 10], [cx + 16, cy - 12], [cx - 30, cy - 10]].map(([a, c]) => `<circle cx="${a}" cy="${c}" r="2" fill="#6b5b4a"/>`).join(''),
    (x, y) => lab(x, y + 76, x + 64, y + 94, 'circular DNA') + lab(x, y + 124, x + 112, y + 104, 'no nucleus', {note: 'e.g. bacteria'}), 'single cells; wall not cellulose');
  b += tile(4, 'Protoctists', (cx, cy) => `<path d="M${cx - 30} ${cy - 30}C${cx - 18} ${cy - 50} ${cx + 4} ${cy - 30} ${cx + 14} ${cy - 44}C${cx + 26} ${cy - 56} ${cx + 44} ${cy - 30} ${cx + 30} ${cy - 14}C${cx + 50} ${cy - 2} ${cx + 52} ${cy + 22} ${cx + 30} ${cy + 22}C${cx + 22} ${cy + 44} ${cx - 6} ${cy + 50} ${cx - 16} ${cy + 32}C${cx - 36} ${cy + 46} ${cx - 56} ${cy + 22} ${cx - 38} ${cy + 6}C${cx - 54} ${cy - 8} ${cx - 44} ${cy - 30} ${cx - 30} ${cy - 30}Z" fill="url(#${p}amo)" stroke="#6f8fb4" stroke-width="2"/>` + nucG(cx - 4, cy - 4, 12, 10, p) + `<circle cx="${cx + 20}" cy="${cy + 10}" r="7" fill="#f2e4c4" stroke="#b5986a" stroke-width="1.2"/><circle cx="${cx - 22}" cy="${cy + 16}" r="4" fill="#e7f1fb" stroke="#7ea3c9" stroke-width="1"/>`,
    (x, y) => lab(x, y + 76, x + 64, y + 98, 'nucleus') + lab(x, y + 124, x + 112, y + 108, 'e.g. Amoeba', {note: 'or algae'}), 'mostly single cells, with a nucleus');
  b += tile(5, 'Viruses: no kingdom', (cx, cy) => { const pts = Array.from({length: 6}, (_, k) => [cx + 40 * Math.cos(Math.PI / 6 + k * Math.PI / 3), cy + 40 * Math.sin(Math.PI / 6 + k * Math.PI / 3)]);
      return pts.map(([a, c]) => `<path d="M${f(cx + (a - cx) * 1)} ${f(cy + (c - cy) * 1)}L${f(cx + (a - cx) * 1.3)} ${f(cy + (c - cy) * 1.3)}" stroke="#8a6cb8" stroke-width="2"/><circle cx="${f(cx + (a - cx) * 1.34)}" cy="${f(cy + (c - cy) * 1.34)}" r="3.5" fill="#b49ad9"/>`).join('')
        + `<polygon points="${pts.map(q => q.map(f).join(',')).join(' ')}" fill="url(#${p}coat)" stroke="#6a4f98" stroke-width="2.4" stroke-linejoin="round"/><polygon points="${pts.map(([a, c]) => [cx + (a - cx) * .78, cy + (c - cy) * .78].map(f).join(',')).join(' ')}" fill="#fbf8ff" stroke="#b49ad9" stroke-width="1.2"/>`
        + `<path d="M${cx - 18} ${cy - 8}C${cx - 10} ${cy - 24} ${cx + 4} ${cy + 8} ${cx + 12} ${cy - 10}C${cx + 22} ${cy - 22} ${cx + 18} ${cy + 14} ${cx + 6} ${cy + 16}C${cx - 6} ${cy + 18} ${cx - 2} ${cy + 2} ${cx - 14} ${cy + 10}" fill="none" stroke="#c94a6a" stroke-width="2.4" stroke-linecap="round"/>`; },
    (x, y) => lab(x, y + 76, x + 92, y + 82, 'protein coat') + lab(x, y + 124, x + 74, y + 112, 'genetic material', {size: 13, note: 'DNA or RNA'}), 'not a cell; no cytoplasm');
  const defs = orgDefs(p) + rad(p + 'cyto', '#fff3f0', '#f6d2cb', .45, .45, .7) + lin(p + 'vac', '#eaf4fc', '#cfe3f4') + rad(p + 'cap', '#e8b98a', '#a86a3a', .45, .3, .8) + lin(p + 'stalk', '#f7efe0', '#e3d3b4', false)
    + lin(p + 'bac', '#eef6e6', '#dcebd0') + rad(p + 'amo', '#f2f8fd', '#cfe1f0', .45, .4, .8) + rad(p + 'coat', '#e9def7', '#b49ad9', .4, .35, .8);
  return {title: 'The five kingdoms, and viruses (Extended)', svg: svg(422, 'Six tiles: an animal cell with no cell wall, a plant cell with a cellulose wall and chloroplasts, a mushroom with hyphae, a bacterium with circular DNA and no nucleus, an Amoeba with a nucleus, and a virus made of a protein coat around genetic material', defs, b),
    caption: 'Every living organism belongs to one of five kingdoms: animals, plants, fungi, prokaryotes and protoctists. Prokaryotes have no nucleus; the others have cells with a nucleus. Viruses are not cells and are not in any kingdom: each is a protein coat around genetic material.',
    lessons: ['lesson-t01-batch-kingdoms', 'lesson-t01-detail-evolution', 'lesson-gis-y10-five-kingdoms']};
})();

/* ---------- vertebrate classes ---------- */
ART['t01-vertebrates'] = (() => {
  const p = 't01-vert-';
  const xs = [158, 270, 382, 494, 606];
  let b = `<rect x="100" y="216" width="616" height="178" rx="12" fill="#f4f9f5"/>`;
  b += g(xs[0], 120, 1.02, fish(p)) + g(xs[1], 120, 1.1, frog(p)) + g(xs[2], 124, .95, lizard(p)) + g(xs[3] - 4, 124, 1.05, bird(p)) + g(xs[4] + 10, 124, 1.0, mouse(p));
  b += L(xs[0] - 34, 62, 'middle', xs[0] - 30, 112, 'gill cover', {size: 13}) + L(xs[0] + 40, 84, 'middle', xs[0] + 8, 101, 'fins', {size: 13});
  b += L(xs[1] + 6, 58, 'middle', xs[1] - 6, 100, 'moist skin', {size: 13});
  b += L(xs[2], 74, 'middle', xs[2] - 6, 120, 'dry scales', {size: 13});
  b += L(xs[3] - 40, 58, 'middle', xs[3] - 36, 94, 'beak', {size: 13}) + L(xs[3] + 14, 80, 'middle', xs[3] + 12, 114, 'feathers', {size: 13});
  b += L(xs[4] - 4, 50, 'middle', xs[4] - 16, 108, 'ear (pinna)', {size: 13}) + L(xs[4] + 60, 80, 'middle', xs[4] + 26, 108, 'fur', {size: 13});
  [['fish', 'salmon'], ['amphibians', 'frog'], ['reptiles', 'lizard'], ['birds', 'pigeon'], ['mammals', 'mouse']].forEach(([n, e], i) => { b += T(xs[i], 186, n, 'middle', {w: 600, size: 16}) + N(xs[i], 204, e, 'middle'); });
  const rows = [['skin', [['scales', 'and fins'], ['moist skin,', 'no scales'], ['dry, scaly', 'skin'], ['feathers;', 'a beak'], ['fur or hair;', 'ear flaps']]],
    ['breathe', [['gills'], ['lungs and skin;', 'larvae: gills'], ['lungs'], ['lungs'], ['lungs']]],
    ['young', [['eggs in water,', 'no shell'], ['eggs in water'], ['leathery eggs', 'on land'], ['hard-shelled', 'eggs'], ['mostly born', 'live; milk']]]];
  rows.forEach(([h, cells], r) => {
    const y = 244 + r * 56;
    if (r) b += `<line x1="112" y1="${y - 22}" x2="704" y2="${y - 22}" stroke="#d6e7db" stroke-width="1"/>`;
    b += T(90, y + 6, h, 'end', {w: 600, size: 14, fill: ACC});
    cells.forEach((c, i) => c.forEach((s, k) => { b += N(xs[i], y + k * 16 + (c.length === 1 ? 6 : 0), s, 'middle', {fill: INK}); }));
  });
  return {title: 'The five vertebrate groups', svg: svg(400, 'A fish, frog, lizard, pigeon and mouse side by side, with a table of their skin, how they breathe and how they produce young', animalDefs(p), b),
    caption: 'Vertebrates are animals with a backbone. Use features you can see to classify one: scales and fins (fish), moist skin without scales (amphibians), dry scaly skin (reptiles), feathers and a beak (birds), fur or hair and external ears (mammals). Mammals also have mammary glands that make milk.',
    lessons: ['lesson-t01-batch-vertebrates', 'lesson-gis-y10-classification-animals', 'lesson-t01-detail-classification']};
})();

/* ---------- arthropod groups ---------- */
ART['t01-arthropods'] = (() => {
  const p = 't01-arth-';
  const cell = (i, name, ex) => { const x = 8 + (i % 2) * 356, y = 58 + Math.floor(i / 2) * 216; return `<rect x="${x}" y="${y}" width="348" height="206" rx="14" fill="#f4f9f5" stroke="#d6e7db" stroke-width="1.2"/>` + T(x + 186, y + 28, name, 'start', {w: 600, size: 17}) + N(x + 186, y + 46, ex, 'start'); };
  const lab = (x, y, px, py, s, note) => L(x, y, 'start', px, py, s, {size: 14, note});
  let b = pill(360, 26, 'All arthropods: jointed legs, a segmented body and an exoskeleton', 560, {size: 15});
  b += cell(0, 'Insects', 'ant, butterfly, beetle') + cell(1, 'Arachnids', 'spider, scorpion') + cell(2, 'Crustaceans', 'crab, woodlouse') + cell(3, 'Myriapods', 'centipede, millipede');
  // insect
  b += g(96, 166, 1.85, ant(p));
  b += lab(194, 128, 131, 84, 'antennae', '1 pair') + lab(194, 168, 106, 116, 'head') + lab(194, 192, 104, 149, 'thorax') + lab(194, 216, 112, 200, 'abdomen') + lab(194, 240, 141, 196, '3 pairs of legs', 'all on the thorax');
  // arachnid
  b += g(452, 162, 1.5, spider(p));
  b += lab(550, 134, 462, 147, 'front body region') + lab(550, 166, 466, 191, 'abdomen') + N(550, 204, '2 body regions', 'start', {fill: INK}) + N(550, 222, '4 pairs of legs', 'start', {fill: INK}) + N(550, 240, 'no antennae', 'start', {fill: INK});
  // crustacean
  b += g(98, 384, 1.65, crab(p));
  b += lab(194, 346, 118, 328, 'antennae', '2 pairs') + lab(194, 390, 131, 374, 'shell', 'hard exoskeleton') + N(194, 432, 'more than 4 pairs of legs', 'start', {fill: INK}) + N(194, 450, '(the claws are one pair)', 'start') + N(194, 468, 'usually gills', 'start', {fill: INK});
  // myriapod
  b += g(452, 378, 1.5, centipede(p));
  b += lab(560, 346, 365, 357, 'antennae', '1 pair') + lab(560, 390, 472, 383, 'segment', 'with legs') + N(560, 432, 'many segments,', 'start', {fill: INK}) + N(560, 450, 'many pairs of legs', 'start', {fill: INK});
  return {title: 'The four arthropod groups', svg: svg(490, 'An ant with head, thorax, abdomen, three pairs of legs and one pair of antennae; a spider with two body regions, four pairs of legs and no antennae; a crab with two pairs of antennae and five pairs of legs; a centipede with many segments bearing legs', animalDefs(p), b),
    caption: 'Count legs, body regions and antennae. Insects: 3 pairs of legs, head, thorax and abdomen, 1 pair of antennae. Arachnids: 4 pairs of legs, 2 body regions, no antennae. Crustaceans: more than 4 pairs of legs and 2 pairs of antennae. Myriapods: many segments with legs and 1 pair of antennae.',
    lessons: ['lesson-t01-batch-arthropods', 'lesson-gis-y10-classification-animals', 'lesson-t01-detail-classification']};
})();

/* ---------- ferns, monocots and dicots ---------- */
ART['t01-plants'] = (() => {
  const p = 't01-pl-';
  const cx = [230, 390, 590];
  let b = `<rect x="110" y="56" width="600" height="114" rx="12" fill="#f4f9f5"/><rect x="110" y="178" width="600" height="114" rx="12" fill="#f9f7ef"/><rect x="110" y="300" width="600" height="104" rx="12" fill="#f4f9f5"/>`;
  b += H(cx[0], 34, 'Ferns') + H(cx[1], 34, 'Monocotyledons') + H(cx[2], 34, 'Dicotyledons');
  b += [['leaf', 113], ['reproduce', 235], ['seed', 352]].map(([s, y]) => T(98, y + 5, s, 'end', {w: 600, size: 14, fill: ACC})).join('');
  // fern frond
  let fern = `<path d="M${cx[0] - 70} 150Q${cx[0]} 100 ${cx[0] + 70} 74" fill="none" stroke="#3f7a2a" stroke-width="2.2"/>`;
  for (let i = 0; i < 9; i++) { const t = .08 + i * .105, x = (1 - t) ** 2 * (cx[0] - 70) + 2 * (1 - t) * t * cx[0] + t * t * (cx[0] + 70), y = (1 - t) ** 2 * 150 + 2 * (1 - t) * t * 100 + t * t * 74, l = 30 - i * 2.6;
    fern += `<ellipse cx="${f(x - 4)}" cy="${f(y - l / 2 - 2)}" rx="5" ry="${f(l / 2)}" fill="url(#${p}leaf)" stroke="#3f7a2a" stroke-width="1" transform="rotate(-22 ${f(x - 4)} ${f(y - 2)})"/><ellipse cx="${f(x + 4)}" cy="${f(y + l / 2 + 2)}" rx="5" ry="${f(l / 2)}" fill="url(#${p}leaf)" stroke="#3f7a2a" stroke-width="1" transform="rotate(-22 ${f(x + 4)} ${f(y + 2)})"/>`; }
  b += fern + N(cx[0] + 40, 160, 'frond', 'middle');
  // monocot leaf: parallel veins
  b += `<path d="M${cx[1] - 80} 140C${cx[1] - 40} 92 ${cx[1] + 40} 74 ${cx[1] + 84} 76C${cx[1] + 40} 96 ${cx[1] - 30} 122 ${cx[1] - 80} 140Z" fill="url(#${p}leaf)" stroke="#3f7a2a" stroke-width="1.6"/>`
    + [-2, 0, 2].map(k => `<path d="M${cx[1] - 76} ${138 + k}C${cx[1] - 36} ${100 + k * 3} ${cx[1] + 36} ${84 + k * 2} ${cx[1] + 80} 77" fill="none" stroke="#2f6020" stroke-width=".9" opacity=".75"/>`).join('');
  b += N(cx[1], 158, 'parallel veins', 'middle');
  // dicot leaf: branching network
  const dx = cx[2] - 10;
  b += `<path d="M${dx - 58} 112C${dx - 40} 76 ${dx + 40} 70 ${dx + 70} 112C${dx + 40} 150 ${dx - 40} 148 ${dx - 58} 112Z" fill="url(#${p}leaf)" stroke="#3f7a2a" stroke-width="1.6"/><path d="M${dx - 70} 112H${dx + 66}" stroke="#2f6020" stroke-width="1.8"/>`
    + [-38, -16, 6, 28].map(x => `<path d="M${dx + x} 112L${dx + x + 18} 90M${dx + x} 112L${dx + x + 18} 134M${dx + x + 9} 101l-8 -6M${dx + x + 9} 123l-8 6" fill="none" stroke="#2f6020" stroke-width="1" opacity=".8"/>`).join('');
  b += N(cx[2], 158, 'branching network of veins', 'middle');
  // fern sori
  b += `<path d="M${cx[0] - 56} 236C${cx[0] - 40} 208 ${cx[0] + 40} 208 ${cx[0] + 56} 236C${cx[0] + 40} 262 ${cx[0] - 40} 262 ${cx[0] - 56} 236Z" fill="url(#${p}leaf)" stroke="#3f7a2a" stroke-width="1.4"/><path d="M${cx[0] - 56} 236H${cx[0] + 56}" stroke="#2f6020" stroke-width="1.2"/>`
    + [-36, -18, 0, 18, 36].map(x => `<circle cx="${cx[0] + x}" cy="226" r="4.2" fill="#a0642a"/><circle cx="${cx[0] + x}" cy="246" r="4.2" fill="#a0642a"/>`).join('');
  b += N(cx[0], 278, 'by spores, in clusters', 'middle') + N(cx[0], 294, 'under the fronds', 'middle');
  // flowers
  const petals = (x, y, n, r, c1) => Array.from({length: n}, (_, k) => { const a = k * 360 / n; return `<ellipse cx="${x}" cy="${y - r}" rx="${f(r * (n === 3 ? .55 : .5))}" ry="${r}" fill="url(#${p}${c1})" stroke="#b5652e" stroke-width="1.2" transform="rotate(${f(a)} ${x} ${y})"/>`; }).join('');
  b += petals(cx[1] - 30, 230, 3, 24, 'pet1') + `<circle cx="${cx[1] - 30}" cy="230" r="7" fill="#e8c34a" stroke="#a8801a" stroke-width="1"/>` + T(cx[1] + 30, 226, '3 petals', 'start', {size: 14}) + N(cx[1] + 30, 244, 'parts in threes', 'start');
  b += petals(cx[2] - 40, 230, 5, 22, 'pet2') + `<circle cx="${cx[2] - 40}" cy="230" r="7" fill="#e8c34a" stroke="#a8801a" stroke-width="1"/>` + T(cx[2] + 16, 226, '5 petals', 'start', {size: 14}) + N(cx[2] + 16, 244, 'parts in fours', 'start') + N(cx[2] + 16, 260, 'or fives', 'start');
  b += N(cx[1], 282, 'flowers, then seeds', 'middle') + N(cx[2], 282, 'flowers, then seeds', 'middle');
  // seeds
  b += `<rect x="${cx[0] - 70}" y="318" width="140" height="64" rx="10" fill="none" stroke="#b9c9bd" stroke-width="1.4" stroke-dasharray="5 4"/>` + T(cx[0], 346, 'no flowers', 'middle', {size: 14}) + T(cx[0], 366, 'and no seeds', 'middle', {size: 14});
  b += `<path d="M${cx[1] - 62} 316C${cx[1] - 30} 306 ${cx[1] - 8} 330 ${cx[1] - 12} 360C${cx[1] - 16} 384 ${cx[1] - 52} 392 ${cx[1] - 66} 372C${cx[1] - 80} 350 ${cx[1] - 78} 322 ${cx[1] - 62} 316Z" fill="url(#${p}seed)" stroke="#a8801a" stroke-width="1.6"/><path d="M${cx[1] - 60} 330C${cx[1] - 48} 340 ${cx[1] - 50} 368 ${cx[1] - 62} 374" fill="none" stroke="#a8801a" stroke-width="1.2"/><ellipse cx="${cx[1] - 64}" cy="352" rx="5" ry="18" fill="#d9c47a" stroke="#a8801a" stroke-width="1.2"/>`
    + L(cx[1] + 12, 344, 'start', cx[1] - 63, 352, 'one cotyledon', {size: 14}) + N(cx[1] + 12, 362, 'a seed leaf', 'start');
  b += `<ellipse cx="${cx[2] - 62}" cy="352" rx="22" ry="30" fill="url(#${p}seed2)" stroke="#8a6a2a" stroke-width="1.6" transform="rotate(-20 ${cx[2] - 62} 352)"/><ellipse cx="${cx[2] - 34}" cy="352" rx="22" ry="30" fill="url(#${p}seed2)" stroke="#8a6a2a" stroke-width="1.6" transform="rotate(20 ${cx[2] - 34} 352)"/><path d="M${cx[2] - 50} 328q2 -6 4 -10" stroke="#5e8a3a" stroke-width="2" stroke-linecap="round"/>`
    + L(cx[2] + 6, 344, 'start', cx[2] - 26, 358, 'two cotyledons', {size: 14}) + N(cx[2] + 6, 362, 'e.g. a bean seed', 'start');
  const defs = rad(p + 'leaf', '#a6d77a', '#4f8f34', .4, .35, .9) + rad(p + 'pet1', '#fbe0ea', '#e48aa8', .5, .2, .9) + rad(p + 'pet2', '#fff1c8', '#f0b85a', .5, .2, .9) + rad(p + 'seed', '#f6e7b4', '#d9b45a') + rad(p + 'seed2', '#f3e2c0', '#caa46a');
  return {title: 'Ferns, monocots and dicots (Extended)', svg: svg(414, 'Ferns have fronds with clusters of spores underneath and no seeds; monocotyledons have parallel leaf veins, flower parts in threes and one cotyledon; dicotyledons have a branching network of veins, flower parts in fours or fives and two cotyledons', defs, b),
    caption: 'Ferns have roots, stems and fronds and reproduce by spores; they never make flowers or seeds. Flowering plants make seeds. A cotyledon is a seed leaf: monocotyledons have one, with parallel leaf veins and flower parts in threes; dicotyledons have two, with a branching network of veins and flower parts in fours or fives.',
    lessons: ['lesson-t01-batch-plant-groups', 'lesson-gis-y10-plant-classification', 'lesson-t01-detail-evolution']};
})();

/* ---------- DNA and relatedness ---------- */
ART['t01-dna-tree'] = (() => {
  const p = 't01-dna-';
  const base = {A: '#e0614a', T: '#e8b23a', C: '#4a8fd6', G: '#4aa35a'};
  const seqs = [['P', 'ATGCCGTAGGCTTACA'], ['Q', 'ATGCCGTACGCTTACA'], ['R', 'ATTCCGAACGTTGACA']];
  let b = H(170, 30, 'The same stretch of DNA') + N(170, 48, 'illustrative bases; differences from P ringed', 'middle');
  seqs.forEach(([n, s], r) => {
    const y = 84 + r * 46;
    b += T(26, y + 6, n, 'middle', {w: 700, size: 17});
    [...s].forEach((c, k) => { const x = 50 + k * 17.5, diff = c !== seqs[0][1][k];
      b += `<rect x="${f(x)}" y="${y - 13}" width="15" height="26" rx="4" fill="${base[c]}" fill-opacity=".22" stroke="${diff ? '#c0392b' : 'none'}" stroke-width="2"/>` + T(x + 7.5, y + 5, c, 'middle', {size: 13, w: 700, fill: INK}); });
  });
  b += N(170, 238, 'P and Q: 1 difference here', 'middle', {fill: INK}) + N(170, 256, 'P and R: 6 differences here', 'middle', {fill: INK});
  // tree
  const ox = 420;
  b += H(560, 30, 'What it shows');
  b += `<path d="M${ox} 200H${ox + 50}M${ox + 50} 200V96H${ox + 140}M${ox + 50} 200V244H${ox + 250}M${ox + 140} 96V60H${ox + 250}M${ox + 140} 96V132H${ox + 250}" fill="none" stroke="${ACC}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
  b += `<circle cx="${ox + 50}" cy="200" r="6" fill="#fff" stroke="${ACC}" stroke-width="2.4"/><circle cx="${ox + 140}" cy="96" r="6" fill="#fff" stroke="${ACC}" stroke-width="2.4"/>`;
  b += T(ox + 262, 65, 'P', 'start', {w: 700, size: 17}) + T(ox + 262, 137, 'Q', 'start', {w: 700, size: 17}) + T(ox + 262, 249, 'R', 'start', {w: 700, size: 17});
  b += L(ox + 150, 176, 'start', ox + 140, 100, 'more recent common', {size: 13, note: 'ancestor of P and Q'});
  b += L(ox + 8, 270, 'start', ox + 50, 206, 'older common ancestor', {size: 13, note: 'of all three'});
  b += A(ox, 318, ox + 250, 318, LEAD, 1.6, 8) + N(ox + 125, 310, 'time', 'middle');
  b += pill(170, 300, 'fewer differences → more closely related', 310, {size: 14});
  return {title: 'DNA and relatedness (Extended)', svg: svg(334, 'Three short DNA sequences from species P, Q and R: Q differs from P at one base and R at six; a tree shows P and Q sharing a more recent common ancestor', '', b),
    caption: 'DNA base sequences are compared to classify organisms. Species that share a more recent common ancestor have had less time for their DNA to change, so their base sequences are more similar. Here P and Q are the most closely related (the sequences are illustrative).',
    lessons: ['lesson-t01-batch-dna-relatedness', 'lesson-t01-detail-evolution']};
})();

export {ART};
