// Live scenes for the IGCSE CS home page: one big idea from the course, drawn live on a canvas.
// One loop capped at 30 fps; it stops when the scene is off screen or the tab is hidden, and draws a still frame under reduced motion.
const RM = matchMedia('(prefers-reduced-motion: reduce)');
const W = 600, H = 380;                                   // every scene draws in this space; it is scaled to fit the canvas
const C = {ink: '#eef2f8', dim: 'rgba(238, 242, 248, .22)', faint: 'rgba(238, 242, 248, .08)', mint: '#3ef0b0', cyan: '#5ad8ff', violet: '#c792ea', amber: '#ffcb6b', mono: 'ui-monospace, "SF Mono", "Cascadia Code", Menlo, Consolas, monospace'};

export const SCENES = [
  {id: 'binary', name: 'Binary counter', topic: '1', what: 'An 8-bit register counting up. Each bulb is a bit; add the place values of the lit bulbs to get the denary value. One hex digit stands for four bits, so the two nibbles give the two hex digits.', parts: ['Bit = 1', 'Bit = 0', 'Nibble → hex digit']},
  {id: 'logic', name: 'Logic circuit', topic: '10', what: 'X = (A AND B) OR NOT C. The inputs count up through all eight rows of the truth table. A lit wire carries 1, a dark wire carries 0.', parts: ['AND', 'OR', 'NOT']},
  {id: 'packets', name: 'Packet switching', topic: '2', what: 'A message is split into numbered packets. Each one may take a different route through the routers, so they can arrive out of order; the receiver puts them back in order using the packet numbers.', parts: ['Packet', 'Router', 'Reassembly']},
  {id: 'sort', name: 'Bubble sort', topic: '7', what: 'Bubble sort compares neighbouring values and swaps them if they are in the wrong order. After each pass the largest unsorted value has bubbled to the end; a pass with no swaps means the list is sorted.', parts: ['Compare', 'Swap', 'Sorted']},
  {id: 'fde', name: 'Fetch–decode–execute', topic: '3', what: 'The CPU runs a three-line program. The address in the PC goes to the MAR, the instruction comes back through the MDR into the CIR, the PC goes up by 1, then the control unit decodes it and the ALU executes it.', parts: ['Address bus', 'Data bus', 'Registers']},
];

const ease = t => t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
function txt(g, s, x, y, {size = 13, color = C.ink, align = 'center', weight = 600} = {}) { g.font = `${weight} ${size}px ${C.mono}`; g.fillStyle = color; g.textAlign = align; g.textBaseline = 'middle'; g.fillText(s, x, y); }
function rr(g, x, y, w, h, r) { g.beginPath(); g.roundRect ? g.roundRect(x, y, w, h, r) : g.rect(x, y, w, h); }
function glow(g, color, blur) { g.shadowColor = color; g.shadowBlur = blur; }

/* ---------- binary counter ---------- */
function binary(g, t) {
  const n = Math.floor(t / 0.7) % 256, frac = (t / 0.7) % 1;
  const prev = (n + 255) % 256, x0 = 66, step = 60;
  txt(g, '8-BIT REGISTER', W / 2, 46, {size: 12, color: C.dim, weight: 700});
  for (let i = 0; i < 8; i++) {
    const pv = 2 ** (7 - i), on = (n >> (7 - i)) & 1, was = (prev >> (7 - i)) & 1, x = x0 + i * step + (i > 3 ? 12 : 0);
    const k = on === was ? on : (on ? ease(Math.min(1, frac * 3)) : 1 - ease(Math.min(1, frac * 3)));
    txt(g, String(pv), x + 22, 92, {size: 12, color: C.dim});
    rr(g, x, 108, 44, 60, 10); g.fillStyle = `rgba(62, 240, 176, ${.06 + k * .22})`; g.fill();
    g.lineWidth = 1.5; g.strokeStyle = k > .5 ? C.mint : C.dim; g.stroke();
    if (k > .02) { glow(g, C.mint, 18 * k); txt(g, '1', x + 22, 138, {size: 26, color: `rgba(62, 240, 176, ${k})`, weight: 700}); g.shadowBlur = 0; }
    if (k < .98) txt(g, '0', x + 22, 138, {size: 26, color: `rgba(238, 242, 248, ${.35 * (1 - k)})`, weight: 700});
  }
  const hex = n.toString(16).toUpperCase().padStart(2, '0'), bits = n.toString(2).padStart(8, '0');
  for (const [j, cx] of [[0, x0 + 1.5 * step + 22], [1, x0 + 5.5 * step + 34]]) {
    g.strokeStyle = 'rgba(90, 216, 255, .5)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(cx - 110, 186); g.lineTo(cx - 110, 196); g.lineTo(cx + 110, 196); g.lineTo(cx + 110, 186); g.moveTo(cx, 196); g.lineTo(cx, 210); g.stroke();
    txt(g, bits.slice(j * 4, j * 4 + 4) + ' → ' + hex[j], cx, 228, {size: 15, color: C.cyan, weight: 700});
  }
  const used = [...bits].map((b, i) => b === '1' ? 2 ** (7 - i) : 0).filter(Boolean);
  txt(g, used.length ? used.join(' + ') : '0', W / 2, 282, {size: used.length > 5 ? 13 : 15, color: C.ink});
  glow(g, C.amber, 14); txt(g, `= ${n}  (denary)   =  ${hex}  (hex)`, W / 2, 320, {size: 18, color: C.amber, weight: 700}); g.shadowBlur = 0;
}

