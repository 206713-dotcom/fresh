// OFM Physics topic 5: Circular motion. Long video lesson for the whole topic. Format: beyond/FORMAT.md section 7.
// Colours: velocity gold, tension and normal force blue, weight ink, friction rose, acceleration violet, angles lime.
(function () {
  'use strict';
  const PI = Math.PI, TAU = 2 * PI, f1 = x => (x < 0 ? '(' + x.toFixed(2) + ')' : x.toFixed(2));
  const range = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n));
  // an array of samples over P seconds → an expression in t that replays it, again and again (a cosine series)
  const U = P => `(t-${P.toFixed(4)}*floor(t/${P.toFixed(4)}))`;
  function replay(a, P, N) {
    const n = a.length - 1, out = []; for (let k = 0; k <= N; k++) { let s = 0; for (let i = 0; i <= n; i++) s += a[i] * Math.cos(k * PI * i / n) * (i === 0 || i === n ? .5 : 1); s *= (k ? 2 : 1) / n; if (!k) out.push(f1(s)); else if (Math.abs(s) > .04) out.push(`${f1(s)}*cos(${(k * PI / P).toFixed(4)}*${U(P)})`); } return '(' + out.join('+') + ')';
  }
  // a graph drawn with lines and words: axes (ax) and a curve (cv) in the box b {x, y, w, h, xr, yr}
  const gx = (b, x) => b.x + (x - b.xr[0]) / (b.xr[1] - b.xr[0]) * b.w, gy = (b, y) => b.y + b.h - (y - b.yr[0]) / (b.yr[1] - b.yr[0]) * b.h;
  const ax = (b, xt, yt, o) => { const X0 = gx(b, 0), Y0 = gy(b, 0); return [{ t: 'arrow', x1: b.x, y1: Y0, x2: b.x + b.w + 16, y2: Y0, col: 'dim', w: 2, hs: 10, ...o }, { t: 'arrow', x1: X0, y1: b.y + b.h, x2: X0, y2: b.y - 12, col: 'dim', w: 2, hs: 10, ...o },
    ...xt.flatMap(v => [{ t: 'line', x1: gx(b, v), y1: Y0 - 5, x2: gx(b, v), y2: Y0 + 5, col: 'dim', w: 1.6, ...o }, { t: 'text', x: gx(b, v), y: Y0 + 20, s: String(v), col: 'dim', px: 17, al: 'c', ...o }]),
    ...yt.flatMap(v => [{ t: 'line', x1: b.x, y1: gy(b, v), x2: b.x + b.w, y2: gy(b, v), col: 'rgba(159,179,164,.3)', w: 1.2, ...o }, { t: 'text', x: X0 - 10, y: gy(b, v), s: String(v).replace('-', '−'), col: 'dim', px: 17, al: 'r', ...o }])]; };
  const cv = (b, f, col, o) => ({ t: 'path', pts: range(160, q => { const x = b.xr[0] + q * (b.xr[1] - b.xr[0]); return [gx(b, x), gy(b, f(x))]; }), col, w: 3, ...o });
  // a stone in a vertical circle: w = (speed at the bottom) squared over g r, k = g / r. The angle from the bottom, as an expression in the time
  function whirl(w, k) {
    const n = 4000, th = [], tm = [0]; for (let i = 0; i <= n; i++) th.push(i / n * TAU); const inv = x => 1 / Math.sqrt(k * (w - 2 + 2 * Math.cos(x)));
    for (let i = 1; i <= n; i++) tm.push(tm[i - 1] + (th[i] - th[i - 1]) * inv((th[i] + th[i - 1]) / 2));
    const P = tm[n], b = []; for (let m = 1; m <= 6; m++) { let s = 0; for (let i = 1; i <= n; i++) { const t = (tm[i] + tm[i - 1]) / 2, x = (th[i] + th[i - 1]) / 2 - TAU * t / P; s += x * Math.sin(TAU * m * t / P) * (tm[i] - tm[i - 1]); } b.push(2 * s / P); }
    return { P, at: t => TAU * t / P + b.reduce((q, c, i) => q + c * Math.sin(TAU * (i + 1) * t / P), 0), e: v => `(${(TAU / P).toFixed(5)}*${v}${b.map((c, i) => Math.abs(c) > 5e-4 ? `${c < 0 ? '-' : '+'}${Math.abs(c).toFixed(4)}*sin(${(TAU * (i + 1) / P).toFixed(5)}*${v})` : '').join('')})` };
  }
  const A1 = whirl(7, 1.3), B1 = whirl(10, 1.3), CX = 250, CY = 320, RR = 165, PX = 17;
  const stone = (W, w, o) => { const a = W.e('t'), T = `(${w - 2}+3*cos(${a}))`; return [
    { t: 'arrow', x1: CX, y1: CY, x2: `${CX}+${RR}*sin(${a})`, y2: `${CY}+${RR}*cos(${a})`, col: 'dim', w: 2, hs: .01, ...o },
    { t: 'arrow', x1: `${CX}+${RR}*sin(${a})`, y1: `${CY}+${RR}*cos(${a})`, x2: `${CX}+(${RR}-${PX}*${T})*sin(${a})`, y2: `${CY}+(${RR}-${PX}*${T})*cos(${a})`, col: 'blue', w: 4, ...o },
    { t: 'mover', x: `${CX}+${RR}*sin(${a})`, y: `${CY}+${RR}*cos(${a})`, r: 12, ...o }]; };
  const G = { x: 540, y: 135, w: 350, h: 340, T: 3 * A1.P, xr: [0, 3 * A1.P], yr: [0, 12] };   // the tension graph of the opening: three turns wide, 0 to 12 weights high
  const pen = (W, w, o) => ({ t: 'mover', x: `${G.x}+${G.w / G.T}*${U(3 * W.P)}`, y: `${G.y + G.h}-${(G.h / 12).toFixed(3)}*(${w - 2}+3*cos(${W.e(U(3 * W.P))}))`, r: 7, ...o });
  // above a bend: the car goes anticlockwise round (x, y)
  const CAR = [{ d: 'M-24,-12 L16,-12 Q25,-12 25,0 Q25,12 16,12 L-24,12 Z', fill: '#c9d6cc', col: 'ink', w: 1.6 }, { d: 'M4,-9 L12,-7 L12,7 L4,9 Z', fill: '#16241e' }, { d: 'M-17,-8 L-11,-8 L-11,8 L-17,8 Z', fill: '#16241e' }];
  const car = (x, y, r, w, o) => ({ t: 'art', x: `${x}+${r}*cos(${w}*t)`, y: `${y}-${r}*sin(${w}*t)`, rot: `-90-57.2958*${w}*t`, paths: CAR, ...o });
  const REAR = [{ d: 'M-50,-12 L-50,-40 Q-48,-47 -40,-48 L-32,-74 Q-30,-80 -23,-80 L23,-80 Q30,-80 32,-74 L40,-48 Q48,-47 50,-40 L50,-12 Z', fill: '#2c463c', col: 'ink', w: 2 }, { d: 'M-27,-72 L27,-72 L33,-50 L-33,-50 Z', fill: '#8fa99b' }, { d: 'M-47,-12 L-30,-12 L-30,0 L-47,0 Z M30,-12 L47,-12 L47,0 L30,0 Z', fill: '#0c1813', col: 'ink', w: 1.6 }, { d: 'M-46,-38 L-36,-38 L-36,-30 L-46,-30 Z M36,-38 L46,-38 L46,-30 L36,-30 Z', fill: 'rose' }];
  // a banked road, seen from behind: the centre of the bend is away to the left; c is where the car stands
  const bank = (c, deg, len, o) => { const a = deg * PI / 180, C = Math.cos(a), S = Math.sin(a), p = s => [c[0] + s * C, c[1] - s * S], g = p(-len[0]), h = p(len[1]); return { at: p, n: [-S, -C], s: [C, -S], g: [c[0] - 40 * S, c[1] - 40 * C],
    items: [{ t: 'path', pts: [g, h, [h[0], g[1]]], close: true, fill: 'rgba(159,179,164,.16)', col: 'dim', w: 2, ...o }, { t: 'art', x: c[0], y: c[1], rot: -deg, paths: REAR, ...o }] }; };
  const B = bank([330, 375], 25, [230, 200], { at: 1 }), N0 = 185, aB = 25 * PI / 180, Ng = [B.g[0] + N0 * B.n[0], B.g[1] + N0 * B.n[1]];
  const F2 = bank([300, 375], 25, [220, 190], { at: 0 }), Fg = F2.g;
  const F3 = bank([745, 370], 24.6, [170, 165], {}), Hg = F3.g;
  // a conical pendulum seen from a little above: pivot (x, y), depth h, radius r
  const ring = (x, y, r, k, col, o) => ({ t: 'path', pts: range(60, q => [x + r * Math.cos(TAU * q), y + k * r * Math.sin(TAU * q)]), col, w: 1.8, dash: [6, 6], ...o });
  const bob = (x, y, h, r, k, w, p, col, o) => { const X = `(${x}+${r}*cos(${w}*t+${p}))`, Y = `(${y + h}+${(k * r).toFixed(1)}*sin(${w}*t+${p}))`; return { X, Y, items: [{ t: 'arrow', x1: x, y1: y, x2: X, y2: Y, col: 'dim', w: 2.4, hs: .01, ...o }, { t: 'mover', x: X, y: Y, r: 13, col, ...o }] }; };
  const K1 = bob(270, 130, 260, 170, .24, 1.5, 0, 'gold2', { at: 0 });
  const K3 = [[90, 'gold2', 0], [205, 'lime', 2.2], [345, 'rose', 4.2]].map(([r, c, p]) => bob(480, 125, 280, r, .2, 1.3, p, c, { at: 1 }));
  // loop the loop: radius R, floor at FL, the loop's centre at LX; a block let go at height h on the ramp
  const R = 125, FL = 500, LX = 600, top = 2.75 * R, x0 = 110, x1 = 460;
  const ramp = x => top * Math.pow(1 - (x - x0) / (x1 - x0), 2), track = [].concat(range(60, q => { const x = x0 + q * (x1 - x0); return [x, FL - ramp(x)]; }), range(4, q => [x1 + q * (LX - x1), FL]), range(120, q => [LX + R * Math.sin(TAU * q), FL - R + R * Math.cos(TAU * q)]), [[890, FL]]);
  const startX = h => x0 + (x1 - x0) * (1 - Math.sqrt(h / top));
  function loop(h, hold) {
    const g = 260, dt = .002, S = [], xs = startX(h); let x = xs, v = 0, t = 0, mode = 0, ph = 0, y = h, vx = 0, vy = 0;
    while (t < 12) {
      if (mode === 0) { const m = (ramp(x + .01) - ramp(x - .01)) / .02, c = Math.sqrt(1 + m * m); S.push([x - 9 * m / c, FL - y - 9 / c]); } else if (mode === 2) S.push([LX + (R - 9) * Math.sin(ph), FL - R + (R - 9) * Math.cos(ph)]); else if (mode === 1 || mode === 4) S.push([x, FL - 9]); else S.push([x, FL - y]);
      if (mode === 0) { const m = (ramp(x + .01) - ramp(x - .01)) / .02, c = Math.sqrt(1 + m * m); v += -g * m / c * dt; x += v / c * dt; y = ramp(Math.min(x, x1)); if (x >= x1) { mode = 1; y = 0; } }
      else if (mode === 1) { v = Math.sqrt(2 * g * h); x += v * dt; if (x >= LX) { mode = 2; ph = 0; } }
      else if (mode === 2) { v = Math.sqrt(Math.max(1, 2 * g * (h - R + R * Math.cos(ph)))); ph += v / R * dt; x = LX + R * Math.sin(ph); y = R - R * Math.cos(ph); if (v * v / R + g * Math.cos(ph) < -2) { mode = 3; x = LX + (R - 9) * Math.sin(ph); y = R - (R - 9) * Math.cos(ph); vx = v * Math.cos(ph); vy = v * Math.sin(ph); } if (ph >= TAU) mode = 4; }
      else if (mode === 3) { x += vx * dt; y += vy * dt; vy -= g * dt; if (Math.hypot(x - LX, y - R) > R - 8.5) { mode = 5; S.end = t; } }
      else if (mode === 4) { x += Math.sqrt(2 * g * h) * dt; y = 0; if (x > 870) { mode = 5; y = 9; S.end = t; } }
      else if (t > S.end + hold) break;
      t += dt;
    }
    const P = t, pick = i => range(600, q => S[Math.round(q * (S.length - 1))][i]); return { P, x: replay(pick(0), P, 44), y: replay(pick(1), P, 44) };
  }
  const L1 = loop(2 * R, .9), L2 = loop(2.5 * R, .3);
  // a pendulum let go level with its pivot, whose string meets a peg 0.6 L below
  const PV = [680, 150], PL = 235, PR = .4 * PL, PG = [680, 150 + .6 * PL];
  const peg = (() => { const g = 330, dt = .002, S = []; let th = PI / 2, ph = 0; while (th > 0) { S.push([PV[0] + PL * Math.sin(th), PV[1] + PL * Math.cos(th), PV[0] + .6 * PL * Math.sin(th), PV[1] + .6 * PL * Math.cos(th)]); th -= Math.sqrt(2 * g / PL * Math.max(Math.cos(th), .0006)) * dt; }
    while (ph < TAU) { S.push([PG[0] - PR * Math.sin(ph), PG[1] + PR * Math.cos(ph), PG[0], PG[1]]); ph += Math.sqrt(g / PR * (3 + 2 * Math.cos(ph))) * dt; } const P = S.length * dt; return [0, 1, 2, 3].map(i => replay(range(500, q => S[Math.round(q * (S.length - 1))][i]), P, 30)); })();
  // a block sliding off a smooth dome, then flying
  const DX = 300, DY = 500, DR = 255, dome = (() => { const g = 200, dt = .002, S = []; let th = .13, x, y, vx, vy; for (; Math.cos(th) > 2 / 3;) { const v = Math.sqrt(2 * g * DR * (1 - Math.cos(th))); x = DR * Math.sin(th); y = DR * Math.cos(th); vx = v * Math.cos(th); vy = -v * Math.sin(th); S.push([DX + x, DY - y, 3 * Math.cos(th) - 2, Math.sin(th), Math.cos(th)]); th += v / DR * dt; }
    while (y > 9) { x += vx * dt; y += vy * dt; vy -= g * dt; S.push([DX + x, DY - y, 0, 0, 0]); } for (let i = 0; i < 350; i++) S.push([DX + x, DY - y, 0, 0, 0]);
    const P = S.length * dt, r = (f, N) => replay(range(600, q => f(S[Math.round(q * (S.length - 1))])), P, N); return { x: r(s => s[0], 40), y: r(s => s[1], 40), nx: r(s => s[0] + 95 * s[2] * s[3], 44), ny: r(s => s[1] - 95 * s[2] * s[4], 44) }; })();
  // a bead on a hoop spun up and down again: q = omega squared R over g
  const Q = '(0.3+1.75*(1-cos(0.45*t)))', QM = `((${Q}+1+abs(${Q}-1))/2)`, HX = 240, HY = 320, HR = 165, aS = 58 * PI / 180;
  const G2 = { x: 110, y: 130, w: 480, h: 370, xr: [0, 360], yr: [-2, 9] }, cosd = x => Math.cos(x * PI / 180), ANG = '180-165*cos(0.55*t)', G3 = { x: 560, y: 225, w: 320, h: 250, xr: [0, 4], yr: [0, 95] };

  BVL.add('ofm-t5', {
    title: 'Circular motion',
    intro: 'Going round at a steady speed is still accelerating, so a real force has to point inwards. One equation, real inward forces = mv²/r, handles bends, banked roads, cones, vertical circles, loops, a slippery dome and a bead on a spinning hoop.',
    chapters: [
      { t: 'Always six', sub: 'A number that ignores the speed', s: [
        { k: 'draw', h: 'Whirl a stone on a string',
          n: "Tie a stone to a string and whirl it in a vertical circle. The blue arrow is the pull of the string: strong at the bottom, weak at the top. In units of the stone's weight, it swings between eight and two. Now whirl it faster: between eleven and five. The gap is six weights again. Change the stone, the string or the speed, and it's still six.",
          items: [
            { t: 'circle', x: CX, y: CY, r: RR, col: 'dim', w: 1.4, dash: [4, 7], at: 0 },
            ...stone(A1, 7, { at: 0, until: 3 }), ...stone(B1, 10, { at: 3 }),
            { t: 'text', x: CX, y: 512, s: 'blue: the tension', col: 'blue', al: 'c', px: 18, at: 1 },
            ...ax(G, [], [2, 5, 8, 11], { at: 0 }), cv(G, t => 5 + 3 * Math.cos(A1.at(t)), 'blue', { at: 0, dur: 7 }),
            { t: 'text', x: G.x + 12, y: 118, s: 'tension ÷ weight', col: 'dim', px: 17, at: 0.3 },
            { t: 'text', x: G.x + G.w, y: 502, s: 'time', col: 'dim', al: 'r', px: 17, at: 0.3 },
            pen(A1, 7, { at: 0, until: 3 }),
            cv(G, t => 8 + 3 * Math.cos(B1.at(t)), 'gold', { at: 3, dur: 7 }),
            pen(B1, 10, { at: 3, col: 'gold2' }),
            { t: 'brace', x1: 912, y1: G.y + G.h * (1 - 11 / 12), x2: 912, y2: G.y + G.h * (1 - 5 / 12), col: 'gold', at: 4 },
            { t: 'text', x: 922, y: G.y + G.h * (1 - 8 / 12), s: '$6$', col: 'gold', px: 24, at: 4 } ] },
        { k: 'pts', h: 'By the end you can', p: ['Say why steady circling needs a force, and how much', 'Pick the real force that points inwards', 'Solve banked roads, cones and vertical circles', 'Take on a peg, a dome and a spinning hoop'], at: [0, 1, 1.4, 1.8],
          n: "By the end you'll know where that six comes from. The same equation handles bends, banked roads, loops, a slippery dome and a bead on a spinning hoop." } ] },

      { t: 'Turning is accelerating', sub: 'Where v²/r comes from', s: [
        { k: 'draw', h: 'How fast does it turn?',
          n: "First, how do we measure turning? An angle in radians is arc length over radius, so a full turn is two pi. Omega is the radians turned each second. Now watch two dots on one disc. Same omega, but the outer one has further to go, so it moves faster. Speed is r omega, and only in radians.",
          items: [
            { t: 'circle', x: 270, y: 320, r: 180, col: 'dim', fill: 'rgba(159,179,164,.1)', at: 0 },
            { t: 'circle', x: 270, y: 320, r: 5, fill: 'ink', at: 0 },
            { t: 'line', x1: 270, y1: 320, x2: 450, y2: 320, col: 'ink', w: 2, at: 1, until: 3 }, { t: 'line', x1: 270, y1: 320, x2: 270 + 180 * Math.cos(1), y2: 320 - 180 * Math.sin(1), col: 'ink', w: 2, at: 1, until: 3 },
            { t: 'path', pts: range(30, q => [270 + 180 * Math.cos(q), 320 - 180 * Math.sin(q)]), col: 'lime', w: 6, at: 1, until: 3 },
            { t: 'text', x: 440, y: 225, s: '$s$', col: 'lime', at: 1, until: 3 }, { t: 'text', x: 365, y: 340, s: '$r$', at: 1, until: 3 },
            { t: 'angle', x: 270, y: 320, r: 46, a0: 0, a1: 1, col: 'lime', at: 1, until: 3 }, { t: 'text', x: 320, y: 290, s: '$\\theta$', col: 'lime', at: 1, until: 3 },
            { t: 'text', x: 560, y: 170, s: '$\\theta = \\dfrac{s}{r}$, full turn $= 2\\pi$', col: 'lime', px: 24, at: 1.2 },
            { t: 'text', x: 560, y: 265, s: '$\\omega = \\dfrac{\\theta}{t} = \\dfrac{2\\pi}{T} = 2\\pi f$', col: 'ink', px: 24, at: 2 },
            ...[[70, 1], [160, 1]].flatMap(([r]) => [
              { t: 'mover', x: `270+${r}*cos(0.9*t)`, y: `320-${r}*sin(0.9*t)`, r: 9, trail: 1.1, at: 3 },
              { t: 'arrow', x1: `270+${r}*cos(0.9*t)`, y1: `320-${r}*sin(0.9*t)`, x2: `270+${r}*cos(0.9*t)-${.6 * r}*sin(0.9*t)`, y2: `320-${r}*sin(0.9*t)-${.6 * r}*cos(0.9*t)`, col: 'gold', at: 3 }]),
            { t: 'text', x: 560, y: 360, s: '$v = r\\omega$', col: 'gold', px: 30, at: 5 },
            { t: 'text', x: 540, y: 415, s: 'rev/min $\\times\\, 2\\pi \\div 60 \\;\\to\\;$ rad s$^{-1}$', col: 'dim', px: 20, at: 5.4 } ] },
        { k: 'draw', h: 'Let go, and which way does it fly?',
          n: "Here's a stone on a string, from above. At each moment its velocity points along the tangent. Now let go. It leaves along that tangent, not straight outwards, because nothing was pulling it out. The string was pulling it in, the whole time.",
          items: (() => { const u = '(t-6.4*floor(t/6.4))', m = `((${u}+4-abs(${u}-4))/2)`, ov = `(${u}-${m})`, on = `((1+sign(3.999-${u}))/2)`, a = `(1.5708*${m})`, X = `(300+150*sin(${a})+235.6*${ov}*cos(${a}))`, Y = `(300+150*cos(${a})-235.6*${ov}*sin(${a}))`; return [
            { t: 'circle', x: 300, y: 300, r: 150, col: 'dim', w: 1.6, dash: [5, 7], at: 0 }, { t: 'circle', x: 300, y: 300, r: 5, fill: 'ink', at: 0 },
            { t: 'arrow', x1: 300, y1: 300, x2: `300+150*sin(${a})*${on}`, y2: `300+150*cos(${a})*${on}`, col: 'dim', w: 2.4, hs: .01, at: 0 },
            { t: 'arrow', x1: `300+150*sin(${a})*${on}`, y1: `300+150*cos(${a})*${on}`, x2: `300+70*sin(${a})*${on}`, y2: `300+70*cos(${a})*${on}`, col: 'blue', w: 4, at: 0 },
            { t: 'arrow', x1: X, y1: Y, x2: `${X}+85*cos(${a})`, y2: `${Y}-85*sin(${a})`, col: 'gold', at: 0 },
            { t: 'mover', x: X, y: Y, r: 12, at: 0 },
            { t: 'text', x: 540, y: 170, s: 'gold: velocity', col: 'gold', at: 1 },
            { t: 'line', x1: 300, y1: 450, x2: 880, y2: 450, col: 'gold', w: 1.6, dash: [7, 7], at: 2 },
            { t: 'text', x: 640, y: 480, s: 'cut here: off along the tangent', col: 'gold2', px: 18, al: 'c', at: 3 },
            { t: 'line', x1: 300, y1: 466, x2: 300, y2: 530, col: 'red', w: 2, dash: [6, 6], at: 3.4 }, { t: 'text', x: 285, y: 515, s: 'not outwards', col: 'red', al: 'r', px: 18, at: 3.4 },
            { t: 'text', x: 540, y: 215, s: 'blue: pull of the string', col: 'blue', at: 4 } ]; })() },
        { k: 'draw', h: 'How big is the acceleration?',
          n: "So how big is that inward acceleration? Take two moments, a tiny time apart. The radius turns through a small angle. The velocity stays at right angles to it, so it turns through the same angle. Put the two velocities tail to tail. The gap between them is the change in velocity: v times the angle. And look where it points. Back to the centre.",
          items: (() => { const c = [250, 360], r = 190, a = PI / 2 - .25, b = PI / 2 + .25, pt = (q, s) => [c[0] + s * Math.cos(q), c[1] - s * Math.sin(q)], A = pt(a, r), Bp = pt(b, r), L = 150, v = q => [-Math.sin(q), -Math.cos(q)], O = [890, 300], M = 300, va = v(a), vb = v(b); return [
            { t: 'circle', x: c[0], y: c[1], r, col: 'dim', w: 1.6, dash: [5, 7], at: 1 }, { t: 'circle', x: c[0], y: c[1], r: 5, fill: 'ink', at: 1 },
            { t: 'circle', x: A[0], y: A[1], r: 9, fill: 'gold2', col: 'gold2', at: 1 }, { t: 'circle', x: Bp[0], y: Bp[1], r: 9, fill: 'gold2', col: 'gold2', at: 1.4 },
            { t: 'line', x1: c[0], y1: c[1], x2: A[0], y2: A[1], w: 2, at: 2 }, { t: 'line', x1: c[0], y1: c[1], x2: Bp[0], y2: Bp[1], w: 2, at: 2 },
            { t: 'angle', x: c[0], y: c[1], r: 80, a0: a, a1: b, col: 'lime', at: 2 }, { t: 'text', x: c[0], y: c[1] - 100, s: '$\\delta\\theta$', col: 'lime', al: 'c', at: 2 },
            { t: 'arrow', x1: A[0], y1: A[1], x2: A[0] + L * va[0], y2: A[1] + L * va[1], col: 'gold', at: 3 }, { t: 'arrow', x1: Bp[0], y1: Bp[1], x2: Bp[0] + L * vb[0], y2: Bp[1] + L * vb[1], col: 'gold2', at: 3.3 },
            { t: 'text', x: 232, y: 128, s: '$v_1$', col: 'gold', al: 'c', at: 3 }, { t: 'text', x: 58, y: 232, s: '$v_2$', col: 'gold2', al: 'c', at: 3.3 },
            { t: 'arrow', x1: O[0], y1: O[1], x2: O[0] + M * va[0], y2: O[1] + M * va[1], col: 'gold', at: 4 }, { t: 'arrow', x1: O[0], y1: O[1], x2: O[0] + M * vb[0], y2: O[1] + M * vb[1], col: 'gold2', at: 4 },
            { t: 'text', x: 745, y: 238, s: '$v_1$', col: 'gold', al: 'c', at: 4 }, { t: 'text', x: 745, y: 364, s: '$v_2$', col: 'gold2', al: 'c', at: 4 },
            { t: 'angle', x: O[0], y: O[1], r: 110, a0: PI - .25, a1: PI + .25, col: 'lime', at: 4 }, { t: 'text', x: 762, y: 300, s: '$\\delta\\theta$', col: 'lime', al: 'r', at: 4 },
            { t: 'arrow', x1: O[0] + M * va[0], y1: O[1] + M * va[1], x2: O[0] + M * vb[0], y2: O[1] + M * vb[1], col: 'violet', w: 4, at: 5 },
            { t: 'text', x: 580, y: 300, s: '$\\delta v$', col: 'violet', al: 'r', px: 24, at: 5 },
            { t: 'text', x: 700, y: 440, s: '$\\delta v = v\\,\\delta\\theta$', col: 'violet', al: 'c', px: 26, at: 5.4 },
            { t: 'arrow', x1: c[0], y1: c[1] - r + 4, x2: c[0], y2: c[1] - 125, col: 'violet', w: 4, at: 7 },
            { t: 'text', x: 250, y: 430, s: 'towards the centre', col: 'violet', al: 'c', px: 18, at: 7 } ]; })() },
        { k: 'eq', h: 'Centripetal acceleration', lines: ['a = \\frac{\\delta v}{\\delta t} = v\\,\\frac{\\delta\\theta}{\\delta t} = v\\omega', 'a = \\frac{v^2}{r} = r\\omega^2', 'F_{\\text{inwards}} = \\frac{mv^2}{r} = mr\\omega^2'], box: 1, at: [0, 1, 3], note: 'Direction: always towards the centre, even at constant speed.',
          n: "Divide by the time, and a is v omega. With v equal to r omega, that's v squared over r, or r omega squared. Even at a perfectly steady speed. Times the mass, and you have the inward force you need." },
        { k: 'q', q: 'A grinding wheel of diameter $0.30\\,\\text{m}$ turns at $600$ revolutions per minute. The acceleration of a point on its rim is', qn: 'A grinding wheel, zero point three metres in diameter, turns at six hundred revolutions per minute. What is the acceleration of a point on its rim?',
          o: ['$15\\,\\text{m s}^{-2}$', '$592\\,\\text{m s}^{-2}$', '$1180\\,\\text{m s}^{-2}$', '$5.4\\times10^{4}\\,\\text{m s}^{-2}$'], c: 1, a: '$a = r\\omega^2 = (0.15)(62.8)^2 = 592\\,\\text{m s}^{-2}$',
          w: ['$600$ rev/min $= 10$ rev/s, so $\\omega = 20\\pi = 62.8\\,\\text{rad s}^{-1}$', '$1180$ uses the diameter for $r$', '$15$ uses $10$ rev/s as if it were $\\omega$', '$5.4\\times10^4$ uses $600$ itself as $\\omega$'],
          an: "B, five hundred and ninety two. Ten turns a second is twenty pi radians a second. Square it, times the radius. C used the diameter. A and D never changed to radians per second." } ] },

      { t: 'Which force points inwards?', sub: 'Centripetal is a job, not a force', s: [
        { k: 'tip', warn: true, h: 'The extra arrow', wrong: 'Forces on the car: weight, normal force, friction and centripetal force.', strikeAt: 1, pAt: 2,
          p: 'Draw real forces only. Add up their parts towards the centre. That sum is $\\dfrac{mv^2}{r}$.',
          n: "The mistake that costs the most marks: weight, normal force, friction, and then one more arrow called centripetal force. Cross it out. Centripetal is a job, and a real force has to do it. Add up the real forces towards the centre, and set that equal to m v squared over r." },
        { k: 'draw', h: 'A car on a flat bend',
          n: "What pushes a car round a flat bend? Something real has to. Look from behind. The weight and the normal force are vertical, so they can't help. Only friction points inwards. The tyres aren't sliding sideways, so it's static friction, at most mu m g. So v squared is at most mu g r, whatever the mass.",
          items: [
            { t: 'circle', x: 235, y: 325, r: 190, col: 'dim', w: 2, at: 0 }, { t: 'circle', x: 235, y: 325, r: 130, col: 'dim', w: 2, at: 0 },
            { t: 'circle', x: 235, y: 325, r: 160, col: 'dim', w: 1.2, dash: [10, 12], at: 0 }, { t: 'circle', x: 235, y: 325, r: 4, fill: 'ink', at: 0 },
            car(235, 325, 160, .8, { at: 0 }),
            { t: 'arrow', x1: '235+145*cos(0.8*t)', y1: '325-145*sin(0.8*t)', x2: '235+65*cos(0.8*t)', y2: '325-65*sin(0.8*t)', col: 'rose', w: 4, at: 0 },
            { t: 'line', x1: 500, y1: 400, x2: 900, y2: 400, col: 'dim', w: 3, at: 2 }, { t: 'art', x: 720, y: 400, s: 1.15, paths: REAR, at: 2 },
            { t: 'text', x: 500, y: 425, s: '$\\leftarrow$ the centre', col: 'dim', px: 17, at: 2 },
            { t: 'arrow', x1: 720, y1: 350, x2: 720, y2: 475, col: 'ink', at: 3 }, { t: 'text', x: 734, y: 465, s: '$mg$', at: 3 },
            { t: 'arrow', x1: 720, y1: 350, x2: 720, y2: 225, col: 'blue', at: 3 }, { t: 'text', x: 734, y: 232, s: '$N = mg$', col: 'blue', at: 3 },
            { t: 'arrow', x1: 668, y1: 396, x2: 545, y2: 396, col: 'rose', w: 4, at: 4 }, { t: 'text', x: 560, y: 368, s: '$F$', col: 'rose', at: 4 },
            { t: 'text', x: 490, y: 138, s: '$\\dfrac{mv^2}{r} = F \\le \\mu mg$', px: 24, at: 5 },
            { t: 'text', x: 490, y: 205, s: '$v_{\\max} = \\sqrt{\\mu g r}$', col: 'gold', px: 24, at: 6 } ] },
        { k: 'q', q: 'A $1000\\,\\text{kg}$ car drives over the top of a hump whose radius of curvature is $45\\,\\text{m}$, at $15\\,\\text{m s}^{-1}$. The normal force from the road at the top is ($g = 9.81\\,\\text{m s}^{-2}$)', qn: 'A thousand kilogram car drives over the top of a hump of radius forty five metres, at fifteen metres per second. What is the normal force from the road at the top?',
          o: ['$4810\\,\\text{N}$', '$5000\\,\\text{N}$', '$9810\\,\\text{N}$', '$14\\,800\\,\\text{N}$'], c: 0, a: '$N = mg - \\dfrac{mv^2}{r} = 9810 - 5000 = 4810\\,\\text{N}$',
          fig: [ { t: 'path', pts: range(40, q => { const a = PI / 2 + .62 - 1.24 * q; return [750 + 290 * Math.cos(a), 620 - 290 * Math.sin(a)]; }), col: 'dim', w: 4 }, { t: 'art', x: 750, y: 329, flip: false, s: .9, paths: [{ d: 'M-62,-10 L-62,-28 Q-58,-36 -44,-37 L-24,-58 L18,-58 L36,-38 Q58,-36 60,-26 L60,-10 Z', fill: '#2c463c', col: 'ink', w: 2 }, { d: 'M-22,-39 L-12,-53 L14,-53 L26,-39 Z', fill: '#8fa99b' }, { d: 'M-48,-10 a13,13 0 1,0 26,0 a13,13 0 1,0 -26,0 M22,-10 a13,13 0 1,0 26,0 a13,13 0 1,0 -26,0', fill: '#0c1813', col: 'ink', w: 2 }] },
            { t: 'arrow', x1: 750, y1: 262, x2: 750, y2: 195, col: 'blue' }, { t: 'text', x: 764, y: 200, s: '$N$', col: 'blue' }, { t: 'arrow', x1: 750, y1: 300, x2: 750, y2: 430, col: 'ink' }, { t: 'text', x: 764, y: 424, s: '$mg$' }, { t: 'text', x: 750, y: 475, s: 'centre is below', col: 'dim', al: 'c', px: 18 } ],
          w: ['The centre is below, so inwards means down: $mg - N = mv^2/r$', '$5000\\,\\text{N}$ is the resultant, not the normal force', '$9810\\,\\text{N}$ treats the car as if it were not turning', '$14\\,800\\,\\text{N}$ adds: that is a dip, with the centre above'],
          an: "A, four thousand eight hundred and ten. The centre is below, so the weight wins by five thousand newtons. B is that resultant. C forgets the curve. D is right for a dip, where the centre is above you." },
        { k: 'tip', h: 'Say who does the job', p: 'Write: "The horizontal component of the normal reaction provides the centripetal force." Name the real force, and say which part of it points to the centre.',
          n: "Exam tip: name the force that does the job. Friction, or the horizontal component of the normal reaction, provides the centripetal force." } ] },

      { t: 'Lean into it', sub: 'Banked roads and cones', s: [
        { k: 'draw', h: 'Tilt the road, and friction can rest',
          n: "Friction is hopeless on a wet road. So tilt the road. The normal force stays at right angles to the surface, so now it leans towards the centre. Split it in two. The upright part holds the car up: N cos theta equals m g. The sideways part turns it: N sine theta equals m v squared over r. Divide, and tan theta is v squared over r g.",
          items: [ ...B.items,
            { t: 'angle', x: B.at(-230)[0], y: B.at(-230)[1], r: 80, a0: 0, a1: aB, col: 'lime', at: 1.4 }, { t: 'text', x: B.at(-230)[0] + 92, y: B.at(-230)[1] - 18, s: '$\\theta$', col: 'lime', at: 1.4 },
            { t: 'arrow', x1: B.g[0], y1: B.g[1], x2: Ng[0], y2: Ng[1], col: 'blue', w: 4, at: 2 }, { t: 'text', x: Ng[0] - 12, y: Ng[1] - 14, s: '$N$', col: 'blue', al: 'r', at: 2 },
            { t: 'arrow', x1: B.g[0], y1: B.g[1], x2: B.g[0], y2: B.g[1] + N0 * Math.cos(aB), col: 'ink', at: 2 }, { t: 'text', x: B.g[0] + 12, y: B.g[1] + 158, s: '$mg$', at: 2 },
            { t: 'line', x1: B.g[0], y1: B.g[1], x2: B.g[0], y2: Ng[1], col: 'blue', w: 2, dash: [6, 6], at: 3 }, { t: 'line', x1: B.g[0], y1: Ng[1], x2: Ng[0], y2: Ng[1], col: 'blue', w: 2, dash: [6, 6], at: 3 },
            { t: 'text', x: B.g[0] + 12, y: 210, s: '$N\\cos\\theta$', col: 'blue', at: 4 }, { t: 'text', x: (B.g[0] + Ng[0]) / 2 + 6, y: Ng[1] - 20, s: '$N\\sin\\theta$', col: 'blue', al: 'l', at: 5 },
            { t: 'text', x: 620, y: 170, s: '$N\\cos\\theta = mg$', px: 24, at: 4 }, { t: 'text', x: 620, y: 245, s: '$N\\sin\\theta = \\dfrac{mv^2}{r}$', px: 24, at: 5 },
            { t: 'text', x: 620, y: 365, s: '$\\tan\\theta = \\dfrac{v^2}{rg}$', col: 'gold', px: 30, at: 6 }, { t: 'text', x: 50, y: 415, s: '$\\leftarrow$ the centre', col: 'dim', px: 17, at: 1 } ] },
        { k: 'draw', h: 'Too fast, or too slow',
          n: "That's one exact speed, the design speed. Go faster, and the car tends to slide up the bank. Friction points down the slope, and helps to turn it. At the limit friction is mu N, and the same two equations give the top speed. Go slower, and the car tends to slide down. Friction flips, and so do both signs in front of mu.",
          items: [ ...F2.items,
            { t: 'arrow', x1: Fg[0], y1: Fg[1], x2: Fg[0] + 150 * F2.n[0], y2: Fg[1] + 150 * F2.n[1], col: 'blue', w: 4, at: 0 }, { t: 'text', x: Fg[0] + 150 * F2.n[0] - 12, y: Fg[1] + 150 * F2.n[1] - 8, s: '$N$', col: 'blue', al: 'r', at: 0 },
            { t: 'arrow', x1: Fg[0], y1: Fg[1], x2: Fg[0], y2: Fg[1] + 165, at: 0, col: 'ink' }, { t: 'text', x: Fg[0] + 12, y: Fg[1] + 158, s: '$mg$', at: 0 },
            { t: 'arrow', x1: 452, y1: 286, x2: 515, y2: 257, col: 'gold', w: 2.6, at: 1, until: 4 }, { t: 'text', x: 385, y: 232, s: 'tends to climb', col: 'gold', px: 18, at: 1, until: 4 },
            { t: 'arrow', x1: F2.at(-56)[0], y1: F2.at(-56)[1] - 4, x2: F2.at(-165)[0], y2: F2.at(-165)[1] - 4, col: 'rose', w: 4, at: 2, until: 4 }, { t: 'text', x: F2.at(-150)[0], y: F2.at(-150)[1] - 50, s: '$F = \\mu N$', col: 'rose', al: 'c', at: 2, until: 4 },
            { t: 'text', x: 585, y: 185, s: '$\\dfrac{v_{\\max}^2}{rg} = \\dfrac{\\tan\\theta + \\mu}{1 - \\mu\\tan\\theta}$', px: 24, at: 3 },
            { t: 'arrow', x1: F2.at(60)[0], y1: F2.at(60)[1] - 4, x2: F2.at(165)[0], y2: F2.at(165)[1] - 4, col: 'rose', w: 4, at: 5 }, { t: 'text', x: F2.at(120)[0] - 8, y: F2.at(120)[1] - 40, s: '$F = \\mu N$', col: 'rose', al: 'c', at: 5 },
            { t: 'text', x: 585, y: 325, s: '$\\dfrac{v_{\\min}^2}{rg} = \\dfrac{\\tan\\theta - \\mu}{1 + \\mu\\tan\\theta}$', px: 24, at: 5.4 },
            { t: 'text', x: 585, y: 430, s: '$\\mu \\ge \\tan\\theta$: it can even park', col: 'dim', px: 19, at: 5.7 } ] },
        { k: 'calc', h: 'A banked bend with friction', q: 'A bend of radius $50\\,\\text{m}$ is banked so that a car at $15\\,\\text{m s}^{-1}$ needs no friction. With $\\mu = 0.40$, what is the greatest speed on it? What would it be on a flat bend? ($g = 9.81\\,\\text{m s}^{-2}$)',
          qn: 'A bend of radius fifty metres is banked so that fifteen metres per second needs no friction. If mu is zero point four, what is the top speed? And on a flat bend?',
          fig: [ ...F3.items, { t: 'arrow', x1: Hg[0], y1: Hg[1], x2: Hg[0] + 140 * F3.n[0], y2: Hg[1] + 140 * F3.n[1], col: 'blue', w: 4 }, { t: 'text', x: Hg[0] + 140 * F3.n[0] - 10, y: Hg[1] + 140 * F3.n[1] - 6, s: '$N$', col: 'blue', al: 'r' },
            { t: 'arrow', x1: Hg[0], y1: Hg[1], x2: Hg[0], y2: Hg[1] + 145, col: 'ink' }, { t: 'text', x: Hg[0] + 12, y: Hg[1] + 138, s: '$mg$' },
            
            { t: 'arrow', x1: F3.at(-56)[0], y1: F3.at(-56)[1] - 4, x2: F3.at(-150)[0], y2: F3.at(-150)[1] - 4, col: 'rose', w: 4, step: 1 }, { t: 'text', x: F3.at(-130)[0], y: F3.at(-130)[1] - 32, s: '$\\mu N$', col: 'rose', al: 'c', step: 1 } ],
          steps: [
            { s: '$\\tan\\theta = \\dfrac{v_0^2}{rg} = \\dfrac{225}{490.5} = 0.459,\\;\\; \\theta = 24.6^\\circ$', why: 'no friction at the design speed', n: "The design speed fixes the angle. Tan theta is v squared over r g, zero point four five nine, which is twenty four point six degrees." },
            { s: 'Top speed: friction $\\mu N$ points down the slope', why: 'the car is about to slide up', n: "At the top speed the car is about to slide up, so friction is mu N, pointing down the slope." },
            { s: '$v_{\\max}^2 = rg\\,\\dfrac{0.459 + 0.40}{1 - (0.40)(0.459)} = 516$', why: '$rg = 490.5\\,\\text{m}^2\\,\\text{s}^{-2}$', n: "Put that in, and v squared comes to five hundred and sixteen." },
            { s: '$v_{\\max} = 22.7\\,\\text{m s}^{-1}$; flat: $\\sqrt{\\mu g r} = 14.0\\,\\text{m s}^{-1}$', why: 'same tyres, same bend', n: "So twenty two point seven metres per second. Flat, root mu g r gives only fourteen. Same tyres, same friction." } ] },
        { k: 'draw', h: 'The conical pendulum',
          n: "Swing a bob in a level circle, and the string traces a cone. Same trick as the banked road. The upright part of the tension balances the weight. The sideways part supplies m r omega squared, with r equal to L sine theta. Sine theta cancels, so T is m omega squared L. Put that in the first equation, and L cos theta is g over omega squared.",
          items: [ ring(270, 390, 170, .24, 'dim', { at: 0 }), ...K1.items, { t: 'line', x1: 270, y1: 130, x2: 270, y2: 390, col: 'dim', w: 1.6, dash: [5, 6], at: 0 }, { t: 'line', x1: 235, y1: 128, x2: 305, y2: 128, col: 'ink', w: 4, at: 0 },
            { t: 'text', x: 560, y: 500, s: '$L$: string, $\\;\\theta$: from the vertical', col: 'dim', px: 18, at: 0.5 },
            { t: 'arrow', x1: K1.X, y1: K1.Y, x2: `${K1.X}+0.3*(270-${K1.X})`, y2: `${K1.Y}+0.3*(130-${K1.Y})`, col: 'blue', w: 4, at: 0 }, { t: 'arrow', x1: K1.X, y1: K1.Y, x2: K1.X, y2: `${K1.Y}+78`, col: 'ink', at: 0 },
            { t: 'text', x: 60, y: 130, s: 'blue: tension', col: 'blue', px: 18, at: 1 }, { t: 'text', x: 60, y: 156, s: 'white: weight', px: 18, at: 1 },
            { t: 'text', x: 560, y: 150, s: '$T\\cos\\theta = mg$', px: 24, at: 2 }, { t: 'text', x: 560, y: 215, s: '$T\\sin\\theta = m\\,(L\\sin\\theta)\\,\\omega^2$', px: 24, at: 3 },
            { t: 'text', x: 560, y: 290, s: '$T = m\\omega^2L$', col: 'blue', px: 26, at: 4 }, { t: 'text', x: 560, y: 380, s: '$L\\cos\\theta = \\dfrac{g}{\\omega^2}$', col: 'gold', px: 30, at: 5 },
            { t: 'brace', x1: 70, y1: 132, x2: 70, y2: 388, at: 6, until: 6 }, { t: 'text', x: 560, y: 455, s: 'its depth below the pivot', col: 'dim', px: 18, at: 5.5 } ].filter(i => i.t !== 'brace') },
        { k: 'q', q: 'Three bobs hang from the same point on strings of different lengths. All three go round as conical pendulums with the same $\\omega$. Which circles lowest?', qn: 'Three bobs hang from one point on strings of different lengths, and all go round at the same angular velocity. Which one circles lowest?',
          o: ['the one on the longest string', 'the one on the shortest string', 'the heaviest', 'none: all at the same level'], c: 3, a: 'All at the same level',
          w: ['Depth $= L\\cos\\theta = \\dfrac{g}{\\omega^2}$: no $L$ and no $m$ in it', 'A longer string swings out to a bigger $\\theta$, just enough to cancel its extra length', 'The mass cancels, as it does on a banked road'],
          an: "D. The depth below the pivot is g over omega squared, with no length and no mass in it. A longer string swings out to a bigger angle, just enough to cancel its extra length." },
        { k: 'draw', h: 'Three strings, one level',
          n: "Here they are. Three strings, three cones, one height. Spin faster, and they all rise together.",
          items: [ { t: 'line', x1: 420, y1: 123, x2: 540, y2: 123, w: 4, at: 0 }, ...[90, 205, 345].map((r, i) => ring(480, 405, r, .2, ['gold', 'lime', 'rose'][i], { at: 0.3 })), ...K3.flatMap(k => k.items),
            { t: 'line', x1: 480, y1: 125, x2: 480, y2: 405, col: 'dim', w: 1.6, dash: [5, 6], at: 1 }, { t: 'brace', x1: 80, y1: 125, x2: 80, y2: 405, at: 1.3 }, { t: 'text', x: 94, y: 265, s: '$\\dfrac{g}{\\omega^2}$', col: 'gold', px: 24, at: 1.3 } ] } ] },

      { t: 'Over the top', sub: 'Strings, rods and loops', s: [
        { k: 'draw', h: 'Two moments in a vertical circle',
          n: "Back to the stone. At the bottom the centre is above it, so the tension must beat the weight: T minus m g is m v squared over r. At the top the centre is below. Now the weight helps: T plus m g is m v squared over r. And the stone is slower there. It has climbed two r, and paid for it in kinetic energy.",
          items: [ { t: 'circle', x: 250, y: 315, r: 130, col: 'dim', w: 1.6, dash: [5, 7], at: 0 }, { t: 'circle', x: 250, y: 315, r: 4, fill: 'ink', at: 0 },
            { t: 'circle', x: 250, y: 445, r: 12, fill: 'gold2', col: 'gold2', at: 1 }, { t: 'arrow', x1: 250, y1: 433, x2: 250, y2: 335, col: 'blue', w: 4, at: 1 }, { t: 'text', x: 262, y: 375, s: '$T_b$', col: 'blue', at: 1 }, { t: 'arrow', x1: 250, y1: 457, x2: 250, y2: 515, at: 1, col: 'ink' }, { t: 'text', x: 262, y: 508, s: '$mg$', at: 1 },
            { t: 'text', x: 480, y: 430, s: 'bottom: $\\;T_b - mg = \\dfrac{mv_b^2}{r}$', px: 24, at: 1.4 },
            { t: 'circle', x: 250, y: 185, r: 12, fill: 'gold2', col: 'gold2', at: 2 }, { t: 'arrow', x1: 240, y1: 197, x2: 240, y2: 250, col: 'blue', w: 4, at: 3 }, { t: 'text', x: 228, y: 240, s: '$T_t$', col: 'blue', al: 'r', at: 3 }, { t: 'arrow', x1: 260, y1: 197, x2: 260, y2: 255, at: 3, col: 'ink' }, { t: 'text', x: 272, y: 245, s: '$mg$', at: 3 },
            { t: 'text', x: 480, y: 185, s: 'top: $\\;T_t + mg = \\dfrac{mv_t^2}{r}$', px: 24, at: 3.3 },
            { t: 'arrow', x1: 262, y1: 445, x2: 372, y2: 445, col: 'gold', at: 4 }, { t: 'text', x: 380, y: 445, s: '$v_b$', col: 'gold', at: 4 }, { t: 'arrow', x1: 238, y1: 185, x2: 178, y2: 185, col: 'gold', at: 4 }, { t: 'text', x: 168, y: 185, s: '$v_t$', col: 'gold', al: 'r', at: 4 },
            { t: 'brace', x1: 90, y1: 185, x2: 90, y2: 445, at: 5 }, { t: 'text', x: 78, y: 315, s: '$2r$', al: 'r', at: 5 }, { t: 'text', x: 480, y: 308, s: 'energy: $\\;v_b^2 = v_t^2 + 4gr$', col: 'gold', px: 24, at: 5 } ] },
        { k: 'eq', h: 'So that is where six comes from', lines: ['T_b - T_t = 2mg + \\frac{m(v_b^2 - v_t^2)}{r}', '\\frac{m(4gr)}{r} = 4mg', 'T_b - T_t = 6mg'], box: 2, at: [1, 2, 3],
          n: "Subtract the top from the bottom. The weight has changed sides, so it counts twice: two m g. Energy says the two squared speeds differ by four g r, and that's worth four m g more. Two and four make six. No speed, no radius." },
        { k: 'q', q: 'A stone of weight $4.0\\,\\text{N}$ is whirled in a vertical circle. The tension at the bottom is $50\\,\\text{N}$. At the top it is', qn: 'A stone weighing four newtons is whirled in a vertical circle. At the bottom the tension is fifty newtons. What is it at the top?',
          o: ['$26\\,\\text{N}$', '$42\\,\\text{N}$', '$46\\,\\text{N}$', '$50\\,\\text{N}$'], c: 0, a: '$50 - 6(4.0) = 26\\,\\text{N}$',
          w: ['$T_b - T_t = 6mg = 24\\,\\text{N}$, whatever the radius or the speed', '$42$ takes off $2mg$: it forgets that the stone is slower at the top', '$46$ takes off one weight, $50$ none at all'],
          an: "A, twenty six. Six weights less, and you didn't need the radius or the speed. B forgets that the stone slows as it climbs." },
        { k: 'draw', h: 'The slowest way over',
          n: "How slowly can it get over? Here's the tension against the angle, in weights. At a good speed it stays above zero. Slow down until it just touches zero at the top. Gravity does the whole job there: v squared is g r there, and five g r at the bottom. Slower still, and it would go negative. A string can't push, so it goes slack. A rod can push. So on a rod the ball only has to arrive: four g r at the bottom.",
          items: [ ...ax(G2, [90, 180, 270, 360], [-1, 2, 5, 8], { at: 1 }), cv(G2, x => 5 + 3 * cosd(x), 'blue', { at: 2, dur: 2.5 }), ...[[5, 'blue', 2, 3], [3, 'gold2', 3, 5], [2, 'rose', 5]].map(([a, col, at, until]) => ({ t: 'mover', x: `${G2.x}+${G2.w / 360}*(${ANG})`, y: `${gy(G2, 0)}-${(G2.h / 11).toFixed(3)}*(${a}+3*cos((${ANG})*pi/180))`, r: 8, col, at, ...(until ? { until } : {}) })),
            { t: 'text', x: 124, y: 112, s: 'tension ÷ weight', col: 'dim', px: 17, at: 1 }, { t: 'text', x: 625, y: 446, s: 'angle from the', col: 'dim', px: 17, at: 1 }, { t: 'text', x: 625, y: 470, s: 'bottom (degrees)', col: 'dim', px: 17, at: 1 },
            { t: 'text', x: 625, y: 150, s: '$v_b^2 = 7gr$', col: 'blue', px: 22, at: 2 },
            cv(G2, x => 3 + 3 * cosd(x), 'gold', { at: 3, dur: 2 }), { t: 'circle', x: gx(G2, 180), y: gy(G2, 0), r: 11, col: 'gold2', at: 3.6 },
            { t: 'text', x: 625, y: 210, s: '$v_b^2 = 5gr$: $\\;v_t^2 = gr$', col: 'gold', px: 22, at: 4 }, { t: 'text', x: 625, y: 242, s: 'least for a string', col: 'gold', px: 18, at: 4.3 },
            cv(G2, x => 2 + 3 * cosd(x), 'rose', { at: 5, dur: 2 }), { t: 'text', x: gx(G2, 180), y: gy(G2, -1) + 22, s: 'slack', col: 'rose', al: 'c', px: 18, at: 6 },
            { t: 'text', x: 625, y: 305, s: '$v_b^2 = 4gr$: $\\;v_t = 0$', col: 'rose', px: 22, at: 8 }, { t: 'text', x: 625, y: 337, s: 'least for a rod', col: 'rose', px: 18, at: 8.2 } ] },
        { k: 'draw', h: 'Loop the loop',
          n: "A track is like a string: it can only push inwards. Let a block go level with the top of the loop, two radii up. It never gets there. It peels off, because at the top it would still need v squared equal to g R. That takes another half radius of height. So start at two and a half radii, and it just gets round.",
          items: [ { t: 'path', pts: track, col: 'ink', w: 3, at: 0, dur: 2.4 },
            { t: 'line', x1: startX(2 * R), y1: FL - 2 * R, x2: LX, y2: FL - 2 * R, col: 'dim', w: 1.4, dash: [6, 7], at: 1 }, { t: 'text', x: 745, y: FL - 2 * R + 4, s: '$2R$', at: 1 },
            { t: 'mover', x: L1.x, y: L1.y, r: 9, at: 1, until: 5 }, { t: 'text', x: 770, y: 340, s: 'peels off', col: 'rose', at: 3, until: 5 },
            { t: 'text', x: 430, y: 122, s: 'top: $v^2 \\ge gR$, so $2g(h - 2R) \\ge gR$', px: 22, at: 3.5 },
            { t: 'line', x1: startX(2.5 * R), y1: FL - 2.5 * R, x2: 735, y2: FL - 2.5 * R, col: 'gold', w: 1.6, dash: [6, 7], at: 5 }, { t: 'text', x: 745, y: FL - 2.5 * R, s: '$h = \\tfrac52R$', col: 'gold', px: 24, at: 5 },
            { t: 'mover', x: L2.x, y: L2.y, r: 9, at: 5 } ] },
        { k: 'q', q: 'A small ball on a light rod of length $0.40\\,\\text{m}$ swings in a vertical circle about the other end. The least speed at the bottom that takes it over the top is ($g = 9.81\\,\\text{m s}^{-2}$)', qn: 'A small ball on a light rod, zero point four metres long, swings in a vertical circle. What is the least speed at the bottom that takes it over the top?',
          o: ['$1.98\\,\\text{m s}^{-1}$', '$2.80\\,\\text{m s}^{-1}$', '$3.96\\,\\text{m s}^{-1}$', '$4.43\\,\\text{m s}^{-1}$'], c: 2, a: '$v_b = \\sqrt{4gr} = 3.96\\,\\text{m s}^{-1}$',
          w: ['A rod can push, so $v_t$ may fall to zero: $\\tfrac12v_b^2 = g(2r)$', '$4.43$ is $\\sqrt{5gr}$, for a string', '$2.80$ is $\\sqrt{2gr}$: it climbs only to the level of the axle', '$1.98$ is $\\sqrt{gr}$, the speed a string needs at the top'],
          an: "C. A rod can push, so it only has to reach the top: v squared is four g r. D is for a string. B only gets it level with the axle, and A is what a string needs at the top." } ] },

      { t: 'Harder than it looks', sub: 'Brakes, and a peg', s: [
        { k: 'calc', h: 'Braking on a bend', q: 'A car on a flat bend of radius $100\\,\\text{m}$ is moving at $20\\,\\text{m s}^{-1}$ and slowing down at $3.0\\,\\text{m s}^{-2}$. What is its acceleration, and what is the least $\\mu$ that stops it skidding? ($g = 9.81\\,\\text{m s}^{-2}$)',
          qn: 'A car on a flat bend of radius one hundred metres is moving at twenty metres per second, and braking at three metres per second squared. What is its acceleration, and what coefficient of friction does it need?',
          fig: (() => { const a = .78, c = [590, 462], p = [c[0] + 250 * Math.cos(a), c[1] - 250 * Math.sin(a)], e = [-Math.cos(a), Math.sin(a)], k = [Math.sin(a), Math.cos(a)], M = 34, q = [p[0] + 4 * M * e[0], p[1] + 4 * M * e[1]], m = [p[0] + 3 * M * k[0], p[1] + 3 * M * k[1]], z = [q[0] + 3 * M * k[0], q[1] + 3 * M * k[1]], arc = r => range(40, t => [c[0] + r * Math.cos(.02 + 1.5 * t), c[1] - r * Math.sin(.02 + 1.5 * t)]); return [
            { t: 'path', pts: arc(222), col: 'dim', w: 2 }, { t: 'path', pts: arc(278), col: 'dim', w: 2 }, { t: 'circle', x: c[0], y: c[1], r: 5, fill: 'ink' }, { t: 'art', x: p[0], y: p[1], rot: -90 - a * 180 / PI, paths: CAR },
            { t: 'arrow', x1: p[0] - 26 * k[0], y1: p[1] - 26 * k[1], x2: p[0] - 105 * k[0], y2: p[1] - 105 * k[1], col: 'gold' }, { t: 'text', x: p[0] - 112 * k[0] - 10, y: p[1] - 112 * k[1], s: '$v$', col: 'gold', al: 'r' },
            { t: 'arrow', x1: p[0], y1: p[1], x2: q[0], y2: q[1], col: 'violet', w: 4, step: 0 }, { t: 'text', x: q[0] - 8, y: q[1] - 20, s: '$4.0$', col: 'violet', al: 'r', step: 0 },
            { t: 'arrow', x1: p[0], y1: p[1], x2: m[0], y2: m[1], col: 'gold2', w: 4, step: 1 }, { t: 'text', x: m[0] + 10, y: m[1] - 14, s: '$3.0$', col: 'gold2', step: 1 },
            { t: 'line', x1: q[0], y1: q[1], x2: z[0], y2: z[1], col: 'dim', w: 1.6, dash: [6, 6], step: 2 }, { t: 'line', x1: m[0], y1: m[1], x2: z[0], y2: z[1], col: 'dim', w: 1.6, dash: [6, 6], step: 2 }, { t: 'arrow', x1: p[0], y1: p[1], x2: z[0], y2: z[1], col: 'rose', w: 4, step: 2 }, { t: 'text', x: z[0] - 4, y: z[1] + 24, s: '$5.0$', col: 'rose', al: 'c', px: 22, step: 2 }]; })(),
          steps: [
            { s: 'Inwards: $\\dfrac{v^2}{r} = \\dfrac{400}{100} = 4.0\\,\\text{m s}^{-2}$', why: 'this part turns the car', n: "Turning takes v squared over r, inwards: four." },
            { s: 'Along the road: $3.0\\,\\text{m s}^{-2}$, backwards', why: 'this part changes the speed', n: "Braking is three, backwards along the road, at right angles to the first." },
            { s: '$a = \\sqrt{4.0^2 + 3.0^2} = 5.0\\,\\text{m s}^{-2}$', why: 'perpendicular parts: Pythagoras, not a sum', n: "Pythagoras gives five metres per second squared, not seven." },
            { s: '$\\mu mg \\ge ma \\;\\Rightarrow\\; \\mu \\ge \\dfrac{5.0}{9.81} = 0.51$', why: 'friction supplies all of it', n: "Friction supplies all of it, so mu must be at least zero point five one. Without the braking, zero point four one would do. That's why you brake before the bend." } ] },
        { k: 'calc', h: 'The pendulum and the peg', q: 'A ball on a string of length $L = 0.80\\,\\text{m}$ is let go with the string taut and level. A peg sits a distance $d$ straight below the pivot. What is the least $d$ for which the ball makes a full circle round the peg?',
          qn: 'A ball is let go with its string taut and level. A peg, a distance d below the pivot, catches the string. What is the least d for a full circle round the peg?',
          fig: [ { t: 'line', x1: 630, y1: 148, x2: 730, y2: 148, w: 4 }, { t: 'path', pts: range(30, q => [PV[0] + PL * Math.sin(PI / 2 * (1 - q)), PV[1] + PL * Math.cos(PI / 2 * (1 - q))]), col: 'dim', w: 1.4, dash: [5, 7] }, { t: 'circle', x: PG[0], y: PG[1], r: PR, col: 'dim', w: 1.4, dash: [5, 7] },
            { t: 'arrow', x1: PV[0], y1: PV[1], x2: peg[2], y2: peg[3], col: 'ink', w: 2, hs: .01 }, { t: 'arrow', x1: peg[2], y1: peg[3], x2: peg[0], y2: peg[1], col: 'ink', w: 2, hs: .01 }, { t: 'circle', x: PG[0], y: PG[1], r: 6, fill: 'rose', col: 'rose' }, { t: 'mover', x: peg[0], y: peg[1], r: 11 },
            { t: 'brace', x1: 572, y1: PV[1], x2: 572, y2: PG[1] - 8 }, { t: 'text', x: 582, y: 205, s: '$d$' }, { t: 'text', x: 680, y: 420, s: 'small circle: $r = L - d$', al: 'c', px: 18, step: 0 } ],
          steps: [
            { s: 'Round the peg the radius is $r = L - d$', why: 'the peg takes over as the centre', n: "Now the peg is the centre, and the radius is only L minus d." },
            { s: 'At the bottom: $v_b^2 = 2gL$', why: 'it has fallen $L$; the peg does no work', n: "At the bottom the ball has fallen the full length L, so v squared is two g L. Meeting the peg doesn't change that, because the peg does no work." },
            { s: 'A string needs $v_b^2 \\ge 5gr$: $\\;2gL \\ge 5g(L - d)$', why: 'the vertical-circle rule, with the small radius', n: "To get over on a string, it needs at least five g r, with the small radius. So two g L must be at least five g times L minus d." },
            { s: '$d \\ge \\tfrac35L = 0.48\\,\\text{m}$', why: 'not the $\\tfrac12L$ that energy alone suggests', n: "So d is at least three fifths of L, forty eight centimetres. From height alone you'd say half, but it must reach the top with speed to spare." } ] } ] },

      { t: 'Olympiad corner and exam practice', sub: 'A dome, a hoop and a roller coaster', s: [
        { k: 'draw', h: 'Sliding off a smooth dome',
          n: "A small block starts to slide from the top of a smooth dome. Where does it leave? By angle theta it has dropped R times one minus cos theta, which gives its speed. Along the radius, m g cos theta pulls in and N pushes out. So N is m g times three cos theta minus two. That hits zero when cos theta is two thirds, at forty eight degrees. Any dome, any mass, any planet.",
          items: [ { t: 'path', pts: range(60, q => [DX + DR * Math.cos(PI * (1 - q)), DY - DR * Math.sin(PI * q)]), close: true, col: 'ink', fill: 'rgba(159,179,164,.14)', w: 3, at: 0 }, { t: 'line', x1: 30, y1: DY, x2: 930, y2: DY, col: 'dim', w: 2, at: 0 },
            { t: 'arrow', x1: dome.x, y1: dome.y, x2: dome.nx, y2: dome.ny, col: 'blue', w: 4, at: 0 }, { t: 'mover', x: dome.x, y: dome.y, r: 10, at: 0 },
            { t: 'line', x1: DX, y1: DY, x2: DX, y2: DY - DR, col: 'dim', w: 1.4, dash: [6, 6], at: 2 }, { t: 'line', x1: DX, y1: DY, x2: DX + DR * Math.sqrt(5) / 3, y2: DY - DR * 2 / 3, col: 'lime', w: 1.8, at: 2 }, { t: 'angle', x: DX, y: DY, r: 60, a0: PI / 2, a1: PI / 2 - Math.acos(2 / 3), col: 'lime', at: 2 }, { t: 'text', x: DX + 26, y: DY - 82, s: '$\\theta$', col: 'lime', at: 2 },
            { t: 'text', x: 570, y: 140, s: '$v^2 = 2gR(1 - \\cos\\theta)$', col: 'gold', px: 22, at: 2.3 }, { t: 'text', x: 570, y: 205, s: '$mg\\cos\\theta - N = \\dfrac{mv^2}{R}$', px: 22, at: 3 }, { t: 'text', x: 570, y: 280, s: '$N = mg(3\\cos\\theta - 2)$', col: 'blue', px: 24, at: 4 }, { t: 'text', x: 570, y: 360, s: '$\\cos\\theta = \\tfrac23,\\;\\; \\theta = 48.2^\\circ$', col: 'lime', px: 26, at: 5 } ] },
        { k: 'tip', oly: true, h: 'When g goes missing', p: 'Energy gives $v^2 = g \\times$ (a length). Let the contact force be zero and the radial equation says $v^2 = g \\times$ (a length) too. So $g$ cancels: dome $\\cos\\theta = \\tfrac23$, loop $\\tfrac52R$, peg $\\tfrac35L$. They are pure geometry.',
          n: "Energy gives v squared as g times a length. Losing contact gives v squared as g times another length. So g cancels, and the dome, the loop and the peg are pure geometry." },
        { k: 'draw', h: 'A bead on a spinning hoop',
          n: "Last one. A bead slides freely on a smooth hoop, which spins about its vertical diameter. Sitting still at angle theta, it's a conical pendulum, with the hoop's push for the tension. So cos theta is g over omega squared R. But a cosine can't be more than one. Below a certain speed there's no such angle, and the bead stays at the bottom. Now spin it up. Nothing, nothing, and then at one critical speed it starts to climb.",
          items: [ { t: 'circle', x: HX, y: HY, r: HR, col: 'ink', w: 3, at: 1 }, { t: 'line', x1: HX, y1: 112, x2: HX, y2: 530, col: 'dim', w: 1.8, dash: [8, 7], at: 1 }, { t: 'path', pts: range(30, q => { const a = -.4 * PI + 1.7 * PI * q; return [HX + 34 * Math.cos(a), 128 + 9 * Math.sin(a)]; }), col: 'gold', w: 2.6, at: 1.2 }, { t: 'text', x: HX + 44, y: 124, s: '$\\omega$', col: 'gold', at: 1.2 },
            { t: 'circle', x: HX + HR * Math.sin(aS), y: HY + HR * Math.cos(aS), r: 11, fill: 'gold2', col: 'gold2', at: 2, until: 5 }, { t: 'arrow', x1: HX + HR * Math.sin(aS), y1: HY + HR * Math.cos(aS), x2: HX + 60 * Math.sin(aS), y2: HY + 60 * Math.cos(aS), col: 'blue', w: 4, at: 2, until: 5 }, { t: 'text', x: HX + 84, y: HY + 24, s: '$N$', col: 'blue', at: 2, until: 5 }, { t: 'line', x1: HX, y1: HY, x2: HX + HR * Math.sin(aS), y2: HY + HR * Math.cos(aS), col: 'dim', w: 1.4, dash: [5, 6], at: 2, until: 5 },
            { t: 'angle', x: HX, y: HY, r: 44, a0: -PI / 2, a1: -PI / 2 + aS, col: 'lime', at: 2, until: 5 }, { t: 'text', x: HX + 16, y: HY + 62, s: '$\\theta$', col: 'lime', at: 2, until: 5 }, { t: 'arrow', x1: HX + HR * Math.sin(aS), y1: HY + HR * Math.cos(aS), x2: HX + HR * Math.sin(aS), y2: HY + HR * Math.cos(aS) + 75, at: 2, until: 5, col: 'ink' }, { t: 'text', x: HX + HR * Math.sin(aS) + 12, y: HY + HR * Math.cos(aS) + 68, s: '$mg$', at: 2, until: 5 },
            { t: 'text', x: 520, y: 135, s: '$\\cos\\theta = \\dfrac{g}{\\omega^2R}$', col: 'gold', px: 26, at: 3 }, { t: 'text', x: 770, y: 135, s: '$\\omega^2 > \\dfrac{g}{R}$', px: 22, at: 4 },
            { t: 'circle', x: HX, y: HY + HR, r: 11, fill: 'gold2', col: 'gold2', at: 5, until: 6 },
            { t: 'mover', x: `${HX}+${HR}*sqrt(abs(1-1/${QM}^2))`, y: `${HY}+${HR}/${QM}`, r: 11, at: 6 }, { t: 'mover', x: `${HX}-${HR}*sqrt(abs(1-1/${QM}^2))`, y: `${HY}+${HR}/${QM}`, r: 5, col: 'dim', at: 6 },
            ...ax(G3, [1, 2, 3, 4], [30, 60, 90], { at: 6 }), cv(G3, x => Math.acos(1 / Math.max(1, x)) * 180 / PI, 'lime', { at: 6, dur: 1.5 }), { t: 'mover', x: `${G3.x}+${G3.w / 4}*${Q}`, y: `${G3.y + G3.h}-${(G3.h / 95).toFixed(4)}*acos(1/${QM})*180/pi`, r: 8, at: 6 }, { t: 'text', x: 552, y: 205, s: '$\\theta$ in degrees', col: 'dim', px: 17, at: 6 }, { t: 'text', x: 880, y: 522, s: '$\\omega^2R/g$', col: 'dim', al: 'r', px: 18, at: 6 } ] },
        { k: 'xq', ctx: 'A roller-coaster car of mass $500\\,\\text{kg}$ starts from rest at height $30\\,\\text{m}$ and runs, without friction, round the inside of a vertical loop of radius $10\\,\\text{m}$ whose lowest point is at ground level. ($g = 9.81\\,\\text{m s}^{-2}$)',
          ctxn: 'A five hundred kilogram roller coaster car starts from rest at thirty metres, and runs without friction round a loop of radius ten metres.',
          fig: [ { t: 'path', pts: [].concat(range(40, q => [640 + 90 * q, 512 - 129 * (1 - q) * (1 - q)]), [[790, 512]], range(80, q => [790 + 43 * Math.sin(TAU * q), 469 + 43 * Math.cos(TAU * q)]), [[850, 512]]), w: 3 }, { t: 'circle', x: 645, y: 378, r: 8, fill: 'gold2', col: 'gold2' }, { t: 'text', x: 662, y: 384, s: '$30\\,\\text{m}$', px: 18 }, { t: 'text', x: 790, y: 408, s: 'radius $10\\,\\text{m}$', al: 'c', px: 17 } ],
          parts: [
            { q: 'By considering the forces at the top of the loop, show that the car stays on the track there only if its speed is at least $\\sqrt{gR}$.', qn: 'Show that its speed at the top must be at least root g R.', m: 3,
              a: ['B1 At the top the weight and the track\'s normal force $N$ both act downwards, towards the centre', 'M1 $mg + N = \\dfrac{mv^2}{R}$', 'A1 The track can only push, so $N \\ge 0$, which needs $v^2 \\ge gR$'],
              an: "One mark for both forces acting down, towards the centre. Method: m g plus N equals m v squared over R. Then the track can only push, so N isn't negative, and v squared is at least g R." },
            { q: 'Find the speed of the car at the top of the loop and the force the track exerts on it there.', qn: 'Find its actual speed there, and the force from the track.', m: 4,
              a: ['M1 It has dropped $30 - 20 = 10\\,\\text{m}$: $\\tfrac12v^2 = g(10)$', 'A1 $v = 14.0\\,\\text{m s}^{-1}$', 'M1 $N = \\dfrac{mv^2}{R} - mg = 9810 - 4905$', 'A1 $N = 4.9\\times10^{3}\\,\\text{N}$, downwards'],
              an: "It has dropped ten metres, so v squared is two g times ten: fourteen point zero metres per second. Then N is m v squared over R minus m g: four thousand nine hundred newtons, downwards." },
            { q: 'Find the least starting height.', qn: 'And find the least starting height.', m: 2,
              a: ['M1 $2g(h - 2R) = gR$', 'A1 $h = \\tfrac52R = 25\\,\\text{m}$'], an: "Set two g times h minus two R equal to g R. So h is two and a half R, twenty five metres." } ] },
        { k: 'sum', p: ['$a = \\dfrac{v^2}{r} = r\\omega^2$, always towards the centre', 'Real forces only: their inward sum is $\\dfrac{mv^2}{r}$', 'Flat $v^2 = \\mu gr$; banked $\\tan\\theta = \\dfrac{v^2}{rg}$; cone $L\\cos\\theta = \\dfrac{g}{\\omega^2}$', 'Vertical: $T_b - T_t = 6mg$; $v_b^2 = 5gr$ for a string, $4gr$ for a rod; loop $h = \\tfrac52R$', 'Dome: leaves at $\\cos\\theta = \\tfrac23$. Hoop: climbs once $\\omega^2 > \\dfrac{g}{R}$'],
          n: "So, the whole topic in two moves. At the point you care about, add up the real forces towards the centre and set them equal to m v squared over r. To get from one point to another, use energy. Bends, cones, loops, domes and hoops are all those two moves." } ] },
    ],
  });
})();
