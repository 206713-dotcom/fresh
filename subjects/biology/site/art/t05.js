// Fresh Biology · drawn diagrams for topic 5, Enzymes.
import {T, N, H, L, A, AQ, pill, rad, lin, svg, rng, f, INK, LEAD, NOTE, ACC} from './kit.js?v=2';

const ART = {};
const BAD = '#d9483b';

// an enzyme with its active site at the top, in local coordinates; warped = denatured
const ENZ = 'M-60 -30H-17V-14L0 3L17 -14V-30H60C76 -30 80 -14 78 6C74 40 40 56 0 58C-40 56 -74 40 -78 6C-80 -14 -76 -30 -60 -30Z';
const ENZW = 'M-60 -30H-26C-34 -18 -10 -22 -12 -6C-4 -20 10 -2 22 -22C24 -28 30 -34 60 -30C80 -24 84 -6 76 12C68 42 36 60 -4 56C-44 54 -76 36 -80 2C-82 -16 -76 -32 -60 -30Z';
const enz = (x, y, p, s = 1, warped = false) => `<g transform="translate(${f(x)} ${f(y)}) scale(${s})"><path d="${warped ? ENZW : ENZ}" fill="url(#${p}enz)" stroke="#2b6e3f" stroke-width="2.2" stroke-linejoin="round"/></g>`;
const SUB = ['-15,-44 15,-44 15,-15 0,1 -15,-15', '-15,-44 -1,-44 -1,-1 -15,-15', '1,-44 15,-44 15,-15 1,-1'];
const sub = (x, y, p, s = 1, part = 0, rot = 0) => `<g transform="translate(${f(x)} ${f(y)}) scale(${s}) rotate(${rot})"><polygon points="${SUB[part]}" fill="url(#${p}sub)" stroke="#a8600e" stroke-width="2.2" stroke-linejoin="round"/></g>`;
const cross = (x, y, r = 8) => `<path d="M${x - r} ${y - r}l${2 * r} ${2 * r}M${x + r} ${y - r}l${-2 * r} ${2 * r}" stroke="${BAD}" stroke-width="3" stroke-linecap="round"/>`;
const enzDefs = p => rad(p + 'enz', '#a6dcb2', '#4a9e62', .4, .35, .8) + rad(p + 'sub', '#ffd690', '#e08a1c', .4, .35, .8) + rad(p + 'oth', '#c9dcf5', '#5d8fd0', .4, .35, .8);

