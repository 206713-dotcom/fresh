// The homepage's opening picture: a city built on a circuit board, at night. The processor stands in the middle, the parts of the ten
// topics around it, and light runs along the tracks between them.
//   board()        the picture's HTML            mount(scene)   starts it (again after every visit to the page)
// Three layers over one another: the ground (SVG), the light on its tracks (canvas), the buildings (SVG), then everything that moves on
// them (canvas). The world is the isometric plane of look-art.js; place() says where it stands in a window of any shape.
// Tap anywhere: light runs out along the tracks from that place, and every part it passes gives a hop.
import {kit, TOPIC} from './look-art.js?v=4';
const {PARTS, P, f, C, S, U, Z, GOLD, MINT, IVORY, INK, STEEL, lit, dim, mix, poly, top, left, right, R, L, ring, quad, shade, box, plate} = kit;
const CX = C * U, CY = S * U;
const rng = n => () => (n = Math.imul(n ^ n >>> 15, 0x2c1b3c6d) + 0x6d2b79f5 | 0, ((n ^ n >>> 13) >>> 0) / 4294967296);

/* ---------- where things stand: centre x, y and size. The processor is 16 wide around 0, 0 ---------- */
const CHIP = 1.66;
const PLACES = {
  5: [-1.5, -18.6, 1.1], 8: [18.6, .5, 1.14], 1: [-2.4, 18.6, 1.02], 9: [10.6, 19.4, 1], 10: [-18, -8.6, .98], 4: [14.8, -17.4, 1],
  2: [-14, 33.4, 1], 6: [42, 16, 1.05], 7: [-4, 39, .9], 3: [0, 0, CHIP],
};

