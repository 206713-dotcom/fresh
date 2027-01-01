// Classical Mechanics, topic 5 — Least action, and what never changes: one long lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: the best curve and the thing that moves gold, its rival blue, the score (time, length, action) violet, what stays constant lime, trouble rose.
(function () {
  const PI = Math.PI, cos = Math.cos, sin = Math.sin;
  // 0 → 1 evenly between the seconds a and b (the kit has no min or max)
  const ramp = (a, b, t) => `((abs(${t || 't'}-${a})-abs(${t || 't'}-${b})+${b - a})/${2 * (b - a)})`;
  // a curve that may move: n short lines, X and Y give an expression in t for u from 0 to 1
  const mv = (n, X, Y, o) => Array.from({ length: n }, (_, i) => Object.assign({ t: 'line', x1: X(i / n), y1: Y(i / n), x2: X((i + 1) / n), y2: Y((i + 1) / n), col: 'gold', w: 3, dur: .1 }, o));
  const arc = (n, X, Y) => Array.from({ length: n + 1 }, (_, i) => [X(i / n), Y(i / n)]);
  const T = (x, y, s, o) => Object.assign({ t: 'text', x, y, s, px: 18 }, o);
  const ln = (x1, y1, x2, y2, o) => Object.assign({ t: 'line', x1, y1, x2, y2 }, o);

  // the race: 180 pixels to a metre, a = 1 m, slowed four times, run again every 7 s
  const RX = 150, RY = 125, M = 180, U = '(t-7*floor(t/7))', fr = `${ramp(0, 4.756, U)}^2`, th = `(${PI}*${ramp(0, 4.012, U)})`;
  const slide = arc(60, u => RX + M * (u * PI - sin(u * PI)), u => RY + M * (1 - cos(u * PI)));
  // the rolling wheel under a ceiling, radius 108, one turn in 9 s
  const W = 108, WX = 140, WY = 128, tw = `(${2 * PI}*${ramp(0, 9)})`;
  const arch = arc(80, u => WX + W * (u * 2 * PI - sin(u * 2 * PI)), u => WY + W * (1 - cos(u * 2 * PI)));
  // the bowl: a = 130, beads let go at three places; cos(θ/2) swings like a spring, a quarter swing in 2.6 s
  const B = 130, BX = 72, BY = 140, bt = h => `(2*acos(${cos(h / 2).toFixed(5)}*cos(${(PI / 5.2).toFixed(5)}*t)))`;
  const bowl = arc(80, u => BX + B * (u * 2 * PI - sin(u * 2 * PI)), u => BY + B * (1 - cos(u * 2 * PI)));
  const bead = (h, col) => ({ t: 'mover', x: `${BX}+${B}*(${bt(h)}-sin(${bt(h)}))`, y: `${BY}+${B}*(1-cos(${bt(h)}))`, r: 11, col, at: 1 });
  // the globe, seen from above latitude 32°: two places on the 50th parallel, 90° apart
  const GR = 185, GX = 300, GY = 318, tilt = 32 * PI / 180;
  const pr = (la, lo) => [GX + GR * cos(la) * sin(lo), GY - GR * (sin(la) * cos(tilt) - cos(la) * cos(lo) * sin(tilt))];
  const L50 = 50 * PI / 180, par = arc(40, u => pr(L50, (u - .5) * PI / 2)[0], u => pr(L50, (u - .5) * PI / 2)[1]);
  const gcp = u => { const d = Math.acos(sin(L50) ** 2), v = lo => [cos(L50) * sin(lo), sin(L50), cos(L50) * cos(lo)], p = v(-PI / 4), q = v(PI / 4), a = sin((1 - u) * d) / sin(d), b = sin(u * d) / sin(d), r = [0, 1, 2].map(i => a * p[i] + b * q[i]); return pr(Math.asin(r[1]), Math.atan2(r[0], r[2])); };
  const gc = arc(40, u => gcp(u)[0], u => gcp(u)[1]);
  // the rest of the same great circle, round the back
  const back = (() => { const d = Math.acos(sin(L50) ** 2), P = []; for (let i = 0; i <= 90; i++) P.push(gcp((d + (2 * PI - d) * i / 90) / d)); return P; })();
  const visible = (la, n, f) => { const P = []; for (let i = 0; i <= n; i++) { const lo = -PI + 2 * PI * i / n; if (sin(la) * sin(tilt) + cos(la) * cos(lo) * cos(tilt) > 0) P.push(pr(la, lo)); } return P; };
  const merid = lo => { const P = []; for (let i = 0; i <= 60; i++) { const la = -PI / 2 + PI * i / 60; if (sin(la) * sin(tilt) + cos(la) * cos(lo) * cos(tilt) > 0) P.push(pr(la, lo)); } return P; };
  // a curve of one turn of latitude λ and longitude from u (0…1) in expressions, for the two travellers
  const sx = (A, k) => A[k], run = (P, s) => { const n = 8, Q = Array.from({ length: n + 1 }, (_, i) => P[Math.round(i * (P.length - 1) / n)]); return [0, 1].map(c => `${Q[0][c].toFixed(1)}` + Q.slice(1).map((q, i) => `+(${(q[c] - Q[i][c]).toFixed(1)})*${ramp(+(s * i / n).toFixed(3), +(s * (i + 1) / n).toFixed(3), '(t-8*floor(t/8))')}`).join('')); };
  const go1 = run(gc, 6.01), go2 = run(par, 6.43);
  // three ways to hang 640 pixels of chain from hooks 400 apart
  const CA = 113.832, ch = Math.cosh, hang = arc(60, u => 430 + 400 * (u - .5), u => 150 + CA * (ch(1.75698) - ch(400 * (u - .5) / CA)));
  // the soap film: u from 0 to 1.1997 is how far it is pinched; rings of radius 165
  const SR = 165, SX = 270, SY = 318, uu = `(0.05+1.1497*${ramp(0, 9)})`;
  const ringD = `M22 0A22 ${SR} 0 1 1 -22 0A22 ${SR} 0 1 1 22 0Z`;
  const film = sg => mv(16, s => `${SX}+${SR}*${uu}*${(2 * s - 1).toFixed(4)}/cosh(${uu})`, s => `${SY}${sg}${SR}*cosh(${uu}*${(2 * s - 1).toFixed(4)})/cosh(${uu})`, { col: 'gold', at: 1, until: 4 });
  // the thrown ball: 1 s in the air, heights scaled by k; graph box 90,130 400 × 350, y from 0 to 2.6 m
  const kk = '(1-0.98*cos(0.75*t))', AX = u => 90 + 380 * u, AY = h => 490 - 135 * h, H1 = u => 4.905 * u * (1 - u);
  // Kepler: eccentric anomaly by feeding the equation back into itself
  const E = (m, e) => { let s = m; for (let i = 0; i < 6; i++) s = `(${m}+${e}*sin(${s}))`; return s; };
  const kep = (x, y, a, e, w, o) => ({ t: 'mover', x: `${x}+${a}*(cos(${E(`(${w}*t)`, e)})-${e})`, y: `${y}-${(a * Math.sqrt(1 - e * e)).toFixed(2)}*sin(${E(`(${w}*t)`, e)})`, r: 9, ...o });
  const ell = (x, y, a, e) => arc(72, u => x + a * (cos(2 * PI * u) - e), u => y - a * Math.sqrt(1 - e * e) * sin(2 * PI * u));
  // the creeping orbit
  const GAM = .965, T0 = .68, ROS = arc(900, u => { const p = u * 12 * PI / GAM; return 390 + 124 / (1 + .5 * cos(GAM * p)) * cos(p - T0); }, u => { const p = u * 12 * PI / GAM; return 312 - 124 / (1 + .5 * cos(GAM * p)) * sin(p - T0); });
  const turn = `(-0.68+${(12 * PI / GAM - 12 * PI).toFixed(4)}*${ramp(0, 14)})`;

  BVL.add('cm-t5', {
    title: 'Least action, and what never changes',
    intro: 'Ask which whole curve is best, and one equation answers for slides, chains, soap films and every motion there is. Then the payoff: whatever nature does not notice, something else cannot change.',
    chapters: [
      { t: 'The long way wins', sub: 'Two beads, one finish line', s: [
        { k: 'draw', h: 'Let them go together',
          n: "Two slides, from the same high point to the same low one. One is dead straight. The other dips first, and goes the longer way round. Let a bead go on each, slowed down four times. The long way wins, by about two tenths of a second. So of all the curves there are, which is best?",
          items: [
            { t: 'circle', x: RX, y: RY, r: 6, fill: 'ink', at: 0 }, { t: 'circle', x: RX + M * PI, y: RY + 2 * M, r: 6, fill: 'ink', at: 0.4 },
            { t: 'brace', x1: 112, y1: RY, x2: 112, y2: RY + 2 * M, at: 0.5 }, T(98, 305, '2 m', { al: 'r', at: 0.5 }),
            ln(RX, RY, RX + M * PI, RY + 2 * M, { col: 'blue', w: 4, at: 1 }), T(470, 290, 'dead straight, 3.72 m', { col: 'blue', at: 1 }),
            { t: 'path', pts: slide, col: 'gold', w: 4, at: 2 }, T(208, 420, 'dips first,', { col: 'gold', at: 2 }), T(208, 446, '4.00 m', { col: 'gold', at: 2 }),
            { t: 'mover', x: `${RX}+${M * PI}*${fr}`, y: `${RY}+${2 * M}*${fr}`, r: 12, col: 'blue', at: 3 },
            { t: 'mover', x: `${RX}+${M}*(${th}-sin(${th}))`, y: `${RY}+${M}*(1-cos(${th}))`, r: 12, col: 'gold2', at: 3 },
            T(745, 440, '$1.00\\,\\text{s}$', { col: 'gold', px: 24, at: 4 }), T(745, 485, '$1.19\\,\\text{s}$', { col: 'blue', px: 24, at: 4 }) ] },
        { k: 'pts', h: 'By the end you can',
          p: ['Say what a stationary curve is, and use the missing variable', 'Find the quickest slide, a hanging chain, and where a soap film snaps', 'Get Newton\'s law from one number, the action', 'Turn a symmetry into a conserved quantity', 'Scale an orbit without solving it'],
          n: "Every motion in mechanics answers a question of that kind. Use it well, and you can say what never changes without solving anything." } ] },

      { t: 'Scoring a whole curve', sub: 'The flat spot, and a variable that is missing', s: [
        { k: 'draw', h: 'A curve goes in, a number comes out',
          n: "Call it a functional: a machine that eats a whole curve and hands back one number. Feed our slides to the length machine. The straight one wins. In the time machine, the order flips. So best means nothing until you name the score.",
          items: [
            ln(70, 180, 230, 280, { col: 'blue', w: 4, at: 0 }), { t: 'path', pts: slide.map(p => [70 + (p[0] - RX) * .2829, 350 + (p[1] - RY) * .2829]), col: 'gold', w: 4, at: 0 },
            { t: 'boxes', px: 20, list: [{ x: 480, y: 220, w: 210, h: 84, s: 'length machine', col: 'violet', at: 1 }, { x: 480, y: 410, w: 210, h: 84, s: 'time machine', col: 'violet', at: 3 }] },
            { t: 'arrow', x1: 250, y1: 225, x2: 362, y2: 205, col: 'blue', w: 2, at: 1 }, { t: 'arrow', x1: 250, y1: 380, x2: 362, y2: 238, col: 'gold', w: 2, at: 1 },
            { t: 'arrow', x1: 250, y1: 245, x2: 362, y2: 388, col: 'blue', w: 2, at: 3 }, { t: 'arrow', x1: 250, y1: 400, x2: 362, y2: 420, col: 'gold', w: 2, at: 3 },
            { t: 'arrow', x1: 598, y1: 220, x2: 660, y2: 220, col: 'violet', w: 2, at: 2 }, { t: 'arrow', x1: 598, y1: 410, x2: 660, y2: 410, col: 'violet', w: 2, at: 3.5 },
            T(680, 202, '$3.72\\,\\text{m}$', { col: 'blue', px: 24, at: 2 }), T(680, 242, '$4.00\\,\\text{m}$', { col: 'gold', px: 24, at: 2 }), T(800, 202, 'wins', { col: 'lime', at: 2 }),
            T(680, 392, '$1.19\\,\\text{s}$', { col: 'blue', px: 24, at: 3.5 }), T(680, 432, '$1.00\\,\\text{s}$', { col: 'gold', px: 24, at: 3.5 }), T(800, 432, 'wins', { col: 'lime', at: 3.5 }),
            T(480, 505, '$S[y]=\\int F(x,y,y\')\\,dx$', { al: 'c', px: 24, at: 4 }) ] },
        { k: 'draw', h: 'Wiggle it and watch the score',
          n: "How do you find the best of infinitely many curves? Take one, pin both ends, and add a wiggle of size epsilon. Watch the length as epsilon goes through zero. Right there the graph is flat. A tiny wiggle costs nothing, to first order. Curves like that are called stationary.",
          items: [
            { t: 'circle', x: 90, y: 310, r: 7, fill: 'ink', at: 0.5 }, { t: 'circle', x: 450, y: 310, r: 7, fill: 'ink', at: 0.5 }, ln(90, 310, 450, 310, { col: 'dim', dash: [7, 7], at: 0.5 }),
            ...mv(20, u => 90 + 360 * u, u => `310-${(108 * sin(PI * u)).toFixed(2)}*cos(0.9*t)`, { at: 1.4, w: 4 }),
            T(270, 455, 'wiggle of size $\\varepsilon$', { col: 'gold', al: 'c', at: 1.5 }),
            { t: 'graph', x: 560, y: 150, w: 330, h: 300, xr: [-.34, .34], yr: [.9, 1.22], fns: [{ f: '1+2.4674*x^2-4.566*x^4+18.78*x^6', col: 'violet' }], trace: { f: 0, x: '0.3*cos(0.9*t)' }, at: 1.4 },
            T(740, 138, 'length', { col: 'violet', at: 2 }), T(888, 474, '$\\varepsilon$', { at: 2 }),
            ln(670, 356.3, 780, 356.3, { col: 'lime', w: 4, at: 3 }), T(735, 388, 'flat here', { col: 'lime', at: 3 }) ] },
        { k: 'eq', h: 'The test becomes an equation',
          lines: ['S[y+\\varepsilon\\eta]-S[y]\\approx\\varepsilon\\int\\Big(\\frac{\\partial F}{\\partial y}\\,\\eta+\\frac{\\partial F}{\\partial y\'}\\,\\eta\'\\Big)dx', '=\\varepsilon\\int\\Big(\\frac{\\partial F}{\\partial y}-\\frac{d}{dx}\\frac{\\partial F}{\\partial y\'}\\Big)\\eta\\,dx', '\\frac{d}{dx}\\frac{\\partial F}{\\partial y\'}=\\frac{\\partial F}{\\partial y}'], box: 2, at: [1, 2, 3.5],
          note: 'Euler and Lagrange. $\\frac{d}{dx}$ sees $x$, $y(x)$ and $y\'(x)$.',
          n: "Write the wiggle as epsilon times eta. The score changes through y, and through the slope. Integrate the second piece by parts; eta is zero at the ends, so nothing is left over there. This must vanish for every wiggle, so the bracket itself is zero, everywhere. That's the Euler Lagrange equation." },
        { k: 'tbl', h: 'Look for what is missing', rows: [['Missing from $F$', 'Same all along the curve', 'Where you meet it'], ['$y$', '$\\dfrac{\\partial F}{\\partial y\'}$', 'straight lines'], ['$x$', '$F-y\'\\dfrac{\\partial F}{\\partial y\'}$', 'slides, chains, soap films'], ['neither', 'nothing for free', 'use the full equation']],
          n: "You'll rarely solve it head on. Look at F first. If y is missing, d F by d y prime is the same all along the curve. If x is missing, this combination is: Beltrami's integral. A missing variable hands you a constant. The rest of this lesson hangs on that." },
        { k: 'q', q: 'Light crosses air whose refractive index depends only on height, $n(y)$. It makes $\\displaystyle\\int n(y)\\sqrt{1+y\'^2}\\,dx$ stationary. What is the same all along the ray?',
          qn: "Light crosses air whose refractive index depends only on the height, y. It makes this integral stationary. What is the same all along the ray?",
          o: ['$\\dfrac{\\partial F}{\\partial y\'}=\\dfrac{n\\,y\'}{\\sqrt{1+y\'^2}}$', '$\\dfrac{n}{\\sqrt{1+y\'^2}}$', '$n$', 'Nothing: $n$ changes'], c: 1, a: '$\\dfrac{n}{\\sqrt{1+y\'^2}}=n\\sin\\theta$: Snell\'s law',
          w: ['$x$ is missing, so Beltrami: $n\\sqrt{1+y\'^2}-\\dfrac{n\\,y\'^2}{\\sqrt{1+y\'^2}}=\\dfrac{n}{\\sqrt{1+y\'^2}}$', '$\\dfrac{1}{\\sqrt{1+y\'^2}}=\\sin\\theta$, with $\\theta$ measured from the vertical', 'A needs $y$ missing, but $y$ sits inside $n(y)$'],
          an: "B. It's x that is missing, so Beltrami, and it tidies up to n sine theta, with theta measured from the vertical. That's Snell's law, without a single wave. Option A needs y missing, but y is hiding inside n." } ] },

      { t: 'The quickest slide', sub: 'It was a bicycle wheel all along', s: [
        { k: 'eq', h: 'Time down a slide',
          lines: ['v=\\sqrt{2gy}\\qquad(y\\text{ measured downwards})', 'T=\\int\\sqrt{\\frac{1+y\'^2}{2gy}}\\;dx', 'y\\,(1+y\'^2)=2a', 'x=a(\\theta-\\sin\\theta),\\quad y=a(1-\\cos\\theta)'], box: 3, at: [0, 1, 2, 4],
          n: "Energy gives the speed at depth y: root two g y. Time is distance over speed, and that's our F. No x in it, so Beltrami again: y times one plus y prime squared is constant. At the very top y is zero, so the slope is infinite: start straight down. And this is the curve that fits." },
        { k: 'draw', h: 'What draws that curve?',
          n: "Roll a wheel along under a ceiling, and follow one point on its rim. It starts straight down, swings through the bottom, and climbs back. That's a cycloid. The valve of a bicycle wheel draws the same curve, the other way up. Our slide is the first half of the arch.",
          items: [
            ln(80, WY, 930, WY, { col: 'dim', w: 4, at: 0 }),
            { t: 'circle', x: `${WX}+${W}*${tw}`, y: WY + W, r: W, col: 'blue', w: 3, dur: .3, at: 0 },
            ln(`${WX}+${W}*${tw}`, WY + W, `${WX}+${W}*(${tw}-sin(${tw}))`, `${WY}+${W}*(1-cos(${tw}))`, { col: 'blue', w: 2, dur: .3, at: 0 }),
            { t: 'mover', x: `${WX}+${W}*(${tw}-sin(${tw}))`, y: `${WY}+${W}*(1-cos(${tw}))`, r: 10, trail: 12, col: 'gold2', at: 0 },
            { t: 'brace', x1: WX + W * PI, y1: WY + 4, x2: WX + W * PI, y2: WY + 2 * W - 4, at: 1 }, T(WX + W * PI + 14, WY + W, '$2a$', { at: 1 }),
            T(WX + W * PI, WY + 2 * W + 34, 'cycloid', { col: 'gold2', al: 'c', px: 22, at: 2 }),
            { t: 'path', pts: arch, col: 'gold2', w: 2, dash: [7, 7], dur: .3, at: 3 }, { t: 'path', pts: arch.slice(0, 41), col: 'gold', w: 6, at: 4 }, T(190, 462, 'the quickest slide', { col: 'gold', px: 22, at: 4 }),
            { t: 'arrow', x1: 262, y1: 440, x2: 290, y2: 330, col: 'gold', w: 2, at: 4 } ] },
        { k: 'calc', h: 'How much does it win by?', q: 'The start is $2.00\\,\\text{m}$ above the end and $\\pi\\,\\text{m}$ to the side of it. Find the time down a straight ramp and down the cycloid ($a=1.00\\,\\text{m}$). Take $g=9.81\\,\\text{m s}^{-2}$.',
          qn: "The end is two metres lower, and pi metres to the side. Find the time down a straight ramp, and down the cycloid, with a equal to one metre.",
          fig: [ ln(600, 150, 883, 330, { col: 'blue', w: 4 }), { t: 'path', pts: slide.map(p => [600 + (p[0] - RX) * .5, 150 + (p[1] - RY) * .5]), col: 'gold', w: 4 },
            { t: 'brace', x1: 905, y1: 150, x2: 905, y2: 330 }, T(912, 240, '2 m', { px: 17 }), { t: 'brace', x1: 600, y1: 356, x2: 883, y2: 356 }, T(741, 378, '$\\pi$ m', { al: 'c' }) ],
          steps: [
            { s: 'Ramp: $L=\\sqrt{\\pi^2+2^2}=3.72\\,\\text{m}$', why: 'Pythagoras', n: "The ramp is three point seven two metres long." },
            { s: 'Along it: acceleration $g\\cdot\\dfrac{2}{L}$', why: 'the share of gravity along the slope', n: "Along it you feel only part of g: two over L." },
            { s: '$t=\\sqrt{\\dfrac{2L}{2g/L}}=\\dfrac{L}{\\sqrt g}=1.19\\,\\text{s}$', why: '$L=\\tfrac12 at^2$', n: "So the time is L over root g, one point one nine seconds." },
            { s: 'Cycloid: $dt=\\dfrac{ds}{v}=\\dfrac{2a\\sin\\frac\\theta2\\,d\\theta}{\\sqrt{4ga}\\,\\sin\\frac\\theta2}=\\sqrt{\\dfrac ag}\\,d\\theta$', why: '$1-\\cos\\theta=2\\sin^2\\frac\\theta2$', n: "On the cycloid something lovely happens. Put in a small length over the speed there, and the sines cancel. Each little time is root a over g, times d theta." },
            { s: '$T=\\pi\\sqrt{\\dfrac ag}=1.00\\,\\text{s}$', why: '$\\theta$ from $0$ to $\\pi$', n: "Theta runs from zero to pi, so one point zero zero seconds. The ramp takes nineteen percent longer." } ] },
        { k: 'q', q: 'A third track drops straight down $2\\,\\text{m}$, then runs flat for $\\pi\\,\\text{m}$, with no energy lost at the bend. The total path is $5.14\\,\\text{m}$. Against the ramp ($1.19\\,\\text{s}$) and the cycloid ($1.00\\,\\text{s}$), it is',
          qn: "A third track drops straight down two metres, then runs flat for pi metres, losing nothing at the bend. How does it do?",
          o: ['slower than both', 'level with the ramp', 'quicker than the ramp, slower than the cycloid', 'quickest of all'], c: 2, a: '$1.14\\,\\text{s}$: it beats the ramp',
          w: ['Fall: $\\sqrt{\\dfrac{2(2)}{9.81}}=0.64\\,\\text{s}$', 'Flat: $\\dfrac{\\pi}{\\sqrt{2(9.81)(2)}}=\\dfrac{3.14}{6.26}=0.50\\,\\text{s}$', 'A counts metres, not seconds. D cannot be: the cycloid is the best there is'],
          an: "C. The fall takes nought point six four seconds. Then it crosses the flat at over six metres a second, in half a second. It beats the ramp, on a path over a metre longer. Early speed pays all the way home." },
        { k: 'draw', h: 'And it makes a perfect clock',
          n: "Use the whole arch as a bowl. Let three beads go together, from different heights. They reach the bottom at the same moment. The high one has further to go, and a steeper start, by exactly enough. Huygens built a clock on that, in sixteen fifty nine.",
          items: [
            { t: 'path', pts: bowl, col: 'ink', w: 4, at: 0 }, bead(.55, 'gold'), bead(1.4, 'blue'), bead(2.3, 'rose'),
            ln(BX + B * PI, BY + 2 * B + 10, BX + B * PI, BY + 2 * B + 40, { col: 'lime', w: 4, at: 2 }), T(BX + B * PI, BY + 2 * B + 62, 'all three together', { col: 'lime', al: 'c', at: 2 }),
            T(480, 190, '$T=\\pi\\sqrt{\\dfrac ag}$', { al: 'c', px: 26, at: 4 }), T(480, 254, 'from any height', { al: 'c', col: 'dim', at: 4 }) ] } ] },

      { t: 'Chains, films and flat maps', sub: 'The same equation, three more times', s: [
        { k: 'draw', h: 'Hang a chain',
          n: "A chain on two hooks can't stretch, so every shape it tries has the same length. Pull it into a V: its centre of mass is here. Make a bucket: that's higher. Let go, and it finds the lowest one there is. To keep the length fixed, subtract lambda from y, and choose lambda at the end.",
          items: [
            { t: 'circle', x: 230, y: 150, r: 7, fill: 'ink', at: 0 }, { t: 'circle', x: 630, y: 150, r: 7, fill: 'ink', at: 0 },
            { t: 'path', pts: [[230, 150], [430, 399.8], [630, 150]], col: 'blue', w: 3, at: 1 }, ln(700, 274.9, 750, 274.9, { col: 'blue', w: 4, at: 1 }), T(762, 270, 'V', { col: 'blue', at: 1 }),
            { t: 'path', pts: [[230, 150], [230, 270], [630, 270], [630, 150]], col: 'rose', w: 3, at: 2 }, ln(700, 247.5, 750, 247.5, { col: 'rose', w: 4, at: 2 }), T(762, 242, 'bucket', { col: 'rose', at: 2 }),
            { t: 'path', pts: hang, col: 'gold', w: 6, at: 3 }, ln(700, 284.2, 750, 284.2, { col: 'gold', w: 4, at: 3 }), T(762, 300, 'free', { col: 'gold', at: 3 }),
            T(725, 208, 'centre of mass', { col: 'dim', px: 17, al: 'c', at: 1 }),
            T(430, 468, '$F=(y-\\lambda)\\sqrt{1+y\'^2}$', { al: 'c', px: 24, at: 4 }), T(430, 512, '$\\lambda$: one number for one constraint', { al: 'c', col: 'dim', px: 17, at: 4.5 }) ] },
        { k: 'calc', h: 'How far does it droop?', q: 'Beltrami gives $y=\\lambda+a\\cosh\\dfrac xa$, a catenary. A chain $2.00\\,\\text{m}$ long hangs from level hooks $1.80\\,\\text{m}$ apart. Guess the sag first, then find it.',
          qn: "Beltrami gives this cosh curve, a catenary. A chain two metres long hangs from level hooks one point eight metres apart. Guess the sag, then find it.",
          fig: [ { t: 'circle', x: 600, y: 180, r: 6, fill: 'ink' }, { t: 'circle', x: 900, y: 180, r: 6, fill: 'ink' }, { t: 'path', pts: arc(40, u => 600 + 300 * u, u => 180 + 186.7 * (ch(.80344) - ch(.80344 * (2 * u - 1)))), col: 'gold', w: 5 },
            { t: 'brace', x1: 600, y1: 155, x2: 900, y2: 155 }, T(750, 135, '$1.80\\,\\text{m}$', { al: 'c' }), { t: 'brace', x1: 750, y1: 184, x2: 750, y2: 240, step: 3 }, T(762, 210, '$0.38\\,\\text{m}$', { col: 'lime', step: 3 }), T(750, 276, '$2.00\\,\\text{m}$ of chain', { al: 'c', col: 'gold' }) ],
          steps: [
            { s: 'Length: $\\ell=2a\\sinh\\dfrac{d}{2a}$', why: '$\\int\\cosh\\frac xa\\,dx$', n: "Add up the length along the curve: two a sinh d over two a." },
            { s: 'With $u=\\dfrac{d}{2a}$: $\\;\\dfrac{\\sinh u}{u}=\\dfrac{2.00}{1.80}=1.111$', why: 'one unknown left', n: "Call d over two a, u. Then sinh u over u is one point one one one." },
            { s: '$u=0.803$, so $a=\\dfrac{0.900}{0.803}=1.12\\,\\text{m}$', why: 'by trial on a calculator', n: "No algebra will free that u, so try values on a calculator: nought point eight zero three. Then a is one point one two metres." },
            { s: 'Sag $=a(\\cosh u-1)=0.38\\,\\text{m}$', why: 'middle to hooks', n: "And the sag is thirty eight centimetres. Twenty of slack buys nearly forty of droop." } ] },
        { k: 'draw', h: 'The film that stops existing',
          n: "Dip two rings in soap, and pull them apart. The film wants the least area, and that's the same cosh curve, spun round. The waist gets thinner, and the gap climbs to one point three three times the radius. Beyond that, no curve joins the rings at all. Pop.",
          items: [
            { t: 'art', x: `${SX}-${SR}*${uu}/cosh(${uu})`, y: SY, paths: [{ d: ringD, col: 'blue', w: 4 }], at: 1, until: 4 }, { t: 'art', x: `${SX}+${SR}*${uu}/cosh(${uu})`, y: SY, paths: [{ d: ringD, col: 'blue', w: 4 }], at: 1, until: 4 },
            { t: 'art', x: SX - 8, y: SY, paths: [{ d: ringD, col: 'blue', w: 4 }], at: 0, until: 1 }, { t: 'art', x: SX + 8, y: SY, paths: [{ d: ringD, col: 'blue', w: 4 }], at: 0, until: 1 },
            ...film('-'), ...film('+'),
            { t: 'art', x: `${SX - 109}-30*${ramp(0, 1.5)}`, y: SY, paths: [{ d: ringD, col: 'blue', fill: 'rgba(232,189,98,.3)', w: 4 }], at: 4 }, { t: 'art', x: `${SX + 109}+30*${ramp(0, 1.5)}`, y: SY, paths: [{ d: ringD, col: 'blue', fill: 'rgba(232,189,98,.3)', w: 4 }], at: 4 },
            T(SX, 510, 'two flat discs', { al: 'c', col: 'gold', at: 4 }),
            { t: 'graph', x: 600, y: 170, w: 290, h: 260, xr: [0, 3], yr: [0, 1.6], yt: [[1.3255, '1.33']], fns: [{ f: '2x/cosh(x)', col: 'violet' }], guides: [{ y: 1.3255, x1: 1.1997 }], trace: { f: 0, x: uu }, at: 1 },
            T(615, 138, 'gap ÷ ring radius', { col: 'violet', at: 2 }), T(745, 462, 'how pinched the film is, $u$', { al: 'c', at: 2 }) ] },
        { k: 'q', q: 'Two rings of radius $6.0\\,\\text{cm}$ hold a soap film. What is the greatest gap the film can span?',
          qn: "Two rings of radius six centimetres hold a soap film. What is the widest gap it can span?",
          o: ['$4.0\\,\\text{cm}$', '$8.0\\,\\text{cm}$', '$16\\,\\text{cm}$', 'any gap, if you pull slowly'], c: 1, a: '$1.33\\times6.0=8.0\\,\\text{cm}$',
          w: ['The ratio $1.33$ is the full gap over the radius', 'A is half the gap; C uses the diameter', 'D: care cannot help. Past $8.0\\,\\text{cm}$ no catenoid joins the rings'],
          an: "Eight centimetres. Four is half the gap, and sixteen takes the diameter. And a steady hand can't help: past eight, there is no such film." },
        { k: 'draw', h: 'The short way looks bent',
          n: "Two cities on the fiftieth parallel, a quarter of the globe apart. Along the parallel it's six thousand four hundred and thirty kilometres. The great circle bends north, and saves four hundred and twenty. At the same speed, the northern plane lands first. But the same circle also goes round the back, and that's stationary too.",
          items: [
            { t: 'circle', x: GX, y: GY, r: GR, col: 'ink', w: 2.4, at: 0 }, ...[0, 30, -20].map(d => ({ t: 'path', pts: visible(d * PI / 180, 120), col: 'rgba(159,179,164,.35)', w: 1.3, at: 0 })), ...[-90, -60, -30, 0, 30, 60, 90].map(d => ({ t: 'path', pts: merid(d * PI / 180), col: 'rgba(159,179,164,.35)', w: 1.3, at: 0 })),
            { t: 'path', pts: par, col: 'blue', w: 4, at: 1 }, T(540, 212, 'along the parallel: $6430\\,\\text{km}$', { col: 'blue', at: 1 }),
            { t: 'path', pts: gc, col: 'gold', w: 4, at: 2 }, T(540, 170, 'great circle: $6010\\,\\text{km}$', { col: 'gold', at: 2 }),
            { t: 'circle', x: par[0][0], y: par[0][1], r: 6, fill: 'ink', at: 0.5 }, { t: 'circle', x: par[40][0], y: par[40][1], r: 6, fill: 'ink', at: 0.5 },
            { t: 'mover', x: go1[0], y: go1[1], r: 9, col: 'gold2', at: 3 }, { t: 'mover', x: go2[0], y: go2[1], r: 9, col: 'blue', at: 3 },
            { t: 'path', pts: back, col: 'rose', w: 3, dash: [9, 7], dur: 3, at: 4 }, T(540, 330, 'The long way round the back:', { col: 'rose', at: 4 }), T(540, 360, 'the same circle, also stationary,', { col: 'rose', at: 4.4 }), T(540, 390, 'about $34\\,000\\,\\text{km}$', { col: 'rose', at: 4.8 }) ] },
        { k: 'tip', warn: true, h: 'Flat is not lowest', wrong: 'The Euler–Lagrange equation finds the shortest curve.', strikeAt: 1,
          p: 'It finds stationary curves. Say "stationary", then check: is there a better one, and does one exist at all?',
          n: "So don't say shortest. The equation finds a flat spot. What kind of flat spot is for you to check." } ] },

      { t: 'The score nature uses', sub: 'Kinetic minus potential, added up over time', s: [
        { k: 'draw', h: 'Every way the ball could go',
          n: "Now let the curve be a motion: height against time. Throw a ball up, and it's back in your hand one second later. Score every path it might take: kinetic minus potential energy, added up over the second. That's the action. Stay low, and you earn nothing. Go too high, and the speed costs more than the height pays. The real path sits at the flat spot.",
          items: [
            { t: 'arrow', x1: 90, y1: 490, x2: 505, y2: 490, col: 'axis', w: 1.8, at: 0 }, { t: 'arrow', x1: 90, y1: 490, x2: 90, y2: 120, col: 'axis', w: 1.8, at: 0 }, T(516, 490, 'time', { px: 17, at: 0 }), T(102, 122, 'height', { px: 17, at: 0 }), T(470, 511, '1 s', { al: 'c', px: 17, col: 'dim', at: 1 }),
            { t: 'path', pts: arc(40, AX, u => AY(H1(u))), col: 'lime', w: 3, dash: [8, 7], at: 1 },
            ...mv(20, AX, u => `490-${(135 * H1(u)).toFixed(2)}*${kk}`, { at: 2, w: 4 }),
            { t: 'graph', x: 590, y: 170, w: 300, h: 290, xr: [0, 2], yr: [-5, 1.2], yt: [[-4, '−4.0']], fns: [{ f: '8.0197*(x^2/2-x)', col: 'violet' }], guides: [{ y: -4.01, x1: 1 }], trace: { f: 0, x: kk }, at: 2 },
            T(604, 140, 'action of a 1 kg ball, in J s', { col: 'violet', px: 17, at: 3 }), T(750, 490, 'height ÷ real height', { al: 'c', px: 17, at: 3 }), T(870, 205, '2', { px: 17, al: 'c', col: 'dim', at: 3 }), T(740, 205, '1', { px: 17, al: 'c', col: 'dim', at: 3 }),
            T(280, 270, '1.23 m', { col: 'lime', al: 'c', at: 6 }), { t: 'circle', x: 740, y: 413.5, r: 13, col: 'lime', w: 3, at: 6 } ] },
        { k: 'eq', h: 'Newton falls out',
          lines: ['S=\\int(T-V)\\,dt=\\int\\big(\\tfrac12m\\dot y^2-mgy\\big)\\,dt', '\\frac{d}{dt}\\frac{\\partial\\mathcal L}{\\partial\\dot y}=\\frac{\\partial\\mathcal L}{\\partial y}', 'm\\ddot y=-mg'], box: 2, at: [0, 2, 3],
          note: '$\\mathcal L=T-V$ plays the part of $F$; time plays the part of $x$.',
          n: "Kinetic minus potential is the Lagrangian. It takes the place of F, and time takes the place of x. So the same equation holds. Put the ball in: m y double dot is minus m g. Newton's second law, out of a flat spot." },
        { k: 'eq', h: 'And now the missing variables pay',
          lines: ['x\\text{ missing:}\\quad \\frac{\\partial\\mathcal L}{\\partial\\dot x}=m\\dot x\\ \\text{ constant}', '\\varphi\\text{ missing:}\\quad \\frac{\\partial\\mathcal L}{\\partial\\dot\\varphi}=mr^2\\dot\\varphi\\ \\text{ constant}', 't\\text{ missing:}\\quad \\dot x\\frac{\\partial\\mathcal L}{\\partial\\dot x}-\\mathcal L=T+V\\ \\text{ constant}'], box: -1, at: [1, 2, 3],
          n: "Remember: a missing variable hands you a constant. Position missing: momentum. Angle missing: angular momentum. Time missing: use Beltrami with its sign flipped, and that's energy. Three famous laws." } ] },

      { t: 'What nature does not notice', sub: 'Emmy Noether, 1918', s: [
        { k: 'draw', h: 'Slide it, turn it, wait',
          n: "Say it as physics. Slide a whole experiment along the bench, and nothing about it changes. So momentum is constant. Turn the whole solar system, and no planet notices. So angular momentum is constant. Start the pendulum tomorrow instead of today. So energy is constant. What nature doesn't notice costs her the right to change something else.",
          items: [
            ...[330, 635].map(x => ln(x, 120, x, 500, { col: 'rgba(159,179,164,.3)', w: 1.4, at: 0 })),
            ln(50, 330, 300, 330, { col: 'dim', w: 3, at: 1 }), ln(`120+30*sin(0.8*t)-25*cos(3*t)`, 308, `200+30*sin(0.8*t)+25*cos(3*t)`, 308, { col: 'blue', w: 2, dash: [4, 6], dur: .2, at: 1 }),
            { t: 'mover', x: '120+30*sin(0.8*t)-25*cos(3*t)', y: 308, r: 18, col: 'gold', at: 1 }, { t: 'mover', x: '200+30*sin(0.8*t)+25*cos(3*t)', y: 308, r: 18, col: 'gold', at: 1 },
            { t: 'arrow', x1: 100, y1: 220, x2: 240, y2: 220, col: 'rose', at: 1 }, T(170, 190, 'slide', { al: 'c', col: 'rose', px: 22, at: 1 }), T(175, 455, 'momentum', { al: 'c', col: 'lime', px: 22, at: 2 }),
            { t: 'art', x: 482, y: 300, rot: '14*t', paths: [{ d: 'M78 0A52 38 0 1 1 -26 0A52 38 0 1 1 78 0Z', col: 'dim', w: 1.8 }], at: 3 }, { t: 'circle', x: 482, y: 300, r: 9, fill: 'gold', col: 'gold', at: 3 },
            { t: 'mover', x: '482+(26+52*cos(1.6*t))*cos(0.24435*t)-38*sin(1.6*t)*sin(0.24435*t)', y: '300+(26+52*cos(1.6*t))*sin(0.24435*t)+38*sin(1.6*t)*cos(0.24435*t)', r: 7, col: 'blue', at: 3 },
            T(482, 190, 'turn', { al: 'c', col: 'rose', px: 22, at: 3 }), T(482, 455, 'angular momentum', { al: 'c', col: 'lime', px: 22, at: 4 }),
            ln(790, 230, '790+120*sin(0.6*cos(2*t))', '230+120*cos(0.6*cos(2*t))', { col: 'ink', w: 2.4, dur: .2, at: 5 }), { t: 'mover', x: '790+120*sin(0.6*cos(2*t))', y: '230+120*cos(0.6*cos(2*t))', r: 15, col: 'gold', at: 5 },
            T(790, 190, 'wait', { al: 'c', col: 'rose', px: 22, at: 5 }), T(790, 455, 'energy', { al: 'c', col: 'lime', px: 22, at: 6 }), ...[[175, 2], [482, 4], [790, 6]].map(([x, at]) => T(x, 484, 'stays constant', { al: 'c', col: 'dim', px: 17, at: at + .4 })) ] },
        { k: 'eq', h: 'Noether\'s theorem, in three lines',
          lines: ['q\\to q+\\varepsilon K:\\qquad 0=\\frac{\\partial\\mathcal L}{\\partial q}K+\\frac{\\partial\\mathcal L}{\\partial\\dot q}\\dot K', '=\\frac{d}{dt}\\Big(\\frac{\\partial\\mathcal L}{\\partial\\dot q}\\Big)K+\\frac{\\partial\\mathcal L}{\\partial\\dot q}\\dot K', '\\frac{d}{dt}\\Big(\\frac{\\partial\\mathcal L}{\\partial\\dot q}\\,K\\Big)=0'], box: 2, at: [1, 2, 3],
          note: 'Several coordinates: add up one such term for each.',
          n: "Emmy Noether proved it for every case, in nineteen eighteen. Shift q by epsilon K, and suppose the Lagrangian doesn't notice: this is zero. On a real motion, Lagrange's equation turns the first factor into a time derivative. Now it's the product rule, backwards. So momentum times K never changes." },
        { k: 'q', q: 'A charged particle moves outside a very long, straight, charged wire along the $z$ axis. Which are conserved?',
          qn: "A charged particle moves near a very long, straight, charged wire, lying along z. What is conserved?",
          o: ['all of $\\vec p$, and the energy', '$p_z$, $L_z$ and the energy', 'all of $\\vec L$, and the energy', 'the energy only'], c: 1, a: '$p_z$, $L_z$ and the energy',
          fig: [ ln(740, 120, 740, 460, { col: 'rose', w: 7 }), T(756, 130, '$z$'), { t: 'mover', x: '740+110*cos(1.2*t)', y: '300+32*sin(1.2*t)', r: 9, q: -1 }, { t: 'path', pts: arc(50, u => 740 + 110 * cos(2 * PI * u), u => 300 + 32 * sin(2 * PI * u)), col: 'dim', dash: [5, 6], w: 1.6 }, { t: 'arrow', x1: 890, y1: 260, x2: 890, y2: 170, col: 'lime', w: 2.4 }, T(890, 285, 'slide', { al: 'c', col: 'lime' }) ],
          w: ['Slide along the wire: nothing changes, so $p_z$', 'Turn about the wire: nothing changes, so $L_z$', 'Wait: nothing changes, so energy', 'Slide sideways, or tip the axis: the wire is in a new place. No symmetry, no law'],
          an: "B. Ask what the wire wouldn't notice. Slide along it: p z. Turn about it: L z. Wait: energy. Slide sideways and you're nearer the wire, so the rest of the momentum goes. Tip the axis and the wire tips too." },
        { k: 'tip', h: 'Two traps with Noether',
          p: 'A mirror or a $90^\\circ$ jump gives nothing: you need a small $\\varepsilon$. And on a wire forced to turn at a fixed $\\Omega$, the constant from missing time is $\\tfrac12m\\dot r^2-\\tfrac12m\\Omega^2r^2+V$, not $T+V$: the motor does work.',
          n: "A mirror symmetry gives you nothing, because there's no small step to take. And if a motor drives part of the system, missing time still gives a constant, but it isn't the energy. In an exam, name the symmetry first. That's where the marks are." } ] },

      { t: 'Change the size of everything', sub: 'Kepler without an ellipse', s: [
        { k: 'draw', h: 'Twice as big, but how much slower?',
          n: "Here's an orbit, and here's the same shape, twice the size. Is that a real motion too? Yes, if it runs slower by two to the three halves, two point eight three. Count the laps: nearly three small ones for each big one. That's Kepler's third law, and nobody solved anything.",
          items: [
            { t: 'circle', x: 560, y: 315, r: 13, fill: 'gold', col: 'gold', at: 0 },
            { t: 'path', pts: ell(560, 315, 112, .5), col: 'blue', w: 2.6, at: 0 }, kep(560, 315, 112, .5, 1.7, { col: 'blue', r: 10, at: 0 }),
            { t: 'path', pts: ell(560, 315, 224, .5), col: 'gold', w: 2.6, at: 0.5 }, kep(560, 315, 224, .5, (1.7 / 2 ** 1.5).toFixed(5), { col: 'gold2', r: 10, at: 0.5 }),
            T(700, 250, 'size $\\times\\,2$', { col: 'gold', px: 22, at: 0.5 }), T(700, 315, 'time $\\times\\,2.83$', { col: 'gold', px: 22, at: 2 }),
            T(60, 180, '$T^2\\propto a^3$', { px: 28, col: 'lime', at: 4 }) ] },
        { k: 'eq', h: 'Why three halves',
          lines: ['V(\\alpha\\mathbf r)=\\alpha^kV(\\mathbf r)', '\\frac{\\alpha^2}{\\tau^2}=\\alpha^k', '\\tau=\\alpha^{\\,1-k/2}'], box: 2, at: [0, 1, 2],
          note: 'Gravity $k=-1$: $\\alpha^{3/2}$. Spring $k=2$: no change. Falling $k=1$: $\\sqrt\\alpha$.',
          n: "Stretch every length by alpha, and say the potential grows as alpha to the k. Kinetic energy grows as alpha squared over tau squared. Match them, and times stretch by alpha to the one minus k over two. Gravity has k of minus one: three halves. A spring has k of two: zero. Its period doesn't care how far you pull it." },
        { k: 'calc', h: 'Stop the Earth', q: 'Stop the Earth dead in its orbit, $1\\,\\text{AU}$ from the Sun. How many days until it reaches the Sun? No integrals.',
          qn: "Stop the Earth dead in its orbit, and let it fall. How many days until it reaches the Sun? No integrals allowed.",
          fig: [ { t: 'circle', x: 760, y: 310, r: 12, fill: 'gold', col: 'gold' }, { t: 'path', pts: arc(70, u => 760 + 170 * sin(2 * PI * u), u => 310 - 170 * cos(2 * PI * u)), col: 'dim', w: 2, dash: [5, 6] }, { t: 'circle', x: 760, y: 140, r: 9, fill: 'blue', col: 'blue' }, T(778, 126, 'Earth', { col: 'blue' }),
            ...[90, 30].map(q => ({ t: 'path', pts: arc(70, u => 760 + Math.sqrt(170 * q) * sin(2 * PI * u), u => 140 + (170 + q) / 2 * (1 - cos(2 * PI * u))), col: 'violet', w: 2, step: 0 })), ln(760, 150, 760, 298, { col: 'gold', w: 4, step: 1 }) ],
          steps: [
            { s: 'Slower start, thinner ellipse. Full stop: an ellipse squashed flat', why: 'the far end stays at $1\\,\\text{AU}$', n: "Slow the Earth down, and its orbit is a thinner ellipse. Stop it, and the ellipse is squashed flat." },
            { s: 'Long axis $=1\\,\\text{AU}$, so $a=\\tfrac12\\,\\text{AU}$', why: 'the real orbit has $a=1\\,\\text{AU}$', n: "That runs from here to the Sun, so its half axis is half what it was." },
            { s: 'Its period: $\\left(\\tfrac12\\right)^{3/2}\\times365.26=129\\,\\text{days}$', why: 'scaling, with $k=-1$', n: "Now scale. A half to the three halves, times a year: a hundred and twenty nine days." },
            { s: 'Falling in is half of that: $64.6\\,\\text{days}$', why: 'out and back is a whole period', n: "But that's there and back. The fall is half: sixty four point six days." } ] },
        { k: 'q', q: 'A minor planet orbits the Sun at $4\\,\\text{AU}$. Its year is',
          qn: "A minor planet orbits at four times our distance. How long is its year?",
          o: ['2 years', '4 years', '8 years', '16 years'], c: 2, a: '$4^{3/2}=8$ years',
          w: ['$k=-1$: times scale by $4^{3/2}=8$', '4 years forgets that it also moves slower', '2 is $\\sqrt4$, right for falling from a height; 16 is $4^2$'],
          an: "Eight years. Four to the three halves is two cubed. Four forgets that it moves slower as well. Two is the rule for dropping things." },
        { k: 'tip', more: true, h: 'Slow a satellite, and it speeds up',
          p: 'For a bounded motion, averaged over a long time: $2\\langle T\\rangle=k\\langle V\\rangle$, the virial theorem. Gravity: $\\langle T\\rangle=-E$. The same sum gives the Coma cluster about $6\\times10^{14}$ solar masses, a hundred times its stars. Fritz Zwicky did it first, in 1933.',
          n: "The same k rules averages. Under gravity, average kinetic energy is minus the total. So air drag takes energy from a satellite, and it ends up faster, lower down. In nineteen thirty three Zwicky weighed a cluster of galaxies this way, and most of its mass was dark." } ] },

      { t: 'The arrow that will not turn', sub: 'One more symmetry, and Mercury', s: [
        { k: 'draw', h: 'Why the ellipse stays put',
          n: "Energy and angular momentum only keep a planet between a nearest and a farthest distance. It could trace a rosette. It doesn't. So something else is constant, and here it is: p cross L, minus m k times the unit vector to the planet. It points at the closest approach, and under an inverse square it never turns. So neither can the orbit.",
          items: [
            { t: 'circle', x: 440, y: 315, r: 110, col: 'dim', dash: [5, 7], w: 1.6, at: 0.4 }, { t: 'path', pts: arc(60, u => 440 + 330 * cos(2.58 + u * 1.12), u => 315 - 330 * sin(2.58 + u * 1.12)), col: 'dim', dash: [5, 7], w: 1.6, at: 0.4 },
            { t: 'circle', x: 440, y: 315, r: 13, fill: 'gold', col: 'gold', at: 0 }, { t: 'path', pts: ell(440, 315, 220, .5), col: 'blue', w: 3, at: 0 }, kep(440, 315, 220, .5, 1.1, { col: 'blue', r: 11, at: 0 }),
            { t: 'arrow', x1: 440, y1: 315, x2: 640, y2: 315, col: 'lime', w: 5, at: 3 }, T(650, 315, '$\\mathbf A$', { col: 'lime', px: 26, at: 3 }),
            T(650, 190, '$\\mathbf A=\\mathbf p\\times\\mathbf L-mk\\,\\hat{\\mathbf r}$', { col: 'lime', px: 22, at: 3.4 }), T(660, 232, 'for a force $k/r^2$', { px: 17, col: 'dim', at: 3.6 }), T(660, 420, 'points at the', { at: 4 }), T(660, 446, 'closest approach', { at: 4 }), T(660, 480, '$|\\mathbf A|=mke$', { px: 22, at: 4.5 }) ] },
        { k: 'draw', h: 'Bend the law a little',
          n: "Spoil the inverse square, just slightly. The arrow creeps round, and there's your rosette. Mercury really does this. Take away every other planet's pull, and forty three seconds of arc a century are left over. For sixty years no one knew why. Einstein's gravity adds a small term, and gives exactly forty three.",
          items: [
            { t: 'circle', x: 390, y: 312, r: 12, fill: 'gold', col: 'gold', at: 0 }, { t: 'path', pts: ROS, col: 'blue', w: 2, dur: 14, at: 0.5 },
            { t: 'arrow', x1: 390, y1: 312, x2: `390+150*cos(${turn})`, y2: `312-150*sin(${turn})`, col: 'lime', w: 5, dur: .3, at: 0.5 },
            T(690, 180, 'creep exaggerated', { px: 17, col: 'dim', at: 1 }), T(690, 260, 'Mercury', { col: 'gold', px: 22, at: 2 }), T(690, 300, '$43\'\'$ a century', { col: 'gold', px: 24, at: 3 }), T(690, 360, '$\\delta\\varphi=\\dfrac{6\\pi GM}{c^2a(1-e^2)}$', { px: 22, at: 5 }), T(690, 415, 'in each orbit', { px: 17, col: 'dim', at: 5 }) ] },
        { k: 'xq', ctx: 'A puck of mass $m$ slides without friction on a table, held to a fixed pin by an elastic cord: $\\mathcal L=\\tfrac12m(\\dot r^2+r^2\\dot\\varphi^2)-\\tfrac12\\kappa r^2$. Its greatest distance from the pin is $0.60\\,\\text{m}$, where its speed is $1.5\\,\\text{m s}^{-1}$. Its least distance is $0.20\\,\\text{m}$.',
          ctxn: "A puck on a smooth table is held to a pin by an elastic cord. Its greatest distance is nought point six metres, where its speed is one point five metres per second. Its least is nought point two metres.",
          fig: [ { t: 'path', pts: arc(70, u => 750 + 165 * cos(2 * PI * u), u => 360 + 55 * sin(2 * PI * u)), col: 'dim', w: 2 }, { t: 'circle', x: 750, y: 360, r: 6, fill: 'ink' }, ln(750, 360, '750+165*cos(1.3*t)', '360-55*sin(1.3*t)', { col: 'blue', w: 2.4, dur: .2, at: 0 }), { t: 'mover', x: '750+165*cos(1.3*t)', y: '360-55*sin(1.3*t)', r: 12, col: 'gold', at: 0 },
            { t: 'brace', x1: 750, y1: 440, x2: 915, y2: 440 }, T(832, 463, '$0.60\\,\\text{m}$', { al: 'c' }), { t: 'brace', x1: 750, y1: 305, x2: 750, y2: 354 }, T(750, 282, '$0.20\\,\\text{m}$', { al: 'c' }) ],
          parts: [
            { q: 'Name two conserved quantities and the symmetry behind each.', qn: "Name two conserved quantities, and their symmetries.", m: 2,
              a: ['B1 $\\varphi$ is missing (turning about the pin): $mr^2\\dot\\varphi$', 'B1 $t$ is missing (waiting): energy $T+V$'],
              w: 'Momentum is not conserved: the pin picks out a place.',
              an: "Turning about the pin changes nothing: angular momentum. Waiting changes nothing: energy. Not momentum, because the pin marks a place." },
            { q: 'Find the speed at the least distance.', qn: 'Find its speed at the least distance.', m: 2,
              a: ['M1 At both ends $\\vec v\\perp\\vec r$: $\\;0.60(1.5)=0.20\\,v$', 'A1 $v=4.5\\,\\text{m s}^{-1}$'],
              an: "At both ends it moves at right angles to the cord, so distance times speed is the same. A third of the distance, so three times the speed: four point five." },
            { q: 'Find $\\kappa/m$, and the time for one lap.', qn: 'Find kappa over m, and the time for one lap.', m: 3,
              a: ['M1 $\\tfrac12m(4.5^2-1.5^2)=\\tfrac12\\kappa(0.60^2-0.20^2)$', 'A1 $\\kappa/m=18/0.32=56\\,\\text{s}^{-2}$', 'A1 Each coordinate is a spring: $2\\pi\\sqrt{m/\\kappa}=0.84\\,\\text{s}$'],
              an: "Energy at the two ends gives kappa over m as eighteen over nought point three two, about fifty six. Along x, and along y, it's just a spring, so a lap takes nought point eight four seconds. And by scaling, that's true of every lap, however large." } ] },
        { k: 'sum', p: ['Stationary: no small wiggle changes the score. $\\dfrac{d}{dx}\\dfrac{\\partial F}{\\partial y\'}=\\dfrac{\\partial F}{\\partial y}$', 'A missing variable hands you a constant', 'Cycloid, catenary, great circle: same equation, different $F$', '$F\\to T-V$, $x\\to t$: the equation of motion', 'A symmetry you can do in small steps: one conserved quantity', '$\\tau=\\alpha^{1-k/2}$: how time scales with size'], at: [1, 2, 3, 4, 4.6, 5],
          n: "So here's the thread. Score a whole curve, and demand a flat spot. A missing variable gives a constant. That handled slides, chains and globes. Score with kinetic minus potential, and you get motion itself, where every symmetry keeps something fixed. If you only need how time goes with size, scale it. Next time you meet a new system, ask first what it doesn't notice." } ] },
    ],
  });
})();
