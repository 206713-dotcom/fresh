// Fresh Biology · drawn diagrams for topic 20, Human influences on ecosystems (Cambridge IGCSE Biology 0610).
// Built with the kit in kit.js, in the look of Coordinated Science's redrawn biology diagrams.
import {T, N, H, L, A, AQ, BA, pill, rad, lin, svg, rng, f, INK, LEAD, NOTE, ACC, halo} from './kit.js?v=2';

const card = (x, y, w, h, fill = '#f4faf5', stroke = '#cfe5d6', r = 14) => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="1.2"/>`;
const num = (x, y, n, c = ACC) => `<circle cx="${x}" cy="${y}" r="11" fill="${c}"/>` + T(x, y + 5, String(n), 'middle', {size: 13, w: 700, fill: '#fff'});
const fish = (x, y, s = 1, c = '#8fb3c9', d = '#4f7a96', dead = false) => `<g transform="translate(${x} ${y}) scale(${s})${dead ? ' rotate(180)' : ''}"><path d="M-22 0C-12 -12 10 -12 18 0C10 12 -12 12 -22 0Z" fill="${c}" stroke="${d}" stroke-width="1.4"/><path d="M-20 0L-32 -9V9Z" fill="${c}" stroke="${d}" stroke-width="1.4" stroke-linejoin="round"/>${dead ? `<path d="M9 -5l4 4M13 -5l-4 4" stroke="#333" stroke-width="1.3"/>` : `<circle cx="10" cy="-2" r="1.8" fill="#1b2a22"/>`}</g>`;

/* ---------- eutrophication (Extended) ---------- */
function eutrophication() {
  const p = 't20-eu-';
  let b = '';
  const S = 92;   // water surface
  // field with crops and fertiliser
  b += `<path d="M16 ${S - 10}H190L232 ${S + 2}V230H16Z" fill="url(#${p}soil)"/><path d="M16 ${S - 10}H190" stroke="#7a9a4a" stroke-width="4"/>`;
  b += [86, 112, 138, 164].map(x => `<path d="M${x} ${S - 10}V${S - 46}" stroke="#6f9a3a" stroke-width="2.4"/><ellipse cx="${x}" cy="${S - 50}" rx="5" ry="10" fill="#d9b84a" stroke="#9a7a2a"/>`).join('');
  b += `<path d="M24 ${S - 44}h40l-4 34h-32Z" fill="#fff" stroke="#8a9aa4" stroke-width="1.4"/>` + T(44, S - 22, 'NPK', 'middle', {size: 11, w: 700, fill: '#5a6a74'});
  // lake
  b += `<path d="M190 ${S}H704V214Q704 230 688 230H232L190 ${S}Z" fill="url(#${p}w)"/><path d="M190 ${S}H704V214Q704 230 688 230H232Z" fill="none"/>`;
  b += `<path d="M232 230H704" stroke="#6a4f30" stroke-width="8"/>`;
  // algal bloom on the surface
  const r = rng(20);
  b += `<rect x="214" y="${S - 4}" width="490" height="14" rx="5" fill="url(#${p}al)"/>` + Array.from({length: 70}, () => `<circle cx="${f(220 + r() * 480)}" cy="${f(S - 2 + r() * 10)}" r="${f(1.2 + r() * 1.8)}" fill="#2f7a2a" opacity=".7"/>`).join('');
  // sunlight blocked
  b += `<circle cx="660" cy="30" r="16" fill="#f6d55c" stroke="#d9a42a" stroke-width="1.4"/>` + [[600, 50], [560, 54], [520, 56]].map(([x, y]) => A(x + 40, y - 18, x, S - 8, '#e8b84a', 2.2, 8)).join('');
  b += `<path d="M500 ${S + 14}v20M540 ${S + 14}v20M580 ${S + 14}v20" stroke="#e8b84a" stroke-width="2" stroke-dasharray="3 4" opacity=".55"/>` + T(616, S + 32, '✕ light blocked', 'start', {size: 12.5, w: 600, fill: '#9a6a2a'});
  // dead water plants on the bottom
  b += [300, 340, 420, 470].map((x, i) => `<path d="M${x} 226C${x + 4} 200 ${x - 10} 190 ${x - 16} 184M${x} 226C${x - 2} 206 ${x + 12} 198 ${x + 18} 196" fill="none" stroke="#8a6a3a" stroke-width="3" stroke-linecap="round"/>`).join('');
  // bacteria around them
  b += Array.from({length: 22}, () => { const x = 284 + r() * 210, y = 192 + r() * 28; return `<rect x="${f(x - 3.5)}" y="${f(y - 1.7)}" width="7" height="3.4" rx="1.7" fill="#c0603a" transform="rotate(${f(r() * 180)} ${f(x)} ${f(y)})"/>`; }).join('');
  // dead fish
  b += fish(600, 170, 1.1, '#c9d3d9', '#7a8a94', true) + fish(650, 200, .9, '#c9d3d9', '#7a8a94', true);
  // run-off arrow
  b += AQ(120, S - 2, 170, S + 40, 250, S + 44, '#3f6fb0', 2.6, 10);
  // numbered markers on the picture
  b += num(176, S + 58, 1) + num(250, S - 22, 2) + num(470, S + 30, 3) + num(270, 176, 4) + num(520, 200, 5) + num(560, 140, 6) + num(690, 154, 7);
  b += `<circle cx="560" cy="164" r="3" fill="none" stroke="#9cc3e0"/><circle cx="548" cy="176" r="2" fill="none" stroke="#9cc3e0"/>`;
  // the causal sequence
  const steps = [['Fertiliser or sewage', 'washes into water:', 'more nitrate ions'], ['Algae and other', 'producers grow', 'rapidly'], ['Algae block light;', 'plants below cannot', 'photosynthesise, die'], ['More dead plants', 'and algae to', 'decompose'], ['More aerobic', 'respiration by', 'decomposers'], ['Less dissolved', 'oxygen in', 'the water'], ['Fish and others', 'needing oxygen', 'die']];
  const bx = (i) => i < 4 ? [16 + i * 176, 252] : [104 + (i - 4) * 176, 362];
  steps.forEach((ls, i) => { const [x, y] = bx(i); b += card(x, y, 156, 88, i === 6 ? '#fdecea' : '#f7fbf8', i === 6 ? '#e9b8b0' : '#d9e8de', 12) + num(x + 18, y + 20, i + 1) + ls.map((s, j) => T(x + 36 + (j ? -18 : 0), y + 25 + j * 19, s, 'start', {size: j ? 13.5 : 13, w: j ? 400 : 600})).join(''); });
  [0, 1, 2].forEach(i => { const [x, y] = bx(i); b += A(x + 158, y + 44, x + 174, y + 44, LEAD, 2, 8); });
  b += AQ(16 + 3 * 176 + 78, 342, 600, 356, bx(4)[0] + 78, 360, LEAD, 2, 8);
  b += A(bx(4)[0] + 158, 406, bx(5)[0] - 2, 406, LEAD, 2, 8) + A(bx(5)[0] + 158, 406, bx(6)[0] - 2, 406, LEAD, 2, 8);
  const defs = lin(p + 'soil', '#c9a477', '#a47a4c') + lin(p + 'w', '#cfe3d2', '#8fb3a0') + lin(p + 'al', '#8fd06f', '#4f9a3c');
  return {title: 'Eutrophication (Extended)',
    caption: 'Fertiliser or untreated sewage adds nitrate and other ions to water, so algae and other producers grow rapidly and block the light. Plants below cannot photosynthesise and die. Decomposers break down the extra dead material, and their aerobic respiration uses up the dissolved oxygen, so fish and other organisms that need it die.',
    svg: svg(462, 'A farm field next to a lake: fertiliser runs into the water, a layer of algae covers the surface and blocks sunlight, plants on the bottom die, bacteria decompose them, oxygen falls and fish die; seven numbered boxes give the causal sequence', defs, b),
    lessons: ['lesson-t20-detail-eutrophication', 'lesson-gis-y10-eutrophication', 'lesson-gis-y10-pollution-land-water']};
}

/* ---------- the enhanced greenhouse effect ---------- */
function greenhouse() {
  const p = 't20-gh-';
  let b = '';
  // space, atmosphere, ground
  b += `<rect x="16" y="16" width="688" height="300" rx="14" fill="url(#${p}sky)"/>`;
  b += `<path d="M16 120H704V150H16Z" fill="url(#${p}gas)" opacity=".9"/>` + T(92, 97, 'greenhouse gases', 'start', {size: 12.5, w: 700, fill: '#fff'}) + T(92, 112, '(carbon dioxide, methane)', 'start', {size: 12.5, w: 700, fill: '#fff'});
  b += `<path d="M16 290Q360 262 704 290V316H16Z" fill="url(#${p}gr)"/>`;
  b += `<line x1="360" y1="20" x2="360" y2="286" stroke="#fff" stroke-width="1.5" stroke-dasharray="5 5" opacity=".8"/>`;
  b += T(188, 42, 'Natural greenhouse effect', 'middle', {w: 700, fill: '#fff'}) + T(532, 42, 'Enhanced greenhouse effect', 'middle', {w: 700, fill: '#fff'});
  // sun
  b += `<circle cx="40" cy="78" r="18" fill="#f6d55c" stroke="#d9a42a" stroke-width="1.4"/>`;
  const wave = (x1, y1, x2, y2, c) => { const n = 7, dx = (x2 - x1) / n, dy = (y2 - y1) / n, a = Math.atan2(y2 - y1, x2 - x1), ox = -Math.sin(a) * 6, oy = Math.cos(a) * 6; let d = `M${f(x1)} ${f(y1)}`; for (let i = 0; i < n; i++) d += `Q${f(x1 + dx * (i + .5) + ox * (i % 2 ? -1 : 1))} ${f(y1 + dy * (i + .5) + oy * (i % 2 ? -1 : 1))} ${f(x1 + dx * (i + 1))} ${f(y1 + dy * (i + 1))}`; return `<path d="${d}" fill="none" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/>`; };
  const Y = '#f2c43a', R = '#e0603a';
  // left: sunlight in, infrared out, some re-emitted
  b += A(70, 86, 140, 268, Y, 3, 11) + A(392, 70, 452, 262, Y, 3, 11);
  b += T(100, 206, 'sunlight', 'end', {size: 13, w: 700, fill: '#fff'});
  b += wave(236, 270, 262, 100, R) + A(262, 100, 266, 66, R, 2.6, 10) + wave(296, 270, 308, 166, R) + AQ(308, 166, 324, 140, 334, 258, R, 2.4, 10);
  b += T(254, 70, 'some heat escapes', 'end', {size: 13, w: 600, fill: '#fff'}) + halo(T(288, 232, 're-emitted', 'end', {size: 12.5, w: 600, fill: '#fff'}), '#3d6aa0') + T(232, 196, 'infrared', 'end', {size: 12.5, w: 600, fill: '#fff'});
  // right: more gas, more heat re-emitted, less escapes
  b += `<path d="M360 120H704V160H360Z" fill="url(#${p}gas)" opacity=".7"/>`;
  b += wave(500, 268, 520, 150, R) + AQ(520, 150, 540, 128, 556, 256, R, 2.4, 10) + wave(580, 268, 600, 150, R) + AQ(600, 150, 620, 128, 636, 256, R, 2.4, 10) + wave(660, 268, 670, 112, R) + A(670, 112, 672, 84, R, 2, 8);
  b += T(524, 84, 'more heat absorbed', 'middle', {size: 13, w: 700, fill: '#fff'}) + T(524, 100, 'and re-emitted back', 'middle', {size: 13, w: 700, fill: '#fff'});
  b += T(684, 70, 'less escapes', 'end', {size: 13, w: 600, fill: '#fff'});
  b += T(188, 306, 'Earth stays warm enough for life', 'middle', {size: 13, w: 600, fill: '#fff'}) + T(532, 306, 'Earth warms: global warming', 'middle', {size: 13, w: 700, fill: '#fff'});
  // sources and effects
  b += card(16, 330, 340, 130, '#fff6f0', '#f0cdb8', 14) + T(32, 354, 'More of the gases come from', 'start', {w: 700});
  [['carbon dioxide:', 'burning fossil fuels, deforestation'], ['methane:', 'cattle, rice fields, landfill waste']].forEach(([a, c], i) => { b += T(32, 382 + i * 40, a, 'start', {size: 14, w: 600, fill: '#9a4a1a'}) + N(32, 398 + i * 40, c); });
  b += card(364, 330, 340, 130, '#f4faf5', '#cfe5d6', 14) + T(380, 354, 'Climate change can', 'start', {w: 700});
  ['melt ice caps and raise sea levels', 'bring more extreme weather,', 'floods and droughts', 'change where species can live'].forEach((s, i) => { b += N(380, 378 + i * 20, s, 'start', {fill: INK}); });
  const defs = lin(p + 'sky', '#1f3f6a', '#6fa0c8') + lin(p + 'gas', '#f6dfa8', '#e8c47a') + lin(p + 'gr', '#7fb05a', '#4f8a3a');
  return {title: 'The enhanced greenhouse effect',
    caption: 'Sunlight warms the Earth, and the warm surface gives off infrared radiation (heat). Greenhouse gases such as carbon dioxide and methane absorb some of it and re-emit it back towards the Earth. Burning fossil fuels, deforestation, cattle, rice fields and landfill add more of these gases, so more heat is trapped: the enhanced greenhouse effect, which causes global warming and climate change.',
    svg: svg(474, 'Sunlight reaches the ground; heat given off by the Earth is partly absorbed and re-emitted by a layer of greenhouse gases; with more gas, more heat is trapped and the Earth warms; sources of carbon dioxide and methane and the effects of climate change', defs, b),
    lessons: ['lesson-gis-y10-pollution-air', 'lesson-t20-detail-pollution', 'lesson-t20']};
}

/* ---------- conserving fish stocks (Extended) ---------- */
function fishStocks() {
  const p = 't20-fs-';
  let b = '';
  const S = 78;
  b += `<rect x="16" y="16" width="688" height="${S - 16}" fill="#eef6fb"/><path d="M16 ${S}H704V236Q704 248 692 248H28Q16 248 16 236Z" fill="url(#${p}sea)"/>`;
  b += `<path d="M16 ${S}q20 -5 40 0${'t40 0'.repeat(16)}t8 0" fill="none" stroke="#6fa8d0" stroke-width="2"/>`;
  // boat
  b += `<path d="M90 ${S - 4}H230L212 ${S + 14}H108Z" fill="#c0603a" stroke="#7a3a1a" stroke-width="1.6"/><rect x="140" y="${S - 30}" width="40" height="26" fill="#f4efe6" stroke="#7a6a5a" stroke-width="1.4"/><path d="M196 ${S - 4}L240 ${S - 40}" stroke="#7a6a5a" stroke-width="3"/>`;
  // net with a wide mesh
  const nx = 220, ny = 120, nw = 170, nh = 110;
  b += `<path d="M240 ${S - 40}L${nx + 10} ${ny}M240 ${S - 40}L${nx + nw - 10} ${ny}" stroke="#7a6a5a" stroke-width="1.4"/>`;
  let mesh = '';
  for (let x = nx; x <= nx + nw; x += 22) mesh += `M${x} ${ny}Q${x + (x - nx - nw / 2) * .1} ${ny + nh * .6} ${nx + nw / 2 + (x - nx - nw / 2) * .4} ${ny + nh}`;
  for (let y = ny; y <= ny + nh; y += 22) { const k = (y - ny) / nh, w = nw * (1 - k * .6); mesh += `M${nx + nw / 2 - w / 2} ${y}H${nx + nw / 2 + w / 2}`; }
  b += `<path d="${mesh}" fill="none" stroke="#5a4a3a" stroke-width="1.4" opacity=".8"/>`;
  b += fish(nx + 64, ny + 34, 1.2, '#8fb3c9', '#3f6a86') + fish(nx + 110, ny + 56, 1.1, '#8fb3c9', '#3f6a86') + fish(nx + 80, ny + 76, 1, '#8fb3c9', '#3f6a86');
  // small fish escaping through the mesh
  b += fish(nx + nw + 22, ny + 54, .5, '#bfe0ee', '#5f8aa6') + fish(nx + nw + 50, ny + 80, .45, '#bfe0ee', '#5f8aa6') + fish(nx - 26, ny + 70, .5, '#bfe0ee', '#5f8aa6');
  b += A(nx + nw - 4, ny + 60, nx + nw + 8, ny + 56, '#5f8aa6', 1.6, 7);
  b += L(100, 206, 'middle', nx - 20, ny + 70, 'young fish', {note: 'swim through the mesh'});
  b += L(196, 116, 'end', nx + 6, ny + 12, 'large mesh net');
  // protected area
  b += `<rect x="470" y="${S + 16}" width="220" height="146" rx="12" fill="#e6f5ec" fill-opacity=".55" stroke="${ACC}" stroke-width="2" stroke-dasharray="7 5"/>`;
  b += [[470, S + 8], [690, S + 8]].map(([x, y]) => `<path d="M${x - 6} ${y}h12l-3 -12h-6Z" fill="#f2c43a" stroke="#9a7a2a"/>`).join('');
  b += T(580, S + 40, 'protected area', 'middle', {w: 700, fill: '#1f5f36'}) + N(580, S + 58, 'no fishing: fish can breed', 'middle');
  b += fish(520, S + 100, .8) + fish(560, S + 124, .6) + fish(610, S + 96, .9) + fish(650, S + 130, .55) + fish(540, S + 140, .5);
  // the measures
  const cards = [['Quotas', 'a legal limit on how', 'many fish are caught'], ['Net mesh size', 'large mesh lets', 'young fish escape'], ['Closed seasons', 'no fishing while', 'fish are breeding'], ['Protected areas', 'places where fishing', 'is banned']];
  cards.forEach(([h, a, c], i) => { const x = 16 + i * 174; b += card(x, 264, 166, 88, '#f7fbf8', '#d9e8de', 12) + T(x + 14, 288, h, 'start', {w: 700, size: 14.5}) + N(x + 14, 310, a) + N(x + 14, 328, c); });
  b += card(16, 364, 688, 70, '#fff8e6', '#ecd59a', 12) + T(32, 388, 'Also:', 'start', {w: 700}) + N(80, 388, 'monitoring fish populations to set the quotas; education; restocking with young fish from hatcheries.') + N(32, 410, 'Countries must agree and enforce the same rules, or overfishing continues elsewhere.', 'start', {fill: INK});
  const defs = lin(p + 'sea', '#bfe0f2', '#5f9ac0');
  return {title: 'Conserving fish stocks (Extended)',
    caption: 'Fish stocks are a sustainable resource only if fish are caught no faster than they are replaced. They are conserved by quotas, controlled net types and mesh sizes so young fish escape and can breed, closed seasons during breeding, protected areas, monitoring and education.',
    svg: svg(446, 'A fishing boat with a large-mesh net: big fish are caught while young fish swim through the mesh; a protected area where fish breed; cards for quotas, net mesh size, closed seasons and protected areas', defs, b),
    lessons: ['lesson-gis-y10-conservation', 'lesson-t20-detail-conservation-extended', 'lesson-t20-detail-conservation']};
}

/* ---------- IVF and artificial insemination (Extended) ---------- */
function ivf() {
  const p = 't20-ivf-';
  let b = '';
  const cx = [80, 222, 364, 506, 648], cy = 110;
  // 1 ovary with several follicles
  b += `<ellipse cx="${cx[0]}" cy="${cy}" rx="52" ry="36" fill="url(#${p}ov)" stroke="#b8901c" stroke-width="1.8"/>` + [[-24, -6, 13], [4, -12, 12], [26, 6, 11], [-4, 14, 10]].map(([dx, dy, r]) => `<circle cx="${cx[0] + dx}" cy="${cy + dy}" r="${r}" fill="#fff6d6" stroke="#c99a3a" stroke-width="1.3"/><circle cx="${cx[0] + dx + 3}" cy="${cy + dy - 2}" r="3.4" fill="#fffbe9" stroke="#d6b04a"/>`).join('');
  // 2 eggs collected with a needle
  b += `<path d="M${cx[1] - 60} ${cy + 40}L${cx[1] + 10} ${cy - 30}" stroke="#9aa6b0" stroke-width="4" stroke-linecap="round"/><rect x="${cx[1] + 4}" y="${cy - 60}" width="20" height="58" rx="4" transform="rotate(45 ${cx[1] + 14} ${cy - 31})" fill="#eef3f6" stroke="#8ea6b4" stroke-width="1.4"/>`;
  b += [[-30, 30], [-14, 18], [-40, 44]].map(([dx, dy]) => `<circle cx="${cx[1] + dx + 40}" cy="${cy + dy + 6}" r="7" fill="#fff8ea" stroke="#c99a5a" stroke-width="1.4"/><circle cx="${cx[1] + dx + 40}" cy="${cy + dy + 6}" r="2.4" fill="#b49ad9"/>`).join('');
  // 3 dish with eggs and sperm
  b += `<ellipse cx="${cx[2]}" cy="${cy + 10}" rx="58" ry="22" fill="url(#${p}dish)" stroke="#8ea6b4" stroke-width="1.8"/><ellipse cx="${cx[2]}" cy="${cy + 4}" rx="58" ry="22" fill="#f4f9fc" stroke="#8ea6b4" stroke-width="1.4"/>`;
  b += [[-24, 2], [8, -4], [28, 8]].map(([dx, dy]) => `<circle cx="${cx[2] + dx}" cy="${cy + 4 + dy}" r="8" fill="#fff8ea" stroke="#c99a5a" stroke-width="1.4"/>`).join('');
  const r = rng(30);
  b += Array.from({length: 14}, () => { const x = cx[2] - 44 + r() * 88, y = cy - 6 + r() * 20, a = r() * 6.28; return `<path d="M${f(x)} ${f(y)}l${f(Math.cos(a) * 8)} ${f(Math.sin(a) * 8)}" stroke="#7a9ab8" stroke-width="1.2"/><ellipse cx="${f(x)}" cy="${f(y)}" rx="2.4" ry="1.6" fill="#5a7fa8"/>`; }).join('');
  // 4 embryo develops
  const emb = (x, y, n, rr) => `<circle cx="${x}" cy="${y}" r="${rr + 4}" fill="#fff8ea" stroke="#d9c58a" stroke-width="1.2"/>` + (n === 2 ? [-1, 1].map(s => `<circle cx="${x + s * rr * .45}" cy="${y}" r="${rr * .5}" fill="#fbe6d6" stroke="#c99a5a"/>`).join('') : Array.from({length: n}, (_, i) => { const a = i / n * 6.283; return `<circle cx="${f(x + Math.cos(a) * rr * .5)}" cy="${f(y + Math.sin(a) * rr * .5)}" r="${f(rr * .42)}" fill="#fbe6d6" stroke="#c99a5a"/>`; }).join(''));
  b += emb(cx[3] - 38, cy, 2, 12) + emb(cx[3], cy, 4, 14) + emb(cx[3] + 42, cy, 8, 18);
  b += A(cx[3] - 22, cy + 30, cx[3] + 22, cy + 30, LEAD, 1.6, 7) + N(cx[3], cy + 50, 'a few days', 'middle');
  // 5 transfer into uterus
  const ux = cx[4], uy = cy;
  b += `<path d="M${ux - 46} ${uy - 34}C${ux - 46} ${uy - 48} ${ux + 46} ${uy - 48} ${ux + 46} ${uy - 34}C${ux + 46} ${uy + 6} ${ux + 22} ${uy + 36} ${ux + 12} ${uy + 50}H${ux - 12}C${ux - 22} ${uy + 36} ${ux - 46} ${uy + 6} ${ux - 46} ${uy - 34}Z" fill="url(#${p}ut)" stroke="#a8445e" stroke-width="2"/><path d="M${ux - 28} ${uy - 28}H${ux + 28}L${ux + 4} ${uy + 38}H${ux - 4}Z" fill="#fbe4ea" stroke="#d27c94" stroke-width="1.3" stroke-linejoin="round"/>`;
  b += emb(ux + 6, uy - 14, 8, 8) + `<path d="M${ux} ${uy + 90}V${uy - 4}" stroke="#9aa6b0" stroke-width="3" stroke-dasharray="4 3"/>`;
  // arrows and step text
  [0, 1, 2, 3].forEach(i => { b += A(cx[i] + 56, cy - 56, cx[i + 1] - 56, cy - 56, LEAD, 2, 8); });
  const st = [['Hormones make', 'several eggs', 'mature at once'], ['Eggs are', 'collected from', 'the ovaries'], ['Eggs and sperm', 'are mixed in a', 'dish: fertilisation'], ['Embryos', 'develop', '(they can be frozen)'], ['An embryo is put', 'into the uterus of', 'the same or another', 'female (a surrogate)']];
  st.forEach((ls, i) => { b += num(cx[i], 186, i + 1) + ls.map((s, j) => N(cx[i], 216 + j * 16, s, 'middle', {fill: j ? NOTE : INK, w: j ? 400 : 600})).join(''); });
  b += H(360, 26, 'In vitro fertilisation (IVF): fertilisation outside the body');
  // AI and why it helps conservation
  b += card(16, 290, 340, 122, '#f4f8fd', '#c9dbee', 14) + T(32, 314, 'Artificial insemination (AI)', 'start', {w: 700}) + N(32, 336, 'Sperm from a chosen male are collected and') + N(32, 354, 'placed into the female’s reproductive tract:') + N(32, 372, 'useful when animals are far apart or will not') + N(32, 390, 'mate naturally.');
  b += card(364, 290, 340, 122, '#f4faf5', '#cfe5d6', 14) + T(380, 314, 'In captive breeding', 'start', {w: 700}) + N(380, 336, 'breeders can choose the parents, to keep') + N(380, 354, 'genetic variation as high as possible, and') + N(380, 372, 'get more offspring from a valuable female.') + N(380, 390, 'IVF is not cloning: two parents are used.', 'start', {fill: ACC, w: 600});
  const defs = rad(p + 'ov', '#fff1b8', '#ebc35a') + lin(p + 'dish', '#e6eff4', '#c9d8e1') + rad(p + 'ut', '#f2a6ba', '#d0607e', .5, .35, .8);
  return {title: 'IVF and artificial insemination (Extended)',
    caption: 'In vitro fertilisation means fertilisation outside the body: eggs are collected, mixed with sperm in a dish, and the embryos are placed in the uterus of the same or another female. In artificial insemination, sperm from a chosen male are placed into a female. In captive breeding, both let breeders choose parents to keep genetic variation high.',
    svg: svg(424, 'Five steps of IVF: hormones make several eggs mature in an ovary, eggs are collected with a needle, eggs and sperm are mixed in a dish, embryos develop, and an embryo is placed in the uterus; boxes on artificial insemination and captive breeding', defs, b),
    lessons: ['lesson-gis-y11-ivf', 'lesson-t20-detail-conservation-extended']};
}

export const ART = {
  't20-eutrophication': eutrophication(),
  't20-greenhouse': greenhouse(),
  't20-fish-stocks': fishStocks(),
  't20-ivf': ivf(),
};