/* ---------- tracks: buses of several lanes that leave the processor, turn at 45 degrees and run off the picture ---------- */
const BUSES = [   // points in board units, lanes, distance between lanes
  [[[-4, -8], [-4, -60]], 5, .62], [[[3.2, -8], [3.2, -11], [8, -15.8], [8, -60]], 5, .62], [[[8, -3.6], [11, -3.6], [16, -8.6], [60, -8.6]], 5, .62],
  [[[8, 2.6], [70, 2.6]], 5, .62], [[[5.6, 8], [5.6, 11.4], [3.4, 13.6], [3.4, 60]], 4, .62], [[[-2.4, 8], [-2.4, 60]], 5, .62],
  [[[-8, 4.6], [-11.4, 4.6], [-16.6, 9.8], [-75, 9.8]], 6, .62], [[[-8, 0], [-80, 0]], 6, .62], [[[-8, -5], [-16, -5], [-16, -70]], 4, .62],
  [[[-9.6, 60], [-9.6, 13.4], [-12.6, 10.4]], 3, .62], [[[11.8, 60], [11.8, 11.6], [16.8, 6.6], [60, 6.6]], 4, .62], [[[-24.4, 60], [-24.4, 15], [-29.6, 9.8]], 3, .62],
  [[[-22, 0], [-26.8, -4.8], [-26.8, -70]], 4, .62], [[[-38, 9.8], [-44, 15.8], [-44, 60]], 4, .62], [[[24.4, -60], [24.4, -2], [28.4, 2]], 3, .62], [[[25, 60], [25, 11.4], [20.2, 6.6]], 3, .62],
  [[[-80, 24.6], [-34, 24.6], [-24.4, 34.2]], 3, .62], [[[-80, -12], [-40, -12], [-26.8, -25.2]], 3, .62], [[[-54, 0], [-54, -70]], 3, .62], [[[-58, 9.8], [-58, 60]], 3, .62],
];
function lane(pts, off) {                       // a polyline moved sideways, its corners mitred
  const n = pts.length, dir = i => { const [a, b] = [pts[i], pts[i + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
  return pts.map((p, i) => { const a = dir(Math.max(0, i - 1)), b = dir(Math.min(n - 2, i)), k = off / (1 + a[0] * b[0] + a[1] * b[1]); return [p[0] - (a[1] + b[1]) * k, p[1] + (a[0] + b[0]) * k]; });
}
const LANES = BUSES.flatMap(([pts, n, gap], b) => Array.from({length: n}, (_, i) => ({b, pts: lane(pts, (i - (n - 1) / 2) * gap)})));
for (const l of LANES) { l.at = [0]; l.pts.slice(1).forEach((p, i) => l.at.push(l.at[i] + Math.hypot(p[0] - l.pts[i][0], p[1] - l.pts[i][1]))); l.len = l.at.at(-1); l.d = 'M' + l.pts.map(p => p.map(v => +v.toFixed(2)).join(' ')).join('L'); }

/* ---------- the buildings ---------- */
const edge = (x, y, z, w, d, k, o = .5) => { const a = P(x, y + d, z), b = P(x + w, y + d, z), c = P(x + w, y, z); return `<path d="M${a.join(' ')}L${b.join(' ')}L${c.join(' ')}" fill="none" stroke="${k}" stroke-width="1.1" stroke-linejoin="round" opacity="${o}"/>`; };
const night = k => [lit(k, .1), k, dim(k, .42)];
const block = (x, y, z, w, d, h, k, o) => box(x, y, z, w, d, h, night(k)) + edge(x, y, z + h, w, d, lit(k, .55), o);
const cast = (x, y, w, d, h) => shade(quad(x, y, w, d), 0, Math.min(h, 3.4), .5);
// rows of windows on both faces; a few lit in another colour, some dark
function windows(x, y, z, w, d, h, r, col) {
  const face = (len, flip) => { let s = ''; for (let v = .7; v < h - .5; v += .86) { let g = '', m = ''; for (let u = .5; u < len - .55; u += .62) { const q = r(), seg = `M${u.toFixed(2)} ${v.toFixed(2)}h.34`; if (q < .5) g += seg; else if (q < .58) m += seg; } s += `<path d="${g}" stroke="${col}" stroke-width=".44" opacity="${flip ? .62 : .95}"/>` + (m ? `<path d="${m}" stroke="#fff6dc" stroke-width=".44" opacity="${flip ? .7 : 1}"/>` : ''); } return s; };
  return left(x, y + d, z + h, face(w)) + right(x + w, y + d, z + h, face(d, 1));
}
const G = {
  tower(x, y, r, s) { const w = 3 + (s % 3) * .7, d = 3 + ((s >> 1) % 3) * .6, h = 4 + r() * 6.5, k = ['#12413b', '#15323f', '#1c2c4c', '#23304a', '#0f3a33'][s % 5], col = [GOLD, MINT, GOLD, '#8fc6ff', '#ffb86b'][s % 5];
    const roof = s % 3 === 0 ? block(x + w * .28, y + d * .28, h, w * .44, d * .44, .9, k) : s % 3 === 1 ? `<path d="M${P(x + w * .4, y + d * .4, h).join(' ')}V${f(P(x + w * .4, y + d * .4, h + 2.6)[1])}" stroke="${STEEL}" stroke-width="2"/>` : top(x, y, h, R(.6, .6, w - 1.2, d - 1.2, dim(k, .4), .3));
    const blink = s % 3 === 1 ? [[...P(x + w * .4, y + d * .4, h + 2.7), '#ff8a7a']] : [];
    return {w, d, h, blink, html: cast(x, y, w, d, h) + block(x, y, 0, w, d, h, k) + windows(x, y, 0, w, d, h, r, col) + roof}; },
  can(x, y, r, s) { const a = 1.15 + (s % 2) * .35, h = 2.6 + (s % 3) * .8, n = 1 + s % 3; let o = ''; const w = a * 2.3 * n; for (let i = 0; i < n; i++) o += cyl(x + a + i * a * 2.3, y + a, 0, a, h); return {w, d: a * 2, h, html: o}; },
  fins(x, y) { const w = 5.2, d = 5; let o = cast(x, y, w, d, 2) + block(x, y, 0, w, d, .7, '#33505a'); for (let i = 0; i < 6; i++) o += block(x + .2, y + .3 + i * .8, .7, w - .4, .34, 2, '#8fb0b4', .7); return {w, d, h: 2.7, html: o}; },
  ram(x, y, r, s) { const w = 8.4, n = 3; let o = ''; for (let i = 0; i < n; i++) { const Y = y + i * 1.9; o += cast(x, Y, w, .7, 3) + block(x, Y, 0, w, .7, 3.4, '#14685a', .8) + left(x, Y + .7, 3.4, Array.from({length: 5}, (_, k) => R(.5 + k * 1.54, .5, 1.15, 1.7, '#06231d', .1)).join('') + R(.2, 2.8, 8, .42, GOLD)); } return {w, d: 1.9 * n - 1, h: 3.4, html: o}; },
  ic(x, y, r, s) { const w = 4.4, d = 3; return {w, d, h: .9, html: Array.from({length: 5}, (_, i) => box(x + .35 + i * .8, y - .35, 0, .4, d + .7, .22, ['#e9c46a', '#b98a2c', '#8a651d'])).join('') + block(x, y, .1, w, d, .8, '#15302c', .7) + top(x, y, .9, `<circle cx=".7" cy="2.3" r=".26" fill="${MINT}"/>` + R(1.4, .8, 2.2, .26, '#5f8a80', .13) + R(1.4, 1.4, 1.5, .26, '#5f8a80', .13))}; },
  xtal(x, y) { return {w: 3.4, d: 2, h: 1.5, html: cast(x, y, 3.4, 2, 1.4) + block(x, y, 0, 3.4, 2, 1.5, '#9fb6b4', .9) + top(x, y, 1.5, R(.35, .35, 2.7, 1.3, '#c4d5d2', .3))}; },
  led(x, y, r, s) { const k = ['#ff9f7a', MINT, GOLD, '#8fc6ff'][s % 4], [a, b] = P(x + .7, y + .7, .5); return {w: 1.4, d: 1.4, h: 1.6, blink: [[a, b - 13, k]], html: block(x, y, 0, 1.4, 1.4, .5, '#e7e2d0', .4) + `<path d="M${a - 9} ${b}v-10a9 9 0 0 1 18 0v10a9 5.2 0 0 1 -18 0z" fill="${k}"/><path d="M${a - 5.4} ${b - 3}v-8a5 5 0 0 1 3.4 -4.6" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" opacity=".8"/>`}; },
  smd(x, y, r, s) { let o = ''; for (let i = 0; i < 3; i++) o += box(x, y + i * 1.3, 0, 2, .8, .5, '#0c1f1c') + box(x, y + i * 1.3, 0, .45, .8, .54, STEEL) + box(x + 1.55, y + i * 1.3, 0, .45, .8, .54, STEEL); return {w: 2, d: 3.4, h: .5, html: o}; },
};
function cyl(cx, cy, z, r, h) {
  const [x, y] = P(cx, cy, z), a = f(r * 1.2247 * U), b = f(r * .7071 * U), H = h * U;
  return shade(ring(cx, cy, r, 14), 0, 2, .5) + `<path d="M${x - a} ${y}a${a} ${b} 0 0 0 ${2 * a} 0V${f(y - H)}H${x - a}Z" fill="url(#wbCan)"/><path d="M${x - a} ${f(y - H * .16)}a${a} ${b} 0 0 0 ${2 * a} 0" fill="none" stroke="#1a3a44" stroke-width="3" opacity=".8"/><ellipse cx="${x}" cy="${f(y - H)}" rx="${a}" ry="${b}" fill="#dfeae7"/><ellipse cx="${x}" cy="${f(y - H)}" rx="${f(a * .8)}" ry="${f(b * .8)}" fill="none" stroke="#9db3b0" stroke-width="1.4"/>` + top(cx, cy, z + h, `<path d="M-.55 0H.55M0 -.55V.55" stroke="#7e9693" stroke-width=".14"/>`);
}
// the processor: socket, pins, lid, and a screen of small lights on top (drawn on the canvas)
function chip() {
  const h = 8 * CHIP / 1.6, b = 8.4; let o = shade(quad(-b, -b, 2 * b, 2 * b), 0, 2.4, .55) + block(-b, -b, 0, 2 * b, 2 * b, 1, '#14705d', .9);
  o += top(-b, -b, 1, R(.5, .5, 15.8, 15.8, 'none', .5, ` stroke="${MINT}" stroke-width=".12" opacity=".55"`));
  for (let i = 0; i < 11; i++) { const u = -5.75 + i * 1.15; o += box(u - .3, -7.6, 1, .62, 1, .3, GOLD) + box(-7.6, u - .3, 1, 1, .62, .3, GOLD); }
  o += block(-6.4, -6.4, 1, 12.8, 12.8, .7, '#0a2b27', .4);
  for (let i = 0; i < 11; i++) { const u = -5.75 + i * 1.15; o += box(u - .3, 6.7, 1, .62, 1, .34, ['#ffd98a', '#e0a63a', '#a87722']) + box(6.7, u - .3, 1, 1, .62, .34, ['#ffd98a', '#e0a63a', '#a87722']); }
  o += shade(quad(-5.4, -5.4, 10.8, 10.8), 1.7, 1.2, .5) + box(-5.4, -5.4, 1.7, 10.8, 10.8, 1.5, ['url(#wbLid)', '#b9cbc7', '#7f9693']) + edge(-5.4, -5.4, 3.2, 10.8, 10.8, '#fff', .9);
  return o + top(-5.4, -5.4, 3.2, R(.6, .6, 9.6, 9.6, 'none', .5, ' stroke="#fff" stroke-width=".14" opacity=".8"') + R(1.3, 1.3, 8.2, 8.2, '#07211d', .7) + R(1.3, 1.3, 8.2, 8.2, 'none', .7, ' stroke="#0f8f76" stroke-width=".12"'));
}

/* ---------- the city plan ---------- */
const items = [], blinks = [];
const hits = (x, y, w, d, m) => items.some(i => x < i.x + i.w + m && x + w + m > i.x && y < i.y + i.d + m && y + d + m > i.y);
const onTrack = (x, y, w, d) => LANES.some(l => l.pts.some((p, i) => { const q = l.pts[i + 1]; if (!q) return false; const X = [Math.min(p[0], q[0]), Math.max(p[0], q[0])], Y = [Math.min(p[1], q[1]), Math.max(p[1], q[1])]; if (X[1] < x - .4 || X[0] > x + w + .4 || Y[1] < y - .4 || Y[0] > y + d + .4) return false;
  if (X[0] === X[1] || Y[0] === Y[1]) return true; const s = (q[1] - p[1]) * (q[0] - p[0]) > 0 ? 1 : -1, c = p[1] - s * p[0], v = [[x, y], [x + w, y], [x, y + d], [x + w, y + d]].map(([a, b]) => b - s * a - c); return Math.min(...v) < .6 && Math.max(...v) > -.6; }));
function plan() {
  for (const [n, [x, y, k]] of Object.entries(PLACES)) items.push(n === '3' ? {n, x: -8.4, y: -8.4, w: 16.8, d: 16.8} : {n, k, x: x - 5 * k, y: y - 5 * k, w: 10 * k, d: 10 * k});
  const r = rng(41), kinds = ['tower', 'tower', 'tower', 'can', 'ic', 'fins', 'tower', 'ram', 'led', 'xtal', 'smd', 'led', 'tower', 'can'];
  for (let i = 0; i < 2600; i++) {
    const u = -62 + r() * 108, v = -84 + r() * 142, x = (u + v) / 2, y = (v - u) / 2, k = kinds[Math.floor(r() * kinds.length)], s = Math.floor(r() * 60), t = G[k](x, y, rng(i + 7), s);
    if (hits(x, y, t.w, t.d, .9) || onTrack(x, y, t.w, t.d)) continue;
    if (t.h > 3.6 && items.some(i => i.n && x - t.h * .6 < i.x + i.w && x + t.w > i.x && y - t.h * .6 < i.y + i.d && y + t.d > i.y)) continue;   // a tall one never stands in front of a topic's part
    const sx = (x - y) * CX, sy = (x + y) * CY;
    if (sx < -250 && sy < 150 && k !== 'ic' && k !== 'smd') continue;                       // the words stand here: only flat things
    if (sx < -250 && sy < 110) continue;
    items.push({x, y, w: t.w, d: t.d, h: t.h, html: t.html, blink: (t.blink || []).map(b => [...b, i % 17])});
  }
  // painter's order: what stands behind comes first
  const n = items.length, out = [], left_ = new Set(items.keys()), before = items.map((a, i) => items.flatMap((b, j) => i !== j && (b.x + b.w <= a.x + .01 || b.y + b.d <= a.y + .01) && !(a.x + a.w <= b.x + .01 || a.y + a.d <= b.y + .01) && Math.abs((a.x - a.y) - (b.x - b.y)) < 26 ? [j] : []));
  while (left_.size) { let pick = [...left_].find(i => before[i].every(j => !left_.has(j))); pick ??= [...left_][0]; left_.delete(pick); out.push(items[pick]); }
  // a lamp behind another building is not lit: the light is drawn over everything
  out.forEach((a, i) => (a.blink || []).forEach(b => { if (!out.slice(i + 1).some(o => { const h = o.h ?? 7, u = b[0] / CX, l = o.x - o.y - o.d - .6, q = o.x + o.w - o.y + .6; if (u < l || u > q) return false; return b[1] > (o.x + o.y) * CY - h * U - 14 && b[1] < (o.x + o.w + o.y + o.d) * CY; })) blinks.push(b); }));
  return out;
}
let cache = null;
function draw() {
  if (cache) return cache;
  const city = plan().map(i => { if (!i.n) return i.html; const c = TOPIC[i.n]; if (i.n === '3') return `<g data-part="3">${chip()}</g>`; const [a, b] = P(i.x, i.y); return `<g data-part="${i.n}"><g transform="translate(${a} ${b}) scale(${i.k})">${shade(quad(0, 0, 10, 10), 0, 1.6, .55)}${plate(c)}${PARTS[i.n](c)}</g></g>`; }).join('');
  const r = rng(5), dots = Array.from({length: 260}, () => { const u = -80 + r() * 130, v = -84 + r() * 142; return [(u + v) / 2, (v - u) / 2]; }).filter(([x, y]) => !onTrack(x, y, .1, .1));
  const vias = LANES.map(l => l.pts.at(0)).filter(p => Math.max(Math.abs(p[0]), Math.abs(p[1])) > 8.1);
  const ground = top(0, 0, 0, `<path d="${LANES.map(l => l.d).join('')}" fill="none" stroke="#176a57" stroke-width=".27" stroke-linejoin="round"/><path d="${dots.map(([x, y]) => `M${x.toFixed(1)} ${y.toFixed(1)}h.01`).join('')}" stroke="#1a6a58" stroke-width=".9" stroke-linecap="round"/><path d="${dots.map(([x, y]) => `M${x.toFixed(1)} ${y.toFixed(1)}h.01`).join('')}" stroke="#04140f" stroke-width=".4" stroke-linecap="round"/>`);
  return cache = {city, ground};
}
export function board() {
  const {city, ground} = draw();
  return `<div class="wb" data-depth="3"><svg class="wb-g" aria-hidden="true"><defs><radialGradient id="wbSoil" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="1000" gradientTransform="scale(1 .62)"><stop offset="0" stop-color="#0d5a48"/><stop offset=".3" stop-color="#0a4236"/><stop offset=".62" stop-color="#06271f"/><stop offset="1" stop-color="#041712"/></radialGradient></defs><rect x="-4000" y="-4000" width="8000" height="8000" fill="url(#wbSoil)"/>${ground}</svg>
    <canvas class="wb-t"></canvas>
    <svg class="wb-c" aria-hidden="true"><defs><linearGradient id="wbCan"><stop offset="0" stop-color="#8ea6a4"/><stop offset=".28" stop-color="#e8f1ee"/><stop offset=".6" stop-color="#a5bab8"/><stop offset="1" stop-color="#4d6668"/></linearGradient><linearGradient id="wbLid" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fdfefd"/><stop offset="1" stop-color="#cfdeda"/></linearGradient></defs>${city}</svg>
    <canvas class="wb-a"></canvas></div>`;
}

/* ---------- the light ---------- */
const SPRITES = ['..#..#../...##.../.######./##.##.##/########/#.####.#/#.#..#.#/...##...', '......../.#....#./.#....#./......../#......#/.#....#./..####../........', '......../.##..##./########/########/.######./..####../...##.../........', '......../..#...#./.#.....#/#......./.#.....#/..#...#./......../........', '......../.##...#./#..#.##./#..#..#./#..#..#./#..#..#./.##..###/........', '......../......##/.....##./.....##./#...##../##.##.../.###..../..#.....']
  .map(s => s.split('/').map(r => [...r].map(c => c === '#')));
SPRITES[3] = ['...#....', '..#.....', '.#...#..', '#.....#.', '#.....#.', '.#...#..', '..#.....', '...#....'].map(r => [...r].map(c => c === '#'));
let S0 = null, run = false, raf = 0, last = 0;
export function show(on) { run = on; if (on && S0 && !raf && !S0.still) raf = requestAnimationFrame(tick); }
export function mount(scene) {
  const el = scene.querySelector('.wb'), T = el.querySelector('.wb-t'), A = el.querySelector('.wb-a'), still = matchMedia('(prefers-reduced-motion: reduce)').matches, r = rng(9);
  const parts = Object.fromEntries([...el.querySelectorAll('[data-part]')].map(g => [g.dataset.part, g]));
  const s = S0 = {el, T, A, still, parts, t: 0, waves: [], hop: {}, sprite: 0, next: 3.4, fade: 1, from: 0, fly: Array.from({length: 7}, (_, i) => ({i, axis: i % 2, at: r() * 90, lane: -26 + r() * 52, v: (i % 3 ? 1 : -1) * (5 + r() * 4), z: 9.5 + r() * 3, k: [GOLD, MINT, IVORY][i % 3]})),
    puls: LANES.flatMap((l, i) => r() < .62 ? [{l, at: r() * Math.min(l.len, 60), v: (r() < .7 ? 1 : -1) * (7 + r() * 9), k: r() < .3 ? GOLD : '#9ff7da', n: 2.6 + r() * 3}] : [])};
  const size = () => { if (!el.isConnected) return; place(s); paint(s, 0); };
  size(); new ResizeObserver(size).observe(el);
  scene.parentElement.addEventListener('pointerdown', e => { if (e.target.closest('a, button')) return; const b = el.getBoundingClientRect(), z = b.width / el.offsetWidth, X = ((e.clientX - b.left) / z) / s.k + s.vx, Y = ((e.clientY - b.top) / z) / s.k + s.vy; wave(s, (X / CX + Y / CY) / 2, (Y / CY - X / CX) / 2, 1); s.next = Math.max(s.next, 2.4); if (still) return; show(true); });
  scene.parentElement.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const b = el.getBoundingClientRect(), z = b.width / el.offsetWidth, X = ((e.clientX - b.left) / z) / s.k + s.vx, Y = ((e.clientY - b.top) / z) / s.k + s.vy; s.mouse = [(X / CX + Y / CY) / 2, (Y / CY - X / CX) / 2]; }, {passive: true});
  scene.parentElement.addEventListener('pointerleave', () => { s.mouse = null; });
  show(true);
}
const wave = (s, x, y, o) => { s.waves.push({x, y, r: 0, o, met: new Set()}); if (s.waves.length > 4) s.waves.shift(); };
// the processor stands at cx, cy of the window; k is pixels for one step of the world
function place(s) {
  const W = s.el.offsetWidth, H = s.el.offsetHeight, wide = W > H * .98 && W > 620, slim = !wide && H > W * 1.5, k = wide ? Math.max(H / 760, W / 1750) : Math.min(W / 660, H / 1000), cx = wide ? .665 : .5, cy = wide ? .54 : slim ? .8 : .765;
  s.el.classList.toggle('is-slim', slim);
  s.W = W; s.H = H; s.k = k; s.vx = -cx * W / k; s.vy = -cy * H / k; const box = `${s.vx} ${s.vy} ${W / k} ${H / k}`;
  for (const v of s.el.querySelectorAll('svg')) v.setAttribute('viewBox', box);
  s.px = Math.min(1.5, (window.devicePixelRatio || 1)); if (W * s.px > 2600) s.px = 2600 / W;
  for (const c of [s.T, s.A]) { c.width = Math.round(W * s.px); c.height = Math.round(H * s.px); }
}
const TRACKS = typeof Path2D === 'undefined' ? null : new Path2D(LANES.map(l => l.d).join(''));
const world = (s, g) => g.setTransform(s.k * s.px, 0, 0, s.k * s.px, -s.vx * s.k * s.px, -s.vy * s.k * s.px);
const flat = (s, g, z = 0) => { const m = s.k * s.px; g.setTransform(CX * m, CY * m, -CX * m, CY * m, -s.vx * m, (-s.vy - z * U) * m); };
const point = (l, d) => { let i = 1; while (i < l.at.length - 1 && l.at[i] < d) i++; const a = l.pts[i - 1], b = l.pts[i], k = (d - l.at[i - 1]) / (l.at[i] - l.at[i - 1]); return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; };
function tick(now) {
  raf = 0; const s = S0; if (!run || !s) return; if (!s.el.isConnected) { S0 = null; return; }
  raf = requestAnimationFrame(tick); if (now - last < 30) return; const dt = Math.min(.06, (now - last) / 1000); last = now; paint(s, dt);
}
function paint(s, dt) {
  s.t += dt;
  s.next -= dt; if (s.next < 0) { s.from = s.sprite; s.sprite = (s.sprite + 1) % SPRITES.length; s.fade = 0; s.next = 6.5; wave(s, 0, 0, .7); }
  s.fade = Math.min(1, s.fade + dt * 1.4);
  const g = s.T.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, s.T.width, s.T.height); flat(s, g); g.lineJoin = 'round'; g.lineCap = 'butt';
  // rings of light: the tracks are drawn again in a colour that is clear everywhere but in the ring
  for (const w of s.waves) { w.r += dt * 26; const R1 = w.r + .01, R0 = Math.max(0, w.r - 9), o = w.o * Math.max(0, 1 - w.r / 62); if (o <= 0) continue; const c = g.createRadialGradient(w.x, w.y, R0, w.x, w.y, R1); c.addColorStop(0, 'rgba(124,227,193,0)'); c.addColorStop(.75, `rgba(159,247,218,${.75 * o})`); c.addColorStop(.93, `rgba(255,250,225,${o})`); c.addColorStop(1, 'rgba(255,250,225,0)'); g.strokeStyle = c; g.lineWidth = .36; g.stroke(TRACKS);
    for (const [n, [x, y]] of Object.entries(PLACES)) if (!w.met.has(n) && Math.hypot(x - w.x, y - w.y) < w.r + 3) { w.met.add(n); s.hop[n] = {t: 0, a: 9 * o}; } }
  s.waves = s.waves.filter(w => w.r < 62);
  if (s.mouse) { const [x, y] = s.mouse, c = g.createRadialGradient(x, y, 0, x, y, 8); c.addColorStop(0, 'rgba(255,220,140,.85)'); c.addColorStop(1, 'rgba(255,220,140,0)'); g.strokeStyle = c; g.lineWidth = .3; g.stroke(TRACKS); }
  for (const p of s.puls) {
    p.at += p.v * dt; const max = Math.min(p.l.len, 74); if (p.at > max + p.n) p.at = -.01; if (p.at < -p.n) p.at = max;
    for (let i = 0; i < 4; i++) { const a = p.at - Math.sign(p.v) * p.n * i / 4, b = a - Math.sign(p.v) * p.n / 4, A = Math.max(0, Math.min(max, a)), B = Math.max(0, Math.min(max, b)); if (A === B) continue; g.globalAlpha = [1, .6, .32, .14][i]; g.strokeStyle = p.k; g.lineWidth = .3; const q = point(p.l, A), u = point(p.l, B); g.beginPath(); g.moveTo(...q); g.lineTo(...u); g.stroke(); }
    const h = Math.max(0, Math.min(max, p.at)); g.globalAlpha = 1; g.fillStyle = '#fffbe9'; g.beginPath(); g.arc(...point(p.l, h), .24, 0, 7); g.fill();
  }
  // parts hop as a ring of light passes
  for (const n in s.hop) { const h = s.hop[n]; h.t += dt; const q = h.t / .55, up = q < 1 ? Math.sin(q * Math.PI) * h.a : 0; if (s.parts[n]) s.parts[n].style.transform = up ? `translateY(${-up.toFixed(1)}px)` : ''; h.up = up; if (q >= 1) delete s.hop[n]; }
  above(s);
}
function above(s) {
  const g = s.A.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, s.A.width, s.A.height);
  // the processor's screen of lights: 8 by 8 inside a border of two
  flat(s, g, 3.22 + (s.hop[3]?.up || 0) / U); const a = SPRITES[s.from], b = SPRITES[s.sprite], n = 8, d = .8, o = -n * d / 2;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const on = s.fade * 2 * n - (x + y) > 0 ? b[y][x] : a[y][x], sh = .5 + .5 * Math.sin(s.t * 1.6 - (x + y) * .5); g.fillStyle = on ? ((x + y) % 5 === 2 ? '#ffd98a' : '#a5fbe0') : `rgba(28,110,92,${.35 + sh * .3})`; g.beginPath(); g.roundRect ? g.roundRect(o + x * d + .07, o + y * d + .07, d - .14, d - .14, .14) : g.rect(o + x * d + .07, o + y * d + .07, d - .14, d - .14); g.fill(); }
  globe(s, g); screen(s, g); world(s, g);
  for (const [x, y, k, i] of blinks) { const v = s.still ? .8 : .5 + .5 * Math.sin(s.t * 2.2 + i * 1.7); g.globalAlpha = .12 + v * .3; g.fillStyle = k; g.beginPath(); g.arc(x, y, 9 + v * 5, 0, 7); g.fill(); g.globalAlpha = .4 + v * .6; g.beginPath(); g.arc(x, y, 3, 0, 7); g.fill(); }
  g.globalAlpha = 1;
}
// the globe turns: land as patches at a latitude and a longitude, and the lines of the net
const LAND = ['-6 36 10 37 20 32 32 31 43 12 51 11 41 -3 40 -15 33 -26 27 -34 18 -34 12 -17 9 4 -8 5 -17 14 -16 24', '-9 43 0 49 8 57 20 70 60 73 100 77 140 73 178 68 160 60 142 54 130 43 121 38 122 30 108 20 106 9 98 14 90 22 80 9 74 18 66 25 57 25 48 30 36 36 27 38 15 40 3 42', '-165 65 -125 71 -95 73 -80 66 -62 58 -56 50 -70 43 -80 28 -90 30 -97 24 -92 15 -80 8 -92 13 -107 22 -118 33 -125 44 -138 58', '-80 8 -62 11 -50 0 -35 -7 -40 -22 -55 -35 -66 -46 -70 -54 -75 -45 -71 -20 -81 -5', '114 -22 131 -12 143 -11 153 -27 147 -39 130 -32 115 -34', '-52 82 -22 80 -22 70 -44 60 -55 70', '96 5 105 -4 118 -2 118 6 108 3', '44 -13 50 -16 46 -25']
  .map(t => { const n = t.split(' ').map(v => v * Math.PI / 180), o = []; for (let i = 0; i < n.length; i += 2) { const j = (i + 2) % n.length; for (let k = 0; k < 4; k++) o.push([n[i] + (n[j] - n[i]) * k / 4, n[i + 1] + (n[j + 1] - n[i + 1]) * k / 4]); } return o; });