/* ---------- logic circuit: X = (A AND B) OR NOT C ---------- */
function andGate(g, x, y, on) { g.beginPath(); g.moveTo(x, y - 26); g.lineTo(x + 30, y - 26); g.arc(x + 30, y, 26, -Math.PI / 2, Math.PI / 2); g.lineTo(x, y + 26); g.closePath(); paintGate(g, on); }
function orGate(g, x, y, on) { g.beginPath(); g.moveTo(x, y - 26); g.quadraticCurveTo(x + 40, y - 26, x + 62, y); g.quadraticCurveTo(x + 40, y + 26, x, y + 26); g.quadraticCurveTo(x + 16, y, x, y - 26); g.closePath(); paintGate(g, on); }
function notGate(g, x, y, on) { g.beginPath(); g.moveTo(x, y - 20); g.lineTo(x + 36, y); g.lineTo(x, y + 20); g.closePath(); paintGate(g, on); g.beginPath(); g.arc(x + 41, y, 5, 0, 6.3); g.stroke(); }
function paintGate(g, on) { g.fillStyle = on ? 'rgba(62, 240, 176, .14)' : 'rgba(238, 242, 248, .05)'; g.fill(); g.lineWidth = 2; g.strokeStyle = on ? C.mint : 'rgba(238, 242, 248, .5)'; g.stroke(); }
function wire(g, pts, on) { g.lineWidth = on ? 3 : 2; g.strokeStyle = on ? C.mint : 'rgba(238, 242, 248, .2)'; if (on) glow(g, C.mint, 10); g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); g.shadowBlur = 0; }
function logic(g, t) {
  const row = Math.floor(t / 1.3) % 8, A = row >> 2 & 1, B = row >> 1 & 1, Cc = row & 1;
  const and = A & B, not = 1 - Cc, X = and | not;
  const ins = [['A', A, 96], ['B', B, 150], ['C', Cc, 252]];
  for (const [name, v, y] of ins) { txt(g, name, 28, y, {size: 16, color: v ? C.mint : C.ink, weight: 700}); txt(g, String(v), 52, y, {size: 15, color: v ? C.mint : C.dim, weight: 700}); }
  wire(g, [[66, 96], [150, 96], [150, 109], [170, 109]], A);
  wire(g, [[66, 150], [150, 150], [150, 135], [170, 135]], B);
  wire(g, [[66, 252], [180, 252]], Cc);
  andGate(g, 170, 122, and); notGate(g, 180, 252, not);
  wire(g, [[226, 122], [270, 122], [270, 170], [300, 170]], and);
  wire(g, [[226, 252], [270, 252], [270, 200], [300, 200]], not);
  orGate(g, 296, 185, X);
  wire(g, [[358, 185], [392, 185]], X);
  glow(g, X ? C.mint : 'transparent', 16); txt(g, `X = ${X}`, 420, 185, {size: 18, color: X ? C.mint : C.ink, weight: 700, align: 'left'}); g.shadowBlur = 0;
  txt(g, 'AND', 197, 168, {size: 11, color: C.dim}); txt(g, 'NOT', 200, 286, {size: 11, color: C.dim}); txt(g, 'OR', 326, 228, {size: 11, color: C.dim});
  // truth table
  const tx = 470, ty = 60;
  txt(g, 'A B C │ X', tx + 50, ty, {size: 12, color: C.dim, weight: 700});
  for (let r = 0; r < 8; r++) {
    const a = r >> 2 & 1, b = r >> 1 & 1, c = r & 1, x = (a & b) | (1 - c), y = ty + 22 + r * 34 * .78;
    if (r === row) { rr(g, tx - 8, y - 11, 118, 22, 6); g.fillStyle = 'rgba(62, 240, 176, .16)'; g.fill(); }
    txt(g, `${a} ${b} ${c} │ ${x}`, tx + 50, y, {size: 13, color: r === row ? C.mint : 'rgba(238, 242, 248, .55)'});
  }
}

