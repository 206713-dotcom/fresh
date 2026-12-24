// Fresh Biology · Topic 10 Diseases and immunity: drawn, labelled diagrams (kit.js; see index.js).
import {T, N, H, L, A, AQ, BA, pill, rad, lin, svg, rng, f, INK, LEAD, NOTE, ACC} from './kit.js?v=2';

// smooth closed curve through points (Catmull-Rom)
const smooth = pts => {
  const n = pts.length, P = i => pts[(i + n) % n];
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < n; i++) {
    const [p0, p1, p2, p3] = [P(i - 1), P(i), P(i + 1), P(i + 2)];
    d += `C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d + 'Z';
};
// a blob: radius r, wobble w, or a radius function of angle
const blob = (cx, cy, r, w, seed, n = 14, rf) => { const R = rng(seed); return smooth(Array.from({length: n}, (_, i) => { const a = i / n * Math.PI * 2, rr = (rf ? rf(a) : r) * (1 + (R() - .5) * w); return [cx + rr * Math.cos(a), cy + rr * Math.sin(a)]; })); };

const AB = '#2f6fb0';
// an antibody: fork at (x,y), turned by rot degrees; kind 's' (square cup) or 't' (V cup)
function antibody(x, y, rot, kind = 's', c = AB, s = 1) {
  const cup = (tx, ty) => {
    const l = Math.hypot(tx, ty), dx = tx / l, dy = ty / l, nx = -dy, ny = dx;
    return kind === 's'
      ? `M${f(tx + nx * 5 + dx * 7)} ${f(ty + ny * 5 + dy * 7)}L${f(tx + nx * 5)} ${f(ty + ny * 5)}L${f(tx - nx * 5)} ${f(ty - ny * 5)}L${f(tx - nx * 5 + dx * 7)} ${f(ty - ny * 5 + dy * 7)}`
      : `M${f(tx + nx * 5 + dx * 6)} ${f(ty + ny * 5 + dy * 6)}L${f(tx)} ${f(ty)}L${f(tx - nx * 5 + dx * 6)} ${f(ty - ny * 5 + dy * 6)}`;
  };
  return `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${s})"><path d="M0 18V0L-10 -12M0 0L10 -12${cup(-10, -12)}${cup(10, -12)}" fill="none" stroke="${c}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="miter"/></g>`;
}
// an antibody bound by its left arm to an antigen at surface point (sx,sy), outward normal (ux,uy)
function bound(sx, sy, ux, uy, kind = 's', arm = -1, s = 1) {
  const tip = [sx + ux * 8, sy + uy * 8], la = Math.atan2(-12, 10 * arm), ta = Math.atan2(-uy, -ux), th = ta - la;
  const ax = 10 * arm * s, ay = -12 * s, rx = ax * Math.cos(th) - ay * Math.sin(th), ry = ax * Math.sin(th) + ay * Math.cos(th);
  return antibody(tip[0] - rx, tip[1] - ry, th * 180 / Math.PI, kind, AB, s);
}
// antigen knob at surface point, normal (ux,uy): square or triangle
function knob(sx, sy, ux, uy, kind, c, st) {
  const nx = -uy, ny = ux;
  const p = kind === 's'
    ? [[sx + nx * 3.5 - ux, sy + ny * 3.5 - uy], [sx + nx * 3.5 + ux * 6.5, sy + ny * 3.5 + uy * 6.5], [sx - nx * 3.5 + ux * 6.5, sy - ny * 3.5 + uy * 6.5], [sx - nx * 3.5 - ux, sy - ny * 3.5 - uy]]
    : [[sx + nx * 4.5 - ux, sy + ny * 4.5 - uy], [sx + ux * 7, sy + uy * 7], [sx - nx * 4.5 - ux, sy - ny * 4.5 - uy]];
  return `<polygon points="${p.map(q => q.map(f).join(',')).join(' ')}" fill="${c}" stroke="${st}" stroke-width="1.1" stroke-linejoin="round"/>`;
}
// a lymphocyte: round, with a large nucleus
const lympho = (x, y, r, p, mark) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${p}ly)" stroke="#8f78bb" stroke-width="1.8"/><circle cx="${x + r * .05}" cy="${y + r * .04}" r="${f(r * .74)}" fill="url(#${p}lyn)"/>` + (mark ? T(x + r * .05, y + r * .04 + 6, mark, 'middle', {w: 700, fill: '#fff', size: 17}) : '');
const lyDefs = p => rad(p + 'ly', '#f8f4fd', '#dcd0ee') + rad(p + 'lyn', '#9c82cf', '#6a4ca5', .4, .35, .8);

