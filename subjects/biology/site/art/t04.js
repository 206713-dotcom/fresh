// Fresh Biology · drawn diagrams for topic 4, Biological molecules.
import {T, N, H, L, A, AQ, pill, rad, lin, svg, f, INK, LEAD, NOTE, ACC} from './kit.js?v=2';

const ART = {};

/* ---------- how big molecules are built ---------- */
ART['t04-big-molecules'] = (() => {
  const p = 't04-big-';
  const hex = (x, y, r = 9, c = `url(#${p}glu)`) => `<polygon points="${Array.from({length: 6}, (_, k) => `${f(x + r * Math.cos(Math.PI / 6 + k * Math.PI / 3))},${f(y + r * Math.sin(Math.PI / 6 + k * Math.PI / 3))}`).join(' ')}" fill="${c}" stroke="#b5852a" stroke-width="1.3"/>`;
  const chain = (pts, r = 7) => `<path d="M${pts.map(q => q.map(f).join(' ')).join('L')}" fill="none" stroke="#b5852a" stroke-width="1.6"/>` + pts.map(([x, y]) => hex(x, y, r)).join('');
  let b = '';
  // row 1: carbohydrates
  const r1 = 88;
  b += H(100, 34, 'small units') + H(500, 34, 'large molecules');
  b += hex(64, r1, 14) + hex(104, r1 - 12, 14) + hex(104, r1 + 18, 14) + hex(140, r1 + 4, 14);
  b += T(102, r1 + 52, 'glucose', 'middle', {w: 600}) + N(102, r1 + 68, 'a simple sugar', 'middle');
  const line = (x0, y0, n, dx, dy) => Array.from({length: n}, (_, i) => [x0 + i * dx, y0 + i * dy]);
  // starch: chain with a few branches
  b += chain([[307, r1 - 10], [315, r1 + 4], [330, r1 + 4], [345, r1 + 4], [360, r1 + 4]]) + chain(line(262, r1 - 10, 8, 15, 0));
  b += T(318, r1 + 52, 'starch', 'middle', {w: 600}) + N(318, r1 + 68, 'energy store in plants', 'middle');
  // glycogen: highly branched
  const gl = [[460, r1 - 14], [474, r1 - 14], [488, r1 - 14], [502, r1 - 14], [516, r1 - 14]];
  b += chain(gl) + chain([[474, r1 - 14], [482, r1], [496, r1], [510, r1]]) + chain([[496, r1], [504, r1 + 14], [518, r1 + 14]]) + chain([[460, r1 - 14], [452, r1], [440, r1 + 8]]) + chain([[502, r1 - 14], [510, r1 - 28], [524, r1 - 28]]) + chain([[488, r1 - 14], [482, r1 - 28], [468, r1 - 32]]);
  b += T(482, r1 + 52, 'glycogen', 'middle', {w: 600}) + N(482, r1 + 68, 'energy store in animals', 'middle');
  // cellulose: straight parallel chains
  b += [-14, 0, 14].map(dy => chain(line(586, r1 + dy, 7, 15, 0))).join('');
  b += T(632, r1 + 52, 'cellulose', 'middle', {w: 600}) + N(632, r1 + 68, 'makes plant cell walls', 'middle');
  b += A(172, r1, 238, r1, ACC, 2.4, 10);
  // row 2: proteins
  const r2 = 236, aa = ['#e0614a', '#4a8fd6', '#4aa35a', '#e8b23a', '#9a6ad0'];
  b += `<line x1="20" y1="${r2 - 60}" x2="700" y2="${r2 - 60}" stroke="#e3ece6" stroke-width="1.2"/>`;
  b += [[60, r2 - 8, 0], [92, r2 + 8, 1], [124, r2 - 8, 2], [156, r2 + 8, 3], [76, r2 + 26, 4]].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="11" fill="${aa[c]}" stroke="#fff" stroke-width="1.5"/>`).join('');
  b += T(102, r2 + 58, 'amino acids', 'middle', {w: 600}) + N(102, r2 + 74, 'about 20 kinds', 'middle');
  let pp = [], seq = [0, 1, 1, 2, 3, 0, 4, 2, 1, 3, 3, 0, 4, 1, 2, 0, 3, 4, 2, 1, 0, 2];
  for (let i = 0; i < seq.length; i++) { const t = i / (seq.length - 1) * Math.PI * 3.2; pp.push([300 + i * 15.5, r2 + 22 * Math.sin(t) - 8 * Math.cos(t * 1.7)]); }
  b += `<path d="M${pp.map(q => q.map(f).join(' ')).join('L')}" fill="none" stroke="#7d8a84" stroke-width="2"/>` + pp.map(([x, y], i) => `<circle cx="${f(x)}" cy="${f(y)}" r="7.5" fill="${aa[seq[i]]}" stroke="#fff" stroke-width="1.2"/>`).join('');
  b += T(470, r2 + 58, 'protein', 'middle', {w: 600}) + N(470, r2 + 74, 'a chain of amino acids in a set order, folded into a shape', 'middle');
  b += A(172, r2, 280, r2, ACC, 2.4, 10);
  // row 3: fats and oils
  const r3 = 384;
  b += `<line x1="20" y1="${r3 - 66}" x2="700" y2="${r3 - 66}" stroke="#e3ece6" stroke-width="1.2"/>`;
  const zig = (x, y, n) => `<path d="M${x} ${y}${Array.from({length: n}, (_, i) => `l10 ${i % 2 ? 5 : -5}`).join('')}" fill="none" stroke="#c9a030" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`;
  b += `<rect x="40" y="${r3 - 34}" width="14" height="64" rx="5" fill="url(#${p}gly)" stroke="#2f6f8e" stroke-width="1.4"/>` + T(47, r3 + 48, 'glycerol', 'middle', {w: 600});
  b += T(70, r3 + 4, '+', 'middle', {size: 20});
  b += [-24, 0, 24].map(dy => zig(86, r3 + dy, 8)).join('') + T(130, r3 + 48, '3 fatty acids', 'middle', {w: 600});
  b += `<rect x="300" y="${r3 - 34}" width="14" height="64" rx="5" fill="url(#${p}gly)" stroke="#2f6f8e" stroke-width="1.4"/>` + [-24, 0, 24].map(dy => `<path d="M314 ${r3 + dy}h6" stroke="#7d8a84" stroke-width="2"/>` + zig(320, r3 + dy, 14)).join('');
  b += T(390, r3 + 48, 'fat or oil', 'middle', {w: 600});
  b += A(186, r3, 280, r3, ACC, 2.4, 10);
  // elements
  b += `<rect x="512" y="${r3 - 44}" width="192" height="96" rx="12" fill="#f4f9f5" stroke="#d6e7db" stroke-width="1.2"/>` + T(608, r3 - 20, 'elements', 'middle', {w: 600, size: 14, fill: ACC});
  b += N(526, r3 + 2, 'carbohydrates, fats: C, H, O', 'start', {fill: INK}) + N(526, r3 + 20, 'proteins: C, H, O, N', 'start', {fill: INK}) + N(526, r3 + 36, 'and some contain S', 'start');
  b += N(205, r1 - 8, 'joined', 'middle', {fill: ACC}) + N(226, r2 - 8, 'joined', 'middle', {fill: ACC}) + N(233, r3 - 8, 'joined', 'middle', {fill: ACC});
  b += pill(360, 460, 'digestion breaks large molecules back down into these small units', 520, {size: 14});
  const defs = rad(p + 'glu', '#fff1c4', '#eec05a') + lin(p + 'gly', '#cfe7f3', '#7fb6d4', false);
  return {title: 'How large molecules are built', svg: svg(484, 'Glucose molecules join to make starch, glycogen and cellulose; amino acids join to make a protein; glycerol and three fatty acids join to make a fat or oil', defs, b),
    caption: 'Starch, glycogen and cellulose are made from many glucose molecules joined together. Proteins are chains of amino acids. Fats and oils are made from fatty acids and glycerol. Carbohydrates and fats contain carbon, hydrogen and oxygen; proteins also contain nitrogen, and some contain sulfur.',
    lessons: ['lesson-gis-y9-big-molecules', 'lesson-t04-detail-molecules', 'lesson-t04']};
})();

/* ---------- DNA double helix and base pairing ---------- */
ART['t04-dna'] = (() => {
  const p = 't04-dna-';
  const col = {A: '#e0614a', T: '#e8b23a', C: '#4a8fd6', G: '#4aa35a'}, pair = {A: 'T', T: 'A', C: 'G', G: 'C'};
  const cx = 150, R = 52, k = Math.PI * 2 / 150, y0 = 40, y1 = 380;
  const X = (y, ph) => cx + R * Math.sin(k * (y - y0) + ph);
  const front = (y, ph) => Math.cos(k * (y - y0) + ph) > 0;
  let back = '', fr = '', rungs = '';
  for (const ph of [0, Math.PI]) for (let y = y0; y < y1; y += 3) {
    const seg = `<path d="M${f(X(y, ph))} ${y}L${f(X(y + 3, ph))} ${y + 3}" stroke="${ph ? '#5d7fb0' : '#7a5bb0'}" stroke-width="7" stroke-linecap="round"/>`;
    if (front(y + 1.5, ph)) fr += seg; else back += `<g opacity=".45">${seg}</g>`;
  }
  const seq = 'ATCGGATCTAGC';
  [...seq].forEach((c, i) => { const y = y0 + 12 + i * 28, a = X(y, 0), bx = X(y, Math.PI), m = (a + bx) / 2;
    rungs += `<path d="M${f(a)} ${y}L${f(m)} ${y}" stroke="${col[c]}" stroke-width="5"/><path d="M${f(m)} ${y}L${f(bx)} ${y}" stroke="${col[pair[c]]}" stroke-width="5"/>`; });
  let b = back + rungs + fr;
  b += H(150, 24, 'a double helix');
  b += L(250, 90, 'start', X(70, 0) + 2, 70, 'two strands', {size: 14, note: 'coiled round'}) + N(250, 122, 'each other', 'start');
  b += L(250, 200, 'start', cx + 10, 208, 'pairs of bases', {size: 14});
  // ladder
  const lx = 470, rx = 650;
  b += H(560, 24, 'unwound: the bases pair up');
  b += `<rect x="${lx - 14}" y="44" width="14" height="330" rx="6" fill="url(#${p}bb)"/><rect x="${rx}" y="44" width="14" height="330" rx="6" fill="url(#${p}bb2)"/>`;
  const lseq = 'ATCGGATC';
  [...lseq].forEach((c, i) => { const y = 66 + i * 40, m = (lx + rx) / 2, q = pair[c];
    b += `<rect x="${lx}" y="${y - 11}" width="${m - lx - 5}" height="22" rx="4" fill="${col[c]}" fill-opacity=".85"/><rect x="${m + 5}" y="${y - 11}" width="${rx - m - 5}" height="22" rx="4" fill="${col[q]}" fill-opacity=".85"/>`
      + `<path d="M${m - 4} ${y - 5}h8M${m - 4} ${y}h8M${m - 4} ${y + 5}h8" stroke="${LEAD}" stroke-width="1.1"/>`
      + T(lx + 22, y + 5, c, 'middle', {w: 700, size: 15, fill: '#fff'}) + T(rx - 22, y + 5, q, 'middle', {w: 700, size: 15, fill: '#fff'}); });
  b += L(400, 118, 'end', lx - 6, 120, 'strand', {size: 14}) + L(400, 186, 'end', lx + 20, 186, 'base', {size: 14}) + L(400, 254, 'end', (lx + rx) / 2, 252, 'bonds between', {size: 14}) + N(400, 270, 'the bases hold', 'end') + N(400, 286, 'the strands together', 'end');
  b += pill(560, 400, 'A pairs with T;  C pairs with G', 250, {size: 15});
  b += N(150, 404, 'the order of bases carries the genetic code', 'middle');
  const defs = lin(p + 'bb', '#b49ad9', '#7a5bb0', false) + lin(p + 'bb2', '#8faad0', '#5d7fb0', false);
  return {title: 'DNA structure (Extended)', svg: svg(424, 'A DNA double helix of two coiled strands joined by pairs of bases, and the same molecule unwound like a ladder showing A paired with T and C paired with G', defs, b),
    caption: 'DNA is made of two strands coiled together to form a double helix. Each strand contains chemicals called bases. Bonds between pairs of bases hold the strands together, and the bases always pair the same way: A with T, and C with G.',
    lessons: ['lesson-t04-detail-dna', 'lesson-t04'], replaces: ['dna']};
})();

/* ---------- the DCPIP test for vitamin C ---------- */
ART['t04-dcpip'] = (() => {
  const p = 't04-dcp-';
  const tube = (x, top, bot, liq, fill) => { const r = 15;
    return `<path d="M${x - r} ${top}V${bot - r}A${r} ${r} 0 0 0 ${x + r} ${bot - r}V${top}" fill="#f4fafd" fill-opacity=".7"/>`
      + `<path d="M${x - r + 2} ${liq + 3}Q${x} ${liq - 2} ${x + r - 2} ${liq + 3}V${bot - r}A${r - 2} ${r - 2} 0 0 1 ${x - r + 2} ${bot - r}Z" fill="${fill}"/>`
      + `<path d="M${x - r} ${top}V${bot - r}A${r} ${r} 0 0 0 ${x + r} ${bot - r}V${top}" fill="none" stroke="#8fb7cf" stroke-width="1.8"/><path d="M${x - r - 3} ${top}h${2 * r + 6}" stroke="#8fb7cf" stroke-width="2.5" stroke-linecap="round"/><path d="M${x - 9} ${top + 10}V${bot - 22}" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>`; };
  let b = '';
  // syringe or pipette adding juice
  b += `<rect x="58" y="22" width="24" height="90" rx="3" fill="url(#${p}glass)" stroke="#8fb7cf" stroke-width="1.6"/><rect x="61" y="58" width="18" height="52" fill="#f6c45a" opacity=".8"/>` + [36, 52, 68, 84, 100].map(y => `<path d="M58 ${y}h8" stroke="#6b8a9c" stroke-width="1"/>`).join('') + `<rect x="64" y="10" width="12" height="14" rx="2" fill="#8a96a2"/><path d="M66 112L70 132L74 112Z" fill="url(#${p}glass)" stroke="#8fb7cf" stroke-width="1.4"/><circle cx="70" cy="142" r="3.4" fill="#f6c45a"/>`;
  b += tube(70, 156, 300, 250, `url(#${p}blue)`);
  b += L(130, 50, 'start', 82, 70, 'fruit juice', {size: 14, note: 'added one drop at a time'}) + L(130, 268, 'start', 84, 276, '1 cm³ DCPIP', {size: 14, note: 'blue'});
  b += N(130, 300, 'shake after each drop', 'start');
  // colour change
  const xs = [330, 400, 470];
  b += H(400, 40, 'as vitamin C is added');
  b += tube(xs[0], 70, 214, 150, `url(#${p}blue)`) + tube(xs[1], 70, 214, 142, `url(#${p}pale)`) + tube(xs[2], 70, 214, 134, `url(#${p}clear)`);
  b += A(xs[0] + 20, 120, xs[1] - 20, 120, LEAD, 1.8, 8) + A(xs[1] + 20, 120, xs[2] - 20, 120, LEAD, 1.8, 8);
  b += T(xs[0], 238, 'blue', 'middle', {w: 600, fill: '#2f5fb8'}) + T(xs[1], 238, 'paler', 'middle', {w: 600, fill: '#6f86b8'}) + T(xs[2], 238, 'colourless', 'middle', {w: 600, fill: NOTE});
  b += N(400, 262, 'DCPIP is decolourised by vitamin C', 'middle');
  // comparing juices
  b += H(612, 40, 'comparing juices');
  b += N(612, 58, 'volume to decolourise 1 cm³', 'middle') + N(612, 74, '(illustrative values)', 'middle');
  const bx = 556, sc = 22;
  [['juice A', 2.0, 112], ['juice B', 5.0, 172]].forEach(([n, v, y]) => { b += T(bx - 8, y + 6, n, 'end', {size: 14}) + `<rect x="${bx}" y="${y - 12}" width="${v * sc}" height="24" rx="5" fill="#f6c45a" stroke="#c99a2a" stroke-width="1.2"/>` + T(bx + v * sc + 6, y + 5, v.toFixed(1) + ' cm³', 'start', {size: 13, w: 600}); });
  b += N(612, 214, 'juice A needed less, so it', 'middle', {fill: INK}) + N(612, 230, 'has more vitamin C', 'middle', {fill: INK});
  b += pill(400, 336, 'the less juice needed to decolourise the DCPIP, the more vitamin C it contains', 600, {size: 14});
  const defs = lin(p + 'blue', '#5a8fe0', '#2a5fb8', false) + lin(p + 'pale', '#b9cdf0', '#8aa6dc', false) + lin(p + 'clear', '#fbfdfe', '#e8f0f4', false) + lin(p + 'glass', '#f4fafd', '#dcecf5', false);
  return {title: 'Testing for vitamin C with DCPIP', svg: svg(358, 'Fruit juice added drop by drop to 1 cubic centimetre of blue DCPIP, which turns paler and then colourless; juice A needs 2.0 cubic centimetres and juice B 5.0, so juice A has more vitamin C', defs, b),
    caption: 'DCPIP is a blue solution that loses its colour when vitamin C is added. Add the juice a drop at a time to a fixed volume of DCPIP, shaking after each drop, until it is colourless. Keep the DCPIP volume and concentration the same for each juice.',
    lessons: ['lesson-gis-y9-vitamin-c', 'lesson-t04-detail-food-tests']};
})();

export {ART};
