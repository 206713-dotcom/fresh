// Live scenes for Fresh Coordinated Science: one big idea from each science, drawn live on a canvas.
// One loop capped at 30 fps; it stops when off screen or when the tab is hidden, and draws a still frame under reduced motion.
const RM = matchMedia('(prefers-reduced-motion: reduce)');
const W = 600, H = 380;
const C = {ink: '#14261d', dim: 'rgba(20, 38, 29, .7)', faint: 'rgba(20, 38, 29, .12)', bio: '#2f8f4e', chem: '#d9772b', phys: '#5a55d6', sans: 'Jost, "Avenir Next", system-ui, sans-serif'};

export const SCENES = [
  {id: 'particles', name: 'States of matter', strand: 'chem', find: /states of matter|particle/i, what: 'The same particles as a solid, a liquid and a gas. Heating gives them more kinetic energy: they vibrate harder, slide past each other, then move quickly and randomly far apart. The temperature line pauses while the state changes.'},
  {id: 'diffusion', name: 'Diffusion & osmosis', strand: 'bio', find: /movement (in|into)|diffusion|cells/i, what: 'Particles move randomly. More of them cross the partially permeable membrane from the side where they are concentrated, so there is a net movement down the concentration gradient until both sides are equal.'},
  {id: 'atom', name: 'Atomic structure', strand: 'chem', find: /atom/i, what: 'Protons and neutrons sit in the nucleus; electrons fill shells around it (2, then 8, then 8). The number of outer-shell electrons gives the group, and the number of shells gives the period.'},
  {id: 'wave', name: 'Transverse waves', strand: 'phys', find: /wave/i, what: 'Energy travels to the right, but each part of the rope only moves up and down. The wavelength is one full wave; the amplitude is the height from the middle to a peak. v = f × λ.'},
  {id: 'circuit', name: 'Series circuit', strand: 'phys', find: /electric/i, what: 'Charge flows round the whole loop. The current is the same everywhere in a series circuit; the cell’s e.m.f. is shared between the two lamps. A bigger resistance means a smaller current: I = V ÷ R.'},
];

const ease = t => t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
let least = 12;      // letters are never drawn under 12 px on the screen
let small = false;   // on a phone the drawing is about half size, so its words are drawn bigger and kept inside the frame
function txt(g, s, x, y, {size = 13, color = C.ink, align = 'center', weight = 600, halo = ''} = {}) {
  size = Math.max(size, least);
  g.font = `${weight} ${size}px ${C.sans}`; g.fillStyle = color; g.textAlign = align; g.textBaseline = 'middle';
  if (small) { const w = g.measureText(s).width, l = align === 'left' ? x : align === 'right' ? x - w : x - w / 2; x += Math.max(0, 6 - l) - Math.max(0, l + w - (W - 6)); }
  if (halo) { g.strokeStyle = halo; g.lineWidth = 7; g.lineJoin = 'round'; g.strokeText(s, x, y); }
  g.fillText(s, x, y);
}
function rr(g, x, y, w, h, r) { g.beginPath(); g.roundRect ? g.roundRect(x, y, w, h, r) : g.rect(x, y, w, h); }
function dot(g, x, y, r, fill) { g.beginPath(); g.arc(x, y, r, 0, 6.283); g.fillStyle = fill; g.fill(); }