const ART = {};

/* ---------- antibodies, antigens and phagocytes ---------- */
ART['t10-antibodies'] = (() => {
  const p = 't10-ab-';
  let b = '';
  // 1 lymphocyte releasing antibodies
  b += H(110, 28, '1  A lymphocyte');
  b += lympho(90, 120, 46, p);
  b += antibody(158, 82, 60) + antibody(170, 122, 90) + antibody(156, 162, 120) + antibody(200, 98, 75, 's', AB, .9) + antibody(204, 146, 105, 's', AB, .9);
  b += L(30, 206, 'start', 66, 158, 'lymphocyte', {note: 'a white blood cell'});
  b += L(166, 206, 'start', 160, 170, 'antibodies', {note: 'proteins, not cells'});
  // 2 antibodies fit antigens of one shape
  b += H(372, 28, '2  Antibodies fit antigens');
  const bx = 372, by = 122, bw = 132, bh = 62;
  b += `<rect x="${bx - bw / 2}" y="${by - bh / 2}" width="${bw}" height="${bh}" rx="31" fill="url(#${p}bac)" stroke="#3f7a2c" stroke-width="1.8"/><path d="M${bx - 40} ${by - 6}h60M${bx - 24} ${by + 10}h56" stroke="#3f7a2c" stroke-width="1.2" opacity=".5"/>`;
  const sites = [];
  for (const x of [-40, -8, 24]) { sites.push([bx + x, by - bh / 2, 0, -1]); sites.push([bx + x + 14, by + bh / 2, 0, 1]); }
  sites.push([bx + bw / 2, by, 1, 0], [bx - bw / 2, by, -1, 0]);
  for (const [sx, sy, ux, uy] of sites) b += knob(sx, sy, ux, uy, 's', '#f0b43c', '#a87a10');
  b += bound(bx - 40, by - bh / 2, 0, -1, 's', 1) + bound(bx + 24, by - bh / 2, 0, -1, 's', -1) + bound(bx - 8, by - bh / 2, 0, -1, 's', 1) + bound(bx - bw / 2, by, -1, 0, 's', 1);
  b += L(462, 156, 'start', bx + bw / 2 + 5, by, 'antigen', {note: 'on the pathogen'});
  b += L(462, 66, 'start', 422, 62, 'antibody');
  b += N(372, 188, 'binding site has a complementary', 'middle', {fill: INK}) + N(372, 204, 'shape: it fits like a key in a lock', 'middle', {fill: INK});
  // 3 a different pathogen: no fit
  b += H(616, 28, '3  A different antigen');
  const vx = 618, vy = 112, vr = 34;
  b += `<circle cx="${vx}" cy="${vy}" r="${vr}" fill="url(#${p}vir)" stroke="#9a4f7d" stroke-width="1.8"/><circle cx="${vx}" cy="${vy}" r="${vr * .5}" fill="none" stroke="#9a4f7d" stroke-width="1.2" stroke-dasharray="3 4" opacity=".7"/>`;
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2 + .2; b += knob(vx + vr * Math.cos(a), vy + vr * Math.sin(a), Math.cos(a), Math.sin(a), 't', '#5fb5a8', '#2f7a70'); }
  b += antibody(548, 66, 48);
  b += `<path d="M565 56l10 10M575 56l-10 10" stroke="#c8443a" stroke-width="2.6" stroke-linecap="round"/>`;
  b += N(616, 192, 'the antibody does not fit,', 'middle', {fill: INK}) + N(616, 208, 'so a different one is needed', 'middle', {fill: INK});
  b += `<line x1="24" y1="248" x2="696" y2="248" stroke="#e3ece6" stroke-width="1.2"/>`;
  // 4 phagocytosis
  b += H(360, 276, '4  A phagocyte engulfs and digests the marked pathogen');
  const bac = (x, y, rot, s = .5) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><rect x="-33" y="-15" width="66" height="30" rx="15" fill="url(#${p}bac)" stroke="#3f7a2c" stroke-width="3"/></g>`;
  const nuc = (x, y) => `<path d="${blob(x - 10, y, 9, .2, 3, 8)}${blob(x + 6, y - 7, 8, .2, 4, 8)}${blob(x + 8, y + 10, 8, .2, 5, 8)}" fill="#7a5bb0" opacity=".85"/>`;
  // a: pseudopodia close around it
  const ax = 120, ay = 358;
  b += `<path d="${blob(ax, ay, 52, .08, 11, 18, a => { const d = Math.atan2(Math.sin(a), Math.cos(a)); return Math.abs(d) < .3 ? 20 : Math.abs(d) < .62 ? 76 : 50; })}" fill="url(#${p}ph)" stroke="#8f78bb" stroke-width="1.8"/>`;
  b += nuc(ax - 18, ay) + bac(ax + 48, ay, 0, .6) + knob(ax + 48, ay - 9, 0, -1, 's', '#f0b43c', '#a87a10') + knob(ax + 68, ay, 1, 0, 's', '#f0b43c', '#a87a10') + bound(ax + 68, ay, 1, 0, 's', -1, .8);
  b += N(ax, 438, 'it flows round the pathogen', 'middle', {fill: INK});
  b += BA(222, 358, 258, 358, 12, '#cfe0d6');
  // b: in a vacuole
  const cx2 = 352;
  b += `<path d="${blob(cx2, ay, 56, .12, 21, 16)}" fill="url(#${p}ph)" stroke="#8f78bb" stroke-width="1.8"/>` + nuc(cx2 - 24, ay - 6);
  b += `<circle cx="${cx2 + 18}" cy="${ay + 8}" r="22" fill="#f6eecb" stroke="#b8a46a" stroke-width="1.4"/>` + bac(cx2 + 18, ay + 8, -20, .48);
  b += L(cx2 + 74, ay - 44, 'start', cx2 + 32, ay - 8, 'vacuole', {size: 14});
  b += N(cx2, 438, 'it is taken in, inside a vacuole', 'middle', {fill: INK});
  b += BA(436, 358, 480, 358, 12, '#cfe0d6');
  // c: digested
  const cx3 = 580;
  b += `<path d="${blob(cx3, ay, 56, .12, 31, 16)}" fill="url(#${p}ph)" stroke="#8f78bb" stroke-width="1.8"/>` + nuc(cx3 - 24, ay - 6);
  b += `<circle cx="${cx3 + 18}" cy="${ay + 8}" r="22" fill="#f6eecb" stroke="#b8a46a" stroke-width="1.4"/>`;
  const R = rng(7); for (let i = 0; i < 9; i++) b += `<circle cx="${f(cx3 + 18 + (R() - .5) * 26)}" cy="${f(ay + 8 + (R() - .5) * 26)}" r="${f(1.8 + R() * 2)}" fill="#7cc36a" stroke="#3f7a2c" stroke-width=".8"/>`;
  b += L(cx3 + 76, ay - 44, 'start', cx3 + 30, ay - 2, 'enzymes', {size: 14, note: 'digest it'});
  b += N(cx3, 438, 'enzymes digest the pathogen', 'middle', {fill: INK});
  const defs = lyDefs(p) + rad(p + 'bac', '#a8dc90', '#62a84c') + rad(p + 'vir', '#f6d6e8', '#d79abd') + rad(p + 'ph', '#f8f4fd', '#ddd0ef', .45, .4, .8);
  return {title: 'Antibodies fit antigens (Extended)', caption: 'Each pathogen has antigens with their own shape. Lymphocytes make antibodies with a complementary shape that fits one kind of antigen. Antibodies destroy pathogens directly or mark them, so that phagocytes engulf them and digest them with enzymes.',
    svg: svg(452, 'A lymphocyte releasing Y-shaped antibodies; antibodies fitting square antigens on a bacterium but not triangular antigens on a different pathogen; a phagocyte engulfing a marked bacterium, enclosing it in a vacuole and digesting it', defs, b),
    lessons: ['lesson-t10-detail-immunity', 'lesson-gis-y10-active-immunity', 'lesson-t10', 'lesson-t10-detail-defences']};
})();

/* ---------- primary and secondary response ---------- */
ART['t10-immune-response'] = (() => {
  const p = 't10-ir-';
  const X0 = 96, X1 = 690, Y0 = 318, Y1 = 50;
  let b = `<rect x="${X0}" y="${Y1}" width="${X1 - X0}" height="${Y0 - Y1}" fill="#fbfdfb"/>`;
  for (let i = 1; i < 5; i++) b += `<line x1="${X0}" y1="${Y0 - i * 54}" x2="${X1}" y2="${Y0 - i * 54}" stroke="#e7efe9" stroke-width="1"/>`;
  // curves (illustrative)
  const prim = `M${X0} ${Y0}L150 ${Y0}C176 ${Y0} 188 ${Y0 - 4} 204 ${Y0 - 26}C220 ${Y0 - 50} 232 ${Y0 - 62} 248 ${Y0 - 62}C266 ${Y0 - 62} 282 ${Y0 - 40} 310 ${Y0 - 22}C334 ${Y0 - 10} 360 ${Y0 - 8} 392 ${Y0 - 8}`;
  const sec = `M392 ${Y0 - 8}C404 ${Y0 - 8} 410 ${Y0 - 30} 420 ${Y0 - 110}C430 ${Y0 - 196} 444 ${Y0 - 232} 470 ${Y0 - 234}C512 ${Y0 - 236} 560 ${Y0 - 214} 610 ${Y0 - 190}C640 ${Y0 - 176} 668 ${Y0 - 166} ${X1} ${Y0 - 160}`;
  b += `<path d="${prim}L392 ${Y0}Z" fill="#cfe3f6" opacity=".55"/><path d="${sec}L${X1} ${Y0}L392 ${Y0}Z" fill="#cfe9d6" opacity=".6"/>`;
  b += `<path d="${prim}" fill="none" stroke="${AB}" stroke-width="3.2" stroke-linecap="round"/><path d="${sec}" fill="none" stroke="${ACC}" stroke-width="3.4" stroke-linecap="round"/>`;
  // axes
  b += `<path d="M${X0} ${Y1 - 8}V${Y0}H${X1 + 8}" fill="none" stroke="${INK}" stroke-width="1.8"/>` + A(X0, Y1 + 2, X0, Y1 - 12, INK, 1.8, 9) + A(X1, Y0, X1 + 14, Y0, INK, 1.8, 9);
  b += `<g transform="translate(40 ${(Y0 + Y1) / 2}) rotate(-90)">${T(0, 0, 'antibody concentration', 'middle', {w: 600})}${N(0, 17, 'in the blood', 'middle')}</g>`;
  b += T((X0 + X1) / 2, Y0 + 54, 'time', 'middle', {w: 600});
  // exposures
  for (const [x, l1, l2, a] of [[150, 'first exposure', 'infection or vaccine', 'middle'], [392, 'second exposure', 'same antigen', 'end']]) {
    b += `<line x1="${x}" y1="${Y0 + 4}" x2="${x}" y2="${Y0 + 14}" stroke="${INK}" stroke-width="1.8"/>` + A(x, Y0 - 76, x, Y0 - 16, '#c8443a', 2.2, 9);
    const tx = a === 'end' ? x + 8 : x + 14;
    b += T(tx, Y0 - 98, l1, a, {w: 600, size: 14}) + N(tx, Y0 - 82, l2, a);
  }
  b += T(150, Y0 + 30, 'antigen enters', 'middle', {size: 13, fill: NOTE}) + T(392, Y0 + 30, 'antigen enters again', 'middle', {size: 13, fill: NOTE});
  // annotations
  b += T(248, 150, 'primary response', 'middle', {w: 600, fill: AB}) + N(248, 168, 'slow to start, few antibodies;', 'middle') + N(248, 184, 'you may become ill', 'middle');
  b += T(570, 186, 'secondary response', 'middle', {w: 600, fill: '#1f6b38'}) + N(570, 206, 'memory cells: antibodies are', 'middle', {fill: INK}) + N(570, 222, 'made faster, in larger amounts', 'middle', {fill: INK}) + N(570, 238, 'and for longer, so the pathogen', 'middle', {fill: INK}) + N(570, 254, 'is destroyed before illness', 'middle', {fill: INK});
  return {title: 'Primary and secondary responses (Extended)', caption: 'The first time an antigen enters the body, lymphocytes take time to make antibodies, and memory cells are made. The second time, memory cells cause a faster, larger response, so the pathogen is destroyed before it causes illness. The curves show illustrative values.',
    svg: svg(392, 'Graph of antibody concentration in the blood against time: a small, slow primary response after the first exposure and a much faster, larger secondary response after a second exposure to the same antigen', '', b),
    lessons: ['lesson-gis-y10-active-immunity', 'lesson-t10-detail-immunity', 'lesson-gis-y10-vaccination']};
})();

/* ---------- vaccination ---------- */
ART['t10-vaccination'] = (() => {
  const p = 't10-vac-';
  let b = '';
  const cards = [[20, 'Vaccine', 'weakened or dead', 'pathogens, or antigens'], [194, 'Lymphocytes', 'recognise the antigens', 'and respond'], [368, 'Antibodies', 'made against those', 'antigens'], [542, 'Memory cells', 'stay in the blood:', 'long-term immunity']];
  cards.forEach(([x, t, n1, n2], i) => {
    b += `<rect x="${x}" y="34" width="158" height="196" rx="16" fill="#fff" stroke="#cfe0d6" stroke-width="1.5"/>`;
    b += `<circle cx="${x + 22}" cy="56" r="12" fill="${ACC}"/>` + T(x + 22, 61, String(i + 1), 'middle', {w: 700, fill: '#fff', size: 14});
    b += T(x + 79, 183, t, 'middle', {w: 600}) + N(x + 79, 201, n1, 'middle', {size: 12.5}) + N(x + 79, 217, n2, 'middle', {size: 12.5});
  });
  for (const x of [178, 352, 526]) b += A(x - 2, 132, x + 18, 132, ACC, 2.4, 9);
  // 1 syringe with antigen particles
  b += `<g transform="translate(96 100) rotate(-30)"><rect x="-44" y="-11" width="68" height="22" rx="3" fill="url(#${p}glass)" stroke="#6f8a9c" stroke-width="1.5"/><rect x="-30" y="-8" width="52" height="16" fill="#f3e3a6" opacity=".7"/><path d="M-44 -14V14M-44 0H-62M-62 -10V10" stroke="#6f8a9c" stroke-width="3" stroke-linecap="round"/><path d="M24 -4H34V4H24M34 0H58" stroke="#6f8a9c" stroke-width="2" stroke-linecap="round" fill="#e9eef2"/>`;
  b += [[-20, -2], [-6, 3], [8, -3]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#bfa0d6" stroke="#7a5bb0" stroke-width="1"/>`).join('') + '</g>';
  // 2 lymphocyte meeting an antigen
  b += `<circle cx="234" cy="110" r="30" fill="url(#${p}ly)" stroke="#8f78bb" stroke-width="1.8"/><circle cx="235" cy="111" r="22" fill="url(#${p}lyn)"/>`;
  b += `<circle cx="300" cy="96" r="13" fill="#bfa0d6" stroke="#7a5bb0" stroke-width="1.4"/>`;
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; b += knob(300 + 13 * Math.cos(a), 96 + 13 * Math.sin(a), Math.cos(a), Math.sin(a), 's', '#f0b43c', '#a87a10'); }
  b += `<path d="M266 104Q274 98 282 98" fill="none" stroke="${LEAD}" stroke-width="1.6" stroke-dasharray="3 3"/>`;
  b += N(300, 136, 'antigen', 'middle');
  // 3 lymphocyte making antibodies
  b += `<circle cx="408" cy="112" r="30" fill="url(#${p}ly)" stroke="#8f78bb" stroke-width="1.8"/><circle cx="409" cy="113" r="22" fill="url(#${p}lyn)"/>`;
  b += antibody(462, 80, 70) + antibody(474, 114, 95) + antibody(456, 138, 120) + antibody(496, 90, 80, 's', AB, .8) + antibody(498, 132, 110, 's', AB, .8);
  // 4 memory cells
  b += lympho(600, 96, 24, p, 'M') + lympho(660, 112, 24, p, 'M') + lympho(618, 143, 21, p, 'M');
  // later infection and passive immunity
  b += `<rect x="20" y="254" width="332" height="164" rx="16" fill="#eef6f0" stroke="#bcd9c5" stroke-width="1.2"/>`;
  b += T(36, 282, 'Later, the real pathogen enters', 'start', {w: 600});
  b += N(36, 306, 'Memory cells make the right antibodies', 'start', {fill: INK}) + N(36, 324, 'quickly and in large amounts, so the', 'start', {fill: INK}) + N(36, 342, 'pathogen is destroyed before it can', 'start', {fill: INK}) + N(36, 360, 'cause the disease.', 'start', {fill: INK});
  b += N(36, 386, 'When most people are vaccinated, the pathogen', 'start') + N(36, 402, 'cannot spread easily.', 'start');
  b += `<rect x="368" y="254" width="332" height="164" rx="16" fill="#fff7ea" stroke="#efd29b" stroke-width="1.2"/>`;
  b += T(384, 282, 'Passive immunity is different', 'start', {w: 600});
  b += N(384, 306, 'Antibodies come ready-made from another', 'start', {fill: INK}) + N(384, 324, 'individual: across the placenta, in breast', 'start', {fill: INK}) + N(384, 342, 'milk or by injection. No memory cells are', 'start', {fill: INK}) + N(384, 360, 'made, so the protection is short-term.', 'start', {fill: INK});
  b += N(384, 386, 'A vaccine contains antigens,', 'start') + N(384, 402, 'not antibodies.', 'start');
  const defs = lyDefs(p) + lin(p + 'glass', '#f5fafc', '#dbe8ef');
  return {title: 'How vaccination works (Extended)', caption: 'A vaccine contains weakened or dead pathogens, or their antigens. Lymphocytes respond by making antibodies and memory cells, without the person having the disease. Memory cells give long-term active immunity; passive immunity, from antibodies made by someone else, is short-term.',
    svg: svg(434, 'Four steps of vaccination: a syringe of weakened pathogens or antigens, a lymphocyte recognising an antigen, a lymphocyte making antibodies, and memory cells staying in the blood; below, what happens on later infection and how passive immunity differs', defs, b),
    lessons: ['lesson-gis-y10-vaccination', 'lesson-t10-detail-immunity', 'lesson-gis-y10-active-immunity']};
})();