/* ---------- packet switching ---------- */
const NODES = [[70, 190], [200, 100], [210, 280], [330, 180], [440, 90], [450, 290], [540, 190]];
const LINKS = [[0, 1], [0, 2], [1, 3], [2, 3], [1, 4], [3, 4], [3, 5], [2, 5], [4, 6], [5, 6]];
const ROUTES = [[0, 1, 4, 6], [0, 2, 5, 6], [0, 1, 3, 5, 6], [0, 2, 3, 4, 6]];
function packets(g, t) {
  const cycle = 9, tt = t % cycle;
  g.lineWidth = 2; g.strokeStyle = 'rgba(90, 216, 255, .22)';
  for (const [a, b] of LINKS) { g.beginPath(); g.moveTo(...NODES[a]); g.lineTo(...NODES[b]); g.stroke(); }
  NODES.forEach(([x, y], i) => {
    if (i === 0 || i === 6) { rr(g, x - 30, y - 24, 60, 48, 10); g.fillStyle = 'rgba(199, 146, 234, .16)'; g.fill(); g.strokeStyle = C.violet; g.stroke(); txt(g, i ? 'RECEIVE' : 'SEND', x, y + 38, {size: 10, color: C.violet, weight: 700}); txt(g, i ? '⇣' : '⇡', x, y, {size: 18, color: C.violet}); }
    else { g.beginPath(); g.arc(x, y, 14, 0, 6.3); g.fillStyle = 'rgba(90, 216, 255, .12)'; g.fill(); g.strokeStyle = C.cyan; g.stroke(); txt(g, 'R', x, y, {size: 11, color: C.cyan, weight: 700}); }
  });
  const order = [2, 0, 3, 1], arrived = [];
  ROUTES.forEach((route, k) => {
    const start = k * .55, speed = [1.25, 1, .8, .95][k], segs = route.length - 1;
    let p = (tt - start) * speed; if (p < 0) return;
    if (p >= segs) { arrived.push([k, start + segs / speed]); return; }
    const i = Math.floor(p), f = ease(p - i), [x1, y1] = NODES[route[i]], [x2, y2] = NODES[route[i + 1]];
    const x = x1 + (x2 - x1) * f, y = y1 + (y2 - y1) * f;
    glow(g, C.amber, 12); rr(g, x - 13, y - 10, 26, 20, 5); g.fillStyle = C.amber; g.fill(); g.shadowBlur = 0;
    txt(g, String(k + 1), x, y + 1, {size: 12, color: '#0b1020', weight: 800});
  });
  void order;
  arrived.sort((a, b) => a[1] - b[1]);
  const sorted = tt > 7.2;
  txt(g, sorted ? 'REASSEMBLED IN ORDER' : 'ARRIVAL ORDER', W / 2, 336, {size: 11, color: sorted ? C.mint : C.dim, weight: 700});
  const list = sorted ? arrived.map(a => a[0]).sort((a, b) => a - b) : arrived.map(a => a[0]);
  list.forEach((k, j) => { const x = W / 2 - 66 + j * 44; rr(g, x - 16, 350, 32, 24, 6); g.fillStyle = sorted ? 'rgba(62, 240, 176, .2)' : 'rgba(255, 203, 107, .18)'; g.fill(); g.strokeStyle = sorted ? C.mint : C.amber; g.stroke(); txt(g, String(k + 1), x, 362, {size: 13, color: sorted ? C.mint : C.amber, weight: 700}); });
  txt(g, 'Message: "HELLO WORLD" → 4 packets, each with a header (sender, receiver, packet number)', W / 2, 28, {size: 11, color: C.dim});
}

