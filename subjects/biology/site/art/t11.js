// Fresh Biology · Topic 11 Gas exchange in humans: drawn, labelled diagrams (kit.js; see index.js).
import {T, N, H, L, A, AQ, BA, pill, rad, lin, svg, rng, f, INK, LEAD, NOTE, ACC} from './kit.js';

const ART = {};
const smooth = (pts, closed = true) => {
  const n = pts.length, P = i => closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))];
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const [p0, p1, p2, p3] = [P(i - 1), P(i), P(i + 1), P(i + 2)];
    d += `C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d + (closed ? 'Z' : '');
};
const RIB = '#b8a888', MUS = '#c9645a';

/* ---------- the breathing system ---------- */
ART['t11-breathing-system'] = (() => {
  const p = 't11-bs-';
  const cx = 180;
  let b = '';
  // chest wall in section: intercostal muscles with ribs
  const wallL = [[124, 100], [84, 120], [56, 160], [40, 210], [34, 262], [36, 314], [42, 362]];
  for (const side of [1, -1]) {
    const pts = wallL.map(([x, y]) => [side > 0 ? x : 2 * cx - x, y]);
    b += `<path d="${smooth(pts, false)}" fill="none" stroke="#a5453c" stroke-width="11" stroke-linecap="round"/><path d="${smooth(pts, false)}" fill="none" stroke="${MUS}" stroke-width="8" stroke-linecap="round"/>`;
    pts.forEach(([x, y], i) => { if (i === 0) return; const [px, py] = pts[i - 1], a = Math.atan2(y - py, x - px) * 180 / Math.PI; b += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="12" ry="8" transform="rotate(${f(a)} ${f(x)} ${f(y)})" fill="url(#${p}bone)" stroke="${RIB}" stroke-width="1.4"/>`; });
  }
  // lungs, clipped above the diaphragm
  b += `<g clip-path="url(#${p}clip)">`;
  b += `<path d="M150 118C120 110 80 146 64 204C52 254 50 320 56 390H158C166 300 166 200 150 118Z" fill="url(#${p}lung)" stroke="#b4625c" stroke-width="2"/>`;
  b += `<path d="M210 118C240 110 280 146 296 204C308 254 310 320 304 390H236C220 340 226 320 218 306C200 296 198 270 198 240C198 190 200 150 210 118Z" fill="url(#${p}lung)" stroke="#b4625c" stroke-width="2"/>`;
  b += `<path d="M62 226Q110 214 156 172M60 292Q104 270 156 262M300 236Q254 218 206 178" fill="none" stroke="#c98078" stroke-width="1.4" opacity=".7"/>`;
  // bronchioles branching, alveoli at the tips
  const br = (x, y, a, l, d) => { if (d === 0) return `<circle cx="${f(x)}" cy="${f(y)}" r="3.4" fill="#fbe3df" stroke="#b4625c" stroke-width="1"/>`; const x2 = x + l * Math.cos(a), y2 = y + l * Math.sin(a); return `<path d="M${f(x)} ${f(y)}L${f(x2)} ${f(y2)}" stroke="#efd5cb" stroke-width="${d * 1.5 + .8}" stroke-linecap="round"/>` + br(x2, y2, a - .42, l * .72, d - 1) + br(x2, y2, a + .42, l * .72, d - 1); };
  b += br(132, 188, 2.0, 44, 4) + br(132, 188, 2.75, 30, 3) + br(132, 188, 1.45, 46, 4) + br(228, 188, 1.15, 44, 4) + br(228, 188, .45, 30, 3) + br(228, 188, 1.62, 40, 3);
  b += '</g>';
  // trachea and bronchi with cartilage
  const tr = `M${cx} 54V150M${cx} 150C${cx - 10} 160 ${cx - 30} 172 ${cx - 48} 188M${cx} 150C${cx + 10} 160 ${cx + 30} 172 ${cx + 48} 188`;
  b += `<path d="${tr}" fill="none" stroke="#c7a99a" stroke-width="24" stroke-linecap="round"/><path d="${tr}" fill="none" stroke="#f4e6dc" stroke-width="18" stroke-linecap="round"/>`;
  for (let y = 62; y < 146; y += 8.5) b += `<path d="M${cx - 10} ${f(y)}Q${cx} ${f(y + 3)} ${cx + 10} ${f(y)}" fill="none" stroke="url(#${p}cart)" stroke-width="4.5" stroke-linecap="round"/>`;
  // larynx
  b += `<path d="M${cx - 20} 22H${cx + 20}L${cx + 16} 48Q${cx} 58 ${cx - 16} 48Z" fill="url(#${p}lar)" stroke="#b49484" stroke-width="1.6" stroke-linejoin="round"/><path d="M${cx - 6} 24L${cx} 34L${cx + 6} 24" fill="none" stroke="#b49484" stroke-width="1.4"/>`;
  // diaphragm
  const dome = 'M24 372Q180 250 336 372';
  b += `<path d="${dome}" fill="none" stroke="#8f3a31" stroke-width="12" stroke-linecap="round"/><path d="${dome}" fill="none" stroke="#d9786d" stroke-width="7" stroke-linecap="round"/>`;
  // magnified alveoli
  const zx = 600, zy = 222, zr = 106;
  let z = `<rect x="${zx - zr}" y="${zy - zr}" width="${2 * zr}" height="${2 * zr}" fill="#fdf5f3"/>`;
  z += `<path d="M${zx - 120} ${zy - 70}Q${zx - 60} ${zy - 50} ${zx - 26} ${zy - 16}" fill="none" stroke="#c7a99a" stroke-width="20" stroke-linecap="round"/><path d="M${zx - 120} ${zy - 70}Q${zx - 60} ${zy - 50} ${zx - 26} ${zy - 16}" fill="none" stroke="#f4e6dc" stroke-width="14" stroke-linecap="round"/>`;
  const sacs = [[-14, 6, 24], [18, -14, 22], [30, 20, 23], [0, 38, 21], [-30, 34, 19], [44, -8, 18], [14, 54, 18], [-40, 6, 17], [52, 40, 18]];
  for (const [dx, dy, r] of sacs) z += `<circle cx="${zx + dx}" cy="${zy + dy}" r="${r}" fill="url(#${p}alv)" stroke="#c4746c" stroke-width="1.6"/>`;
  const R = rng(5);
  let cap = '';
  for (const [dx, dy, r] of sacs) for (let k = 0; k < 2; k++) { const a0 = R() * 6.28; cap += `M${f(zx + dx + r * Math.cos(a0))} ${f(zy + dy + r * Math.sin(a0))}Q${f(zx + dx + (R() - .5) * r)} ${f(zy + dy + (R() - .5) * r)} ${f(zx + dx + r * Math.cos(a0 + 2.4))} ${f(zy + dy + r * Math.sin(a0 + 2.4))}`; }
  z += `<path d="${cap}" fill="none" stroke="#d0433a" stroke-width="2.4" opacity=".75" stroke-linecap="round"/>`;
  z += `<path d="M${zx + 110} ${zy - 50}Q${zx + 70} ${zy - 40} ${zx + 58} ${zy - 12}" fill="none" stroke="#4a74c9" stroke-width="6" stroke-linecap="round"/><path d="M${zx + 110} ${zy + 90}Q${zx + 76} ${zy + 80} ${zx + 64} ${zy + 52}" fill="none" stroke="#d0433a" stroke-width="6" stroke-linecap="round"/>`;
  b += `<g clip-path="url(#${p}zc)">${z}</g><circle cx="${zx}" cy="${zy}" r="${zr}" fill="none" stroke="${LEAD}" stroke-width="1.5"/>`;
  b += L(zx - 50, zy + zr + 32, 'middle', zx - 30, zy + 34, 'alveoli', {size: 14, note: 'air sacs'});
  b += L(zx + 70, zy + zr + 32, 'middle', zx + 82, zy + 76, 'capillaries', {size: 14, note: 'blood supply'});
  b += T(zx, zy - zr - 14, 'Alveoli, magnified', 'middle', {size: 14, w: 600});
  // labels
  const lx = 356;
  b += L(lx, 34, 'start', cx + 18, 34, 'larynx') + L(lx, 84, 'start', cx + 10, 90, 'trachea', {note: 'cartilage keeps it open'}) + L(lx, 146, 'start', cx + 40, 182, 'bronchus');
  b += L(lx, 200, 'start', 266, 226, 'bronchiole') + L(lx, 246, 'start', 286, 268, 'lung') + L(lx, 292, 'start', 2 * cx - 34, 300, 'rib');
  b += L(lx, 334, 'start', 2 * cx - 38, 338, 'intercostal muscles', {note: 'between the ribs'}) + L(lx, 392, 'start', 290, 340, 'diaphragm', {note: 'a sheet of muscle'});
  const defs = rad(p + 'lung', '#f9d0cb', '#df938b', .5, .4, .8) + rad(p + 'bone', '#fffaf0', '#e6d8bb') + lin(p + 'cart', '#c9d8dc', '#9fb5bb') + lin(p + 'lar', '#f3e3d8', '#dcc2b4') + rad(p + 'alv', '#fff6f4', '#f4c2bb', .4, .35, .8)
    + `<clipPath id="${p}clip"><path d="M0 0H360V372Q180 250 0 372Z"/></clipPath><clipPath id="${p}zc"><circle cx="${zx}" cy="${zy}" r="${zr}"/></clipPath>`;
  return {title: 'The breathing system', caption: 'Air passes through the larynx, trachea, bronchi and bronchioles to the alveoli, where gas exchange happens. The lungs sit inside the ribs, which are moved by the intercostal muscles; the diaphragm, a sheet of muscle, closes the bottom of the thorax. Extended: rings of cartilage keep the trachea open.',
    svg: svg(424, 'Front view of the thorax: larynx, trachea with cartilage rings, two bronchi branching into bronchioles inside the two lungs, the ribs and intercostal muscles in section and the domed diaphragm; a magnified cluster of alveoli covered in capillaries', defs, b),
    lessons: ['lesson-gis-y11-breathing-system', 'lesson-t11', 'lesson-t11-detail-exchange'], replaces: ['lungs']};
})();