function globe(s, g) {
  const [x, y, k] = PLACES[5], [a, b] = P(x, y, (Z + 4.35) * k), r = 3.5 * U * k, m = s.k * s.px, up = s.hop[5]?.up || 0, t = s.t * .35;
  g.setTransform(m, 0, 0, m, (a - s.vx) * m, (b - up - s.vy) * m); g.save(); g.beginPath(); g.arc(0, 0, r + .5, 0, 7); g.clip();
  const c = g.createRadialGradient(-r * .35, -r * .4, r * .1, 0, 0, r * 1.05); c.addColorStop(0, '#cfe4ff'); c.addColorStop(.6, '#86b4f2'); c.addColorStop(1, '#3f74c9'); g.fillStyle = c; g.fillRect(-r - 1, -r - 1, 2 * r + 2, 2 * r + 2);
  g.fillStyle = '#1d5cc0'; for (const land of LAND) { g.beginPath(); let seen = 0; for (const [lo, la] of land) { const z = Math.cos(lo + t) * Math.cos(la); let X = Math.sin(lo + t) * Math.cos(la), Y = -Math.sin(la); if (z > 0) seen = 1; else { const l = Math.hypot(X, Y) || 1; X /= l; Y /= l; } g.lineTo(X * r, Y * r); } if (seen) g.fill(); }
  g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 1.6; for (let i = 0; i < 6; i++) { const q = (i * Math.PI / 6 + t) % Math.PI; g.beginPath(); g.ellipse(0, 0, Math.abs(Math.cos(q)) * r, r, 0, 0, 7); g.stroke(); }
  for (const v of [-.5, 0, .5]) { g.beginPath(); g.moveTo(-r, v * r); g.lineTo(r, v * r); g.stroke(); } g.restore();
}
// the laptop types its program again and again
const CODE = [[[0, 1.5, '#ff9ec7'], [1.8, 2.2, IVORY]], [[.6, 1.2, MINT], [2.1, 2.8, GOLD]], [[1.2, 3, IVORY]], [[1.2, 1.1, '#ff9ec7'], [2.6, 1.6, MINT]], [[0, 1.9, '#ff9ec7']]], LONG = CODE.map(r => r.at(-1)[0] + r.at(-1)[1]), ALL = LONG.reduce((a, b) => a + b, 0);
function screen(s, g) {
  const [x, y, k] = PLACES[8], m = s.k * s.px, up = s.hop[8]?.up || 0, [a, b] = P(x + (1 - 5) * k, y + (3.55 - 5) * k, (Z + 6.35) * k), q = k * m; g.setTransform(CX * q, CY * q, 0, U * q, (a - s.vx) * m, (b - up - s.vy) * m);
  g.fillStyle = '#0c2a26'; g.fillRect(.45, .5, 7.1, 4.8); let n = s.still ? 99 : Math.min(ALL, (s.t * 2.6) % (ALL + 9));
  CODE.forEach((r, i) => { const Y = .85 + i * .92; for (const [u, w, c] of r) { const v = Math.max(0, Math.min(w, n - u)); if (v > .05) { g.fillStyle = c; g.beginPath(); g.roundRect ? g.roundRect(.75 + u, Y, v, .38, .18) : g.rect(.75 + u, Y, v, .38); g.fill(); } }
    if (n >= 0 && n <= LONG[i] && s.t % .9 < .6) { g.fillStyle = '#fff'; g.fillRect(.85 + n, Y - .12, .16, .62); } n -= LONG[i]; });
}
// the small buildings, for the band that heads every other page (band.js)
export const city = {G, rng};
