// The picture at the head of every page: a corner of the homepage's city on a circuit board, at night, in the colour of the page's
// topic, with that page's part standing in it. The words stand on the calm dark board to its left (above the words on a phone).
//   band(name, field, seed)   the picture; seed gives each lesson of a topic its own corner of the city
import {kit, fieldOf, rise} from './look-art.js?v=4';
import {city} from './wow-board.js?v=2';
const {PARTS, P, f, C, S, U, GOLD, MINT, IVORY, lit, dim, top, L, quad, shade, plate, tones} = kit;
const {G, rng} = city;

// tracks on the ground, in board units round the middle of the part: points, how many side by side, how far apart
const BUSES = [[[[-5.5, 0], [-90, 0]], 6], [[[0, 5.5], [0, 60]], 5], [[[0, -5.5], [0, -60]], 5], [[[5.5, 0], [60, 0]], 5], [[[-5.5, 3.6], [-9, 7.1], [-90, 7.1]], 3], [[[-5.5, -3.6], [-9, -7.1], [-9, -60]], 4], [[[4, 5.5], [4, 9], [12, 17], [12, 60]], 3], [[[3.8, -5.5], [3.8, -9], [11, -16.2], [11, -60]], 3],
  [[[-20, 60], [-20, 12], [-24.9, 7.1]], 4], [[[-22, 0], [-27, -5], [-27, -60]], 4], [[[-90, 21], [-38, 21], [-20, 39]], 3], [[[-90, -14], [-44, -14], [-27, -31]], 3], [[[-45, 0], [-45, -60]], 3], [[[-52, 7.1], [-52, 60]], 3]];