/* ---------- states of matter ---------- */
let P = null;
function particles(g, t) {
  const cyc = t % 15, phase = cyc < 4 ? 0 : cyc < 5.5 ? .5 : cyc < 9.5 ? 1 : cyc < 11 ? 1.5 : 2;   // solid, melting, liquid, boiling, gas
  const box = {x: 40, y: 40, w: 330, h: 290};
  if (!P) P = Array.from({length: 36}, (_, i) => ({gx: i % 6, gy: Math.floor(i / 6), x: box.x + 95 + i % 6 * 28, y: box.y + box.h - 30 - (5 - Math.floor(i / 6)) * 28, vx: (Math.random() - .5) * 2, vy: (Math.random() - .5) * 2}));
  const s = phase >= 2 ? 2 : phase >= 1 ? 1 : 0;
  rr(g, box.x, box.y, box.w, box.h, 16); g.fillStyle = 'rgba(217, 119, 43, .05)'; g.fill(); g.strokeStyle = 'rgba(217, 119, 43, .35)'; g.lineWidth = 2; g.stroke();
  for (const p of P) {
    const homeX = box.x + 95 + p.gx * 28, homeY = box.y + box.h - 30 - (5 - p.gy) * 28;
    if (s === 0) { p.x += (homeX - p.x) * .2; p.y += (homeY - p.y) * .2; p.x += (Math.random() - .5) * (phase === .5 ? 4 : 2); p.y += (Math.random() - .5) * (phase === .5 ? 4 : 2); }
    else {
      const sp = s === 1 ? 1.4 : 4.2;
      p.vx += (Math.random() - .5) * .6; p.vy += (Math.random() - .5) * .6 + (s === 1 ? .35 : 0);
      const m = Math.hypot(p.vx, p.vy) || 1; p.vx = p.vx / m * sp; p.vy = p.vy / m * sp;
      p.x += p.vx; p.y += p.vy;
      const top = s === 1 ? box.y + box.h - 150 : box.y + 12;
      if (p.x < box.x + 12) { p.x = box.x + 12; p.vx = Math.abs(p.vx); } if (p.x > box.x + box.w - 12) { p.x = box.x + box.w - 12; p.vx = -Math.abs(p.vx); }
      if (p.y < top) { p.y = top; p.vy = Math.abs(p.vy); } if (p.y > box.y + box.h - 12) { p.y = box.y + box.h - 12; p.vy = -Math.abs(p.vy); }
    }
    if (!p.x) { p.x = homeX; p.y = homeY; }
    dot(g, p.x, p.y, 10, s === 2 ? 'rgba(217, 119, 43, .75)' : '#d9772b');
  }
  txt(g, ['Solid', 'Melting', 'Liquid', 'Boiling', 'Gas'][phase * 2], box.x + box.w / 2, 24, {size: 13, color: C.chem, weight: 800});
  // heating curve
  const gx = 400, gy = 60, gw = 170, gh = 230;
  g.strokeStyle = C.dim; g.lineWidth = 1.5; g.beginPath(); g.moveTo(gx, gy); g.lineTo(gx, gy + gh); g.lineTo(gx + gw, gy + gh); g.stroke();
  txt(g, 'temperature', gx - 6, gy - 14, {size: 11, color: C.dim, align: 'left'}); txt(g, 'time heated →', gx + gw, gy + gh + 16, {size: 11, color: C.dim, align: 'right'});
  const pts = [[0, 0], [4, .3], [5.5, .3], [9.5, .7], [11, .7], [15, 1]], X = s2 => gx + s2 / 15 * gw, Y = v => gy + gh - 10 - v * (gh - 30);
  g.strokeStyle = 'rgba(217, 119, 43, .3)'; g.lineWidth = 3; g.beginPath(); pts.forEach(([a, b], i) => i ? g.lineTo(X(a), Y(b)) : g.moveTo(X(a), Y(b))); g.stroke();
  g.strokeStyle = C.chem; g.beginPath(); let last = pts[0];
  for (let i = 0; i < pts.length; i++) { const [a, b] = pts[i]; if (a <= cyc || !i) { i ? g.lineTo(X(a), Y(b)) : g.moveTo(X(a), Y(b)); last = pts[i]; } else { const [a0, b0] = pts[i - 1]; const v = b0 + (b - b0) * (cyc - a0) / (a - a0); g.lineTo(X(cyc), Y(v)); last = [cyc, v]; break; } }
  g.stroke(); dot(g, X(last[0]), Y(last[1]), 6, C.chem);
  txt(g, small ? 'melts' : 'melting point', gx + gw - 2, Y(.3) + (small ? 17 : 12), {size: 10, color: C.dim, align: 'right'}); txt(g, small ? 'boils' : 'boiling point', gx + gw - 2, Y(.7) + (small ? 17 : 12), {size: 10, color: C.dim, align: 'right'});
}

