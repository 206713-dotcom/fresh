// Redrawn "Picture it" diagrams for Coordinated Science phys lessons. Each entry replaces the older one in diagrams.js.
// {title, caption, svg}: svg is a full <svg class="dg dg2" viewBox="0 0 720 H"> string.
// Self-contained. Colours on text go in style="" because sci.css sets `.dg text {fill}`, which beats fill="" attributes.

const F = 'Jost, system-ui, sans-serif';
const INK = '#0c2a1a', NOTE = '#4f6a5c', LEAD = '#5b7568';
const r1 = v => Math.round(v * 10) / 10;
const pt = q => q.map(r1).join(',');

// text: label (15px 500), note (13px), heading (15px 600 in the strand colour)
// powers of ten as real superscripts (Jost has no ¹ ⁸ glyphs)
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const sup = s => String(s).replace(/10([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (m, d) => `10<tspan baseline-shift="super" font-size="68%">${[...d].map(c => SUP.indexOf(c)).join('')}</tspan>`);
const tx = (x, y, s, a = 'middle', w = 500, fill = INK, size = 15, extra = '', fam = F) =>
  `<text x="${r1(x)}" y="${r1(y)}" text-anchor="${a}"${extra} style="fill:${fill};font-size:${size}px;font-weight:${w};font-family:${fam}">${sup(s)}</text>`;
const lb = (x, y, s, a = 'middle') => tx(x, y, s, a);
const nt = (x, y, s, a = 'middle') => tx(x, y, s, a, 400, NOTE, 13);
const hd = (x, y, s, a = 'middle') => tx(x, y, s, a, 600, 'var(--s)', 15);
const bold = (x, y, s, a = 'middle', fill = INK, size = 15) => tx(x, y, s, a, 600, fill, size);

// leader line through points, with a dot on the last point (the part being labelled)
const lead = (...p) => `<polyline points="${p.map(pt).join(' ')}" fill="none" stroke="${LEAD}" stroke-width="1.2"/><circle cx="${r1(p[p.length - 1][0])}" cy="${r1(p[p.length - 1][1])}" r="2.5" fill="${LEAD}"/>`;

// arrow head at (x,y) pointing along angle a (radians); colours via style so var(--s) works
const head = (x, y, a, col = LEAD, h = 10) => `<polygon points="${[[x, y], [x - h * Math.cos(a - 0.42), y - h * Math.sin(a - 0.42)], [x - h * Math.cos(a + 0.42), y - h * Math.sin(a + 0.42)]].map(pt).join(' ')}" style="fill:${col}"/>`;
function arrow(x1, y1, x2, y2, col = LEAD, w = 2, h = 10) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  return `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2 - h * 0.7 * Math.cos(a))}" y2="${r1(y2 - h * 0.7 * Math.sin(a))}" style="stroke:${col};stroke-width:${w};stroke-linecap:round"/>` + head(x2, y2, a, col, h);
}
const dbl = (x1, y1, x2, y2, col = LEAD, w = 1.5) => {
  const a = Math.atan2(y2 - y1, x2 - x1);
  return `<line x1="${r1(x1 + 6 * Math.cos(a))}" y1="${r1(y1 + 6 * Math.sin(a))}" x2="${r1(x2 - 6 * Math.cos(a))}" y2="${r1(y2 - 6 * Math.sin(a))}" style="stroke:${col};stroke-width:${w}"/>` + head(x2, y2, a, col, 9) + head(x1, y1, a + Math.PI, col, 9);
};

// the one highlighted key fact
const pill = (cx, cy, w, s, h = 34) => `<rect x="${r1(cx - w / 2)}" y="${r1(cy - h / 2)}" width="${w}" height="${h}" rx="${h / 2}" style="fill:#eeedfc;stroke:var(--s);stroke-width:1.5"/>` + bold(cx, cy + 5, s);

// gradients
const stops = (...s) => s.map(([o, c, op]) => `<stop offset="${o}" stop-color="${c}"${op != null ? ` stop-opacity="${op}"` : ''}/>`).join('');
const lg = (id, x1, y1, x2, y2, st) => `<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${st}</linearGradient>`;
const rg = (id, st, cx = 0.5, cy = 0.5, r = 0.5, fx = cx, fy = cy) => `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}" fx="${fx}" fy="${fy}">${st}</radialGradient>`;
const sphere = (id, light, mid, dark) => rg(id, stops([0, light], [0.55, mid], [1, dark]), 0.5, 0.5, 0.55, 0.36, 0.32);

const wrap = (H, label, defs, body) => `<svg class="dg dg2" viewBox="0 0 720 ${H}" role="img" aria-label="${label}"><defs>${defs}</defs><g font-family="${F}">${body}</g></svg>`;

// axes with arrowheads, ticks [pos, label] and a rotated y label
function axes(x0, y0, x1, y1, xl, yl, xt = [], yt = []) {
  const C = '#33463b';
  let g = `<path d="M${x0} ${y1 + 6} V${y0} H${x1 - 6}" fill="none" stroke="${C}" stroke-width="2" stroke-linejoin="round"/>` + head(x0, y1 - 2, -Math.PI / 2, C, 10) + head(x1 + 2, y0, 0, C, 10);
  g += xt.map(([x, s]) => `<line x1="${x}" y1="${y0}" x2="${x}" y2="${y0 + 6}" stroke="${C}" stroke-width="1.5"/>` + (s !== '' ? nt(x, y0 + 21, s) : '')).join('');
  g += yt.map(([y, s]) => `<line x1="${x0 - 6}" y1="${r1(y)}" x2="${x0}" y2="${r1(y)}" stroke="${C}" stroke-width="1.5"/>` + (s !== '' ? nt(x0 - 10, y + 4, s, 'end') : '')).join('');
  if (xl) g += lb((x0 + x1) / 2, y0 + (xt.some(t => t[1] !== '') ? 44 : 26), xl);
  if (yl) g += tx(0, 0, yl, 'middle', 500, INK, 15, ` transform="translate(${x0 - (yt.some(t => t[1] !== '') ? 40 : 18)} ${(y0 + y1) / 2}) rotate(-90)"`);
  return g;
}

// IGCSE circuit symbols
const WIRE = '#26332b';
const wire = d => `<path d="${d}" fill="none" stroke="${WIRE}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>`;
// cell: long thin plate (+) on the left, short thick plate (−) on the right
const cellAt = (x, y) => `<line x1="${x - 5}" y1="${y - 18}" x2="${x - 5}" y2="${y + 18}" stroke="${WIRE}" stroke-width="2.2"/><line x1="${x + 5}" y1="${y - 9}" x2="${x + 5}" y2="${y + 9}" stroke="${WIRE}" stroke-width="5.5"/>`;
// battery of two cells on a horizontal wire; the wire must stop at x±26
const battery = (x, y) => `<line x1="${x - 26}" y1="${y}" x2="${x - 17}" y2="${y}" stroke="${WIRE}" stroke-width="2.2"/>` + cellAt(x - 12, y) + `<line x1="${x - 7}" y1="${y}" x2="${x + 7}" y2="${y}" stroke="${WIRE}" stroke-width="2.2"/>` + cellAt(x + 12, y) + `<line x1="${x + 17}" y1="${y}" x2="${x + 26}" y2="${y}" stroke="${WIRE}" stroke-width="2.2"/>`;
const meter = (x, y, ch, r = 17) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="${WIRE}" stroke-width="2.2"/>` + bold(x, y + 6, ch, 'middle', WIRE, 17);
const lamp = (x, y, glow = '', r = 16) => (glow ? `<circle cx="${x}" cy="${y}" r="${r + 12}" fill="url(#${glow})"/>` : '') + `<circle cx="${x}" cy="${y}" r="${r}" fill="#fffbe6" stroke="${WIRE}" stroke-width="2.2"/><path d="M${r1(x - r * 0.707)} ${r1(y - r * 0.707)} L${r1(x + r * 0.707)} ${r1(y + r * 0.707)} M${r1(x + r * 0.707)} ${r1(y - r * 0.707)} L${r1(x - r * 0.707)} ${r1(y + r * 0.707)}" stroke="${WIRE}" stroke-width="2"/>`;
const resistor = (x, y, w = 56, h = 20) => `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" fill="#fff" stroke="${WIRE}" stroke-width="2.2"/>`;
const junction = (x, y) => `<circle cx="${x}" cy="${y}" r="4" fill="${WIRE}"/>`;
const glowGrad = id => rg(id, stops([0, '#ffd34d', 0.6], [1, '#ffd34d', 0]));

// a sinusoidal path
const wavePath = (x0, x1, y0, amp, lam, step = 3) => { let d = ''; for (let x = x0; x <= x1 + 0.01; x += step) d += (d ? ' L' : 'M') + r1(x) + ' ' + r1(y0 - amp * Math.sin(2 * Math.PI * (x - x0) / lam)); return d; };

export const PHYS_DG = {

  // ---------------- P1 Motion, forces and energy ----------------

  'P1.1': {title: 'Timing a pendulum', caption: 'To time something short, time many of them and divide. Time 10 complete oscillations (there and back), then divide by 10 to get the period. This reduces the effect of your reaction time.', svg: (() => {
    const p = 'P1-1-';
    const defs = lg(p + 'steel', 0, 0, 1, 0, stops([0, '#8e98a3'], [0.45, '#eef1f4'], [1, '#6f7984']))
      + lg(p + 'base', 0, 0, 0, 1, stops([0, '#8e98a3'], [1, '#5d6670']))
      + sphere(p + 'bob', '#fff6d2', '#d9a92b', '#7d5a10')
      + lg(p + 'case', 0, 0, 0, 1, stops([0, '#7a75e0'], [1, '#3b36a0']))
      + lg(p + 'lcd', 0, 0, 0, 1, stops([0, '#e4efd6'], [1, '#c2d6ad']));
    const px = 200, py = 74, L = 192, a = 14 * Math.PI / 180;
    const gx = L * Math.sin(a), gy = py + L * Math.cos(a), by = py + L;
    let g = '';
    g += `<rect x="20" y="334" width="172" height="14" rx="4" fill="url(#${p}base)" stroke="#4d555e" stroke-width="1.2"/>`;
    g += `<rect x="38" y="30" width="10" height="305" rx="2" fill="url(#${p}steel)" stroke="#6b737c" stroke-width="1"/>`;
    g += `<rect x="48" y="59" width="148" height="8" rx="2" fill="url(#${p}steel)" stroke="#6b737c" stroke-width="1"/>`;
    g += `<rect x="31" y="52" width="24" height="22" rx="3" fill="#59626c"/><circle cx="43" cy="63" r="3" fill="#2d343a"/>`;
    g += `<rect x="190" y="52" width="9" height="24" rx="2" fill="#a8804f"/><rect x="201" y="52" width="9" height="24" rx="2" fill="#a8804f"/>`;
    for (const s of [-1, 1]) {
      g += `<line x1="${px}" y1="${py}" x2="${r1(px + s * gx)}" y2="${r1(gy)}" stroke="#7d8b84" stroke-width="1.3" stroke-dasharray="4 4"/>`;
      g += `<circle cx="${r1(px + s * gx)}" cy="${r1(gy)}" r="14" fill="url(#${p}bob)" opacity="0.35"/>`;
    }
    g += bold(px - gx - 24, gy + 5, 'A', 'middle', NOTE) + bold(px + gx + 24, gy + 5, 'B', 'middle', NOTE);
    // swing arrow between the strings
    const R = 150, b2 = 11 * Math.PI / 180, ax = R * Math.sin(b2), ay = py + R * Math.cos(b2);
    g += `<path d="M${r1(px - ax)} ${r1(ay)} A${R} ${R} 0 0 0 ${r1(px + ax)} ${r1(ay)}" fill="none" style="stroke:var(--s)" stroke-width="2"/>`;
    g += head(px + ax + 7 * Math.cos(b2), ay - 7 * Math.sin(b2), -b2, 'var(--s)', 10) + head(px - ax - 7 * Math.cos(b2), ay - 7 * Math.sin(b2), Math.PI + b2, 'var(--s)', 10);
    g += `<line x1="${px}" y1="${py}" x2="${px}" y2="${by - 14}" stroke="#3b3f45" stroke-width="1.6"/>`;
    g += `<circle cx="${px}" cy="${by}" r="14" fill="url(#${p}bob)" stroke="#7d5a10" stroke-width="1"/>`;
    g += `<rect x="198" y="296" width="4" height="30" rx="1" fill="#d9483b"/><rect x="186" y="324" width="28" height="8" rx="2" fill="#59626c"/>`;
    g += lb(300, 52, 'clamp and stand', 'start') + lead([294, 47], [210, 60]);
    g += lb(300, 158, 'string', 'start') + lead([294, 153], [px, 153]);
    g += lb(300, 286, 'pendulum bob', 'start') + lead([294, 281], [212, 272]);
    g += lb(300, 326, 'fiducial marker', 'start') + nt(300, 344, 'start timing as it passes', 'start') + lead([294, 321], [204, 310]);
    g += nt(px, 366, 'one oscillation: A → B → A');
    // stop-watch
    const cx = 572, cy = 140;
    g += `<circle cx="${cx}" cy="${cy - 82}" r="10" fill="none" stroke="#4a45b8" stroke-width="4"/><rect x="${cx - 10}" y="${cy - 76}" width="20" height="12" rx="3" fill="#4a45b8"/>`;
    g += `<rect x="${cx - 6}" y="${cy - 80}" width="12" height="9" rx="2" fill="#4a45b8" transform="rotate(42 ${cx} ${cy})"/><rect x="${cx - 6}" y="${cy - 80}" width="12" height="9" rx="2" fill="#4a45b8" transform="rotate(-42 ${cx} ${cy})"/>`;
    g += `<circle cx="${cx}" cy="${cy}" r="68" fill="url(#${p}case)" stroke="#2f2a86" stroke-width="2"/><circle cx="${cx}" cy="${cy}" r="55" fill="#f6f7fc"/>`;
    for (let i = 0; i < 12; i++) { const t = i * Math.PI / 6; g += `<line x1="${r1(cx + 48 * Math.sin(t))}" y1="${r1(cy - 48 * Math.cos(t))}" x2="${r1(cx + 53 * Math.sin(t))}" y2="${r1(cy - 53 * Math.cos(t))}" stroke="#9a98c8" stroke-width="2"/>`; }
    g += `<rect x="${cx - 42}" y="${cy - 20}" width="84" height="40" rx="6" fill="url(#${p}lcd)" stroke="#8aa274" stroke-width="1.5"/>`;
    g += tx(cx - 4, cy + 10, '15.6', 'middle', 600, '#1d2b14', 27, '', 'ui-monospace, Consolas, monospace') + tx(cx + 30, cy + 10, 's', 'start', 600, '#1d2b14', 14);
    g += lb(cx, 236, 'stop-watch') + nt(cx, 254, 'time for 10 oscillations');
    g += pill(cx, 292, 262, 'T = 15.6 s ÷ 10 = 1.56 s');
    g += nt(cx, 330, 'less error from reaction time');
    return wrap(376, 'A pendulum on a clamp stand swinging from A to B past a fiducial marker, and a stop-watch reading 15.6 s for 10 oscillations', defs, g);
  })()},

  'P1.2': {title: 'Motion graphs', caption: 'Distance–time: the gradient is the speed; a flat line means stationary. Speed–time: the gradient is the acceleration and the area under the line is the distance travelled.', svg: (() => {
    const p = 'P1-2-';
    const defs = lg(p + 'area', 0, 0, 0, 1, stops([0, '#5a55d6', 0.3], [1, '#5a55d6', 0.08]));
    const line = d => `<path d="${d}" fill="none" style="stroke:var(--s)" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>`;
    const tri = d => `<path d="${d}" fill="none" stroke="#e0703a" stroke-width="1.6" stroke-dasharray="5 4"/>`;
    const X0 = 78, X1 = 438, Y0 = 262, ticks = [[214, ''], [166, ''], [118, ''], [70, '']];
    let g = '';
    g += hd(206, 28, 'Distance–time graph');
    g += axes(X0, Y0, 340, 46, 'time / s', 'distance / m', [[130, ''], [182, ''], [234, ''], [286, '']], ticks);
    g += line(`M${X0} ${Y0} L170 160 L240 160 L306 70`);
    g += tri('M100 237.6 H150 V182.2') + nt(125, 254, 'Δt') + nt(156, 214, 'Δd', 'start');
    g += nt(205, 150, 'stationary') + nt(282, 92, 'faster', 'end') + nt(218, 244, 'steady speed');
    g += bold(206, 318, 'gradient = speed', 'middle', 'var(--s)');
    g += hd(566, 28, 'Speed–time graph');
    g += `<path d="M${X1} ${Y0} L520 120 L620 120 L676 ${Y0} Z" fill="url(#${p}area)"/>`;
    g += axes(X1, Y0, 700, 46, 'time / s', 'speed / m/s', [[490, ''], [542, ''], [594, ''], [646, '']], ticks);
    g += line(`M${X1} ${Y0} L520 120 L620 120 L676 ${Y0}`);
    g += tri('M462 220.4 H500 V154.6') + nt(481, 238, 'Δt') + nt(506, 194, 'Δv', 'start');
    g += nt(570, 110, 'constant speed') + tx(468, 186, 'accelerating', 'middle', 400, NOTE, 13, ' transform="rotate(-60 468 186)"') + nt(652, 150, 'slowing', 'start');
    g += lb(578, 206, 'area = distance') + nt(578, 224, 'travelled');
    g += bold(570, 318, 'gradient = acceleration', 'middle', 'var(--s)');
    return wrap(332, 'A distance–time graph where the gradient is the speed, and a speed–time graph where the gradient is the acceleration and the area is the distance', defs, g);
  })()},

  'P1.3': {title: 'Mass and weight', caption: 'Mass is the amount of matter in an object, in kg; it is the same everywhere. Weight is the gravitational force on it, in N: W = m × g. Near the Earth’s surface g ≈ 9.8 N/kg; on the Moon g is much smaller, so the same mass weighs less.', svg: (() => {
    const p = 'P1-3-';
    const defs = lg(p + 'earth', 0, 0, 0, 1, stops([0, '#5fb36b'], [0.3, '#3f8fd0'], [1, '#1f5c9a']))
      + lg(p + 'moon', 0, 0, 0, 1, stops([0, '#d9dbde'], [1, '#8f949a']))
      + lg(p + 'body', 0, 0, 1, 0, stops([0, '#c9cdd2'], [0.5, '#f4f6f8'], [1, '#aab0b7']))
      + lg(p + 'mass', 0, 0, 1, 0, stops([0, '#5d6670'], [0.4, '#a9b1ba'], [1, '#474f58']));
    let g = '';
    g += `<path d="M16 346 V334 Q180 282 344 334 V346 Z" fill="url(#${p}earth)"/><path d="M376 346 V334 Q540 282 704 334 V346 Z" fill="url(#${p}moon)"/>`;
    g += `<ellipse cx="452" cy="330" rx="14" ry="3.5" fill="#7f848a"/><ellipse cx="640" cy="330" rx="11" ry="3" fill="#7f848a"/><ellipse cx="610" cy="318" rx="7" ry="2" fill="#a3a8ae"/>`;
    const scene = (x, ext, name, gval) => {
      let s = `<rect x="${x - 70}" y="20" width="140" height="10" rx="3" fill="#7a5b3a"/><path d="M${x} 30 v8" stroke="#555" stroke-width="2.5"/>`;
      s += `<circle cx="${x}" cy="44" r="6" fill="none" stroke="#555" stroke-width="2.5"/>`;
      s += `<rect x="${x - 16}" y="50" width="32" height="128" rx="7" fill="url(#${p}body)" stroke="#7d8790" stroke-width="1.5"/>`;
      s += `<rect x="${x - 7}" y="58" width="14" height="112" rx="3" fill="#fff" stroke="#b8bec4" stroke-width="1"/>`;
      const top = 62, bot = 62 + ext; let d = `M${x} ${top}`;
      for (let i = 1; i <= 10; i++) d += ` L${x + (i === 10 ? 0 : i % 2 ? 4 : -4)} ${r1(top + (bot - top) * i / 10)}`;
      s += `<path d="${d}" fill="none" stroke="#6f7780" stroke-width="1.4"/><rect x="${x - 10}" y="${bot}" width="20" height="4" rx="1" fill="#d9483b"/>`;
      for (let i = 0; i <= 10; i++) s += `<line x1="${x + 7}" y1="${64 + i * 10}" x2="${x + (i % 5 ? 11 : 14)}" y2="${64 + i * 10}" stroke="#4d555e" stroke-width="1"/>`;
      s += `<path d="M${x} 178 v16 q0 8 -7 8" fill="none" stroke="#555" stroke-width="2.5"/>`;
      s += `<path d="M${x - 8} 204 h16 v8 h-16 z" fill="#5d6670"/><path d="M${x - 26} 212 h52 l6 44 h-64 z" fill="url(#${p}mass)" stroke="#3d444b" stroke-width="1.2"/>`;
      s += bold(x, 240, '10 kg', 'middle', '#fff');
      s += bold(x, 290, name) + tx(x, 332, gval, 'middle', 600, '#fff', 15);
      return s;
    };
    g += scene(180, 98, 'On Earth', 'g = 9.8 N/kg') + scene(540, 16, 'On the Moon', 'g = 1.6 N/kg');
    g += lb(140, 164, 'weight 98 N', 'end') + lead([144, 160], [164, 160]);
    g += lb(140, 242, 'mass 10 kg', 'end') + lead([144, 238], [154, 238]);
    g += lb(580, 84, 'weight 16 N', 'start') + lead([576, 80], [556, 80]);
    g += lb(580, 242, 'mass 10 kg', 'start') + lead([576, 238], [566, 238]);
    g += pill(360, 140, 150, 'W = m × g');
    g += nt(360, 180, 'same mass everywhere;') + nt(360, 198, 'weight depends on g');
    return wrap(360, 'The same 10 kg mass hanging from a newton meter reads 98 N on Earth and 16 N on the Moon', defs, g);
  })()},

  'P1.4': {title: 'Density', caption: 'Density = mass ÷ volume. Find the volume of an irregular object by displacement: the rise in water level in a measuring cylinder equals the volume of the object. An object floats if it is less dense than the liquid.', svg: (() => {
    const p = 'P1-4-';
    const defs = lg(p + 'glass', 0, 0, 1, 0, stops([0, '#cfe6f3'], [0.25, '#f4fbff'], [0.7, '#dff1fb'], [1, '#b9d9ea']))
      + lg(p + 'water', 0, 0, 0, 1, stops([0, '#8cc7ea'], [1, '#4f9fd2']))
      + sphere(p + 'stone', '#b9b3aa', '#7f776d', '#4a443d')
      + lg(p + 'wood', 0, 0, 0, 1, stops([0, '#d9a86a'], [1, '#a8733a']));
    let g = '';
    const yv = v => 292 - v * 2.2;
    const cyl = (x, v, stone) => {
      let s = `<rect x="${x - 48}" y="296" width="96" height="10" rx="3" fill="#b9d9ea" stroke="#9cc4da" stroke-width="1.5"/>`;
      s += `<path d="M${x - 32} 52 V292 H${x + 32} V52" fill="url(#${p}glass)" stroke="#9cc4da" stroke-width="2"/>`;
      const wy = yv(v);
      s += `<path d="M${x - 31} ${wy - 2} Q${x} ${wy + 9} ${x + 31} ${wy - 2} V291 H${x - 31} Z" fill="url(#${p}water)" opacity="0.85"/>`;
      s += `<path d="M${x - 31} ${wy - 2} Q${x} ${wy + 9} ${x + 31} ${wy - 2}" fill="none" stroke="#2f78b0" stroke-width="1.5"/>`;
      if (stone) s += `<path d="M${x - 18} 290 l-2 -16 l10 -12 l16 -2 l12 10 l-2 18 z" fill="url(#${p}stone)" stroke="#3b362f" stroke-width="1.2"/>`;
      for (let c = 10; c <= 100; c += 10) s += `<line x1="${x - 31}" y1="${yv(c)}" x2="${x - (c % 20 ? 22 : 16)}" y2="${yv(c)}" stroke="#35506a" stroke-width="1.2"/>` + (c % 20 ? '' : tx(x - 13, yv(c) + 4, c, 'start', 500, '#35506a', 12, '').replace('style="', 'style="paint-order:stroke;stroke:#eef7fc;stroke-width:3px;'));
      return s;
    };
    g += cyl(90, 60, false) + cyl(270, 80, true);
    g += `<path d="M138 80 Q180 46 220 78" fill="none" stroke="${LEAD}" stroke-width="1.6"/>` + head(224, 82, 0.75, LEAD, 9) + nt(180, 40, 'add the stone');
    g += lb(180, 172, '60 cm³') + lead([154, 167], [118, yv(60) + 3]);
    g += lb(180, 132, '80 cm³') + lead([206, 127], [242, yv(80) + 3]);
    g += bold(180, 336, 'volume of stone = 80 − 60 = 20 cm³');
    g += pill(560, 38, 260, 'density = mass ÷ volume');
    g += lb(560, 78, 'stone: 54 g ÷ 20 cm³ = 2.7 g/cm³');
    const bx0 = 410, bx1 = 560;
    g += `<path d="M${bx0} 120 V306 Q${bx0} 314 ${bx0 + 8} 314 H${bx1 - 8} Q${bx1} 314 ${bx1} 306 V120" fill="url(#${p}glass)" stroke="#9cc4da" stroke-width="2"/>`;
    g += `<path d="M${bx0 + 1} 170 H${bx1 - 1} V305 Q${bx1 - 1} 313 ${bx1 - 9} 313 H${bx0 + 9} Q${bx0 + 1} 313 ${bx0 + 1} 305 Z" fill="url(#${p}water)" opacity="0.8"/>`;
    g += `<rect x="432" y="150" width="58" height="34" rx="3" fill="url(#${p}wood)" stroke="#7a4f22" stroke-width="1.2"/><path d="M438 159 h44 M438 168 h38" stroke="#8d5c2a" stroke-width="1" opacity="0.6"/>`;
    g += `<path d="M${bx0 + 1} 170 H${bx1 - 1}" stroke="#2f78b0" stroke-width="1.5"/>`;
    g += `<path d="M508 311 l-2 -14 l10 -10 l16 -1 l10 9 l-2 16 z" fill="url(#${p}stone)" stroke="#3b362f" stroke-width="1.2"/>`;
    g += lb(582, 150, 'wood floats', 'start') + nt(582, 168, 'ρ &lt; 1.0 g/cm³', 'start') + lead([576, 145], [490, 158]);
    g += nt(582, 228, 'water: 1.0 g/cm³', 'start') + lead([576, 224], [546, 232]);
    g += lb(582, 286, 'stone sinks', 'start') + nt(582, 304, 'ρ > 1.0 g/cm³', 'start') + lead([576, 281], [542, 298]);
    return wrap(350, 'Measuring cylinders showing the water rising from 60 to 80 cubic centimetres when a stone is added, and a beaker where wood floats and a stone sinks', defs, g);
  })()},

  'P1.5': {title: 'Load–extension graph (Extended)', caption: 'For a spring, extension is proportional to load up to the limit of proportionality: the graph is a straight line through the origin. The spring constant k = F ÷ x. Beyond the limit the line curves.', svg: (() => {
    const p = 'P1-5-';
    const defs = lg(p + 'steel', 0, 0, 1, 0, stops([0, '#8e98a3'], [0.45, '#eef1f4'], [1, '#6f7984']))
      + lg(p + 'rule', 0, 0, 1, 0, stops([0, '#f3dd9b'], [1, '#e2c26a']))
      + lg(p + 'mass', 0, 0, 1, 0, stops([0, '#5d6670'], [0.4, '#b3bac2'], [1, '#474f58']));
    let g = '';
    g += `<rect x="20" y="334" width="200" height="14" rx="4" fill="#6f7984"/><rect x="34" y="30" width="10" height="305" rx="2" fill="url(#${p}steel)" stroke="#6b737c"/>`;
    g += `<rect x="44" y="48" width="122" height="8" rx="2" fill="url(#${p}steel)" stroke="#6b737c"/><rect x="27" y="41" width="24" height="22" rx="3" fill="#59626c"/>`;
    const sx = 150; let d = `M${sx} 56 v6`;
    for (let i = 0; i < 12; i++) { const y = 62 + i * 9; d += ` C${sx + 18} ${y} ${sx + 18} ${y + 9} ${sx} ${y + 9} C${sx - 18} ${y + 9} ${sx - 18} ${y + 4.5} ${sx} ${y + 4.5}`; }
    g += `<path d="${d}" fill="none" stroke="#5f6a74" stroke-width="2.2"/><path d="M${sx} 166 V192" stroke="#3d444b" stroke-width="3"/>`;
    for (let i = 0; i < 3; i++) g += `<rect x="${sx - 24}" y="${192 + i * 15}" width="48" height="14" rx="2" fill="url(#${p}mass)" stroke="#3d444b" stroke-width="1"/>`;
    g += `<path d="M${sx + 2} 174 H208" stroke="#d9483b" stroke-width="2"/>`;
    g += `<rect x="206" y="44" width="24" height="282" rx="2" fill="url(#${p}rule)" stroke="#b0913c" stroke-width="1.2"/>`;
    for (let i = 0; i <= 27; i++) g += `<line x1="206" y1="${50 + i * 10}" x2="${206 + (i % 5 ? 6 : 11)}" y2="${50 + i * 10}" stroke="#6b5520" stroke-width="1"/>`;
    g += lb(120, 112, 'spring', 'end') + lead([124, 108], [134, 108]);
    g += lb(116, 222, 'load', 'end') + lead([120, 218], [126, 218]);
    g += lb(244, 70, 'ruler', 'start') + lead([240, 66], [228, 66]);
    g += lb(244, 178, 'pointer', 'start') + lead([240, 174], [212, 174]);
    g += nt(160, 374, 'extension = new length − original length');
    const X0 = 372, Y0 = 300;
    g += axes(X0, Y0, 700, 40, 'extension / cm', 'load / N', [[430, '1'], [488, '2'], [546, '3'], [604, '4'], [662, '5']], [[248, '2'], [196, '4'], [144, '6'], [92, '8']]);
    g += `<path d="M${X0} ${Y0} L546 144 C580 114 620 98 680 88" fill="none" style="stroke:var(--s)" stroke-width="3.5" stroke-linecap="round"/>`;
    g += `<path d="M430 248 H488 V196" fill="none" stroke="#e0703a" stroke-width="1.6" stroke-dasharray="5 4"/>` + nt(496, 230, 'gradient = k', 'start');
    g += `<circle cx="546" cy="144" r="5" fill="#fff" stroke="#e0703a" stroke-width="2.5"/>`;
    g += lb(414, 74, 'limit of proportionality', 'start') + lead([500, 80], [542, 140]);
    g += pill(620, 262, 150, 'k = F ÷ x');
    return wrap(386, 'A spring stretched by masses beside a ruler, and a graph of load against extension that is straight up to the limit of proportionality and then curves', defs, g);
  })()},

  'P1.6': {title: 'Where the energy goes: a filament lamp', caption: 'Energy is conserved: 100 J in means 100 J out. Only 10 J is transferred usefully as light; 90 J is wasted heating the surroundings. Efficiency = useful energy output ÷ total energy input × 100% = 10%.', svg: (() => {
    const p = 'P1-6-';
    const defs = rg(p + 'bulb', stops([0, '#fffbe0'], [0.6, '#fff3b0'], [1, '#e9d98a']), 0.42, 0.38, 0.6)
      + rg(p + 'halo', stops([0, '#ffd34d', 0.55], [1, '#ffd34d', 0]))
      + lg(p + 'cap', 0, 0, 1, 0, stops([0, '#8e98a3'], [0.5, '#eef1f4'], [1, '#6f7984']))
      + lg(p + 'in', 0, 0, 1, 0, stops([0, '#4a45c4'], [1, '#6c67e0']))
      + lg(p + 'heat', 0, 0, 0, 1, stops([0, '#e8803e'], [1, '#d9483b']));
    let g = '';
    g += `<circle cx="92" cy="128" r="78" fill="url(#${p}halo)"/>`;
    g += `<path d="M66 196 C66 176 40 162 40 128 A52 52 0 1 1 144 128 C144 162 118 176 118 196 Z" fill="url(#${p}bulb)" stroke="#c9b35a" stroke-width="1.8"/>`;
    g += `<path d="M80 196 L84 140 M104 196 L100 140" stroke="#6f6a4a" stroke-width="1.5" fill="none"/>`;
    let f = 'M84 140'; for (let i = 0; i < 8; i++) f += ' q1 -8 2 0';
    g += `<path d="${f}" fill="none" stroke="#e8701f" stroke-width="2.4"/>`;
    g += `<rect x="64" y="196" width="56" height="36" rx="4" fill="url(#${p}cap)" stroke="#5d6670" stroke-width="1.2"/>`;
    g += `<path d="M64 206 h56 M64 216 h56 M64 226 h56" stroke="#6f7984" stroke-width="1.2"/><path d="M80 232 h24 l-4 10 h-16 z" fill="#3d444b"/>`;
    g += nt(92, 266, 'filament lamp');
    const x0 = 176, xs = 380, yt = 84;
    g += `<path d="M${x0} ${yt} H${xs} V${yt + 120} H${x0} Z" fill="url(#${p}in)"/>`;
    g += `<path d="M${xs} ${yt} H650 V${yt + 12} H${xs} Z" fill="#f2c230"/><path d="M650 ${yt - 8} L678 ${yt + 6} L650 ${yt + 20} Z" fill="#f2c230"/>`;
    g += `<path d="M${xs} ${yt + 12} A128 128 0 0 1 508 ${yt + 140} V282 H400 V${yt + 140} A20 20 0 0 0 ${xs} ${yt + 120} Z" fill="url(#${p}heat)"/>`;
    g += `<path d="M388 282 L454 318 L520 282 Z" fill="#d9483b"/>`;
    g += bold(278, 140, '100 J', 'middle', '#fff', 22) + tx(278, 164, 'electrical energy in', 'middle', 500, '#fff', 14);
    g += lb(664, 66, '10 J light (useful)', 'end');
    g += lb(530, 236, '90 J thermal energy', 'start') + nt(530, 254, 'wasted: heats the', 'start') + nt(530, 270, 'surroundings', 'start');
    g += pill(196, 308, 340, 'efficiency = 10 J ÷ 100 J × 100% = 10%');
    return wrap(340, 'A filament lamp and a Sankey diagram: 100 J of electrical energy in, 10 J out as useful light and 90 J wasted as thermal energy', defs, g);
  })()},

  'P1.7': {title: 'Pressure, force and area', caption: 'Pressure = force ÷ area (p = F ÷ A). The same force on a small area gives a high pressure, which is why knives and pins are sharp. Spreading a force over a large area gives a low pressure, as with snowshoes and wide tyres.', svg: (() => {
    const p = 'P1-7-';
    const defs = lg(p + 'front', 0, 0, 0, 1, stops([0, '#c8553d'], [1, '#a23f2c']))
      + lg(p + 'foam', 0, 0, 0, 1, stops([0, '#fbe7a6'], [1, '#efc966']));
    let g = '';
    g += `<path d="M24 250 H112 C122 250 124 276 132 276 H206 C214 276 216 250 226 250 H414 C422 250 424 258 430 258 H630 C636 258 638 250 646 250 H696 V306 H24 Z" fill="url(#${p}foam)" stroke="#c9a23c" stroke-width="1.5"/>`;
    for (const [x, y, r] of [[60, 280, 4], [90, 294, 3], [160, 296, 4], [250, 284, 3], [300, 296, 4], [350, 278, 3], [400, 292, 4], [470, 288, 3], [540, 296, 4], [600, 282, 3], [660, 290, 4], [200, 290, 2.5], [520, 274, 2.5]]) g += `<circle cx="${x}" cy="${y}" r="${r}" fill="#e2b552" opacity="0.7"/>`;
    const brick = (x, y, w, h) => `<path d="M${x} ${y} l18 -12 h${w} l-18 12 z" fill="#d97a5e" stroke="#7d2f20" stroke-width="1.2"/><path d="M${x + w} ${y} l18 -12 v${h} l-18 12 z" fill="#8f3524" stroke="#7d2f20" stroke-width="1.2"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${p}front)" stroke="#7d2f20" stroke-width="1.2"/>`;
    g += brick(140, 126, 60, 150) + brick(424, 198, 180, 60);
    g += arrow(170, 34, 170, 106, 'var(--s)', 3.5, 13) + arrow(514, 104, 514, 178, 'var(--s)', 3.5, 13);
    g += lb(182, 64, 'weight 60 N', 'start') + lb(526, 136, 'weight 60 N', 'start');
    g += nt(236, 200, 'end area 0.01 m²', 'start') + lead([232, 196], [210, 196]);
    g += tx(514, 234, 'face area 0.03 m²', 'middle', 500, '#fff', 13);
    g += lb(180, 332, 'small area: high pressure') + nt(180, 352, '60 N ÷ 0.01 m² = 6000 Pa');
    g += lb(530, 332, 'large area: low pressure') + nt(530, 352, '60 N ÷ 0.03 m² = 2000 Pa');
    g += pill(560, 52, 200, 'p = F ÷ A');
    return wrap(364, 'The same brick standing on its end sinks deep into foam, and lying flat sinks only a little', defs, g);
  })()},

  // ---------------- P2 Thermal physics ----------------

  'P2.1': {title: 'Changes of state', caption: 'Melting and boiling (or evaporation) need energy to be transferred to the substance; freezing and condensation transfer energy away. The particles themselves do not change, only their arrangement, separation and motion.', svg: (() => {
    const p = 'P2-1-';
    const defs = sphere(p + 'pt', '#dcd9ff', '#7a74e6', '#3b3699') + lg(p + 'box', 0, 0, 0, 1, stops([0, '#f6f8fb'], [1, '#e9eef5']));
    const box = x => `<rect x="${x}" y="118" width="164" height="142" rx="10" fill="url(#${p}box)" stroke="#a9b6c6" stroke-width="1.8"/>`;
    const ball = (x, y) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="9" fill="url(#${p}pt)"/>`;
    let g = box(36);
    for (let r = 0; r < 6; r++) for (let c = 0; c < 7; c++) g += ball(54 + c * 21.5, 144 + r * 21);
    g += box(278);
    for (const [x, y] of [[296, 248], [316, 249], [337, 247], [358, 249], [379, 248], [400, 249], [421, 247], [306, 230], [327, 229], [349, 231], [371, 228], [392, 231], [413, 229], [297, 211], [318, 212], [340, 210], [361, 212], [384, 210], [406, 213], [426, 211], [308, 193], [330, 192], [352, 194], [374, 191], [397, 193], [418, 194], [320, 175], [343, 174], [366, 176], [388, 174], [409, 176]]) g += ball(x, y);
    g += box(520);
    for (const [x, y, dx, dy] of [[548, 146, 1, 0.6], [612, 140, -1, 0.4], [662, 162, -0.6, 1], [574, 196, 1, -0.3], [642, 214, -1, -0.7], [552, 240, 0.8, -1], [608, 246, 1, 0.2], [672, 238, -0.5, -1]]) {
      const l = Math.hypot(dx, dy); g += arrow(x, y, x + 24 * dx / l, y + 24 * dy / l, '#9b96df', 1.6, 7) + ball(x, y);
    }
    g += bold(118, 106, 'solid') + bold(360, 106, 'liquid') + bold(602, 106, 'gas');
    g += nt(118, 280, 'vibrate in fixed places') + nt(360, 280, 'slide past each other') + nt(602, 280, 'fast, far apart');
    const IN = '#d9483b', OUT = '#3f6fd1';
    for (const x of [196, 438]) {
      g += `<path d="M${x} 114 Q${x + 43} 62 ${x + 86} 114" fill="none" stroke="${IN}" stroke-width="2.5"/>` + head(x + 87, 116, 0.88, IN, 11);
      g += `<path d="M${x + 86} 296 Q${x + 43} 342 ${x} 296" fill="none" stroke="${OUT}" stroke-width="2.5"/>` + head(x - 1, 294, -2.3, OUT, 11);
    }
    g += lb(239, 40, 'melting') + tx(239, 58, 'energy in', 'middle', 500, IN, 13);
    g += lb(481, 40, 'boiling or evaporation') + tx(481, 58, 'energy in', 'middle', 500, IN, 13);
    g += lb(239, 352, 'freezing') + tx(239, 370, 'energy out', 'middle', 500, OUT, 13);
    g += lb(481, 352, 'condensation') + tx(481, 370, 'energy out', 'middle', 500, OUT, 13);
    return wrap(384, 'Particles in a solid, a liquid and a gas, with melting and boiling taking energy in and freezing and condensation giving energy out', defs, g);
  })()},

  'P2.2': {title: 'Heating ice to steam', caption: 'Water melts at 0 °C and boils at 100 °C at standard atmospheric pressure. While it melts or boils the temperature stays the same: the energy is used to separate the particles, not to raise the temperature.', svg: (() => {
    const X0 = 96, Y0 = 300, yT = T => 264 - 1.8 * T;
    let g = axes(X0, Y0, 700, 36, 'time (heating at a steady rate)', 'temperature / °C', [], [[yT(-20), '−20'], [yT(0), '0'], [yT(50), '50'], [yT(100), '100']]);
    g += `<path d="M${X0} ${yT(0)} H690 M${X0} ${r1(yT(100))} H690" stroke="#9aa79f" stroke-width="1.2" stroke-dasharray="5 5"/>`;
    const P = [[X0, yT(-20)], [150, yT(0)], [282, yT(0)], [392, yT(100)], [600, yT(100)], [668, yT(118)]];
    const seg = (a, c) => `<path d="M${P[a][0]} ${r1(P[a][1])} L${P[a + 1][0]} ${r1(P[a + 1][1])}" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`;
    g += seg(0, '#6fb3e0') + seg(1, '#8a7fe0') + seg(2, '#3f6fd1') + seg(3, '#8a7fe0') + seg(4, '#c26a9a');
    for (const [x, y] of P.slice(1, 5)) g += `<circle cx="${x}" cy="${r1(y)}" r="4" fill="#fff" stroke="#33463b" stroke-width="1.5"/>`;
    g += lb(130, 256, 'ice', 'end');
    g += lb(216, yT(0) - 12, 'melting') + nt(216, yT(0) + 22, 'solid + liquid at 0 °C');
    g += lb(350, 196, 'water', 'start');
    g += lb(496, yT(100) - 12, 'boiling') + nt(496, yT(100) + 22, 'liquid + gas at 100 °C');
    g += lb(662, 82, 'steam', 'middle');
    g += pill(560, 192, 252, 'temperature stays constant');
    g += nt(560, 228, 'while the state is changing');
    return wrap(352, 'Heating curve for water: the temperature rises, stays flat at 0 °C while melting, rises, stays flat at 100 °C while boiling, then rises again', '', g);
  })()},

  'P2.3': {title: 'Conduction, convection and radiation', caption: 'Conduction: energy passes through a solid as particles vibrate (and, in metals, free electrons move). Convection: in liquids and gases, warmer fluid expands, becomes less dense and rises; cooler fluid sinks. Radiation: infrared waves need no medium.', svg: (() => {
    const p = 'P2-3-';
    const defs = lg(p + 'rod', 0, 0, 1, 0, stops([0, '#e0502c'], [0.25, '#e8a24a'], [0.6, '#b9c0c7'], [1, '#9aa3ad']))
      + lg(p + 'flame', 0, 1, 0, 0, stops([0, '#3f6fd1'], [0.45, '#7aa6f0'], [1, '#bcd3ff', 0.6]))
      + lg(p + 'barrel', 0, 0, 1, 0, stops([0, '#6f7984'], [0.5, '#d8dde2'], [1, '#5d6670']))
      + lg(p + 'water', 0, 0, 0, 1, stops([0, '#bfe0f5'], [1, '#8cc7ea']))
      + lg(p + 'glass', 0, 0, 1, 0, stops([0, '#cfe6f3', 0.8], [0.3, '#f4fbff', 0.4], [1, '#b9d9ea', 0.8]))
      + lg(p + 'loop', 0, 0, 1, 0, stops([0, '#d9483b'], [1, '#3f6fd1']))
      + lg(p + 'heater', 0, 0, 1, 0, stops([0, '#5d6670'], [1, '#8e98a3']))
      + rg(p + 'glow', stops([0, '#ff6a3d', 0.5], [1, '#ff6a3d', 0]))
      + sphere(p + 'hot', '#ffe1c8', '#e8833a', '#9c4512') + sphere(p + 'cool', '#e3e6ea', '#9aa3ad', '#5d6670');
    const burner = (x, y) => `<path d="M${x} ${y} C${x - 12} ${y + 16} ${x - 10} ${y + 30} ${x} ${y + 34} C${x + 10} ${y + 30} ${x + 12} ${y + 16} ${x} ${y}" fill="url(#${p}flame)"/><path d="M${x} ${y + 12} C${x - 5} ${y + 22} ${x - 4} ${y + 30} ${x} ${y + 33} C${x + 4} ${y + 30} ${x + 5} ${y + 22} ${x} ${y + 12}" fill="#2c4fa8"/><rect x="${x - 7}" y="${y + 34}" width="14" height="42" fill="url(#${p}barrel)" stroke="#4d555e" stroke-width="1"/><rect x="${x - 22}" y="${y + 76}" width="44" height="8" rx="2" fill="#4d555e"/>`;
    let g = hd(126, 30, 'Conduction') + hd(360, 30, 'Convection') + hd(594, 30, 'Radiation');
    // conduction
    g += `<rect x="24" y="74" width="204" height="18" rx="4" fill="url(#${p}rod)" stroke="#5d6670" stroke-width="1.2"/>`;
    g += burner(48, 94);
    g += arrow(90, 60, 212, 60, '#d9483b', 2, 9) + nt(150, 52, 'energy flows');
    g += `<path d="M120 92 L100 112 M200 92 L224 112" stroke="#a9b6c6" stroke-width="1" stroke-dasharray="3 3"/><rect x="96" y="112" width="132" height="92" rx="10" fill="#fff" stroke="#a9b6c6" stroke-width="1.5"/>`;
    for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) {
      const x = 116 + c * 23, y = 132 + r * 26, amp = 4 - c * 0.8;
      g += `<path d="M${r1(x - amp - 6)} ${y} h-3 M${r1(x + amp + 6)} ${y} h3" stroke="#e8833a" stroke-width="1.5" opacity="${(1 - c * 0.18).toFixed(2)}"/>`;
      g += `<circle cx="${x}" cy="${y}" r="8" fill="url(#${p}${c < 2 ? 'hot' : 'cool'})"/>`;
    }
    g += nt(162, 226, 'particles vibrate and') + nt(162, 243, 'pass energy along;') + nt(162, 260, 'free electrons in metals');
    // convection
    g += `<path d="M262 74 V260 Q262 270 272 270 H448 Q458 270 458 260 V74" fill="url(#${p}glass)" stroke="#9cc4da" stroke-width="2"/>`;
    g += `<path d="M263 100 H457 V260 Q457 269 448 269 H272 Q263 269 263 260 Z" fill="url(#${p}water)"/><path d="M263 100 H457" stroke="#4f9fd2" stroke-width="1.5"/>`;
    g += `<rect x="246" y="272" width="228" height="5" rx="2" fill="#7d8790"/>`;
    g += `<path d="M300 246 V136 Q300 118 318 118 H404 Q422 118 422 136 V228 Q422 246 404 246 H318 Q300 246 300 228" fill="none" stroke="url(#${p}loop)" stroke-width="4" stroke-linecap="round"/>`;
    g += head(300, 178, -Math.PI / 2, '#d9483b', 13) + head(368, 118, 0, '#9a5d86', 13) + head(422, 190, Math.PI / 2, '#3f6fd1', 13) + head(352, 246, Math.PI, '#6a64c0', 13);
    g += nt(361, 172, 'warm water rises:') + nt(361, 188, 'less dense') + nt(361, 216, 'cool water sinks');
    g += burner(300, 280);
    // radiation
    g += `<circle cx="514" cy="170" r="56" fill="url(#${p}glow)"/>`;
    g += `<rect x="496" y="84" width="20" height="176" rx="4" fill="url(#${p}heater)"/><rect x="514" y="96" width="12" height="152" rx="5" fill="#ff7a3d" stroke="#c43d30" stroke-width="1.2"/>`;
    for (const y of [120, 170, 220]) {
      let d = `M540 ${y}`; for (let i = 0; i < 6; i++) d += ` q6 ${i % 2 ? 8 : -8} 12 0`;
      g += `<path d="${d}" fill="none" stroke="#d9483b" stroke-width="2"/>` + head(628, y, 0, '#d9483b', 10);
    }
    g += `<rect x="640" y="110" width="40" height="120" rx="4" fill="#2b2f33"/>` + nt(660, 250, 'absorbs');
    g += lb(594, 288, 'infrared waves') + nt(594, 308, 'no medium needed:') + nt(594, 324, 'can cross a vacuum') + nt(594, 346, 'matt black: best absorber');
    return wrap(378, 'Conduction along a metal rod heated by a Bunsen burner, a convection current in a heated beaker of water, and infrared radiation from a heater', defs, g);
  })()},

  // ---------------- P3 Waves ----------------

  'P3.1': {title: 'Parts of a wave', caption: 'Wavelength is the distance from one crest to the next; amplitude is the height of a crest from the rest position. Wave speed = frequency × wavelength (v = fλ).', svg: (() => {
    let g = hd(24, 30, 'A transverse wave', 'start');
    g += `<path d="M24 170 H700" stroke="#9aa79f" stroke-width="1.4" stroke-dasharray="6 5"/>` + nt(700, 162, 'rest position', 'end');
    g += `<path d="${wavePath(40, 640, 170, 80, 200)}" fill="none" style="stroke:var(--s)" stroke-width="3.5" stroke-linecap="round"/>`;
    g += `<path d="M90 90 V58 M290 90 V58" stroke="${LEAD}" stroke-width="1.2" stroke-dasharray="3 3"/>` + dbl(90, 66, 290, 66, INK, 1.6) + lb(190, 54, 'wavelength λ');
    g += `<path d="M490 90 H528" stroke="${LEAD}" stroke-width="1.2" stroke-dasharray="3 3"/>` + dbl(520, 170, 520, 90, INK, 1.6) + lb(530, 134, 'amplitude', 'start');
    g += lb(490, 76, 'crest') + `<circle cx="490" cy="90" r="4" fill="${INK}"/>`;
    g += lb(390, 278, 'trough') + `<circle cx="390" cy="250" r="4" fill="${INK}"/>`;
    g += arrow(548, 296, 696, 296, INK, 2.2, 12) + nt(622, 318, 'direction of travel');
    g += pill(176, 296, 250, 'wave speed v = f × λ');
    g += nt(176, 330, 'f = frequency: waves per second (Hz)');
    return wrap(342, 'A transverse wave with the wavelength, amplitude, crest, trough and rest position labelled', '', g);
  })()},

  'P3.2': {title: 'Refraction through a glass block', caption: 'Light slows down as it enters glass and bends towards the normal; it speeds up as it leaves and bends away from the normal. The angle of incidence i and angle of refraction r are measured from the normal. Refractive index n = sin i ÷ sin r (Extended).', svg: (() => {
    const p = 'P3-2-';
    const defs = lg(p + 'glass', 0, 0, 1, 1, stops([0, '#eaf7fe'], [0.5, '#dff1fb'], [1, '#c6e3f3']));
    const I = 50 * Math.PI / 180, Rr = Math.asin(Math.sin(I) / 1.5);
    const P = [300, 130], S = [300 - 150 * Math.sin(I), 130 - 150 * Math.cos(I)], Q = [300 + 150 * Math.tan(Rr), 280];
    const E = [Q[0] + 110 * Math.sin(I), 280 + 110 * Math.cos(I)];
    const RAY = '#d9483b';
    let g = `<rect x="220" y="130" width="280" height="150" rx="3" fill="url(#${p}glass)" stroke="#9cc4da" stroke-width="2"/><path d="M226 136 H494" stroke="#fff" stroke-width="3" opacity="0.8"/>`;
    g += `<path d="M300 58 V202 M${r1(Q[0])} 208 V352" stroke="#5b7568" stroke-width="1.4" stroke-dasharray="6 5"/>`;
    const ray = (A, B) => { const a = Math.atan2(B[1] - A[1], B[0] - A[0]), m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2]; return `<line x1="${r1(A[0])}" y1="${r1(A[1])}" x2="${r1(B[0])}" y2="${r1(B[1])}" stroke="${RAY}" stroke-width="2.6" stroke-linecap="round"/>` + head(m[0] + 6 * Math.cos(a), m[1] + 6 * Math.sin(a), a, RAY, 12); };
    g += ray(S, P) + ray(P, Q) + ray(Q, E);
    g += `<path d="M300 94 A36 36 0 0 0 ${r1(300 - 36 * Math.sin(I))} ${r1(130 - 36 * Math.cos(I))}" fill="none" stroke="#e0703a" stroke-width="2"/>` + bold(278, 84, 'i', 'middle', '#c2551f');
    g += `<path d="M300 166 A36 36 0 0 0 ${r1(300 + 36 * Math.sin(Rr))} ${r1(130 + 36 * Math.cos(Rr))}" fill="none" stroke="#e0703a" stroke-width="2"/>` + bold(312, 186, 'r', 'middle', '#c2551f');
    g += lb(170, 96, 'incident ray', 'end') + lead([174, 92], [236, 76.4]);
    g += lb(340, 62, 'normal', 'start') + lead([336, 58], [300, 66]);
    g += lb(540, 172, 'refracted ray', 'start') + nt(540, 190, 'bends towards the normal', 'start') + lead([536, 168], [350, 214]);
    g += lb(540, 252, 'glass block', 'start') + lead([536, 248], [498, 248]);
    g += lb(540, 330, 'emergent ray', 'start') + nt(540, 348, 'parallel to the incident ray', 'start') + lead([536, 326], [439, 322]);
    g += nt(90, 200, 'air') + nt(238, 270, 'glass', 'start');
    g += pill(596, 64, 200, 'n = sin i ÷ sin r');
    g += nt(596, 102, 'light slows down in glass');
    return wrap(372, 'A ray of light refracting through a rectangular glass block, with the normal and the angles of incidence and refraction', defs, g);
  })()},

  'P3.3': {title: 'The electromagnetic spectrum', caption: 'All electromagnetic waves travel at the same speed in a vacuum. From radio waves to gamma rays, wavelength decreases and frequency increases.', svg: (() => {
    const p = 'P3-3-';
    const defs = lg(p + 'vis', 0, 0, 1, 0, stops([0, '#ff6b6b'], [0.2, '#ffa94d'], [0.4, '#ffe066'], [0.6, '#69db7c'], [0.8, '#4dabf7'], [1, '#9775fa']))
      + lg(p + 'wv', 0, 0, 1, 0, stops([0, '#b04a3a'], [0.5, '#7a5bb0'], [1, '#4b2f9e']))
      + `<clipPath id="${p}clip"><rect x="16" y="104" width="688" height="56" rx="12"/></clipPath>`;
    // chirped wave: wavelength shrinks from 150 to 6 px
    let ph = 0, d = '';
    for (let x = 24; x <= 696; x += 0.5) { const lam = 150 * Math.pow(6 / 150, (x - 24) / 672); ph += 2 * Math.PI * 0.5 / lam; d += (d ? ' L' : 'M') + r1(x) + ' ' + r1(64 - 22 * Math.sin(ph)); }
    let g = `<path d="${d}" fill="none" stroke="url(#${p}wv)" stroke-width="2.2" stroke-linejoin="round"/>`;
    const names = ['Radio waves', 'Microwaves', 'Infrared', 'Visible', 'Ultraviolet', 'X-rays', 'Gamma rays'];
    const cols = ['#f4b9b2', '#f8cfa3', '#f6dfa0', `url(#${p}vis)`, '#cfc8f6', '#bdb5ef', '#aca2e8'];
    const uses = [['radio, TV', 'communication'], ['mobile phones,', 'cooking'], ['TV remotes,', 'thermal imaging'], ['seeing,', 'photography'], ['security marks,', 'sterilising'], ['medical images,', 'security scans'], ['cancer therapy,', 'sterilising']];
    const w = 688 / 7;
    g += `<g clip-path="url(#${p}clip)">` + names.map((n, i) => `<rect x="${r1(16 + i * w)}" y="104" width="${r1(w + 0.5)}" height="56" fill="${cols[i]}"/>`).join('') + '</g>';
    g += `<rect x="16" y="104" width="688" height="56" rx="12" fill="none" stroke="#a9a3d8" stroke-width="1.2"/>`;
    for (let i = 1; i < 7; i++) g += `<line x1="${r1(16 + i * w)}" y1="104" x2="${r1(16 + i * w)}" y2="160" stroke="#fff" stroke-width="1.5"/>`;
    names.forEach((n, i) => { const cx = 16 + (i + 0.5) * w; g += bold(cx, 137, n, 'middle', INK, 14.5) + nt(cx, 182, uses[i][0]) + nt(cx, 198, uses[i][1]); });
    g += lb(16, 238, 'wavelength decreases', 'start') + arrow(200, 233, 700, 233, INK, 2, 11);
    g += lb(16, 268, 'frequency increases', 'start') + arrow(200, 263, 700, 263, INK, 2, 11);
    g += pill(360, 306, 420, 'all travel at 3.0 × 10⁸ m/s in a vacuum');
    return wrap(338, 'The electromagnetic spectrum from radio waves to gamma rays, with uses, wavelength decreasing and frequency increasing', defs, g);
  })()},

  'P3.4': {title: 'Sound waves', caption: 'Sound is made by vibrating objects and needs a medium to travel through. In air, sound is a longitudinal wave of compressions and rarefactions (Extended). Humans hear about 20 Hz to 20 kHz; a larger amplitude is louder and a higher frequency is higher pitched.', svg: (() => {
    const p = 'P3-4-';
    const defs = lg(p + 'cone', 0, 0, 1, 0, stops([0, '#6f7984'], [1, '#c9cfd5']))
      + lg(p + 'band', 0, 0, 1, 0, stops([0, '#5a55d6', 0], [0.5, '#5a55d6', 0.22], [1, '#5a55d6', 0]))
      + sphere(p + 'pt', '#d6e6f7', '#6f9fd0', '#3a628f');
    const lam = 150, xs = 130;
    let g = hd(24, 34, 'Sound: a longitudinal wave', 'start') + nt(696, 34, 'air particles vibrate along the direction of travel', 'end');
    for (const c of [205, 355, 505, 655]) g += `<rect x="${c - 30}" y="106" width="60" height="138" fill="url(#${p}band)"/>`;
    // loudspeaker
    g += `<rect x="24" y="148" width="28" height="64" rx="4" fill="#3d444b"/><path d="M52 160 L98 112 V248 L52 200 Z" fill="url(#${p}cone)" stroke="#4d555e" stroke-width="1.5"/><ellipse cx="98" cy="180" rx="6" ry="68" fill="#d8dde2" stroke="#4d555e" stroke-width="1.5"/>`;
    for (let j = 0; j < 6; j++) {
      const y = 120 + j * 22;
      for (let x0 = 112; x0 <= 692; x0 += 12) {
        const x = x0 + 9 * Math.sin(2 * Math.PI * (x0 - xs) / lam), jy = ((x0 * 7 + j * 13) % 5) - 2;
        if (x < 108 || x > 698) continue;
        g += `<circle cx="${r1(x)}" cy="${y + jy}" r="4.5" fill="url(#${p}pt)"/>`;
      }
    }
    g += lb(70, 90, 'loudspeaker') + lead([70, 96], [76, 136]);
    g += lb(355, 90, 'compression') + lead([355, 96], [355, 110]);
    g += lb(580, 90, 'rarefaction') + lead([580, 96], [580, 110]);
    g += dbl(52, 268, 100, 268, INK, 1.6) + nt(76, 290, 'cone vibrates');
    g += dbl(205, 264, 355, 264, INK, 1.6) + lb(280, 288, 'wavelength');
    g += arrow(500, 264, 690, 264, INK, 2.2, 12) + nt(595, 288, 'direction of travel');
    g += pill(176, 322, 300, 'humans hear 20 Hz to 20 kHz');
    g += nt(344, 327, 'louder: bigger amplitude; higher pitch: higher frequency', 'start');
    return wrap(352, 'A loudspeaker sending a longitudinal sound wave of compressions and rarefactions through air', defs, g);
  })()},

  // ---------------- P4 Electricity and magnetism ----------------

  'P4.1': {title: 'Magnetic poles', caption: 'Unlike poles (N and S) attract; like poles (N and N, or S and S) repel. A magnet attracts magnetic materials such as iron, steel, nickel and cobalt, but not non-magnetic materials such as copper or plastic.', svg: (() => {
    const p = 'P4-1-';
    const defs = lg(p + 'N', 0, 0, 0, 1, stops([0, '#ee6b5e'], [1, '#b8382c'])) + lg(p + 'S', 0, 0, 0, 1, stops([0, '#6f97e6'], [1, '#2f5bb8']))
      + lg(p + 'nail', 0, 0, 1, 0, stops([0, '#6f7984'], [0.5, '#d8dde2'], [1, '#5d6670']));
    const FL = '#7d8b84';
    const magnet = (x, y, w, left) => { const h = 36, right = left === 'N' ? 'S' : 'N'; return `<rect x="${x}" y="${y - h / 2}" width="${w / 2}" height="${h}" fill="url(#${p}${left})"/><rect x="${x + w / 2}" y="${y - h / 2}" width="${w / 2}" height="${h}" fill="url(#${p}${right})"/><rect x="${x}" y="${y - h / 2}" width="${w}" height="${h}" rx="3" fill="none" stroke="#3a3f45" stroke-width="1.5"/>` + bold(x + w / 4, y + 6, left, 'middle', '#fff', 18) + bold(x + 3 * w / 4, y + 6, right, 'middle', '#fff', 18); };
    const fl = (d) => `<path d="${d}" fill="none" stroke="${FL}" stroke-width="1.4"/>`;
    let g = '';
    // row 1: attract (N at 204 faces S at 296)
    let y = 66;
    g += magnet(24, y, 180, 'S') + magnet(296, y, 180, 'S');
    for (const dy of [-12, -4, 4, 12]) g += fl(`M204 ${y + dy} Q250 ${y + dy * 1.5} 296 ${y + dy}`) + head(254, y + dy * 1.25, 0, FL, 8);
    for (const s of [-1, 1]) g += fl(`M204 ${y + 18 * s} Q250 ${y + 46 * s} 296 ${y + 18 * s}`) + head(254, y + 32 * s, 0, FL, 8);
    g += arrow(90, y + 34, 130, y + 34, 'var(--s)', 2.5, 10) + arrow(410, y + 34, 370, y + 34, 'var(--s)', 2.5, 10);
    g += lb(500, y - 2, 'unlike poles attract', 'start') + nt(500, y + 16, 'N and S', 'start');
    // row 2: repel (N at 204 faces N at 296)
    y = 186;
    g += magnet(24, y, 180, 'S') + magnet(296, y, 180, 'N');
    for (const s of [-1, 1]) for (let k = 1; k <= 3; k++) {
      const y0 = y + s * 4 * k, ex = 236 - 4 * k, ey = y + s * (36 + 12 * k);
      g += fl(`M204 ${y0} C${214 + 6 * k} ${y0} ${240 - 2 * k} ${y + s * (16 + 8 * k)} ${ex} ${ey}`) + head(ex - 0.6, ey + s * 3, s * Math.PI / 2 + 0.25 * s, FL, 8);
      g += fl(`M296 ${y0} C${286 - 6 * k} ${y0} ${260 + 2 * k} ${y + s * (16 + 8 * k)} ${500 - ex} ${ey}`) + head(500 - ex + 0.6, ey + s * 3, s * Math.PI / 2 - 0.25 * s, FL, 8);
    }
    g += `<path d="M246 ${y - 4} l8 8 M254 ${y - 4} l-8 8" stroke="${LEAD}" stroke-width="1.5"/>`;
    g += arrow(130, y + 34, 90, y + 34, 'var(--s)', 2.5, 10) + arrow(370, y + 34, 410, y + 34, 'var(--s)', 2.5, 10);
    g += lb(500, y - 2, 'like poles repel', 'start') + nt(500, y + 16, 'N and N, or S and S', 'start');
    // row 3: magnetic materials
    y = 290;
    g += magnet(24, y, 180, 'S');
    g += `<path d="M190 304 v40 a6 6 0 0 0 12 0 v-32 a4 4 0 0 0 -8 0 v26" fill="none" stroke="#8e98a3" stroke-width="2.5" stroke-linecap="round"/>`;
    g += `<path d="M40 308 h10 M45 308 V352" stroke="url(#${p}nail)" stroke-width="5" stroke-linecap="round"/><path d="M42 352 L45 360 L48 352 Z" fill="#6f7984"/>`;
    g += nt(66, 346, 'iron nail', 'start') + nt(176, 366, 'steel clip', 'end');
    g += lb(244, 300, 'magnetic: iron, steel, nickel, cobalt', 'start') + nt(244, 318, 'attracted to a magnet', 'start');
    g += lb(244, 348, 'non-magnetic: copper, aluminium, plastic', 'start') + nt(244, 366, 'not attracted', 'start');
    return wrap(378, 'Bar magnets: unlike poles attract and like poles repel, with field lines; a magnet picks up an iron nail and a steel clip', defs, g);
  })()},

  'P4.2': {title: 'Voltage, current and resistance', caption: 'Resistance = potential difference ÷ current (R = V ÷ I). Current is measured with an ammeter in series; potential difference with a voltmeter in parallel across the component.', svg: (() => {
    let g = wire('M214 70 H60 V250 H212 M268 250 H420 V177 M420 143 V70 H266');
    g += wire('M170 250 V320 H223 M257 320 H310 V250');
    g += battery(240, 70) + meter(420, 160, 'A') + resistor(240, 250) + meter(240, 320, 'V') + junction(170, 250) + junction(310, 250);
    g += head(124, 70, Math.PI, '#d9483b', 11) + tx(130, 92, 'current', 'middle', 500, '#d9483b', 13);
    g += lb(240, 234, 'resistor');
    g += lb(470, 54, 'battery (two cells)', 'start') + lead([464, 50], [262, 54]);
    g += lb(470, 164, 'ammeter in series', 'start') + nt(470, 182, 'reads 2.0 A', 'start') + lead([464, 160], [439, 160]);
    g += lb(470, 318, 'voltmeter in parallel', 'start') + nt(470, 336, 'reads 6.0 V', 'start') + lead([464, 314], [300, 342], [252, 334]);
    g += pill(586, 236, 200, 'R = V ÷ I');
    g += nt(586, 272, '6.0 V ÷ 2.0 A = 3.0 Ω');
    return wrap(360, 'A circuit with a battery, an ammeter in series and a voltmeter in parallel across a resistor', '', g);
  })()},

  'P4.3': {title: 'Series and parallel circuits', caption: 'Series: one loop, the same current everywhere and the supply voltage shared between components. Parallel: branches; the currents in the branches add up to the current from the supply, and each branch gets the full voltage.', svg: (() => {
    const p = 'P4-3-';
    const defs = glowGrad(p + 'glow');
    let g = hd(180, 30, 'Series') + hd(550, 30, 'Parallel');
    // series
    g += wire('M40 80 H154 M206 80 H320 V163 M320 197 V280 H256 M224 280 H136 M104 280 H40 V197 M40 163 V80');
    g += battery(180, 80) + meter(40, 180, 'A') + meter(320, 180, 'A') + lamp(120, 280, p + 'glow') + lamp(240, 280, p + 'glow');
    g += bold(180, 52, '6 V') + nt(62, 186, '0.2 A', 'start') + nt(298, 186, '0.2 A', 'end') + nt(120, 250, '3 V') + nt(240, 250, '3 V');
    // parallel
    g += wire('M420 80 H524 M576 80 H680 V280 H627 M593 280 H536 M504 280 H420 V152 M420 118 V80 M420 190 H504 M536 190 H593 M627 190 H680');
    g += battery(550, 80) + meter(420, 135, 'A') + meter(610, 190, 'A') + meter(610, 280, 'A') + lamp(520, 190, p + 'glow') + lamp(520, 280, p + 'glow') + junction(420, 190) + junction(680, 190);
    g += bold(550, 52, '6 V') + nt(396, 140, '0.6 A', 'end') + nt(610, 224, '0.3 A') + nt(610, 314, '0.3 A') + nt(520, 166, '6 V') + nt(520, 256, '6 V');
    g += lb(180, 336, 'same current everywhere') + nt(180, 356, 'supply shared: 3 V + 3 V = 6 V');
    g += lb(550, 336, 'branch currents add up') + nt(550, 356, '0.3 A + 0.3 A = 0.6 A; each lamp gets 6 V');
    return wrap(370, 'A series circuit with two lamps sharing 6 V and the same 0.2 A everywhere, and a parallel circuit where 0.3 A and 0.3 A add to 0.6 A', defs, g);
  })()},

  'P4.4': {title: 'How a fuse and earth wire keep you safe', caption: 'The fuse is in the live wire. If a fault connects the live wire to the metal case, a large current flows through the earth wire to the ground; the fuse melts and cuts off the supply, so the case does not stay live. Choose a fuse rating just above the normal current.', svg: (() => {
    const p = 'P4-4-';
    const defs = lg(p + 'case', 0, 0, 1, 1, stops([0, '#eef1f4'], [0.5, '#d4d9de'], [1, '#b3bac2']));
    const LIVE = '#8b5a2b', NEU = '#3f6fd1', RED = '#d9483b';
    let g = '';
    g += `<rect x="320" y="80" width="180" height="180" rx="14" fill="url(#${p}case)" stroke="#6b737c" stroke-width="4"/>`;
    g += `<path d="M40 110 H150 M198 110 H380" fill="none" stroke="${LIVE}" stroke-width="3.5" stroke-linecap="round"/><path d="M40 170 H380" fill="none" stroke="${NEU}" stroke-width="3.5" stroke-linecap="round"/>`;
    g += `<path d="M40 230 H326 M40 230 V262" fill="none" stroke="#2f8f4e" stroke-width="3.5" stroke-linecap="round"/><path d="M40 230 H326 M40 230 V262" fill="none" stroke="#f2c230" stroke-width="3.5" stroke-dasharray="6 8"/>`;
    g += `<path d="M22 264 h36 M28 271 h24 M34 278 h12" stroke="${WIRE}" stroke-width="2.2"/><circle cx="326" cy="230" r="5" fill="#59626c"/>`;
    // heating element
    let d = 'M380 110'; for (let i = 0; i < 6; i++) d += ` l${i % 2 ? -14 : 14} 10`;
    g += `<path d="${d}" fill="none" stroke="#c4733a" stroke-width="3"/>`;
    // fault: loose live strand touching the case + spark
    g += `<path d="M352 110 Q346 96 356 86" fill="none" stroke="${LIVE}" stroke-width="3" stroke-linecap="round"/>`;
    g += `<path d="M358 76 l4 8 l8 -2 l-5 7 l6 6 l-9 0 l-2 8 l-4 -7 l-8 3 l4 -8 l-6 -6 l9 0 z" fill="#ffd34d" stroke="#e0703a" stroke-width="1"/>`;
    // large fault current
    g += `<path d="M352 92 H330 V222" fill="none" stroke="${RED}" stroke-width="2" stroke-dasharray="5 4"/>` + head(330, 220, Math.PI / 2, RED, 10);
    g += head(110, 110, 0, RED, 12) + head(270, 110, 0, RED, 12) + head(250, 230, Math.PI, RED, 12) + head(110, 230, Math.PI, RED, 12);
    // melted fuse
    g += `<rect x="150" y="101" width="48" height="18" fill="#fff" stroke="${WIRE}" stroke-width="2.2"/><path d="M150 110 H167 M181 110 H198" stroke="${WIRE}" stroke-width="2"/><circle cx="168" cy="111" r="2.5" fill="#e0703a"/><circle cx="180" cy="109" r="2.5" fill="#e0703a"/>`;
    g += tx(16, 100, 'live', 'start', 600, LIVE) + tx(16, 160, 'neutral', 'start', 600, NEU) + tx(70, 220, 'earth', 'start', 600, '#2f8f4e');
    g += bold(174, 88, 'fuse melts') + nt(174, 140, 'in the live wire');
    g += nt(66, 286, 'large current to earth', 'start');
    g += lb(410, 54, 'fault: live wire touches the case') + lead([380, 60], [362, 80]);
    g += lb(522, 122, 'metal case', 'start') + lead([518, 118], [502, 118]);
    g += lb(522, 168, 'heating element', 'start') + lead([518, 164], [392, 150]);
    g += lb(522, 214, 'earthed: case', 'start') + nt(522, 232, 'cannot stay live', 'start');
    g += pill(360, 318, 400, 'fuse rating: just above the normal current');
    g += nt(360, 354, 'e.g. a kettle taking 8.7 A needs a 13 A fuse');
    return wrap(370, 'A metal-cased appliance with a fault: the live wire touches the case, a large current flows through the earth wire and the fuse in the live wire melts', defs, g);
  })()},

  'P4.5': {title: 'A transformer (Extended)', caption: 'An alternating current in the primary coil makes a changing magnetic field in the soft iron core, which induces an alternating e.m.f. in the secondary coil. Vp ÷ Vs = Np ÷ Ns: more turns on the secondary gives a step-up transformer.', svg: (() => {
    const p = 'P4-5-';
    const defs = lg(p + 'core', 0, 0, 1, 1, stops([0, '#c9cfd4'], [0.5, '#a9b1b9'], [1, '#868f98'])) + lg(p + 'cu', 0, 0, 0, 1, stops([0, '#f3b27a'], [0.5, '#d9823e'], [1, '#9c5420'])) + glowGrad(p + 'glow');
    let g = `<path d="M240 60 H480 V320 H240 Z M290 110 V270 H430 V110 Z" fill="url(#${p}core)" fill-rule="evenodd" stroke="#6b737c" stroke-width="1.5"/>`;
    for (let y = 68; y < 108; y += 8) g += `<line x1="244" y1="${y}" x2="476" y2="${y}" stroke="#7d8790" stroke-width="0.7" opacity="0.6"/>`;
    for (let y = 278; y < 318; y += 8) g += `<line x1="244" y1="${y}" x2="476" y2="${y}" stroke="#7d8790" stroke-width="0.7" opacity="0.6"/>`;
    g += `<rect x="265" y="85" width="190" height="210" rx="22" fill="none" style="stroke:var(--s)" stroke-width="1.6" stroke-dasharray="7 5"/>` + head(368, 85, 0, 'var(--s)', 10) + head(352, 295, Math.PI, 'var(--s)', 10);
    g += nt(360, 186, 'changing') + nt(360, 202, 'magnetic field');
    // coils
    const coil = (x0, x1, ys) => ys.map(y => `<path d="M${x0} ${y} L${x1} ${y + 7}" stroke="url(#${p}cu)" stroke-width="5.5" stroke-linecap="round"/>`).join('');
    const prim = [140, 160, 180, 200, 220, 240], sec = [116, 129, 142, 155, 168, 181, 194, 207, 220, 233, 246, 259];
    g += coil(232, 298, prim) + coil(422, 488, sec);
    // primary circuit with a.c. supply
    g += wire('M232 140 H110 V168 M110 212 V247 H232');
    g += `<circle cx="110" cy="190" r="22" fill="#fff" stroke="${WIRE}" stroke-width="2.2"/><path d="M96 190 q7 -12 14 0 t14 0" fill="none" stroke="${WIRE}" stroke-width="2"/>`;
    // secondary circuit with lamp
    g += wire('M488 116 H610 V172 M610 208 V266 H488');
    g += lamp(610, 190, p + 'glow', 18);
    g += lb(150, 86, 'primary coil') + nt(150, 104, 'Np turns') + lead([196, 98], [240, 150]);
    g += lb(590, 86, 'secondary coil') + nt(590, 104, 'Ns turns') + lead([536, 98], [486, 124]);
    g += lb(360, 40, 'soft iron core') + lead([360, 46], [360, 64]);
    g += lb(110, 280, 'a.c. input') + nt(110, 298, 'voltage Vp');
    g += lb(610, 300, 'output') + nt(610, 318, 'voltage Vs');
    g += pill(196, 352, 220, 'Vp ÷ Vs = Np ÷ Ns');
    g += nt(326, 357, 'more turns on the secondary: step-up', 'start');
    return wrap(380, 'A step-up transformer: an a.c. supply to the primary coil, a soft iron core, and a secondary coil with more turns lighting a lamp', defs, g);
  })()},

  // ---------------- P5 Nuclear physics ----------------

  'P5.1': {title: 'Nuclide notation', caption: 'The nucleon number A (top) is the number of protons plus neutrons; the proton number Z (bottom) is the number of protons. Neutrons = A − Z, so carbon-14 has 6 protons and 8 neutrons.', svg: (() => {
    const p = 'P5-1-';
    const defs = sphere(p + 'pr', '#ffd0c8', '#e0574a', '#8f2219') + sphere(p + 'ne', '#f1f3f5', '#aab2ba', '#5d6670') + sphere(p + 'el', '#d6e4ff', '#4a74e0', '#1d3a9a')
      + rg(p + 'halo', stops([0, '#5a55d6', 0.12], [1, '#5a55d6', 0]));
    let g = tx(200, 228, 'C', 'middle', 600, INK, 112) + tx(160, 150, '14', 'end', 600, 'var(--s)', 42) + tx(160, 240, '6', 'end', 600, '#d9483b', 42);
    g += lb(16, 60, 'nucleon number A', 'start') + nt(16, 78, 'protons + neutrons', 'start') + lead([96, 84], [126, 116]);
    g += lb(16, 298, 'proton number Z', 'start') + nt(16, 316, 'number of protons', 'start') + lead([96, 282], [146, 246]);
    g += nt(232, 268, 'element symbol: carbon');
    g += pill(196, 350, 300, 'neutrons = A − Z = 14 − 6 = 8');
    // atom
    const cx = 540, cy = 176;
    g += `<circle cx="${cx}" cy="${cy}" r="120" fill="url(#${p}halo)"/><circle cx="${cx}" cy="${cy}" r="64" fill="none" stroke="#b9c3bc" stroke-width="1.5"/><circle cx="${cx}" cy="${cy}" r="116" fill="none" stroke="#b9c3bc" stroke-width="1.5"/>`;
    const nuc = [];
    for (let i = 0; i < 7; i++) { const t = (i / 7) * 2 * Math.PI + 0.4; nuc.push([cx + 36 * Math.cos(t), cy + 36 * Math.sin(t)]); }
    for (let i = 0; i < 6; i++) { const t = (i / 6) * 2 * Math.PI; nuc.push([cx + 19 * Math.cos(t), cy + 19 * Math.sin(t)]); }
    nuc.push([cx, cy]);
    const protons = new Set([0, 3, 5, 8, 11, 13]);
    nuc.forEach(([x, y], i) => { g += `<circle cx="${r1(x)}" cy="${r1(y)}" r="11" fill="url(#${p}${protons.has(i) ? 'pr' : 'ne'})" stroke="${protons.has(i) ? '#8f2219' : '#5d6670'}" stroke-width="0.8"/>`; });
    for (const t of [0, 180]) g += `<circle cx="${r1(cx + 64 * Math.cos(t * Math.PI / 180))}" cy="${r1(cy + 64 * Math.sin(t * Math.PI / 180))}" r="7" fill="url(#${p}el)"/>`;
    for (const t of [45, 135, 225, 315]) g += `<circle cx="${r1(cx + 116 * Math.cos(t * Math.PI / 180))}" cy="${r1(cy + 116 * Math.sin(t * Math.PI / 180))}" r="7" fill="url(#${p}el)"/>`;
    g += `<circle cx="420" cy="325" r="9" fill="url(#${p}pr)"/>` + lb(436, 330, 'proton', 'start') + `<circle cx="512" cy="325" r="9" fill="url(#${p}ne)"/>` + lb(528, 330, 'neutron', 'start') + `<circle cx="612" cy="325" r="7" fill="url(#${p}el)"/>` + lb(626, 330, 'electron', 'start');
    g += nt(540, 358, 'carbon-14: 6 protons, 8 neutrons, 6 electrons');
    return wrap(372, 'The nuclide notation for carbon-14 with nucleon number 14 and proton number 6, beside a model of the atom', defs, g);
  })()},

  'P5.2': {title: 'Alpha, beta and gamma', caption: 'Alpha particles are stopped by a sheet of paper, beta particles by a few millimetres of aluminium, and gamma rays are only reduced by thick lead. Alpha is the most ionising; gamma the least.', svg: (() => {
    const p = 'P5-2-';
    const defs = lg(p + 'box', 0, 0, 1, 0, stops([0, '#5d6670'], [1, '#3d444b'])) + lg(p + 'al', 0, 0, 1, 0, stops([0, '#e9edf1'], [1, '#b3bac2'])) + lg(p + 'pb', 0, 0, 1, 0, stops([0, '#848d96'], [1, '#575f68']));
    const slab = (x, w, front, top, side, stroke) => `<path d="M${x} 90 l14 -10 h${w} l-14 10 z" fill="${top}" stroke="${stroke}" stroke-width="1"/><path d="M${x + w} 90 l14 -10 v200 l-14 10 z" fill="${side}" stroke="${stroke}" stroke-width="1"/><rect x="${x}" y="90" width="${w}" height="200" fill="${front}" stroke="${stroke}" stroke-width="1"/>`;
    const A = '#d9483b', B = '#3f6fd1', G = '#2f8f4e';
    let g = `<rect x="24" y="100" width="68" height="160" rx="6" fill="url(#${p}box)"/><circle cx="58" cy="180" r="20" fill="#f2c230"/>`;
    for (const t of [90, 210, 330]) { const a = t * Math.PI / 180; g += `<path d="M58 180 L${r1(58 + 17 * Math.cos(a - 0.5))} ${r1(180 - 17 * Math.sin(a - 0.5))} A17 17 0 0 0 ${r1(58 + 17 * Math.cos(a + 0.5))} ${r1(180 - 17 * Math.sin(a + 0.5))} Z" fill="#1d1d1d"/>`; }
    g += `<circle cx="58" cy="180" r="4" fill="#f2c230" stroke="#1d1d1d" stroke-width="2"/>` + nt(58, 280, 'source');
    g += arrow(96, 130, 194, 130, A, 4.5, 14) + bold(102, 118, 'α alpha', 'start', A);
    g += arrow(96, 180, 336, 180, B, 3, 12) + bold(102, 168, 'β beta', 'start', B);
    let w = 'M96 230'; for (let x = 96; x < 492; x += 8) w += ` q4 ${((x - 96) / 8) % 2 ? 6 : -6} 8 0`;
    g += `<path d="${w}" fill="none" stroke="${G}" stroke-width="2.2"/>` + bold(102, 214, 'γ gamma', 'start', G);
    let w2 = 'M556 230'; for (let x = 556; x < 680; x += 8) w2 += ` q4 ${((x - 556) / 8) % 2 ? 4 : -4} 8 0`;
    g += `<path d="${w2}" fill="none" stroke="${G}" stroke-width="1.4" opacity="0.55"/>` + head(694, 230, 0, G, 10).replace('"/>', '" opacity="0.55"/>');
    g += slab(196, 4, '#f4efe3', '#fbf8f0', '#e3dccb', '#c9bfa6') + slab(338, 12, `url(#${p}al)`, '#f1f4f7', '#a3abb3', '#8e98a3') + slab(494, 44, `url(#${p}pb)`, '#9aa3ad', '#4d555e', '#3d444b');
    g += lb(200, 318, 'paper') + nt(200, 336, 'stops α');
    g += lb(352, 318, 'aluminium') + nt(352, 336, 'a few mm: stops β');
    g += lb(522, 318, 'lead') + nt(522, 336, 'several cm: reduces γ');
    g += nt(626, 214, 'γ reduced,') + nt(626, 254, 'not stopped');
    g += pill(360, 38, 380, 'ionising: α most, then β, γ least');
    return wrap(352, 'Alpha stopped by paper, beta stopped by a few millimetres of aluminium, and gamma only reduced by thick lead', defs, g);
  })()},

  // ---------------- P6 Space physics ----------------

  'P6.1': {title: 'The Solar System', caption: 'One star, the Sun, with eight planets orbiting it in order: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune. The four inner planets are small and rocky; the four outer planets are large gas giants. Most asteroids orbit in the asteroid belt between Mars and Jupiter, and the Sun’s gravity keeps everything in orbit.', svg: (() => {
    const p = 'P6-1-', cy = 180, SX = 74;
    const shade = rg(p + 'shade', stops([0, '#fff', 0.35], [0.45, '#fff', 0], [0.85, '#000', 0.18], [1, '#000', 0.4]), 0.5, 0.5, 0.55, 0.32, 0.3);
    const defs = shade
      + rg(p + 'glow', stops([0, '#ffcf3a', 0.55], [0.6, '#ffb52e', 0.18], [1, '#ffb52e', 0]))
      + rg(p + 'sun', stops([0, '#fffbe0'], [0.35, '#ffe27a'], [0.8, '#ffb52e'], [1, '#f08a1c']), 0.5, 0.5, 0.5, 0.42, 0.4)
      + sphere(p + 'mer', '#e6e2dc', '#a39d96', '#5e5852') + sphere(p + 'ven', '#fff4d6', '#e8c98a', '#a8834a')
      + sphere(p + 'ear', '#bfe6ff', '#3a8fd9', '#173f78') + sphere(p + 'mar', '#ffc9a8', '#d9643a', '#7d2e15')
      + sphere(p + 'ura', '#ecfdfd', '#9fe0e4', '#4a9aa6') + sphere(p + 'nep', '#d8e6ff', '#4a74e0', '#1b347f') + sphere(p + 'moon', '#f2f2f2', '#b3b3b3', '#6f6f6f')
      + lg(p + 'orb', 0, 0, 0, 1, stops([0, '#8f8bd8', 0], [0.3, '#8f8bd8', 0.75], [0.7, '#8f8bd8', 0.75], [1, '#8f8bd8', 0]))
      + lg(p + 'ring', 0, 0, 1, 0, stops([0, '#c9ad73'], [0.5, '#f3e2b5'], [1, '#c9ad73']))
      + `<clipPath id="${p}cE"><circle cx="270" cy="${cy}" r="10.5"/></clipPath><clipPath id="${p}cJ"><circle cx="430" cy="${cy}" r="34"/></clipPath><clipPath id="${p}cS"><circle cx="528" cy="${cy}" r="26"/></clipPath>`
      + `<clipPath id="${p}back"><rect x="463" y="${cy - 40}" width="130" height="40"/></clipPath><clipPath id="${p}front"><rect x="463" y="${cy}" width="130" height="40"/></clipPath>`;
    const pl = [['Mercury', 160, 6, 'mer'], ['Venus', 214, 10, 'ven'], ['Earth', 270, 10.5, 'ear'], ['Mars', 324, 7.5, 'mar'], ['Jupiter', 430, 34], ['Saturn', 528, 26], ['Uranus', 612, 16, 'ura'], ['Neptune', 670, 15.5, 'nep']];
    let g = '';
    // orbits as fading arcs centred on the Sun
    for (const [, x] of pl) {
      const R = x - SX, h = 72, a = Math.asin(Math.min(1, h / R));
      const ex = SX + R * Math.cos(a);
      g += `<path d="M${r1(ex)} ${r1(cy - h)} A${R} ${R} 0 0 1 ${r1(ex)} ${r1(cy + h)}" fill="none" stroke="url(#${p}orb)" stroke-width="1.4"/>`;
    }
    // asteroid belt
    let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    for (let i = 0; i < 90; i++) {
      const t = (rnd() * 2 - 1) * 0.23, R = 290 + rnd() * 14;
      g += `<circle cx="${r1(SX + R * Math.cos(t))}" cy="${r1(cy + R * Math.sin(t))}" r="${r1(0.9 + rnd() * 1.4)}" fill="#8a8177" opacity="${(0.55 + rnd() * 0.4).toFixed(2)}"/>`;
    }
    // Sun
    g += `<circle cx="${SX}" cy="${cy}" r="72" fill="url(#${p}glow)"/><circle cx="${SX}" cy="${cy}" r="54" fill="url(#${p}sun)"/>`;
    g += `<circle cx="${SX - 16}" cy="${cy + 14}" r="3" fill="#e88a1c" opacity="0.5"/><circle cx="${SX + 12}" cy="${cy - 20}" r="2" fill="#e88a1c" opacity="0.45"/>`;
    // rocky planets
    g += `<circle cx="160" cy="${cy}" r="6" fill="url(#${p}mer)"/>`;
    g += `<circle cx="214" cy="${cy}" r="10" fill="url(#${p}ven)"/>`;
    g += `<g clip-path="url(#${p}cE)"><circle cx="270" cy="${cy}" r="10.5" fill="url(#${p}ear)"/><path d="M264 174 q4 -3 7 0 q2 4 -2 6 q-4 1 -5 -6 Z M272 182 q4 -1 5 3 q-1 4 -5 3 Z" fill="#5fae5a"/><path d="M262 178 h7 M270 188 h8" stroke="#fff" stroke-width="1.4" opacity="0.8" stroke-linecap="round"/><circle cx="270" cy="${cy}" r="10.5" fill="url(#${p}shade)"/></g>`;
    g += `<circle cx="288" cy="${cy - 14}" r="3" fill="url(#${p}moon)"/>`;
    g += `<circle cx="324" cy="${cy}" r="7.5" fill="url(#${p}mar)"/><ellipse cx="324" cy="${cy - 6}" rx="3" ry="1.4" fill="#fff" opacity="0.9"/>`;
    // Jupiter: bands and the Great Red Spot
    const jb = ['#f3e3c6', '#d9a877', '#f1dcc0', '#c98d5c', '#ecd5b2', '#d9b089', '#f0dcbc', '#b8784a', '#e9d0ab'];
    g += `<g clip-path="url(#${p}cJ)">` + jb.map((c, i) => `<rect x="394" y="${r1(cy - 34 + i * 7.6)}" width="72" height="8" fill="${c}"/>`).join('') + `<ellipse cx="441" cy="${cy + 10}" rx="7.5" ry="4" fill="#c4572f"/><circle cx="430" cy="${cy}" r="34" fill="url(#${p}shade)"/></g>`;
    // Saturn: rings behind, planet, rings in front (tilted)
    const ring = `M474 ${cy} a54 14 0 1 0 108 0 a54 14 0 1 0 -108 0 Z M492 ${cy} a36 8 0 1 0 72 0 a36 8 0 1 0 -72 0 Z`;
    const ringG = clip => `<g clip-path="url(#${p}${clip})"><path d="${ring}" fill="url(#${p}ring)" fill-rule="evenodd" opacity="0.95"/><ellipse cx="528" cy="${cy}" rx="47" ry="12" fill="none" stroke="#a88a52" stroke-width="1"/></g>`;
    const sb = ['#f5e6bf', '#e8cf98', '#f2e0b5', '#dcbf86', '#efdcae', '#d6b67a', '#f3e3ba'];
    g += `<g transform="rotate(-16 528 ${cy})">` + ringG('back') + `<g clip-path="url(#${p}cS)">` + sb.map((c, i) => `<rect x="500" y="${r1(cy - 26 + i * 7.5)}" width="56" height="8" fill="${c}"/>`).join('') + `<circle cx="528" cy="${cy}" r="26" fill="url(#${p}shade)"/></g>` + ringG('front') + '</g>';
    // ice giants
    g += `<ellipse cx="612" cy="${cy}" rx="4.5" ry="25" fill="none" stroke="#a9dde2" stroke-width="1.2" opacity="0.9" transform="rotate(8 612 ${cy})"/><circle cx="612" cy="${cy}" r="16" fill="url(#${p}ura)"/>`;
    g += `<circle cx="670" cy="${cy}" r="15.5" fill="url(#${p}nep)"/><ellipse cx="665" cy="${cy + 4}" rx="4" ry="2.3" fill="#1b2f6b" opacity="0.7"/>`;
    // labels
    g += bold(SX, 252, 'Sun') + nt(SX, 270, 'a star');
    for (const [n, x] of pl) g += lb(x, 252, n);
    g += `<path d="M131 268 v6 H342 v-6 M402 268 v6 H700 v-6" fill="none" stroke="${LEAD}" stroke-width="1.3"/>`;
    g += bold(236, 294, 'Inner planets') + nt(236, 312, 'small and rocky');
    g += bold(551, 294, 'Outer planets') + nt(551, 312, 'large gas giants');
    g += lb(374, 62, 'asteroid belt') + lead([374, 68], [367, 112]);
    g += nt(704, 30, 'sizes in order, not to scale; distances not to scale', 'end');
    g += nt(360, 342, 'Moons orbit planets. Dwarf planets such as Pluto orbit beyond Neptune.');
    return wrap(356, 'The Sun and the eight planets in order on their orbits, with the inner rocky planets, the asteroid belt and the outer gas giants', defs, g);
  })()},

  'P6.2': {title: 'Light from the Sun', caption: 'The Sun is the closest star to the Earth. Light travels at 3.0 × 10⁸ m/s, so it takes about 500 s (8 minutes) to cover the 1.5 × 10¹¹ m to Earth. A light-year is the distance light travels in one year: a unit for the huge distances between stars.', svg: (() => {
    const p = 'P6-2-', cy = 150;
    const defs = rg(p + 'glow', stops([0, '#ffcf3a', 0.55], [0.6, '#ffb52e', 0.18], [1, '#ffb52e', 0]))
      + rg(p + 'sun', stops([0, '#fffbe0'], [0.35, '#ffe27a'], [0.8, '#ffb52e'], [1, '#f08a1c']), 0.5, 0.5, 0.5, 0.42, 0.4)
      + sphere(p + 'ear', '#bfe6ff', '#3a8fd9', '#173f78') + sphere(p + 'moon', '#f2f2f2', '#b3b3b3', '#6f6f6f')
      + rg(p + 'shade', stops([0, '#fff', 0.3], [0.45, '#fff', 0], [1, '#000', 0.35]), 0.5, 0.5, 0.55, 0.32, 0.3)
      + lg(p + 'ray', 0, 0, 1, 0, stops([0, '#ffb52e', 0.9], [1, '#ffd34d', 0.5]))
      + `<clipPath id="${p}cE"><circle cx="628" cy="${cy}" r="24"/></clipPath>`;
    let g = '';
    for (const dy of [-32, -16, 0, 16, 32]) g += `<line x1="${r1(96 + Math.sqrt(64 * 64 - dy * dy * 0.6))}" y1="${cy + dy}" x2="596" y2="${r1(cy + dy * 0.35)}" stroke="url(#${p}ray)" stroke-width="2.2"/>`;
    g += head(600, cy, 0, '#f2a31c', 12);
    g += `<circle cx="96" cy="${cy}" r="94" fill="url(#${p}glow)"/><circle cx="96" cy="${cy}" r="64" fill="url(#${p}sun)"/>`;
    g += `<g clip-path="url(#${p}cE)"><circle cx="628" cy="${cy}" r="24" fill="url(#${p}ear)"/><path d="M612 140 q8 -8 16 -2 q4 8 -4 12 q-8 2 -12 -10 Z M630 156 q8 -2 12 6 q-2 8 -10 6 Z" fill="#5fae5a"/><path d="M610 148 h14 M628 168 h16" stroke="#fff" stroke-width="2" opacity="0.8" stroke-linecap="round"/><circle cx="628" cy="${cy}" r="24" fill="url(#${p}shade)"/></g>`;
    g += `<circle cx="676" cy="${cy - 24}" r="6" fill="url(#${p}moon)"/>`;
    g += bold(24, 34, 'The Sun', 'start') + nt(24, 52, 'the closest star to Earth', 'start');
    g += bold(628, 110, 'Earth');
    g += lb(380, 108, 'light travels at 3.0 × 10⁸ m/s');
    g += `<path d="M96 228 v16 M628 228 v16" stroke="${INK}" stroke-width="1.5"/>` + dbl(96, 236, 628, 236, INK, 1.6) + lb(362, 226, '1.5 × 10¹¹ m');
    g += pill(360, 282, 470, 'time = 1.5 × 10¹¹ m ÷ 3.0 × 10⁸ m/s = 500 s ≈ 8 min');
    g += nt(360, 320, '1 light-year = the distance light travels through space in one year');
    return wrap(336, 'Light leaving the Sun and crossing 1.5 × 10¹¹ m to the Earth at 3.0 × 10⁸ m/s, taking about 500 s', defs, g);
  })()},

};