/* ---------- breathing in and out ---------- */
ART['t11-ventilation'] = (() => {
  const p = 't11-ve-';
  let b = '';
  const thorax = (cx, inn) => {
    const top = 74, gap = inn ? 26 : 21, drop = inn ? 6 : 26, Wm = inn ? 120 : 102, id = p + (inn ? 'in' : 'out');
    const ribs = Array.from({length: 6}, (_, i) => ({y: top + i * gap, w: Wm * (.6 + .4 * Math.sqrt(i / 5))}));
    const last = ribs[5], yEnd = last.y + drop + 6, ctl = inn ? yEnd - 12 : yEnd - 92;
    const dia = `M${f(cx - last.w)} ${f(yEnd)}Q${cx} ${f(ctl)} ${f(cx + last.w)} ${f(yEnd)}`;
    const r0 = ribs[0], sil = `M${cx - 12} ${top - 22}Q${f(cx - r0.w * 1.02)} ${top - 30} ${f(cx - r0.w)} ${f(r0.y + drop)}` + ribs.map(r => `L${f(cx - r.w)} ${f(r.y + drop)}`).join('') + `L${f(cx - last.w)} ${f(yEnd)}Q${cx} ${f(ctl)} ${f(cx + last.w)} ${f(yEnd)}` + ribs.slice().reverse().map(r => `L${f(cx + r.w)} ${f(r.y + drop)}`).join('') + `Q${f(cx + r0.w * 1.02)} ${top - 30} ${cx + 12} ${top - 22}Z`;
    let g = `<clipPath id="${id}"><path d="${sil}"/></clipPath>`;
    g += `<g clip-path="url(#${id})"><rect x="${cx - Wm - 10}" y="${top - 16}" width="${Wm - 2}" height="220" rx="42" fill="url(#${p}lung)" stroke="#b4625c" stroke-width="1.8"/><rect x="${cx + 12}" y="${top - 16}" width="${Wm - 2}" height="220" rx="42" fill="url(#${p}lung)" stroke="#b4625c" stroke-width="1.8"/></g>`;
    g += `<path d="${dia}" fill="none" stroke="#b4625c" stroke-width="1.8"/>`;
    // trachea and bronchi
    const tr = `M${cx} 30V${top + 2}M${cx} ${top + 2}L${cx - 22} ${top + 26}M${cx} ${top + 2}L${cx + 22} ${top + 26}`;
    g += `<path d="${tr}" stroke="#c7a99a" stroke-width="12" stroke-linecap="round" fill="none"/><path d="${tr}" stroke="#f4e6dc" stroke-width="7" stroke-linecap="round" fill="none"/>`;
    // ribs
    for (const r of ribs) for (const sd of [-1, 1]) {
      const d = `M${cx + sd * 10} ${f(r.y)}Q${f(cx + sd * r.w * .72)} ${f(r.y - 10)} ${f(cx + sd * r.w)} ${f(r.y + drop)}`;
      g += `<path d="${d}" fill="none" stroke="${RIB}" stroke-width="8" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#fbf4e4" stroke-width="4.5" stroke-linecap="round"/>`;
    }
    // diaphragm
    g += `<path d="${dia}" fill="none" stroke="#8f3a31" stroke-width="9" stroke-linecap="round"/><path d="${dia}" fill="none" stroke="#d9786d" stroke-width="5" stroke-linecap="round"/>`;
    return {g, yEnd, ctl, w: last.w, mid: (yEnd + ctl) / 2};
  };
  const c1 = 180, c2 = 540;
  b += H(c1, 22, 'Breathing in (inspiration)') + H(c2, 22, 'Breathing out (expiration)');
  b += `<line x1="360" y1="14" x2="360" y2="510" stroke="#e3ece6" stroke-width="1.2"/>`;
  const I = thorax(c1, true), O = thorax(c2, false);
  b += I.g + O.g;
  // breathing in: ribs up and out, diaphragm down
  b += BA(c1 + 112, 132, c1 + 150, 106, 9, '#2f8f4e') + BA(c1 - 112, 132, c1 - 150, 106, 9, '#2f8f4e');
  b += BA(c1, I.mid + 4, c1, I.mid + 40, 9, '#2f8f4e');
  b += A(c1 - 22, 26, c1 - 7, 50, '#2f7fc4', 2.6, 10) + A(c1 + 22, 26, c1 + 7, 50, '#2f7fc4', 2.6, 10);
  b += T(c1 + 32, 42, 'air in', 'start', {w: 600, fill: '#1f6fa8', size: 14});
  b += N(c1 + 138, 92, 'ribs up and out', 'middle', {fill: INK}) + N(c1 + 14, I.mid + 34, 'diaphragm flattens', 'start', {fill: INK});
  // breathing out
  b += BA(c2 + 140, 104, c2 + 104, 132, 9, '#c0603a') + BA(c2 - 140, 104, c2 - 104, 132, 9, '#c0603a');
  b += BA(c2, O.mid + 64, c2, O.mid + 22, 9, '#c0603a');
  b += A(c2 - 7, 50, c2 - 22, 26, '#2f7fc4', 2.6, 10) + A(c2 + 7, 50, c2 + 22, 26, '#2f7fc4', 2.6, 10);
  b += T(c2 + 32, 42, 'air out', 'start', {w: 600, fill: '#1f6fa8', size: 14});
  b += N(c2 + 122, 92, 'ribs down and in', 'middle', {fill: INK}) + N(c2 + 14, O.mid + 56, 'diaphragm domes up', 'start', {fill: INK});
  // the chains
  const chain = (cx, rows, col, bg, st) => rows.map(([t, n], i) => {
    const y = 286 + i * 40;
    return `<rect x="${cx - 160}" y="${y - 16}" width="320" height="32" rx="12" fill="${bg}" stroke="${st}" stroke-width="1.1"/>` + T(cx, y + 5, t, 'middle', {size: 13.5, w: 600}) + (i < rows.length - 1 ? A(cx, y + 17, cx, y + 24, col, 1.6, 6) : '') + (n || '');
  }).join('');
  b += chain(c1, [['external intercostal muscles contract'], ['diaphragm contracts and flattens'], ['volume of the thorax increases'], ['pressure inside falls below air pressure'], ['air flows in']], '#2f8f4e', '#eef7f0', '#bcd9c5');
  b += chain(c2, [['external intercostal muscles relax'], ['diaphragm relaxes and domes up'], ['volume of the thorax decreases'], ['pressure inside rises above air pressure'], ['air flows out']], '#c0603a', '#fdf1ea', '#efc8b4');
  b += N(c2, 486, 'In forced breathing out, the internal intercostal', 'middle') + N(c2, 502, 'muscles contract to pull the ribs down harder.', 'middle');
  b += N(c1, 486, 'The ribs move up and out, so the', 'middle') + N(c1, 502, 'thorax gets wider as well as deeper.', 'middle');
  const defs = rad(p + 'lung', '#f9d0cb', '#df938b', .5, .4, .8);
  return {title: 'Breathing in and out (Extended)', caption: 'Breathing in: the external intercostal muscles contract and pull the ribs up and out, and the diaphragm contracts and flattens, so the volume of the thorax increases, the pressure falls and air flows in. Breathing out is the reverse. The lungs do not suck air in: muscles change the volume, and the pressure change moves the air.',
    svg: svg(516, 'Two front views of the thorax: breathing in, with the ribs raised up and out and the diaphragm flattened, and breathing out, with the ribs lowered and the diaphragm domed; under each, the chain from muscles to volume, pressure and air movement', defs, b),
    lessons: ['lesson-t11-detail-ventilation', 'lesson-gis-y11-ventilation', 'lesson-gis-y11-breathing-system']};
})();