function side(pts, off) {
  const n = pts.length, dir = i => { const [a, b] = [pts[i], pts[i + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
  return pts.map((p, i) => { const a = dir(Math.max(0, i - 1)), b = dir(Math.min(n - 2, i)), k = off / (1 + a[0] * b[0] + a[1] * b[1]); return [p[0] - (a[1] + b[1]) * k, p[1] + (a[0] + b[0]) * k]; });
}
const LANES = BUSES.flatMap(([pts, n]) => Array.from({length: n}, (_, i) => side(pts, (i - (n - 1) / 2) * .62)));
const D = LANES.map(l => 'M' + l.map(p => P(...p).join(' ')).join('L')).join('');
const VIAS = [[-14, 3.6], [-14, -3.4], [-12, 14], [-19, -12]].map(([x, y]) => { const [a, b] = P(x, y); return `<ellipse cx="${a}" cy="${b}" rx="8" ry="4.6"/>`; }).join('');

// where the small buildings may stand (their far corner), and what suits each kind of page
const SPOTS = [[-9.6, -8.6], [-3.2, -11.6], [2.6, -14.4], [7.4, -11], [12.6, -13.4], [-10.8, 1.4], [7.2, -4.6], [11.6, -6], [-6.2, 6.4], [7, 1.4], [15.6, -2.4], [-3, 7.6], [2.4, 8.4], [18.4, -9], [12.8, 2]];
const KIND = {tools: ['ic', 'led', 'can', 'smd', 'xtal'], 1: ['ic', 'tower', 'led', 'xtal', 'tower', 'smd'], 3: ['can', 'fins', 'ram', 'xtal', 'ic', 'led', 'smd'], 5: ['tower', 'tower', 'led', 'tower', 'can'], 9: ['ram', 'can', 'tower', 'ic', 'led'], 10: ['led', 'ic', 'smd', 'can', 'xtal']};
const ANY = ['tower', 'can', 'tower', 'ic', 'led', 'tower', 'smd', 'xtal', 'fins'];
const FLAT = ['ic', 'led', 'xtal', 'smd', 'led'];

const kept = {};
export function band(name, field, seed = 0) {
  const n = Object.hasOwn(PARTS, name) ? name : '3', key = `${n}|${field}|${seed}`; if (kept[key]) return kept[key];
  const c = field || fieldOf(n), id = 'bd' + Object.keys(kept).length, r = rng(seed * 37 + 11 + [...String(n)].reduce((a, ch) => a * 31 + ch.charCodeAt(0), 7));
  const list = KIND[n] || ANY, blink = [], put = [{x: -5.4, y: -5.4, w: 10.8, d: 10.8}];
  const small = SPOTS.flatMap(([x, y], i) => {
    const near = (x > 5 && y > -7) || (y > 5 && x > -7), from = near ? FLAT : list, k = from[(i + seed + Math.floor(r() * 3)) % from.length], t = G[k](x, y, () => r() * .45, Math.floor(r() * 60));   // only flat things in front of the part
    if (put.some(o => x < o.x + o.w + .5 && x + t.w + .5 > o.x && y < o.y + o.d + .5 && y + t.d + .5 > o.y)) return [];
    put.push({x, y, w: t.w, d: t.d}); blink.push(...(t.blink || [])); return [{x, y, s: x + t.w / 2 + y + t.d / 2, html: t.html}]; }).sort((p, q) => p.s - q.s);
  const front = small.filter(b => b.x > 5 || b.y > 5), back = small.filter(b => !front.includes(b)), [a, b] = P(-5, -5), up = 118 + (rise(n) || 12) + 16, tall = up + 138;
  const lights = blink.slice(0, 6).map(([x, y, k], i) => `<g class="bd-led" style="animation-delay:${-i * .9}s"><circle cx="${x}" cy="${y}" r="13" fill="${k}" opacity=".3"/><circle cx="${x}" cy="${y}" r="3.6" fill="${k}"/></g>`).join('');
  const pulse = (x, y, dx, dy, i, k) => { const [px, py] = P(x, y), [qx, qy] = P(dx, dy); return `<path class="bd-run" style="--x:${f(qx)}px;--y:${f(qy)}px;animation-delay:${-i * 1.7}s" d="M${px} ${py}l${f(qx * .1)} ${f(qy * .1)}" stroke="${k}"/>`; };
  return kept[key] = `<svg class="band" viewBox="-190 ${-up} 380 ${tall}" aria-hidden="true" focusable="false"><defs><radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="760"><stop offset="0" stop-color="${lit(c, .02)}"/><stop offset=".45" stop-color="${dim(c, .42)}"/><stop offset="1" stop-color="${dim(c, .72)}"/></radialGradient><linearGradient id="${id}l" gradientUnits="userSpaceOnUse" x1="-900" y1="0" x2="-260" y2="0"><stop offset="0" stop-color="${lit(c, .3)}" stop-opacity=".12"/><stop offset="1" stop-color="${lit(c, .3)}" stop-opacity=".55"/></linearGradient><linearGradient id="${id}c"><stop offset="0" stop-color="#8fa9a6"/><stop offset=".3" stop-color="#f2f8f6"/><stop offset=".62" stop-color="#b6c9c6"/><stop offset="1" stop-color="#5d7a78"/></linearGradient></defs>
    <rect x="-3000" y="-700" width="4600" height="1400" fill="url(#${id})"/><path d="${D}" fill="none" stroke="url(#${id}l)" stroke-width="4.4" stroke-linejoin="round"/><g fill="none" stroke="${lit(c, .42)}" stroke-width="3.4" opacity=".75">${VIAS}</g>
    <g fill="none" stroke-width="4.6" stroke-linecap="round">${pulse(-6, .3, -60, 0, 0, MINT)}${pulse(-9, 7.1, -60, 0, 1, GOLD)}${pulse(.3, -6, 0, -34, 2, IVORY)}${pulse(-.3, 6, 0, 34, 3, GOLD)}</g>
    ${back.map(x => x.html).join('')}<g class="bd-part" transform="translate(${a} ${b})">${shade(quad(0, 0, 10, 10), 0, 2, .45)}${plate(lit(c, .2))}${PARTS[n](c)}</g>${front.map(x => x.html).join('')}${lights}</svg>`.replaceAll('url(#wbCan)', `url(#${id}c)`);
}
