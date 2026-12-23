/* The home page's opening picture. A laptop types a short turtle program, and what the program draws appears behind it, line by
   line, as large as the screen. The programs are real Python (the turtle module): the picture is worked out from the same numbers.
   The number in the last line is the student's to change: drag across the picture and the code and the drawing follow.
     scene()       the picture's HTML            mount(el)   starts it (again each time the page is drawn)            show(on)  runs or rests it */
import {pen} from './pq-art.js?v=2';

const INK = {dark: ['#3b9bff', '#ffd54a', '#ff7ab8', '#f5f5f7'], light: ['#1668d8', '#e79a00', '#e0317f', '#23262d']};
// [lines of code, least and most of the number, where it starts, the walk]; # marks the number
const PROGRAMS = [
  {n: 91, min: 45, max: 179, code: ['for n in range(160):', '    color(ink[n % 4])', '    forward(n * 3)', '    left(#)'], walk: (t, a) => { for (let n = 0; n < 160; n++) { t.ink(n % 4); t.go(n * 3); t.left(a); } }},
  {n: 10, min: 4, max: 40, code: ['for n in range(36):', '    color(ink[n % 4])', '    circle(90)', '    left(#)'], walk: (t, a) => { for (let n = 0; n < 36; n++) { t.ink(n % 4); t.circle(90); t.left(a); } }},
  {n: 170, min: 95, max: 178, code: ['for n in range(72):', '    color(ink[n % 4])', '    forward(300)', '    left(#)'], walk: (t, a) => { for (let n = 0; n < 72; n++) { t.ink(n % 4); t.go(300); t.left(a); } }},
  {n: 15, min: 5, max: 45, code: ['for n in range(24):', '    color(ink[n % 4])', '    for side in range(5):', '        forward(120)', '        left(72)', '    left(#)'], walk: (t, a) => { for (let n = 0; n < 24; n++) { t.ink(n % 4); for (let s = 0; s < 5; s++) { t.go(120); t.left(72); } t.left(a); } }},
];
function path(p, a) {                                                   // the turtle's walk as points: [x, y, colour]
  let x = 0, y = 0, h = 0, k = 0; const out = [[0, 0, 0]], r = Math.PI / 180, t = {ink: i => { k = i; }, go: d => { x += d * Math.cos(h * r); y -= d * Math.sin(h * r); out.push([x, y, k]); }, left: d => { h += d; }, circle: R => { for (let i = 0; i < 40; i++) { t.left(4.5); t.go(2 * R * Math.sin(Math.PI / 40)); t.left(4.5); } }};
  p.walk(t, a); let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const [u, v] of out) { x0 = Math.min(x0, u); x1 = Math.max(x1, u); y0 = Math.min(y0, v); y1 = Math.max(y1, v); }
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2; let R = 1; for (const q of out) R = Math.max(R, Math.hypot(q[0] - cx, q[1] - cy)); return out.map(([u, v, c]) => [(u - cx) / R, (v - cy) / R, c]);
}