/* ---------- inspired and expired air ---------- */
ART['t11-limewater'] = (() => {
  const p = 't11-lw-';
  let b = '';
  const tube = (x, cloudy, lab, note) => {
    let g = `<path d="M${x - 26} 140V300a26 26 0 0 0 52 0V140" fill="url(#${p}glass)" stroke="#6f8a9c" stroke-width="2"/>`;
    g += `<path d="M${x - 24} 210V300a24 24 0 0 0 48 0V210Z" fill="${cloudy ? `url(#${p}milk)` : `url(#${p}clear)`}"/>`;
    g += `<rect x="${x - 30}" y="124" width="60" height="26" rx="5" fill="#9b7350" stroke="#6f4f33" stroke-width="1.4"/>`;
    g += T(x, 360, lab, 'middle', {w: 600}) + N(x, 377, note, 'middle');
    return g;
  };
  const xa = 110, xb = 300;
  b += tube(xa, false, 'A: inspired air', 'stays clear longer') + tube(xb, true, 'B: expired air', 'turns milky first');
  const gl = (d) => `<path d="${d}" fill="none" stroke="#6f8a9c" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#eef6fa" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>`;
  // A: long tube open to the air, short tube to the mouthpiece
  b += gl(`M${xa - 10} 296V96`) + gl(`M${xa + 10} 160V76H${(xa + xb) / 2 - 8}`);
  // B: long tube from the mouthpiece, short tube open
  b += gl(`M${xb - 10} 296V76H${(xa + xb) / 2 + 8}`) + gl(`M${xb + 10} 160V96`);
  // mouthpiece
  const mx = (xa + xb) / 2;
  b += gl(`M${mx - 8} 76H${mx + 8}M${mx} 76V40`) + `<rect x="${mx - 12}" y="22" width="24" height="22" rx="6" fill="#d7e6ee" stroke="#6f8a9c" stroke-width="1.6"/>`;
  b += L(mx + 30, 30, 'start', mx + 12, 32, 'mouthpiece', {size: 14});
  // bubbles
  const R = rng(3);
  for (let i = 0; i < 9; i++) { b += `<circle cx="${f(xa - 10 + (R() - .5) * 14)}" cy="${f(292 - i * 9)}" r="${f(2 + R() * 2.2)}" fill="#fff" stroke="#8fb0c0" stroke-width="1"/>`; b += `<circle cx="${f(xb - 10 + (R() - .5) * 14)}" cy="${f(292 - i * 9)}" r="${f(2 + R() * 2.2)}" fill="#fff" stroke="#b8b0a0" stroke-width="1"/>`; }
  // air paths
  b += A(xa - 10, 62, xa - 10, 90, '#2f7fc4', 2.4, 9) + T(xa - 24, 76, 'room air', 'end', {size: 13, fill: '#1f6fa8', w: 600}) + N(xa - 24, 92, 'drawn in', 'end');
  b += A(xb + 10, 92, xb + 10, 66, '#7a6a5a', 2.4, 9) + T(xb + 20, 80, 'air out', 'start', {size: 13, fill: '#5a4a3a', w: 600});
  b += L(160, 254, 'start', xa + 22, 254, 'limewater', {size: 14});
  b += N(mx, 410, 'breathe in and out gently through the mouthpiece', 'middle');
  // the table
  const tx = 408;
  b += `<rect x="${tx}" y="34" width="296" height="226" rx="16" fill="#fff" stroke="#cfe0d6" stroke-width="1.5"/>`;
  b += `<path d="M${tx} 82H${tx + 296}M${tx + 128} 46V222M${tx + 212} 46V222" stroke="#e3ece6" stroke-width="1.2"/>`;
  b += T(tx + 170, 66, 'inspired', 'middle', {w: 600}) + T(tx + 254, 66, 'expired', 'middle', {w: 600});
  const rows = [['oxygen', '21%', '16%', '#b83a2f'], ['carbon dioxide', '0.04%', '4%', '#3e4a50'], ['water vapour', 'less', 'more', '#1f6fa8']];
  rows.forEach(([g, i, e, c], k) => { const y = 116 + k * 46; b += T(tx + 14, y, g, 'start', {w: 600, fill: c, size: 14}) + T(tx + 170, y, i, 'middle', {size: 14}) + T(tx + 254, y, e, 'middle', {size: 14, w: 600}); if (k < 2) b += `<path d="M${tx + 10} ${y + 20}H${tx + 286}" stroke="#f0f4f1" stroke-width="1"/>`; });
  b += N(tx + 148, 246, 'approximate, by volume', 'middle');
  b += `<rect x="${tx}" y="276" width="296" height="118" rx="16" fill="#eef6f0" stroke="#bcd9c5" stroke-width="1.2"/>`;
  b += T(tx + 16, 302, 'Why they differ (Extended)', 'start', {w: 600, size: 14});
  b += N(tx + 16, 324, 'Oxygen diffuses into the blood and is', 'start', {fill: INK}) + N(tx + 16, 340, 'used in respiration; carbon dioxide made', 'start', {fill: INK}) + N(tx + 16, 356, 'in respiration diffuses out; water', 'start', {fill: INK}) + N(tx + 16, 372, 'evaporates from the moist alveoli.', 'start', {fill: INK});
  const defs = lin(p + 'glass', '#f7fbfd', '#e2edf3', false) + lin(p + 'clear', '#eef7fc', '#d6e9f3') + lin(p + 'milk', '#f3f1ec', '#d8d2c4');
  return {title: 'Inspired and expired air', caption: 'Breathing in draws room air through limewater A; breathing out pushes expired air through limewater B. B turns milky first because expired air contains more carbon dioxide. Use the same volume of limewater in each tube. Expired air still contains oxygen.',
    svg: svg(424, 'Two boiling tubes of limewater joined to one mouthpiece: room air is drawn through tube A when breathing in and expired air is blown through tube B, which turns milky first; a table comparing oxygen, carbon dioxide and water vapour in inspired and expired air', defs, b),
    lessons: ['lesson-gis-y11-ventilation', 'lesson-t11-detail-exchange', 'lesson-t11']};
})();

/* ---------- cilia and mucus ---------- */
ART['t11-cilia'] = (() => {
  const p = 't11-ci-';
  let b = '';
  // small trachea for orientation
  const tx = 74;
  b += `<path d="M${tx} 30V210" stroke="#c7a99a" stroke-width="40" stroke-linecap="round"/><path d="M${tx} 30V210" stroke="#f4e6dc" stroke-width="32" stroke-linecap="round"/>`;
  for (let y = 40; y < 206; y += 12) b += `<path d="M${tx - 17} ${y}Q${tx} ${y + 5} ${tx + 17} ${y}" fill="none" stroke="url(#${p}cart)" stroke-width="6" stroke-linecap="round"/>`;
  b += L(30, 250, 'start', tx - 12, 160, 'trachea', {size: 14}) + L(30, 290, 'start', tx + 8, 196, 'C-shaped rings', {size: 14, note: 'of cartilage', via: [tx + 30, 226]}).replace(/M[^"]*"/, m => m);
  b += `<rect x="${tx + 4}" y="96" width="20" height="20" fill="none" stroke="${LEAD}" stroke-width="1.4"/><path d="M${tx + 24} 96L170 40M${tx + 24} 116L170 330" stroke="${LEAD}" stroke-width="1" stroke-dasharray="4 4"/>`;
  // magnified lining
  const X0 = 170, X1 = 700;
  let z = '';
  // mucus layer
  z += `<path d="M${X0} 64H${X1}V125Q${(X0 + X1) / 2} 131 ${X0} 125Z" fill="url(#${p}muc)" opacity=".95"/>`;
  // cells
  const n = 9, cw = (X1 - X0) / n, goblet = [2, 6];
  for (let i = 0; i < n; i++) {
    const x = X0 + i * cw;
    if (goblet.includes(i)) {
      z += `<path d="M${f(x + 3)} 300V200Q${f(x + 2)} 150 ${f(x + 10)} 132H${f(x + cw - 10)}Q${f(x + cw - 2)} 150 ${f(x + cw - 3)} 200V300Z" fill="url(#${p}cell)" stroke="#b88a78" stroke-width="1.5"/>`;
      z += `<path d="M${f(x + 12)} 136Q${f(x + 4)} 190 ${f(x + cw / 2)} 224Q${f(x + cw - 4)} 190 ${f(x + cw - 12)} 136Z" fill="url(#${p}gob)" stroke="#8aa0b8" stroke-width="1.2"/>`;
      for (let k = 0; k < 6; k++) z += `<circle cx="${f(x + cw / 2 + (k % 3 - 1) * 9)}" cy="${f(160 + Math.floor(k / 3) * 22)}" r="5" fill="#f4f8fc" stroke="#9fb3c8" stroke-width=".8"/>`;
      z += `<path d="M${f(x + cw / 2)} 134Q${f(x + cw / 2 + 4)} 126 ${f(x + cw / 2 - 2)} 116" fill="none" stroke="#9fb3c8" stroke-width="5" stroke-linecap="round" opacity=".9"/>`;
      z += `<ellipse cx="${f(x + cw / 2)}" cy="262" rx="12" ry="9" fill="#c9b0e4" stroke="#7a5bb0" stroke-width="1.2"/>`;
    } else {
      z += `<rect x="${f(x + 2)}" y="132" width="${f(cw - 4)}" height="168" rx="8" fill="url(#${p}cell)" stroke="#b88a78" stroke-width="1.5"/><ellipse cx="${f(x + cw / 2)}" cy="240" rx="12" ry="16" fill="#c9b0e4" stroke="#7a5bb0" stroke-width="1.2"/>`;
      for (let k = 0; k < 8; k++) { const cx0 = x + 8 + k * (cw - 16) / 7; z += `<path d="M${f(cx0)} 132q2 -8 7 -14q3 -4 5 -6" fill="none" stroke="#7a9a5a" stroke-width="1.6" stroke-linecap="round"/>`; }
    }
  }
  // tissue under the lining, then cartilage
  z += `<rect x="${X0}" y="300" width="${X1 - X0}" height="22" fill="#f7e9e2"/><path d="M${X0} 312C${X0 + 120} 302 ${X0 + 200} 322 ${X0 + 320} 310S${X1 - 60} 304 ${X1} 314" fill="none" stroke="#d0433a" stroke-width="5" opacity=".7"/>`;
  z += `<rect x="${X0}" y="322" width="${X1 - X0}" height="36" fill="url(#${p}cart2)"/>`;
  // dust and bacteria in the mucus
  const R = rng(9);
  for (let i = 0; i < 16; i++) { const x = X0 + 20 + R() * (X1 - X0 - 40), y = 76 + R() * 32; z += i % 3 ? `<circle cx="${f(x)}" cy="${f(y)}" r="${f(2 + R() * 2.5)}" fill="#8b7a66"/>` : `<rect x="${f(x - 7)}" y="${f(y - 3.5)}" width="14" height="7" rx="3.5" fill="#7cc36a" stroke="#3f7a2c" stroke-width="1" transform="rotate(${f(R() * 60 - 30)} ${f(x)} ${f(y)})"/>`; }
  b += `<g clip-path="url(#${p}zc)">${z}</g><rect x="${X0}" y="40" width="${X1 - X0}" height="318" rx="14" fill="none" stroke="${LEAD}" stroke-width="1.4"/>`;
  b += `<rect x="${X0}" y="40" width="${X1 - X0}" height="24" fill="#fff" opacity="0"/>`;
  // flow of mucus
  b += BA(X0 + 150, 22, X0 + 10, 22, 11, '#2f8f4e') + T(X0 + 160, 27, 'mucus is moved up, towards the throat, and swallowed', 'start', {w: 600, fill: '#1f6b38', size: 13.5});
  // labels
  const at = i => X0 + cw * (i + .5);
  b += L(at(0) + 5, 404, 'start', at(0), 124, 'cilia', {note: 'beat to move mucus'});
  b += L(at(4) + 5, 404, 'start', at(4), 262, 'ciliated cell');
  b += L(at(6) + 5, 404, 'start', at(6), 200, 'goblet cell', {note: 'makes mucus'});
  b += L(150, 352, 'end', X0 + 24, 340, 'cartilage', {size: 14});
  b += L(X1 - 12, 58, 'end', X1 - 30, 84, 'mucus traps dust and pathogens', {size: 13.5});
  const defs = lin(p + 'muc', '#f6f3d6', '#e9e2a8') + lin(p + 'cell', '#fbe8df', '#f1cdbd') + rad(p + 'gob', '#ffffff', '#dfe8f3') + lin(p + 'cart', '#c9d8dc', '#9fb5bb') + lin(p + 'cart2', '#dfe9ec', '#b9cbd0')
    + `<clipPath id="${p}zc"><rect x="${X0}" y="40" width="${X1 - X0}" height="318" rx="14"/></clipPath>`;
  return {title: 'Cilia and mucus in the airways (Extended)', caption: 'Goblet cells make mucus, which traps dust and pathogens. Cilia on the ciliated cells beat to move the mucus up the trachea to the throat, where it is swallowed. Rings of cartilage keep the trachea open. Mucus traps; cilia move it.',
    svg: svg(436, 'A trachea with C-shaped rings of cartilage, and a magnified section of its lining: goblet cells making mucus, ciliated cells whose cilia move the mucus with trapped dust and bacteria up towards the throat, and cartilage underneath', defs, b),
    lessons: ['lesson-t11-detail-ventilation', 'lesson-gis-y11-breathing-system']};
})();

export {ART};