/* ---------- lock and key ---------- */
ART['t05-lock-key'] = (() => {
  const p = 't05-lk-';
  const xs = [110, 360, 610], y = 150;
  let b = '';
  b += enz(xs[0], y, p) + sub(xs[0], y - 56, p) + A(xs[0], y - 98 + 50, xs[0], y - 34 - 6 + 2, LEAD, 1.6, 7);
  b += enz(xs[1], y, p) + sub(xs[1], y, p);
  b += enz(xs[2], y, p) + sub(xs[2] - 22, y - 50, p, 1, 1, -25) + sub(xs[2] + 22, y - 50, p, 1, 2, 25) + AQ(xs[2] - 8, y - 70, xs[2] - 30, y - 92, xs[2] - 44, y - 96, LEAD, 1.6, 7) + AQ(xs[2] + 8, y - 70, xs[2] + 30, y - 92, xs[2] + 44, y - 96, LEAD, 1.6, 7);
  b += A(xs[0] + 96, y + 10, xs[1] - 96, y + 10, LEAD, 2.2, 10) + A(xs[1] + 96, y + 10, xs[2] - 96, y + 10, LEAD, 2.2, 10);
  b += AQ(xs[2] - 30, y + 74, 360, y + 118, xs[0] + 30, y + 76, ACC, 2, 10, '6 5') + N(360, y + 120, 'the enzyme is unchanged and is used again', 'middle', {fill: ACC});
  b += T(xs[0], 26, '1  substrate fits', 'middle', {w: 600}) + T(xs[1], 26, '2  enzyme–substrate complex', 'middle', {w: 600}) + T(xs[2], 26, '3  products leave', 'middle', {w: 600});
  b += L(84, 70, 'end', 96, 70, 'substrate', {size: 14});
  b += L(150, 96, 'start', xs[0] + 4, y - 22, 'active site', {size: 14}) + N(150, 112, 'complementary shape', 'start');
  b += T(xs[0], y + 26, 'enzyme', 'middle', {w: 600, fill: '#1f5a33'}) + T(xs[2] - 64, 96, 'products', 'end', {size: 14});
  // specificity
  const y2 = 360;
  b += `<line x1="20" y1="${y2 - 76}" x2="700" y2="${y2 - 76}" stroke="#e3ece6" stroke-width="1.2"/>`;
  b += T(20, y2 - 22, 'Specific (Extended)', 'start', {w: 600, size: 15}) + N(20, y2 - 4, 'only a substrate with a', 'start') + N(20, y2 + 12, 'complementary shape fits', 'start');
  b += enz(330, y2 + 12, p, .9) + `<g transform="translate(330 ${y2 - 52}) rotate(12)"><rect x="-17" y="-17" width="34" height="34" rx="9" fill="url(#${p}oth)" stroke="#2f5f8e" stroke-width="2.2"/></g>` + cross(372, y2 - 54);
  b += L(250, y2 - 66, 'end', 314, y2 - 58, 'a different substrate', {size: 14}) + N(250, y2 - 50, 'does not fit', 'end');
  b += enz(560, y2 + 12, p, .9) + sub(560, y2 + 12, p, .9) + `<path d="M612 ${y2 - 40}l6 8l14 -16" fill="none" stroke="${ACC}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
  b += N(560, y2 + 76, 'its own substrate fits: each enzyme', 'middle', {fill: INK}) + N(560, y2 + 92, 'catalyses one type of reaction', 'middle', {fill: INK});
  b += N(330, y2 + 76, 'no complex forms,', 'middle', {fill: INK}) + N(330, y2 + 92, 'so no reaction', 'middle', {fill: INK});
  return {title: 'Lock and key: how an enzyme works', svg: svg(468, 'A substrate fits the active site of an enzyme, forming an enzyme–substrate complex; the products leave and the enzyme is unchanged and reused. Below, a differently shaped substrate does not fit, while the enzyme’s own substrate does', enzDefs(p), b),
    caption: 'The active site has a shape complementary to the substrate, so the substrate fits like a key in a lock. Extended: they form an enzyme–substrate complex, the substrate is converted into products, which leave, and the enzyme is unchanged and can be used again. Because only a complementary substrate fits, enzymes are specific.',
    lessons: ['lesson-gis-y9-lock-and-key', 'lesson-t05-action', 'lesson-t05-specificity', 'lesson-t05-basics', 'lesson-t05'], replaces: ['enzyme']};
})();

/* ---------- denaturation ---------- */
ART['t05-denature'] = (() => {
  const p = 't05-den-';
  const xs = [120, 360, 600], y = 180;
  let b = '';
  [['at the optimum', 'temperature and pH'], ['too hot', 'above the optimum'], ['wrong pH', 'too acidic or too alkaline']].forEach(([a, c], i) => { b += T(xs[i], 30, a, 'middle', {w: 600, size: 16}) + N(xs[i], 48, c, 'middle'); });
  b += enz(xs[0], y, p) + sub(xs[0], y, p) + `<path d="M${xs[0] + 50} ${y - 64}l6 8l14 -16" fill="none" stroke="${ACC}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
  b += enz(xs[1], y, p, 1, true) + sub(xs[1], y - 74, p) + cross(xs[1] + 32, y - 96);
  b += [[-16, -6], [6, 12], [-40, 20]].map(([dx, dy]) => `<path d="M${xs[1] + dx} ${y + dy}q4 -6 8 0t8 0" fill="none" stroke="#e07b30" stroke-width="2" stroke-linecap="round"/>`).join('');
  b += enz(xs[2], y, p, 1, true) + sub(xs[2], y - 74, p) + cross(xs[2] + 32, y - 96);
  b += `<text x="${xs[2] - 6}" y="${y + 26}" text-anchor="middle" font-size="18" font-weight="700" style="fill:#9a3ec0">H⁺</text><text x="${xs[2] + 30}" y="${y + 8}" text-anchor="middle" font-size="15" font-weight="700" style="fill:#3e6ec0">OH⁻</text>`;
  b += L(xs[0] - 6, 274, 'middle', xs[0], y - 20, 'active site fits', {size: 14}) + N(xs[0] - 6, 290, 'many complexes form', 'middle');
  b += L(xs[1], 274, 'middle', xs[1] - 8, y - 18, 'active site changes shape', {size: 14}) + N(xs[1], 290, 'substrate no longer fits', 'middle');
  b += T(xs[2], 274, 'denatured too', 'middle', {size: 14}) + N(xs[2], 290, 'fewer complexes; rate falls', 'middle');
  b += pill(360, 334, 'denatured: the shape of the active site has changed, so the substrate cannot fit', 620, {size: 14});
  b += N(360, 372, 'Cooling does not denature an enzyme: molecules just move more slowly, so there are fewer collisions.', 'middle', {fill: INK});
  return {title: 'Denaturation (Extended)', svg: svg(388, 'At the optimum the substrate fits the active site. Too hot, or at the wrong pH, the active site changes shape so the substrate no longer fits: the enzyme is denatured', enzDefs(p), b),
    caption: 'Above the optimum temperature, or at a pH far from the optimum, the active site changes shape and the substrate no longer fits: the enzyme is denatured. Fewer enzyme–substrate complexes form, so the rate falls. Enzymes are proteins, not living things, so they are denatured, never killed.',
    lessons: ['lesson-t05-conditions', 'lesson-t05-ph', 'lesson-enzyme', 'lesson-gis-y9-enzymes-temperature']};
})();

