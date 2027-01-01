// Life and the Brain, topic 2: Size and pattern. One lesson for the whole topic (format: beyond/FORMAT.md section 7).
// Colours: areas and strength blue, weight and volume rose, birds and cars gold, living squares lime, what is asked or pointed at ink.
(function () {
  const PI = Math.PI, f1 = v => v.toFixed(1), f2 = v => v.toFixed(2), sg = v => (v < 0 ? '-' : '+') + Math.abs(v).toFixed(1);
  const up = (a, d) => `((abs((t-${a})/${d})-abs((t-${a})/${d}-1)+1)/2)`;                     // 0 to 1 between a and a + d seconds
  const saw = (T, p) => `((t+${p || 0})/${T}-floor((t+${p || 0})/${T}))`;
  const rnd = i => { const v = Math.sin(i * 127.1 + 3.7) * 43758.5453; return v - Math.floor(v); };
  const say = (x, y, s, o) => Object.assign({ t: 'text', x, y, s, px: 20 }, o), mid = (x, y, s, o) => say(x, y, s, Object.assign({ al: 'c' }, o));
  const seg = (x1, y1, x2, y2, col, o) => Object.assign({ t: 'line', x1, y1, x2, y2, col, w: 2.6 }, o), arr = (x1, y1, x2, y2, col, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col, w: 3.2 }, o);
  const dot = (x, y, r, col, o) => Object.assign({ t: 'circle', x, y, r, fill: col, col, w: 1 }, o), ring = (x, y, r, col, o) => Object.assign({ t: 'circle', x, y, r, col, w: 2.4 }, o);
  const rect = (x, y, w, h, col, o) => Object.assign({ t: 'rect', x, y, w, h, col }, o), art = (x, y, paths, o) => Object.assign({ t: 'art', x, y, paths }, o), NONE = 'rgba(0,0,0,0)';

  /* ---------- shapes (filled outlines, so they stay right at any size) ---------- */
  const limb = (pts, w) => { let d = ''; for (let i = 1; i < pts.length; i++) { const [a, b] = pts[i - 1], [c, e] = pts[i], L = Math.hypot(c - a, e - b), nx = -(e - b) / L * w / 2, ny = (c - a) / L * w / 2; d += `M${f1(a + nx)} ${f1(b + ny)}L${f1(c + nx)} ${f1(e + ny)}L${f1(c - nx)} ${f1(e - ny)}L${f1(a - nx)} ${f1(b - ny)}Z`; } return d; };
  const egg = (x, y, a, b) => `M${x - a} ${y}A${a} ${b} 0 1 0 ${x + a} ${y}A${a} ${b} 0 1 0 ${x - a} ${y}Z`;
  const antBody = egg(-92, 0, 62, 36) + egg(-8, -6, 30, 20) + egg(62, -12, 34, 28) + limb([[80, -30], [105, -62], [140, -58]], 5) + limb([[88, -26], [122, -44], [152, -32]], 5) + limb([[90, 0], [112, 10], [104, 18]], 5);
  const antLegs = limb([[-22, 6], [-62, -34], [-88, 95]], 7) + limb([[-8, 8], [-24, -22], [-26, 95]], 7) + limb([[8, 6], [44, -34], [60, 95]], 7) + limb([[-16, 6], [-44, -24], [-58, 95]], 5) + limb([[-2, 8], [10, -20], [16, 95]], 5) + limb([[12, 4], [60, -24], [92, 95]], 5);
  const antBroken = limb([[-22, 40], [-70, 30], [-118, 95]], 7) + limb([[-60, 88], [-100, 72]], 7) + limb([[8, 40], [60, 26], [74, 60]], 7) + limb([[70, 92], [122, 84]], 7) + limb([[-10, 50], [-34, 66]], 7) + limb([[10, 90], [40, 74]], 7) + limb([[104, 90], [148, 92]], 5);
  const ant = (x, y, o, broken) => art(x, y, [{ d: antLegs, fill: 'gold' }, { d: antBody, fill: 'rose' }].map(p => Object.assign({ col: NONE }, p)).slice(broken ? 1 : 0), Object.assign({ dur: 0.1 }, o));
  // a person, 180 units high, feet at 0
  const man = egg(0, -162, 15, 18) + 'M-20 -138L20 -138L17 -78L-17 -78Z' + limb([[-20, -134], [-32, -82]], 10) + limb([[20, -134], [32, -82]], 10) + limb([[-9, -80], [-11, 0]], 14) + limb([[9, -80], [11, 0]], 14);
  // a cat from the side, 100 units high at the shoulder, feet at 0; legs w wide
  const cat = w => egg(0, -74, 66, 25) + egg(72, -98, 24, 21) + 'M54 -112L56 -136L72 -118Z M78 -118L92 -134L92 -108Z' + limb([[-58, -84], [-92, -104], [-96, -140]], 9) + [-50, -34, 34, 50].map(x => limb([[x, -70], [x, 0]], w)).join('');
  // a gorilla from the front, 200 units high, feet at 0
  const APE = egg(0, -172, 24, 28) + egg(0, -110, 52, 48) + limb([[-44, -138], [-78, -76], [-70, -14]], 24) + limb([[44, -138], [78, -76], [70, -14]], 24) + limb([[-24, -74], [-30, 0]], 30) + limb([[24, -74], [30, 0]], 30);
  // a cube of n by n by n small ones, drawn from above: its own little cubes fly in and lock together
  const face = (pts) => 'M' + pts.map(p => p.map(f1).join(' ')).join('L') + 'Z';
  const cubePaths = s => { const a = .866 * s, b = .5 * s; return [{ d: face([[0, -s], [a, -s - b], [0, -2 * s], [-a, -s - b]].map(([x, y]) => [x, y + b * 2])), fill: '#77aede', col: '#0b1d17', w: 1.4 }, { d: face([[0, b * 2 - s], [a, b - s], [a, b], [0, b * 2]]), fill: '#b67e6b', col: '#0b1d17', w: 1.4 }, { d: face([[0, b * 2 - s], [-a, b - s], [-a, b], [0, b * 2]]), fill: '#dc9580', col: '#0b1d17', w: 1.4 }]; };
  const cubes = (x, y, s, n, o, gap) => { const L = []; for (let k = 0; k < n; k++) for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const m = (n - 1) / 2, px = (i - j) * .866 * s, py = (i + j) * .5 * s - k * s, sc = gap ? `${gap}` : `3*exp(-1.6*t)`, dx = ((i - m) - (j - m)) * .866 * s, dy = ((i - m) + (j - m)) * .5 * s - (k - m) * s; L.push(art(n > 1 ? `${f1(x + px)}+${f1(dx)}*${sc}` : x, n > 1 ? `${f1(y + py)}+${f1(dy)}*${sc}` : y, cubePaths(s), Object.assign({ dur: 0.4 }, o))); } return L; };
  const grid = (x, y, n, s, r) => { let d = ''; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) d += egg(x + (i + .5) * s, y + (j + .5) * s, r, r); return d; };
  // Galileo's bone: the shaft and the four knobs, its half width a function of the time
  const bone = (cx, top, len, W, col, o) => [-1, -.5, 0, .5, 1].map(k => seg(`${cx}+${k}*${W}*0.72`, top, `${cx}+${k}*${W}*0.72`, top + len, col, Object.assign({ w: 15 }, o))).concat([top, top + len].flatMap(y => [-1, 1].map(k => ({ t: 'circle', x: `${cx}+${k}*${W}*0.85`, y, r: `4+${W}*0.95`, col, fill: col, w: 1, ...o }))));

  /* ---------- small worlds worked out once, then written as sums of waves in t ---------- */
  const fit = (P, T, n) => { const N = P.length - 1, a = P[0], b = (P[N] - P[0]) / T, o = []; for (let k = 1; k <= n; k++) { let s = 0; for (let i = 1; i < N; i++) s += (P[i] - a - b * i / N * T) * Math.sin(k * PI * i / N); s *= 2 / N; if (Math.abs(s) > .06) o.push(`${s < 0 ? '-' : '+'}${Math.abs(s).toFixed(1)}*sin(${(k * PI / T).toFixed(4)}*t)`); } return f1(a) + (b < 0 ? '-' : '+') + Math.abs(b).toFixed(3) + '*t' + o.join(''); };
  const later = (e, d) => e.replace(/\bt\b/g, `(t+${d})`);
  // birds: keep apart, fly as the seven nearest fly, stay close; the edge of the board turns them back
  function flock(q) {
    const N = q.n, T = 34, dt = .05, B = []; for (let i = 0; i < N; i++) { const a = rnd(i + q.seed) * 6.28; B.push([q.cx + (rnd(i + q.seed + 50) - .5) * q.w * .6, q.cy + (rnd(i + q.seed + 90) - .5) * q.h * .6, Math.cos(a), Math.sin(a)]); }
    const X = B.map(() => []), Y = B.map(() => []), near = [];
    for (let s = -60; s <= T / dt; s++) {
      if (s >= 0) B.forEach((b, i) => { X[i].push(b[0]); Y[i].push(b[1]); }); const H = q.hawk && q.hawk(s * dt);
      const D = B.map((b, i) => { const L = B.map((c, j) => [Math.hypot(c[0] - b[0], c[1] - b[1]), j]).filter(z => z[1] !== i).sort((u, v) => u[0] - v[0]).slice(0, 7); if (s === 0) near[i] = L.map(z => z[1]); let ax = 0, ay = 0, mx = 0, my = 0; L.forEach(([d, j]) => { const c = B[j]; if (d < q.gap) { ax -= (c[0] - b[0]) / (d + 1) * 2.2 * (1 - d / q.gap); ay -= (c[1] - b[1]) / (d + 1) * 2.2 * (1 - d / q.gap); } ax += c[2] * q.same / 7; ay += c[3] * q.same / 7; mx += c[0] / 7; my += c[1] / 7; }); const md = Math.hypot(mx - b[0], my - b[1]) + 1; ax += (mx - b[0]) / md * q.close * Math.min(1, md / 60); ay += (my - b[1]) / md * q.close * Math.min(1, md / 60);
        const ex = (b[0] - q.cx) / (q.w / 2), ey = (b[1] - q.cy) / (q.h / 2), e = Math.hypot(ex, ey); if (e > .6) { ax -= ex / e * (e - .6) * 5; ay -= ey / e * (e - .6) * 5; } if (H) { const hx = b[0] - H[0], hy = b[1] - H[1], d = Math.hypot(hx, hy); if (d < 150) { ax += hx / d * 6 * (1 - d / 150); ay += hy / d * 6 * (1 - d / 150); } } return [ax, ay]; });
      B.forEach((b, i) => { b[2] += D[i][0] * dt * 2.2; b[3] += D[i][1] * dt * 2.2; const v = Math.hypot(b[2], b[3]); b[2] /= v; b[3] /= v; b[0] += b[2] * q.v * dt; b[1] += b[3] * q.v * dt; });
    }
    return B.map((b, i) => ({ x: fit(X[i], T, q.terms || 26), y: fit(Y[i], T, q.terms || 26), near: near[i] }));
  }
  const birds = (F, o, one) => F.map((b, i) => arr(b.x, b.y, later(b.x, .3), later(b.y, .3), i === one ? 'ink' : 'gold2', Object.assign({ w: i === one ? 4 : 2.6, hs: 11, dur: 0.3 }, o)));
  const F1 = flock({ n: 32, seed: 7, cx: 480, cy: 318, w: 840, h: 390, v: 100, gap: 62, same: 1.7, close: 1.1 });
  const FA = flock({ n: 20, seed: 3, cx: 250, cy: 300, w: 380, h: 330, v: 85, gap: 44, same: 0, close: 1.9 });
  const FB = flock({ n: 20, seed: 11, cx: 710, cy: 300, w: 380, h: 330, v: 85, gap: 46, same: 2, close: 1.1 });
  const HW = t => [480 + 330 * Math.cos(.55 * t + 1), 315 + 110 * Math.sin(1.1 * t + 2)], FC = flock({ n: 36, seed: 19, cx: 480, cy: 315, w: 840, h: 390, v: 105, gap: 56, same: 1.7, close: 1.2, hawk: HW });
  // cars on a round road, each going by the gap in front of it (the jam grows out of one small slip)
  const jam = (() => {
    const N = 22, T = 34, sp = 1.5, dt = .02, x = Array.from({ length: N }, (_, i) => i), V = h => Math.tanh((h - 1) / .25) + 1, v = x.map(() => 1), C = x.map(() => []), J = []; x.forEach((p, i) => { x[i] += .5 * Math.sin(2 * PI * i / N); }); let last = null;
    for (let s = 0; s <= (14 + T * sp) / dt; s++) { const t = s * dt - 14, a = x.map((p, i) => 2.5 * (V(x[(i + 1) % N] - p + (i === N - 1 ? N : 0)) - v[i])); for (let i = 0; i < N; i++) { x[i] += v[i] * dt; v[i] = Math.max(0, v[i] + a[i] * dt); } if (t >= 0 && s % 5 === 0) { let sx = 0, sy = 0; x.forEach((p, i) => { const m = Math.max(0, 1 - v[i]), th = p / N * 2 * PI; sx += m * Math.cos(th); sy += m * Math.sin(th); C[i].push(th * 100); }); let j = Math.atan2(sy, sx); if (last != null) while (j - last > PI) j -= 2 * PI; if (last != null) while (j - last < -PI) j += 2 * PI; last = j; J.push(j * 100); } }
    const ex = p => `(${fit(p, T, 34)})/100`; return { cars: C.map(ex), at: ex(J) };
  })();
  // the Game of Life
  const K = (x, y) => x + 500 + (y + 500) * 1000, step = S => { const n = new Map(); S.forEach(k => [-1001, -1000, -999, -1, 1, 999, 1000, 1001].forEach(d => n.set(k + d, (n.get(k + d) || 0) + 1))); const o = new Set(); n.forEach((c, k) => { if (c === 3 || (c === 2 && S.has(k))) o.add(k); }); return o; };
  const life = (start, n, skip) => { let S = new Set(start.map(p => K(...p))); const G = []; for (let g = 0; g < n + (skip || 0); g++) { if (g >= (skip || 0)) G.push(S); S = step(S); } return G; };
  // every square that is ever alive becomes a counter whose size is 0 or full, step by step; loop: the whole thing repeats
  const board = (G, x0, y0, c, tick, o, q) => { const all = new Set(); G.forEach(S => S.forEach(k => all.add(k))); const out = [], T = loopT => `(${loopT}*${saw(loopT)})`, n = G.length; all.forEach(k => { const x = k % 1000 - 500, y = Math.floor(k / 1000) - 500; if (q && q.in && !q.in(x, y)) return; const on = []; let s = null; for (let g = 0; g <= n; g++) { const a = g < n && G[g].has(k); if (a && s == null) s = g; if (!a && s != null) { on.push([s, g]); s = null; } } const r = (q && q.r) || c * .38, tt = q && q.loop ? T(f2(n * tick)) : 't', full = on.length === 1 && on[0][0] === 0 && on[0][1] === n, e = full ? r : on.map(([a, b]) => (a === 0 ? '1' : up(f2(a * tick), '0.08').replace(/\bt\b/g, tt)) + (b === n ? '' : '-' + up(f2(b * tick), '0.08').replace(/\bt\b/g, tt))).join('+'); out.push({ t: 'circle', x: x0 + (x + .5) * c, y: y0 + (y + .5) * c, r: full ? r : `${f1(r)}*(${e})+0.01`, col: NONE, fill: 'lime', w: 0.1, dur: 0.05, ...o }); }); return out; };
  const paper = (x, y, nx, ny, c, o) => { let d = ''; for (let i = 0; i <= nx; i++) d += `M${x + i * c} ${y}V${y + ny * c}`; for (let j = 0; j <= ny; j++) d += `M${x} ${y + j * c}H${x + nx * c}`; return art(0, 0, [{ d, col: 'rgba(228,238,178,.2)', w: 1.1, len: 6000 }], Object.assign({ dur: 0.8 }, o)); };
  const WALK = [[1, 0], [2, 1], [0, 2], [1, 2], [2, 2]], FIVE = [[1, 0], [2, 0], [0, 1], [1, 1], [1, 2]];
  const GUN = [[24, 0], [22, 1], [24, 1], [12, 2], [13, 2], [20, 2], [21, 2], [34, 2], [35, 2], [11, 3], [15, 3], [20, 3], [21, 3], [34, 3], [35, 3], [0, 4], [1, 4], [10, 4], [16, 4], [20, 4], [21, 4], [0, 5], [1, 5], [10, 5], [14, 5], [16, 5], [17, 5], [22, 5], [24, 5], [10, 6], [16, 6], [24, 6], [11, 7], [15, 7], [12, 8], [13, 8]];
  // living squares after the five cells, every 12th step (worked out with the same rules on an endless board)
  const POP = [5, 13, 46, 34, 45, 79, 65, 84, 95, 152, 148, 174, 188, 188, 181, 152, 146, 115, 109, 113, 126, 153, 154, 160, 149, 168, 169, 154, 173, 145, 142, 171, 174, 190, 185, 175, 159, 151, 136, 179, 196, 162, 163, 178, 200, 256, 236, 219, 189, 218, 213, 189, 170, 183, 172, 130, 167, 181, 199, 212, 215, 257, 215, 187, 204, 218, 271, 281, 304, 290, 228, 243, 214, 249, 224, 204, 230, 267, 232, 265, 208, 200, 206, 184, 162, 157, 155, 148, 138, 138, 140, 127, 116, 116, 116, 116];
  // four small boards for the four rules
  const mini = (x, y, on, me, o) => ({ t: 'cells', x, y, cell: 30, rows: [0, 1, 2].map(() => ['', '', '']), cols: [0, 1, 2].map(r => [0, 1, 2].map(c => on.includes(r * 3 + c) ? (r === 1 && c === 1 ? 'gold' : 'lime') : r === 1 && c === 1 && !me ? 'rgba(232,189,98,.16)' : null)), dur: 0.7, ...o });
  // walkers meeting: a steady stream, and a message across it
  const BITS = [1, 0, 1, 1, 0], GT = 9, gate = BITS.flatMap((b, i) => { const u = `(${GT}*${saw(GT, f2(GT - i * 1.8))})`, hit = up('0', '1').replace('t-0', `${u}-3.6`).replace('t-0', `${u}-3.6`), die = b ? `9.5*(1-((abs((${u}-3.3)/0.25)-abs((${u}-3.3)/0.25-1)+1)/2))+0.01` : `9.5*(1-((abs((${u}-7.3)/0.3)-abs((${u}-7.3)/0.3-1)+1)/2))+0.01`; return [{ t: 'circle', x: `110+100*${u}`, y: 330, r: die, col: NONE, fill: 'lime', w: 0.1, at: 1, dur: 0.1 }].concat(b ? [{ t: 'circle', x: 460, y: `135+56*${u}`, r: die, col: NONE, fill: 'rose', w: 0.1, at: 2, dur: 0.1 }] : []); });

  BVL.add('br-t2', {
    title: 'Size and pattern', challenge: true,
    intro: 'Why an ant as long as a bus would break its own legs, how thousands of starlings turn with nobody in charge, and how four rules on squared paper add up to a computer.',
    chapters: [
      { t: 'The ant and the bus', sub: 'The same ant, only bigger', s: [
        { k: 'draw', h: 'Two thousand times longer',
          n: "Here's an ant, six millimetres long. And here's a bus, twelve metres long. Films love to make the one as long as the other. Two thousand times longer, wider and higher. Same ant, same shape. And all six legs break. It only tried to stand. So why can the small one run, when the big one can't even stand?",
          items: [
            seg(90, 505, 870, 505, 'dim', { at: 0 }), ant(480, 501.2, { s: 0.04, at: 0, until: 2 }), say(510, 480, 'ant: 6 mm', { col: 'rose', at: 0, until: 2 }),
            rect(225, 116, 510, 96, 'blue', { fill: 'rgba(140,200,255,.14)', at: 1 }), ...[0, 1, 2, 3, 4, 5, 6].map(i => rect(240 + i * 70, 130, 56, 38, 'blue', { lw: 1.6, at: 1 })), ...[310, 650].map(x => ring(x, 214, 18, 'blue', { fill: '#12261f', at: 1 })), say(754, 166, 'bus: 12 m', { col: 'blue', at: 1 }),
            ant(480, `505-95*(0.04+1.66*${up(0.3, 4)})`, { s: `0.04+1.66*${up(0.3, 4)}`, at: 2, until: 4.9 }),
            art(480, 505, [{ d: antBroken.replace(/M/g, 'M'), fill: 'gold', col: NONE }], { s: 1.7, at: 4.9, dur: 0.1, y: 505 - 95 * 1.7 }), ant(480, `343+46*${up(0, 0.35)}*${up(0, 0.35)}`, { s: 1.7, at: 4.9 }, true),
            mid(850, 380, '$\\times\\,2000$', { px: 30, at: 2.5 }) ] },
        { k: 'pts', h: 'By the end you can', at: [1, 2, 3, 3.5], p: ['Say what gives way when anything grows', 'Say why a mouse survives a fall, and why it never stops eating', 'Make a flock out of three rules', 'Play a whole world with four'],
          n: "More of the same isn't the same. First we make one thing bigger, and see what breaks. Then, what small things get for free. Then many small things get a few rules, and something appears that nobody put there." },
      ] },

      { t: 'Square and cube', sub: 'Two ways of growing', s: [
        { k: 'draw', h: 'Count the small cubes',
          n: "Start with one cube. Now make it twice as long. In all three directions, mind. How many small ones does that take? Eight. Three times as long takes twenty seven. But look at the top. One square, then four, then nine. So what's inside outruns any face.",
          items: [
            ...cubes(180, 348, 44, 1, { at: 0 }), ...cubes(430, 304, 44, 2, { at: 1 }), ...cubes(740, 260, 44, 3, { at: 4 }),
            say(60, 420, 'length', { at: 1, px: 19 }), mid(180, 420, '1', { px: 24, at: 1 }), mid(430, 420, '2', { px: 24, at: 1 }), mid(740, 420, '3', { px: 24, at: 4 }),
            say(60, 458, 'cubes', { col: 'rose', at: 3.5, px: 19 }), mid(180, 458, '1', { col: 'rose', px: 24, at: 3.5 }), mid(430, 458, '$2\\times2\\times2=8$', { col: 'rose', px: 24, at: 3.5 }), mid(740, 458, '$3\\times3\\times3=27$', { col: 'rose', px: 24, at: 4.3 }),
            say(60, 496, 'top', { col: 'blue', at: 6, px: 19 }), mid(180, 496, '1', { col: 'blue', px: 24, at: 6 }), mid(430, 496, '$2\\times2=4$', { col: 'blue', px: 24, at: 6.4 }), mid(740, 496, '$3\\times3=9$', { col: 'blue', px: 24, at: 6.7 }) ] },
        { k: 'draw', h: 'Why a leg cares',
          n: "A leg snaps across, like a carrot. So its strength is in the cut face, and that's an area. Think of a bundle of threads. This animal weighs one block and has sixteen threads in its leg. Now double it. The leg is twice as wide each way, so sixty four threads, four times as many. But on top sit eight blocks. Every thread carries double. Ten times the length, ten times the load. That's the square cube law.",
          items: [
            ...cubes(190, 190, 42, 1, { at: 2.4 }), arr(190, 236, 190, 306, 'rose', { at: 2.4 }), rect(150, 320, 80, 80, 'blue', { at: 1 }), art(0, 0, [{ d: grid(150, 320, 4, 20, 6), fill: 'blue', col: NONE }], { at: 2 }),
            mid(190, 440, '1 block', { col: 'rose', at: 3 }), mid(190, 472, '16 threads', { col: 'blue', at: 3 }),
            rect(400, 250, 160, 160, 'blue', { at: 5 }), art(0, 0, [{ d: grid(400, 250, 8, 20, 6), fill: 'blue', col: NONE }], { at: 5 }), ...cubes(480, 180, 32, 2, { at: 6 }), mid(480, 440, '8 blocks', { col: 'rose', at: 6 }), mid(480, 472, '64 threads', { col: 'blue', at: 5.5 }),
            say(650, 180, 'load on one thread', { at: 7, px: 20 }), { t: 'chart', x: 650, y: 220, w: 250, h: 190, vals: [1, 2, 10], labels: ['as it was', 'double', '10 times'], cols: ['gold', 'gold', 'rose'], max: 11, at: 7, dur: 2.6, px: 17 }, mid(775, 490, 'the square-cube law', { px: 22, col: 'gold', at: 8.9 }) ] },
        { k: 'calc', h: 'A cat as high as a table', q: 'A cat 25 cm high weighs 4 kg. A film makes it 1 m high, same shape. What does it weigh? What must each cm² of leg carry? How thick must the legs be to be as safe as before?', qn: 'A cat stands twenty five centimetres high and weighs four kilograms. A film makes it one metre high, same shape. What does it weigh? How much more does each square centimetre of leg carry? And how thick must the legs be, to feel like a cat again?',
          fig: [seg(570, 440, 930, 440, 'dim'), art(615, 440, [{ d: cat(9), fill: 'gold', col: NONE }], { s: 0.42 }), mid(615, 470, '25 cm, 4 kg', { px: 18 }), art(795, 440, [{ d: cat(9), fill: 'rose', col: NONE }], { s: 1.15, step: 0, dur: 0.2, until: undefined }), mid(795, 470, '1 m', { px: 18, step: 0 }), art(795, 440, [{ d: [-50, -34, 34, 50].map(x => limb([[x, -62], [x, 0]], 18)).join(''), fill: 'blue', col: NONE }], { s: 1.15, step: 3 }), mid(795, 250, 'legs twice as thick again', { px: 18, col: 'blue', step: 3 })],
          steps: [
            { s: '$s=100\\div25=4$', why: 'how many times as long', n: 'First the factor. A hundred over twenty five: every length is four times as long.' },
            { s: 'weight: $4\\times4\\times4=64$ times, so $64\\times4=256\\,\\text{kg}$', why: 'weight goes with the volume', n: 'Weight takes three fours: sixty four times. That\'s two hundred and fifty six kilograms, heavier than most lions.' },
            { s: 'leg area: $4\\times4=16$ times, so each cm² carries $64\\div16=4$ times as much', why: 'strength goes with the area', n: 'The cut face of each leg takes only two fours: sixteen times. So each square centimetre carries four times as much as before.' },
            { s: 'To be as safe: area $\\times\\,64$, so legs $8$ times as thick, not $4$', why: '$8\\times8=64$', n: "Here's the surprise. To be as safe as before, the legs need sixty four times the area. Eight eights are sixty four, so that's eight times as thick, not four. It can't keep the shape of a cat." } ] },
        { k: 'draw', h: 'Galileo\'s bone',
          n: "Galileo saw this almost four hundred years ago. Here's a bone. Here it is three times as long, same shape. It has nine times the area, and twenty seven times the weight on top. Not enough. So let it thicken, until the area is twenty seven times as well. That's more than five times the width. Now picture an elephant's legs, and then a deer's.",
          items: [
            ...bone(150, 300, 75, 6, 'ink', { at: 1, dur: 0.5 }), mid(150, 425, 'a bone', { px: 19, at: 1 }), ...bone(370, 180, 225, 18, 'ink', { at: 2, dur: 0.5 }), mid(370, 470, '3 times as long,', { px: 19, at: 2 }), mid(370, 498, '3 times as wide', { px: 19, at: 2 }), mid(370, 130, 'carries 3 times too much', { px: 18, col: 'rose', at: 3 }),
            ...bone(690, 180, 225, `(18+13.2*${up(0.6, 4)})`, 'gold2', { at: 5, dur: 0.5 }), mid(690, 470, '3 times as long,', { px: 19, at: 5 }), mid(690, 498, '5.2 times as wide', { px: 19, col: 'gold', at: 6 }), mid(690, 130, 'as safe as before', { px: 18, col: 'green', at: 6 }) ] },
        { k: 'tip', warn: true, h: 'Twice as tall, twice as heavy?', wrong: 'A giant twice as tall as you weighs twice as much.', strikeAt: 1, p: 'He is also twice as wide and twice as thick: $2\\times2\\times2=8$ times as heavy. An 80 kg man becomes a 640 kg giant.',
          n: "A giant twice as tall weighs twice as much. Nearly everyone says it, but he's twice as wide and twice as thick as well, so it's eight times. Eighty kilograms become six hundred and forty." },
        { k: 'q', q: 'Back to the ant as long as a bus: 6 mm becomes 12 m. How many times as much must each bit of its legs carry?', qn: 'Back to the ant as long as a bus. Six millimetres becomes twelve metres. How many times as much must each bit of its legs carry?',
          o: ['the same as before', '2 thousand times', '4 million times', '8 billion times'], c: 1, a: '2 thousand times',
          w: ['8 billion times the weight on 4 million times the leg area', '$8\\,000\\,000\\,000\\div4\\,000\\,000=2000$: just the factor itself', '"The same" forgets that weight outruns strength; the other two stop half way'],
          an: "Two thousand times. Eight billion times the weight, on four million times the area. The ant never had a chance." },
      ] },

      { t: 'What small things get for free', sub: 'The same law, read backwards', s: [
        { k: 'draw', h: 'Who falls how fast',
          n: "Now shrink something. Someone falling through air ends up at about fifty metres a second. Make them a hundred times smaller. The weight is a million times less. But the area that catches the air is only ten thousand times less. So the air wins sooner, and the small one falls ten times more slowly. That's why a mouse can fall down a mine shaft and walk away.",
          items: [
            seg(110, 505, 560, 505, 'dim', { at: 0 }), art(220, `170+330*${saw(1.1)}`, [{ d: man, fill: 'gold', col: NONE }], { s: 0.38, at: 1, dur: 0.2 }), mid(220, 126, '50 m/s', { col: 'gold', at: 1 }), art(460, `165+337*${saw(11)}`, [{ d: man, fill: 'lime', col: NONE }], { s: 0.11, at: 2, dur: 0.2 }), mid(460, 126, '5 m/s', { col: 'lime', at: 5 }),
            say(620, 190, '100 times smaller:', { at: 2, px: 22 }), say(620, 250, 'weight $\\div\\;1\\,000\\,000$', { col: 'rose', px: 22, at: 3 }), say(620, 300, 'area $\\div\\;10\\,000$', { col: 'blue', px: 22, at: 4 }), say(620, 370, 'the air has 100 times', { at: 5, px: 20 }), say(620, 400, 'the grip for its weight', { at: 5, px: 20 }), say(620, 470, '(small one drawn larger)', { at: 2, px: 17, col: 'dim' }) ] },
        { k: 'draw', h: 'Cutting makes skin',
          n: "Small things also have a lot of skin. Take a cube of potato, ten centimetres each way. Its skin is six hundred square centimetres. Halve it in all three directions. Every cut opens new surface, and now there's twice as much. In one centimetre cubes there's ten times as much. That's why small bits cook first.",
          items: [
            ...cubes(270, 296, 82, 2, { at: 1, dur: 0.3 }, `(0.19*${'(1-cos(0.9*t))'})`), mid(300, 492, 'the same potato all the time', { px: 18, col: 'dim', at: 4 }),
            say(560, 130, 'skin, in cm²', { px: 20, col: 'blue', at: 2 }), ...[[600, '1 piece', 2], [1200, '8 pieces', 4], [6000, '1000 pieces', 5]].map(([v, l, at], i) => ({ t: 'chart', x: 545 + i * 117, y: 170, w: 117, h: 260, vals: [v], labels: [l], cols: ['blue'], max: 6400, at, dur: 1.6, px: 17 })) ] },
        { k: 'draw', h: 'So a mouse is always hungry',
          n: "A mouse is one of those small bits. Heat pours out through all that skin. So it eats all day, and its heart beats ten times a second. An elephant's beats once in two seconds. And you? You're trillions of tiny cells, not one big one. Everything a cell eats has to come in through its skin.",
          items: [
            art(190, 300, [{ d: 'M0 -18C-12 -40 -46 -32 -42 -4C-38 20 -12 32 0 46C12 32 38 20 42 -4C46 -32 12 -40 0 -18Z', fill: 'rose', col: NONE }], { s: '0.6+0.1*sin(20*t)', at: 1, dur: 0.3 }), mid(190, 200, 'mouse', { px: 22, at: 0 }), mid(190, 385, '600 beats a minute', { px: 19, col: 'rose', at: 2 }), ...[0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i * PI / 4; return mid2(190, 300, a, i); }),
            art(490, 305, [{ d: 'M0 -18C-12 -40 -46 -32 -42 -4C-38 20 -12 32 0 46C12 32 38 20 42 -4C46 -32 12 -40 0 -18Z', fill: 'rose', col: NONE }], { s: '1.9+0.2*sin(3.1416*t)', at: 3, dur: 0.3 }), mid(490, 200, 'elephant', { px: 22, at: 3 }), mid(490, 425, '30 beats a minute', { px: 19, col: 'rose', at: 3 }),
            art(0, 0, [{ d: grid(700, 210, 9, 20, 7.5), fill: 'rgba(159,224,182,.75)', col: NONE }], { at: 5 }), mid(790, 180, 'you', { px: 22, at: 4 }), mid(790, 425, 'many small cells,', { px: 18, col: 'green', at: 5 }), mid(790, 452, 'lots of skin to eat through', { px: 18, col: 'green', at: 6 }), mid(340, 490, '(hearts not drawn to scale)', { px: 17, col: 'dim', at: 3 }) ] },
        { k: 'calc', h: 'A billion beats each', q: 'A mouse\'s heart beats 600 times a minute, an elephant\'s 30 times. Both get very roughly a billion beats in a life. How long do they live? (A year has about 526 000 minutes.)', qn: "A mouse's heart beats six hundred times a minute, an elephant's thirty times. Both get very roughly a billion beats. How long do they live? A year has about five hundred and twenty six thousand minutes.",
          fig: [mid(750, 160, 'one billion beats each', { px: 21, col: 'rose' }), rect(600, 220, 15, 40, 'lime', { fill: 'lime', step: 1 }), say(628, 240, 'mouse: 3 years', { px: 20, col: 'lime', step: 1 }), rect(600, 300, 300, 40, 'gold', { fill: 'gold', step: 2 }), mid(750, 370, 'elephant: 63 years', { px: 20, col: 'gold', step: 2 })],
          steps: [
            { s: 'mouse: $1\\,000\\,000\\,000\\div600\\approx1\\,670\\,000$ minutes', why: 'beats, divided by beats a minute', n: 'Beats over beats a minute gives minutes: about one million six hundred and seventy thousand.' },
            { s: '$1\\,670\\,000\\div526\\,000\\approx3$ years', why: 'minutes in a year', n: 'That is about three years.' },
            { s: 'elephant: 20 times slower, $20\\times3.17\\approx63$ years', why: '$600\\div30=20$', n: "The elephant's heart is twenty times slower, so the same beats last twenty times as long. About sixty three years. At seventy beats a minute you'd get only twenty seven. People do far better, so it's a rule of thumb and no more." } ] },
        { k: 'q', q: 'Why does a baby get cold faster than an adult in the same room?', qn: 'Why does a baby get cold faster than an adult in the same room?',
          o: ['a baby\'s blood is cooler', 'a baby has more skin than an adult', 'a baby has more skin for each kilogram', 'a baby weighs less, so it has less skin to keep warm'], c: 2, a: 'More skin for each kilogram',
          w: ['Heat is made by the whole body and lost through the skin', 'Half the length: a quarter of the skin, but an eighth of the body', 'It has less skin than you, so B is wrong. It is the share that counts'],
          an: "More skin for each kilogram. It has less skin than you, so B can't be right. But at half the length it has a quarter of the skin, and only an eighth of the body to make the heat. So put a hat on it." },
      ] },

      { t: 'Nobody in charge', sub: 'A flock out of three rules', s: [
        { k: 'draw', h: 'Seven neighbours',
          n: "Now take many small things. On a winter evening thousands of starlings turn in the sky like one animal. Who gives the signal? In Rome scientists filmed the flocks to find out. Nobody does. Follow the white bird. It goes by the six or seven nearest to it. It has no idea what the flock looks like.",
          items: [...F1[4].near.map(j => seg(F1[4].x, F1[4].y, `(${F1[4].x})+((${F1[j].x})-(${F1[4].x}))*${up(18, 1.5)}`, `(${F1[4].y})+((${F1[j].y})-(${F1[4].y}))*${up(18, 1.5)}`, 'blue', { w: 2, at: 0, dur: 0.5 })), ...birds(F1, { at: 0 }, 4), ring(F1[4].x, F1[4].y, `0.01+19*${up(16, 0.8)}`, 'ink', { at: 0, dur: 0.4 }) ] },
        { k: 'draw', h: 'Three rules',
          n: "In nineteen eighty six Craig Reynolds wanted birds in a computer film, without steering each one. So he gave them three rules. One: don't bump into anybody. Two: fly the same way as your neighbours. Three: stay close to them. There's nothing in there about flocks.",
          items: [
            ...[[60, '1  keep apart'], [350, '2  same way'], [640, '3  stay close']].flatMap(([x, s], i) => [rect(x, 150, 260, 250, 'dim', { at: 0, lw: 1.8 }), mid(x + 130, 440, s, { px: 23, col: ['rose', 'gold', 'lime'][i], at: 2 + i })]),
            arr('172-34*(1-cos(1.2*t))/2', 330, '172-50*(1-cos(1.2*t))/2', '268', 'gold2', { at: 2 }), arr('206+34*(1-cos(1.2*t))/2', 330, '206+50*(1-cos(1.2*t))/2', '268', 'gold2', { at: 2 }), arr(178, 225, 138, 225, 'rose', { at: 2, w: 2 }), arr(200, 225, 240, 225, 'rose', { at: 2, w: 2 }),
            ...[[410, 340, 1.1], [480, 320, -0.9], [550, 345, 1.6], [430, 240, -1.3], [520, 235, 0.7]].map(([x, y, a]) => { const th = `(1.1+${a}*(1+cos(0.9*t))/2)`; return arr(`${x}-26*cos${th}`, `${y}+26*sin${th}`, `${x}+26*cos${th}`, `${y}-26*sin${th}`, 'gold2', { at: 3 }); }),
            ...[0, 1, 2, 3, 4, 5].map(i => { const a = i * PI / 3 + .3, R = '(52+32*cos(1.1*t))'; return dot(`770+${f2(Math.cos(a))}*${R}`, `275+${f2(Math.sin(a))}*${R}`, 8, 'gold2', { at: 4 }); }), ring(770, 275, 5, 'lime', { at: 4 }) ] },
        { k: 'draw', h: 'Take one rule away',
          n: "Do we need all three? Here are two swarms of twenty, worked out by a computer. On the left, rule two is switched off. They stay together, but they never agree on a direction, so they buzz about on the spot. On the right all three are on, and they fly as one.",
          items: [rect(50, 125, 405, 350, 'dim', { at: 1, lw: 1.6 }), rect(505, 125, 405, 350, 'dim', { at: 1, lw: 1.6 }), mid(252, 505, 'rules 1 and 3', { at: 2, px: 21 }), mid(708, 505, 'rules 1, 2 and 3', { at: 4, px: 21, col: 'gold' }), ...birds(FA, { at: 1 }), ...birds(FB, { at: 1 })] },
        { k: 'draw', h: 'Send in a hawk',
          n: "Now I add a hawk, and for the birds only this: get away from it if it's near. Watch what it does to the flock. It pours round the hawk, and closes again behind it. No bird gave that order, and no line in the program says split. Many simple parts together do what none of them can do alone. That's called emergence.",
          items: [...birds(FC, { at: 0 }), { t: 'circle', x: '480+330*cos(0.55*t+1)', y: '315+110*sin(1.1*t+2)', r: 13, col: 'rose', fill: 'rose', at: 0, dur: 0.3 }, ring('480+330*cos(0.55*t+1)', '315+110*sin(1.1*t+2)', 22, 'rose', { at: 0, dur: 0.3, w: 1.6 }), say(60, 130, 'the hawk', { col: 'rose', at: 0.5 }), mid(480, 512, 'emergence: the whole does what no part can', { px: 21, at: 4 })] },
        { k: 'draw', h: 'A jam out of nothing',
          n: "Here's one you've sat in. Cars on a round road, and each driver goes by the gap ahead. One of them braked a little too hard. The next one braked a bit more. And there's your jam, with no accident and no roadworks. Every car drives clockwise. Now watch the jam itself. It creeps the other way, because cars leave at the front while new ones arrive at the back.",
          items: [ring(350, 318, 196, 'dim', { w: 1.6, at: 0 }), ring(350, 318, 156, 'dim', { w: 1.6, at: 0 }), ...jam.cars.map((e, i) => dot(`350+176*cos(${e})`, `318+176*sin(${e})`, 8.5, i === 3 ? 'ink' : 'gold2', { at: 0, dur: 0.3 })),
            { t: 'circle', x: `350+104*cos(${jam.at})`, y: `318+104*sin(${jam.at})`, r: `0.01+11*${up(15, 1)}`, col: 'rose', fill: 'rose', at: 0, dur: 0.4 }, { t: 'line', x1: 350, y1: 318, x2: `350+104*cos(${jam.at})*${up(15, 1)}`, y2: `318+104*sin(${jam.at})*${up(15, 1)}`, col: 'rose', w: 2, at: 0, dash: [6, 6] },
            say(620, 220, 'cars: clockwise', { px: 23, col: 'gold', at: 5 }), say(620, 265, '(follow the white one)', { px: 18, col: 'dim', at: 5 }), say(620, 340, 'the jam: backwards', { px: 23, col: 'rose', at: 7 }) ] },
        { k: 'tbl', h: 'The same trick everywhere', at: [0, 0.2, 1, 3], rows: [['who', 'what each one does', 'what comes out'], ['ants', 'follow the stronger scent', 'the shortest way to the sugar'], ['a crowd in a narrow place', 'pushes a little', 'waves nobody can resist'], ['86 billion nerve cells', 'fire or don\'t', 'you']],
          n: "Ants on the shorter way are back sooner, so its scent gets stronger, so more ants take it. A crowd in a narrow place can push in waves nobody can stand against. If it gets tight, leave early, and sideways. And no nerve cell thinks. Eighty six billion of them do." },
        { k: 'q', q: 'You want flies, not starlings: a swarm that stays together but buzzes about on one spot. What do you change?', qn: 'You want flies, not starlings. A swarm that stays together, but buzzes about on one spot. What do you change?',
          o: ['turn down "keep apart"', 'turn down "same way"', 'turn down "stay close"', 'add a leader fly'], c: 1, a: 'Turn down "same way"',
          w: ['Without a shared direction the swarm goes nowhere', 'Without "keep apart" they collide; without "stay close" they scatter', 'A leader is one more rule, and there was none to begin with'],
          an: 'Turn down the same way rule. Together, but with no direction. Without keep apart they\'d collide, and without stay close they\'d scatter.' },
      ] },

      { t: 'A world on squared paper', sub: 'The Game of Life', s: [
        { k: 'draw', h: 'Four rules', 
          n: "How simple can the parts get? Take a square on paper, alive or empty. It has eight neighbours, corners included. Count the living ones. With fewer than two, a living square dies of loneliness. With two or three it lives on. With more than three it's too crowded, and it dies. And an empty square with exactly three comes alive. John Conway made this up in nineteen seventy.",
          items: [
            { t: 'cells', x: 70, y: 150, cell: 100, rows: [['1', '2', '3'], ['4', '', '5'], ['6', '7', '8']], cols: [[], [null, 'gold'], []], at: 1, dur: 1.6, px: 26 }, mid(220, 490, 'eight neighbours', { at: 2, px: 21 }),
            mini(440, 125, [4, 2], 1, { at: 4 }), say(550, 155, 'fewer than 2', { at: 4, px: 21 }), say(550, 187, 'dies', { at: 4, px: 21, col: 'rose' }), mini(440, 232, [4, 0, 2, 7], 1, { at: 5 }), say(550, 262, '2 or 3', { at: 5, px: 21 }), say(550, 294, 'lives on', { at: 5, px: 21, col: 'lime' }),
            mini(440, 339, [4, 0, 2, 5, 7, 6], 1, { at: 6 }), say(550, 369, 'more than 3', { at: 6, px: 21 }), say(550, 401, 'dies', { at: 6, px: 21, col: 'rose' }), mini(770, 190, [0, 2, 7], 0, { at: 7 }), mid(815, 312, 'empty, with 3', { at: 7, px: 20 }), mid(815, 346, 'is born', { at: 7, px: 20, col: 'lime' }) ] },
        { k: 'calc', h: 'One step by hand', q: 'Three counters lie in an L. What is on the board after one step? And after two?', qn: 'Three counters lie in an L. What is on the board after one step? And after two?',
          fig: [paper(600, 150, 5, 5, 60), ...[[1, 1], [1, 2], [2, 2]].map(([x, y]) => dot(600 + (x + .5) * 60, 150 + (y + .5) * 60, 21, 'lime')), ...[[1, 1], [1, 2], [2, 2]].map(([x, y]) => mid(600 + (x + .5) * 60, 150 + (y + .5) * 60, '2', { px: 22, col: '#0a1914', step: 0 })), ring(750, 240, 24, 'gold', { step: 1, dash: [6, 5] }), mid(750, 240, '3', { px: 22, col: 'gold', step: 1 }), dot(750, 240, 21, 'rgba(232,189,98,.35)', { step: 3 })],
          steps: [
            { s: 'Each counter has 2 living neighbours: all three stay', why: 'two or three: it lives on', n: 'Start with the living ones. Each touches the other two, so all three stay.' },
            { s: 'The empty square in the bend touches all 3: born', why: 'exactly three', n: 'Now the empty ones. The square in the bend of the L touches all three, so one is born there.' },
            { s: 'Every other empty square touches at most 2: stays empty', why: 'three, no fewer', n: 'Go round the outside. Every other empty square touches two at most, so it stays empty.' },
            { s: 'After one step: a block of 4. After two: the same block, for ever', why: 'in the block each has 3 neighbours, and no empty square has 3', n: 'So you get a block of four. In it each one has three neighbours, so it lives, and no square outside ever gets three. It stands still for ever.' } ] },
        { k: 'q', q: 'Three counters in a row. What is there after one step?', qn: 'Three counters lie in a row. What is there after one step?',
          o: ['the same row', 'only the middle one', 'a column of three', 'a block of four'], c: 2, a: 'A column of three',
          fig: [paper(600, 140, 5, 5, 62), ...[1, 2, 3].map(x => dot(600 + (x + .5) * 62, 140 + 2.5 * 62, 21, 'lime'))],
          w: ['The ends have 1 neighbour each and die; the middle has 2 and lives', 'Above and below the middle there are exactly 3: two are born', '"Only the middle" forgets the births. All squares change at the same moment'],
          an: 'A column of three. The ends have one neighbour each, so they die. The middle lives. But above and below it, an empty square touches all three, so two are born. One step later it lies flat again, and so on for ever.' },
        { k: 'draw', h: 'Something walks',
          n: "Now five counters, in this shape. Let it run. After four steps the shape is back, one square further down and one further across. It walks! But look closely. No counter ever moves. They're born at the front and die at the back. What walks is only the pattern, like a wave going round a stadium.",
          items: [paper(66, 116, 23, 11, 36, { at: 0 }), ...board(life(WALK, 46), 66, 116, 36, .75, { at: 0 }, { in: (x, y) => x < 23 && y < 11 }) ] },
        { k: 'draw', h: 'Five harmless counters',
          n: "And these five? They look just as harmless. Watch. On the right is how many are alive, step after step. It climbs, it falls, it climbs again, past three hundred. On an endless board it takes one thousand one hundred and three steps to calm down. Simple rules don't mean simple results.",
          items: [paper(50, 120, 32, 27, 14, { at: 0 }), ...board(life(FIVE, 80), 50 + 21 * 14, 120 + 13 * 14, 14, .3, { at: 0 }, { in: (x, y) => x > -22 && x < 11 && y > -14 && y < 14 }),
            { t: 'graph', x: 580, y: 150, w: 320, h: 300, xr: [0, 1150], yr: [0, 320], xt: [[500, '500'], [1103, '1103']], yt: [[100, '100'], [200, '200'], [300, '300']], at: 2 }, { t: 'path', pts: POP.map((p, i) => [580 + i * 12 / 1150 * 320, 450 - p / 320 * 300]), col: 'lime', w: 2.6, at: 2, dur: 9 }, say(594, 138, 'alive', { px: 18, col: 'lime', at: 2 }), say(900, 500, 'steps', { px: 18, col: 'dim', al: 'r', at: 2 }) ] },
      ] },

      { t: 'A computer made of counters', sub: 'And what nobody can foresee', s: [
        { k: 'draw', h: 'The gun',
          n: "Conway offered fifty dollars to anyone who could find a pattern that grows for ever. Bill Gosper won it within the year, with this. Two lumps swing to and fro and crash into each other. And every thirty steps, out of the crash comes a walker.",
          items: [paper(54, 112, 50, 24, 17, { at: 0 }), ...board(life(GUN, 30, 240), 54 + 2 * 17, 112 + 17, 17, .2, { at: 0 }, { in: (x, y) => x > -3 && x < 48 && y > -2 && y < 23, loop: 1 }) ] },
        { k: 'draw', h: 'One becomes zero',
          n: "Because a walker can carry news. Here comes the steady stream from a gun. Across it runs a message: a walker is a one, a gap is a zero. Where two meet in just the right way, both vanish. So where the message has a walker, nothing gets through. Where it has a gap, one does. One becomes zero, and zero becomes one. With a few more tricks like that, people have built a whole computer.",
          items: [
            seg(110, 352, 850, 352, 'dim', { at: 1, w: 1.2 }), seg(110, 308, 850, 308, 'dim', { at: 1, w: 1.2 }), seg(438, 135, 438, 300, 'dim', { at: 2, w: 1.2 }), seg(482, 135, 482, 300, 'dim', { at: 2, w: 1.2 }), say(110, 280, 'from the gun', { px: 19, col: 'lime', at: 1 }), say(500, 150, 'the message', { px: 19, col: 'rose', at: 2 }), ...gate,
            ring(460, 330, 30, 'gold', { dash: [5, 5], at: 3 }), say(110, 440, 'in', { px: 22, col: 'rose', at: 2 }), say(110, 485, 'out', { px: 22, col: 'lime', at: 4 }), ...BITS.flatMap((b, i) => [mid(200 + i * 60, 440, String(b), { px: 28, col: 'rose', at: 2 }), mid(200 + i * 60, 485, String(1 - b), { px: 28, col: 'lime', at: 4 + (b ? 0 : 1) })]), say(560, 462, 'engineers call this a NOT', { px: 20, at: 6 }) ] },
        { k: 'q', q: 'You know all four rules exactly. Somebody hands you a big pattern. How do you find out if it will die out one day?', qn: 'You know all four rules exactly. Somebody hands you a big pattern. How do you find out if it will die out one day?',
          o: ['count the counters', 'work it out with a formula', 'in general, only by letting it run', 'the more counters, the longer it lives'], c: 2, a: 'In general, only by letting it run',
          w: ['It has been proved that no method works for every pattern', 'Five counters kept changing for 1103 steps; a thousand lonely ones are gone in one', 'For some patterns, like the block, you see it at once. But not for all'],
          an: "In general, only by letting it run. It's been proved that no method works for every pattern. Counting doesn't help. Five can go on for a thousand steps, and a thousand lonely ones die in the first." },
        { k: 'tip', more: true, h: 'Why nobody can foresee it', p: 'A pattern can be a whole computer running any program. So a method that always tells you if a pattern dies out would also tell you if any program ever stops. Alan Turing proved in 1936 that no such method can exist.',
          n: "Why? Because a pattern can be a computer, running any program you like. A sure way to tell if patterns die out would be a sure way to tell if any program ever stops. And Alan Turing proved in nineteen thirty six that there's no such way." },
      ] },

      { t: 'Put it to work', sub: 'A film with a gorilla and three thousand bats', s: [
        { k: 'xq', ctx: 'You check the science for a film. It has a gorilla 1.7 m tall, weighing 160 kg, blown up to 8 times its height with the same shape. And it has 3000 bats, drawn by a computer.', ctxn: 'You check the science for a film. A gorilla of a hundred and sixty kilograms is blown up to eight times its height, same shape. And there are three thousand bats, drawn by a computer.',
          fig: [seg(560, 505, 850, 505, 'dim'), art(630, 505, [{ d: APE, fill: 'gold', col: NONE }], { s: 0.1 }), art(760, 505, [{ d: APE, fill: 'rose', col: NONE }], { s: 0.8 })],
          parts: [
            { q: 'What would the giant gorilla weigh?', m: 2, a: ['M1 Weight goes with the volume: $8\\times8\\times8=512$', 'A1 $512\\times160\\approx82\\,000$ kg, about 82 tonnes'], an: 'Eight times eight times eight is five hundred and twelve. So, about eighty two tonnes. If you got one point three, you multiplied by eight only once.' },
            { q: 'Why would it have trouble standing, and what would have to change?', m: 3, a: ['B1 Its legs have only $8\\times8=64$ times the area', 'B1 So each bit of bone carries 8 times as much', 'B1 The shape must change: much thicker legs for its size'], an: 'Sixty four times the area, for five hundred and twelve times the weight. So each bit of bone carries eight times as much. It needs a new shape, with much thicker legs.' },
            { q: 'Nobody wants to draw 3000 paths for the bats. What do you do?', qn: 'Nobody wants to draw three thousand paths for the bats. What do you do?', m: 2, a: ['B1 Give each bat three rules: keep apart, same way, stay close', 'B1 Each looks only at its nearest neighbours; the flock comes by itself'], an: 'Give every bat the three rules, and let it look only at its nearest neighbours. The flock comes by itself. The bats in Batman Returns were made like this.' } ] },
        { k: 'sum', at: [0, 1, 2, 3, 4], p: ['$s$ times as long: areas $s\\times s$, weight $s\\times s\\times s$, load on the legs $s$', 'Small things fall softly, lose heat fast and have skin to spare', 'A flock: keep apart, same way, stay close. No leader', 'Four rules on squared paper: walkers, a gun, a computer', 'Knowing the rules is not knowing what happens'],
          n: "Make a thing s times as long, and its legs carry s times as much. Small things fall softly, and pay for it in lost heat. A flock is three rules and no leader. Four rules on squared paper are enough for a computer. And knowing the rules isn't knowing what happens. So get some squared paper, and let it run." },
      ] },
    ] });
  function mid2(x, y, a, i) { const u = saw(1.4, (i * .17).toFixed(2)); return { t: 'circle', x: `${x}+${f2(Math.cos(a))}*(36+34*${u})`, y: `${y}+${f2(Math.sin(a))}*(36+34*${u})`, r: 3.4, col: 'gold', fill: 'gold', w: 1, at: 1, dur: 0.3 }; }
})();