/* ---------- cholera ---------- */
ART['t10-cholera'] = (() => {
  const p = 't10-ch-';
  let b = '';
  const X0 = 20, X1 = 386, cw = (X1 - X0) / 6;
  // lumen
  b += `<rect x="${X0}" y="36" width="${X1 - X0}" height="108" rx="6" fill="url(#${p}lum)"/>`;
  // lining cells with microvilli
  for (let i = 0; i < 6; i++) {
    const x = X0 + i * cw;
    b += `<rect x="${f(x + 1.5)}" y="150" width="${f(cw - 3)}" height="74" rx="8" fill="url(#${p}cell)" stroke="#c98a76" stroke-width="1.5"/><ellipse cx="${f(x + cw / 2)}" cy="198" rx="11" ry="9" fill="#c9b0e4" stroke="#7a5bb0" stroke-width="1.2"/>`;
    for (let k = 0; k < 6; k++) b += `<rect x="${f(x + 7 + k * 8.4)}" y="140" width="4.4" height="12" rx="2.2" fill="#f2cfc2" stroke="#c98a76" stroke-width=".8"/>`;
  }
  // capillary
  b += `<rect x="${X0}" y="244" width="${X1 - X0}" height="52" rx="26" fill="url(#${p}blood)" stroke="#a8342b" stroke-width="2"/>`;
  b += [58, 130, 230, 300, 352].map((x, i) => `<ellipse cx="${x}" cy="${270 + (i % 2 ? 6 : -6)}" rx="13" ry="8" fill="#c7352c" stroke="#9b2a22" stroke-width="1"/>`).join('');
  // bacteria and toxin
  const vib = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-14 4Q0 -10 14 4" fill="none" stroke="#3f7a2c" stroke-width="11" stroke-linecap="round"/><path d="M-14 4Q0 -10 14 4" fill="none" stroke="#9fd086" stroke-width="7.5" stroke-linecap="round"/><path d="M15 5q8 4 12 -2q4 -6 10 -2" fill="none" stroke="#3f7a2c" stroke-width="1.4"/></g>`;
  b += vib(56, 98, 10) + vib(236, 74, -8);
  const tox = (x, y) => `<path d="M${x} ${y - 6}l2 4 4.5 .5 -3.4 3 1 4.4 -4.1 -2.3 -4.1 2.3 1 -4.4 -3.4 -3 4.5 -.5Z" fill="#e9a91c" stroke="#a87a10" stroke-width=".8"/>`;
  b += [[92, 116], [108, 130], [270, 104], [270, 128], [80, 134], [372, 118]].map(([x, y]) => tox(x, y)).join('');
  b += L(104, 60, 'start', 66, 88, 'cholera bacterium', {size: 14});
  // Cl- out of the cells into the lumen
  for (const x of [302, 348]) b += A(x, 198, x, 102, '#7a5bb0', 2.6, 10) + T(x, 92, 'Cl⁻', 'middle', {w: 700, fill: '#5d3f98', size: 14});
  // water out of the blood into the lumen
  for (const x of [150, 196]) b += A(x, 264, x, 96, '#2f7fc4', 3, 11);
  b += T(173, 88, 'water', 'middle', {w: 700, fill: '#1f6fa8', size: 14});
  b += T(X0 + 4, 318, 'water moves out of the blood into the gut by osmosis', 'start', {w: 600, fill: '#1f6fa8', size: 14});
  b += L(400, 52, 'start', X1 - 4, 52, 'gut', {size: 14, note: 'small intestine'}) + L(400, 118, 'start', 377, 118, 'toxin', {size: 14});
  b += L(400, 190, 'start', X1 - 4, 190, 'lining cell', {size: 14}) + L(400, 270, 'start', X1 - 4, 270, 'blood', {size: 14, note: 'in a capillary'});
  // the chain
  b += `<rect x="502" y="32" width="202" height="290" rx="16" fill="#f7fbf8" stroke="#cfe0d6" stroke-width="1.2"/>`;
  const st = [[62, ['The bacterium releases', 'a toxin.']], [122, ['The toxin makes cells', 'secrete chloride ions', 'into the small intestine.']], [198, ['Water potential in the', 'gut falls; water follows', 'by osmosis.']], [272, ['Diarrhoea: water and', 'salts are lost from', 'the blood.']]];
  st.forEach(([y, ls], i) => {
    b += `<circle cx="520" cy="${y - 5}" r="10" fill="${ACC}"/>` + T(520, y, String(i + 1), 'middle', {w: 700, fill: '#fff', size: 13});
    ls.forEach((t, k) => b += N(537, y + k * 16, t, 'start', {fill: INK, size: 12.5}));
  });
  b += A(606, 86, 606, 102, LEAD, 1.6, 7) + A(606, 162, 606, 178, LEAD, 1.6, 7) + A(606, 238, 606, 254, LEAD, 1.6, 7);
  b += `<rect x="20" y="338" width="684" height="62" rx="16" fill="#fff7ea" stroke="#efd29b" stroke-width="1.2"/>`;
  b += T(40, 364, 'Result: dehydration and loss of salts.', 'start', {w: 600}) + N(40, 384, 'Treatment: oral rehydration therapy, a drink of water with glucose and salts to replace what is lost.', 'start', {fill: INK});
  const defs = lin(p + 'lum', '#fbf5e4', '#f3e8c6') + lin(p + 'cell', '#fbe4da', '#f2c8b8') + lin(p + 'blood', '#f6b0a8', '#e0766c');
  return {title: 'How cholera causes diarrhoea (Extended)', caption: 'Cholera bacteria in the small intestine release a toxin. The toxin causes chloride ions to be secreted into the small intestine, which lowers the water potential there, so water moves out of the blood into the gut by osmosis. The result is diarrhoea, dehydration and loss of salts from the blood.',
    svg: svg(414, 'Section through the wall of the small intestine: cholera bacteria release toxin in the gut, lining cells secrete chloride ions into the gut, and water moves out of the blood into the gut by osmosis; a numbered chain of the steps and the treatment by oral rehydration', defs, b),
    lessons: ['lesson-gis-y10-cholera', 'lesson-t10-detail-immunity', 'lesson-t10-detail-defences']};
})();

export {ART};
