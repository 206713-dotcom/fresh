// Calculus 2, topic 7 — Parametric equations and polar coordinates. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: the curve gold, its moving point gold, across blue, up lime, the awkward places rose, areas and answers green.
(function () {
  const PI = Math.PI;
  const upTo = (T, a) => `((${a || 't'}+${T}-abs(${a || 't'}-${T}))/2)`;            // time that stops at T
  const f1 = v => +v.toFixed(1);
  const run = (a, b, n, f) => Array.from({ length: n + 1 }, (_, i) => { const [x, y] = f(a + (b - a) * i / n); return [f1(x), f1(y)]; });
  // a curve that grows behind its moving point: n short lines, each stopping where the point has not been yet
  const grow = (T, a, b, n, X, Y, at) => Array.from({ length: n }, (_, i) => { const m = v => `((${T}+${v.toFixed(4)}-abs(${T}-${v.toFixed(4)}))/2)`, u = m(a + (b - a) * i / n), w = m(a + (b - a) * (i + 1) / n); return { t: 'line', x1: X(u), y1: Y(u), x2: X(w), y2: Y(w), col: 'gold', w: 3.6, at, dur: 0.1 }; });
  // the rolling wheel: radius 64, two arches
  const TW = `(0.55*${upTo(22.848)})`, WX = `(70+64*${TW})`, gx = a => `(70+64*(${a}-sin(${a})))`, gy = a => `(420-64*(1-cos(${a})))`, GX = gx(TW), GY = gy(TW);
  // one clock, two machines: sin t and sin 2t
  const EX = '(340+190*sin(0.7*t))', EY = '(290-135*sin(1.4*t))';
  // the loop x = t² - 3, y = t³ - 3t
  const lp = (ox, oy, sx, sy) => run(-2.1, 2.1, 90, t => [ox + sx * (t * t - 3), oy - sy * (t * t * t - 3 * t)]);
  const Q = '(2*sin(0.4*t-1.2))', LX = `(330+85*(${Q}^2-3))`, LY = `(310-62*(${Q}^3-3*${Q}))`, VX = `(170*${Q})`, VY = `(62*(3*${Q}^2-3))`, VN = `sqrt(${VX}^2+${VY}^2)`;
  // one arch of radius 100 standing on y = 470
  const arch = (x0, y0, r, n) => run(0, 2 * PI, n, a => [x0 + r * (a - Math.sin(a)), y0 - r * (1 - Math.cos(a))]);
  const horn = side => { const a = run(0, PI, 40, th => [70 + 100 * (side < 0 ? th - Math.sin(th) : 2 * PI - th + Math.sin(th)), 470 - 100 * (1 - Math.cos(th))]); const b = run(PI, 0, 40, th => [70 + 100 * (PI + side * Math.sin(th)), 470 - 100 * (1 - Math.cos(th))]); return a.concat(b); };
  // polar curves
  const pol = (ox, oy, s, r, a, b, n) => run(a, b, n || 120, th => [ox + s * r(th) * Math.cos(th), oy - s * r(th) * Math.sin(th)]);
  const TL = `(0.42*${upTo(14.96)})`, lx = a => `(210+100*(1+2*cos(${a}))*cos(${a}))`, ly = a => `(310-100*(1+2*cos(${a}))*sin(${a}))`;
  const TM = `(0.45*${upTo(13.963)})`;
  // the crescent inside 3cos and outside 1 + cos
  const CR = pol(600, 310, 92, t => 3 * Math.cos(t), -PI / 3, PI / 3, 60).concat(pol(600, 310, 92, t => 1 + Math.cos(t), PI / 3, -PI / 3, 60));
  // conics with the focus at (330, 310) and the directrix 240 px to its right
  const con = (e, lim) => run(-lim, lim, 120, th => { const r = 240 * e / (1 + e * Math.cos(th)); return [330 + r * Math.cos(th), 310 - r * Math.sin(th)]; }).filter(([x, y]) => x > 50 && y > 112 && y < 512);
  const TC = '(0.6*t)', RC = `(120/(1+0.5*cos(${TC})))`, CX = `(330+${RC}*cos(${TC}))`, CY = `(310-${RC}*sin(${TC}))`;
  // a comet: a = 5, e = 0.8, one AU is 55 px, the Sun at (560, 310)
  const KE = M => { let E = M; for (let i = 0; i < 60; i++) E -= (E - 0.8 * Math.sin(E) - M) / (1 - 0.8 * Math.cos(E)); return E; };
  const KP = M => { const E = KE(M); return [340 + 275 * Math.cos(E), 310 - 165 * Math.sin(E)]; };
  const wedge = (a, b) => [[560, 310]].concat(run(a, b, 40, KP));
  const J = (n, x) => { let s = 0; for (let i = 0; i < 2000; i++) { const th = PI * (i + 0.5) / 2000; s += Math.cos(n * th - x * Math.sin(th)); } return s / 2000; };
  const KT = '(0.5*t)', EA = '(' + KT + Array.from({ length: 16 }, (_, i) => `+${(2 / (i + 1) * J(i + 1, 0.8 * (i + 1))).toFixed(5)}*sin(${i + 1}*${KT})`).join('') + ')';

  BVL.add('calc2-t7', {
    title: 'Parametric equations and polar coordinates',
    intro: 'Curves that loop, cross themselves and turn on the spot. Put a clock on them, or describe them by direction and distance, and slopes, lengths and areas come out in a line or two, all the way to the planets.',
    chapters: [
      { t: 'The gum that stops', sub: 'Roll a wheel, watch one point', s: [
        { k: 'draw', h: 'Watch the gum, not the wheel',
          n: "Stick some chewing gum on a tyre, and roll it along the road. Watch the gum, not the wheel. It climbs, it flies over the top, it dives. And each time it touches the road, it stops. Dead. For an instant, on a moving car, that gum isn't moving at all. At the top, it's doing twice the speed of the car. And here's the odd one: measure along this arch, and it's exactly eight wheel radii long. A circle made it, and there's no pi. Let's find out why.",
          items: [
            { t: 'line', x1: 30, y1: 423, x2: 930, y2: 423, col: 'dim', w: 3, at: 0 },
            { t: 'circle', x: WX, y: 356, r: 64, col: 'blue', w: 3.4, at: 0, dur: 0.1 }, { t: 'line', x1: WX, y1: 356, x2: GX, y2: GY, col: 'blue', w: 2.2, at: 0, dur: 0.1 }, { t: 'circle', x: WX, y: 356, r: 4, fill: 'blue', col: 'blue', at: 0, dur: 0.1 },
            ...grow(TW, 0, 4 * PI, 64, gx, gy, 0), { t: 'mover', x: GX, y: GY, r: 10, col: 'gold2', at: 0 },
            ...[0, 1, 2].map(k => ({ t: 'circle', x: f1(70 + 64 * 2 * PI * k), y: 420, r: 17, col: 'rose', w: 3, at: 3 + 0.3 * k })), { t: 'text', x: 472, y: 462, s: 'stops dead', al: 'c', col: 'rose', px: 21, at: 4 },
            { t: 'text', x: 673, y: 255, s: 'twice as fast as the car', al: 'c', col: 'green', px: 20, at: 6 },
            { t: 'text', x: 271, y: 205, s: 'length of one arch $= 8r$', al: 'c', col: 'gold', px: 24, at: 7 }, { t: 'text', x: 271, y: 462, s: 'width $2\\pi r$', al: 'c', col: 'dim', px: 19, at: 8 } ] },
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Describe a curve as a moving point', 'Find slopes, lengths and areas on it', 'Steer by direction and distance: polar coordinates', 'Find where two polar curves really meet', 'Explain why a comet rushes past the Sun'],
          n: "This curve is called a cycloid, and no tidy formula gives y from x. So we'll stop asking for one. We'll ask where the gum is at each moment." },
      ] },

      { t: 'A curve with a clock', sub: 'x and y each get their own machine', s: [
        { k: 'draw', h: 'One clock, two machines',
          n: "Here's the idea. One machine moves left and right: x is sine t. Another moves up and down, twice as often: y is sine two t. Both watch the same clock. Put them together, and the point draws a figure of eight. It goes through the middle twice, in two directions. No y equals f of x could do that. The clock can, because those are two different times.",
          items: [
            { t: 'line', x1: 150, y1: 485, x2: 530, y2: 485, col: 'dim', w: 2, at: 1 }, { t: 'mover', x: EX, y: 485, r: 10, col: 'blue', at: 0 }, { t: 'text', x: 340, y: 512, s: 'left and right', al: 'c', col: 'blue', px: 18, at: 1 },
            { t: 'line', x1: 95, y1: 155, x2: 95, y2: 425, col: 'dim', w: 2, at: 2 }, { t: 'mover', x: 95, y: EY, r: 10, col: 'lime', at: 0 }, { t: 'text', x: 60, y: 130, s: 'up and down', col: 'lime', px: 18, at: 2 },
            { t: 'line', x1: EX, y1: 475, x2: EX, y2: EY, col: 'blue', w: 1.6, dash: [5, 6], at: 0, dur: 0.1 }, { t: 'line', x1: 105, y1: EY, x2: EX, y2: EY, col: 'lime', w: 1.6, dash: [5, 6], at: 0, dur: 0.1 },
            { t: 'path', pts: run(0, 2 * PI, 120, a => [340 + 190 * Math.sin(a), 290 - 135 * Math.sin(2 * a)]), col: 'gold', w: 3.4, at: 3, dur: 5 }, { t: 'mover', x: EX, y: EY, r: 10, col: 'gold2', at: 0 },
            { t: 'circle', x: 340, y: 290, r: 20, col: 'rose', w: 3, at: 5 },
            { t: 'text', x: 620, y: 190, s: '$x = \\sin t$', col: 'blue', px: 26, at: 1 }, { t: 'text', x: 620, y: 245, s: '$y = \\sin 2t$', col: 'lime', px: 26, at: 2 },
            { t: 'text', x: 620, y: 345, s: 'here at $t = 0$', col: 'rose', px: 20, at: 5.5 }, { t: 'text', x: 620, y: 380, s: 'and again at $t = \\pi$', col: 'rose', px: 20, at: 7 } ] },
        { k: 'draw', h: 'Where is the gum?',
          n: "Now the wheel. Let it turn through an angle theta. The road it has covered is as long as the strip of tyre that touched it: r theta. So that's how far the centre has gone. But the gum is behind the centre, by r sine theta. And it's below the centre, by r cos theta. So x is r theta, minus r sine theta. And y is r, minus r cos theta. Two easy machines, one awkward curve.",
          items: [
            { t: 'line', x1: 50, y1: 473, x2: 480, y2: 473, col: 'dim', w: 3, at: 0 }, { t: 'circle', x: 270, y: 320, r: 150, col: 'blue', w: 3, at: 0 },
            { t: 'line', x1: 270, y1: 320, x2: 130.2, y2: 374.4, col: 'blue', w: 2.6, at: 1 }, { t: 'line', x1: 270, y1: 320, x2: 270, y2: 470, col: 'blue', w: 2.6, at: 1 }, { t: 'angle', x: 270, y: 320, r: 34, a0: -PI / 2 - 1.2, a1: -PI / 2, at: 1 }, { t: 'text', x: 243, y: 364, s: '$\\theta$', col: 'ink', al: 'c', px: 21, at: 1.2 },
            { t: 'path', pts: run(0, 1.2, 30, a => [270 - 150 * Math.sin(a), 320 + 150 * Math.cos(a)]), col: 'gold', w: 7, at: 2 }, { t: 'line', x1: 90, y1: 473, x2: 270, y2: 473, col: 'gold', w: 7, at: 2.4 }, { t: 'text', x: 180, y: 501, s: '$r\\theta$', al: 'c', col: 'gold', px: 22, at: 2.6 },
            { t: 'circle', x: 270, y: 320, r: 6, fill: 'blue', col: 'blue', at: 3 }, { t: 'circle', x: 130.2, y: 374.4, r: 10, fill: 'rose', col: 'rose', at: 0.3 },
            { t: 'line', x1: 130.2, y1: 374.4, x2: 270, y2: 374.4, col: 'rose', w: 4, at: 4 }, { t: 'text', x: 185, y: 398, s: '$r\\sin\\theta$', al: 'c', col: 'rose', px: 20, at: 4.3 }, { t: 'line', x1: 270, y1: 320, x2: 270, y2: 374.4, col: 'lime', w: 5, at: 5 }, { t: 'text', x: 282, y: 348, s: '$r\\cos\\theta$', col: 'lime', px: 20, at: 5.3 },
            { t: 'text', x: 560, y: 240, s: '$x = r\\theta - r\\sin\\theta$', col: 'blue', px: 26, at: 6 }, { t: 'text', x: 560, y: 310, s: '$y = r - r\\cos\\theta$', col: 'lime', px: 26, at: 7 } ] },
        { k: 'q', q: 'A point moves with $x = \\cos t,\\; y = \\cos 2t$, for all $t$. What does it draw?',
          qn: 'A point moves with x equal to cos t, and y equal to cos two t. What does it draw?',
          o: ['The whole parabola $y = 2x^2 - 1$', 'A circle', 'The part of $y = 2x^2 - 1$ with $-1 \\le x \\le 1$', 'A figure of eight'], c: 2, a: 'An arc of $y = 2x^2-1$, from $(-1,1)$ to $(1,1)$',
          w: ['$\\cos 2t = 2\\cos^2t - 1$ removes $t$', 'But $x = \\cos t$ never leaves $[-1, 1]$', 'The point slides down the arc, up the other side, and back'],
          an: 'Just an arc. Cos two t is two cos squared t, minus one, so the equation is a parabola. But cosine never leaves minus one to one, so the point slides to and fro on one piece. Remove the clock, and you must write down how far x really goes.' },
      ] },

      { t: 'Slopes', sub: 'How fast up, over how fast across', s: [
        { k: 'draw', h: 'Slope is a race between two speeds',
          n: "How steep is a curve like this, that crosses itself? Ask the clock. At this moment, x is changing this fast. And y is changing this fast. Slope is up over across, so divide them. Watch the tangent ride round. Where the up speed is zero, it's flat. That's here, and here. Where the across speed is zero, it's vertical. And if both are zero at once, the point has stopped. That's our gum.",
          items: [
            { t: 'line', x1: 60, y1: 310, x2: 500, y2: 310, col: 'axis', w: 1.6, at: 0 }, { t: 'line', x1: 330, y1: 115, x2: 330, y2: 505, col: 'axis', w: 1.6, at: 0 }, { t: 'text', x: 510, y: 310, s: '$x$', col: 'dim', px: 20, at: 0 }, { t: 'text', x: 342, y: 120, s: '$y$', col: 'dim', px: 20, at: 0 },
            { t: 'path', pts: lp(330, 310, 85, 62), col: 'gold', w: 3.4, at: 0, dur: 2.5 },
            { t: 'arrow', x1: LX, y1: LY, x2: `${LX}+0.22*${VX}`, y2: LY, col: 'blue', w: 4, hs: 9, at: 2, dur: 0.1 }, { t: 'arrow', x1: `${LX}+0.22*${VX}`, y1: LY, x2: `${LX}+0.22*${VX}`, y2: `${LY}-0.22*${VY}`, col: 'lime', w: 4, hs: 9, at: 2, dur: 0.1 },
            { t: 'line', x1: `${LX}-85*${VX}/${VN}`, y1: `${LY}+85*${VY}/${VN}`, x2: `${LX}+85*${VX}/${VN}`, y2: `${LY}-85*${VY}/${VN}`, col: 'ink', w: 2.6, at: 2, dur: 0.1 }, { t: 'mover', x: LX, y: LY, r: 9, col: 'gold2', at: 2 },
            { t: 'circle', x: 160, y: 186, r: 15, col: 'green', w: 3, at: 7 }, { t: 'circle', x: 160, y: 434, r: 15, col: 'green', w: 3, at: 7.5 }, { t: 'circle', x: 75, y: 310, r: 15, col: 'rose', w: 3, at: 8 },
            { t: 'text', x: 745, y: 230, s: '$\\dfrac{dy}{dx} = \\dfrac{dy/dt}{dx/dt}$', al: 'c', px: 27, at: 4 }, { t: 'hl', x: 610, y: 175, w: 270, h: 110, at: 4.4 }, { t: 'text', x: 625, y: 350, s: 'flat: $dy/dt = 0$', col: 'green', px: 20, at: 6 }, { t: 'text', x: 625, y: 395, s: 'vertical: $dx/dt = 0$', col: 'rose', px: 20, at: 8 } ] },
        { k: 'calc', h: 'A curve that crosses itself', q: '$x = t^2 - 3,\\; y = t^3 - 3t$ passes through the origin twice. At what angle does it cross itself?',
          qn: 'The same curve: x is t squared minus three, y is t cubed minus three t. It goes through the origin twice. At what angle does it cross itself?',
          fig: [ { t: 'path', pts: lp(770, 310, 50, 50), col: 'gold', w: 3 }, { t: 'line', x1: 712, y1: 410.5, x2: 828, y2: 209.5, col: 'green', w: 3, step: 2 }, { t: 'line', x1: 712, y1: 209.5, x2: 828, y2: 410.5, col: 'green', w: 3, step: 2 }, { t: 'circle', x: 770, y: 310, r: 7, fill: 'rose', col: 'rose', step: 0 }, { t: 'angle', x: 770, y: 310, r: 52, a0: PI / 3, a1: 2 * PI / 3, label: '', step: 3 }, { t: 'text', x: 770, y: 232, s: '$60^\\circ$', al: 'c', col: 'green', px: 21, step: 3 } ],
          steps: [
            { s: '$t^2 - 3 = 0$ and $t(t^2-3) = 0$, so $t = \\pm\\sqrt3$', why: 'both coordinates must be zero', n: 'First, when is it at the origin? Both machines must say zero. That\'s t equal to plus and minus root three.' },
            { s: '$\\dfrac{dy}{dx} = \\dfrac{3t^2-3}{2t}$', why: 'up speed over across speed', n: 'The slope is three t squared minus three, over two t.' },
            { s: '$t = \\sqrt3$: $\\;\\dfrac{6}{2\\sqrt3} = \\sqrt3$. $\\quad t = -\\sqrt3$: $\\;-\\sqrt3$', why: 'same place, two times, two slopes', n: 'At root three that\'s six over two root three, which is root three. At the other time it\'s minus root three.' },
            { s: 'Angles $60^\\circ$ and $120^\\circ$: it crosses itself at $60^\\circ$', why: '$\\tan 60^\\circ = \\sqrt3$', n: 'Root three is the tangent of sixty degrees. So one branch climbs at sixty, the other falls at sixty, and they cross at sixty degrees.' } ] },
        { k: 'tip', warn: true, h: 'The second derivative', wrong: 'Divide $d^2y/dt^2$ by $d^2x/dt^2$', strikeAt: 1,
          p: 'Take the slope, differentiate it by $t$, and divide by $dx/dt$ once more. For $x = t^2,\\, y = t^3$ at $t = 1$ the wrong way gives $3$. The right way gives $\\tfrac34$.',
          n: "For the second derivative, don't divide two second derivatives. Take the slope, differentiate that by t, and divide by d x by d t again. For t squared and t cubed, at one, the short cut gives three. The truth is three quarters." },
      ] },

      { t: 'Area and length', sub: 'Three wheels and eight radii', s: [
        { k: 'draw', h: 'Three wheels under one arch',
          n: "Area under a curve is still y d x. But x runs on the clock. So swap d x for d x by d theta, times d theta. For the cycloid, that's r times one minus cos theta. And y happens to be exactly the same. So we integrate r squared, times one minus cos theta, squared, over one turn. Out comes three pi r squared: three wheels. You can see it. Park the wheel in the middle. Each horn left over has the same area as the wheel.",
          items: [
            ...Array.from({ length: 44 }, (_, i) => { const a = 2 * PI * (i + 0.5) / 44, h = 100 * (1 - Math.cos(a)), X = 70 + 100 * (a - Math.sin(a)), w = Math.max(0.6, h * PI / 44 - 0.8); return { t: 'path', pts: [[X - w, 470], [X - w, 470 - h], [X + w, 470 - h], [X + w, 470]].map(([x, y]) => [f1(x), f1(y)]), close: true, fill: 'rgba(140,200,255,.34)', col: 'rgba(140,200,255,.5)', w: 0.8, at: 2 + i * 0.03, until: 7, dur: 0.3 }; }),
            { t: 'line', x1: 50, y1: 470, x2: 720, y2: 470, col: 'dim', w: 2.4, at: 0 }, { t: 'path', pts: arch(70, 470, 100, 90), col: 'gold', w: 4, at: 0, dur: 2 },
            { t: 'text', x: 384, y: 135, s: '$A = \\int y\\,\\dfrac{dx}{d\\theta}\\,d\\theta = r^2\\int_0^{2\\pi}(1-\\cos\\theta)^2\\,d\\theta = 3\\pi r^2$', al: 'c', px: 24, at: 5 },
            { t: 'path', pts: horn(-1), close: true, fill: 'rgba(200,232,140,.3)', col: 'lime', w: 2, at: 9 }, { t: 'path', pts: horn(1), close: true, fill: 'rgba(200,232,140,.3)', col: 'lime', w: 2, at: 9.3 },
            { t: 'circle', x: 384.2, y: 370, r: 100, col: 'blue', w: 3, fill: 'rgba(140,200,255,.3)', at: 8 }, { t: 'text', x: 384, y: 370, s: '$\\pi r^2$', al: 'c', px: 25, at: 8.3 }, { t: 'text', x: 222, y: 425, s: '$\\pi r^2$', al: 'c', px: 23, at: 9.3 }, { t: 'text', x: 546, y: 425, s: '$\\pi r^2$', al: 'c', px: 23, at: 9.6 },
            { t: 'text', x: 735, y: 350, s: 'three wheels', col: 'green', px: 22, at: 6.3 } ] },
        { k: 'draw', h: 'Length: add up tiny hypotenuses',
          n: "Now the length. Try two straight rulers: too short. Four: closer. Twelve: nearly there. Each ruler is the long side of a tiny triangle. Across, d x. Up, d y. So Pythagoras gives its length. Put the clock in, and it's the root of across speed squared, plus up speed squared. That's just the speed. And speed, added up over time, is distance.",
          items: [
            { t: 'path', pts: arch(50, 450, 72, 80), col: 'gold', w: 3.4, at: 0, dur: 1.5 }, { t: 'line', x1: 40, y1: 450, x2: 515, y2: 450, col: 'dim', w: 2, at: 0 },
            ...[[2, 1, 2, '$7.45\\,r$'], [4, 2, 3, '$7.82\\,r$'], [12, 3, 99, '$7.98\\,r$']].flatMap(([n, a, u, s]) => { const e = u < 99 ? { until: u } : {}; return [{ t: 'path', pts: arch(50, 450, 72, n), col: 'ink', w: 3.4, at: a, ...e }, ...arch(50, 450, 72, n).map(([x, y]) => ({ t: 'circle', x, y, r: 4.5, fill: 'ink', col: 'ink', at: a, ...e })), { t: 'text', x: 276, y: 250, s: `${n} rulers: ${s}`, al: 'c', px: 22, at: a + 0.3, ...e }]; }),
            { t: 'line', x1: 600, y1: 330, x2: 800, y2: 330, col: 'blue', w: 4, at: 5 }, { t: 'text', x: 700, y: 354, s: '$dx$', al: 'c', col: 'blue', px: 23, at: 5.2 }, { t: 'line', x1: 800, y1: 330, x2: 800, y2: 190, col: 'lime', w: 4, at: 6 }, { t: 'text', x: 816, y: 260, s: '$dy$', col: 'lime', px: 23, at: 6.2 },
            { t: 'line', x1: 600, y1: 330, x2: 800, y2: 190, col: 'ink', w: 5, at: 4 }, { t: 'text', x: 680, y: 238, s: '$ds$', al: 'r', px: 24, at: 7 },
            { t: 'text', x: 740, y: 430, s: '$L = \\int \\sqrt{\\left(\\tfrac{dx}{dt}\\right)^2 + \\left(\\tfrac{dy}{dt}\\right)^2}\\,dt$', al: 'c', px: 21, at: 8 }, { t: 'text', x: 740, y: 490, s: 'speed, added over time', al: 'c', col: 'green', px: 19, at: 10 } ] },
        { k: 'calc', h: 'Eight radii, and no pi', q: 'Find the length of one arch of $x = r(\\theta - \\sin\\theta),\\; y = r(1 - \\cos\\theta)$.',
          qn: 'So find the length of one arch of the cycloid.',
          steps: [
            { s: '$\\dfrac{dx}{d\\theta} = r(1-\\cos\\theta), \\quad \\dfrac{dy}{d\\theta} = r\\sin\\theta$', why: 'the two speeds', n: 'The across speed is r times one minus cos theta. The up speed is r sine theta.' },
            { s: 'Squares add to $r^2(2 - 2\\cos\\theta) = 4r^2\\sin^2\\dfrac{\\theta}{2}$', why: '$1 - \\cos\\theta = 2\\sin^2\\frac{\\theta}{2}$', n: 'Square and add. Sine squared plus cos squared is one, so we get two minus two cos theta. And that is four sine squared of half theta. A perfect square. Lucky.' },
            { s: 'Speed $= 2r\\sin\\dfrac{\\theta}{2}$', why: '$0$ on the road, $2r$ at the top; the centre has $r$', n: 'So the speed is two r, sine of half theta. Zero on the road, two r at the top, and the car itself moves at r. There\'s our gum.' },
            { s: '$L = \\displaystyle\\int_0^{2\\pi}2r\\sin\\frac{\\theta}{2}\\,d\\theta = \\left[-4r\\cos\\frac{\\theta}{2}\\right]_0^{2\\pi} = 8r$', why: '$4r + 4r$', n: 'Integrate over one turn. Minus four r cos of half theta, and both ends give four r. Eight r. The pi went into the limits, and cosine swallowed it.' } ] },
        { k: 'q', q: 'For the star $x = \\cos^3 t,\\; y = \\sin^3 t$, a student finds speed $= 3\\sin t\\cos t$, integrates from $0$ to $2\\pi$ and gets $0$. What went wrong?',
          qn: 'For the star, x equals cos cubed t, y equals sine cubed t, a student finds the speed is three sine t cos t. They integrate from nought to two pi, and get a length of zero. What went wrong?',
          o: ['Nothing: it ends where it began', 'The limits should be $0$ to $\\pi$', 'The speed is $3|\\sin t\\cos t|$', 'The derivatives are wrong'], c: 2, a: 'The root of a square is $|\\;\\;|$: the length is $6$',
          w: ['$\\sqrt{9\\sin^2t\\cos^2t} = 3|\\sin t\\cos t|$', 'One quarter: $\\int_0^{\\pi/2}3\\sin t\\cos t\\,dt = \\tfrac32$, and four of them make $6$', '$0$ to $\\pi$ also gives $0$: plus and minus still cancel'],
          an: 'The absolute value. The root of a square is never negative, and speed can\'t be. Without it, two quarters cancel the other two. Do one quarter: three halves. Four of them make six. Ending where you began means no displacement. You still walked.' },
      ] },

      { t: 'Point, then walk', sub: 'Polar coordinates', s: [
        { k: 'draw', h: 'A direction and a distance',
          n: "Here's another way to say where you are. Turn to face an angle theta, then walk a distance r. Like a lighthouse keeper: that way, that far. Now let r depend on theta. One plus two cos theta. Start facing right, and you're three away. Turn, and r shrinks. Keep turning, and r goes negative. What's a negative walk? You walk backwards. So you end up behind yourself, and draw this little loop inside.",
          items: [
            { t: 'line', x1: 110, y1: 310, x2: 545, y2: 310, col: 'axis', w: 1.8, at: 0 }, { t: 'circle', x: 210, y: 310, r: 7, fill: 'ink', col: 'ink', at: 0 }, { t: 'text', x: 200, y: 336, s: 'pole', al: 'r', col: 'dim', px: 18, at: 0 },
            { t: 'line', x1: 210, y1: 310, x2: 350, y2: 180, col: 'blue', w: 3, at: 1, until: 3 }, { t: 'angle', x: 210, y: 310, r: 50, a0: 0, a1: 0.748, label: '', at: 1, until: 3 }, { t: 'text', x: 274, y: 290, s: '$\\theta$', al: 'c', px: 22, at: 1, until: 3 }, { t: 'text', x: 268, y: 232, s: '$r$', al: 'r', col: 'gold', px: 24, at: 1.5, until: 3 }, { t: 'circle', x: 350, y: 180, r: 9, fill: 'gold2', col: 'gold2', at: 1.6, until: 3 },
            { t: 'arrow', x1: 210, y1: 310, x2: `210+165*cos(${TL})`, y2: `310-165*sin(${TL})`, col: 'dim', w: 2.4, hs: 12, at: 5, dur: 0.1 }, { t: 'line', x1: 210, y1: 310, x2: lx(TL), y2: ly(TL), col: 'blue', w: 3.4, at: 5, dur: 0.1 }, ...grow(TL, 0, 2 * PI, 120, lx, ly, 5), { t: 'mover', x: lx(TL), y: ly(TL), r: 9, col: 'gold2', at: 5 },
            { t: 'text', x: 620, y: 190, s: '$r = 1 + 2\\cos\\theta$', col: 'gold', px: 26, at: 4 }, { t: 'text', x: 620, y: 260, s: 'arrow: where you face', col: 'dim', px: 19, at: 5 }, { t: 'text', x: 620, y: 330, s: '$r < 0$: walk backwards', col: 'rose', px: 20, at: 8 }, { t: 'text', x: 620, y: 365, s: '$\\tfrac{2\\pi}{3} < \\theta < \\tfrac{4\\pi}{3}$', col: 'rose', px: 21, at: 9 } ] },
        { k: 'eq', h: 'Back to x and y',
          lines: ['x = r\\cos\\theta, \\qquad y = r\\sin\\theta', 'r^2 = x^2 + y^2, \\qquad \\tan\\theta = \\frac{y}{x}', 'r = 2\\sin\\theta \\;\\Rightarrow\\; r^2 = 2r\\sin\\theta \\;\\Rightarrow\\; x^2 + y^2 = 2y'], box: 0,
          note: '$(-1,-1)$ has $\\tan\\theta = 1$, but it points to $\\frac{5\\pi}{4}$, not $\\frac{\\pi}{4}$.',
          n: "To go back, it's a right-angled triangle. X is r cos theta, y is r sine theta. Tan theta is y over x, but check the quadrant: a calculator can't tell you from someone facing the other way. To convert a curve, try multiplying by r. Two sine theta becomes a circle, and x and y being functions of theta means slopes work as before." },
        { k: 'q', q: 'The rose $r = \\cos 3\\theta$ has $3$ petals. How many has $r = \\cos 4\\theta$?',
          qn: 'The rose r equals cos three theta has three petals. How many petals has r equals cos four theta?',
          o: ['$4$', '$8$', '$2$', '$16$'], c: 1, a: '$8$',
          fig: [ { t: 'line', x1: 610, y1: 310, x2: 890, y2: 310, col: 'axis', w: 1.4 }, { t: 'path', pts: pol(750, 310, 110, a => Math.cos(3 * a), 0, PI, 160), col: 'blue', w: 3 } ],
          w: ['$\\cos 4\\theta$ is positive four times and negative four times in a turn', 'For even $n$ the negative petals land in the gaps: $2n$', 'For odd $n$ they land on top of the others: $n$, drawn twice'],
          an: 'Eight. In one turn there are four positive bumps, and four negative ones, walked backwards. With an even number, the backward petals land in the gaps, so you see them all. With three, they land exactly on the petals you already have.' },
      ] },

      { t: 'Slices, not strips', sub: 'Area in polar coordinates', s: [
        { k: 'draw', h: 'Cut it like a pizza',
          n: "Area. Strips are no good here, because everything fans out from one point. So cut slices. A thin slice, with angle d theta, is nearly a triangle. Its side is r, and its little base is r d theta. Half base times height: a half r squared d theta. Now add the slices. For the heart, one plus cos theta, one full turn gives three pi over two. And to get petals right, use the angles that draw one petal, once. Too many turns, and you count it twice.",
          items: [
            { t: 'path', pts: pol(140, 310, 150, a => 1 + Math.cos(a), 0, 2 * PI, 140), col: 'gold', w: 3.6, at: 1, dur: 2.5 }, { t: 'line', x1: 100, y1: 310, x2: 490, y2: 310, col: 'axis', w: 1.6, at: 0 },
            { t: 'path', pts: [[140, 310]].concat(pol(140, 310, 150, a => 1 + Math.cos(a), 0.55, 0.69, 6)), close: true, fill: 'rgba(246,165,138,.75)', col: 'rose', w: 2, at: 3 }, { t: 'text', x: 238, y: 197, s: '$r$', col: 'ink', al: 'c', px: 24, at: 4 }, { t: 'text', x: 405, y: 131, s: '$r\\,d\\theta$', col: 'rose', al: 'c', px: 21, at: 4.4 },
            ...Array.from({ length: 48 }, (_, i) => ({ t: 'path', pts: [[140, 310]].concat(pol(140, 310, 150, a => 1 + Math.cos(a), 2 * PI * i / 48, 2 * PI * (i + 1) / 48, 3)), close: true, fill: i % 2 ? 'rgba(159,224,182,.34)' : 'rgba(159,224,182,.18)', col: 'rgba(159,224,182,.5)', w: 1, at: 6 + i * 0.03, dur: 0.3 })),
            { t: 'text', x: 745, y: 210, s: '$A = \\dfrac12\\int r^2\\,d\\theta$', al: 'c', px: 28, at: 5 }, { t: 'hl', x: 600, y: 155, w: 290, h: 110, at: 5.4 },
            { t: 'text', x: 745, y: 320, s: '$\\dfrac12\\int_0^{2\\pi}(1+\\cos\\theta)^2\\,d\\theta = \\dfrac{3\\pi}{2}$', al: 'c', col: 'green', px: 19, at: 7 }, { t: 'path', pts: pol(745, 428, 78, a => Math.cos(3 * a), 0, PI, 160), col: 'blue', w: 2.6, at: 8 }, { t: 'path', pts: pol(745, 428, 78, a => Math.cos(3 * a), -PI / 6, PI / 6, 50), close: true, fill: 'rgba(140,200,255,.4)', col: 'blue', w: 2.6, at: 8.4 }, { t: 'text', x: 838, y: 428, s: '$-\\tfrac{\\pi}{6}$ to $\\tfrac{\\pi}{6}$', col: 'blue', px: 19, at: 8.6 } ] },
        { k: 'draw', h: 'Two curves, one missing crossing',
          n: "Where do these two meet? R equals cos theta, and r equals one minus cos theta. Set them equal: cos theta is a half, so theta is plus or minus sixty degrees. Two crossings. Now count them in the picture. Three! They meet at the pole as well. But one gets there at ninety degrees, the other at nought. Same place, different times, so the algebra never sees it. Always sketch.",
          items: [
            { t: 'line', x1: 40, y1: 310, x2: 500, y2: 310, col: 'axis', w: 1.6, at: 0 },
            { t: 'path', pts: pol(330, 310, 140, a => Math.cos(a), 0, PI, 90), col: 'blue', w: 3, at: 1, dur: 2 }, { t: 'path', pts: pol(330, 310, 140, a => 1 - Math.cos(a), 0, 2 * PI, 120), col: 'gold', w: 3, at: 1.4, dur: 2 },
            { t: 'mover', x: `330+140*cos(${TM})*cos(${TM})`, y: `310-140*cos(${TM})*sin(${TM})`, r: 10, col: 'blue', at: 2 }, { t: 'mover', x: `330+140*(1-cos(${TM}))*cos(${TM})`, y: `310-140*(1-cos(${TM}))*sin(${TM})`, r: 10, col: 'gold2', at: 2 },
            { t: 'circle', x: 365, y: 249.4, r: 16, col: 'green', w: 3.4, at: 3 }, { t: 'circle', x: 365, y: 370.6, r: 16, col: 'green', w: 3.4, at: 3.3 }, { t: 'circle', x: 330, y: 310, r: 16, col: 'rose', w: 3.4, at: 6 },
            { t: 'text', x: 600, y: 170, s: '$r = \\cos\\theta$', col: 'blue', px: 24, at: 1 }, { t: 'text', x: 600, y: 215, s: '$r = 1 - \\cos\\theta$', col: 'gold', px: 24, at: 1.4 }, { t: 'text', x: 600, y: 285, s: '$\\theta = \\pm\\tfrac{\\pi}{3}$: together', col: 'green', px: 21, at: 3 },
            { t: 'text', x: 600, y: 355, s: 'the pole:', col: 'rose', px: 20, at: 6 }, { t: 'text', x: 600, y: 390, s: 'one at $\\tfrac{\\pi}{2}$, one at $0$', col: 'rose', px: 20, at: 7 } ] },
        { k: 'calc', h: 'The area of a crescent', q: 'Find the area inside $r = 3\\cos\\theta$ and outside $r = 1 + \\cos\\theta$.',
          qn: 'Find the area inside the circle, r equals three cos theta, and outside the heart, r equals one plus cos theta.',
          fig: [ { t: 'path', pts: pol(600, 310, 92, a => 3 * Math.cos(a), 0, PI, 90), col: 'blue', w: 3 }, { t: 'path', pts: pol(600, 310, 92, a => 1 + Math.cos(a), 0, 2 * PI, 120), col: 'gold', w: 3 }, { t: 'line', x1: 600, y1: 310, x2: 669, y2: 190.5, col: 'rose', w: 2.4, dash: [6, 5], step: 0 }, { t: 'line', x1: 600, y1: 310, x2: 669, y2: 429.5, col: 'rose', w: 2.4, dash: [6, 5], step: 0 }, { t: 'path', pts: CR, close: true, fill: 'rgba(159,224,182,.4)', col: 'green', w: 2, step: 1 }, { t: 'text', x: 820, y: 310, s: '$\\pi$', al: 'c', px: 30, step: 3 } ],
          steps: [
            { s: '$3\\cos\\theta = 1 + \\cos\\theta$, so $\\theta = \\pm\\dfrac{\\pi}{3}$', why: 'these rays hold the crescent', n: 'They cross where cos theta is a half. So at plus and minus pi over three.' },
            { s: '$A = \\dfrac12\\displaystyle\\int_{-\\pi/3}^{\\pi/3}\\left[9\\cos^2\\theta - (1+\\cos\\theta)^2\\right]d\\theta$', why: 'outer squared minus inner squared', n: 'Big slice minus small slice. Square each first, then subtract. Not the square of the difference.' },
            { s: '$= \\displaystyle\\int_0^{\\pi/3}(3 + 4\\cos2\\theta - 2\\cos\\theta)\\,d\\theta$', why: '$8\\cos^2\\theta = 4 + 4\\cos2\\theta$, and top matches bottom', n: 'Open the brackets, use the double angle, and do the top half twice.' },
            { s: '$= \\left[3\\theta + 2\\sin2\\theta - 2\\sin\\theta\\right]_0^{\\pi/3} = \\pi + \\sqrt3 - \\sqrt3 = \\pi$', why: 'exactly a circle of radius $1$', n: 'Put in the limits. Pi, plus root three, minus root three. Just pi.' } ] },
        { k: 'q', q: 'A student finds the area of $r = \\sin\\theta$ with $\\theta$ from $0$ to $2\\pi$ and gets $\\dfrac{\\pi}{2}$. What is the true area?',
          qn: 'A student finds the area inside r equals sine theta, with theta from nought to two pi, and gets pi over two. What is the true area?',
          o: ['$\\dfrac{\\pi}{2}$', '$\\dfrac{\\pi}{4}$', '$\\pi$', '$0$'], c: 1, a: '$\\dfrac{\\pi}{4}$',
          w: ['$r = \\sin\\theta$ is a circle of diameter $1$: area $\\tfrac{\\pi}{4}$', 'From $\\pi$ to $2\\pi$, $r$ is negative and the same circle is drawn again', '$r^2$ hides the sign, so nothing cancels: it just doubles'],
          an: 'Pi over four. It\'s a circle of diameter one, finished by the time theta reaches pi. After that r is negative, and the same circle gets drawn again. Since r is squared, nothing cancels. It just counts twice.' },
      ] },

      { t: 'The comet', sub: 'Conics, seen from the Sun', s: [
        { k: 'draw', h: 'One rule, three curves',
          n: "Take a point and a line. Move so that your distance to the point is always half your distance to the line. You get an ellipse. That ratio is e, the eccentricity. Make the two distances equal, and the ellipse never closes: a parabola. Let e be two, and it's a hyperbola. In polar coordinates, sitting at the point, all three have the same equation. Only e changes.",
          items: [
            { t: 'circle', x: 330, y: 310, r: 9, fill: 'gold2', col: 'gold2', at: 0 }, { t: 'text', x: 322, y: 338, s: 'focus', al: 'r', col: 'gold', px: 19, at: 0 }, { t: 'line', x1: 570, y1: 110, x2: 570, y2: 510, col: 'rose', w: 3.4, at: 0.3 }, { t: 'text', x: 584, y: 498, s: 'directrix', col: 'rose', px: 19, at: 0.3 },
            { t: 'path', pts: con(0.5, PI), col: 'green', w: 3.4, at: 2, dur: 2.4 }, { t: 'line', x1: 330, y1: 310, x2: CX, y2: CY, col: 'gold', w: 3, at: 1, until: 4, dur: 0.1 }, { t: 'line', x1: CX, y1: CY, x2: 570, y2: CY, col: 'rose', w: 2.4, dash: [7, 6], at: 1, until: 4, dur: 0.1 }, { t: 'mover', x: CX, y: CY, r: 9, col: 'green', trail: 2, at: 1, until: 4 },
            { t: 'path', pts: con(1, 2.7), col: 'blue', w: 3.4, at: 4, dur: 1.6 }, { t: 'path', pts: con(2, 2.05), col: 'violet', w: 3.4, at: 5, dur: 1.6 },
            { t: 'text', x: 620, y: 165, s: '$e = \\tfrac12$: ellipse', col: 'green', px: 21, at: 3 }, { t: 'text', x: 620, y: 205, s: '$e = 1$: parabola', col: 'blue', px: 21, at: 4 }, { t: 'text', x: 620, y: 245, s: '$e = 2$: hyperbola', col: 'violet', px: 21, at: 5 },
            { t: 'text', x: 745, y: 365, s: '$r = \\dfrac{ed}{1 + e\\cos\\theta}$', al: 'c', px: 23, at: 6 }, { t: 'hl', x: 620, y: 310, w: 250, h: 110, at: 6.3 } ] },
        { k: 'draw', h: 'Same time, same area',
          n: "Put the Sun at the focus, and this is an orbit. This comet comes as near as one unit, and goes out to nine. Look how it crawls far out, and whips round the Sun. Kepler found the rule in the numbers: in equal times, the line to the Sun sweeps equal areas. These two slices took the same time. But we know that slice: a half r squared d theta. So when r is small, theta must turn fast. That's our area formula, flying past the Sun.",
          items: [
            { t: 'path', pts: run(0, 2 * PI, 120, E => [340 + 275 * Math.cos(E), 310 - 165 * Math.sin(E)]), col: 'dim', w: 2.4, at: 0, dur: 2 }, { t: 'circle', x: 560, y: 310, r: 16, fill: 'gold2', col: 'gold2', at: 0 }, { t: 'text', x: 560, y: 348, s: 'Sun', al: 'c', col: 'gold', px: 19, at: 0 },
            { t: 'path', pts: wedge(-0.3927, 0.3927), close: true, fill: 'rgba(159,224,182,.42)', col: 'green', w: 2, at: 4 }, { t: 'path', pts: wedge(PI - 0.3927, PI + 0.3927), close: true, fill: 'rgba(140,200,255,.36)', col: 'blue', w: 2, at: 4.4 },
            { t: 'line', x1: 560, y1: 310, x2: `340+275*cos(${EA})`, y2: `310-165*sin(${EA})`, col: 'dim', w: 2, at: 1, dur: 0.1 }, { t: 'mover', x: `340+275*cos(${EA})`, y: `310-165*sin(${EA})`, r: 10, col: 'rose', trail: 2.5, at: 1 },
            { t: 'text', x: 628, y: 310, s: '$1$', col: 'dim', px: 20, at: 1.3 }, { t: 'text', x: 300, y: 362, s: '$9$', al: 'c', col: 'dim', px: 20, at: 1.5 },
            { t: 'text', x: 670, y: 180, s: 'equal times,', col: 'green', px: 21, at: 3 }, { t: 'text', x: 670, y: 212, s: 'equal areas', col: 'green', px: 21, at: 3.2 }, { t: 'text', x: 670, y: 420, s: '$\\dfrac12 r^2\\,\\dfrac{d\\theta}{dt}$', px: 25, at: 5 }, { t: 'text', x: 670, y: 480, s: 'never changes', col: 'dim', px: 20, at: 6 } ] },
        { k: 'q', q: 'The comet is $1$ unit from the Sun at its nearest and $9$ at its farthest. How many times faster does it move at its nearest?',
          qn: 'The comet is one unit from the Sun at its nearest, and nine at its farthest. How many times faster does it move at its nearest?',
          o: ['$3$', '$9$', '$81$', 'The same speed'], c: 1, a: '$9$ times',
          w: ['At both ends it moves straight across the line to the Sun', 'In a short time the slice is $\\tfrac12 \\times r \\times$ distance moved, so $rv$ is equal', '$81$ is how many times faster the angle turns, because $r^2\\,d\\theta/dt$ is fixed'],
          an: 'Nine. At both ends it moves straight across its line to the Sun, so a slice is half of r times the distance moved. Nine times nearer, so nine times faster. Eighty one is how much faster the angle turns.' },
        { k: 'xq', ctx: 'A curve has polar equation $r = \\dfrac{10}{3 + 2\\cos\\theta}$.', ctxn: 'A curve has polar equation r equals ten, over three plus two cos theta.',
          parts: [
            { q: 'Find its eccentricity and its directrix.', qn: 'Find its eccentricity and its directrix.', m: 3,
              a: ['M1 Divide top and bottom by $3$: $r = \\dfrac{10/3}{1 + \\frac23\\cos\\theta}$', 'A1 $e = \\dfrac23$, an ellipse', 'A1 $ed = \\dfrac{10}{3}$, so $d = 5$: directrix $x = 5$'],
              w: 'Reading $e = 2$ straight off the cosine is the usual slip. The number in front must be $1$ first.',
              an: 'The bottom must begin with one, so divide by three. Then e is two thirds: an ellipse. And e d is ten thirds, so d is five. If you wrote e equals two, you skipped the division.' },
            { q: 'Find the lengths of its major and minor axes.', qn: 'Find the lengths of its major and minor axes.', m: 4,
              a: ['M1 $\\theta = 0$: $r = 2$. $\\;\\theta = \\pi$: $r = 10$', 'A1 Major axis $2a = 12$', 'M1 $c = ea = 4$, and $b^2 = a^2 - c^2 = 20$', 'A1 Minor axis $2b = 4\\sqrt5 \\approx 8.94$'],
              an: 'Nearest, at theta zero, r is two. Farthest, at pi, r is ten. So the major axis is twelve, and a is six. Then c is four, b squared is thirty six minus sixteen, and the minor axis is four root five.' } ] },
        { k: 'tip', more: true, h: 'The quickest slide', p: 'Turn the cycloid upside down. It is the quickest slide between two points, quicker than the straight line. And from any height on it, you reach the bottom at the same moment.',
          n: 'Turn the cycloid upside down, and it\'s the fastest slide there is, faster than a straight one. And start anywhere on it: you reach the bottom at the same moment.' },
        { k: 'sum', p: ['$\\dfrac{dy}{dx} = \\dfrac{dy/dt}{dx/dt}$', 'Length is speed added over time: one arch is $8r$', 'Polar: face $\\theta$, walk $r$, backwards if $r < 0$', 'Area $= \\frac12\\int r^2\\,d\\theta$, each part drawn once', 'Sketch first: the pole hides crossings'],
          n: "So, give a curve a clock. Slope is up speed over across speed, and length is speed added up. In polar, face theta and walk r. Cut slices, draw each part once, and sketch before you solve. And the gum? It stops because both its speeds hit zero together. The lectures go on to curvature, and surfaces." },
      ] },
    ],
  });
})();