/* ---------- bubble sort ---------- */
let sortState = null;
function newSort() { const a = Array.from({length: 10}, () => 10 + Math.floor(Math.random() * 90)); return {a, i: 0, end: a.length - 1, swapped: false, pass: 1, comps: 0, swaps: 0, done: false, hold: 0, lastStep: -1, act: null}; }
function sortStep(s) {
  if (s.done) { if (++s.hold > 4) Object.assign(s, newSort()); return; }
  const {a} = s;
  if (s.i >= s.end) { if (!s.swapped) { s.done = true; s.act = null; return; } s.end--; s.i = 0; s.swapped = false; s.pass++; if (s.end <= 0) { s.done = true; return; } }
  s.comps++;
  const sw = a[s.i] > a[s.i + 1];
  if (sw) { [a[s.i], a[s.i + 1]] = [a[s.i + 1], a[s.i]]; s.swapped = true; s.swaps++; }
  s.act = {i: s.i, sw}; s.i++;
}
function sort(g, t) {
  sortState ||= newSort();
  const s = sortState, k = Math.floor(t / .55);
  if (k !== s.lastStep) { if (s.lastStep >= 0) sortStep(s); s.lastStep = k; }
  const bw = 40, gap = 10, x0 = (W - (bw + gap) * 10 + gap) / 2, base = 300;
  s.a.forEach((v, i) => {
    const sortedZone = s.done || i > s.end, act = s.act && (i === s.act.i || i === s.act.i + 1);
    const h = v * 2.2, x = x0 + i * (bw + gap);
    rr(g, x, base - h, bw, h, 6);
    g.fillStyle = sortedZone ? 'rgba(62, 240, 176, .55)' : act ? (s.act.sw ? 'rgba(255, 203, 107, .85)' : 'rgba(90, 216, 255, .7)') : 'rgba(238, 242, 248, .16)'; g.fill();
    txt(g, String(v), x + bw / 2, base + 16, {size: 12, color: act ? C.ink : C.dim});
  });
  const label = s.done ? 'No swaps in the last pass: sorted' : s.act ? (s.act.sw ? `Swap: ${s.a[s.act.i]} < ${s.a[s.act.i + 1]} now` : `Compare: ${s.a[s.act.i]} ≤ ${s.a[s.act.i + 1]}, no swap`) : 'Start';
  txt(g, label, W / 2, 40, {size: 15, color: s.done ? C.mint : s.act?.sw ? C.amber : C.cyan, weight: 700});
  txt(g, `Pass ${s.pass}   ·   Comparisons ${s.comps}   ·   Swaps ${s.swaps}`, W / 2, 350, {size: 12, color: C.dim});
}