/* ---------- the laptop, built with the site's own pen (pq-art.js) ---------- */
const plate = (w, h, fill, r, more = '') => `<rect width="${w}" height="${h}" rx="${r}" fill="${fill}"${more}/>`;
let made = null;
function laptop() {
  if (made) return made;
  const P = pen({yaw: 21, pitch: 13, dist: 2600, soft: false}); let m = '';
  P.at([0, 8, -92], {rx: -11}, () => {
    P.box(0, 0, 0, 316, 206, 6, 'alu', {r: 13, axis: 'z', bevel: 2.2});
    P.front(-154.5, 202.5, 3.1, plate(309, 199, '#050608', 11));
    const [o, u, v] = [[-147, 195, 3.2], [147, 195, 3.2], [-147, 12, 3.2]].map(P.screenOf); m = `matrix(${[(u[0] - o[0]) / 294, (u[1] - o[1]) / 294, (v[0] - o[0]) / 183, (v[1] - o[1]) / 183, o[0], o[1]].map(n => n.toFixed(4)).join(' ')})`;
    P.front(-24, 202.5, 3.3, plate(48, 9, '#050608', 4) + '<circle cx="24" cy="4.500" r="1.800" fill="#1b2a44"/>');
  });
  P.box(0, -1, 14, 318, 9, 206, 'alu', {r: 15, bevel: 2.4});
  P.box(0, 6.5, -86, 250, 3, 8, 'ink', {r: 3, bevel: .5, shadow: false});
  let keys = plate(276, 92, '#14161b', 7); for (let r = 0; r < 5; r++) for (let c = 0; c < 14; c++) { if (r === 4 && c > 3 && c < 10) { if (c === 4) keys += `<rect x="${7 + 4 * 18.9}" y="75" width="110" height="14" rx="3" fill="#343943"/><rect x="${8 + 4 * 18.9}" y="75.300" width="108" height="1" rx=".5" fill="#7d8697"/>`; continue; } keys += `<rect x="${7 + c * 18.9}" y="${4 + r * 17.7}" width="16.400" height="14.600" rx="3" fill="#343943"/><rect x="${8.5 + c * 18.9}" y="${4.3 + r * 17.7}" width="13.400" height="1" rx=".5" fill="#7d8697"/>`; }
  P.top(-138, 8.1, -72, keys); P.top(-52, 8.1, 32, plate(104, 74, '#c9d0da', 7) + '<rect x=".6" y=".6" width="102.800" height="72.800" rx="6.500" fill="none" stroke="#7d8697" stroke-width=".9"/>');
  const svg = P.svg().replaceAll('§', 'pl-').replace('class="pq-art"', 'class="pl-body"'), box = svg.match(/viewBox="([^"]+)"/)[1];
  return made = {svg, box, m};
}
const TURTLE = '<svg class="pl-turtle" viewBox="-14 -12 30 24" aria-hidden="true"><g fill="#38b26c"><ellipse cx="10.500" cy="0" rx="4" ry="3.200"/><ellipse cx="5.500" cy="-7.500" rx="3.400" ry="2.100" transform="rotate(-38 5.500 -7.500)"/><ellipse cx="5.500" cy="7.500" rx="3.400" ry="2.100" transform="rotate(38 5.500 7.500)"/><ellipse cx="-6.500" cy="-6.800" rx="3" ry="1.900" transform="rotate(38 -6.500 -6.800)"/><ellipse cx="-6.500" cy="6.800" rx="3" ry="1.900" transform="rotate(-38 -6.500 6.800)"/><path d="M-9 0l-4 -1.600v3.200z"/></g><ellipse rx="9" ry="7.600" fill="#1c7d48"/><path d="M-3.500 -3.600h7l3 3.600l-3 3.600h-7l-3 -3.600z" fill="#5fd391"/><circle cx="12" cy="-1.300" r=".8" fill="#08130d"/><circle cx="12" cy="1.300" r=".8" fill="#08130d"/></svg>';
export function scene() {
  const L = laptop();
  return `<div class="pl" data-depth="2"><div class="pl-draw" data-depth="1"><div class="pl-spin"><canvas></canvas>${TURTLE}</div></div><div class="pl-floor"></div>
    <div class="pl-top">${L.svg}<svg class="pl-screen" viewBox="${L.box}" aria-hidden="true"><defs><linearGradient id="plGlass" x1="0" y1="0" x2="1" y2=".9"><stop offset="0" stop-color="#fff" stop-opacity=".13"/><stop offset=".42" stop-color="#fff" stop-opacity=".03"/><stop offset=".43" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><g transform="${L.m}">${plate(294, 183, '#0a0d14', 6)}<g class="pl-code"></g>${plate(294, 183, 'url(#plGlass)', 6)}</g></svg></div></div>`;
}