/* ---------- pH curves ---------- */
ART['t05-ph-curves'] = (() => {
  const ox = 90, oy = 300, X = ph => ox + ph * 40, Y = r => oy - r * 220;
  let b = `<path d="M${ox} ${Y(1.08)}V${oy}H${X(14)}" fill="none" stroke="#3d5248" stroke-width="1.8"/>`;
  for (let ph = 0; ph <= 14; ph += 1) b += `<line x1="${X(ph)}" y1="${oy}" x2="${X(ph)}" y2="${oy + (ph % 2 ? 3 : 6)}" stroke="#3d5248" stroke-width="1.3"/>` + (ph % 2 ? '' : T(X(ph), oy + 21, String(ph), 'middle', {size: 12, w: 400, fill: NOTE}));
  const curves = [['pepsin', 'stomach', 2, 1.15, '#c0392b'], ['amylase', 'mouth', 7, 1.25, '#2f7fc4'], ['trypsin', 'small intestine', 8, 1.25, '#8a5ac0']];
  curves.forEach(([n, where, opt, w, c], i) => {
    const pts = [];
    for (let ph = Math.max(0, opt - 3.2); ph <= Math.min(14, opt + 3.2) + 1e-9; ph += .1) { const r = Math.exp(-(((ph - opt) / w) ** 2) * 1.6) * (i === 2 ? .82 : 1); if (r > .02) pts.push([X(ph), Y(r)]); }
    b += `<path d="M${pts.map(q => q.map(f).join(' ')).join('L')}" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
    const top = i === 2 ? .82 : 1;
    b += `<path d="M${X(opt)} ${oy}V${Y(top)}" stroke="${c}" stroke-width="1.1" stroke-dasharray="4 4" opacity=".7"/>`;
  });
  b += T(X(2.7), Y(.86), 'pepsin', 'start', {w: 600, fill: '#c0392b'}) + N(X(2.7), Y(.86) + 16, 'stomach, optimum ≈ 2', 'start');
  b += T(X(7), Y(1) - 28, 'amylase', 'middle', {w: 600, fill: '#2f7fc4'}) + N(X(7), Y(1) - 12, 'mouth, optimum ≈ 7', 'middle');
  b += T(X(9.4), Y(.7), 'trypsin', 'start', {w: 600, fill: '#8a5ac0'}) + N(X(9.4), Y(.7) + 16, 'small intestine, optimum ≈ 8', 'start');
  b += T((ox + X(14)) / 2, oy + 44, 'pH', 'middle', {size: 14}) + `<text transform="translate(${ox - 22} ${(oy + Y(1.08)) / 2}) rotate(-90)" text-anchor="middle" font-size="14" font-weight="500" style="fill:${INK}">rate of reaction</text>`;
  b += N(X(14), oy + 44, 'illustrative curves', 'end', {it: true});
  return {title: 'Enzymes and pH', svg: svg(354, 'Graph of rate of reaction against pH for three enzymes: pepsin peaks near pH 2, amylase near pH 7 and trypsin near pH 8, each falling away on both sides of its optimum', '', b),
    caption: 'Each enzyme works best at its own optimum pH, and its activity falls as the pH moves away from it in either direction. Pepsin works in the acid stomach (about pH 2); amylase in the mouth works best near pH 7; trypsin in the alkaline small intestine near pH 8. The curves are illustrative.',
    lessons: ['lesson-gis-y9-enzymes-ph', 'lesson-t05-ph', 'lesson-t05-conditions']};
})();

/* ---------- amylase and starch, timed with iodine ---------- */
ART['t05-amylase'] = (() => {
  const p = 't05-amy-';
  const tube = (x, top, bot, liq, fill) => { const r = 13;
    return `<path d="M${x - r} ${top}V${bot - r}A${r} ${r} 0 0 0 ${x + r} ${bot - r}V${top}" fill="#f4fafd" fill-opacity=".8"/><path d="M${x - r + 2} ${liq}H${x + r - 2}V${bot - r}A${r - 2} ${r - 2} 0 0 1 ${x - r + 2} ${bot - r}Z" fill="${fill}"/><path d="M${x - r} ${top}V${bot - r}A${r} ${r} 0 0 0 ${x + r} ${bot - r}V${top}" fill="none" stroke="#8fb7cf" stroke-width="1.7"/><path d="M${x - r - 3} ${top}h${2 * r + 6}" stroke="#8fb7cf" stroke-width="2.4" stroke-linecap="round"/>`; };
  let b = '';
  // water bath
  b += `<rect x="30" y="96" width="250" height="150" rx="10" fill="#eef3f6" stroke="#7d8a96" stroke-width="2"/><rect x="36" y="134" width="238" height="106" rx="6" fill="url(#${p}water)"/><path d="M36 134h238" stroke="#7fb3d6" stroke-width="1.4"/>`;
  b += `<rect x="40" y="246" width="230" height="14" rx="4" fill="#9aa6b0"/><rect x="226" y="104" width="40" height="18" rx="4" fill="#5a6672"/>` + T(246, 117, '37 °C', 'middle', {size: 11, w: 600, fill: '#e9f6ff'});
  b += tube(96, 56, 222, 150, `url(#${p}starch)`) + tube(150, 56, 222, 160, `url(#${p}amy)`);
  b += `<rect x="190" y="40" width="5" height="180" rx="2.5" fill="#f3f6f8" stroke="#7d8a96" stroke-width="1.2"/><circle cx="192.5" cy="222" r="6" fill="#d9483b"/><rect x="191" y="150" width="3" height="70" fill="#d9483b"/>`;
  b += L(58, 34, 'middle', 92, 140, 'starch', {size: 14}) + L(150, 34, 'middle', 150, 150, 'amylase', {size: 14}) + L(232, 66, 'start', 195, 92, 'thermometer', {size: 13});
  b += N(155, 280, '1  warm both to the same temperature,', 'middle', {fill: INK}) + N(155, 296, 'then mix them and start the clock', 'middle', {fill: INK});
  // pipette to tile
  b += `<path d="M330 120C360 80 400 80 420 120" fill="none" stroke="${LEAD}" stroke-width="1.6" stroke-dasharray="5 4"/>` + A(410, 106, 422, 124, LEAD, 1.6, 8);
  b += N(374, 72, 'a drop every 30 s', 'middle', {fill: INK});
  // spotting tile
  const tx = 410, ty = 128, cols = 4, rows = 2, gap = 64;
  b += `<rect x="${tx}" y="${ty}" width="${cols * gap + 16}" height="${rows * gap + 16}" rx="12" fill="url(#${p}tile)" stroke="#b9c3cc" stroke-width="1.6"/>`;
  const wells = ['#1b1e3c', '#1b1e3c', '#1f2346', '#252a52', '#2f3566', '#5a4a52', '#d89a3a', '#d89a3a'];
  wells.forEach((c, i) => { const x = tx + 8 + gap / 2 + (i % cols) * gap, y = ty + 8 + gap / 2 + Math.floor(i / cols) * gap;
    b += `<circle cx="${x}" cy="${y}" r="22" fill="#fff" stroke="#c9d2da" stroke-width="1.4"/><circle cx="${x}" cy="${y}" r="15" fill="${c}"/>` + N(x, y + 38 - (i < 4 ? 0 : 0), `${i * 30} s`, 'middle', {size: 11}); });
  b += T(tx + cols * gap / 2 + 8, 110, 'spotting tile with iodine solution', 'middle', {size: 14, w: 600});
  b += N(tx, 302, '2  note the first time the iodine stays', 'start', {fill: INK}) + N(tx, 318, '    yellow-brown (here 180 s, illustrative)', 'start', {fill: INK});
  b += `<circle cx="${tx + 6}" cy="340" r="6" fill="#1b1e3c"/><circle cx="${tx + 142}" cy="340" r="6" fill="#d89a3a"/>` + N(tx + 16, 345, 'starch present', 'start') + N(tx + 152, 345, 'no starch left', 'start');
  b += pill(360, 382, 'repeat at other temperatures (or pH buffers): shorter time = faster rate', 560, {size: 14});
  const defs = lin(p + 'water', '#e2f0f9', '#c4dff0') + lin(p + 'starch', '#eef2f5', '#d3dce3', false) + lin(p + 'amy', '#fdfbf0', '#efe9d0', false) + lin(p + 'tile', '#ffffff', '#eef2f5');
  return {title: 'Timing amylase with iodine', svg: svg(404, 'Starch solution and amylase warmed in a water bath, then mixed; a drop is put on iodine in a spotting tile every 30 seconds, blue-black while starch remains and yellow-brown once it has all been digested', defs, b),
    caption: 'Amylase breaks starch down to simple sugars. Warm the starch and amylase separately to the chosen temperature, mix them, and test a drop on iodine at regular intervals. Iodine turns blue-black while starch is present and stays yellow-brown once it has gone; the shorter the time, the faster the reaction.',
    lessons: ['lesson-t05-investigation', 'lesson-gis-y9-enzymes-temperature']};
})();

/* ---------- catalase and hydrogen peroxide ---------- */
ART['t05-catalase'] = (() => {
  const p = 't05-cat-';
  const r = rng(505);
  let b = '';
  // conical flask
  b += `<path d="M110 90V150L52 290Q48 302 60 302H200Q212 302 208 290L150 150V90Z" fill="url(#${p}glass)" stroke="#8fb7cf" stroke-width="2"/><path d="M84 214L176 214L204 290Q207 298 198 298H62Q53 298 56 290Z" fill="url(#${p}h2o2)"/>`;
  b += [[90, 280], [120, 286], [150, 276], [170, 288], [108, 266], [140, 290]].map(([x, y], i) => `<rect x="${x - 9}" y="${y - 7}" width="18" height="14" rx="3" fill="url(#${p}pot)" stroke="#b8963c" stroke-width="1.1" transform="rotate(${i * 23} ${x} ${y})"/>`).join('');
  b += Array.from({length: 14}, () => `<circle cx="${f(80 + r() * 100)}" cy="${f(222 + r() * 50)}" r="${f(1.6 + r() * 1.8)}" fill="#fff" stroke="#8fb7cf" stroke-width=".8"/>`).join('');
  b += `<rect x="104" y="80" width="52" height="22" rx="4" fill="#9a6a48" stroke="#6e4a30" stroke-width="1.4"/>`;
  // delivery tube to the measuring cylinder in a trough
  b += `<path d="M130 80V48H420V214" fill="none" stroke="#a9c7d8" stroke-width="7" stroke-linejoin="round"/><path d="M130 80V48H420V214" fill="none" stroke="#f4fafd" stroke-width="3" stroke-linejoin="round"/>`;
  b += `<path d="M300 150V300Q300 312 312 312H560Q572 312 572 300V150" fill="url(#${p}glass)" stroke="#8fb7cf" stroke-width="2"/><rect x="302" y="176" width="268" height="134" rx="6" fill="url(#${p}water)"/><path d="M302 176h268" stroke="#7fb3d6" stroke-width="1.4"/>`;
  b += `<rect x="434" y="40" width="64" height="252" rx="4" fill="url(#${p}cyl)" stroke="#8fb7cf" stroke-width="1.8"/><rect x="436" y="120" width="60" height="170" fill="url(#${p}water)" opacity=".95"/>`;
  b += Array.from({length: 9}, (_, k) => `<path d="M434 ${60 + k * 24}h12" stroke="#6b8a9c" stroke-width="1.2"/>` + T(452, 64 + k * 24, String(k * 10), 'start', {size: 10, w: 400, fill: NOTE})).join('');
  b += `<path d="M420 214Q420 246 452 250" fill="none" stroke="#a9c7d8" stroke-width="7"/><path d="M420 214Q420 246 452 250" fill="none" stroke="#f4fafd" stroke-width="3"/>`;
  b += [[458, 236, 3], [462, 214, 4], [458, 190, 3.5], [464, 166, 4.5], [460, 142, 4]].map(([x, y, q]) => `<circle cx="${x}" cy="${y}" r="${q}" fill="#fff" stroke="#6b8a9c" stroke-width="1.1"/>`).join('');
  b += L(10, 160, 'start', 116, 284, 'potato pieces', {size: 14, note: 'contain catalase'}) + L(222, 206, 'start', 182, 256, 'hydrogen', {size: 14, note: 'peroxide'});
  b += L(250, 30, 'start', 240, 48, 'delivery tube', {size: 14}) + L(600, 70, 'start', 498, 80, 'oxygen collects', {size: 14, note: 'upturned cylinder'}) + L(600, 160, 'start', 464, 166, 'bubbles of', {size: 14, note: 'oxygen'}) + L(600, 240, 'start', 566, 250, 'water in', {size: 14, note: 'a trough'});
  b += pill(360, 344, 'hydrogen peroxide → water + oxygen     (catalase)', 420, {size: 14});
  b += N(360, 380, 'Measure the volume of oxygen in a set time. Keep the mass and surface area of potato, and the', 'middle', {fill: INK}) + N(360, 396, 'volume and concentration of hydrogen peroxide, the same; change one factor, such as temperature.', 'middle', {fill: INK});
  const defs = lin(p + 'glass', '#f4fafd', '#e3eff6', false) + lin(p + 'h2o2', '#f2f8fc', '#dcecf5') + lin(p + 'water', '#d6ebf7', '#b6d6ec') + lin(p + 'cyl', '#fbfdfe', '#eaf3f8', false) + lin(p + 'pot', '#fbf0c6', '#e8cf86');
  return {title: 'Measuring catalase activity', svg: svg(410, 'A conical flask of hydrogen peroxide with potato pieces; a delivery tube carries the oxygen produced to an upturned measuring cylinder full of water in a trough, where it collects', defs, b),
    caption: 'Catalase, found in almost all living cells including potato and liver, breaks hydrogen peroxide down into water and oxygen. The volume of oxygen collected in a set time shows how active the enzyme is: the more oxygen, the faster the rate.',
    lessons: ['lesson-gis-y9-enzyme-investigation', 'lesson-t05-investigation']};
})();

export {ART};