/* ---------- fetch–decode–execute ---------- */
const PROG = [['LDA 5', 'Load the value at address 5 into the ACC'], ['ADD 6', 'Add the value at address 6 to the ACC'], ['STO 7', 'Store the ACC in address 7']];
const STEPS = ['PC → MAR', 'Address sent on the address bus', 'Instruction comes back on the data bus → MDR', 'MDR → CIR', 'PC = PC + 1', 'Control unit decodes the instruction', 'ALU executes it'];
function fde(g, t) {
  const per = 1.1, total = STEPS.length * PROG.length, k = Math.floor(t / per) % total, f = ease(Math.min(1, (t / per) % 1 * 1.6));
  const ins = Math.floor(k / STEPS.length), st = k % STEPS.length;
  const mem = ['LDA 5', 'ADD 6', 'STO 7', '', '', '12', '30', ins === 2 && st === 6 ? String(Math.round(42)) : (ins === 2 && st < 6) || ins < 2 ? '' : '42'];
  // CPU box
  rr(g, 24, 40, 330, 300, 16); g.fillStyle = 'rgba(199, 146, 234, .06)'; g.fill(); g.strokeStyle = 'rgba(199, 146, 234, .5)'; g.lineWidth = 1.5; g.stroke();
  txt(g, 'CPU', 52, 60, {size: 11, color: C.violet, weight: 700});
  const acc = ins === 0 && st < 6 ? 0 : ins === 0 ? 12 : ins === 1 && st < 6 ? 12 : 42;
  const pc = ins + (st >= 4 ? 1 : 0);
  const regs = [['PC', String(pc), 60, 90], ['MAR', st >= 0 ? String(ins) : '', 60, 150], ['MDR', st >= 2 ? PROG[ins][0] : '', 60, 210], ['CIR', st >= 3 ? PROG[ins][0] : '', 200, 90], ['ACC', String(acc), 200, 210]];
  const hot = {0: ['PC', 'MAR'], 1: ['MAR'], 2: ['MDR'], 3: ['MDR', 'CIR'], 4: ['PC'], 5: ['CIR'], 6: ['ACC']}[st];
  for (const [name, val, x, y] of regs) {
    const h = hot.includes(name);
    rr(g, x, y, 120, 42, 8); g.fillStyle = h ? 'rgba(62, 240, 176, .16)' : 'rgba(238, 242, 248, .05)'; g.fill(); g.strokeStyle = h ? C.mint : 'rgba(238, 242, 248, .3)'; g.stroke();
    txt(g, name, x + 10, y + 21, {size: 11, color: h ? C.mint : C.dim, weight: 700, align: 'left'});
    txt(g, val, x + 110, y + 21, {size: 14, color: C.ink, weight: 700, align: 'right'});
  }
  rr(g, 200, 150, 120, 42, 8); g.fillStyle = st >= 5 ? 'rgba(90, 216, 255, .14)' : 'rgba(238, 242, 248, .04)'; g.fill(); g.strokeStyle = st >= 5 ? C.cyan : 'rgba(238, 242, 248, .25)'; g.stroke();
  txt(g, st === 6 ? 'ALU' : 'CU', 260, 171, {size: 13, color: st >= 5 ? C.cyan : C.dim, weight: 700});
  txt(g, PROG[ins][1], 190, 296, {size: 11, color: st >= 5 ? C.cyan : 'rgba(238, 242, 248, .4)'});
  // memory
  txt(g, 'MEMORY', 498, 36, {size: 11, color: C.dim, weight: 700});
  mem.forEach((v, a) => {
    const y = 48 + a * 36, h = (st === 1 || st === 2) && a === ins || (ins === 0 && st === 6 && a === 5) || (ins === 1 && st === 6 && a === 6) || (ins === 2 && st === 6 && a === 7);
    rr(g, 440, y, 120, 30, 6); g.fillStyle = h ? 'rgba(255, 203, 107, .2)' : 'rgba(238, 242, 248, .05)'; g.fill(); g.strokeStyle = h ? C.amber : 'rgba(238, 242, 248, .22)'; g.stroke();
    txt(g, String(a), 452, y + 15, {size: 11, color: C.dim, align: 'left'}); txt(g, v, 548, y + 15, {size: 12, color: C.ink, align: 'right'});
  });
  // buses
  const bus = (y, color, label) => { g.strokeStyle = color; g.lineWidth = 2; g.setLineDash([6, 5]); g.beginPath(); g.moveTo(354, y); g.lineTo(440, y); g.stroke(); g.setLineDash([]); txt(g, label, 397, y - 12, {size: 9, color, weight: 700}); };
  bus(170, 'rgba(90, 216, 255, .6)', 'ADDRESS'); bus(232, 'rgba(255, 203, 107, .6)', 'DATA');
  if (st === 1) { glow(g, C.cyan, 12); g.fillStyle = C.cyan; g.beginPath(); g.arc(180 + 260 * f, 170, 6, 0, 6.3); g.fill(); g.shadowBlur = 0; }
  if (st === 2) { glow(g, C.amber, 12); g.fillStyle = C.amber; g.beginPath(); g.arc(440 - 260 * f, 232, 6, 0, 6.3); g.fill(); g.shadowBlur = 0; }
  txt(g, `${['FETCH', 'FETCH', 'FETCH', 'FETCH', 'FETCH', 'DECODE', 'EXECUTE'][st]} · ${STEPS[st]}`, W / 2, 362, {size: 13, color: st < 5 ? C.amber : st === 5 ? C.cyan : C.mint, weight: 700});
}

const DRAW = {binary, logic, packets, sort, fde};

/* ---------- mounting ---------- */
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
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, w, h);
  g.setTransform(s, 0, 0, s, (w - W * s) / 2, (h - H * s) / 2);
  DRAW[id](g, sec - t0);
}
const kick = () => { if (!raf && active?.on && !RM.matches) raf = requestAnimationFrame(frame); };
document.addEventListener('visibilitychange', kick);

export function mountScene(host, id) {
  const canvas = host.querySelector('canvas');
  if (!canvas) return;
  io?.disconnect(); ro?.disconnect();
  if (id === 'sort') sortState = null;
  active = {canvas, g: canvas.getContext('2d'), id: DRAW[id] ? id : 'binary', t0: performance.now() / 1000, on: true};
  if (RM.matches) { paint(active.t0 + (id === 'sort' ? 0 : 2.6)); return; }
  io = new IntersectionObserver(es => { for (const e of es) active.on = e.isIntersecting; kick(); });
  io.observe(host);
  ro = new ResizeObserver(() => paint(performance.now() / 1000)); ro.observe(canvas);
  paint(performance.now() / 1000); kick();
}
export function unmountScene() { io?.disconnect(); ro?.disconnect(); active = null; }