/* ---------- diffusion across a membrane ---------- */
let D = null;
function diffusion(g, t) {
  const cyc = 14;
  if (!D || (t % cyc) < .05 && D.t0 !== Math.floor(t / cyc)) D = {t0: Math.floor(t / cyc), p: Array.from({length: 46}, (_, i) => ({x: 60 + Math.random() * 190, y: 60 + Math.random() * 250, vx: Math.random() - .5, vy: Math.random() - .5, big: i >= 36}))};
  const mx = 300;
  rr(g, 40, 40, 520, 290, 16); g.fillStyle = 'rgba(47, 143, 78, .05)'; g.fill(); g.strokeStyle = 'rgba(47, 143, 78, .3)'; g.lineWidth = 2; g.stroke();
  for (let y = 46; y < 326; y += 16) { g.fillStyle = 'rgba(47, 143, 78, .55)'; g.fillRect(mx - 3, y, 6, 9); }
  let left = 0, right = 0;
  for (const p of D.p) {
    p.vx += (Math.random() - .5) * .9; p.vy += (Math.random() - .5) * .9;
    const m = Math.hypot(p.vx, p.vy) || 1, sp = p.big ? 1.3 : 2.4; p.vx = p.vx / m * sp; p.vy = p.vy / m * sp;
    const nx = p.x + p.vx;
    if (p.big && (p.x < mx) !== (nx < mx)) p.vx *= -1;               // large molecules cannot pass the membrane
    else if (!p.big && Math.abs(nx - mx) < 4 && ((Math.floor(p.y) >> 3) % 2)) p.vx *= -1;   // small ones pass through the pores
    p.x += p.vx; p.y += p.vy;
    if (p.x < 52) { p.x = 52; p.vx *= -1; } if (p.x > 548) { p.x = 548; p.vx *= -1; } if (p.y < 52) { p.y = 52; p.vy *= -1; } if (p.y > 318) { p.y = 318; p.vy *= -1; }
    if (!p.big) { if (p.x < mx) left++; else right++; }
    dot(g, p.x, p.y, p.big ? 9 : 6, p.big ? 'rgba(90, 85, 214, .7)' : C.bio);
  }
  txt(g, `left: ${left}`, 170, 24, {size: 13, color: C.bio, weight: 800}); txt(g, `right: ${right}`, 430, 24, {size: 13, color: C.bio, weight: 800});
  txt(g, 'partially permeable membrane', mx, small ? 342 : 346, {size: 11, color: C.dim});
  txt(g, left - right > 6 ? 'net movement →  (down the concentration gradient)' : 'equilibrium: movement both ways, no net change', W / 2, 366, {size: 12, color: C.ink, weight: 700});
}

/* ---------- atomic structure ---------- */
const ELEMENTS = [['H', 'Hydrogen', 1, 0], ['C', 'Carbon', 6, 6], ['O', 'Oxygen', 8, 8], ['Na', 'Sodium', 11, 12], ['Mg', 'Magnesium', 12, 12], ['Cl', 'Chlorine', 17, 18], ['Ar', 'Argon', 18, 22], ['K', 'Potassium', 19, 20], ['Ca', 'Calcium', 20, 20]];
function atom(g, t) {
  const k = Math.floor(t / 4) % ELEMENTS.length, [sym, name, Z, N] = ELEMENTS[k], f = Math.min(1, (t % 4) / .8);
  const shells = []; let left = Z; for (const cap of [2, 8, 8, 2]) { if (left <= 0) break; shells.push(Math.min(cap, left)); left -= cap; }
  const cx = 210, cy = 190, n = (k, w) => `${k} ${w}${k === 1 ? '' : 's'}`;
  shells.forEach((n, i) => {
    const r = 52 + i * 38;
    g.strokeStyle = 'rgba(217, 119, 43, .3)'; g.lineWidth = 1.5; g.beginPath(); g.arc(cx, cy, r, 0, 6.283); g.stroke();
    for (let e = 0; e < n; e++) { const a = e / n * 6.283 + t * (.6 - i * .12) + i; dot(g, cx + Math.cos(a) * r, cy + Math.sin(a) * r, 6 * ease(f), C.phys); }
  });
  const nuc = Math.min(14, Z + N);
  for (let i = 0; i < nuc; i++) { const a = i * 2.4, rr2 = 5 * Math.sqrt(i); dot(g, cx + Math.cos(a) * rr2, cy + Math.sin(a) * rr2, 7, i % 2 ? '#c94f4f' : '#8a8f98'); }
  const group = sym === 'Ar' ? 'VIII (0)' : sym === 'H' ? '–' : ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'][shells[shells.length - 1] - 1];
  if (small) {
    txt(g, sym, 470, 70, {size: 64, color: C.chem, weight: 800});
    [[name, C.ink], [n(Z, 'proton'), C.dim], [n(N, 'neutron'), C.dim], [n(Z, 'electron'), C.dim], [shells.join(','), C.phys], [`Group ${group}`, C.ink], [`Period ${shells.length}`, C.ink]].forEach(([l, color], i) => txt(g, l, 470, 122 + i * 26, {size: 20, color, weight: color === C.dim ? 600 : 800}));
  } else {
    txt(g, sym, 455, 120, {size: 64, color: C.chem, weight: 800});
    txt(g, name, 455, 170, {size: 16, color: C.ink, weight: 700});
    txt(g, `${n(Z, 'proton')} · ${n(N, 'neutron')} · ${n(Z, 'electron')}`, 455, 205, {size: 12, color: C.dim});
    txt(g, `Electron configuration  ${shells.join(',')}`, 455, 240, {size: 14, color: C.phys, weight: 800});
    txt(g, `Group ${group} · Period ${shells.length}`, 455, 272, {size: 13, color: C.ink});
  }
  const [lp, ln, le] = small ? [300, 392, 494] : [380, 450, 530];
  dot(g, lp, 330, 6, '#c94f4f'); txt(g, 'proton', lp + 12, 330, {size: 11, color: C.dim, align: 'left'});
  dot(g, ln, 330, 6, '#8a8f98'); txt(g, 'neutron', ln + 12, 330, {size: 11, color: C.dim, align: 'left'});
  dot(g, le, 330, 6, C.phys); txt(g, 'electron', le + 12, 330, {size: 11, color: C.dim, align: 'left'});
}