/* ---------- typing, drawing, dragging ---------- */
const s = {at: 0, a: PROGRAMS[0].n, phase: 'type', t: 0, on: true, el: null};
let raf = 0, last = 0;
const light = () => document.documentElement.dataset.theme === 'light';
const esc = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/ /g, ' ');
const paintCode = t => esc(t).replace(/\b(for|in)\b/g, '<tspan fill="#ff7ab8">$1</tspan>').replace(/\b(range|color|forward|left|circle)\b/g, '<tspan fill="#7cc4ff">$1</tspan>').replace(/(?<![\w#"])(\d+)(?![\w"])/g, '<tspan fill="#ffd24a">$1</tspan>');
function code(chars) {
  const p = PROGRAMS[s.at], F = 'font-family="ui-monospace,SFMono-Regular,Menlo,Consolas,monospace" font-size="17.500"', gap = p.code.length > 5 ? 26 : 32, y0 = p.code.length > 5 ? 33 : 42; let left = chars, out = '';
  p.code.forEach((line, i) => {
    const full = line.replace('#', s.a), show = full.slice(0, Math.max(0, left)), y = y0 + i * gap, w = 10.53; if (left < 0) return;
    if (line.includes('#') && show.length === full.length) { const at = line.indexOf('#'), n = String(s.a).length; out += `<rect x="${14 + at * w - 5}" y="${y - 18}" width="${n * w + 10}" height="25" rx="7" fill="#ffd24a"/><text x="14" y="${y}" ${F} fill="#f5f5f7" xml:space="preserve">${paintCode(line.slice(0, at))}<tspan fill="#141000" font-weight="700" x="${14 + at * w}">${s.a}</tspan><tspan x="${14 + (at + n) * w + 6}">)</tspan><tspan fill="#8b93a1" font-size="14.500" x="${14 + (at + n + 2.4) * w}"># drag me</tspan></text>`; }
    else out += `<text x="14" y="${y}" ${F} fill="#f5f5f7" xml:space="preserve">${paintCode(show)}</text>`;
    if (left <= full.length && s.phase === 'type') out += `<rect x="${15 + Math.max(0, left) * w}" y="${y - 15}" width="2.400" height="20" fill="#fff"/>`;
    left -= full.length + 1;
  });
  s.el.querySelector('.pl-code').innerHTML = out;
}
const total = () => PROGRAMS[s.at].code.reduce((n, l) => n + l.length + 1, 0);
function size() {
  const c = s.el.querySelector('canvas'), w = c.parentElement.offsetWidth, px = Math.min(2, window.devicePixelRatio || 1) * w > 1700 ? 1700 / w : Math.min(2, window.devicePixelRatio || 1);
  c.width = c.height = Math.round(w * px); s.R = c.width / 2; s.px = px; s.w = w;
}
function draw(to, from = 0) {                                           // the walk from one step to another; from 0 on a clean sheet
  const c = s.el.querySelector('canvas'), g = c.getContext('2d'), R = s.R, k = R * .985, inks = INK[light() ? 'light' : 'dark'], P = s.path, end = Math.min(P.length - 1, to);
  if (!from) g.clearRect(0, 0, c.width, c.height); g.lineWidth = Math.max(1.5, s.w / 400) * s.px; g.lineCap = g.lineJoin = 'round';
  const i1 = Math.floor(end); let i = Math.floor(from), at = null;
  while (i < end) { const ink = P[i + 1][2]; g.strokeStyle = inks[ink]; g.beginPath(); const f = i === Math.floor(from) ? from - i : 0; g.moveTo(R + mid(P, i, f, 0) * k, R + mid(P, i, f, 1) * k); do { const last = i === i1; at = [mid(P, i, last ? end - i : 1, 0), mid(P, i, last ? end - i : 1, 1)]; g.lineTo(R + at[0] * k, R + at[1] * k); i++; } while (i < end && P[i + 1][2] === ink); g.stroke(); }
  const t = s.el.querySelector('.pl-turtle'), j = Math.min(P.length - 2, i1); t.style.transform = `translate(${((at?.[0] ?? P[0][0]) * .4925 + .5) * s.w}px, ${((at?.[1] ?? P[0][1]) * .4925 + .5) * s.w}px) rotate(${Math.atan2(P[j + 1][1] - P[j][1], P[j + 1][0] - P[j][0])}rad)`;
}
const mid = (P, i, f, k) => P[i][k] + (P[Math.min(P.length - 1, i + 1)][k] - P[i][k]) * f;
function pick(i, a) { s.at = i; s.a = a ?? PROGRAMS[i].n; s.path = path(PROGRAMS[i], s.a); }
function whole() { s.phase = 'hold'; s.t = 0; code(1e3); draw(1e9); s.el.classList.add('is-drawn'); }
function tick(now) {
  raf = 0; if (!s.on || !s.el?.isConnected) return; raf = requestAnimationFrame(tick); const dt = Math.min(.05, (now - last) / 1000); last = now; s.t += dt;
  if (s.phase === 'type') { const n = Math.floor(s.t * 50); if (n !== s.n) { s.n = n; code(n); } if (n > total()) { s.phase = 'draw'; s.t = 0; s.d = 0; code(1e3); s.el.classList.add('is-on'); } }
  else if (s.phase === 'draw') { const q = Math.min(1, s.t / 5), to = (s.path.length - 1) * q * (.35 + .65 * q); if (to > s.d) { draw(to, s.d); s.d = to; } if (q === 1) { s.phase = 'hold'; s.t = 0; s.el.classList.add('is-drawn'); } }
  else if (s.phase === 'hold') { if (s.t > (s.held ? 14 : 8)) { s.phase = 'fade'; s.t = 0; s.el.classList.remove('is-on'); } }
  else if (s.phase === 'fade' && s.t > .8) { s.held = false; pick((s.at + 1) % PROGRAMS.length); draw(0); s.el.classList.remove('is-drawn'); s.phase = 'type'; s.t = 0; s.n = -1; }
}
export function show(on) { s.on = on; if (on && s.el?.isConnected && !s.still && !raf) { last = performance.now(); raf = requestAnimationFrame(tick); } }
export function mount(el) {
  s.el = el.querySelector('.pl'); s.still = matchMedia('(prefers-reduced-motion: reduce)').matches; if (!s.path) pick(0); size();
  if (s.still || s.phase === 'hold' || s.phase === 'draw') { s.el.classList.add('is-on'); whole(); } else { s.phase = 'type'; s.t = s.t && s.t < 5 ? s.t : 0; s.n = -1; code(0); draw(0); }
  new ResizeObserver(() => { if (!s.el.isConnected || s.w === s.el.querySelector('.pl-spin').offsetWidth) return; size(); if (s.phase === 'hold') draw(1e9); else if (s.phase === 'draw') draw(s.d); }).observe(s.el);
  const box = el.parentElement; let from = null;
  box.addEventListener('pointerdown', e => { if (e.target.closest('a, button')) return; from = {x: e.clientX, a: s.a, moved: false}; });
  box.addEventListener('pointermove', e => { if (!from) return; const p = PROGRAMS[s.at], d = e.clientX - from.x; if (!from.moved && Math.abs(d) < 5) return; if (!from.moved) { from.moved = true; try { box.setPointerCapture(e.pointerId); } catch {} box.classList.add('is-drag'); } const a = Math.max(p.min, Math.min(p.max, Math.round(from.a + d / Math.max(4, innerWidth / 260)))); s.el.classList.add('is-on'); if (a !== s.a || s.phase !== 'hold') { pick(s.at, a); whole(); s.held = true; } });
  const up = e => { if (from && !from.moved && e.type === 'pointerup' && !e.target.closest('a, button')) { if (s.still) { pick((s.at + 1) % PROGRAMS.length); whole(); } else { s.phase = 'fade'; s.t = 0; s.el.classList.remove('is-on'); show(true); } } from = null; box.classList.remove('is-drag'); };
  box.addEventListener('pointerup', up); box.addEventListener('pointercancel', up);
  show(true);
}
new MutationObserver(() => { if (s.el?.isConnected && (s.phase === 'hold' || s.phase === 'draw')) draw(s.phase === 'hold' ? 1e9 : s.d); }).observe(document.documentElement, {attributes: true, attributeFilter: ['data-theme']});