/* ---------- transverse wave ---------- */
function wave(g, t) {
  const A = 70, lam = 220, y0 = 180, v = 90, x0 = 30, x1 = 570;
  g.strokeStyle = C.faint; g.lineWidth = 1; g.setLineDash([5, 5]); g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y0); g.stroke(); g.setLineDash([]);
  g.strokeStyle = C.phys; g.lineWidth = 4; g.beginPath();
  for (let x = x0; x <= x1; x += 3) { const y = y0 - A * Math.sin(2 * Math.PI * (x - v * t) / lam); x === x0 ? g.moveTo(x, y) : g.lineTo(x, y); }
  g.stroke();
  const px = 300, py = y0 - A * Math.sin(2 * Math.PI * (px - v * t) / lam);
  g.strokeStyle = 'rgba(217, 119, 43, .45)'; g.lineWidth = 2; g.beginPath(); g.moveTo(px, y0 - A - 8); g.lineTo(px, y0 + A + 8); g.stroke();
  dot(g, px, py, 9, C.chem);
  txt(g, 'this point only moves up and down', px + 14, y0 + A + 26, {size: 11, color: C.chem, align: 'left', weight: 700});
  // wavelength bracket between two crests
  const crest = ((v * t + lam / 4) % lam) + x0 - x0 % lam, c1 = crest < 80 ? crest + lam : crest;
  if (c1 + lam < x1) {
    g.strokeStyle = C.ink; g.lineWidth = 1.5; g.beginPath(); g.moveTo(c1, y0 - A - 26); g.lineTo(c1 + lam, y0 - A - 26); g.moveTo(c1, y0 - A - 32); g.lineTo(c1, y0 - A - 20); g.moveTo(c1 + lam, y0 - A - 32); g.lineTo(c1 + lam, y0 - A - 20); g.stroke();
    txt(g, 'wavelength λ', c1 + lam / 2, y0 - A - 42, {size: 12, weight: 800});
  }
  g.strokeStyle = C.ink; g.beginPath(); g.moveTo(x0 + 20, y0); g.lineTo(x0 + 20, y0 - A); g.stroke(); txt(g, 'amplitude', x0 + 26, y0 - A / 2, {size: 11, color: C.dim, align: 'left', halo: '#fbfdfc'});
  txt(g, 'energy →', x1 - 10, 336, {size: 14, color: C.phys, align: 'right', weight: 800});
  txt(g, 'v = f × λ', 120, 336, {size: 16, color: C.ink, weight: 800});
}

/* ---------- series circuit ---------- */
function circuit(g, t) {
  const R2 = 2 + Math.round((Math.sin(t / 3) + 1) * 2), V = 6, R1 = 2, I = V / (R1 + R2);
  const path = [[110, 90], [490, 90], [490, 300], [110, 300]], per = 2 * (380 + 210);
  g.strokeStyle = C.ink; g.lineWidth = 3; g.beginPath(); path.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.stroke();
  // cell
  g.fillStyle = '#fbfcf8'; g.fillRect(90, 160, 40, 70); g.strokeStyle = C.ink; g.lineWidth = 3; g.beginPath(); g.moveTo(92, 186); g.lineTo(128, 186); g.moveTo(100, 200); g.lineTo(120, 200); g.stroke();
  txt(g, `${V} V`, 60, 194, {size: 13, weight: 800});
  const lamp = (x, y, r, on) => { g.fillStyle = '#fbfcf8'; g.beginPath(); g.arc(x, y, 20, 0, 6.283); g.fill(); g.strokeStyle = C.ink; g.stroke(); g.beginPath(); g.moveTo(x - 14, y - 14); g.lineTo(x + 14, y + 14); g.moveTo(x + 14, y - 14); g.lineTo(x - 14, y + 14); g.stroke(); g.fillStyle = `rgba(255, 196, 70, ${on})`; g.beginPath(); g.arc(x, y, 34, 0, 6.283); g.fill(); txt(g, `${r} Ω`, x, y + 40, {size: 12, color: C.dim}); };
  lamp(240, 90, R1, Math.min(.5, I * I * R1 / 6)); lamp(360, 90, R2, Math.min(.5, I * I * R2 / 6));
  // ammeter
  g.fillStyle = '#fbfcf8'; g.beginPath(); g.arc(300, 300, 22, 0, 6.283); g.fill(); g.strokeStyle = C.ink; g.stroke(); txt(g, 'A', 300, 300, {size: 15, weight: 800});
  txt(g, `I = ${I.toFixed(2)} A`, 300, 340, {size: 16, color: C.phys, weight: 800});
  txt(g, `I = V ÷ R = ${V} ÷ (${R1} + ${R2}) = ${I.toFixed(2)} A`, 300, 30, {size: 13, color: C.ink, weight: 700});
  // charge flow (conventional current, + to −, clockwise from the top of the cell)
  const n = 22, speed = 60 * I;
  for (let i = 0; i < n; i++) {
    let d = (i / n * per + t * speed) % per; let x, y;
    if (d < 380) { x = 110 + d; y = 90; } else if (d < 590) { x = 490; y = 90 + d - 380; } else if (d < 970) { x = 490 - (d - 590); y = 300; } else { x = 110; y = 300 - (d - 970); }
    dot(g, x, y, 4.5, C.phys);
  }
  txt(g, 'current is the same at every point in a series circuit', 300, 362, {size: 11, color: C.dim});
}

const DRAW = {particles, diffusion, atom, wave, circuit};

let active = null, raf = 0, last = 0, io = null, ro = null;
function frame(now) {
  raf = 0;
  if (!active || document.hidden || !active.on) return;
  if (now - last >= 33) { last = now; paint(now / 1000); }
  raf = requestAnimationFrame(frame);
}
function paint(sec) {
  const {canvas: c, g, id, t0} = active;
  const r = c.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 1.5);
  const w = Math.max(1, Math.round(r.width * dpr)), h = Math.max(1, Math.round(r.height * dpr));
  if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
  const s = Math.min(w / W, h / H);
  small = s / dpr < .75; least = 12 * dpr / s;
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, w, h);
  g.setTransform(s, 0, 0, s, (w - W * s) / 2, (h - H * s) / 2);
  DRAW[id](g, Math.max(0, sec - t0)); // the first frame can be stamped a moment before the start
}
const kick = () => { if (!raf && active?.on && !RM.matches) raf = requestAnimationFrame(frame); };
document.addEventListener('visibilitychange', kick);

export function mountScene(host, id) {
  const canvas = host?.querySelector('canvas');
  if (!canvas) return;
  io?.disconnect(); ro?.disconnect();
  P = null; D = null;
  active = {canvas, g: canvas.getContext('2d'), id: DRAW[id] ? id : 'particles', t0: performance.now() / 1000, on: true};
  if (RM.matches) { for (let i = 0; i < 90; i++) paint(active.t0 + (active.id === 'particles' ? 2 : 6)); return; }   // one still picture
  io = new IntersectionObserver(es => { for (const e of es) active.on = e.isIntersecting; kick(); });
  io.observe(host);
  ro = new ResizeObserver(() => paint(performance.now() / 1000)); ro.observe(canvas);
  paint(performance.now() / 1000); kick();
}
export function unmountScene() { io?.disconnect(); ro?.disconnect(); active = null; }
